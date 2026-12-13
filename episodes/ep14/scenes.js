// EP14 — His warm spot (Dale-style arms race: the cat wants his warm spot in the bed, he keeps it)

// ---------- 11:00 PM clock
function drawClock11(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 132px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '11:00' : '11 00', 205, 120); g.font = 'bold 56px monospace'; g.fillText('PM', 452, 205); g.shadowBlur = 0; clockTex.needsUpdate = true; }

// ---------- swap the engine pillow for one we can flip
const oldPillow = scene.children.find(o => o.isMesh && Math.abs(o.position.x + 1.8) < 0.01 && Math.abs(o.position.y - 0.84) < 0.01 && Math.abs(o.position.z + 3.5) < 0.01);
const PIL0 = V(-1.8, 0.84, -3.5);
const pil = new THREE.Group(); scene.add(pil);
{ const pm = M(0xffffff, { roughness: 0.9 }); const b = mesh(new THREE.BoxGeometry(1.1, 0.14, 0.44), pm, 0, 0, 0, pil);
  for (const s of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.44, 16), pm, 0.55 * s, 0, 0, pil); c.rotation.x = Math.PI / 2; }
  const stripe = mesh(new THREE.BoxGeometry(1.12, 0.145, 0.06), M(0xb8d4ff, { roughness: 0.9 }), 0, 0, 0, pil); }

// ---------- warm glow / cold patch on the mattress
const glowTex = canvasTex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,170,60,0.85)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const coldTex = canvasTex(256, 256, (g, w, h) => { const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(120,200,255,0.9)'); gr.addColorStop(1, 'rgba(120,200,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const glow = mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false }), -1.8, 0.746, -3.0); glow.rotation.x = -Math.PI / 2; glow.castShadow = false;
const coldP = mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: coldTex, transparent: true, depthWrite: false }), -1.8, 0.747, -3.0); coldP.rotation.x = -Math.PI / 2; coldP.castShadow = false;

// ---------- floor bed (where he ends up)
const floorPil = mesh(new THREE.BoxGeometry(0.6, 0.12, 0.36), M(0xffffff, { roughness: 0.9 }), 0.3, 0.06, -1.62);
const floorBl = mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.35, 24), M(0xe0707f, { roughness: 0.85 }), 0.3, 0, 0.05); floorBl.rotation.x = Math.PI / 2; floorBl.scale.set(1, 1, 1.35);
const FLOOR_G = V(0.3, -0.62, -0.3);
const CH_F = V(0.3, 0.6, -0.92);       // his chest on the floor

// ---------- the human standing (scenes 1–2)
const hb = makeHuman({ shirt: 0x3b6fb6, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
function stand(p, ry = 0) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function walk(t, k = 1) { hb.g.position.y = Math.abs(Math.sin(t * 9)) * 0.04 * k; hb.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 9 + i * Math.PI) * 0.4 * k); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); }

// ---------- lying human helpers (engine `human`, legless)
const LIE = -Math.PI / 2 + 0.08;
function sleepy(smile = true) { human.eyes.forEach(e => e.scale.set(1, 0.15, 1)); if (smile) human.mouth.scale.set(1.6, 1, 1); }
function grumpy() { human.eyes.forEach(e => e.scale.set(1, 0.15, 1)); human.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); human.mouth.scale.set(1, 1, 1); }
function ouch() { human.eyes.forEach(e => e.scale.setScalar(1.6)); human.mouth.scale.set(1.3, 3.2, 1); human.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.17; }); }
function onFloor() { human.g.position.copy(FLOOR_G); human.top.rotation.set(LIE, 0, 0); floorPil.visible = true; floorBl.visible = true; }

