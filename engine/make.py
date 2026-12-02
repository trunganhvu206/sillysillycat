#!/usr/bin/env python3
"""So You're a Cat — episode pipeline.

Usage (run from the repo root):
  python3 engine/make.py setup                 # once per machine: npm three, pip deps, voice model
  python3 engine/make.py voice  ep02           # narration + timeline from episodes/ep02/script.json
  python3 engine/make.py stills ep02 1.0 5.5   # look at frames before the full render
  python3 engine/make.py render ep02 [i ...]   # render all scenes (or only scenes i ...)
  python3 engine/make.py mix    ep02           # music + SFX + voice -> final mp4s
  python3 engine/make.py all    ep02           # voice + render + mix
Outputs land in episodes/<ep>/build/ ; the file to post is episodes/<ep>/<ep>.mp4
"""
import json, os, sys, subprocess, time, base64, shutil
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENGINE = os.path.join(ROOT, "engine")
MODELS = os.path.expanduser("~/.cache/sillycat-models")
SR = 24000
VO0 = 0.05  # narration starts this long after each scene cut


def run(cmd, **kw):
    print("+", " ".join(cmd) if isinstance(cmd, list) else cmd, flush=True)
    subprocess.run(cmd, check=True, **kw)


def epdir(ep):
    return os.path.join(ROOT, "episodes", ep)


def load_script(ep):
    return json.load(open(os.path.join(epdir(ep), "script.json")))


# ---------------------------------------------------------------- setup
def setup():
    if not os.path.exists(os.path.join(ENGINE, "node_modules/three")):
        run(["npm", "install", "--no-save", "--prefix", ENGINE, "three@0.170.0"])
    run([sys.executable, "-m", "pip", "install", "--break-system-packages", "-q",
         "kokoro-onnx", "soundfile", "librosa", "playwright"])
    os.makedirs(MODELS, exist_ok=True)
    base = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
    for f in ["kokoro-v1.0.onnx", "voices-v1.0.bin"]:
        p = os.path.join(MODELS, f)
        if not os.path.exists(p):
            run(["curl", "-sSL", "-o", p, base + f])
    print("setup ok")


# ---------------------------------------------------------------- voice + timeline
def kokoro():
    from kokoro_onnx import Kokoro
    return Kokoro(os.path.join(MODELS, "kokoro-v1.0.onnx"), os.path.join(MODELS, "voices-v1.0.bin"))


def clean(a):
    """Trim silence but keep each word's tail (Tranh: no clipped endings, no hard 'b/d' bursts)."""
    import numpy as np, librosa
    _, (s, e) = librosa.effects.trim(a, top_db=48)
    a = a[max(0, s - int(0.01 * SR)):min(len(a), e + int(0.03 * SR))].copy()
    n = int(0.06 * SR); a[-n:] *= np.linspace(1, 0, n)
    return a


def growl(d=0.9, level=1.0):
    """Cat growl: low rumbling noise + throaty tone, rougher and louder with level (1..4)."""
    import numpy as np
    rng = np.random.default_rng(int(level * 7)); n = int(d * SR); t = np.arange(n) / SR
    f0 = 95 + 15 * level + 10 * np.sin(2 * np.pi * 1.3 * t)
    tone = sum(np.sin(2 * np.pi * np.cumsum(f0 * h) / SR) / h for h in (1, 2, 3, 4))
    am = 0.55 + 0.45 * np.sign(np.sin(2 * np.pi * (24 + 4 * level) * t))
    noise = np.convolve(rng.standard_normal(n), np.ones(12) / 12, 'same')
    env = np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.15)
    x = (tone * 0.5 + noise * 1.5) * am * env
    return 0.25 * (0.6 + 0.2 * level) * x / (np.abs(x).max() + 1e-9)


