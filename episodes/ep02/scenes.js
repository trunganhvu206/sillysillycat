// EP2 — 5 a.m. breakfast (Dale-style arms race between the cat and the sleeping human)

// ---------- props
const nightstand = mesh(new THREE.BoxGeometry(0.5, 0.55, 0.45), M(0xb98a5a), -0.5, 0.275, -2.75);
const NS_TOP = 0.55;
const glass = new THREE.Group(); scene.add(glass);
mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.13, 20, 1, true), M(0xcfe8ff, { transparent: true, opacity: 0.55, roughness: 0.05 }), 0, 0.065, 0, glass).material.side = THREE.DoubleSide;
mesh(new THREE.CylinderGeometry(0.041, 0.038, 0.09, 20), M(0x8fd0ff, { transparent: true, opacity: 0.7 }), 0, 0.045, 0, glass);
const plugs = [-1, 1].map(s => { const p = mesh(new THREE.SphereGeometry(0.045, 12, 8), M(0xffd23a), 0.3 * s, 0.0, 0.0, human.head); p.scale.set(0.8, 1, 1.2); return p; });
// bookshelf with a pivot on its front-bottom edge so it can topple into the room
const shelf = new THREE.Group(); shelf.position.set(0.45, 0, -3.66); scene.add(shelf);
{ const w = M(0x7b4f2e);
  mesh(new THREE.BoxGeometry(0.8, 1.8, 0.04), w, 0, 0.9, -0.3, shelf);
  for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.04, 1.8, 0.3), w, 0.38 * sx, 0.9, -0.15, shelf);
  for (const y of [0.02, 0.6, 1.2, 1.78]) mesh(new THREE.BoxGeometry(0.8, 0.04, 0.3), w, 0, y, -0.15, shelf);
  const cols = [0xe0505a, 0x4a90d9, 0xf2c14e, 0x5cb85c, 0x9b59b6, 0xff8c42];
  for (const y of [0.04, 0.62, 1.22]) for (let i = 0; i < 7; i++)
    mesh(new THREE.BoxGeometry(0.07, 0.4 + (i % 3) * 0.06, 0.22), M(cols[(i + y * 10) % 6 | 0]), -0.3 + i * 0.1, y + 0.22, -0.15, shelf).rotation.z = (i == 5 ? 0.25 : 0);
}
const SHELF_TOP = new THREE.Object3D(); SHELF_TOP.position.set(0, 1.8, -0.15); shelf.add(SHELF_TOP);
// floor lamp: gather the engine's lamp pieces under a pivot so it can fall over
const lampPivot = new THREE.Group(); lampPivot.position.set(-0.45, 0, -3.4); scene.add(lampPivot);
scene.children.filter(o => o.isMesh && Math.abs(o.position.x + 0.45) < 0.01 && Math.abs(o.position.z + 3.4) < 0.01).forEach(o => lampPivot.attach(o));
// food bowl + kibble
const bowl = new THREE.Group(); bowl.position.set(0.3, 0, -0.5); scene.add(bowl);
mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.08, 28, 1, true), M(0xe84d6f), 0, 0.04, 0, bowl).material.side = THREE.DoubleSide;
mesh(new THREE.CircleGeometry(0.12, 24), M(0xe84d6f), 0, 0.005, 0, bowl).rotation.x = -Math.PI / 2;
const kib = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.035 + (i % 4) * 0.025;
  kib.push(mesh(new THREE.SphereGeometry(0.022, 8, 6), M(0x8a5a2b), Math.cos(a) * r, 0.03 + (i > 9 ? 0.03 : 0), Math.sin(a) * r, bowl)); }
const RUG = V(0.3, 0, -1.0);
const glassStart = V(-0.66, NS_TOP, -2.75);

