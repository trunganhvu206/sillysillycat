// EP6 — Red dot (Dale-style arms race: the cat wants the red dot, the human in bed has the laser)

// ---------- evening look: lamp on, clock 10:00 PM
function drawClockPM() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('10:00', 225, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 452, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }

// ---------- ceiling (the dot needs somewhere to escape to)
const ceil = mesh(new THREE.PlaneGeometry(8, 6), M(0x8a97c4, { roughness: 0.95 }), 0, 3.7, -1); ceil.rotation.x = Math.PI / 2; ceil.castShadow = false;
const CEILY = 3.69;

// ---------- curtains on both sides of the window
const curtTex = canvasTex(128, 512, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 0.75 + 0.25 * Math.sin(x / w * Math.PI * 6); g.fillStyle = `rgb(${Math.round(200 * v)},${Math.round(60 * v)},${Math.round(70 * v)})`; g.fillRect(x, 0, 1, h); } });
const CURX = 3.65, CURZ = -3.86;
for (const x of [1.75, CURX]) mesh(new THREE.BoxGeometry(0.5, 3.5, 0.06), new THREE.MeshStandardMaterial({ map: curtTex, roughness: 0.9 }), x, 1.85, CURZ);
mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.5, 8), M(0x333333), 2.7, 3.63, -3.83).rotation.z = Math.PI / 2;

// ---------- bookshelf in the back-left corner, next to the bed
const SHX = -3.4, SHZ = -3.7, SHH = 2.2;
{ const sm = M(0x5a3b26, { roughness: 0.8 });
  mesh(new THREE.BoxGeometry(0.9, 0.04, 0.5), sm, SHX, SHH - 0.02, SHZ);
  for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.04, SHH, 0.5), sm, SHX + 0.43 * s, SHH / 2, SHZ);
  mesh(new THREE.BoxGeometry(0.9, SHH, 0.03), sm, SHX, SHH / 2, SHZ - 0.235);
  const cols = [0xd94f4f, 0x4f8fd9, 0xf2c14e, 0x6bbf59, 0x9b6bd9, 0xf28c4e];
  for (let r = 0; r < 4; r++) { const y = 0.05 + r * 0.54; mesh(new THREE.BoxGeometry(0.86, 0.03, 0.48), sm, SHX, y, SHZ);
    let x = SHX - 0.38; let k = r * 2; while (x < SHX + 0.34) { const bw = 0.05 + ((k * 37) % 5) * 0.012, bh = 0.3 + ((k * 53) % 4) * 0.04;
      mesh(new THREE.BoxGeometry(bw, bh, 0.3), M(cols[k % cols.length]), x + bw / 2, y + 0.015 + bh / 2, SHZ + 0.02); x += bw + 0.008; k++; } } }

// ---------- the human sits up in bed with the laser
const HUMP = V(-1.8, -0.16, -3.2);
const lap = mesh(new THREE.BoxGeometry(1.1, 0.26, 0.6), M(0xe0707f), -1.8, 0.86, -2.85);
const hand = (i) => { human.g.updateMatrixWorld(true); return human.arms[i].localToWorld(V(0, -0.62, 0)); };
function aimArm(i, target) { human.g.updateMatrixWorld(true); const sh = human.arms[i].getWorldPosition(V()); const d = target.clone().sub(sh).normalize(); human.arms[i].quaternion.setFromUnitVectors(V(0, -1, 0), d); }
function makeLaser(parent) { const g = new THREE.Group(); (parent || scene).add(g);
  mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.2, 12), M(0x2a2a30, { roughness: 0.3, metalness: 0.5 }), 0, 0, 0, g);
  mesh(new THREE.SphereGeometry(0.016, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2020 }), 0, -0.1, 0, g); return g; }
