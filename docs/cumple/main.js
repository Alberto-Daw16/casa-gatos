'use strict';
/* ===== guion, cámara y bucle ===== */
const STEPS=[
 {h:'Cristina,',s:'esto es para ti.',hint:'toca el regalo'},
 {h:'Tres querían felicitarte los primeros.',s:'',hint:'toca para seguir'},
 {h:'Y se ha corrido la voz.',s:'',hint:'toca para seguir'},
 {h:'Han venido todos.',s:'',hint:'toca para seguir'},
 {h:'Hasta el oso ha dejado su madroño.',s:'',hint:'toca para seguir'},
 {h:'Porque nadie los quiere como tú.',s:'',hint:'toca para seguir'},
 {h:'Tienes el corazón más grande que conozco.',s:'',hint:'toca para seguir'},
 {h:'Y yo, la suerte de tenerte.',s:'',hint:'toca para seguir'},
 {h:'Sé que ha sido un año duro.',s:'Hemos pasado por muchas cosas.',hint:'toca para seguir'},
 {h:'Pero los dos somos muy fuertes.',s:'Vamos a ir para adelante, y después de esto ya no nos va a separar nada.',hint:'toca para seguir'},
 {h:'Pide un deseo…',s:'',hint:'toca para soplar las velas'},
 {h:'De Madrid al cielo.',s:'',hint:''},
 {h:'Feliz cumpleaños, Cristina.',s:'Por todo lo que nos queda por vivir. Te quiero. Alberto',hint:'toca a los animales · toca los globos · toca el cielo'}
];
const tgt=(x,z)=>({x:x*KX,z:z+(PORT?Math.abs(x)*.12:0)});
const HOME=new Map([[kur,tgt(-1.05,.55)],[suk,tgt(1.12,.5)],[gyu,tgt(1.78,1.2)],[bun,tgt(-2.2,.1)],[fox,tgt(2.25,.2)],[dog,tgt(1.75,-.95)],[bear,tgt(-1.8,-1.0)],[hog,tgt(.62,1.42)],
 [ducks[0],tgt(-.55,1.4)],[ducks[1],tgt(-1.02,1.56)],[ducks[2],tgt(-1.46,1.72)],[b2,tgt(-2.05,1.15)],[cris,{x:-.31,z:-1.15}],[alb,{x:.33,z:-1.15}]]);
const faceYaw=(x,z)=>Math.atan2(0-x,9-z)*.9;
bear.g.visible=true;bear.g.position.set(MX+.52,0,MZ+.45);bear.g.rotation.y=Math.atan2(-.52,-.45);bear.inner.rotation.x=-.6;
creatures.forEach(c=>{c.tails.forEach(t=>{t.userData.by=t.rotation.y});c.eyes.forEach(e=>{e.userData.sy=e.scale.y})});

function hopTo(c,from,to,dur,hops,h,delay,done){c.g.position.set(from.x,0,from.z);const yaw=Math.atan2(to.x-from.x,to.z-from.z),fy=c.human?0:faceYaw(to.x,to.z);
 tw(dur,k=>{c.g.visible=true;c.moving=true;const m=1-Math.pow(1-k,1.6);c.g.position.x=lerp(from.x,to.x,m);c.g.position.z=lerp(from.z,to.z,m);const ph=Math.abs(Math.sin(m*Math.PI*hops));c.g.position.y=ph*h;c.inner.scale.y=1+ph*.1-(1-ph)*.05;c.g.rotation.y=yaw;if(c.waddle||c.human)c.g.rotation.z=Math.sin(m*Math.PI*hops*(c.human?1:2))*(c.human?.05:.16)},
 delay,()=>{c.moving=false;c.g.position.y=0;c.g.rotation.z=0;const y0=c.g.rotation.y;tw(.45,k=>{c.g.rotation.y=lerp(y0,fy,eio(k))},0,done)})}
