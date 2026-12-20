// EP21 — The vacuum (Dale-style arms race: you want a nap, the vacuum won't stop)

// ---------- 11 a.m. look: clock + daytime window
function drawClock11(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 132px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '11:00' : '11 00', 215, 128); g.font = 'bold 54px monospace'; g.fillText('AM', 452, 172); g.shadowBlur = 0; clockTex.needsUpdate = true; }
{ const tx = glass.material.map, g = tx.userData.g, w = 256, h = 300; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4aa8ff'); gr.addColorStop(1, '#c4e8ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3a0'; g.beginPath(); g.arc(185, 70, 30, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.92)'; for (const [x, y, r] of [[55, 150, 24], [85, 140, 30], [118, 152, 22], [150, 230, 18], [175, 222, 24]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } tx.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Sp = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
const Cy = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const YUP = V(0, 1, 0), YDN = V(0, -1, 0);
const fwd = y => V(Math.sin(y), 0, Math.cos(y));

// ---------- upright vacuum: a floor head + a shaft that always reaches his hands
const vacHead = new THREE.Group(); scene.add(vacHead);
{ const dk = M(0x2a2a30, { roughness: 0.5 }); mesh(B(0.42, 0.08, 0.24), dk, 0, 0.05, 0, vacHead); mesh(B(0.42, 0.025, 0.1), M(0xd8343a, { roughness: 0.4 }), 0, 0.1, -0.03, vacHead);
  mesh(B(0.4, 0.02, 0.03), new THREE.MeshBasicMaterial({ color: 0x9ad8ff }), 0, 0.06, 0.122, vacHead).castShadow = false;
  for (const s of [-1, 1]) mesh(Cy(0.035, 0.035, 0.03, 14), dk, 0.17 * s, 0.035, -0.12, vacHead).rotation.z = Math.PI / 2; }
const vacS = new THREE.Group(); scene.add(vacS);
const dialM = M(0xffd400, { roughness: 0.4 });
{ const rd = M(0xd8343a, { roughness: 0.4 }), dk = M(0x2a2a30); mesh(B(0.2, 0.42, 0.15), rd, 0, 0.3, 0, vacS);
  const can = mesh(Cy(0.065, 0.065, 0.28, 16), M(0xbfd6e6, { roughness: 0.15, transparent: true, opacity: 0.7 }), 0, 0.3, 0.09, vacS); can.castShadow = false;
  mesh(Cy(0.045, 0.045, 0.03, 14), dialM, 0, 0.525, 0.03, vacS);
  mesh(Cy(0.018, 0.018, 0.42, 10), M(0xcccccc, { metalness: 0.6, roughness: 0.3 }), 0, 0.73, 0, vacS);
  mesh(B(0.17, 0.045, 0.045), dk, 0, 0.96, 0, vacS); }
const VLEN = 0.96;
function vacTo(base, yaw, hand, shake = 0) {
  vacHead.position.copy(base); vacHead.rotation.set(0, yaw, 0);
  const at = base.clone().add(V(0, 0.08, 0)).add(fwd(yaw).multiplyScalar(-0.1));
  const d = hand.clone().sub(at); const L = d.length(); vacS.position.copy(at); vacS.quaternion.setFromUnitVectors(YUP, d.normalize()); vacS.scale.set(1, L / VLEN, 1);
  return at;
}
function vacRest(base, yaw) { vacHead.position.copy(base); vacHead.rotation.set(0, yaw, 0); const at = base.clone().add(V(0, 0.08, 0)).add(fwd(yaw).multiplyScalar(-0.1)); vacS.position.copy(at); vacS.scale.set(1, 1, 1); vacS.quaternion.setFromUnitVectors(YUP, V(0, 1, 0).add(fwd(yaw).multiplyScalar(-0.35)).normalize()); return at; }
function bodyPt() { vacS.updateMatrixWorld(true); return vacS.localToWorld(V(0, 0.3, -0.08)); }

// ---------- cord + wall outlet
const OUT = V(3.0, 0.3, -3.97);
mesh(B(0.13, 0.19, 0.02), M(0xf4f4f4), OUT.x, OUT.y, -3.99);
const plug = mesh(B(0.05, 0.05, 0.05), M(0xeeeeee), 0, 0, 0);
const cordM = M(0x1a1a1a, { roughness: 0.5 }); let cord = null;
const CC = V(0.75, 0.015, -1.95);   // where the cord crosses the floor (the cat sits here)
function drawCord(end, mid = CC) { if (cord) { scene.remove(cord); cord.geometry.dispose(); }
  const a = bodyPt(), b = vacS.position.clone().add(V(0, -0.06, 0)).add(fwd(vacHead.rotation.y).multiplyScalar(-0.18)); b.y = 0.015;
  const pts = [a, b, mid.clone(), V(2.8, 0.015, -3.65), V(end.x, Math.min(end.y, 0.05), end.z + 0.1), end.clone()];
  cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.011, 6), cordM); scene.add(cord); plug.position.copy(end); }

