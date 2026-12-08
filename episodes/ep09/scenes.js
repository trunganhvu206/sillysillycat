// EP9 — His steak (Dale-style arms race: the cat wants his steak, he keeps it out of reach)

// ---------- evening look, clock 7:00 PM, lamp on
function drawClockPM() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('7:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }

// ---------- dining table + chair (in front of the bed, on the rug)
const TBY = 0.75, TCX = 0.55, TCZ = -0.35;
const dtable = new THREE.Group(); scene.add(dtable);
{ const wm = M(0x8a5a36, { roughness: 0.6 });
  mesh(new THREE.BoxGeometry(1.1, 0.05, 0.78), wm, TCX, TBY - 0.025, TCZ, dtable);
  mesh(new THREE.BoxGeometry(1.12, 0.012, 0.8), M(0xf3efe6, { roughness: 0.9 }), TCX, TBY + 0.004, TCZ, dtable);   // tablecloth
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.06, TBY - 0.05, 0.06), wm, TCX + 0.48 * sx, (TBY - 0.05) / 2, TCZ + 0.33 * sz, dtable); }
const chair = new THREE.Group(); scene.add(chair);
{ const cm = M(0x5e3b22, { roughness: 0.7 });
  mesh(new THREE.BoxGeometry(0.44, 0.05, 0.44), cm, 0, 0.34, 0, chair);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.045, 0.34, 0.045), cm, 0.19 * sx, 0.17, 0.19 * sz, chair);
  mesh(new THREE.BoxGeometry(0.05, 0.5, 0.44), cm, -0.21, 0.6, 0, chair); }
// pendant lamp over the table
mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.3, 6), M(0x222222), TCX, 3.0, TCZ);
const pend = mesh(new THREE.ConeGeometry(0.22, 0.2, 24, 1, true), M(0x2a2a2a, { side: THREE.DoubleSide }), TCX, 2.3, TCZ);
const bulb = mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff1c8 }), TCX, 2.22, TCZ); bulb.castShadow = false;
const pendL = new THREE.PointLight(0xffd59a, 3.2, 5, 1.4); pendL.position.set(TCX, 2.1, TCZ); scene.add(pendL);

// ---------- plate, steak, broccoli, fork
const PLATE0 = V(0.22, TBY + 0.012, TCZ);
const plate = new THREE.Group(); scene.add(plate);
mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.025, 32), M(0xffffff, { roughness: 0.3 }), 0, 0.012, 0, plate);
function makeBroc(s = 1) { const g = new THREE.Group();
  mesh(new THREE.CylinderGeometry(0.018 * s, 0.024 * s, 0.07 * s, 8), M(0x9ccf5a), 0, 0.035 * s, 0, g);
  for (const [x, y, z, r] of [[0, 0.085, 0, 0.04], [0.03, 0.07, 0.015, 0.032], [-0.03, 0.072, -0.01, 0.033], [0.005, 0.075, -0.03, 0.03]]) mesh(new THREE.SphereGeometry(r * s, 12, 8), M(0x2f8a2f, { roughness: 0.9 }), x * s, y * s, z * s, g);
  return g; }
const broc = makeBroc(1); broc.position.set(0.1, 0.02, -0.07); plate.add(broc);
const steak = new THREE.Group(); scene.add(steak);
{ const s = mesh(new THREE.SphereGeometry(0.1, 24, 12), M(0x7a3518, { roughness: 0.55 }), 0, 0, 0, steak); s.scale.set(1.25, 0.32, 0.85); steak.scale.setScalar(1.4);
  for (let i = -1; i <= 1; i++) { const l = mesh(new THREE.BoxGeometry(0.018, 0.01, 0.17), M(0x2a1006), i * 0.05, 0.03, 0, steak); l.rotation.y = 0.6; }
  mesh(new THREE.SphereGeometry(0.03, 10, 8), M(0xf3e6c8), 0.1, 0.005, 0.02, steak).scale.set(1, 0.5, 1.2); }
const STEAK_ON = V(-0.03, 0.045, 0.02);
const piece = makeBroc(0.7); scene.add(piece);       // the "piece" he gives you