function flyTo(c,from,to,dur,delay){c.g.position.set(from.x,from.y,from.z);
 tw(dur,k=>{c.g.visible=true;c.moving=true;c.flying=true;const m=eio(k),x=lerp(from.x,to.x,m)+Math.sin(k*Math.PI)*from.sw,z=lerp(from.z,to.z,m),y=lerp(from.y,to.y,m)+Math.sin(k*Math.PI*3)*.25*(1-k);c.g.rotation.y=Math.atan2(x-c.g.position.x,z-c.g.position.z);c.g.position.set(x,y,z)},
 delay,()=>{c.moving=false;c.flying=false;c.baseY=to.y;const y0=c.g.rotation.y,fy=faceYaw(to.x,to.z);tw(.4,k=>{c.g.rotation.y=lerp(y0,fy,eio(k))})})}
function jump(c,d){after(d||0,()=>{if(!c.moving)c.jump=.62})}

/* globos: tres en la tapa, dos con el perro */
const _la=new T.Vector3();
const lidAnchor=()=>lid.getWorldPosition(_la).add(_bd.set(0,.1,0));
const dogAnchor=()=>_la.copy(dog.g.position).add(_bd.set(-.05,.62*dog.s,-.1));
const BA=[balloon(lidAnchor,1.9,'#e4405e',-1),balloon(lidAnchor,2.25,'#f2c14e',0),balloon(lidAnchor,1.7,'#6fc2f2',1)],BB=[balloon(dogAnchor,1.55,'#c9a5f0',1),balloon(dogAnchor,1.85,'#ff8fb0',-.6)];

/* sonido */
let AC=null,master=null,muted=false;
function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:.9;master.connect(AC.destination)}catch(e){AC=null}}if(AC&&AC.state==='suspended'){try{AC.resume().catch(()=>{})}catch(e){}}}
function note(f,t,d,v){if(!AC)return;[1,2,3].forEach((h,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*h;const vv=v*[1,.28,.08][i];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vv,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+Math.max(.5,d*2.2));o.connect(g);g.connect(master);o.start(t);o.stop(t+Math.max(.6,d*2.3))})}
function blip(f){if(!AC||muted)return;note(f,AC.currentTime+.01,.12,.06)}
const NT={G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,G3:196,C3:130.81,F3:174.61};
const SONG=[['G4',.75],['G4',.25],['A4',1],['G4',1],['C5',1],['B4',2],['G4',.75],['G4',.25],['A4',1],['G4',1],['D5',1],['C5',2],['G4',.75],['G4',.25],['G5',1],['E5',1],['C5',1],['B4',1],['A4',2],['F5',.75],['F5',.25],['E5',1],['C5',1],['D5',1],['C5',3]];
const BASS=[[1,'C3'],[4,'G3'],[7,'G3'],[10,'C3'],[13,'C3'],[16,'F3'],[19,'F3'],[21,'C3'],[22,'G3'],[23,'C3']];
function song(){if(!AC)return;const q=.52,t0=AC.currentTime+5.6;let t=t0;SONG.forEach(n=>{note(NT[n[0]]*2,t,n[1]*q,.11);t+=n[1]*q});BASS.forEach(b=>{note(NT[b[1]]*2,t0+b[0]*q,q*2,.07)})}
$('snd').addEventListener('click',function(e){e.stopPropagation();audio();muted=!muted;this.style.opacity=muted?.45:1;if(master)master.gain.value=muted?0:.9});
$('again').addEventListener('click',e=>{e.stopPropagation();try{location.reload()}catch(_){}});

/* cámara */
const SHOTS=[{p:[0,1.25,5.0],l:[0,.5,0]},{p:[0,1.3,5.7],l:[0,.6,.4]},{p:[0,1.4,6.1],l:[0,.6,.1]},{p:[0,1.6,6.9],l:[0,.6,.3]},{p:[1.7,1.15,6.8],l:[-.7,.95,-.6]},{p:[1.4,.95,6.0],l:[0,.6,.4]},{p:[-1.2,1.0,5.9],l:[0,.6,.4]},{p:[0,1.35,6.3],l:[0,.9,0]},{p:[.25,1.75,2.5],l:[0,1.22,-1.15],raw:1},{p:[-.2,1.7,2.2],l:[0,1.25,-1.15],raw:1},{p:[0,1.45,5.9],l:[0,.75,.1]},{p:[0,1.75,7.9],l:[0,2.2,0]},{p:[0,1.75,7.9],l:[0,2.2,0]}];
const PF=[1.25,1.35,1.42,1.42,1.45,1.6,1.6,1.45,1,1,1.5,1.36,1.36];
const camP=new T.Vector3(),camL=new T.Vector3(),tP=new T.Vector3(),tL=new T.Vector3();let camOv=null;
function setShot(i,snap){const s=SHOTS[i];tL.fromArray(s.l);tP.fromArray(s.p);if(PORT&&!s.raw){tP.sub(tL).multiplyScalar(PF[i]).add(tL);if(i>=11){tL.y=2.25;tP.y=1.1}else{tP.y*=.8;tL.y+=1.4}}if(snap){camP.copy(tP);camL.copy(tL)}}

