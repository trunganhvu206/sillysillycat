// EP12 — Warm laundry (Dale-style arms race: the cat wants the warm laundry, he keeps taking it back)

// ---------- Sunday morning look, clock 10:00 AM, lamp on
function drawClock10() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('10:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('AM', 455, 200); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Cy = (rt, rb, h, s = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const BED_Y = 0.97;

// ---------- laundry basket (pivot on its right bottom edge so he can tip it)
const BASKET = V(0.2, 0.02, -0.7);
const basketPivot = new THREE.Group(); scene.add(basketPivot);
const basket = new THREE.Group(); basket.position.set(-0.31, 0, 0); basketPivot.add(basket);
{ const rat = M(0xc9a46a, { roughness: 0.9 }), dark = M(0x9c7a45, { roughness: 0.9 });
  mesh(B(0.6, 0.03, 0.44), rat, 0, 0.015, 0, basket);
  for (const s of [-1, 1]) { mesh(B(0.03, 0.36, 0.46), rat, 0.3 * s, 0.18, 0, basket); mesh(B(0.62, 0.36, 0.03), rat, 0, 0.18, 0.22 * s, basket); }
  for (const y of [0.09, 0.18, 0.27]) for (const s of [-1, 1]) { mesh(B(0.64, 0.02, 0.012), dark, 0, y, 0.236 * s, basket); mesh(B(0.012, 0.02, 0.48), dark, 0.316 * s, y, 0, basket); }
  for (const s of [-1, 1]) mesh(B(0.66, 0.035, 0.035), dark, 0, 0.365, 0.235 * s, basket);
  for (const s of [-1, 1]) mesh(B(0.035, 0.035, 0.5), dark, 0.32 * s, 0.365, 0, basket); }
const lumps = new THREE.Group(); basket.add(lumps);
for (const [x, y, z, c, r] of [[-0.15, 0.25, -0.08, 0xffffff, 0.16], [0.12, 0.27, 0.06, 0x56b870, 0.15], [0.0, 0.3, -0.05, 0xf2c94c, 0.14], [-0.12, 0.28, 0.1, 0x9b8fd6, 0.13], [0.16, 0.24, -0.1, 0x1c1c22, 0.13], [0.02, 0.22, 0.12, 0x5cc8ff, 0.14]]) {
  const l = mesh(new THREE.SphereGeometry(r, 16, 12), M(c, { roughness: 0.95 }), x, y, z, lumps); l.scale.set(0.95, 0.55, 0.8); }

// ---------- the shirt he folds (flat on the bed, flaps fold up)
const FOLD = V(-1.2, BED_Y, -1.3);
const shirtM = M(0x56b870, { roughness: 0.95 });
const shirt = new THREE.Group(); scene.add(shirt);
mesh(B(0.3, 0.014, 0.56), shirtM, 0, 0.007, 0, shirt);
mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 20, Math.PI), M(0x3e9456), 0, 0.012, -0.28, shirt).rotation.x = -Math.PI / 2;
const flaps = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(0.15 * s, 0.007, 0); shirt.add(p);
  mesh(B(0.24, 0.014, 0.56), shirtM, 0.12 * s, 0, 0, p);
  mesh(B(0.2, 0.014, 0.17), shirtM, 0.32 * s, 0, -0.18, p);   // sleeve
  return p; });
const burrito = new THREE.Group(); scene.add(burrito);
mesh(new THREE.CapsuleGeometry(0.17, 0.14, 8, 20), shirtM, 0, 0.25, 0, burrito);
mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 24), M(0x3e9456), 0, 0.44, 0, burrito).rotation.x = Math.PI / 2;
for (const s of [-1, 1]) { const sl = mesh(Cy(0.06, 0.07, 0.16, 12), shirtM, 0.2 * s, 0.33, 0.02, burrito); sl.rotation.z = s * 1.2; }
function burritoMode(on) { cat.g.children.forEach(c => { if (c !== cat.head) c.visible = !on; }); }

