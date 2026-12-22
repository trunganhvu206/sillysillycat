// EP23 — Fresh sheets (Dale-style arms race: he's changing the sheets, you won't let him finish)

// ---------- 10 a.m. look: clock + daytime window
function drawClock10(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 132px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '10:00' : '10 00', 205, 120); g.font = 'bold 56px monospace'; g.fillText('AM', 452, 205); g.shadowBlur = 0; clockTex.needsUpdate = true; }
{ const tx = glass.material.map, g = tx.userData.g, w = 256, h = 300; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4aa8ff'); gr.addColorStop(1, '#c4e8ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff3a0'; g.beginPath(); g.arc(185, 70, 30, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.92)'; for (const [x, y, r] of [[55, 150, 24], [85, 140, 30], [118, 152, 22], [150, 230, 18], [175, 222, 24]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } tx.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Sp = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
function face(p, q) { return Math.atan2(q.x - p.x, q.z - p.z); }

// ---------- strip the bed: hide the engine blanket + pillow, bare striped mattress
const findM = (x, y, z) => scene.children.find(o => o.isMesh && Math.abs(o.position.x - x) < 0.01 && Math.abs(o.position.y - y) < 0.01 && Math.abs(o.position.z - z) < 0.01);
const oldPillow = findM(-1.8, 0.84, -3.5), mattress = findM(-1.8, 0.6, -2.3);
const tickTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#eef1f6'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fb3d6'; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 9, h); });
tickTex.wrapS = tickTex.wrapT = THREE.RepeatWrapping; tickTex.repeat.set(4, 4);
const tickM = M(0xffffff, { map: tickTex, roughness: 0.9 });
const MATT_Y = 0.745, BX = -1.8, BZ = -2.3;

// ---------- the fitted sheet: a deformable cloth (billows in the air, drapes on the mattress, shows the cat as a lump)
const SW = 2.1, SL = 3.3;
const sheetGeo = new THREE.PlaneGeometry(SW, SL, 70, 110); sheetGeo.rotateX(-Math.PI / 2);
const sheetTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e3f6ec'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,190,160,.35)'; for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.beginPath(); g.arc(x + 32 + (y % 128 ? 16 : 0), y + 32, 7, 0, 7); g.fill(); } });
sheetTex.wrapS = sheetTex.wrapT = THREE.RepeatWrapping; sheetTex.repeat.set(3, 5);
const sheet = mesh(sheetGeo, M(0xffffff, { map: sheetTex, roughness: 0.95, side: THREE.DoubleSide }), BX, 0, BZ);
const SB = Float32Array.from(sheetGeo.attributes.position.array);
// st = {air: 0 on bed .. 1 held up, H: height in the air, loose: wrinkles, lumps: [{x,z,h,r}] in world x/z}
function sheetSet(st, t) {
  const p = sheetGeo.attributes.position.array, L = st.lumps || [];
  for (let i = 0; i < p.length; i += 3) {
    const x = SB[i], z = SB[i + 2];
    const ex = Math.max(0, Math.abs(x) - 0.955), ez = Math.max(0, Math.abs(z) - 1.585);
    let yb = MATT_Y + 0.008 - (ex + ez) * 4.2 + (st.loose || 0) * 0.03 * Math.sin(x * 9 + z * 4) * Math.sin(z * 7 - x * 3 + 1);
    if (st.loose) yb -= (ex + ez) * 2 * st.loose * (0.6 + 0.4 * Math.sin(z * 5 + x * 3));
    for (const l of L) { const dx = x - (l.x - BX), dz = z - (l.z - BZ); yb += l.h * Math.exp(-(dx * dx + dz * dz) / (l.r * l.r)); }
    const near = (SW / 2 - x) / SW;   // 1 = the edge he holds (-x, his side)
    const ya = st.H + 0.22 * Math.sin(z * 2.1 - t * 7.5 + near * 2) * (1.1 - near) + 0.12 * Math.sin(x * 3 + t * 5) + 0.15 * (1 - near) * (1 - near) - 0.35 * near + 0.12 * Math.cos(z * 1.6);
    p[i + 1] = lerp(yb, ya, st.air || 0);
  }
  sheetGeo.attributes.position.needsUpdate = true; sheetGeo.computeVertexNormals();
}
const catLump = (x, z, s = 1, sharp = 0) => [{ x, z, h: 0.36 * s, r: 0.27 - 0.05 * sharp }, { x, z: z + 0.3, h: 0.3 * s, r: 0.17 - 0.03 * sharp }, { x: x - 0.09, z: z + 0.33, h: (0.05 + 0.12 * sharp) * s, r: 0.05 }, { x: x + 0.09, z: z + 0.33, h: (0.05 + 0.12 * sharp) * s, r: 0.05 }];

