// EP16 — Wrapping paper (Dale-style arms race: he wraps the presents, the cat "helps")

// ---------- evening look, clock 8:00 PM
function drawClock8(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '8:00' : '8 00', 220, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 200); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Cy = (rt, rb, h, s = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);

// ---------- wrapping paper: green with white stars and red dots
function paperTex(rx, ry) { const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#2f9e5a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 32 + i * 64, y = 32 + j * 64; if ((i + j) % 2) { g.fillStyle = '#e8283a'; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); }
    else { g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 8 : 20, a = k * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; }
const GX = 1.0, GZ = -0.6;                     // middle of the paper on the floor
const paper = mesh(new THREE.PlaneGeometry(1.4, 0.85), new THREE.MeshStandardMaterial({ map: paperTex(3.2, 2), roughness: 0.6, side: THREE.DoubleSide }), GX, 0.03, GZ); paper.rotation.x = -Math.PI / 2;
const roll = mesh(Cy(0.06, 0.06, 0.9, 20), new THREE.MeshStandardMaterial({ map: paperTex(1, 2), roughness: 0.6 }), GX - 0.72, 0.085, GZ); roll.rotation.x = Math.PI / 2;

// ---------- presents still waiting (plain brown boxes) + the one he is working on
const brown = M(0xc8955a, { roughness: 0.9 }), tapeM = M(0xe9d7a8, { roughness: 0.4 });
const stack = new THREE.Group(); scene.add(stack);
for (const [x, y, z, w, h, d, r] of [[1.85, 0.17, -1.5, 0.5, 0.34, 0.45, 0.1], [1.9, 0.46, -1.52, 0.36, 0.24, 0.34, -0.2], [1.84, 0.67, -1.5, 0.24, 0.18, 0.24, 0.3], [2.4, 0.22, -1.6, 0.44, 0.44, 0.4, -0.15], [2.38, 0.55, -1.6, 0.3, 0.22, 0.3, 0.2]]) {
  const b = mesh(B(w, h, d), brown, x, y, z, stack); b.rotation.y = r; const tp = mesh(B(0.06, h + 0.006, d + 0.006), tapeM, 0, 0, 0, b); }
const gift = new THREE.Group(); scene.add(gift); mesh(B(0.34, 0.22, 0.28), brown, 0, 0.11, 0, gift); mesh(B(0.05, 0.226, 0.286), tapeM, 0, 0.11, 0, gift);

// ---------- small christmas tree in the background
const tree = new THREE.Group(); scene.add(tree); tree.position.set(0.12, 0, -2.35); tree.scale.setScalar(0.85);
mesh(Cy(0.08, 0.1, 0.45, 12), M(0x6b4426), 0, 0.22, 0, tree);
{ const T4 = [[0.4, 0.75, 0.7], [0.85, 0.65, 0.54], [1.22, 0.55, 0.38], [1.55, 0.5, 0.24]], pine = M(0x1f7a3f, { roughness: 0.85 });
  for (const [y0, h, r] of T4) mesh(new THREE.ConeGeometry(r, h, 22), pine, 0, y0 + h / 2, 0, tree); }
const tstar = mesh(new THREE.OctahedronGeometry(0.11), new THREE.MeshStandardMaterial({ color: 0xffd400, emissive: 0xffc400, emissiveIntensity: 1.2 }), 0, 2.1, 0, tree);
const LCOL = [0xff3030, 0xffd400, 0x40a0ff, 0xff60d0]; const lights = [];
for (let k = 0; k < 30; k++) { const y = 0.48 + k * 0.05, a = k * 0.95; let r = 0; for (const [y0, h, R] of [[0.4, 0.75, 0.7], [0.85, 0.65, 0.54], [1.22, 0.55, 0.38], [1.55, 0.5, 0.24]]) if (y >= y0 && y <= y0 + h) r = Math.max(r, R * (1 - (y - y0) / h)); r = r * 1.05 + 0.02;
  const l = mesh(new THREE.SphereGeometry(0.032, 8, 6), new THREE.MeshBasicMaterial({ color: LCOL[k % 4], toneMapped: false }), Math.sin(a) * r, y, Math.cos(a) * r, tree); l.castShadow = false; lights.push(l); }
const glow = new THREE.PointLight(0xffc880, 2.5, 5, 1.5); glow.position.set(1.0, 1.7, 0.3); scene.add(glow);

// ---------- the human, sitting cross-legged on the floor behind the paper
const hb = makeHuman({ shirt: 0xb83a4b, legs: false }); const HS = 0.85; hb.g.scale.setScalar(HS);
for (const s of [-1, 1]) { const th = mesh(new THREE.CapsuleGeometry(0.11, 0.36, 8, 12), M(0x5a6f8f), 0.27 * s, 0.93, 0.16, hb.g); th.rotation.set(Math.PI / 2, 0, -0.75 * s);
  const sh = mesh(new THREE.CapsuleGeometry(0.09, 0.34, 8, 12), M(0x5a6f8f), 0.14 * s, 0.9, 0.36, hb.g); sh.rotation.set(0, 0, Math.PI / 2 - 0.1 * s); }
const HP = V(GX, 0.1 - 0.9 * HS, -1.5);
const handR = new THREE.Object3D(); handR.position.set(0, -0.64, 0.02); hb.arms[0].add(handR);
// tape gun
const gun = new THREE.Group(); handR.add(gun); gun.rotation.x = Math.PI / 2; gun.scale.setScalar(1.25);
{ const rm = M(0xe8283a, { roughness: 0.35 }), km = M(0x222222);
  mesh(B(0.07, 0.2, 0.08), km, 0, -0.02, 0, gun).rotation.x = 0.2; mesh(B(0.08, 0.07, 0.4), rm, 0, 0.11, 0.1, gun);
  const t = mesh(new THREE.TorusGeometry(0.09, 0.045, 12, 24), tapeM, 0, 0.21, 0.02, gun); t.rotation.y = Math.PI / 2;
  mesh(B(0.1, 0.1, 0.03), M(0xc8ccd4, { metalness: 0.7, roughness: 0.3 }), 0, 0.1, 0.31, gun); }
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.17; }); }
function armsTo(x, z, wob = 0, t = 0) { hb.arms.forEach((a, i) => a.rotation.set(x + Math.sin(t * 10 + i * Math.PI) * wob, 0, (i ? -1 : 1) * z)); }
function working(t) { armsTo(-0.95, 0.25, 0.12, t); hb.head.rotation.x = 0.35; }

