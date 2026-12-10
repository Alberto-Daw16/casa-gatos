'use strict';
/* ===== mundo: Madrid, árboles, regalo, tarta, globos, confeti, luciérnagas ===== */
tree(PORT?-5.2:-6.8,-5.2,1.3);tree(PORT?3.4:7.2,-6.5,1.5);tree(-11,-11.5,1.8,{a:'#467f4a'});tree(12,-12.5,1.9);tree(-15.5,-4,1.6,{a:'#467f4a'});tree(16,-3.5,1.5);
const MX=PORT?-1.95:-3.3,MZ=-2.7;tree(MX,MZ,1.0,{fruit:true,a:'#3d7a46',b:'#74a852'}).rotation.y=0;

/* ---------- Madrid ---------- */
const cityMats=[],nightEmis=[];
function winTex(cols,rows,face,glass,litP){const cw=10,ch=12;const map=canvasTex(cols*cw,rows*ch,(x,w,h)=>{x.fillStyle=face;x.fillRect(0,0,w,h);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){x.fillStyle=glass;x.fillRect(c*cw+2,r*ch+2,cw-4,ch-5);x.fillStyle='rgba(255,255,255,.12)';x.fillRect(c*cw+2,r*ch+2,cw-4,2)}});
 const emi=canvasTex(cols*cw,rows*ch,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if(rnd()<litP){x.fillStyle=rnd()<.7?'#ffd08a':'#fff0c8';x.fillRect(c*cw+2,r*ch+2,cw-4,ch-5)}}});
 const m=new T.MeshStandardMaterial({map,emissiveMap:emi,emissive:new T.Color(1,1,1),emissiveIntensity:0,roughness:.45,metalness:.1});cityMats.push(m);return m}