// ---------- cat extras
const CS = 0.8;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function happyEyes() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function curl(k = 1) { cat.body.scale.set(0.95 + 0.25 * k, 1.15 - 0.4 * k, 1 + 0.1 * k); cat.head.position.y = 0.74 - 0.2 * k; }
function face(p, target) { return Math.atan2(target.x - p.x, target.z - p.z); }
function hop(from, to, j, h = 0.35) { const p = vl(from, to, eio(j)); p.y = lerp(from.y, to.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
const FOOT = V(-1.75, 0.97, -1.25);     // on the blanket at his feet
const SPOT = V(-1.8, 0.74, -3.0);       // his warm spot
const EDGE = V(-2.5, 0.74, -2.95);      // where he slides you
const PILC = V(-2.15, 0.98, -3.5);      // on his pillow, next to his head
const CHEST = V(-1.8, 1.24, -2.88);     // on his chest in bed

// cameras
const CAM_HEAD = [V(0.1, 2.0, -3.55), V(-1.7, 0.85, -1.9)];

globalThis.epReset = (T) => {
  drawClock11(); cup.visible = false; lampOn(); lamp.intensity = 4;
  if (oldPillow) oldPillow.visible = false;
  pil.visible = true; pil.position.copy(PIL0); pil.rotation.set(0, 0, 0);
  glow.visible = false; coldP.visible = false; floorPil.visible = false; floorBl.visible = false;
  human.g.visible = true; human.g.rotation.set(0, 0, 0); human.head.rotation.set(0, 0, 0); human.mouth.rotation.set(0, 0, 0);
  hb.g.visible = false; stand(V(-0.5, 0, -2.6)); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  hb.arms.forEach((a, i) => { a.rotation.set(-0.1, 0, (i ? -1 : 1) * 0.1); a.scale.set(1, 1, 1); });
  catMouth.visible = false;
  cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.g.scale.setScalar(CS);
  cat.g.position.copy(FOOT); cat.g.rotation.y = Math.PI;
};

// 0 11 p.m. He won't move. You want his warm spot.
S.push((t, D, sc) => {
  const tH = ct(sc, 'He') - 0.1, tw = ct(sc, 'want');
  if (t < tH) { drawClock11(Math.floor(t * 4) % 2 == 0); cat.g.visible = false; human.g.visible = false;
    setCam(V(-0.2, 2.9, lerp(-1.85, -2.1, seg(t, 0, tH))), V(-0.2, 2.88, -3.97), 50); return; }
  sleepy(); human.top.rotation.x = LIE + Math.sin(t * 2.5) * 0.01; OV.heat = V(-1.8, 1.35, -2.9);
  cat.g.position.copy(FOOT); cat.g.rotation.y = Math.PI - 0.9; cat.tail.rotation.y = Math.sin(t * 4) * 0.4; cat.head.rotation.set(0.1, 0, Math.sin(t * 3) * 0.1);
  if (t > tw) { const k = eout(seg(t, tw, tw + 0.25)); hunt(); cat.body.scale.set(0.95 + 0.12 * k, 1.15 - 0.22 * k, 1 + 0.1 * k); cat.head.position.y = 0.74 - 0.12 * k;
    cat.g.rotation.z = Math.sin(t * 28) * 0.05 * k; cat.tail.rotation.y = Math.sin(t * 12) * 0.6; OV.want = t - tw; }
  const k = eio(seg(t, tH, D));
  setCam(vl(V(1.6, 3.2, -0.2), V(1.45, 3.05, -0.4), k), V(-1.75, 0.9, -2.05), 50);
});
// 1 So you steal it when he gets up.
S.push((t, D, sc) => {
  const ts = ct(sc, 'steal') - 0.05, j = seg(t, ts, ts + 0.45);
  human.g.visible = false; glow.visible = true;
  hb.g.visible = true; const w = seg(t, 0, D); stand(vl(V(-0.5, 0, -2.4), V(2.2, 0, -1.8), eio(seg(t, 0, D * 0.8))), face(V(-0.5, 0, -2.4), V(2.2, 0, -1.8))); walk(t);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < ts) { cat.g.position.copy(FOOT); cat.g.rotation.y = Math.PI - 0.9; hunt(); }
  else if (j < 1) { hop(FOOT, SPOT, j, 0.3); cat.g.rotation.set(0, Math.PI, 0); hunt(); }
  else { cat.g.position.copy(SPOT); cat.g.rotation.set(0, Math.PI / 2 + 0.6, 0); curl(eout(seg(t, ts + 0.45, ts + 0.7))); happyEyes(); OV.hearts = t - ts - 0.5; OV.heat = V(-1.8, 1.05, -3.0); }
  setCam(vl(V(0.9, 3.0, 0.4), V(0.8, 2.9, 0.2), eio(seg(t, 0, D))), V(-1.6, 0.8, -2.6), 50);
});
// 2 And he f***ing slides you over! Like a pillow!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, tp = ct(sc, 'pillow!') - 0.1;
  const k = eio(seg(t, tm, tm + 0.4));
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (t < tp) {
    human.g.visible = false; glow.visible = true;
    hb.g.visible = true; const hp = vl(V(1.6, 0, -1.9), V(-0.45, 0, -2.85), eio(seg(t, 0, tm - 0.1))); stand(hp, -Math.PI / 2); if (t < tm - 0.1) walk(t);
    hb.top.rotation.x = 0.55 * eio(seg(t, tm - 0.3, tm)); smugH();
    hb.arms.forEach((a, i) => a.rotation.set(lerp(-0.3, -1.5, eio(seg(t, tm - 0.3, tm))), 0, (i ? -1 : 1) * 0.15)); hb.arms.forEach(a => a.scale.set(1, 1.5, 1));
    cat.g.position.copy(vl(SPOT, EDGE, k)); cat.g.rotation.set(0, Math.PI / 2 + 0.6, 0.25 * Math.sin(k * Math.PI));
    if (t < tm) { curl(1); happyEyes(); } else { curl(1 - k * 0.5); shock(t, tm); OV.shock = t - tm; }
  } else {
    human.g.visible = true; grumpy(); human.mouth.scale.set(1.6, 1, 1); human.top.rotation.x = LIE + 0.15 * (1 - eout(seg(t, tp, tp + 0.25)));
    cat.g.position.copy(EDGE); cat.g.rotation.set(0, Math.PI / 2 + 0.6, 0); cat.g.scale.set(CS * 0.9, CS * 0.85, CS * 0.9);
    if (t < tp + 0.6) { shock(t, tp); OV.shock = t - tp; } else { angry(0); OV.anger = { level: 0, t: t - tp - 0.6 }; }
    OV.flop = t - tp;
  }
  setCam(V(0.6, 3.0, 0.3), V(-1.7, 0.8, -2.7), 50, t > tp && t < tp + 0.25 ? 0.03 : 0);
});
// 3 So you lie on his pillow.
S.push((t, D, sc) => {
  const tl = ct(sc, 'lie') - 0.1, w = seg(t, 0, tl), j = seg(t, tl, tl + 0.35);
  grumpy(); human.top.rotation.x = LIE;
  cat.tail.rotation.y = Math.sin(t * 5) * 0.4;
  if (t < tl) { const p = vl(EDGE, V(-2.4, 0.74, -3.15), eio(w)); cat.g.position.copy(p); catWalk(t); cat.g.rotation.y = Math.PI; angry(0); }
  else if (j < 1) { hop(V(-2.4, 0.74, -3.15), PILC, j, 0.25); cat.g.rotation.set(0, Math.PI / 2, 0); angry(0); }
  else { cat.g.position.copy(PILC); cat.g.rotation.set(0, Math.PI / 2, 0); const s = eout(seg(t, tl + 0.35, tl + 0.7));
    cat.body.scale.set(1.1 + 0.4 * s, 0.75, 1.3 + 0.3 * s); cat.head.position.y = 0.55; smug();
    human.g.position.x = -1.8 + 0.14 * s; human.head.rotation.set(0, 0, -0.35 * s); human.eyes.forEach(e => e.scale.set(1, 0.6, 1)); OV.smugT = t - tl - 0.5; }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(-0.2, 2.9, -0.9), V(-0.3, 2.8, -1.1), k), V(-1.95, 0.95, -3.2), 50);
});
// 4 And he f***ing flips it! With you under it!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, tw = ct(sc, 'With');
  const k = eio(seg(t, tm - 0.05, tm + 0.5));
  pil.position.copy(PIL0); pil.position.y += Math.sin(k * Math.PI) * 0.45; pil.rotation.x = Math.PI * k;
  const lift = Math.sin(k * Math.PI);
  human.top.rotation.x = LIE + 0.35 * lift; human.g.position.x = -1.8 + 0.14 * (1 - k);
  human.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * (0.1 + 2.6 * lift)));
  if (k < 0.5) { pil.updateMatrixWorld(true); cat.g.position.copy(pil.localToWorld(V(-0.35, 0.14, 0))); cat.g.rotation.set(Math.PI * k, Math.PI / 2, 0, 'XYZ');
    cat.body.scale.set(1.5, 0.75, 1.6); cat.head.position.y = 0.55; if (t > tm) shock(t, tm); else smug(); }
  else { cat.g.rotation.order = 'YXZ'; cat.g.position.set(-2.2, 0.75, -3.5); cat.g.rotation.set(0, Math.PI / 2, 0); cat.g.scale.set(CS, CS * 0.3, CS);
    pil.position.y = PIL0.y + 0.12 + Math.sin(k * Math.PI) * 0.45; cat.tail.rotation.y = Math.sin(t * 14) * 0.7;
    if (k >= 1) { sleepy(); human.top.rotation.x = LIE + 0.05; } OV.mmph = t - tm - 0.3; }
  if (t > tm + 0.6) { OV.flip = 1; }
  setCam(vl(V(-0.2, 2.9, -0.9), V(-0.3, 2.85, -1.05), eio(seg(t, 0, D))), V(-1.95, 1.0, -3.2), 50);
});
// 5 So you knead his chest. With claws.
S.push((t, D, sc) => {
  const tk = ct(sc, 'knead') - 0.15, tc = ct(sc, 'With'), j = seg(t, 0.05, 0.4);
  pil.rotation.x = Math.PI; pil.position.y = PIL0.y + 0.0;
  human.top.rotation.x = LIE; sleepy(false);
  cat.tail.rotation.y = Math.sin(t * 6) * 0.5;
  if (j < 1) { hop(V(-2.3, 0.74, -3.3), CHEST, j, 0.3); cat.g.rotation.set(0, Math.PI, 0); angry(1); }
  else { cat.g.position.copy(CHEST); cat.g.rotation.set(0, Math.PI, 0); angry(1);
    if (t > tk) { const kn = Math.abs(Math.sin((t - tk) * 11)); cat.pawPivot.rotation.x = -0.6 - 0.9 * kn; cat.g.position.y += kn * 0.02; OV.knead = t - tk; } }
  if (t > tc) { ouch(); OV.ow = t - tc; cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
  setCam(vl(V(-0.2, 2.9, -0.9), V(-0.3, 2.8, -1.1), eio(seg(t, 0, D))), V(-1.9, 1.05, -3.0), 50);
});
// 6 And he f***ing gives up! He sleeps on the floor!
S.push((t, D, sc) => {
  const tm = ct(sc, 'f***ing') + 0.05, tH = ct(sc, 'He') - 0.1;
  pil.rotation.x = Math.PI;
  if (t < tH) {
    const k = eio(seg(t, tm - 0.1, tm + 0.35));
    human.top.rotation.x = lerp(LIE, -0.15, k); grumpy(); human.mouth.scale.set(1.4, 0.6, 1);
    const slid = vl(CHEST, V(-2.3, 0.74, -2.65), eio(seg(t, tm - 0.05, tm + 0.3))); slid.y += Math.sin(seg(t, tm - 0.05, tm + 0.3) * Math.PI) * 0.2;
    cat.g.position.copy(slid); cat.g.rotation.set(0, Math.PI - 0.5 * k, 0); if (t > tm) { shock(t, tm + 0.15); OV.shock = t - tm - 0.15; } else angry(1);
    if (t > tm + 0.4) OV.sigh = t - tm - 0.4;
    setCam(V(0.6, 3.3, 0.0), V(-1.9, 1.35, -2.8), 50);
  } else {
    onFloor(); grumpy(); human.mouth.scale.set(1, 1, 1);
    cat.g.position.set(-1.3, 0.74, -2.2); cat.g.rotation.set(0, face(V(-1.3, 0, -2.2), V(0.3, 0, -0.6)), 0); hunt(); OV.flop = t - tH;
    const k = eio(seg(t, tH, D));
    setCam(vl(V(2.6, 2.3, 2.0), V(2.45, 2.2, 1.8), k), V(-0.1, 0.4, -1.1), 52, t < tH + 0.2 ? 0.03 : 0);
  }
});
// 7 You finally get his spot... It's cold.
S.push((t, D, sc) => {
  const tc = ct(sc, "It's") - 0.05, j = seg(t, 0.05, 0.45);
  onFloor(); grumpy(); pil.rotation.x = Math.PI;
  cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  if (j < 1) { hop(V(-1.3, 0.74, -2.4), SPOT, j, 0.2); cat.g.rotation.set(0, Math.PI / 2 + 0.6, 0); hunt(); }
  else if (t < tc) { cat.g.position.copy(SPOT); cat.g.rotation.set(0, Math.PI / 2 + 0.6, 0); curl(eout(seg(t, 0.45, 0.7))); happyEyes(); OV.hearts = t - 0.5; }
  else { coldP.visible = true; cat.g.position.copy(SPOT); cat.g.position.x += Math.sin(t * 60) * 0.012; cat.g.rotation.set(0, Math.PI / 2 + 0.6, 0); curl(0.6);
    cat.eyes.forEach(e => e.scale.setScalar(1.5)); catMouth.visible = true; catMouth.scale.set(1.4, 0.5, 0.4); OV.cold = t - tc; }
  setCam(vl(V(0.6, 2.8, -0.5), V(0.45, 2.65, -0.75), eio(seg(t, 0, D))), V(-1.8, 0.85, -3.0), 48);
});
// 8 So you sleep on him.
S.push((t, D, sc) => {
  const ts = ct(sc, 'sleep') - 0.1, j = seg(t, ts, ts + 0.4);
  onFloor(); grumpy();
  const A = V(-0.65, 0, -1.55), B = V(-0.15, 0, -1.15);
  cat.tail.rotation.y = Math.sin(t * 5) * 0.4;
  if (t < ts) { cat.g.position.copy(vl(A, B, eio(seg(t, 0, ts)))); catWalk(t); cat.g.rotation.set(0, face(A, CH_F), 0); hunt(); }
  else if (j < 1) { hop(B, CH_F, j, 0.3); cat.g.rotation.set(0, face(B, CH_F), 0); hunt(); }
  else { cat.g.position.copy(CH_F); cat.g.rotation.set(0, 0.5, 0); curl(eout(seg(t, ts + 0.4, ts + 0.65))); happyEyes(); OV.hearts = t - ts - 0.45; OV.oof = t - ts - 0.4; }
  setCam(vl(V(2.5, 2.2, 1.6), V(2.3, 2.1, 1.4), eio(seg(t, 0, D))), V(0.1, 0.4, -1.1), 50);
});
// 9 You want his warm spot. (curled on him, purring; loops back to the warm spot at the top)
S.push((t, D, sc) => {
  const tw = ct(sc, 'warm');
  onFloor(); grumpy();
  cat.g.position.copy(CH_F); cat.g.position.y += Math.sin(t * 2.4) * 0.012; cat.g.rotation.set(0, 0.5, 0); curl(1); happyEyes(); cat.tail.rotation.y = Math.sin(t * 2) * 0.3;
  OV.heat = CH_F.clone().add(V(0, 0.35, 0)); OV.purr = t;
  if (t > tw) { human.eyes[1].scale.set(1, 1, 1); human.head.rotation.set(0, 0, 0.1); }
  const k = eio(seg(t, 0, D));
  setCam(vl(V(2.2, 2.0, 1.3), V(2.5, 2.5, 1.7), k), vl(V(0.25, 0.45, -1.0), V(0.2, 0.4, -1.1), k), lerp(46, 52, k));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
function flake(ctx, x, y, r, a) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.strokeStyle = '#dff3ff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke(); } ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '11 P.M. VS HIS WARM SPOT'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { human.g.updateMatrixWorld(true); return toScreen(human.head.getWorldPosition(V())); };
  const clampX = x => Math.min(780, Math.max(140, x)), clampY = y => Math.max(300, y);
  if (OV.heat) { const [x, y] = toScreen(OV.heat); ctx.save(); ctx.strokeStyle = 'rgba(255,150,50,0.9)'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) { const off = (t * 60) % 40; ctx.beginPath(); for (let s = 0; s <= 20; s++) { const yy = y - 30 - s * 9; const xx = x + i * 70 + Math.sin(s * 0.6 + t * 6 + i) * 14; s ? ctx.lineTo(xx, yy - off * 0) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore(); }
  if (OV.want !== undefined && OV.want > 0.1) { const [x, y] = headXY(); pop2d(ctx, 'mine?', clampX(x), clampY(y - 190), 90, -0.1, back(Math.min(1, (OV.want - 0.1) / 0.12)), '#ffd400'); }
  if (OV.flop !== undefined && OV.flop < 0.9) { const [x, y] = humXY(); pop2d(ctx, 'FLOP', clampX(x), clampY(y - 230), 120, -0.08, back(Math.min(1, OV.flop / 0.12)), '#ffd400'); }
  if (OV.smugT !== undefined && OV.smugT > 0) { const [x, y] = headXY(); pop2d(ctx, 'mine.', clampX(x - 60), clampY(y - 190), 90, -0.1, back(Math.min(1, OV.smugT / 0.12)), '#ffffff'); }
  if (OV.mmph !== undefined && OV.mmph > 0) { const [x, y] = toScreen(V(-2.35, 1.0, -3.5)); const n = Math.floor(OV.mmph * 5) % 2; pop2d(ctx, 'mmph!', clampX(x + n * 20), clampY(y - 160 - n * 15), 95, -0.1, back(Math.min(1, OV.mmph / 0.12)), '#ffffff'); }
  if (OV.knead !== undefined) { const [x, y] = headXY(); const n = Math.floor(OV.knead * 3.5) % 2; pop2d(ctx, n ? 'poke' : 'pok', clampX(x + (n ? 120 : -120)), clampY(y - 150), 75, n ? 0.12 : -0.12, 1, '#ffffff'); }
  if (OV.ow !== undefined) { const [x, y] = humXY(); pop2d(ctx, 'OW!', clampX(x - 40), clampY(y - 210), 130, -0.1, back(Math.min(1, OV.ow / 0.12)), '#ff5050'); }
  if (OV.sigh !== undefined) { const [x, y] = humXY(); pop2d(ctx, 'sigh...', clampX(x - 30), clampY(y - 220), 85, 0.05, back(Math.min(1, OV.sigh / 0.15)), '#ffffff'); }
  if (OV.cold !== undefined) { ctx.fillStyle = `rgba(80,160,255,${Math.min(0.22, OV.cold * 0.6)})`; ctx.fillRect(0, 0, 1080, 1920);
    const [x, y] = headXY(); pop2d(ctx, 'brrr', clampX(x + 30 + Math.sin(t * 50) * 6), clampY(y - 200), 110, 0.05, back(Math.min(1, OV.cold / 0.12)), '#bfe6ff');
    for (let i = 0; i < 7; i++) { const p = (OV.cold * 0.5 + i / 7) % 1; flake(ctx, 140 + i * 95, 300 + p * 900, 24, Math.sin(p * Math.PI)); } }
  if (OV.oof !== undefined && OV.oof > 0 && OV.oof < 1.2) { const [x, y] = humXY(); pop2d(ctx, 'oof', clampX(x - 60), clampY(y - 170), 90, -0.1, back(Math.min(1, OV.oof / 0.12)), '#ffffff'); }
  if (OV.purr !== undefined) { const [x, y] = headXY(); const n = Math.floor(OV.purr * 3) % 2; pop2d(ctx, 'prrr', clampX(x + (n ? 110 : 70)), clampY(y - 190 - n * 20), 80, n ? 0.1 : -0.05, 1, '#ffffff'); }
  if (OV.shock !== undefined && OV.shock > 0) { const [x, y] = headXY(); pop2d(ctx, '!', clampX(x + 90), clampY(y - 200), 170, 0, back(Math.min(1, OV.shock / 0.15))); }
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
