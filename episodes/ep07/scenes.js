// EP7 — Closed door (Dale-style arms race: the cat wants in the bathroom, the human keeps the door shut)

// ---------- morning look, clock 7:00 AM
scene.background = new THREE.Color(0x9fc6ea);
hemi.intensity = 1.45; hemi.color.set(0xdfe8ff); moon.color.set(0xfff0dc); moon.intensity = 2.3;
{ const g = glass.material.map.userData.g; const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#5aa8f0'); gr.addColorStop(1, '#ffd6a8'); g.fillStyle = gr; g.fillRect(0, 0, 256, 300);
  g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(70, 230, 34, 0, 7); g.fill(); glass.material.map.needsUpdate = true; }
function drawClockAM() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('7:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('AM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }

// ---------- left wall rebuilt with a doorway (z 0.45..1.35, height 2.3)
const DZ0 = 0.45, DW = 0.9, DH = 2.3, DZC = DZ0 + DW / 2, WX = -4;
leftW.visible = false;
{ const a = mesh(new THREE.PlaneGeometry(DZ0 + 4, 6), wallM, WX, 3, (DZ0 - 4) / 2); a.rotation.y = Math.PI / 2;
  const b = mesh(new THREE.PlaneGeometry(8 - DZ0 - DW, 6), wallM, WX, 3, (DZ0 + DW + 8) / 2); b.rotation.y = Math.PI / 2;
  const c = mesh(new THREE.PlaneGeometry(DW, 6 - DH), wallM, WX, DH + (6 - DH) / 2, DZC); c.rotation.y = Math.PI / 2;
  const tr = M(0xf2efe8);   // door frame trim
  mesh(new THREE.BoxGeometry(0.05, DH + 0.08, 0.08), tr, WX + 0.02, (DH + 0.08) / 2, DZ0 - 0.04);
  mesh(new THREE.BoxGeometry(0.05, DH + 0.08, 0.08), tr, WX + 0.02, (DH + 0.08) / 2, DZ0 + DW + 0.04);
  mesh(new THREE.BoxGeometry(0.05, 0.08, DW + 0.16), tr, WX + 0.02, DH + 0.04, DZC);
  mesh(new THREE.BoxGeometry(0.05, 0.15, 3.6), tr, WX + 0.02, 0.075, -2.2); }

// ---------- the bathroom behind the door
const BX = -6.4;
{ const tile = M(0xdfeef2, { roughness: 0.3 }), tileW = M(0xbfe0e8, { roughness: 0.5 });
  const fl = mesh(new THREE.PlaneGeometry(WX - BX, 3.2), M(0xf4f7f8, { roughness: 0.3 }), (WX + BX) / 2, 0.004, DZC); fl.rotation.x = -Math.PI / 2;
  const bw = mesh(new THREE.PlaneGeometry(3.2, 3), tileW, BX, 1.5, DZC); bw.rotation.y = Math.PI / 2;
  const s1 = mesh(new THREE.PlaneGeometry(2.4, 3), tileW, (WX + BX) / 2, 1.5, DZC - 1.5);
  const s2 = mesh(new THREE.PlaneGeometry(2.4, 3), tileW, (WX + BX) / 2, 1.5, DZC + 1.5); s2.rotation.y = Math.PI;
  const ce = mesh(new THREE.PlaneGeometry(2.4, 3.2), tile, (WX + BX) / 2, 2.95, DZC); ce.rotation.x = Math.PI / 2;
  // toilet
  const wt = M(0xffffff, { roughness: 0.2 });
  mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.4, 24), wt, BX + 0.45, 0.2, DZC + 0.75);
  mesh(new THREE.BoxGeometry(0.2, 0.45, 0.42), wt, BX + 0.12, 0.55, DZC + 0.75);
  mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.04, 24), wt, BX + 0.45, 0.42, DZC + 0.75);
  // sink + mirror
  mesh(new THREE.BoxGeometry(0.45, 0.12, 0.6), wt, BX + 0.25, 0.85, DZC - 0.7);
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 12), wt, BX + 0.25, 0.4, DZC - 0.7);
  mesh(new THREE.BoxGeometry(0.03, 0.6, 0.5), M(0xcfe8ff, { roughness: 0.05, metalness: 0.6 }), BX + 0.02, 1.5, DZC - 0.7);
  // bath mat
  mesh(new THREE.BoxGeometry(0.6, 0.02, 0.9), M(0x7fc8a9), -4.9, 0.012, DZC + 0.1);
  // speaker on the shelf
  mesh(new THREE.BoxGeometry(0.16, 0.24, 0.16), M(0x222228), BX + 0.2, 1.08, DZC - 0.95); }
