'use strict';
/* ===== reparto: animales con pelaje y los dos protagonistas ===== */
const creatures=[];
const EYE_DARK=std('#140e0d',{roughness:.06}),HL=new T.MeshBasicMaterial({color:0xffffff}),PINKM=std('#f0a0b0',{roughness:.6}),NOSE_D=std('#2a1c1a',{roughness:.3});
function eye(head,x,y,z,r,o){o=o||{};const g=new T.Group();g.position.set(x,y,z);g.rotation.y=Math.atan2(x,z)*.75;head.add(g);
 if(o.iris){M(g,'s',std(o.iris,{roughness:.1,emissive:C(o.iris),emissiveIntensity:.22}),[0,0,0],[r,r*1.06,r*.6],null,false);M(g,'s',EYE_DARK,[0,0,r*.38],o.slit?[r*.34,r*.84,r*.3]:[r*.56,r*.6,r*.3],null,false)}
 else M(g,'s',EYE_DARK,[0,0,0],[r,r*1.12,r*.62],null,false);
 M(g,'sl',HL,[-r*.3,r*.38,r*.56],r*.27,null,false);M(g,'sl',HL,[r*.28,-r*.3,r*.58],r*.12,null,false);return g}
const FUR={short:furMat({den:120,droop:.12,thick:.78}),mid:furMat({den:85,droop:.3,thick:.76}),long:furMat({den:100,droop:1.0,thick:.8,tip:1.2}),spike:furMat({den:30,droop:0,thick:.6,tip:2.1,root:.5,wind:0}),down:furMat({den:105,droop:.05,thick:.82,tip:1.25}),
 hair:furMat({den:62,droop:.75,thick:.85,tip:1.05,root:.6}),hairS:furMat({den:80,droop:.25,thick:.8,tip:1.25,root:.5}),sherpa:furMat({den:52,droop:.05,thick:.9,tip:1.12,root:.6,wind:0}),cloth:furMat({den:150,droop:0,thick:.9,tip:1.05,root:.8,wind:0}),collar:furMat({den:46,droop:.5,thick:.72,tip:1.35,root:.4})};

