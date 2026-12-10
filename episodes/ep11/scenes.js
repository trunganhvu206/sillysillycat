// EP11 — Fresh water (Dale-style arms race: the cat wants fresh water, he keeps blocking every source)

// ---------- morning look, clock 6:00 AM, lamp on
function drawClock6() { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText('6:00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('AM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Cy = (rt, rb, h, s = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const waterM = M(0x6fc3ff, { roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.85 });
const white = M(0xf7f7f7, { roughness: 0.25 }), chrome = M(0xd8dde3, { metalness: 0.9, roughness: 0.2 });

// ---------- the water bowl (on the rug)
const BOWL0 = V(0.72, 0.02, 0.15);
const bowl = new THREE.Group(); scene.add(bowl);
{ const bm = M(0x3fa7a0, { roughness: 0.35 }); const o = mesh(Cy(0.14, 0.11, 0.08, 32, true), bm, 0, 0.04, 0, bowl); o.material.side = THREE.DoubleSide;
  mesh(new THREE.CircleGeometry(0.11, 24), bm, 0, 0.003, 0, bowl).rotation.x = -Math.PI / 2;
  mesh(new THREE.TorusGeometry(0.14, 0.012, 8, 32), bm, 0, 0.08, 0, bowl).rotation.x = Math.PI / 2; }
const bowlWater = mesh(new THREE.CircleGeometry(0.125, 24), waterM, 0, 0.06, 0, bowl); bowlWater.rotation.x = -Math.PI / 2; bowlWater.castShadow = false;
const specks = new THREE.Group(); bowl.add(specks);   // old water: a hair + crumbs floating
mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.12, 4), M(0x2a1c10), 0.02, 0.062, 0.01, specks).rotation.set(Math.PI / 2, 0, 0.7);
for (const [x, z] of [[-0.05, 0.04], [0.06, -0.05], [-0.02, -0.06]]) mesh(B(0.014, 0.006, 0.014), M(0x5a4a30), x, 0.062, z, specks);
const spill = mesh(new THREE.CircleGeometry(0.3, 32), M(0x6fc3ff, { roughness: 0.05, transparent: true, opacity: 0.7 }), 0, 0.022, 0); spill.rotation.x = -Math.PI / 2; spill.castShadow = false;
const SPILL_AT = V(0.42, 0.022, 0.22);

// ---------- jug he refills it with
const jug = new THREE.Group(); scene.add(jug);
{ const jm = M(0xbfe6ff, { roughness: 0.1, transparent: true, opacity: 0.6 }); const b = mesh(Cy(0.07, 0.08, 0.24, 24, true), jm, 0, 0.12, 0, jug); b.material.side = THREE.DoubleSide;
  mesh(Cy(0.065, 0.075, 0.16), waterM, 0, 0.08, 0, jug);
  mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 16, Math.PI), jm, -0.085, 0.13, 0, jug).rotation.z = Math.PI / 2; }
const stream = mesh(Cy(0.012, 0.012, 1, 8), waterM, 0, 0, 0); stream.castShadow = false;
function streamBetween(a, b) { stream.visible = true; const m = a.clone().add(b).multiplyScalar(0.5); stream.position.copy(m); const d = b.clone().sub(a); stream.scale.set(1, d.length(), 1); stream.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }

// ---------- his glass on the table + coaster
const GLASS = V(0.97, TABLE_Y, -3.0);
const glassG = new THREE.Group(); scene.add(glassG);
{ const gm = M(0xdff4ff, { roughness: 0.05, transparent: true, opacity: 0.45 }); const g = mesh(Cy(0.055, 0.045, 0.15, 24, true), gm, 0, 0.075, 0, glassG); g.material.side = THREE.DoubleSide;
  mesh(Cy(0.05, 0.044, 0.1), waterM, 0, 0.05, 0, glassG); }