const city=new T.Group();scene.add(city);
function B_(geo,mat,x,y,z,ry){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;city.add(m);return m}
{
 /* línea de tejados */
 const tints=[['#c9b9a6','#3b4a63'],['#b98a72','#3a4660'],['#d8cdbd','#44536c'],['#a8a2a8','#35435c']];const rowM=tints.map(t=>winTex(6,8,t[0],t[1],.3));
 for(let i=0;i<70;i++){const x=-62+i*1.8+rr(-.4,.4),w=rr(1.4,2.6),h=rr(1.6,4.6),z=rr(-50,-58);B_(new T.BoxGeometry(w,h,w),rowM[i%4],x,h/2+hill(x,z)-.6,z,rr(-.2,.2))}
 /* Cuatro Torres */
 const X0=PORT?-7.5:-10,Z0=-66;const glassA=winTex(8,34,'#8fa3bd','#5d7696',.38),glassB=winTex(8,34,'#a9b3c2','#6f8198',.36),glassC=winTex(10,34,'#7f95b2','#4f6a8c',.4),steel=winTex(6,30,'#c6ccd4','#75859a',.35);
 const e=B_(new T.CylinderGeometry(1.1,1.1,15.4,18),glassA,X0,7.7,Z0);e.scale.z=.72;e.rotation.y=.5;
 B_(new T.CylinderGeometry(1.28,1.28,16.4,4),glassC,X0+3,8.2,Z0,.55);B_(new T.CylinderGeometry(.5,1.28,1.5,4),glassC,X0+3,17.1,Z0,.55);
 B_(new T.CylinderGeometry(1.05,1.05,15.6,14),glassB,X0+6,7.8,Z0);for(let i=0;i<3;i++){const a=i*2.094;B_(new T.BoxGeometry(.25,15.9,.5),steel,X0+6+Math.cos(a)*1.02,7.95,Z0+Math.sin(a)*1.02,-a)}
 B_(new T.BoxGeometry(.4,16,1.5),steel,X0+8.3,8,Z0);B_(new T.BoxGeometry(.4,16,1.5),steel,X0+10.1,8,Z0);[2.6,7.2,11.8].forEach(y=>B_(new T.BoxGeometry(1.4,4,1.3),glassA,X0+9.2,y,Z0));B_(new T.BoxGeometry(2.2,.9,1.5),steel,X0+9.2,15.6,Z0);
 B_(new T.BoxGeometry(1.7,11,.8),glassB,X0+12.6,5.5,Z0,.2);B_(new T.BoxGeometry(3.4,1.2,1.8),steel,X0+12.6,.6,Z0,.2);
 /* Torres KIO */
 const kio=winTex(8,22,'#3a3d46','#20242c',.3);const KX0=PORT?3.2:5.5;[-1,1].forEach(s=>{const g=new T.BoxGeometry(1.7,9,1.7);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)-s*(p.getY(i)+4.5)*.27);g.computeVertexNormals();B_(g,kio,KX0+s*2.6,4.5,-54);
  const r=new T.BoxGeometry(1.75,9,.06);const rp=r.attributes.position;for(let i=0;i<rp.count;i++)rp.setX(i,rp.getX(i)-s*(rp.getY(i)+4.5)*.27);const rm=std('#b03038',{roughness:.5});for(let k=-1;k<=1;k+=2){const rb=B_(r,rm,KX0+s*2.6,4.5,-54+k*.83);rb.scale.x=.06;rb.position.x+=s*0}});
 /* Pirulí */
 const px=PORT?10.6:14,conc=std('#cfc8c0',{roughness:.8});B_(new T.CylinderGeometry(.2,.34,13.5,10),conc,px,6.75,-60);B_(new T.CylinderGeometry(1.05,.55,.8,14),conc,px,10.6,-60);B_(new T.CylinderGeometry(.75,1.05,.5,14),winTex(14,2,'#8d99a8','#4c5a70',.6),px,11.25,-60);
 for(let i=0;i<5;i++)B_(new T.CylinderGeometry(.07,.07,.9,6),std(i%2?'#ffffff':'#d8302e',{roughness:.5}),px,13.95+i*.9,-60);
 const beacon=new T.Sprite(new T.SpriteMaterial({color:0xff4030,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));beacon.position.set(px,18.2,-60);beacon.scale.setScalar(1.4);city.add(beacon);city.userData.beacon=beacon;
}
/* Puerta de Alcalá */
const alcala=new T.Group();
{
 const stx=canvasTex(256,256,(x,w)=>{x.fillStyle='#e2d0b6';x.fillRect(0,0,w,w);for(let i=0;i<900;i++){x.fillStyle=rnd()<.5?'rgba(120,96,70,.10)':'rgba(255,246,226,.12)';x.fillRect(rnd()*w,rnd()*w,rr(4,26),rr(2,7))}x.strokeStyle='rgba(110,86,60,.32)';x.lineWidth=1.5;for(let r=0;r<8;r++){x.beginPath();x.moveTo(0,r*32);x.lineTo(w,r*32);x.stroke();for(let c=0;c<4;c++){const cx=c*64+(r%2)*32;x.beginPath();x.moveTo(cx,r*32);x.lineTo(cx,r*32+32);x.stroke()}}},[.55,.55]);
 const stone=new T.MeshStandardMaterial({map:stx,roughness:.92,emissive:C('#ffb46a'),emissiveIntensity:0});nightEmis.push([stone,.3]);const stone2=std('#b8a184',{roughness:.92,emissive:C('#ffb46a'),emissiveIntensity:0});nightEmis.push([stone2,.24]);
 const sh=new T.Shape();sh.moveTo(-3.2,0);sh.lineTo(3.2,0);sh.lineTo(3.2,2.9);sh.lineTo(-3.2,2.9);sh.lineTo(-3.2,0);
 [-1.25,0,1.25].forEach(x=>{const h=new T.Path();h.moveTo(x-.45,0);h.lineTo(x-.45,1.7);h.absarc(x,1.7,.45,Math.PI,0,true);h.lineTo(x+.45,0);h.lineTo(x-.45,0);sh.holes.push(h)});
 [-2.5,2.5].forEach(x=>{const h=new T.Path();h.moveTo(x-.38,0);h.lineTo(x-.38,1.78);h.lineTo(x+.38,1.78);h.lineTo(x+.38,0);h.lineTo(x-.38,0);sh.holes.push(h)});
 const body=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.9,bevelEnabled:false,curveSegments:10}),stone);body.position.z=-.45;body.castShadow=true;alcala.add(body);
 const bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m||stone);o.position.set(x,y,z||0);o.castShadow=true;alcala.add(o);return o};
 bx(6.9,.14,1.3,0,.0);bx(6.75,.2,1.15,0,3.0,0,stone2);bx(6.5,.1,1.0,0,2.82,0,stone2);bx(2.7,.8,.92,0,3.5);bx(2.9,.12,1.05,0,3.96,0,stone2);bx(2.0,.4,.03,0,3.5,.47,stone2);
 const tri=new T.Shape();tri.moveTo(-1.45,0);tri.lineTo(1.45,0);tri.lineTo(0,.5);tri.lineTo(-1.45,0);const pd=new T.Mesh(new T.ExtrudeGeometry(tri,{depth:.95,bevelEnabled:false}),stone);pd.position.set(0,4.02,-.475);alcala.add(pd);
 [-.63,.63,-1.87,1.87,-3.05,3.05].forEach(x=>{[-.5,.5].forEach(z=>{const c=new T.Mesh(new T.CylinderGeometry(.085,.1,2.6,10),stone2);c.position.set(x,1.42,z);alcala.add(c);bx(.26,.12,.26,x,2.76,z,stone2);bx(.26,.12,.26,x,.13,z,stone2)})});
 [[-2.5,3.35],[2.5,3.35],[-1.75,3.3],[1.75,3.3],[0,4.75]].forEach(p=>{const s=new T.Mesh(new T.ConeGeometry(.2,.6,6),stone2);s.position.set(p[0],p[1],0);alcala.add(s);const b=new T.Mesh(GEO.sl,stone2);b.scale.setScalar(.14);b.position.set(p[0],p[1]+.38,0);alcala.add(b)});
 alcala.position.set(PORT?.7:1.8,-.05,-25);alcala.rotation.y=-.1;alcala.scale.setScalar(PORT?.95:1.15);scene.add(alcala);
}
/* árbol de Navidad de Sol */
const solTree=new T.Group();let solLights;
{
 const P=Parts();P.add(new T.ConeGeometry(1,1,24,10),[0,3.6,0],[1.55,6.8,1.55],0,(x,y,z)=>mx('#1f4a30','#2f6a3e',.5+.5*Math.sin(y*9+x*7)),.14);addFur(solTree,P.geo(),furMat({den:16,droop:.25,thick:.8,tip:1.3,root:.4,wind:.05}),.6);
 const bm=std('#d8222e',{roughness:.25,metalness:.3,emissive:C('#ff2030'),emissiveIntensity:0});nightEmis.push([bm,.9]);const im=new T.InstancedMesh(GEO.sl,bm,150),d=new T.Object3D(),lp=[];
 for(let i=0;i<150;i++){const y=rr(.4,6.6),r=1.55*(1-y/6.8)+.08,a=i*2.4;d.position.set(Math.cos(a)*r,y+.2,Math.sin(a)*r);d.scale.setScalar(.09);d.updateMatrix();im.setMatrixAt(i,d.matrix);const a2=a+1.1,y2=rr(.3,6.7),r2=1.55*(1-y2/6.8)+.12;lp.push(Math.cos(a2)*r2,y2+.2,Math.sin(a2)*r2)}
 solTree.add(im);const st=new T.Mesh(new T.OctahedronGeometry(.3),std('#ffd76a',{emissive:C('#ffc040'),emissiveIntensity:.6,roughness:.3}));st.position.y=7.25;solTree.add(st);
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));solLights=new T.Points(lg,new T.PointsMaterial({color:0xffe2a0,size:.22,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));solTree.add(solLights);
 M(solTree,new T.CylinderGeometry(.9,1,.5,16),std('#7a2028'),[0,.2,0],1);
 solTree.position.set(PORT?-4.3:-8.2,0,-21);scene.add(solTree);
}
/* edificio Metrópolis */
{
 const g=new T.Group(),cream=winTex(12,6,'#e8dcc8','#4a5568',.35),st=std('#e6d9c4',{roughness:.9,emissive:C('#ffb46a'),emissiveIntensity:0}),slate=std('#262a36',{roughness:.35,metalness:.5}),gold=std('#e8b84a',{roughness:.3,metalness:.7,emissive:C('#e8a030'),emissiveIntensity:.1});nightEmis.push([st,.3]);
 const a=(geo,m,y)=>{const o=new T.Mesh(geo,m);o.position.y=y;g.add(o);return o};
 a(new T.CylinderGeometry(1.5,1.55,4.4,20),cream,2.2);a(new T.CylinderGeometry(1.7,1.7,.2,20),st,4.5);for(let i=0;i<10;i++){const an=i/10*6.2832;const c=new T.Mesh(new T.CylinderGeometry(.1,.1,1.5,8),st);c.position.set(Math.cos(an)*1.45,5.35,Math.sin(an)*1.45);g.add(c)}
 a(new T.CylinderGeometry(1.15,1.15,1.5,16),cream,5.35);a(new T.CylinderGeometry(1.7,1.7,.22,20),st,6.2);a(new T.SphereGeometry(1.4,20,12,0,6.2832,0,1.5708),slate,6.3).scale.y=1.15;
 for(let i=0;i<8;i++){const an=i/8*6.2832;const r=new T.Mesh(new T.TorusGeometry(1.42,.035,5,12,Math.PI/2),gold);r.position.y=6.3;r.rotation.set(0,an,0);r.scale.y=1.15;g.add(r)}
 a(new T.CylinderGeometry(.3,.4,.5,10),slate,8.1);const v=a(new T.ConeGeometry(.2,.9,8),slate,8.8);[-1,1].forEach(s=>{const w=new T.Mesh(GEO.sl,slate);w.scale.set(.42,.2,.06);w.position.set(s*.36,9.05,0);w.rotation.z=s*.7;g.add(w)});const hd=new T.Mesh(GEO.sl,slate);hd.scale.setScalar(.11);hd.position.y=9.35;g.add(hd);
 g.position.set(PORT?5.3:10.5,-.1,-28);scene.add(g);
}
/* farolas */
const lampGlow=[];
[-1,1].forEach(s=>{const g=new T.Group(),ir=std('#1d2024',{roughness:.5,metalness:.6}),gl=std('#fff2cc',{emissive:C('#ffcf80'),emissiveIntensity:.15,roughness:.2});nightEmis.push([gl,2.2]);
 M(g,new T.CylinderGeometry(.045,.07,2.7,8),ir,[0,1.35,0],1);M(g,new T.CylinderGeometry(.11,.13,.3,8),ir,[0,.15,0],1);M(g,new T.CylinderGeometry(.11,.07,.26,6),gl,[0,2.9,0],1,null,false);M(g,new T.ConeGeometry(.15,.14,6),ir,[0,3.1,0],1);M(g,'sl',ir,[0,2.74,0],[.1,.04,.1]);
 const sp=new T.Sprite(new T.SpriteMaterial({color:0xffc070,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));sp.position.y=2.9;sp.scale.setScalar(1.5);g.add(sp);lampGlow.push(sp);
 const x=s*(PORT?2.25:4.3)+(s<0&&!PORT?-.4:0),z=-3.6;g.position.set(x,0,z);scene.add(g)});

/* banderines entre las farolas */
const flags=[];
{const x0=-(PORT?2.25:4.7),x1=PORT?2.25:4.3,N=PORT?11:17,pts=[],tri=new T.Shape();tri.moveTo(-.13,0);tri.lineTo(.13,0);tri.lineTo(0,-.32);tri.lineTo(-.13,0);const tg=new T.ShapeGeometry(tri),cols=['#e4405e','#f2c14e','#6fc2f2','#fff6ea','#9be08f','#c9a5f0'];
 for(let i=0;i<=40;i++){const u=i/40;pts.push(lerp(x0,x1,u),2.78-.6*(1-Math.pow(2*u-1,2)),-3.6)}
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pts,3));scene.add(new T.Line(lg,new T.LineBasicMaterial({color:0xfff4e0})));
 for(let i=0;i<N;i++){const u=(i+.5)/N;const f=new T.Mesh(tg,new T.MeshLambertMaterial({color:C(cols[i%cols.length]),side:T.DoubleSide,emissive:C(cols[i%cols.length]),emissiveIntensity:.12}));f.position.set(lerp(x0,x1,u),2.78-.6*(1-Math.pow(2*u-1,2)),-3.6);f.castShadow=true;scene.add(f);flags.push(f)}}

