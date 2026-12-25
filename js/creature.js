/* どうぶつの体づくり
   だ円をなめらかにつないだ形から1枚の肌をつくり、その上に毛の層を何枚も重ねる。
   向きは +z が前、+x が左。骨の名前の末尾 L/R は左右。 */
'use strict';
const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const hex=h=>{const c=new THREE.Color(h).convertSRGBToLinear();return[c.r,c.g,c.b]};
const mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const dist3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
function hash(x,y,z){const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
function noise3(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);x-=i;y-=j;z-=k;const f=t=>t*t*(3-2*t),u=f(x),v=f(y),w=f(z),h=(a,b,c)=>hash(i+a,j+b,k+c);
  return lerp(lerp(lerp(h(0,0,0),h(1,0,0),u),lerp(h(0,1,0),h(1,1,0),u),v),lerp(lerp(h(0,0,1),h(1,0,1),u),lerp(h(0,1,1),h(1,1,1),u),v),w)}

/* ───── 形の部品 ───── E=だ円  C=先細りの棒。m=1 で左右対称にふやす */
const E=(b,p,r,e,k=.06,m=0,o)=>({t:0,b,p,r,e:e||[0,0,0],k,m,...o});
const C=(b,a,c,ra,rb,k=.05,m=0)=>({t:1,b,a,c,ra,rb,k,m});
const flip=s=>s.replace(/L$/,'R');
function expand(list){const out=[];for(const q of list){out.push(q);if(q.m){const w={...q,b:flip(q.b)};if(q.t)w.a=[-q.a[0],q.a[1],q.a[2]],w.c=[-q.c[0],q.c[1],q.c[2]];else w.p=[-q.p[0],q.p[1],q.p[2]],w.e=[q.e[0],-q.e[1],-q.e[2]];out.push(w)}}
  for(const q of out)if(!q.t)q.M=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...q.e)).elements;return out}
function dPrim(q,x,y,z){
  if(q.t){const a=q.a,bx=q.c[0]-a[0],by=q.c[1]-a[1],bz=q.c[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],h=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return Math.hypot(px-h*bx,py-h*by,pz-h*bz)-lerp(q.ra,q.rb,h)}
  x-=q.p[0];y-=q.p[1];z-=q.p[2];const m=q.M,r=q.r,a=(m[0]*x+m[1]*y+m[2]*z)/r[0],b=(m[4]*x+m[5]*y+m[6]*z)/r[1],c=(m[8]*x+m[9]*y+m[10]*z)/r[2],k=Math.sqrt(a*a+b*b+c*c);
  if(k<1e-6)return -Math.min(r[0],r[1],r[2]);const u=a/r[0],v=b/r[1],w=c/r[2];return k*(k-1)/Math.sqrt(u*u+v*v+w*w)}
function field(prims){const add=prims.filter(q=>!q.sub),sub=prims.filter(q=>q.sub);
  return(x,y,z)=>{let d=1e3;for(const q of add){const e=dPrim(q,x,y,z),h=Math.max(q.k-Math.abs(d-e),0)/q.k;d=Math.min(d,e)-h*h*q.k*.25}
    for(const q of sub){const e=-dPrim(q,x,y,z),h=Math.max(q.k-Math.abs(d-e),0)/q.k;d=Math.max(d,e)+h*h*q.k*.25}return d}}

