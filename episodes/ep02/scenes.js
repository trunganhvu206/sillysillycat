// EP2 — the cucumber. Uses engine helpers (cat, human, cup, lamp, setCam, V, vl, seg, eio, eout, back, lerp, ct, OV, makeHuman, mesh, M ...)

// ---- props for this episode
const cucumber = new THREE.Group(); scene.add(cucumber);
{ const g = M(0x3f8f3a, { roughness: 0.5 }); const d = M(0x2b6b28, { roughness: 0.6 });
  const body = mesh(new THREE.CapsuleGeometry(0.065, 0.34, 10, 20), g, 0, 0, 0, cucumber); body.rotation.z = Math.PI / 2;
  for (let i = 0; i < 9; i++) mesh(new THREE.SphereGeometry(0.012, 8, 6), d, -0.16 + i * 0.04, 0.05 * Math.cos(i * 2.1), 0.05 * Math.sin(i * 2.1), cucumber);
  mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.04, 8), M(0x6b4a2a), 0.25, 0, 0, cucumber).rotation.z = Math.PI / 2; }

function makePhone() {
  const g = new THREE.Group();
  mesh(new THREE.BoxGeometry(0.08, 0.16, 0.01), M(0x111111, { roughness: 0.3 }), 0, 0, 0, g);
  const scr = mesh(new THREE.PlaneGeometry(0.07, 0.145), new THREE.MeshBasicMaterial({ color: 0x5aa0ff }), 0, 0, 0.0055, g);
  const rec = mesh(new THREE.SphereGeometry(0.007, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2020 }), 0.025, 0.06, 0.008, g);
  g.userData = { scr, rec }; return g;
}
const human2 = makeHuman({ legs: true });          // standing human in pyjamas
const phoneHand = makePhone(); human2.arms[1].add(phoneHand); phoneHand.position.set(0, -0.66, 0.06); phoneHand.rotation.set(Math.PI / 2, 0, 0);
const phoneTable = makePhone(); phoneTable.scale.setScalar(1.8); scene.add(phoneTable); phoneHand.scale.setScalar(1.5);
const drops = []; for (let i = 0; i < 8; i++) drops.push(mesh(new THREE.SphereGeometry(0.018, 8, 6), M(0x4a2a14, { roughness: 0.1 }), 0, 0, 0));
const RUG = V(0.3, 0, -1.0);

globalThis.epReset = (T) => {
  human.g.visible = false; lampOn();
  cucumber.visible = false; cucumber.position.set(0.3, 0.065, -1.75); cucumber.rotation.set(0, 0, 0);
  human2.g.visible = false; human2.g.position.set(-1.0, 0, -0.5); human2.g.rotation.set(0, Math.PI / 2, 0); human2.g.scale.setScalar(0.78);
  human2.top.rotation.set(0, 0, 0); human2.head.rotation.set(0, 0, 0); human2.mouth.scale.set(1, 1, 1);
  human2.eyes.forEach(e => e.scale.set(1, 1, 1)); human2.brows.forEach(b => { b.rotation.z = 0; b.position.y = 0.13; });
  human2.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? -1 : 1) * 0.1));
  phoneHand.userData.rec.visible = Math.floor(T * 3) % 2 == 0;
  phoneTable.visible = false; phoneTable.position.set(1.22, TABLE_Y + 0.006, -2.9); phoneTable.rotation.set(-Math.PI / 2, 0, 0.3);
  drops.forEach(d => d.visible = false);
  cup.position.set(1.62, TABLE_Y, -2.9);
};
function catOnRug(rotY = 0) { cat.g.position.copy(RUG); cat.g.rotation.set(0, rotY, 0); }

