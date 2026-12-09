// EP10 — Suitcase (Dale-style arms race: the cat won't let him go, he keeps packing anyway)

// ---------- evening look, clock 9:00 PM, lamp on
function drawClockPM() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('9:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);

// ---------- suitcase (open, lying on the rug)
const SW = 0.9, SD = 0.6, SH = 0.25, LID_OPEN = -1.95;
const SC0 = V(0.3, 0.02, -0.75);
const suit = new THREE.Group(); scene.add(suit);
{ const sm = M(0x2f6fb0, { roughness: 0.45 }), lin = M(0x1d2b3a, { roughness: 0.95 });
  mesh(B(SW, 0.03, SD), sm, 0, 0.015, 0, suit); mesh(B(SW - 0.06, 0.004, SD - 0.06), lin, 0, 0.032, 0, suit);
  for (const s of [-1, 1]) { mesh(B(0.03, SH, SD), sm, s * (SW / 2 - 0.015), SH / 2, 0, suit); mesh(B(SW, SH, 0.03), sm, 0, SH / 2, s * (SD / 2 - 0.015), suit); }
  mesh(B(0.04, 0.05, 0.22), M(0x222222), SW / 2 + 0.03, SH * 0.55, 0, suit);          // handle (top when upright)
  for (const z of [-0.2, 0.2]) mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 12), M(0x222222), -SW / 2 - 0.02, 0.06, z, suit).rotation.z = Math.PI / 2;  // wheels
}
const lid = new THREE.Group(); lid.position.set(0, SH, -SD / 2); suit.add(lid);
{ const sm = M(0x2f6fb0, { roughness: 0.45 }), lin = M(0x1d2b3a, { roughness: 0.95 });
  mesh(B(SW, 0.03, SD), sm, 0, 0.105, SD / 2, lid); mesh(B(SW - 0.06, 0.004, SD - 0.06), lin, 0, 0.088, SD / 2, lid);
  for (const s of [-1, 1]) { mesh(B(0.03, 0.12, SD), sm, s * (SW / 2 - 0.015), 0.06, SD / 2, lid); }
  mesh(B(SW, 0.12, 0.03), sm, 0, 0.06, 0.015, lid); mesh(B(SW, 0.12, 0.03), sm, 0, 0.06, SD - 0.015, lid);
  for (const [x, z, c] of [[-0.25, 0.2, 0xffd400], [0.15, 0.4, 0xff6fb1], [0.3, 0.15, 0x7ee06b]]) mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.005, 20), M(c), x, 0.122, z, lid);  // stickers
}
// peeking eyes in the zipper gap
const peek = new THREE.Group(); suit.add(peek);
for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.03, 16, 12), M(0x161616, { roughness: 0.25 }), 0.06 * s + 0.08, 0.282, SD / 2 - 0.02, peek); e.scale.set(0.9, 1.0, 0.6);
  mesh(new THREE.SphereGeometry(0.01, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), 0.06 * s + 0.09, 0.29, SD / 2 - 0.0, peek); }

// ---------- clothes
function folded(col, w = 0.26, d = 0.32) { const g = new THREE.Group(); mesh(B(w, 0.07, d), M(col, { roughness: 0.95 }), 0, 0.035, 0, g); mesh(B(w * 0.6, 0.012, 0.05), M(new THREE.Color(col).multiplyScalar(0.8)), 0, 0.072, d * 0.3, g); scene.add(g); return g; }
const shirtA = folded(0xd9534f), shirtB = folded(0x7fb069), shirtC = folded(0xf0e1b0, 0.2), held = folded(0x7fb069);
const towel = new THREE.Group(); scene.add(towel); mesh(B(0.42, 0.035, 0.3), M(0xffffff, { roughness: 1 }), 0, 0, 0, towel);
function makeSock(col) { const g = new THREE.Group(); const m = M(col, { roughness: 0.95 });
  const a = mesh(new THREE.CapsuleGeometry(0.035, 0.12, 6, 10), m, 0, 0, 0, g); a.rotation.z = Math.PI / 2;
  const f = mesh(new THREE.CapsuleGeometry(0.033, 0.07, 6, 10), m, 0.085, 0, 0.045, g); f.rotation.x = Math.PI / 2;
  mesh(B(0.03, 0.074, 0.074), M(0xffffff), -0.09, 0, 0, g); scene.add(g); return g; }
