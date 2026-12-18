// EP19 — His puzzle (Dale-style arms race: the cat wants one piece of his 1000 piece puzzle)

// ---------- afternoon look, clock 3:00 PM, day sky in the window
function drawClock3(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '3:00' : '3 00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }
glass.material = new THREE.MeshBasicMaterial({ map: canvasTex(256, 300, (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#4fa8ea'); r.addColorStop(1, '#bfe6ff'); g.fillStyle = r; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(180, 70, 30, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y] of [[60, 120], [120, 200]]) for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + i * 16, y + (i % 2) * 5, 18, 11, 0, 0, 7); g.fill(); } }) });
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Sp = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);

// ---------- dining table + chair (from EP9)
const TBY = 0.75, TCX = 0.55, TCZ = -0.35;
{ const wm = M(0x8a5a36, { roughness: 0.6 });
  mesh(B(1.1, 0.05, 0.78), wm, TCX, TBY - 0.025, TCZ);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(B(0.06, TBY - 0.05, 0.06), wm, TCX + 0.48 * sx, (TBY - 0.05) / 2, TCZ + 0.33 * sz); }
const chair = new THREE.Group(); scene.add(chair);
{ const cm = M(0x5e3b22, { roughness: 0.7 });
  mesh(B(0.44, 0.05, 0.44), cm, 0, 0.34, 0, chair);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(B(0.045, 0.34, 0.045), cm, 0.19 * sx, 0.17, 0.19 * sz, chair);
  mesh(B(0.05, 0.5, 0.44), cm, -0.21, 0.6, 0, chair); }
mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.3, 6), M(0x222222), TCX, 3.0, TCZ);
mesh(new THREE.ConeGeometry(0.22, 0.2, 24, 1, true), M(0x2a2a2a, { side: THREE.DoubleSide }), TCX, 2.3, TCZ);
mesh(Sp(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff1c8 }), TCX, 2.22, TCZ).castShadow = false;
const pendL = new THREE.PointLight(0xffd59a, 2.6, 5, 1.4); pendL.position.set(TCX, 2.1, TCZ); scene.add(pendL);

// ---------- the puzzle picture (sunset, sea, a little red boat) and the board that fills up
const PW = 0.62, PD = 0.46, PZ = V(0.42, TBY + 0.004, TCZ - 0.06), GC = 20, GR = 15, NC = GC * GR;
const pic = document.createElement('canvas'); pic.width = 620; pic.height = 460;
function paintPic(g, w, h) { const r = g.createLinearGradient(0, 0, 0, h * 0.62); r.addColorStop(0, '#5a3fa8'); r.addColorStop(0.5, '#ff6f91'); r.addColorStop(1, '#ffb347'); g.fillStyle = r; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe23a'; g.beginPath(); g.arc(w * 0.72, h * 0.3, h * 0.12, 0, 7); g.fill();
  const s = g.createLinearGradient(0, h * 0.6, 0, h); s.addColorStop(0, '#2f7fd0'); s.addColorStop(1, '#133f80'); g.fillStyle = s; g.fillRect(0, h * 0.6, w, h * 0.4);
  g.fillStyle = 'rgba(255,226,58,.55)'; for (let i = 0; i < 6; i++) g.fillRect(w * 0.64 + (i % 2) * 14, h * 0.63 + i * 18, w * 0.16 - (i % 2) * 28, 6);
  g.fillStyle = '#3f9a4a'; g.beginPath(); g.ellipse(w * 0.12, h * 0.64, w * 0.3, h * 0.12, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#d63a3a'; g.beginPath(); g.moveTo(w * 0.33, h * 0.74); g.lineTo(w * 0.47, h * 0.74); g.lineTo(w * 0.44, h * 0.79); g.lineTo(w * 0.36, h * 0.79); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w * 0.4, h * 0.73); g.lineTo(w * 0.4, h * 0.6); g.lineTo(w * 0.46, h * 0.72); g.fill(); }
paintPic(pic.getContext('2d'), 620, 460);
const SUN = Math.floor(0.3 * GR) * GC + Math.floor(0.72 * GC);     // the last piece: the middle of the sun
const order = []; { const k = []; for (let i = 0; i < NC; i++) { const c = i % GC, r = Math.floor(i / GC), edge = c == 0 || r == 0 || c == GC - 1 || r == GR - 1; k.push([i, (edge ? 0 : 1) + ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1]); } k.sort((a, b) => a[1] - b[1]); k.forEach(([i]) => { if (i != SUN) order.push(i); }); order.push(SUN); }
const boardT = canvasTex(620, 460, () => { }); let lastN = -1;
function drawPuzzle(n) { n = Math.round(n); if (n === lastN) return; lastN = n; const g = boardT.userData.g, cw = 620 / GC, ch = 460 / GR;
  g.fillStyle = '#e9e1cf'; g.fillRect(0, 0, 620, 460);
  for (let j = 0; j < n; j++) { const i = order[j], x = (i % GC) * cw, y = Math.floor(i / GC) * ch; g.drawImage(pic, x, y, cw, ch, x, y, cw, ch); }
  g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1.5; for (let c = 1; c < GC; c++) { g.beginPath(); g.moveTo(c * cw, 0); g.lineTo(c * cw, 460); g.stroke(); } for (let r = 1; r < GR; r++) { g.beginPath(); g.moveTo(0, r * ch); g.lineTo(620, r * ch); g.stroke(); }
  if (n == NC - 1) { const x = (SUN % GC) * cw, y = Math.floor(SUN / GC) * ch; g.fillStyle = '#2a2a2a'; g.fillRect(x, y, cw, ch); }
  boardT.needsUpdate = true; }
const board = mesh(new THREE.PlaneGeometry(PW, PD), new THREE.MeshStandardMaterial({ map: boardT, roughness: 0.8 }), PZ.x, PZ.y, PZ.z); board.rotation.x = -Math.PI / 2; board.castShadow = false;
// loose pieces around the board
const PCOL = [0xff6f91, 0x2f7fd0, 0xffb347, 0x5a3fa8, 0x3f9a4a, 0x133f80, 0xffe23a, 0xd63a3a];
const loose = []; for (let i = 0; i < 18; i++) { const p = mesh(B(0.034, 0.006, 0.032), M(PCOL[i % 8], { roughness: 0.6 }), 0, 0, 0); const a = i * 2.39; p.position.set(i < 11 ? 0.08 + i * 0.065 + Math.sin(a) * 0.012 : 0.82 + Math.sin(a) * 0.06, TBY + 0.003, i < 11 ? -0.04 + Math.cos(a) * 0.025 : -0.5 + (i - 11) * 0.06); p.rotation.y = a; loose.push(p); }
function looseLeft(k) { loose.forEach((p, i) => p.visible = i < Math.round(18 * k)); }
// the hero piece (the sun)
const hero = new THREE.Group(); scene.add(hero);
{ const y = M(0xffd21f, { roughness: 0.45, emissive: 0x553300, emissiveIntensity: 0.3 }); mesh(B(0.06, 0.009, 0.056), y, 0, 0, 0, hero); mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.009, 14), y, 0.037, 0, 0, hero); mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.009, 14), y, 0, 0, 0.035, hero); }
// the puzzle box (on the floor, lid leaning on it) — the cat sleeps in it later
const BXP = V(0.98, 0, 0.5), pbox = new THREE.Group(); scene.add(pbox); pbox.position.copy(BXP);
const lidT = canvasTex(512, 380, (g, w, h) => { g.drawImage(pic, 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.roundRect(20, 20, 230, 110, 18); g.fill(); g.fillStyle = '#d63a3a'; g.font = '700 88px Pop'; g.textAlign = 'center'; g.fillText('1000', 135, 108); g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 8; g.font = '700 46px Pop'; g.strokeText('PIECES', 135, 175); g.fillText('PIECES', 135, 175); });
{ const card = new THREE.MeshStandardMaterial({ color: 0x3a6fc0, roughness: 0.7, side: THREE.DoubleSide }); const w = 0.5, h = 0.13, d = 0.38;
  for (const s of [-1, 1]) { mesh(new THREE.PlaneGeometry(w, h), card, 0, h / 2, s * d / 2, pbox); mesh(new THREE.PlaneGeometry(d, h), card, s * w / 2, h / 2, 0, pbox).rotation.y = Math.PI / 2; } mesh(B(w, 0.01, d), M(0xe9e1cf), 0, 0.006, 0, pbox); }
const lid = new THREE.Group(); scene.add(lid);
{ mesh(B(0.52, 0.4, 0.02), [M(0x3a6fc0), M(0x3a6fc0), M(0x3a6fc0), M(0x3a6fc0), new THREE.MeshStandardMaterial({ map: lidT, roughness: 0.6 }), M(0x3a6fc0)], 0, 0.2, 0, lid); }
const LIDP = V(1.0, 0, 0.3);
// glass lid (scene 6+)
const glassLid = new THREE.Group(); scene.add(glassLid);
{ const gm = new THREE.MeshStandardMaterial({ color: 0xd8f4ff, transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.1, depthWrite: false }), em = M(0xffffff, { roughness: 0.2 }); const w = 0.7, h = 0.13, d = 0.54;
  mesh(B(w, h, d), gm, 0, h / 2, 0, glassLid).castShadow = false;
  for (const [x, z] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) mesh(B(0.012, h, 0.012), em, x * w / 2, h / 2, z * d / 2, glassLid);
  for (const s of [-1, 1]) { mesh(B(w, 0.012, 0.012), em, 0, h, s * d / 2, glassLid); mesh(B(0.012, 0.012, d), em, s * w / 2, h, 0, glassLid); }
  const sh = mesh(B(0.04, 0.002, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }), 0.1, h + 0.002, 0, glassLid); sh.rotation.y = 0.6; sh.castShadow = false; }