const bathLight = new THREE.PointLight(0xfff2d0, 3, 3.4, 1.2); bathLight.position.set(-5.2, 2.5, DZC); scene.add(bathLight);

// ---------- the door (pivot on the hinge, swings into the bathroom)
const door = new THREE.Group(); door.position.set(WX, 0, DZ0); scene.add(door);
const panel = new THREE.Group(); door.add(panel);
mesh(new THREE.BoxGeometry(0.05, DH - 0.04, DW - 0.02), M(0xf6f3ec, { roughness: 0.55 }), 0, 0.03 + (DH - 0.04) / 2, DW / 2, panel);
for (const [y, h] of [[0.65, 0.9], [1.65, 0.8]]) mesh(new THREE.BoxGeometry(0.012, h, DW - 0.25), M(0xe8e2d6, { roughness: 0.6 }), 0.03, y, DW / 2, panel);
const HZ = DW - 0.13, brass = M(0xd9a83a, { roughness: 0.25, metalness: 0.8 });
mesh(new THREE.BoxGeometry(0.012, 0.32, 0.07), brass, 0.032, 0.86, HZ, panel);
mesh(new THREE.SphereGeometry(0.04, 16, 12), brass, 0.09, 0.96, HZ, panel);
mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.06, 8), brass, 0.06, 0.96, HZ, panel).rotation.z = Math.PI / 2;
const KEYY = 0.78;
mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 12), M(0x111111), 0.04, KEYY + 0.01, HZ, panel).rotation.z = Math.PI / 2;
mesh(new THREE.BoxGeometry(0.01, 0.03, 0.01), M(0x111111), 0.04, KEYY - 0.012, HZ, panel);
const marks = []; for (let i = 0; i < 9; i++) { const m = mesh(new THREE.BoxGeometry(0.006, 0.22, 0.01), M(0x8a7a66), 0.03, 0.42 + (i % 3) * 0.05, 0.36 + Math.floor(i / 3) * 0.05 + (i % 3) * 0.012, panel); m.rotation.x = 0.25; m.castShadow = false; marks.push(m); }
// light under the door + its glow on the floor
const strip = mesh(new THREE.BoxGeometry(0.03, 0.026, DW - 0.04), new THREE.MeshBasicMaterial({ color: 0xfff2b0, toneMapped: false }), WX + 0.0, 0.013, DZC); strip.castShadow = false;
const glowTexF = canvasTex(64, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,236,170,0.75)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const floorGlow = mesh(new THREE.PlaneGeometry(0.5, DW), new THREE.MeshBasicMaterial({ map: glowTexF, transparent: true, depthWrite: false, toneMapped: false }), WX + 0.25, 0.006, DZC); floorGlow.rotation.x = -Math.PI / 2; floorGlow.castShadow = false; floorGlow.receiveShadow = false;
// towel that gets stuffed into the gap
const towel = mesh(new THREE.CylinderGeometry(0.065, 0.065, DW - 0.02, 16), M(0x3fb6c4, { roughness: 0.95 }), WX - 0.3, 0.065, DZC); towel.rotation.x = Math.PI / 2;
const TOWX = WX + 0.05;
function doorAngle(a, shake = 0) { door.rotation.y = a; panel.position.x = shake; }

// ---------- the human (standing, inside the bathroom)
const hb = makeHuman({ shirt: 0x8fb8de }); hb.g.scale.setScalar(0.88);
const HB = V(-4.55, 0, DZC + 0.1);
human.g.visible = false;

