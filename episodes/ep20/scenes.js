// EP20 — His video game (Dale-style arms race: he's gaming, the cat won't let him win)

// ---------- 9 p.m. look
function drawClock9(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '9:00' : '9 00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('PM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }
const B = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const Sp = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);

// ---------- the game (one draw function for the TV and the handheld)
function drawGame(g, w, h, t, mode) {
  if (mode == 'off') { g.fillStyle = '#050505'; g.fillRect(0, 0, w, h); return; }
  if (mode == 'flash') { g.fillStyle = '#050505'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(0, h / 2 - 3, w, 6); return; }
  g.fillStyle = '#0c0830'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { const x = (i * 97) % w, y = ((i * 53) + t * 120 * (1 + i % 3)) % h; g.fillRect(x, y, 3, 3); }
  if (mode == 'over') { g.fillStyle = '#ff2a2a'; g.font = `700 ${Math.round(h * 0.2)}px Pop`; g.textAlign = 'center'; g.fillText('GAME OVER', w / 2, h * 0.55); g.textAlign = 'left'; return; }
  // aliens
  const cols = ['#7ee06b', '#ff6fb1', '#5cc8ff'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { if ((r * 7 + c + Math.floor(t * 3)) % 9 == 0) continue; const x = w * 0.12 + c * w * 0.11 + Math.sin(t * 2) * w * 0.05, y = h * 0.2 + r * h * 0.12; g.fillStyle = cols[r]; g.fillRect(x - 14, y - 9, 28, 18); g.fillRect(x - 20, y + 4, 8, 8); g.fillRect(x + 12, y + 4, 8, 8); g.fillStyle = '#000'; g.fillRect(x - 8, y - 4, 5, 5); g.fillRect(x + 3, y - 4, 5, 5); }
  // ship + bullets
  const sx = w / 2 + Math.sin(t * 3.1) * w * 0.3, sy = h * 0.86;
  g.fillStyle = '#ffd400'; for (let i = 0; i < 6; i++) { const by = sy - ((t * 900 + i * 60) % (h * 0.8)); g.fillRect(sx - 3 + Math.sin(t * 3.1 - i * 0.07) * 0, by, 6, 16); }
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(sx, sy - 26); g.lineTo(sx + 24, sy + 14); g.lineTo(sx - 24, sy + 14); g.fill(); g.fillStyle = '#ff5a5a'; g.fillRect(sx - 6, sy + 10, 12, 10);
  // boom
  const bt = (t * 2.5) % 1; g.fillStyle = `rgba(255,170,40,${1 - bt})`; g.beginPath(); g.arc(w * 0.45 + Math.sin(Math.floor(t * 2.5) * 7) * w * 0.25, h * 0.3, 10 + bt * 40, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.font = `700 ${Math.round(h * 0.09)}px monospace`; g.fillText('SCORE ' + String(98000 + Math.floor(t * 137) * 10).padStart(6, '0'), w * 0.04, h * 0.1);
  g.fillStyle = '#7ee06b'; g.fillText('LV 47', w * 0.76, h * 0.1);
}
const tvT = canvasTex(512, 300, () => { }), hhT = canvasTex(256, 150, () => { });
function tv(t, mode) { drawGame(tvT.userData.g, 512, 300, t, mode); tvT.needsUpdate = true; tvL.intensity = mode == 'off' ? 0 : 1.6; }
function hh(t, mode) { drawGame(hhT.userData.g, 256, 150, t, mode); hhT.needsUpdate = true; }

// ---------- TV stand, TV, console, cable, power strip
const SX = 0.6, SZ = -1.6, STY = 0.45;
{ const wm = M(0x3a2a20, { roughness: 0.6 }); mesh(B(1.1, STY, 0.42), wm, SX, STY / 2, SZ); }
const tvG = new THREE.Group(); scene.add(tvG); tvG.position.set(SX, STY, SZ - 0.08);
{ const bk = M(0x151515, { roughness: 0.35 }); mesh(B(0.3, 0.02, 0.16), bk, 0, 0.01, 0, tvG); mesh(B(0.05, 0.08, 0.04), bk, 0, 0.06, 0, tvG); mesh(B(0.98, 0.58, 0.05), bk, 0, 0.39, 0, tvG);
  const scr = mesh(new THREE.PlaneGeometry(0.92, 0.52), new THREE.MeshBasicMaterial({ map: tvT }), 0, 0.39, 0.027, tvG); scr.castShadow = false; }
const tvL = new THREE.PointLight(0x7a8cff, 1.6, 4, 1.5); tvL.position.set(SX, 0.85, SZ + 0.4); scene.add(tvL);
const CON = V(0.22, STY, SZ + 0.08);
const ledM = new THREE.MeshBasicMaterial({ color: 0x40ff60 });
const consoleG = new THREE.Group(); scene.add(consoleG); consoleG.position.copy(CON);
{ mesh(B(0.34, 0.07, 0.24), M(0xf2f2f2, { roughness: 0.4 }), 0, 0.035, 0, consoleG); mesh(B(0.34, 0.012, 0.24), M(0x222222), 0, 0.073, 0, consoleG); mesh(Sp(0.012, 8, 6), ledM, 0.12, 0.035, 0.121, consoleG).castShadow = false; }
const STRIP = V(1.05, 0.02, SZ - 0.45);
mesh(B(0.3, 0.04, 0.08), M(0xeeeeee), STRIP.x + 0.08, 0.02, STRIP.z);
const plug = mesh(B(0.05, 0.04, 0.05), M(0x222222), 0, 0, 0);
const cableM = M(0x111111, { roughness: 0.5 }); let cable = null;
function drawCable(p) { if (cable) { scene.remove(cable); cable.geometry.dispose(); }
  const pts = [V(SX + 0.25, STY + 0.25, SZ - 0.12), V(SX + 0.35, STY, SZ - 0.25), V(SX + 0.4, 0.02, SZ - 0.32), V((SX + 0.4 + p.x) / 2, 0.02, (SZ - 0.32 + p.z) / 2), p.clone()];
  cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.008, 6), cableM); scene.add(cable); plug.position.copy(p); }