const GLP = V(PZ.x, TBY, PZ.z);
// $30 treat puzzle: a round plastic tray with coloured cups
const tray = new THREE.Group(); scene.add(tray); const TRP = V(0.55, 0, 0.62);
{ mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.05, 32), M(0x4fd07a, { roughness: 0.4 }), 0, 0.025, 0, tray); const cc = [0xff5a5a, 0xffd400, 0x4fb0ff, 0xff7ac8, 0xff9a3a, 0x9a6aff];
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.05, 16), M(cc[i], { roughness: 0.35 }), Math.cos(a) * 0.14, 0.07, Math.sin(a) * 0.14, tray); }
  mesh(Sp(0.06, 16, 10), M(0xffffff, { roughness: 0.3 }), 0, 0.07, 0, tray).scale.y = 0.6; }

// ---------- the human (sits at the table facing +x, from EP9)
const hb = makeHuman({ shirt: 0x6a5acd, legs: false }); hb.g.scale.setScalar(0.88);
const legs = [];
{ const pm = M(0x4a5a78), bk = M(0x111111, { roughness: 0.25 });
  for (const s of [-1, 1]) { const hip = new THREE.Group(); hip.position.set(0.14 * s, 0.9, 0); hb.g.add(hip);
    mesh(new THREE.CylinderGeometry(0.125, 0.115, 0.46, 14), pm, 0, -0.23, 0, hip);
    const knee = new THREE.Group(); knee.position.set(0, -0.46, 0); hip.add(knee);
    mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.44, 14), pm, 0, -0.22, 0, knee);
    mesh(B(0.2, 0.1, 0.32), bk, 0, -0.44, 0.06, knee);
    legs.push({ hip, knee }); } }