const coaster = new THREE.Group(); scene.add(coaster);
mesh(Cy(0.075, 0.075, 0.014, 28), M(0xc4935a, { roughness: 0.9 }), 0, 0, 0, coaster);
mesh(new THREE.TorusGeometry(0.055, 0.006, 6, 24), M(0x8e6235), 0, 0.008, 0, coaster).rotation.x = Math.PI / 2;
const COASTER_ON = GLASS.clone().add(V(0, 0.158, 0));

// ---------- bathroom corner: tiles, toilet, sink
const tileTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#dfe7ec'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a9b6bf'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } });
tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping; tileTex.repeat.set(3, 3);
const tileFloor = mesh(new THREE.PlaneGeometry(2.3, 1.8), new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.4 }), 3.3, 0.013, -3.1); tileFloor.rotation.x = -Math.PI / 2;
const wallTex = tileTex.clone(); wallTex.repeat.set(3, 2); wallTex.needsUpdate = true;
mesh(new THREE.PlaneGeometry(2.3, 1.5), new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.4 }), 3.3, 0.75, -3.96);
const TOI = V(2.75, 0.013, -3.35);
const toilet = new THREE.Group(); toilet.position.copy(TOI); scene.add(toilet);
mesh(Cy(0.15, 0.18, 0.34), white, 0, 0.17, 0.02, toilet);
{ const b = mesh(Cy(0.24, 0.17, 0.1, 32), white, 0, 0.39, 0.06, toilet); b.scale.set(1, 1, 1.15); }
{ const r = mesh(new THREE.TorusGeometry(0.21, 0.035, 10, 32), white, 0, 0.44, 0.06, toilet); r.rotation.x = Math.PI / 2; r.scale.set(1, 1.15, 1); }
{ const w = mesh(new THREE.CircleGeometry(0.19, 32), waterM, 0, 0.425, 0.06, toilet); w.rotation.x = -Math.PI / 2; w.scale.set(1, 1.15, 1); w.castShadow = false; }
mesh(B(0.5, 0.42, 0.2), white, 0, 0.64, -0.22, toilet);
mesh(B(0.54, 0.04, 0.24), white, 0, 0.87, -0.22, toilet);
mesh(B(0.08, 0.025, 0.03), chrome, 0.15, 0.82, -0.1, toilet);
const lid = new THREE.Group(); lid.position.set(0, 0.47, -0.13); toilet.add(lid);
{ const l = mesh(Cy(0.235, 0.235, 0.03, 32), M(0xffffff, { roughness: 0.2 }), 0, 0.015, 0.23, lid); l.scale.set(1, 1, 1.12); }
const LID_OPEN = -1.45;
const SINK = V(3.65, 0.013, -3.62);
const sink = new THREE.Group(); sink.position.copy(SINK); scene.add(sink);
mesh(B(0.75, 0.78, 0.5), M(0x8a6a4a, { roughness: 0.6 }), 0, 0.39, 0, sink);
for (const x of [-0.18, 0.18]) mesh(B(0.3, 0.6, 0.01), M(0x9c7b58), x, 0.4, 0.252, sink);
mesh(B(0.79, 0.06, 0.54), white, 0, 0.81, 0, sink);
{ const bs = mesh(Cy(0.24, 0.16, 0.16, 32, true), white, 0, 0.76, 0.03, sink); bs.material = white.clone(); bs.material.side = THREE.DoubleSide;
  mesh(new THREE.CircleGeometry(0.16, 24), M(0xe9eef1), 0, 0.685, 0.03, sink).rotation.x = -Math.PI / 2;
  mesh(new THREE.TorusGeometry(0.245, 0.02, 8, 32), white, 0, 0.845, 0.03, sink).rotation.x = Math.PI / 2; }
