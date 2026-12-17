// EP18 — The fat pigeon (Dale-style arms race: the cat screams at the pigeon, he just wants to sleep)

// ---------- fresh set: hide the engine bedroom (everything except the floor, clock and cup)
scene.children.forEach(o => { if (o.isMesh && o !== floor && o !== clock) o.visible = false; });
function drawClock7(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '7:00' : '7 00', 220, 128); g.font = 'bold 60px monospace'; g.fillText('AM', 440, 200); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Cy = (rt, rb, h, s = 24, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
const Sp = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
const TY = 1.0, HX0 = -0.7, HX1 = 0.5, HY0 = 1.02, HY1 = 2.45;   // ledge height, window hole
clock.position.set(-0.1, 2.95, -0.84); clock.scale.setScalar(0.8);
// wall with a real hole: sage inside, brick outside
const sage = M(0x86b596, { roughness: 0.95 });
const brickT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#e0c8b4'; g.fillRect(0, 0, w, h); for (let r = 0; r < 12; r++) for (let c = -1; c < 6; c++) { const v = (r * 7 + c * 13 + 20) % 5; g.fillStyle = ['#b5573f', '#a94f3a', '#c0604a', '#b05a44', '#a44a38'][v]; g.fillRect(c * 102 + (r % 2) * 51 + 3, r * 43 + 3, 96, 37); } });
brickT.wrapS = brickT.wrapT = THREE.RepeatWrapping;
function wallBox(x0, x1, y0, y1) { const t = brickT.clone(); t.needsUpdate = true; t.repeat.set((x1 - x0) / 1.4, (y1 - y0) / 1.4); const br = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); mesh(B(x1 - x0, y1 - y0, 0.2), [sage, sage, sage, sage, sage, br], (x0 + x1) / 2, (y0 + y1) / 2, -1.0); }
wallBox(-4, HX0, 0, 4.5); wallBox(HX1, 4, 0, 4.5); wallBox(HX0, HX1, 0, HY0); wallBox(HX0, HX1, HY1, 4.5);
// frame, panes (left fixed, right slides left)
const wh = M(0xfaf6ec, { roughness: 0.5 }), glassM = new THREE.MeshBasicMaterial({ color: 0xd8f0ff, transparent: true, opacity: 0.1, depthWrite: false });
for (const s of [-0.88, -1.12]) { for (const x of [HX0 - 0.03, HX1 + 0.03]) mesh(B(0.1, HY1 - HY0 + 0.16, 0.05), wh, x, (HY0 + HY1) / 2, s); for (const y of [HY1 + 0.03, HY0 - 0.02]) mesh(B(HX1 - HX0 + 0.16, 0.1, 0.05), wh, (HX0 + HX1) / 2, y, s); }
function pane(x0, x1, z) { const g = new THREE.Group(); scene.add(g); const w = x1 - x0, h = HY1 - HY0, f = 0.045; g.position.set((x0 + x1) / 2, (HY0 + HY1) / 2, z); for (const s of [-1, 1]) { mesh(B(f, h, 0.035), wh, s * (w / 2 - f / 2), 0, 0, g); mesh(B(w, f, 0.035), wh, 0, s * (h / 2 - f / 2), 0, g); } const gl = mesh(new THREE.PlaneGeometry(w, h), glassM, 0, 0, 0, g); gl.castShadow = false; gl.receiveShadow = false; gl.material.side = THREE.DoubleSide; return g; }
pane(HX0, -0.18, -1.0); const slider = pane(-0.2, HX1, -1.045), SLX = slider.position.x;
// ledge with a radiator under it
mesh(B(2.1, 0.06, 0.72), M(0xd9a66e, { roughness: 0.5 }), -0.42, TY - 0.03, -0.56); mesh(B(2.0, 0.94, 0.5), M(0xf2ecdf), -0.42, 0.47, -0.64);
for (let i = 0; i < 15; i++) mesh(B(0.07, 0.66, 0.07), M(0xffffff, { roughness: 0.4 }), -1.3 + i * 0.125, 0.48, -0.37);
mesh(B(1.9, 0.05, 0.085), wh, -0.42, 0.79, -0.37); mesh(B(1.9, 0.05, 0.085), wh, -0.42, 0.17, -0.37);
// the rest of the bedroom, seen from outside
const backRoom = mesh(new THREE.PlaneGeometry(9, 5), M(0xf0c99a, { roughness: 1 }), 0, 2.3, 4.5); backRoom.rotation.y = Math.PI; backRoom.castShadow = false;
{ const p = mesh(B(0.9, 0.7, 0.05), wh, 0.75, 2.2, 4.45); p.castShadow = false; mesh(B(0.76, 0.56, 0.02), M(0x5fa8d8), 0.75, 2.2, 4.41).castShadow = false; mesh(Cy(0.25, 0.4, 0.42, 24), new THREE.MeshBasicMaterial({ color: 0xffdf9a }), -0.95, 1.7, 4.0).castShadow = false; }
// outdoors: sky, sun, houses, hedge
const skyP = mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshBasicMaterial({ map: canvasTex(512, 512, (g, w, h) => { const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#58b4ee'); r.addColorStop(0.5, '#a8dcf5'); r.addColorStop(0.72, '#ffe3b0'); g.fillStyle = r; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y, s] of [[215, 205, 12], [285, 235, 10], [330, 180, 13]]) for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + i * s, y + (i % 2) * 4, s, s * 0.55, 0, 0, 7); g.fill(); } }) }), 0, 2, -7); skyP.castShadow = false;
{ const hM = [0xf2b8a0, 0xf6e0a0, 0xb8d0e8], rM = [0xa04838, 0x7a5a8a, 0xb86a3a]; [-1.7, -0.3, 1.1].forEach((x, i) => { mesh(B(1.1, 1.7, 0.5), M(hM[i]), x, 0.2, -5.6); const r = mesh(Cy(0.02, 0.82, 0.55, 4), M(rM[i]), x, 1.32, -5.6); r.rotation.y = Math.PI / 4; mesh(B(0.22, 0.26, 0.02), M(0x8fc8f0), x + 0.2, 0.75, -5.33); }); for (let i = 0; i < 12; i++) mesh(Sp(0.42, 12, 8), M(0x4d9c4f), -2.4 + i * 0.42, 0.1 + (i % 2) * 0.08, -4.2); }

// flower box under the window (outside)
{ mesh(B(1.5, 0.24, 0.24), M(0x3f7fb0, { roughness: 0.6 }), -0.1, 0.74, -1.3); mesh(B(1.56, 0.05, 0.28), wh, -0.1, 0.86, -1.3); const fc = [0xff5f8a, 0xffd23a, 0xffffff, 0xff8a3a, 0xc07aff]; for (let i = 0; i < 17; i++) { const x = -0.78 + i * 0.085, y = 0.93 + (i % 3) * 0.02, z = -1.34 + (i % 2) * 0.07; mesh(Sp(0.07, 10, 8), i % 2 ? M(0x3f9a4a) : M(0x57b04c), x, 0.88, z); if (i % 2 == 0) { mesh(Sp(0.042, 12, 8), M(fc[(i / 2) % 5]), x, y, z - 0.05); mesh(Sp(0.018, 8, 6), M(0xffb020), x, y, z - 0.092); } } }
// ---------- curtains: two wavy panels on a rod
const CZ = -0.74, CUT = 2.62, SEAM = 0.12;
const curT = canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#5b48b8'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd75e'; for (let i = 0; i < 20; i++) { g.beginPath(); g.arc(28 + (i % 4) * 64 + (Math.floor(i / 4) % 2) * 32, 50 + Math.floor(i / 4) * 102, 9, 0, 7); g.fill(); } });
const curM = new THREE.MeshStandardMaterial({ map: curT, roughness: 0.9, side: THREE.DoubleSide });
function curtain() { const geo = new THREE.PlaneGeometry(1, CUT - TY - 0.01, 60, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + 0.5) * Math.PI * 12) * 0.026); geo.computeVertexNormals(); return mesh(geo, curM, 0, (CUT + TY) / 2, CZ); }
const cuL = curtain(), cuR = curtain(); const CL0 = -0.9, CR1 = 0.72;
function curtains(k) { const wl = lerp(0.2, SEAM - CL0 + 0.02, k), wr = lerp(0.2, CR1 - SEAM + 0.02, k); cuL.scale.x = wl; cuL.position.x = CL0 + wl / 2; cuR.scale.x = wr; cuR.position.x = CR1 - wr / 2; }
mesh(Cy(0.02, 0.02, 1.85, 12), M(0xc89a4a, { metalness: 0.5, roughness: 0.3 }), -0.09, CUT + 0.01, CZ).rotation.z = Math.PI / 2;
for (const x of [-1.02, 0.84]) mesh(Sp(0.045), M(0xc89a4a, { metalness: 0.5, roughness: 0.3 }), x, CUT + 0.01, CZ);

// ---------- the pigeon
const pig = new THREE.Group(); scene.add(pig);
const pgG = M(0x8f99ad, { roughness: 0.75 }), pgD = M(0x5d6680), pgL = M(0xb9c0d0), pgN = M(0x3f9a86, { roughness: 0.3, metalness: 0.35 }), pgV = M(0x9a62b8, { roughness: 0.3, metalness: 0.35 }), orn = M(0xff8a2a), blk = M(0x111111, { roughness: 0.25 });
{ const b = mesh(Sp(0.2, 32, 24), pgG, 0, 0.2, 0, pig); b.scale.set(1.05, 0.95, 1.12); const c = mesh(Sp(0.16, 24, 18), pgL, 0, 0.17, 0.085, pig); c.scale.set(1, 1, 0.9); const n = mesh(Sp(0.115, 24, 16), pgV, 0, 0.335, 0.07, pig); n.scale.set(1.02, 0.6, 1); const n2 = mesh(Sp(0.105, 24, 16), pgN, 0, 0.375, 0.075, pig); n2.scale.set(1.02, 0.6, 1);
  const tl = mesh(B(0.14, 0.02, 0.2), pgD, 0, 0.17, -0.27, pig); tl.rotation.x = 0.25; for (const s of [-1, 1]) { mesh(Cy(0.012, 0.012, 0.07, 8), orn, s * 0.06, 0.0, 0.03, pig); for (const k of [-1, 0, 1]) { const f = mesh(B(0.016, 0.014, 0.07), orn, s * 0.06 + k * 0.016, -0.03, 0.06, pig); f.rotation.y = k * 0.4; } } }
const pHead = new THREE.Group(); pHead.position.set(0, 0.46, 0.08); pig.add(pHead); mesh(Sp(0.108, 28, 20), pgG, 0, 0, 0, pHead);
const pEyes = [], pLids = []; for (const s of [-1, 1]) { mesh(Sp(0.044, 18, 14), M(0xffb02a, { roughness: 0.3 }), s * 0.058, 0.02, 0.073, pHead); pEyes.push(mesh(Sp(0.024, 14, 10), blk, s * 0.063, 0.014, 0.103, pHead)); const l = mesh(new THREE.SphereGeometry(0.048, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.4), pgL, s * 0.058, 0.02, 0.073, pHead); l.rotation.x = 0.1; pLids.push(l); }
{ const bk_ = mesh(new THREE.ConeGeometry(0.03, 0.09, 12), orn, 0, -0.025, 0.135, pHead); bk_.rotation.x = Math.PI / 2 + 0.2; const c = mesh(Sp(0.023, 10, 8), M(0xffffff), 0, 0.006, 0.115, pHead); c.scale.set(1.3, 0.7, 0.8); }
const pW = []; for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(s * 0.18, 0.27, 0); pig.add(p); const w = mesh(Sp(0.15, 20, 14), pgL, s * 0.02, -0.07, -0.05, p); w.scale.set(0.25, 0.75, 1.2); for (const k of [0, 1]) { const d = mesh(B(0.012, 0.16, 0.03), pgD, s * 0.058, -0.08, -0.09 - k * 0.065, p); d.rotation.x = 0.5; } pW.push(p); }
const pl = new THREE.PointLight(0xfff0d8, 3.2, 3.5, 1.2); scene.add(pl);
function flap(t) { const a = Math.sin(t * 40); pW.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.z = s * (1.5 + a * 0.75); w.scale.set(1, 1.9, 1.2); }); }
// its branch
const br = new THREE.Group(); scene.add(br);
{ const bm = M(0x7a5236, { roughness: 0.95 }); const c = mesh(Cy(0.028, 0.05, 4, 10), bm, 0.3, 0, 0, br); c.rotation.z = Math.PI / 2; for (const [x, y, r] of [[-0.62, 0.1, 0.5], [0.75, 0.12, -0.6], [1.15, -0.12, 2.4]]) { const t = mesh(Cy(0.012, 0.018, 0.3, 8), bm, x, y, 0, br); t.rotation.z = r; } for (let i = 0; i < 16; i++) { const x = i < 8 ? -0.5 - i * 0.13 : 0.72 + (i - 8) * 0.12; const l = mesh(Sp(0.08, 10, 8), i % 2 ? M(0x5fb84f) : M(0x3f9a4a), x, 0.1 + Math.sin(i * 2.3) * 0.12, Math.cos(i * 1.7) * 0.07, br); l.scale.set(1.1, 0.5, 0.8); l.rotation.z = Math.sin(i * 3) * 0.8; } }
const PIN = V(0.16, 1.78, -1.75), POUT = V(0.6, 1.3, -1.4), PRY = -1.45;       // pigeon spot for shots from inside / outside
function pigeon(p, ry = 0) { pig.visible = br.visible = true; pig.position.copy(p); pig.rotation.set(0, ry, 0); br.position.set(p.x, p.y - 0.065, p.z); pl.position.set(p.x - 0.35, p.y + 0.75, p.z + (p === POUT ? -0.9 : 0.65)); brX.forEach(m => m.visible = p !== POUT); }
const brX = br.children.slice(1);
function pBob(t) { pHead.position.z = 0.08 + Math.max(0, Math.sin(t * 5)) * 0.025; }

