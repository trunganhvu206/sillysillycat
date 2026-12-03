// EP4 — The box (Dale-style arms race: the cat claims a box, the human counters every move)

// ---------- daytime look (afternoon)
scene.background = new THREE.Color(0x9fc6ea);
hemi.intensity = 1.55; hemi.color.set(0xdfe8ff); moon.color.set(0xfff0dc); moon.intensity = 2.6;
{ const g = glass.material.map.userData.g; const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#5aa8f0'); gr.addColorStop(1, '#bfe3ff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 300);
  g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(70, 70, 34, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; for (const [x, y, r] of [[150, 120, 26], [180, 112, 32], [210, 124, 24], [60, 200, 20], [88, 194, 26]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  glass.material.map.needsUpdate = true; }
function drawClockPM() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('2:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }

// ---------- the human, standing
const owner = makeHuman({ shirt: 0x6ab04c });
const hand = (i) => { owner.g.updateMatrixWorld(true); return owner.arms[i].localToWorld(V(0, -0.62, 0)); };
const hands = () => vl(hand(0), hand(1), 0.5);

// ---------- cardboard boxes: yaw group -> tilt group (pivot on the -x bottom edge) -> content
const cardM = M(0xc8965a, { roughness: 0.9 }), cardIn = M(0xa87a45, { roughness: 0.95 }), tapeM = M(0xe2c48a, { roughness: 0.5 });
function makeBox(W, H, D, label) {
  const yaw = new THREE.Group(); scene.add(yaw);
  const tilt = new THREE.Group(); tilt.position.x = -W / 2; yaw.add(tilt);
  const c = new THREE.Group(); c.position.x = W / 2; tilt.add(c);
  const T = 0.025;
  mesh(new THREE.BoxGeometry(W, T, D), cardIn, 0, T / 2, 0, c);
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(T, H, D), cardM, s * (W / 2 - T / 2), H / 2, 0, c); mesh(new THREE.BoxGeometry(W, H, T), cardM, 0, H / 2, s * (D / 2 - T / 2), c); }
  const lab = mesh(new THREE.PlaneGeometry(W * 0.8, H * 0.6), new THREE.MeshBasicMaterial({ map: canvasTex(512, 256, label), transparent: true }), 0, H * 0.5, D / 2 + 0.002, c); lab.castShadow = false;
  const flaps = [];
  const fz = (s) => { const p = new THREE.Group(); p.position.set(0, H, s * D / 2); c.add(p); mesh(new THREE.BoxGeometry(W, T * 0.6, D * 0.45), cardM, 0, 0, s * D * 0.225, p); p.userData = { ax: 'x', s: s }; flaps.push(p); };
  const fx = (s) => { const p = new THREE.Group(); p.position.set(s * W / 2, H, 0); c.add(p); mesh(new THREE.BoxGeometry(W * 0.4, T * 0.6, D), cardM, s * W * 0.2, 0, 0, p); p.userData = { ax: 'z', s: s }; flaps.push(p); };
  fz(1); fz(-1); fx(1); fx(-1);
  const sheet = new THREE.Group(); scene.add(sheet);    // the folded-flat box
  mesh(new THREE.BoxGeometry(W * 1.45, 0.03, D * 1.35), cardM, 0, 0.015, 0, sheet);
  mesh(new THREE.BoxGeometry(W * 1.45, 0.032, 0.08), tapeM, 0, 0.016, 0, sheet);
  // pose: p, yaw, tilt (rad, + tips toward -x), flat 0..1, flap open 0..1
  function at(p, y = 0, tl = 0, flat = 0, open = 1) {
    sheet.visible = false; yaw.visible = flat < 0.98; yaw.position.copy(p); yaw.rotation.set(0, y, 0); tilt.rotation.set(0, 0, tl);
    c.scale.set(1 + flat * 0.45, 1 - flat * 0.94, 1 + flat * 0.35);
    flaps.forEach(f => { const a = lerp(lerp(Math.PI - 0.06, 0.5, open), 0, flat); if (f.userData.ax == 'x') f.rotation.set(-a * f.userData.s, 0, 0); else f.rotation.set(0, 0, a * f.userData.s); });
    if (flat >= 0.98) { sheet.visible = true; sheet.position.copy(p); sheet.rotation.set(0, y, 0); }
  }
  function hide() { yaw.visible = false; sheet.visible = false; }
  return { yaw, tilt, c, sheet, at, hide, W, H, D };
}
const arrows = (g, w, h) => { g.strokeStyle = '#3a2a18'; g.fillStyle = '#3a2a18'; g.lineWidth = 12;
  for (const x of [150, 362]) { g.beginPath(); g.moveTo(x, 200); g.lineTo(x, 70); g.stroke(); g.beginPath(); g.moveTo(x - 40, 95); g.lineTo(x, 40); g.lineTo(x + 40, 95); g.fill(); }
  g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('THIS WAY UP', 256, 245); };
const box = makeBox(0.9, 0.5, 0.72, arrows);
const bigBox = makeBox(1.15, 0.62, 0.9, (g, w, h) => { g.fillStyle = '#f4ead8'; g.fillRect(20, 20, w - 40, h - 40); g.fillStyle = '#7b52c7'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CAT BED', w / 2, 100); g.font = 'bold 50px sans-serif'; g.fillStyle = '#3a2a18'; g.fillText('PREMIUM  •  $200', w / 2, 185); });

// ---------- recycling bin: yaw -> tilt (pivot at the bottom centre)
const binYaw = new THREE.Group(); scene.add(binYaw);
const binTilt = new THREE.Group(); binYaw.add(binTilt);
{ const bm = M(0x2a72c8, { roughness: 0.5, side: THREE.DoubleSide });
  mesh(new THREE.CylinderGeometry(0.4, 0.33, 0.85, 36, 1, true), bm, 0, 0.425, 0, binTilt);
  mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.03, 36), bm, 0, 0.015, 0, binTilt);
  mesh(new THREE.TorusGeometry(0.4, 0.025, 8, 40), bm, 0, 0.85, 0, binTilt).rotation.x = Math.PI / 2;
  const lab = mesh(new THREE.PlaneGeometry(0.42, 0.21), new THREE.MeshBasicMaterial({ map: canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RECYCLE', w / 2, h / 2); }), transparent: true }), 0, 0.5, 0.385, binTilt);
  lab.rotation.x = -0.08; lab.castShadow = false;
  const junk = mesh(new THREE.BoxGeometry(0.5, 0.6, 0.02), cardM, 0.05, 0.75, -0.12, binTilt); junk.rotation.set(0.15, 0.2, 0.12); }
const binIn = new THREE.Object3D(); binIn.position.set(0, 0.28, 0); binTilt.add(binIn);
function binAt(p, tl = 0) { binYaw.visible = true; binYaw.position.copy(p); binYaw.rotation.set(0, 0, 0); binTilt.rotation.set(0, 0, tl); }
const BINP = V(1.95, 0, -1.65);

// ---------- the $200 cat bed
const catBed = new THREE.Group(); scene.add(catBed);
{ const pl = M(0x9b7fd4, { roughness: 1 });
  mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.08, 40), pl, 0, 0.04, 0, catBed);
  mesh(new THREE.TorusGeometry(0.42, 0.13, 16, 40), pl, 0, 0.15, 0, catBed).rotation.x = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 40), M(0xf0e6ff, { roughness: 1 }), 0, 0.1, 0, catBed); }
const CBP = V(-0.15, 0, -0.35), BIGP = V(1.05, 0, -0.55);

// ---------- cat extras
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function walk(t) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.04; cat.body.rotation.z = Math.sin(t * 14) * 0.05; }
function arc(a, b, k, h) { const p = vl(a, b, k); p.y += Math.sin(k * Math.PI) * h; return p; }