// tail sticking out of the foot of the sheet
const ptail = new THREE.Group(); scene.add(ptail);
{ const curve = new THREE.CatmullRomCurve3([V(0, 0, 0), V(0, 0.05, 0.12), V(0.06, 0.18, 0.2), V(0.02, 0.34, 0.18)]); mesh(new THREE.TubeGeometry(curve, 24, 0.035, 10), M(0xF2994A), 0, 0, 0, ptail); }

// ---------- duvet (two halves; the right half folds over like a taco) + pillows
const DZ = -2.1, DL = 2.2;
const duvM = M(0xffffff, { map: canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#4f7fe0'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 5; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }), roughness: 0.9 });
const duv = new THREE.Group(); scene.add(duv);
const dR = mesh(B(0.95, 0.07, DL), duvM, 0.475, 0, 0, duv);
const dLp = new THREE.Group(); duv.add(dLp); const dL = mesh(B(0.95, 0.07, DL), duvM, -0.475, 0, 0, dLp);
function makePillow(col, tex) { const g = new THREE.Group(); scene.add(g); const pm = M(col, { roughness: 0.95, map: tex || null }); mesh(B(1.1, 0.16, 0.46), pm, 0, 0, 0, g); for (const s of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.46, 16), pm, 0.55 * s, 0, 0, g); c.rotation.x = Math.PI / 2; } return g; }
const pil = makePillow(0xffffff); mesh(B(1.12, 0.165, 0.06), M(0xb8d4ff, { roughness: 0.9 }), 0, 0, 0, pil);
const furTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#f2994a'; g.fillRect(0, 0, w, h); g.lineWidth = 3; for (let i = 0; i < 500; i++) { const x = Math.random() * w, y = Math.random() * h, a = Math.random() * 6.3; g.strokeStyle = ['#ffd2a0', '#c96a22', '#ffb36b'][i % 3]; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6 * Math.cos(a + 1), y + 6 * Math.sin(a + 1), x + 12 * Math.cos(a), y + 12 * Math.sin(a)); g.stroke(); } });
const pilO = makePillow(0xffffff, furTex);
const PIL = V(BX, MATT_Y + 0.1, -3.45);