// ---------- clothes pegs in a ring around the face
const pegs = []; const pegC = [0xff5a5a, 0xffd400, 0x4fd07a, 0x4fb0ff, 0xff7ac8, 0xff9a3a, 0x9af04a];
for (let i = 0; i < 7; i++) { const g = new THREE.Group(); scene.add(g); const m = M(pegC[i], { roughness: 0.4 }); for (const s of [-1, 1]) { const l = mesh(B(0.042, 0.15, 0.02), m, 0, 0.03, s * 0.022, g); l.rotation.x = s * 0.12; } mesh(Cy(0.014, 0.014, 0.05, 8), M(0xc0c4cc, { metalness: 0.8, roughness: 0.3 }), 0, 0.02, 0, g).rotation.x = Math.PI / 2; pegs.push(g); }
// ---------- the $50 perch (shelf, cushion, cables, suction cups) and its box
const perch = new THREE.Group(); scene.add(perch); const PP = V(-0.44, 1.5, -0.68);
{ const fr = M(0x3a3f4c, { roughness: 0.4 }), cu = M(0xff8fb0, { roughness: 0.95 }); mesh(B(0.48, 0.03, 0.46), fr, 0, 0, 0, perch); const c = mesh(new THREE.CapsuleGeometry(0.1, 0.24, 8, 16), cu, 0, 0.045, 0, perch); c.rotation.z = Math.PI / 2; c.scale.set(0.5, 1, 2); for (const s of [-1, 1]) { const r = mesh(Cy(0.007, 0.007, 0.62, 6), fr, s * 0.21, 0.23, -0.06, perch); r.rotation.x = -0.75; const sc_ = mesh(Cy(0.03, 0.06, 0.035, 20), M(0x9ad8ff, { roughness: 0.2 }), s * 0.21, 0.46, -0.27, perch); sc_.rotation.x = Math.PI / 2; } }
const box = new THREE.Group(); scene.add(box); const BXP = V(0.2, TY, -0.48);
{ const card = new THREE.MeshStandardMaterial({ color: 0xcf9a60, roughness: 0.95, side: THREE.DoubleSide }); const fT = new THREE.MeshStandardMaterial({ roughness: 0.95, side: THREE.DoubleSide, map: canvasTex(512, 280, (g, w, h) => { g.fillStyle = '#d6a268'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a4a22'; g.textAlign = 'center'; g.font = '700 82px Pop'; g.fillText('CAT PERCH', w / 2, 130); g.font = '700 46px Pop'; g.fillText('cats LOVE it!', w / 2, 200); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 0, w, 22); }) });
  const w = 0.52, h = 0.28, d = 0.44; mesh(new THREE.PlaneGeometry(w, h), fT, 0, h / 2, d / 2, box); mesh(new THREE.PlaneGeometry(w, h), card, 0, h / 2, -d / 2, box); for (const s of [-1, 1]) { mesh(new THREE.PlaneGeometry(d, h), card, s * w / 2, h / 2, 0, box).rotation.y = Math.PI / 2; const f = mesh(B(0.13, 0.008, d), card, s * (w / 2 + 0.05), h - 0.035, 0, box); f.rotation.z = -s * 0.65; } mesh(B(w, 0.01, d), card, 0, 0.006, 0, box); }
// feathers
const feathers = []; for (let i = 0; i < 7; i++) { const f = mesh(Sp(0.04, 10, 8), pgL, 0, 0, 0); f.scale.set(0.35, 1.2, 0.12); feathers.push(f); }
function featherAt(p, r, spread = 1) { feathers.forEach((f, i) => { f.visible = r > 0 && r < 2.5; const a = i * 2.4; f.position.set(p.x + Math.cos(a) * 0.28 * spread * eout(cl(r * 2)) + Math.sin(r * 4 + i) * 0.04, p.y + 0.2 + Math.sin(a) * 0.2 * eout(cl(r * 2)) - r * 0.25, p.z + Math.sin(a * 1.7) * 0.15); f.rotation.set(r * 2 + i, i, r * 3 + i); }); }

// ---------- the human: just woke up, sleep mask on his forehead
const hb = makeHuman({ shirt: 0xe86f5e, legs: true }); const HS = 0.85; hb.g.scale.setScalar(HS);
{ const k = mesh(new THREE.SphereGeometry(0.335, 32, 6, 0, Math.PI * 2, Math.PI * 0.27, Math.PI * 0.1), M(0x2b3350, { side: THREE.DoubleSide }), 0, 0.01, -0.0, hb.head); k.rotation.x = 0.12; for (const s of [-1, 1]) { const e = mesh(Sp(0.085, 18, 12), M(0x3d4a78), s * 0.1, 0.225, 0.225, hb.head); e.scale.set(1, 0.62, 0.4); e.rotation.x = -0.6; } for (let i = 0; i < 3; i++) { const h = mesh(new THREE.ConeGeometry(0.05, 0.17, 8), M(0x3b2a20), -0.08 + i * 0.09, 0.35, -0.06, hb.head); h.rotation.z = 0.5 - i * 0.5; } }
const HP = V(0.96, 0, -0.18);
function tired() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.15; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.35, 1)); }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.32; b.position.y = 0.1; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.12; }); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3.4, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.15; }); }