// ---------- cat wrapped as a present (parcel round the body, head sticks out) + tag
const parcel = new THREE.Group(); scene.add(parcel);
{ const pm = new THREE.MeshStandardMaterial({ map: paperTex(1.6, 1), roughness: 0.6 }), rib = M(0xe8283a, { roughness: 0.4 });
  mesh(B(0.5, 0.29, 0.44), pm, 0, 0.145, 0, parcel); mesh(B(0.07, 0.296, 0.446), rib, 0, 0.146, 0, parcel); mesh(B(0.506, 0.05, 0.446), rib, 0, 0.12, 0, parcel);
  const tag = mesh(new THREE.PlaneGeometry(0.2, 0.11), new THREE.MeshBasicMaterial({ map: canvasTex(256, 140, (g, w, h) => { g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.font = '700 44px Pop'; g.textAlign = 'center'; g.fillText('TO:', w / 2, 56); g.fillText('GRANDMA', w / 2, 108); }) }), 0.14, 0.2, 0.226, parcel); tag.rotation.z = -0.12; tag.castShadow = false; }

// ---------- roll of tape + the strip that unrolls
const troll = new THREE.Group(); scene.add(troll); mesh(new THREE.TorusGeometry(0.06, 0.028, 12, 24), tapeM, 0, 0, 0, troll);
const strand = mesh(B(0.045, 0.006, 1), M(0xfff0c0, { roughness: 0.15, transparent: true, opacity: 0.85 }), 0, 0, 0); strand.castShadow = false;
function stretch(a, b) { strand.visible = true; strand.position.copy(a).add(b).multiplyScalar(0.5); strand.scale.set(1, 1, a.distanceTo(b)); strand.lookAt(b); }
const bits = new THREE.Group(); cat.g.add(bits); // tape stuck on the cat
for (const [x, y, z, rx, rz] of [[0.02, 0.36, 0.31, 0, 0.7], [-0.1, 0.5, 0.25, -0.3, -0.5]]) { const s = mesh(B(0.34, 0.07, 0.012), M(0xfff0c0, { roughness: 0.4, emissive: 0xb8a060, emissiveIntensity: 0.5 }), x, y, z, bits); s.rotation.set(rx, 0, rz); }

