// EP13 — His new plant (Dale-style arms race: the cat wants to eat his plant, he keeps moving it)

// ---------- afternoon look, clock 4:00 PM, lamp on
function drawClock4() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('4:00', 220, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 200); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Cy = (rt, rb, h, s = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);

// ---------- ceiling (the plant ends up hanging from it)
const ceil = mesh(new THREE.PlaneGeometry(8, 6), M(0x8a97c4, { roughness: 0.95 }), 0, 3.7, -1); ceil.rotation.x = Math.PI / 2; ceil.castShadow = false;
const CEILY = 3.7;

// ---------- bookshelf against the back wall, between the lamp and the table
const SHX = 0.4, SHZ = -3.7, SHH = 1.8;
{ const sm = M(0x5a3b26, { roughness: 0.8 });
  mesh(B(0.9, 0.04, 0.5), sm, SHX, SHH - 0.02, SHZ);
  for (const s of [-1, 1]) mesh(B(0.04, SHH, 0.5), sm, SHX + 0.43 * s, SHH / 2, SHZ);
  mesh(B(0.9, SHH, 0.03), sm, SHX, SHH / 2, SHZ - 0.235);
  const cols = [0xd94f4f, 0x4f8fd9, 0xf2c14e, 0x6bbf59, 0x9b6bd9, 0xf28c4e];
  for (let r = 0; r < 3; r++) { const y = 0.05 + r * 0.58; mesh(B(0.86, 0.03, 0.48), sm, SHX, y, SHZ);
    let x = SHX - 0.38; let k = r * 2 + 1; while (x < SHX + 0.34) { const bw = 0.05 + ((k * 37) % 5) * 0.012, bh = 0.3 + ((k * 53) % 4) * 0.04;
      mesh(B(bw, bh, 0.3), M(cols[k % cols.length]), x + bw / 2, y + 0.015 + bh / 2, SHZ + 0.02); x += bw + 0.008; k++; } } }

// ---------- his new plant (terracotta pot, big green leaves; leaf 0 points at the cat and gets bitten)
const plant = new THREE.Group(); scene.add(plant);
{ const pot = M(0xc8643c, { roughness: 0.85 });
  mesh(Cy(0.12, 0.085, 0.2, 24), pot, 0, 0.1, 0, plant);
  mesh(new THREE.TorusGeometry(0.12, 0.018, 8, 24), pot, 0, 0.2, 0, plant).rotation.x = Math.PI / 2;
  mesh(Cy(0.11, 0.11, 0.02, 24), M(0x3b2516, { roughness: 1 }), 0, 0.19, 0, plant); }
const leafM = M(0x2f9e44, { roughness: 0.6 }), stemM = M(0x3f7f2f);
const leaves = [];
for (const [a, tilt, L] of [[0.5, 0.75, 0.26], [1.3, 0.55, 0.33], [2.4, 0.7, 0.28], [3.4, 0.5, 0.36], [4.5, 0.75, 0.27], [5.4, 0.45, 0.34], [0.7, 0.15, 0.4]]) {
  const piv = new THREE.Group(); piv.position.set(0, 0.2, 0); piv.rotation.y = a; plant.add(piv);
  const tl = new THREE.Group(); tl.rotation.z = -tilt; piv.add(tl);
  mesh(Cy(0.008, 0.01, L, 6), stemM, 0, L / 2, 0, tl);
  const blade = new THREE.Group(); blade.position.set(0, L, 0); blade.rotation.z = -0.5; tl.add(blade);
  const b = mesh(new THREE.SphereGeometry(1, 20, 12), leafM, 0.1, 0, 0, blade); b.scale.set(0.12, 0.014, 0.085);
  leaves.push({ piv, tl, blade, b, tilt }); }