/* ───── 形から網目へ（サーフェスネット法）───── */
function skinMesh(spec){
  const prims=expand(spec.prims),f=field(prims),s=spec.cell||.02,lo=[9,9,9],hi=[-9,-9,-9];
  for(const q of prims){if(q.sub)continue;const pts=q.t?[[q.a,q.ra],[q.c,q.rb]]:[[q.p,Math.max(...q.r)]];for(const[p,r]of pts)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]-r-s*2);hi[i]=Math.max(hi[i],p[i]+r+s*2)}}
  const N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[nx,ny,nz]=N,g=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)g[id(i,j,k)]=f(lo[0]+i*s,lo[1]+j*s,lo[2]+k*s);
  const vid=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],c=new Float32Array(8);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    let m=0;for(let q=0;q<8;q++){c[q]=g[id(i+(q&1),j+(q>>1&1),k+(q>>2))];if(c[q]<0)m|=1<<q}
    if(m===0||m===255)continue;let x=0,y=0,z=0,n=0;
    for(const[a,b]of ed)if((c[a]<0)!==(c[b]<0)){const t=c[a]/(c[a]-c[b]);x+=lerp(a&1,b&1,t);y+=lerp(a>>1&1,b>>1&1,t);z+=lerp(a>>2,b>>2,t);n++}
    vid[id(i,j,k)]=pos.length/3;pos.push(lo[0]+(i+x/n)*s,lo[1]+(j+y/n)*s,lo[2]+(k+z/n)*s)}
  const quad=(a,b,c,d,fl)=>fl?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d);
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=g[id(i,j,k)]<0;
    if(o!==(g[id(i+1,j,k)]<0))quad(vid[id(i,j-1,k-1)],vid[id(i,j,k-1)],vid[id(i,j,k)],vid[id(i,j-1,k)],!o);
    if(o!==(g[id(i,j+1,k)]<0))quad(vid[id(i-1,j,k-1)],vid[id(i-1,j,k)],vid[id(i,j,k)],vid[id(i,j,k-1)],!o);
    if(o!==(g[id(i,j,k+1)]<0))quad(vid[id(i-1,j-1,k)],vid[id(i,j-1,k)],vid[id(i,j,k)],vid[id(i-1,j,k)],!o)}
  // 頂点ごとの向き・骨の重み・色・毛の長さ
  const nV=pos.length/3,bn=Object.keys(spec.bones),P=new Float32Array(pos),No=new Float32Array(nV*3),Co=new Float32Array(nV*3),Fu=new Float32Array(nV),Cb=new Float32Array(nV*3),SI=new Uint16Array(nV*4),SW=new Float32Array(nV*4),e=s*.6,sharp=spec.sharp||34;
  for(let v=0;v<nV;v++){const x=P[v*3],y=P[v*3+1],z=P[v*3+2];
    let a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;No.set([a,b,c],v*3);
    const D={};let mn=1e3,sd=1e3;for(const q of prims){const d=dPrim(q,x,y,z);if(q.sub)sd=Math.min(sd,Math.abs(d));else{D[q.b]=Math.min(D[q.b]??1e3,d);mn=Math.min(mn,d)}}
    let w=bn.map((n,i)=>[i,D[n]===undefined?0:Math.exp(-(D[n]-mn)*sharp)]).sort((p,q)=>q[1]-p[1]).slice(0,4),t=0;w.forEach(q=>t+=q[1]);const W={};
    w.forEach(([i,q],n)=>{SI[v*4+n]=i;SW[v*4+n]=q/t;W[bn[i]]=q/t});
    const I={w:W,sub:sd,n:[a,b,c],W:n=>(W[n]||0)},p=[x,y,z];
    Co.set(spec.col(p,I),v*3);Fu[v]=spec.fur(p,I);
    let cb=(spec.comb&&spec.comb(p,I))||[0,-.7,-1];const dt=cb[0]*a+cb[1]*b+cb[2]*c;cb=[cb[0]-a*dt,cb[1]-b*dt,cb[2]-c*dt];l=Math.hypot(...cb);l=l>1?1/l:1;Cb.set(cb.map(q=>q*l),v*3)}
  const G=new THREE.BufferGeometry(),A=(n,a,k)=>G.setAttribute(n,new THREE.BufferAttribute(a,k));
  A('position',P,3);A('normal',No,3);A('color',Co,3);A('fur',Fu,1);A('comb',Cb,3);A('skinIndex',SI,4);A('skinWeight',SW,4);G.setIndex(idx);G.computeBoundingSphere();G.boundingSphere.radius*=1.5;
  G.userData={f,bn};return G}