mesh(Cy(0.03, 0.035, 0.2), chrome, 0, 0.94, -0.2, sink);
const spout = mesh(Cy(0.022, 0.022, 0.16), chrome, 0, 1.03, -0.13, sink); spout.rotation.x = Math.PI / 2;
mesh(Cy(0.024, 0.024, 0.03), chrome, 0, 1.015, -0.055, sink);
for (const x of [-0.1, 0.1]) mesh(Cy(0.025, 0.025, 0.05), chrome, x, 0.88, -0.2, sink);
const drip = mesh(new THREE.SphereGeometry(0.018, 12, 8), waterM, 0, 0, 0); drip.scale.set(1, 1.4, 1); drip.castShadow = false;
const TAP_TIP = SINK.clone().add(V(0, 0.99, -0.055));

// ---------- the $60 fountain
const fount = new THREE.Group(); scene.add(fount);
mesh(Cy(0.17, 0.19, 0.1, 32), M(0xffffff, { roughness: 0.3 }), 0, 0.05, 0, fount);
{ const d = mesh(new THREE.SphereGeometry(0.15, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), waterM, 0, 0.1, 0, fount); d.scale.set(1, 0.35, 1); }
mesh(Cy(0.03, 0.04, 0.08), M(0x3fa7a0), 0, 0.14, 0, fount);
const jet = mesh(new THREE.SphereGeometry(0.035, 16, 10), waterM, 0, 0.2, 0, fount); jet.castShadow = false;
mesh(B(0.05, 0.015, 0.01), M(0x2ecc71, { emissive: 0x2ecc71, emissiveIntensity: 1 }), 0, 0.06, 0.185, fount);