// leaf 0 faces -z (towards the cat); its bitten version is shorter and droops
function bitten(k) { const l = leaves[0]; l.b.scale.x = lerp(0.12, 0.065, k); l.b.position.x = lerp(0.1, 0.055, k); l.blade.rotation.z = lerp(-0.5, -1.1, k); }
// macrame hanger (only when hanging)
const ropes = new THREE.Group(); plant.add(ropes);
function rope(a, b, parent) { const d = b.clone().sub(a); const m = mesh(Cy(0.007, 0.007, d.length(), 6), M(0xf1e4c8, { roughness: 1 }), 0, 0, 0, parent); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = false; return m; }
const HANG = V(1.3, 2.15, -2.45);
for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + 0.3; rope(V(Math.cos(a) * 0.125, 0.2, Math.sin(a) * 0.125), V(0, 0.95, 0), ropes); }
rope(V(0, 0.95, 0), V(0, CEILY - HANG.y, 0), ropes);
mesh(new THREE.TorusGeometry(0.03, 0.008, 8, 16), M(0x888888, { metalness: 0.6 }), 0, 0.97, 0, ropes);

const POT0 = V(0.85, TABLE_Y, -2.75);             // on the table
const POT_SH = V(SHX + 0.22, SHH, SHZ + 0.06);     // on top of the shelf

// ---------- cat grass (his peace offering)
const grass = new THREE.Group(); scene.add(grass);
{ mesh(Cy(0.1, 0.075, 0.14, 20), M(0x5cc8ff, { roughness: 0.5 }), 0, 0.07, 0, grass);
  mesh(Cy(0.095, 0.095, 0.02, 20), M(0x3b2516), 0, 0.135, 0, grass);
  const gm = M(0x8fd16a, { roughness: 0.7 });
  for (let i = 0; i < 45; i++) { const a = i * 2.39, r = Math.sqrt((i + 0.5) / 45) * 0.085, h = 0.14 + ((i * 0.618) % 1) * 0.12;
    const bl = mesh(Cy(0.004, 0.007, h, 4), gm, Math.cos(a) * r, 0.14 + h / 2, Math.sin(a) * r, grass); bl.rotation.set(Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25); bl.castShadow = false; } }
const GRASS = V(0.55, 0.02, -1.0);

// ---------- the human (standing, scaled down a bit)
const hb = makeHuman({ shirt: 0x3b6fb6, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
const handR = new THREE.Object3D(); handR.position.set(0, -0.64, 0.02); hb.arms[0].add(handR);
const handL = new THREE.Object3D(); handL.position.set(0, -0.64, 0.02); hb.arms[1].add(handL);
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function stand(p, ry = 0) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function bend(k) { hb.top.rotation.x = 0.85 * k; }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.17; }); }
function walk(t, k = 1) { hb.g.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * k; hb.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 9 + i * Math.PI) * 0.4 * k); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function happyEyes() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
function hop(from, to, j, h = 0.35) { const p = vl(from, to, eio(j)); p.y = lerp(from.y, to.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
const CAT_T = V(1.3, TABLE_Y, -3.0);               // on the table behind the plant, facing it (and the camera)
const CAT_T2 = V(0.78, TABLE_Y, -3.15);             // table corner next to the shelf
const CS_TOP = V(SHX - 0.2, SHH, SHZ + 0.1);         // on top of the shelf
const CS_EDGE = V(SHX + 0.3, SHH, SHZ + 0.12);       // right edge of the shelf, ready to leap
const HUM = V(1.35, 0, -2.0);                          // where he stands under the hanging plant
function leapPath(j) { const p = vl(CS_EDGE, HANG.clone().add(V(0, -0.15, 0)), j); p.y += Math.sin(j * Math.PI) * 0.35; return p; }

globalThis.epReset = (T) => {
  drawClock4(); cup.visible = false; human.g.visible = false; lampOn();
  hemi.intensity = 1.05; moon.intensity = 1.6;
  plant.visible = true; plant.position.copy(POT0); plant.rotation.set(0, 0, 0); ropes.visible = false; bitten(0);
  grass.visible = false; grass.position.copy(GRASS); grass.scale.setScalar(1);
  hb.g.visible = false; stand(V(0.4, 0, -1.4)); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => { a.rotation.set(-0.1, 0, (i ? -1 : 1) * 0.1); a.scale.set(1, 1, 1); });
  catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CAT_T); cat.g.rotation.y = face(CAT_T, POT0);
};
function hangPlant(t) { plant.position.copy(HANG); ropes.visible = true; plant.rotation.set(Math.sin(t * 1.7) * 0.04, 0, Math.sin(t * 2.1) * 0.05); bitten(1); }

