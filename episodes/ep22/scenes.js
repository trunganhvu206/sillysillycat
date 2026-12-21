// EP22 — His yoga (Dale-style arms race: he does yoga, you won't let him stretch)

// ---------- 7 a.m. look: clock + daytime window
function drawClock7(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '7:00' : '7 00', 225, 128); g.font = 'bold 54px monospace'; g.fillText('AM', 445, 172); g.shadowBlur = 0; clockTex.needsUpdate = true; }
{ const tx = glass.material.map, g = tx.userData.g, w = 256, h = 300; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4aa8ff'); gr.addColorStop(1, '#c4e8ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3a0'; g.beginPath(); g.arc(185, 70, 30, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.92)'; for (const [x, y, r] of [[55, 150, 24], [85, 140, 30], [118, 152, 22], [150, 230, 18], [175, 222, 24]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } tx.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Sp = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
const Cy = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const YUP = V(0, 1, 0), YDN = V(0, -1, 0);
const fwd = y => V(Math.sin(y), 0, Math.cos(y));


// ---------- yoga mat (origin = centre, long side along local z)
const YM = 0.87;                       // the way he faces when he does yoga
const PM = V(0.55, 0, -0.45);
const mat = new THREE.Group(); scene.add(mat);
{ const mm = M(0x25b8a6, { roughness: 0.9 }), ml = M(0x9af0e2, { roughness: 0.9 }); mesh(B(0.78, 0.02, 2.0), mm, 0, 0.032, 0, mat);
  for (const s of [-1, 1]) mesh(B(0.7, 0.004, 0.03), ml, 0, 0.044, 0.92 * s, mat); mesh(new THREE.TorusGeometry(0.14, 0.012, 8, 32), ml, 0, 0.042, 0, mat).rotation.x = Math.PI / 2; }

// ---------- the yogi: engine torso + limbs that reach any point (all points in his own local space, +z = forward)
const HS = 0.85;
const yg = new THREE.Group(); scene.add(yg); yg.scale.setScalar(HS);
const hb = makeHuman({ shirt: 0x8e5bd6, legs: false }); yg.add(hb.g); hb.g.position.set(0, 0, 0); hb.g.rotation.set(0, 0, 0);
{ const bandM = M(0xffd400, { roughness: 0.8 }); const b = mesh(new THREE.TorusGeometry(0.3, 0.035, 10, 32), bandM, 0, 0.1, 0, hb.head); b.rotation.x = Math.PI / 2 - 0.12; b.scale.set(1, 1, 1.3); }
const pantM = M(0x2d2f4a), skinM = M(0xf1c9a5);
const thigh = [], shin = [], knee = [], foot = [];
for (let i = 0; i < 2; i++) { thigh.push(mesh(Cy(0.115, 0.13, 1, 18), pantM, 0, 0, 0, yg)); shin.push(mesh(Cy(0.075, 0.11, 1, 18), pantM, 0, 0, 0, yg)); knee.push(mesh(Sp(0.115), pantM, 0, 0, 0, yg)); const f = mesh(Sp(0.1), skinM, 0, 0, 0, yg); f.scale.set(0.85, 0.6, 1.5); foot.push(f); }
const hipBall = mesh(Sp(0.32, 24, 16), pantM, 0, 0, 0, yg); hipBall.scale.set(1.02, 0.6, 0.95);
function put(m, a, b) { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(YUP, d.normalize()); }
// p = {hip, tilt, knees:[2], feet:[2], hands:[2]}
function pose(p) {
  hb.top.position.copy(p.hip); hb.top.rotation.set(p.tilt, 0, p.lean || 0); hipBall.position.copy(p.hip); hipBall.rotation.x = p.tilt;
  const q = new THREE.Quaternion().setFromEuler(hb.top.rotation), qi = q.clone().invert();
  for (let i = 0; i < 2; i++) { const s = i ? 1 : -1; const h = V(0.15 * s, -0.02, 0).applyQuaternion(q).add(p.hip);
    put(thigh[i], p.knees[i], h); put(shin[i], p.feet[i], p.knees[i]); knee[i].position.copy(p.knees[i]); foot[i].position.copy(p.feet[i]).add(V(0, 0, 0.05));
    const sh = V(0.38 * s, 0.75, 0).applyQuaternion(q).add(p.hip); const d = p.hands[i].clone().sub(sh), L = d.length(); hb.arms[i].quaternion.setFromUnitVectors(YDN, d.normalize().applyQuaternion(qi)); hb.arms[i].scale.set(1, L / 0.62, 1); }
}
const lp = (a, b, k) => ({ hip: vl(a.hip, b.hip, k), tilt: lerp(a.tilt, b.tilt, k), knees: [0, 1].map(i => vl(a.knees[i], b.knees[i], k)), feet: [0, 1].map(i => vl(a.feet[i], b.feet[i], k)), hands: [0, 1].map(i => vl(a.hands[i], b.hands[i], k)) });
const two = f => [f(-1), f(1)];
const FY = 0.1;
const TREE = { hip: V(0, 1.12, 0), tilt: 0, knees: [V(-0.15, 0.6, 0), V(0.62, 0.78, 0.12)], feet: [V(-0.13, FY, 0), V(-0.02, 0.62, 0.1)], hands: two(s => V(0.055 * s, 1.72, 0.44)) };
const STANDP = { hip: V(0, 1.12, 0), tilt: 0, knees: two(s => V(0.16 * s, 0.6, 0.02)), feet: two(s => V(0.17 * s, FY, 0)), hands: two(s => V(0.5 * s, 1.3, 0.1)) };
const DOG = { hip: V(0, 1.18, -0.25), tilt: 1.83, knees: two(s => V(0.2 * s, 0.64, -0.5)), feet: two(s => V(0.22 * s, FY, -0.72)), hands: two(s => V(0.36 * s, 0.1, 0.72)) };
const LOTUS = { hip: V(0, 0.24, -0.1), tilt: 0, knees: two(s => V(0.52 * s, 0.16, 0.32)), feet: two(s => V(-0.16 * s, 0.13, 0.46)), hands: two(s => V(0.5 * s, 0.34, 0.36)) };
const PLANK = { hip: V(0, 0.56, -0.25), tilt: Math.PI / 2 - 0.16, knees: two(s => V(0.15 * s, 0.36, -0.75)), feet: two(s => V(0.15 * s, 0.12, -1.25)), hands: two(s => V(0.38 * s, 0.08, 0.52)) };
const FLAT = { hip: V(0, 0.31, -0.25), tilt: Math.PI / 2 - 0.02, knees: two(s => V(0.2 * s, 0.16, -0.75)), feet: two(s => V(0.26 * s, 0.1, -1.25)), hands: two(s => V(0.85 * s, 0.08, 0.75)) };
const HOLD = { hip: V(0, 1.12, 0), tilt: -0.06, knees: two(s => V(0.2 * s, 0.6, 0.02)), feet: two(s => V(0.24 * s, FY, 0)), hands: two(s => V(0.17 * s, 2.2, 0.5)) };
const at = (p, y = YM) => { yg.position.copy(p); yg.rotation.set(0, y, 0); };
const LW = (x, y, z) => { yg.updateMatrixWorld(true); return yg.localToWorld(V(x, y, z)); };   // yogi space → world
function zen() { hb.eyes.forEach(e => e.scale.set(1.3, 0.14, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.14; }); hb.mouth.scale.set(1.5, 1, 1); }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3.4, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.16; }); }
function joyH() { hb.eyes.forEach(e => e.scale.setScalar(1.35)); hb.mouth.scale.set(1.9, 2.6, 1); hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.25; b.position.y = 0.18; }); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(Sp(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head);
const cBand = mesh(new THREE.TorusGeometry(0.262, 0.03, 10, 32), M(0xffd400, { roughness: 0.8 }), 0, 0.12, 0, cat.head); cBand.rotation.x = Math.PI / 2 - 0.15; cBand.scale.set(1.04, 0.95, 1.2);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry() { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function sleepy() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function face(p, q) { return Math.atan2(q.x - p.x, q.z - p.z); }
function hop(a, b, j, h = 0.35) { const p = vl(a, b, eio(j)); p.y = lerp(a.y, b.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
function loaf(k = 1) { cat.body.scale.set(0.95 + 0.13 * k, 1.15 - 0.22 * k, 1 + 0.12 * k); cat.head.position.y = 0.74 - 0.1 * k; }
function hiss(t) { angry(); catMouth.visible = true; catMouth.scale.set(1.3, 1.5, 0.4); cat.body.scale.set(0.9, 1.32, 1.05); cat.g.position.y += 0.03; cat.tail.rotation.set(-0.5, 0, Math.sin(t * 40) * 0.08); cat.g.scale.setScalar(CS * 1.08); cat.head.rotation.x = -0.1; }
function curl(t) { loaf(1); sleepy(); cat.head.rotation.set(0.35, 0, 0.25); cat.tail.rotation.y = 0.9; cat.body.scale.y += Math.sin(t * 2.2) * 0.02; }


const CSIT = LW0(0.95, 0.35);          // where the cat sits and glares
function LW0(x, z) { const c = Math.cos(YM), s = Math.sin(YM); return V(PM.x + (x * c + z * s) * HS, 0.02, PM.z + (-x * s + z * c) * HS); }

globalThis.epReset = (T) => {
  drawClock7(); cup.visible = false; human.g.visible = false; lampOn(); lamp.intensity = 2.5; hemi.intensity = 1.5; moon.intensity = 2.3; moon.color.set(0xffe8c4);
  mat.visible = true; mat.position.copy(PM); mat.rotation.set(0, YM, 0); mat.scale.set(1, 1, 1);
  yg.visible = true; at(PM); pose(TREE); hb.head.rotation.set(0, 0, 0); hb.head.position.set(0, 1.32, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  catMouth.visible = false; cBand.visible = false; cat.pawPivot.scale.set(1, 1, 1); cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.body.position.y = 0.32; hb.top.scale.set(1, 1, 1); cat.head.position.set(0, 0.74, 0.03); cat.head.scale.set(1, 1, 1); cat.g.scale.setScalar(CS);
  cat.g.position.copy(CSIT); cat.g.rotation.y = face(CSIT, PM); cat.tail.rotation.set(0, Math.sin(T * 3) * 0.3, 0);
};
const cams = (t, D, a, b, l, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);
const TCAM = [V(2.1, 1.05, 3.15), V(2.0, 1.02, 2.9), V(0.86, 1.22, -0.35)];
function treeBeat(t) { const w = Math.sin(t * 1.6) * 0.03; const p = lp(TREE, TREE, 0); p.hands = p.hands.map(h => h.clone().add(V(w * 1.6, 0, 0))); p.lean = -w; pose(p); zen(); }

// 0 7 a.m. He's doing yoga. You won't let him stretch.
S.push((t, D, sc) => {
  const tw = ct(sc, "won't"); treeBeat(t); hb.head.rotation.z = Math.sin(t * 1.6) * 0.05;
  const toCam = face(CSIT, V(1.95, 0, 2.95)), toHim = face(CSIT, PM);
  const k = eio(seg(t, 1.1, 1.45)) - eio(seg(t, tw, tw + 0.3)); cat.g.rotation.y = lerp(toCam, toHim + 0.5, Math.max(0, k)); angry(); cat.head.rotation.x = -0.25 * Math.max(0, k);
  cat.tail.rotation.y = Math.sin(t * 9) * 0.6; OV.om = t; if (t > tw) { OV.anger = t - tw; loaf(0.5 * eout(seg(t, tw, tw + 0.2))); }
  cams(t, D, ...TCAM);
});
// 1 So you lie on his mat.
const CM0 = LW0(0.75, 0.5), CM1 = LW0(0, 0.28);
S.push((t, D, sc) => {
  const tl = ct(sc, 'lie') - 0.12, j = seg(t, tl, tl + 0.4); at(PM); const p = lp(TREE, STANDP, 0); pose(p);
  // he steps back to the end of the mat, looking down
  at(LW0(0, -0.75).setY(0)); pose(STANDP); hb.head.rotation.x = 0.4; annoyed();
  if (j <= 0) { cat.g.position.copy(vl(CSIT, CM0, seg(t, 0, tl))); catWalk(t); cat.g.rotation.y = face(CSIT, CM1); angry(); }
  else if (j < 1) { hop(CM0, CM1, j, 0.3); cat.g.rotation.y = face(CM0, CM1); hunt(); }
  else { const r = eout(seg(t, tl + 0.4, tl + 0.65)); cat.g.position.copy(CM1); cat.g.rotation.y = lerp(face(CM0, CM1), YM + 0.1, r); flop(r); smug(); OV.flop = t - tl - 0.42; }
  cams(t, D, V(2.75, 1.75, 2.3), V(2.6, 1.6, 2.1), V(0.5, 0.95, -0.5), 50);
});
function flop(k) { cat.body.scale.set(0.95 + 0.4 * k, 1.15 - 0.42 * k, 1 + 0.35 * k); cat.body.position.y = 0.32 - 0.07 * k; cat.head.position.y = 0.74 - 0.27 * k; cat.head.position.z = 0.03 + 0.14 * k; }
// 2 And he f***ing does downward dog over you!
S.push((t, D, sc) => {
  const td = ct(sc, 'downward'), k = eio(seg(t, 0.35, td + 0.25)); const from = LW0(0, -0.75).setY(0);
  at(vl(from, PM, k)); const p = lp(STANDP, DOG, k); p.hands = p.hands.map(h => h.clone().add(V(0, Math.sin(k * Math.PI) * 0.4, 0))); pose(p); zen(); hb.head.rotation.x = lerp(0.4, -0.25, k);
  cat.g.position.copy(vl(CM1, LW0(0, 0.12), k)); cat.g.scale.setScalar(0.62); cat.g.rotation.y = YM + 0.1; flop(1);
  if (k < 0.75) { smug(); } else { cat.g.rotation.y = lerp(YM, YM - 1.35, eout(seg(k, 0.75, 1))); const r = t - td; shock(1, 0); cat.head.rotation.x = -0.12; OV.shock = r - 0.1; OV.om = r; }
  cams(t, D, LW0(-3.6, 1.6).setY(1.2), LW0(-3.7, 0.9).setY(0.75), LW0(0, lerp(0.1, 0.22, k)).setY(lerp(0.85, 0.4, k)), 50);
});
// 3 So you slap his nose.
S.push((t, D, sc) => {
  const ts = ct(sc, 'nose.') + 0.05; const p = lp(LOTUS, LOTUS, 0); p.tilt = 0.12; pose(p); zen(); hb.head.rotation.x = 0.12;
  const seat = LW(0.1, 0.24, 0.62); cat.g.position.copy(seat); cat.g.rotation.y = YM + Math.PI; cat.g.scale.set(0.66, 0.86, 0.66); angry();
  const wind = seg(t, ct(sc, 'slap') - 0.1, ts - 0.1), hit = seg(t, ts - 0.1, ts);
  cat.pawPivot.scale.y = 1.55; cat.pawPivot.rotation.x = hit > 0 ? lerp(-3.1, -2.1, eout(hit)) : lerp(0, -3.1, eio(wind)); if (wind <= 0) cat.pawPivot.scale.y = 1;
  if (t > ts) { const r = t - ts; hb.head.rotation.set(-0.25 * Math.exp(-r * 4) + 0.05, 0.35 * Math.exp(-r * 5), 0.25 * Math.exp(-r * 5)); shockH(); hb.mouth.scale.set(0.8, 1.6, 1); OV.boop = r; if (r > 0.3) { cat.pawPivot.scale.y = lerp(1.55, 1, seg(r, 0.3, 0.45)); cat.pawPivot.rotation.x = lerp(-2.1, 0, eio(seg(r, 0.3, 0.45))); smug(); cat.brows.forEach(b => b.visible = false); } }
  const c = [LW(-2.9, 1.5, 1.35), LW(-2.7, 1.4, 1.25), LW(0, 1.0, 0.3)]; cams(t, D, ...c, 50, t > ts && t < ts + 0.12 ? 0.02 : 0);
});
// 4 And he f***ing closes his eyes and breathes!
S.push((t, D, sc) => {
  const tc = ct(sc, 'closes') + 0.35, tb = ct(sc, 'breathes!') + 0.05; const p = lp(LOTUS, LOTUS, 0); const br = eio(seg(t, tc, tb)) - 1.2 * eout(seg(t, tb + 0.05, tb + 0.7));
  p.tilt = 0.05; pose(p); hb.top.scale.set(1 + 0.05 * br, 1, 1 + 0.1 * br); cat.g.position.copy(LW(0.1, 0.24, 0.62)); cat.g.rotation.y = YM + Math.PI; cat.g.scale.set(0.66, 0.8, 0.66);
  if (t < tc) { annoyed(); hb.head.rotation.x = 0.25; smug(); } else { zen(); hb.head.rotation.x = -0.12 * eio(seg(t, tc, tb)); hunt(); OV.halo = t - tc; }
  if (t > tb) { const r = t - tb; hb.mouth.scale.set(0.7, 3, 1); hb.head.rotation.x = 0.15; cat.eyes.forEach(e => e.scale.set(1.1, 0.2, 1)); cat.head.rotation.set(-0.25, 0, Math.sin(t * 45) * 0.05); cat.body.rotation.x = -0.1; OV.breath = r; cat.brows.forEach(b => b.visible = true); }
  const c = [LW(-2.7, 1.4, 1.25), LW(-2.5, 1.32, 1.15), LW(0, 1.0, 0.3)]; cams(t, D, ...c, 50);
});
// 5 So you steal his mat.
S.push((t, D, sc) => {
  hb.top.scale.set(1, 1, 1);
  const ts = ct(sc, 'steal') + 0.1, te = ts + 0.45, k = eio(seg(t, ts, te)); const fw = V(Math.sin(YM), 0, Math.cos(YM));
  const slide = 0.8 * k; mat.position.copy(PM).add(fw.clone().multiplyScalar(slide * HS));
  const end = PM.clone().add(fw.clone().multiplyScalar(1.0 + slide * HS + 0.28)); end.y = 0.02;
  cat.g.position.copy(end); cat.g.rotation.y = YM + Math.PI; cat.head.rotation.x = 0.55; loaf(0.4); angry(); if (t < ts) cat.g.position.add(fw.clone().multiplyScalar(Math.sin(t * 32) * 0.02)); else if (k < 1) catWalk(t, 2);
  const p = lp(LOTUS, LOTUS, 0); const r = t - ts; if (r > 0) { p.lean = Math.sin(r * 16) * 0.35 * Math.exp(-r * 3); p.hip = p.hip.clone().add(V(0, 0.16 * Math.sin(Math.min(1, r / 0.3) * Math.PI), 0)); } pose(p);
  if (r < 0.05) zen(); else { shockH(); OV.yoink = r; } if (t > te) { cat.head.rotation.x = 0.1; cat.brows.forEach(b => b.visible = false); smug(); }
  cams(t, D, LW0(-2.2, 4.0).setY(1.75), LW0(-2.3, 4.4).setY(1.7), LW0(0.05, 1.05).setY(0.62), 50);
});
// 6 And he f***ing planks without it!
const fwY = V(Math.sin(YM), 0, Math.cos(YM));
const C6 = LW0(1.25, 0.75);
function matAside() { mat.position.copy(LW0(1.35, -0.1)).setY(0); mat.rotation.y = YM + 0.12; }
S.push((t, D, sc) => {
  const tp = ct(sc, 'planks') + 0.3, k = eio(seg(t, 0.15, tp)); matAside(); const p = lp(LOTUS, PLANK, k); p.hip.y += Math.sin(k * Math.PI) * 0.3; if (k >= 1) p.hip.y += Math.sin(t * 40) * 0.004; pose(p); hb.head.rotation.x = -1.05 * k; smugH();
  cat.g.position.copy(C6); cat.g.rotation.y = face(C6, LW0(0, 0.6)); if (k < 1) smug(); else { shock(t, tp); OV.shock = t - tp; }
  if (t > tp) OV.timer = t - tp;
  cams(t, D, LW(1.55, 1.6, 4.1), LW(1.5, 1.45, 3.85), LW(0.3, 0.6, 0.15), 50);
});
// 7 So you jump on his back.
const JB = [0, 0.84, 0.12];
S.push((t, D, sc) => {
  matAside(); const tj = ct(sc, 'jump') - 0.05, tl = ct(sc, 'back.') + 0.12, j = seg(t, tj, tl);
  const r = t - tl; const k = r > 0 ? eout(seg(r, 0, 0.14)) : 0; pose(lp(PLANK, FLAT, k)); hb.head.rotation.x = lerp(-1.05, -0.95, k); if (r < 0) smugH(); else shockH();
  const land = LW(0, lerp(0.92, 0.66, k), 0.12);
  if (j <= 0) { cat.g.position.copy(C6); cat.g.rotation.y = face(C6, land); hunt(); loaf(0.9 * seg(t, 0.1, tj)); cat.g.rotation.z = Math.sin(t * 30) * 0.05; }
  else if (j < 1) { hop(C6, land, j, 0.6); cat.g.rotation.y = lerp(face(C6, land), YM, j); cat.g.rotation.x = 0.3 * Math.cos(j * Math.PI) * -1; angry(); cat.pawPivot.rotation.x = -1.4; }
  else { cat.g.position.copy(land); cat.g.rotation.y = YM; loaf(1.3 * Math.exp(-r * 5) + 0.3); smug(); OV.crack = r; }
  cams(t, D, LW(1.5, 1.45, 3.85), LW(1.4, 1.4, 3.7), LW(0.1, 0.65, 0.2), 50, r > 0 && r < 0.2 ? 0.045 : 0);
});
// 8 And it f***ing fixes his back!
S.push((t, D, sc) => {
  matAside(); const tf = ct(sc, 'fixes') + 0.1, k = eio(seg(t, 0.2, tf + 0.25)); const p = lp(FLAT, STANDP, k); const r = t - tf - 0.25;
  if (r > 0) { const u = eout(seg(r, 0, 0.25)); p.hands = two(s => V(lerp(0.5, 0.78, u) * s, lerp(1.3, 2.35, u), 0.1)); p.hip.y += Math.abs(Math.sin(r * 9)) * 0.05; p.lean = Math.sin(r * 9) * 0.12; }
  pose(p); hb.head.rotation.x = -0.95 * (1 - k); if (k < 0.6) shockH(); else { joyH(); OV.glow = t - tf; }
  const a = LW(0, 0.66, 0.12), b = LW0(0.95, 0.55), j = seg(t, 0.25, 0.7); if (j < 1) { hop(a, b, j, 0.35); cat.g.rotation.y = YM; shock(1, 0); } else { cat.g.position.copy(b); cat.g.rotation.y = lerp(YM, face(b, V(2.6, 0, 2.8)), eout(seg(t, 0.7, 0.9))); shock(1, 0); cat.head.rotation.x = -0.1; OV.wat = t - tf - 0.45; }
  cams(t, D, V(2.45, 1.2, 3.0), V(2.3, 1.15, 2.85), V(0.85, 1.05, -0.3), 50);
});
// 9 So now he f***ing stretches you!
S.push((t, D, sc) => {
  const ts = ct(sc, 'stretches') + 0.1, u = eout(seg(t, 0, 0.35)), k = back(seg(t, ts, ts + 0.45)); mat.position.copy(PM); mat.rotation.y = YM;
  const Lk = lerp(1, 2.05, k), bob = Math.sin(t * 5) * 0.03; const p = lp(HOLD, HOLD, 0); const hy = lerp(1.6, 2.4, k) + bob; p.hands = two(s => V(0.19 * s, hy, 0.5)); if (u < 1) p.hands = p.hands.map(h => h.clone().setY(lerp(1.2, hy, u))); p.tilt = -0.06; pose(p); joyH(); hb.head.rotation.x = -0.25;
  cBand.visible = true; const scy = CS * Lk; cat.g.scale.set(CS, scy, CS); cat.head.scale.set(1, 1 / Lk, 1);
  const hw = LW(0, p.hands[0].y, 0.56); cat.g.position.copy(hw).add(V(0, -0.5 * scy, 0)); cat.g.rotation.y = YM; cat.g.rotation.z = Math.sin(t * 5) * 0.05; cat.pawPivot.rotation.x = -0.25;
  if (t < ts) hunt(); else { shock(1, 0); OV.str = t - ts; } cat.tail.rotation.set(0.3, Math.sin(t * 8) * 0.4, 0);
  cams(t, D, V(2.7, 1.4, 2.35), V(2.95, 1.45, 2.65), V(0.7, 1.3, -0.3), 50);
});
// 10 You won't let him stretch. (tree pose again: loops back to the top)
S.push((t, D, sc) => {
  treeBeat(t); cBand.visible = true; cat.g.rotation.y = face(CSIT, V(1.95, 0, 2.95)); angry(); cat.tail.rotation.y = Math.sin(t * 9) * 0.6; OV.om = t; OV.anger = t - 0.3; OV.badge = t - ct(sc, 'stretch.') - 0.15; loaf(0.5);
  const k = eio(seg(t, 0, D)); setCam(vl(V(1.75, 0.85, 2.45), TCAM[0], k), vl(V(0.95, 1.05, -0.3), TCAM[2], k), 50);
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
    ctx.font = '700 130px Pop'; const txt = '7 A.M. VS HIS YOGA'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 320); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { yg.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const cy = y => Math.max(470, Math.min(1150, y));
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  const P = (k, d, txt, xy, dx, dy, size, rot, col) => { if (on(k, d)) pop2d(ctx, txt, xy[0] + dx, cy(xy[1] + dy), size, rot, pk(OV[k]), col); };
  const flick = (k, d, words, xy, dx, dy, size, col, sp = 7) => { if (on(k, d)) { const n = Math.floor(OV[k] * sp); pop2d(ctx, words[n % words.length], xy[0] + (n % 2 ? dx : -dx), cy(xy[1] + dy - (n % 2) * 30), size, n % 2 ? 0.1 : -0.1, 1, col); } };

  if (on('halo')) { const [x, y] = humXY(); ctx.save(); ctx.globalAlpha = 0.55 * Math.min(1, OV.halo / 0.3); ctx.strokeStyle = '#ffe27a'; ctx.lineWidth = 12; for (let i = 0; i < 3; i++) { const p = (OV.halo * 0.6 + i / 3) % 1; ctx.globalAlpha = 0.7 * Math.sin(p * Math.PI); ctx.beginPath(); ctx.arc(x, y, 170 + p * 170, 0, 7); ctx.stroke(); } ctx.restore(); }
  if (on('glow')) { const [x, y] = humXY(); ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.8); ctx.strokeStyle = '#ffe27a'; ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.globalAlpha = 0.9 * Math.min(1, OV.glow / 0.2); for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); const l = 40 + 25 * Math.sin(t * 12 + i); ctx.beginPath(); ctx.moveTo(0, -205); ctx.lineTo(0, -205 - l); ctx.stroke(); } ctx.restore(); }
  if (si == 0 || si == 2 || si == 10) { if (on('om')) { const p = (OV.om * 0.55) % 1, xy = si == 2 ? toScreen(V(0.35, 1.25, -0.6)) : humXY(); ctx.globalAlpha = Math.sin(p * Math.PI); pop2d(ctx, 'ommm', xy[0] - 190, cy(xy[1] - 20 - p * 110), 85, -0.08, 1, '#d9c2ff'); ctx.globalAlpha = 1; } }
  P('flop', 0.8, 'FLOP', headXY(), -40, -200, 140, -0.08, '#ffd400');
  P('shock', 99, '!', headXY(), 90, -170, 170, 0, '#fff');
  P('boop', 0.7, 'BAP', humXY(), 150, -190, 160, 0.1, '#ffd400');
  if (on('breath')) { const [x, y] = humXY(), h = headXY(); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 11; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const p = (OV.breath * 2 + i / 6) % 1, dy = (i % 3 - 1) * 45; const ax = lerp(x, h[0], p), ay = lerp(y + 50, h[1], p) + dy; ctx.globalAlpha = Math.sin(p * Math.PI); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + (h[0] - x) * 0.22, ay + (h[1] - y - 50) * 0.22); ctx.stroke(); } ctx.restore(); }
  flick('breath', 99, ['haaaah', 'haaaaah'], humXY(), 20, -290, 115, '#d9c2ff', 4);
  P('yoink', 0.8, 'YOINK', headXY(), -60, -210, 150, -0.08, '#ffd400');
  if (on('timer')) badge(ctx, '0:' + String(Math.min(59, 1 + Math.floor(OV.timer * 45))).padStart(2, '0'), 430, 430, pk(OV.timer), '#8e5bd6', 110);
  P('crack', 99, 'CRACK', LWs(0, 0.75, 0.1), 0, -330, 190, -0.08, '#ff5a4a');
  P('wat', 99, '?!', headXY(), 60, -190, 150, 0.08, '#fff');
  if (on('str')) pop2d(ctx, 'STRE' + 'E'.repeat(Math.min(3, Math.floor(OV.str * 6))) + 'TCH', 430, 1480, 110, -0.04, pk(OV.str), '#ffd400');
  if (on('anger')) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 150), cy(y - 150)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  if (on('badge')) badge(ctx, 'YOGA 1 : 0 YOU', 430, 1480, pk(OV.badge), '#8e5bd6', 74);
  ctx.restore();
};
function LWs(x, y, z) { return toScreen(LW(x, y, z)); }