// 0 So you're a cat.
S.push((t, D) => {
  catOnRug(0); blink(cat, t, 1.1); cat.head.rotation.z = Math.sin(t * 2) * 0.06;
  const k = eio(seg(t, 0, D));
  setCam(vl(V(1.4, 1.4, 1.6), V(0.55, 0.85, 0.25), k), V(0.3, 0.6, -1.0), 50);
});
// 1 peaceful night, just vibing (cucumber sneaks in behind)
S.push((t, D, sc) => {
  catOnRug(0);
  cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => c.visible = true);
  cat.head.rotation.z = Math.sin(t * 3) * 0.12; cat.g.rotation.z = Math.sin(t * 3) * 0.04;
  cat.tail.rotation.y = Math.sin(t * 4) * 0.5;
  const tin = ct(sc, 'vibing.') - 0.4;
  cucumber.visible = t > tin; cucumber.position.x = lerp(-0.9, 0.3, eout(seg(t, tin, tin + 0.6)));
  setCam(V(1.3, 1.05, 0.7), V(0.15, 0.4, -1.35), 52);
});
// 2 then you turn around...
S.push((t, D) => {
  cucumber.visible = true;
  const r = eio(seg(t, 0.2, D - 0.2)); catOnRug(r * Math.PI);
  cat.head.rotation.y = -0.4 * Math.sin(r * Math.PI);
  setCam(V(2.0, 1.15, -0.15), V(0.3, 0.4, -1.4), 55);
});
// 3 Cucumber. (cucumber's point of view)
S.push((t, D) => {
  cucumber.visible = true; catOnRug(Math.PI);
  const s = eout(seg(t, 0, 0.15));
  cat.eyes.forEach(e => e.scale.setScalar(lerp(1, 1.7, s)));
  cat.body.scale.set(0.95, 1.15 + 0.12 * s, 1);
  cat.g.position.y = Math.abs(Math.sin(t * 40)) * 0.01 * s;
  OV.red = 0.25 * s; shakeT = t;
  setCam(V(0.3, 0.32, -2.25), V(0.3, 0.72, -1.0), lerp(55, 40, back(seg(t, 0, 0.25))), 0.012);
});
// 4 jump three metres. Genius!
S.push((t, D, sc) => {
  cucumber.visible = true;
  const j = seg(t, 0.25, 1.9); const h = Math.sin(j * Math.PI) * 2.6;
  catOnRug(Math.PI); cat.g.position.y = j > 0 && j < 1 ? h : 0;
  cat.g.rotation.x = j > 0 && j < 1 ? j * Math.PI * 2 : 0;
  cat.g.position.z = RUG.z + lerp(0, 0.5, j);
  cat.eyes.forEach(e => e.scale.setScalar(j < 1 ? 1.6 : 1));
  cat.pawPivot.rotation.x = j > 0 && j < 1 ? -2.2 : 0;
  const tg = ct(sc, 'Genius!');
  if (t > tg - 0.15) { cat.g.rotation.y = 0; cat.eyes.forEach(e => e.scale.set(1, 0.5, 1)); cat.head.rotation.z = 0.15; }
  setCam(V(0.6, 1.4, 2.2), V(0.3, lerp(0.8, 1.4, Math.sin(j * Math.PI)), -1.0), 55);
});
// 5 Except the human was filming.
S.push((t, D) => {
  cucumber.visible = true; catOnRug(0); cat.g.position.z = RUG.z + 0.5;
  cat.head.rotation.y = -0.9; cat.eyes.forEach(e => e.scale.setScalar(1.3));
  human2.g.visible = true; human2.arms[1].rotation.set(-1.45, 0, 0.15);
  human2.mouth.scale.set(2.2, 2.5, 1); human2.eyes.forEach(e => e.scale.set(1, 0.6, 1));
  human2.head.rotation.z = Math.sin(t * 18) * 0.05; human2.top.rotation.z = Math.sin(t * 18) * 0.03;
  const k = eio(seg(t, 0, D));
  setCam(vl(V(-0.15, 1.5, 3.4), V(-0.25, 1.45, 2.9), k), V(-0.35, 1.05, -0.6), 52);
});
// 6 Now you're viral. 2 million people...
S.push((t, D) => {
  catOnRug(0); cat.g.position.z = RUG.z + 0.5;
  cat.eyes.forEach(e => e.scale.set(1, 0.45, 1)); cat.head.rotation.z = -0.1;
  OV.viral = t;
  setCam(V(0.3, 0.8, 0.45), V(0.3, 0.72, -0.5), 48);
});
// 7 wait for him to put his phone down
S.push((t, D) => {
  cat.g.position.set(0.85, TABLE_Y, -2.9); cat.g.rotation.y = Math.PI / 2;
  cat.head.rotation.y = 0.15; cat.eyes.forEach(e => e.scale.set(1, 0.45, 1)); cat.brows.forEach(b => b.visible = true);
  phoneTable.visible = t > 0.6;
  human2.g.visible = true; human2.g.position.set(2.05, 0, -2.75);
  const put = seg(t, 0, 0.7); human2.arms[1].rotation.set(-1.0 * Math.sin(put * Math.PI), 0, 0.1);
  human2.g.rotation.y = t > 0.9 ? Math.PI / 2 : -Math.PI / 2;
  human2.g.position.x = lerp(2.05, 3.6, eio(seg(t, 0.9, D)));
  setCam(V(1.75, 1.8, -0.15), V(1.45, 1.2, -2.8), 55);
});
// 8 right next to his coffee
S.push((t, D) => {
  cat.g.position.set(0.85, TABLE_Y, -2.9); cat.g.rotation.y = Math.PI / 2; cat.eyes.forEach(e => e.scale.set(1, 0.45, 1));
  phoneTable.visible = true;
  const k = eio(seg(t, 0, D));
  setCam(vl(V(2.05, 1.5, -1.8), V(1.9, 1.4, -2.05), k), V(1.45, 1.05, -2.9), 45);
});
// 9 and you push it in. Slowly.
S.push((t, D) => {
  cat.g.position.set(0.85, TABLE_Y, -2.9); cat.g.rotation.y = Math.PI / 2;
  cat.eyes.forEach(e => e.scale.set(1, 0.45, 1)); cat.brows.forEach(b => b.visible = true);
  phoneTable.visible = true;
  const p = eio(seg(t, 0.2, 1.9));
  cat.pawPivot.rotation.x = -1.3 * eout(seg(t, 0.1, 0.35));
  cat.g.position.x = lerp(0.85, 1.05, p);
  phoneTable.position.x = lerp(1.22, 1.5, p);
  const drop = seg(t, 1.9, 2.3);
  if (drop > 0) { // tips up and slides into the cup
    phoneTable.position.set(lerp(1.5, 1.62, drop), TABLE_Y + 0.006 + lerp(0.02, 0.12, drop), -2.9);
    phoneTable.rotation.set(lerp(-Math.PI / 2, 0, drop), Math.PI / 2, 0);
  }
  const sp = seg(t, 2.2, 2.9);
  drops.forEach((d, i) => { if (sp <= 0 || sp >= 1) return; d.visible = true; const a = i / drops.length * Math.PI * 2;
    d.position.set(1.62 + Math.cos(a) * 0.25 * sp, TABLE_Y + 0.22 + Math.sin(sp * Math.PI) * 0.25, -2.9 + Math.sin(a) * 0.25 * sp); });
  if (t > 2.6) { cat.head.rotation.y = -Math.PI / 2; cat.g.position.x = 1.05; }
  setCam(V(1.3, 1.5, -0.95), V(1.3, 1.2, -2.9), 50);
});
// 10 Much better.
S.push((t, D) => {
  phoneTable.visible = true; phoneTable.position.set(1.62, TABLE_Y + 0.13, -2.9); phoneTable.rotation.set(0.15, Math.PI / 2, 0.1);
  cat.g.position.set(1.05, TABLE_Y - 0.08, -2.95); cat.g.rotation.y = -0.2;
  cat.body.scale.set(1.05, 0.85, 1.15); cat.head.position.y = 0.66; cat.pawPivot.rotation.x = -0.25;
  cat.eyes.forEach(e => e.visible = false); cat.closed.forEach(c => c.visible = true);
  cat.head.rotation.z = Math.sin(t * 1.6) * 0.08;
  OV.hearts = t;
  const k = eio(seg(t, 0, D));
  setCam(vl(V(1.5, 1.75, -0.6), V(1.3, 1.6, -1.5), k), V(1.25, 1.35, -2.95), 48);
});