/* ---------- texturas pequeñas ---------- */
const DOT=canvasTex(64,64,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.22,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,w)});
lampGlow.forEach(s=>{s.material.map=DOT});city.userData.beacon.material.map=DOT;solLights.material.map=DOT;
const heartTex=canvasTex(64,64,x=>{x.fillStyle='#ff5f86';x.beginPath();x.moveTo(32,56);x.bezierCurveTo(4,36,6,12,20,10);x.bezierCurveTo(28,9,32,16,32,20);x.bezierCurveTo(32,16,36,9,44,10);x.bezierCurveTo(58,12,60,36,32,56);x.fill()});

/* ---------- regalo ---------- */
const box=new T.Group();scene.add(box);const sides=[];let lid;
{
 const paper=canvasTex(256,256,(x,w)=>{x.fillStyle='#ac1f3a';x.fillRect(0,0,w,w);x.fillStyle='rgba(244,200,110,.9)';for(let i=0;i<4;i++)for(let j=0;j<4;j++){const cx=i*64+32+(j%2)*18-9,cy=j*64+32;x.save();x.translate(cx,cy);x.rotate((i+j)%2?.4:-.4);x.beginPath();x.ellipse(0,5,9,7.5,0,0,6.3);x.fill();[[-10,-5],[-3.5,-11],[3.5,-11],[10,-5]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],3.4,4.4,0,0,6.3);x.fill()});x.restore()}});
 const RED=new T.MeshStandardMaterial({map:paper,roughness:.55}),GOLD=std('#f0c468',{roughness:.3,metalness:.55});
 [[0,.45,0],[.45,0,Math.PI/2],[0,-.45,Math.PI],[-.45,0,-Math.PI/2]].forEach(s=>{const h=new T.Group();h.position.set(s[0],.02,s[1]);h.rotation.y=s[2];box.add(h);const pv=new T.Group();h.add(pv);const w=M(pv,new T.BoxGeometry(.9,.7,.03),RED,[0,.35,0],1);w.receiveShadow=true;M(pv,new T.BoxGeometry(.15,.7,.036),GOLD,[0,.35,0],1);sides.push(pv)});
 const b=M(box,new T.BoxGeometry(.9,.03,.9),RED,[0,.02,0],1);b.receiveShadow=true;M(box,new T.BoxGeometry(.15,.034,.9),GOLD,[0,.02,0],1);M(box,new T.BoxGeometry(.9,.034,.15),GOLD,[0,.02,0],1);
 lid=new T.Group();lid.position.set(0,.76,0);box.add(lid);M(lid,new T.BoxGeometry(1,.14,1),RED,[0,0,0],1);M(lid,new T.BoxGeometry(.16,.146,1.006),GOLD,[0,0,0],1);M(lid,new T.BoxGeometry(1.006,.146,.16),GOLD,[0,0,0],1);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;const l=new T.Mesh(new T.TorusGeometry(.12,.035,8,16),GOLD);l.position.set(Math.cos(a)*.13,.17,Math.sin(a)*.13);l.rotation.set(0,-a,.9);l.scale.set(1,.7,1.5);l.castShadow=true;lid.add(l)}M(lid,'s',GOLD,[0,.12,0],.07);
}
const LIDPOS={x:(PORT?2.3:2.7)*KX,z:-1.35};