const laserA = makeLaser(human.arms[1]); laserA.position.set(0, -0.68, 0.02);
const laserB = makeLaser(human.arms[0]); laserB.position.set(0, -0.68, 0.02);
const laserW = makeLaser();
const scratches = []; for (let i = 0; i < 3; i++) { const s = mesh(new THREE.BoxGeometry(0.012, 0.16, 0.012), new THREE.MeshBasicMaterial({ color: 0xd01818 }), 0.06 + i * 0.045, 0.0, 0.29, human.head); s.rotation.z = 0.5; s.castShadow = false; scratches.push(s); }

// ---------- the red dot (sprites, so it reads on any surface) + a little red glow
const glowTex = canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,40,40,1)'); gr.addColorStop(0.35, 'rgba(255,0,0,0.5)'); gr.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const coreTex = canvasTex(64, 64, (g, w, h) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#ff5050'); gr.addColorStop(0.8, '#ff0000'); gr.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const dot = new THREE.Group(); scene.add(dot);
{ const gs = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); gs.scale.setScalar(0.32); dot.add(gs);
  const cs = new THREE.Sprite(new THREE.SpriteMaterial({ map: coreTex, depthWrite: false, toneMapped: false })); cs.scale.setScalar(0.075); dot.add(cs);
  const dl = new THREE.PointLight(0xff2020, 1.5, 0.9, 2); dot.add(dl); }
function dotAt(p, t, j = 0.012) { dot.visible = true; dot.position.copy(p); dot.position.x += Math.sin(t * 13) * j; dot.position.y += Math.cos(t * 17) * j * 0.6; dot.position.z += Math.sin(t * 11 + 1) * j * 0.6; }

// ---------- cat extras
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
function arc(a, b, k, h) { const p = vl(a, b, k); p.y += Math.sin(k * Math.PI) * h; return p; }

const CAT0 = V(0.35, 0, -1.0), DOT0 = V(1.05, 0.015, -0.7);
const CLIMB = V(CURX, 0, -3.5), DOTC = V(CURX, 3.05, CURZ + 0.05), DOTCEIL1 = V(2.95, CEILY, -2.7);
const SH = V(SHX + 0.05, SHH, SHZ + 0.08), MID = V(-2.55, 2.95, -3.15), DOTCEIL2 = V(-2.45, CEILY, -3.0);
const E = V(-1.8, 1.62, -2.6), FORE = V(-1.8, 2.2, -2.9);
const CATB = V(-1.46, 0.97, -2.2), LAND = V(-1.33, 0.995, -1.88);
const humanSit = () => { human.g.visible = true; human.g.position.copy(HUMP); human.top.rotation.set(0, 0, 0); human.eyes.forEach(e => e.scale.set(1, 1, 1)); };

globalThis.epReset = (T) => {
  drawClockPM(); lampOn(); cup.visible = false;
  humanSit(); human.head.rotation.set(0, 0, 0); human.eyes[0].position.x = -0.1; human.eyes[1].position.x = 0.1; human.mouth.scale.set(1, 1, 1);
  human.arms.forEach((a, i) => { a.quaternion.identity(); a.rotation.set(-0.15, 0, (i ? -1 : 1) * 0.1); });
  laserA.visible = true; laserB.visible = false; laserW.visible = false; scratches.forEach(s => s.visible = false);
  dot.visible = false; catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03);
  cat.g.position.copy(CAT0);
};