// ---------- the human (standing, scaled down a bit)
const hb = makeHuman({ shirt: 0x3b6fb6, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
const handR = new THREE.Object3D(); handR.position.set(0, -0.64, 0.02); hb.arms[0].add(handR);
const handL = new THREE.Object3D(); handL.position.set(0, -0.64, 0.02); hb.arms[1].add(handL);
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function stand(p, ry = 0) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function bend(k) { hb.top.rotation.x = 0.85 * k; }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function walk(t, k = 1) { hb.g.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * k; hb.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 9 + i * Math.PI) * 0.4 * k); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
const tongue = mesh(new THREE.SphereGeometry(0.035, 12, 8), M(0xff7a8f), 0, -0.13, 0.27, cat.head); tongue.scale.set(1, 0.5, 1.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function deadpan() { cat.eyes.forEach(e => e.scale.set(1.1, 0.35, 1)); cat.brows.forEach((b, i) => { b.visible = true; b.rotation.z = 0; }); }
function happyEyes() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
function lap(t, k = 1) { cat.head.position.set(0, lerp(0.74, 0.6, k), lerp(0.03, 0.17, k)); cat.head.rotation.x = lerp(0, 0.75, k) + Math.sin(t * 16) * 0.06 * k; tongue.visible = k > 0.5 && Math.sin(t * 16) > 0; }
function hop(from, to, j, h = 0.35) { const p = vl(from, to, eio(j)); p.y = lerp(from.y, to.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
const CAT0 = V(0.95, 0.02, -0.22);
const CAT_T = V(1.24, TABLE_Y, -3.0);
const RIM = TOI.clone().add(V(0.2, 0.44, 0.1));
const LIDTOP = TOI.clone().add(V(0, 0.5, 0.08));
const IN_SINK = SINK.clone().add(V(0, 0.68, 0.05));

globalThis.epReset = (T) => {
  drawClock6(); cup.visible = false; human.g.visible = false; lampOn();
  hemi.intensity = 1.0; moon.intensity = 1.5;
  bowl.visible = true; bowl.position.copy(BOWL0); bowl.rotation.set(0, 0, 0); bowlWater.visible = true; bowlWater.position.y = 0.06; specks.visible = true;
  spill.visible = false; spill.position.copy(SPILL_AT); spill.scale.setScalar(1);
  jug.visible = false; jug.rotation.set(0, 0, 0); stream.visible = false;
  glassG.position.copy(GLASS); coaster.visible = false; coaster.position.copy(COASTER_ON);
  lid.rotation.set(LID_OPEN, 0, 0); drip.visible = false;
  fount.visible = false; fount.position.copy(BOWL0); jet.scale.setScalar(1);
  hb.g.visible = false; stand(V(0.4, 0, -1.4)); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => { a.rotation.set(-0.1, 0, (i ? -1 : 1) * 0.1); a.scale.set(1, 1, 1); });
  catMouth.visible = false; tongue.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CAT0); cat.g.rotation.y = face(CAT0, BOWL0);
};
function spilled() { bowl.position.copy(BOWL0).add(V(-0.12, 0.1, -0.02)); bowl.rotation.set(0, 0, 1.45); bowlWater.visible = false; specks.visible = false; spill.visible = true; }

// 0 6 a.m. Your water is 2 hours old. You want fresh water.
S.push((t, D, sc) => {
  const to = ct(sc, 'hours') + 0.25, ty = ct(sc, 'You') - 0.05, a = seg(t, 0, 0.7);
  const from = V(1.35, 0.02, -0.55); cat.g.position.copy(vl(from, CAT0, eio(a))); if (a < 1) cat.g.position.y += Math.abs(Math.sin(t * 12)) * 0.03;
  cat.g.rotation.y = face(CAT0, BOWL0); cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  if (t < to) { lap(t * 0.3, eio(seg(t, 0.7, 1.1)) * 0.75); tongue.visible = false; cat.eyes.forEach(e => e.scale.setScalar(1.2)); if (t > 1.0) { cat.head.rotation.x += Math.sin(t * 20) * 0.04; OV.sniff = t - 1.0; } }
  else { const k = eout(seg(t, to, to + 0.2)); cat.head.position.set(0, 0.74, lerp(0.1, -0.05, k)); cat.head.rotation.set(lerp(0.5, -0.35, k), 0, 0); cat.g.position.add(V(0.05, 0, 0.04).multiplyScalar(k)); shock(t, to); if (t < ty) OV.shock = t - to; }
  if (t > ty) { catMouth.visible = false; angry(0); cat.head.rotation.set(-0.15, 0.5, 0); OV.anger = { level: 0, t: t - ty }; }
  OV.stink = t;
  setCam(vl(V(1.15, 1.05, 2.0), V(1.05, 0.95, 1.7), eio(seg(t, 0, D))), V(0.82, 0.3, -0.05), 50);
});
// 1 So you knock your bowl over.
S.push((t, D, sc) => {
  const tk = ct(sc, 'knock') + 0.05, k = eout(seg(t, tk + 0.1, tk + 0.4));
  cat.g.rotation.y = face(CAT0, BOWL0); cat.tail.rotation.y = Math.sin(t * 7) * 0.5;
  if (t < tk + 0.25) { cat.pawPivot.rotation.set(-2.0 * Math.sin(seg(t, tk - 0.2, tk + 0.25) * Math.PI), 0, -0.5 * seg(t, tk - 0.2, tk + 0.25)); angry(0); cat.head.rotation.set(0.25, 0, 0); }
  if (t < tk + 0.1) { /* bowl still upright */ }
  else if (k < 1) { bowl.position.copy(BOWL0).add(V(-0.12 * k, 0.1 * Math.sin(k * Math.PI / 2), -0.02 * k)); bowl.rotation.set(0, 0, 1.45 * k); bowlWater.visible = k < 0.3; specks.visible = k < 0.3; }
  else spilled();
  if (t > tk + 0.15) { spill.visible = true; spill.scale.setScalar(Math.max(0.05, eout(seg(t, tk + 0.15, tk + 0.6)))); OV.splash = t - tk - 0.15; }
  if (t > tk + 0.5) { smug(); cat.head.rotation.set(-0.1, 0.5, 0); }
  setCam(vl(V(1.1, 1.15, 2.1), V(1.0, 1.05, 1.85), eio(seg(t, 0, D))), V(0.7, 0.3, 0.0), 50);
});
// 2 And he f***ing refills it!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05;
  hb.g.visible = true; stand(V(0.3, 0, -0.42), 0.35); bend(lerp(0.5, 1, eio(seg(t, 0, 0.3)))); hb.head.rotation.set(0.25, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1));
  hb.arms[1].rotation.set(-0.95, 0, -0.45); hb.arms[0].rotation.set(-0.2, 0, 0.2);
  cat.g.rotation.y = face(CAT0, BOWL0); cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  spill.visible = true; spill.position.copy(SPILL_AT);
  const tu = tm - 0.25;
  if (t < tu) { spilled(); smug(); cat.head.rotation.set(-0.1, 0.5, 0); }
  else { bowl.position.copy(BOWL0); bowl.rotation.set(0, 0, 0); specks.visible = true;
    const p = seg(t, tm, tm + 0.8); bowlWater.visible = p > 0.05; bowlWater.position.y = lerp(0.01, 0.06, p);
    jug.visible = true; const h = W_(handL); const top = BOWL0.clone().add(V(0.05, 0.36, 0.02)); jug.position.copy(vl(h.clone().add(V(0, -0.12, 0)), top, eio(seg(t, tu, tm))));
    jug.rotation.set(0, 0, lerp(0, 1.9, eio(seg(t, tu, tm))) * (1 - seg(t, tm + 0.9, tm + 1.2)));
    if (t > tm && t < tm + 0.9) streamBetween(jug.localToWorld(V(-0.07, 0.2, 0)), BOWL0.clone().add(V(0, 0.06, 0))); }
  if (t > tm + 0.3) { shock(t, tm + 0.3); OV.shock = t - tm - 0.3; cat.head.rotation.set(-0.3, 0.6, 0); smugH(); }
  if (t > tm + 1.25) { catMouth.visible = false; OV.shock = undefined; angry(1); OV.anger = { level: 1, t: t - tm - 1.25 }; }
  setCam(vl(V(1.25, 1.5, 2.9), V(1.15, 1.45, 2.65), eio(seg(t, 0, D))), V(0.6, 0.6, -0.2), 50);
});
// 3 So you drink from his glass.
S.push((t, D, sc) => {
  const tj = 0.05, j = seg(t, tj, tj + 0.4), td = ct(sc, 'drink');
  const FROM = V(1.55, 0.02, -2.2);
  if (j < 1) { hop(FROM, CAT_T, j, 0.55); cat.g.rotation.y = face(FROM, CAT_T); cat.g.rotation.x = lerp(-0.4, 0.2, j); cat.eyes.forEach(e => e.scale.setScalar(1.3)); }
  else { cat.g.position.copy(CAT_T); cat.g.rotation.y = -Math.PI / 2; const k = eio(seg(t, td, td + 0.25)); lap(t, k); if (k > 0.5) happyEyes(); }
  cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  setCam(vl(V(0.25, 1.55, -1.55), V(0.35, 1.5, -1.8), eio(seg(t, 0, D))), V(1.1, 1.15, -3.0), 46);
});
// 4 And he f***ing puts a coaster on it!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.3, tm + 0.05));
  hb.g.visible = true; stand(V(0.85, 0, -3.66)); bend(0.3); hb.head.rotation.set(0.35, 0, 0);
  hb.arms[0].rotation.set(lerp(-0.3, -1.45, eio(seg(t, 0, tm - 0.3))), 0, lerp(0.1, -0.35, eio(seg(t, 0, tm - 0.3)))); hb.arms[1].rotation.set(0.1, 0, -0.35);
  coaster.visible = true; const h = W_(handR); coaster.position.copy(vl(h.clone().add(V(0, -0.03, 0.03)), COASTER_ON, k)); coaster.rotation.set((1 - k) * 0.4, 0, 0);
  cat.g.position.copy(CAT_T); cat.g.rotation.y = -Math.PI / 2; cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  if (t < tm) { lap(t, 1); happyEyes(); }
  else { const r = eout(seg(t, tm, tm + 0.15)); cat.head.position.set(0, 0.76, lerp(0.17, -0.02, r)); cat.head.rotation.set(lerp(0.75, -0.3, r), 0, 0); shock(t, tm); OV.shock = t - tm; OV.tink = t - tm; annoyed(); }
  if (t > tm + 0.4) smugH();
  if (t > tm + 1.05) { catMouth.visible = false; OV.shock = undefined; angry(2); OV.anger = { level: 2, t: t - tm - 1.05 }; cat.head.rotation.set(-0.15, -0.5, 0); }
  setCam(vl(V(0.2, 1.65, -1.2), V(0.3, 1.6, -1.45), eio(seg(t, 0, D))), V(1.0, 1.3, -3.15), 50);
});
// 5 So you go for the toilet.
S.push((t, D, sc) => {
  const tg = ct(sc, 'go') - 0.1, j = seg(t, tg, tg + 0.45);
  const FROM = V(3.45, 0.013, -2.6);
  if (t < tg) { cat.g.position.copy(vl(V(3.8, 0.013, -2.2), FROM, eio(seg(t, 0, tg)))); cat.g.position.y += Math.abs(Math.sin(t * 12)) * 0.03; cat.g.rotation.y = face(FROM, RIM); cat.eyes.forEach(e => e.scale.setScalar(1.3)); }
  else if (j < 1) { hop(FROM, RIM, j, 0.4); cat.g.rotation.y = face(FROM, RIM); cat.g.rotation.x = lerp(-0.4, 0.2, j); }
  else { cat.g.position.copy(RIM); cat.g.rotation.y = -Math.PI / 2; const k = eio(seg(t, tg + 0.5, tg + 0.8)); lap(t, k); cat.head.rotation.x *= 1.1; if (k > 0.5) happyEyes(); }
  cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  setCam(vl(V(2.15, 1.3, -1.25), V(2.25, 1.25, -1.5), eio(seg(t, 0, D))), V(2.85, 0.6, -3.25), 48);
});
// 6 And he f***ing closes the lid!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, k = eio(seg(t, tm - 0.15, tm + 0.12)), j = seg(t, tm - 0.2, tm + 0.15);
  hb.g.visible = true; stand(V(3.32, 0, -2.95), -Math.PI / 2 - 0.45); hb.head.rotation.set(0.4, 0, 0); bend(lerp(0.1, 0.45, k));
  hb.arms[1].rotation.set(lerp(-2.3, -0.9, k), 0, -0.15); hb.arms[0].rotation.set(0.1, 0, 0.2);
  lid.rotation.x = lerp(LID_OPEN, 0, k);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tm - 0.2) { cat.g.position.copy(RIM); cat.g.rotation.y = -Math.PI / 2; lap(t, 1); happyEyes(); }
  else { hop(RIM, LIDTOP, j, 0.35); cat.g.rotation.y = lerp(-Math.PI / 2, -0.55, j); shock(t, tm - 0.2); OV.shock = t - tm + 0.2; cat.head.rotation.set(-0.25, -0.3, 0); }
  if (t > tm + 0.15) { OV.slam = t - tm - 0.15; smugH(); }
  if (t > tm + 1.15) { catMouth.visible = false; OV.shock = undefined; angry(3); OV.anger = { level: 3, t: t - tm - 1.15 }; cat.head.rotation.set(-0.1, -0.6, 0); }
  setCam(vl(V(1.8, 1.75, -0.55), V(1.9, 1.7, -0.8), eio(seg(t, 0, D))), V(2.95, 0.85, -3.15), 50);
});
// 7 He buys you a 60 dollar fountain.
S.push((t, D, sc) => {
  const tp = ct(sc, '60') - 0.05, a = seg(t, 0, 0.5);
  bowl.visible = false;
  hb.g.visible = true; stand(V(0.3, 0, -0.42), 0.35); bend(lerp(1, 0.75, seg(t, 0.5, 1))); hb.head.rotation.set(0.25, 0, 0);
  hb.arms.forEach((ar, i) => ar.rotation.set(lerp(-0.9, -0.5, a), 0, (i ? -1 : 1) * 0.25));
  fount.visible = true; fount.position.copy(BOWL0); fount.position.y += (1 - eout(a)) * 0.25;
  jet.scale.set(1, 1 + Math.sin(t * 22) * 0.25, 1);
  if (t > 0.7) smugH();
  cat.g.position.copy(CAT0); cat.g.rotation.y = face(CAT0, BOWL0); cat.tail.rotation.y = Math.sin(t * 3) * 0.3;
  cat.eyes.forEach(e => e.scale.setScalar(1.5)); cat.head.rotation.set(0.2, 0, Math.sin(t * 2) * 0.1);
  if (t > tp) OV.price = t - tp;
  setCam(vl(V(1.25, 1.45, 2.7), V(1.15, 1.35, 2.4), eio(seg(t, 0, D))), V(0.65, 0.5, -0.15), 50);
});
// 8 You sniff it...
S.push((t, D, sc) => {
  const tl = 1.05;
  bowl.visible = false; fount.visible = true; jet.scale.set(1, 1 + Math.sin(t * 22) * 0.25, 1);
  cat.g.position.copy(CAT0); cat.g.rotation.y = face(CAT0, BOWL0); cat.tail.rotation.y = 0;
  if (t < tl) { lap(t * 0.2, eio(seg(t, 0, 0.25)) * 0.6); tongue.visible = false; cat.head.rotation.x += Math.sin(t * 22) * 0.05; cat.eyes.forEach(e => e.scale.setScalar(1.25)); OV.sniff = t; }
  else { const k = eio(seg(t, tl, tl + 0.3)); cat.head.position.set(0, 0.74, 0.03); cat.head.rotation.set(-0.1, lerp(0, 1.1, k), 0); deadpan(); cat.g.rotation.y = face(CAT0, BOWL0) + 0.4 * k; }
  setCam(vl(V(1.05, 0.7, 1.25), V(1.0, 0.65, 1.1), eio(seg(t, 0, D))), V(0.82, 0.25, -0.05), 48);
});
// 9 And sit in the f***ing sink!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing'), j = seg(t, 0.05, 0.45);
  const FROM = V(3.85, 0.013, -2.85);
  hb.g.visible = true; stand(V(2.9, 0, -2.45), 0.55); hb.head.rotation.set(0.05, 0.4, 0);
  if (j < 1) { hop(FROM, IN_SINK, j, 0.6); cat.g.rotation.y = face(FROM, IN_SINK); cat.g.rotation.x = lerp(-0.4, 0.2, j); cat.eyes.forEach(e => e.scale.setScalar(1.3)); }
  else { cat.g.position.copy(IN_SINK); cat.g.rotation.y = -0.15; smug(); cat.head.rotation.set(-0.15, 0, 0); cat.tail.rotation.y = Math.sin(t * 4) * 0.4; }
  if (t > tm - 0.1) { const k = eio(seg(t, tm - 0.1, tm + 0.25)); hb.arms[1].rotation.set(lerp(-0.1, -2.75, k), 0, lerp(-0.1, 0.55, k)); hb.head.rotation.set(lerp(0.05, 0.3, k), 0.4, 0); hb.eyes.forEach(e => e.scale.set(1, 0.2, 1)); hb.mouth.scale.set(1.5, 2.5, 1); OV.facepalm = t - tm; }
  else { hb.eyes.forEach(e => e.scale.setScalar(1.4)); hb.mouth.scale.set(1, 3, 1); }
  setCam(vl(V(3.55, 1.6, -0.95), V(3.45, 1.55, -1.15), eio(seg(t, 0, D))), V(3.3, 0.85, -3.3), 50);
});
// 10 You want fresh water. (sitting in the sink, staring at the tap — loops back to the opening)
S.push((t, D, sc) => {
  cat.g.position.copy(IN_SINK); cat.g.rotation.y = 0.5; cat.tail.rotation.y = Math.sin(t * 3) * 0.3;
  const dp = (t % 1.1) / 1.1, dy = dp < 0.55 ? 0 : (dp - 0.55) / 0.45;
  drip.visible = true; drip.position.copy(TAP_TIP); drip.position.y -= dy * dy * 0.3; drip.scale.set(1, 1.4, 1).multiplyScalar(dp < 0.55 ? lerp(0.4, 1, dp / 0.55) : 1);
  cat.head.rotation.set(-0.75 + (dy > 0 ? dy * 0.5 : 0), 0.15, 0); cat.eyes.forEach(e => e.scale.setScalar(1.35));
  if (t > D - 0.8) { cat.head.rotation.set(-0.1, 0.1, 0); smug(); }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(4.45, 1.4, -2.2), V(4.25, 1.35, -2.5), k), V(3.6, 1.0, -3.62), lerp(48, 44, k));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '6 A.M. VS OLD WATER'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const clampX = x => Math.min(780, Math.max(140, x)), clampY = y => Math.max(300, y);
  if (OV.stink !== undefined) {   // wavy green stink lines over the old water
    const [x, y] = toScreen(bowl.localToWorld(V(0, 0.08, 0)));
    ctx.save(); ctx.strokeStyle = 'rgba(140,200,80,0.9)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const p = (OV.stink * 0.7 + i / 3) % 1; ctx.globalAlpha = Math.sin(p * Math.PI); ctx.beginPath();
      for (let s = 0; s <= 12; s++) { const yy = y - 30 - p * 140 - s * 9, xx = x + (i - 1) * 55 + Math.sin(s * 0.9 + OV.stink * 6) * 14; s ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.restore(); }
  if (OV.sniff !== undefined) { const [x, y] = headXY(); const n = Math.floor(OV.sniff * 4) % 2; pop2d(ctx, 'sniff', clampX(x + (n ? 190 : -170)), clampY(y - 170 - n * 40), 70, n ? 0.12 : -0.12, 1, '#ffffff'); }
  if (OV.splash !== undefined && OV.splash < 0.8) { const [x, y] = toScreen(SPILL_AT); pop2d(ctx, 'SPLASH', clampX(x), clampY(y - 260), 110, -0.08, back(Math.min(1, OV.splash / 0.12)), '#6fc3ff'); }
  if (OV.tink !== undefined && OV.tink < 0.8) { const [x, y] = toScreen(COASTER_ON); pop2d(ctx, 'TINK', clampX(x - 60), clampY(y - 230), 100, -0.1, back(Math.min(1, OV.tink / 0.12)), '#ffd400'); }
  if (OV.slam !== undefined && OV.slam < 0.9) { const [x, y] = toScreen(LIDTOP); pop2d(ctx, 'SLAM', clampX(x - 120), clampY(y - 330), 120, -0.1, back(Math.min(1, OV.slam / 0.12)), '#ffffff'); }
  if (OV.facepalm !== undefined && OV.facepalm > 0.15) { hb.g.updateMatrixWorld(true); const [x, y] = toScreen(hb.head.getWorldPosition(V())); pop2d(ctx, 'WHY', clampX(x), clampY(y - 190), 100, 0.08, back(Math.min(1, (OV.facepalm - 0.15) / 0.12)), '#ffffff'); }
  if (OV.price !== undefined) { const [x, y] = toScreen(fount.localToWorld(V(0, 0.2, 0))); const s = back(Math.min(1, OV.price / 0.15));
    ctx.save(); ctx.translate(clampX(x - 40), clampY(y - 300)); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(110, -70); ctx.lineTo(170, 0); ctx.lineTo(110, 70); ctx.lineTo(-150, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(115, 0, 14, 0, 7); ctx.fill(); ctx.font = '700 110px Pop'; ctx.fillText('$60', -20, 38); ctx.restore(); }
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
