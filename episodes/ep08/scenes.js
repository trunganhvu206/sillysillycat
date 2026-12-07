// EP8 — Christmas tree (Dale-style arms race: the cat wants the tree, the human keeps it out of reach)

// ---------- evening look, clock 7:00 PM, lamp on
function drawClockPM() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('7:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }

// ---------- the tree
const TX = 0.9, TZ = -1.6, TP = V(TX, 0, TZ);
const tree = new THREE.Group(); tree.position.copy(TP); scene.add(tree);
mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.45, 12), M(0x6b4426), 0, 0.22, 0, tree);
const skirt = mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.015, 40), M(0xc8283a), 0, 0.008, 0, tree);
const TIERS = [[0.4, 0.75, 0.8], [0.85, 0.65, 0.6], [1.22, 0.55, 0.42], [1.55, 0.5, 0.26]];
const pine = M(0x1f7a3f, { roughness: 0.85 });
for (const [y0, h, r] of TIERS) mesh(new THREE.ConeGeometry(r, h, 22), pine, 0, y0 + h / 2, 0, tree);
const star = mesh(new THREE.OctahedronGeometry(0.11), new THREE.MeshStandardMaterial({ color: 0xffd400, emissive: 0xffc400, emissiveIntensity: 1.2 }), 0, 2.1, 0, tree);
function radiusAt(y) { let r = 0; for (const [y0, h, R] of TIERS) if (y >= y0 && y <= y0 + h) r = Math.max(r, R * (1 - (y - y0) / h)); return r; }
const onTree = (a, y, out = 0.04) => { const r = radiusAt(y) * 1.08 + out; return V(Math.sin(a) * r, y, Math.cos(a) * r); };
// baubles: low (reachable) spots and high spots
const BCOL = [0xe8283a, 0x2a7fff, 0xffc21a, 0xd03ad8, 0xe8283a, 0x2a7fff, 0xffc21a, 0xd03ad8];
const LOW = [[-1.2, 0.55], [-0.6, 0.62], [0.75, 0.68], [-0.15, 0.82], [0.4, 0.95], [-0.9, 0.9], [1.1, 0.55], [-0.35, 1.05]];
const HIGH = [[0.2, 1.6], [-0.5, 1.68], [0.6, 1.75], [-0.1, 1.85], [0.45, 1.5], [-0.8, 1.52], [0.9, 1.62], [-0.3, 1.95]];
const baubles = BCOL.map(c => mesh(new THREE.SphereGeometry(0.055, 16, 12), M(c, { roughness: 0.15, metalness: 0.4, emissive: c, emissiveIntensity: 0.15 }), 0, 0, 0, tree));
// lights: a spiral string
const LCOL = [0xff3030, 0xffd400, 0x40ff60, 0x40a0ff];
const lights = []; for (let k = 0; k < 34; k++) { const y = 0.45 + k * 0.045, a = k * 0.95; const p = onTree(a, y, 0.03);
  const l = mesh(new THREE.SphereGeometry(0.026, 8, 6), new THREE.MeshBasicMaterial({ color: LCOL[k % 4], toneMapped: false }), p.x, p.y, p.z, tree); l.castShadow = false; lights.push(l); }
const treeGlow = new THREE.PointLight(0xffc880, 2.5, 4, 1.5); treeGlow.position.set(TX, 1.2, TZ + 0.9); scene.add(treeGlow);
function lightsOn(on, t = 0) { lights.forEach((l, k) => { l.material.color.setHex(on ? LCOL[(k + Math.floor(t * 2)) % 4] : 0x222222); }); star.material.emissiveIntensity = on ? 1.2 : 0.1; treeGlow.intensity = on ? 2.5 : 0.3; }
// tinfoil wrap (crinkled cones)
const foil = new THREE.Group(); tree.add(foil);
const foilM = M(0xd6dce6, { roughness: 0.28, metalness: 0.7, emissive: 0x3a3e48, flatShading: true });
for (const [y0, h, r] of TIERS) { const g = new THREE.ConeGeometry(r * 1.07, h * 1.02, 11, 3); const pa = g.attributes.position;
  for (let i = 0; i < pa.count; i++) { const n = Math.sin(i * 12.9898) * 43758.5453; const f = 1 + ((n - Math.floor(n)) - 0.5) * 0.12; pa.setX(i, pa.getX(i) * f); pa.setZ(i, pa.getZ(i) * f); }
  g.computeVertexNormals(); mesh(g, foilM, 0, y0 + h / 2, 0, foil); }