// ---------- ribbon: spool, loose curl, loops round the cat, and the bow on its head
const redM = M(0xff3048, { roughness: 0.35, side: THREE.DoubleSide });
const spool = new THREE.Group(); scene.add(spool); { mesh(Cy(0.09, 0.09, 0.07, 24), redM, 0, 0.05, 0, spool); for (const y of [0.01, 0.09]) mesh(Cy(0.12, 0.12, 0.015, 24), M(0xf5f0e0), 0, y, 0, spool); }
const curl = new THREE.Group(); scene.add(curl);
{ const pts = []; for (let i = 0; i <= 24; i++) pts.push(V(i * 0.025, 0.05 + Math.abs(Math.sin(i * 0.8)) * 0.07, Math.sin(i * 0.9) * 0.1)); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 100, 0.014, 6), redM, 0, 0, 0, curl); }
const loops = new THREE.Group(); cat.g.add(loops);
for (const [y, r, rx, rz] of [[0.3, 0.34, 0.3, 0.2], [0.42, 0.33, -0.35, -0.25], [0.2, 0.35, 0.15, -0.3]]) { const l = mesh(new THREE.TorusGeometry(r, 0.02, 8, 40), redM, 0, y, 0, loops); l.rotation.set(Math.PI / 2 + rx, rz, 0); }
const bow = new THREE.Group(); cat.head.add(bow); bow.position.set(0, 0.27, 0.06);
for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.095, 0.04, 10, 24), redM, 0.125 * s, 0.05, 0, bow); l.scale.set(1.25, 0.85, 1); l.rotation.z = 0.25 * s; const tl = mesh(B(0.06, 0.2, 0.015), redM, 0.08 * s, -0.07, 0.17, bow); tl.rotation.set(-0.55, 0, 0.5 * s); }
mesh(new THREE.SphereGeometry(0.055, 12, 8), redM, 0, 0.05, 0.02, bow);

// ---------- the $40 robot fish
const fish = new THREE.Group(); scene.add(fish); const ftail = new THREE.Group();
{ const fm = M(0x3aa0ff, { roughness: 0.3 }), or = M(0xff9a2a); const b = mesh(new THREE.SphereGeometry(0.16, 24, 16), fm, 0, 0, 0, fish); b.scale.set(1.5, 0.85, 0.6);
  const bl = mesh(new THREE.SphereGeometry(0.14, 20, 14), M(0xe8f4ff), 0.02, -0.035, 0, fish); bl.scale.set(1.45, 0.75, 0.6);
  const e = mesh(new THREE.SphereGeometry(0.042, 14, 10), M(0xffffff), 0.14, 0.04, 0.075, fish); mesh(new THREE.SphereGeometry(0.022, 10, 8), M(0x111111), 0.15, 0.04, 0.112, fish);
  mesh(new THREE.ConeGeometry(0.07, 0.14, 4), or, 0, 0.15, 0, fish).scale.z = 0.3; ftail.position.set(-0.21, 0, 0); fish.add(ftail);
  for (const s of [-1, 1]) { const c = mesh(new THREE.ConeGeometry(0.075, 0.2, 4), or, -0.07, 0.06 * s, 0, ftail); c.rotation.z = s > 0 ? -2.3 + Math.PI : 2.3; c.scale.z = 0.25; } }
const FP = V(1.36, 0.13, -0.1);
function flop(t, p = FP) { fish.visible = true; fish.position.copy(p); const f = Math.abs(Math.sin(t * 9)); fish.position.y = p.y + f * 0.12; fish.rotation.set(0, -0.35, Math.sin(t * 18) * 0.3); ftail.rotation.y = Math.sin(t * 26) * 0.8; }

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
const ON = V(GX, 0.03, GZ + 0.02), OFF = V(0.35, 0, 0.0);
const headW = () => { cat.g.updateMatrixWorld(true); return cat.head.localToWorld(V(0, -0.12, 0.3)); };