def make_clip(k, spec, out):
    """Extra voice clips (e.g. a human scream) inserted between narration segments."""
    import soundfile as sf, librosa
    if spec.get("synth") == "growl":
        sf.write(out, growl(spec.get("dur", 0.9), spec.get("level", 1)), SR); return
    if spec.get("synth") == "beep":   # censor bleep that replaces a swear word
        import numpy as np
        n = int(spec.get("dur", 0.32) * SR); t = np.arange(n) / SR; f = np.minimum(1, np.minimum(t, t[::-1]) / 0.006)
        sf.write(out, 0.3 * np.sin(2 * np.pi * 1000 * t) * f, SR); return
    a, _ = k.create(spec["text"], voice=spec.get("voice", "am_adam"), speed=spec.get("speed", 0.75), lang="en-us")
    a, _ = librosa.effects.trim(a, top_db=40)
    sf.write(out + ".raw.wav", a, SR)
    run(["ffmpeg", "-v", "error", "-y", "-i", out + ".raw.wav", "-af",
         spec.get("filter", "rubberband=pitch=1.15,volume=2.5,asoftclip=type=tanh,aecho=0.8:0.35:30:0.2"),
         "-ar", str(SR), out])
    os.remove(out + ".raw.wav")


def voice(ep):
    import numpy as np, soundfile as sf
    sc_ = load_script(ep)
    k = kokoro()
    vs = k.get_voice_style(sc_.get("voice", "am_liam"))
    speed = sc_.get("speed", 1.12)
    pron = sc_.get("pronounce", {})
    b = os.path.join(epdir(ep), "build"); os.makedirs(os.path.join(b, "vo"), exist_ok=True)
    clips = {}
    for name, spec in sc_.get("clips", {}).items():
        p = os.path.join(b, "vo", name + ".wav"); make_clip(k, spec, p); clips[name] = sf.read(p)[0]
    hl = set(w.lower() for w in sc_.get("highlight", []))
    TL = []; t0 = 0.0
    for i, scene in enumerate(sc_["scenes"]):
        buf = []; t = 0.0; chunks = []; marks = {}
        for seg in scene["segs"]:
            if isinstance(seg, dict) and "clip" in seg:          # {"clip": "scream", "gap": 0.12}
                c = clips[seg["clip"]]; marks[seg["clip"] + "_t"] = round(VO0 + t, 3)
                cap = sc_["clips"][seg["clip"]].get("caption")
                if cap: chunks.append({"words": [{"w": cap, "hl": True}], "t": round(VO0 + t, 3), "emph": False})
                buf += [c, np.zeros(int(seg.get("gap", 0.12) * SR))]; t += len(c) / SR + seg.get("gap", 0.12)
                continue
            text, emph, gap = seg
            spoken = text
            for a_, b_ in pron.items(): spoken = spoken.replace(a_, b_)
            a, _ = k.create(spoken, voice=vs, speed=speed * (1.08 if emph == 2 else 1), lang="en-us"); a = clean(a)
            if emph == 2: a = a * 1.3                      # narrator freaking out
            dur = len(a) / SR
            words = text.split()
            if emph == 1:
                chunks.append({"words": [{"w": w, "hl": True} for w in words], "t": round(VO0 + t, 3), "emph": True})
            else:
                groups, cur = [], []
                for w in words:
                    cur.append(w)
                    if len(cur) == 2 or w[-1] in ".,!?": groups.append(cur); cur = []
                if cur: groups.append(cur)
                tot = sum(len(" ".join(g)) + 2 for g in groups); acc = 0
                for g in groups:
                    chunks.append({"words": [{"w": w, "hl": w.lower() in hl} for w in g],
                                   "t": round(VO0 + t + dur * acc / tot, 3), "emph": False})
                    acc += len(" ".join(g)) + 2
            buf += [a, np.zeros(int(gap * SR))]; t += dur + gap
        full = np.concatenate(buf)
        sf.write(os.path.join(b, "vo", f"{i:02d}.wav"), full, SR)
        d = round(VO0 + len(full) / SR + scene.get("extra", 0), 3)
        entry = {"start": round(t0, 3), "dur": d, "vo": VO0, "chunks": chunks}; entry.update(marks)
        TL.append(entry); t0 += d
    json.dump(TL, open(os.path.join(b, "timeline.json"), "w"), indent=1)
    print(f"voice ok: {len(TL)} scenes, {t0:.2f}s")