function quad(o){
 const g=new T.Group(),inner=new T.Group();g.add(inner);const HO=[0,.74,.17],sn=o.snout||0,mat=FUR[o.mat||'mid'];
 const pc=p=>(x,y,z)=>o.paint(x,y,z,p),fc=p=>(x,y,z)=>o.fur(x,y,z,p);
 const B=Parts();
 B.add('s',[0,.34,-.04],[.27,.31,.33],0,pc('body'),fc('body')).add('s',[0,.38,.14],[.2,.25,.19],0,pc('body'),fc('chest'));
 [-1,1].forEach(s=>{B.add('s',[s*.19,.2,-.1],[.14,.2,.21],0,pc('body'),fc('body')).add('s',[s*.1,.17,.22],[.07,.18,.075],0,pc('leg'),fc('leg')).add('s',[s*.1,.045,.28],[.075,.045,.095],0,pc('paw'),fc('paw')).add('s',[s*.2,.045,.1],[.07,.04,.11],0,pc('paw'),fc('paw'))});
 if(o.ruff)B.add('s',[0,.5,.15],[.25,.17,.2],0,pc('ruff'),fc('ruff'));
 if(o.back)B.add('s',[0,.4,-.09],[.31,.32,.37],0,pc('back'),0);
 addFur(inner,B.geo(),mat,o.shells);
 if(o.back){const S=Parts();S.add('s',[0,.4,-.09],[.31,.32,.37],0,pc('spike'),(x,y,z)=>z<.12||y>.5?.13:0);addFur(inner,S.geo(),FUR.spike,.8)}
 const head=new T.Group();head.position.set(HO[0],HO[1],HO[2]);inner.add(head);const Hd=Parts(HO);
 Hd.add('s',[0,0,0],[.26,.235,.24],0,pc('head'),fc('head'));
 [-1,1].forEach(s=>{Hd.add('s',[s*.14,-.075,.07],[.13,.11,.13],0,pc('cheek'),fc('cheek')).add('s',[s*.042,-.085,.2+sn*.6],[.07,.055,.065+sn],0,pc('muzzle'),fc('muzzle'));
  if(o.ear==='cat'||o.ear==='fox'){const k=o.ear==='fox'?1.3:1;Hd.add('cone',[s*.155,.235*k,-.02],[.105*k,.2*k,.06],[0,0,-s*.3],pc('ear'),fc('ear'));M(head,'cone',PINKM,[s*.152,.222*k,.012],[.06*k,.13*k,.03],[0,0,-s*.3],false)}
  if(o.tufts)Hd.add('cone',[s*.205,.385,-.02],[.02,.13,.02],[0,0,-s*.5],pc('tuft'),.035);
  if(o.ear==='floppy')Hd.add('s',[s*.25,-.01,-.02],[.07,.18,.1],[0,0,s*.25],pc('ear'),fc('ear'));
  if(o.ear==='round')Hd.add('s',[s*.2,.19,-.02],[.085,.085,.05],0,pc('ear'),fc('ear'));
 });
 Hd.add('s',[0,-.135,.17+sn*.5],[.055,.04,.05],0,pc('muzzle'),fc('muzzle'));
 addFur(head,Hd.geo(),mat,o.shells);
 let ears=null;
 if(o.ear==='long'){ears=[];[-1,1].forEach(s=>{const e=new T.Group();e.position.set(s*.09,.19,-.03);e.rotation.z=-s*.13;head.add(e);const E=Parts();E.add('s',[0,.24,0],[.062,.26,.036],0,pc('ear'),fc('ear'));addFur(e,E.geo(),mat,.6);M(e,'s',PINKM,[0,.24,.022],[.036,.2,.02],null,false);ears.push(e)})}
 M(head,'s',o.nose?std(o.nose,{roughness:.3}):PINKM,[0,-.045,.272+sn*1.6],[.032+sn*.2,.024+sn*.15,.022],null,false);
 const er=o.eyeR||.05,eyes=[eye(head,-.108,.022,.212,er,o.eye),eye(head,.108,.022,.212,er,o.eye)];
 if(o.whiskers){const pts=[];[-1,1].forEach(s=>{[[.3,.0],[.31,-.06],[.28,-.12]].forEach(w=>{pts.push(s*.07,-.085,.24,s*w[0],-.07+w[1],.2)})});const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pts,3));head.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.75})))}
 /* cola */
 const tails=[];
 if(o.tail==='chain'){const n=o.tailN||4,r=o.tailR||.05,fl=o.tailFur||.04;let prev=inner;for(let i=0;i<n;i++){const t=new T.Group();if(i===0){t.position.set(0,.1+r*.4,-.3);t.rotation.y=1.25}else{t.position.set(.15,0,0);t.rotation.y=-.78}prev.add(t);
   const P=Parts();const cf=()=>C(o.tailCol(i,n));const k=1-i*.06;P.add('s',[.04,0,0],[.1,r*k,r*k],0,cf,fl).add('s',[.13,0,0],[.09,r*k*.96,r*k*.96],0,cf,fl);addFur(t,P.geo(),FUR[o.tailMat||o.mat||'mid'],o.tailShells||.7);tails.push(t);prev=t}}
 if(o.tail==='puff'){const t=new T.Group();t.position.set(0,.2,-.36);inner.add(t);const P=Parts();P.add('s',[0,0,0],.085,0,()=>C('#ffffff'),.07);addFur(t,P.geo(),mat,.7);tails.push(t)}
 if(o.tail==='stub'){const t=new T.Group();t.position.set(0,.3,-.34);t.rotation.x=-.9;inner.add(t);const P=Parts();P.add('s',[0,.1,0],[.045,.14,.045],0,pc('tail'),.03);addFur(t,P.geo(),mat,.6);tails.push(t)}
 g.scale.setScalar(o.s||1);g.visible=false;scene.add(g);
 const c={g,inner,head,tails,eyes,ears,ph:rnd()*10,wag:o.wag||1.5,wagAmp:o.wagAmp||.12,jump:0,moving:false,kind:'q',s:o.s||1,name:o.name,rad:.36};g.userData.c=c;creatures.push(c);return c}

