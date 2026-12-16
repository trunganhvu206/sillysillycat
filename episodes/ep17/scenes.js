// EP17 — Grocery bag (Dale-style arms race: the cat wants the paper bag, he wants it gone)

// ---------- 5 p.m. kitchen: clock, warm walls, afternoon window, back counter, island
function drawClock5(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '5:00' : '5 00', 220, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 200); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Cy = (rt, rb, h, s = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const Sp = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
wallM.color.set(0x5fa8a0);
const sky = mesh(new THREE.PlaneGeometry(1.3, 1.5), new THREE.MeshBasicMaterial({ map: canvasTex(64, 128, (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#6fb8e8'); r.addColorStop(0.65, '#ffd9a0'); r.addColorStop(1, '#ffb070'); g.fillStyle = r; g.fillRect(0, 0, w, h); }) }), 2.7, 2.7, -3.91); sky.castShadow = false;
const cabM = M(0xf4efe4, { roughness: 0.6 }), topM = M(0x8a5a3a, { roughness: 0.5 }), knobM = M(0xd8a848, { metalness: 0.6, roughness: 0.3 });
mesh(B(2.4, 1.04, 1.5), cabM, 1.2, 0.52, -3.2); mesh(B(2.5, 0.07, 1.56), M(0x4a4e58), 1.2, 1.07, -3.18);
for (const x of [0.4, 1.2, 2.0]) { mesh(B(0.7, 0.8, 0.02), M(0xe6dfd0), x, 0.5, -2.44); mesh(Sp(0.03), knobM, x + 0.25, 0.75, -2.41); }
// wall cabinets, kettle, pot plant, hanging pans
for (const x of [0.95, 1.6]) { mesh(B(0.62, 0.75, 0.4), cabM, x, 2.85, -3.78); mesh(B(0.5, 0.62, 0.02), M(0xe6dfd0), x, 2.85, -3.57); mesh(Sp(0.03), knobM, x + (x < 1.2 ? 0.18 : -0.18), 2.62, -3.54); }
{ const k = new THREE.Group(); scene.add(k); k.position.set(1.95, 1.1, -2.85); const km = M(0xe8503a, { roughness: 0.3 }); mesh(Sp(0.2), km, 0, 0.17, 0, k).scale.y = 0.9; mesh(Cy(0.03, 0.05, 0.2, 12), km, -0.2, 0.24, 0, k).rotation.z = 0.8; mesh(new THREE.TorusGeometry(0.14, 0.02, 8, 20, Math.PI), M(0x222222), 0, 0.32, 0, k); }
{ const p = new THREE.Group(); scene.add(p); p.position.set(0.3, 1.1, -2.85); mesh(Cy(0.13, 0.1, 0.2, 16), M(0xd87848), 0, 0.1, 0, p); for (let i = 0; i < 9; i++) { const l = mesh(Sp(0.09, 10, 8), M(0x3f9a4a), Math.sin(i * 2.4) * 0.11, 0.28 + (i % 3) * 0.08, Math.cos(i * 2.4) * 0.11, p); l.scale.set(1, 0.7, 1); } }
// island he stands behind: the cat's battlefield
const IX = 1.0, IZ = -0.9, TY = 0.94, IW = 1.9, ID = 0.72, FZ = IZ + ID / 2;
const isl = M(0x3f6f9a, { roughness: 0.6 });
mesh(B(IW, TY - 0.06, ID), isl, IX, (TY - 0.06) / 2, IZ); mesh(B(IW + 0.12, 0.06, ID + 0.1), topM, IX, TY - 0.03, IZ);
for (const x of [-0.48, 0.48]) { mesh(B(0.84, 0.5, 0.02), M(0x4f82b0), IX + x, 0.32, FZ + 0.01); mesh(Sp(0.028), knobM, IX + x * 0.28, 0.45, FZ + 0.04); }
// the drawer (slides toward the camera)
const drawer = new THREE.Group(); scene.add(drawer);
{ const dm = M(0xc99a66), DW = 0.84; mesh(B(DW + 0.04, 0.24, 0.03), M(0x5f95c6), 0, 0, 0.015, drawer); mesh(B(DW - 0.06, 0.015, 0.55), dm, 0, -0.09, -0.27, drawer);
  for (const s of [-1, 1]) mesh(B(0.015, 0.16, 0.55), dm, s * (DW / 2 - 0.03), -0.03, -0.27, drawer);
  const h = mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 20, Math.PI), knobM, 0, 0.03, 0.03, drawer); h.rotation.x = Math.PI * 0.75; }
const DY = 0.735;
const slide = o => drawer.position.set(IX, DY, FZ + 0.012 + o);

// ---------- the paper bag (open top), and its flat version
const kraft = new THREE.MeshStandardMaterial({ color: 0xd2a26a, roughness: 0.95, side: THREE.DoubleSide });
function kraftTex() { return canvasTex(512, 560, (g, w, h) => { g.fillStyle = '#d8a970'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(110,70,30,.28)'; g.lineWidth = 4; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo((i * 97) % w, 0); g.lineTo((i * 61 + 90) % w, h); g.stroke(); }
  g.fillStyle = '#2f8f4e'; g.beginPath(); g.arc(w / 2, 300, 150, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 92px Pop'; g.fillText('YUM', w / 2, 295); g.font = '700 62px Pop'; g.fillText('MART', w / 2, 365); }); }
const frontM = new THREE.MeshStandardMaterial({ map: kraftTex(), roughness: 0.95, side: THREE.DoubleSide });
const BW = 0.54, BH = 0.54, BD = 0.44;
const bag = new THREE.Group(); scene.add(bag);
mesh(new THREE.PlaneGeometry(BW, BH), frontM, 0, BH / 2, BD / 2, bag); mesh(new THREE.PlaneGeometry(BW, BH), kraft, 0, BH / 2, -BD / 2, bag);
for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(BD, BH), kraft, s * BW / 2, BH / 2, 0, bag); p.rotation.y = Math.PI / 2; }
{ const p = mesh(new THREE.PlaneGeometry(BW, BD), kraft, 0, 0.005, 0, bag); p.rotation.x = -Math.PI / 2; }
const hM = M(0x9a6a38); const handles = []; for (const s of [-1, 1]) { const h = mesh(new THREE.TorusGeometry(0.09, 0.012, 8, 20, Math.PI), hM, 0, BH, s * BD / 2, bag); handles.push(h); }
// what sticks out of the full bag
const stuff = new THREE.Group(); bag.add(stuff);
const bread = M(0xd89040, { roughness: 0.8 }), green = M(0x4fae4a), orangeM = M(0xff8a1f);
function baguette(p) { const g = new THREE.Group(); p.add(g); mesh(new THREE.CapsuleGeometry(0.06, 0.5, 8, 14), bread, 0, 0, 0, g); for (let i = -2; i < 3; i++) { const c = mesh(B(0.07, 0.015, 0.03), M(0xf4d090), 0, i * 0.1, 0.05, g); c.rotation.z = 0.5; } return g; }
function lettuce(p) { const g = new THREE.Group(); p.add(g); for (let i = 0; i < 7; i++) { const l = mesh(Sp(0.1, 12, 8), i % 2 ? green : M(0x7fd05a), Math.sin(i * 0.9) * 0.08, (i % 3) * 0.02, Math.cos(i * 0.9) * 0.08, g); l.scale.set(1.1, 0.45, 1.1); l.rotation.set(0.4 * Math.sin(i * 2), 0, 0.4 * Math.cos(i * 3)); } return g; }
{ const b = baguette(stuff); b.position.set(-0.13, 0.55, -0.05); b.rotation.z = 0.22; const l = lettuce(stuff); l.position.set(0.1, 0.55, 0.03); l.scale.setScalar(1.3); }
// the flat, folded bag
const flat = mesh(B(0.5, 0.5, 0.02), [kraft, kraft, kraft, kraft, frontM, kraft], 0, 0, 0);
// spilled groceries: [mesh, landing x, z, height, spin]
const spill = new THREE.Group(); scene.add(spill);
const items = [];
function item(m, x, z, y, r) { items.push({ m, x, z, y, r }); }
item(baguette(spill), 1.5, -0.72, 0.06, [Math.PI / 2, 0, 0.9]);
item(mesh(Sp(0.075), M(0xe8283a, { roughness: 0.35 }), 0, 0, 0, spill), 0.42, -0.7, 0.075, [0, 0, 0]);
item(mesh(Sp(0.075), orangeM, 0, 0, 0, spill), 1.34, -0.64, 0.075, [0, 0, 0]);
item(mesh(Sp(0.075), orangeM, 0, 0, 0, spill), 0.58, -0.62, 0.075, [0, 0, 0]);
{ const c = new THREE.Group(); spill.add(c); mesh(B(0.14, 0.24, 0.14), M(0xffffff), 0, 0, 0, c); mesh(B(0.142, 0.1, 0.142), M(0x3a8ae0), 0, -0.02, 0, c); const r = mesh(Cy(0.01, 0.1, 0.08, 4), M(0xffffff), 0, 0.16, 0, c); r.rotation.y = Math.PI / 4; item(c, 0.36, -0.98, 0.12, [0, 0.4, 0]); }
{ const c = new THREE.Group(); spill.add(c); mesh(Cy(0.07, 0.07, 0.16, 20), M(0xd83a2a, { roughness: 0.3 }), 0, 0, 0, c); mesh(Cy(0.072, 0.072, 0.02, 20), M(0xd0d4da, { metalness: 0.7, roughness: 0.3 }), 0, 0.08, 0, c); item(c, 1.62, -1.05, 0.08, [0, 0, 0]); }
const hat_ = lettuce(cat.head); hat_.position.set(0, 0.27, 0.02); hat_.scale.setScalar(1.7);
// ---------- baby lock: strap + a pink bear face
const lock = new THREE.Group(); scene.add(lock);
{ const wm = M(0xffffff, { roughness: 0.35 }), pk_ = M(0xff6fa8, { roughness: 0.35 }), dk = M(0x111111); mesh(B(0.42, 0.06, 0.03), wm, 0, 0, 0, lock); const f = mesh(Cy(0.1, 0.1, 0.05, 28), pk_, 0, 0, 0.03, lock); f.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { mesh(Sp(0.042), pk_, s * 0.08, 0.085, 0.03, lock); mesh(Sp(0.014), dk, s * 0.036, 0.015, 0.06, lock); mesh(B(0.07, 0.11, 0.035), wm, s * 0.2, 0, 0.004, lock); }
  mesh(Sp(0.034), M(0xffd0e0), 0, -0.03, 0.055, lock); mesh(Sp(0.012), dk, 0, -0.02, 0.088, lock); lock.scale.setScalar(1.15); }
const LP = V(IX, DY + 0.0, FZ + 0.1);
// ---------- $35 crinkle tunnel
const tun = new THREE.Group(); scene.add(tun);
{ const tt = canvasTex(512, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ff8a3a' : '#7a4fd0'; g.fillRect(0, i * h / 8, w, h / 8 + 1); } g.fillStyle = '#ffe070'; for (let i = 0; i < 24; i++) { g.beginPath(); g.arc((i * 67) % w, (i * 41) % h, 7, 0, 7); g.fill(); } });
  const c = mesh(Cy(0.23, 0.23, 0.62, 32, true), new THREE.MeshStandardMaterial({ map: tt, side: THREE.DoubleSide, roughness: 0.45 }), 0, 0.24, 0, tun); c.rotation.x = Math.PI / 2;
  for (const z of [-0.31, -0.1, 0.1, 0.31]) mesh(new THREE.TorusGeometry(0.232, 0.014, 8, 32), M(0xffe070), 0, 0.24, z, tun);
  const st = mesh(Cy(0.004, 0.004, 0.12, 5), M(0xffffff), 0, 0.41, 0.33, tun); mesh(Sp(0.035), M(0xff4f8a), 0, 0.33, 0.33, tun); }
// ---------- his backpack (open top)
const pack = new THREE.Group(); scene.add(pack);
{ const pm = M(0x2d3f78, { roughness: 0.85, side: THREE.DoubleSide }), lt = M(0x4b66b8, { roughness: 0.8 }), zip = M(0xffd400);
  const w = 0.54, h = 0.5, d = 0.42; mesh(B(w, h, 0.03), pm, 0, h / 2, d / 2, pack); mesh(B(w, h + 0.12, 0.03), pm, 0, h / 2 + 0.06, -d / 2, pack); for (const s of [-1, 1]) mesh(B(0.03, h, d), pm, s * w / 2, h / 2, 0, pack); mesh(B(w, 0.03, d), pm, 0, 0.015, 0, pack);
  mesh(B(0.4, 0.24, 0.07), lt, 0, 0.17, d / 2 + 0.04, pack); mesh(B(0.36, 0.014, 0.075), zip, 0, 0.25, d / 2 + 0.045, pack); mesh(B(w + 0.03, 0.02, 0.04), zip, 0, h, d / 2, pack);
  for (const s of [-1, 1]) { const t = mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 20, Math.PI), lt, s * (w / 2 + 0.005), 0.28, 0, pack); t.rotation.set(0, 0, -s * Math.PI / 2); }
  const l = mesh(new THREE.TorusGeometry(0.07, 0.016, 8, 16, Math.PI), lt, 0, h + 0.12, -d / 2, pack); }

// ---------- the human behind the island
const hb = makeHuman({ shirt: 0xe8a83a, legs: false }); const HS = 0.85; hb.g.scale.setScalar(HS);
const HP = V(IX, 0.12, -1.62);
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.17; }); }
function armsTo(x, z, wob = 0, t = 0) { hb.arms.forEach((a, i) => a.rotation.set(x + Math.sin(t * 10 + i * Math.PI) * wob, 0, (i ? -1 : 1) * z)); }

// ---------- cat extras
const CS = 0.6;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(l) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - l * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function happyEyes() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function face(p, q) { return Math.atan2(q.x - p.x, q.z - p.z); }
function hop(a, b, j, h = 0.35) { const p = vl(a, b, eio(j)); p.y = lerp(a.y, b.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
function loaf(k = 1) { cat.body.scale.set(0.95 + 0.13 * k, 1.15 - 0.22 * k, 1 + 0.12 * k); cat.head.position.y = 0.74 - 0.1 * k; }
const BP = V(1.08, TY, -0.88), L = V(0.5, TY, -0.74), IN = 0.22; // bag spot, cat spot beside it, how high the cat sits inside
function inside(p, dy = 0) { handles[1].rotation.x = Math.PI; cat.g.position.set(p.x, p.y + IN + dy, p.z); cat.tail.visible = false; }

globalThis.epReset = (T) => {
  drawClock5(); cup.visible = false; human.g.visible = false; lampOn(); lamp.intensity = 3; hemi.intensity = 1.5; moon.intensity = 2.3; moon.color.set(0xffe2b8);
  slide(0); bag.visible = false; bag.position.copy(BP); bag.rotation.set(0, 0, 0); bag.scale.set(1, 1, 1); stuff.visible = false; handles.forEach(h => h.rotation.x = 0); flat.visible = false; flat.rotation.set(0, 0, 0); flat.scale.set(1, 1, 1);
  spill.visible = false; hat_.visible = false; lock.visible = false; lock.position.copy(LP); lock.rotation.set(0, 0, 0); tun.visible = false; pack.visible = false; pack.rotation.set(0, 0, 0); pack.scale.set(1, 1, 1);
  hb.g.visible = true; hb.g.position.copy(HP); hb.g.rotation.set(0, 0, 0); hb.top.rotation.set(0.05, 0, 0); hb.head.rotation.set(0.12, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; }); armsTo(-0.35, 0.1);
  catMouth.visible = false; cat.tail.visible = true; cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03);
  cat.g.visible = true; cat.g.scale.setScalar(CS); cat.g.position.copy(L); cat.g.rotation.set(0, 0, 0); cat.tail.rotation.y = Math.sin(T * 5) * 0.4;
};
const LOOK = V(IX, 1.36, -1.0);
const cams = (t, D, a, b, l = LOOK, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);
// groceries in flight: k = 0 in the bag mouth, 1 landed
function spillAt(k, from) { spill.visible = true; items.forEach((o, i) => { const q = cl(k * 1.25 - i * 0.04); o.m.visible = q > 0; o.m.position.set(lerp(from.x, o.x, q), lerp(from.y, TY + o.y, q * q) + Math.sin(q * Math.PI) * 0.08, lerp(from.z, o.z, q)); o.m.rotation.set(o.r[0] + (1 - q) * 5, o.r[1], o.r[2] + (1 - q) * 4); }); }

// 0 5 p.m. One paper bag. You won't give it back.
S.push((t, D, sc) => {
  const tH = ct(sc, 'One') - 0.1, tw = ct(sc, "won't") - 0.3, tb = ct(sc, 'back.');
  if (t < tH) { drawClock5(Math.floor(t * 4) % 2 == 0); cat.g.visible = false; hb.g.visible = false; setCam(V(-0.2, 2.9, lerp(-1.85, -2.1, seg(t, 0, tH))), V(-0.2, 2.88, -3.97), 50); return; }
  const r = t - tH, d = eout(seg(r, 0, 0.3)); bag.visible = true; stuff.visible = true; bag.position.set(BP.x, lerp(TY + 0.35, TY, d * d), BP.z); armsTo(lerp(-1.35, -0.75, d), 0.12); hb.head.rotation.x = 0.2;
  OV.thump = r - 0.25;
  const j = seg(t, tw - 0.35, tw + 0.1), A = V(0.05, 0.35, -0.1); // cat jumps up from the floor
  if (j <= 0) cat.g.visible = false; else if (j < 1) { hop(A, L, j, 0.45); cat.g.rotation.y = 1.2; hunt(); } else { cat.g.rotation.y = 1.15; hunt(); loaf(0.5 * back(seg(t, tw + 0.1, tw + 0.3))); cat.pawPivot.rotation.x = -1.5 * seg(t, tb - 0.15, tb); if (t > tb - 0.1) { cat.g.rotation.y = 0.5; smug(); OV.mine = t - tb + 0.1; annoyed(); hb.head.rotation.set(0.2, -0.45, 0); } }
  cams(t - tH, D - tH, V(0.95, 1.75, 1.95), V(0.92, 1.65, 1.6));
});
// 1 So you dive in.
S.push((t, D, sc) => {
  const td = ct(sc, 'dive') - 0.05, j = seg(t, td - 0.1, td + 0.35), up = td + 1.0; bag.visible = true; stuff.visible = t < td + 0.3 || t > up;
  const top = V(BP.x - 0.3, TY + 0.85, BP.z);
  if (j < 1) { hunt(); hop(L, top, j, 0.45); cat.g.rotation.y = 1.4; cat.g.rotation.x = j > 0 ? lerp(-0.4, 2.2, j) : 0; if (j <= 0) { loaf(1); cat.g.rotation.z = Math.sin(t * 28) * 0.05; } }
  else if (t < up) { cat.g.visible = false; const r = t - td - 0.35; bag.rotation.z = Math.sin(r * 34) * 0.09; bag.position.x = BP.x + Math.sin(r * 21) * 0.025; bag.scale.y = 1 + Math.sin(r * 27) * 0.06; OV.rustle = r; }
  else { const k = back(seg(t, up, up + 0.2)); inside(BP, -0.3 * (1 - k)); hunt(); cat.head.rotation.z = Math.sin(t * 3) * 0.08; smug(); OV.mybag = t - up; }
  if (t > td + 0.3) { shockH(); armsTo(-0.9, -0.5); }
  cams(t, D, V(0.97, 1.7, 1.75), V(1.0, 1.6, 1.4));
});
// 2 And he f***ing pours you out! With the groceries!
S.push((t, D, sc) => {
  const tp = ct(sc, 'pours') - 0.2, to = ct(sc, 'out!'), tW = ct(sc, 'With') - 0.05, up = eio(seg(t, tp - 0.35, tp)), fl = eio(seg(t, tp, tp + 0.3));
  bag.visible = true; annoyed(); const fall = seg(t, to - 0.05, to + 0.22), back_ = eio(seg(t, tW + 0.7, tW + 1.0));
  const H = V(1.24, TY + 0.62, -0.98); hb.g.position.x = lerp(IX, 0.74, up); hb.g.rotation.y = 0.55 * up; bag.position.copy(vl(BP, H, up)); bag.rotation.z = fl * Math.PI; bag.position.y += fl * 0.36; stuff.visible = fl < 0.9; armsTo(lerp(-0.9, -1.75, up), 0.12);
  const mouthP = V(1.24, 1.5, -0.95), land = V(1.05, TY, -0.7);
  if (fall <= 0) { if (fl <= 0) { cat.g.position.set(bag.position.x, bag.position.y + IN, bag.position.z); cat.tail.visible = false; shock(t, tp - 0.35); } else { cat.g.position.copy(bag.position); cat.g.rotation.z = fl * Math.PI; const o = V(0, IN, 0).applyAxisAngle(V(0, 0, 1), fl * Math.PI); cat.g.position.add(o); cat.tail.visible = false; shock(t, 0); } }
  else { const y0 = 1.75; cat.g.position.set(lerp(mouthP.x, land.x, fall), lerp(y0, land.y, fall * fall), lerp(mouthP.z, land.z, fall)); cat.g.rotation.z = lerp(Math.PI, 2 * Math.PI, fall); shock(t, 0);
    if (fall >= 1) { const q = seg(t, to + 0.22, to + 0.5); loaf(2 - 1.2 * back(q)); cat.g.rotation.z = 0; OV.splat = t - to - 0.22; } }
  if (t > tW) { const k = seg(t, tW, tW + 0.5); spillAt(k, V(1.24, 1.45, -0.95)); bag.position.y += Math.sin(t * 40) * 0.03 * (1 - k); if (k > 0.75) { hat_.visible = true; hat_.position.y = 0.27; angry(1); catMouth.visible = false; OV.anger = { level: 1, t: t - tW - 0.6 }; } OV.bonk = t - tW - 0.1; }
  if (back_ > 0) { smugH(); }
  cams(t, D, V(1.0, 1.65, 1.6), V(1.0, 1.6, 1.75), V(IX, 1.42, -1.0), 50, (t > to + 0.2 && t < to + 0.35) ? 0.03 : 0);
});
// 3 So you climb back in.
S.push((t, D, sc) => {
  const tc = ct(sc, 'climb') - 0.05, j = seg(t, tc - 0.1, tc + 0.35), top = V(BP.x, TY + 0.5, BP.z); bag.visible = true; spillAt(2, BP);
  if (j < 1) { hop(L, top, j, 0.4); cat.g.rotation.y = 1.3; hat_.visible = true; j <= 0 ? angry(1) : hunt(); }
  else { const k = back(seg(t, tc + 0.35, tc + 0.6)); inside(BP, 0.28 * (1 - k)); hat_.visible = true; smug(); bag.scale.set(1 + 0.08 * Math.sin(k * Math.PI), 1 - 0.1 * (1 - k), 1); cat.g.rotation.y = lerp(1.3, 0, eout(seg(t, tc + 0.35, tc + 0.6))); OV.shuf = t - tc - 0.4; }
  if (t > tc + 0.3) { hb.eyes.forEach(e => e.scale.set(1, 0.15, 1)); hb.head.rotation.x = 0.35; armsTo(-0.3, 0.05); OV.sigh = t - tc - 0.6; } else { annoyed(); hb.head.rotation.y = -0.35; }
  cams(t, D, V(0.97, 1.65, 1.75), V(1.0, 1.55, 1.35));
});
// 4 And he f***ing folds it flat! Into the drawer!
S.push((t, D, sc) => {
  const tf = ct(sc, 'folds') - 0.25, tc = ct(sc, 'flat!') - 0.02, tI = ct(sc, 'Into') - 0.1, ts = ct(sc, 'drawer!') + 0.2, H = V(1.28, TY + 0.4, -0.95);
  annoyed(); const up = eio(seg(t, tf - 0.25, tf + 0.05)), j = seg(t, tf - 0.15, tf + 0.25);
  if (j <= 0) { inside(BP); } else if (j < 1) { hop(V(BP.x, TY + IN, BP.z), L, j, 0.45); cat.g.rotation.y = j * Math.PI * 2; } else { cat.g.position.copy(L); cat.g.rotation.y = 0.9; } shock(t, tf - 0.25);
  if (t < tc) { bag.visible = true; bag.position.copy(vl(BP, H, up)); const sq = eio(seg(t, tc - 0.3, tc)); hb.g.position.x = lerp(IX, 0.8, up); hb.g.rotation.y = 0.5 * up; bag.rotation.y = -0.75 * up * (1 - seg(t, tc - 0.08, tc)); handles.forEach(h => h.visible = true); bag.scale.set(1, 1 - 0.05 * sq, 1 - 0.95 * sq); armsTo(lerp(-0.8, -1.35, up), lerp(0.05, 0.2, sq)); }
  else { const q = eio(seg(t, tI, tI + 0.4)), w = eio(seg(t, ts - 0.35, ts - 0.1)); flat.visible = t < ts; hb.g.position.x = lerp(0.8, IX, q); hb.g.rotation.y = 0.5 * (1 - q); const a = V(1.24, H.y + 0.25, H.z), b = V(IX, 1.12, FZ + 0.26), c = V(IX, DY - 0.06, FZ - 0.0 + 0.25); flat.position.copy(vl(vl(a, b, q), c, w)); flat.rotation.x = -Math.PI / 2 * q; flat.scale.setScalar(1 - 0.12 * q);
    const o = t < ts ? eout(seg(t, tI - 0.1, tI + 0.2)) : 1 - seg(t, ts, ts + 0.08); slide(0.52 * o); if (flat.visible === false && o > 0) { flat.visible = true; flat.position.set(IX, DY - 0.06, FZ - 0.27 + 0.52 * o); }
    armsTo(lerp(-1.35, -1.1, q), 0.2); hb.top.rotation.x = lerp(0.05, 0.28, q) * (1 - seg(t, ts + 0.15, ts + 0.4)); OV.fwap = t - tc; OV.slam = t - ts - 0.06; if (t > ts) { smugH(); armsTo(-0.5, -0.1); cat.head.rotation.x = 0.3; } else if (t > tI) cat.head.rotation.x = 0.25; }
  const z = eio(seg(t, tI - 0.2, tI + 0.2)); setCam(vl(V(1.0, 1.65, 1.6), V(0.98, 1.75, 1.75), z), vl(V(IX, 1.4, -1.0), V(IX, 1.22, -0.9), z), 50, t > ts + 0.06 && t < ts + 0.2 ? 0.035 : 0);
});
// 5 So you open the drawer.
S.push((t, D, sc) => {
  const to = ct(sc, 'open') - 0.1, ti = ct(sc, 'drawer.') + 0.35, n = seg(t, to, to + 0.7), o = (Math.floor(n * 4) + eout((n * 4) % 1)) / 4; const op = n >= 1 ? 1 : o; slide(0.5 * op);
  flat.visible = op > 0.05; flat.rotation.x = -Math.PI / 2; flat.scale.setScalar(0.88); flat.position.set(IX, DY - 0.06, FZ - 0.27 + 0.5 * op);
  const A = V(0.82, TY, -0.66), C = V(IX, DY - 0.05, FZ + 0.25), j = seg(t, ti, ti + 0.35);
  if (j <= 0) { cat.g.position.copy(A); cat.g.rotation.y = 0.35; cat.g.rotation.x = 0.22; cat.pawPivot.rotation.x = -0.5 + Math.sin(t * 20) * 0.5; hunt(); cat.head.rotation.x = 0.3; OV.scr = n > 0 && n < 1 ? t - to : undefined; }
  else if (j < 1) { hop(A, C, j, 0.35); hunt(); } else { cat.g.position.copy(C); const k = back(seg(t, ti + 0.35, ti + 0.6)); loaf(k); smug(); OV.crin = t - ti - 0.35; OV.found = t - ti - 0.5; }
  if (t > to + 0.4) { shockH(); hb.head.rotation.x = 0.35; armsTo(-0.7, -0.5); } else { hb.head.rotation.set(-0.05, 0.7, 0); armsTo(-0.2, 0.05); }
  cams(t, D, V(0.95, 1.8, 1.75), V(1.0, 1.75, 1.9), V(IX, lerp(1.2, 0.98, eio(seg(t, to + 0.4, ti + 0.3))), -0.85));
});
// 6 And he f***ing puts a baby lock on it!
S.push((t, D, sc) => {
  const tb = ct(sc, 'baby') - 0.3, tk = ct(sc, 'lock') + 0.12, tr = tk + 0.65, A = V(0.62, TY, -0.66);
  cat.g.position.copy(A); cat.g.rotation.y = 0.5; shock(t, 0); lock.visible = t > tb;
  const k = seg(t, tb, tk), e = k * k, from = V(IX + 0.3, 1.45, -0.75); lock.position.copy(vl(from, LP, e)); lock.position.z += Math.sin(k * Math.PI) * 0.2; lock.scale.setScalar(1.15 * (1 + 0.5 * Math.sin(k * Math.PI))); 
  annoyed(); hb.arms[1].rotation.set(lerp(-1.5, -1.0, k), 0, -0.15); hb.arms[0].rotation.set(-0.4, 0, 0); hb.top.rotation.x = 0.28 * Math.sin(Math.min(1, k) * Math.PI * 0.5) * (1 - seg(t, tk + 0.2, tk + 0.45));
  if (t > tk) { OV.click = t - tk; smugH(); hb.arms[1].rotation.x = lerp(-1.0, -0.4, seg(t, tk + 0.2, tk + 0.45)); }
  if (t > tr) { const r = t - tr; cat.g.position.x = 0.78; cat.g.rotation.set(0.28, 0.35, 0); catMouth.visible = false; angry(2); cat.head.rotation.x = 0.25; cat.pawPivot.rotation.x = -0.6 + Math.sin(r * 28) * 0.6; slide(Math.abs(Math.sin(r * 28)) * 0.02); lock.rotation.z = Math.sin(r * 28) * 0.1; OV.rattle = r; OV.anger = { level: 2, t: r - 0.1 }; }
  const z = eio(seg(t, tk - 0.1, tk + 0.3)); setCam(vl(V(0.98, 1.65, 1.7), V(0.97, 1.45, 1.2), z), vl(V(IX, 1.25, -0.9), V(0.97, 1.08, -0.85), z), 50, t > tk && t < tk + 0.12 ? 0.025 : 0);
});
// 7 He buys you a 35 dollar tunnel.
const TP = V(1.4, TY, -0.84), PP = V(0.5, TY, -0.9), MID = V(0.84, TY, -0.72);
function setTun(y = 0) { tun.visible = true; tun.position.set(TP.x, TP.y + y, TP.z); tun.rotation.y = -0.75; }
S.push((t, D, sc) => {
  const t3 = ct(sc, '35') - 0.1, d = seg(t, 0.1, 0.45); setTun(lerp(0.5, 0, d * d)); tun.scale.setScalar(1); pack.visible = true; pack.position.copy(PP); pack.rotation.y = 0.25; lock.visible = true;
  smugH(); hb.arms[1].rotation.set(lerp(-1.6, -1.1, d), 0, 0.1); hb.arms[0].rotation.set(lerp(-1.6, -0.5, d), 0, 0.2); hb.head.rotation.set(0.18, 0.2, 0);
  if (t > t3) OV.price = t - t3; if (d >= 1) OV.tcr = t - 0.45;
  cat.g.position.copy(MID); cat.g.rotation.y = lerp(0.2, 1.0, eout(seg(t, 0.3, 0.6))); cat.eyes.forEach(e => e.scale.setScalar(1.3));
  cams(t, D, V(1.0, 1.75, 2.0), V(0.94, 1.65, 1.9), V(0.95, 1.36, -1.0));
});
// 8 You sniff it... and steal his backpack.
S.push((t, D, sc) => {
  const ta = ct(sc, 'and') - 0.05, tb = ct(sc, 'backpack.') - 0.1; setTun(); pack.visible = true; pack.position.copy(PP); pack.rotation.y = 0.25; lock.visible = true;
  const SN = V(0.98, TY, -0.66), top = V(PP.x, TY + 0.5, PP.z);
  if (t < ta) { const w = seg(t, 0, 0.35); cat.g.position.copy(vl(MID, SN, eio(w))); if (w < 1) catWalk(t); cat.g.rotation.y = 1.25; if (w >= 1) { cat.g.rotation.x = 0.12; cat.head.rotation.set(0.12, 0, Math.sin(t * 12) * 0.08); OV.sniff = t - 0.35; } smugH(); hb.head.rotation.set(0.2, 0.2, 0); }
  else { const w = seg(t, ta, tb - 0.1), j = seg(t, tb - 0.1, tb + 0.25), E = V(0.78, TY, -0.66);
    if (w < 1) { cat.g.position.copy(vl(SN, E, w)); catWalk(t); cat.g.rotation.y = -1.4; smug(); } else if (j < 1) { hop(E, top, j, 0.35); cat.g.rotation.y = -1.4; hunt(); }
    else { const k = back(seg(t, tb + 0.25, tb + 0.5)); inside(PP, 0.28 * (1 - k)); cat.g.rotation.y = lerp(-1.4, 0.2, eout(seg(t, tb + 0.25, tb + 0.5))); pack.scale.y = 1 - 0.08 * (1 - k); smug(); OV.plop = t - tb - 0.25; }
    if (t > tb + 0.2) { shockH(); armsTo(-1.0, -0.4); hb.head.rotation.set(0.25, -0.45, 0); OV.hey = t - tb - 0.5; } else { hb.head.rotation.set(0.2, lerp(0.2, -0.4, w), 0); } }
  cams(t, D, V(0.94, 1.65, 1.9), V(0.82, 1.65, 1.8), V(lerp(0.95, 0.8, eio(seg(t, 0, D))), 1.36, -1.0));
});
// 9 You won't give it back. (tug of war over the backpack, loops to the top)
S.push((t, D, sc) => {
  const tb = ct(sc, 'back.'), P = V(1.0, TY, -0.86), tug = t < tb ? Math.sin(t * 13) : 0, k = eout(seg(t, tb, tb + 0.2)); pack.visible = true; pack.position.copy(P); pack.position.x += tug * 0.05; pack.position.y += (t < tb ? 0.05 + 0.04 * tug : 0); pack.rotation.z = tug * 0.07;
  inside(pack.position); cat.g.rotation.z = pack.rotation.z; t < tb ? angry(0) : happyEyes(); cat.head.rotation.z = Math.sin(t * 2) * 0.06; lock.visible = true;
  if (t < tb) { annoyed(); armsTo(-1.05 + tug * 0.08, 0.08); hb.top.rotation.x = 0.12; OV.tug = t; } else { hb.eyes.forEach(e => e.scale.set(1, 0.15, 1)); armsTo(lerp(-1.05, -0.2, k), 0.05); hb.head.rotation.x = lerp(0.12, 0.45, k); hb.top.rotation.x = 0.15 * k; OV.prr = t - tb; OV.badge = t - tb - 0.1; }
  cams(t, D, V(1.0, 1.55, 1.2), V(1.0, 1.65, 1.6), V(IX, 1.4, -1.0));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.font = `700 ${size}px Pop`; const hw = ctx.measureText(txt).width / 2 + size / 8; x = Math.min(845 - hw, Math.max(35 + hw, x)); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
const pk = x => back(Math.min(1, Math.max(0, x) / 0.14));
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '5 P.M. VS ONE PAPER BAG'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 340); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const cy = y => Math.max(300, y);
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  const bagXY = () => { bag.updateMatrixWorld(true); return toScreen(bag.localToWorld(V(0, 0.3, 0))); };
  const P = (k, d, txt, xy, dx, dy, size, rot, col) => { if (on(k, d)) pop2d(ctx, txt, xy[0] + dx, cy(xy[1] + dy), size, rot, pk(OV[k]), col); };
  const flick = (k, d, words, xy, dx, dy, size, col, sp = 7) => { if (on(k, d)) { const n = Math.floor(OV[k] * sp); pop2d(ctx, words[n % words.length], xy[0] + (n % 2 ? dx : -dx), cy(xy[1] + dy - (n % 2) * 30), size, n % 2 ? 0.1 : -0.1, 1, col); } };
  P('thump', 0.7, 'THUMP', bagXY(), 0, -330, 100, -0.06, '#ffd400');
  P('mine', 99, 'mine.', headXY(), 0, -190, 100, -0.08, '#ffd400');
  flick('rustle', 99, ['crinkle', 'RUSTLE', 'crunch'], bagXY(), 130, -260, 100, '#ffe2b0');
  P('mybag', 99, 'my bag', headXY(), -10, -230, 105, -0.08, '#ffd400');
  P('splat', 0.55, 'SPLAT', headXY(), 0, -220, 130, -0.08, '#ffd400');
  flick('bonk', 0.6, ['bonk', 'BONK', 'bonk'], headXY(), 190, -170, 95, '#ffd400', 6);
  P('shuf', 99, 'crinkle', headXY(), -190, -170, 80, -0.1, '#ffe2b0');
  P('sigh', 99, 'sigh...', humXY(), 190, -190, 80, 0.06, '#fff');
  P('fwap', 0.6, 'FWAP', humXY(), 60, 330, 140, -0.06, '#ffd400');
  P('slam', 99, 'SLAM', toScreen(V(IX, DY, FZ)), 0, 130, 140, -0.05, '#ffd400');
  flick('scr', 99, ['scrape', 'SCRAPE'], headXY(), 60, -200, 90, '#fff0c0');
  P('crin', 99, 'crinkle', headXY(), 200, -110, 75, 0.1, '#ffe2b0');
  P('found', 99, 'my bag!', headXY(), -40, -200, 100, -0.08, '#ffd400');
  P('click', 0.6, 'CLICK!', toScreen(LP), 0, 190, 130, -0.06, '#ff9ad0');
  flick('rattle', 99, ['rattle', 'RATTLE'], toScreen(LP), 70, 210, 90, '#fff');
  if (on('price')) { const s = pk(OV.price); ctx.save(); ctx.translate(650, 900); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(90, -70); ctx.lineTo(150, 0); ctx.lineTo(90, 70); ctx.lineTo(-150, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(100, 0, 13, 0, 7); ctx.fill(); ctx.font = '700 105px Pop'; ctx.fillText('$35', -30, 38); ctx.restore(); }
  flick('sniff', 99, ['sniff', 'sniff'], headXY(), 60, -190, 80, '#fff', 4);
  P('plop', 0.8, 'PLOP', headXY(), 60, -190, 115, -0.1, '#ffd400');
  P('hey', 99, 'HEY!', humXY(), 190, -170, 110, 0.06, '#fff');
  flick('tug', 99, ['GRRR', 'grrr'], headXY(), 170, -150, 85, '#ff9a8a', 5);
  if (on('badge')) { const s = pk(OV.badge); ctx.save(); ctx.translate(430, 1480); ctx.scale(s, s); ctx.font = '700 84px Pop'; const a = 'YOUR BAG NOW', w = ctx.measureText(a).width; ctx.fillStyle = '#e8283a'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2 - 34, -66, w + 68, 116, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillText(a, 0, 22); ctx.restore(); }
  P('prr', 99, 'prrr', headXY(), 200, -120, 85, 0.1, '#ffd400');
  if (OV.anger && OV.anger.t > 0) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger.t / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 200), cy(y - 110)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.restore();
};