// reading glasses
{ const gm = M(0x222222, { roughness: 0.3 }); for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.065, 0.012, 8, 20), gm, 0.1 * s, 0.02, 0.29, hb.head); } mesh(B(0.07, 0.012, 0.012), gm, 0, 0.03, 0.3, hb.head); }
const handR = new THREE.Object3D(); handR.position.set(0, -0.62, 0); hb.arms[0].add(handR);
const handL = new THREE.Object3D(); handL.position.set(0, -0.62, 0); hb.arms[1].add(handL);
const HX = -0.3, HZ = TCZ, CHX = -0.32;
function sitStand(k) { hb.g.position.set(lerp(HX, -0.5, k), lerp(-0.31, 0, k), HZ); hb.g.rotation.set(0, Math.PI / 2, 0); legs.forEach(l => { l.hip.rotation.x = lerp(-Math.PI / 2, 0, k); l.knee.rotation.x = lerp(Math.PI / 2, 0, k); }); chair.position.set(lerp(CHX, -0.8, eout(k)), 0, HZ); }
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function focus() { hb.head.rotation.set(0.45, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.12; b.position.y = 0.11; }); }
function work(t, sp = 7, k = 1) { const a = Math.sin(t * sp), b = Math.sin(t * sp + 2.1); hb.arms[0].rotation.set(-1.15 - 0.18 * a * k, 0, 0.15 + 0.12 * b * k); hb.arms[1].rotation.set(-1.15 - 0.18 * b * k, 0, -0.15 - 0.12 * a * k); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.12; }); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3.4, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.15; }); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(Sp(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry() { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function sleepy() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function face(p, q) { return Math.atan2(q.x - p.x, q.z - p.z); }
function hop(a, b, j, h = 0.35) { const p = vl(a, b, eio(j)); p.y = lerp(a.y, b.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
function loaf(k = 1) { cat.body.scale.set(0.95 + 0.13 * k, 1.15 - 0.22 * k, 1 + 0.12 * k); cat.head.position.y = 0.74 - 0.1 * k; }
function flop(k) { // 0 = sitting on the board, 1 = lying on its side across the puzzle
  cat.g.rotation.set(0, 0, k * Math.PI / 2); cat.g.position.set(PZ.x + 0.06 + 0.2 * k, TBY + 0.19 * k, PZ.z + 0.02); }
const CF = V(0.78, 0, 0.3), CT = V(0.86, TBY, -0.12), mouthPiece = () => { cat.g.updateMatrixWorld(true); return cat.head.localToWorld(V(0, -0.12, 0.34)); };
function inBox() { cat.g.position.set(BXP.x, 0.015, BXP.z); cat.tail.visible = false; loaf(0.8); }

globalThis.epReset = (T) => {
  drawClock3(); cup.visible = false; human.g.visible = false; lamp.intensity = 0; shadeM.emissiveIntensity = 0;
  hemi.intensity = 1.7; hemi.color.set(0xfff4e0); hemi.groundColor.set(0x6a5040); moon.intensity = 2.3; moon.color.set(0xfff0d8); moon.position.set(4, 7, 5);
  drawPuzzle(170); looseLeft(1); board.visible = true;
  hero.visible = false; hero.rotation.set(0, 0.3, 0); hero.scale.setScalar(1); glassLid.visible = false; glassLid.position.copy(GLP); tray.visible = false; tray.position.copy(TRP); tray.rotation.set(0, 0, 0);
  pbox.visible = true; pbox.position.copy(BXP); pbox.scale.set(1, 1, 1); pbox.rotation.set(0, 0, 0); lid.position.copy(LIDP); lid.rotation.set(-0.35, 0.25, 0);
  sitStand(0); hb.g.visible = true; hb.top.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0); focus(); hb.arms.forEach((a, i) => { a.rotation.set(-1.15, 0, (i ? -1 : 1) * 0.15); a.scale.set(1, 1, 1); });
  catMouth.visible = false; cat.tail.visible = true; cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.head.scale.set(1, 1, 1); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CF); cat.g.rotation.y = face(CF, V(PZ.x, 0, PZ.z)) ; cat.tail.rotation.y = Math.sin(T * 5) * 0.4;
};
const LOOK = V(0.4, 0.75, -0.25);
const cams = (t, D, a, b, l = LOOK, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);

// 0 3 p.m. 1000 pieces. You won't stop till you steal one.
S.push((t, D, sc) => {
  const tp = ct(sc, '1000') - 0.1, ty = ct(sc, "won't") - 0.12; work(t);
  if (t < tp) { drawClock3(Math.floor(t * 4) % 2 == 0); setCam(V(-0.2, 2.88, lerp(-2.6, -2.95, seg(t, 0, tp))), V(-0.2, 2.86, -3.94), 50); return; }
  if (t < ty) { const r = t - tp; OV.k1000 = r - 0.05; cams(r, ty - tp, V(0.42, 1.75, 0.75), V(0.42, 1.55, 0.55), V(0.42, TBY, PZ.z - 0.02), 50); return; }
  const r = t - ty; hunt(); cat.head.rotation.set(-0.55, 0, Math.sin(t * 1.5) * 0.08); cat.tail.rotation.y = Math.sin(t * 7) * 0.6; OV.stare = r - 0.5;
  cams(r, D - ty, V(0.55, 1.05, 2.6), V(0.55, 1.05, 2.25), V(0.5, 0.65, -0.1));
});
// 1 So you bat one off the table.
const PE = V(0.58, TBY + 0.008, 0.0);
S.push((t, D, sc) => {
  const tb = ct(sc, 'bat'), tt = ct(sc, 'table.') - 0.05; work(t); hero.visible = true;
  cat.g.position.copy(CT); cat.g.rotation.y = face(CT, PE) ; hunt(); cat.head.rotation.x = -0.25;
  const push = seg(t, tb, tt); const p0 = V(0.7, TBY + 0.008, -0.05); hero.position.copy(vl(p0, PE, eio(push))); cat.pawPivot.rotation.x = -1.2 - 0.3 * Math.sin(push * Math.PI * 3);
  if (t > tt) { const u = seg(t, tt, tt + 0.5); cat.pawPivot.rotation.x = -1.9 * (1 - u); smug(); hero.position.set(PE.x - 0.12 * u, PE.y + 0.25 * Math.sin(u * Math.PI * 0.8), PE.z + 0.18 * u); hero.rotation.set(u * 6, u * 3, 0); OV.swat = t - tt; }
  cams(t, D, V(0.55, 1.35, 2.25), V(0.5, 1.3, 2.05), V(0.5, 0.9, -0.15));
});
// 2 And he f***ing catches it! Without looking!
S.push((t, D, sc) => {
  const tc = ct(sc, 'catches') + 0.15, tw = ct(sc, 'Without') - 0.05; hero.visible = true; cat.g.position.copy(CT); cat.g.rotation.y = face(CT, PE) ; focus();
  // catch pose: right hand out towards the camera, palm up
  const CP = [-1.2, 0, -0.95]; hb.arms[0].rotation.set(...CP); const H = W_(handR); H.y += 0.05; work(t, 7, 1);
  const k = eout(seg(t, tc - 0.2, tc));
  if (t < tc) { const u = seg(t, 0, tc), a = V(PE.x - 0.12, PE.y + 0.18, PE.z + 0.18); const p = vl(a, H, u); p.y += Math.sin(u * Math.PI) * 0.12; hero.position.copy(p); hero.rotation.set(t * 9, t * 5, 0); hb.arms[0].rotation.set(lerp(-1.15, CP[0], k), 0, lerp(0.15, CP[2], k)); hunt(); cat.head.rotation.x = -0.1; }
  else { const r = t - tc, back_ = seg(r, 0.9, 1.4); hb.arms[0].rotation.set(lerp(CP[0], -1.3, back_), 0, lerp(CP[2], 0.15, back_)); const h2 = W_(handR); h2.y += 0.03; hero.position.copy(back_ < 1 ? h2 : V(0.6, TBY + 0.006, -0.3)); hero.rotation.set(0, 0.3, 0); if (back_ >= 1) hero.visible = false; shock(t, tc); OV.catch = r; if (t > tw) { OV.nolook = t - tw; hb.eyes.forEach(e => e.scale.set(1, 0.2, 1)); smugH(); hb.head.rotation.set(0.45, 0, 0); } }
  cams(t, D, V(0.3, 1.35, 2.35), V(0.28, 1.32, 2.2), V(0.3, 1.05, -0.15), 50, t > tc && t < tc + 0.1 ? 0.02 : 0);
});
// 3 So you lie on the whole puzzle.
S.push((t, D, sc) => {
  const tl = ct(sc, 'lie') - 0.05, tw = ct(sc, 'whole'); work(t, 5, 0.6);
  if (t < tl) { cat.g.position.copy(CT); cat.g.rotation.y = -Math.PI / 2; angry(); }
  else { const j = seg(t, tl, tw); if (j < 1) { hop(CT, V(PZ.x + 0.06, TBY, PZ.z + 0.02), j, 0.12); cat.g.rotation.y = -Math.PI / 2 * (1 - j); } else { const k = back(seg(t, tw, tw + 0.3)); flop(k); smug(); OV.flop = t - tw; hb.arms.forEach((a, i) => a.rotation.set(-0.6, 0, (i ? -1 : 1) * 0.15)); hb.head.rotation.set(0.35, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 1.2, 1)); if (t > tw + 0.7) { OV.dots = t - tw - 0.7; } } }
  cams(t, D, V(0.45, 1.6, 1.85), V(0.45, 1.6, 1.6), V(0.42, 0.85, -0.35), 50, t > tw && t < tw + 0.1 ? 0.02 : 0);
});
// 4 And he f***ing builds around you!
S.push((t, D, sc) => {
  const tb = ct(sc, 'f***ing'), te = D - 0.5; flop(1); cat.tail.rotation.y = Math.sin(t * 8) * 0.3;
  const k = seg(t, tb, te); drawPuzzle(170 + 110 * k); looseLeft(1 - 0.6 * k);
  if (t > tb) { work(t, 26, 1.6); hb.eyes.forEach(e => e.scale.set(1, 0.3, 1)); OV.click = t - tb; cat.eyes.forEach((e, i) => e.scale.setScalar(1.5)); cat.head.rotation.y = Math.sin(t * 9) * 0.3; catMouth.visible = true; catMouth.scale.set(0.8, 0.9, 0.4); } else smug();
  if (t > te) { OV.done = t - te; work(t, 0, 0); hb.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? -1 : 1) * 0.15)); smugH(); }
  cams(t, D, V(0.42, 2.05, 1.2), V(0.42, 1.95, 1.0), V(0.42, TBY, -0.4));
});
// 5 So you grab a piece and run.
S.push((t, D, sc) => {
  const tg = ct(sc, 'grab'), tr = ct(sc, 'run.') - 0.2; drawPuzzle(280); looseLeft(0.4); work(t, 6, 0.7);
  if (t < tg) { flop(1 - eio(seg(t, 0, tg))); hunt(); }
  else { hero.visible = true; hero.rotation.set(1.2, 0.3, 0);
    if (t < tr) { flop(0); cat.g.rotation.y = 0.4; cat.head.rotation.x = 0.15; smug(); OV.yoink = t - tg; hero.position.copy(mouthPiece()); }
    else { const j = seg(t, tr, tr + 0.45); const a = V(PZ.x + 0.06, TBY, PZ.z + 0.02), b = V(0.9, 0, 0.35); if (j < 1) { hop(a, b, j, 0.25); cat.g.rotation.y = 0.9; } else { const r = t - tr - 0.45; cat.g.position.set(0.9 + r * 4, 0, 0.35 + r * 0.6); catWalk(t, 2); cat.g.rotation.y = 1.4; } hero.position.copy(mouthPiece()); hero.position.y -= 0.02; OV.zoom = t - tr - 0.3; if (t > tr + 0.3) { hb.head.rotation.set(0.1, -0.9, 0); hb.eyes.forEach(e => e.scale.set(1, 1.3, 1)); } } }
  cams(t, D, V(0.5, 1.5, 2.3), V(0.55, 1.4, 2.15), V(0.55, 0.7, -0.2));
});
// 6 And he f***ing puts a glass lid on it!
S.push((t, D, sc) => {
  const tp = ct(sc, 'puts'), tl = ct(sc, 'lid') + 0.05, ti = ct(sc, 'it!') + 0.05; drawPuzzle(280); looseLeft(0.4);
  const d = eio(seg(t, tp - 0.1, tl)); glassLid.visible = true; glassLid.position.set(GLP.x, GLP.y + 0.6 * (1 - d), GLP.z);
  hb.arms.forEach((a, i) => a.rotation.set(lerp(-1.6, -1.25, d), 0, (i ? -1 : 1) * 0.35)); if (d >= 1) { work(t, 0, 0); hb.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? -1 : 1) * 0.1)); smugH(); } else focus();
  if (t > tl) OV.clunk = t - tl;
  // the cat comes back, walks into the glass
  const C1 = V(1.0, TBY, -0.3), C2 = V(PZ.x + PW / 2 + 0.11, TBY, -0.3);
  if (t < ti - 0.3) { cat.g.position.copy(C1); cat.g.rotation.y = -Math.PI / 2; hunt(); }
  else { const j = seg(t, ti - 0.3, ti); cat.g.position.copy(vl(C1, C2, j)); cat.g.rotation.y = -Math.PI / 2; if (j < 1) { catWalk(t); hunt(); } else { const r = t - ti, s = Math.exp(-r * 7); cat.head.scale.set(1, 1, 1 - 0.35 * s); cat.g.position.x += 0.04 * (1 - Math.exp(-r * 10)); shock(t, 0); OV.bonk = r; if (r > 0.5) { angry(); catMouth.visible = false; OV.anger = r - 0.5; } } }
  cams(t, D, V(0.6, 1.5, 1.95), V(0.6, 1.45, 1.75), V(0.62, 0.85, -0.3), 50, t > ti && t < ti + 0.1 ? 0.02 : 0);
});
// 7 He buys you a 30 dollar treat puzzle.
S.push((t, D, sc) => {
  const t3 = ct(sc, '30') - 0.1; glassLid.visible = true; drawPuzzle(280); looseLeft(0.4); smugH(); hb.head.rotation.set(0.25, -0.7, 0); hb.arms[0].rotation.set(-0.6, 0, -0.5); hb.arms[1].rotation.set(-0.3, 0, -0.15);
  tray.visible = true; const d = seg(t, 0.05, 0.4); tray.position.set(TRP.x, 0.9 * (1 - d * d), TRP.z); tray.scale.set(1 + 0.15 * Math.exp(-(t - 0.4) * 8) * (d >= 1), 1 - 0.2 * Math.exp(-(t - 0.4) * 8) * (d >= 1), 1); OV.clack = t - 0.4;
  cat.g.position.set(0.18, 0, 0.42); cat.g.rotation.y = face(cat.g.position, TRP); cat.head.rotation.x = -0.3; cat.eyes.forEach(e => e.scale.setScalar(1.3)); if (t > t3) OV.price = t - t3;
  cams(t, D, V(0.45, 1.2, 2.75), V(0.45, 1.15, 2.55), V(0.45, 0.45, 0.2));
});
// 8 You sniff it... and sleep in his puzzle box.
S.push((t, D, sc) => {
  const ta = ct(sc, 'sleep') - 0.1, tb = ct(sc, 'box.') - 0.15; glassLid.visible = true; drawPuzzle(280); looseLeft(0.4); tray.visible = true; smugH(); hb.head.rotation.set(0.25, -0.7, 0);
  const S0 = V(0.18, 0, 0.42), S1 = V(0.3, 0, 0.47), top = V(BXP.x, 0.2, BXP.z);
  if (t < ta) { const w = seg(t, 0, 0.3); cat.g.position.copy(vl(S0, S1, w)); if (w < 1) catWalk(t); cat.g.rotation.y = face(S1, TRP); cat.head.rotation.set(-0.45, 0, Math.sin(t * 12) * 0.09); OV.sniff = t - 0.2; if (t > ta - 0.5) { cat.head.rotation.set(0, 0.5, 0); smug(); OV.nah = t - ta + 0.5; } }
  else { const j = seg(t, ta, tb); if (j < 1) { hop(S1, top, j, 0.3); cat.g.rotation.y = lerp(face(S1, TRP), Math.PI, eout(j)); hunt(); } else { const k = back(seg(t, tb, tb + 0.25)); inBox(); loaf(0.8 * k); cat.g.position.y = 0.015 + 0.2 * (1 - k); cat.g.rotation.y = Math.PI * 0.85; sleepy(); pbox.scale.set(1 + 0.06 * Math.sin(k * 3), 1 - 0.1 * Math.sin(cl(k) * Math.PI), 1); OV.plop = t - tb; if (t > tb + 0.5) { OV.zzz = t - tb - 0.5; hb.eyes.forEach(e => e.scale.set(1, 0.15, 1)); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.z = 0; OV.sigh = t - tb - 0.5; } } }
  cams(t, D, V(0.65, 1.15, 2.55), V(0.7, 1.1, 2.35), V(0.72, 0.4, 0.3));
});
// 9 999 pieces. And he f***ing can't find the last one!
S.push((t, D, sc) => {
  const ta = ct(sc, 'And') - 0.1; drawPuzzle(NC - 1); looseLeft(0); tray.visible = true; inBox(); sleepy(); cat.g.rotation.y = Math.PI * 0.85;
  if (t < ta) { focus(); hb.arms.forEach((a, i) => a.rotation.set(-1.25, 0, (i ? -1 : 1) * 0.15)); OV.c999 = t; setCam(vl(V(0.42, 1.45, 0.3), V(0.42, 1.3, 0.15), eio(seg(t, 0, ta))), V(0.42, TBY, PZ.z - 0.05), 50); return; }
  const r = t - ta, s = eio(seg(r, 0, 0.35)); sitStand(s); shockH(); hb.head.rotation.set(0.1, Math.sin(r * 6) * 0.6, 0); hb.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? -1 : 1) * (0.4 + 0.5 * Math.abs(Math.sin(r * 5 + i))))); hb.top.rotation.x = 0.25 * seg(r, 0.4, 0.8);
  OV.where = r - 0.6; OV.zzz = r;
  cams(r, D - ta, V(0.2, 1.45, 2.9), V(0.25, 1.4, 2.65), V(0.2, 0.85, -0.1));
});
// 10 It's on your back. You won't stop till you steal one. (loops to the top)
S.push((t, D, sc) => {
  const tk = ct(sc, 'back.'), ty = ct(sc, "won't") - 0.1; drawPuzzle(NC - 1); looseLeft(0); tray.visible = true; inBox(); cat.g.rotation.y = Math.PI * 0.85;
  sitStand(1); hb.top.rotation.x = 0.25; shockH(); hb.head.rotation.set(0.2, Math.sin(t * 5) * 0.5, 0); hb.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? -1 : 1) * 0.6));
  // the sun piece, stuck in the fur on the upper back
  hero.visible = true; cat.g.updateMatrixWorld(true); const bp = cat.g.localToWorld(V(0.02, 0.6, -0.2)); hero.position.copy(bp); hero.rotation.set(-0.45, Math.PI * 0.85 + 0.4, 0.2); hero.scale.setScalar(1.7);
  if (t < ty) { sleepy(); if (t > tk - 0.15) OV.ring = t - tk + 0.15; }
  else { const q = eout(seg(t, ty, ty + 0.3)); cat.eyes.forEach(e => e.scale.setScalar(1.45)); cat.head.rotation.set(-0.35 * q, 0, 0); OV.badge = t - ty - 0.1; }
  cams(t, D, V(1.75, 1.25, 1.55), V(1.6, 1.2, 1.4), V(0.85, 0.42, 0.35));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.font = `700 ${size}px Pop`; const hw = ctx.measureText(txt).width / 2 + size / 8; x = Math.min(845 - hw, Math.max(35 + hw, x)); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
