// EP15 — His new couch (Dale-style arms race: the cat wants to scratch his new couch, he keeps protecting it)

// ---------- afternoon look, clock 2:00 PM
function drawClock2(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '2:00' : '2 00', 220, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 200); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Cy = (rt, rb, h, s = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);

// ---------- his new couch (mustard, faces the camera, in the open part of the room)
const CX = 1.0, CZ = -1.2, FZ = CZ + 0.45;   // FZ = front face z
const couch = new THREE.Group(); scene.add(couch);
{ const cm = M(0xd9a441, { roughness: 0.85 }), cd = M(0xc48f32, { roughness: 0.85 }), lg = M(0x3b2516);
  mesh(B(1.44, 0.3, 0.9), cm, CX, 0.23, CZ, couch);
  for (const s of [-1, 1]) mesh(B(0.7, 0.15, 0.72), cd, CX + 0.36 * s, 0.455, CZ + 0.07, couch);
  mesh(B(2.0, 0.62, 0.22), cm, CX, 0.67, CZ - 0.34, couch);
  for (const s of [-1, 1]) { mesh(B(0.28, 0.6, 0.9), cm, CX + 0.86 * s, 0.38, CZ, couch);
    for (const k of [-1, 1]) mesh(Cy(0.03, 0.025, 0.08, 8), lg, CX + 0.9 * s, 0.04, CZ + 0.38 * k, couch); } }