globalThis.epReset = (T) => {
  drawClock8(); cup.visible = false; human.g.visible = false; lampOn(); hemi.intensity = 0.95; moon.intensity = 1.4;
  lights.forEach((l, k) => l.material.color.setHex(LCOL[(k + Math.floor(T * 2)) % 4]));
  paper.visible = true; paper.scale.set(1, 1, 1); paper.position.set(GX, 0.03, GZ); roll.visible = true; roll.position.set(GX - 0.72, 0.085, GZ); roll.rotation.set(Math.PI / 2, 0, 0);
  gift.visible = false; gift.position.set(GX, 0.03, GZ - 0.1); gift.rotation.set(0, 0.15, 0); gun.visible = false; parcel.visible = false; parcel.scale.set(1, 1, 1);
  troll.visible = false; troll.rotation.set(0, 0, 0); strand.visible = false; bits.visible = false; spool.visible = false; spool.position.set(1.5, 0.03, -0.35); spool.rotation.set(0, 0, 0); curl.visible = false; loops.visible = false; bow.visible = false; bow.scale.setScalar(1); fish.visible = false;
  hb.g.visible = true; hb.g.position.copy(HP); hb.g.rotation.set(0, 0, 0); hb.top.rotation.set(0.08, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0);
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; }); armsTo(-0.5, 0.25);
  catMouth.visible = false; cat.tail.visible = true; cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03);
  cat.g.visible = true; cat.g.scale.setScalar(CS); cat.g.position.copy(ON); cat.g.rotation.set(0, 0, 0); cat.tail.rotation.y = Math.sin(T * 5) * 0.4;
};
const LOOK = V(GX, 0.42, -0.9);
const cams = (t, D, a, b, l = LOOK, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);