// ---------- the human (sits at the table facing +x, so his back is to the bed)
const hb = makeHuman({ shirt: 0x3a7d5c, legs: false }); hb.g.scale.setScalar(0.88);
const legs = [];
{ const pm = M(0x4a5a78), bk = M(0x111111, { roughness: 0.25 });
  for (const s of [-1, 1]) { const hip = new THREE.Group(); hip.position.set(0.14 * s, 0.9, 0); hb.g.add(hip);
    mesh(new THREE.CylinderGeometry(0.125, 0.115, 0.46, 14), pm, 0, -0.23, 0, hip);
    const knee = new THREE.Group(); knee.position.set(0, -0.46, 0); hip.add(knee);
    mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.44, 14), pm, 0, -0.22, 0, knee);
    mesh(new THREE.BoxGeometry(0.2, 0.1, 0.32), bk, 0, -0.44, 0.06, knee);
    legs.push({ hip, knee }); } }
const handR = new THREE.Object3D(); handR.position.set(0, -0.62, 0); hb.arms[0].add(handR);   // his right hand (camera side)
const handL = new THREE.Object3D(); handL.position.set(0, -0.62, 0); hb.arms[1].add(handL);
function makeFork() { const g = new THREE.Group(); const fm = M(0xd8dde4, { roughness: 0.25, metalness: 0.8 });
  mesh(new THREE.BoxGeometry(0.022, 0.2, 0.012), fm, 0, -0.08, 0, g);
  for (const x of [-0.016, 0, 0.016]) mesh(new THREE.BoxGeometry(0.007, 0.07, 0.007), fm, x, -0.21, 0, g);
  return g; }
const fork = makeFork(); handR.add(fork);
const forkFly = makeFork(); scene.add(forkFly);
const HX = -0.3, HZ = TCZ, CHX = -0.32;
function sitStand(k) {             // 0 = seated, 1 = standing
  hb.g.position.set(lerp(HX, -0.5, k), lerp(-0.31, 0, k), HZ); hb.g.rotation.set(0, Math.PI / 2, 0);
  legs.forEach(l => { l.hip.rotation.x = lerp(-Math.PI / 2, 0, k); l.knee.rotation.x = lerp(Math.PI / 2, 0, k); });
  chair.position.set(lerp(CHX, -0.8, eout(k)), 0, HZ);
}
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function eatArm(t, sp = 6, reach = 0) { const p = (Math.sin(t * sp) + 1) / 2;      // fork goes plate -> mouth -> plate
  hb.arms[0].rotation.set(lerp(-1.25 - reach, -2.45, p), 0, 0.35 * p); hb.arms[0].scale.y = lerp(1.2, 1.0, p);
  hb.mouth.scale.set(1, 1 + 2.5 * Math.max(0, p - 0.7), 1); return p; }
function plateUp(both) {           // plate held over his head
  hb.arms[1].rotation.set(-3.05, 0, both ? -0.35 : 0); hb.arms[1].scale.y = 1.55;
  if (both) { hb.arms[0].rotation.set(-3.05, 0, 0.35); hb.arms[0].scale.y = 1.55; }
  const a = W_(handL), b = both ? W_(handR) : a; plate.position.set((a.x + b.x) / 2, Math.max(a.y, b.y) + 0.05, (a.z + b.z) / 2); }
function steakOnPlate() { steak.position.copy(plate.position).add(STEAK_ON); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
const CAT_TBL = V(0.82, TBY, TCZ + 0.02);            // sitting on the table, right end
const CAT_FLOOR = V(0.95, 0, 0.15);
function onTable() { cat.g.position.copy(CAT_TBL); cat.g.rotation.y = -0.75; }
function cling(side, t, wob = 1) {  // clinging to his back, peeking over a shoulder (side +1 = camera side)
  const sh = W_(hb.arms[side > 0 ? 0 : 1]); cat.g.position.set(sh.x - 0.4, sh.y - 0.2, sh.z * 0.35 + HZ * 0.65 + 0.06 * side);
  cat.g.rotation.set(0.25, Math.PI / 2, 0); cat.g.rotation.order = 'YXZ'; cat.head.rotation.set(-0.35, 0, Math.sin(t * 9) * 0.06 * wob); }

globalThis.epReset = (T) => {
  drawClockPM(); cup.visible = false; human.g.visible = false; lampOn();
  hemi.intensity = 0.9; moon.intensity = 1.4;
  plate.position.copy(PLATE0); plate.rotation.set(0, 0, 0); plate.visible = true; broc.visible = true; steakOnPlate(); steak.rotation.set(0, 0.3, 0); steak.visible = true; steak.scale.setScalar(1.4);
  piece.visible = false; piece.rotation.set(0, 0, 0); fork.visible = true; forkFly.visible = false;
  sitStand(0); hb.g.visible = true; hb.top.rotation.set(0, 0, 0);
  hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => { a.rotation.set(-0.3, 0, (i ? -1 : 1) * 0.1); a.scale.set(1, 1, 1); });
  catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CAT_FLOOR); cat.g.rotation.y = face(CAT_FLOOR, V(HX, 0, HZ));
};