/* ───── 毛 ───── */
const FUR={t:{value:0},rim:{value:.25},q:1};
const SHELL=new THREE.InstancedBufferAttribute(new Float32Array(48).map((_,i)=>i),1);
function furPatch(sh){Object.assign(sh.uniforms,this.userData.u);
  sh.vertexShader='attribute float shell;attribute float fur;attribute vec3 comb;uniform float uN,uLen,uT,uLay;varying vec3 vR;varying float vH,vF;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vH=(shell+1.)/uN;vF=fur;vR=position;float bz=sin(uT*1.7+position.x*5.+position.y*4.)*.10*vH*vH;
    transformed+=(normal*vH*(1.-.25*vH)+comb*vH*vH*uLay+vec3(bz,0.,bz*.6))*fur*uLen;`);
  sh.fragmentShader='uniform float uD,uRim,uThick;varying vec3 vR;varying float vH,vF;\nvec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}\n'+sh.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
    vec3 q=vR*uD,cl=floor(q+vec3(217.)),rn=h33(cl),fq=fract(q+vec3(217.))-.5-(rn-.5)*.45;
    float fw=length(fwidth(q)),ln=.5+.5*rn.x,t=vH/ln,rd=uThick*(1.-.72*t*t);
    float a=1.-smoothstep(rd*.45,rd,length(fq));a*=step(t,1.);
    a=mix(a,.75*(1.-vH*.85),smoothstep(.7,1.9,fw));
    if(vF<.02||a<.09)discard;
    float cp=h33(floor(vR*uD*.16+vec3(91.))).x;
    diffuseColor.a=a*(1.-.45*vH);
    diffuseColor.rgb*=mix(.6,1.16,vH)*(.88+.2*rn.y+.07*cp);`)
  .replace('#include <tonemapping_fragment>',`float nv=1.-abs(dot(normal,normalize(vViewPosition)));gl_FragColor.rgb+=diffuseColor.rgb*pow(nv,2.4)*uRim*(.4+vH);
#include <tonemapping_fragment>`)}
function furMat(o){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,skinning:o.skin!==false,transparent:true});
  m.userData.u={uN:{value:20},uLen:{value:o.len},uLay:{value:o.lay??.7},uD:{value:o.den},uThick:{value:o.thick||.62},uT:FUR.t,uRim:FUR.rim};m.onBeforeCompile=furPatch;return m}
function shellGeo(G){const S=new THREE.InstancedBufferGeometry();S.index=G.index;for(const n in G.attributes)S.setAttribute(n,G.attributes[n]);S.setAttribute('shell',SHELL);S.instanceCount=20;S.boundingSphere=G.boundingSphere;return S}

/* ───── 目・鼻・ひげ ───── */
let ENV=null;
function eyeTex(iris,pupil){const c=document.createElement('canvas');c.width=4;c.height=128;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,128),p=pupil;
  l.addColorStop(0,'#050304');l.addColorStop(p,'#050304');l.addColorStop(p+.025,iris[0]);l.addColorStop(p+.13,iris[1]);l.addColorStop(p+.16,iris[2]||'#120a08');l.addColorStop(1,iris[2]||'#120a08');g.fillStyle=l;g.fillRect(0,0,4,128);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const eyeCache={},BALL=new THREE.SphereGeometry(1,28,20),EYEG=new THREE.SphereGeometry(1,28,24).rotateX(Math.PI/2),HI=new THREE.MeshBasicMaterial({color:0xffffff});
function mkEye(r,iris,pupil=.3){iris=iris||['#3a2015','#22120c','#0b0605'];const k=iris.join()+pupil,m=eyeCache[k]||(eyeCache[k]=new THREE.MeshStandardMaterial({map:eyeTex(iris,pupil),roughness:.06,metalness:0,envMap:ENV,envMapIntensity:1.1}));
  const g=new THREE.Group(),e=new THREE.Mesh(EYEG,m);e.scale.setScalar(r);g.add(e);
  for(const[x,y,s]of[[.3,.42,.2],[-.3,-.22,.09],[.02,.6,.07]]){const h=new THREE.Mesh(BALL,HI),z=Math.sqrt(Math.max(0,1-x*x-y*y));h.position.set(x*r*.97,y*r*.97,z*r*.97);h.scale.set(r*s,r*s*1.15,r*.06);h.lookAt(x*9,y*9,z*9);g.add(h)}return g}
const stdMats={};const std=(c,r=.6,o)=>{const k=c+r+JSON.stringify(o||0);return stdMats[k]||(stdMats[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:r,...o}))};
function tube(pts,r,m){return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V3(...p))),12,r,6),m)}