/* pasos */
let step=-1,lockT=0,time=0,gather=0;
function setText(i){const t=$('t');t.classList.add('off');$('hint').classList.remove('on');const f=()=>{$('h').textContent=STEPS[i].h;$('s').textContent=STEPS[i].s;t.classList.remove('off')};if(TEST)f();else setTimeout(f,i===0?50:420)}
function showHint(i){$('hint').textContent=STEPS[i].hint;$('hint').classList.add('on')}
function go(i){
 step=i;setShot(i);setText(i);let lock=1.6;
 if(i===1){blip(880);const lp=lid.position.clone();
  tw(1.15,k=>{const m=eo(k);lid.position.x=lerp(lp.x,LIDPOS.x,m);lid.position.z=lerp(lp.z,LIDPOS.z,m);lid.position.y=lerp(lp.y,.08,k)+Math.sin(k*Math.PI)*2.1;lid.rotation.x=m*Math.PI*2;lid.rotation.z=Math.sin(k*Math.PI)*.5});
  confetti(new T.Vector3(0,.9,0),MOBILE?70:110,2.6,3.2);BA.forEach((b,n)=>after(.15+n*.12,()=>balloonStart(b)));
  CATS.forEach((cat,n)=>{const to=HOME.get(cat),S0=cat.s;cat.g.position.set(0,.3,0);
   tw(.95,k=>{cat.g.visible=true;cat.moving=true;const m=eo(k);cat.g.scale.setScalar(lerp(.25,1,m)*S0);cat.g.position.set(lerp(0,to.x,m),.3*(1-k)+Math.sin(k*Math.PI)*(1.5+n*.15),lerp(0,to.z,m));cat.g.rotation.y=Math.atan2(to.x,to.z)+(1-m)*6.283},.12+n*.5,
    ()=>{cat.moving=false;cat.g.position.y=0;const y0=cat.g.rotation.y,fy=faceYaw(to.x,to.z);tw(.4,k=>{cat.g.rotation.y=lerp(y0,fy,eio(k))});heartsFrom(cat,1);if(step===1)cat.lbl.style.opacity=1;blip(900+n*150)})});
  lock=2.6}
 if(i===2){hopTo(dog,{x:9,z:-.5},HOME.get(dog),2.2,6,.5,.1,()=>heartsFrom(dog,1));after(.1,()=>BB.forEach(balloonStart));hopTo(bun,{x:-8.5,z:1.2},HOME.get(bun),2.3,7,.75,.35);hopTo(fox,{x:9,z:3},HOME.get(fox),2.5,7,.5,.5);CATS.forEach((c,n)=>{c.lbl.style.opacity=0;jump(c,.6+n*.15)});lock=2.9}
 if(i===3){hopTo(hog,{x:6.5,z:4.4},HOME.get(hog),3.0,12,.12,.2);ducks.forEach((d,k)=>hopTo(d,{x:-7.5-k*.6,z:4.2+k*.12},HOME.get(d),3.0+k*.25,13,.1,.25+k*.12));
  flyTo(b1,{x:-7,y:5,z:-7,sw:2.5},{x:LIDPOS.x,y:.15,z:LIDPOS.z},2.8,.5);const h2=HOME.get(b2);flyTo(b2,{x:8,y:6,z:-8,sw:-3},{x:h2.x,y:0,z:h2.z},3.2,.9);lock=3.3}
 if(i===4){tw(.45,k=>{bear.inner.rotation.x=-.6*(1-eio(k))},.2,()=>hopTo(bear,{x:bear.g.position.x,z:bear.g.position.z},HOME.get(bear),1.8,4,.42,0,()=>heartsFrom(bear,2)));lock=2.8}
 if(i===5){creatures.forEach((c,k)=>jump(c,.25+k*.11));lock=1.5}
 if(i===6){creatures.forEach((c,k)=>{if(c.g.visible){after(.35+k*.13,()=>heartsFrom(c,2));jump(c,.3+k*.09)}});lock=1.9}
 if(i===7){hopTo(cris,{x:-4.2,z:-6.5},HOME.get(cris),3.0,7,.07,.1);hopTo(alb,{x:-3.56,z:-6.5},HOME.get(alb),3.0,7,.07,.1,()=>{heartsFrom(cris,1);heartsFrom(alb,1);creatures.forEach((c,k)=>{if(!c.human)jump(c,k*.06)})});lock=3.4}
 if(i===8){creatures.forEach(c=>{if(!c.human&&c.g.visible){const y0=c.g.rotation.y,y1=Math.atan2(-c.g.position.x,-1.15-c.g.position.z)*.35+y0*.65;tw(.8,k=>{c.g.rotation.y=lerp(y0,y1,eio(k))})}});lock=2.2}
 if(i===9){tw(1.2,k=>{cris.lean=eio(k);alb.lean=eio(k)},.2);after(1.0,()=>{heartsFrom(cris,2);heartsFrom(alb,2)});lock=2.6}
 if(i===10){tw(.6,k=>{cris.lean=alb.lean=1-eio(k)});blip(660);sides.forEach((s,k)=>tw(.9,q=>{s.rotation.x=eo(q)*1.535},k*.07));cake.visible=true;tw(1.1,k=>{cake.scale.setScalar(Math.max(.001,back(k)));cake.rotation.y=(1-eo(k))*3},.45);tw(1,k=>{candleLight.intensity=k*1.3},1.1);
  confetti(new T.Vector3(0,.8,0),50,2.2,2.4);creatures.forEach((c,k)=>jump(c,.9+k*.07));lock=2.1}
 if(i===11){tw(.5,k=>{cris.inner.rotation.x=Math.sin(k*Math.PI)*.35});
  flames.forEach((f,k)=>tw(.35,q=>f.scale.setScalar(Math.max(.001,1-q)),.2+k*.06,()=>{f.visible=false;const p=new T.Vector3();f.getWorldPosition(p);puff(p)}));
  tw(.6,k=>{candleLight.intensity=1.3*(1-k)},.2);tw(3.6,k=>{night=eio(k)},.5);if(!muted)song();tw(6.6,k=>{gather=k},1.0);
  after(2.6,()=>creatures.forEach((c,k)=>jump(c,k*.08)));after(5.6,()=>{if(step===11)go(12)});lock=999}
 if(i===12){[.3,1.2,2.0].forEach((s,k)=>after(s,()=>{burst(new T.Vector3([-2.8,2.9,0][k]*KX,[4.9,5.3,6.6][k],-4),MOBILE?70:100,3.4);blip([1046,1318,1568][k])}));confetti(new T.Vector3(0,3.4,.5),MOBILE?90:150,3.2,1.5);
  tw(1.2,k=>{cris.lean=eio(k);alb.lean=eio(k)},.5);if(!TEST)setTimeout(()=>$('again').classList.add('on'),12000);lock=1.5}
 lockT=time+lock;if(STEPS[i].hint)after(lock+.1,()=>{if(step===i)showHint(i)})}