/* ---------- tarta ---------- */
const cake=new T.Group();cake.position.set(0,.04,0);cake.scale.setScalar(.001);cake.visible=false;scene.add(cake);
const flames=[],candleLight=new T.PointLight(0xffb45a,0,7,1.5);candleLight.position.set(0,1.1,.2);cake.add(candleLight);
{
 const CREAM=std('#fff6ea',{roughness:.55}),SPONGE=std('#f3b2c2',{roughness:.75}),SP2=std('#f8ccd6',{roughness:.75}),STRAW=std('#de2c46',{roughness:.35}),LEAF=std('#5aa04a');
 const tier=(r,h,m,y)=>{const pts=[];pts.push(new T.Vector2(0,0));pts.push(new T.Vector2(r-.02,0));for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;pts.push(new T.Vector2(r-.03+Math.sin(a)*.03,h-.03+Math.cos(Math.PI/2-a)*.0+(-Math.cos(a)+1)*-.0+(i/6)*0))}pts.push(new T.Vector2(r,.02));pts.length=0;pts.push(new T.Vector2(0,0),new T.Vector2(r-.015,0),new T.Vector2(r,.015),new T.Vector2(r,h-.03),new T.Vector2(r-.01,h-.01),new T.Vector2(r-.03,h),new T.Vector2(0,h));const o=new T.Mesh(new T.LatheGeometry(pts,36),m);o.position.y=y;o.castShadow=true;cake.add(o);return o};
 tier(.5,.03,std('#ffffff',{roughness:.25}),0);tier(.38,.27,SPONGE,.03);tier(.395,.05,CREAM,.285);tier(.25,.21,SP2,.335);tier(.262,.045,CREAM,.53);
 for(let i=0;i<16;i++){const a=i/16*6.2832;M(cake,'sl',CREAM,[Math.cos(a)*.39,.275-(i%2)*.04,Math.sin(a)*.39],[.045,.06+(i%2)*.035,.045]);M(cake,'sl',CREAM,[Math.cos(a)*.36,.345,Math.sin(a)*.36],[.04,.035,.04])}
 for(let i=0;i<8;i++){const a=i/8*6.2832+.2;M(cake,'sl',STRAW,[Math.cos(a)*.315,.375,Math.sin(a)*.315],[.04,.05,.04]);M(cake,'sl',LEAF,[Math.cos(a)*.315,.42,Math.sin(a)*.315],[.03,.008,.03])}
 for(let i=0;i<12;i++){const a=i/12*6.2832;M(cake,'sl',CREAM,[Math.cos(a)*.258,.52-(i%2)*.035,Math.sin(a)*.258],[.035,.045+(i%2)*.03,.035]);M(cake,'sl',CREAM,[Math.cos(a)*.225,.585,Math.sin(a)*.225],[.032,.028,.032])}
 const cc5=['#7fc8f0','#ffd95a','#ff9fb5','#a5e0a0','#c9a5f0'];
 for(let i=0;i<5;i++){const a=i/5*6.2832+.3,x=Math.cos(a)*.13,z=Math.sin(a)*.13;const st=canvasTex(16,32,(c)=>{c.fillStyle=cc5[i];c.fillRect(0,0,16,32);c.strokeStyle='#fff';c.lineWidth=3;for(let k=-2;k<6;k++){c.beginPath();c.moveTo(0,k*8);c.lineTo(16,k*8+10);c.stroke()}});
  M(cake,new T.CylinderGeometry(.016,.016,.17,10),new T.MeshStandardMaterial({map:st,roughness:.5}),[x,.655,z],1);M(cake,new T.CylinderGeometry(.002,.002,.02,4),NOSE_D,[x,.748,z],1,null,false);
  const f=new T.Group();f.position.set(x,.775,z);cake.add(f);const fm=new T.Mesh(GEO.sl,new T.MeshBasicMaterial({color:0xfff0b0,fog:false,toneMapped:false}));fm.scale.set(.016,.036,.016);f.add(fm);
  const gl=new T.Sprite(new T.SpriteMaterial({map:DOT,color:0xffa040,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,fog:false}));gl.scale.setScalar(.17);f.add(gl);f.userData.ph=rnd()*9;flames.push(f)}
}