// ---- 2D overlay: the "viral" phone card in scene 6
globalThis.epOverlay = (ctx, T, si, t) => {
  if (si !== 6) return;
  const a = Math.min(1, t / 0.25), W = 1080, H = 1920;
  ctx.save(); ctx.globalAlpha = a;
  const x = 170, y = 200, w = 740, h = 640;
  ctx.fillStyle = 'rgba(15,15,25,0.92)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 40); ctx.fill();
  ctx.fillStyle = '#ff2d55'; ctx.beginPath(); ctx.roundRect(x + 40, y + 40, 90, 64, 18); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x + 75, y + 55); ctx.lineTo(x + 75, y + 89); ctx.lineTo(x + 102, y + 72); ctx.fill();
  ctx.font = '700 44px Pop'; ctx.fillText('cat vs cucumber 💀', x + 150, y + 88);
  const views = Math.floor(2000000 * Math.min(1, Math.pow(t / 2.2, 2)) + (t > 2.2 ? (t - 2.2) * 48000 : 0));
  ctx.font = '700 120px Pop'; ctx.fillStyle = '#ffd400'; ctx.fillText(views.toLocaleString('en-US'), x + 40, y + 260);
  ctx.font = '700 46px Pop'; ctx.fillStyle = '#bbb'; ctx.fillText('views', x + 40, y + 320);
  const coms = ['😂😂😂😂', 'he SCREAMED 💀', 'not the vegetable 😭', 'replay x100'];
  ctx.font = '700 38px Pop'; ctx.fillStyle = '#fff';
  coms.forEach((c, i) => { if (t > 0.8 + i * 0.6) ctx.fillText(c, x + 40, y + 400 + i * 58); });
  ctx.restore();
};