// 0 4 p.m. His new plant. You won't stop till you eat it.
S.push((t, D, sc) => {
  const tp = ct(sc, 'plant.'), tw = ct(sc, "won't"), a = seg(t, 0, 0.8);
  const from = V(1.72, TABLE_Y, -3.15); cat.g.position.copy(vl(from, CAT_T, eio(a))); if (a < 1) catWalk(t);
  cat.g.rotation.y = face(CAT_T, POT0); cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  plant.rotation.z = Math.sin(t * 2) * 0.02;
  if (t > tp - 0.1) { OV.sparkle = t - tp + 0.1; cat.eyes.forEach(e => e.scale.setScalar(1.45)); cat.head.rotation.set(0.05, 0, Math.sin(t * 3) * 0.12); }
  if (t > tw) { const k = eout(seg(t, tw, tw + 0.25)); hunt(); cat.head.rotation.set(0.15 * k, 0, 0);
    cat.body.scale.set(0.95 + 0.12 * k, 1.15 - 0.22 * k, 1 + 0.1 * k); cat.head.position.y = 0.74 - 0.12 * k;
    cat.g.rotation.z = Math.sin(t * 28) * 0.05 * k; cat.tail.rotation.y = Math.sin(t * 12) * 0.6; OV.drool = t - tw; }
  setCam(vl(V(0.45, 1.75, -0.55), V(0.5, 1.7, -0.8), eio(seg(t, 0, D))), V(1.1, 1.3, -2.9), 50);
});
// 1 So you bite a leaf.
S.push((t, D, sc) => {
  const tb = ct(sc, 'bite') + 0.05, k = seg(t, tb - 0.15, tb + 0.1), bk = seg(t, tb + 0.05, tb + 0.15);
  const lunge = V(1.14, TABLE_Y, -2.91);
  cat.g.position.copy(vl(CAT_T, lunge, eio(k))); cat.g.rotation.y = face(CAT_T, POT0); cat.tail.rotation.y = Math.sin(t * 8) * 0.5;
  bitten(bk);
  if (t < tb + 0.1) { hunt(); cat.body.scale.set(1.05, 0.95, 1.1); cat.head.position.y = 0.66; cat.head.rotation.set(0.25 * k, 0, 0); }
  else { happyEyes(); const ch = Math.abs(Math.sin((t - tb) * 18)); catMouth.visible = true; catMouth.scale.set(1, 0.4 + ch, 0.4); cat.head.rotation.set(0.1, 0, Math.sin(t * 6) * 0.1); OV.chomp = t - tb - 0.1; }
  plant.rotation.z = bk > 0 && bk < 1 ? 0.08 : Math.sin(t * 9) * 0.03 * (1 - seg(t, tb, tb + 1));
  setCam(vl(V(0.55, 1.6, -1.2), V(0.6, 1.55, -1.35), eio(seg(t, 0, D))), V(1.0, 1.32, -2.85), 44);
});
// 2 And he f***ing moves it to the shelf!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.15, tm + 0.45));
  bitten(1);
  const p = vl(POT0, POT_SH, k); p.y += Math.sin(k * Math.PI) * 0.45; plant.position.copy(p);
  hb.g.visible = true; const hp = V(1.95, 0, -2.55); stand(hp, lerp(-Math.PI / 2, -Math.PI / 2 - 0.35, k)); annoyed(); hb.head.rotation.set(-0.1, 0, 0);
  hb.arms.forEach((a, i) => a.rotation.set(lerp(-0.6, -2.3, k), 0, (i ? -1 : 1) * 0.2));
  if (t > tm + 0.55) { hb.g.rotation.y = lerp(-Math.PI / 2 - 0.35, -0.5, eio(seg(t, tm + 0.55, tm + 0.85))); smugH(); hb.arms.forEach((a, i) => a.rotation.set(-0.15, 0, (i ? -1 : 1) * 0.15)); hb.head.rotation.set(0, 0, 0); }
  cat.g.position.copy(vl(V(1.14, TABLE_Y, -2.91), CAT_T, seg(t, 0, 0.3))); cat.g.rotation.y = face(CAT_T, POT0); cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tm) happyEyes();
  else { cat.g.rotation.y = lerp(face(CAT_T, POT0), face(CAT_T, POT_SH), seg(t, tm, tm + 0.4)); cat.head.rotation.set(-0.35 * seg(t, tm, tm + 0.4), 0, 0); shock(t, tm + 0.1); OV.shock = t - tm - 0.1; }
  if (t > tm + 1.25) { catMouth.visible = false; OV.shock = undefined; angry(0); OV.anger = { level: 0, t: t - tm - 1.25 }; }
  setCam(vl(V(1.4, 1.8, 0.55), V(1.45, 1.78, 0.35), eio(seg(t, 0, D))), V(1.25, 1.4, -2.9), 56);
});
// 3 So you climb the shelf.
S.push((t, D, sc) => {
  const tj = ct(sc, 'climb') - 0.1, j1 = seg(t, tj, tj + 0.3), j2 = seg(t, tj + 0.45, tj + 0.75);
  bitten(1); plant.position.copy(POT_SH);
  const CLING = V(SHX + 0.05, SHH - 0.42, SHZ + 0.38);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tj) { cat.g.position.copy(vl(CAT_T, CAT_T2, eio(seg(t, 0, tj)))); catWalk(t); cat.g.rotation.y = face(CAT_T, CAT_T2); angry(0); }
  else if (j1 < 1) { hop(CAT_T2, CLING, j1, 0.2); cat.g.rotation.set(-0.5 * j1, face(CAT_T2, CLING), 0); hunt(); }
  else if (t < tj + 0.45) { cat.g.position.copy(CLING); cat.g.position.y += Math.sin(t * 40) * 0.02; cat.g.rotation.set(-1.0, Math.PI, 0); hunt(); OV.scrabble = t - tj - 0.3; cat.tail.rotation.y = Math.sin(t * 30) * 0.8; }
  else { const p = vl(CLING, CS_TOP, eio(j2)); p.y += Math.sin(j2 * Math.PI) * 0.12; cat.g.position.copy(p); cat.g.rotation.set(lerp(-1.0, 0, j2), lerp(Math.PI, face(CS_TOP, POT_SH), j2), 0);
    if (j2 >= 1) { smug(); cat.head.rotation.set(0.05, 0, 0); OV.hearts = t - tj - 0.75; } else hunt(); }
  setCam(vl(V(1.45, 1.95, -0.75), V(1.35, 1.95, -0.95), eio(seg(t, 0, D))), V(0.65, 1.6, -3.4), 50);
});
// 4 And he f***ing hangs it from the ceiling!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.2, tm + 0.45));
  bitten(1);
  const p = vl(POT_SH, HANG, k); p.y += Math.sin(k * Math.PI) * 0.3; plant.position.copy(p); ropes.visible = k > 0.85;
  if (k >= 1) hangPlant(t);
  hb.g.visible = true; stand(HUM, lerp(-2.8, -0.4, eio(seg(t, tm + 0.6, tm + 0.9)))); hb.head.rotation.set(-0.45 * (1 - seg(t, tm + 0.6, tm + 0.9)), 0, 0);
  const up = eio(seg(t, tm - 0.35, tm + 0.1)) * (1 - eio(seg(t, tm + 0.55, tm + 0.85)));
  hb.arms.forEach((a, i) => a.rotation.set(lerp(-0.2, -2.9, up), 0, (i ? -1 : 1) * 0.15)); if (t > tm + 0.6) smugH(); else annoyed();
  // the cat on the shelf swipes at the plant as it leaves
  cat.g.position.copy(vl(CS_TOP, CS_EDGE, eio(seg(t, tm, tm + 0.5)))); cat.g.rotation.set(0, face(CS_TOP, POT_SH) + 0.4 * seg(t, tm, tm + 0.5), 0);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tm - 0.2) smug();
  else if (t < tm + 1.2) { cat.pawPivot.rotation.x = -1.6 - Math.sin(t * 22) * 0.4; cat.head.rotation.set(-0.5, 0, 0); shock(t, tm + 0.35); OV.shock = t - tm - 0.35; }
  if (t > tm + 1.2) { catMouth.visible = false; OV.shock = undefined; angry(1); OV.anger = { level: 1, t: t - tm - 1.2 }; cat.head.rotation.set(-0.4, 0, 0); }
  setCam(vl(V(0.35, 1.85, 0.55), V(0.4, 1.9, 0.35), eio(seg(t, 0, D))), V(1.1, 1.85, -2.7), 56);
});
// 5 So you leap off the shelf. (slow motion, freezes mid-air)
S.push((t, D, sc) => {
  const tj = ct(sc, 'leap') - 0.05;
  hangPlant(t);
  hb.g.visible = true; stand(HUM, -0.4); hb.head.rotation.set(-0.3, 0, 0); smugH(); hb.arms.forEach((a, i) => a.rotation.set(-0.15, 0, (i ? -1 : 1) * 0.15));
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5; const fy = face(CS_EDGE, HANG);
  if (t < tj) { cat.g.position.copy(CS_EDGE); cat.g.rotation.set(0, fy, Math.sin(t * 28) * 0.06); angry(1); cat.body.scale.set(1.05, 0.95, 1.1); cat.head.position.y = 0.64; cat.head.rotation.set(-0.4, 0, 0); }
  else { const j = 0.55 * eout(seg(t, tj, D)); cat.g.position.copy(leapPath(j)); cat.g.rotation.set(-0.6, fy, 0); cat.body.scale.set(0.9, 1.35, 1); cat.pawPivot.rotation.x = -2.6; hunt(); cat.head.rotation.set(-0.3, 0, 0); OV.slowmo = t - tj; }
  setCam(vl(V(0.0, 1.75, 0.3), V(0.1, 1.85, 0.05), eio(seg(t, 0, D))), V(0.95, 1.95, -2.8), 54);
});
// 6 And he f***ing catches you! Like a football!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, tl = ct(sc, 'Like'), tf = ct(sc, 'football!');
  hangPlant(t);
  hb.g.visible = true; const HRY = 0.45;
  const run = eio(seg(t, tf - 0.05, D)); const hp = vl(HUM, HUM.clone().add(V(0.55, 0, 0.75)), run); stand(hp, HRY); if (run > 0) walk(t, 1);
  const fy = face(CS_EDGE, HANG);
  if (t < tl) {
    const up = eout(seg(t, tm - 0.25, tm));
    hb.arms.forEach((a, i) => a.rotation.set(lerp(-0.15, -2.85, up), 0, (i ? -1 : 1) * lerp(0.15, 0.32, up))); hb.head.rotation.set(-0.45 * up, 0, 0); annoyed();
    const j = lerp(0.55, 0.7, seg(t, 0, tm)); const free = leapPath(j);
    if (t < tm) { cat.g.position.copy(free); cat.g.rotation.set(-0.6, fy, 0); cat.body.scale.set(0.9, 1.35, 1); cat.pawPivot.rotation.x = -2.6; hunt(); }
    else { const h = W_(handR).add(W_(handL)).multiplyScalar(0.5).add(V(0, -0.12, 0)); cat.g.position.copy(vl(free, h, eout(seg(t, tm, tm + 0.12))));
      cat.g.rotation.set(-0.2, fy, 0); cat.body.scale.set(0.9, 1.3, 1); shock(t, tm); OV.catch = t - tm; }
  } else {
    const tk = eio(seg(t, tl, tl + 0.25));
    hb.arms[0].rotation.set(lerp(-2.85, -0.75, tk), 0, lerp(0.32, -0.1, tk)); hb.arms[1].rotation.set(lerp(-2.85, -0.3, tk) + (run > 0 ? Math.sin(t * 9) * 0.4 : 0), 0, -0.15); hb.head.rotation.set(0, 0, 0); smugH();
    hb.g.updateMatrixWorld(true); const tuck = hb.g.localToWorld(V(-0.5, 1.4, 0.1)); const above = W_(handR).add(V(0, -0.1, 0));
    cat.g.position.copy(vl(above, tuck, tk)); cat.g.rotation.set(lerp(-0.2, Math.PI / 2, tk), lerp(fy, HRY, tk), 0); cat.head.rotation.set(-1.1 * tk, 0, 0);
    shock(t, tl); if (t > tf + 0.3) { catMouth.visible = false; angry(2); OV.anger = { level: 2, t: t - tf - 0.3 }; } else OV.shock = t - tl + 0.3;
    if (t > tf) OV.touchdown = t - tf;
  }
  cat.tail.rotation.y = Math.sin(t * 10) * 0.6;
  setCam(vl(V(2.55, 1.65, 1.0), V(2.6, 1.6, 0.85), eio(seg(t, 0, D))), V(1.35, 1.55, -2.1), 56);
});
// 7 He gets you your own plant. Cat grass!
S.push((t, D, sc) => {
  const tc = ct(sc, 'Cat');
  hangPlant(t);
  grass.visible = true; grass.scale.setScalar(Math.max(0.01, back(seg(t, 0.1, 0.45))));
  hb.g.visible = true; const hp = V(0.35, 0, -1.65); stand(hp, 0.2); bend(lerp(0.45, 0.2, seg(t, 0.5, 0.9))); smugH(); hb.head.rotation.set(0.2, 0, 0);
  hb.arms.forEach((a, i) => a.rotation.set(lerp(-0.9, -0.4, seg(t, 0.5, 0.9)), 0, (i ? -1 : 1) * lerp(0.1, 0.7, seg(t, tc - 0.1, tc + 0.2))));
  const CP = V(1.15, 0.02, -1.5); cat.g.position.copy(CP); cat.g.rotation.set(0, face(CP, GRASS), 0); angry(2); cat.head.rotation.set(0.15, 0, 0); cat.tail.rotation.y = Math.sin(t * 3) * 0.3;
  if (t > tc) { cat.eyes.forEach(e => e.scale.set(1, 0.45, 1)); cat.head.rotation.set(0.15, 0, 0.25); OV.grass = t - tc; }
  setCam(vl(V(1.05, 1.2, 1.1), V(1.0, 1.15, 0.95), eio(seg(t, 0, D))), V(0.75, 0.8, -1.2), 56);
});
// 8 You sniff it... and walk away.
S.push((t, D, sc) => {
  const ta = ct(sc, 'and') - 0.1;
  hangPlant(t); grass.visible = true;
  hb.g.visible = true; const hp = V(0.35, 0, -1.65); stand(hp, 0.2); bend(0.2); hb.arms.forEach((a, i) => a.rotation.set(-0.4, 0, (i ? -1 : 1) * 0.7));
  if (t < ta + 0.5) smugH(); else { shockH(); hb.head.rotation.set(0, 0.4 * seg(t, ta + 0.5, ta + 0.8), 0); OV.what = t - ta - 0.5; }
  const CP = V(1.15, 0.02, -1.5), SN = V(0.85, 0.02, -1.25), OUT = V(2.1, 0.02, -0.5);
  cat.tail.rotation.y = Math.sin(t * 3) * 0.3;
  if (t < ta) { const k = eio(seg(t, 0, 0.4)); cat.g.position.copy(vl(CP, SN, k)); cat.g.rotation.set(0, face(CP, GRASS), 0); cat.head.position.y = 0.7; cat.head.rotation.set(0.45 * k + Math.sin(t * 30) * 0.03, 0, 0); cat.eyes.forEach(e => e.scale.set(1, 0.7, 1)); if (k >= 1) OV.sniff = t - 0.4; }
  else { const k = seg(t, ta, ta + 0.35), w = seg(t, ta + 0.35, D); const p = vl(SN, OUT, w); cat.g.position.copy(p); if (w > 0) catWalk(t);
    cat.g.rotation.set(0, lerp(face(CP, GRASS), face(SN, OUT), eio(k)), 0); smug(); cat.head.rotation.set(-0.15, 0, 0); cat.tail.rotation.y = 0.2; OV.nope = t - ta; }
  setCam(vl(V(1.0, 1.25, 1.1), V(1.1, 1.25, 1.2), eio(seg(t, 0, D))), V(0.85, 0.85, -1.2), 58);
});
// 9 You won't stop till you eat his plant. (sits under the hanging plant, staring up -> loops to the opening)
S.push((t, D, sc) => {
  const tp = ct(sc, 'his');
  hangPlant(t);
  const CP = V(0.95, 0.02, -1.85); cat.g.position.copy(CP); cat.g.rotation.set(0, face(CP, HANG) - 0.35, 0); cat.head.rotation.set(-0.75, 0, 0);
  angry(1); cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  if (t > tp) { const k = eout(seg(t, tp, tp + 0.25)); cat.body.scale.set(0.95 + 0.1 * k, 1.15 - 0.15 * k, 1.05); cat.g.rotation.z = Math.sin(t * 28) * 0.05 * k; OV.drool = t - tp; }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(3.3, 1.0, -0.2), V(3.1, 1.05, -0.45), k), vl(V(1.3, 1.25, -2.2), V(1.3, 1.4, -2.3), k), lerp(62, 58, k));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
