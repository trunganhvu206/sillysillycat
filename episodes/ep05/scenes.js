// EP5 — Zoom call (Dale-style arms race: the cat wants attention, the human is on a call with his boss)

// ---------- morning look
scene.background = new THREE.Color(0x9fc6ea);
hemi.intensity = 1.55; hemi.color.set(0xdfe8ff); moon.color.set(0xfff0dc); moon.intensity = 2.6;
{ const g = glass.material.map.userData.g; const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#5aa8f0'); gr.addColorStop(1, '#bfe3ff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 300);
  g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(70, 70, 34, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; for (const [x, y, r] of [[150, 120, 26], [180, 112, 32], [210, 124, 24], [60, 200, 20], [88, 194, 26]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  glass.material.map.needsUpdate = true; }
function drawClockAM() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('9:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('AM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }

// ---------- desk
const DX = 0.5, DZ = -1.45, TOP = 0.75;
{ const dm = M(0xe9e2d6, { roughness: 0.6 }), lm = M(0x3a3a40, { roughness: 0.5 });
  mesh(new THREE.BoxGeometry(1.5, 0.05, 0.7), dm, DX, TOP - 0.025, DZ);
  for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.05, TOP - 0.05, 0.62), lm, DX + 0.7 * sx, (TOP - 0.05) / 2, DZ);
  mesh(new THREE.BoxGeometry(1.4, 0.55, 0.03), lm, DX, 0.42, DZ + 0.3); }   // front panel hides the sitting legs

// ---------- the human, at his desk, facing the camera
const owner = makeHuman({ shirt: 0x4a78c8 });
const hand = (i) => { owner.g.updateMatrixWorld(true); return owner.arms[i].localToWorld(V(0, -0.62, 0)); };
const legs = owner.g.children.filter(m => m.geometry && m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.radiusTop === 0.12);
const boxers = mesh(new THREE.CylinderGeometry(0.33, 0.31, 0.3, 24), new THREE.MeshStandardMaterial({ roughness: 0.8, map: canvasTex(512, 128, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff3b5c';
  for (let x = 20; x < w; x += 64) for (let y = 24; y < h; y += 52) { const ox = ((y / 52) % 2) * 32; g.beginPath(); g.moveTo(x + ox, y + 12); g.bezierCurveTo(x + ox - 22, y - 4, x + ox - 8, y - 18, x + ox, y - 6); g.bezierCurveTo(x + ox + 8, y - 18, x + ox + 22, y - 4, x + ox, y + 12); g.fill(); } }) }), 0, 0.8, 0, owner.g);
const HUMP = V(DX + 0.05, 0, -2.25);
function sitting() { owner.g.visible = true; owner.g.position.set(HUMP.x, -0.42, HUMP.z); owner.g.rotation.set(0, 0, 0); }
function talk(t, on = 1) { owner.mouth.scale.set(1.2, on ? 1 + 2.5 * Math.abs(Math.sin(t * 11)) * (Math.sin(t * 2.3) > -0.6 ? 1 : 0) : 1, 1); }
function typing(t) { owner.arms.forEach((a, i) => a.rotation.set(-1.0 + Math.sin(t * 25 + i * 2) * 0.05, 0, (i ? 1 : -1) * 0.12)); }

// ---------- laptop: base + lid (pivot on the hinge, screen faces the human at -z)
const laptop = new THREE.Group(); scene.add(laptop);
const LW = 0.62, LH = 0.4, LD = 0.42;
mesh(new THREE.BoxGeometry(LW, 0.025, LD), M(0xb9bcc4, { roughness: 0.35, metalness: 0.4 }), 0, 0.0125, 0, laptop);
mesh(new THREE.PlaneGeometry(LW * 0.88, LD * 0.5), M(0x2a2b30, { roughness: 0.6 }), 0, 0.026, -0.04, laptop).rotation.x = -Math.PI / 2;
const lid = new THREE.Group(); lid.position.set(0, 0.025, LD / 2); laptop.add(lid); lid.rotation.x = 0.22;
mesh(new THREE.BoxGeometry(LW, LH, 0.015), M(0xb9bcc4, { roughness: 0.35, metalness: 0.4 }), 0, LH / 2, 0, lid);
const screenTex = canvasTex(640, 412, () => {});
const scr = mesh(new THREE.PlaneGeometry(LW * 0.94, LH * 0.92), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }), 0, LH / 2, -0.0085, lid); scr.rotation.y = Math.PI; scr.castShadow = false;
mesh(new THREE.CircleGeometry(0.045, 24), new THREE.MeshBasicMaterial({ color: 0xf4f4f4 }), 0, LH / 2, 0.0085, lid).castShadow = false;   // logo on the back
const LAPP = V(DX - 0.05, TOP, DZ - 0.02);
function laptopAt(x) { laptop.position.set(x, TOP, LAPP.z); }