/* --- los tres gatos --- */
const stripe=(x,y,z,f)=>sst(.25,.75,.5+.5*Math.sin(z*f+Math.sin(x*11)*1.4+y*7));
const kur=quad({name:'Kurama',mat:'mid',ear:'cat',whiskers:true,eye:{iris:'#e0a030',slit:true},tail:'chain',tailCol:(i,n)=>i%2?'#d9772a':'#ee9a48',tailFur:.04,wag:1.4,
 paint:(x,y,z,p)=>{const hy=y-.74,hz=z-.17,ax=Math.abs(x);let w=0;const base=mx('#f0a050','#cf7226',p==='head'&&hy>.06?sst(.3,.7,.5+.5*Math.sin(x*70)):stripe(x,y,z,36));
  if(p==='body')w=sst(.0,.13,z)*sst(.66,.52,y)*sst(.25,.13,ax);if(p==='paw')w=1;if(p==='leg')w=sst(.3,.12,y);
  if(p==='muzzle')w=1;if(p==='cheek')w=sst(-.02,-.1,hy)*sst(.2,.08,ax);if(p==='head')w=sst(.05,.0,ax)*sst(.1,.2,hz)*sst(.13,.0,hy);return mx(base,'#fffaf2',w)},
 fur:(x,y,z,p)=>p==='muzzle'?.008:p==='head'?(z-.17>.13?.012:.035):p==='ear'?.012:p==='paw'?.02:p==='chest'?.06:.045});
const suk=quad({name:'Sukuna',s:1.28,mat:'long',ear:'cat',tufts:true,ruff:true,whiskers:true,eye:{iris:'#b8c860',slit:true},tail:'chain',tailN:4,tailR:.075,tailFur:.14,tailMat:'long',tailShells:1,tailCol:(i)=>i%2?'#3a3632':'#57514b',wag:1.1,
 paint:(x,y,z,p)=>{const hy=y-.74,hz=z-.17,ax=Math.abs(x);if(p==='ruff')return mx('#f6f2ea','#d6cfc4',.5+.5*Math.sin(x*40+y*30));if(p==='tuft')return C('#efe9df');
  const base=mx('#a39a8e','#4a4440',p==='head'&&hy>.05?sst(.3,.7,.5+.5*Math.sin(x*78)):stripe(x,y,z,30));let w=0;
  if(p==='muzzle')w=1;if(p==='cheek')return mx(mx('#b9b0a4','#6a635c',stripe(x,y,z,50)),'#f3efe6',sst(-.04,-.12,hy)*sst(.19,.07,ax));if(p==='head')w=sst(.045,.0,ax)*sst(.12,.2,hz)*sst(.08,-.04,hy)*.8;if(p==='body')w=sst(.04,.16,z)*sst(.7,.5,y)*sst(.22,.1,ax);return mx(base,'#f4f0e8',w)},
 fur:(x,y,z,p)=>p==='muzzle'?.01:p==='head'?(z-.17>.13?.014:.05):p==='cheek'?.1:p==='ear'?.015:p==='ruff'?.12:p==='chest'?.1:p==='paw'?.03:p==='leg'?.055:.085});
const gyu=quad({name:'Gyukki',s:.95,mat:'short',ear:'cat',whiskers:true,nose:'#1a1210',eye:{iris:'#58b0f4',slit:true},tail:'chain',tailCol:()=>'#17110f',tailFur:.022,tailR:.04,wag:1.7,
 paint:(x,y,z,p)=>{const hy=y-.74,hz=z-.17;if(p==='ear'||p==='paw'||p==='muzzle')return C('#140f0d');if(p==='leg')return mx('#3a2a20','#140f0d',sst(.3,.1,y));
  if(p==='head'||p==='cheek'){const d=Math.hypot(x,(hy+.04)*1.1,(hz-.2)*.9);return mx('#8b6f5b','#120d0c',sst(.34,.1,d))}
  return mx('#9a7d66','#3b2a20',sst(.25,-.3,z)*.8+sst(.5,.1,y)*.35)},
 fur:(x,y,z,p)=>p==='muzzle'?.006:p==='head'?(z-.17>.13?.008:.02):p==='ear'?.008:.026});
const CATS=[kur,gyu,suk];