const LAX = CX - 0.86, RAX = CX + 0.86;      // arm centres
// claw marks on the arm fronts
const scrTex = canvasTex(128, 192, (g, w, h) => { g.clearRect(0, 0, w, h); g.lineCap = 'round';
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const x0 = 18 + i * 26 + r * 6, y0 = 20 + r * 50;
    g.strokeStyle = 'rgba(90,50,10,0.95)'; g.lineWidth = 7; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 - 8, y0 + 70); g.stroke();
    g.strokeStyle = 'rgba(255,240,200,0.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + 5, y0 + 4); g.lineTo(x0 - 1, y0 + 66); g.stroke(); } });
function scratchMarks(x) { const m = mesh(new THREE.PlaneGeometry(0.26, 0.4), new THREE.MeshBasicMaterial({ map: scrTex, transparent: true, depthWrite: false }), x, 0.43, FZ + 0.003); m.castShadow = false; return m; }
const scrL = scratchMarks(LAX), scrR = scratchMarks(RAX);
// sticky tape wrapped round the left arm
const tape = new THREE.Group(); scene.add(tape); tape.position.set(LAX, 0.08, CZ);
{ const tm = M(0xfff6c0, { roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.55 });
  mesh(B(0.31, 0.62, 0.93), tm, 0, 0.31, 0, tape).castShadow = false;
  for (let i = 0; i < 5; i++) { const s = mesh(B(0.32, 0.02, 0.94), M(0xfffbe0, { roughness: 0.05, metalness: 0.2 }), 0, 0.08 + i * 0.12, 0, tape); s.rotation.x = 0.12; s.castShadow = false; } }
const strand = mesh(B(0.05, 0.02, 1), M(0xfff6c0, { roughness: 0.1, transparent: true, opacity: 0.7 }), 0, 0, 0); strand.castShadow = false;
function stretch(a, b) { strand.visible = true; strand.position.copy(a).add(b).multiplyScalar(0.5); strand.scale.set(1, 1, a.distanceTo(b)); strand.lookAt(b); }

// ---------- scratching post
const post = new THREE.Group(); scene.add(post);
{ mesh(B(0.38, 0.05, 0.38), M(0xb9b0d8), 0, 0.025, 0, post);
  mesh(Cy(0.07, 0.07, 0.8, 16), M(0xd9c49a, { roughness: 1 }), 0, 0.45, 0, post);
  for (let i = 0; i < 10; i++) mesh(new THREE.TorusGeometry(0.072, 0.006, 6, 20), M(0xb8a070), 0, 0.1 + i * 0.075, 0, post).rotation.x = Math.PI / 2;
  mesh(B(0.3, 0.04, 0.3), M(0xb9b0d8), 0, 0.87, 0, post); }
const POST = V(LAX - 0.42, 0, FZ + 0.2);

// ---------- the $300 cat tree + its box
const tree = new THREE.Group(); scene.add(tree);
{ const rp = M(0xd9c49a, { roughness: 1 }), cp = M(0xb9b0d8, { roughness: 0.95 });
  mesh(B(0.7, 0.06, 0.7), cp, 0, 0.03, 0, tree);
  mesh(Cy(0.07, 0.07, 1.6, 16), rp, 0, 0.8, 0, tree);
  mesh(Cy(0.06, 0.06, 0.55, 16), rp, 0.22, 0.3, 0.2, tree);
  mesh(B(0.55, 0.05, 0.45), cp, -0.12, 0.6, 0.05, tree);
  mesh(B(0.5, 0.05, 0.42), cp, 0.12, 1.1, -0.05, tree);
  mesh(Cy(0.28, 0.24, 0.1, 24), cp, 0, 1.63, 0, tree);
  mesh(new THREE.TorusGeometry(0.25, 0.05, 10, 24), cp, 0, 1.69, 0, tree).rotation.x = Math.PI / 2;
  const ball = mesh(new THREE.SphereGeometry(0.05, 12, 8), M(0xff5c8a), -0.3, 0.45, 0.2, tree); }
const TREE = V(2.65, 0, -1.55);
const box = new THREE.Group(); scene.add(box);
{ const bm = M(0xc8955a, { roughness: 0.9 });
  mesh(B(0.75, 0.02, 0.6), bm, 0, 0.01, 0, box);
  for (const s of [-1, 1]) { mesh(B(0.02, 0.42, 0.6), bm, 0.365 * s, 0.21, 0, box); mesh(B(0.75, 0.42, 0.02), bm, 0, 0.21, 0.29 * s, box);
    if (s < 0) { const f = mesh(B(0.75, 0.02, 0.28), bm, 0, 0.42, 0.29 * s + 0.14 * s, box); f.rotation.x = 0.5 * s; } } }
const BOXP = V(2.15, 0, 0.3);

// ---------- the human (standing, scaled down a bit) + spray bottle
const hb = makeHuman({ shirt: 0x3b6fb6, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
const handR = new THREE.Object3D(); handR.position.set(0, -0.64, 0.02); hb.arms[0].add(handR);
const bottle = new THREE.Group(); handR.add(bottle); bottle.rotation.x = Math.PI / 2;
{ mesh(Cy(0.055, 0.055, 0.2, 16), M(0x8fe0c0, { roughness: 0.3 }), 0, 0, 0, bottle);
  mesh(Cy(0.03, 0.04, 0.06, 12), M(0xffffff), 0, 0.13, 0, bottle);
  mesh(B(0.04, 0.04, 0.1), M(0xffffff), 0, 0.17, 0.04, bottle); }
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function stand(p, ry = 0) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.17; }); }
function walk(t, k = 1) { hb.g.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * k; hb.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 9 + i * Math.PI) * 0.4 * k); }

