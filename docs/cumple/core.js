'use strict';
/* ===== núcleo: utilidades, render, luz, cielo, suelo, hierba, pelaje ===== */
const T=THREE,$=id=>document.getElementById(id);
const QS=new URLSearchParams(location.search),TEST=QS.has('test');
let W=innerWidth,H=innerHeight;
const MOBILE=Math.min(W,H)<700,PORT=W/H<.8,KX=PORT?.66:1;
let QL=QS.has('q')?+QS.get('q'):(MOBILE?1:2);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const eo=k=>1-Math.pow(1-k,3),eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>{const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646},rr=(a,b)=>a+(b-a)*rnd();
const _cc={};function C(h){return _cc[h]||(_cc[h]=new T.Color(h).convertSRGBToLinear())}
const cc=a=>a.isColor?a:C(a),_t=new T.Color(),_t2=new T.Color();
function mx(a,b,k){_t2.copy(cc(a)).lerp(cc(b),clamp(k,0,1));return _t.copy(_t2)}
const tweens=[];function tw(dur,fn,delay,done){tweens.push({t:-(delay||0),dur,fn,done})}
function after(s,fn){tw(1e-4,()=>{},s,fn)}

/* ---------- render ---------- */
const renderer=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
let PR=Math.min(devicePixelRatio||1,MOBILE?2:1.75);
renderer.setPixelRatio(PR);renderer.setSize(W,H,false);
renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.fog=new T.Fog(0xffffff,18,110);
const camera=new T.PerspectiveCamera(42,W/H,.1,400);

/* ---------- luz compartida ---------- */
const G={uTime:{value:0},uNight:{value:0},uFogN:{value:18},uFogF:{value:110},uSunDir:{value:new T.Vector3(-.42,.36,-.83).normalize()},uSunCol:{value:new T.Color()},uSky:{value:new T.Color()},uGnd:{value:new T.Color()},uFogCol:{value:new T.Color()},uGlowPos:{value:new T.Vector3(0,3,0)},uGlowCol:{value:new T.Color(0,0,0)}};
const GLSL=`uniform float uTime,uNight,uFogN,uFogF;uniform vec3 uSunDir,uSunCol,uSky,uGnd,uFogCol,uGlowPos,uGlowCol;
vec3 shade(vec3 alb,vec3 N,vec3 wp,float wrap,float sh){float nl=max((dot(N,uSunDir)+wrap)/(1.+wrap),0.)*sh;vec3 amb=mix(uGnd,uSky,N.y*.5+.5);vec3 gd=uGlowPos-wp;float gl=max(dot(N,normalize(gd))*.6+.4,0.)/(1.+dot(gd,gd)*.03);return alb*(amb+uSunCol*nl+uGlowCol*gl);}
vec3 fogit(vec3 c,vec3 wp){return mix(c,uFogCol,smoothstep(uFogN,uFogF,distance(wp,cameraPosition)));}
float hash3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}`;
const hemi=new T.HemisphereLight(0xffffff,0xffffff,1);scene.add(hemi);
const sun=new T.DirectionalLight(0xffffff,1);sun.position.copy(G.uSunDir.value).multiplyScalar(26);
sun.castShadow=true;{const s=QL>1?2048:1536;sun.shadow.mapSize.set(s,s);const c=sun.shadow.camera;c.left=-9;c.right=9;c.top=9;c.bottom=-9;c.near=1;c.far=60;sun.shadow.bias=-.0012;sun.shadow.normalBias=.03;sun.shadow.radius=2.5}
scene.add(sun);
const fill=new T.DirectionalLight(0xffd9c4,.5);fill.position.set(2,3,8);scene.add(fill);
const glow=new T.PointLight(0xffc27a,0,30,1.6);scene.add(glow);
const LIGHT={day:{sun:new T.Color('#ffb070').convertSRGBToLinear().multiplyScalar(2.5),sky:new T.Color('#f2b6d0').convertSRGBToLinear().multiplyScalar(1.05),gnd:new T.Color('#8a9a62').convertSRGBToLinear().multiplyScalar(.75),fog:new T.Color('#f2a98e').convertSRGBToLinear()},
 night:{sun:new T.Color('#8fa4ff').convertSRGBToLinear().multiplyScalar(.5),sky:new T.Color('#6c78c8').convertSRGBToLinear().multiplyScalar(.5),gnd:new T.Color('#3a4a5e').convertSRGBToLinear().multiplyScalar(.4),fog:new T.Color('#161a44').convertSRGBToLinear()}};