// ---------- cordless stick vacuum (origin = grip, points down to the floor)
const stick = new THREE.Group(); scene.add(stick);
const stickL = new THREE.MeshBasicMaterial({ color: 0xc58bff });
{ const pu = M(0x8a4dff, { roughness: 0.35 }), dk = M(0x222228); mesh(B(0.05, 0.14, 0.05), dk, 0, -0.02, 0, stick); mesh(B(0.11, 0.17, 0.13), pu, 0, -0.16, 0.05, stick);
  mesh(Cy(0.05, 0.05, 0.16, 14), M(0xbfd6e6, { roughness: 0.15, transparent: true, opacity: 0.7 }), 0, -0.2, 0.13, stick).rotation.x = 0.3;
  mesh(Cy(0.016, 0.016, 0.78, 10), M(0xcccccc, { metalness: 0.6, roughness: 0.3 }), 0, -0.63, 0.04, stick);
  mesh(B(0.28, 0.045, 0.09), dk, 0, -1.04, 0.06, stick); mesh(B(0.26, 0.012, 0.02), stickL, 0, -1.03, 0.11, stick).castShadow = false; }
function stickTo(hand, floor) { const d = floor.clone().sub(hand); const L = d.length(); stick.position.copy(hand); stick.quaternion.setFromUnitVectors(YDN, d.normalize()); stick.scale.set(1, L / 1.06, 1); }

// ---------- $200 robot vacuum + litter box
const robo = new THREE.Group(); scene.add(robo);
const roboLed = new THREE.MeshBasicMaterial({ color: 0x3fd0ff });
{ mesh(Cy(0.22, 0.22, 0.07, 32), M(0x2b2b33, { roughness: 0.35 }), 0, 0.045, 0, robo); mesh(Cy(0.19, 0.19, 0.012, 32), M(0x5a5a66, { roughness: 0.3 }), 0, 0.084, 0, robo);
  mesh(Cy(0.03, 0.03, 0.012, 16), roboLed, 0, 0.092, 0.07, robo).castShadow = false; mesh(B(0.3, 0.035, 0.05), M(0x777780), 0, 0.04, 0.2, robo); }
const ROBO_Y = 0.09;
const LB = V(2.25, 0, -0.7);
const lbox = new THREE.Group(); scene.add(lbox); lbox.position.copy(LB); lbox.rotation.y = -0.35;
{ const bm = M(0x4f86c6, { roughness: 0.5 }); mesh(B(0.62, 0.04, 0.48), bm, 0, 0.02, 0, lbox);
  mesh(B(0.62, 0.2, 0.03), bm, 0, 0.1, -0.225, lbox); mesh(B(0.62, 0.14, 0.03), bm, 0, 0.07, 0.225, lbox);
  for (const s of [-1, 1]) mesh(B(0.03, 0.2, 0.48), bm, 0.295 * s, 0.1, 0, lbox);
  mesh(B(0.56, 0.1, 0.42), M(0xd9cfb4, { roughness: 1 }), 0, 0.08, 0, lbox); }
const LBIN = V(LB.x, 0.12, LB.z);
const grains = []; { const gm = M(0xd9cfb4, { roughness: 1 }); for (let i = 0; i < 16; i++) { const g = mesh(Sp(0.018, 8, 6), gm, 0, 0, 0); g.castShadow = false; grains.push(g); } }
function puff(r) { grains.forEach((g, i) => { if (r < 0 || r > 0.9) { g.visible = false; return; } g.visible = true; const a = i * 2.4, sp = 0.5 + (i % 4) * 0.15; g.position.set(LB.x + Math.cos(a) * sp * r * 0.7, 0.15 + (1.6 * r - 2.2 * r * r) * (0.6 + (i % 3) * 0.2), LB.z + Math.sin(a) * sp * r * 0.7); }); }
const catGrains = []; { const gm = M(0xd9cfb4, { roughness: 1 }); for (let i = 0; i < 6; i++) { const g = mesh(Sp(0.03, 8, 6), gm, (i - 2.5) * 0.06, 0.27 + (i % 2) * 0.02, -0.02 + (i % 3) * 0.04, cat.head); g.castShadow = false; catGrains.push(g); } }