function star(ctx, x, y, r, a) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = '#fff6a0'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.3 : r, an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.fill(); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '4 P.M. VS HIS NEW PLANT'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const clampX = x => Math.min(780, Math.max(140, x)), clampY = y => Math.max(300, y);
  if (OV.sparkle !== undefined) { const [x, y] = toScreen(plant.position.clone().add(V(0, 0.4, 0))); for (let i = 0; i < 5; i++) { const p = (OV.sparkle * 0.9 + i / 5) % 1; star(ctx, x + Math.cos(i * 2.4) * 130, y + Math.sin(i * 2.4) * 110, 22 + 14 * Math.sin(p * Math.PI), Math.sin(p * Math.PI)); } }
  if (OV.drool !== undefined && OV.drool > 0.15) { const [x, y] = headXY(); pop2d(ctx, 'nom?', clampX(x - 120), clampY(y - 190), 90, -0.12, back(Math.min(1, (OV.drool - 0.15) / 0.12)), '#7ee06b'); }
  if (OV.chomp !== undefined && OV.chomp < 1.0) { const [x, y] = toScreen(plant.position.clone().add(V(0.15, 0.4, 0))); pop2d(ctx, 'CHOMP', clampX(x), clampY(y - 260), 120, -0.1, back(Math.min(1, OV.chomp / 0.12)), '#7ee06b'); }
  if (OV.scrabble !== undefined) { const [x, y] = headXY(); const n = Math.floor(OV.scrabble * 10) % 2; pop2d(ctx, 'scritch', clampX(x + (n ? 70 : -70)), clampY(y - 200 - n * 30), 80, n ? 0.1 : -0.1, 1, '#ffffff'); }
  if (OV.slowmo !== undefined && OV.slowmo > 0.1) { pop2d(ctx, 'slow-mo', 425, 330, 80, 0, back(Math.min(1, (OV.slowmo - 0.1) / 0.12)), '#ffffff'); }
  if (OV.catch !== undefined && OV.catch < 0.9) { const [x, y] = headXY(); pop2d(ctx, 'GOTCHA', clampX(x - 40), clampY(y - 250), 110, -0.08, back(Math.min(1, OV.catch / 0.12)), '#ffd400'); }
  if (OV.touchdown !== undefined) { pop2d(ctx, 'TOUCHDOWN', 425, 420, 115, -0.06, back(Math.min(1, OV.touchdown / 0.15)), '#ffd400'); }
  if (OV.grass !== undefined) { const [x, y] = toScreen(GRASS.clone().add(V(0, 0.3, 0))); for (let i = 0; i < 5; i++) { const p = (OV.grass * 0.9 + i / 5) % 1; star(ctx, x + Math.cos(i * 2.4) * 120, y + Math.sin(i * 2.4) * 90, 20 + 12 * Math.sin(p * Math.PI), Math.sin(p * Math.PI)); } }
  if (OV.sniff !== undefined) { const [x, y] = headXY(); const n = Math.floor(OV.sniff * 4) % 2; pop2d(ctx, 'sniff', clampX(x - 150 + n * 40), clampY(y - 170 - n * 40), 75, -0.1, 1, '#ffffff'); }
  if (OV.nope !== undefined && OV.nope > 0.2 && OV.nope < 1.6) { const [x, y] = headXY(); pop2d(ctx, 'nope', clampX(x + 60), clampY(y - 190), 95, 0.1, back(Math.min(1, (OV.nope - 0.2) / 0.12)), '#ffffff'); }
  if (OV.what !== undefined && OV.what > 0) { const [x, y] = humXY(); pop2d(ctx, '?!', clampX(x), clampY(y - 190), 130, 0.08, back(Math.min(1, OV.what / 0.12)), '#ffd400'); }
  if (OV.shock !== undefined) { const [x, y] = headXY(); pop2d(ctx, '!', clampX(x + 90), clampY(y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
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