/* --- el resto --- */
const bun=quad({s:.86,mat:'mid',ear:'long',tail:'puff',eyeR:.042,paint:()=>C('#fbf8f4'),fur:(x,y,z,p)=>p==='muzzle'?.01:p==='head'?(z-.17>.13?.014:.04):.055});
const dog=quad({s:1.12,mat:'mid',ear:'floppy',tail:'stub',snout:.05,nose:'#241816',wag:11,wagAmp:.6,
 paint:(x,y,z,p)=>{const hy=y-.74;if(p==='ear')return C('#7a4c30');if(p==='muzzle'||p==='paw')return C('#fff6ea');if(p==='tail')return C('#b67a4c');
  let w=0;if(p==='body')w=sst(.0,.14,z)*sst(.7,.5,y);if(p==='head')w=sst(.07,.0,Math.abs(x))*sst(.0,.12,z-.17)+sst(.02,.14,x)*sst(.05,.15,hy)*.9;if(p==='leg')w=sst(.3,.1,y);return mx('#c08a5a','#fff6ea',w)},
 fur:(x,y,z,p)=>p==='muzzle'?.012:p==='head'?(z-.17>.13?.014:.04):p==='ear'?.05:.05});
const fox=quad({s:1.02,mat:'mid',ear:'fox',snout:.045,nose:'#241816',tail:'chain',tailN:4,tailR:.075,tailFur:.13,tailMat:'long',tailShells:1,tailCol:(i,n)=>i>=n-1?'#fff8f0':'#ee7b3f',wag:1.3,
 paint:(x,y,z,p)=>{const hy=y-.74;if(p==='ear')return mx('#ee7b3f','#3a2620',sst(.92,1.05,y));if(p==='paw'||p==='leg')return mx('#ee7b3f','#2e1e1a',sst(.3,.12,y));if(p==='muzzle')return C('#fff8f0');
  let w=0;if(p==='cheek')w=sst(.0,-.1,hy);if(p==='body')w=sst(.02,.15,z)*sst(.68,.5,y)*sst(.24,.12,Math.abs(x));return mx('#f08442','#fff8f0',w)},
 fur:(x,y,z,p)=>p==='muzzle'?.01:p==='head'?(z-.17>.13?.013:.04):p==='cheek'?.07:p==='ear'?.014:p==='chest'?.085:.06});
const bear=quad({s:1.34,mat:'mid',ear:'round',tail:'none',snout:.045,nose:'#241816',eyeR:.04,
 paint:(x,y,z,p)=>p==='muzzle'?C('#dcb98f'):p==='body'?mx('#8a5d40','#a87a54',sst(.04,.16,z)*sst(.62,.45,y)*.6):C('#8a5d40'),
 fur:(x,y,z,p)=>p==='muzzle'?.012:p==='head'?(z-.17>.13?.016:.05):.07});
const hog=quad({s:.62,mat:'short',ear:'round',tail:'none',snout:.04,nose:'#241816',back:true,eyeR:.044,
 paint:(x,y,z,p)=>p==='back'?C('#5a4234'):p==='spike'?mx('#6a4c3a','#c9a882',.5+.5*Math.sin(x*60+y*50+z*40)):C('#f1dcc2'),
 fur:(x,y,z,p)=>p==='muzzle'?.01:.02});

function birdie(o){
 const g=new T.Group(),inner=new T.Group();g.add(inner);const cf=(x,y,z)=>mx(o.col,o.belly||o.col,sst(.0,.12,z)*sst(.32,.18,y)),OR=std('#f59a3c',{roughness:.45});
 const B=Parts();B.add('s',[0,.2,0],[.17,.16,.21],0,cf,.03).add('s',[0,.2,-.2],[.07,.035,.1],[-.5,0,0],cf,.02);addFur(inner,B.geo(),FUR.down,.6);
 const head=new T.Group();head.position.set(0,.4,.1);inner.add(head);const Hd=Parts();Hd.add('s',[0,0,0],.135,0,()=>C(o.col),.028);if(o.tuft)Hd.add('s',[0,.14,-.01],[.03,.05,.03],0,()=>C(o.col),.03);addFur(head,Hd.geo(),FUR.down,.6);
 M(head,'cone',OR,[0,-.02,.165],[.045,.1,.03],[Math.PI/2,0,0],false);const eyes=[eye(head,-.072,.03,.108,.026),eye(head,.072,.03,.108,.026)];
 const wings=[];[-1,1].forEach(s=>{const w=new T.Group();w.position.set(s*.15,.25,0);inner.add(w);const P=Parts();P.add('s',[s*.07,-.04,-.02],[.1,.035,.13],0,()=>C(o.wing||o.col),.022);addFur(w,P.geo(),FUR.down,.5);wings.push(w)});
 M(inner,'s',OR,[-.07,.015,.05],[.045,.016,.07]);M(inner,'s',OR,[.07,.015,.05],[.045,.016,.07]);
 g.scale.setScalar(o.s||1);g.visible=false;scene.add(g);
 const c={g,inner,head,tails:[],eyes,wings,ph:rnd()*10,wag:6,wagAmp:.2,jump:0,moving:false,kind:'b',s:o.s||1,waddle:!!o.waddle,rad:.2};g.userData.c=c;creatures.push(c);return c}
