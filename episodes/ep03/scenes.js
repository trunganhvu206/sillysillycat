// EP3 — Vet day (Dale-style arms race: the cat hides, the human counters every move)

// ---------- daytime look (9 a.m.)
scene.background = new THREE.Color(0x9fc6ea);
hemi.intensity = 1.55; hemi.color.set(0xdfe8ff); moon.color.set(0xfff0dc); moon.intensity = 2.6;
{ const g = glass.material.map.userData.g; const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, '#5aa8f0'); gr.addColorStop(1, '#bfe3ff'); g.fillStyle = gr; g.fillRect(0, 0, 256, 300);
  g.fillStyle = '#fff6c0'; g.beginPath(); g.arc(70, 70, 34, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; for (const [x, y, r] of [[150, 120, 26], [180, 112, 32], [210, 124, 24], [60, 200, 20], [88, 194, 26]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  glass.material.map.needsUpdate = true; }

// ---------- bed on legs, so there is room under it
scene.children.filter(o => o.isMesh && o.geometry.parameters && o.geometry.parameters.width === 2.0 && o.geometry.parameters.height === 0.45).forEach(o => o.visible = false);
mesh(new THREE.BoxGeometry(2.0, 0.1, 3.3), M(0x7a5236), -1.8, 0.42, -2.3);
for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.BoxGeometry(0.1, 0.38, 0.1), M(0x6a4528), -1.8 + 0.93 * sx, 0.19, -2.3 + 1.58 * sz);
const UNDER = V(-1.35, 0, -1.35);

// ---------- the human, standing (engine human is lying down without legs)
const owner = makeHuman({ shirt: 0x6ab04c });
const hand = (i) => { owner.g.updateMatrixWorld(true); return owner.arms[i].localToWorld(V(0, -0.62, 0)); };
const hands = () => vl(hand(0), hand(1), 0.5);

// ---------- cat carrier: yaw pivot -> tilt group (door = local +z)
const carrierYaw = new THREE.Group(); scene.add(carrierYaw);
const carrier = new THREE.Group(); carrierYaw.add(carrier);
{ const pm = M(0x4fa3e0, { roughness: 0.45 }), lid = M(0xf2efe8, { roughness: 0.45 });
  mesh(new THREE.BoxGeometry(0.8, 0.04, 1.05), pm, 0, 0.02, 0, carrier);
  mesh(new THREE.BoxGeometry(0.82, 0.05, 1.07), lid, 0, 0.75, 0, carrier);
  for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.04, 0.75, 1.05), pm, 0.4 * s, 0.375, 0, carrier);
  mesh(new THREE.BoxGeometry(0.8, 0.75, 0.04), pm, 0, 0.375, -0.525, carrier);
  for (const s of [-1, 1]) for (const k of [0, 1, 2]) mesh(new THREE.BoxGeometry(0.045, 0.06, 0.14), M(0x2a5d8a), 0.42 * s, 0.3 + k * 0.12, -0.1, carrier);   // side vents
  const hd = mesh(new THREE.TorusGeometry(0.14, 0.03, 10, 24, Math.PI), lid, 0, 0.78, 0, carrier); hd.rotation.y = Math.PI / 2; }
const door = new THREE.Group(); door.position.set(-0.38, 0.04, 0.53); carrier.add(door);
{ const bm = M(0xb8bcc4, { roughness: 0.3, metalness: 0.6 });
  for (const y of [0.02, 0.68]) mesh(new THREE.BoxGeometry(0.76, 0.03, 0.03), bm, 0.38, y, 0, door);
  for (let i = 0; i <= 7; i++) mesh(new THREE.BoxGeometry(0.022, 0.68, 0.022), bm, 0.02 + i * 0.103, 0.35, 0, door); }
const doorMark = new THREE.Object3D(); doorMark.position.set(0, 0.375, 0.525); carrier.add(doorMark);
function carrierAt(p, yaw, up = 0, open = 1) {          // up 0 = lying, 1 = standing on its back with the door on top
  carrierYaw.visible = true; carrierYaw.position.copy(p); carrierYaw.rotation.set(0, yaw, 0);
  const f = up * Math.PI / 2; carrier.rotation.set(-f, 0, 0); carrier.position.set(0, 0.525 * Math.sin(f), 0);
  door.rotation.y = -1.9 * open;
}
const doorPos = () => { carrierYaw.updateMatrixWorld(true); return doorMark.getWorldPosition(V()); };