/* ---------- confeti con físicas ---------- */
const CN=[220,360,520][QL];const confMesh=new T.InstancedMesh(new T.PlaneGeometry(.055,.032),new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide}),CN);confMesh.frustumCulled=false;confMesh.castShadow=false;scene.add(confMesh);
const conf=[];let confI=0;const CONF=['#ff5f86','#ffd95a','#6fc2f2','#ffffff','#9be08f','#c9a5f0','#f0c468'];
{const d=new T.Object3D();d.scale.setScalar(0);d.updateMatrix();for(let i=0;i<CN;i++){conf.push({on:false,p:new T.Vector3(),v:new T.Vector3(),r:new T.Euler(),w:new T.Vector3(),ph:rnd()*9});confMesh.setMatrixAt(i,d.matrix);confMesh.setColorAt(i,C(CONF[i%CONF.length]))}}
function confetti(pos,n,speed,up){for(let k=0;k<n;k++){const c=conf[confI];confI=(confI+1)%CN;c.on=true;c.rest=0;c.p.copy(pos);const a=Math.random()*6.2832,b=Math.acos(2*Math.random()-1),s=speed*(.4+Math.random()*.8);c.v.set(Math.sin(b)*Math.cos(a)*s,Math.cos(b)*s*.6+(up||0)*(.6+Math.random()*.6),Math.sin(b)*Math.sin(a)*s);c.r.set(Math.random()*6,Math.random()*6,Math.random()*6);c.w.set((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14)}}
const _cd=new T.Object3D();
function confUpdate(dt,t){let any=false;for(let i=0;i<CN;i++){const c=conf[i];if(!c.on)continue;any=true;if(c.rest<=0){c.v.y-=3.4*dt;const dr=Math.exp(-dt*1.9);c.v.x=c.v.x*dr+Math.sin(t*5+c.ph)*dt*.9;c.v.z=c.v.z*dr+Math.cos(t*4.3+c.ph)*dt*.9;if(c.v.y<-1.1)c.v.y=-1.1+Math.sin(t*7+c.ph)*.3;c.p.addScaledVector(c.v,dt);c.r.x+=c.w.x*dt;c.r.y+=c.w.y*dt;c.r.z+=c.w.z*dt;const gy=hill(c.p.x,c.p.z)+.035;if(c.p.y<gy){c.p.y=gy+Math.random()*.1;c.rest=.001;c.r.x=-1.57+(Math.random()-.5)*.5;c.r.y=0}}else{c.rest+=dt;if(c.rest>26){c.on=false;_cd.scale.setScalar(0);_cd.updateMatrix();confMesh.setMatrixAt(i,_cd.matrix);continue}if(c.rest>.2)continue}
  _cd.position.copy(c.p);_cd.rotation.copy(c.r);_cd.scale.setScalar(1);_cd.updateMatrix();confMesh.setMatrixAt(i,_cd.matrix)}if(any)confMesh.instanceMatrix.needsUpdate=true}

/* ---------- globos con cuerda ---------- */
const balloons=[];
function balloon(anchor,len,hex,dx){const n=8,nodes=[];for(let i=0;i<n;i++)nodes.push({p:new T.Vector3(),pp:new T.Vector3()});
 const m=new T.Group();const bm=new T.MeshStandardMaterial({color:C(hex),roughness:.22,metalness:.05,emissive:C(hex),emissiveIntensity:.12,transparent:true,opacity:.94});M(m,'s',bm,[0,.3,0],[.26,.31,.26]);M(m,'cone',bm,[0,-.02,0],[.035,.05,.035],[Math.PI,0,0],false);M(m,'sl',HL,[-.1,.42,.17],[.045,.07,.02],[0,0,.5],false).material=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55});
 m.visible=false;scene.add(m);const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const line=new T.Line(lg,new T.LineBasicMaterial({color:0xfff4e0,transparent:true,opacity:.8}));line.frustumCulled=false;line.visible=false;scene.add(line);
 const b={anchor,len,nodes,m,line,on:false,dx:dx||0,ph:rnd()*9,r:.27};balloons.push(b);return b}