// 0 7 p.m. You want his steak. He won't share.
S.push((t, D, sc) => {
  const th = ct(sc, 'He') - 0.1;
  eatArm(t);
  cat.head.rotation.set(-0.5, 0.15, Math.sin(t * 1.5) * 0.08); cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  if (t > th) { const k = eio(seg(t, th, th + 0.3)); hb.head.rotation.set(0.25 * k, -0.9 * k, 0); hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.25 * k; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1));
    hb.arms[1].rotation.set(-1.0 * k, 0, -0.5 * k); }   // guards the plate
  if (t > th + 0.45) { angry(0); OV.anger = { level: 0, t: t - th - 0.45 }; }
  setCam(vl(V(0.75, 1.45, 3.7), V(0.7, 1.35, 3.3), eio(seg(t, 0, D))), V(0.45, 0.95, -0.3), 50);
});
// 1 So you jump on the table.
S.push((t, D, sc) => {
  const tj = ct(sc, 'jump') - 0.05, j = seg(t, tj, tj + 0.45); eatArm(t);
  cat.g.position.copy(vl(CAT_FLOOR, CAT_TBL, eio(j))); cat.g.position.y = lerp(0, TBY, eout(j)) + Math.sin(j * Math.PI) * 0.35;
  cat.g.rotation.y = lerp(face(CAT_FLOOR, V(HX, 0, HZ)), -0.75, j); cat.g.rotation.x = j > 0 && j < 1 ? lerp(-0.5, 0.3, j) : 0;
  cat.tail.rotation.y = Math.sin(t * 7) * 0.5;
  if (j >= 1) { smug(); cat.head.rotation.set(0.15, 0, 0); hb.eyes.forEach(e => e.scale.setScalar(1.4)); hb.head.rotation.set(0, -0.5, 0); hb.arms[0].rotation.set(-1.0, 0, 0); }
  else cat.eyes.forEach(e => e.scale.setScalar(1.35));
  OV.swoosh = j > 0 && j < 1 ? j : undefined;
  setCam(vl(V(0.85, 1.4, 3.1), V(0.8, 1.35, 2.8), eio(seg(t, 0, D))), V(0.5, 0.95, -0.3), 50);
});
// 2 And he f***ing lifts the plate over his head!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.1, tm + 0.35));
  onTable(); cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (k <= 0) { hb.arms[0].rotation.set(-1.0, 0, 0); smug(); cat.pawPivot.rotation.x = -1.8 * eio(seg(t, 0, tm)); }
  else { hb.arms[1].rotation.set(lerp(-0.4, -3.05, k), 0, -0.35 * k); hb.arms[1].scale.y = lerp(1, 1.55, k); hb.arms[0].rotation.set(lerp(-1.0, -3.05, k), 0, 0.35 * k); hb.arms[0].scale.y = lerp(1, 1.55, k);
    const a = W_(handL), b = W_(handR); const up = V((a.x + b.x) / 2, Math.max(a.y, b.y) + 0.05, (a.z + b.z) / 2);
    plate.position.copy(vl(PLATE0, up, k)); steakOnPlate(); hb.eyes.forEach(e => e.scale.set(1, 0.45, 1)); hb.head.rotation.set(-0.2 * k, 0, 0);
    cat.pawPivot.rotation.x = -1.8; cat.head.rotation.set(-0.8 * eio(seg(t, tm + 0.1, tm + 0.5)), 0, 0); shock(t, tm + 0.15); OV.shock = t - tm - 0.15; }
  if (t > tm + 1.15) { catMouth.visible = false; OV.shock = undefined; angry(1); OV.anger = { level: 1, t: t - tm - 1.15 }; cat.pawPivot.rotation.x = -2.6 + Math.sin(t * 16) * 0.2; }
  setCam(vl(V(0.55, 1.5, 3.5), V(0.5, 1.6, 3.75), eio(seg(t, 0, D))), V(0.25, 1.3, -0.35), 50);
});
// 3 So you climb up his back.
S.push((t, D, sc) => {
  plateUp(true); steakOnPlate(); hb.head.rotation.set(-0.2, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.45, 1));
  const tc = ct(sc, 'climb') - 0.1, k = seg(t, tc, D - 0.45);
  cling(1, t, 1 - seg(t, D - 0.45, D));      // final pose
  const end = cat.g.position.clone();
  const P0 = V(-1.0, 0, HZ + 0.25);           // on the floor behind him
  if (t < tc) { cat.g.position.copy(P0); cat.g.rotation.set(0, Math.PI / 2, 0); cat.head.rotation.set(-0.6, 0, 0); cat.eyes.forEach(e => e.scale.setScalar(1.4)); }
  else if (k < 1) { const e = eio(k); cat.g.position.set(lerp(P0.x, end.x, e), lerp(0, end.y, e), lerp(P0.z, end.z, e)); cat.g.rotation.set(lerp(0, 0.6, Math.sin(k * Math.PI)) + 0.25 * k, Math.PI / 2, 0);
    cat.pawPivot.rotation.x = -2.4 + Math.sin(t * 16) * 0.4; cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.setScalar(1.3)); OV.rustle = t; }
  else { cat.pawPivot.rotation.x = -2.9; smug(); }
  cat.tail.rotation.y = Math.sin(t * 10) * 0.6;
  setCam(vl(V(0.1, 1.5, 3.2), V(0.15, 1.6, 2.9), eio(seg(t, 0, D))), V(-0.4, 1.2, -0.35), 50);
});
// 4 And he f***ing stands up and eats standing!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, s = eio(seg(t, tm, tm + 0.5));
  sitStand(s); plateUp(false); steakOnPlate();
  hb.head.rotation.set(-0.35, 0, 0);
  if (t > tm + 0.5) eatArm(t - tm, 7, 1.7); else { hb.arms[0].rotation.set(-3.05, 0, 0.35); hb.arms[0].scale.y = 1.55; }
  cling(1, t); cat.pawPivot.rotation.x = -2.9;
  if (t > tm + 0.05) { shock(t, tm + 0.05); OV.shock = t - tm - 0.05; cat.body.rotation.z = Math.sin(t * 30) * 0.05; }
  if (t > tm + 1.3) { catMouth.visible = false; OV.shock = undefined; angry(2); OV.anger = { level: 2, t: t - tm - 1.3 }; }
  if (t > tm + 0.6) OV.chomp = (t - tm - 0.6) % 0.9;
  setCam(vl(V(0.05, 1.6, 3.5), V(0.0, 1.75, 3.8), eio(seg(t, 0, D))), V(-0.45, 1.45, -0.35), 50);
});
// 5 So you knock his fork away.
S.push((t, D, sc) => {
  sitStand(1); plateUp(false); steakOnPlate(); hb.head.rotation.set(-0.35, 0, 0);
  const tb = ct(sc, 'fork') + 0.05;
  const armAt = tt => { hb.arms[0].rotation.set(-1.9, 0, 0.55); hb.arms[0].scale.y = 1; hb.mouth.scale.set(1, 1, 1); };  // fork at the mouth, waiting
  armAt(t); cling(1, t);
  const sw = seg(t, tb - 0.15, tb + 0.05); cat.pawPivot.rotation.set(lerp(-2.0, -1.2, sw), 0, lerp(0, -0.9, sw)); cat.eyes.forEach(e => e.scale.setScalar(1.35)); cat.brows.forEach(b => b.visible = true);
  if (t > tb) { const f0 = W_(handR); fork.visible = false; forkFly.visible = true; const k = t - tb;
    forkFly.position.set(f0.x + 1.1 * k, Math.max(0.02, f0.y + 1.8 * k - 4.9 * k * k), f0.z + 0.9 * Math.min(k, 0.7));
    forkFly.rotation.set(k * 14, 0, k * 9); if (forkFly.position.y <= 0.02) forkFly.rotation.set(Math.PI / 2, 0, 1.0);
    OV.swat = k; hb.eyes.forEach(e => e.scale.setScalar(1.4)); hb.mouth.scale.set(1.3, 3, 1);
    if (k > 0.5) { smug(); cat.brows.forEach(b => b.visible = false); cat.pawPivot.rotation.set(-2.0, 0, 0); } }
  cat.tail.rotation.y = Math.sin(t * 8) * 0.6;
  setCam(vl(V(0.45, 1.6, 3.3), V(0.6, 1.5, 3.5), eio(seg(t, 0, D))), V(-0.1, 1.35, -0.25), 50);
});
// 6 And he f***ing eats with his hands!
S.push((t, D, sc) => {
  sitStand(1); plateUp(false); fork.visible = false; hb.head.rotation.set(-0.1, 0, 0);
  const tm = ct(sc, 'f***ing') + 0.05, g = eio(seg(t, tm - 0.2, tm + 0.2));
  hb.arms[0].rotation.set(lerp(-1.9, -3.05, g), 0, lerp(0.55, 0.35, g)); hb.arms[0].scale.y = lerp(1, 1.55, g); steakOnPlate();
  if (t > tm + 0.2) { const b = eio(seg(t, tm + 0.2, tm + 0.55)); hb.arms[0].rotation.set(lerp(-3.05, -2.0, b), 0, lerp(0.35, 0.6, b)); hb.arms[0].scale.y = lerp(1.55, 1.0, b);
    const h = W_(handR); steak.position.set(h.x + 0.06, h.y + 0.02, h.z); steak.rotation.set(0, 0.3, 1.1);
    if (b >= 1) { const c = Math.sin((t - tm) * 14); hb.mouth.scale.set(1.2, 1 + 2.5 * Math.max(0, c), 1); hb.eyes.forEach(e => e.scale.set(1, 0.3, 1)); OV.chomp = (t - tm - 0.55) % 0.7; } }
  cling(1, t); cat.pawPivot.rotation.x = -2.2;
  if (t > tm + 0.3) { shock(t, tm + 0.3); OV.shock = t - tm - 0.3; }
  if (t > tm + 1.3) { catMouth.visible = false; OV.shock = undefined; angry(3); OV.anger = { level: 3, t: t - tm - 1.3 }; }
  setCam(vl(V(0.35, 1.65, 3.2), V(0.3, 1.7, 3.4), eio(seg(t, 0, D))), V(-0.3, 1.45, -0.3), 50);
});
// steak in his hand at his mouth, chewing (scenes 7-10)
function chewing(t) { hb.arms[0].rotation.set(-2.0, 0, 0.6); hb.arms[0].scale.y = 1; const h = W_(handR); steak.position.set(h.x + 0.06, h.y + 0.02, h.z); steak.rotation.set(0, 0.3, 1.1);
  hb.mouth.scale.set(1.2, 1 + 1.5 * Math.max(0, Math.sin(t * 9)), 1); }