let night=0;
function applyLight(){
 const d=LIGHT.day,n=LIGHT.night;G.uNight.value=night;
 G.uSunCol.value.copy(d.sun).lerp(n.sun,night);G.uSky.value.copy(d.sky).lerp(n.sky,night);G.uGnd.value.copy(d.gnd).lerp(n.gnd,night);G.uFogCol.value.copy(d.fog).lerp(n.fog,night);
 sun.color.copy(G.uSunCol.value);hemi.color.copy(G.uSky.value);hemi.groundColor.copy(G.uGnd.value);scene.fog.color.copy(G.uFogCol.value);fill.intensity=lerp(.45,.22,night);
 glow.position.copy(G.uGlowPos.value);glow.color.copy(G.uGlowCol.value);glow.intensity=1;
}

/* ---------- cielo con nubes, estrellas y luna ---------- */
const SKY={top:[new T.Color('#34358a'),new T.Color('#050818')],mid:[new T.Color('#e06a8c'),new T.Color('#151548')],hor:[new T.Color('#ffc46c'),new T.Color('#43306c')]};
const sunSky=new T.Vector3(-.3,.085,-.95).normalize();
const skyU={top:{value:SKY.top[0].clone()},mid:{value:SKY.mid[0].clone()},hor:{value:SKY.hor[0].clone()},sun:{value:sunSky},night:{value:0},time:G.uTime};
const sky=new T.Mesh(new T.SphereGeometry(300,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,toneMapped:false,uniforms:skyU,
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform vec3 top,mid,hor,sun;uniform float night,time;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.3;a*=.5;}return s;}
void main(){vec3 n=normalize(d);float h=n.y;vec3 c=mix(hor,mid,smoothstep(-.02,.2,h));c=mix(c,top,smoothstep(.14,.72,h));
 float s=max(dot(n,sun),0.);float dk=smoothstep(.9988,.9993,s)*(1.-night);c+=vec3(1.,.78,.48)*(pow(s,36.)*.45+pow(s,5.)*.2)*(1.-night);c=mix(c,vec3(1.,.95,.74),dk);
 vec3 sp=n*150.;vec3 ci=floor(sp);float sh=h2(ci.xy+ci.z*17.31);float st=step(.9972,sh)*smoothstep(.02,.25,h);st*=.55+.45*sin(time*2.5+sh*400.);c+=vec3(1.,.95,.86)*st*night;
 vec3 md=normalize(vec3(.42,.52,-.74));float m=max(dot(n,md),0.);c+=vec3(.96,.94,.86)*(smoothstep(.99905,.9993,m)+pow(m,260.)*.28)*night;
 if(h>.012){vec2 uv=n.xz/(h+.13)*1.15+vec2(time*.007,0.);float f=fbm(uv);float cl=smoothstep(.5,.8,f)*smoothstep(.015,.2,h);float lit=smoothstep(.4,.95,fbm(uv*1.7+3.));
  vec3 dc=mix(vec3(.6,.33,.52),vec3(1.,.74,.6),lit)+vec3(1.,.55,.25)*pow(s,5.)*.55;vec3 nc=vec3(.1,.11,.26)+vec3(.12,.12,.18)*lit+vec3(.3,.3,.34)*pow(m,12.);c=mix(c,mix(dc,nc,night),cl*.92);}
 gl_FragColor=vec4(c,1.);}`}));
sky.frustumCulled=false;scene.add(sky);

/* ---------- generador de mallas por piezas ---------- */
const GEO={s:new T.SphereGeometry(1,16,11),sl:new T.SphereGeometry(1,12,8),cone:new T.ConeGeometry(1,1,14,3),cyl:new T.CylinderGeometry(1,1,1,14,2),cap:new T.SphereGeometry(1,22,12,0,6.2832,0,1.85)};
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_s=new T.Vector3();
function v3(s){return typeof s==='number'?[s,s,s]:s}
function Parts(off){const L=[];off=off||[0,0,0];const api={
 add(g,p,s,r,c,fur){L.push({g,p,s:v3(s),r:r||[0,0,0],c,fur:fur||0});return api},
 geo(){const P=[],N=[],Cc=[],F=[],I=[];let base=0;
  for(const o of L){const g=(typeof o.g==='string'?GEO[o.g]:o.g).clone();_m.compose(_v.set(o.p[0],o.p[1],o.p[2]),_q.setFromEuler(_e.set(o.r[0],o.r[1],o.r[2])),_s.set(o.s[0],o.s[1],o.s[2]));g.applyMatrix4(_m);
   const p=g.attributes.position,n=g.attributes.normal;
   for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=x+off[0],ay=y+off[1],az=z+off[2];P.push(x,y,z);let nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);const l=Math.hypot(nx,ny,nz)||1;N.push(nx/l,ny/l,nz/l);
    const c=typeof o.c==='function'?o.c(ax,ay,az,nx/l,ny/l,nz/l):C(o.c);Cc.push(c.r,c.g,c.b);F.push(typeof o.fur==='function'?o.fur(ax,ay,az,nx/l,ny/l,nz/l):o.fur)}
   const ix=g.index.array;for(let i=0;i<ix.length;i++)I.push(ix[i]+base);base+=p.count;g.dispose()}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('acol',new T.Float32BufferAttribute(Cc,3));g.setAttribute('fur',new T.Float32BufferAttribute(F,1));g.setIndex(I);return g}};
 return api}

/* ---------- pelaje por capas ---------- */
const SHELLS=QL>1?20:(QL>0?14:9);const furMeshes=[];
const CASTER=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
function furMat(o){return new T.ShaderMaterial({uniforms:Object.assign({},G,{uDen:{value:o.den||70},uDroop:{value:o.droop==null?.35:o.droop},uTip:{value:o.tip||1.15},uRoot:{value:o.root||.55},uThick:{value:o.thick||.74},uWind:{value:o.wind==null?.1:o.wind}}),
 vertexShader:`attribute float fur,shell;attribute vec3 acol;uniform float uTime,uDroop,uWind;varying vec3 vB,vN,vC,vW;varying float vS,vF;