// ---------- the human (standing)
const hb = makeHuman({ shirt: 0x2f8f83, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
const handR = new THREE.Object3D(); handR.position.set(0, -0.62, 0); hb.arms[0].add(handR);
const handL = new THREE.Object3D(); handL.position.set(0, -0.62, 0); hb.arms[1].add(handL);
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
const hands = () => vl(W_(handR), W_(handL), 0.5);
function stand(p, ry) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function arms(ax, k = 0, sp = 6, t = 0) { const a = Math.sin(t * sp) * k; hb.arms[0].rotation.set(ax - a, 0, 0.32); hb.arms[1].rotation.set(ax - a, 0, -0.32); }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3.4, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.15; }); }
function walk(t, k = 1) { hb.g.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * k; }
const H0 = V(1.35, 0, -1.35);
const CN = V(-0.05, 0.02, -0.55);                 // nap spot on the rug
const YH = Math.atan2(CN.x - H0.x, CN.z - H0.z);  // he faces the cat
// he vacuums toward the cat: arms swing, the head sweeps back and forth
function vacuuming(t, p = H0, y = YH, k = 1, sp = 6) { stand(p, y); arms(-0.55, 0.16 * k, sp, t); const h = hands(); const base = p.clone().add(fwd(y).multiplyScalar(0.78 + 0.16 * Math.sin(t * sp) * k)); base.y = 0; vacTo(base, y, h); return base; }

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
function hiss(t) { angry(); catMouth.visible = true; catMouth.scale.set(1.3, 1.5, 0.4); cat.body.scale.set(0.9, 1.32, 1.05); cat.g.position.y += 0.03; cat.tail.rotation.set(-0.5, 0, Math.sin(t * 40) * 0.08); cat.g.scale.setScalar(CS * 1.08); cat.head.rotation.x = -0.1; }
function curl(t) { loaf(1); sleepy(); cat.head.rotation.set(0.35, 0, 0.25); cat.tail.rotation.y = 0.9; cat.body.scale.y += Math.sin(t * 2.2) * 0.02; }

globalThis.epReset = (T) => {
  drawClock11(); cup.visible = false; human.g.visible = false; lampOn(); lamp.intensity = 2.5; hemi.intensity = 1.5; moon.intensity = 2.3; moon.color.set(0xffe8c4);
  hb.g.visible = true; stand(H0, YH); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; }); annoyed(); hb.eyes.forEach(e => e.scale.set(1, 0.8, 1));
  vacHead.visible = true; vacS.visible = true; vacuuming(T); drawCord(OUT); plug.visible = true; dialM.color.set(0xffd400);
  stick.visible = false; robo.visible = false; robo.rotation.set(0, 0, 0); roboLed.color.set(0x3fd0ff); puff(-1); catGrains.forEach(g => g.visible = false);
  catMouth.visible = false; cat.tail.visible = true; cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.head.scale.set(1, 1, 1); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CN); cat.g.rotation.y = face(CN, H0); cat.tail.rotation.set(0, Math.sin(T * 3) * 0.3, 0);
};
const cams = (t, D, a, b, l, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);
const shk = (k) => V(Math.sin(performance.now() * 0.09) * k, Math.cos(performance.now() * 0.077) * k, 0);