function drawClock5(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '5:00' : '5 00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('AM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const headPos = () => { human.g.updateMatrixWorld(true); return human.head.getWorldPosition(V(0, 0, 0)); };
const handPos = () => { human.g.updateMatrixWorld(true); return human.arms[1].localToWorld(V(0, -0.62, 0)); };

globalThis.epReset = (T) => {
  drawClock5(); lampOn();
  clock.position.set(-0.2, 2.9, -3.94); clock.rotation.set(0, 0, 0);
  plugs.forEach(p => p.visible = false);
  glass.visible = true; glass.position.copy(glassStart); glass.rotation.set(0, 0, 0);
  shelf.rotation.set(0, 0, 0); lampPivot.rotation.set(0, 0, 0);
  bowl.visible = true; kib.forEach(k => k.visible = false);
  human.g.rotation.set(0, 0, 0);
  cup.visible = false;
};
function catOnRug() { cat.g.position.copy(RUG); cat.g.rotation.set(0, 0, 0); }
function kibbleCount(n) { kib.forEach((k, i) => k.visible = i < n); }

// 0 5 a.m. (clock) -> You're starving. (empty bowl)
S.push((t, D, sc) => {
  const tY = ct(sc, "You're") - 0.05;
  if (t < tY) { drawClock5(Math.floor(t * 4) % 2 == 0); setCam(V(-0.2, 2.9, lerp(-2.2, -2.55, seg(t, 0, tY))), V(-0.2, 2.88, -3.97), 50); return; }
  catOnRug(); cat.eyes.forEach(e => e.scale.setScalar(1.35)); blink(cat, t, tY + 0.9); cat.head.rotation.z = Math.sin(t * 2) * 0.08;
  setCam(V(0.3, 0.62, lerp(0.75, 0.55, eio(seg(t, tY, D)))), V(0.3, 0.55, -1.0), 50);
});
// 1 He won't wake up.
S.push((t, D) => {
  OV.zzz = 'human';
  setCam(V(-0.55, 2.7, lerp(-1.75, -1.95, eio(seg(t, 0, D)))), V(-1.75, 1.0, -3.35), 46);
});
// 2 So you meow in his ear. Genius!
S.push((t, D, sc) => {
  cat.g.position.set(-2.32, 0.745, -3.45); cat.g.rotation.y = Math.PI / 2 - 0.35;
  const tg = ct(sc, 'Genius!');
  if (t < tg) { OV.meow = t; cat.head.rotation.x = -0.15 + Math.abs(Math.sin(t * 9)) * 0.12; }
  else { cat.head.rotation.y = -0.9; cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); }
  setCam(V(-0.85, 2.55, -1.9), V(-2.0, 0.95, -3.5), 48);
});
// 3 But he puts in earplugs.
S.push((t, D) => {
  cat.g.position.set(-2.32, 0.745, -3.45); cat.g.rotation.y = Math.PI / 2 - 0.35; cat.eyes.forEach(e => e.scale.setScalar(1.3));
  const up = Math.sin(seg(t, 0.2, 1.3) * Math.PI);
  human.arms[1].rotation.set(2.6 * up, 0, 0.35);
  plugs.forEach(p => { p.visible = t > 0.75; p.scale.setScalar(t > 0.75 ? lerp(0.3, 1, back(seg(t, 0.75, 0.95))) : 1); });
  setCam(V(-0.95, 2.45, -2.15), V(-1.95, 0.95, -3.5), 44);
});
// 4 So you knock his glass off the nightstand. Clever.
S.push((t, D, sc) => {
  plugs.forEach(p => p.visible = true);
  cat.g.position.set(-0.3, NS_TOP, -2.75); cat.g.rotation.y = -Math.PI / 2;
  cat.eyes.forEach(e => e.scale.set(1, 0.45, 1)); cat.brows.forEach(b => b.visible = true);
  const p = eio(seg(t, 0.3, 1.6)); cat.pawPivot.rotation.x = -1.3 * eout(seg(t, 0.15, 0.4));
  glass.position.x = lerp(glassStart.x, -0.73, p);
  if (t > ct(sc, 'Clever.') - 0.2) { cat.head.rotation.y = Math.PI / 2; }
  setCam(V(-0.75, 1.3, -0.75), V(-0.62, 0.8, -2.75), 52);
});
// 5 But he catches it. Without opening his eyes.
S.push((t, D, sc) => {
  plugs.forEach(p => p.visible = true);
  cat.g.position.set(-0.3, NS_TOP, -2.75); cat.g.rotation.y = -Math.PI / 2; cat.eyes.forEach(e => e.scale.setScalar(1.5));
  const reach = eout(seg(t, 0.15, 0.55)); human.arms[1].rotation.set(0, 0, lerp(-0.1, 1.35, reach));
  const fall = seg(t, 0.1, 0.55); const h = handPos();
  const from = V(-0.75, NS_TOP, -2.75);
  if (fall < 1) { glass.position.copy(vl(from, h, eio(fall))); glass.position.y = lerp(NS_TOP, h.y + 0.02, fall * fall); glass.rotation.z = fall * 1.2; }
  else { glass.position.copy(h); glass.position.y += 0.02; glass.rotation.z = 0; }
  const tw = ct(sc, 'Without');
  if (t < tw) setCam(V(-0.45, 2.0, -0.85), V(-1.0, 0.8, -2.95), 52);
  else setCam(V(-1.05, 2.25, -2.45), V(-1.8, 0.95, -3.55), lerp(42, 32, eio(seg(t, tw, D))));
});
// 6 So you sit on his face. Perfect!  (side view: jump -> land on his face -> he flails)
S.push((t, D, sc) => {
  glass.visible = false; plugs.forEach(p => p.visible = true);
  const FACE = V(-1.8, 1.2, -3.62);
  const j = seg(t, 0.15, 0.6);
  if (t < 0.15) { cat.g.position.set(-2.32, 0.745, -3.45); cat.body.scale.set(0.95, 1.0, 1); }
  else { const p = vl(V(-2.32, 0.745, -3.45), FACE, eio(j)); p.y += Math.sin(j * Math.PI) * 0.45; cat.g.position.copy(p); }
  cat.g.rotation.set(0, Math.PI / 2, 0);
  const land = seg(t, 0.6, 0.8); const sq = land > 0 && land < 1 ? Math.sin(land * Math.PI) * 0.18 : 0;
  if (t >= 0.6) { cat.body.scale.set(1.05 + sq, 0.85 - sq, 1.15 + sq); cat.head.position.y = 0.66 - sq * 0.3; }
  cat.tail.rotation.y = Math.sin(t * 5) * 0.5;
  if (t > 0.6) {  // muffled human flails
    human.arms.forEach((a, i) => a.rotation.set(-2.0 + Math.sin(t * 16 + i * 1.7) * 0.6, 0, (i ? -1 : 1) * (0.5 + Math.sin(t * 13 + i) * 0.3)));
    human.top.rotation.z = Math.sin(t * 20) * 0.04;
  }
  if (t > ct(sc, 'Perfect!') - 0.1) { cat.eyes.forEach(e => e.scale.set(1, 0.45, 1)); cat.head.rotation.z = 0.15; cat.brows.forEach(b => b.visible = true); }
  setCam(V(0.55, 2.15, -2.35), V(-1.8, 1.0, -3.45), 44);
});
// 7 But he rolls over. Now you're the pillow.  (he rolls onto his side, his head squashes the cat into the pillow)
S.push((t, D, sc) => {
  plugs.forEach(p => p.visible = true);
  const r = eio(seg(t, 0.2, 0.9));
  human.top.rotation.y = r * Math.PI / 2;           // roll onto his side, facing the camera
  human.g.position.y = 0.05 + r * 0.32;               // head ends up resting on the cat
  human.mouth.scale.set(lerp(1, 1.8, r), 1, 1);       // content little smile
  const sl = eio(seg(t, 0.2, 0.7));
  cat.g.position.copy(vl(V(-1.8, 1.2, -3.62), V(-1.8, 0.93, -3.62), sl));
  cat.g.rotation.set(0, Math.PI / 2, 0);
  cat.body.scale.set(lerp(1.05, 1.5, r), lerp(0.85, 0.3, r), lerp(1.15, 1.4, r));
  cat.head.position.set(0, lerp(0.66, 0.2, r), lerp(0.03, 0.36, r));
  cat.head.scale.set(1, lerp(1, 0.8, r), 1);
  cat.eyes.forEach(e => e.scale.setScalar(lerp(1, 1.6, r)));
  cat.tail.rotation.y = Math.sin(t * 9) * 0.6 * r;     // only the tail can still move
  if (r > 0.95) OV.zzz = 'human';
  const tp = ct(sc, 'now');
  if (t < tp) setCam(V(0.55, 2.15, -2.35), V(-1.8, 1.0, -3.45), 44);
  else setCam(vl(V(0.2, 1.75, -2.6), V(-0.15, 1.6, -2.8), eio(seg(t, tp, D))), V(-1.8, 1.05, -3.6), 40);
});
// 8 So you push the lamp. The clock. And the entire bookshelf. Much better.
S.push((t, D, sc) => {
  plugs.forEach(p => p.visible = true);
  const tl = ct(sc, 'lamp.'), tc = ct(sc, 'The'), tb = ct(sc, 'entire'), tm = ct(sc, 'Much');
  // lamp
  const lf = seg(t, tl - 0.1, tl + 0.45); lampPivot.rotation.x = (lf * lf) * Math.PI / 2;
  const sf = seg(t, tb, tb + 0.7); shelf.rotation.x = (sf * sf) * Math.PI / 2;
  // cat path: by the lamp -> jump onto shelf top -> rides the shelf down
  if (t < tl + 0.2) { cat.g.position.set(-0.2, 0, -3.15); cat.g.rotation.y = -Math.PI / 2; cat.pawPivot.rotation.x = -1.6 * eout(seg(t, tl - 0.4, tl - 0.1)); }
  else if (t < tc) { const j = eio(seg(t, tl + 0.2, tc - 0.15)); const p = vl(V(-0.2, 0, -3.15), V(0.45, 1.8, -3.81), j); p.y += Math.sin(j * Math.PI) * 0.6; cat.g.position.copy(p); cat.g.rotation.y = 0; }
  else { shelf.updateMatrixWorld(true); const p = SHELF_TOP.getWorldPosition(V()); cat.g.position.copy(p); cat.g.rotation.set(shelf.rotation.x * 0.6, 0, 0); }
  // clock
  const cf = seg(t, tc + 0.1, tc + 0.7); if (cf > 0) { clock.position.set(-0.2 + cf * 0.15, lerp(2.9, 0.3, cf * cf), -3.94 + cf * 0.4); clock.rotation.z = cf * 2.6; }
  if (t > tc && t < tc + 0.3) cat.pawPivot.rotation.x = -2.4;
  if (t > tm - 0.1) { cat.eyes.forEach(e => e.scale.set(1, 0.45, 1)); cat.head.rotation.y = 0; cat.head.rotation.z = 0.12; cat.g.rotation.set(0, 0, 0); }
  shakeT = t;
  setCam(V(0.15, 1.85, 0.9), V(0.1, 0.9, -2.9), 58, (sf > 0.9 && sf < 1) || (t > tb + 0.7 && t < tb + 0.9) ? 0.04 : 0);
});
// 9 He wakes up. He feeds you.
S.push((t, D, sc) => {
  lampPivot.rotation.x = Math.PI / 2; shelf.rotation.x = Math.PI / 2; clock.position.set(-0.05, 0.3, -3.54); clock.rotation.z = 2.6;
  plugs.forEach(p => p.visible = true);
  const tf = ct(sc, 'He') ; const tFeed = sc.chunks.find(c => c.words[0].w == 'He' && c.t > 1).t;
  if (t < tFeed - 0.1) {
    const up = back(seg(t, 0.05, 0.5)); human.top.rotation.x = lerp(-Math.PI / 2 + 0.08, -0.05, up);
    human.eyes.forEach(e => e.scale.setScalar(1.4)); human.mouth.scale.set(0.8, 3.5, 1);
    setCam(V(-0.6, 2.1, -1.2), V(-1.7, 1.6, -2.4), 48); return;
  }
  catOnRug(); cat.eyes.forEach(e => e.scale.setScalar(1.4)); cat.head.rotation.x = 0.25;
  kibbleCount(Math.floor(seg(t, tFeed, tFeed + 0.8) * 16));
  setCam(V(0.3, 0.95, 0.35), V(0.3, 0.25, -0.7), 48);
});
// 10 You eat three bites. And go back to sleep.
S.push((t, D, sc) => {
  lampPivot.rotation.x = Math.PI / 2; shelf.rotation.x = Math.PI / 2;
  catOnRug(); kibbleCount(16);
  const ts = ct(sc, 'go');
  if (t < ts) {
    const b = [0.55, 0.85, 1.15]; let dip = 0; b.forEach(x => { dip = Math.max(dip, Math.max(0, 1 - Math.abs(t - x) / 0.13)); });
    cat.head.rotation.x = 0.25 + dip * 0.45; kibbleCount(16 - b.filter(x => t > x + 0.05).length);
    setCam(V(0.75, 0.85, 0.2), V(0.3, 0.35, -0.8), 48);
  } else {
    kibbleCount(13);
    cat.g.position.set(0.3, -0.08, -1.0); cat.body.scale.set(1.05, 0.85, 1.15); cat.head.position.y = 0.66;
    cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => c.visible = true); cat.head.rotation.z = 0.2;
    OV.zzz = 'cat';
    setCam(V(0.95, 0.95, 0.35), V(0.3, 0.35, -0.85), lerp(50, 44, eio(seg(t, ts, D))));
  }
});
// 11 Until 5 a.m.  (cat asleep -> back to the blinking clock = the first frame, so the video loops)
S.push((t, D) => {
  lampPivot.rotation.x = Math.PI / 2; shelf.rotation.x = Math.PI / 2;
  if (t < 0.6) {
    kibbleCount(13); cat.g.position.set(0.3, -0.08, -1.0); cat.body.scale.set(1.05, 0.85, 1.15); cat.head.position.y = 0.66;
    cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => c.visible = true); OV.zzz = 'cat';
    setCam(V(0.95, 0.95, 0.35), V(0.3, 0.35, -0.85), 44); return;
  }
  clock.position.set(-0.2, 2.9, -3.94); clock.rotation.set(0, 0, 0); drawClock5(Math.floor(t * 4) % 2 == 0);
  setCam(V(-0.2, 2.9, lerp(-2.55, -2.2, seg(t, 0.6, D))), V(-0.2, 2.88, -3.97), 50);
});