// ---------- treat bag + phone
const treats = new THREE.Group(); scene.add(treats);
mesh(new THREE.BoxGeometry(0.24, 0.3, 0.08), M(0xe84d6f, { roughness: 0.35 }), 0, 0, 0, treats);
mesh(new THREE.PlaneGeometry(0.2, 0.12), new THREE.MeshBasicMaterial({ map: canvasTex(256, 150, (g, w, h) => { g.fillStyle = '#fff3d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#d0402a'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TREATS', w / 2, h / 2 + 3); }) }), 0, 0.02, 0.041, treats);
const phone = new THREE.Group(); scene.add(phone);
mesh(new THREE.BoxGeometry(0.1, 0.19, 0.018), M(0x1a1a1a, { roughness: 0.2 }), 0, 0, 0, phone);
const phoneScr = mesh(new THREE.PlaneGeometry(0.086, 0.17), new THREE.MeshBasicMaterial({ color: 0xbfe6ff }), 0, 0, -0.0095, phone); phoneScr.rotation.y = Math.PI;

// ---------- cat extras: open mouth, starfish legs
const catMouth = mesh(new THREE.SphereGeometry(0.05, 16, 12), M(0x3a1010, { roughness: 0.5 }), 0, -0.1, 0.262, cat.head); catMouth.scale.set(1, 1.2, 0.4);
const star = []; { const fur = M(0xF2994A), cream = M(0xFFE8CC);
  for (const [x, y, rz] of [[-0.24, 0.5, -2.3], [0.24, 0.5, 2.3], [-0.22, 0.16, -0.8], [0.22, 0.16, 0.8]]) {
    const p = new THREE.Group(); p.position.set(x, y, 0.12); p.rotation.z = rz; cat.g.add(p);
    mesh(new THREE.CapsuleGeometry(0.055, 0.3, 8, 12), fur, 0, -0.2, 0, p); mesh(new THREE.SphereGeometry(0.07, 12, 8), cream, 0, -0.38, 0, p);
    p.userData.rz = rz; star.push(p); } }
function shock(t, t0) { if (t < t0) return; cat.eyes.forEach(e => e.scale.setScalar(1.65)); catMouth.visible = true; catMouth.scale.set(1.2, 1.6, 0.4); }
function angry(level) { cat.brows.forEach(b => b.visible = true); cat.eyes.forEach(e => e.scale.set(1, Math.max(0.3, 0.55 - level * 0.06), 1)); }
function walk(t) { cat.g.position.y += Math.abs(Math.sin(t * 14)) * 0.04; cat.body.rotation.z = Math.sin(t * 14) * 0.05; }

function drawClock9(colon = true) { const g = clockTex.userData.g; g.fillStyle = '#101010'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#ff2a2a'; g.font = 'bold 150px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff0000'; g.shadowBlur = 25; g.fillText(colon ? '9:00' : '9 00', 230, 128); g.font = 'bold 60px monospace'; g.fillText('AM', 440, 170); g.shadowBlur = 0; clockTex.needsUpdate = true; }

const CP = V(0.35, 0, -1.25);      // carrier spot on the rug (scenes 0-1)
const CP2 = V(-0.15, 0, -0.85);    // carrier spot for the door fight (scenes 7-11)

globalThis.epReset = (T) => {
  drawClock9(); lampOn(); lamp.intensity = 2.5;
  human.g.visible = false; blanket.visible = true; cup.visible = false;
  owner.g.visible = false; owner.g.position.set(0, 0, 0); owner.g.rotation.set(0, 0, 0); owner.top.rotation.set(0, 0, 0); owner.head.rotation.set(0, 0, 0);
  owner.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.1)); owner.mouth.scale.set(1, 1, 1); owner.eyes.forEach(e => e.scale.set(1, 1, 1));
  owner.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  carrierYaw.visible = false; treats.visible = false; phone.visible = false;
  catMouth.visible = false; star.forEach(p => p.visible = false); cat.pawPivot.visible = true; cat.body.rotation.set(0, 0, 0); cat.head.position.set(0, 0.74, 0.03);
};

// 0 9 a.m. (clock) -> Vet day. (the carrier is out)
S.push((t, D, sc) => {
  const tv = ct(sc, 'Vet') - 0.05;
  if (t < tv) { drawClock9(Math.floor(t * 4) % 2 == 0); setCam(V(-0.2, 2.9, lerp(-2.2, -2.55, seg(t, 0, tv))), V(-0.2, 2.88, -3.97), 50); return; }
  carrierAt(CP, 0.35, 0, 1);
  cat.g.position.set(1.35, 0, -0.35); cat.g.rotation.set(0, 0.35, 0); cat.head.rotation.y = -0.55;
  shock(t, tv + 0.35); if (t > tv + 0.35) OV.shock = t - tv - 0.35;
  setCam(vl(V(2.35, 1.35, 0.95), V(2.15, 1.25, 0.7), eio(seg(t, tv, D))), V(0.8, 0.55, -0.9), 52);
});
// 1 You're not going. (he walks in holding it)
S.push((t, D) => {
  owner.g.visible = true; owner.g.position.set(lerp(-0.6, 0.2, eout(seg(t, 0, 0.8))), 0, -1.85); owner.g.rotation.y = 0.15;
  owner.arms.forEach((a, i) => a.rotation.set(-0.75, 0, (i ? 1 : -1) * 0.05)); owner.mouth.scale.set(2.2, 1.6, 1);
  const h = hands(); carrierAt(V(h.x, h.y - 0.5, h.z + 0.12), Math.PI / 2 + 0.15, 0, 0);
  cat.g.position.set(1.35, 0, 0.2); cat.g.rotation.set(0, 0.25, 0); angry(2); cat.tail.rotation.y = Math.sin(t * 12) * 0.5;
  setCam(V(1.65, 1.05, 2.1), V(0.55, 0.95, -0.7), 50);
});
// 2 So you hide under the bed.
S.push((t, D) => {
  const run = eio(seg(t, 0.1, 1.0)); const p = vl(V(0.6, 0, -0.6), UNDER, run); cat.g.position.copy(p);
  cat.g.rotation.set(0, run < 1 ? -Math.PI / 2 - 0.4 : Math.PI / 2, 0);
  const sq = seg(p.x, -0.45, -0.85); cat.g.scale.set(1 + sq * 0.2, 1 - sq * 0.66, 1 + sq * 0.1);
  if (run < 1) walk(t); else { cat.eyes.forEach(e => e.scale.setScalar(1.3)); blink(cat, t, 1.6); }
  setCam(V(0.55, 0.42, 0.35), V(-1.0, 0.25, -1.3), 50);
});
// 3 And he f***ing shakes the treat bag!
S.push((t, D, sc) => {
  cat.g.position.copy(UNDER); cat.g.rotation.set(0, Math.PI / 2, 0); cat.g.scale.set(1.2, 0.34, 1.1);
  owner.g.visible = true; owner.g.position.set(0.55, 0, -1.1); owner.g.rotation.y = -Math.PI / 2 + 0.25; owner.mouth.scale.set(2.2, 1.6, 1);
  const ts = ct(sc, 'shakes') - 0.1, sh = t > ts ? Math.sin(t * 38) : 0;
  owner.arms[1].rotation.set(-1.55 + sh * 0.25, 0, -0.1); owner.top.rotation.x = 0.15;
  treats.visible = true; treats.position.copy(hand(1)); treats.position.y += 0.1; treats.rotation.set(0, -Math.PI / 2 + 0.25, sh * 0.3);
  if (t > ts) OV.shake = t - ts;
  const tb = ct(sc, 'treat') + 0.1;
  if (t > tb) { cat.eyes.forEach(e => e.scale.setScalar(1.8)); cat.head.rotation.z = Math.sin(t * 25) * 0.05; }
  if (t < tb) setCam(V(-0.6, 1.6, 2.1), V(-0.2, 0.95, -1.3), 55);
  else setCam(vl(V(0.25, 0.28, -0.35), V(0.05, 0.26, -0.6), eio(seg(t, tb, D))), V(-1.3, 0.12, -1.35), 46);
});
// 4 And your legs just walk out. (betrayed by his own body)
S.push((t, D) => {
  owner.g.visible = true; owner.g.position.set(0.75, 0, -1.1); owner.g.rotation.y = -Math.PI / 2 + 0.2; owner.mouth.scale.set(2.2, 1.6, 1);
  owner.arms[1].rotation.set(-0.7, 0, -0.1); treats.visible = true; treats.position.copy(hand(1)); treats.rotation.set(0, -Math.PI / 2, 0);
  const w = eio(seg(t, 0.15, D - 0.3)); const p = vl(UNDER, V(-0.05, 0, -1.1), w); cat.g.position.copy(p); cat.g.rotation.set(0, Math.PI / 2, 0);
  const sq = seg(p.x, -0.85, -0.45); cat.g.scale.set(1.2 - sq * 0.2, 0.34 + sq * 0.66, 1.1 - sq * 0.1);
  walk(t); shock(t, 0); cat.head.rotation.y = -0.6;
  setCam(V(0.0, 0.75, 0.75), V(-0.6, 0.45, -1.2), 50);
});
// 5 So you go full liquid.
S.push((t, D) => {
  const m = eout(seg(t, 0.25, 0.9)); const wob = m >= 1 ? Math.sin(t * 9) * 0.04 : 0;
  cat.g.position.set(0, 0, -0.9); cat.g.rotation.set(0, 0.4, 0);
  cat.g.scale.set(1 + m * 0.75 + wob, 1 - m * 0.75, 1 + m * 0.75 - wob); cat.head.position.z = 0.03 + m * 0.25;
  angry(2);
  owner.g.visible = true; owner.g.position.set(0.25, 0, -2.0); owner.top.rotation.x = 0.35 * seg(t, 0.8, D); owner.arms.forEach(a => a.rotation.x = -0.6 * seg(t, 0.8, D));
  setCam(vl(V(0.9, 1.9, 2.1), V(0.8, 1.7, 1.8), eio(seg(t, 0, D))), V(0.05, -0.2, -0.55), 46);
});
// 6 And he f***ing picks you up anyway! (long cat)
S.push((t, D, sc) => {
  owner.g.visible = true; owner.g.position.set(0.0, 0, -1.65);
  const tl = ct(sc, 'picks') - 0.15, l = eio(seg(t, tl, tl + 0.5));
  owner.top.rotation.x = lerp(0.55, 0, l); owner.arms.forEach((a, i) => a.rotation.set(lerp(-0.75, -1.25, l), 0, (i ? 1 : -1) * 0.12));
  owner.mouth.scale.set(2.2, 1.6, 1);
  const sy = lerp(0.25, 1.75, l), sx = lerp(1.75, 0.8, l);
  const h = hands(); const lift = V(h.x, Math.max(0, h.y - 0.55 * sy), h.z + 0.08);
  cat.g.position.copy(vl(V(0, 0, -0.9), lift, l)); cat.g.scale.set(sx, sy, sx);
  cat.head.position.z = lerp(0.28, 0.03, l);
  if (l > 0.5) { angry(3); catMouth.visible = true; catMouth.scale.set(1.1, 1.3 + Math.sin(t * 20) * 0.3, 0.4); cat.g.rotation.z = Math.sin(t * 5) * 0.08; cat.tail.rotation.y = Math.sin(t * 16) * 0.8;
    OV.anger = { level: 2, t: t - tl - 0.4 }; }
  setCam(V(0.55, 1.25, 1.35), V(0.0, 0.95, -1.0), 50);
});
// 7 So you grab the door with all four legs.
const DOORX = () => doorPos();
S.push((t, D) => {
  carrierAt(CP2, Math.PI / 2, 0, 1);
  const dp = doorPos(); const g = eout(seg(t, 0.2, 0.6));
  cat.g.position.set(dp.x + 0.42 - g * 0.12, 0.08, dp.z); cat.g.rotation.set(0, -Math.PI / 2, 0); cat.g.scale.set(1, 1, 0.9);
  star.forEach((p, i) => { p.visible = true; p.rotation.z = p.userData.rz * (0.4 + 0.6 * g) + Math.sin(t * 30 + i) * 0.04 * g; });
  cat.pawPivot.visible = false; angry(3); cat.eyes.forEach(e => e.scale.set(1.1, 0.5, 1));
  owner.g.visible = true; owner.g.position.set(dp.x + 1.35, 0, dp.z); owner.g.rotation.y = -Math.PI / 2; owner.top.rotation.x = 0.35;
  owner.arms.forEach((a, i) => a.rotation.set(-1.1, 0, (i ? 1 : -1) * 0.25)); owner.mouth.scale.set(1.4, 1, 1);
  shakeT = t;
  setCam(vl(V(dp.x - 0.75, 1.75, dp.z + 0.75), V(dp.x - 0.6, 1.65, dp.z + 0.6), eio(seg(t, 0, D))), V(dp.x + 0.4, 0.5, dp.z), 52, g > 0.95 ? 0.006 : 0);
});
// 8 And he f***ing turns the carrier upright! You just drop in.
S.push((t, D, sc) => {
  const tu = ct(sc, 'turns') - 0.1, td = ct(sc, 'drop') - 0.25;
  const up = eio(seg(t, tu, tu + 0.7)); carrierAt(CP2, Math.PI / 2, up, 1);
  door.rotation.y = -1.9 - up * 1.2;
  const top = doorPos();
  owner.g.visible = true; owner.g.position.set(CP2.x + 1.0, 0, CP2.z + 0.05); owner.g.rotation.y = -Math.PI / 2;
  owner.arms.forEach((a, i) => a.rotation.set(-1.45, 0, (i ? 1 : -1) * 0.22)); owner.mouth.scale.set(2.2, 1.6, 1);
  const h = hands(); const held = V(h.x - 0.1, Math.max(0.08, h.y - 0.62), h.z);
  const f = seg(t, td, td + 0.35);
  star.forEach((p, i) => { p.visible = true; p.rotation.z = p.userData.rz * (1 + Math.sin(t * 22 + i * 1.3) * 0.15); });
  cat.pawPivot.visible = false; cat.g.rotation.set(0, -Math.PI / 2, 0);
  if (f <= 0) { cat.g.position.copy(held); angry(3); cat.eyes.forEach(e => e.scale.set(1.1, 0.5, 1)); }
  else { const p = vl(held, V(top.x, 0.06, top.z), eio(f)); p.y = lerp(held.y, 0.06, f * f); cat.g.position.copy(p);
    shock(t, td); owner.arms.forEach((a, i) => a.rotation.set(-1.45, 0, (i ? 1 : -1) * 0.5)); }
  if (t < td) setCam(V(CP2.x + 0.45, 1.5, CP2.z + 2.3), V(CP2.x + 0.15, 0.85, CP2.z), 50);
  else setCam(vl(V(CP2.x + 0.15, 2.3, CP2.z + 1.4), V(CP2.x + 0.1, 2.2, CP2.z + 1.15), eio(seg(t, td, D))), V(top.x, 0.75, top.z), 46);
});
// cat locked in the carrier, seen through the bars
function caged() {
  carrierAt(CP2, Math.PI / 2, 0, 0);
  const c = carrierYaw.position; cat.g.position.set(c.x - 0.02, 0.05, c.z); cat.g.rotation.set(0, Math.PI / 2, 0); cat.g.scale.setScalar(0.66);
}
// 9 Then his phone buzzes.
S.push((t, D) => {
  caged(); angry(3);
  owner.g.visible = true; owner.g.position.set(1.15, 0, -1.4); owner.g.rotation.y = -0.45;
  const r = eout(seg(t, 0.1, 0.5)); owner.arms[1].rotation.set(lerp(0, -2.05, r), 0, -0.25); owner.head.rotation.x = 0.2 * r;
  phone.visible = true; const h = hand(1); phone.position.set(h.x + Math.sin(t * 60) * 0.006, h.y + 0.05, h.z); phone.rotation.set(-0.35, -0.45, 0);
  if (t > 0.35) OV.bzz = t - 0.35;
  setCam(V(1.95, 1.85, 0.6), V(0.9, 1.65, -1.25), 46);
});
// 10 The appointment is tomorrow.
S.push((t, D, sc) => {
  caged(); const tc = ct(sc, 'is') + 0.55;
  if (t < tc) {
    owner.g.visible = true; owner.g.position.set(1.15, 0, -1.4); owner.g.rotation.y = -0.45; owner.arms[1].rotation.set(-2.05, 0, -0.25); owner.head.rotation.x = 0.2;
    phone.visible = true; const h = hand(1); phone.position.set(h.x, h.y + 0.05, h.z); phone.rotation.set(-0.35, -0.45, 0);
    OV.phone = t; setCam(V(1.95, 1.85, 0.6), V(0.9, 1.65, -1.25), 46); return;
  }
  angry(4); OV.anger = { level: 4, t: t - tc }; OV.red = 0.3 * Math.min(1, (t - tc) * 3);
  cat.head.rotation.z = Math.sin(t * 60) * 0.06; cat.eyes[1].scale.y = Math.floor(t * 6) % 3 == 0 ? 0.15 : 0.32; shakeT = t;
  const c = carrierYaw.position;
  setCam(vl(V(c.x + 1.25, 0.6, c.z + 0.2), V(c.x + 1.0, 0.55, c.z + 0.15), eio(seg(t, tc, D))), V(c.x, 0.42, c.z), 44, 0.006);
});
// 11 Tomorrow. 9 a.m. (back to the opening clock -> loop)
S.push((t, D, sc) => {
  caged(); const tn = ct(sc, '9') - 0.1;
  if (t < tn) { angry(4); cat.head.rotation.z = Math.sin(t * 60) * 0.06; const c = carrierYaw.position; OV.anger = { level: 4, t: 1 };
    owner.g.visible = true; owner.g.position.set(0.95, 0, -2.2); owner.g.rotation.y = 0.2; owner.mouth.scale.set(1.6, 1, 1);
    owner.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? -1 : 1) * 0.9));   // shrug
    setCam(V(2.6, 1.3, 0.2), V(0.2, 0.6, -1.15), 50); return; }
  drawClock9(Math.floor(t * 4) % 2 == 0);
  setCam(V(-0.2, 2.9, lerp(-2.0, -2.45, eio(seg(t, tn, D)))), V(-0.2, 2.88, -3.97), 50);
});

// ---------- 2D overlays
function toScreen(p) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; }
function pop2d(ctx, txt, x, y, size, rot, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.font = `700 ${size}px Pop`; ctx.lineWidth = size / 6; ctx.strokeStyle = '#111'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = '#fff'; ctx.fillText(txt, 0, 0); ctx.restore(); }
globalThis.epOverlay = (ctx, T, si, t) => {
  ctx.save(); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (T < 2.6) {   // hook card: up from frame 1, <=6 words, inside the safe zone
    const a = Math.min(1, (2.6 - T) / 0.3); ctx.globalAlpha = a;
    ctx.font = '700 130px Pop'; const txt = 'VET DAY. NOT GOING.'; const w = ctx.measureText(txt).width;
    const sc_ = Math.min(1, 760 / w); ctx.save(); ctx.translate(425, 420); ctx.scale(sc_, sc_);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -70, w + 60, 120, 24); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 18); ctx.restore(); ctx.globalAlpha = 1;
  }
  if (OV.shock !== undefined) {
    cat.g.updateMatrixWorld(true); const [x, y] = toScreen(cat.head.getWorldPosition(V()));
    pop2d(ctx, '!', Math.min(800, x + 90), y - 200, 170, 0, back(Math.min(1, OV.shock / 0.15)));
  }
  if (OV.shake !== undefined) {
    const [x, y] = toScreen(treats.position); const k = back(Math.min(1, OV.shake / 0.15));
    pop2d(ctx, 'SHAKE', Math.min(700, Math.max(260, x)), y - 170 + Math.sin(t * 38) * 10, 90, -0.12, k);
    pop2d(ctx, 'SHAKE', Math.min(700, Math.max(260, x + 60)), y - 70 - Math.sin(t * 38) * 10, 70, 0.1, k);
  }
  if (OV.bzz !== undefined) {
    const [x, y] = toScreen(phone.position); const k = back(Math.min(1, OV.bzz / 0.15));
    pop2d(ctx, 'BZZ', Math.min(680, x - 160) + Math.sin(t * 70) * 8, y - 60, 90, -0.15, k);
  }
  if (OV.phone !== undefined) {   // phone screen card
    const k = back(Math.min(1, OV.phone / 0.2)); ctx.save(); ctx.translate(425, 700); ctx.scale(k, k);
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.roundRect(-230, -380, 460, 760, 60); ctx.fill();
    ctx.fillStyle = '#f4f6fb'; ctx.beginPath(); ctx.roundRect(-205, -350, 410, 700, 40); ctx.fill();
    ctx.fillStyle = '#e84d6f'; ctx.beginPath(); ctx.roundRect(-170, -250, 340, 90, 22); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '700 46px Pop'; ctx.fillText('REMINDER', 0, -190);
    ctx.fillStyle = '#222'; ctx.font = '700 46px Pop'; ctx.fillText('Vet appointment', 0, -60);
    ctx.fillStyle = '#e02020'; ctx.font = '700 64px Pop'; ctx.fillText('TOMORROW', 0, 50);
    ctx.fillStyle = '#222'; ctx.font = '700 64px Pop'; ctx.fillText('9:00 AM', 0, 140);
    ctx.restore();
  }
  if (OV.anger) {
    cat.g.updateMatrixWorld(true); const [x, y] = toScreen(cat.head.getWorldPosition(V()));
    const L = OV.anger.level, k = Math.min(1, Math.max(0, OV.anger.t) / 0.15), sc2 = (0.7 + L * 0.2) * k;
    ctx.save(); ctx.translate(Math.min(760, x + 150), y - 170); ctx.scale(sc2, sc2); ctx.rotate(Math.sin(t * 30) * 0.08);
    ctx.strokeStyle = '#e02020'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.arc(45, 45, 32, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
  ctx.restore();
};