const ray=new T.Raycaster(),ndc=new T.Vector2();
function tap(e){audio();if(step<0)return;if(step<STEPS.length-1){if(time<lockT)return;go(step+1);return}
 ndc.set(e.clientX/W*2-1,-(e.clientY/H)*2+1);ray.setFromCamera(ndc,camera);
 let hb=null,bd=1e9;balloons.forEach(b=>{if(!b.on)return;const p=_la.copy(b.m.position);p.y+=.3;const d=ray.ray.distanceToPoint(p);if(d<.36&&d<bd){bd=d;hb=b}});
 if(hb){balloonPop(hb);blip(1500);return}
 let hit=null,best=1e9;creatures.forEach(c=>{if(!c.g.visible)return;const p=c.g.position.clone();p.y+=(c.human?.8:.42)*c.s;const d=ray.ray.distanceToPoint(p);if(d<(c.human?.6:.5)*c.s+.12&&d<best){best=d;hit=c}});
 if(hit){if(!hit.moving)hit.jump=.62;heartsFrom(hit,2);blip(700+Math.random()*500);if(hit.lbl){hit.lbl.style.opacity=1;clearTimeout(hit.lt);hit.lt=setTimeout(()=>{hit.lbl.style.opacity=0},2200)}}
 else{const p=ray.ray.at(12,new T.Vector3());if(p.y<1.6)p.y=1.6+Math.random();burst(p,MOBILE?60:90,3.2);blip(900+Math.random()*700)}}