// ---------- folded pile + lint roller
const PILE = V(-1.25, BED_Y, -2.05);
const pile = new THREE.Group(); pile.position.copy(PILE); scene.add(pile);
[[0xffffff, 0.01, 0.0], [0x9b8fd6, -0.015, 0.01], [0xf2c94c, 0.02, -0.01], [0x56b870, -0.01, 0.015]].forEach(([c, dx, dz], i) => mesh(B(0.46, 0.07, 0.36), M(c, { roughness: 0.95 }), dx, 0.035 + i * 0.07, dz, pile));
const PILE_TOP = PILE.clone().add(V(0, 0.28, 0));
const roller = new THREE.Group(); scene.add(roller);
mesh(Cy(0.045, 0.045, 0.2, 20), M(0xf4f4f4, { roughness: 0.6 }), 0, 0, 0, roller).rotation.x = Math.PI / 2;
const rollerFur = mesh(Cy(0.047, 0.047, 0.16, 20), M(0xF2994A, { roughness: 1 }), 0, 0, 0, roller); rollerFur.rotation.x = Math.PI / 2;
{ const h = mesh(Cy(0.012, 0.012, 0.22, 8), M(0x555555), 0.12, 0.06, 0, roller); h.rotation.z = -1.1; mesh(Cy(0.022, 0.022, 0.1, 10), M(0xe74c3c), 0.24, 0.12, 0, roller).rotation.z = -1.1; }

// ---------- his black pants for tomorrow + orange fur
const PANTS = V(-1.55, BED_Y, -1.35);
const pantsM = M(0x1c1c22, { roughness: 0.8 });
const pants = new THREE.Group(); pants.position.copy(PANTS); scene.add(pants);
for (const s of [-1, 1]) mesh(B(0.17, 0.025, 0.62), pantsM, 0.095 * s, 0.013, 0.05, pants);
mesh(B(0.38, 0.03, 0.12), pantsM, 0, 0.016, -0.3, pants);
mesh(B(0.04, 0.032, 0.04), M(0xbfbfbf, { metalness: 0.8, roughness: 0.3 }), 0, 0.03, -0.3, pants);
const fur = new THREE.Group(); pants.add(fur); const furM = M(0xF2994A, { roughness: 1 });
for (let i = 0; i < 70; i++) { const a = (i * 137.5) % 360, r = ((i * 0.618) % 1); const f = mesh(B(0.05, 0.006, 0.012), furM, Math.cos(a) * 0.17 * r * 1.2, 0.03, -0.33 + ((i * 0.381) % 1) * 0.7, fur); f.rotation.y = a; f.castShadow = false; }