// ---------- cat extras
const CS = 0.55;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function happyEyes() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
function hop(from, to, j, h = 0.35) { const p = vl(from, to, eio(j)); p.y = lerp(from.y, to.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
// rear up against something in front (-z) and claw it; k = 0..1 how far up
function rear(k) { cat.g.rotation.x = 0.22 * k; }
function claw(t, k = 1) { const s = Math.sin(t * 18); cat.pawPivot.rotation.x = lerp(0, -1.9 + 0.5 * s, k); cat.g.position.y += Math.abs(s) * 0.015 * k; }
const AT_L = V(LAX + 0.02, 0, FZ + 0.24);    // reared up at the left arm
const AT_R = V(RAX - 0.02, 0, FZ + 0.24);    // reared up at the right arm
const MID = V(CX + 0.1, 0, FZ + 0.55);      // in front of the couch
const pawW = () => { cat.g.updateMatrixWorld(true); return cat.pawPivot.localToWorld(V(0, -0.3, 0.02)); };

// cameras
const CAM_WIDE = [V(1.0, 1.55, 2.5), V(1.0, 0.45, -1.0)];
const CAM_L = [V(1.7, 1.15, 0.55), V(0.05, 0.42, -0.65)];
const CAM_R = [V(2.6, 0.95, 0.75), V(1.75, 0.45, -0.65)];

globalThis.epReset = (T) => {
  drawClock2(); cup.visible = false; human.g.visible = false; lampOn();
  hemi.intensity = 1.05; moon.intensity = 1.6;
  scrL.visible = false; scrR.visible = false; scrL.material.opacity = 1; scrR.material.opacity = 1;
  tape.visible = false; tape.scale.set(1, 1, 1); strand.visible = false;
  post.visible = false; post.position.copy(POST); post.rotation.set(0, 0, 0);
  tree.visible = false; tree.position.copy(TREE); tree.scale.setScalar(1); tree.rotation.set(0, 0, 0);
  box.visible = false; box.position.copy(BOXP); box.rotation.set(0, -0.3, 0);
  bottle.visible = false;
  hb.g.visible = false; stand(V(-0.75, 0, -0.2), Math.PI / 2); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => { a.rotation.set(-0.1, 0, (i ? -1 : 1) * 0.1); a.scale.set(1, 1, 1); });
  catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(MID); cat.g.rotation.set(0, Math.PI, 0);
};
function marks(m, k) { m.visible = k > 0; m.material.opacity = k; }

// 0 2 p.m. His new couch. You won't stop till you scratch it.
S.push((t, D, sc) => {
  const tH = ct(sc, 'His') - 0.1, tw = ct(sc, "won't"), ts = ct(sc, 'scratch');
  if (t < tH) { drawClock2(Math.floor(t * 4) % 2 == 0); cat.g.visible = false;
    setCam(V(-0.2, 2.9, lerp(-1.85, -2.1, seg(t, 0, tH))), V(-0.2, 2.88, -3.97), 50); return; }
  OV.sparkle = t - tH;
  const a = seg(t, tw - 0.3, tw + 0.5); const from = V(2.6, 0, FZ + 0.6);
  cat.g.position.copy(vl(from, MID, eio(a))); if (a > 0 && a < 1) catWalk(t);
  cat.g.rotation.y = a < 1 ? -Math.PI / 2 : face(MID, V(LAX, 0, FZ)); cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  if (t > ts) { const k = eout(seg(t, ts, ts + 0.25)); hunt(); cat.body.scale.set(0.95 + 0.12 * k, 1.15 - 0.22 * k, 1 + 0.1 * k); cat.head.position.y = 0.74 - 0.12 * k;
    cat.g.rotation.z = Math.sin(t * 28) * 0.05 * k; cat.tail.rotation.y = Math.sin(t * 12) * 0.6; OV.want = t - ts; }
  const k = eio(seg(t, tH, D));
  setCam(vl(V(1.0, 1.5, 2.6), V(1.0, 1.2, 1.9), k), V(1.0, 0.5, -1.0), 50);
});
// 1 So you scratch the arm.
S.push((t, D, sc) => {
  const ts = ct(sc, 'scratch') - 0.1, w = seg(t, 0, ts);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < ts) { cat.g.position.copy(vl(MID, AT_L, eio(w))); catWalk(t); cat.g.rotation.y = face(MID, AT_L); hunt(); }
  else { const r = eout(seg(t, ts, ts + 0.2)); cat.g.position.copy(AT_L); cat.g.rotation.set(0.22 * r, Math.PI, 0); claw(t, r); happyEyes();
    marks(scrL, seg(t, ts + 0.1, ts + 1.0)); OV.scritch = t - ts; OV.fluff = { p: V(LAX, 0.45, FZ + 0.05), t: t - ts }; }
  setCam(vl(V(1.6, 1.3, 1.3), CAM_L[0], eio(seg(t, 0, D))), CAM_L[1], 50);
});
// 2 And he f***ing gets a scratching post! Right next to it!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, tp = ct(sc, 'post!') - 0.15, tr = ct(sc, 'Right');
  marks(scrL, 1); hb.g.visible = true; post.visible = true;
  const hp = vl(V(-0.75, 0, 0.7), V(-0.75, 0, -0.15), eio(seg(t, 0, tm))); stand(hp, Math.PI / 2 - 0.3); if (t < tm) walk(t);
  // post comes down from his hands onto the floor
  const d = eio(seg(t, tm, tp)); post.position.copy(POST); post.position.y = lerp(0.9, 0, d) + (t < tm ? 10 : 0);
  if (t > tp && t < tp + 0.2) post.scale.set(1.08, 0.92, 1.08); else post.scale.set(1, 1, 1);
  hb.arms.forEach((a, i) => a.rotation.set(lerp(-1.0, -0.5, d) * (t > tm - 0.3 ? 1 : 0) - 0.1, 0, (i ? -1 : 1) * 0.15));
  hb.top.rotation.x = 0.35 * Math.sin(d * Math.PI);
  if (t > tp) { annoyed(); OV.thunk = t - tp; }
  if (t > tr) { smugH(); hb.arms[0].rotation.set(-1.3, 0, -0.3); hb.arms[1].rotation.set(-0.1, 0, 0.1); OV.arrow = t - tr; }
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tm + 0.2) { cat.g.position.copy(AT_L); cat.g.rotation.set(0.22, Math.PI, 0); claw(t); happyEyes(); }
  else { const k = eout(seg(t, tm + 0.2, tm + 0.5)); cat.g.position.copy(vl(AT_L, AT_L.clone().add(V(0.1, 0, 0.12)), k)); cat.g.rotation.set(0.22 * (1 - k), Math.PI - 0.8 * k, 0); shock(t, tm + 0.2); OV.shock = t - tm - 0.2; }
  setCam(vl(V(1.25, 1.45, 2.1), V(1.15, 1.4, 1.9), eio(seg(t, 0, D))), V(-0.3, 0.75, -0.45), 52, t > tp && t < tp + 0.2 ? 0.03 : 0);
});
// 3 So you scratch right next to the post.
S.push((t, D, sc) => {
  const ts = ct(sc, 'scratch') - 0.1, tpo = ct(sc, 'post.');
  marks(scrL, 1); post.visible = true; hb.g.visible = true; stand(V(-0.75, 0, -0.15), Math.PI / 2 - 0.3); smugH();
  const start = AT_L.clone().add(V(0.1, 0, 0.12));
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < ts) { cat.g.position.copy(vl(start, AT_L, eio(seg(t, 0, ts)))); cat.g.rotation.set(0, Math.PI, 0); smug(); }
  else { const r = eout(seg(t, ts, ts + 0.2)); cat.g.position.copy(AT_L); cat.g.rotation.set(0.22 * r, Math.PI, 0); claw(t, r); smug(); OV.scritch = t - ts; OV.fluff = { p: V(LAX, 0.45, FZ + 0.05), t: t - ts }; cat.head.rotation.set(0, -0.5 * r, 0); }
  if (t > tpo) { hb.mouth.scale.set(1.2, 2.5, 1); hb.eyes.forEach(e => e.scale.setScalar(1.4)); hb.arms.forEach((a, i) => a.rotation.set(-0.6, 0, (i ? -1 : 1) * 0.7)); OV.what = t - tpo; }
  setCam(vl(V(1.75, 1.3, 0.95), V(1.65, 1.25, 0.75), eio(seg(t, 0, D))), V(-0.25, 0.6, -0.55), 52);
});
// 4 And he f***ing wraps it in tape! Sticky tape!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, tS = ct(sc, 'Sticky') - 0.1;
  marks(scrL, 1); post.visible = true; hb.g.visible = true;
  stand(V(-0.5, 0, -1.15), Math.PI / 2 + 0.25); annoyed();
  const w = seg(t, tm - 0.1, tS - 0.15);
  tape.visible = w > 0; tape.scale.set(1, Math.max(0.01, eio(w)), 1);
  hb.top.rotation.x = 0.4 * Math.min(1, w * 4);
  if (w > 0 && w < 1) { hb.arms.forEach((a, i) => a.rotation.set(-1.2 + Math.sin(t * 16 + i * Math.PI) * 0.5, 0, (i ? -1 : 1) * (0.3 + Math.cos(t * 16 + i * Math.PI) * 0.3))); OV.rip = t - tm; }
  if (w >= 1) { smugH(); hb.top.rotation.x = 0; }
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  const side = AT_L.clone().add(V(0.32, 0, 0.2));
  if (t < tS) { cat.g.position.copy(side); cat.g.rotation.set(0, face(side, V(LAX, 0, FZ)), 0); if (t > tm) { shock(t, tm); OV.shock = t - tm; } else smug(); }
  else { const j = seg(t, tS, tS + 0.25), pull = seg(t, tS + 0.45, D);
    const p = vl(side, AT_L, eout(j)); p.add(V(0, 0, 0.28 * eout(pull))); cat.g.position.copy(p);
    cat.g.rotation.set(0.22 * eout(j) * (1 - 0.35 * pull), Math.PI, 0); cat.pawPivot.rotation.x = -1.9 + 0.3 * pull; hunt();
    if (pull > 0) { stretch(pawW(), V(LAX + 0.03, 0.47, FZ + 0.02)); angry(1); cat.g.rotation.z = Math.sin(t * 30) * 0.06; OV.stuck = t - tS - 0.45; } }
  setCam(vl(V(1.75, 1.25, 0.9), V(1.65, 1.2, 0.75), eio(seg(t, 0, D))), V(-0.1, 0.6, -0.75), 52);
});
// 5 So you scratch the other arm.
S.push((t, D, sc) => {
  const ts = ct(sc, 'scratch') - 0.1, to = ct(sc, 'other');
  marks(scrL, 1); post.visible = true; tape.visible = true;
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  const A = AT_L.clone().add(V(0.1, 0, 0.3));
  if (t < to) { const p = vl(A, AT_R, eio(seg(t, 0.05, to))); cat.g.position.copy(p); catWalk(t, 1.3); cat.g.rotation.set(0, Math.PI / 2, 0); angry(1); }
  else { const r = eout(seg(t, to, to + 0.2)); cat.g.position.copy(AT_R); cat.g.rotation.set(0.22 * r, Math.PI, 0); claw(t, r); happyEyes(); marks(scrR, seg(t, to + 0.1, to + 0.9)); OV.scritch = t - to; OV.fluff = { p: V(RAX, 0.45, FZ + 0.05), t: t - to }; }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(1.4, 1.2, 1.3), V(0.6, 0.95, 0.25), k), vl(V(0.6, 0.45, -0.6), V(1.95, 0.42, -0.6), k), 52);
});
// 6 And he f***ing sprays it! With lemon!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, tw = ct(sc, 'With');
  marks(scrL, 1); marks(scrR, 1); post.visible = true; tape.visible = true;
  hb.g.visible = true; bottle.visible = true; stand(vl(V(3.3, 0, -0.1), V(2.55, 0, -0.45), eio(seg(t, 0, tm - 0.1))), -Math.PI / 2 + 0.25); if (t < tm - 0.1) walk(t); annoyed();
  hb.arms[0].rotation.set(lerp(-0.3, -1.45, eio(seg(t, tm - 0.3, tm))), 0, 0.15);
  if (t > tm && t < tw + 0.6) { OV.mist = { from: W_(handR).add(V(-0.15, 0.05, 0)), to: V(RAX, 0.5, FZ + 0.1), t: t - tm }; OV.psst = t - tm; }
  if (t > tw) smugH();
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tw) { cat.g.position.copy(AT_R); cat.g.rotation.set(0.22, Math.PI, 0); claw(t); if (t > tm + 0.2) { cat.eyes.forEach(e => e.scale.set(1, 0.3, 1)); cat.g.rotation.z = Math.sin(t * 25) * 0.04; } else happyEyes(); }
  else { const k = eout(seg(t, tw, tw + 0.3)); const p = vl(AT_R, AT_R.clone().add(V(-0.35, 0, 0.45)), k); p.y = Math.sin(k * Math.PI) * 0.35; cat.g.position.copy(p);
    cat.g.rotation.set(0.22 * (1 - k) + 0.3 * Math.sin(k * Math.PI), Math.PI - 0.5 * k, 0); cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = 0; }); catMouth.visible = true; catMouth.scale.set(1.3, 1.5, 0.4);
    OV.achoo = t - tw; OV.lemon = t - tw; }
  setCam(vl(V(0.25, 1.45, 1.35), V(0.3, 1.4, 1.15), eio(seg(t, 0, D))), V(2.05, 0.65, -0.5), 54);
});
// 7 He buys you a 300 dollar cat tree.
S.push((t, D, sc) => {
  const t3 = ct(sc, '300') - 0.1;
  marks(scrL, 1); marks(scrR, 1); post.visible = true; tape.visible = true;
  tree.visible = true; box.visible = true; const g = Math.min(1, back(seg(t, 0.1, 0.45))); tree.scale.set(1, Math.max(0.01, g), 1);
  hb.g.visible = true; stand(V(3.3, 0, -0.75), -0.8); smugH();
  hb.arms[0].rotation.set(-0.2, 0, -1.2 * eout(seg(t, 0.3, 0.6)) + 0.1); hb.arms[1].rotation.set(-0.1, 0, 0.1);
  if (t > t3) OV.price = t - t3;
  const p = AT_R.clone().add(V(-0.35, 0, 0.45)); cat.g.position.copy(p); cat.g.rotation.set(0, face(p, TREE), 0); cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  cat.eyes.forEach(e => e.scale.setScalar(1.3));
  const k = eio(seg(t, 0, D));
  setCam(vl(V(1.3, 1.7, 2.9), V(1.4, 1.6, 2.6), k), V(2.45, 0.8, -0.7), 54);
});
// 8 You sniff it... and scratch the box.
S.push((t, D, sc) => {
  const ta = ct(sc, 'and') - 0.15, tb = ct(sc, 'box.');
  marks(scrL, 1); marks(scrR, 1); post.visible = true; tape.visible = true; tree.visible = true; box.visible = true;
  hb.g.visible = true; stand(V(3.3, 0, -0.75), -0.8); smugH();
  cat.tail.rotation.y = Math.sin(t * 5) * 0.4;
  const A = AT_R.clone().add(V(-0.35, 0, 0.45)), SN = TREE.clone().add(V(-0.25, 0, 0.55));
  const IN = BOXP.clone().add(V(0, 0.02, 0));
  if (t < ta) { const w = seg(t, 0, 0.5); cat.g.position.copy(vl(A, SN, eio(w))); if (w < 1) catWalk(t); cat.g.rotation.set(0.25 * (w >= 1 ? 1 : 0), face(A, TREE), 0);
    if (w >= 1) { OV.sniff = t - 0.5; cat.head.rotation.set(0.2, 0, Math.sin(t * 12) * 0.08); } }
  else { const j = seg(t, ta, ta + 0.4);
    if (j < 1) { hop(SN, IN, j, 0.5); cat.g.rotation.set(0, face(SN, IN), 0); hunt(); }
    else { cat.g.position.copy(IN); const r = eout(seg(t, ta + 0.4, ta + 0.6)); cat.g.rotation.set(0.22 * r, Math.PI - 0.3, 0); claw(t, r); happyEyes(); box.rotation.z = Math.sin(t * 30) * 0.015;
      OV.scritch = t - ta - 0.4; OV.bits = { p: BOXP.clone().add(V(0, 0.42, -0.2)), t: t - ta - 0.4 }; } }
  if (t > tb) { hb.mouth.scale.set(1.2, 2.5, 1); hb.eyes.forEach(e => e.scale.setScalar(1.4)); hb.arms[0].rotation.set(-2.4, 0, 0.4); hb.head.rotation.x = 0.3; OV.why = t - tb; }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(1.2, 1.6, 2.7), V(1.3, 1.45, 2.4), k), vl(V(2.4, 0.7, -0.7), V(2.4, 0.55, -0.2), k), 54);
});
// 9 You won't stop till you scratch his couch. (in the box, eyes on the couch again -> loops to the top)
S.push((t, D, sc) => {
  const th = ct(sc, 'his');
  marks(scrL, 1); marks(scrR, 1); post.visible = true; tape.visible = true; tree.visible = true; box.visible = true;
  hb.g.visible = true; stand(V(3.3, 0, -0.75), -0.8); annoyed();
  const IN = BOXP.clone().add(V(0, 0.12, 0)); cat.g.position.copy(IN);
  cat.g.rotation.set(0, face(IN, V(LAX, 0, FZ)), 0); hunt(); cat.tail.rotation.y = Math.sin(t * 8) * 0.5;
  if (t > th - 0.2) { const k = eout(seg(t, th - 0.2, th + 0.1)); cat.body.scale.set(0.95 + 0.12 * k, 1.15 - 0.22 * k, 1 + 0.1 * k); cat.head.position.y = 0.74 - 0.12 * k; cat.g.rotation.z = Math.sin(t * 28) * 0.05 * k; OV.want = t - th; }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(2.9, 0.9, 1.4), V(2.6, 1.3, 2.3), k), vl(V(2.0, 0.45, 0.1), V(1.2, 0.5, -0.8), k), lerp(48, 56, k));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
