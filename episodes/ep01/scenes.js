// EP1 scene animations. S[i](t, D, sc): t = seconds into scene i, D = scene length, sc = timeline entry.
// Helpers available: cat, big, human, guards, secs, cup, puddle, pee, giantPaw, lamp, red, setCam, V, vl, seg, eio, eout, back, lerp, ct, OV, TABLE_Y ...
// 0 So you're a cat
S.push((t,D)=>{
 cat.head.rotation.y=-Math.PI/2+0.25;cat.head.rotation.z=Math.sin(t*2)*0.06;blink(cat,t,1.15);
 const k=eio(seg(t,0,D));
 setCam(vl(V(2.9,2.4,1.8),V(1.55,1.75,-1.35),k),vl(V(0.6,1.2,-2.9),V(0.9,1.62,-2.9),k),50);
});
// 1 3AM violence
S.push((t,D,sc)=>{
 const tYou=ct(sc,'You')-0.05,tV=ct(sc,'violence.');
 drawClock(Math.floor(t*3)%2==0);
 if(t<tYou){const k=seg(t,0,tYou);setCam(V(-0.2,2.9,lerp(-2.2,-2.6,k)),V(-0.2,2.88,-3.97),50);OV.red=0;return;}
 lampOn();lamp.intensity=0;shadeM.emissiveIntensity=0;
 cat.head.rotation.y=-Math.PI/2;
 const nar=eout(seg(t,tYou+0.15,tYou+0.5));
 cat.eyes.forEach(e=>e.scale.y=lerp(1,0.38,nar));cat.brows.forEach(b=>b.visible=nar>0.5);
 const r=seg(t,tV-0.05,tV+0.25);red.intensity=lerp(0,7,r);OV.red=r*0.45;
 const fov=lerp(44,30,back(seg(t,tV-0.05,tV+0.25)));shakeT=t;
 setCam(V(0.88,1.68,-1.2),V(0.88,1.66,-2.9),fov,r>0&&r<1?0.02:0);
});
// 2 push the cup slowly
S.push((t,D)=>{
 const p=eio(seg(t,0.5,D-0.75));
 cat.g.position.x=lerp(0.85,1.2,p);
 cat.pawPivot.rotation.x=-1.3*eout(seg(t,0.25,0.55))*(1-0.08*Math.sin(t*8));
 cup.position.x=cat.g.position.x+0.52;
 const look=seg(t,D-0.6,D-0.4);
 cat.head.rotation.y=lerp(lerp(-Math.PI/2,0,eout(seg(t,0,0.3))),-Math.PI/2,eio(look));
 cat.eyes.forEach(e=>e.scale.y=0.45);cat.brows.forEach(b=>b.visible=true);
 const k=seg(t,0,D);
 setCam(V(lerp(1.2,1.5,k),1.6,-0.75),V(lerp(1.2,1.5,k),1.35,-2.9),50);
});
// 3 human wakes up + the look
S.push((t,D,sc)=>{
 cat.g.position.x=1.2;cup.position.x=1.72;cat.head.rotation.y=-Math.PI/2;
 const tLook=ct(sc,'look.')-0.45;
 const up=back(seg(t,0.3,0.8));
 human.top.rotation.x=lerp(-Math.PI/2+0.08,-0.05,up);
 const open=t>0.4;human.eyes.forEach(e=>e.scale.set(1,open?1:0.15,1));
 if(t>0.65)lampOn();
 human.head.rotation.y=0.5;
 if(t<tLook){setCam(V(0.4,2.3,0.6),V(-1.6,1.55,-2.4),48);return;}
 const sq=eout(seg(t,tLook,tLook+0.4));
 human.head.rotation.y=0.45;
 human.eyes.forEach(e=>e.scale.set(1.1,lerp(1,0.25,sq),1));
 human.brows.forEach((b,i)=>{b.rotation.z=(i?1:-1)*0.25*sq;b.position.y=lerp(0.13,0.09,sq)});
 const k=seg(t,tLook,D);
 setCam(V(-1.1,2.3,lerp(-0.75,-0.95,k)),V(-1.8,2.2,-2.3),40);
});
// 4 grabs you and drags you to bed
S.push((t,D)=>{
 lampOn();cup.position.x=1.72;
 const reach=eout(seg(t,0,0.35)),fly=seg(t,0.45,1.15),lie=eio(seg(t,1.25,1.8));
 human.top.rotation.set(lerp(-0.05,-Math.PI/2+0.08,lie),lerp(0,0.8,reach)*(1-lie),0);
 human.eyes.forEach(e=>e.scale.set(1,0.3,1));
 human.arms.forEach((a,i)=>a.rotation.set(lerp(-1.5*reach,-1.5,lie),0,(i?-1:1)*lerp(0.1,0.55,lie)));
 const chest=human.top.localToWorld(V(0,0.55,0.42));
 if(t<0.45){cat.g.position.set(1.2,TABLE_Y,-2.9);cat.head.rotation.y=-Math.PI/2;cat.eyes.forEach(e=>e.scale.setScalar(1.35));}
 else{const f=eio(fly);const p=vl(V(1.2,TABLE_Y,-2.9),chest,f);p.y+=Math.sin(f*Math.PI)*0.9;cat.g.position.copy(p);
  cat.g.rotation.set(0,lerp(Math.PI/2,0,f),f<1?f*Math.PI*2:0);cat.eyes.forEach(e=>e.scale.setScalar(1.45));cat.g.scale.setScalar(lerp(1,0.8,f));}
 setCam(V(0.2,2.7,2.6),V(-0.4,1.15,-2.6),50);
});
function bedHug(t,squeeze=0){
 lampOn();cup.position.x=1.72;
 human.top.rotation.x=-Math.PI/2+0.08;human.eyes.forEach(e=>e.scale.set(1,0.15,1));
 human.head.rotation.y=0.7;
 human.arms.forEach((a,i)=>a.rotation.set(-1.25,0,(i?-1:1)*(0.3+0.2*squeeze)));
 const chest=human.top.localToWorld(V(0,0.5,0.3));
 cat.g.position.copy(chest);cat.g.rotation.set(0,Math.PI/2,0);cat.g.scale.set(0.8*(1-0.18*squeeze),0.8*(1+0.08*squeeze),0.8);
 cat.body.scale.set(1.05,0.8,1.15);cat.head.position.y=0.66;
}
// 5 spooning. tight.
S.push((t,D)=>{
 bedHug(t,0);
 cat.eyes.forEach(e=>e.scale.set(1,0.42,1));cat.brows.forEach((b,i)=>{b.visible=true;b.rotation.z=(i?-1:1)*0.15;});
 cat.head.rotation.y=Math.sin(t*0.8)*0.05;
 const k=eio(seg(t,0,D));
 setCam(vl(V(-0.1,3.2,-1.5),V(-0.55,2.85,-1.95),k),V(-1.8,1.25,-3.1),45);
});
// 6 try to escape, holds tighter
S.push((t,D,sc)=>{
 const tT=ct(sc,'tighter.')-0.25;
 const sq=eout(seg(t,tT,tT+0.3));
 bedHug(t,sq);
 const wig=t<tT?1:0.3;
 cat.g.position.x+=Math.sin(t*38)*0.04*wig;cat.g.rotation.z=Math.sin(t*31)*0.25*wig;
 cat.pawPivot.rotation.x=-1.2+Math.sin(t*40)*0.8*wig;
 cat.head.rotation.y=Math.sin(t*23)*0.4*wig;
 cat.eyes.forEach(e=>e.scale.setScalar(t<tT?0.9:1.5));cat.brows.forEach(b=>b.visible=t<tT);
 cat.tail.rotation.y=Math.sin(t*30)*0.6;
 shakeT=t;
 setCam(V(-0.55,2.85,-1.95),V(-1.8,1.25,-3.1),lerp(45,38,sq),t<tT?0.015:0);
});
// 7 pee on the bed. Genius!
S.push((t,D,sc)=>{
 const tG=ct(sc,'Genius!');const tP=ct(sc,'pee');
 bedHug(t,1);
 cat.head.rotation.y=0;cat.eyes.forEach(e=>e.scale.set(1,0.55,1));
 pee.visible=t>tP;pee.scale.setScalar(Math.max(0.01,eout(seg(t,tP,tP+1.1))));
 if(t>sc.scream_t-0.05){human.eyes.forEach(e=>e.scale.set(1.5,1.5,1));human.mouth.scale.set(1.3,6,1);human.head.rotation.z=Math.sin(t*45)*0.08;shakeT=t;}
 const k=seg(t,0,D);
 setCam(V(lerp(-0.1,-0.3,k),3.0,-1.3),V(-1.7,1.05,-2.95),45);
});
// 8 he lets go, you run
S.push((t,D)=>{
 lampOn();cup.position.x=1.72;pee.visible=true;
 const up=back(seg(t,0,0.3));
 human.top.rotation.x=lerp(-Math.PI/2+0.08,-0.05,up);
 human.eyes.forEach(e=>e.scale.setScalar(1.45));human.mouth.scale.set(0.8,3.5,1);
 human.arms.forEach((a,i)=>a.rotation.set(-2.7,0,(i?-1:1)*0.4));
 human.head.rotation.y=lerp(0,0.9,seg(t,0.6,1.2));
 const pts=[V(-1.8,1.25,-2.85),V(-0.7,0,-1.6),V(0.6,0,-1.7),V(1.2,TABLE_Y,-2.9)];
 const r=seg(t,0.15,1.6);const seg3=Math.min(2,Math.floor(r*3)),f=r*3-seg3;
 const p=vl(pts[seg3],pts[seg3+1],r>=1?1:f);if(seg3!=1)p.y+=Math.sin((r>=1?1:f)*Math.PI)*0.45;
 if(r>=1)p.copy(pts[3]);
 cat.g.position.copy(p);
 const dir=pts[Math.min(3,seg3+1)].clone().sub(pts[seg3]);cat.g.rotation.y=r>=1?Math.PI/2:Math.atan2(dir.x,dir.z);
 cat.g.position.y+=r<1?Math.abs(Math.sin(t*22))*0.08:0;
 cat.eyes.forEach(e=>e.scale.setScalar(1.3));
 setCam(V(0.5,2.6,2.4),V(-0.3,1.0,-2.4),50);
});
// 9 cup hits the floor
S.push((T0,D,sc)=>{const t=T0-Math.max(0,ct(sc,'the')-0.35);
 lampOn();pee.visible=true;humanAwake();human.eyes.forEach(e=>e.scale.setScalar(1.4));
 cat.g.position.x=1.2;cat.head.rotation.y=lerp(-Math.PI/2,0,eout(seg(t,0,0.2)));
 cat.eyes.forEach(e=>e.scale.y=0.45);cat.brows.forEach(b=>b.visible=true);
 cat.pawPivot.rotation.x=-1.6*eout(seg(t,0.3,0.45))*(1-seg(t,0.9,1.2));
 const tip=seg(t,0.4,0.7),fall=seg(t,0.7,1.4);
 if(fall<=0){cup.position.set(1.72+tip*0.1,TABLE_Y,-2.9);cup.rotation.z=-tip*0.6;}
 else{const f=fall*fall;cup.position.set(1.82+fall*0.25,lerp(TABLE_Y,0.09,f),-2.9+fall*0.25);cup.rotation.set(fall*0.4,0,-0.6-fall*1.0);}
 if(fall>=1){cup.position.set(2.07,0.09,-2.65);cup.rotation.set(0.4,0,-Math.PI/2);cat.head.rotation.y=-Math.PI/2+0.3*eout(seg(t,1.5,1.8));}
 const pd=seg(t,1.4,2.1);puddle.visible=pd>0;puddle.scale.setScalar(Math.max(0.01,eout(pd)));
 const s2=seg(t,1.4,1.55);shakeT=t;
 setCam(V(2.75,1.75,-0.45),V(1.6,0.85,-2.9),52,s2>0&&s2<1?0.03:0);
});
// 10 much better
S.push((t,D)=>{
 humanAwake();lampOn();pee.visible=true;
 cup.position.set(2.07,0.09,-2.65);cup.rotation.set(0.4,0,-Math.PI/2);puddle.visible=true;
 cat.g.position.set(1.2,TABLE_Y-0.08,-2.95);cat.g.rotation.y=-0.25;
 cat.body.scale.set(1.05,0.85,1.15);cat.pawPivot.rotation.x=-0.25;
 cat.eyes.forEach(e=>e.visible=false);cat.closed.forEach(c=>c.visible=true);
 cat.head.rotation.z=Math.sin(t*1.6)*0.08;cat.head.position.y=0.66;
 const purr=1+Math.sin(t*40)*0.006;cat.g.scale.set(purr,purr,purr);
 OV.hearts=t;
 const k=eio(seg(t,0,D));
 setCam(vl(V(1.6,1.75,-0.6),V(1.35,1.6,-1.55),k),V(1.15,1.4,-2.95),48);
});