// ---------- the human (standing, scaled down a bit)
const hb = makeHuman({ shirt: 0x3b6fb6, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
const handR = new THREE.Object3D(); handR.position.set(0, -0.64, 0.02); hb.arms[0].add(handR);
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function stand(p, ry = 0) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function bend(k) { hb.top.rotation.x = 0.85 * k; }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function walk(t, k = 1) { hb.g.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * k; hb.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 9 + i * Math.PI) * 0.4 * k); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function happyEyes() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
function hop(from, to, j, h = 0.35) { const p = vl(from, to, eio(j)); p.y = lerp(from.y, to.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
const CAT0 = V(0.72, 0.02, -0.45);
const IN_BASKET = V(-0.31, 0.06, 0);           // basket-pivot local
const CAT_OUT = V(1.1, 0.02, -0.5);
const LIE = 1.35, LIE_UP = 0.15;                // lying on its side on the pants

globalThis.epReset = (T) => {
  drawClock10(); cup.visible = false; human.g.visible = false; lampOn();
  hemi.intensity = 1.05; moon.intensity = 1.6;
  basketPivot.visible = true; basketPivot.position.copy(BASKET).add(V(0.31, 0, 0)); basketPivot.rotation.set(0, 0, 0); lumps.visible = true;
  shirt.visible = false; shirt.position.copy(FOLD); flaps.forEach(f => { f.visible = true; f.rotation.set(0, 0, 0); }); burrito.visible = false; burrito.position.copy(FOLD);
  pile.visible = false; roller.visible = false; rollerFur.visible = false;
  pants.visible = false; fur.visible = true; fur.children.forEach(f => f.visible = false); pantsM.color.setHex(0x1c1c22);
  hb.g.visible = false; stand(V(0.4, 0, -1.4)); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => { a.rotation.set(-0.1, 0, (i ? -1 : 1) * 0.1); a.scale.set(1, 1, 1); });
  catMouth.visible = false; burritoMode(false);
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CAT0); cat.g.rotation.y = face(CAT0, BASKET);
};
function inBasketWorld() { basketPivot.updateMatrixWorld(true); return basketPivot.localToWorld(IN_BASKET.clone()); }
function lieOnPants(t, roll = 0) { cat.g.position.copy(PANTS).add(V(0.02, 0.02, 0.08)); cat.g.rotation.set(0, 0.35, roll); cat.body.scale.set(1.08, 1.0, 1); cat.head.position.y = 0.66; cat.head.rotation.set(0.15, 0, -roll * 0.6); }

// 0 10 a.m. Fresh warm laundry. He won't let you near it.
S.push((t, D, sc) => {
  const tf = ct(sc, 'Fresh'), th = ct(sc, "won't") - 0.3, a = seg(t, 0, 0.9);
  const from = V(1.3, 0.02, -0.1); cat.g.position.copy(vl(from, CAT0, eio(a))); if (a < 1) cat.g.position.y += Math.abs(Math.sin(t * 12)) * 0.03;
  cat.g.rotation.y = face(CAT0, BASKET); cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  OV.warm = t;
  if (t > tf && t < th + 0.35) { cat.eyes.forEach(e => e.scale.setScalar(1.45)); cat.head.rotation.set(0.1, 0, Math.sin(t * 3) * 0.12); OV.hearts = t - tf; }
  if (t > th) { hb.g.visible = true; const k = eout(seg(t, th, th + 0.3)); stand(V(0.15, 0, lerp(-1.9, -1.3, k)), 0.35); walk(t, 1 - k); annoyed();
    hb.arms[0].rotation.set(lerp(-0.1, -1.7, k), 0, 0.2 + Math.sin(t * 16) * 0.35 * k); hb.head.rotation.set(0.25, Math.sin(t * 9) * 0.25 * k, 0); }
  if (t > th + 0.35) { shock(t, th + 0.35); OV.shock = t - th - 0.35; cat.head.rotation.set(-0.3, 0, 0); }
  if (t > th + 1.0) { catMouth.visible = false; OV.shock = undefined; angry(0); OV.anger = { level: 0, t: t - th - 1.0 }; }
  setCam(vl(V(-1.1, 1.4, 0.95), V(-0.95, 1.35, 0.8), eio(seg(t, 0, D))), V(0.45, 0.95, -0.7), 54);
});
// 1 So you jump in the basket.
S.push((t, D, sc) => {
  const tj = ct(sc, 'jump') - 0.05, j = seg(t, tj, tj + 0.4);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5; if (t < ct(sc, 'jump')) OV.warm = t;
  const IB = inBasketWorld();
  if (t < tj) { cat.g.position.copy(CAT0); cat.g.rotation.y = face(CAT0, BASKET); angry(0); cat.body.scale.set(0.95, 1.05, 1.05); }
  else if (j < 1) { hop(CAT0, IB, j, 0.45); cat.g.rotation.y = face(CAT0, BASKET); cat.g.rotation.x = lerp(-0.4, 0.2, j); cat.eyes.forEach(e => e.scale.setScalar(1.3)); }
  else { const s = eout(seg(t, tj + 0.4, tj + 0.7)); cat.g.position.copy(IB); cat.g.position.y -= 0.04 * s; cat.g.rotation.y = 0.3; happyEyes(); cat.head.rotation.set(0, 0, Math.sin(t * 2.5) * 0.15); OV.floof = t - tj - 0.4; OV.hearts = t - tj; }
  setCam(vl(V(-0.9, 1.35, 0.85), V(-0.75, 1.25, 0.7), eio(seg(t, 0, D))), V(0.35, 0.55, -0.65), 50);
});
// 2 And he f***ing tips you out!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.25, tm + 0.15)), back_ = eio(seg(t, tm + 0.9, tm + 1.3));
  hb.g.visible = true; stand(V(0.15, 0, -1.3)); bend(lerp(0.35, 0.6, k)); hb.head.rotation.set(0.3, 0, 0); annoyed();
  hb.arms.forEach((a, i) => a.rotation.set(-1.0 - 0.2 * k, 0, (i ? -1 : 1) * 0.25));
  basketPivot.rotation.z = -1.25 * k * (1 - back_);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  const so = seg(t, tm + 0.05, tm + 0.6);
  if (so <= 0) { cat.g.position.copy(inBasketWorld()); cat.g.rotation.set(0, 0.3, -1.25 * k); if (t < tm - 0.25) happyEyes(); else cat.eyes.forEach(e => e.scale.setScalar(1.6)); }
  else { const p = vl(inBasketWorld(), CAT_OUT, eout(so)); if (so < 1) p.y += Math.sin(so * Math.PI) * 0.12; cat.g.position.copy(p);
    cat.g.rotation.set(0, lerp(0.3, -0.4, so), lerp(-1.25, -Math.PI * 2, eout(so)));
    shock(t, tm + 0.05); OV.shock = t - tm - 0.05; if (so >= 1) OV.bonk = t - tm - 0.6; }
  if (t > tm + 0.7) smugH();
  if (t > tm + 1.35) { catMouth.visible = false; OV.shock = undefined; angry(1); OV.anger = { level: 1, t: t - tm - 1.35 }; cat.g.rotation.set(0, -0.6, 0); cat.head.rotation.set(-0.15, 0, 0); }
  setCam(vl(V(0.5, 1.45, 2.6), V(0.55, 1.4, 2.35), eio(seg(t, 0, D))), V(0.55, 0.85, -0.85), 52);
});
// 3 So you lie on his shirt.
S.push((t, D, sc) => {
  const tj = ct(sc, 'lie') - 0.2, j = seg(t, tj, tj + 0.4);
  basketPivot.visible = false; shirt.visible = true;
  const FROM = V(-0.45, 0.02, -0.7);
  if (t < tj) { cat.g.position.copy(vl(V(-0.2, 0.02, -0.3), FROM, eio(seg(t, 0, tj)))); cat.g.rotation.y = face(FROM, FOLD); cat.eyes.forEach(e => e.scale.setScalar(1.3)); }
  else if (j < 1) { hop(FROM, FOLD, j, 0.45); cat.g.rotation.y = face(FROM, FOLD); cat.g.rotation.x = lerp(-0.4, 0.2, j); }
  else { const s = eout(seg(t, tj + 0.4, tj + 0.8)); cat.g.position.copy(FOLD); cat.g.rotation.y = lerp(face(FROM, FOLD), 0.25, s); cat.body.scale.set(0.95 + 0.1 * s, 1.15 - 0.12 * s, 1); cat.head.position.y = 0.74 - 0.06 * s; happyEyes(); cat.head.rotation.set(0, 0, Math.sin(t * 2) * 0.12); OV.hearts = t - tj - 0.4; }
  cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  setCam(vl(V(0.25, 1.75, 0.35), V(0.1, 1.7, 0.15), eio(seg(t, 0, D))), FOLD.clone().add(V(0.05, 0.25, 0)), 48);
});
// 4 And he f***ing folds you into it!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.15, tm + 0.3));
  shirt.visible = true;
  hb.g.visible = true; stand(V(-0.42, 0, -1.3), -Math.PI / 2); bend(lerp(0.35, 0.55, k)); hb.head.rotation.set(0.35, 0, 0);
  hb.arms.forEach((a, i) => a.rotation.set(lerp(-0.9, -1.35, k), 0, (i ? -1 : 1) * lerp(0.3, 0.05, k)));
  cat.g.position.copy(FOLD); cat.g.rotation.y = 0.25; cat.body.scale.set(1.05, 1.03, 1); cat.head.position.y = 0.68; cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  if (k < 0.92) { flaps[0].rotation.z = -1.55 * k; flaps[1].rotation.z = 1.55 * k; if (t < tm - 0.15) happyEyes(); else cat.eyes.forEach(e => e.scale.setScalar(1.5)); }
  else { flaps.forEach(f => f.visible = false); burrito.visible = true; burrito.rotation.y = 0.25; burritoMode(true); cat.head.position.y = 0.72;
    const w = Math.sin(t * 22) * 0.06 * (1 - seg(t, tm + 0.3, tm + 1.2)); burrito.rotation.z = w; cat.head.rotation.set(-0.2, 0, w);
    shock(t, tm + 0.3); OV.shock = t - tm - 0.3; OV.fold = t - tm - 0.3; }
  if (t > tm + 0.5) smugH();
  if (t > tm + 1.3) { catMouth.visible = false; OV.shock = undefined; angry(2); OV.anger = { level: 2, t: t - tm - 1.3 }; }
  setCam(vl(V(-2.0, 1.75, 0.45), V(-1.9, 1.68, 0.25), eio(seg(t, 0, D))), FOLD.clone().add(V(0.25, 0.45, 0)), 50);
});
// 5 So you sit on the folded pile.
S.push((t, D, sc) => {
  const tj = ct(sc, 'sit') - 0.15, j = seg(t, tj, tj + 0.4);
  pile.visible = true;
  const FROM = V(-1.25, BED_Y, -1.35);
  if (t < tj) { cat.g.position.copy(FROM); cat.g.rotation.y = Math.PI; angry(2); cat.body.scale.set(0.95, 1.05, 1.05); }
  else if (j < 1) { hop(FROM, PILE_TOP, j, 0.35); cat.g.rotation.y = Math.PI; cat.g.rotation.x = lerp(-0.4, 0.2, j); }
  else { const s = eout(seg(t, tj + 0.4, tj + 0.7)); cat.g.position.copy(PILE_TOP); cat.g.rotation.y = lerp(Math.PI, Math.PI * 2 + 0.35, s); smug(); cat.head.rotation.set(-0.1, 0, 0); cat.tail.rotation.y = Math.sin(t * 4) * 0.5; OV.squish = t - tj - 0.4; }
  setCam(vl(V(-0.55, 1.85, -0.25), V(-0.65, 1.8, -0.5), eio(seg(t, 0, D))), PILE.clone().add(V(0.05, 0.42, 0.1)), 48);
});
// 6 And he f***ing lint-rolls you off!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, r = eio(seg(t, tm - 0.2, tm + 0.55));
  pile.visible = true; roller.visible = true;
  const rx = lerp(-0.82, -1.62, r); roller.position.set(rx, PILE_TOP.y + 0.05, PILE.z); roller.rotation.set(0, 0, 0);
  rollerFur.visible = rx < -1.05;
  hb.g.visible = true; stand(V(-0.3, 0, -2.05), -Math.PI / 2); bend(lerp(0.15, 0.45, r)); hb.head.rotation.set(0.3, 0, 0); smugH();
  hb.arms[0].rotation.set(lerp(-1.0, -1.55, r), 0, 0.0); hb.arms[1].rotation.set(-0.2, 0, -0.15);
  const edge = PILE.x - 0.23, cx = Math.min(PILE.x, rx - 0.12), fallT = tm + 0.3;
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tm - 0.05) { cat.g.position.copy(PILE_TOP); cat.g.rotation.set(0, 0.35, 0); smug(); }
  else if (cx > edge) { cat.g.position.copy(PILE_TOP); cat.g.position.x = cx; cat.g.rotation.set(0, 0.6, 0.25); shock(t, tm); OV.shock = t - tm; }
  else { const f = seg(t, fallT, fallT + 0.35); const p = vl(V(edge, PILE_TOP.y, PILE.z), V(-1.85, BED_Y, PILE.z + 0.15), f); p.y += Math.sin(f * Math.PI) * 0.1; cat.g.position.copy(p); cat.g.rotation.set(0, 0.6, lerp(0.25, 1.6, f) * (1 - seg(t, fallT + 0.5, fallT + 0.8))); shock(t, tm); OV.shock = t - tm; }
  if (t > tm - 0.1) OV.roll = t - tm + 0.1;
  if (t > tm + 1.25) { catMouth.visible = false; OV.shock = undefined; angry(3); OV.anger = { level: 3, t: t - tm - 1.25 }; cat.g.rotation.set(0, 0.6, 0); }
  setCam(vl(V(-0.85, 1.95, 0.3), V(-0.9, 1.9, 0.1), eio(seg(t, 0, D))), V(-1.35, 1.15, -2.05), 52);
});
// 7 He takes the basket away.
S.push((t, D, sc) => {
  const k = seg(t, 0, D);
  hb.g.visible = true; const hp = vl(V(-0.35, 0, -0.95), V(1.45, 0, -0.55), k); stand(hp, Math.PI / 2 - 0.2); walk(t, 1); smugH();
  hb.arms.forEach((a, i) => a.rotation.set(-1.15, 0, (i ? -1 : 1) * 0.35));
  basketPivot.visible = true; basketPivot.position.copy(hp).add(V(0.38 + 0.31, 0.5 + hb.g.position.y, 0.08)); basketPivot.rotation.set(0, -0.2, 0);
  pile.visible = false;
  const CB = V(-1.15, BED_Y, -1.2); cat.g.position.copy(CB); cat.g.rotation.y = face(CB, hp) ; cat.tail.rotation.y = 0;
  cat.eyes.forEach(e => e.scale.set(1.3, 1.3, 1)); cat.head.rotation.set(0.1, 0, 0.2); cat.body.scale.set(0.95, 1.08, 1);
  if (t > 0.9) { cat.eyes.forEach(e => e.scale.set(1.4, 0.9, 1)); cat.head.rotation.set(0.25, 0, 0.3); }
  setCam(vl(V(-0.3, 1.7, 2.5), V(-0.1, 1.7, 2.45), eio(k)), V(-0.15, 0.9, -1.0), 54);
});
// 8 But he forgot his black pants...
S.push((t, D, sc) => {
  const tp = ct(sc, 'black') - 0.1;
  pants.visible = true;
  const CB = V(-1.05, BED_Y, -1.85); cat.g.position.copy(CB); cat.g.rotation.y = face(CB, PANTS); cat.tail.rotation.y = Math.sin(t * 3) * 0.3;
  if (t < tp) { cat.eyes.forEach(e => e.scale.set(1.3, 0.9, 1)); cat.head.rotation.set(0.25, 0, 0.2); }
  else { const k = eout(seg(t, tp, tp + 0.25)); cat.eyes.forEach(e => e.scale.setScalar(lerp(1.0, 1.7, k))); cat.head.rotation.set(lerp(0.25, -0.05, k), 0, 0); cat.body.scale.set(0.95, 1.15 + 0.05 * k, 1); OV.ooh = t - tp; }
  if (t > tp + 0.9) { cat.head.rotation.set(-0.05, -0.9 * eout(seg(t, tp + 0.9, tp + 1.1)), 0); smug(); }
  setCam(vl(V(-0.75, 1.6, 0.45), V(-0.8, 1.52, 0.25), eio(seg(t, 0, D))), V(-1.45, 1.05, -1.5), 48);
});
// 9 And now they're f***ing orange!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing'), p = seg(t, 0.15, tm + 0.6);
  pants.visible = true;
  const n = Math.floor(fur.children.length * p); fur.children.forEach((f, i) => f.visible = i < n);
  pantsM.color.setHex(0x1c1c22).lerp(new THREE.Color(0xc8742e), 0.45 * p);
  lieOnPants(t, Math.sin(t * 10) * 0.45); happyEyes(); cat.tail.rotation.y = Math.sin(t * 10) * 0.6;
  cat.g.position.x += Math.sin(t * 10) * 0.05;
  hb.g.visible = true; const HP = V(-0.45, 0, -2.35); stand(HP, face(HP, PANTS));
  if (t > tm - 0.1) { const k = eio(seg(t, tm - 0.1, tm + 0.25)); hb.arms[1].rotation.set(lerp(-0.1, -2.75, k), 0, lerp(-0.1, 0.55, k)); hb.head.rotation.set(lerp(0.05, 0.3, k), 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.2, 1)); hb.mouth.scale.set(1.5, 2.5, 1); OV.facepalm = t - tm; }
  else { hb.eyes.forEach(e => e.scale.setScalar(1.4)); hb.mouth.scale.set(1, 3, 1); }
  OV.furpop = t;
  setCam(vl(V(-1.35, 1.8, 0.8), V(-1.3, 1.75, 0.6), eio(seg(t, 0, D))), V(-1.2, 1.15, -1.6), 52);
});
// 10 You want the warm laundry. (asleep on the furry pants, warm steam again -> loops to the opening)
S.push((t, D, sc) => {
  pants.visible = true; fur.children.forEach(f => f.visible = true); pantsM.color.setHex(0x1c1c22).lerp(new THREE.Color(0xc8742e), 0.45);
  lieOnPants(t, 0); happyEyes(); cat.body.scale.set(1.1, 0.98 + Math.sin(t * 3) * 0.03, 1); cat.head.position.y = 0.62; cat.head.rotation.set(0.3, 0, 0.2); cat.tail.rotation.y = Math.sin(t * 1.5) * 0.2;
  OV.zzz = t;
  const k = eio(seg(t, 0, D));
  setCam(vl(V(-1.0, 1.75, 0.6), V(-1.1, 1.65, 0.35), k), V(-1.5, 1.05, -1.35), lerp(48, 44, k));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
function steam(ctx, x, y, tt) {   // warm wavy lines rising off fresh laundry
  ctx.save(); ctx.strokeStyle = 'rgba(255,190,110,0.9)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const p = (tt * 0.7 + i / 3) % 1; ctx.globalAlpha = Math.sin(p * Math.PI); ctx.beginPath();
    for (let s = 0; s <= 12; s++) { const yy = y - 30 - p * 150 - s * 9, xx = x + (i - 1) * 60 + Math.sin(s * 0.9 + tt * 6) * 14; s ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '10 A.M. VS WARM LAUNDRY'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const clampX = x => Math.min(780, Math.max(140, x)), clampY = y => Math.max(300, y);
  if (OV.warm !== undefined && basketPivot.visible) { basketPivot.updateMatrixWorld(true); const [x, y] = toScreen(basket.localToWorld(V(0, 0.4, 0))); steam(ctx, x, y, OV.warm); }
  if (OV.warmP !== undefined) { const [x, y] = toScreen(PANTS.clone().add(V(0, 0.45, 0))); steam(ctx, x, y, OV.warmP); }
  if (OV.floof !== undefined && OV.floof < 0.8) { const [x, y] = headXY(); pop2d(ctx, 'FLOOF', clampX(x - 60), clampY(y - 220), 105, -0.1, back(Math.min(1, OV.floof / 0.12)), '#ffffff'); }
  if (OV.bonk !== undefined && OV.bonk < 0.8) { const [x, y] = toScreen(CAT_OUT); pop2d(ctx, 'BONK', clampX(x - 80), clampY(y - 330), 110, 0.1, back(Math.min(1, OV.bonk / 0.12)), '#ffd400'); }
  if (OV.fold !== undefined && OV.fold < 0.9) { const [x, y] = toScreen(FOLD); pop2d(ctx, 'FOLD', clampX(x - 150), clampY(y - 380), 110, -0.1, back(Math.min(1, OV.fold / 0.12)), '#7ee06b'); }
  if (OV.squish !== undefined && OV.squish < 0.8) { const [x, y] = toScreen(PILE); pop2d(ctx, 'squish', clampX(x - 170), clampY(y - 520), 80, -0.12, back(Math.min(1, OV.squish / 0.12)), '#ffffff'); }
  if (OV.roll !== undefined && OV.roll < 1.0) { const [x, y] = toScreen(roller.position); const n = Math.floor(OV.roll * 5) % 2; pop2d(ctx, 'ROLL', clampX(x + (n ? 60 : -60)), clampY(y - 260 - n * 50), 100, n ? 0.1 : -0.1, 1, '#ffffff'); }
  if (OV.ooh !== undefined && OV.ooh > 0.1 && OV.ooh < 1.2) { const [x, y] = headXY(); pop2d(ctx, 'ooh', clampX(x + 60), clampY(y - 210), 95, 0.1, back(Math.min(1, (OV.ooh - 0.1) / 0.12)), '#ffd400'); }
  if (OV.facepalm !== undefined && OV.facepalm > 0.15) { hb.g.updateMatrixWorld(true); const [x, y] = toScreen(hb.head.getWorldPosition(V())); pop2d(ctx, 'WHY', clampX(x), clampY(y - 190), 100, 0.08, back(Math.min(1, (OV.facepalm - 0.15) / 0.12)), '#ffffff'); }
  if (OV.zzz !== undefined) { const [x, y] = headXY(); for (let i = 0; i < 3; i++) { const p = (OV.zzz * 0.5 + i / 3) % 1; ctx.globalAlpha = Math.sin(p * Math.PI); pop2d(ctx, 'z', clampX(x + 40 + p * 90 + i * 10), clampY(y - 120 - p * 200), 60 + i * 14, 0.1, 1, '#ffffff'); } ctx.globalAlpha = 1; }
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