// ---------- the human (standing, legs) + oven mitts
const HS = 0.85;
const hb = makeHuman({ shirt: 0x2fa36b, legs: true }); hb.g.scale.setScalar(HS);
const mitts = hb.arms.map(a => { const g = new THREE.Group(); a.add(g); g.position.set(0, -0.62, 0); const mm = M(0xe03a2e, { roughness: 0.8 }); const m = mesh(Sp(0.14), mm, 0, -0.04, 0, g); m.scale.set(1, 1.35, 0.8); const th = mesh(Sp(0.07), mm, 0.11, 0.02, 0.03, g); th.scale.set(0.8, 1.3, 0.8); mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 16), M(0xffffff), 0, 0.12, 0, g); return g; });
const HP = V(-3.15, 0, -2.25), HRY = Math.PI / 2;
function stand(p = HP, ry = HRY) { hb.g.position.copy(p); hb.g.rotation.set(0, ry, 0); }
function arms(rx, rz = 0.12, sc = 1, rx2) { hb.arms.forEach((a, i) => { a.rotation.set(i ? (rx2 ?? rx) : rx, 0, (i ? -1 : 1) * rz); a.scale.set(1, sc, 1); }); }
function handW(i) { hb.g.updateMatrixWorld(true); return hb.arms[i].localToWorld(V(0, -0.62, 0)); }
function annoyed() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.3; b.position.y = 0.11; }); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.15; }); hb.eyes.forEach(e => e.scale.set(1, 0.6, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3.4, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.16; }); }
function happyH() { hb.eyes.forEach(e => e.scale.set(1.2, 0.5, 1)); hb.mouth.scale.set(1.9, 1.6, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.16; }); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(Sp(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head);
function shock() { cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry() { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function blissful() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function hop(a, b, j, h = 0.35) { const p = vl(a, b, eio(j)); p.y = lerp(a.y, b.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function loaf(k = 1) { cat.body.scale.set(0.95 + 0.13 * k, 1.15 - 0.22 * k, 1 + 0.12 * k); cat.head.position.y = 0.74 - 0.1 * k; }
function flop(k) { cat.body.scale.set(0.95 + 0.4 * k, 1.15 - 0.42 * k, 1 + 0.35 * k); cat.body.position.y = 0.32 - 0.07 * k; cat.head.position.y = 0.74 - 0.27 * k; cat.head.position.z = 0.03 + 0.14 * k; }

const C0 = V(-1.95, MATT_Y, -1.6);        // cat sits on the bare mattress
const LUMP = V(-2.25, MATT_Y, -1.75);      // the cat under the sheet
const CAM0 = [V(-0.2, 1.85, 1.6), V(-0.3, 1.82, 1.4), V(-2.15, 1.05, -1.95)];
const cams = (t, D, a, b, l, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);

globalThis.epReset = (T) => {
  drawClock10(); cup.visible = false; human.g.visible = false; blanket.visible = false; if (oldPillow) oldPillow.visible = false; if (mattress) mattress.material = tickM;
  lampOn(); lamp.intensity = 2.5; hemi.intensity = 1.5; moon.intensity = 2.3; moon.color.set(0xffe8c4);
  sheet.visible = true; sheet.position.set(BX, 0, BZ); sheet.rotation.set(0, 0, 0); sheet.scale.set(1, 1, 1); ptail.visible = false;
  duv.visible = false; duv.position.set(BX, MATT_Y + 0.045, DZ); duv.rotation.set(0, 0, 0); dLp.rotation.set(0, 0, 0); dLp.position.set(0, 0, 0); dL.scale.set(1, 1, 1);
  pil.visible = false; pil.position.copy(PIL); pil.rotation.set(0, 0, 0); pilO.visible = false; pilO.position.copy(PIL); pilO.rotation.set(0, 0, 0);
  stand(); hb.top.rotation.set(0, 0, 0); hb.head.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0); arms(-0.1); mitts.forEach(m => { m.visible = false; m.scale.setScalar(1); });
  hb.eyes.forEach(e => e.scale.set(1, 1, 1)); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  catMouth.visible = false; cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.body.position.y = 0.32; cat.head.position.set(0, 0.74, 0.03); cat.head.scale.set(1, 1, 1); cat.g.scale.setScalar(CS);
  cat.g.position.copy(C0); cat.g.rotation.y = face(C0, CAM0[0]); cat.tail.rotation.set(0, Math.sin(T * 3) * 0.3, 0);
};
// he holds the new sheet up and flaps it over the bed
function flapPose(t) { arms(-2.25 + 0.18 * Math.sin(t * 7.5), 0.1, 1.1); hb.top.rotation.x = 0.08; hb.head.rotation.x = -0.25; happyH(); }
function catGlare(t, tw) { const toCam = face(C0, CAM0[0]), up = face(C0, HP); const k = eio(seg(t, 0.9, 1.25)); cat.g.rotation.y = lerp(toCam, up + 0.4, k); angry(); cat.head.rotation.x = -0.35 * k; cat.tail.rotation.y = Math.sin(t * 9) * 0.6; if (t > tw) { OV.anger = t - tw; loaf(0.5 * eout(seg(t, tw, tw + 0.2))); } }

// 0 10 a.m. Fresh sheets. You won't let him finish.
S.push((t, D, sc) => {
  const tw = ct(sc, "won't"); flapPose(t); sheetSet({ air: 1, H: 1.95 }, t); catGlare(t, tw);
  cams(t, D, ...CAM0);
});
// 1 So you dive under the sheet.
S.push((t, D, sc) => {
  const td = ct(sc, 'dive') - 0.05, j = seg(t, td, td + 0.4), f = eio(seg(t, 0.15, td + 0.75));
  arms(lerp(-2.25, -0.9, f), 0.1, 1.1); hb.top.rotation.x = 0.25 * f; hb.head.rotation.x = -0.25 + 0.5 * f; happyH();
  const lu = j >= 1 ? eout(seg(t, td + 0.4, td + 0.6)) : 0;
  sheetSet({ air: 1 - f, H: lerp(1.75, 1.1, f), loose: 1, lumps: lu > 0 ? catLump(LUMP.x, LUMP.z, lu * (1 + 0.15 * Math.sin(t * 14))) : [] }, t);
  if (j <= 0) { cat.g.position.copy(C0); cat.g.rotation.y = face(C0, LUMP); hunt(); loaf(0.8 * seg(t, 0, td)); }
  else if (j < 1) { hop(C0, LUMP, j, 0.25); cat.g.rotation.y = face(C0, LUMP); cat.g.rotation.x = 0.4; hunt(); }
  else { cat.g.visible = false; OV.wiggle = t - td - 0.4; }
  cams(t, D, CAM0[1], V(-0.5, 1.95, 0.9), V(-2.1, 0.9, -1.9), 50);
});
// 2 And he f***ing tucks you in!
S.push((t, D, sc) => {
  const tt = ct(sc, 'tucks') + 0.15, k = eio(seg(t, 0.1, tt)), tg = seg(t, tt, tt + 0.5);
  cat.g.visible = false; hb.top.rotation.x = 0.55 * k; hb.head.rotation.x = 0.35 * k; smugH();
  const tuck = Math.sin(Math.max(0, t - tt) * 22) * (1 - tg) * 0.3; arms(lerp(-0.9, -1.15, k) + tuck, 0.12, lerp(1.1, 1.4, k), lerp(-0.9, -1.15, k) - tuck);
  const sharp = eout(tg); sheetSet({ air: 0, H: 1.1, loose: 1 - sharp, lumps: catLump(LUMP.x, LUMP.z, 1 + 0.12 * sharp, sharp) }, t);
  if (t > tt) { OV.tuck = t - tt; if (t > ct(sc, 'in!')) OV.shockAt = [LUMP.x, 1.2, LUMP.z + 0.25, t - ct(sc, 'in!')]; ptail.visible = false; ptail.position.set(LUMP.x + 0.1, MATT_Y - 0.08, -0.69); ptail.rotation.set(0.3, Math.sin(t * 30) * 0.5, 0); }
  cams(t, D, V(-0.5, 1.95, 0.9), V(-0.65, 1.9, 0.7), V(-2.25, 0.9, -1.9), 50, t > tt && t < tt + 0.15 ? 0.02 : 0);
});
// 3 So you attack his hand.
S.push((t, D, sc) => {
  cat.g.visible = false; ptail.visible = false; ptail.position.set(LUMP.x + 0.1, MATT_Y - 0.08, -0.69); ptail.rotation.set(0.3, Math.sin(t * 9) * 0.6, 0);
  const th = ct(sc, 'hand.') - 0.05, j = seg(t, th - 0.12, th + 0.08), back_ = eout(seg(t, th + 0.05, th + 0.3));
  // his hand smooths the sheet towards you, then jerks back
  hb.top.rotation.x = 0.55; hb.head.rotation.x = 0.35; smugH();
  const sw = Math.sin(t * 4) * 0.15; arms(-1.15 + sw * 0.4, 0.12, 1.4, -0.6); hb.arms[0].rotation.z = 0.12 + 0.25 * seg(t, 0, th) ;
  if (t > th) { arms(lerp(-1.1, -2.6, back_), 0.12, lerp(1.4, 1.0, back_), lerp(-0.6, -2.4, back_)); hb.top.rotation.x = lerp(0.55, 0.05, back_); hb.head.rotation.x = lerp(0.35, -0.1, back_); shockH(); OV.ow = t - th; }
  const lx = LUMP.x + 0.35 * Math.sin(j * Math.PI) + 0.1 * j, ls = 1 + 0.9 * Math.sin(j * Math.PI);
  sheetSet({ air: 0, H: 1.1, loose: 0, lumps: catLump(lx, LUMP.z, ls, 1) }, t);
  if (j > 0.3 && j < 1) OV.swat = j; if (t > th) OV.swatT = t - th;
  cams(t, D, V(-0.7, 1.85, 0.3), V(-0.8, 1.82, 0.15), V(-2.4, 1.0, -2.0), 50, t > th && t < th + 0.12 ? 0.025 : 0);
});
// 4 And he f***ing puts on oven mitts!
S.push((t, D, sc) => {
  cat.g.visible = false; ptail.visible = false; ptail.position.set(LUMP.x + 0.1, MATT_Y - 0.08, -0.69);
  const tp = ct(sc, 'puts') + 0.1, tm = ct(sc, 'mitts!') + 0.05;
  const m = back(seg(t, tp, tp + 0.3)); mitts.forEach(x => { x.visible = t > tp; x.scale.setScalar(Math.max(0.01, m)); });
  let pat = 0, sq = 0;
  if (t < tm) { arms(-1.6, 0.35, 1.0); hb.top.rotation.x = 0.1; hb.head.rotation.x = 0.1; t > tp ? smugH() : annoyed(); ptail.rotation.set(0.3, Math.sin(t * 9) * 0.6, 0); }
  else { const r = t - tm; pat = Math.abs(Math.sin(r * 11)); sq = Math.max(0, 1 - pat * 3); hb.top.rotation.x = 0.55; hb.head.rotation.x = 0.35; smugH(); arms(-1.2 + 0.35 * pat, 0.12, 1.4, -1.2 + 0.35 * Math.abs(Math.sin(r * 11 + 1.6))); OV.pat = r; ptail.rotation.set(0.3, Math.sin(t * 30) * 0.6, 0); }
  sheetSet({ air: 0, H: 1.1, loose: 0, lumps: catLump(LUMP.x, LUMP.z, 1 - 0.35 * sq, 1) }, t);
  cams(t, D, V(-1.0, 1.9, 0.0), V(-1.1, 1.85, -0.15), V(-2.55, 1.1, -2.0), 50);
});
// 5 So you lie on the duvet.
const CD = V(-1.33, MATT_Y + 0.08, -1.25), FLOOR = V(-0.45, 0, -0.55);
S.push((t, D, sc) => {
  sheetSet({ air: 0, H: 1.1, loose: 0, lumps: [] }, t); duv.visible = true; mitts.forEach(x => x.visible = true);
  hb.top.rotation.x = 0.1; arms(-0.5, 0.25, 1.0); annoyed(); hb.head.rotation.x = 0.25;
  const tl = ct(sc, 'lie') - 0.15, j = seg(t, tl, tl + 0.45);
  if (j <= 0) { cat.g.position.copy(FLOOR); cat.g.rotation.y = face(FLOOR, CD); loaf(0.7); hunt(); cat.g.rotation.z = Math.sin(t * 30) * 0.04; }
  else if (j < 1) { hop(FLOOR, CD, j, 0.7); cat.g.rotation.y = face(FLOOR, CD); cat.g.rotation.x = -0.3 * Math.cos(j * Math.PI); hunt(); }
  else { const r = eout(seg(t, tl + 0.45, tl + 0.7)); cat.g.position.copy(CD); cat.g.rotation.y = lerp(face(FLOOR, CD), 0.15, r); flop(r); smug(); OV.flop = t - tl - 0.45; }
  cams(t, D, V(0.1, 2.0, 0.9), V(-0.05, 1.95, 0.7), V(-1.7, 0.85, -1.6), 50);
});
// 6 And he f***ing zips you inside!
S.push((t, D, sc) => {
  sheetSet({ air: 0, H: 1.1, loose: 0, lumps: [] }, t); duv.visible = true; mitts.forEach(x => x.visible = true);
  const tz = ct(sc, 'zips') + 0.05, k = eio(seg(t, tz - 0.3, tz + 0.2)), r = t - tz - 0.2;
  dLp.rotation.z = -Math.PI * k; dLp.position.y = 0.13 * k; dL.scale.y = 1 + 2.2 * k;
  hb.top.rotation.x = lerp(0.6, 0.35, k); hb.head.rotation.x = 0.3; smugH(); arms(lerp(-1.2, -2.1, k), 0.12, 1.4);
  cat.g.position.copy(CD); cat.g.rotation.y = 0.15; flop(1);
  if (k < 0.5) smug(); else { shock(); cat.head.rotation.x = -0.15; cat.g.rotation.z = Math.sin(t * 25) * 0.04 * (r > 0 ? 1 : 0); }
  if (r > 0) { OV.zip = r; if (r > 0.3) OV.shockCat = r - 0.3; }
  cams(t, D, V(-0.2, 1.9, 0.6), V(-0.4, 1.85, 0.35), V(-1.6, 0.9, -1.5), 50);
});
// 7 So you roll on his pillow.
const HP2 = V(-3.15, 0, -2.85);
S.push((t, D, sc) => {
  sheetSet({ air: 0, H: 1.1, loose: 0, lumps: [] }, t); duv.visible = true; pil.visible = true; mitts.forEach(x => x.visible = false);
  stand(HP2); hb.top.rotation.x = 0.05; arms(-0.15, 0.15); annoyed(); hb.head.rotation.set(0.2, 0.3, 0);
  const tr = ct(sc, 'roll') - 0.05, top = V(BX, PIL.y + 0.1, PIL.z + 0.02), j = seg(t, 0, 0.35), from = V(-1.9, MATT_Y + 0.08, -2.4);
  if (j < 1) { hop(from, top, j, 0.3); cat.g.rotation.y = Math.PI; hunt(); }
  else { cat.g.position.copy(top); cat.g.rotation.y = face(top, V(-0.3, 0, -1.4)); flop(1); const rr = Math.max(0, t - tr); cat.g.rotation.z = rr > 0 ? Math.sin(rr * 10) * 1.25 : 0; cat.g.position.y += Math.abs(Math.sin(rr * 10)) * 0.05; blissful(); if (rr > 0) { OV.fur = rr; pil.scale.set(1, 1 - 0.15 * Math.abs(Math.cos(rr * 10)), 1); } }
  cams(t, D, V(-0.3, 1.6, -1.4), V(-0.4, 1.55, -1.6), V(-1.9, 0.95, -3.3), 50);
});
// 8 And now it's f***ing orange!
S.push((t, D, sc) => {
  sheetSet({ air: 0, H: 1.1, loose: 0, lumps: [] }, t); duv.visible = true;
  stand(HP2); const to = ct(sc, 'orange!') - 0.15, k = eio(seg(t, 0, 0.45));
  // he picks the pillow up in front of him
  const hold = V(-2.62, 1.25, -2.85), p = vl(PIL, hold, k); pil.position.copy(p); pilO.position.copy(p); pil.rotation.set(0, lerp(0, Math.PI / 2, k), lerp(0, 0.25, k)); pilO.rotation.copy(pil.rotation);
  pil.visible = t < to; pilO.visible = t >= to; hb.top.rotation.x = 0.15; arms(-1.25, 0.3, 1.0); hb.head.rotation.x = 0.1;
  if (t < to) annoyed(); else { shockH(); OV.wat = t - to; OV.poof = t - to; }
  const seat = V(-1.4, MATT_Y + 0.08, -2.7); cat.g.position.copy(seat); cat.g.rotation.y = face(seat, V(0.1, 0, -0.5)); smug(); loaf(0.4); cat.tail.rotation.y = Math.sin(t * 4) * 0.4;
  cams(t, D, V(0.1, 1.9, -0.5), V(0.0, 1.85, -0.7), V(-2.2, 1.1, -2.85), 50, t > to && t < to + 0.15 ? 0.02 : 0);
});
// 9 So he f***ing starts over!
S.push((t, D, sc) => {
  const ts = ct(sc, 'starts') + 0.05, k = eio(seg(t, ts - 0.15, ts + 0.35)), tov = ct(sc, 'over!');
  const fly = (o, dx, dy, s) => { o.position.x += dx * k; o.position.y += dy * k; o.visible = o.visible && k < 1; };
  if (t < tov) {
    sheetSet({ air: 0, H: 1.1, loose: 0, lumps: [] }, t); sheet.position.x -= 1.4 * k; sheet.position.y += 1.6 * k; sheet.rotation.z = 0.6 * k; sheet.visible = k < 1;
    duv.visible = true; fly(duv, -1.2, 1.9); duv.rotation.z = 0.8 * k; pilO.visible = true; fly(pilO, -0.9, 1.6); pilO.rotation.z = 2 * k;
    hb.top.rotation.x = 0.2; arms(lerp(-1.0, -2.6, k), 0.2, 1.2); t > ts ? smugH() : annoyed();
    const seat = V(-1.6, MATT_Y + 0.08 * (1 - k), -1.5); cat.g.position.copy(seat); cat.g.rotation.y = face(seat, CAM0[0]); if (k < 0.3) smug(); else { shock(); OV.shockCat = t - ts; }
    if (t > ts) OV.whoosh = t - ts;
  } else {
    const r = t - tov; flapPose(t); sheetSet({ air: 1, H: 1.95 }, t); sheet.scale.setScalar(Math.max(0.01, back(seg(r, 0, 0.3))));
    cat.g.position.copy(C0); cat.g.rotation.y = face(C0, CAM0[0]); shock(); OV.shockCat = 1; OV.badge = r;
  }
  cams(t, D, V(-0.4, 2.0, 1.1), CAM0[0], CAM0[2], 50);
});
// 10 You won't let him finish. (same as the top: loops)
S.push((t, D, sc) => {
  flapPose(t); sheetSet({ air: 1, H: 1.95 }, t); catGlare(t + 1.3, 0); OV.badge = 1;
  setCam(vl(CAM0[1], CAM0[0], eio(seg(t, 0, D))), CAM0[2], 50);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s, fill = '#fff') { ctx.save(); ctx.font = `700 ${size}px Pop`; const hw = ctx.measureText(txt).width / 2 + size / 8; x = Math.min(845 - hw, Math.max(35 + hw, x)); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
const pk = x => back(Math.min(1, Math.max(0, x) / 0.14));
function badge(ctx, txt, x, y, s, col, size = 76) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = `700 ${size}px Pop`; const w = ctx.measureText(txt).width; ctx.fillStyle = col; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2 - 34, -size * 0.87, w + 68, size * 1.53, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillText(txt, 0, size * 0.26); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = '10 A.M. VS FRESH SHEETS'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 320); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const cy = y => Math.max(470, Math.min(1150, y));
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  const P = (k, d, txt, xy, dx, dy, size, rot, col) => { if (on(k, d)) pop2d(ctx, txt, xy[0] + dx, cy(xy[1] + dy), size, rot, pk(OV[k]), col); };
  const flick = (k, d, words, xy, dx, dy, size, col, sp = 7) => { if (on(k, d)) { const n = Math.floor(OV[k] * sp); pop2d(ctx, words[n % words.length], xy[0] + (n % 2 ? dx : -dx), cy(xy[1] + dy - (n % 2) * 30), size, n % 2 ? 0.1 : -0.1, 1, col); } };
  const lumpXY = toScreen(V(LUMP.x, 1.0, LUMP.z + 0.15));

  if (on('wiggle', 1.2)) flick('wiggle', 1.2, ['wiggle', 'wiggle'], lumpXY, 40, -200, 90, '#fff', 5);
  flick('tuck', 1.0, ['TUCK', 'TUCK'], lumpXY, 60, -330, 120, '#ffd400', 8);
  if (OV.shockAt) { const [x, y, z, r] = OV.shockAt; const p = toScreen(V(x, y, z)); if (r > 0) pop2d(ctx, '!', p[0] + 170, cy(p[1] - 60), 170, 0, pk(r), '#fff'); }
  if (on('swat')) { const [x, y] = lumpXY; ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.globalAlpha = Math.sin(OV.swat * Math.PI); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x + 40 + i * 35, y - 170 + i * 25); ctx.lineTo(x + 230 + i * 35, y - 40 + i * 25); ctx.stroke(); } ctx.restore(); }
  P('swatT', 0.8, 'SWAT', lumpXY, 120, -230, 140, -0.1, '#ffd400');
  P('ow', 99, 'OW!', humXY(), -40, -170, 150, 0.08, '#ff5a4a');
  flick('pat', 99, ['pat', 'PAT'], lumpXY, 60, -230, 120, '#ffd400', 5.5);
  P('flop', 0.8, 'FLOP', headXY(), -40, -200, 140, -0.08, '#ffd400');
  if (on('zip')) { const a = toScreen(V(-1.8, MATT_Y + 0.3, DZ + DL / 2 + 0.02)), b = toScreen(V(-0.85, MATT_Y + 0.2, DZ + DL / 2 + 0.02)); const u = eout(seg(OV.zip, 0, 0.35)); const ex = lerp(a[0], b[0], u), ey = lerp(a[1], b[1], u);
    ctx.save(); ctx.strokeStyle = '#d8d8d8'; ctx.lineWidth = 14; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#cfcfcf'; ctx.strokeStyle = '#111'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(ex - 18, ey - 26, 36, 52, 8); ctx.fill(); ctx.stroke(); ctx.restore();
    pop2d(ctx, 'ZZZIP', (a[0] + b[0]) / 2, cy(Math.min(a[1], b[1]) - 360), 150, -0.06, pk(OV.zip), '#ffd400'); }
  P('shockCat', 99, '!', headXY(), 90, -170, 170, 0, '#fff');
  if (on('fur') || on('poof')) { const [x, y] = on('poof') ? toScreen(pilO.position) : headXY(); const r = on('poof') ? OV.poof : OV.fur; ctx.save(); ctx.strokeStyle = '#f2994a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let i = 0; i < 18; i++) { const p = (r * 0.8 + i / 18) % 1, a = i * 2.4; const px = x + Math.cos(a) * (60 + p * 240), py = y - 40 + Math.sin(a) * (40 + p * 120) - p * 160; ctx.globalAlpha = Math.sin(p * Math.PI); ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 10, py - 12, px + 22, py - 4); ctx.stroke(); } ctx.restore(); }
  P('wat', 99, '?!', humXY(), 60, -250, 160, 0.08, '#fff');
  flick('whoosh', 0.6, ['WHOOSH'], toScreen(V(-2.6, 1.6, -2.0)), 0, -60, 130, '#ffd400', 1);
  if (on('anger')) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 150), cy(y - 150)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  if (on('badge')) badge(ctx, 'ROUND 2', 430, 1480, pk(OV.badge), '#2fa36b', 84);
  ctx.restore();
};