// ---------- cat extras
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
const W_ = -Math.PI / 2;   // facing the door (-x)
const CATD = V(-3.55, 0, DZC + 0.05);       // sitting in front of the door
const CATK = V(-3.66, 0, DZ0 + HZ);         // nose at the keyhole
function scratchPose(t, k = 1) {
  cat.g.position.set(-3.6, 0.02, DZC + 0.05); cat.g.rotation.set(0.42, W_, 0);
  cat.pawPivot.rotation.x = -2.75 + Math.sin(t * 16) * 0.45 * k; cat.body.rotation.z = Math.sin(t * 16) * 0.06 * k;
  cat.head.rotation.set(-0.3, 0, 0); cat.tail.rotation.y = Math.sin(t * 9) * 0.6;
}

globalThis.epReset = (T) => {
  drawClockAM(); cup.visible = false; human.g.visible = false;
  hb.g.visible = false; hb.g.position.copy(HB); hb.g.rotation.set(0, Math.PI / 2, 0);
  hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.1));
  doorAngle(0); bathLight.intensity = 2.2; strip.visible = true; floorGlow.visible = true; towel.visible = false; towel.position.x = WX - 0.3;
  marks.forEach(m => m.visible = false); catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03);
  cat.g.position.copy(CATD); cat.g.rotation.y = W_;
};
const showMarks = (n) => marks.forEach((m, i) => m.visible = i < n);