function balloonStart(b){const a=b.anchor();b.nodes.forEach((n,i)=>{n.p.set(a.x+b.dx*i*.02,a.y+i*.02,a.z);n.pp.copy(n.p)});b.on=true;b.m.visible=b.line.visible=true;b.m.scale.setScalar(.01);tw(.9,k=>b.m.scale.setScalar(Math.max(.01,back(k))))}
const _bd=new T.Vector3(),_up=new T.Vector3(0,1,0);
function balloonsUpdate(dt,t){const L=balloons;for(const b of L){if(!b.on)continue;const N=b.nodes,n=N.length,seg=b.len/(n-1),a=b.anchor();
  for(let i=1;i<n;i++){const o=N[i],last=i===n-1;_bd.copy(o.p).sub(o.pp).multiplyScalar(last?.975:.94);o.pp.copy(o.p);o.p.add(_bd);if(last){o.p.y+=7.5*dt*dt;o.p.x+=(Math.sin(t*.9+b.ph)*1.1+b.dx*1.6)*dt*dt;o.p.z+=Math.cos(t*.7+b.ph*1.7)*.9*dt*dt}else o.p.y-=1.2*dt*dt}
  for(let it=0;it<5;it++){N[0].p.copy(a);for(let i=1;i<n;i++){const p=N[i-1].p,q=N[i].p;_bd.copy(q).sub(p);const d=_bd.length()||1e-4;const df=(d-seg)/d;if(i===1)q.addScaledVector(_bd,-df);else{p.addScaledVector(_bd,df*.5);q.addScaledVector(_bd,-df*.5)}}}
  for(const c of L){if(c===b||!c.on)continue;const p=N[n-1].p,q=c.nodes[c.nodes.length-1].p;_bd.copy(p).sub(q);_bd.y*=.8;const d=_bd.length()||1e-4;if(d<.56){p.addScaledVector(_bd,(.56-d)/d*.5)}}
  const tip=N[n-1].p,pr=N[n-2].p;b.m.position.copy(tip);_bd.copy(tip).sub(pr).normalize();b.m.quaternion.setFromUnitVectors(_up,_bd);
  const arr=b.line.geometry.attributes.position.array;for(let i=0;i<n;i++){arr[i*3]=N[i].p.x;arr[i*3+1]=N[i].p.y;arr[i*3+2]=N[i].p.z}b.line.geometry.attributes.position.needsUpdate=true}}