// ---------- the Zoom screen, drawn on a canvas every frame
function rr(g, x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
function drawScreen(o) {
  const g = screenTex.userData.g, t = o.t || 0; g.save();
  g.fillStyle = '#1c1d22'; g.fillRect(0, 0, 640, 412);
  g.fillStyle = '#ffffff'; g.font = 'bold 20px sans-serif'; g.textAlign = 'left'; g.fillText('Weekly sync  •  9:00 AM', 14, 26);
  g.fillStyle = '#ff4040'; g.beginPath(); g.arc(612, 19, 7, 0, 7); g.fill();
  // boss tile
  g.save(); g.beginPath(); g.roundRect(10, 38, 306, 290, 14); g.clip();
  g.fillStyle = '#8ea4ba'; g.fillRect(10, 38, 306, 290); g.fillStyle = '#6d5a48'; g.fillRect(10, 110, 306, 12); g.fillStyle = '#c94f4f'; g.fillRect(40, 80, 30, 30); g.fillStyle = '#4f8fc9'; g.fillRect(250, 86, 22, 24);
  g.fillStyle = '#23232b'; g.beginPath(); g.ellipse(163, 340, 115, 95, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(140, 250); g.lineTo(186, 250); g.lineTo(163, 290); g.fill();
  g.fillStyle = '#b02a2a'; g.beginPath(); g.moveTo(156, 255); g.lineTo(170, 255); g.lineTo(174, 310); g.lineTo(163, 322); g.lineTo(152, 310); g.fill();
  g.fillStyle = '#e0b48c'; g.beginPath(); g.arc(163, 180, 66, 0, 7); g.fill();
  g.fillStyle = '#111'; g.fillRect(118, 165, 38, 22); g.fillRect(170, 165, 38, 22); g.fillRect(150, 170, 26, 5);
  const bm = o.boss || 'talk'; g.strokeStyle = '#111'; g.lineWidth = 6; g.lineCap = 'round';
  if (bm == 'talk') { g.fillStyle = '#5a1a1a'; g.beginPath(); g.ellipse(163, 215, 18, 3 + 9 * Math.abs(Math.sin(t * 9)), 0, 0, 7); g.fill(); }
  if (bm == 'frown') { g.beginPath(); g.arc(163, 230, 18, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke(); g.beginPath(); g.moveTo(118, 150); g.lineTo(152, 160); g.moveTo(208, 150); g.lineTo(174, 160); g.stroke(); }
  if (bm == 'shock') { g.fillStyle = '#5a1a1a'; g.beginPath(); g.ellipse(163, 220, 20, 26, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(118, 140); g.lineTo(152, 146); g.moveTo(208, 140); g.lineTo(174, 146); g.stroke(); }
  if (bm == 'smile') { g.beginPath(); g.arc(163, 200, 26, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
  if (o.bossCat) {   // the boss's grey cat (sunglasses) strolls into his camera
    const x = lerp(-120, 175, o.bossCat); g.save(); g.translate(x, 262);
    g.fillStyle = '#8e8e9e'; g.beginPath(); g.ellipse(0, 70, 92, 70, 0, 0, 7); g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 70, -40); g.lineTo(s * 40, -110); g.lineTo(s * 12, -55); g.fill(); }
    g.beginPath(); g.arc(0, -20, 72, 0, 7); g.fill(); g.fillStyle = '#e8e8f0'; g.beginPath(); g.ellipse(0, 10, 34, 22, 0, 0, 7); g.fill();
    g.fillStyle = '#111'; g.fillRect(-58, -42, 46, 26); g.fillRect(12, -42, 46, 26); g.fillRect(-14, -38, 28, 5);
    g.fillStyle = '#ff8fa3'; g.beginPath(); g.arc(0, 2, 7, 0, 7); g.fill(); g.restore(); }
  g.restore();
  rr(g, 18, 296, 70, 26, 8, 'rgba(0,0,0,0.55)'); g.fillStyle = '#fff'; g.font = 'bold 17px sans-serif'; g.fillText('Boss', 30, 315);
  // "you" tile
  g.save(); g.beginPath(); g.roundRect(324, 38, 306, 290, 14); g.clip();
  g.fillStyle = '#6b7bb0'; g.fillRect(324, 38, 306, 290);
  const ym = o.you || 'face';
  if (ym == 'face') {
    g.fillStyle = '#4a78c8'; g.beginPath(); g.ellipse(477, 345, 120, 95, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#f1c9a5'; g.beginPath(); g.arc(477, 185, 64, 0, 7); g.fill();
    g.fillStyle = '#3b2a20'; g.beginPath(); g.arc(477, 170, 68, Math.PI * 1.05, Math.PI * 1.95); g.fill();
    g.fillStyle = '#111'; g.beginPath(); g.arc(453, 190, 7, 0, 7); g.arc(501, 190, 7, 0, 7); g.fill();
    g.fillStyle = '#5a1a1a'; g.beginPath(); g.ellipse(477, 222, 14, 2 + 7 * Math.abs(Math.sin(t * 10)), 0, 0, 7); g.fill(); }
  if (ym == 'fur') {
    g.fillStyle = '#f2994a'; g.fillRect(324, 38, 306, 290); g.strokeStyle = '#c86f2a'; g.lineWidth = 22;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(330 + i * 60, 30); g.quadraticCurveTo(360 + i * 60, 180, 320 + i * 60, 340); g.stroke(); }
    g.strokeStyle = '#f2994a'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(470, 330); g.quadraticCurveTo(560 + Math.sin(t * 6) * 30, 250, 600, 150); g.stroke(); }
  if (ym == 'boxers') {
    g.fillStyle = '#4a78c8'; g.fillRect(324, 38, 306, 70);
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(360, 100, 234, 150, 20); g.fill();
    g.fillStyle = '#ff3b5c'; for (let x = 385; x < 590; x += 45) for (let y = 125; y < 245; y += 40) { g.beginPath(); g.arc(x - 6, y, 8, 0, 7); g.arc(x + 6, y, 8, 0, 7); g.moveTo(x - 14, y + 3); g.lineTo(x, y + 18); g.lineTo(x + 14, y + 3); g.fill(); }
    g.fillStyle = '#f1c9a5'; g.fillRect(385, 250, 70, 80); g.fillRect(500, 250, 70, 80);
    g.fillStyle = 'rgba(90,40,20,0.85)'; g.beginPath(); g.ellipse(470, 170, 52, 30, 0.3, 0, 7); g.fill(); }
  g.restore();
  rr(g, 332, 296, 60, 26, 8, 'rgba(0,0,0,0.55)'); g.fillStyle = '#fff'; g.font = 'bold 17px sans-serif'; g.fillText('You', 344, 315);
  // bottom bar
  if (o.chat) { rr(g, 14, 340, 612, 60, 12, '#ffffff'); g.fillStyle = '#111'; g.font = 'bold 26px sans-serif'; g.fillText('You: ' + o.chat, 30, 380); }
  else { rr(g, 250, 352, 140, 44, 12, '#e23b3b'); g.fillStyle = '#fff'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('Leave', 320, 381); }
  g.restore(); screenTex.needsUpdate = true;
}

// ---------- cat extras
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function walk(t) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.04; cat.body.rotation.z = Math.sin(t * 14) * 0.05; }
function arc(a, b, k, h) { const p = vl(a, b, k); p.y += Math.sin(k * Math.PI) * h; return p; }

const CATR = V(DX + 0.52, TOP, DZ + 0.05), CATL = V(DX - 0.5, TOP, DZ + 0.05);
const CUPP = V(DX - 0.1, TOP, DZ - 0.22), CATC = V(DX - 0.62, TOP, DZ + 0.02), HZ2 = HUMP.z - 0.45;
const camFront = (k = 0) => setCam(vl(V(DX, 1.75, 1.15), V(DX, 1.65, 0.75), k), V(DX, 1.05, DZ - 0.3), 50);
const camScreen = (k = 0, x = LAPP.x) => { owner.g.visible = false; cat.g.visible = false; cup.visible = false; setCam(vl(V(x, TOP + 0.2, LAPP.z - 0.9), V(x, TOP + 0.2, LAPP.z - 0.8), k), V(x, TOP + 0.1, LAPP.z + 0.2), 50); };

globalThis.epReset = (T) => {
  drawClockAM(); human.g.visible = false;
  cup.visible = true; cup.position.copy(CUPP); cup.rotation.set(0, 0, 0); cup.scale.setScalar(0.8);
  sitting(); owner.top.rotation.set(0, 0, 0); owner.head.rotation.set(0, 0, 0);
  owner.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.1)); owner.mouth.scale.set(1, 1, 1); owner.eyes.forEach(e => e.scale.set(1, 1, 1));
  owner.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  boxers.visible = false; legs.forEach(l => l.material.color.set(0x5a6f8f));
  laptopAt(LAPP.x); lid.rotation.x = 0.22;
  catMouth.visible = false; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03);
  cat.g.position.copy(CATR); cat.g.rotation.set(0, -0.4, 0);
  drawScreen({ t: T });
};