# ---------------------------------------------------------------- picture
def browser_session(ep, fn):
    from playwright.sync_api import sync_playwright
    srv = subprocess.Popen([sys.executable, "-m", "http.server", "8765"], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    try:
        with sync_playwright() as p:
            exe = shutil.which("google-chrome") or shutil.which("chromium") or None
            b = p.chromium.launch(executable_path=exe, args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
            pg = b.new_page(viewport={"width": 1080, "height": 1920})
            pg.on("pageerror", lambda e: print("PAGE ERROR", e))
            pg.on("console", lambda m: print("console:", m.text) if "missing" in m.text or "rror" in m.text else None)
            pg.goto(f"http://localhost:8765/engine/index.html?ep={ep}")
            pg.wait_for_function("window.ready===true", timeout=90000)
            fn(pg)
            b.close()
    finally:
        srv.terminate()


def stills(ep, times):
    out = os.path.join(epdir(ep), "build", "stills"); os.makedirs(out, exist_ok=True)
    def go(pg):
        for T in times:
            d = pg.evaluate(f"renderFrame({T})")
            open(os.path.join(out, f"{T:06.2f}.jpg"), "wb").write(base64.b64decode(d.split(",")[1]))
    browser_session(ep, go)
    run(f"ffmpeg -v error -y -pattern_type glob -i '{out}/*.jpg' -vf scale=216:384,tile={min(8,len(times))}x{(len(times)+7)//8} -frames:v 1 {out}/sheet.jpg", shell=True)
    print("stills in", out)


def render(ep, which=None):
    b = os.path.join(epdir(ep), "build"); sdir = os.path.join(b, "scenes"); os.makedirs(sdir, exist_ok=True)
    TL = json.load(open(os.path.join(b, "timeline.json")))
    which = which or list(range(len(TL)))
    def go(pg):
        for i in which:
            s = TL[i]; n = round(s["dur"] * 30); tmp = os.path.join(sdir, f"s{i:02d}.tmp.mp4"); t0 = time.time()
            ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-",
                                   "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-r", "30", tmp],
                                  stdin=subprocess.PIPE)
            for f in range(n):
                d = pg.evaluate(f"renderFrame({s['start'] + f / 30 + 1e-4})")
                ff.stdin.write(base64.b64decode(d.split(",")[1]))
            ff.stdin.close()
            if ff.wait() == 0: os.replace(tmp, os.path.join(sdir, f"s{i:02d}.mp4"))
            print(f"scene {i}: {n} frames in {time.time() - t0:.0f}s", flush=True)
    browser_session(ep, go)