// beanbag
mesh(Sp(0.45, 24, 16), M(0x2f3f6a, { roughness: 0.9 }), SX, 0.2, 0.5).scale.set(1, 0.5, 1);
// controller
const pad = new THREE.Group(); scene.add(pad);
{ const pm = M(0x222228, { roughness: 0.4 }); mesh(B(0.18, 0.04, 0.09), pm, 0, 0, 0, pad); for (const s of [-1, 1]) { const gr = mesh(Sp(0.04, 12, 8), pm, 0.08 * s, -0.005, 0.03, pad); gr.scale.set(1, 0.7, 1.4); }
  const bc = [0xff4a4a, 0x4aff7a, 0x4a9aff, 0xffd400]; bc.forEach((c, i) => mesh(Sp(0.009, 8, 6), new THREE.MeshBasicMaterial({ color: c }), 0.045 + (i % 2 ? 0.015 : -0.015) * (i < 2), 0.022, (i >= 2 ? 0.015 : -0.015) * 0 + (i == 0 ? -0.015 : i == 1 ? 0.015 : 0), pad));
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 10), M(0x444444), -0.045, 0.025, 0, pad); }
// handheld
const hand = new THREE.Group(); scene.add(hand);
{ mesh(B(0.18, 0.1, 0.02), M(0x222222, { roughness: 0.3 }), 0, 0, 0, hand); const s = mesh(new THREE.PlaneGeometry(0.16, 0.09), new THREE.MeshBasicMaterial({ map: hhT }), 0, 0, 0.011, hand); s.castShadow = false;
  mesh(B(0.05, 0.1, 0.024), M(0x00b8e6), -0.115, 0, 0, hand); mesh(B(0.05, 0.1, 0.024), M(0xff4a4a), 0.115, 0, 0, hand); }
const hhL = new THREE.PointLight(0x9aa8ff, 0, 1.2, 1.5); scene.add(hhL);
// $45 fish tablet
const fishT = canvasTex(320, 220, () => { });
function drawFish(t) { const g = fishT.userData.g, w = 320, h = 220; const r = g.createLinearGradient(0, 0, 0, h); r.addColorStop(0, '#3fc0ff'); r.addColorStop(1, '#1565c0'); g.fillStyle = r; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc((i * 47) % w, h - ((t * 60 + i * 40) % h), 5, 0, 7); g.fill(); }
  const fx = w / 2 + Math.sin(t * 1.6) * w * 0.32, fy = h / 2 + Math.sin(t * 2.3) * h * 0.2, d = Math.cos(t * 1.6) > 0 ? 1 : -1;
  g.save(); g.translate(fx, fy); g.scale(d, 1); g.fillStyle = '#ff8a1f'; g.beginPath(); g.ellipse(0, 0, 40, 22, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-34, 0); g.lineTo(-62, -20); g.lineTo(-62, 20); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(20, -6, 8, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(22, -6, 4, 0, 7); g.fill(); g.restore(); fishT.needsUpdate = true; }