// ---------- 2D overlays: "MEOW!" and "Z z z"
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '5 A.M. VS EMPTY BOWL'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  if (OV.meow !== undefined) {
    cat.g.updateMatrixWorld(true); const [x, y] = toScreen(cat.head.getWorldPosition(V()));
    const s = 1 + Math.abs(Math.sin(t * 9)) * 0.2;
    ctx.translate(x - 120, y - 230); ctx.scale(s, s); ctx.rotate(-0.15);
    ctx.font = '700 110px Pop'; ctx.lineWidth = 18; ctx.strokeStyle = '#111'; ctx.strokeText('MEOW!', 0, 0); ctx.fillStyle = '#fff'; ctx.fillText('MEOW!', 0, 0);
  }
  if (OV.zzz) {
    const p = OV.zzz === 'cat' ? (cat.g.updateMatrixWorld(true), cat.head.getWorldPosition(V())) : headPos();
    const [x, y] = toScreen(p);
    ctx.font = '700 70px Pop'; ctx.lineWidth = 12; ctx.strokeStyle = '#111'; ctx.fillStyle = '#fff';
    for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1; ctx.globalAlpha = Math.sin(k * Math.PI);
      const zx = x + 60 + k * 90, zy = y - 120 - k * 260; ctx.font = `700 ${50 + i * 18}px Pop`; ctx.strokeText('Z', zx, zy); ctx.fillText('Z', zx, zy); }
  }
  ctx.restore();
};