const BOXP = V(0.35, 0, -0.75);
const BEDP = V(-1.45, 0.97, -1.35);

globalThis.epReset = (T) => {
  drawClockPM(); human.g.visible = false; cup.visible = false;
  owner.g.visible = false; owner.g.position.set(0, 0, 0); owner.g.rotation.set(0, 0, 0); owner.top.rotation.set(0, 0, 0); owner.head.rotation.set(0, 0, 0);
  owner.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.1)); owner.mouth.scale.set(1, 1, 1); owner.eyes.forEach(e => e.scale.set(1, 1, 1));
  box.hide(); bigBox.hide(); binAt(BINP, 0); catBed.visible = false; catBed.scale.setScalar(1);
  catMouth.visible = false; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03);
};

// 0 A new box. It's yours now.
S.push((t, D, sc) => {
  const ty = ct(sc, 'yours') - 0.45;
  box.at(BOXP, 0, 0, 0, 1);
  const j = eio(seg(t, ty, ty + 0.55));
  if (t < ty) { cat.g.position.set(-0.45, 0, -0.25); cat.g.rotation.set(0, 1.0, 0); cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.head.rotation.y = -0.3; }
  else { cat.g.position.copy(arc(V(-0.45, 0, -0.25), V(BOXP.x, 0.03, BOXP.z), j, 0.9)); cat.g.rotation.set(0, lerp(1.0, 0, j), 0);
    if (j >= 1) { cat.eyes.forEach(e => e.scale.setScalar(1.35)); OV.hearts = t - ty - 0.55; } }
  setCam(vl(V(0.05, 1.35, 1.95), V(0.1, 1.15, 1.55), eio(seg(t, 0, D))), V(0.05, 0.45, -0.6), 52);
});
// 1 But he wants to recycle it.
S.push((t, D) => {
  box.at(BOXP, 0, 0, 0, 1);
  cat.g.position.set(BOXP.x, 0.03, BOXP.z); cat.g.rotation.set(0, 0, 0); cat.head.rotation.y = -0.6; angry(1);
  owner.g.visible = true; owner.g.position.set(lerp(-0.6, -0.15, eout(seg(t, 0, 0.7))), 0, -1.85); owner.g.rotation.y = 0.35;
  const pt = seg(t, 0.6, 0.9); owner.arms[0].rotation.set(lerp(0, -1.3, pt), 0, lerp(0.1, -0.5, pt)); owner.mouth.scale.set(1.6, 1, 1);
  setCam(V(0.75, 1.6, 2.6), V(0.75, 0.85, -1.2), 52);
});
// 2 So you sit in it.
S.push((t, D) => {
  box.at(BOXP, 0, 0, 0, 1);
  const s = eio(seg(t, 0.1, 0.6)); cat.g.position.set(BOXP.x, lerp(0.03, -0.05, s), BOXP.z); cat.g.rotation.set(0, 0, 0); smug(); cat.tail.rotation.y = 0;
  cat.head.rotation.z = Math.sin(t * 2) * 0.05;
  owner.g.visible = true; owner.g.position.set(-0.15, 0, -1.85); owner.g.rotation.y = 0.35; owner.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.9));
  setCam(vl(V(0.35, 1.2, 1.05), V(0.35, 1.12, 0.8), eio(seg(t, 0, D))), V(0.35, 0.68, -0.75), 50);
});
// 3 And he f***ing tips you out. And folds it flat.
S.push((t, D, sc) => {
  const tt = ct(sc, 'tips') - 0.05, tf = ct(sc, 'folds') - 0.1;
  const tip = eio(seg(t, tt, tt + 0.45)), back_ = eio(seg(t, tf, tf + 0.15)), fl = eio(seg(t, tf + 0.1, tf + 0.45));
  box.at(BOXP, 0, 1.45 * tip * (1 - back_), fl, 1 - fl);
  owner.g.visible = true; owner.g.position.set(BOXP.x + 1.05, 0, BOXP.z - 0.1); owner.g.rotation.y = -Math.PI / 2;
  owner.top.rotation.x = 0.45; owner.arms.forEach((a, i) => a.rotation.set(-0.9 - 0.4 * tip * (1 - fl), 0, (i ? 1 : -1) * 0.15)); owner.mouth.scale.set(2, 1.4, 1);
  if (t > tf) { owner.top.rotation.x = 0.6; owner.arms.forEach(a => a.rotation.x = -0.9 + Math.sin(t * 30) * 0.1); }
  const sl = eout(seg(t, tt + 0.2, tt + 0.7));
  const out = V(BOXP.x - 1.05, 0, BOXP.z + 0.15);
  cat.g.position.copy(vl(V(BOXP.x, 0.03, BOXP.z), out, sl)); cat.g.rotation.set(0, 0, lerp(0, 1.2, sl) * (sl < 1 ? 1 : 0));
  if (t > tt + 0.2) shock(t, tt + 0.2);
  if (sl >= 1) { cat.g.rotation.set(0, 0.9, 0); if (t > tf + 0.4) { catMouth.visible = false; angry(2); OV.anger = { level: 1, t: t - tf - 0.4 }; } }
  if (t > tt + 0.2 && t < tf + 0.4) OV.shock = t - tt - 0.2;
  setCam(V(0.0, 1.5, 2.3), V(0.05, 0.45, -0.75), 52, t > tf + 0.1 && t < tf + 0.5 ? 0.02 : 0); shakeT = t;
});
// 4 So you sit on the flat box.
S.push((t, D) => {
  box.at(BOXP, 0, 0, 1);
  const w = eio(seg(t, 0.05, 0.75)); cat.g.position.copy(vl(V(BOXP.x - 1.05, 0, BOXP.z + 0.15), V(BOXP.x, 0.03, BOXP.z), w));
  cat.g.rotation.set(0, w < 1 ? Math.PI / 2 : lerp(Math.PI / 2, 0, eio(seg(t, 0.75, 1.0))), 0); if (w < 1) walk(t); else smug();
  owner.g.visible = true; owner.g.position.set(BOXP.x + 1.2, 0, BOXP.z - 0.25); owner.g.rotation.y = -Math.PI / 2 + 0.2;
  owner.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.9)); owner.mouth.scale.set(1.4, 1, 1);
  setCam(vl(V(0.2, 1.0, 1.75), V(0.25, 0.9, 1.45), eio(seg(t, 0, D))), V(0.45, 0.45, -0.75), 50);
});
// 5 And he f***ing pulls it out from under you? Like a tablecloth.
S.push((t, D, sc) => {
  const tp = ct(sc, 'pulls') + 0.05, tl = ct(sc, 'Like') - 0.1;
  const pl = eout(seg(t, tp, tp + 0.22));
  owner.g.visible = true; owner.g.position.set(BOXP.x + 1.35, 0, BOXP.z); owner.g.rotation.y = -Math.PI / 2;
  owner.top.rotation.x = lerp(0.55, 0.05, pl); owner.arms.forEach(a => a.rotation.set(lerp(-0.8, -1.4, pl), 0, 0)); owner.mouth.scale.set(2, 1.4, 1);
  if (pl < 1) box.at(vl(BOXP, V(BOXP.x + 1.9, 0, BOXP.z), pl), 0, 0, 1);
  else { box.at(BOXP, 0, 0, 1); box.sheet.position.copy(hands()); box.sheet.position.y -= 0.35; box.sheet.rotation.set(0, -Math.PI / 2, Math.PI / 2); }
  const sp = eout(seg(t, tp, tp + 0.7));
  cat.g.position.set(BOXP.x, 0.03 - 0.03 * pl, BOXP.z); cat.g.rotation.set(0, sp * Math.PI * 2, 0);
  if (t > tp) { shock(t, tp); OV.shock = t - tp; OV.whoosh = t - tp; }
  if (t > tl) { catMouth.visible = false; cat.eyes.forEach((e, i) => e.scale.set(1.2, 1.2, 1)); cat.head.rotation.z = Math.sin(t * 9) * 0.18; cat.g.rotation.y = Math.sin(t * 6) * 0.15;
    OV.dizzy = t - tl;
    setCam(vl(V(BOXP.x + 0.1, 1.0, BOXP.z + 1.6), V(BOXP.x + 0.1, 0.95, BOXP.z + 1.35), eio(seg(t, tl, D))), V(BOXP.x, 0.7, BOXP.z), 46); return; }
  setCam(V(0.9, 1.45, 2.45), V(0.8, 0.6, -0.75), 52);
});
// 6 So you dive into the recycling bin.
S.push((t, D) => {
  binAt(BINP, 0);
  const j = eio(seg(t, 0.35, 1.1));
  const from = V(BOXP.x, 0, BOXP.z), into = V(BINP.x, 0.32, BINP.z + 0.02);
  cat.g.position.copy(arc(from, into, j, 1.2)); cat.g.rotation.set(lerp(0, 0.5, Math.sin(j * Math.PI)), 0.7 + j * 0.2, 0);
  if (j >= 1) { cat.g.rotation.set(0, -0.35, 0); smug(); cat.g.position.y += Math.max(0, Math.sin((t - 1.1) * 12) * 0.05 * Math.exp(-(t - 1.1) * 4)); }
  owner.g.visible = true; owner.g.position.set(0.35, 0, -2.4); owner.g.rotation.y = 0.6; owner.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.9));
  setCam(vl(V(0.75, 1.55, 1.25), V(0.95, 1.5, 0.95), eio(seg(t, 0, D))), V(1.55, 0.7, -1.4), 52);
});
// 7 And he f***ing pours you out onto the bed.
S.push((t, D, sc) => {
  const tp = ct(sc, 'pours') - 0.1;
  owner.g.visible = true; owner.g.position.set(-0.05, 0, -1.35); owner.g.rotation.y = -Math.PI / 2; owner.mouth.scale.set(2, 1.4, 1);
  owner.arms.forEach((a, i) => a.rotation.set(-1.75, 0, (i ? 1 : -1) * 0.25));
  const tl = eio(seg(t, tp, tp + 0.6));
  const h = hands(); binAt(V(h.x - 0.05, h.y - 0.25 + 0.2 * tl, h.z), 1.9 * tl);
  binTilt.updateMatrixWorld(true);
  const inBin = binIn.getWorldPosition(V());
  const f = seg(t, tp + 0.35, tp + 0.8);
  if (f <= 0) { cat.g.position.copy(inBin); cat.g.rotation.set(0, -Math.PI / 2, 1.9 * tl * 0.8); angry(2); }
  else { cat.g.position.copy(vl(inBin, BEDP, eio(f))); cat.g.position.y = lerp(inBin.y, BEDP.y, f * f); cat.g.rotation.set(0, -Math.PI / 2 + f * 2.2, lerp(1.5, 0, f)); shock(t, tp + 0.35);
    if (f >= 1) { const k = seg(t, tp + 0.8, tp + 1.0); cat.g.scale.set(1 + 0.3 * (1 - k), 1 - 0.3 * (1 - k), 1 + 0.3 * (1 - k)); OV.shock = t - tp - 0.8; } }
  setCam(V(0.5, 1.9, 1.55), V(-0.85, 0.95, -1.4), 50);
});
// 8 Then he buys you a 200 dollar bed.
S.push((t, D, sc) => {
  const tb = 0.3, t2 = ct(sc, '200') - 0.05;
  cat.g.position.copy(BEDP); cat.g.rotation.set(0, 0.9, 0); angry(2); cat.head.rotation.y = 0.2;
  catBed.visible = t > tb; catBed.position.copy(CBP); catBed.scale.setScalar(back(Math.min(1, (t - tb) / 0.3)));
  owner.g.visible = true; owner.g.position.set(0.75, 0, -0.95); owner.g.rotation.y = -0.9; owner.mouth.scale.set(2.2, 1.6, 1);
  const pr = eout(seg(t, tb, tb + 0.4)); owner.arms.forEach((a, i) => a.rotation.set(-0.6 * pr, 0, (i ? -1 : 1) * (0.1 + 0.6 * pr)));
  if (t > t2) OV.price = t - t2;
  setCam(vl(V(-0.05, 1.55, 2.3), V(-0.15, 1.45, 2.05), eio(seg(t, 0, D))), V(-0.5, 0.6, -0.85), 52);
});
// 9 It comes in a box?
S.push((t, D, sc) => {
  catBed.visible = true; catBed.position.copy(CBP); bigBox.at(BIGP, -0.35, 0, 0, 0.15);
  cat.g.position.copy(BEDP); cat.g.rotation.set(0, 1.0, 0); cat.head.rotation.y = 0.15;
  const tc = ct(sc, 'box?') - 0.15;
  if (t < tc) { angry(1); setCam(V(BIGP.x - 0.25, 0.95, BIGP.z + 1.45), V(BIGP.x + 0.05, 0.4, BIGP.z), 48); return; }
  cat.eyes.forEach(e => e.scale.setScalar(1.8)); catMouth.visible = true; catMouth.scale.set(0.8, 0.8, 0.4); OV.hearts = t - tc;
  cat.g.position.y += Math.abs(Math.sin((t - tc) * 10)) * 0.06;
  setCam(vl(V(BEDP.x + 1.2, 1.55, BEDP.z + 0.85), V(BEDP.x + 0.95, 1.5, BEDP.z + 0.65), eio(seg(t, tc, D))), V(BEDP.x, 1.5, BEDP.z), 46);
});
// 10 And he f***ing folds that one too.
S.push((t, D, sc) => {
  const tf = ct(sc, 'folds') - 0.05;
  catBed.visible = true; catBed.position.copy(CBP);
  const fl = eio(seg(t, tf, tf + 0.35)); bigBox.at(BIGP, -0.35, 0, fl, 0.15 * (1 - fl));
  owner.g.visible = true; owner.g.position.set(BIGP.x + 0.95, 0, BIGP.z - 0.45); owner.g.rotation.y = -Math.PI / 2 + 0.4; owner.mouth.scale.set(1.4, 1, 1);
  owner.top.rotation.x = 0.5 + 0.15 * Math.sin(fl * Math.PI); owner.arms.forEach(a => a.rotation.set(-0.95 + 0.4 * fl, 0, 0));
  const r = eout(seg(t, 0.0, 0.85)); const stop = V(0.3, 0, 0.2);
  cat.g.position.copy(arc(V(BEDP.x + 0.3, BEDP.y, BEDP.z + 0.3), stop, r, 0.25)); if (r >= 1) cat.g.position.y = 0;
  cat.g.position.y = Math.max(0, cat.g.position.y); cat.g.rotation.set(0, Math.PI / 2 - 0.2, 0);
  if (r < 1) { walk(t); cat.eyes.forEach(e => e.scale.setScalar(1.5)); }
  if (t > tf + 0.25) { shock(t, tf + 0.25); OV.shock = t - tf - 0.25; }
  if (t > tf + 0.9) { catMouth.visible = false; angry(4); OV.anger = { level: 3, t: t - tf - 0.9 }; OV.red = 0.3 * Math.min(1, (t - tf - 0.9) * 3); cat.head.rotation.z = Math.sin(t * 60) * 0.05; }
  shakeT = t;
  setCam(V(1.0, 1.5, 2.7), V(0.75, 0.45, -0.5), 50, t > tf + 0.2 && t < tf + 0.55 ? 0.02 : 0);
});
// 11 You just want the box. (cat in the $200 bed, staring at the flat box -> loops to the box on the rug)
S.push((t, D) => {
  catBed.visible = true; catBed.position.copy(CBP); bigBox.at(BIGP, -0.35, 0, 1);
  cat.g.position.set(CBP.x, 0.09, CBP.z); cat.g.rotation.set(0, 1.05, 0); angry(4); cat.tail.rotation.y = Math.sin(t * 14) * 0.6;
  OV.anger = { level: 4, t: 1 }; OV.red = 0.18;
  setCam(vl(V(0.6, 1.0, 1.3), V(0.5, 0.95, 1.05), eio(seg(t, 0, D))), V(0.2, 0.5, -0.45), 48);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = 'MY BOX. NOT RECYCLING.'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  if (OV.shock !== undefined) { const [x, y] = headXY(); pop2d(ctx, '!', Math.min(800, x + 90), y - 200, 170, 0, back(Math.min(1, OV.shock / 0.15))); }
  if (OV.whoosh !== undefined && OV.whoosh < 1.2) { const k = back(Math.min(1, OV.whoosh / 0.15)); pop2d(ctx, 'WHOOSH', 520, 1180, 110, -0.1, k); }
  if (OV.dizzy !== undefined) { const [x, y] = headXY(); ctx.save(); ctx.translate(x, y - 190); ctx.rotate(t * 4);
    for (let i = 0; i < 3; i++) { const a = i * 2.1; pop2d(ctx, '★', Math.cos(a) * 110, Math.sin(a) * 40, 70, 0, 1, '#ffd400'); } ctx.restore(); }
  if (OV.price !== undefined) { const [x, y] = toScreen(catBed.position.clone().add(V(0, 0.3, 0))); const k = back(Math.min(1, OV.price / 0.2));
    ctx.save(); ctx.translate(Math.min(700, Math.max(240, x)), y - 210); ctx.scale(k, k); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-150, -75, 300, 130, 24); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.font = '700 100px Pop'; ctx.fillText('$200', 0, 25); ctx.restore(); }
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