void main(){vS=shell;vF=fur;vC=acol;vB=position;vec3 p=position+normal*fur*shell;vec4 w=modelMatrix*vec4(p,1.);float k=fur*shell*shell;w.y-=k*uDroop;w.x+=sin(uTime*2.1+w.y*4.+w.z*3.)*k*uWind;w.z+=cos(uTime*1.7+w.x*3.)*k*uWind*.6;vN=normalize(mat3(modelMatrix)*normal);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:GLSL+`uniform float uDen,uTip,uRoot,uThick;varying vec3 vB,vN,vC,vW;varying float vS,vF;
float strand(vec3 q,float sh){vec3 c=floor(q);vec3 f=fract(q)-.5;float h=hash3(c);vec3 o=(vec3(hash3(c+3.1),hash3(c+7.7),hash3(c+11.3))-.5)*.42;float r=sh/(.3+.7*h);if(r>1.)return 0.;return step(length(f-o),uThick*.37*(1.-.78*r));}
void main(){vec3 q=vB*uDen;vec3 c=floor(q);float ao=1.;
 if(vS>.01){if(vF<.0008)discard;if(strand(q,vS)+strand(q.yzx*1.31+4.7,vS)+strand(q.zxy*.83+9.1,vS)<.5)discard;}
 if(vF>.0008)ao=mix(uRoot,uTip,vS);
 vec3 N=normalize(vN),V=normalize(cameraPosition-vW);vec3 alb=vC*(.86+.28*hash3(c+9.))*ao;
 vec3 col=shade(alb,N,vW,.45,1.);float rim=pow(1.-max(dot(N,V),0.),2.2);col+=vC*uSunCol*rim*(max(dot(-V,uSunDir),0.)*.9+.12)*(.25+.75*vS)*step(.0008,vF);
 gl_FragColor=vec4(fogit(col,vW),1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`})}