const pk = x => back(Math.min(1, Math.max(0, x) / 0.14));
function badge(ctx, txt, x, y, s, col, size = 76) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = `700 ${size}px Pop`; const w = ctx.measureText(txt).width; ctx.fillStyle = col; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2 - 34, -size * 0.87, w + 68, size * 1.53, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillText(txt, 0, size * 0.26); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '3 P.M. VS 1000 PIECES'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 340); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const heroXY = () => { hero.updateMatrixWorld(true); return toScreen(hero.getWorldPosition(V())); };
  const cy = y => Math.max(300, y);
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  const P = (k, d, txt, xy, dx, dy, size, rot, col) => { if (on(k, d)) pop2d(ctx, txt, xy[0] + dx, cy(xy[1] + dy), size, rot, pk(OV[k]), col); };
  const flick = (k, d, words, xy, dx, dy, size, col, sp = 7) => { if (on(k, d)) { const n = Math.floor(OV[k] * sp); pop2d(ctx, words[n % words.length], xy[0] + (n % 2 ? dx : -dx), cy(xy[1] + dy - (n % 2) * 30), size, n % 2 ? 0.1 : -0.1, 1, col); } };
  if (on('k1000')) badge(ctx, '1000 PIECES', 425, 560, pk(OV.k1000), '#3a6fc0', 90);
  P('stare', 99, '...', headXY(), 0, -200, 140, 0, '#fff');
  P('swat', 0.6, 'SWAT', headXY(), 40, -230, 140, -0.08, '#ffd400');
  P('catch', 0.7, 'CATCH', heroXY(), -40, -170, 140, -0.08, '#8fe8ff');
  P('nolook', 99, '*not looking*', humXY(), 30, -240, 80, 0.05, '#fff');
  P('flop', 0.7, 'FLOP', headXY(), 60, -200, 150, -0.08, '#ffd400');
  P('dots', 99, '...', humXY(), 0, -230, 130, 0, '#fff');
  flick('click', 99, ['click', 'CLICK', 'click click', 'CLICK'], humXY(), 90, -230, 100, '#8fe8ff', 9);
  P('done', 99, 'done.', humXY(), 0, -330, 95, -0.06, '#fff');
  P('yoink', 99, 'YOINK', headXY(), 30, -220, 140, -0.08, '#ffd400');
  P('zoom', 0.9, 'ZOOM', headXY(), -60, -200, 150, -0.1, '#ff9a3a');
  P('clunk', 0.6, 'CLUNK', toScreen(V(PZ.x, TBY + 0.4, PZ.z)), 0, 0, 130, 0.06, '#8fe8ff');
  P('bonk', 0.7, 'BONK', headXY(), 40, -220, 160, -0.1, '#ffd400');
  P('clack', 0.6, 'CLACK', toScreen(V(TRP.x, 0.3, TRP.z)), 0, -60, 120, -0.06, '#8fe8ff');
  if (on('price')) { const s = pk(OV.price); ctx.save(); ctx.translate(330, 560); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(90, -70); ctx.lineTo(150, 0); ctx.lineTo(90, 70); ctx.lineTo(-150, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(100, 0, 13, 0, 7); ctx.fill(); ctx.font = '700 105px Pop'; ctx.fillText('$30', -30, 38); ctx.restore(); }
  flick('sniff', 0.6, ['sniff', 'sniff'], headXY(), 50, -170, 80, '#fff', 4);
  P('nah', 99, 'nah.', headXY(), 30, -200, 100, 0.06, '#fff');
  P('plop', 0.6, 'PLOP', headXY(), -40, -200, 130, -0.1, '#ffd400');
  if (on('zzz')) { for (let i = 0; i < 3; i++) { const p = ((OV.zzz * 0.7 + i / 3) % 1); const [x, y] = headXY(); ctx.globalAlpha = Math.sin(p * Math.PI); pop2d(ctx, 'z', x + 40 + p * 90, cy(y - 120 - p * 160), 60 + i * 14, -0.1, 1, '#fff'); } ctx.globalAlpha = 1; }
  P('sigh', 99, 'sigh...', humXY(), -40, -230, 85, 0.06, '#fff');
  if (on('c999')) badge(ctx, '999 / 1000', 425, 560, pk(OV.c999), '#3a6fc0', 100);
  flick('where', 99, ['WHERE?!', 'WHERE?!'], humXY(), 40, -230, 110, '#ff9a8a', 5);
  if (on('ring')) { const [x, y] = heroXY(); const s = pk(OV.ring); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#ff3a3a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(0, 0, 95, 75, -0.2, 0, 7); ctx.stroke(); ctx.restore(); pop2d(ctx, 'HERE', x + 120, cy(y - 120), 100, 0.1, s, '#ff5a4a'); }
  if (on('badge')) badge(ctx, '999 / 1000', 430, 1480, pk(OV.badge), '#e8283a');
  if (on('anger')) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 150), cy(y - 150)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.restore();
};