# ---------------------------------------------------------------- sound + final files
def mix(ep):
    import numpy as np, soundfile as sf
    b = os.path.join(epdir(ep), "build"); TL = json.load(open(os.path.join(b, "timeline.json")))
    sc_ = load_script(ep)
    total = TL[-1]["start"] + TL[-1]["dur"]; N = int(total * SR) + SR
    mixb = np.zeros(N); rng = np.random.default_rng(1)
    def add(sig, t, g=1.0):
        i = int(t * SR); n = min(len(sig), N - i); mixb[i:i + n] += sig[:n] * g
    def env(n, a=0.005, d=None):
        t = np.arange(n) / SR; return np.minimum(t / a, 1) * np.exp(-t / (d or 0.1))
    def kick():
        n = int(0.35 * SR); t = np.arange(n) / SR; f = 50 + 120 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    def hat():
        n = int(0.05 * SR); x = rng.standard_normal(n); x = np.diff(x, prepend=0); return x * env(n, 0.001, 0.015) * 0.5
    def pluck(freq, dur=0.22):
        n = int(dur * SR); t = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * freq * t)) * 0.3 + np.sin(2 * np.pi * freq * t)) * np.exp(-t * 12)
    def pop():
        n = int(0.12 * SR); t = np.arange(n) / SR; f = 300 + 900 * t / 0.12; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30)
    def thud(d=0.3):
        n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * np.cumsum(70 + 60 * np.exp(-t * 20)) / SR) + rng.standard_normal(n) * 0.3 * np.exp(-t * 40)) * np.exp(-t * 12)
    def crash():
        n = int(0.9 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n) * np.exp(-t * 7)
        for f in [2100, 3400, 5200, 2750]: x += 0.4 * np.sin(2 * np.pi * f * t + rng.random() * 6) * np.exp(-t * 5)
        return x * 0.6
    def boom():
        n = int(1.2 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * np.cumsum(40 + 80 * np.exp(-t * 6)) / SR) * np.exp(-t * 3) + rng.standard_normal(n) * 0.15 * np.exp(-t * 8)
    def whoosh(d=0.4):
        n = int(d * SR); x = rng.standard_normal(n); x = np.convolve(x, np.ones(30) / 30, 'same'); w = np.sin(np.pi * np.arange(n) / n) ** 2; return x * w * 2
    def squeak():
        n = int(0.25 * SR); t = np.arange(n) / SR; f = 900 + 500 * np.sin(np.pi * t / 0.25); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.25) * 0.5
    def trickle(d=1.2):
        n = int(d * SR); tt = np.arange(n) / SR; return np.convolve(rng.standard_normal(n), np.ones(6) / 6, 'same') * (0.5 + 0.5 * np.sin(2 * np.pi * 13 * tt)) * np.sin(np.pi * tt / d)
    def purr(d=2.4):
        n = int(d * SR); tt = np.arange(n) / SR; return np.convolve(rng.standard_normal(n), np.ones(200) / 200, 'same') * (0.6 + 0.4 * np.sin(2 * np.pi * 26 * tt)) * 8 * np.minimum(1, tt * 3)
    S = lambda i: TL[i]["start"]
    def ct(i, w):
        return [c["t"] for c in TL[i]["chunks"] if any(x["w"] == w for x in c["words"])][0]
    # light beat, muted inside windows listed in script.json "beat_mute": [[scene, from, to], ...]
    mutes = [(S(s) + a, S(s) + b_) for s, a, b_ in sc_.get("beat_mute", [])]
    bpm = sc_.get("bpm", 118); bt = 60 / bpm; notes = [220, 220, 262, 196, 220, 330, 294, 262]; t = 0; k = 0
    while t < total - 0.6:
        if not any(a <= t <= b_ for a, b_ in mutes):
            if k % 2 == 0: add(kick(), t, 0.55)
            add(hat(), t + bt / 2, 0.35); add(pluck(notes[k % 8]), t, 0.10); add(pluck(notes[k % 8] / 2, 0.3), t, 0.08)
        t += bt; k += 1
    mixb *= 0.55
    sfx = os.path.join(epdir(ep), "sfx.py")
    if os.path.exists(sfx):
        exec(open(sfx).read(), dict(locals(), np=np, sf=sf, SR=SR, TL=TL, BUILD=b))
    for i, s in enumerate(TL):
        v, sr = sf.read(os.path.join(b, "vo", f"{i:02d}.wav")); assert sr == SR
        st = int((s["start"] + s["vo"]) * SR); mixb[st:st + len(v)] *= 0.6; add(v, s["start"] + s["vo"], 1.5)
    mixb = mixb[:int(total * SR)]; mixb = np.tanh(mixb * 1.1) / np.tanh(1.1) * 0.9
    mixb[-int(0.3 * SR):] *= np.linspace(1, 0, int(0.3 * SR))
    sf.write(os.path.join(b, "mix.wav"), mixb.astype(np.float32), SR)
    lst = os.path.join(b, "list.txt")
    open(lst, "w").write("".join(f"file 'scenes/s{i:02d}.mp4'\n" for i in range(len(TL))))
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", os.path.join(b, "video.mp4")])
    master = os.path.join(b, f"{ep}_master.mp4")
    run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(b, "video.mp4"), "-i", os.path.join(b, "mix.wav"), "-map", "0:v", "-map", "1:a",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", master])
    post = os.path.join(epdir(ep), f"{ep}.mp4")   # smaller copy that gets committed and posted
    run(["ffmpeg", "-v", "error", "-y", "-i", master, "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", post])
    run(f"ffmpeg -v error -y -i {master} -vf fps=12/{total:.2f},scale=180:320,tile=12x1 -frames:v 1 {b}/contact.jpg", shell=True)
    print("final:", post, f"{total:.2f}s")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "setup": setup()
    elif cmd == "voice": voice(sys.argv[2])
    elif cmd == "stills": stills(sys.argv[2], [float(x) for x in sys.argv[3:]])
    elif cmd == "render": render(sys.argv[2], [int(x) for x in sys.argv[3:]] or None)
    elif cmd == "mix": mix(sys.argv[2])
    elif cmd == "all": voice(sys.argv[2]); render(sys.argv[2]); mix(sys.argv[2])
    else: print(__doc__)