// ---------- cat extras
const CS = 0.6;
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head);
const tongue = mesh(Sp(0.03, 12, 8), M(0xff7a8a), 0, -0.02, 0.035, catMouth); tongue.scale.set(1, 0.5, 0.6);
function scream(k = 1) { catMouth.visible = true; catMouth.scale.set(1.1 + 0.5 * k, 0.8 + 1.4 * k, 0.5); cat.brows.forEach(b => b.visible = true); }
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(l) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - l * 0.06), 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function hop(a, b, j, h = 0.35) { const p = vl(a, b, eio(j)); p.y = lerp(a.y, b.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
function loaf(k = 1) { cat.body.scale.set(0.95 + 0.13 * k, 1.15 - 0.22 * k, 1 + 0.12 * k); cat.head.position.y = 0.74 - 0.1 * k; }
const C0 = V(-0.14, TY, -0.48), CF = V(0.06, TY, -0.6);           // on the ledge (inside shots) / nose at the glass (outside shots)
function poke(k, wig = 0) { // head through the curtain seam, body in the room
  cat.g.position.set(SEAM, TY + 0.06 * k, lerp(-0.3, -0.42, k)); cat.g.rotation.y = Math.PI; cat.g.rotation.x = 0.9 * k; cat.head.rotation.x = -0.9 * k; cat.g.rotation.z = wig; cat.head.rotation.z = -wig; }
const FACE = V(SEAM, 1.35, CZ);
function peg(i, k) { const g = pegs[i]; g.visible = k > 0; const a = -0.62 + i / 6 * (Math.PI + 1.24), r = 0.215 + (1 - k) * 0.3; g.position.set(FACE.x + Math.cos(a) * r, FACE.y + Math.sin(a) * r, CZ); g.rotation.set(0, 0, a - Math.PI / 2); g.scale.setScalar(0.4 + 0.6 * k); }

globalThis.epReset = (T) => {
  drawClock7(); cup.visible = false; human.g.visible = false; hemi.intensity = 1.5; moon.intensity = 2.4; moon.position.set(3, 6, 6); moon.color.set(0xfff0d2); lamp.intensity = 0;
  catBits.forEach(o => o.visible = true); curtains(0); slider.position.x = SLX; pigeon(PIN); pHead.rotation.set(0, 0, 0); pHead.position.set(0, 0.46, 0.08); pW.forEach(w => { w.rotation.set(0, 0, 0); w.scale.set(1, 1, 1); }); pig.scale.setScalar(1); pLids.forEach(l => l.rotation.x = 0.1);
  pegs.forEach(p => p.visible = false); feathers.forEach(f => f.visible = false); perch.visible = false; perch.position.copy(PP); perch.rotation.set(0, 0, 0); box.visible = false; box.position.copy(BXP); box.rotation.set(0, 0, 0); box.scale.set(1, 1, 1);
  hb.g.visible = true; hb.g.position.copy(HP); hb.g.rotation.set(0, -0.3, 0); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, -0.15, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.12; }); hb.arms.forEach((a, i) => a.rotation.set(-0.1, 0, (i ? 1 : -1) * 0.1));
  catMouth.visible = false; cat.tail.visible = true; cat.g.rotation.order = 'YXZ'; cat.head.position.set(0, 0.74, 0.03); cat.g.visible = true; cat.g.scale.setScalar(CS); cat.g.position.copy(C0); cat.g.rotation.set(0, 0, 0); cat.tail.rotation.y = Math.sin(T * 5) * 0.4;
};
const LOOK = V(0.3, 1.5, -0.7);
const cams = (t, D, a, b, l = LOOK, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);
function outside(t, D, z0 = -3.75, z1 = -3.45, sh = 0, l = V(0.3, 1.36, -0.8)) { moon.position.set(2.5, 6, -8); moon.intensity = 2.0; hemi.intensity = 1.7; setCam(vl(V(0.3, 1.78, z0), V(0.3, 1.74, z1), eio(seg(t, 0, D))), l, 50, sh); }
const catBits = cat.g.children.filter(o => o !== cat.head && o !== cat.tail);
function headOnly() { catBits.forEach(o => o.visible = false); cat.tail.visible = false; }
function away() { pig.visible = false; }