// 0 9 a.m. You just want attention.
S.push((t, D, sc) => {
  typing(t); talk(t);
  cat.g.position.copy(CATR); cat.g.rotation.set(0, -0.75, 0); cat.head.rotation.set(0.1, -0.35, 0.15 * Math.sin(t * 3));
  cat.eyes.forEach(e => e.scale.setScalar(1.5));
  const tp = ct(sc, 'want') - 0.1; if (t > tp) { cat.pawPivot.rotation.x = -1.2 + Math.sin((t - tp) * 12) * 0.35; }
  setCam(vl(V(DX + 0.15, 1.7, 1.05), V(DX + 0.25, 1.55, 0.55), eio(seg(t, 0, D))), V(DX + 0.15, 1.15, DZ - 0.3), 50);
});
// 1 But he's on a call with his boss.
S.push((t, D) => { drawScreen({ t, boss: 'talk', you: 'face' }); camScreen(eio(seg(t, 0, D))); });
// 2 So you walk across the keyboard.
S.push((t, D, sc) => {
  typing(t); talk(t, 0); owner.top.rotation.x = -0.12;
  const w = seg(t, 0.15, D - 0.1), x = lerp(CATR.x + 0.05, CATL.x + 0.05, w);
  cat.g.position.set(x, TOP + 0.02, LAPP.z - 0.05); cat.g.rotation.set(0, -Math.PI / 2, 0); if (w > 0 && w < 1) walk(t); smug();
  const n = Math.floor(seg(t, 0.4, D) * 24); drawScreen({ t, boss: t > 1.2 ? 'frown' : 'talk', you: 'face', chat: 'kkkkkkjjjjjjj;;;;;;;;hhhhhhh'.slice(0, n) });
  if (t > 1.2) { owner.eyes.forEach(e => e.scale.set(1.3, 1.3, 1)); }
  if (t > D * 0.58) { camScreen(eio(seg(t, D * 0.58, D))); return; }
  camFront(eio(seg(t, 0, D)));
});
// 3 And he f***ing moves the laptop. Without looking.
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.15, tw = ct(sc, 'Without');
  const m = eio(seg(t, tm, tm + 0.35));
  laptopAt(lerp(LAPP.x, LAPP.x + 0.42, m));
  owner.arms.forEach((a, i) => a.rotation.set(-1.05, 0, (i ? 1 : -1) * 0.12 - 0.35 * m)); talk(t);
  owner.head.rotation.y = 0; owner.eyes.forEach(e => e.scale.set(1, 1, 1));
  cat.g.position.copy(CATL); cat.g.position.z = LAPP.z - 0.05; cat.g.rotation.set(0, 0.3, 0);
  if (t > tm + 0.2) { shock(t, tm + 0.2); OV.shock = t - tm - 0.2; }
  if (t > tw) { catMouth.visible = false; angry(1); OV.anger = { level: 1, t: t - tw }; OV.shock = undefined; }
  drawScreen({ t, boss: 'talk', you: 'face' });
  if (t > tw) { setCam(vl(V(DX - 0.1, 1.6, -0.15), V(DX - 0.05, 1.58, -0.3), eio(seg(t, tw, D))), V(DX + 0.05, 1.3, -2.0), 50); return; }
  camFront();
});
// 4 So you sit on the laptop.
S.push((t, D) => {
  const LX = LAPP.x + 0.42; laptopAt(LX); talk(t, t < 0.8);
  const j = eio(seg(t, 0.1, 0.6));
  cat.g.position.copy(arc(V(CATL.x, TOP, LAPP.z - 0.05), V(LX, TOP + 0.03, LAPP.z - 0.08), j, 0.5)); cat.g.rotation.set(0, lerp(0.3, 0, j), 0);
  if (j >= 1) { smug(); cat.g.position.y += Math.max(0, Math.sin((t - 0.6) * 14) * 0.04 * Math.exp(-(t - 0.6) * 5)); cat.tail.rotation.y = Math.sin(t * 5) * 0.5; }
  owner.arms.forEach((a, i) => a.rotation.set(-0.9, 0, (i ? 1 : -1) * 0.1)); if (t > 0.8) { owner.eyes.forEach(e => e.scale.set(1.3, 0.5, 1)); owner.mouth.scale.set(1.6, 0.6, 1); }
  drawScreen({ t, boss: t > 0.9 ? 'frown' : 'talk', you: t > 0.6 ? 'fur' : 'face' });
  if (t > D * 0.62) { camScreen(eio(seg(t, D * 0.62, D)), LX); return; }
  setCam(vl(V(LX - 0.1, 1.7, 1.0), V(LX - 0.1, 1.6, 0.7), eio(seg(t, 0, D))), V(LX - 0.15, 1.1, DZ - 0.3), 50);
});
// 5 And he f***ing holds you off camera. With one hand!
S.push((t, D, sc) => {
  const LX = LAPP.x + 0.42; laptopAt(LX); talk(t);
  const th = ct(sc, 'f***ing') + 0.1, h = eio(seg(t, th, th + 0.5)), tw = ct(sc, 'With');
  owner.arms[1].rotation.set(-1.0 + Math.sin(t * 25) * 0.05, 0, 0.12);
  owner.arms[0].rotation.set(lerp(-0.6, -0.2, h), 0, lerp(-0.4, -1.72, h));
  const hp = hand(0), lapC = V(LX, TOP + 0.03, LAPP.z - 0.08), off = V(hp.x - 0.02, hp.y - 0.98, hp.z + 0.05);
  cat.g.position.copy(vl(lapC, off, h)); cat.g.rotation.set(0, 0.25, 0); angry(2); cat.tail.rotation.y = Math.sin(t * 9) * 0.6;
  if (h > 0.2) { cat.pawPivot.rotation.x = -0.6 + Math.sin(t * 16) * 0.5; cat.g.rotation.z = Math.sin(t * 7) * 0.12; }
  if (t > tw) { OV.anger = { level: 2, t: t - tw }; owner.head.rotation.y = 0; }
  drawScreen({ t, boss: 'talk', you: 'face' });
  setCam(V(DX - 0.15, 1.6, 1.4), V(DX - 0.2, 1.05, DZ - 0.3), 54);
});
// 6 So you knock his coffee into his lap.
S.push((t, D, sc) => {
  const LX = LAPP.x + 0.42; laptopAt(LX); talk(t); typing(t);
  cat.g.position.copy(CATC); cat.g.rotation.set(0, Math.PI / 2 - 0.15, 0); smug();
  const tk = ct(sc, 'knock') + 0.1, sw = seg(t, tk, tk + 0.25);
  cat.pawPivot.rotation.x = -1.4 * Math.sin(sw * Math.PI);
  const f = seg(t, tk + 0.15, tk + 0.95);
  if (f > 0) { cup.rotation.x = -2.0 * eout(seg(f, 0, 0.5)) - 0.6 * f; cup.position.set(CUPP.x, TOP + 0.05 * Math.sin(f * Math.PI) - 0.4 * f * f, CUPP.z - 0.42 * f); }
  if (f >= 1) { OV.splash = t - tk - 0.95; cup.visible = false; owner.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); owner.mouth.scale.set(2, 2.5, 1); }
  drawScreen({ t, boss: 'talk', you: 'face' });
  setCam(vl(V(DX + 0.05, 2.25, 0.55), V(DX, 2.15, 0.3), eio(seg(t, 0, D))), V(DX - 0.3, 0.85, DZ - 0.35), 50);
});
// 7 (scream) And he f***ing stands up. In his boxers! On camera!
S.push((t, D, sc) => {
  const LX = LAPP.x + 0.42; laptopAt(LX); cup.visible = false;
  const tu = 0.05, u = back(seg(t, tu, tu + 0.35)), tb = ct(sc, 'In') - 0.1, ton = ct(sc, 'On') - 0.05;
  owner.g.position.set(HUMP.x, lerp(-0.42, 0, Math.min(1, u)), lerp(HUMP.z, HZ2, seg(t, tu, tu + 0.35)));
  owner.top.rotation.x = Math.sin(t * 20) * 0.04;
  boxers.visible = true; legs.forEach(l => l.material.color.set(0xf1c9a5));
  owner.eyes.forEach(e => e.scale.set(1.6, 1.6, 1)); owner.mouth.scale.set(2, 3, 1); owner.brows.forEach(b => b.position.y = 0.17);
  owner.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * (1.2 + Math.sin(t * 22 + i) * 0.25)));
  cat.g.position.copy(CATC); cat.g.rotation.set(0, 0.9, 0); smug();
  OV.shake = t < 0.5;
  drawScreen({ t, boss: t > ton ? 'shock' : 'talk', you: 'boxers' });
  if (t > ton) { camScreen(eio(seg(t, ton, D)), LX); return; }
  if (t > tb) { setCam(V(DX - 0.15, 1.95, -0.35), V(DX + 0.05, 0.95, HZ2), 48); return; }
  setCam(V(DX, 1.75, 1.6), V(DX, 1.25, DZ - 0.5), 52, t < 0.5 ? 0.02 : 0); shakeT = t;
});
// 8 Now he finally looks at you.
S.push((t, D) => {
  const LX = LAPP.x + 0.42; laptopAt(LX); cup.visible = false;
  owner.g.position.set(HUMP.x, 0, HZ2); boxers.visible = true; legs.forEach(l => l.material.color.set(0xf1c9a5));
  const lk = eio(seg(t, 0.2, 0.7)); owner.head.rotation.set(0.45 * lk, -0.55 * lk, 0); owner.top.rotation.y = -0.25 * lk;
  owner.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.15)); owner.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.3; });
  cat.g.position.copy(CATC); cat.g.rotation.set(0, 0.9 + 1.6 * lk, 0); cat.head.rotation.x = -0.35 * lk;
  if (lk >= 1) { cat.eyes.forEach(e => e.scale.setScalar(1.45)); cat.head.rotation.z = Math.sin(t * 4) * 0.12; OV.hearts = t - 0.7; } else smug();
  drawScreen({ t, boss: 'shock', you: 'boxers' });
  setCam(vl(V(DX - 2.4, 1.85, -0.55), V(DX - 2.2, 1.8, -0.7), eio(seg(t, 0, D))), V(DX - 0.15, 1.3, -2.0), 50);
});
// 9 Then the boss's cat walks into the call.
S.push((t, D, sc) => {
  const LX = LAPP.x + 0.42; laptopAt(LX);
  const tc = ct(sc, 'walks') - 0.15;
  drawScreen({ t, boss: t > tc + 0.5 ? 'smile' : 'shock', you: 'boxers', bossCat: eout(seg(t, tc - 0.3, tc + 0.5)) });
  camScreen(eio(seg(t, 0, D)) * 0.6, LX - 0.08);
});
// 10 And he f***ing says, aww.
S.push((t, D, sc) => {
  const LX = LAPP.x + 0.42; laptopAt(LX); cup.visible = false;
  const ta = ct(sc, 'aww.') - 0.1, a = eio(seg(t, 0.05, 0.45));
  owner.g.position.set(HUMP.x, 0, HZ2); boxers.visible = true; legs.forEach(l => l.material.color.set(0xf1c9a5));
  owner.top.rotation.x = 0.35 * a; owner.head.rotation.set(0.2, 0.3 * a, 0.25 * Math.sin(t * 3) * a);
  owner.arms.forEach((a_, i) => a_.rotation.set(-2.2 * a, 0, (i ? 1 : -1) * 0.5 * a)); owner.eyes.forEach(e => e.scale.set(1, 0.35, 1)); owner.mouth.scale.set(1.4, 2.2, 1);
  drawScreen({ t, boss: 'smile', you: 'boxers', bossCat: 1 });
  cat.g.position.copy(CATC); cat.g.rotation.set(0, 0.6, 0);
  if (t > 0.35) { shock(t, 0.35); OV.shock = t - 0.35; }
  if (t > ta + 0.2) { catMouth.visible = false; angry(3); OV.shock = undefined; OV.anger = { level: 3, t: t - ta - 0.2 }; OV.red = 0.25 * Math.min(1, (t - ta - 0.2) * 3); }
  OV.loveScreen = t - 0.3;
  setCam(V(DX - 0.35, 1.7, 1.05), V(DX - 0.05, 1.2, DZ - 0.4), 52);
});
// 11 You just want attention. (cat alone in front, he coos at the laptop behind -> loops to the opening)
S.push((t, D) => {
  const LX = LAPP.x + 0.42; laptopAt(LX); cup.visible = false;
  owner.g.position.set(HUMP.x, 0, HZ2); boxers.visible = true; legs.forEach(l => l.material.color.set(0xf1c9a5));
  owner.top.rotation.x = 0.35; owner.head.rotation.set(0.2, 0.3, 0.25 * Math.sin(t * 3)); owner.arms.forEach((a, i) => a.rotation.set(-2.2, 0, (i ? 1 : -1) * 0.5)); owner.eyes.forEach(e => e.scale.set(1, 0.35, 1));
  drawScreen({ t, boss: 'smile', you: 'boxers', bossCat: 1 });
  cat.g.position.copy(CATC); cat.g.rotation.set(0, 0.25, 0); angry(4); cat.tail.rotation.y = Math.sin(t * 14) * 0.6;
  OV.anger = { level: 4, t: 1 }; OV.red = 0.2;
  setCam(vl(V(DX - 0.6, 1.55, 0.25), V(DX - 0.6, 1.5, 0.0), eio(seg(t, 0, D))), V(DX - 0.45, 1.25, DZ), 48);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '9 A.M. VS HIS BOSS'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  if (OV.shock !== undefined && cat.g.visible) { const [x, y] = headXY(); pop2d(ctx, '!', Math.min(800, x + 90), y - 200, 170, 0, back(Math.min(1, OV.shock / 0.15))); }
  if (OV.splash !== undefined) { const [x, y] = toScreen(V(HUMP.x, 0.75, HUMP.z + 0.3)); pop2d(ctx, 'SPLASH!', Math.min(700, Math.max(260, x)), y + 40, 120, -0.12, back(Math.min(1, OV.splash / 0.15)), '#c8843c'); }
  if (OV.loveScreen !== undefined && OV.loveScreen > 0) { const lt = OV.loveScreen; for (let i = 0; i < 3; i++) { const p = (lt * 0.7 + i * 0.33) % 1; const [x, y] = toScreen(laptop.position.clone().add(V(0, 0.6 + p * 0.5, -0.3)));
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); pop2d(ctx, '♥', Math.min(780, x + (i - 1) * 90), y, 90, 0, 1, '#ff5c8a'); ctx.restore(); } }
  if (OV.anger) {
    const [x, y] = headXY();
    const L = OV.anger.level, k = Math.min(1, Math.max(0, OV.anger.t) / 0.15), sc2 = (0.7 + L * 0.2) * k;
    ctx.save(); ctx.translate(Math.min(760, x + 150), y - 170); ctx.scale(sc2, sc2); ctx.rotate(Math.sin(t * 30) * 0.08);
    ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
  ctx.restore();
};