const ducks=[birdie({col:'#ffd84f',belly:'#fff0a8',s:.8,waddle:true,tuft:true}),birdie({col:'#ffe072',belly:'#fff4b8',s:.7,waddle:true,tuft:true}),birdie({col:'#ffd84f',belly:'#fff0a8',s:.64,waddle:true,tuft:true})];
const b1=birdie({col:'#5aa6e6',belly:'#fff3e2',wing:'#3d86c8',s:.72}),b2=birdie({col:'#f07f9f',belly:'#fff3e2',wing:'#d8607f',s:.68});

/* --- vosotros dos --- */
function person(o){
 const g=new T.Group(),inner=new T.Group();g.add(inner);const side=o.side; /* +1: el brazo interior es el +x */
 const B=Parts(),skin=o.skin||'#f1c6a6';
 [-1,1].forEach(s=>{B.add('s',[s*.1,.3,0],[.1,.31,.105],0,()=>C(o.legs),0).add('s',[s*.1,.05,.045],[.1,.055,.155],0,()=>C(o.shoes),0)});
 B.add('s',[0,.75,0],[.235,.3,.19],0,(x,y,z)=>o.torso(x,y,z),(x,y,z)=>o.torsoFur(x,y,z));
 [-1,1].forEach(s=>{const inn=s===side,a=inn?.45:.16;B.add('s',[s*(inn?.31:.275),.745,.025],[.085,.25,.09],[0,0,s*a],()=>C(o.sleeve),o.clothFur);B.add('s',[s*(inn?.415:.315),.5,.05],.06,0,()=>C(skin),0)});
 B.add('s',[0,1.03,0],[.09,.09,.09],0,()=>C(skin),0);
 if(o.hood)B.add('s',[0,1.0,-.15],[.21,.13,.12],0,()=>C(o.sleeve),o.clothFur);
 addFur(inner,B.geo(),FUR[o.clothMat],.7);
 if(o.collar){const P=Parts();for(let i=0;i<9;i++){const a=i/9*6.2832;P.add('s',[Math.sin(a)*.17,1.0+(Math.cos(a)>0?-.045:.02),Math.cos(a)*.15+.01],[.1,.085,.1],0,(x,y,z)=>mx('#c08a52','#6e4a2e',.5+.5*Math.sin(x*50+z*40+y*30)),.085)}addFur(inner,P.geo(),FUR.collar,1)}
 const HO=[0,1.27,.0],head=new T.Group();head.position.set(HO[0],HO[1],HO[2]);inner.add(head);
 const Hd=Parts(HO);Hd.add('s',[0,0,0],[.262,.262,.252],0,(x,y,z)=>o.face?o.face(x,y,z):C(skin),(x,y,z)=>o.faceFur?o.faceFur(x,y,z):0);
 Hd.add('s',[-.262,-.01,0],[.03,.05,.04],0,()=>C(skin),0).add('s',[.262,-.01,0],[.03,.05,.04],0,()=>C(skin),0).add('s',[0,-.035,.252],[.024,.02,.02],0,()=>mx(skin,'#e59a8a',.35),0);
 addFur(head,Hd.geo(),FUR.cloth,.5);
 const Hr=Parts();o.hair(Hr);addFur(head,Hr.geo(),FUR[o.hairMat||'hair'],1);
 const eyes=[eye(head,-.096,.0,.232,.036),eye(head,.096,.0,.232,.036)];eyes.forEach(e=>{e.scale.y=1.18});
 const BR=std(o.brow,{roughness:.9});[-1,1].forEach(s=>{M(head,'s',BR,[s*.098,.082,.236],[.05,o.browT||.011,.012],[0,s*.35,-s*.14],false);
  if(o.lash)M(head,'cone',EYE_DARK,[s*.142,.022,.214],[.01,.045,.008],[0,s*.5,-s*1.15],false)});
 const mo=new T.Mesh(new T.TorusGeometry(.052,.0075,6,14,Math.PI),std(o.lips||'#b5505c',{roughness:.5}));mo.position.set(0,-.088,.236);mo.rotation.set(.25,0,Math.PI);head.add(mo);
 const bl=new T.MeshBasicMaterial({color:0xff7f8f,transparent:true,opacity:.3,depthWrite:false,fog:false});[-1,1].forEach(s=>{const b=new T.Mesh(new T.CircleGeometry(.042,14),bl);b.position.set(s*.163,-.062,.202);b.rotation.y=s*.68;head.add(b)});
 g.scale.setScalar(o.s||1);g.visible=false;scene.add(g);
 const c={g,inner,head,tails:[],eyes,ph:rnd()*10,wag:0,wagAmp:0,jump:0,moving:false,kind:'p',s:o.s||1,rad:.3,human:true};g.userData.c=c;creatures.push(c);return c}