// 0 7 a.m. One fat pigeon. It won't stop staring at you.
S.push((t, D, sc) => {
  const tp = ct(sc, 'One') - 0.1, ti = ct(sc, "won't") - 0.12, ty = ct(sc, 'you.') - 0.1; hb.g.visible = false;
  if (t < tp) { drawClock7(Math.floor(t * 4) % 2 == 0); cat.g.visible = false; away(); setCam(V(-0.1, 2.92, lerp(1.15, 0.8, seg(t, 0, tp))), V(-0.1, 2.88, -0.84), 50); return; }
  if (t < ti) { const r = t - tp, d = seg(r, 0, 0.28); cat.g.visible = false; const P = PIN.clone(); P.y += 0.9 * (1 - d * d); pigeon(P, 0); br.position.y = PIN.y - 0.065 - (d >= 1 ? 0.07 * Math.exp(-(r - 0.28) * 5) * Math.cos((r - 0.28) * 22) : 0); if (d < 1) flap(t); else { pig.position.y = br.position.y + 0.065; const sq = Math.exp(-(r - 0.28) * 7); pig.scale.set(1 + 0.25 * sq, 1 - 0.25 * sq, 1 + 0.1 * sq); OV.thump = r - 0.26; } featherAt(PIN, r - 0.28); pBob(t);
    setCam(vl(V(0.14, 2.05, 0.1), V(0.14, 2.1, -0.3), eio(seg(r, 0, ti - tp))), V(0.15, 2.05, -1.75), 50); return; }
  const r = t - ti, q = eout(seg(t, ty - 0.15, ty + 0.1)); pHead.rotation.z = 0.25 * q; OV.stare = t - ti - 0.35; // cat turns slowly to the camera
  loaf(0.5); cat.g.rotation.y = lerp(2.4, 0.1, eio(seg(r, 0.15, 0.8))); cat.head.rotation.y = -0.1; cat.eyes.forEach(e => e.scale.setScalar(1.0 + 0.6 * q)); if (q > 0) { catMouth.visible = true; catMouth.scale.set(0.7, 0.6, 0.4); } else smug();
  setCam(vl(V(0.06, 1.85, 2.0), V(0.06, 1.85, 1.7), eio(seg(t, ti, D))), V(0.04, 1.42, -0.9), 50);
});
// 1 So you scream at it. (from outside, over the pigeon)
S.push((t, D, sc) => {
  const ts = ct(sc, 'scream') - 0.05, on = t > ts; pigeon(POUT, PRY); pBob(t); hb.g.visible = false; cat.g.position.copy(CF); cat.g.rotation.y = Math.PI - 0.12;
  if (on) { const k = 0.55 + 0.45 * Math.sin(t * 46); scream(k); angry(1); cat.g.position.x += Math.sin(t * 60) * 0.008; cat.head.rotation.x = -0.12; cat.pawPivot.rotation.x = -1.6; OV.ek = t - ts; } else hunt();
  if (t > ts + 1.0) { const q = eout(seg(t, ts + 1.0, ts + 1.25)); pig.rotation.y = lerp(PRY, -2.5, q); pHead.rotation.z = 0.2 * q; OV.coo = t - ts - 1.1; }
  outside(t, D, -3.75, -3.45, on ? 0.006 : 0);
});
// 2 And he f***ing shuts the curtains!
S.push((t, D, sc) => {
  const ts = ct(sc, 'shuts') + 0.05, te = ts + 0.28, k = eio(seg(t, ts, te)); curtains(k); if (k > 0.9) away(); pBob(t);
  const p = eio(seg(t, 0, ts)); hb.g.position.x = lerp(1.35, HP.x, p); annoyed(); hb.arms[0].rotation.set(-0.5, 0, lerp(-0.1, -1.45, p) * (1 - 0.55 * seg(t, te + 0.2, te + 0.5))); hb.arms[0].rotation.z += 0.8 * k * 0; hb.head.rotation.y = -0.45;
  cat.g.rotation.y = lerp(2.5, 0.25, eout(seg(t, te, te + 0.22))); if (t < te) { angry(0); scream(0.5 + 0.5 * Math.sin(t * 46)); } else { shock(t, te); } OV.shk = t - ts; if (t > te + 0.45) { smugH(); hb.mouth.scale.x = 1.4; OV.night = t - te - 0.5; }
  cams(t, D, V(0.32, 1.85, 3.3), V(0.3, 1.8, 3.05), LOOK, 50, t > te && t < te + 0.12 ? 0.025 : 0);
});
// 3 So you stick your head through. (room side: the butt; outside: the face)
S.push((t, D, sc) => {
  const tk = ct(sc, 'stick') - 0.05, tc = ct(sc, 'head') + 0.0; curtains(1); pigeon(POUT, PRY); pBob(t);
  const k = eio(seg(t, tk, tk + 0.3));
  if (t < tc) { away(); poke(k, Math.sin(t * 30) * 0.06 * k); cat.tail.rotation.y = Math.sin(t * 16) * 0.8; hb.g.position.x = 1.06; hb.g.rotation.y = 0.5; hb.eyes.forEach(e => e.scale.set(1, 0.15, 1)); OV.wig = t - tk - 0.1; cams(t, D, V(0.3, 1.75, 2.7), V(0.24, 1.6, 1.5), V(0.24, 1.4, -0.7)); return; }
  const r = t - tc; hb.g.visible = false; poke(1); headOnly(); const pp = back(seg(r, 0.12, 0.34)); cat.g.position.z = lerp(-0.1, -0.42, pp); cat.g.visible = r > 0.1; const w = r < 0.12 ? Math.sin(r * 60) * 0.01 : 0; cuL.position.x += w; cuR.position.x -= w; hunt(); cat.head.rotation.y = 0.0; OV.pop = r - 0.14; if (r > 0.65) { smug(); OV.hi = r - 0.74; } cat.head.rotation.z = 0.1 * Math.sin(t * 5);
  outside(r, D - tc, -3.5, -3.2, 0, V(0.31, 1.34, -0.8));
});
// 4 And he f***ing clips them shut! Around your face!
S.push((t, D, sc) => {
  const tc = ct(sc, 'clips') - 0.1, tA = ct(sc, 'Around') - 0.1; curtains(1); pigeon(POUT, PRY); pBob(t); poke(1);
  if (t < tA) { away(); cat.tail.rotation.y = Math.sin(t * 10) * 0.7; annoyed(); hb.g.position.set(0.8, 0, -0.1); hb.g.rotation.y = -1.6; hb.top.rotation.x = 0.12; for (let i = 0; i < 7; i++) { const q = seg(t, tc + i * 0.14, tc + i * 0.14 + 0.1); peg(i, q); } const sn = Math.sin((t - tc) * 22); hb.arms[0].rotation.set(-1.25 + sn * 0.12, 0, 0.1); hb.arms[1].rotation.set(-1.25 - sn * 0.12, 0, 0.1); OV.clip = t > tc ? t - tc : undefined; if (t > tc) { cat.g.rotation.z = sn * 0.04; }
    cams(t, tA, V(0.3, 1.8, 2.75), V(0.28, 1.72, 2.45), V(0.34, 1.45, -0.6)); return; }
  const r = t - tA; hb.g.visible = false; headOnly(); for (let i = 0; i < 7; i++) peg(i, 1); const tf = ct(sc, 'face!') - tA; cat.head.scale.set(1, 1, 1); if (r < tf) { shock(t, 0); cat.eyes.forEach((e, i) => { e.scale.setScalar(1.5); }); cat.head.rotation.y = Math.sin(r * 12) * 0.22; } else { angry(1); OV.anger = { level: 1, t: r - tf }; if (r > tf + 0.45) { OV.coo = r - tf - 0.45; pHead.rotation.z = 0.25; } } OV.snap = r;
  outside(r, D - tA, -3.2, -2.95, r < 0.12 ? 0.02 : 0, V(0.3, 1.32, -0.8));
});
// 5 So you scream louder.
S.push((t, D, sc) => {
  const ts = ct(sc, 'louder.') - 0.05, on = t > ts, K = seg(t, ts, ts + 1.5); curtains(1); poke(1); headOnly(); for (let i = 0; i < 7; i++) { peg(i, 1); if (on) { pegs[i].rotation.z += Math.sin(t * 50 + i * 2) * 0.16; } } pigeon(POUT, PRY); hb.g.visible = false;
  if (on) { const k = 0.8 + 0.2 * Math.sin(t * 50); scream(k * (1 + 0.45 * K)); cat.eyes.forEach(e => e.scale.set(1.1, 0.25, 1)); cat.head.rotation.x = -0.9 - 0.15 * K; cat.head.rotation.z = Math.sin(t * 43) * 0.05; OV.AAA = t - ts; cuL.position.x += Math.sin(t * 55) * 0.006; pW.forEach((w, i) => w.rotation.z = (i ? 1 : -1) * 0.12 * Math.abs(Math.sin(t * 30))); pig.rotation.z = Math.sin(t * 38) * 0.04 + 0.1 * K; pHead.rotation.z = -0.1; pLids.forEach(l => l.rotation.x = 0.1 + 0.5 * K); featherAt(POUT, (t - ts) * 0.8, 1.2); } else { angry(1); cat.eyes.forEach(e => e.scale.set(1, 0.6, 1)); const q = eout(seg(t, 0, ts)); cat.head.rotation.x = -0.9 + 0.2 * q; }
  outside(t, D, -3.1, -2.75, on ? 0.012 + 0.014 * K : 0, V(0.28, 1.31, -0.8));
});
// 6 And he f***ing opens the window! And the pigeon leaves.
S.push((t, D, sc) => {
  const tf = ct(sc, 'f***ing') - 0.05, to = ct(sc, 'window!') - 0.2, tl = ct(sc, 'pigeon') - 0.15, c = 1 - eio(seg(t, tf, tf + 0.25)), o = eio(seg(t, to, to + 0.22)); curtains(c); slider.position.x = SLX - 0.5 * o;
  hb.g.visible = t > tf; hb.g.position.set(0.22, 0.12, 0.02); hb.g.rotation.y = Math.PI; hb.head.rotation.set(0.12, 0, 0); annoyed(); hb.arms[0].rotation.set(-1.35, 0, lerp(-0.3, 0.6, o)); hb.arms[1].rotation.set(-1.0, 0, 0.35); pigeon(POUT, PRY); pBob(t);
  for (let i = 0; i < 7; i++) { const r = t - tf; peg(i, r < 0 ? 1 : 0); if (r >= 0 && r < 0.8) { const a = -0.62 + i / 6 * 4.38; pegs[i].visible = true; pegs[i].scale.setScalar(1); pegs[i].position.set(FACE.x + Math.cos(a) * (0.21 + r * 1.3), FACE.y + Math.sin(a) * (0.21 + r * 0.9) + r * 0.9 - r * r * 4, CZ + 0.1); pegs[i].rotation.set(r * 9, 0, r * 12 + i); } }
  if (t < tf) { poke(1); headOnly(); shock(t, 0); } else { const u = back(seg(t, tf, tf + 0.25)); cat.g.position.set(lerp(SEAM, 0.1, u), TY, lerp(-0.42, -0.55, u)); cat.g.rotation.set(0.9 * (1 - u), Math.PI, 0); cat.head.rotation.x = -0.9 * (1 - u); shock(t, 0); }
  if (t > to + 0.1 && t < tl) { hb.mouth.scale.set(1.5, 4 + Math.sin(t * 40), 1); OV.seven = t - to - 0.12; }
  if (t > tl) { const r = t - tl, k = seg(r, 0.1, 0.75); if (r > 0.05) flap(t); pig.rotation.y = lerp(PRY, -3.6, eout(seg(r, 0, 0.2))); pig.position.set(POUT.x + k * 0.5, POUT.y + k * k * 1.7 + 0.1 * Math.sin(k * 3), POUT.z - k * 0.5); featherAt(POUT, r - 0.15, 1.3); OV.flap = r < 0.6 ? r - 0.1 : undefined; if (k >= 1) away(); cat.head.rotation.x = -0.35 * eio(seg(r, 0.1, 0.5)); cat.head.rotation.y = -0.25 * eio(seg(r, 0.1, 0.5)); hb.head.rotation.x = lerp(0.12, -0.15, seg(r, 0.2, 0.5)); if (r > 0.1) { hb.mouth.scale.set(1, 1, 1); tired(); } const s = ct(sc, 'leaves.') + 0.45 - tl; if (r > s) { catMouth.visible = false; cat.eyes.forEach(e => e.scale.set(1.35, 1.35, 1)); cat.head.rotation.x = 0.1; cat.head.rotation.y = 0; OV.dots = r - s; smugH(); hb.head.rotation.x = 0.25; } }
  outside(t, D, -3.3, -3.7, t > to + 0.15 && t < to + 0.32 ? 0.03 : 0, V(0.28, 1.5, -0.8));
});
// 7 He buys you a 50 dollar window perch.
const MID = V(0.16, TY, -0.42), SN = V(-0.1, TY, -0.4), BX2 = V(0.3, TY, -0.48);
S.push((t, D, sc) => {
  const t5 = ct(sc, '50') - 0.1, d = eio(seg(t, 0.1, 0.5)); slider.position.x = SLX - 0.5; away(); perch.visible = true; perch.position.copy(vl(V(0.0, 1.95, -0.25), PP, d)); perch.rotation.z = 0.2 * (1 - d); box.visible = true; box.position.copy(BX2); box.rotation.y = -0.15; box.scale.y = back(seg(t, -0.1, 0.15));
  smugH(); hb.arms[0].rotation.set(lerp(-1.5, 0, seg(t, 0.5, 0.75)), 0, lerp(-0.9, -0.05, d)); hb.head.rotation.set(0.1, -0.4, 0); cat.g.position.copy(V(-0.1, TY, -0.36)); cat.g.rotation.y = lerp(0.2, -0.65, eout(seg(t, 0.4, 0.7))); cat.head.rotation.x = -0.25 * d; cat.eyes.forEach(e => e.scale.setScalar(1.3));
  OV.suck = t - 0.48; if (t > t5) OV.price = t - t5;
  cams(t, D, V(0.3, 1.85, 3.45), V(0.28, 1.8, 3.25), V(0.28, 1.5, -0.7));
});
// 8 You sniff it... and sit in the box.
S.push((t, D, sc) => {
  const ta = ct(sc, 'sit') - 0.05, tb = ct(sc, 'box.') - 0.12; slider.position.x = SLX - 0.5; away(); perch.visible = true; box.visible = true; box.position.copy(BX2); box.rotation.y = -0.15; smugH(); hb.head.rotation.set(0.1, -0.4, 0);
  const S0 = V(-0.1, TY, -0.36), S1 = V(-0.3, TY + 0.04, -0.36), top = V(BX2.x, TY + 0.28, BX2.z);
  if (t < ta - 0.15) { const w = seg(t, 0, 0.3); cat.g.position.copy(vl(S0, S1, w)); if (w < 1) catWalk(t); cat.g.rotation.y = -0.75; cat.head.rotation.set(-0.35, 0, Math.sin(t * 12) * 0.09); OV.sniff = t - 0.2; }
  else { const j = seg(t, ta, tb + 0.1); if (j < 1) { hop(S1, top, j, 0.35); cat.g.rotation.y = lerp(-0.75, 1.4, eout(j)); hunt(); } else { const k = back(seg(t, tb + 0.1, tb + 0.35)); cat.g.position.set(BX2.x, TY + 0.28 * (1 - k) + 0.015, BX2.z); cat.tail.visible = false; cat.g.rotation.y = lerp(1.4, -0.1, eout(seg(t, tb + 0.1, tb + 0.35))); loaf(0.8 * k); smug(); box.scale.set(1 + 0.06 * Math.sin(k * 3), 1 - 0.1 * Math.sin(cl(k) * Math.PI), 1); OV.plop = t - tb - 0.1; hb.eyes.forEach(e => e.scale.set(1, 0.15, 1)); hb.head.rotation.x = 0.35; hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.z = 0; OV.sigh = t - tb - 0.5; } }
  cams(t, D, V(0.28, 1.8, 3.25), V(0.26, 1.75, 2.75), V(0.27, 1.46, -0.7));
});
function inBox() { box.visible = true; box.position.copy(BX2); box.rotation.y = -0.15; cat.g.position.set(BX2.x, TY + 0.015, BX2.z); cat.tail.visible = false; loaf(0.8); }
const SIT = V(PP.x, PP.y + 0.15, PP.z + 0.02);
// 9 And the pigeon f***ing takes it!
S.push((t, D, sc) => {
  const tp = ct(sc, 'pigeon') - 0.1, tl = ct(sc, 'takes') + 0.1; slider.position.x = SLX - 0.5; perch.visible = true; inBox(); pigeon(PIN); br.position.copy(PIN); br.position.y -= 0.065;
  const a = V(0.9, 2.5, -3.2), b = V(0.26, 2.0, -1.0), m = V(0.12, 2.0, -0.35), k = seg(t, tp, tl);
  if (k < 1) { const u = k; const p = u < 0.5 ? vl(a, b, u * 2) : vl(vl(b, m, (u - 0.5) * 2), vl(m, SIT, (u - 0.5) * 2), (u - 0.5) * 2); pig.position.copy(p); flap(t); pig.rotation.y = lerp(-0.6, -1.2, u); pig.visible = t > tp; if (t > tp) OV.flap = t - tp; smug(); if (k > 0.45) { shock(t, 0); cat.g.rotation.y = -0.35; shockH(); } else { tired(); hb.head.rotation.set(0.3, -0.35, 0); } }
  else { const r = t - tl, sq = Math.exp(-r * 6); pig.position.copy(SIT); pig.position.y -= 0.09 * sq * Math.cos(r * 20); perch.position.y -= 0.09 * sq * Math.cos(r * 20); pig.rotation.y = 0.25; pig.scale.set(1 + 0.22 * sq, 1 - 0.22 * sq, 1); featherAt(SIT, r); shock(t, 0); cat.g.rotation.y = -0.55; cat.head.rotation.x = -0.2; shockH(); hb.head.rotation.set(0.05, -0.5, 0); hb.arms.forEach((q, i) => q.rotation.set(-2.75, 0, (i ? -1 : 1) * 0.25)); OV.pl2 = r; if (r > 0.65) { OV.coo2 = r - 0.65; pHead.rotation.z = 0.2; } }
  cams(t, D, V(0.28, 1.82, 3.15), V(0.26, 1.82, 3.0), V(0.27, 1.52, -0.7), 50, t > tl && t < tl + 0.12 ? 0.025 : 0);
});
// 10 It won't stop staring at you. (loops to the top)
S.push((t, D, sc) => {
  const ty = ct(sc, 'you.'); slider.position.x = SLX - 0.5; perch.visible = true; inBox(); pigeon(PIN); pig.position.copy(SIT); br.position.copy(PIN); br.position.y -= 0.065; pBob(t * 0.8); const q = eio(seg(t, 0.1, 0.5));
  pig.rotation.y = lerp(0.25, 0.95, q); pHead.rotation.y = 0.35 * q; pHead.rotation.x = 0.3 * q; cat.g.rotation.y = -0.75; cat.head.rotation.x = -0.3; if (t < ty) { angry(1); OV.anger = { level: 1, t: t - 0.3 }; } else { cat.g.rotation.y = lerp(-0.75, 0.0, eout(seg(t, ty, ty + 0.25))); cat.head.rotation.x = 0; cat.eyes.forEach(e => e.scale.setScalar(1.5)); catMouth.visible = true; catMouth.scale.set(0.7, 0.6, 0.4); OV.badge = t - ty - 0.1; } tired(); hb.head.rotation.set(0.4, -0.2, 0); OV.coo2 = t > 0.9 ? t - 0.9 : undefined;
  cams(t, D, V(0.1, 1.8, 2.1), V(0.03, 1.8, 1.45), vl(V(0.1, 1.52, -0.7), V(0.09, 1.55, -0.7), eio(seg(t, 0, D))));
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.font = `700 ${size}px Pop`; const hw = ctx.measureText(txt).width / 2 + size / 8; x = Math.min(845 - hw, Math.max(35 + hw, x)); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
const pk = x => back(Math.min(1, Math.max(0, x) / 0.14));
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '7 A.M. VS ONE FAT PIGEON'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 340); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const pigXY = () => { pig.updateMatrixWorld(true); return toScreen(pHead.getWorldPosition(V())); };
  const cy = y => Math.max(300, y);
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  const P = (k, d, txt, xy, dx, dy, size, rot, col) => { if (on(k, d)) pop2d(ctx, txt, xy[0] + dx, cy(xy[1] + dy), size, rot, pk(OV[k]), col); };
  const flick = (k, d, words, xy, dx, dy, size, col, sp = 7) => { if (on(k, d)) { const n = Math.floor(OV[k] * sp); pop2d(ctx, words[n % words.length], xy[0] + (n % 2 ? dx : -dx), cy(xy[1] + dy - (n % 2) * 30), size, n % 2 ? 0.1 : -0.1, 1, col); } };
  P('thump', 0.9, 'THUMP', [425, 1500], 0, 0, 150, -0.06, '#ffd400');
  P('stare', 99, 'coo.', pigXY(), 190, -60, 90, 0.08, '#fff');
  flick('ek', 99, ['EK', 'EK EK', 'EKEKEK'], headXY(), 70, -280, 120, '#ffd400', 8);
  P('coo', 99, 'coo.', pigXY(), 20, -190, 100, -0.08, '#fff');
  P('shk', 0.7, 'SHHHK', toScreen(V(SEAM, 2.2, CZ)), 0, 0, 150, -0.06, '#ffd400');
  P('night', 99, 'night.', humXY(), -40, -230, 90, -0.06, '#fff');
  flick('wig', 99, ['wiggle', 'WIGGLE'], headXY(), 90, -250, 90, '#fff0c0');
  P('pop', 0.55, 'POP', headXY(), 20, -330, 150, -0.08, '#ffd400');
  P('hi', 99, 'hi.', headXY(), 60, -320, 115, 0.08, '#ffd400');
  flick('clip', 1.05, ['CLIP', 'clip', 'CLIP!'], toScreen(FACE), 150, -340, 125, '#8fe8ff', 7);
  P('snap', 0.55, 'SNAP', headXY(), 0, -400, 150, -0.06, '#8fe8ff');
  if (on('AAA')) { const s = 120 + Math.min(1, OV.AAA / 1.4) * 35, n = Math.floor(OV.AAA * 12); pop2d(ctx, 'EKEKEKEK', 440 + (n % 3 - 1) * 14, 420 + (n % 2) * 16, s * 0.95, (n % 2 ? 0.05 : -0.05), 1, '#ff5a4a'); }
  P('seven', 99, "IT'S 7 A.M.!!", humXY(), 0, -220, 110, -0.05, '#ff9a8a');
  flick('flap', 99, ['flap', 'FLAP'], pigXY(), 60, 190, 95, '#fff', 9);
  P('dots', 99, '...', headXY(), 0, -190, 130, 0, '#fff');
  P('suck', 0.6, 'POP POP', [330, 440], 0, 0, 110, -0.08, '#8fe8ff');
  if (on('price')) { const s = pk(OV.price); ctx.save(); ctx.translate(330, 620); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(90, -70); ctx.lineTo(150, 0); ctx.lineTo(90, 70); ctx.lineTo(-150, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(100, 0, 13, 0, 7); ctx.fill(); ctx.font = '700 105px Pop'; ctx.fillText('$50', -30, 38); ctx.restore(); }
  flick('sniff', 99, ['sniff', 'sniff'], headXY(), 50, -170, 80, '#fff', 4);
  P('plop', 0.6, 'PLOP', headXY(), -40, -200, 115, -0.1, '#ffd400');
  P('sigh', 99, 'sigh...', humXY(), -60, -230, 85, 0.06, '#fff');
  P('pl2', 0.6, 'PLOP', pigXY(), 60, -180, 140, -0.08, '#ffd400');
  P('coo2', 99, 'coo.', pigXY(), 60, -170, 105, -0.06, '#fff');
  if (on('badge')) { const s = pk(OV.badge); ctx.save(); ctx.translate(430, 1480); ctx.scale(s, s); ctx.font = '700 76px Pop'; const a = 'PIGEON 1 : 0 YOU', w = ctx.measureText(a).width; ctx.fillStyle = '#e8283a'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2 - 34, -66, w + 68, 116, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillText(a, 0, 20); ctx.restore(); }
  if (OV.anger && OV.anger.t > 0) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger.t / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 170), cy(y - 150)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.restore();
};