function addFur(parent,geo,mat,shells){const n=Math.max(4,Math.round((shells||1)*SHELLS));const ig=new T.InstancedBufferGeometry();ig.index=geo.index;for(const k in geo.attributes)ig.setAttribute(k,geo.attributes[k]);
 const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=i/(n-1);ig.setAttribute('shell',new T.InstancedBufferAttribute(a,1));ig.instanceCount=n;
 const m=new T.Mesh(ig,mat);m.frustumCulled=false;m.userData.n=n;parent.add(m);furMeshes.push(m);
 const cst=new T.Mesh(geo,CASTER);cst.castShadow=true;cst.frustumCulled=false;parent.add(cst);return m}
function setFurQuality(k){for(const m of furMeshes)m.geometry.instanceCount=Math.max(4,Math.round(m.userData.n*k))}
/* material liso (piel, ojos, objetos) */
function std(h,o){return new T.MeshStandardMaterial(Object.assign({color:C(h),roughness:.7,metalness:0},o||{}))}
function M(parent,geo,mat,p,s,r,cast){const o=new T.Mesh(typeof geo==='string'?GEO[geo]:geo,mat);o.position.set(p[0],p[1],p[2]);const sv=v3(s==null?1:s);o.scale.set(sv[0],sv[1],sv[2]);if(r)o.rotation.set(r[0],r[1],r[2]);o.castShadow=cast!==false;parent.add(o);return o}

/* ---------- suelo ---------- */
function hill(x,z){const r=Math.hypot(x,z);let k=clamp((r-10)/16,0,1);k=k*k*(3-2*k);return k*(1.5*Math.sin(x*.12+1)*Math.cos(z*.1)+1.0*Math.sin(x*.05-z*.07)+.8)}
function canvasTex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}t.anisotropy=4;return t}
{
 const tex=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#55713a';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const a=rnd();x.fillStyle=a<.33?'rgba(40,62,28,.35)':a<.66?'rgba(120,140,60,.3)':'rgba(88,70,44,.25)';const s=rr(2,9);x.beginPath();x.ellipse(rnd()*w,rnd()*h,s,s*rr(.4,1),rnd()*3,0,6.3);x.fill()}},[40,40]);
 const g=new T.PlaneGeometry(240,240,96,96);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,hill(x,z));const n=.5+.5*Math.sin(x*.31+Math.sin(z*.27)*2)*Math.cos(z*.23);const k=mx(mx('#93a85c','#6f9552',n),'#c4b869',.2+.2*Math.sin(x*.11+z*.13));c.push(k.r,k.g,k.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,map:tex}));m.receiveShadow=true;scene.add(m);
}