const tab = new THREE.Group(); scene.add(tab); const TBP = V(1.25, 0, -0.55);
{ mesh(B(0.36, 0.02, 0.26), M(0x1a1a1a, { roughness: 0.3 }), 0, 0.01, 0, tab); const s = mesh(new THREE.PlaneGeometry(0.32, 0.22), new THREE.MeshBasicMaterial({ map: fishT }), 0, 0.021, 0, tab); s.rotation.x = -Math.PI / 2; s.castShadow = false; }

// ---------- the human (sits on the beanbag facing the TV, -z)
const hb = makeHuman({ shirt: 0x3c9a6a, legs: false }); hb.g.scale.setScalar(0.88);
const legs = [];
{ const pm = M(0x4a4a58), bk = M(0xf0f0f0, { roughness: 0.5 });
  for (const s of [-1, 1]) { const hip = new THREE.Group(); hip.position.set(0.14 * s, 0.9, 0); hb.g.add(hip);
    mesh(new THREE.CylinderGeometry(0.125, 0.115, 0.46, 14), pm, 0, -0.23, 0, hip);
    const knee = new THREE.Group(); knee.position.set(0, -0.46, 0); hip.add(knee);
    mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.44, 14), pm, 0, -0.22, 0, knee);
    mesh(B(0.2, 0.1, 0.32), bk, 0, -0.44, 0.06, knee);
    legs.push({ hip, knee }); } }
// headset
{ const hm = M(0x222222, { roughness: 0.3 }); const band = mesh(new THREE.TorusGeometry(0.31, 0.02, 8, 24, Math.PI), hm, 0, 0.02, 0, hb.head); band.rotation.y = Math.PI / 2;
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 16), M(0xff4a4a), 0.3 * s, 0, 0, hb.head).rotation.z = Math.PI / 2; }
const handR = new THREE.Object3D(); handR.position.set(0, -0.62, 0); hb.arms[0].add(handR);
const handL = new THREE.Object3D(); handL.position.set(0, -0.62, 0); hb.arms[1].add(handL);
const HP = V(SX, 0, 0.45);
function sitStand(k) { hb.g.position.set(HP.x, lerp(-0.31, 0, k), HP.z + 0.15 * k); hb.g.rotation.set(0, Math.PI, 0); legs.forEach(l => { l.hip.rotation.x = lerp(-Math.PI / 2, 0, k); l.knee.rotation.x = lerp(Math.PI / 2, 0, k); }); }
const W_ = o => { hb.g.updateMatrixWorld(true); return o.getWorldPosition(V()); };
function focus() { hb.head.rotation.set(0.1, 0, 0); hb.eyes.forEach(e => e.scale.set(1, 0.55, 1)); hb.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * 0.15; b.position.y = 0.11; }); }
function grip(t, sp = 9, k = 1, ax = -1.0) { const a = Math.sin(t * sp), b = Math.sin(t * sp * 1.3 + 2.1); hb.arms[0].rotation.set(ax - 0.06 * a * k, 0, 0.45 + 0.04 * b * k); hb.arms[1].rotation.set(ax - 0.06 * b * k, 0, -0.45 - 0.04 * a * k); }
function holdPad(off = 0.03) { const a = W_(handR), b = W_(handL); const p = vl(a, b, 0.5); p.y += off; pad.position.copy(p); pad.rotation.set(0.5, Math.PI, 0); pad.visible = true; return p; }
function smugH() { hb.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.2; b.position.y = 0.12; }); hb.eyes.forEach(e => e.scale.set(1, 0.5, 1)); hb.mouth.scale.set(1.6, 1, 1); hb.mouth.rotation.z = 0.15; }
function shockH() { hb.eyes.forEach(e => e.scale.setScalar(1.5)); hb.mouth.scale.set(1.2, 3.4, 1); hb.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.15; }); }