function star(ctx, x, y, r, a) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = '#fff6a0'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.3 : r, an = i * Math.PI / 4; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.fill(); ctx.restore(); }
function lemon(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.3); ctx.fillStyle = '#ffe14a'; ctx.strokeStyle = '#111'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.ellipse(0, 0, 85, 60, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(88, 0, 16, 12, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4caf50'; ctx.beginPath(); ctx.ellipse(-70, -55, 30, 14, -0.6, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '2 P.M. VS HIS NEW COUCH'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const clampX = x => Math.min(740, Math.max(230, x)), clampY = y => Math.max(300, y);
  if (OV.sparkle !== undefined) { const [x, y] = toScreen(V(CX, 0.75, CZ)); for (let i = 0; i < 6; i++) { const p = (OV.sparkle * 0.9 + i / 6) % 1; star(ctx, x + Math.cos(i * 2.4) * 280, y + Math.sin(i * 2.4) * 120, 24 + 14 * Math.sin(p * Math.PI), Math.sin(p * Math.PI)); }
    pop2d(ctx, 'NEW!', clampX(x - 120), 720, 110, -0.1, back(Math.min(1, OV.sparkle / 0.15)), '#ffd400'); }
  if (OV.want !== undefined && OV.want > 0.1) { const [x, y] = headXY(); pop2d(ctx, 'scratch?', clampX(x), clampY(y - 250), 85, -0.1, back(Math.min(1, (OV.want - 0.1) / 0.12)), '#ffd400'); }
  if (OV.scritch !== undefined && OV.scritch > 0) { const [x, y] = headXY(); const n = Math.floor(OV.scritch * 8) % 2; pop2d(ctx, 'scritch', clampX(x + (n ? 80 : -80)), clampY(y - 200 - n * 30), 80, n ? 0.1 : -0.1, 1, '#ffffff'); }
  for (const key of ['fluff', 'bits']) if (OV[key] && OV[key].t > 0) { const [x, y] = toScreen(OV[key].p);
    for (let i = 0; i < 8; i++) { const p = (OV[key].t * 1.4 + i / 8) % 1; ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); ctx.fillStyle = key == 'fluff' ? '#ffe9b0' : '#c8955a'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3;
      ctx.translate(x + Math.cos(i * 2.1) * (30 + p * 150), y - 20 - p * 160 + p * p * 220); ctx.rotate(p * 6 + i); ctx.beginPath(); key == 'fluff' ? ctx.arc(0, 0, 12, 0, 7) : ctx.rect(-12, -8, 24, 16); ctx.fill(); ctx.stroke(); ctx.restore(); } }
  if (OV.thunk !== undefined && OV.thunk < 0.9) { const [x, y] = toScreen(POST.clone().add(V(0, 0.9, 0))); pop2d(ctx, 'THUNK', clampX(x + 40), clampY(y - 120), 110, -0.08, back(Math.min(1, OV.thunk / 0.12)), '#ffd400'); }
  if (OV.arrow !== undefined) { const [x, y] = toScreen(POST.clone().add(V(0, 0.95, 0))); const s = back(Math.min(1, OV.arrow / 0.15)), bob = Math.sin(t * 10) * 12;
    ctx.save(); ctx.translate(clampX(x), clampY(y - 110 + bob)); ctx.scale(s, s); ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(-35, -120); ctx.lineTo(35, -120); ctx.lineTo(35, -40); ctx.lineTo(70, -40); ctx.lineTo(0, 30); ctx.lineTo(-70, -40); ctx.lineTo(-35, -40); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    pop2d(ctx, 'USE THIS', clampX(x), clampY(y - 270 + bob), 80, 0, s, '#ffffff'); }
  if (OV.what !== undefined && OV.what > 0) { const [x, y] = humXY(); pop2d(ctx, '?!', clampX(x), clampY(y - 190), 130, 0.08, back(Math.min(1, OV.what / 0.12)), '#ffd400'); }
  if (OV.rip !== undefined && OV.rip > 0) { const [x, y] = toScreen(V(LAX, 0.8, FZ)); const n = Math.floor(OV.rip * 4) % 2; pop2d(ctx, n ? 'rrrip' : 'skrrt', clampX(x + (n ? 60 : -40)), clampY(y - 150 - n * 30), 85, n ? 0.1 : -0.1, 1, '#fff6c0'); }
  if (OV.stuck !== undefined && OV.stuck > 0) { const [x, y] = headXY(); pop2d(ctx, 'STUCK', clampX(x - 20 + Math.sin(t * 40) * 6), clampY(y - 210), 115, -0.08, back(Math.min(1, OV.stuck / 0.12)), '#ffd400'); }
  if (OV.mist) { const [x0, y0] = toScreen(OV.mist.from), [x1, y1] = toScreen(OV.mist.to);
    for (let i = 0; i < 18; i++) { const p = (OV.mist.t * 2.2 + i / 18) % 1; const x = lerp(x0, x1, p) + Math.sin(i * 7.1) * 50 * p, y = lerp(y0, y1, p) + Math.cos(i * 5.3) * 40 * p;
      ctx.save(); ctx.globalAlpha = 0.65 * (1 - p * 0.6); ctx.fillStyle = '#e8ffd0'; ctx.beginPath(); ctx.arc(x, y, 8 + p * 16, 0, 7); ctx.fill(); ctx.restore(); } }
  if (OV.psst !== undefined && OV.psst < 1.2) { const [x, y] = humXY(); const n = Math.floor(OV.psst * 5) % 2; pop2d(ctx, 'psst psst', clampX(x - 40), clampY(y - 200 - n * 15), 80, -0.06, 1, '#ffffff'); }
  if (OV.lemon !== undefined) { lemon(ctx, 300, 560, back(Math.min(1, OV.lemon / 0.15)) * 0.9); }
  if (OV.achoo !== undefined && OV.achoo > 0.1) { const [x, y] = headXY(); pop2d(ctx, 'ACHOO!', clampX(x + 20), clampY(y - 220), 125, -0.08, back(Math.min(1, (OV.achoo - 0.1) / 0.12)), '#ffffff'); }
  if (OV.price !== undefined) { const [x, y] = toScreen(TREE.clone().add(V(0, 1.75, 0))); const s = back(Math.min(1, OV.price / 0.15));
    ctx.save(); ctx.translate(clampX(x - 40), clampY(y - 120)); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-170, -70); ctx.lineTo(110, -70); ctx.lineTo(170, 0); ctx.lineTo(110, 70); ctx.lineTo(-170, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(115, 0, 14, 0, 7); ctx.fill(); ctx.font = '700 110px Pop'; ctx.fillText('$300', -30, 38); ctx.restore(); }
  if (OV.sniff !== undefined && OV.sniff > 0) { const [x, y] = headXY(); const n = Math.floor(OV.sniff * 4) % 2; pop2d(ctx, 'sniff', clampX(x - 150 + n * 40), clampY(y - 170 - n * 40), 75, -0.1, 1, '#ffffff'); }
  if (OV.why !== undefined && OV.why > 0) { const [x, y] = humXY(); pop2d(ctx, 'WHY', clampX(x), clampY(y - 190), 110, 0.08, back(Math.min(1, OV.why / 0.12)), '#ffffff'); }
  if (OV.shock !== undefined && OV.shock > 0) { const [x, y] = headXY(); pop2d(ctx, '!', clampX(x + 90), clampY(y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
  ctx.restore();
};