/* ---------- hierba ---------- */
const NP=16,pushers=[];for(let i=0;i<NP;i++)pushers.push(new T.Vector4(0,-9,0,0));
let grassMesh;
{
 const N=[24000,54000,110000][QL]*(PORT?.8:1)|0;
 const bp=[-1,0,0, 1,0,0, -.8,.34,0, .8,.34,0, -.5,.68,0, .5,.68,0, 0,1,0],bi=[0,1,2, 1,3,2, 2,3,4, 3,5,4, 4,5,6];
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(bp,3));g.setIndex(bi);
 const ip=new Float32Array(N*3),ia=new Float32Array(N*4);let n=0;
 while(n<N){const r=Math.pow(rnd(),.62)*34,a=rnd()*6.2832;const x=Math.cos(a)*r,z=Math.sin(a)*r*.95+2.5;if(Math.abs(x)<.5&&Math.abs(z)<.5)continue;if(z>13)continue;
  const rc=Math.hypot(x,z);const lawn=sst(2.6,5.2,rc);const patch=.75+.5*Math.sin(x*.9+Math.sin(z*.7)*2)*Math.cos(z*.8);
  ip[n*3]=x;ip[n*3+1]=hill(x,z);ip[n*3+2]=z;ia[n*4]=rnd()*6.2832;ia[n*4+1]=rr(.16,.3)*lerp(.62,1.55,lawn)*patch*(1+sst(18,34,r)*.8);ia[n*4+2]=rr(.012,.022)*(1+sst(10,34,r)*1.6);ia[n*4+3]=rnd();n++}
 g.setAttribute('iPos',new T.InstancedBufferAttribute(ip,3));g.setAttribute('iParm',new T.InstancedBufferAttribute(ia,4));g.instanceCount=N;
 const u=T.UniformsUtils.merge([T.UniformsLib.lights]);Object.assign(u,G,{uPush:{value:pushers}});
 const mat=new T.ShaderMaterial({lights:true,side:T.DoubleSide,uniforms:u,defines:{NP},
 vertexShader:`#include <common>
#include <shadowmap_pars_vertex>
attribute vec3 iPos;attribute vec4 iParm;uniform float uTime;uniform vec4 uPush[NP];varying float vT,vH,vO;varying vec3 vW;
void main(){float t=position.y;float a=iParm.x;vec2 dir=vec2(cos(a),sin(a));float h=iParm.y;vec3 b=iPos;
 float wv=sin(uTime*1.5+b.x*.55+b.z*.38)+.5*sin(uTime*2.6+b.x*1.25-b.z*.85);
 vec2 bend=vec2(.075,.03)*wv+vec2(cos(a*7.),sin(a*5.))*.11;float fl=0.;
 for(int i=0;i<NP;i++){vec3 d3=b-uPush[i].xyz;float d=length(d3.xz);float k=smoothstep(uPush[i].w,uPush[i].w*.25,d)*smoothstep(.7,.0,uPush[i].y);bend+=normalize(d3.xz+vec2(1e-4))*k*.42;fl+=k;}
 fl=min(fl,1.);vec3 p=b;p.xz+=dir*position.x*iParm.z;p.y+=t*h*(1.-.55*fl);p.xz+=bend*t*t*h*2.2;
 vT=t;vH=iParm.w;vO=1.-.5*fl;vW=p;vec4 worldPosition=vec4(b.x,b.y+h*.5,b.z,1.);vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
 vec4 mvPosition=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
 #include <shadowmap_vertex>
}`,
 fragmentShader:`#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
`+GLSL+`varying float vT,vH,vO;varying vec3 vW;
void main(){float sh=getShadowMask();vec3 root=vec3(.035,.085,.022),tipA=vec3(.36,.5,.1),tipB=vec3(.56,.52,.14);vec3 alb=mix(root,mix(tipA,tipB,vH),vT*vT*.75+vT*.25)*vO;
 vec3 V=normalize(cameraPosition-vW);vec3 col=shade(alb,vec3(0.,1.,0.),vW,.6,sh*.85+.15);
 float tr=pow(max(dot(-V,uSunDir),0.),3.)*vT*(1.-uNight);col+=alb*uSunCol*tr*1.0*(sh*.8+.2);
 gl_FragColor=vec4(fogit(col,vW),1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`});
 grassMesh=new T.Mesh(g,mat);grassMesh.frustumCulled=false;grassMesh.receiveShadow=true;scene.add(grassMesh);
}