// ---------- cat extras
const CS = 0.7;
const catMouth = mesh(Sp(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head);
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry() { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); }
function smug() { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); }
function hunt() { cat.eyes.forEach(e => e.scale.set(1.5, 1.5, 1)); }
function sleepy() { cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => { c.visible = true; c.rotation.z = Math.PI; }); }
function face(p, q) { return Math.atan2(q.x - p.x, q.z - p.z); }
function hop(a, b, j, h = 0.35) { const p = vl(a, b, eio(j)); p.y = lerp(a.y, b.y, j) + Math.sin(j * Math.PI) * h; cat.g.position.copy(p); }
function catWalk(t, k = 1) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.025 * k; }
function loaf(k = 1) { cat.body.scale.set(0.95 + 0.13 * k, 1.15 - 0.22 * k, 1 + 0.12 * k); cat.head.position.y = 0.74 - 0.1 * k; }
const CF = V(1.25, 0, -0.75), CTV = V(SX, STY, SZ + 0.12);
function onConsole() { cat.g.position.set(CON.x, STY + 0.06, CON.z + 0.02); cat.g.rotation.y = 0.5; cat.tail.visible = false; loaf(0.9); }
function flopLap(k = 1) { const p = holdPad(0); cat.g.rotation.set(0, Math.PI, 0); loaf(0.9 * k); cat.tail.visible = false; cat.g.position.set(p.x, p.y - 0.06 + 0.1 * (1 - k), p.z - 0.04); }

globalThis.epReset = (T) => {
  drawClock9(); cup.visible = false; human.g.visible = false; lampOn(); lamp.intensity = 4;
  hemi.intensity = 1.35; moon.intensity = 1.6;
  tv(T, 'play'); hh(T, 'play'); drawFish(T); drawCable(V(STRIP.x, 0.04, STRIP.z + 0.0)); ledM.color.set(0x40ff60);
  hand.visible = false; hhL.intensity = 0; tab.visible = false; tab.position.copy(TBP); tab.rotation.set(0, 0.3, 0); pad.visible = true;
  sitStand(0); hb.g.visible = true; hb.top.rotation.set(0, 0, 0); hb.mouth.scale.set(1, 1, 1); hb.mouth.rotation.set(0, 0, 0); focus(); grip(T, 9, 1); hb.arms.forEach(a => a.scale.set(1, 1, 1)); holdPad();
  catMouth.visible = false; cat.tail.visible = true; cat.g.rotation.order = 'YXZ'; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03); cat.head.scale.set(1, 1, 1); cat.g.visible = true; cat.g.scale.setScalar(CS);
  cat.g.position.copy(CF); cat.g.rotation.y = face(CF, HP); cat.tail.rotation.y = Math.sin(T * 5) * 0.4;
};
const LOOK = V(0.6, 0.6, -0.8);
const cams = (t, D, a, b, l = LOOK, fov = 50, sh = 0) => setCam(vl(a, b, eio(seg(t, 0, D))), l, fov, sh);
const OTS = [V(1.75, 1.65, 2.35), V(1.65, 1.6, 2.15), V(0.75, 0.75, -1.1)];   // over the shoulder at the TV