// 0 7 a.m. You need in. He won't open the door.
S.push((t, D, sc) => {
  const sl = eio(seg(t, 0.1, 0.32)); doorAngle(lerp(-0.45, 0, sl)); bathLight.intensity = lerp(5, 2.2, sl);
  if (t < 0.32) { hb.g.visible = true; }
  cat.g.position.copy(CATD); cat.g.rotation.y = W_;
  if (t > 0.32 && t < 0.9) { shock(t, 0.32); OV.shock = t - 0.32; cat.g.scale.set(1, 1 - 0.12 * Math.exp(-(t - 0.32) * 10), 1); }
  else if (t >= 0.9) { cat.head.rotation.set(-0.1, 1.0 * eio(seg(t, 0.9, 1.2)), Math.sin(t * 2.2) * 0.1); cat.eyes.forEach(e => e.scale.setScalar(1.35)); cat.tail.rotation.y = Math.sin(t * 7) * 0.6; }
  setCam(vl(V(-2.0, 1.1, 3.1), V(-2.3, 1.0, 2.7), eio(seg(t, 0, D))), V(-3.7, 0.65, DZC), 50);
});
// 1 So you scratch the door.
S.push((t, D) => {
  scratchPose(t, seg(t, 0.2, 0.4)); showMarks(Math.floor(seg(t, 0.4, D - 0.4) * 9));
  OV.scratch = t > 0.4 ? t : undefined;
  setCam(vl(V(-2.4, 0.9, 2.6), V(-2.6, 0.95, 2.4), eio(seg(t, 0, D))), V(-3.8, 0.7, DZC), 50);
});
// 2 And he f***ing turns the music up!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.1; showMarks(9);
  const on = t > tm; doorAngle(0, on ? Math.sin(t * 60) * 0.006 : 0);
  if (!on) scratchPose(t);
  else { cat.g.position.copy(CATD); cat.g.rotation.y = W_; cat.g.position.x += 0.12 * eout(seg(t, tm, tm + 0.25)); shock(t, tm); OV.shock = t - tm;
    if (t > tm + 0.7) { catMouth.visible = false; angry(1); OV.shock = undefined; OV.anger = { level: 1, t: t - tm - 0.7 }; }
    cat.head.rotation.set(-0.2, 0, 0); OV.notes = t - tm; }
  setCam(vl(V(-2.0, 1.15, 3.0), V(-2.1, 1.25, 3.2), eio(seg(t, 0, D))), V(-3.8, 0.9, DZC), 50);
});
// 3 So you slide your paw under it.
function flat(t, reach) {
  cat.g.position.set(-3.5, 0, DZC + 0.05); cat.g.rotation.set(0.0, W_, 0); cat.g.scale.set(1.05, 0.55, 1.15);
  cat.pawPivot.rotation.x = lerp(-0.4, -1.75, reach) + Math.sin(t * 9) * 0.12 * reach; cat.head.rotation.set(0.25, 0.35, 0.3);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
}
S.push((t, D) => {
  showMarks(9); OV.notes = 3 + t;
  flat(t, eio(seg(t, 0.3, 1.0))); cat.eyes.forEach(e => e.scale.setScalar(1.4));
  setCam(vl(V(-2.85, 0.45, 2.6), V(-2.95, 0.4, 2.45), eio(seg(t, 0, D))), V(-3.8, 0.15, DZC), 50);
});
// 4 And he f***ing blocks it with a towel!
S.push((t, D, sc) => {
  const tt = ct(sc, 'f***ing') + 0.1, tw = eout(seg(t, tt, tt + 0.3)); showMarks(9); OV.notes = 6 + t;
  towel.visible = true; towel.position.x = lerp(WX - 0.3, TOWX, tw);
  strip.visible = tw < 0.6; floorGlow.visible = tw < 0.6;
  if (tw < 1) flat(t, 1 - tw * 0.6);
  else { flat(t, 0.4); cat.g.position.x += 0.06; }
  if (t > tt + 0.1) { shock(t, tt + 0.1); OV.shock = t - tt - 0.1; }
  if (t > tt + 0.9) { catMouth.visible = false; angry(2); OV.shock = undefined; OV.anger = { level: 2, t: t - tt - 0.9 }; cat.tail.rotation.y = Math.sin(t * 14) * 0.7; }
  setCam(vl(V(-2.9, 0.45, 2.5), V(-2.8, 0.55, 2.65), eio(seg(t, 0, D))), V(-3.8, 0.17, DZC), 50);
});
// 5 So you scream through the keyhole. (yowl)
S.push((t, D, sc) => {
  const ty = sc.yowl_t; showMarks(9); towel.visible = true; towel.position.x = TOWX; strip.visible = false; floorGlow.visible = false;
  cat.g.position.copy(CATK); cat.g.rotation.y = W_; cat.head.rotation.set(-0.12, 0, 0);
  const k = seg(t, 0.2, 0.6); cat.g.position.x = lerp(-3.45, CATK.x, eio(k)); angry(2);
  if (t > ty) { catMouth.visible = true; catMouth.scale.set(1.5, 2.2 + Math.sin(t * 30) * 0.3, 0.4); cat.eyes.forEach(e => e.scale.set(1, 0.25, 1)); cat.head.rotation.set(-0.3, 0.6 * eout(seg(t, ty, ty + 0.15)), Math.sin(t * 25) * 0.05); cat.tail.rotation.y = Math.sin(t * 20) * 0.5; OV.yowl = t - ty; cat.brows.forEach(b => b.visible = true); }
  setCam(vl(V(-3.5, 1.0, 3.35), V(-3.6, 0.95, 3.1), eio(seg(t, 0, D))), V(-3.9, 0.78, DZ0 + HZ - 0.1), 50);
});
// 6 And he f***ing opens the door!
S.push((t, D, sc) => {
  const to = ct(sc, 'f***ing') + 0.05, o = eout(seg(t, to, to + 0.35)); showMarks(9);
  doorAngle(-1.55 * o); bathLight.intensity = lerp(2.2, 7, o);
  towel.visible = o < 0.05; towel.position.x = TOWX; strip.visible = false; floorGlow.visible = false;
  hb.g.visible = true; hb.head.rotation.set(0.45, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1)); hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.25; b.position.y = 0.11; });
  hb.arms[0].rotation.set(-0.6, 0, 0.3);
  cat.g.position.copy(CATK); cat.g.rotation.y = W_;
  if (t < to) { catMouth.visible = true; catMouth.scale.set(1.5, 2.2, 0.4); angry(2); cat.head.rotation.set(-0.3, 0.6, 0); }
  else { catMouth.visible = false; cat.eyes.forEach(e => e.scale.setScalar(1.6)); cat.head.rotation.set(-0.5 * o, 0, 0); cat.g.position.x += 0.08 * o; cat.tail.rotation.set(0.5, 0, 0); OV.shock = t - to; }
  setCam(vl(V(-1.75, 1.35, 2.0), V(-1.6, 1.4, 2.15), eio(seg(t, 0, D))), V(-4.3, 1.05, DZC + 0.05), 50);
});
// 7 You walk in. You sniff. And walk straight out.
S.push((t, D, sc) => {
  const ts = ct(sc, 'sniff.') - 0.05, tout = ct(sc, 'straight') - 0.3; showMarks(9);
  doorAngle(-1.55); bathLight.intensity = 7; strip.visible = false; floorGlow.visible = false;
  hb.g.visible = true; hb.g.position.set(-4.75, 0, DZC - 0.25); hb.g.rotation.y = Math.PI / 2 + 0.5;
  hb.head.rotation.set(0.4, lerp(0, -0.5, seg(t, 0.4, ts)), 0); hb.eyes.forEach(e => e.scale.set(1, 0.4, 1)); hb.brows.forEach((b, i) => { b.rotation.z = 0; b.position.y = 0.105; });
  hb.arms[0].rotation.set(-0.6, 0, 0.3);
  const IN = V(-5.0, 0, DZC + 0.2), A = V(-3.6, 0, DZC + 0.2);
  const step = (k) => Math.abs(Math.sin(k * 40)) * 0.03;
  if (t < ts) { const k = eio(seg(t, 0, ts - 0.05)); cat.g.position.copy(vl(A, IN, k)); cat.g.position.y = step(k); cat.g.rotation.y = W_; cat.head.rotation.set(0.1, 0, 0); smug(); cat.tail.rotation.set(0.5, Math.sin(t * 4) * 0.3, 0); }
  else if (t < tout) { cat.g.position.copy(IN); cat.g.rotation.y = W_; const s = Math.sin((t - ts) * 22); cat.head.rotation.set(0.55 + s * 0.08, Math.sin((t - ts) * 5) * 0.3, 0); cat.eyes.forEach(e => e.scale.set(1, 0.6, 1)); OV.sniff = t - ts; }
  else { const k = seg(t, tout, D - 0.1); const turn = eio(seg(k, 0, 0.25)); cat.g.rotation.y = lerp(W_, Math.PI / 2, turn);
    cat.g.position.copy(vl(IN, V(-3.1, 0, DZC + 0.35), eio(seg(k, 0.2, 1)))); cat.g.position.y = step(k); smug(); cat.head.rotation.set(-0.15, 0, 0); cat.tail.rotation.set(0.6, 0, 0);
    hb.mouth.scale.set(1.3, 2.4, 1); hb.eyes.forEach(e => e.scale.set(1.3, 1.3, 1)); hb.brows.forEach(b => b.position.y = 0.16); }
  setCam(vl(V(-1.5, 1.5, 1.55), V(-1.7, 1.45, 1.4), eio(seg(t, 0, D))), V(-4.7, 0.8, DZC + 0.1), 50);
});
// 8 The door closes.
S.push((t, D, sc) => {
  const tc = ct(sc, 'closes.') - 0.1, c = eio(seg(t, tc - 0.2, tc + 0.15)); showMarks(9);
  doorAngle(-1.55 * (1 - c)); bathLight.intensity = lerp(7, 2.2, c); strip.visible = c > 0.95; floorGlow.visible = c > 0.95;
  hb.g.visible = c < 1; hb.g.position.set(-4.75, 0, DZC - 0.25); hb.g.rotation.y = Math.PI / 2 + 0.5; hb.eyes.forEach(e => e.scale.set(1, 0.4, 1)); hb.head.rotation.set(0.3, -0.4, 0); hb.arms[0].rotation.set(-0.9, 0, 0.3);
  cat.g.position.set(-3.1, 0, DZC + 0.35); cat.g.rotation.y = lerp(Math.PI / 2, W_ + 0.3, eio(seg(t, c > 0.95 ? tc + 0.15 : 99, tc + 0.5)));
  if (t > tc + 0.15) { shock(t, tc + 0.2); OV.shock = t - tc - 0.2; } else smug();
  setCam(vl(V(-1.8, 1.15, 3.0), V(-1.95, 1.05, 2.8), eio(seg(t, 0, D))), V(-3.6, 0.65, DZC + 0.15), 50);
});
// 9 You need in. (scratching again -> loops to the opening)
S.push((t, D) => {
  showMarks(9); scratchPose(t, 1.3); angry(4); cat.pawPivot.rotation.x = -2.75 + Math.sin(t * 22) * 0.55;
  OV.scratch = t; OV.anger = { level: 4, t: 1 }; OV.red = 0.18;
  setCam(vl(V(-2.3, 1.0, 2.7), V(-2.0, 1.1, 3.1), eio(seg(t, 0, D))), V(-3.7, 0.65, DZC), 50);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
function note(ctx, x, y, s, a, dbl) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8;
  const draw = () => { ctx.beginPath(); ctx.ellipse(0, 0, 22, 16, -0.4, 0, 7); ctx.moveTo(18, -6); ctx.rect(16, -90, 9, 86); if (dbl) { ctx.ellipse(70, -12, 22, 16, -0.4, 0, 7); ctx.rect(86, -102, 9, 86); ctx.rect(16, -100, 79, 16); } else { ctx.moveTo(25, -90); ctx.quadraticCurveTo(60, -70, 50, -35); ctx.quadraticCurveTo(52, -62, 25, -66); } };
  draw(); ctx.stroke(); draw(); ctx.fill(); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '7 A.M. VS CLOSED DOOR'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const doorXY = () => toScreen(V(WX + 0.05, 1.3, DZC));
  if (OV.notes !== undefined) {   // music blasting through the door
    const [dx, dy] = doorXY();
    for (let i = 0; i < 5; i++) { const p = ((OV.notes * 0.7 + i * 0.21) % 1); const x = Math.min(780, Math.max(120, dx + 40 + p * 420 + Math.sin(p * 9 + i) * 40)), y = Math.max(260, dy - 60 - p * 320 + i * 30);
      note(ctx, x, y, 0.8 + 0.3 * (i % 2), Math.sin(p * Math.PI), i % 2); }
    if (OV.notes < 2) pop2d(ctx, 'BOOM BOOM', 430, 330, 100, -0.08, back(Math.min(1, OV.notes / 0.2)), '#5cc8ff');
  }
  if (OV.shock !== undefined && cat.g.visible) { const [x, y] = headXY(); pop2d(ctx, '!', Math.min(800, x + 90), Math.max(300, y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
  if (OV.scratch !== undefined) {   // claw lines on the door
    const [x, y] = headXY(); const ph = (OV.scratch * 4) % 1, k = Math.floor(OV.scratch * 4);
    ctx.save(); ctx.translate(Math.min(760, x - 80 + (k % 2) * 60), y - 160); ctx.rotate(k % 2 ? 0.35 : -0.35); ctx.globalAlpha = Math.sin(ph * Math.PI);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 36, -100 * ph); ctx.lineTo(i * 36 + 8, 100 * ph); ctx.stroke(); }
    ctx.restore(); if (si === 1) pop2d(ctx, 'SCRITCH', 600, 560, 100, 0.08, back(Math.min(1, OV.scratch / 0.2)));
  }
  if (OV.yowl !== undefined) {   // sound waves out of the cat's mouth into the keyhole
    const [x, y] = headXY();
    ctx.save(); ctx.strokeStyle = '#ffd400'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const p = (OV.yowl * 2.5 + i / 3) % 1; ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.arc(x - 40, y, 60 + p * 220, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke(); }
    ctx.restore();
  }
  if (OV.sniff !== undefined) { const [x, y] = headXY(); pop2d(ctx, 'sniff', Math.min(760, x + 60), Math.max(300, y - 150), 80, -0.1, back(Math.min(1, OV.sniff / 0.15))); }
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
