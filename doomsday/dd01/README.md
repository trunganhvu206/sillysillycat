Build: fonts are not committed — copy /usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf and /usr/share/fonts/truetype/noto/NotoColorEmoji.ttf into assets/, and `npm i --no-save gsap@3.15.0 && cp node_modules/gsap/dist/gsap.min.js assets/`.
1. Edit lines.json (narration), beats.json (icon emojis + label), meta_ep.json (tip number, hook card, highlight words).
2. Voice: the kokoro snippet in ../README (am_adam, speed 1.12) writes assets/voice.wav + timeline.json.
3. `python3 build.py` → index.html + assets/audio.wav, then `npx hyperframes@0.10.63 check --safe-zone shorts`, snapshot, `render --quality delivery -o ddNN.mp4`.