// playpen
const pen = new THREE.Group(); scene.add(pen); const PR = 1.08;
{ const pm = M(0xf4f4f6, { roughness: 0.5 });
  for (let k = 0; k < 30; k++) { const a = k / 30 * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.7, 6), pm, Math.sin(a) * PR, 0.35, Math.cos(a) * PR, pen); }
  for (const y of [0.04, 0.7]) mesh(new THREE.TorusGeometry(PR, 0.03, 8, 64), pm, 0, y, 0, pen).rotation.x = Math.PI / 2; }
// gift box (open top) + lid with a bow
const BOX = 0.6, BH = 0.45;
const box = new THREE.Group(); scene.add(box);
{ const bm = M(0x2f9e5a, { roughness: 0.6 }), rib = M(0xffd400, { roughness: 0.4 });
  mesh(new THREE.BoxGeometry(BOX, 0.03, BOX), bm, 0, 0.015, 0, box);
  for (const [x, z, ry] of [[0, BOX / 2, 0], [0, -BOX / 2, 0], [BOX / 2, 0, Math.PI / 2], [-BOX / 2, 0, Math.PI / 2]]) {
    const w = mesh(new THREE.BoxGeometry(BOX, BH, 0.025), bm, x, BH / 2, z, box); w.rotation.y = ry;
    const r = mesh(new THREE.BoxGeometry(0.1, BH, 0.03), rib, x, BH / 2, z, box); r.rotation.y = ry; } }
const lid = new THREE.Group(); scene.add(lid);
const bow = new THREE.Group(); lid.add(bow);
{ const bm = M(0x2f9e5a, { roughness: 0.6 }), rib = M(0xffd400, { roughness: 0.4 });
  mesh(new THREE.BoxGeometry(BOX + 0.05, 0.08, BOX + 0.05), bm, 0, 0.04, 0, lid);
  mesh(new THREE.BoxGeometry(BOX + 0.06, 0.085, 0.1), rib, 0, 0.04, 0, lid); mesh(new THREE.BoxGeometry(0.1, 0.085, BOX + 0.06), rib, 0, 0.04, 0, lid);
  for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.1, 0.035, 10, 20), rib, 0.1 * s, 0.17, 0, bow); l.rotation.y = 0; l.scale.set(1.2, 0.8, 1); }
  mesh(new THREE.SphereGeometry(0.05, 12, 8), rib, 0, 0.12, 0, bow); }
const BOXA = V(-0.35, 0, -0.45);                       // where the box starts (outside the pen)
const BOXT = V(TX - 0.1, 0, TZ + 0.68);               // under the tree

// ---------- the human (standing)
const hb = makeHuman({ shirt: 0xc0392b }); hb.g.scale.setScalar(0.88);
const HB = V(-0.4, 0, -1.6);
const CATP = V(-0.12, 0, -1.3);

// ---------- cat extras
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
function placeBaubles(k, skip = -1) { baubles.forEach((b, i) => { if (i === skip) return; const [a0, y0] = LOW[i], [a1, y1] = HIGH[i]; const kk = cl(k * 1.6 - i * 0.08); const e = eio(kk);
  const p = onTree(lerp(a0, a1, e), lerp(y0, y1, e)); b.position.copy(p); b.position.y += Math.sin(kk * Math.PI) * 0.25; }); }