function balloonPop(b){b.on=false;b.m.visible=b.line.visible=false;confetti(b.m.position.clone().add(_bd.set(0,.3,0)),26,2.6,.6)}

/* ---------- fuegos, corazones, humo, luciérnagas ---------- */
const bursts=[],FIRE=['#ffd27a','#ff8fb0','#9fd8ff','#fff0c0','#ffb060'];
function burst(pos,n,speed,size){const p=new Float32Array(n*3),c=new Float32Array(n*3),v=[],tc=new T.Color();for(let i=0;i<n;i++){p[i*3]=pos.x;p[i*3+1]=pos.y;p[i*3+2]=pos.z;const a=Math.random()*6.2832,b=Math.acos(2*Math.random()-1),s=speed*(.45+Math.random()*.7);v.push(Math.sin(b)*Math.cos(a)*s,Math.cos(b)*s,Math.sin(b)*Math.sin(a)*s);tc.set(FIRE[i%FIRE.length]);c[i*3]=tc.r;c[i*3+1]=tc.g;c[i*3+2]=tc.b}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));const o=new T.Points(g,new T.PointsMaterial({size:size||.22,map:DOT,vertexColors:true,transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending}));o.frustumCulled=false;scene.add(o);bursts.push({o,v,life:0,max:2.1})}
const hearts=[];function heart(pos,delay){const s=new T.Sprite(new T.SpriteMaterial({map:heartTex,transparent:true,depthWrite:false,fog:false,toneMapped:false}));s.position.copy(pos);s.scale.setScalar(.001);scene.add(s);hearts.push({s,t:-(delay||0),dx:(Math.random()-.5)*.5,y0:pos.y})}
function heartsFrom(c,n){for(let i=0;i<(n||2);i++){const p=c.g.position.clone();p.y+=(c.human?1.7:1.0)*c.s;p.x+=(Math.random()-.5)*.3;heart(p,i*.22)}}
const smoke=[];function puff(pos){const m=new T.Mesh(GEO.sl,new T.MeshBasicMaterial({color:0xdddde8,transparent:true,opacity:.5,depthWrite:false}));m.position.copy(pos);m.scale.setScalar(.03);scene.add(m);smoke.push({m,t:0})}
const NFF=[110,160,210][QL],ff={home:[],tg:[],ph:[],dl:[]};const HC=new T.Vector3(0,PORT?3.75:2.9,-2.2),HS=PORT?.072:.06;
for(let i=0;i<NFF;i++){const r=rr(1.5,9),a=rnd()*6.2832;ff.home.push(Math.cos(a)*r,rr(.3,1.7),Math.sin(a)*r*.7);const t=i/NFF*6.2832,inn=i%4===3?rr(.35,.85):1;const hx=16*Math.pow(Math.sin(t),3),hy=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);ff.tg.push(HC.x+hx*HS*inn,HC.y+hy*HS*inn,HC.z+rr(-.15,.15));ff.ph.push(rnd()*20);ff.dl.push(rnd()*.55)}
const ffGeo=new T.BufferGeometry();ffGeo.setAttribute('position',new T.BufferAttribute(new Float32Array(NFF*3),3));
const ffMat=new T.PointsMaterial({size:.2,map:DOT,color:0xffd88a,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false});const fireflies=new T.Points(ffGeo,ffMat);fireflies.frustumCulled=false;scene.add(fireflies);