function plateDown() { plate.position.copy(PLATE0); plate.position.x += 0.05; }
// 7 So you stare at him. No blinking.
S.push((t, D, sc) => {
  sitStand(1); plateDown(); fork.visible = false; chewing(t); hb.head.rotation.set(0.15, 0, 0);
  const tn = ct(sc, 'No') - 0.05;
  onTable(); cat.head.rotation.set(-0.35, 0, 0); cat.eyes.forEach(e => e.scale.setScalar(1.25 + 0.45 * eio(seg(t, 0.2, 0.6))));
  cat.tail.rotation.y = 0; cat.body.scale.set(0.95, 1.15, 1);
  if (t > tn) { OV.timer = seg(t, tn, D - 0.1); hb.eyes.forEach(e => e.scale.set(1, 1.3, 1)); hb.head.rotation.set(0.25, -0.15, 0); OV.sweat = t - tn; }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(0.45, 1.4, 2.0), V(0.55, 1.35, 1.45), k), V(0.65, 1.15, -0.35), lerp(50, 44, k));
});
// 8 He finally gives you a piece.
S.push((t, D, sc) => {
  sitStand(1); plateDown(); broc.visible = false; fork.visible = false; chewing(t);
  const tp = ct(sc, 'gives') - 0.1, k = eio(seg(t, tp, tp + 0.6));
  hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0.3 * k, 0, 0);
  hb.arms[1].rotation.set(lerp(-0.3, -1.45, k), 0, 0); hb.arms[1].scale.y = lerp(1, 1.25, k);
  const h = W_(handL); piece.visible = true; piece.position.set(h.x + 0.03, h.y - 0.1, h.z); piece.rotation.set(Math.PI, 0, 0);   // hidden in his fist, upside down
  if (t > tp + 0.7) { const d = seg(t, tp + 0.7, tp + 0.9); piece.rotation.set(Math.PI * (1 - d), 0, 0); piece.position.set(lerp(h.x + 0.03, 0.55, d), lerp(h.y - 0.1, TBY + 0.005, d), lerp(h.z, TCZ + 0.08, d)); }
  onTable(); cat.head.rotation.set(-0.3 * (1 - k) + 0.1 * k, 0, 0); cat.tail.rotation.y = Math.sin(t * 4) * 0.6;
  if (t > tp + 0.3) { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); OV.hearts = t - tp; }
  else cat.eyes.forEach(e => e.scale.setScalar(1.6));
  setCam(vl(V(0.9, 1.45, 2.7), V(0.85, 1.4, 2.4), eio(seg(t, 0, D))), V(0.35, 1.1, -0.35), 50);
});
// 9 And it's f***ing broccoli!
S.push((t, D, sc) => {
  sitStand(1); plateDown(); broc.visible = false; fork.visible = false; chewing(t); hb.head.rotation.set(0.1, 0, 0);
  piece.visible = true; piece.position.set(0.55, TBY + 0.005, TCZ + 0.08);
  const tm = ct(sc, 'f***ing') + 0.0;
  onTable(); cat.head.rotation.set(0.45, 0, 0);
  if (t < tm) { cat.eyes.forEach(e => e.scale.setScalar(1.3)); }
  else { shock(t, tm); OV.shock = t - tm; cat.head.rotation.set(0.25, 0, 0); }
  if (t > tm + 0.9) { catMouth.visible = false; OV.shock = undefined; angry(3); OV.anger = { level: 3, t: t - tm - 0.9 }; cat.pawPivot.rotation.x = -1.6 + Math.sin(t * 14) * 0.3; }
  const k = eout(seg(t, 0, 0.4));
  setCam(vl(V(0.35, 1.2, 1.7), V(0.4, 1.15, 1.35), k), V(0.65, 0.95, -0.3), 46);
});
// 10 You want his steak. (stares up at him chewing, angry -> loops to the opening)
S.push((t, D, sc) => {
  sitStand(1); plateDown(); broc.visible = false; fork.visible = false; chewing(t); hb.head.rotation.set(0.2, -0.3, 0);
  piece.visible = true; piece.position.set(0.55, TBY + 0.005, TCZ + 0.08);
  onTable(); cat.head.rotation.set(-0.55 * eio(seg(t, 0.1, 0.5)), -0.2, 0); angry(4); OV.anger = { level: 4, t: t - 0.3 }; OV.red = 0.18 * seg(t, 0.2, 0.8);
  setCam(vl(V(0.6, 1.4, 3.0), V(0.6, 1.4, 3.5), eio(seg(t, 0, D))), V(0.25, 1.1, -0.35), 50);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = 'CAT VS HIS STEAK'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const clampX = x => Math.min(780, Math.max(140, x)), clampY = y => Math.max(300, y);
  if (OV.swat !== undefined && OV.swat < 1.2) { const [x, y] = headXY(); pop2d(ctx, 'SWAT', clampX(x + 160), clampY(y - 200), 110, -0.1, back(Math.min(1, OV.swat / 0.15)), '#ffd400'); }
  if (OV.rustle !== undefined) { const [x, y] = headXY(); pop2d(ctx, 'scritch', clampX(x + 170), clampY(y - 300 + Math.sin(OV.rustle * 9) * 10), 76, -0.15, 1); }
  if (OV.chomp !== undefined && OV.chomp < 0.45) { const [x, y] = humXY(); pop2d(ctx, 'CHOMP', clampX(x + 170), clampY(y - 150), 96, 0.1, back(Math.min(1, OV.chomp / 0.12)), '#ffffff'); }
  if (OV.timer !== undefined) { const s = Math.floor(OV.timer * 120); const txt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    pop2d(ctx, txt, 425, 400, 130, 0, 1, '#ffffff'); }
  if (OV.sweat !== undefined) { const [x, y] = humXY(); const p = (OV.sweat * 1.2) % 1; ctx.save(); ctx.globalAlpha = 1 - p; ctx.fillStyle = '#7fd0ff'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5;
    const sx = clampX(x - 60), sy = Math.max(260, y - 80) + p * 60; ctx.beginPath(); ctx.moveTo(sx, sy - 34); ctx.quadraticCurveTo(sx + 22, sy, sx, sy + 12); ctx.quadraticCurveTo(sx - 22, sy, sx, sy - 34); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (OV.shock !== undefined && cat.g.visible) { const [x, y] = headXY(); pop2d(ctx, '!', clampX(x + 90), clampY(y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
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