// 0 9 p.m. He's gaming. You won't let him win.
S.push((t, D, sc) => {
  const tg = ct(sc, 'gaming.') - 0.1, ty = ct(sc, "won't") - 0.12;
  if (t < tg) { drawClock9(Math.floor(t * 4) % 2 == 0); setCam(V(-0.2, 2.88, lerp(-2.6, -2.95, seg(t, 0, tg))), V(-0.2, 2.86, -3.94), 50); return; }
  if (t < ty) { const r = t - tg; OV.pew = r; cams(r, ty - tg, OTS[0], OTS[1], OTS[2], 50); return; }
  const r = t - ty; hunt(); cat.head.rotation.set(0.15, 0, Math.sin(t * 1.5) * 0.08); cat.tail.rotation.y = Math.sin(t * 7) * 0.6; OV.stare = r - 0.4;
  cams(r, D - ty, V(2.25, 0.95, 0.85), V(2.1, 0.9, 0.7), V(1.15, 0.42, -0.75));
});
// 1 So you sit in front of the TV.
S.push((t, D, sc) => {
  const ts = ct(sc, 'sit'), tv_ = ct(sc, 'TV.');
  const j = seg(t, ts, tv_); if (j <= 0) { cat.g.position.copy(CF); cat.g.rotation.y = face(CF, CTV); hunt(); } else if (j < 1) { hop(CF, CTV, j, 0.35); cat.g.rotation.y = lerp(face(CF, CTV), 0, j); hunt(); } else { cat.g.position.copy(CTV); cat.g.rotation.y = 0; smug(); OV.plop = t - tv_; if (t > tv_ + 0.5) { hb.eyes.forEach(e => e.scale.set(1, 1.2, 1)); hb.head.rotation.x = 0; OV.dots = t - tv_ - 0.5; } }
  cams(t, D, OTS[0], OTS[1], OTS[2]);
});
// 2 And he f***ing leans around you! Still shooting!
S.push((t, D, sc) => {
  const tl = ct(sc, 'leans'), ts = ct(sc, 'Still'); cat.g.position.copy(CTV); cat.g.rotation.y = 0;
  const k = eout(seg(t, tl - 0.1, tl + 0.35)); hb.top.rotation.z = -0.55 * k; hb.head.rotation.set(0.1, 0, 0.3 * k); grip(t, 22, 1.5 * k + 0.3); holdPad(); focus();
  if (t > tl) { shock(t, tl); OV.lean = t - tl; } else smug();
  if (t > ts) { OV.pewpew = t - ts; smugH(); }
  if (t < ts) cams(t, ts, V(1.65, 1.55, -1.15), V(1.6, 1.52, -1.1), V(0.45, 1.0, 0.3), 55);
  else cams(t - ts, D - ts, OTS[0], OTS[1], OTS[2], 50);
});
// 3 So you lie on his controller.
S.push((t, D, sc) => {
  const tl = ct(sc, 'lie') - 0.05, tc = ct(sc, 'controller.'); hb.top.rotation.z = 0; grip(t, 9, 1); focus();
  const lap = () => { const p = holdPad(0); return V(p.x, p.y + 0.04, p.z - 0.04); };
  if (t < tl) { cat.g.position.copy(CTV); cat.g.rotation.y = 0; angry(); }
  else { const j = seg(t, tl, tc); if (j < 1) { hop(CTV, lap(), j, 0.3); cat.g.rotation.y = lerp(0, Math.PI, j); hunt(); } else { const k = back(seg(t, tc, tc + 0.3)); grip(t, 0, 0, -0.85); flopLap(k); smug(); OV.flop = t - tc; hb.eyes.forEach(e => e.scale.set(1, 1.3, 1)); hb.head.rotation.set(0.45, 0, 0); if (t > tc + 0.6) OV.dots2 = t - tc - 0.6; } }
  cams(t, D, V(1.2, 1.4, -1.35), V(1.15, 1.37, -1.25), V(0.6, 0.95, 0.25));
});
// 4 And he f***ing plays through your belly!
S.push((t, D, sc) => {
  const tp = ct(sc, 'plays'); grip(t, 0, 0, -0.85); flopLap(1); cat.tail.rotation.y = Math.sin(t * 8) * 0.3;
  if (t > tp) { grip(t, 30, 2.2, -0.85); flopLap(1); const j = Math.abs(Math.sin(t * 30)); cat.body.scale.set(0.95 + 0.06 * j, 1.15 - 0.05 * j, 1); OV.boop = t - tp; cat.eyes.forEach(e => e.scale.setScalar(1.5)); catMouth.visible = true; catMouth.scale.set(0.8, 1.0, 0.4); hb.head.rotation.set(0.05, 0, 0); smugH(); hb.eyes.forEach(e => e.scale.set(1, 0.35, 1)); OV.pew = t; } else smug();
  if (t < tp + 1.2) cams(t, D, V(1.15, 1.37, -1.25), V(1.1, 1.35, -1.15), V(0.6, 0.95, 0.25));
  else cams(t - tp - 1.2, D - tp - 1.2, OTS[0], OTS[1], OTS[2]);
});
// 5 So you pull the plug.
const PS = V(STRIP.x, 0.04, STRIP.z);
S.push((t, D, sc) => {
  const tp = ct(sc, 'pull'), tq = ct(sc, 'plug.') + 0.05; grip(t, 9, 1); focus();
  const C0 = V(STRIP.x + 0.02, 0, STRIP.z + 0.16);
  cat.g.position.copy(C0); cat.g.rotation.y = Math.PI; hunt(); cat.head.rotation.x = 0.3;
  const mouth = () => { cat.g.updateMatrixWorld(true); return cat.head.localToWorld(V(0, -0.12, 0.3)); };
  if (t < tp) drawCable(PS);
  else if (t < tq) { const s = Math.sin(t * 30) * 0.02; cat.g.position.z += s; drawCable(PS); angry(); }
  else { const r = t - tq, k = eout(seg(r, 0, 0.3)); cat.g.position.z = C0.z + 0.25 * k; cat.g.rotation.x = -0.15 * (1 - k); drawCable(mouth()); smug(); OV.pop = r; if (r < 0.12) tv(t, 'flash'); else tv(t, 'off'); if (r > 0.25) { grip(t, 0, 0); holdPad(); shockH(); OV.huh = r - 0.3; } }
  if (t < tq + 0.35) cams(t, tq + 0.35, V(1.1, 0.6, -2.95), V(1.1, 0.58, -2.9), V(1.06, 0.3, -1.85), 50, t > tq && t < tq + 0.1 ? 0.02 : 0);
  else cams(t - tq - 0.35, D, OTS[0], OTS[1], OTS[2]);
});
// 6 And he f***ing has a handheld!
S.push((t, D, sc) => {
  const th = ct(sc, 'has'), tH = ct(sc, 'handheld!'); tv(t, 'off'); drawCable(V(STRIP.x + 0.05, 0.03, STRIP.z + 0.45));
  cat.g.position.set(STRIP.x + 0.05, 0, STRIP.z + 0.55); cat.g.rotation.y = face(cat.g.position, HP);
  const k = eout(seg(t, th, tH)); pad.visible = true; grip(t, 0, 0, lerp(-1.0, -1.25, k));
  if (t < th) { holdPad(); shockH(); hunt(); }
  else { pad.visible = false; const p = holdPad(0.05); pad.visible = false; hand.visible = true; hand.position.copy(p); hand.position.y += 0.06 * k; hand.rotation.set(-0.35, Math.PI, 0); hhL.position.copy(hand.position); hhL.position.z += 0.15; hhL.intensity = 1.2;
    if (t > tH) { grip(t, 22, 1.2, -1.25); const q = holdPad(0.05); pad.visible = false; hand.position.copy(q); hand.position.y += 0.06; smugH(); hb.head.rotation.set(0.35, 0, 0); OV.beep = t - tH; shock(t, tH); if (t > tH + 0.6) { angry(); catMouth.visible = false; OV.anger = t - tH - 0.6; } } else { focus(); hunt(); } }
  cams(t, D, V(1.15, 1.35, -0.95), V(1.1, 1.33, -1.05), V(0.6, 1.1, 0.4), 55);
});
// 7 He buys you a 45 dollar fish game.
S.push((t, D, sc) => {
  const t4 = ct(sc, '45') - 0.1; hb.head.rotation.set(0.1, 0, 0); smugH(); grip(t, 9, 1); holdPad();
  tab.visible = true; const d = seg(t, 0.05, 0.4); tab.position.set(TBP.x, 0.9 * (1 - d * d), TBP.z); tab.rotation.set(0.6 * (1 - d), 0.3, 0); OV.clack = t - 0.4;
  const C = V(1.25, 0, -0.15); cat.g.position.copy(C); cat.g.rotation.y = face(C, TBP); cat.head.rotation.x = 0.35; cat.eyes.forEach(e => e.scale.setScalar(1.3)); if (t > t4) OV.price = t - t4;
  cams(t, D, V(2.35, 1.2, -0.75), V(2.25, 1.15, -0.7), V(1.2, 0.25, -0.35));
});
// 8 You sniff it... and sleep on his warm console.
S.push((t, D, sc) => {
  const ta = ct(sc, 'sleep') - 0.1, tb = ct(sc, 'console.') - 0.15; tab.visible = true; grip(t, 9, 1); holdPad(); focus();
  const S0 = V(1.25, 0, -0.15), S1 = V(1.2, 0, -0.3), top = V(CON.x, STY + 0.06, CON.z + 0.02);
  if (t < ta) { const w = seg(t, 0, 0.3); cat.g.position.copy(vl(S0, S1, w)); if (w < 1) catWalk(t); cat.g.rotation.y = face(S1, TBP); cat.head.rotation.set(0.5, 0, Math.sin(t * 12) * 0.09); OV.sniff = t - 0.2; if (t > ta - 0.5) { cat.head.rotation.set(0, 0.6, 0); smug(); OV.nah = t - ta + 0.5; } }
  else { const j = seg(t, ta, tb); if (j < 1) { hop(S1, top, j, 0.4); cat.g.rotation.y = lerp(face(S1, TBP), 0.5, eout(j)); hunt(); } else { const k = back(seg(t, tb, tb + 0.25)); onConsole(); loaf(0.9 * k); cat.g.position.y = STY + 0.06 + 0.2 * (1 - k); sleepy(); OV.plop2 = t - tb; if (t > tb + 0.45) { OV.zzz = t - tb - 0.45; OV.warm = t - tb - 0.45; } } }
  if (t < ta) cams(t, ta, V(2.25, 1.15, -0.7), V(2.2, 1.1, -0.65), V(1.2, 0.25, -0.35));
  else cams(t - ta, D - ta, V(0.9, 1.15, -0.2), V(0.8, 1.1, -0.35), V(0.4, 0.6, -1.5));
});
// 9 Your butt hits the power button. And he f***ing didn't save!
S.push((t, D, sc) => {
  const tp = ct(sc, 'power') + 0.1, ta = ct(sc, 'And') - 0.1; onConsole(); sleepy(); grip(t, 9, 1); holdPad(); focus();
  if (t > tp - 0.35 && t < tp) { cat.g.rotation.y = 0.5 + Math.sin((t - tp) * 25) * 0.08; cat.g.position.x += Math.sin((t - tp) * 25) * 0.01; }
  if (t > tp) { ledM.color.set(0x330000); const r = t - tp; tv(t, r < 0.12 ? 'flash' : 'off'); OV.click = r; }
  if (t < ta) { cams(t, ta, V(1.05, 1.05, -0.35), V(1.0, 1.0, -0.45), V(0.3, 0.6, -1.42), 50); return; }
  const r = t - ta, s = eio(seg(r, 0, 0.35)); grip(t, 0, 0); pad.visible = true; holdPad(); sitStand(0.35 * s); shockH(); hb.head.rotation.set(-0.15, Math.sin(r * 6) * 0.3, 0);
  if (r > 0.3) { hb.arms.forEach((a, i) => a.rotation.set(-2.6, 0, (i ? -1 : 1) * 0.55)); pad.position.y = 0.45; pad.position.z = HP.z - 0.35; pad.rotation.set(0, 0.6, 0); }
  OV.noo = r - 0.4; OV.zzz = r;
  cams(r, D - ta, V(1.2, 1.55, -1.2), V(1.15, 1.52, -1.3), V(0.6, 1.2, 0.45), 55);
});
// 10 Game over. You won't let him win. (loops to the top)
S.push((t, D, sc) => {
  const tg = ct(sc, 'Game'), ty = ct(sc, "won't") - 0.1; onConsole(); ledM.color.set(0x330000); tv(t, 'over'); pad.visible = true;
  sitStand(0.35); hb.top.rotation.x = -0.35; shockH(); hb.eyes.forEach(e => e.scale.set(1, 0.3, 1)); hb.mouth.scale.set(1.4, 1.4, 1); hb.head.rotation.set(0.5, 0, 0); hb.arms.forEach((a, i) => a.rotation.set(-0.2, 0, (i ? -1 : 1) * 0.15)); pad.position.set(HP.x + 0.2, 0.43, HP.z - 0.35); pad.rotation.set(0, 0.6, 0);
  OV.over = t - tg;
  if (t < ty) sleepy();
  else { cat.eyes.forEach(e => e.scale.set(1, 0.42, 1)); cat.head.rotation.set(0, 0.4 * eout(seg(t, ty, ty + 0.3)), 0); OV.badge = t - ty - 0.1; }
  cams(t, D, V(1.75, 1.15, 0.55), V(1.65, 1.1, 0.45), V(0.55, 0.75, -1.5));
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
    ctx.font = '700 130px Pop'; const txt = '9 P.M. VS HIS GAME'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 340); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  const headXY = () => { cat.g.updateMatrixWorld(true); return toScreen(cat.head.getWorldPosition(V())); };
  const humXY = () => { hb.g.updateMatrixWorld(true); return toScreen(hb.head.getWorldPosition(V())); };
  const tvXY = () => toScreen(V(SX, STY + 0.4, SZ));
  const cy = y => Math.max(300, y);
  const on = (k, d = 99) => OV[k] !== undefined && OV[k] > 0 && OV[k] < d;
  const P = (k, d, txt, xy, dx, dy, size, rot, col) => { if (on(k, d)) pop2d(ctx, txt, xy[0] + dx, cy(xy[1] + dy), size, rot, pk(OV[k]), col); };
  const flick = (k, d, words, xy, dx, dy, size, col, sp = 7) => { if (on(k, d)) { const n = Math.floor(OV[k] * sp); pop2d(ctx, words[n % words.length], xy[0] + (n % 2 ? dx : -dx), cy(xy[1] + dy - (n % 2) * 30), size, n % 2 ? 0.1 : -0.1, 1, col); } };
  if (si == 0) flick('pew', 99, ['pew', 'PEW', 'pew pew', 'PEW'], tvXY(), 120, -260, 100, '#8fe8ff', 8);
  P('stare', 99, '...', headXY(), 0, -200, 140, 0, '#fff');
  P('plop', 0.6, 'PLOP', headXY(), 60, -200, 140, -0.08, '#ffd400');
  P('dots', 99, '...', humXY(), 0, -220, 130, 0, '#fff');
  P('lean', 0.9, '*leans*', humXY(), 40, -230, 100, 0.06, '#fff');
  flick('pewpew', 99, ['PEW PEW', 'pew pew', 'PEW'], tvXY(), 100, -300, 110, '#8fe8ff', 8);
  P('flop', 0.7, 'FLOP', headXY(), 60, -200, 150, -0.08, '#ffd400');
  P('dots2', 99, '...', humXY(), 0, -230, 130, 0, '#fff');
  flick('boop', 99, ['A', 'B', 'A A', 'B', 'X'], headXY(), 110, -200, 120, '#8fe8ff', 10);
  if (si == 4 && t > 1.6) flick('pew', 99, ['pew', 'PEW'], tvXY(), 80, -260, 90, '#8fe8ff', 8);
  P('pop', 0.6, 'POP', headXY(), 40, -220, 150, -0.1, '#ffd400');
  P('huh', 99, '?!', humXY(), 30, -220, 150, 0.08, '#ff9a8a');
  flick('beep', 99, ['beep', 'boop', 'beep boop'], humXY(), 90, -260, 95, '#8fe8ff', 6);
  P('clack', 0.6, 'CLACK', toScreen(V(TBP.x, 0.3, TBP.z)), 0, -60, 120, -0.06, '#8fe8ff');
  if (on('price')) { const s = pk(OV.price); ctx.save(); ctx.translate(330, 560); ctx.scale(s, s); ctx.rotate(-0.12);
    ctx.fillStyle = '#ffd400'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -70); ctx.lineTo(90, -70); ctx.lineTo(150, 0); ctx.lineTo(90, 70); ctx.lineTo(-150, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(100, 0, 13, 0, 7); ctx.fill(); ctx.font = '700 105px Pop'; ctx.fillText('$45', -30, 38); ctx.restore(); }
  flick('sniff', 0.6, ['sniff', 'sniff'], headXY(), 50, -170, 80, '#fff', 4);
  P('nah', 99, 'nah.', headXY(), 30, -200, 100, 0.06, '#fff');
  P('plop2', 0.6, 'PLOP', headXY(), -40, -200, 130, -0.1, '#ffd400');
  P('warm', 99, 'warm ~', headXY(), -150, 80, 90, -0.06, '#ffb36b');
  if (on('zzz')) { for (let i = 0; i < 3; i++) { const p = ((OV.zzz * 0.7 + i / 3) % 1); const [x, y] = headXY(); ctx.globalAlpha = Math.sin(p * Math.PI); pop2d(ctx, 'z', x + 40 + p * 90, cy(y - 120 - p * 160), 60 + i * 14, -0.1, 1, '#fff'); } ctx.globalAlpha = 1; }
  P('click', 0.7, 'click.', toScreen(V(CON.x + 0.12, STY + 0.03, CON.z + 0.12)), 60, 90, 110, 0.06, '#fff');
  flick('noo', 99, ['NOOO', '3 HOURS?!'], humXY(), 30, -230, 105, '#ff9a8a', 3);
  if (on('badge')) badge(ctx, 'CAT WINS', 430, 1480, pk(OV.badge), '#3a6fc0');
  if (on('anger')) { const [x, y] = headXY(); const s = 0.9 * Math.min(1, OV.anger / 0.15); ctx.save(); ctx.translate(Math.min(780, x + 150), cy(y - 150)); ctx.scale(s, s); ctx.rotate(Math.sin(t * 30) * 0.08); ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.restore();
};