// 0 11 a.m. You want a nap. The vacuum won't stop.
S.push((t, D, sc) => {
  const tv = ct(sc, 'vacuum') + 0.1;
  const walkIn = eout(seg(t, 0, tv)); const p = vl(V(1.75, 0, -1.9), H0, walkIn); vacuuming(t, p, YH, 1, 6); walk(t, 1 - walkIn); drawCord(OUT);
  cat.g.position.copy(CN); cat.g.rotation.y = face(CN, V(0.9, 0, 2.2)) + 0.35;
  if (t < tv) { curl(t); OV.zzz = t + 0.3; OV.vr = t - 0.2; }
  else { const r = t - tv; loaf(1); cat.head.rotation.set(0, 0.5 * eout(seg(r, 0, 0.2)), 0); shock(t, tv); cat.g.position.y += r < 0.25 ? Math.sin(r / 0.25 * Math.PI) * 0.12 : 0; OV.bang = r; OV.vr = t; }
  cams(t, D, V(0.95, 1.25, 2.55), V(0.9, 1.2, 2.3), V(0.55, 0.75, -0.95), 50);
});
// 1 So you hiss at it.
S.push((t, D, sc) => {
  const th = ct(sc, 'hiss') - 0.05; vacuuming(t); drawCord(OUT); OV.vr = t;
  cat.g.position.copy(CN); const yc = face(CN, H0); cat.g.rotation.y = lerp(yc - 1.0, yc - 0.55, eout(seg(t, 0, th)));
  if (t < th) { angry(); } else { hiss(t); OV.hiss = t - th; }
  cams(t, D, V(1.15, 0.62, 1.25), V(1.1, 0.6, 1.1), V(0.22, 0.38, -0.66), 50);
});
// 2 And he f***ing turns it up!
S.push((t, D, sc) => {
  const tt = ct(sc, 'turns') + 0.15; const on = t > tt;
  vacuuming(t, H0, YH, on ? 1.4 : 1, on ? 12 : 6); drawCord(OUT);
  if (on) { dialM.color.set(0xff3a1a); vacHead.position.add(shk(0.012)); smugH(); OV.turbo = t - tt; OV.vr2 = t; } else { OV.vr = t; hb.head.rotation.set(0.3, 0, 0); }
  const yc = face(CN, H0), away = fwd(yc).multiplyScalar(-1);
  if (!on) { cat.g.position.copy(CN); cat.g.rotation.y = yc; hiss(t); }
  else { const r = t - tt; const k = eout(seg(r, 0, 0.6)); cat.g.position.copy(CN).add(away.multiplyScalar(0.35 * k)); cat.g.rotation.y = yc; cat.body.rotation.x = -0.15; loaf(0.5); cat.eyes.forEach(e => e.scale.set(1, 0.25, 1)); cat.brows.forEach(b => b.visible = true); cat.head.rotation.set(-0.15, 0, Math.sin(t * 50) * 0.05); cat.g.position.x += Math.sin(t * 60) * 0.006; OV.wind = r; }
  if (t < tt) cams(t, tt, V(2.0, 1.6, 0.65), V(1.95, 1.55, 0.55), V(0.95, 0.9, -1.1), 50);
  else cams(t - tt, D - tt, V(1.0, 0.95, 1.6), V(0.97, 0.9, 1.45), V(-0.2, 0.45, -0.55), 50, 0);
});
// 3 So you sit on the cord.
const C2 = V(-0.3, 0.02, -0.3);
S.push((t, D, sc) => {
  const ts = ct(sc, 'sit') - 0.1, tc = ct(sc, 'cord.') + 0.05; const ty = tc + 0.3;
  const seat = CC.clone(); seat.y = 0.02;
  let base;
  if (t < ty) { base = vacuuming(t); drawCord(OUT); OV.vr = t; }
  else { const r = t - ty; stand(H0, YH); hb.g.position.add(fwd(YH).multiplyScalar(-0.06 * Math.exp(-r * 6) * Math.sin(r * 30))); arms(-0.7); const h = hands(); base = H0.clone().add(fwd(YH).multiplyScalar(0.82 - 0.12 * eout(seg(r, 0, 0.12)))); base.y = 0; vacTo(base, YH, h); drawCord(OUT, V(CC.x, 0.06, CC.z)); OV.yank = r; if (r > 0.25) { hb.head.rotation.set(0, 1.1 * eout(seg(r, 0.25, 0.5)), 0); annoyed(); OV.q = r - 0.35; } }
  const j = seg(t, ts, tc);
  if (j <= 0) { cat.g.position.copy(C2); cat.g.rotation.y = face(C2, seat); hunt(); }
  else if (j < 1) { hop(C2, seat, j, 0.4); cat.g.rotation.y = face(C2, seat); hunt(); }
  else { cat.g.position.copy(seat); cat.g.rotation.y = lerp(face(C2, seat), face(seat, V(-0.4, 0, -2.6)) + 0.5, eout(seg(t, tc, tc + 0.3))); loaf(0.8 * back(seg(t, tc, tc + 0.25))); smug(); OV.plop = t - tc; }
  cams(t, D, V(-0.6, 1.3, -2.85), V(-0.55, 1.25, -2.78), V(1.0, 0.48, -1.75), 50);
});
// 4 And he f***ing vacuums you!
S.push((t, D, sc) => {
  const tv = ct(sc, 'vacuums') + 0.15; const seat = CC.clone(); seat.y = 0.02;
  const yT = face(H0, seat), k = eio(seg(t, 0.05, tv)); const y = lerp(YH, yT + 0.25, k);
  stand(H0, y); hb.head.rotation.set(0.3 * k, 0, 0); arms(lerp(-0.7, -0.5, k));
  const h = hands(); const top = seat.clone().add(V(0, 0.44, 0)); const b0 = H0.clone().add(fwd(YH).multiplyScalar(0.7)); b0.y = 0;
  const base = vl(b0, top, k); base.y = Math.sin(k * Math.PI) * 0.25 + lerp(0, top.y, k); vacTo(base, y, h); drawCord(OUT, V(CC.x, 0.06, CC.z));
  cat.g.position.copy(seat); cat.g.rotation.y = face(seat, V(-0.5, 0, 1.5));
  if (t < tv) { loaf(0.8); smug(); if (t > tv - 0.35) shock(t, tv - 0.35); }
  else { const r = t - tv, s = Math.sin(r * 28); smugH(); annoyed(); smugH(); arms(-0.5, 0.05, 20, t);
    cat.body.scale.set(0.82, 1.45 + 0.05 * s, 0.9); cat.head.position.y = 0.86 + 0.02 * s; cat.g.position.y = 0.02 + 0.04 + 0.02 * s; cat.eyes.forEach(e => e.scale.setScalar(1.7)); catMouth.visible = true; catMouth.scale.set(1.0, 2.0, 0.4); cat.tail.rotation.set(-1.0, 0, s * 0.2);
    vacHead.position.y = cat.g.position.y + 0.42 * CS + 0.12; vacTo(vacHead.position.clone(), y, hands()); OV.slurp = r; OV.vr = t; }
  cams(t, D, V(-0.1, 0.9, -0.75), V(-0.05, 0.88, -0.85), V(0.95, 0.5, -1.85), 50);
});
// 5 So you pull the plug.
const CP = V(2.75, 0, -3.5);
S.push((t, D, sc) => {
  const tp = ct(sc, 'pull'), tq = ct(sc, 'plug.') + 0.08; const seat = CC.clone();
  const y = face(H0, seat) + 0.25; stand(H0, y); arms(-0.5); const top = seat.clone().add(V(0, 0.1, 0)); top.y = 0; vacTo(top, y, hands());
  cat.g.position.copy(CP); const yP = face(CP, OUT); cat.g.rotation.y = yP; cat.head.rotation.x = 0.35; const away = fwd(yP).multiplyScalar(-1);
  const mouth = () => { cat.g.updateMatrixWorld(true); return cat.head.localToWorld(V(0, -0.12, 0.3)); };
  if (t < tq) { drawCord(OUT); OV.vr = t; hunt(); if (t > tp) { cat.g.position.add(away.clone().multiplyScalar(Math.sin(t * 30) * 0.02)); angry(); } }
  else { const r = t - tq, k = eout(seg(r, 0, 0.3)); cat.g.position.copy(CP).add(away.clone().multiplyScalar(0.3 * k)); cat.g.rotation.x = -0.15 * (1 - k); drawCord(mouth()); smug(); OV.pop = r; dialM.color.set(0x333333); if (r > 0.3) { const yy = lerp(y, face(H0, CP), eout(seg(r, 0.3, 0.5))); stand(H0, yy); arms(-0.5); vacTo(top, y, hands()); drawCord(mouth()); shockH(); hb.head.rotation.set(-0.1, 0, 0); OV.huh = r - 0.3; } }
  if (t < tq + 0.35) cams(t, tq + 0.35, V(3.85, 0.68, -3.9), V(3.8, 0.66, -3.88), V(2.75, 0.35, -3.5), 50, 0);
  else cams(t - tq - 0.35, D, V(3.1, 1.35, -3.5), V(3.05, 1.32, -3.45), V(1.5, 0.95, -1.5), 50);
});
// 6 And he f***ing has a cordless one!
S.push((t, D, sc) => {
  const th = ct(sc, 'has'), tc = ct(sc, 'cordless') + 0.1; const seat = CC.clone();
  const yR = face(H0, seat) + 0.25; const a0 = vacRest(seat.clone().setY(0), yR);
  cat.g.position.copy(CP).add(fwd(face(CP, OUT)).multiplyScalar(-0.3)); cat.g.rotation.y = face(cat.g.position, H0); cat.head.rotation.x = 0.2; plug.visible = true; { cat.g.updateMatrixWorld(true); drawCord(cat.head.localToWorld(V(0, -0.12, 0.3))); }
  const P6 = H0; const y6 = face(P6, CP); stand(P6, y6);
  if (t < th) { arms(-0.1); shockH(); smug(); }
  else { const k = eout(seg(t, th, tc)); stick.visible = true; arms(lerp(0.3, -0.75, k)); const h = W_(handR); const fl = P6.clone().add(fwd(y6).multiplyScalar(lerp(0.2, 0.95, k))); fl.y = lerp(0.9, 0, k); stickTo(h, fl);
    hb.arms[1].rotation.set(-0.1, 0, -0.2);
    if (t > tc) { smugH(); hb.head.rotation.set(0.15, 0, 0); stickL.color.set(0xe6c8ff); OV.vr3 = t; shock(t, tc); if (t > tc + 0.5) { angry(); catMouth.visible = false; OV.anger = t - tc - 0.5; } } else { annoyed(); hunt(); } }
  const c6 = cat.g.position.clone(), d6 = H0.clone().sub(c6).setY(0).normalize();
  if (t < tc + 0.45) cams(t, tc + 0.45, H0.clone().sub(d6.clone().multiplyScalar(2.5)).setY(1.4), H0.clone().sub(d6.clone().multiplyScalar(2.35)).setY(1.38), V(H0.x, 1.05, H0.z), 50);
  else cams(t - tc - 0.45, D, c6.clone().add(d6.clone().multiplyScalar(1.3)).setY(0.68), c6.clone().add(d6.clone().multiplyScalar(1.2)).setY(0.66), c6.clone().setY(0.35), 50);
});
// 7 He buys a 200 dollar robot.
const RB = V(0.55, 0, -0.2), CR = V(0.2, 0.02, -0.85);
S.push((t, D, sc) => {
  const t2 = ct(sc, '200') - 0.05; vacHead.visible = false; vacS.visible = false; plug.visible = false; if (cord) cord.visible = false;
  stand(V(0.9, 0, -2.4), face(V(0.9, 0, -2.4), RB)); arms(-0.1); smugH();
  robo.visible = true; const d = seg(t, 0.05, 0.4); robo.position.set(RB.x, 0.9 * (1 - d * d), RB.z); robo.rotation.set(0.5 * (1 - d), face(RB, CR), 0); OV.clack = t - 0.4;
  if (t > 0.5) roboLed.color.set(Math.floor(t * 4) % 2 ? 0x3fd0ff : 0x0a4060);
  cat.g.position.copy(CR); cat.g.rotation.y = face(CR, RB); angry(); cat.head.rotation.x = 0.25; if (t > t2) { OV.price = t - t2; hunt(); }
  cams(t, D, V(1.15, 1.4, 1.75), V(1.1, 1.35, 1.6), V(0.3, 0.55, -0.5), 50);
});
// 8 You sniff it... and ride it.
const RA = V(1.25, 0, 0.2);
function roboPath(u) { const a = RB, c = V(-0.3, 0, 0.6), b = RA; const p = V(0, 0, 0); p.x = (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x; p.z = (1 - u) * (1 - u) * a.z + 2 * (1 - u) * u * c.z + u * u * b.z; return p; }
function roboYaw(u) { const p = roboPath(Math.max(0, u - 0.01)), q = roboPath(Math.min(1, u + 0.01)); return face(p, q); }
S.push((t, D, sc) => {
  const tr = ct(sc, 'ride') - 0.05, ti = ct(sc, 'it.'); vacHead.visible = false; vacS.visible = false; plug.visible = false; if (cord) cord.visible = false;
  stand(V(0.9, 0, -2.4), face(V(0.9, 0, -2.4), RB)); arms(-0.1); smugH();
  robo.visible = true; roboLed.color.set(0x3fd0ff);
  const u = seg(t, ti, D + 0.6) * 0.62; robo.position.copy(roboPath(u)); robo.position.y = 0; robo.rotation.set(0, u > 0 ? roboYaw(u) : face(RB, CR), 0);
  const S1 = V(0.38, 0.02, -0.52), top = () => robo.position.clone().setY(ROBO_Y);
  if (t < tr) { const w = seg(t, 0, 0.35); cat.g.position.copy(vl(CR, S1, w)); if (w < 1) catWalk(t); cat.g.rotation.y = face(CR, RB); cat.head.rotation.set(0.55, 0, Math.sin(t * 12) * 0.09); hunt(); OV.sniff = t - 0.25; }
  else { const j = seg(t, tr, ti); if (j < 1) { hop(S1, top(), j, 0.35); cat.g.rotation.y = face(CR, RB); hunt(); } else { cat.g.position.copy(top()); cat.g.rotation.y = robo.rotation.y; loaf(0.9); smug(); cat.tail.rotation.y = Math.sin(t * 4) * 0.4; OV.vroom = t - ti - 0.2; } }
  if (t < tr) cams(t, tr, V(0.8, 0.72, 0.75), V(0.77, 0.7, 0.65), V(0.4, 0.3, -0.45), 50);
  else cams(t - tr, D - tr, V(1.25, 1.05, 1.3), V(1.4, 1.1, 1.45), V(0.45, 0.25, -0.2), 50);
});
// 9 And it f***ing drives you into the litter box!
const LBF = V(1.85, 0, -0.45), CATB = face(LB, V(2.9, 0, 0.6));
S.push((t, D, sc) => {
  const tb = ct(sc, 'litter') + 0.2; vacHead.visible = false; vacS.visible = false; plug.visible = false; if (cord) cord.visible = false; hb.g.visible = false;
  robo.visible = true; const p0 = roboPath(0.62), y0 = roboYaw(0.62);
  const k = seg(t, 0, tb); const yB = face(p0, LBF); const p = vl(p0, LBF, k * (0.6 + 0.4 * k)); robo.position.copy(p); robo.rotation.set(0, lerp(y0, yB, eout(seg(t, 0, 0.5))), 0);
  if (t > tb) { const r = t - tb; robo.position.copy(LBF).add(fwd(yB).multiplyScalar(-0.08 * eout(seg(r, 0, 0.15)))); roboLed.color.set(0xff3a3a); }
  if (t < tb) { cat.g.position.copy(robo.position).setY(ROBO_Y); cat.g.rotation.y = robo.rotation.y; loaf(0.9); smug(); if (t > ct(sc, 'drives')) { hunt(); shock(t, tb - 0.6); } }
  else { const r = t - tb, j = seg(r, 0, 0.4); const from = LBF.clone().setY(ROBO_Y); if (j < 1) { hop(from, LBIN, j, 0.45); cat.g.rotation.set(-1.2 * Math.sin(j * Math.PI), lerp(yB, CATB, j), 0); shock(t, tb); } else { cat.g.position.copy(LBIN); cat.g.rotation.set(0, CATB, 0); loaf(1); cat.eyes.forEach(e => e.scale.set(1, 0.3, 1)); catGrains.forEach(g => g.visible = true); }
    OV.bonk = r; puff(r - 0.38); if (r > 0.45) OV.pfft = r - 0.45; }
  if (t < tb + 0.05) cams(t, tb, V(3.15, 1.05, -1.75), V(3.1, 1.0, -1.7), V(1.5, 0.25, -0.1), 50);
  else cams(t - tb, D - tb, V(3.0, 1.0, 0.8), V(2.95, 0.92, 0.7), V(2.1, 0.3, -0.7), 50, t < tb + 0.15 ? 0.02 : 0);
});
// 10 You want a nap. (loops back to the top)
S.push((t, D, sc) => {
  vacHead.visible = false; vacS.visible = false; plug.visible = false; if (cord) cord.visible = false; hb.g.visible = false;
  robo.visible = true; const yB = face(roboPath(0.62), LBF); const b = Math.abs(Math.sin(t * 4.2)); robo.position.copy(LBF).add(fwd(yB).multiplyScalar(-0.1 * b)); robo.rotation.set(0, yB, 0); roboLed.color.set(Math.floor(t * 4) % 2 ? 0xff3a3a : 0x601010);
  const bump = Math.max(0, Math.cos(t * 4.2) * (Math.sin(t * 4.2) < 0.25 ? 1 : 0));
  cat.g.position.copy(LBIN); cat.g.position.x += 0.015 * bump; cat.g.rotation.set(0, CATB, 0); loaf(1); catGrains.forEach(g => g.visible = true);
  if (t < 0.9) { cat.eyes.forEach(e => e.scale.set(1, lerp(0.3, 0.12, seg(t, 0, 0.9)), 1)); } else { sleepy(); OV.zzz2 = t - 0.9; }
  OV.bonk2 = t; OV.badge = t - ct(sc, 'nap.') - 0.1;
  cams(t, D, V(2.9, 0.85, 0.6), V(2.85, 0.78, 0.4), V(2.15, 0.25, -0.7), 50);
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
    ctx.font = '700 130px Pop'; const txt = '11 A.M. VS THE VACUUM'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 340); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const vacXY = () => { vacHead.updateMatrixWorld(true); return toScreen(vacHead.position.clone().add(V(0, 0.35, 0))); };
  const cy = y => Math.max(470, Math.min(1150, y));
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  const P = (k, d, txt, xy, dx, dy, size, rot, col) => { if (on(k, d)) pop2d(ctx, txt, xy[0] + dx, cy(xy[1] + dy), size, rot, pk(OV[k]), col); };
  const flick = (k, d, words, xy, dx, dy, size, col, sp = 7) => { if (on(k, d)) { const n = Math.floor(OV[k] * sp); pop2d(ctx, words[n % words.length], xy[0] + (n % 2 ? dx : -dx), cy(xy[1] + dy - (n % 2) * 30), size, n % 2 ? 0.1 : -0.1, 1, col); } };
  if (on('zzz')) { for (let i = 0; i < 3; i++) { const p = ((OV.zzz * 0.7 + i / 3) % 1); const [x, y] = headXY(); ctx.globalAlpha = Math.sin(p * Math.PI); pop2d(ctx, 'z', x + 40 + p * 90, cy(y - 120 - p * 160), 60 + i * 14, -0.1, 1, '#fff'); } ctx.globalAlpha = 1; }
  if (si <= 1 || si == 3 || si == 4 || si == 5) flick('vr', 99, ['vrrrr', 'VRRRR', 'vrrr'], vacXY(), 60, -120, si == 4 ? 105 : 85, '#cfe8ff', 6);
  flick('vr2', 99, ['VRRRRRR', 'VRRRRRRR!'], vacXY(), 50, -150, 125, '#ff9a8a', 9);
  P('bang', 0.9, '!', headXY(), 0, -190, 170, 0, '#ffd400');
  flick('hiss', 99, ['HSSSS', 'HSSSSS'], headXY(), 30, -200, 130, '#ff6f6f', 5);
  if (on('turbo')) badge(ctx, 'TURBO', 430, 560, pk(OV.turbo), '#e0302a', 88);
  if (on('wind')) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 9; ctx.lineCap = 'round'; const [x, y] = headXY(); for (let i = 0; i < 5; i++) { const p = (OV.wind * 2.5 + i / 5) % 1; const yy = y - 60 + i * 45, xx = x + 260 - p * 360; ctx.globalAlpha = Math.sin(p * Math.PI); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 110, yy); ctx.stroke(); } ctx.restore(); }
  P('plop', 0.6, 'PLOP', headXY(), -120, -200, 130, -0.08, '#ffd400');
  P('yank', 0.7, 'YANK', vacXY(), 80, -300, 130, 0.08, '#ffd400');
  P('q', 99, '?', humXY(), 20, -220, 160, 0.1, '#fff');
  flick('slurp', 99, ['SHLURRP', 'SHLLLRP'], headXY(), 40, -250, 120, '#8fe8ff', 6);
  P('pop', 0.6, 'POP', headXY(), 40, -200, 150, -0.1, '#ffd400');
  P('huh', 99, '?!', humXY(), 30, -220, 150, 0.08, '#ff9a8a');
  if (si == 6) { const sxy = () => { stick.updateMatrixWorld(true); return toScreen(stick.localToWorld(V(0, -0.8, 0))); }; flick('vr3', 99, ['VRRRM', 'vrrrm', 'VRRRRM'], sxy(), 60, -130, 110, '#e2c8ff', 7); }
  if (on('anger')) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 150), cy(y - 150)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  P('clack', 0.6, 'CLACK', toScreen(V(RB.x, 0.3, RB.z)), 0, -60, 120, -0.06, '#8fe8ff');
  if (on('price')) { const s = pk(OV.price); ctx.save(); ctx.translate(330, 560); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-170, -70); ctx.lineTo(100, -70); ctx.lineTo(160, 0); ctx.lineTo(100, 70); ctx.lineTo(-170, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(110, 0, 13, 0, 7); ctx.fill(); ctx.font = '700 105px Pop'; ctx.fillText('$200', -35, 38); ctx.restore(); }
  flick('sniff', 0.6, ['sniff', 'sniff'], headXY(), 50, -170, 80, '#fff', 4);
  P('vroom', 99, 'vroom ~', headXY(), -40, -190, 100, -0.06, '#8fe8ff');
  P('bonk', 0.6, 'BONK', toScreen(LBF.clone().setY(0.2)), -40, -120, 140, -0.1, '#ffd400');
  P('pfft', 0.8, 'PFFT', headXY(), 60, -210, 130, 0.08, '#e8dcc0');
  if (si == 10) { const n = Math.floor(OV.bonk2 * 4.2 / Math.PI); const ph = (OV.bonk2 * 4.2 / Math.PI) % 1; if (ph < 0.45) pop2d(ctx, 'bonk', toScreen(LBF.clone().setY(0.15))[0] - 60 + (n % 2) * 40, cy(toScreen(LBF.clone().setY(0.15))[1] - 90), 80, -0.1, pk(ph), '#ffd400'); }
  if (on('zzz2')) { for (let i = 0; i < 3; i++) { const p = ((OV.zzz2 * 0.7 + i / 3) % 1); const [x, y] = headXY(); ctx.globalAlpha = Math.sin(p * Math.PI); pop2d(ctx, 'z', x + 40 + p * 90, cy(y - 120 - p * 160), 60 + i * 14, -0.1, 1, '#fff'); } ctx.globalAlpha = 1; }
  if (on('badge')) badge(ctx, 'ROBOT 1 : 0 YOU', 430, 1480, pk(OV.badge), '#3a6fc0', 70);
  ctx.restore();
};