// 0 8 p.m. He's wrapping presents. You won't let him finish.
S.push((t, D, sc) => {
  const tH = ct(sc, "He's") - 0.1, tw = ct(sc, "won't") - 0.3, tf = ct(sc, 'finish.');
  if (t < tH) { drawClock8(Math.floor(t * 4) % 2 == 0); cat.g.visible = false; hb.g.visible = false;
    setCam(V(-0.2, 2.9, lerp(-1.85, -2.1, seg(t, 0, tH))), V(-0.2, 2.88, -3.97), 50); return; }
  gift.visible = true; working(t); spool.visible = true;
  const a = seg(t, tw - 0.3, tw + 0.5), from = V(-0.6, 0, 0.25), to = V(0.64, 0, 0.02);
  cat.g.position.copy(vl(from, to, eio(a))); if (a > 0 && a < 1) catWalk(t); cat.g.rotation.y = a < 1 ? Math.PI / 2 : lerp(Math.PI / 2, 2.3, eout(seg(t, tw + 0.5, tw + 0.7)));
  if (t > tw + 0.5) { hunt(); hb.head.rotation.set(0.2, -0.5, 0); annoyed(); }
  if (t > tf - 0.1) { const k = eout(seg(t, tf - 0.1, tf + 0.15)); loaf(k); cat.g.rotation.y = 0.5; smug(); OV.help = t - tf + 0.1; }
  cams(t - tH, D - tH, V(1.0, 1.55, 2.6), V(0.95, 1.4, 2.15), V(0.97, 0.6, -1.0));
});
// 1 So you sit on the paper.
S.push((t, D, sc) => {
  const ts = ct(sc, 'sit') - 0.05, j = seg(t, ts - 0.25, ts + 0.15), a = V(0.64, 0, 0.02); gift.visible = t < ts + 0.05 || false;
  gift.visible = true; const push = eout(seg(t, ts + 0.08, ts + 0.35)); gift.position.x = lerp(GX, GX + 0.5, push); gift.rotation.y = 0.15 + push * 1.2;
  if (j < 1) { hop(a, ON, j, 0.3); cat.g.rotation.y = face(a, ON); hunt(); } else { const k = back(seg(t, ts + 0.15, ts + 0.4)); loaf(k); cat.g.rotation.y = lerp(1.9, 0, eout(seg(t, ts + 0.15, ts + 0.35))); smug(); OV.plop = t - ts - 0.15; OV.crin = t - ts - 0.15; }
  if (t > ts + 0.2) { shockH(); armsTo(-0.6, 0.8); hb.head.rotation.x = 0.3; } else working(t);
  cams(t, D, V(1.05, 1.25, 1.9), V(1.0, 1.1, 1.5), V(GX, 0.45, -0.9));
});
// 2 And he f***ing wraps you too!
S.push((t, D, sc) => {
  const tm = ct(sc, 'wraps') + 0.1, tt = ct(sc, 'too!') + 0.1, w = seg(t, tm - 0.15, tt);
  gift.visible = true; gift.position.x = GX + 0.5; annoyed(); hb.head.rotation.x = 0.35;
  if (w < 1) { armsTo(-1.05, 0.15, w > 0 ? 0.35 : 0.05, t * 2); loaf(1); paper.scale.set(1 - 0.55 * w, 1, 1); if (w > 0) { OV.wrapfx = t - tm; cat.g.rotation.y = w * Math.PI * 4; shock(t, tm - 0.15); } else smug(); }
  else { paper.visible = false; }
  if (w > 0.45) { parcel.visible = true; cat.tail.visible = false; const k = back(seg(t, lerp(tm - 0.15, tt, 0.45), tt)); parcel.position.copy(ON); parcel.scale.set(1, Math.max(0.05, k), 1); parcel.rotation.y = cat.g.rotation.y; loaf(1); cat.body.scale.multiplyScalar(0.8); }
  if (w >= 1) { parcel.rotation.y = cat.g.rotation.y = 0; cat.body.scale.set(0.7, 0.8, 0.6); cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); cat.g.rotation.z = parcel.rotation.z = Math.sin(t * 22) * 0.04 * seg(t, tt + 0.5, tt + 0.6); smugH(); armsTo(-0.5, 0.75); OV.tada = t - tt; }
  else { parcel.rotation.z = 0; }
  cams(t, D, V(1.0, 1.15, 1.65), V(1.0, 1.0, 1.2), V(GX, 0.45, -0.85));
});
// 3 So you steal the tape.
S.push((t, D, sc) => {
  const ts = ct(sc, 'steal') - 0.02, k = seg(t, ts, ts + 1.0); gift.visible = true; gift.position.set(GX, 0.03, GZ - 0.1);
  troll.visible = true; const A = V(1.4, 0, -0.25), Z = V(0.68, 0, 0.1), tp0 = V(1.2, 0.07, -0.35);
  const p = k < 1 ? vl(A, Z, eio(k)) : Z.clone(); cat.g.position.copy(p); cat.g.rotation.y = k < 1 ? -1.25 : lerp(-1.25, 0.25, eout(seg(t, ts + 1.0, ts + 1.2)));
  if (t < ts) { hunt(); troll.position.copy(tp0); troll.rotation.x = Math.PI / 2; cat.g.position.y = 0; }
  else { if (k < 1) catWalk(t, 2.5); const h = headW(); troll.position.copy(h); troll.rotation.set(0.2, cat.g.rotation.y, 0); stretch(V(1.28, 0.14, -0.72), h); k < 1 ? hunt() : smug(); OV.zip = t - ts; bits.visible = t > ts + 0.5; }
  if (t > ts + 0.3) { shockH(); hb.arms[1].rotation.set(-1.2, 0, 0.1); hb.arms[0].rotation.set(-1.3, 0, -0.3); hb.head.rotation.y = -0.4; } else { working(t); }
  cams(t, D, V(1.05, 1.15, 2.0), V(0.92, 1.1, 1.85), V(0.95, 0.42, -0.8));
});
// 4 And he f***ing pulls out a tape gun! Fully loaded!
S.push((t, D, sc) => {
  const tm = ct(sc, 'gun!') - 0.1, tF = ct(sc, 'Fully') - 0.05, tS = tF + 0.75;
  gift.visible = true; gift.position.set(GX + 0.12, 0.03, GZ - 0.15); bits.visible = true; annoyed();
  const Z = V(0.68, 0, 0.1); cat.g.position.copy(Z); troll.visible = t < tm + 0.15; troll.position.copy(headW()); if (!troll.visible) { troll.visible = true; const f = t - tm - 0.15; troll.position.set(0.85 + f * 0.3, Math.max(0.03, 0.35 - 4.9 * f * f), 0.3); if (troll.position.y <= 0.03) troll.rotation.x = Math.PI / 2; }
  cat.g.rotation.y = t < tm ? 0.25 : lerp(0.25, 2.45, eout(seg(t, tm, tm + 0.2))); t < tm ? smug() : shock(t, tm);
  const up = eout(seg(t, tm - 0.35, tm)); gun.visible = t > tm - 0.4;
  hb.arms[0].rotation.set(lerp(0.6, -2.35, up), 0, lerp(0.1, -0.15, up)); hb.arms[1].rotation.set(-0.3, 0, -0.35);
  if (t > tm) { OV.chk = t - tm; hb.head.rotation.set(-0.05, -0.25, 0); }
  if (t > tF) { hb.arms[0].rotation.x = -1.5; hb.arms[0].rotation.z = -0.15 + Math.sin(t * 30) * 0.02; smugH(); OV.loaded = t - tF; }
  const z = eio(seg(t, tm - 0.2, tm + 0.3)), q = eio(seg(t, tF - 0.1, tF + 0.2));
  setCam(vl(vl(V(0.95, 1.2, 1.9), V(0.85, 1.0, 1.75), z), V(0.82, 0.85, 1.45), q), vl(V(0.95, 0.6, -0.9), V(0.92, 0.6, -1.0), z), 50, t > tm && t < tm + 0.15 ? 0.03 : 0);
});
// 5 So you attack the ribbon.
S.push((t, D, sc) => {
  const ta = ct(sc, 'attack') - 0.05, j = seg(t, ta - 0.2, ta + 0.2); gift.visible = true; gift.position.set(GX - 0.1, 0.03, GZ - 0.2); spool.visible = true; spool.position.set(1.5, 0.03, -0.3); curl.visible = j < 1; curl.position.set(0.9, 0.03, -0.15); curl.rotation.y = Math.sin(t * 3) * 0.06;
  const A = V(0.62, 0, 0.1), P = V(1.0, 0.03, -0.15);
  if (j < 1) { hunt(); hop(A, P, j, 0.35); cat.g.rotation.y = face(A, P); if (t < ta - 0.2) { loaf(1); cat.g.rotation.z = Math.sin(t * 28) * 0.06; } }
  else { const r = t - ta - 0.2; loops.visible = true; loops.rotation.y = r * 9; cat.g.position.copy(P); cat.g.position.x += Math.sin(r * 7) * 0.08; cat.g.position.y += 0.1 + Math.abs(Math.sin(r * 11)) * 0.1; cat.g.rotation.set(Math.sin(r * 13) * 0.35, r * 5, Math.sin(r * 9) * 0.5); cat.pawPivot.rotation.x = -1.8 + Math.sin(r * 25) * 0.6; hunt(); catMouth.visible = true; catMouth.scale.set(1.2, 1.2, 0.4); OV.fight = r; spool.position.x = 1.5 + Math.sin(r * 12) * 0.03; spool.rotation.y = r * 12; stretch(V(1.45, 0.08, -0.3), cat.g.position.clone().add(V(0, 0.15, 0))); strand.visible = false; }
  if (t > ta + 0.3) { shockH(); armsTo(-0.6, 0.7); hb.head.rotation.x = 0.3; } else working(t);
  cams(t, D, V(1.0, 1.15, 1.9), V(1.0, 1.0, 1.6), V(GX, 0.45, -0.8), 50, t > ta + 0.2 ? 0.008 : 0);
});
// 6 And he f***ing ties it on your head!
S.push((t, D, sc) => {
  const tm = ct(sc, 'ties') + 0.15, th = ct(sc, 'head!') + 0.05; gift.visible = true; gift.position.set(GX - 0.55, 0.03, GZ - 0.25);
  cat.g.position.set(GX, 0.03, -0.72); loaf(1); annoyed(); hb.head.rotation.x = 0.4;
  if (t < th) { loops.visible = t < tm; loops.rotation.y = t * 8; armsTo(-1.25, 0.1, t > tm - 0.2 ? 0.2 : 0.05, t * 2); shock(t, 0); cat.g.rotation.z = Math.sin(t * 26) * 0.05; if (t > tm) { bow.visible = true; bow.scale.set(0.3 + 0.5 * seg(t, tm, th), 0.3, 0.6); } }
  else { bow.visible = true; bow.scale.setScalar(1.25 * back(seg(t, th, th + 0.2))); smugH(); armsTo(-0.4, 0.9); angry(1); OV.pretty = t - th; OV.anger = { level: 1, t: t - th - 0.4 }; cat.head.rotation.z = Math.sin(t * 2) * 0.06; }
  cams(t, D, V(1.0, 1.1, 1.35), V(1.0, 0.95, 0.85), V(GX, 0.55, -0.85));
});
// 7 He buys you a 40 dollar robot fish.
S.push((t, D, sc) => {
  const t4 = ct(sc, '40') - 0.1; gift.visible = true; gift.position.set(GX - 0.1, 0.03, GZ - 0.2); bow.visible = true; smugH();
  const drop = seg(t, 0.15, 0.5); if (drop < 1) { flop(0); fish.position.copy(vl(V(1.25, 0.75, -0.8), FP, drop)); } else flop(t);
  hb.arms[1].rotation.set(lerp(-1.5, -0.9, drop), 0, 0.35); hb.arms[0].rotation.set(-0.4, 0, 0.2); hb.head.rotation.set(0.2, 0.35, 0);
  if (t > t4) OV.price = t - t4; if (drop >= 1) OV.flop = t - 0.5;
  const P = V(0.7, 0, 0.02); cat.g.position.copy(P); cat.g.rotation.y = lerp(0.6, 1.25, eout(seg(t, 0.2, 0.5))); cat.eyes.forEach(e => e.scale.setScalar(1.3));
  cams(t, D, V(1.02, 1.1, 2.25), V(1.04, 1.05, 2.05), V(1.03, 0.45, -0.75));
});
// 8 You sniff it... and sit on the paper.
S.push((t, D, sc) => {
  const ta = ct(sc, 'and') - 0.1, tp = ct(sc, 'paper.'); gift.visible = true; bow.visible = true; flop(t);
  const P = V(0.7, 0, 0.02), SN = V(0.86, 0, 0.02), C = V(GX, 0.03, GZ + 0.05);
  const push = eout(seg(t, ta + 0.5, ta + 0.8)); gift.position.set(lerp(GX - 0.1, GX - 0.52, push), 0.03, GZ - 0.2); gift.rotation.y = 0.15 - push;
  if (t < ta) { const w = seg(t, 0, 0.4); cat.g.position.copy(vl(P, SN, eio(w))); if (w < 1) catWalk(t); cat.g.rotation.y = 1.3; if (w >= 1) { cat.g.rotation.x = 0.15; cat.head.rotation.set(0.15, 0, Math.sin(t * 12) * 0.08); OV.sniff = t - 0.4; } smugH(); hb.head.rotation.set(0.2, 0.2, 0); }
  else { const w = seg(t, ta, ta + 0.55); cat.g.position.copy(vl(SN, C, eio(w))); if (w < 1) { catWalk(t); cat.g.rotation.y = Math.PI; } else { cat.g.rotation.y = lerp(Math.PI, 0, eout(seg(t, ta + 0.55, ta + 0.8))); loaf(back(seg(t, ta + 0.6, ta + 0.85))); } smug(); OV.plop = t - ta - 0.65; 
    if (t > ta + 0.6) { shockH(); armsTo(-0.6, 0.8); } if (t > tp + 0.35) { hb.eyes.forEach(e => e.scale.set(1, 0.15, 1)); hb.mouth.scale.set(1.2, 1, 1); armsTo(-0.3, 0.15); hb.head.rotation.set(0.75, 0, 0); hb.top.rotation.x = 0.22; OV.sigh = t - tp - 0.35; } }
  cams(t, D, V(1.06, 1.1, 2.05), V(1.02, 1.1, 1.8), V(1.03, 0.42, -0.8));
});
// 9 You won't let him finish. (on the paper, smug -> loops to the top)
S.push((t, D, sc) => {
  gift.visible = true; gift.position.set(GX - 0.52, 0.03, GZ - 0.2); gift.rotation.y = -0.85; bow.visible = true; flop(t, V(1.42, 0.13, -0.2));
  cat.g.position.set(GX, 0.03, GZ + 0.05); loaf(1); cat.head.rotation.z = Math.sin(t * 2) * 0.05; t > ct(sc, 'finish.') ? happyEyes() : smug();
  hb.head.rotation.set(0.7, 0, 0); hb.top.rotation.x = 0.22; hb.eyes.forEach(e => e.scale.set(1, 0.15, 1)); armsTo(-0.3, 0.15); annoyed();
  OV.count = t - 0.15; if (t > ct(sc, 'finish.')) OV.prr = t - ct(sc, 'finish.');
  cams(t, D, V(1.0, 0.8, 0.95), V(1.0, 1.15, 2.0), V(GX, 0.45, -0.8));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.font = `700 ${size}px Pop`; const hw = ctx.measureText(txt).width / 2 + size / 8; x = Math.min(845 - hw, Math.max(35 + hw, x)); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
const pk = x => back(Math.min(1, Math.max(0, x) / 0.14));
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '8 P.M. VS WRAPPING PAPER'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 340); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const cy = y => Math.max(300, y);
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  if (on('help')) { const [x, y] = headXY(); pop2d(ctx, 'helping!', x, cy(y - 200), 90, -0.08, pk(OV.help), '#ffd400'); }
  if (on('plop', 1)) { const [x, y] = headXY(); pop2d(ctx, 'PLOP', x - 190, cy(y - 130), 115, -0.12, pk(OV.plop), '#ffd400'); }
  if (on('crin')) { const [x, y] = headXY(); pop2d(ctx, 'crinkle', x + 230, cy(y + 60 + Math.sin(t * 14) * 8), 70, 0.12, pk(OV.crin - 0.15)); }
  if (on('wrapfx')) { const [x, y] = headXY(); const n = Math.floor(OV.wrapfx * 8) % 2; pop2d(ctx, 'fwip', x + (n ? 170 : -170), cy(y - 120 - n * 40), 100, n ? 0.12 : -0.12, 1, '#b8ffcf'); }
  if (on('tada')) { const [x, y] = humXY(); pop2d(ctx, 'DONE!', x, y + 310, 120, -0.06, pk(OV.tada), '#ffd400'); }
  if (on('zip')) { const [x, y] = headXY(); const n = Math.floor(OV.zip * 7) % 2; if (OV.zip < 1.1) pop2d(ctx, 'SKRRRT', x + 120, cy(y - 190 - n * 20), 100, -0.08, 1, '#fff0c0'); else pop2d(ctx, 'mine', x, cy(y - 200), 100, -0.08, pk(OV.zip - 1.1), '#ffd400'); }
  if (on('chk', 0.75)) { const [x, y] = humXY(); pop2d(ctx, 'CHK-CHK', x, cy(y - 230), 130, -0.06, pk(OV.chk), '#ffd400'); }
  if (on('loaded')) { const r = OV.loaded; ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 1080, 150 * Math.min(1, r / 0.15)); ctx.fillRect(0, 1920 - 150 * Math.min(1, r / 0.15), 1080, 150); ctx.restore(); }
  if (on('fight')) { const [x, y] = headXY(); const n = Math.floor(OV.fight * 7); ctx.save(); ctx.fillStyle = 'rgba(245,235,220,0.75)'; for (let i = 0; i < 7; i++) { const p = (OV.fight * 1.8 + i / 7) % 1, a = i * 2.4; ctx.globalAlpha = (1 - p) * 0.8; ctx.beginPath(); ctx.arc(x + Math.cos(a) * (90 + p * 190), y + 90 + Math.sin(a) * (60 + p * 110), 30 + p * 34, 0, 7); ctx.fill(); } ctx.restore();
    pop2d(ctx, ['BAP', 'RRRR', 'KICK'][n % 3], 430 + (n % 2 ? 150 : -150), cy(y - 190), 110, n % 2 ? 0.12 : -0.12, 1, '#ffd400'); }
  if (on('pretty')) { const [x, y] = humXY(); pop2d(ctx, 'so pretty!', x, y + 350, 100, -0.05, pk(OV.pretty), '#ff9ad0'); }
  if (on('price')) { const s = pk(OV.price); ctx.save(); ctx.translate(650, 850); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(90, -70); ctx.lineTo(150, 0); ctx.lineTo(90, 70); ctx.lineTo(-150, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(100, 0, 13, 0, 7); ctx.fill(); ctx.font = '700 105px Pop'; ctx.fillText('$40', -30, 38); ctx.restore(); }
  if (on('flop')) { const [x, y] = toScreen(fish.position); const n = Math.floor(OV.flop * 6) % 2; pop2d(ctx, 'flop', x + (n ? 50 : -40), y - 130 - n * 20, 75, n ? 0.1 : -0.1, 1, '#bfe3ff'); }
  if (on('sniff')) { const [x, y] = headXY(); const n = Math.floor(OV.sniff * 4) % 2; pop2d(ctx, 'sniff', x - 150 + n * 40, cy(y - 190 - n * 40), 80, -0.1, 1); }
  if (on('sigh')) { const [x, y] = humXY(); pop2d(ctx, 'sigh...', x + 60, y + 290, 90, 0.05, pk(OV.sigh)); }
  if (on('count')) { const s = pk(OV.count); ctx.save(); ctx.translate(490, 700); ctx.scale(s, s); ctx.font = '700 84px Pop'; const a = 'WRAPPED: 0 / 9', w = ctx.measureText(a).width; ctx.fillStyle = '#e8283a'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2 - 34, -66, w + 68, 116, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillText(a, 0, 22); ctx.restore(); }
  if (on('prr')) { const [x, y] = headXY(); pop2d(ctx, 'prrr', x + 170, cy(y - 120 + Math.sin(t * 30) * 5), 85, 0.1, pk(OV.prr), '#ffd400'); }
  if (OV.anger && OV.anger.t > 0) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger.t / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 200), cy(y - 110)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.restore();
};