/* flores */
{
 const mk=(n,geo,m,fn)=>{const im=new T.InstancedMesh(geo,m,n),d=new T.Object3D();for(let i=0;i<n;i++){fn(d,i);d.updateMatrix();im.setMatrixAt(i,d.matrix)}scene.add(im);return im};
 const pet=new T.SphereGeometry(1,8,5);const NF=[180,300,460][QL];const spots=[];for(let i=0;i<NF;i++){const r=Math.sqrt(rnd())*15+1.3,a=rnd()*6.2832;spots.push([Math.cos(a)*r,Math.sin(a)*r*.85+1.5,rr(.2,.36),rnd()])}
 /* margaritas: 6 pétalos + botón */
 const PN=6;const pm=mk(NF*PN,pet,new T.MeshLambertMaterial({color:0xffffff}),(d,i)=>{const s=spots[i/PN|0],k=i%PN,a=k/PN*6.2832+s[3]*5;const sc=.8+s[3]*.5;d.position.set(s[0]+Math.cos(a)*.045*sc,hill(s[0],s[1])+s[2],s[1]+Math.sin(a)*.045*sc);d.rotation.set(0,-a,0);d.scale.set(.042*sc,.008,.02*sc)});
 const pal=['#ffffff','#ffffff','#ffd3e2','#ff5a4a','#fff0b0','#e6d0ff'];for(let i=0;i<NF*PN;i++)pm.setColorAt(i,C(pal[(spots[i/PN|0][3]*pal.length)|0]));
 mk(NF,pet,new T.MeshLambertMaterial({color:C('#ffc93a')}),(d,i)=>{const s=spots[i];d.position.set(s[0],hill(s[0],s[1])+s[2]+.006,s[1]);d.rotation.set(0,0,0);d.scale.set(.026,.016,.026)});
 const st=new T.CylinderGeometry(.004,.005,1,4);st.translate(0,.5,0);mk(NF,st,new T.MeshLambertMaterial({color:C('#5c8a3a')}),(d,i)=>{const s=spots[i];d.position.set(s[0],hill(s[0],s[1]),s[1]);d.rotation.set(0,0,0);d.scale.set(1,s[2],1)});
}

/* ---------- árboles con copa mullida ---------- */
const leafMat=furMat({den:11,droop:.05,tip:1.35,root:.38,thick:.8,wind:.22});
const barkMat=std('#6a4a3a',{roughness:.95});const trees=[];
function tree(x,z,s,o){o=o||{};const g=new T.Group();
 M(g,new T.CylinderGeometry(.1,.2,1.9,9),barkMat,[0,.95,0],1);M(g,new T.CylinderGeometry(.05,.09,.9,7),barkMat,[.3,1.6,0],1,[0,0,-.8]);M(g,new T.CylinderGeometry(.05,.09,.8,7),barkMat,[-.28,1.5,.1],1,[.2,0,.8]);
 const A=o.a||'#4f8a48',B=o.b||'#8fb856',cf=(x,y,z)=>mx(A,B,sst(1.3,3.3,y)+.18*Math.sin(x*9+z*7));const P=Parts();
 [[0,2.25,0,1.0],[-.62,1.85,.18,.74],[.64,1.92,-.12,.78],[.08,2.95,.05,.66],[.1,1.9,.55,.6],[-.15,2.0,-.55,.62]].forEach(b=>P.add('s',[b[0],b[1],b[2]],[b[3],b[3]*.86,b[3]],[rnd(),rnd(),rnd()],cf,.3));
 addFur(g,P.geo(),leafMat,.75);
 if(o.fruit){const fm=std('#e0312e',{roughness:.45}),fo=std('#f2952c',{roughness:.45});for(let i=0;i<34;i++){const a=rnd()*6.2832,e=rr(-.4,1.2),R=rr(.95,1.25);M(g,'sl',i%3?fm:fo,[Math.cos(a)*Math.cos(e)*R*.95,2.2+Math.sin(e)*R*.85,Math.sin(a)*Math.cos(e)*R*.95],.07)}}
 g.position.set(x,hill(x,z),z);g.scale.setScalar(s);g.rotation.y=rnd()*6;scene.add(g);trees.push(g);return g}