const socks = [makeSock(0xff5c8a), makeSock(0x5cc8ff), makeSock(0xffd400)];
const local = (x, y, z) => SC0.clone().add(V(x, y, z));
const SOCK_IN = [local(0.25, 0.07, 0.2), local(-0.12, 0.07, 0.2), null];     // last one goes on your head
const SOCK_OUT = [V(1.0, 0.05, 0.05), V(-0.45, 0.05, -0.1), V(0.75, 0.05, 0.35)];
const SHIRT_A = local(-0.28, 0.035, -0.06), SHIRT_B = local(-0.28, 0.105, -0.06), SHIRT_C = local(0.33, 0.035, -0.02);

// ---------- passport, phone, charger, his spare shirt (on the bed)
const passport = new THREE.Group(); scene.add(passport);
mesh(B(0.2, 0.02, 0.28), M(0x7a1424, { roughness: 0.6 }), 0, 0.01, 0, passport);
mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.004, 20), M(0xe0b84a, { metalness: 0.6, roughness: 0.3 }), 0, 0.021, -0.02, passport);
const P_PASS = V(1.02, 0.02, -0.12);
const phoneTex = canvasTex(256, 512, (g, w, h) => {
  g.fillStyle = '#10161f'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a1424'; g.fillRect(0, 0, w, 120);
  g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('e-PASSPORT', w / 2, 75);
  g.fillStyle = '#c9d3e0'; g.fillRect(28, 150, 90, 115); g.fillStyle = '#3b2a20'; g.beginPath(); g.arc(73, 190, 26, 0, 7); g.fill(); g.fillStyle = '#f1c9a5'; g.beginPath(); g.arc(73, 200, 22, 0, 7); g.fill();
  g.fillStyle = '#8aa0b8'; for (let i = 0; i < 4; i++) g.fillRect(135, 160 + i * 26, 95 - i * 12, 12);
  g.fillStyle = '#2ecc71'; g.beginPath(); g.arc(w / 2, 375, 62, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(w / 2 - 28, 375); g.lineTo(w / 2 - 6, 398); g.lineTo(w / 2 + 32, 350); g.stroke();
  g.fillStyle = '#fff'; g.font = 'bold 30px sans-serif'; g.fillText('VERIFIED', w / 2, 480); });
const phone = new THREE.Group(); scene.add(phone);
{ const pm = M(0x111111, { roughness: 0.3 }); mesh(B(0.09, 0.18, 0.012), [pm, pm, pm, pm, new THREE.MeshBasicMaterial({ map: phoneTex }), pm], 0, 0, 0, phone); phone.scale.setScalar(1.9); }
const charger = new THREE.Group(); scene.add(charger);
{ const wm = M(0xf4f4f4, { roughness: 0.4 });
  mesh(B(0.07, 0.08, 0.05), wm, 0, 0, 0, charger);
  for (const x of [-0.015, 0.015]) mesh(B(0.008, 0.035, 0.004), M(0xcccccc, { metalness: 0.8, roughness: 0.3 }), x, 0.055, 0, charger);
  const cv = new THREE.CatmullRomCurve3([V(0, -0.04, 0), V(0.03, -0.15, 0.02), V(-0.04, -0.25, -0.02), V(0.04, -0.35, 0.02), V(0, -0.45, 0)]);
  mesh(new THREE.TubeGeometry(cv, 40, 0.008, 6), wm, 0, 0, 0, charger); charger.scale.setScalar(1.5); }
const CHG_TABLE = V(1.25, 1.06, -2.75);
const bedShirt = new THREE.Group(); scene.add(bedShirt);
{ const sm = M(0x3b6fb6, { roughness: 0.95 }); mesh(B(0.5, 0.03, 0.55), sm, 0, 0.015, 0, bedShirt); mesh(B(0.16, 0.06, 0.06), sm, 0, 0.03, -0.26, bedShirt);
  for (const s of [-1, 1]) { const sl = mesh(B(0.32, 0.03, 0.14), sm, 0.36 * s, 0.015, -0.17, bedShirt); sl.rotation.y = 0.5 * s; } }
const sleeve = mesh(B(0.14, 0.05, 0.5), M(0x3b6fb6, { roughness: 0.95 }), 0, 0, 0);   // sleeve draped over the sleeping cat
const BED_SPOT = V(-1.35, 0.97, -1.35);

// ---------- the human (standing, scaled down a bit)
const hb = makeHuman({ shirt: 0x3b6fb6, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
const handR = new THREE.Object3D(); handR.position.set(0, -0.64, 0.02); hb.arms[0].add(handR);   // his right hand (screen left)
const handL = new THREE.Object3D(); handL.position.set(0, -0.64, 0.02); hb.arms[1].add(handL);   // his left hand (screen right, cat side)
const HUM0 = V(0.3, 0, -1.55);
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function stand(p, ry = 0) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function bend(k) { hb.top.rotation.x = 0.85 * k; }
function packArms(t, k = 1, sp = 5) { const p = (Math.sin(t * sp) + 1) / 2; hb.arms.forEach((a, i) => a.rotation.set(lerp(-0.3, -1.15 - 0.3 * p, k), 0, (i ? -1 : 1) * 0.15)); }
function walk(t, k = 1) { hb.g.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * k; hb.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 9 + i * Math.PI) * 0.4 * k); }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
const headSock = makeSock(0xffd400); scene.remove(headSock); cat.head.add(headSock); headSock.position.set(0.02, 0.27, -0.02); headSock.rotation.set(0, 0.4, 0.35); headSock.scale.setScalar(1 / CS * 0.9);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function sad() { cat.brows.forEach((b, i) => { b.visible = true; b.rotation.z = (i ? -1 : 1) * 0.45; }); cat.eyes.forEach(e => e.scale.setScalar(1.55)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function happyEyes() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
const CAT_FLOOR = V(1.12, 0.02, -0.38);
const CAT_IN = local(0.08, 0.035, 0.03);
function inCase() { cat.g.position.copy(CAT_IN); cat.g.rotation.y = 0.25; }
function lieOn(k = 1) { cat.g.position.copy(P_PASS); cat.g.position.y += 0.02; cat.g.position.z -= 0.14 * k; cat.g.position.x += 0.05 * k; cat.g.rotation.y = -0.5; cat.body.scale.set(lerp(0.95, 1.2, k), lerp(1.15, 0.8, k), lerp(1, 1.3, k)); cat.head.position.y = lerp(0.74, 0.56, k); }

globalThis.epReset = (T) => {
  drawClockPM(); cup.visible = false; human.g.visible = false; lampOn();
  hemi.intensity = 0.9; moon.intensity = 1.4;
  suit.position.copy(SC0); suit.rotation.set(0, 0, 0); suit.visible = true; lid.rotation.set(LID_OPEN, 0, 0); peek.visible = false;
  shirtA.position.copy(SHIRT_A); shirtB.position.copy(SHIRT_B); shirtA.rotation.set(0, 0.05, 0); shirtB.rotation.set(0, -0.08, 0); shirtA.visible = true; shirtB.visible = true;
  shirtC.visible = false; shirtC.position.copy(SHIRT_C); shirtC.rotation.set(0, 0, 0); held.visible = false; held.rotation.set(0, 0, 0);
  towel.visible = false; towel.rotation.set(0, 0, 0);
  socks.forEach((s, i) => { s.visible = false; s.rotation.set(0, i * 0.7, 0); if (SOCK_IN[i]) s.position.copy(SOCK_IN[i]); }); headSock.visible = false;
  passport.visible = true; passport.position.copy(P_PASS); passport.rotation.set(0, 0.4, 0);
  phone.visible = false; charger.visible = true; charger.position.copy(CHG_TABLE); charger.rotation.set(-Math.PI / 2, 0, 0.3);
  bedShirt.visible = false; sleeve.visible = false;
  hb.g.visible = true; stand(HUM0); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => { a.rotation.set(-0.1, 0, (i ? -1 : 1) * 0.1); a.scale.set(1, 1, 1); });
  catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CAT_FLOOR); cat.g.rotation.y = face(CAT_FLOOR, SC0);
};

// 0 Sunday, 9 p.m. He's packing. You won't let him go.
S.push((t, D, sc) => {
  const tp = ct(sc, 'packing.') - 0.3, ty = ct(sc, 'You') - 0.05;
  bend(1); packArms(t, 1, 4); hb.head.rotation.set(0.2, 0, 0);
  if (t < tp + 0.5) { held.visible = true; const a = W_(handR), b = W_(handL); held.position.set((a.x + b.x) / 2, Math.min(a.y, b.y) - 0.02, (a.z + b.z) / 2 + 0.05);
    if (t > tp) held.position.lerp(SHIRT_B, eio(seg(t, tp, tp + 0.5))); shirtB.visible = false; }
  cat.g.rotation.y = face(CAT_FLOOR, V(0.2, 0, 1.6)); cat.head.rotation.set(-0.35, -0.6, Math.sin(t * 1.5) * 0.08); cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  if (t > ty) { angry(0); cat.head.rotation.set(-0.2, -0.3, 0); OV.anger = { level: 0, t: t - ty }; }
  setCam(vl(V(0.85, 1.55, 3.6), V(0.8, 1.45, 3.1), eio(seg(t, 0, D))), V(0.45, 0.75, -0.85), 50);
});
// 1 So you sit in his suitcase.
S.push((t, D, sc) => {
  const tj = ct(sc, 'sit') - 0.05, j = seg(t, tj, tj + 0.45);
  bend(lerp(1, 0.35, eio(seg(t, tj, tj + 0.4)))); packArms(t, lerp(1, 0.5, j), 4); hb.head.rotation.set(0.35, 0, 0);
  cat.g.position.copy(vl(CAT_FLOOR, CAT_IN, eio(j))); cat.g.position.y = lerp(CAT_FLOOR.y, CAT_IN.y, j) + Math.sin(j * Math.PI) * 0.4;
  cat.g.rotation.y = lerp(face(CAT_FLOOR, SC0), 0.25, j); cat.g.rotation.x = j > 0 && j < 1 ? lerp(-0.5, 0.3, j) : 0;
  cat.tail.rotation.y = Math.sin(t * 7) * 0.5;
  if (j >= 1) { smug(); cat.head.rotation.set(0.1, 0, 0); hb.eyes.forEach(e => e.scale.setScalar(1.4)); hb.mouth.scale.set(1, 2, 1); }
  else cat.eyes.forEach(e => e.scale.setScalar(1.35));
  OV.swoosh = j > 0 && j < 1 ? j : undefined;
  setCam(vl(V(0.9, 1.45, 3.0), V(0.75, 1.35, 2.6), eio(seg(t, 0, D))), V(0.4, 0.6, -0.8), 50);
});
// packing items: [object, target, rotation y]
const PACK = [[shirtC, SHIRT_C, 0.1], [socks[0], SOCK_IN[0], 0.3], [socks[1], SOCK_IN[1], -0.4], [towel, null, 0], [headSock, null, 0]];
function towelOn() { towel.position.copy(CAT_IN).add(V(0.02, 0.44, -0.14)); towel.rotation.set(0.35, 0.25, 0.1); }
// 2 And he f***ing packs around you!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05;
  bend(lerp(0.35, 1, eio(seg(t, 0, 0.3)))); packArms(t, 1, 9); hb.head.rotation.set(0.25, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1));
  inCase(); cat.tail.rotation.y = Math.sin(t * 6) * 0.5; smug();
  PACK.forEach(([o, tg, ry], i) => { const t0 = tm - 0.25 + i * 0.28; if (t < t0) return; const k = eout(seg(t, t0, t0 + 0.22));
    if (o === headSock) { o.visible = true; o.position.set(0.02, 0.27 + 0.5 * (1 - k), -0.02); return; }
    o.visible = true; let p; if (o === towel) { towelOn(); p = towel.position.clone(); } else p = tg.clone();
    o.position.copy(p); o.position.y += 0.55 * (1 - k); o.rotation.y = ry; });
  if (t > tm + 0.35) { shock(t, tm + 0.35); OV.shock = t - tm - 0.35; }
  if (t > tm + 1.35) { catMouth.visible = false; OV.shock = undefined; angry(1); OV.anger = { level: 1, t: t - tm - 1.35 }; }
  setCam(vl(V(0.75, 1.35, 2.4), V(0.7, 1.3, 2.15), eio(seg(t, 0, D))), V(0.35, 0.55, -0.8), 50);
});
// 3 So you pull his socks back out.
S.push((t, D, sc) => {
  const tp = ct(sc, 'pull') - 0.05;
  bend(0.2); hb.arms.forEach((a, i) => a.rotation.set(0.15, 0, (i ? -1 : 1) * 0.6)); annoyed(); hb.head.rotation.set(0.35, 0, 0);   // hands on hips
  inCase(); shirtC.visible = true; towel.visible = true; towelOn(); cat.tail.rotation.y = Math.sin(t * 8) * 0.6;
  const order = [0, 1, 2];
  order.forEach((si, n) => { const t0 = tp + n * 0.42; const s = si === 2 ? headSock : socks[si];
    if (si === 2) { if (t < t0) { headSock.visible = true; return; } headSock.visible = false; socks[2].visible = true; }
    else socks[si].visible = true;
    const o = socks[si]; const from = si === 2 ? CAT_IN.clone().add(V(0.0, 0.72, 0.02)) : SOCK_IN[si];
    if (t < t0) { o.position.copy(from); return; }
    const k = seg(t, t0, t0 + 0.45); o.position.copy(vl(from, SOCK_OUT[si], k)); o.position.y = lerp(from.y, SOCK_OUT[si].y, k) + Math.sin(k * Math.PI) * 0.5; o.rotation.set(k * 9, k * 4, 0);
    if (t < t0 + 0.2) { cat.pawPivot.rotation.set(-2.2, 0, (si === 1 ? 1 : -1) * 0.6 * Math.sin(seg(t, t0 - 0.1, t0 + 0.2) * Math.PI)); OV.yoink = { t: t - t0, n }; } });
  if (t < tp) { cat.eyes.forEach(e => e.scale.setScalar(1.3)); cat.brows.forEach(b => b.visible = true); } else smug();
  setCam(vl(V(0.6, 1.5, 2.9), V(0.55, 1.4, 3.1), eio(seg(t, 0, D))), V(0.35, 0.55, -0.6), 52);
});
// 4 And he f***ing zips you in!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.15, tm + 0.35));
  socks.forEach((s, i) => { s.visible = true; s.position.copy(SOCK_OUT[i]); s.rotation.set(Math.PI / 2, i, 0); });
  shirtC.visible = true; towel.visible = true; towelOn(); inCase(); smug(); cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  bend(lerp(0.3, 0.95, eio(seg(t, 0, tm)))); hb.arms.forEach((a, i) => a.rotation.set(-1.3, 0, (i ? -1 : 1) * 0.12)); annoyed(); hb.head.rotation.set(0.3, 0, 0);
  lid.rotation.x = lerp(LID_OPEN, -0.1, k);
  if (k > 0.55) { cat.g.visible = false; towel.visible = false; shirtC.visible = false; shirtA.visible = false; shirtB.visible = false; peek.visible = true; }
  if (t > tm + 0.35) { OV.zip = t - tm - 0.35; suit.rotation.z = Math.sin(t * 40) * 0.02 * (1 - seg(t, tm + 1.2, tm + 1.6)); hb.mouth.scale.set(1.6, 1, 1); }
  if (t > tm + 0.7) { OV.shockAt = [suit, V(0.1, 0.4, 0.3)]; OV.shock = t - tm - 0.7; }
  const c = eio(seg(t, 0, D));
  setCam(vl(V(0.75, 1.3, 2.3), V(0.65, 1.0, 1.6), c), vl(V(0.35, 0.6, -0.8), V(0.35, 0.35, -0.75), c), 50);
});
// 5 So you lie on his passport.
S.push((t, D, sc) => {
  lid.rotation.x = 0; shirtA.visible = false; shirtB.visible = false; socks.forEach((s, i) => { s.visible = true; s.position.copy(SOCK_OUT[i]); s.rotation.set(Math.PI / 2, i, 0); });
  stand(HUM0); hb.head.rotation.set(0.15, Math.sin(t * 3) * 0.7, 0); hb.arms.forEach((a, i) => a.rotation.set(0.1 + Math.sin(t * 6 + i) * 0.15, 0, (i ? -1 : 1) * 0.35)); hb.eyes.forEach(e => e.scale.setScalar(1.25));
  const tl = ct(sc, 'lie') - 0.05, j = seg(t, tl, tl + 0.35);
  const P1 = V(1.32, 0.02, 0.1);
  if (j < 1) { cat.g.position.copy(vl(P1, P_PASS, eio(j))); cat.g.position.y += Math.sin(j * Math.PI) * 0.25; cat.g.rotation.y = lerp(-0.9, -0.5, j); cat.eyes.forEach(e => e.scale.setScalar(1.3)); }
  else { const k = eio(seg(t, tl + 0.35, tl + 0.7)); lieOn(k); smug(); cat.head.rotation.set(0.1, 0.25, 0); cat.tail.rotation.y = Math.sin(t * 3) * 0.6; }
  setCam(vl(V(1.35, 1.3, 2.5), V(1.3, 1.15, 2.1), eio(seg(t, 0, D))), V(0.85, 0.55, -0.6), 50);
});
// 6 And he f***ing has it on his phone!
S.push((t, D, sc) => {
  lid.rotation.x = 0; shirtA.visible = false; shirtB.visible = false; socks.forEach((s, i) => { s.visible = true; s.position.copy(SOCK_OUT[i]); s.rotation.set(Math.PI / 2, i, 0); });
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.2, tm + 0.3));
  stand(HUM0, -0.25); hb.head.rotation.set(0.1, 0.1, 0);
  hb.arms[1].rotation.set(lerp(-0.1, -1.75, k), 0, lerp(-0.1, 0.25, k));
  const cp = vl(V(1.25, 1.35, 2.1), V(1.05, 1.3, 1.35), eio(seg(t, tm, D)));
  if (k > 0) { phone.visible = true; const h = W_(handL); phone.position.set(h.x, h.y + 0.17, h.z + 0.04); phone.lookAt(cp); }
  if (t > tm + 0.3) smugH();
  lieOn(1); cat.head.rotation.set(0.1, 0.25, 0); smug(); cat.tail.rotation.y = Math.sin(t * 3) * 0.6;
  if (t > tm + 0.4) { shock(t, tm + 0.4); OV.shock = t - tm - 0.4; cat.head.rotation.set(-0.35, 0.1, 0); }
  if (t > tm + 1.4) { catMouth.visible = false; OV.shock = undefined; angry(2); OV.anger = { level: 2, t: t - tm - 1.4 }; }
  setCam(cp, V(0.75, 0.95, -0.9), 50);
});
// 7 He leaves.
S.push((t, D, sc) => {
  lid.rotation.x = 0; shirtA.visible = false; shirtB.visible = false; socks.forEach((s, i) => { s.visible = true; s.position.copy(SOCK_OUT[i]); s.rotation.set(Math.PI / 2, i, 0); });
  const k = seg(t, 0.1, D - 0.1), x = lerp(0.2, 3.1, k);
  stand(V(x, 0, -1.35), Math.PI / 2); walk(t); hb.arms[1].rotation.x = 0.55;
  suit.rotation.set(0, 0, Math.PI / 2 - 0.25); suit.position.set(x - 0.55, SW / 2 - 0.05, -1.25);
  passport.visible = false;
  cat.g.position.copy(P_PASS); cat.g.rotation.y = face(P_PASS, V(x, 0, -1.35)); sad(); cat.head.rotation.set(-0.2, 0, 0); cat.tail.rotation.y = 0;
  setCam(vl(V(1.1, 1.45, 3.3), V(1.3, 1.45, 3.3), eio(k)), V(1.0, 0.75, -0.8), 50);
});
// 8 5 minutes later, he's back!
S.push((t, D, sc) => {
  suit.visible = false; passport.visible = false; socks.forEach((s, i) => { s.visible = true; s.position.copy(SOCK_OUT[i]); s.rotation.set(Math.PI / 2, i, 0); });
  const tb = ct(sc, "he's") - 0.1, k = eio(seg(t, tb - 0.3, tb + 0.6));
  const p = vl(V(2.9, 0, -1.6), V(1.4, 0, -2.05), k); stand(p, k < 1 ? -Math.PI / 2 : lerp(-Math.PI / 2, Math.PI, eio(seg(t, tb + 0.6, tb + 0.9)))); if (k > 0 && k < 1) walk(t);
  cat.g.position.copy(P_PASS); cat.g.rotation.y = face(P_PASS, p); cat.tail.rotation.y = 0;
  if (t < tb) { sad(); cat.head.rotation.set(-0.1, 0, 0); }
  else { happyEyes(); cat.g.position.y += Math.abs(Math.sin((t - tb) * 7)) * 0.12; cat.tail.rotation.y = Math.sin(t * 10) * 0.6; OV.hearts = t - tb; }
  setCam(vl(V(1.25, 1.2, 2.7), V(1.2, 1.25, 2.4), eio(seg(t, 0, D))), V(1.0, 0.8, -1.2), 50);
});
// 9 For his f***ing charger!
S.push((t, D, sc) => {
  suit.visible = false; passport.visible = false; socks.forEach((s, i) => { s.visible = true; s.position.copy(SOCK_OUT[i]); s.rotation.set(Math.PI / 2, i, 0); });
  const tm = ct(sc, 'f***ing'), tr = seg(t, tm - 0.35, tm + 0.05), tw = seg(t, tm + 1.0, D);
  const p = vl(V(1.4, 0, -2.05), V(2.9, 0, -1.6), tw); stand(p, tw > 0 ? lerp(0, Math.PI / 2, eio(seg(t, tm + 1.0, tm + 1.2))) : lerp(Math.PI, 0, eio(tr)));
  if (tw > 0) walk(t);
  hb.arms[1].rotation.set(tr > 0.5 ? -2.6 : -1.2, 0, 0.2); if (tr > 0.5) { smugH(); hb.head.rotation.set(0, 0.25, 0); }
  if (t > tm - 0.45) { const h = W_(handL); charger.position.set(h.x, h.y + 0.05, h.z); charger.rotation.set(0, 0, 0); }
  cat.g.position.copy(P_PASS); cat.g.rotation.y = face(P_PASS, p); cat.tail.rotation.y = 0;
  if (t < tm + 0.1) { happyEyes(); cat.g.position.y += Math.abs(Math.sin(t * 7)) * 0.1; }
  else { shock(t, tm + 0.1); OV.shock = t - tm - 0.1; cat.head.rotation.set(-0.3, 0, 0); }
  if (t > tm + 1.1) { catMouth.visible = false; OV.shock = undefined; angry(3); OV.anger = { level: 3, t: t - tm - 1.1 }; }
  setCam(vl(V(1.3, 1.25, 2.4), V(1.35, 1.3, 2.15), eio(seg(t, 0, D))), V(1.15, 0.95, -1.3), 50);
});
// 10 You won't let him go. (asleep in his shirt on the bed -> loops to the opening)
S.push((t, D, sc) => {
  suit.visible = false; passport.visible = false; charger.visible = false; hb.g.visible = false;
  socks.forEach((s, i) => { s.visible = true; s.position.copy(SOCK_OUT[i]); s.rotation.set(Math.PI / 2, i, 0); });
  bedShirt.visible = true; bedShirt.position.copy(BED_SPOT); bedShirt.rotation.set(0, 0.3, 0);
  cat.g.position.copy(BED_SPOT).add(V(0, 0.02, 0.02)); cat.g.rotation.y = 0.45; cat.body.scale.set(1.2, 0.8, 1.3); cat.head.position.y = 0.55; cat.head.rotation.set(0.05, 0, 0.2);
  cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); cat.body.scale.y = 0.8 + Math.sin(t * 2.5) * 0.03;
  sleeve.visible = true; cat.g.updateMatrixWorld(true); sleeve.position.copy(cat.g.position).add(V(0.02, 0.3, 0.12)); sleeve.rotation.set(0.25, 1.3, 0);
  OV.zzz = t;
  const k = eio(seg(t, 0, D));
  setCam(vl(V(-0.35, 1.8, 0.75), V(-0.6, 1.6, 0.35), k), V(-1.35, 1.05, -1.35), lerp(46, 42, k));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = 'CAT VS HIS SUITCASE'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const clampX = x => Math.min(780, Math.max(140, x)), clampY = y => Math.max(300, y);
  if (OV.yoink && OV.yoink.t < 0.5) { const [x, y] = headXY(); pop2d(ctx, 'YOINK', clampX(x + (OV.yoink.n % 2 ? -170 : 170)), clampY(y - 230), 96, (OV.yoink.n % 2 ? -0.12 : 0.12), back(Math.min(1, OV.yoink.t / 0.12)), '#ffd400'); }
  if (OV.zip !== undefined && OV.zip < 1.3) { suit.updateMatrixWorld(true); const [x, y] = toScreen(suit.localToWorld(V(0, 0.3, 0.3)));
    const n = Math.min(5, 1 + Math.floor(OV.zip * 10)); pop2d(ctx, 'Z' + 'I'.repeat(n) + 'P', clampX(x), clampY(y - 260), 110, -0.05, back(Math.min(1, OV.zip / 0.12)), '#ffffff'); }
  if (OV.zzz !== undefined) { const [x, y] = headXY(); for (let i = 0; i < 3; i++) { const p = (OV.zzz * 0.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI);
      pop2d(ctx, 'z', clampX(x + 60 + p * 120 + i * 10), Math.max(300, y - 120 - p * 260), 70 + i * 18, -0.2, 1, '#ffffff'); ctx.restore(); } }
  if (OV.shock !== undefined) { let x, y; if (OV.shockAt) { OV.shockAt[0].updateMatrixWorld(true); [x, y] = toScreen(OV.shockAt[0].localToWorld(OV.shockAt[1].clone())); y += 60; } else [x, y] = headXY();
    pop2d(ctx, '!', clampX(x + 90), clampY(y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
  if (OV.anger) {
    const [x, y] = headXY();
    const L = OV.anger.level, k = Math.min(1, Math.max(0, OV.anger.t) / 0.15), sc2 = (0.7 + L * 0.2) * k;
    ctx.save(); ctx.translate(clampX(x + 150), clampY(y - 170)); ctx.scale(sc2, sc2); ctx.rotate(Math.sin(t * 30) * 0.08);
    ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
  ctx.restore();
};