/* ───── 1ぴきを組み立てる ───── */
const geoCache={};
class Creature{
  constructor(spec){this.spec=spec;const G=geoCache[spec.key]||(geoCache[spec.key]=skinMesh(spec)),f=G.userData.f;
    this.g=new THREE.Group();this.in=new THREE.Group();this.g.add(this.in);this.b={};const list=[];
    for(const n in spec.bones){const[par,at]=spec.bones[n],o=new THREE.Bone();o.name=n;const pp=par?spec.bones[par][1]:[0,0,0];o.position.set(at[0]-pp[0],at[1]-pp[1],at[2]-pp[2]);o.userData.o=o.position.clone();(par?this.b[par]:this.in).add(o);this.b[n]=o;list.push(o)}
    this.in.updateMatrixWorld(true);const sk=new THREE.Skeleton(list);
    const base=new THREE.SkinnedMesh(G,Creature.base||(Creature.base=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,skinning:true})));base.castShadow=true;base.receiveShadow=true;
    this.mat=furMat(spec);this.sg=shellGeo(G);const sh=new THREE.SkinnedMesh(this.sg,this.mat);sh.receiveShadow=true;sh.renderOrder=2;
    for(const m of[base,sh]){this.in.add(m);m.bind(sk,new THREE.Matrix4())}
    this.eyes=[];const on=(b,o,p)=>{const a=spec.bones[b][1];o.position.set(p[0]-a[0],p[1]-a[1],p[2]-a[2]);this.b[b].add(o);return o};this.on=on;
    const cast=(o,d)=>{const l=Math.hypot(...d);d=d.map(v=>v/l);let t=0;for(let i=0;i<60;i++){const v=f(o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t);t+=Math.max(-v,.002)*.8;if(v>-.0015)break}return o.map((v,i)=>v+d[i]*t)};this.cast=cast;
    const y=spec.eye;if(y)for(const s of[1,-1]){const d=[y.d[0]*s,y.d[1],y.d[2]],p=cast(y.o,d),l=Math.hypot(...d),e=mkEye(y.r,y.iris,y.pupil);on('head',e,p.map((v,i)=>v-d[i]/l*y.r*(y.in??.45)));const fz=y.fwd??.35;e.lookAt?.(0,0,0);e.quaternion.setFromUnitVectors(V3(0,0,1),V3(d[0]/l*(1-fz),d[1]/l*(1-fz)*.5,d[2]/l*(1-fz)+fz).normalize());e.userData.s=[1,y.tall||1.08,1];e.scale.set(...e.userData.s);this.eyes.push(e)}
    const n=spec.nose;if(n){const p=cast(n.o,n.d),m=new THREE.Mesh(BALL,std(n.c,.42));m.scale.set(...n.r);on('head',m,p);this.nose=m;m.userData.y=n.r[1];
      if(n.mouth){const k=n.mouth,c=std(n.mc||'#8d5a50',.8),q=(x,y)=>{const u=cast(n.o,[x,n.d[1]*1+y,n.d[2]]);return[u[0],u[1],u[2]+.004]};
        on('head',tube([q(0,-.12*k),q(0,-.32*k)],.0035,c),[0,0,0]);
        for(const s of[1,-1])on('head',tube([q(0,-.32*k),q(.1*k*s,-.42*k),q(.24*k*s,-.38*k)],.0032,c),[0,0,0]);
        }
      if(n.wh){const a=[],hp=spec.bones.head[1];for(const s of[1,-1])for(let i=0;i<6;i++){const st=[p[0]+s*n.wh*.22,p[1]-.02-(i%3)*.014,p[2]-.03],an=(i-2.5)*.14;let pr=st;for(let j=1;j<=4;j++){const t=j/4*n.wh,nx=[st[0]+s*t*Math.cos(an)*.95,st[1]+Math.sin(an)*t-.12*t*t/n.wh,st[2]-t*.2];a.push(...pr,...nx);pr=nx}}
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));on('head',new THREE.LineSegments(g,Creature.wh||(Creature.wh=new THREE.LineBasicMaterial({color:0xfff6ea,transparent:true,opacity:.5}))),[0,0,0])}}
    spec.extra&&spec.extra(this,on);
    this.g.traverse(o=>{if(o.isMesh&&o!==sh&&!o.material.isMeshBasicMaterial)o.castShadow=true});
    this.g.scale.setScalar(spec.scale||1);this.T=Math.random()*9;this.ph=0;this.sp=0;this.act='idle';this.at=0;this.blinkT=2+Math.random()*3;this.look=0;this.lookY=0;this.st={};this.shells=20}
  lod(d){const n=Math.max(5,Math.round((d<4.5?26:d<9?18:d<16?11:7)*FUR.q));if(n!==this.shells){this.shells=n;this.sg.instanceCount=n;this.mat.userData.u.uN.value=n}}
  do(a,t=0){if(this.act!==a||t){this.act=a;this.at=0;this.dur=t}}
  /* 動き。目標の形へなめらかに近づける */
  update(dt,speed=0){this.T+=dt;this.at+=dt;if(this.dur&&this.at>this.dur){this.act='idle';this.dur=0}
    this.sp+=(speed-this.sp)*Math.min(1,dt*9);const B=this.b,S=this.spec,T=this.T,at=this.at,mv=clamp(this.sp/1.2),P={by:0,bz:0,br:0,bx:0,bw:0,hx:0,hy:this.look,hz:0,hh:0,ex:0,ez:0,fl:0,fr:0,hl:0,hr:0,ft:0,bt:0,fz:0,ty:0,wing:0,up:0,spin:0,eye:1,tx:0};
    this.ph+=dt*this.sp*(S.stride||3.2)/(S.scale||1)*.8;const ph=this.ph*Math.PI,br=Math.sin(T*2.6);P.by+=br*.004;P.hx+=Math.sin(T*.9)*.03+this.lookY;P.ez+=Math.sin(T*.7)*.02;
    const g=S.gait;
    if(mv>.02){if(g==='hop'){const u=Math.sin(ph),h=Math.max(0,u);P.by+=h*.2*mv;P.br+=(-Math.cos(ph)*.24)*mv;P.fl=P.fr=(Math.cos(ph)*.95)*mv;P.hl=P.hr=(-Math.cos(ph-.3)*.85)*mv;P.hx+=Math.cos(ph)*.16*mv;P.ex+=(-.3-Math.cos(ph-.7)*.3)*mv}
      else if(g==='waddle'){P.bw=Math.sin(ph)*.13*mv;P.hl=Math.sin(ph)*.6*mv;P.hr=-P.hl;P.by+=Math.abs(Math.cos(ph))*.015*mv;P.wing+=.12*mv}
      else{const s=Math.sin(ph)*.55*mv;P.fl=s;P.fr=-s;P.hl=-s;P.hr=s;P.by+=Math.abs(Math.cos(ph))*.018*mv;P.hx+=Math.sin(ph*2)*.03*mv;P.ty+=Math.sin(ph)*.2*mv;
        /* 犬と猫は 速くなると かけ足。前足どうし、うしろ足どうしで けって とぶ */
        const G=S.quad?smooth(1.5,2.3,this.sp):0;if(G){const u=ph*.8,c1=Math.cos(u);P.fl=lerp(P.fl,c1*.85,G);P.fr=lerp(P.fr,Math.cos(u-.35)*.85,G);P.hl=lerp(P.hl,-Math.cos(u-.5)*.85,G);P.hr=lerp(P.hr,-Math.cos(u-.8)*.85,G);P.br+=-Math.sin(u)*.13*G;P.by+=Math.max(0,Math.sin(u+.6))*.075*G;P.hx+=Math.sin(u)*.1*G}}}
    if(this.low){P.by-=S.quad.L*.34;P.ft=P.bt=S.quad.L*.34;P.hh-=.05}
    let a=mv>.35&&!['binky','spin','pounce'].includes(this.act)?'':this.act;const K=smooth(0,.35,at);if(S.quad&&a&&quadPose(this,P,a,K,T))a='';
    if(a==='loaf'||a==='sleep'){P.by-=(S.loaf??.06)*K;P.ft=(S.loaf??.06)*1.25*K;P.bt=(S.loaf??.06)*.95*K;P.fz=S.gait==='hop'?-.05*K:0;P.hh-=.05*K;P.ex-=.35*K;if(a==='sleep'){P.eye=.07;P.hx+=.16*K;P.hh-=.05*K;P.by+=Math.sin(T*1.5)*.006;P.hz+=.05}}
    if(a==='stand'){P.br-=1.02*K;P.by+=.1*K;P.hx+=.95*K;P.fl=P.fr=.75*K+Math.sin(T*1.3)*.05;P.hl=P.hr=1.0*K;P.bz-=.02*K;P.hy+=Math.sin(T*.8)*.35*K}
    if(a==='groom'){P.br-=.8*K;P.by+=.08*K;P.hl=P.hr=.8*K;P.hx+=1.05*K+Math.sin(T*9)*.08;P.fl=-1.0*K+Math.sin(T*9)*.28;P.fr=-1.0*K-Math.sin(T*9)*.28;P.eye=.35}
    if(a==='flop'){P.bw=1.3*K;P.by-=(S.flop??.1)*K;P.hy+=.2;P.eye=.1;P.hl=P.hr=-.5*K;P.fl=P.fr=-.4*K}
    if(a==='eat'){P.hx+=(.42+Math.sin(T*13)*.035)*K;P.hh-=.07*K;P.br+=.08*K}
    if(a==='sniff'){P.hx+=(.12+Math.sin(T*8)*.06)*K;P.hy+=Math.sin(T*2)*.18}
    if(a==='dig'){const s=Math.sin(T*24);P.br+=.28*K;P.fl=s*.8;P.fr=-s*.8;P.hx+=.35*K;P.by+=Math.abs(s)*.01}
    if(a==='stomp'){const c=at%.62;P.br+=.08;P.hl=P.hr=c<.3?-.55*smooth(0,.26,c):-.55*(1-smooth(.3,.36,c));P.by+=c<.3?.03:0;P.ex-=.45;P.eye=.72}
    if(a==='binky'){const u=clamp(at/.75),s=Math.sin(u*Math.PI);P.up=s*.62;P.spin=Math.sin(u*Math.PI*2)*.7;P.bw=Math.sin(u*Math.PI*2)*.55;P.hl=P.hr=-s*1.1;P.fl=P.fr=s*.7;P.hy-=Math.sin(u*Math.PI*2)*.5;P.ex-=s*.7;if(at>1.5&&this.dur>1.6)this.at=0}
    if(a==='spin'){P.spin=smooth(0,1,at/.9)*Math.PI*2;P.by+=Math.abs(Math.sin(at*10))*.07}
    if(a==='happy'){P.by+=Math.abs(Math.sin(T*7))*.06;P.hz+=Math.sin(T*3.5)*.13;P.wing+=.5+Math.sin(T*16)*.35;P.eye=.2;P.ty+=Math.sin(T*14)*.4}
    if(a==='talk'){P.hx+=Math.sin(T*6)*.035;P.hz+=Math.sin(T*2.3)*.06}
    if(a==='sad'){P.hx+=.3*K;P.hh-=.05*K;P.ex-=.5*K;P.ez-=.12;P.eye=.72}
    if(a==='nuzzle'){P.hh-=.02;P.hx+=.15+Math.sin(T*4)*.08;P.hz+=.2*K;P.eye=.16;P.bz+=.03*K}
    if(a==='flap'){P.wing+=1+Math.sin(T*15)*.6;P.by+=.02}
    if(a==='bow'){const s=Math.sin(clamp(at/1.8)*Math.PI);P.hx+=.85*s;P.br+=.16*s}
    if(a==='pet'){P.hh-=.035*K;P.hx+=.08*K;P.ex-=.55*K;P.eye=.1;P.by-=.03*K}
    this.blinkT-=dt;if(this.blinkT<0)this.blinkT=2.2+Math.random()*4;if(this.blinkT<.13&&P.eye>.5)P.eye=.08;
    const s=this.st,k=1-Math.exp(-dt*13),k2=1-Math.exp(-dt*30);for(const n in P){const q=n==='eye'||n==='spin'||n==='up'||n==='fl'||n==='fr'||n==='hl'||n==='hr'?k2:k;s[n]=s[n]===undefined?P[n]:s[n]+(P[n]-s[n])*q}
    if(a!=='spin'&&Math.abs(s.spin)>3)s.spin=0;
    this.in.position.y=s.up;this.in.rotation.y=s.spin;
    const o=n=>B[n].userData.o;B.body.position.set(0,o('body').y+s.by,o('body').z+s.bz);B.body.rotation.set(s.br,0,s.bw);
    B.head.position.set(0,o('head').y+s.hh,o('head').z);B.head.rotation.set(s.hx,s.hy,s.hz,'YXZ');
    const lg=(n,r,u,z=0)=>{if(B[n]){B[n].rotation.x=r;B[n].position.y=o(n).y+u;B[n].position.z=o(n).z+z}};lg('legFL',s.fl,s.ft,s.fz);lg('legFR',s.fr,s.ft,s.fz);lg('legBL',s.hl,s.bt);lg('legBR',s.hr,s.bt);
    if(B.earL){const tw=Math.sin(T*1.1)>.96?Math.sin(T*30)*.12:0;B.earL.rotation.set(s.ex+tw,0,s.ez);B.earR.rotation.set(s.ex*.92,0,-s.ez)}
    if(B.tail)B.tail.rotation.set(Math.sin(T*1.6)*.04+s.tx,s.ty+Math.sin(T*1.2)*(S.wag||.03)+(this.wagK?Math.sin(T*15)*.5*this.wagK:0),0);
    if(B.wingL){B.wingL.rotation.z=s.wing;B.wingR.rotation.z=-s.wing}
    for(const e of this.eyes){const c=e.userData.s;e.scale.set(c[0],c[1]*Math.max(.07,s.eye),c[2]*lerp(.86,1,s.eye))}
    if(this.nose)this.nose.scale.y=this.nose.userData.y*(1+Math.sin(T*(S.sniff||13))*.09);if(this.tama)this.tama.step(dt)}
}
