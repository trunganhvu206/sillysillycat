"""Use an external narration recording (Fish Audio, ElevenLabs, a human take) instead of Kokoro.

episodes/<ep>/vo_ext.json:
  {"gain_db": 0, "scenes": [{"src": "vo_src/a.wav", "from": 0.0, "to": 2.85, "extra": 0,
                            "phrases": [["5 a.m.", 0.16, 0.81], ...]}, ...]}
Phrase times are in seconds of the source file. Writes build/vo/NN.wav + build/timeline.json
in the same format `make.py voice` does, so stills/render/mix work unchanged.
"""
import json, os, sys
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(__file__))
from make import SR, VO0, epdir, load_script

def build(ep):
    d = epdir(ep); spec = json.load(open(os.path.join(d, "vo_ext.json")))
    hl = set(w.lower() for w in load_script(ep).get("highlight", []))
    b = os.path.join(d, "build"); os.makedirs(os.path.join(b, "vo"), exist_ok=True)
    cache = {}; TL = []; t0 = 0.0; g = 10 ** (spec.get("gain_db", 0) / 20)
    for i, sc in enumerate(spec["scenes"]):
        if sc["src"] not in cache:
            a, sr = sf.read(os.path.join(d, sc["src"]));  a = a.mean(1) if a.ndim > 1 else a
            assert sr == SR, f"resample {sc['src']} to {SR}"; cache[sc["src"]] = a
        a = cache[sc["src"]][int(sc["from"] * SR):int(sc["to"] * SR)] * g
        n = int(0.01 * SR); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n)
        sf.write(os.path.join(b, "vo", f"{i:02d}.wav"), a, SR)
        chunks = []
        for text, s, e in sc["phrases"]:
            words = text.split(); groups, cur = [], []
            for w in words:
                cur.append(w)
                if len(cur) == 2 or w[-1] in ".,!?": groups.append(cur); cur = []
            if cur: groups.append(cur)
            tot = sum(len(" ".join(x)) + 2 for x in groups); acc = 0
            for grp in groups:
                chunks.append({"words": [{"w": w, "hl": w.lower() in hl} for w in grp],
                               "t": round(VO0 + (s - sc["from"]) + (e - s) * acc / tot, 3), "emph": False})
                acc += len(" ".join(grp)) + 2
        dur = round(VO0 + len(a) / SR + sc.get("extra", 0), 3)
        TL.append({"start": round(t0, 3), "dur": dur, "vo": VO0, "chunks": chunks}); t0 += dur
    json.dump(TL, open(os.path.join(b, "timeline.json"), "w"), indent=1)
    print(f"external voice ok: {len(TL)} scenes, {t0:.2f}s")

if __name__ == "__main__":
    build(sys.argv[1])