const capGeo=(len)=>new T.SphereGeometry(1,24,12,0,6.2832,0,len);
const cris=person({side:1,s:1.0,legs:'#2a2a34',shoes:'#ece8df',sleeve:'#f3eee2',clothMat:'sherpa',clothFur:.032,collar:true,brow:'#5a2a26',lash:true,lips:'#c4586a',
 torso:(x,y,z)=>Math.abs(x)<.055&&z>.02?C('#3a2922'):C('#f3eee2'),torsoFur:(x,y,z)=>Math.abs(x)<.055&&z>.02?.004:.032,
 hair:P=>{const hc=(x,y,z)=>mx('#4a161c','#84302f',.5+.5*Math.sin(x*26+y*17+z*9));
  P.add(capGeo(1.62),[0,.015,-.02],[.288,.288,.288],[-.52,0,0],hc,.05);[-1,1].forEach(s=>{P.add('s',[s*.095,.145,.195],[.125,.07,.075],[0,0,s*.38],hc,.035).add('s',[s*.25,-.1,.0],[.085,.27,.135],[0,0,-s*.06],hc,.05).add('s',[s*.215,-.34,.05],[.1,.1,.1],0,hc,.06)});
  P.add('s',[0,-.14,-.15],[.265,.31,.15],0,hc,.05)}});
const alb=person({side:-1,s:1.1,legs:'#24262e',shoes:'#34343a',sleeve:'#1e1e23',clothMat:'cloth',clothFur:.012,hood:true,brow:'#2a1d18',browT:.016,lips:'#b06a62',hairMat:'hairS',
 torso:(x,y,z)=>z>.02&&y>.66&&Math.abs(x)<(y-.66)*.3?C('#7c1f2d'):C('#1e1e23'),torsoFur:()=>.012,
 face:(x,y,z)=>{const hy=y-1.27,ax=Math.abs(x);const lip=sst(.075,.045,ax)*sst(.03,.016,Math.abs(hy+.09))*sst(.19,.22,z);const jaw=sst(-.035,-.1,hy)*sst(-.14,-.02,z)*(1-lip);const mou=sst(-.045,-.06,hy)*sst(-.078,-.066,hy)*sst(.1,.07,ax)*sst(.2,.22,z);const sb=sst(.2,.24,ax)*sst(.06,-.02,hy)*sst(-.1,0,z);return mx('#f0c3a2','#33241d',Math.max(jaw,mou,sb)*.92)},
 faceFur:(x,y,z)=>{const hy=y-1.27,ax=Math.abs(x);const jaw=sst(-.04,-.11,hy)*sst(-.14,-.02,z);const sb=sst(.2,.24,ax)*sst(.06,-.02,hy)*sst(-.1,0,z);return Math.max(jaw,sb)*.02},
 hair:P=>{const hc=(x,y,z)=>mx('#241913','#4a3428',.5+.5*Math.sin(x*30+y*21+z*13));P.add(capGeo(1.5),[0,.012,-.02],[.284,.284,.284],[-.46,0,0],hc,.035).add('s',[.02,.2,.03],[.22,.085,.2],0,hc,.04).add('s',[.075,.17,.17],[.17,.065,.085],[0,0,-.22],hc,.04)}});