globalThis.epReset = (T) => {
  drawClockPM(); cup.visible = false; human.g.visible = false; lampOn();
  hemi.intensity = 0.9; moon.intensity = 1.4;
  tree.rotation.set(0, 0, 0); foil.visible = false; foil.scale.set(1, 1, 1); lightsOn(true, T); placeBaubles(0);
  pen.visible = false; pen.position.copy(TP);
  box.visible = false; box.position.copy(BOXA); box.rotation.set(0, 0, 0); lid.visible = false; lid.position.set(BOXA.x + 0.55, 0, BOXA.z + 0.1); lid.rotation.set(0, 0, 0); bow.scale.setScalar(1);
  hb.g.visible = false; hb.g.position.copy(HB); hb.g.rotation.set(0, Math.PI / 2, 0);
  hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.1));
  catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true;
  cat.g.position.set(0.15, 0, -0.55); cat.g.rotation.y = face(cat.g.position, TP);
};

// 0 December 1st. You want the tree. He won't let you.
S.push((t, D, sc) => {
  const th = ct(sc, 'He') - 0.15;
  cat.g.position.copy(CATP); cat.g.rotation.y = face(CATP, TP);
  cat.head.rotation.set(-0.45, 0.25, Math.sin(t * 1.5) * 0.08); cat.eyes.forEach(e => e.scale.setScalar(1.45)); cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  if (t > th) { const k = eout(seg(t, th, th + 0.5)); hb.g.visible = true; hb.g.position.set(lerp(-1.7, -0.85, k), 0, -0.75); hb.g.rotation.y = 1.2;
    hb.arms[1].rotation.set(-1.6, 0, 0); hb.arms[1].rotation.z = Math.sin(t * 14) * 0.25 - 0.1; hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.2; b.position.y = 0.11; });
    if (t > th + 0.4) { cat.head.rotation.set(-0.1, -1.6 * eio(seg(t, th + 0.4, th + 0.7)), 0); angry(0); OV.anger = { level: 0, t: t - th - 0.6 }; } }
  setCam(vl(V(0.35, 1.35, 2.6), V(0.4, 1.2, 2.2), eio(seg(t, 0, D))), V(0.4, 1.0, -1.3), 50);
});
// 1 So you bat off a bauble.
S.push((t, D, sc) => {
  const tb = ct(sc, 'bat') + 0.15; const P = CATP; cat.g.position.copy(P); cat.g.rotation.y = face(P, TP);
  cat.head.rotation.set(-0.15, 0, 0); cat.tail.rotation.y = Math.sin(t * 8) * 0.6;
  const sw = seg(t, tb, tb + 0.18); cat.pawPivot.rotation.x = t < tb ? -1.6 * eio(seg(t, tb - 0.4, tb)) : lerp(-1.6, -2.4, sw) * (1 - seg(t, tb + 0.5, tb + 0.8));
  cat.pawPivot.rotation.z = t > tb ? -0.6 * sw : 0;
  placeBaubles(0, 0);
  const b = baubles[0]; const [a0, y0] = LOW[0]; const p0 = onTree(a0, y0);
  if (t < tb + 0.05) b.position.copy(p0);
  else { const k = t - tb - 0.05; b.position.set(p0.x - 0.6 * k, Math.max(0.055, p0.y + 1.6 * k - 4.9 * k * k), p0.z + 1.4 * Math.min(k, 0.6) + 0.2 * k); OV.swat = k; }
  if (t > tb + 0.6) smug(); else cat.eyes.forEach(e => e.scale.setScalar(1.3));
  setCam(vl(V(0.25, 0.95, 1.3), V(0.3, 0.9, 1.05), eio(seg(t, 0, D))), V(0.2, 0.6, -1.3), 50);
});
// 2 And he f***ing hangs them all up high!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = seg(t, tm, tm + 0.9); placeBaubles(k);
  hb.g.visible = true; hb.g.position.set(-0.3, 0, -2.45); hb.g.rotation.y = 1.0;
  const up = eio(seg(t, tm - 0.2, tm + 0.2)); hb.arms[0].rotation.set(-2.7 * up, 0, 0.1); hb.arms[1].rotation.set(-2.9 * up + Math.sin(t * 12) * 0.2 * up, 0, -0.1); hb.head.rotation.set(-0.35 * up, 0, 0);
  const P = CATP; cat.g.position.copy(P); cat.g.rotation.y = face(P, TP); cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  cat.head.rotation.set(-0.7 * eio(seg(t, tm + 0.1, tm + 0.6)), 0, 0);
  if (t > tm + 0.2) { shock(t, tm + 0.2); OV.shock = t - tm - 0.2; }
  if (t > tm + 1.1) { catMouth.visible = false; OV.shock = undefined; angry(1); OV.anger = { level: 1, t: t - tm - 1.1 }; cat.head.rotation.set(-0.2, -1.5, 0); }
  setCam(vl(V(0.4, 1.35, 2.45), V(0.45, 1.45, 2.6), eio(seg(t, 0, D))), V(0.4, 1.15, -1.4), 50);
});
// 3 So you climb the tree.
function climb(y, wob, t) {
  const r = radiusAt(y + 0.45) * 1.08; cat.g.position.set(TX + 0.05, y, TZ + r + 0.12); cat.g.rotation.set(-0.25, 0.1, 0);
  cat.pawPivot.rotation.x = -2.3 + Math.sin(t * 14) * 0.4 * wob; cat.head.rotation.set(0.15, 0, Math.sin(t * 9) * 0.1 * wob);
  tree.rotation.z = Math.sin(t * 13) * 0.045 * wob; tree.rotation.x = Math.cos(t * 11) * 0.025 * wob;
}
S.push((t, D, sc) => {
  placeBaubles(1); const k = eio(seg(t, 0.15, D - 0.3)); climb(lerp(0.0, 0.95, k), 1 - seg(t, D - 0.4, D), t);
  cat.eyes.forEach(e => e.scale.setScalar(1.35)); cat.brows.forEach(b => b.visible = true); cat.tail.rotation.y = Math.sin(t * 10) * 0.6;
  if (t > D - 0.4) { smug(); cat.pawPivot.rotation.x = -1.0; }
  OV.rustle = t < D - 0.4 ? t : undefined;
  setCam(vl(V(0.75, 1.0, 1.7), V(0.8, 1.55, 1.75), eio(seg(t, 0, D))), V(0.9, lerp(0.8, 1.35, k), -1.3), 50);
});
// 4 And he f***ing wraps it in tinfoil!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, f = eout(seg(t, tm, tm + 0.45)); placeBaubles(1);
  foil.visible = f > 0; foil.scale.set(1, Math.max(0.001, f), 1);
  hb.g.visible = true; hb.g.position.set(-0.15, 0, -1.55); hb.g.rotation.y = 1.4; hb.arms.forEach(a => a.rotation.set(-1.3, 0, 0)); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1));
  const sl = seg(t, tm + 0.35, tm + 0.75);
  if (sl <= 0) { climb(0.95, 1, t); cat.eyes.forEach(e => e.scale.setScalar(1.3)); smug(); }
  else { const y = lerp(0.95, 0, eio(sl)); const r = Math.max(radiusAt(y + 0.3) * 1.08 + 0.05, 0.35);
    cat.g.position.set(TX + 0.05, y, TZ + r + 0.15 * sl); cat.g.rotation.set(-0.3 * (1 - sl), 0, 0); cat.pawPivot.rotation.x = -2.6; cat.head.rotation.set(0.2, 0, 0);
    shock(t, tm + 0.35); OV.shock = t - tm - 0.35; cat.body.rotation.z = Math.sin(t * 30) * 0.05; }
  if (t > tm + 1.25) { catMouth.visible = false; OV.shock = undefined; angry(2); OV.anger = { level: 2, t: t - tm - 1.25 }; cat.pawPivot.rotation.x = 0; cat.head.rotation.set(-0.1, 0, 0); cat.tail.rotation.y = Math.sin(t * 14) * 0.7; }
  if (t > tm) OV.crinkle = t - tm;
  setCam(vl(V(0.6, 1.25, 2.35), V(0.55, 1.15, 2.6), eio(seg(t, 0, D))), V(0.85, 0.95, -1.3), 50);
});
// 5 So you chew the lights. They blink. You blink.
S.push((t, D, sc) => {
  const tb = ct(sc, 'They') - 0.05, tu = ct(sc, 'You') - 0.05; placeBaubles(1); foil.visible = true;
  const a = -1.28, P = V(TX + Math.sin(a) * 0.95, 0, TZ + Math.cos(a) * 0.95); cat.g.position.copy(P); cat.g.rotation.y = face(P, TP); cat.g.rotation.x = 0.25;
  cat.pawPivot.rotation.x = -1.7; cat.head.rotation.set(0.1, 0, 0);
  if (t < tb) { cat.head.rotation.set(0.15 + Math.sin(t * 18) * 0.08, Math.sin(t * 9) * 0.15, 0); catMouth.visible = true; catMouth.scale.set(1, 0.6 + Math.abs(Math.sin(t * 18)) * 1.0, 0.4); cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); }
  else if (t < tu) { const fl = Math.floor((t - tb) * 12) % 2; lightsOn(!!fl, t); OV.spark = t - tb; cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.body.scale.set(1.1, 1.25, 1.1); }
  else { lightsOn(Math.floor((t - tu) * 6) % 2 === 0, t); const bl = Math.floor((t - tu) * 6) % 2 === 1; cat.eyes.forEach(e => { e.visible = !bl; e.scale.setScalar(1.5); }); cat.closed.forEach(c => c.visible = bl);
    cat.body.scale.set(1.1, 1.25, 1.1); cat.head.rotation.set(0, -1.4 * eio(seg(t, tu, tu + 0.25)), 0); OV.smoke = t - tb; }
  setCam(vl(V(0.4, 1.05, 1.05), V(0.3, 1.0, 0.85), eio(seg(t, 0, D))), V(0.2, 0.75, -1.3), 50);
});
// 6 And he f***ing puts it in a playpen!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, d = seg(t, tm, tm + 0.3); placeBaubles(1); foil.visible = true;
  pen.visible = true; pen.position.set(TX, lerp(2.4, 0, d * d), TZ);
  const a = -1.28, R = d < 0.8 ? 0.95 : lerp(0.95, 1.42, eout(seg(t, tm + 0.24, tm + 0.45))), P = V(TX + Math.sin(a) * R, 0, TZ + Math.cos(a) * R);
  cat.g.position.copy(P); cat.g.rotation.y = face(P, TP); cat.tail.rotation.y = Math.sin(t * 5) * 0.4;
  if (t < tm + 0.24) { cat.pawPivot.rotation.x = -1.7; cat.g.rotation.x = 0.25; cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); catMouth.visible = true; catMouth.scale.set(1, 0.6 + Math.abs(Math.sin(t * 18)), 0.4); }
  else { shock(t, tm + 0.24); OV.shock = t - tm - 0.24; cat.head.rotation.set(0, -1.4 * eio(seg(t, tm + 0.35, tm + 0.6)), 0); }
  if (t > tm + 1.2) { catMouth.visible = false; OV.shock = undefined; angry(3); OV.anger = { level: 3, t: t - tm - 1.2 }; cat.g.rotation.x = -0.35; cat.pawPivot.rotation.x = -2.3; cat.head.rotation.set(0, -1.3, 0); }
  if (t > tm + 0.25) OV.thud = t - tm - 0.25;
  setCam(vl(V(0.15, 1.3, 1.7), V(0.05, 1.4, 1.95), eio(seg(t, 0, D))), V(0.0, 0.75, -1.3), 50);
});
// 7 So you hide in a gift box.
S.push((t, D, sc) => {
  const tj = ct(sc, 'hide') - 0.1, j = seg(t, tj, tj + 0.45); placeBaubles(1); foil.visible = true; pen.visible = true;
  box.visible = true; lid.visible = true; lid.position.set(BOXA.x - 0.55, 0, BOXA.z + 0.2); lid.rotation.set(0, 0.4, 0);
  const A = V(-0.47, 0, -1.2), B = V(BOXA.x, 0, BOXA.z);
  cat.g.position.copy(vl(A, B, eio(j))); cat.g.rotation.y = face(A, B);
  if (j > 0 && j < 1) { cat.g.position.y = Math.sin(j * Math.PI) * 0.6 - 0.3 * j; cat.g.rotation.x = lerp(-0.5, 0.5, j); }
  if (j >= 1) { const k = eout(seg(t, tj + 0.45, tj + 0.7)); cat.g.position.y = lerp(-0.12, -0.18, k); cat.g.scale.setScalar(0.9); cat.g.rotation.set(0, lerp(face(A, B), 0.25, k), 0); cat.head.rotation.set(-0.1, 0, 0); smug(); cat.eyes.forEach(e => e.scale.set(1.1, 0.5, 1)); }
  setCam(vl(V(-0.15, 1.0, 1.35), V(-0.2, 0.9, 1.15), eio(seg(t, 0, D))), V(-0.3, 0.42, -0.5), 50);
});
// 8 And he f***ing puts a bow on it!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, l = eio(seg(t, tm - 0.1, tm + 0.25)); placeBaubles(1); foil.visible = true; pen.visible = true;
  box.visible = true; lid.visible = true;
  hb.g.visible = true; hb.g.position.set(BOXA.x - 0.05, 0, BOXA.z - 0.75); hb.g.rotation.y = 0; hb.head.rotation.set(0.5, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.45, 1));
  hb.arms.forEach(a => a.rotation.set(lerp(-1.6, -1.25, l), 0, 0));
  lid.position.set(BOXA.x, lerp(1.0, BH, l), BOXA.z - 0.1 * (1 - l)); lid.rotation.set(0.25 * (1 - l), 0, 0);
  bow.scale.setScalar(t > tm + 0.3 ? back(seg(t, tm + 0.3, tm + 0.55)) * 1.3 : 1);
  cat.g.scale.setScalar(0.9); cat.g.position.set(BOXA.x, lerp(-0.3, -0.75, seg(t, tm, tm + 0.15)), BOXA.z); cat.g.rotation.set(0, 0.25, 0);
  cat.head.rotation.set(0.4 * (1 - l), 0, 0); cat.eyes.forEach(e => e.scale.setScalar(1.5));
  if (t > tm + 0.2) { cat.g.visible = false; OV.boxShock = t - tm - 0.2; }
  setCam(vl(V(-0.2, 1.75, 2.5), V(-0.25, 1.65, 2.3), eio(seg(t, 0, D))), V(-0.35, 1.0, -0.7), 50);
});
// 9 You're under the tree now. In a box.
S.push((t, D, sc) => {
  const tb = ct(sc, 'In') - 0.1; placeBaubles(1); foil.visible = true; pen.visible = true;
  box.visible = true; box.position.copy(BOXT); box.rotation.y = 0.15; lid.visible = true;
  const pk = eout(seg(t, 0.25, 0.6)); lid.position.set(BOXT.x, BH + 0.2 * pk, BOXT.z - 0.12 * pk); lid.rotation.set(-0.5 * pk, 0.15, 0);
  cat.g.scale.setScalar(0.9); cat.g.position.set(BOXT.x, lerp(-0.75, -0.2, pk), BOXT.z); cat.g.rotation.set(0, 0.15, 0); cat.g.visible = pk > 0.05;
  cat.head.rotation.set(0, Math.sin(t * 1.4) * 0.35 * seg(t, 0.7, 1.2), 0); smug();
  const k = eio(seg(t, tb - 0.1, tb + 0.6));
  setCam(vl(V(0.75, 1.1, 0.55), V(0.45, 1.25, 2.4), k), vl(V(0.8, 0.45, -0.95), V(0.65, 0.5, -1.25), k), 50);
});
// 10 You want the tree. (stares up, angry -> loops to the opening)
S.push((t, D, sc) => {
  placeBaubles(1); foil.visible = true; pen.visible = true;
  box.visible = true; box.position.copy(BOXT); box.rotation.y = 0.15; lid.visible = true; lid.position.set(BOXT.x, BH + 0.2, BOXT.z - 0.12); lid.rotation.set(-0.5, 0.15, 0);
  cat.g.scale.setScalar(0.9); cat.g.position.set(BOXT.x, -0.2, BOXT.z); cat.g.rotation.set(0, 0.15, 0);
  cat.head.rotation.set(-0.55 * eio(seg(t, 0.1, 0.5)), 0, 0); angry(4); OV.anger = { level: 4, t: t - 0.3 }; OV.red = 0.18 * seg(t, 0.2, 0.8);
  setCam(vl(V(0.45, 1.25, 2.4), V(0.35, 1.3, 2.9), eio(seg(t, 0, D))), V(0.65, 0.55, -1.25), 50);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = 'CAT VS CHRISTMAS TREE'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const clampX = x => Math.min(780, Math.max(140, x)), clampY = y => Math.max(300, y);
  if (OV.swat !== undefined && OV.swat < 1.2) { const [x, y] = headXY(); pop2d(ctx, 'SWAT', clampX(x + 120), clampY(y - 230), 110, -0.1, back(Math.min(1, OV.swat / 0.15)), '#ffd400'); }
  if (OV.rustle !== undefined) { const [x, y] = headXY(); pop2d(ctx, 'rustle', clampX(x - 160), clampY(y - 120 + Math.sin(OV.rustle * 9) * 10), 80, -0.15, 1); }
  if (OV.crinkle !== undefined && OV.crinkle < 1.6) pop2d(ctx, 'CRINKLE', 430, 380, 110, 0.06, back(Math.min(1, OV.crinkle / 0.15)), '#dfe6f0');
  if (OV.thud !== undefined && OV.thud < 1.4) pop2d(ctx, 'CLACK', 430, 380, 120, -0.06, back(Math.min(1, OV.thud / 0.15)), '#ffffff');
  if (OV.spark !== undefined) {   // electric zigzags around the head
    const [x, y] = headXY(); ctx.save(); ctx.strokeStyle = '#fff36b'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.floor(OV.spark * 14); ctx.globalAlpha = (Math.floor(OV.spark * 14 + i) % 2) ? 1 : 0.3; ctx.beginPath();
      let px = x + Math.cos(a) * 90, py = y + Math.sin(a) * 90; ctx.moveTo(px, py); for (let k = 1; k <= 4; k++) { px += Math.cos(a) * 30 + (k % 2 ? 18 : -18); py += Math.sin(a) * 30 + (k % 2 ? -18 : 18); ctx.lineTo(px, py); } ctx.stroke(); }
    ctx.restore(); pop2d(ctx, 'BZZT', clampX(x + 130), clampY(y - 230), 110, 0.1, back(Math.min(1, OV.spark / 0.12)), '#fff36b');
  }
  if (OV.smoke !== undefined) { const [x, y] = headXY(); ctx.save(); for (let i = 0; i < 4; i++) { const p = (OV.smoke * 0.8 + i / 4) % 1; ctx.globalAlpha = (1 - p) * 0.6; ctx.fillStyle = '#9a9a9a'; ctx.beginPath(); ctx.arc(x + Math.sin(i * 2 + p * 5) * 30, y - 140 - p * 220, 26 + p * 30, 0, 7); ctx.fill(); } ctx.restore(); }
  if (OV.shock !== undefined && cat.g.visible) { const [x, y] = headXY(); pop2d(ctx, '!', clampX(x + 90), clampY(y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
  if (OV.boxShock !== undefined) { box.updateMatrixWorld(true); const [x, y] = toScreen(V(BOXA.x, 0.9, BOXA.z)); pop2d(ctx, '!', clampX(x + 60), clampY(y - 140), 170, 0, back(Math.min(1, OV.boxShock / 0.15))); }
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