$('c').addEventListener('click',tap);
addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'||e.key==='ArrowRight')tap({clientX:W/2,clientY:H*.3})});
CATS.forEach(c=>{const d=document.createElement('div');d.className='lbl';d.textContent=c.name;$('lbls').appendChild(d);c.lbl=d});
let px=0,py=0;addEventListener('pointermove',e=>{px=e.clientX/W-.5;py=e.clientY/H-.5});
function resize(){W=innerWidth;H=innerHeight;renderer.setSize(W,H,false);camera.aspect=W/H;camera.fov=W/H<.8?54:(W/H<1.25?48:42);camera.updateProjectionMatrix();sunSky.set(-.3*clamp(W/H/1.4,.3,1),.085,-.95).normalize()}
addEventListener('resize',resize);resize();

/* bucle */
let sx=0,sy=0;const lv=new T.Vector3();
function update(dt){
 time+=dt;const t=time;G.uTime.value=t;
 for(let i=tweens.length-1;i>=0;i--){const x=tweens[i];x.t+=dt;if(x.t<0)continue;const k=Math.min(1,x.t/x.dur);x.fn(k);if(k>=1){tweens.splice(tweens.indexOf(x),1);if(x.done)x.done()}}
 const kk=1-Math.exp(-dt*1.7);camP.lerp(tP,kk);camL.lerp(tL,kk);sx+=(px-sx)*.04;sy+=(py-sy)*.04;
 if(camOv){camera.position.fromArray(camOv.p);camera.lookAt(_la.fromArray(camOv.l))}else{camera.position.set(camP.x+Math.sin(t*.23)*.12+sx*.5,camP.y+Math.sin(t*.31)*.05-sy*.25,camP.z+Math.cos(t*.19)*.1);camera.lookAt(camL)}
 sky.position.copy(camera.position);
 if(step===0){box.rotation.z=Math.max(0,Math.sin(t*2.1))*Math.sin(t*19)*.035;lid.position.y=.76+Math.max(0,Math.sin(t*2.1-.4))*.035}else box.rotation.z*=.9;
 let pi=0;
 for(const c of creatures){if(!c.g.visible)continue;const ph=c.ph;
  if(!c.moving){c.inner.scale.y=1+.022*Math.sin(t*2.3+ph);if(c.jump>0){c.jump-=dt;const q=1-Math.max(0,c.jump)/.62;c.g.position.y=(c.baseY||0)+Math.sin(q*Math.PI)*(c.human?.2:.42);c.inner.scale.y=1+Math.sin(q*Math.PI)*.08}else c.g.position.y=(c.baseY||0)}
  if(c.human){c.head.rotation.z=.04*Math.sin(t*.8+ph)+(c.lean||0)*(c===cris?-.2:.2);c.head.rotation.y=.1*Math.sin(t*.45+ph)+(c.lean||0)*(c===cris?.12:-.12);c.head.rotation.x=step>=11?-.2*night:0;c.inner.rotation.z=.015*Math.sin(t*1.1+ph)+(c.lean||0)*(c===cris?-.05:.05)}
  else{c.head.rotation.z=.09*Math.sin(t*.9+ph);c.head.rotation.y=.16*Math.sin(t*.53+ph*2);c.head.rotation.x=step>=11?-.22*night:0}
  for(let k=0;k<c.tails.length;k++){const tl=c.tails[k];tl.rotation.y=tl.userData.by+Math.sin(t*c.wag+ph-k*.7)*c.wagAmp*(k?1:.6)}
  const bl=((t+ph*3)%4.2)<.13?.1:1;for(const e of c.eyes)e.scale.y=e.userData.sy*bl;
  if(c.ears){c.ears[0].rotation.x=c.ears[1].rotation.x=.12*Math.sin(t*1.3+ph)}
  if(c.wings){const fl=c.flying?Math.sin(t*26)*.9:(c.jump>0?Math.sin(t*30)*.7:.05*Math.sin(t*2+ph));c.wings[0].rotation.z=fl;c.wings[1].rotation.z=-fl}
  if(pi<NP)pushers[pi++].set(c.g.position.x,c.g.position.y,c.g.position.z,c.rad*c.s*1.9)}
 for(;pi<NP;pi++)pushers[pi].set(0,-9,0,.01);
 for(const f of flames){if(f.visible&&step===10){const s=1+.18*Math.sin(t*13+f.userData.ph)+.1*Math.sin(t*23+f.userData.ph);f.scale.set(1,s,1)}}
 if(step===10&&candleLight.intensity>1.2)candleLight.intensity=1.3+.12*Math.sin(t*11);
 /* luz y noche */
 skyU.top.value.copy(SKY.top[0]).lerp(SKY.top[1],night);skyU.mid.value.copy(SKY.mid[0]).lerp(SKY.mid[1],night);skyU.hor.value.copy(SKY.hor[0]).lerp(SKY.hor[1],night);skyU.night.value=night;
 G.uGlowPos.value.set(0,HC.y-.6,1.5);G.uGlowCol.value.setRGB(1,.72,.42).multiplyScalar(night*gather*2.2*(1+.06*Math.sin(t*3))+(step===10?candleLight.intensity*.5:0));applyLight();
 for(const m of cityMats)m.emissiveIntensity=night*1.5;for(const e of nightEmis)e[0].emissiveIntensity=(e[2]==null?(e[2]=e[0].emissiveIntensity):e[2])+night*e[1];
 for(const s of lampGlow)s.material.opacity=night*.8;solLights.material.opacity=night*(.75+.25*Math.sin(t*4));city.userData.beacon.material.opacity=night*(.5+.5*Math.sin(t*2.2));
 for(let i=0;i<trees.length;i++)trees[i].rotation.z=Math.sin(t*.7+i)*.012;for(let i=0;i<flags.length;i++)flags[i].rotation.x=Math.sin(t*2.1+i*.9)*.28+.1;
 /* luciérnagas */
 const fp=ffGeo.attributes.position.array;ffMat.opacity=lerp(step>=2?.55:0,1,night);ffMat.size=lerp(.17,.25,night)*(1+.06*Math.sin(t*5));
 for(let i=0;i<NFF;i++){const j=i*3,ph=ff.ph[i];let g=clamp((gather-ff.dl[i]*.8)/.56,0,1);g=eio(g);const hx=ff.home[j]+Math.sin(t*.4+ph)*.6,hy=ff.home[j+1]+Math.sin(t*.7+ph*1.3)*.3+g*1.2*Math.sin(g*Math.PI),hz=ff.home[j+2]+Math.cos(t*.33+ph)*.6;
  const beat=1+.035*Math.pow(Math.max(0,Math.sin(t*2.4)),8)*g;fp[j]=lerp(hx,HC.x+(ff.tg[j]-HC.x)*beat+Math.sin(t*1.7+ph)*.035,g);fp[j+1]=lerp(hy,HC.y+(ff.tg[j+1]-HC.y)*beat+Math.cos(t*1.9+ph)*.035,g);fp[j+2]=lerp(hz,ff.tg[j+2],g)}
 ffGeo.attributes.position.needsUpdate=true;
 confUpdate(dt,t);balloonsUpdate(Math.min(dt,.034),t);
 for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];b.life+=dt;const a=b.o.geometry.attributes.position.array,dr=Math.exp(-dt*1.3);for(let j=0;j<b.v.length;j+=3){b.v[j]*=dr;b.v[j+2]*=dr;b.v[j+1]=b.v[j+1]*dr-1.3*dt;a[j]+=b.v[j]*dt;a[j+1]+=b.v[j+1]*dt;a[j+2]+=b.v[j+2]*dt}b.o.geometry.attributes.position.needsUpdate=true;b.o.material.opacity=clamp((b.max-b.life)/.8,0,1);if(b.life>b.max){scene.remove(b.o);b.o.geometry.dispose();b.o.material.dispose();bursts.splice(i,1)}}
 for(let i=hearts.length-1;i>=0;i--){const h=hearts[i];h.t+=dt;if(h.t<0)continue;const k=h.t/1.7;h.s.position.y=h.y0+k*1.1;h.s.position.x+=h.dx*dt*Math.sin(h.t*4);h.s.scale.setScalar(.26*Math.min(1,h.t*6)*(1+.1*Math.sin(h.t*9)));h.s.material.opacity=clamp((1-k)*2.2,0,1);if(k>=1){scene.remove(h.s);h.s.material.dispose();hearts.splice(i,1)}}
 for(let i=smoke.length-1;i>=0;i--){const s=smoke[i];s.t+=dt;s.m.position.y+=dt*.35;s.m.position.x+=Math.sin(s.t*3+i)*dt*.08;s.m.scale.setScalar(.03+s.t*.05);s.m.material.opacity=.5*(1-s.t/1.6);if(s.t>1.6){scene.remove(s.m);s.m.material.dispose();smoke.splice(i,1)}}
}
function render(){renderer.render(scene,camera);for(const c of CATS){lv.copy(c.g.position);lv.y+=1.13*c.s;lv.project(camera);c.lbl.style.transform='translate(-50%,-100%) translate('+((lv.x*.5+.5)*W).toFixed(1)+'px,'+((-lv.y*.5+.5)*H).toFixed(1)+'px)'}}
/* calidad adaptativa: si va lento, menos capas de pelo y menos resolución */
let last=0,fAcc=0,fN=0,qStage=0;
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;const dt=Math.min(.05,raw);update(dt);render();
 if(time>1.2&&raw<.5){fAcc+=raw;fN++;if(fN>=40){const fps=fN/fAcc;fAcc=0;fN=0;if(fps<42&&qStage<4){qStage++;if(qStage===4){PR=1;renderer.setPixelRatio(PR);renderer.setSize(W,H,false)}if(qStage===1)setFurQuality(.65);if(qStage===2){PR=Math.max(1.25,PR*.75);renderer.setPixelRatio(PR);renderer.setSize(W,H,false)}if(qStage===3){setFurQuality(.45);grassMesh.geometry.instanceCount=grassMesh.geometry.instanceCount*.6|0}}}}}