// 0 10 p.m. You just want the red dot.
S.push((t, D, sc) => {
  const dp = DOT0.clone().add(V(Math.cos(t * 3) * 0.12, 0, Math.sin(t * 4.2) * 0.07)); dotAt(dp, t, 0.004);
  aimArm(1, dp);
  cat.g.position.copy(CAT0); cat.g.rotation.y = face(CAT0, dp); cat.g.scale.set(1, 0.9, 1);
  cat.eyes.forEach(e => e.scale.setScalar(1.55)); cat.head.rotation.set(0.25, 0, 0);
  cat.body.rotation.z = Math.sin(t * 16) * 0.09; cat.tail.rotation.y = Math.sin(t * 10) * 0.7;
  setCam(vl(V(1.6, 1.05, 1.7), V(1.45, 0.95, 1.35), eio(seg(t, 0, D))), V(0.7, 0.45, -0.85), 50);
});
// 1 But it won't stop running.
const F1 = V(2.55, 0.015, -3.85), W1 = V(3.1, 1.6, -3.97);
S.push((t, D) => {
  const tp = 0.3, j = seg(t, tp, tp + 0.45), tr = tp + 0.15;
  const r = seg(t, tr, D - 0.2); let dp;
  if (r < 0.4) dp = vl(DOT0, F1, eio(r / 0.4)); else if (r < 0.7) dp = vl(F1, W1, eio((r - 0.4) / 0.3)); else dp = vl(W1, DOTC, eio((r - 0.7) / 0.3));
  dotAt(dp, t, r > 0 && r < 1 ? 0 : 0.006); aimArm(1, dp);
  const CL = V(0.95, 0, -0.72);
  cat.g.position.copy(arc(CAT0, CL, eout(j), 0.4)); cat.g.rotation.y = face(CAT0, DOT0);
  if (j > 0 && j < 1) { cat.g.rotation.x = -0.4 + 0.8 * j; cat.pawPivot.rotation.x = -2.4; }
  if (j >= 1) { const sq = Math.exp(-(t - tp - 0.45) * 8); cat.g.scale.set(1 + 0.3 * sq, 1 - 0.35 * sq, 1 + 0.3 * sq);
    cat.g.rotation.y = lerp(face(CAT0, DOT0), face(CL, dp), eio(seg(t, tp + 0.6, tp + 0.9))); cat.head.rotation.x = -0.3 * seg(t, tp + 0.6, D);
    shock(t, tp + 0.6); if (t > tp + 0.6) OV.shock = t - tp - 0.6; }
  setCam(vl(V(1.45, 0.95, 1.35), V(1.9, 1.5, 0.6), eio(seg(t, tp + 0.5, D))), vl(V(0.8, 0.4, -0.8), V(3.0, 2.0, -3.6), eio(seg(t, tp + 0.5, D))), 50);
});
// 2 So you climb the curtains.
S.push((t, D) => {
  dotAt(DOTC, t); aimArm(1, DOTC);
  const c = seg(t, 0.1, D - 0.15), y = lerp(0.1, 2.15, c);
  cat.g.position.set(CLIMB.x, y + (c > 0 && c < 1 ? Math.abs(Math.sin(t * 12)) * 0.05 : 0), CLIMB.z); cat.g.rotation.set(0, Math.PI, 0);
  cat.pawPivot.rotation.x = -2.7 + (c < 1 ? Math.sin(t * 12) * 0.35 : 0); cat.body.rotation.z = c < 1 ? Math.sin(t * 12) * 0.06 : 0;
  cat.head.rotation.x = -0.35; cat.tail.rotation.y = Math.sin(t * 8) * 0.5;
  setCam(vl(V(2.55, 0.9, -1.35), V(2.7, 1.25, -1.65), eio(seg(t, 0, D))), V(3.45, lerp(1.4, 2.55, eio(seg(t, 0, D))), -3.7), 52);
});
// 3 And it f***ing jumps to the ceiling!
S.push((t, D, sc) => {
  const tj = ct(sc, 'f***ing') + 0.1, tc = ct(sc, 'ceiling!');
  const k = eio(seg(t, tj, tj + 0.3)); const dp = arc(DOTC, DOTCEIL1, k, 0.15); dp.y = Math.min(dp.y, CEILY); dotAt(dp, t, k > 0 && k < 1 ? 0 : 0.01); aimArm(1, dp);
  cat.g.position.set(CLIMB.x, 2.15, CLIMB.z); cat.g.rotation.set(0, Math.PI, 0); cat.pawPivot.rotation.x = -2.7;
  const look = eio(seg(t, tj + 0.1, tj + 0.4)); cat.head.rotation.set(-0.35 - 0.5 * look, -0.9 * look, 0);
  if (t > tj + 0.15) { shock(t, tj + 0.15); OV.shock = t - tj - 0.15; }
  if (t > tc + 0.1) { catMouth.visible = false; angry(1); OV.shock = undefined; OV.anger = { level: 1, t: t - tc - 0.1 }; cat.tail.rotation.y = Math.sin(t * 14) * 0.6; }
  setCam(vl(V(2.2, 1.25, -0.9), V(2.25, 1.2, -1.05), eio(seg(t, 0, D))), V(3.2, 2.95, -3.15), 54);
});
// 4 So you launch off the bookshelf.
S.push((t, D, sc) => {
  dotAt(DOTCEIL2, t); aimArm(1, DOTCEIL2);
  const tl = ct(sc, 'launch') + 0.1, f = seg(t, tl, D);
  cat.g.rotation.y = Math.PI / 2;
  if (f <= 0) { cat.g.position.copy(SH); const cr = seg(t, 0, tl); cat.g.scale.set(1, 1 - 0.18 * cr, 1); cat.body.rotation.z = Math.sin(t * 18) * 0.1 * cr; cat.tail.rotation.y = Math.sin(t * 12) * 0.6; cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.head.rotation.x = -0.4; }
  else { cat.g.position.copy(arc(SH, MID, eout(f), 0.25)); cat.g.rotation.x = -0.55; cat.pawPivot.rotation.x = -2.8; cat.body.scale.set(0.9, 1.3, 0.95); cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.tail.rotation.set(0.6, 0, 0); }
  setCam(vl(V(-0.85, 2.0, 0.55), V(-0.95, 2.1, 0.15), eio(seg(t, 0, D))), V(-2.6, 2.55, -3.3), 50);
});
// 5 And it f***ing lands on his face!
S.push((t, D, sc) => {
  const tf = ct(sc, 'f***ing') + 0.1, tl = ct(sc, 'face!') + 0.1;
  const m = eio(seg(t, tf, tf + 0.3)); const dp = vl(DOTCEIL2, FORE, m);
  if (m < 1) aimArm(1, dp); else human.arms[1].rotation.set(-0.5, 0, -0.1);
  dotAt(dp, t, m > 0 && m < 1 ? 0 : 0.004);
  if (t > tf + 0.2) { human.eyes.forEach(e => { e.scale.set(1.3, 1.3, 1); }); human.eyes[0].position.x = -0.075; human.eyes[1].position.x = 0.075; human.head.rotation.x = -0.1; }
  const k = seg(t, 0, tl), p = vl(MID, E, k * k); p.y += Math.sin(k * Math.PI) * 0.12;
  cat.g.position.copy(p); cat.g.rotation.y = lerp(Math.PI / 2, Math.PI, eio(k)); cat.g.rotation.x = lerp(-0.55, 0, eio(k));
  cat.pawPivot.rotation.x = -2.8; cat.body.scale.set(0.9, 1.3, 0.95); cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.tail.rotation.set(0.6, 0, 0);
  if (t > tl) { human.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); OV.shake = true; }
  setCam(vl(V(-1.0, 2.35, 0.0), V(-1.05, 2.3, -0.2), eio(seg(t, 0, D))), V(-2.1, 2.4, -3.0), 58);
});
// 6 So you attack his face.
function attackPose(t, k = 1) {
  const sh = Math.sin(t * 18) * 0.28 * k;
  human.head.rotation.set(-0.1, sh, 0); human.mouth.scale.set(1.6, 3, 1);
  human.arms.forEach((a, i) => a.rotation.set(-2.5 + Math.sin(t * 20 + i * 2) * 0.35, 0, (i ? -1 : 1) * (0.35 + Math.sin(t * 17 + i) * 0.2)));
  cat.g.position.copy(E); cat.g.position.x += sh * 0.3; cat.g.position.y += Math.abs(Math.sin(t * 22)) * 0.03; cat.g.rotation.set(0, Math.PI + sh * 0.5, 0);
  cat.pawPivot.rotation.x = -2.6 + Math.sin(t * 24) * 0.7; cat.tail.rotation.y = Math.sin(t * 16) * 0.8; angry(2);
}
S.push((t, D) => {
  attackPose(t, seg(t, 0, 0.3)); laserA.visible = true;
  OV.swipe = t;
  setCam(vl(V(0.1, 2.25, -1.2), V(-0.05, 2.2, -1.4), eio(seg(t, 0, D))), V(-1.85, 2.0, -2.85), 50);
});
// 7 (scream) He drops the laser. You got it!
S.push((t, D, sc) => {
  const td = ct(sc, 'drops') + 0.05, tg = ct(sc, 'You') - 0.15;
  attackPose(t); scratches.forEach((s, i) => s.visible = true);
  if (t > td) {
    laserA.visible = false; laserW.visible = true;
    human.arms[1].rotation.set(-2.5, 0, -0.35); const h0 = hand(1);
    const f = seg(t, td, td + 0.45); laserW.position.set(lerp(h0.x, LAND.x, f), lerp(h0.y, LAND.y, f * f), lerp(h0.z, LAND.z, f)); laserW.rotation.set(f * 6, 0, Math.PI / 2 * eio(f));
  }
  if (t > tg) {
    const j = seg(t, tg, tg + 0.4); cat.g.position.copy(arc(E, CATB, eio(j), 0.25)); cat.g.rotation.set(0, lerp(Math.PI, 0.2, eio(j)), 0); cat.pawPivot.rotation.x = lerp(-2.6, -0.35, j);
    cat.tail.rotation.y = Math.sin(t * 6) * 0.4;
    human.head.rotation.set(0, 0, 0); human.arms.forEach((a, i) => a.rotation.set(-1.0, 0, (i ? -1 : 1) * 0.3)); human.mouth.scale.set(1.4, 2.2, 1);
    if (j >= 1) { smug(); cat.brows.forEach(b => b.visible = false); }
  }
  setCam(vl(V(-0.85, 1.95, 0.25), V(-0.95, 1.85, -0.05), eio(seg(t, 0, D))), V(-1.65, 1.5, -2.55), 50);
});
// 8 Now the dot is gone. Forever.
S.push((t, D, sc) => {
  const tf = ct(sc, 'Forever.');
  scratches.forEach(s => s.visible = true); laserA.visible = false; laserW.visible = true; laserW.position.copy(LAND); laserW.rotation.set(0, 0, Math.PI / 2);
  cat.g.position.copy(CATB); cat.g.rotation.set(0, 0.2, 0); cat.pawPivot.rotation.x = -0.35; smug(); cat.tail.rotation.y = Math.sin(t * 3) * 0.5; cat.head.rotation.z = Math.sin(t * 2.5) * 0.08;
  if (t > tf) { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => c.visible = true); cat.head.rotation.x = -0.25; }
  human.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.35; b.position.y = 0.11; }); human.eyes.forEach(e => e.scale.set(1, 0.45, 1));
  human.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? -1 : 1) * 0.1)); human.head.rotation.set(0.15, 0.25, 0);
  setCam(vl(V(-1.15, 1.75, 0.35), V(-1.25, 1.65, -0.35), eio(seg(t, 0, D))), V(-1.6, 1.45, -2.6), 50);
});
// 9 Then it f***ing appears on your head! He has a second laser!
S.push((t, D, sc) => {
  const tf = ct(sc, 'f***ing') + 0.05, tH = ct(sc, 'He') - 0.1;
  scratches.forEach(s => s.visible = true); laserA.visible = false; laserW.visible = true; laserW.position.copy(LAND); laserW.rotation.set(0, 0, Math.PI / 2);
  cat.g.position.copy(CATB); cat.g.rotation.set(0, 0.2, 0); cat.pawPivot.rotation.x = -0.35;
  cat.g.updateMatrixWorld(true); const hp = cat.head.localToWorld(V(0, 0.29, 0.02));
  laserB.visible = t > tf - 0.3;
  const raise = eio(seg(t, tf - 0.5, tf - 0.1)); if (raise > 0) { const a0 = human.arms[0]; a0.rotation.set(-0.15, 0, 0.1); const q0 = a0.quaternion.clone(); aimArm(0, hp); a0.quaternion.copy(q0.slerp(a0.quaternion.clone(), raise)); }
  if (t > tf) { dotAt(hp, t, 0.006); shock(t, tf + 0.05); cat.head.rotation.x = -0.25; OV.shock = t - tf - 0.05; }
  else smug();
  human.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.25; b.position.y = 0.15; }); human.eyes.forEach(e => e.scale.set(1, 0.6, 1)); human.mouth.scale.set(1.8, 1, 1); human.head.rotation.set(0.25, 0.3, 0);
  if (t > tH) {
    catMouth.visible = false; angry(3); OV.shock = undefined; OV.anger = { level: 3, t: t - tH - 0.2 };
    setCam(vl(V(-0.35, 2.3, -1.8), V(-0.4, 2.25, -2.0), eio(seg(t, tH, D))), V(-1.8, 1.95, -3.0), 54); return;
  }
  setCam(V(-1.15, 2.0, -0.5), V(-1.45, 1.6, -2.2), 50);
});
// 10 You just want the red dot. (spinning after it on the rug -> loops to the opening)
S.push((t, D) => {
  const a = t * 7, dp = CAT0.clone().add(V(Math.cos(a) * 0.5, 0.015, Math.sin(a) * 0.5)); dotAt(dp, t, 0);
  laserB.visible = true; laserA.visible = false; aimArm(0, dp); scratches.forEach(s => s.visible = true);
  human.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.25; b.position.y = 0.15; }); human.mouth.scale.set(1.8, 1, 1);
  cat.g.position.copy(CAT0); cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.05; cat.g.rotation.y = face(CAT0, CAT0.clone().add(V(Math.cos(a - 0.5), 0, Math.sin(a - 0.5))));
  cat.g.scale.set(1, 0.9, 1); angry(4); cat.tail.rotation.y = Math.sin(t * 16) * 0.7; cat.pawPivot.rotation.x = -1.2 + Math.sin(t * 18) * 0.5;
  OV.anger = { level: 4, t: 1 }; OV.red = 0.2;
  setCam(vl(V(1.45, 0.95, 1.35), V(1.6, 1.05, 1.7), eio(seg(t, 0, D))), V(0.55, 0.4, -0.9), 50);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = 'YOU VS THE RED DOT'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  if (OV.shock !== undefined && cat.g.visible) { const [x, y] = headXY(); pop2d(ctx, '!', Math.min(800, x + 90), Math.max(300, y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
  if (OV.swipe !== undefined) {   // claw swipes over his face
    const [x, y] = headXY(); const ph = (OV.swipe * 3) % 1, k = Math.floor(OV.swipe * 3);
    ctx.save(); ctx.translate(Math.min(760, x - 40 + (k % 2) * 80), y - 40); ctx.rotate(k % 2 ? 0.5 : -0.5); ctx.globalAlpha = Math.sin(ph * Math.PI);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 40, -120 * ph); ctx.lineTo(i * 40 + 10, 120 * ph); ctx.stroke(); }
    ctx.restore(); pop2d(ctx, 'HSSS!', 640, 560, 110, -0.1, back(Math.min(1, OV.swipe / 0.2)), '#ff5c5c');
  }
  if (OV.anger) {
    const [x, y] = headXY();
    const L = OV.anger.level, k = Math.min(1, Math.max(0, OV.anger.t) / 0.15), sc2 = (0.7 + L * 0.2) * k;
    ctx.save(); ctx.translate(Math.min(760, x + 150), Math.max(300, y - 170)); ctx.scale(sc2, sc2); ctx.rotate(Math.sin(t * 30) * 0.08);
    ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
  ctx.restore();
};