setShot(0,true);camP.z+=2.2;camP.y+=.8;applyLight();
window.__card={go,step:()=>step,tap:()=>tap({clientX:W/2,clientY:H*.3}),unlock:()=>{lockT=0},adv:(s)=>{const n=Math.ceil(s*30);for(let i=0;i<n;i++)update(1/30);render()},cam:(p,l)=>{camOv=p?{p,l}:null;update(0);render()},night:v=>{night=v;update(0);render()},info:()=>renderer.info.render};
/* no se abre hasta las 00:00 del 11 de diciembre (hora de Madrid) */
const UNLOCK=Date.UTC(2026,11,10,23,0,0);
function start(){if(TEST||location.hash==='#abrir'||Date.now()>=UNLOCK){go(0);return}
 $('h').textContent='Cristina,';$('s').textContent='todavía no. Esto se abre a las 00:00.';$('t').classList.remove('off');const hn=$('hint');hn.style.opacity=.92;
 const tick=()=>{const d=UNLOCK-Date.now();if(d<=0||location.hash==='#abrir'){clearInterval(iv);hn.style.opacity='';go(0);return}const s=d/1000|0,p=n=>String(n).padStart(2,'0');hn.textContent='faltan '+p(s/3600|0)+':'+p((s/60|0)%60)+':'+p(s%60)};const iv=setInterval(tick,1000);tick()}
if(TEST){update(1/30);render();$('load').classList.add('off');start()}
else requestAnimationFrame(n=>{last=n;frame(n);setTimeout(()=>{$('load').classList.add('off');start()},400)});
