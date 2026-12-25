/* うさぎの種類と、旅で出会うどうぶつたちの体 */
'use strict';
const BREEDS={
  mix:{n:'ミックス',el:1,ew:1,hd:1,f:0},
  nether:{n:'ネザーランドドワーフ',el:.62,ew:1,hd:1.1,f:0,sz:.9},
  holland:{n:'ホーランドロップ',lop:1,el:1,ew:1.1,hd:1.07,f:.15,sz:.94},
  lion:{n:'ライオンヘッド',el:.74,ew:1,hd:1,f:.1,mane:1,sz:.93},
  angora:{n:'アンゴラ',el:.85,ew:1.1,hd:1,f:.9},
  giant:{n:'フレミッシュジャイアント',el:1.2,ew:1.1,hd:.95,f:0,sz:1.16}};
const COATS={cream:{n:'クリーム',c:'#cf9f6c',u:'#f7e9d6'},orange:{n:'オレンジ',c:'#bf7a42',u:'#f2d8b8'},white:{n:'しろ',c:'#f4efe9',u:'#ffffff'},brown:{n:'ちゃいろ',c:'#7d5233',u:'#d3b08c'},gray:{n:'グレー',c:'#8d8b8e',u:'#dcd9d8'},choco:{n:'チョコ',c:'#4a2c20',u:'#8a5f48'},black:{n:'くろ',c:'#26211f',u:'#5d514b'}};
const PATS={solid:'しぜん',dutch:'ダッチ',spot:'ぶち',point:'ポイント',belly:'くつした'},FURS=['すっきり','ふわふわ','もこもこ'],AGES=['こうさぎ','おとな'];
const PINK=hex('#e9a79b'),WHITE=hex('#fffdf9');

function bunny(L){
  const b=BREEDS[L.breed]||BREEDS.mix,co=COATS[L.coat]||COATS.cream,a=L.age?1:0,A=(x,y)=>lerp(x,y,a),hs=A(1.1,.95)*b.hd,H=[0,A(.535,.655),A(.2,.31)],h=(x,y,z)=>[H[0]+hs*x,H[1]+hs*y,H[2]+hs*z],R=(...r)=>r.map(v=>v*hs);
  const by=A(.265,.315),bz=A(-.13,-.17),len=A(.23,.355)*b.el,ew=A(.06,.066)*b.ew,fluff=[.72,1,1.5][L.fur??1]+b.f*.9;
  const e0=h(.062,.15,-.06),tilt=A(.3,.2),back=A(-.22,-.3),dir=[Math.sin(tilt),Math.cos(tilt)*Math.cos(back),Math.sin(back)],at=(t,o=0)=>[e0[0]+dir[0]*len*t,e0[1]+dir[1]*len*t,e0[2]+dir[2]*len*t+o],er=[back,0,-tilt];
  const ears=b.lop?[E('head',h(.09,.14,-.05),R(.07,.055,.07),0,.05,1),E('earL',h(.165,.045,-.035),[.04,.13*hs,.066*b.ew],[0,0,.3],.05,1),E('earL',h(.2,-.095,-.02),[.036,.135*hs,.078*b.ew],[0,0,.06],.05,1)]
    :[E('earL',at(.47),[ew,len*.6,.03],er,.045,1),E('earL',at(.5,.036),[ew*.68,len*.45,.026],er,.018,1,{sub:1})];
  const prims=[E('body',[0,by,bz],[A(.245,.27),A(.245,.28),A(.29,.41)],0,.05),E('body',[0,by+A(.01,.05),A(.06,.12)],[A(.19,.21),A(.2,.24),A(.17,.2)],0,.1),
    E('body',[0,A(.4,.47),A(.1,.19)],[A(.14,.15),.15,A(.13,.15)],[.5,0,0],.12),
    /* 頭：上がせまく、目の下のほおがいちばん広い卵形 */E('head',h(0,.045,-.01),R(.143,.152,.165),0,.09),E('head',h(0,-.015,.065),R(.128,.135,.15),0,.07),E('head',h(.066,-.072,.07),R(.098,.093,.115),0,.07,1),E('head',h(0,.0,.14),R(.06,.085,.085),0,.07),E('head',h(.034,-.082,.175),R(.06,.05,.06),0,.05,1),E('head',h(0,-.115,.14),R(.052,.038,.055),0,.05),
    ...ears,E('tail',[0,by+.06,bz-A(.3,.42)],[.075,.075,.075],0,.03),
    E('legBL',[A(.15,.165),A(.17,.2),bz-A(.06,.14)],[A(.105,.12),A(.145,.18),A(.155,.2)],0,.05,1),E('legBL',[A(.15,.165),.042,bz+A(.09,.08)],[.055,.043,A(.12,.16)],0,.05,1),
    C('legFL',[A(.085,.095),A(.24,.29),A(.13,.19)],[A(.085,.09),.06,A(.17,.24)],A(.07,.075),.045,.06,1),E('legFL',[A(.085,.09),.04,A(.2,.275)],[.05,.04,.07],0,.03,1)];
  if(L.grumpy)prims.push(E('head',h(.092,.098,.135),R(.055,.02,.045),[.1,.5,.42],.02,1));
  const eyeD=[.76,.14,.68],eo=h(0,.03,.05),base=hex(co.c),und=hex(co.u),pat=L.pat||'solid',eyeP=castTo(field(expand(prims)),eo,eyeD),mz=h(0,-.075,.225);
  return{key:'bun'+JSON.stringify([L.breed,L.age,L.coat,L.pat,L.fur,L.grumpy]),cell:.0165,scale:(a?.98:.7)*(b.sz||1),gait:'hop',stride:3,len:.062*fluff,lay:.75,den:112/Math.sqrt(fluff),loaf:.1,prims,
    bones:{body:[null,[0,by,bz]],head:['body',[0,A(.44,.53),A(.09,.19)]],earL:['head',b.lop?h(.11,.13,-.035):e0],earR:['head',(b.lop?h(.11,.13,-.035):e0).map((v,i)=>i?v:-v)],tail:['body',[0,by+.05,bz-A(.24,.36)]],legFL:['body',[.09,A(.22,.27),A(.13,.19)]],legFR:['body',[-.09,A(.22,.27),A(.13,.19)]],legBL:['body',[.15,.17,bz-.08]],legBR:['body',[-.15,.17,bz-.08]]},
    col(p,I){const n=noise3(p[0]*9+5,p[1]*9,p[2]*9)*.5+noise3(p[0]*28,p[1]*28,p[2]*28)*.5,ear=I.W('earL')+I.W('earR'),hd=I.W('head'),leg=I.W('legFL')+I.W('legFR')+I.W('legBL')+I.W('legBR'),ax=Math.abs(p[0]);let c=base;
      const light=co===COATS.white?0:1;
      c=mix3(c,c.map(v=>v*.68),.5*smooth(.35,.75,n)*light);
      let u=smooth(.2,-.75,I.n[1])*(1-ear)*.95;u=Math.max(u,(1-smooth(.02,.13,p[1]))*.55*(1-hd));u=Math.max(u,I.W('tail')*smooth(.1,-.6,I.n[1]));
      u=Math.max(u,smooth(.13,.05,dist3([ax,p[1],p[2]],mz)*(1/hs))*.55,(smooth(.075,.045,dist3([ax,p[1],p[2]],eyeP)))*.4);u=Math.max(u,smooth(.5,.9,I.n[2])*(1-hd)*(1-ear)*smooth(.14,.05,ax)*.55);c=mix3(c,und,u);
      let w=0;const y=(p[1]-H[1])/hs,z=(p[2]-H[2])/hs,x=ax/hs,wob=(n-.5)*.05;
      if(pat==='dutch'){w=Math.max(hd*smooth(.085,.05,x+wob-Math.max(0,-y)*.55-(z-.1)*.12)*(y<.17?1:0),(1-hd-ear)*smooth(bz-.02,bz+.06,p[2]+wob*2)*(I.W('body')+leg),I.W('legBL')+I.W('legBR')>.4?smooth(.13,.08,p[1]):0)}
      if(pat==='spot'){w=smooth(.5,.56,noise3(p[0]*4.2+3,p[1]*4.2+(L.breed||'').length,p[2]*4.2+8));if(hd>.5)w=Math.max(w,smooth(.05,.02,x+wob))*(ear>.4?0:1);w=Math.max(w,(1-smooth(.1,.2,p[1]))*(1-hd))}
      if(pat==='belly')w=Math.max((1-hd-ear)*smooth(.16,.1,p[1]+wob),hd*smooth(.03,.012,x+wob*.4));
      if(pat==='point'){const k=Math.max(ear,hd*smooth(.17,.06,dist3([ax,p[1],p[2]],mz)/hs),smooth(.12,.05,p[1])*(1-hd),I.W('tail'));c=mix3(hex('#f5ece2'),base.map(v=>v*.75),k)}
      c=mix3(c,WHITE,clamp(w));
      if(!b.lop&&ear>.5&&I.sub<.016)c=mix3(c,PINK,.85*smooth(.018,.004,I.sub));
      return c},
    fur(p,I){const ear=I.W('earL')+I.W('earR'),hd=I.W('head'),leg=I.W('legFL')+I.W('legFR'),ax=Math.abs(p[0]);let f=1;f=lerp(f,.72,hd);f=lerp(f,b.f>.5&&p[1]>at(.75)[1]?1.3:b.lop?.5:.28,ear);if(!b.lop&&ear>.5&&I.sub<.012)f=.1;f=lerp(f,.45,Math.min(1,leg));f*=lerp(.42,1,smooth(.03,.16,p[1]));f=lerp(f,1.7,I.W('tail'));
      const de=dist3([ax,p[1],p[2]],eyeP);f*=.18+.82*smooth(.03,.085,de);f*=.28+.72*smooth(.05,.16,dist3([ax,p[1],p[2]],mz)/hs);
      f+=smooth(.4,.95,I.n[2])*(1-hd-ear)*smooth(.2,.35,p[1])*.45*(1-leg);
      if(b.mane)f+=2.1*Math.max(hd*smooth(.06,-.1,(p[2]-H[2])/hs-.02),(1-hd-ear)*smooth(.36,.5,p[1]))*(1-ear);return f},
    comb(p,I){if(I.W('earL')+I.W('earR')>.5)return b.lop?[0,-1,0]:[0,1,-.1];return I.W('head')>.5?[p[0]*2,(p[1]-H[1])*3,-1]:[0,-.75,-.9]},
    eye:{o:eo,d:eyeD,r:A(.037,.034)*hs,in:.42,fwd:.1,tall:1.1,iris:co===COATS.white&&L.coat==='white'?['#3c2a2a','#22171a','#100a0c']:0},
    nose:{o:h(0,-.055,.12),d:[0,-.08,1],c:'#d98d86',r:[.019*hs,.012*hs,.009],wh:.27,mouth:1,mc:'#a9685f'},
    extra(k,on){k.headTop=h(0,.17,.0);if(L.wear)wear(k,L.wear)}}}

/* ───── 身につけるもの ───── */
function bow(c,s=1){const g=new THREE.Group(),m=std(c,.38);for(const q of[1,-1]){const a=new THREE.Mesh(BALL,m);a.scale.set(.062*s,.04*s,.022*s);a.position.x=.058*s*q;a.rotation.z=.32*q;g.add(a);const b=new THREE.Mesh(BALL,m);b.scale.set(.018*s,.05*s,.009*s);b.position.set(.026*s*q,-.05*s,0);b.rotation.z=.4*q;g.add(b)}const k=new THREE.Mesh(BALL,m);k.scale.setScalar(.021*s);k.position.z=.008;g.add(k);return g}
function flowerMesh(c,s=1){const g=new THREE.Group();for(let i=0;i<6;i++){const p=new THREE.Mesh(BALL,std(c,.7)),a=i/6*Math.PI*2;p.scale.set(.026*s,.017*s,.006*s);p.position.set(Math.cos(a)*.03*s,Math.sin(a)*.03*s,0);p.rotation.z=a;g.add(p)}const k=new THREE.Mesh(BALL,std('#f0b93a',.8));k.scale.set(.016*s,.016*s,.011*s);g.add(k);return g}
const WEAR={ribbon:{n:'ももいろリボン'},blue:{n:'そらいろリボン'},crown:{n:'花かんむり'},scarf:{n:'あかいマフラー'},star:{n:'星のペンダント'},hat:{n:'もりのぼうし'}};
function wear(k,w){(k.worn||[]).forEach(o=>o.parent.remove(o));k.worn=[];if(!w)return;const B=k.spec.bones,hb=B.head[1],put=(o,p,b='head')=>{k.on(b,o,p);o.traverse(q=>q.castShadow=true);k.worn.push(o);return o},T=k.headTop;
  if(w==='ribbon'||w==='blue'){const o=put(bow(w==='blue'?'#8fc0ea':'#f29bb9',1.25),[T[0]+.075,T[1]+.035,T[2]+.06]);o.rotation.set(-.35,.2,-.3)}
  if(w==='crown'){for(let i=0;i<9;i++){const a=i/9*Math.PI*2,o=put(flowerMesh(['#fff4f6','#f6b6c8','#f7dd8a'][i%3],1.15),[T[0]+Math.sin(a)*.135,T[1]+.03-Math.abs(Math.sin(a))*.035,T[2]+.015+Math.cos(a)*.1]);o.lookAt(V3(Math.sin(a)*9,9,Math.cos(a)*9))}}
  if(w==='hat'){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.ConeGeometry(.12,.22,24),std('#5f8b57',.95));a.position.y=.1;const r=new THREE.Mesh(new THREE.TorusGeometry(.115,.022,10,28),std('#f3ead8',.95));r.rotation.x=Math.PI/2;const t=new THREE.Mesh(BALL,std('#f3ead8',.95));t.scale.setScalar(.03);t.position.y=.21;g.add(a,r,t);put(g,[T[0],T[1]-.005,T[2]+.05]).rotation.x=.15}
  if(w==='scarf'||w==='star'){const y=lerp(hb[1],B.body[1][1],.16),r=.21,red=w==='scarf';const o=new THREE.Mesh(new THREE.TorusGeometry(red?r:r*1.02,red?.058:.009,12,40),std(red?'#c9473f':'#e2bd62',red?.95:.3));o.rotation.x=Math.PI/2-.55;put(o,[0,y-.02,hb[2]+.035],'body');
    if(red){const e=new THREE.Mesh(BALL,std('#c9473f',.95));e.scale.set(.042,.1,.02);put(e,[.08,y-.18,hb[2]+.225],'body')}else{const s=starMesh(.045);put(s,[0,y-.14,hb[2]+.23],'body')}}}
let STARG=null;function starMesh(s,glow){if(!STARG){const h=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,r=i%2?.5:1;h[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}h.closePath();STARG=new THREE.ExtrudeGeometry(h,{depth:.18,bevelEnabled:true,bevelSize:.16,bevelThickness:.16,bevelSegments:4});STARG.center()}
  const m=new THREE.Mesh(STARG,std('#ffd166',.3,{emissive:new THREE.Color(glow?0xffa51f:0x5a3200),emissiveIntensity:glow?1:.6}));m.scale.setScalar(s);return m}

/* ───── 旅のどうぶつ ───── */
const legs4=(x,zf,zb,y,r,rb,hoof=.03)=>[C('legFL',[x,y,zf],[x,hoof,zf+.01],r,rb,.05,1),E('legFL',[x,hoof,zf+.03],[rb*1.15,hoof,rb*1.6],0,.03,1),C('legBL',[x,y,zb],[x,hoof,zb],r*1.2,rb,.06,1),E('legBL',[x,hoof,zb+.03],[rb*1.15,hoof,rb*1.6],0,.03,1)];
const bones4=(by,bz,hd,ear,tail,x,zf,zb,ly)=>({body:[null,[0,by,bz]],head:['body',hd],earL:['head',ear],earR:['head',[-ear[0],ear[1],ear[2]]],tail:['body',tail],legFL:['body',[x,ly,zf]],legFR:['body',[-x,ly,zf]],legBL:['body',[x,ly,zb]],legBR:['body',[-x,ly,zb]]});
const castTo=(f,o,d)=>{const l=Math.hypot(...d);let t=0;for(let i=0;i<60;i++){const v=f(...o.map((q,j)=>q+d[j]/l*t));t+=Math.max(-v,.002)*.8;if(v>-.0015)break}return o.map((q,j)=>q+d[j]/l*t)};
const near=(p,q,a,b)=>smooth(b,a,dist3([Math.abs(p[0]),p[1],p[2]],q)),vary=(p,s=10)=>noise3(p[0]*s+7,p[1]*s+3,p[2]*s);
const ears2=I=>I.W('earL')+I.W('earR'),legsW=I=>I.W('legFL')+I.W('legFR')+I.W('legBL')+I.W('legBR');

const KINDS={
hamster(v){const[o,w,d]=({gray:['#9a979a','#fbf8f4','#55525a'],white:['#f1e6d8','#fffdf9','#cbb8a4']}[v]||['#cf8c42','#fff6e8','#7a4d28']).map(hex);return{cell:.017,scale:.42,gait:'walk',stride:5,len:.07,den:88,loaf:.03,
  prims:[E('body',[0,.27,-.08],[.27,.25,.33],0,.08),E('head',[0,.36,.22],[.2,.18,.19],0,.12),E('head',[.105,.3,.27],[.1,.09,.1],0,.06,1),E('head',[0,.33,.38],[.07,.06,.06],0,.06),E('earL',[.14,.54,.16],[.06,.068,.022],[-.2,.3,-.35],.03,1),E('earL',[.147,.545,.185],[.04,.047,.018],[-.2,.3,-.35],.015,1,{sub:1}),...legs4(.11,.14,-.2,.12,.05,.03,.025),E('tail',[0,.2,-.41],[.03,.03,.05],0,.03)],
  bones:bones4(.27,-.08,[0,.34,.12],[.12,.49,.16],[0,.2,-.37],.11,.14,-.2,.13),
  col(p,I){let c=mix3(o,d,.35*vary(p)+.4*smooth(.05,.02,Math.abs(p[0]))*smooth(.3,.9,I.n[1]));c=mix3(c,w,Math.max(smooth(.25,-.35,I.n[1]),near(p,[.1,.28,.3],.06,.15),near(p,[0,.31,.4],.06,.12),smooth(.09,.05,p[1])));if(ears2(I)>.5)c=mix3(c,PINK,I.sub<.014?.8:.2);return c},
  fur(p,I){return(ears2(I)>.5?.15:1-.35*I.W('head'))*(1-.7*Math.min(1,legsW(I)))*(1-.8*near(p,[0,.33,.43],.03,.1))*(1-.75*near(p,[.13,.41,.35],.02,.07))*(I.W('tail')>.5?.2:1)},
  eye:{o:[0,.38,.24],d:[.72,.2,.72],r:.04,in:.3,fwd:.2},nose:{o:[0,.33,.3],d:[0,.02,1],c:'#e2918c',r:[.02,.014,.012],wh:.2,mouth:.8}}},
hedgehog(){const f=hex('#efdcc0'),q1=hex('#6d5140'),q2=hex('#e9d9bd');const spine=(p,I)=>smooth(-.3,.12,I.n[1]+(p[1]-.24)*2.4)*smooth(.25,.16,p[2]-(p[1]-.3)*.35)*(1-Math.min(1,legsW(I)));return{cell:.018,scale:.55,gait:'walk',stride:5,len:.15,lay:.55,den:46,thick:.5,loaf:.03,
  prims:[E('body',[0,.26,-.08],[.27,.24,.34],0,.08),E('head',[0,.24,.22],[.17,.155,.16],0,.12),C('head',[0,.21,.32],[0,.2,.44],.075,.03,.05),E('earL',[.12,.36,.21],[.045,.05,.022],[0,.4,-.3],.03,1),...legs4(.11,.14,-.2,.12,.045,.032,.025),E('tail',[0,.15,-.4],[.03,.03,.04],0,.03)],
  bones:bones4(.26,-.08,[0,.25,.14],[.11,.33,.2],[0,.16,-.37],.11,.14,-.2,.13),
  col(p,I){const s=spine(p,I);return mix3(mix3(f,hex('#c79c74'),.35*vary(p)+.3*near(p,[.09,.27,.34],.03,.1)),mix3(q1,q2,smooth(.4,.75,vary(p,30))),s)},
  fur(p,I){const s=spine(p,I);return lerp(.26*(1-.8*near(p,[0,.2,.44],.03,.1))*(1-.7*near(p,[.1,.27,.33],.02,.06)),1,s)*(1-.6*Math.min(1,legsW(I)))*(ears2(I)>.5?.3:1)},comb:p=>[p[0]*1.2,.1,-.8],
  eye:{o:[0,.26,.24],d:[.68,.15,.75],r:.034,in:.3,fwd:.2},nose:{o:[0,.2,.38],d:[0,.06,1],c:'#2b201e',r:[.026,.022,.02],mouth:1.3,mc:'#6f4e42'}}},
shoebill(){const g=hex('#8a99a6'),d=hex('#56636f'),l=hex('#c3ccd1');return{cell:.026,scale:1.42,gait:'walk',stride:1.6,len:.05,lay:1.1,den:60,thick:.7,sharp:30,loaf:0,
  prims:[E('body',[0,.86,-.08],[.2,.22,.32],[.35,0,0],.08),E('body',[0,1.0,.08],[.14,.17,.15],0,.1),C('head',[0,1.08,.12],[0,1.3,.14],.115,.105,.08),E('head',[0,1.42,.15],[.165,.145,.175],0,.07),E('head',[0,1.52,-.04],[.03,.035,.075],[.5,0,0],.05),E('wingL',[.185,.86,-.12],[.055,.19,.33],[.4,0,.06],.04,1),E('tail',[0,.7,-.42],[.1,.035,.14],[.4,0,0],.06),
    C('legBL',[.09,.72,-.06],[.09,.5,-.04],.075,.032,.05,1),C('legBL',[.09,.5,-.04],[.09,.03,-.05],.022,.022,.03,1),C('legBL',[.09,.02,-.06],[.09,.02,.13],.02,.014,.03,1),C('legBL',[.09,.02,-.02],[.15,.02,.09],.018,.012,.03,1),C('legBL',[.09,.02,-.02],[.035,.02,.09],.018,.012,.03,1)],
  bones:{body:[null,[0,.86,-.08]],head:['body',[0,1.12,.1]],tail:['body',[0,.74,-.32]],wingL:['body',[.15,1,-.02]],wingR:['body',[-.15,1,-.02]],legBL:['body',[.09,.72,-.06]],legBR:['body',[-.09,.72,-.06]]},
  col(p,I){if(p[1]<.52)return d;let c=mix3(g,d,.5*vary(p,14)+.35*(I.W('wingL')+I.W('wingR'))*smooth(-.1,-.35,p[2]));return mix3(c,l,smooth(.1,-.8,I.n[1])*.6+.35*near(p,[.1,1.47,.24],.03,.1))},
  fur(p,I){return p[1]<.52?.02:p[1]>1.54&&p[2]<.05?2.2:1-.5*near(p,[.1,1.48,.25],.02,.08)-.5*smooth(.24,.3,p[2])*I.W('head')},comb:()=>[0,-1,-.45],
  eye:{o:[0,1.45,.16],d:[.78,.16,.6],r:.046,in:.42,fwd:.15,iris:['#f3e6a0','#d9c46a','#7b7355'],pupil:.12,tall:1},
  extra(k,on){const m=std('#cfae7c',.5),m2=std('#a98455',.55),up=new THREE.Mesh(BALL,m),lo=new THREE.Mesh(BALL,m2),hk=new THREE.Mesh(BALL,m2);up.scale.set(.135,.09,.24);on('head',up,[0,1.4,.41]);up.rotation.x=.14;lo.scale.set(.122,.062,.215);on('head',lo,[0,1.325,.385]);lo.rotation.x=.08;hk.scale.set(.028,.045,.028);on('head',hk,[0,1.335,.635]);hk.rotation.x=.4;const r=new THREE.Mesh(BALL,m2);r.scale.set(.022,.022,.2);on('head',r,[0,1.48,.39]);r.rotation.x=.17}}},
squirrel(){const o=hex('#a8552a'),w=hex('#fff0dd'),d=hex('#6e3118');return{cell:.017,scale:.62,gait:'hop',stride:4,len:.07,den:84,loaf:.03,wag:.12,
  prims:[E('body',[0,.27,-.02],[.17,.22,.18],[.2,0,0],.08),E('head',[0,.54,.1],[.135,.125,.145],0,.09),E('head',[.055,.5,.17],[.06,.055,.06],0,.05,1),E('head',[0,.505,.215],[.045,.04,.04],0,.05),E('earL',[.085,.69,.05],[.035,.085,.022],[-.1,0,-.2],.03,1),
    E('tail',[0,.2,-.26],[.09,.09,.11],0,.1),E('tail',[0,.4,-.36],[.115,.2,.1],[-.15,0,0],.1),E('tail',[0,.66,-.35],[.12,.16,.11],[.3,0,0],.1),E('tail',[0,.78,-.24],[.1,.09,.1],0,.08),
    E('legBL',[.13,.15,.0],[.085,.12,.12],0,.05,1),E('legBL',[.12,.03,.09],[.04,.028,.11],0,.04,1),C('legFL',[.11,.36,.09],[.07,.27,.2],.045,.028,.05,1)],
  bones:bones4(.27,-.02,[0,.44,.05],[.075,.62,.05],[0,.2,-.16],.11,.09,0,.34),
  col(p,I){let c=mix3(o,d,.6*vary(p,12));c=mix3(c,w,Math.max(smooth(.25,.75,I.n[2])*smooth(.12,.05,Math.abs(p[0]))*(1-I.W('head'))*(1-I.W('tail')),near(p,[.02,.48,.22],.04,.1)));return mix3(c,hex('#d98a4e'),I.W('tail')*vary(p,22)*.7)},
  fur(p,I){return I.W('tail')>.5?2.1:ears2(I)>.5?(p[1]>.72?1.8:.5):(1-.5*I.W('head'))*(1-.6*Math.min(1,legsW(I)))*(1-.75*near(p,[0,.51,.25],.02,.09))*(1-.75*near(p,[.1,.56,.19],.02,.07))},comb(p,I){return I.W('tail')>.5?[p[0]*3,.8,-.8]:ears2(I)>.5?[0,1,0]:[0,-.7,-.7]},
  eye:{o:[0,.555,.1],d:[.8,.12,.62],r:.038,in:.35,fwd:.15},nose:{o:[0,.51,.17],d:[0,.02,1],c:'#4c2a24',r:[.015,.011,.01],wh:.16,mouth:1}}},
fawn(){return deer(0)},doe(){return deer(1)},
owl(){const b=hex('#8c6a4b'),d=hex('#4e3827'),w=hex('#f0e3cd');return{cell:.021,scale:.85,gait:'waddle',stride:3,len:.075,lay:.9,den:50,thick:.7,loaf:.02,
  prims:[E('body',[0,.32,-.02],[.225,.29,.215],0,.08),E('head',[0,.68,.03],[.215,.18,.19],0,.12),E('head',[.075,.69,.12],[.1,.1,.09],0,.05,1),E('earL',[.13,.87,.02],[.035,.075,.025],[-.2,0,-.35],.04,1),E('wingL',[.215,.35,-.04],[.055,.24,.17],[.2,0,.08],.04,1),E('tail',[0,.1,-.22],[.09,.13,.045],[.6,0,0],.06),E('legBL',[.09,.05,.08],[.05,.045,.075],0,.04,1)],
  bones:{body:[null,[0,.32,-.02]],head:['body',[0,.56,.01]],earL:['head',[.12,.81,.02]],earR:['head',[-.12,.81,.02]],tail:['body',[0,.2,-.18]],wingL:['body',[.17,.52,-.03]],wingR:['body',[-.17,.52,-.03]],legBL:['body',[.09,.12,.05]],legBR:['body',[-.09,.12,.05]]},
  col(p,I){const n=vary(p,16),fr=smooth(.3,.8,I.n[2])*(1-I.W('head')),st=Math.sin(p[1]*70+Math.sin(p[0]*50)*1.5)*.5+.5;let c=mix3(b,d,smooth(.35,.7,n));c=mix3(c,mix3(w,b,st*.55),fr);const r=near(p,[.085,.69,.21],.075,.115);c=mix3(c,w,r*.9);return mix3(c,d,near(p,[.085,.69,.21],.125,.1)*near(p,[.085,.69,.21],.09,.14)*.6)},
  fur(p,I){return p[1]<.07?.2:ears2(I)>.5?1.3:1-.6*near(p,[.085,.69,.21],.05,.13)},comb:(p,I)=>I.W('head')>.5&&p[2]>.12?[(Math.abs(p[0])-.085)*Math.sign(p[0])*9,(p[1]-.69)*9,-.2]:ears2(I)>.5?[0,1,0]:[0,-1,-.3],
  eye:{o:[0,.69,.05],d:[.42,.03,.9],r:.062,in:.35,fwd:.45,iris:['#e8a52c','#c97a14','#2a1a10'],pupil:.17,tall:1},extra(k,on){const m=new THREE.Mesh(BALL,std('#d9b36a',.5));m.scale.set(.026,.048,.034);on('head',m,k.cast([0,.63,.05],[0,0,1]));for(const s of[1,-1])for(let i=-1;i<2;i++){const t=new THREE.Mesh(BALL,std('#c7a564',.6));t.scale.set(.014,.014,.04);on(s>0?'legBL':'legBR',t,[.09*s+i*.03,.018,.15])}}}},
duckling(){return duck(0)},duck(){return duck(1)},
otter(){const b=hex('#6b4a34'),d=hex('#412a1c'),w=hex('#d9c3a4');return{cell:.02,scale:.8,gait:'walk',stride:3.4,len:.045,den:84,lay:1,loaf:.02,
  prims:[E('body',[0,.27,-.02],[.17,.25,.165],[.12,0,0],.08),E('body',[0,.46,.03],[.125,.15,.12],0,.1),E('head',[0,.66,.07],[.15,.12,.15],0,.07),E('head',[.055,.625,.17],[.065,.05,.055],0,.05,1),E('earL',[.132,.71,.03],[.026,.03,.02],0,.03,1),C('tail',[0,.12,-.14],[0,.04,-.52],.085,.025,.08),E('legBL',[.12,.11,.03],[.08,.1,.11],0,.05,1),E('legBL',[.12,.025,.13],[.05,.025,.085],0,.04,1),C('legFL',[.125,.44,.05],[.06,.33,.18],.045,.032,.05,1)],
  bones:bones4(.27,-.02,[0,.57,.04],[.125,.7,.03],[0,.12,-.12],.12,.06,.02,.42),
  col(p,I){let c=mix3(b,d,.7*vary(p,13));return mix3(c,w,Math.max(near(p,[.03,.6,.22],.05,.12),smooth(.35,.85,I.n[2])*smooth(.13,.06,Math.abs(p[0]))*(1-legsW(I))*.85))},
  fur(p,I){return(1-.4*I.W('head'))*(1-.6*Math.min(1,legsW(I)))*(1-.8*near(p,[0,.65,.23],.03,.1))*(1-.8*near(p,[.1,.69,.18],.02,.06))},
  eye:{o:[0,.68,.08],d:[.62,.16,.78],r:.029,in:.3,fwd:.2},nose:{o:[0,.65,.14],d:[0,.03,1],c:'#30211d',r:[.034,.022,.016],wh:.2,mouth:1.4,mc:'#3a2620'},extra(k,on){const s=new THREE.Mesh(BALL,std('#aab6b8',.4));s.scale.set(.05,.028,.04);on('body',s,[0,.33,.23])}}},
sheep(){const w=hex('#f7ecd9'),f=hex('#d9bfa0'),d=hex('#5c463b');return{cell:.024,scale:1.18,gait:'walk',stride:2.4,len:.1,lay:.15,den:27,thick:.78,loaf:.13,
  prims:[E('body',[0,.52,-.08],[.29,.27,.38],0,.08),E('body',[0,.62,.2],[.2,.2,.18],0,.1),E('head',[0,.79,.33],[.115,.13,.14],[.35,0,0],.06),E('head',[0,.725,.44],[.075,.068,.08],0,.06),E('head',[0,.92,.26],[.11,.075,.1],0,.05),E('earL',[.18,.82,.28],[.085,.032,.045],[0,0,-.3],.04,1),...legs4(.15,.14,-.3,.32,.065,.038,.04),E('tail',[0,.55,-.46],[.06,.08,.05],0,.04)],
  bones:bones4(.52,-.08,[0,.72,.2],[.11,.84,.27],[0,.58,-.42],.15,.14,-.3,.34),
  col(p,I){const face=I.W('head')*smooth(.24,.32,p[2]+(.86-p[1])*.35)*(p[1]<.9?1:0);let c=mix3(w,hex('#dcc6a6'),.55*vary(p,9));c=mix3(c,f,Math.max(face,ears2(I),0));c=mix3(c,d,smooth(.2,.13,p[1])*.85);return mix3(c,PINK,near(p,[0,.72,.52],.02,.07)*.5)},
  fur(p,I){const face=I.W('head')*smooth(.24,.32,p[2]+(.86-p[1])*.35)*(p[1]<.9?1:0);return lerp(1,.13,Math.max(face,ears2(I),smooth(.3,.2,p[1])))},
  eye:{o:[0,.8,.33],d:[.85,.1,.5],r:.034,in:.35,fwd:.15},nose:{o:[0,.73,.44],d:[0,-.05,1],c:'#b98278',r:[.026,.014,.01],mouth:.9}}},
fox(){const o=hex('#d26c26'),w=hex('#fff3e4'),d=hex('#2f211c');return{cell:.02,scale:.95,gait:'walk',stride:2.8,len:.085,lay:.9,den:90,loaf:.16,wag:.12,
  prims:[E('body',[0,.44,-.1],[.155,.165,.29],0,.08),E('body',[0,.49,.12],[.135,.17,.14],0,.09),E('head',[0,.71,.23],[.155,.13,.14],0,.08),E('head',[.085,.67,.24],[.08,.065,.08],0,.05,1),C('head',[0,.68,.31],[0,.66,.44],.062,.03,.05),E('earL',[.105,.87,.19],[.058,.1,.024],[-.1,.15,-.18],.03,1),E('earL',[.107,.865,.214],[.038,.07,.02],[-.1,.15,-.18],.015,1,{sub:1}),...legs4(.095,.12,-.3,.36,.055,.034,.035),
    E('tail',[0,.38,-.45],[.07,.07,.13],[.3,0,0],.08),E('tail',[0,.3,-.64],[.105,.1,.17],[.25,0,0],.08),E('tail',[0,.25,-.8],[.07,.065,.11],0,.06)],
  bones:bones4(.44,-.1,[0,.61,.16],[.09,.8,.19],[0,.42,-.38],.095,.12,-.3,.4),
  col(p,I){let c=mix3(o,hex('#9c4517'),.6*vary(p,11));c=mix3(c,w,Math.max(near(p,[.09,.63,.31],.05,.12),near(p,[0,.62,.4],.03,.08),smooth(-.1,-.7,I.n[1])*(1-legsW(I))*.9,smooth(.4,.9,I.n[2])*(1-I.W('head'))*smooth(.35,.45,p[1])*.95,I.W('tail')*smooth(-.7,-.78,p[2])));c=mix3(c,d,smooth(.24,.14,p[1])*Math.min(1,legsW(I)));if(ears2(I)>.5)c=I.n[2]<-.2?d:I.sub<.012?w:c;return c},
  fur(p,I){return I.W('tail')>.5?1.8:(ears2(I)>.5?.22:1-.45*I.W('head')+.8*near(p,[.15,.63,.22],.03,.09))*(1-.7*Math.min(1,legsW(I)))*(1-.85*near(p,[0,.67,.44],.03,.12))*(1-.75*near(p,[.09,.72,.33],.02,.06))},
  eye:{o:[0,.715,.25],d:[.6,.1,.78],r:.036,in:.28,fwd:.3,iris:['#8c4d1a','#4b260e','#140b07'],pupil:.17,tall:1},nose:{o:[0,.665,.4],d:[0,.05,1],c:'#1d1514',r:[.022,.017,.015],wh:.17,mouth:1.1,mc:'#3a231c'}}},
penguin(){const g=hex('#9aa0a8'),k=hex('#1c1d22'),w=hex('#fbf8f3');return{cell:.021,scale:.72,gait:'waddle',stride:3.4,len:.085,lay:.35,den:64,loaf:.02,
  prims:[E('body',[0,.3,0],[.23,.28,.21],0,.08),E('head',[0,.67,.03],[.165,.155,.16],0,.09),E('wingL',[.25,.36,.01],[.035,.17,.075],[0,0,.32],.04,1),E('legBL',[.095,.03,.08],[.065,.03,.1],0,.03,1),E('tail',[0,.07,-.19],[.05,.05,.06],0,.05)],
  bones:{body:[null,[0,.3,0]],head:['body',[0,.55,.02]],tail:['body',[0,.1,-.17]],wingL:['body',[.2,.48,0]],wingR:['body',[-.2,.48,0]],legBL:['body',[.095,.07,.03]],legBR:['body',[-.095,.07,.03]]},
  col(p,I){if(legsW(I)>.5&&p[1]<.075)return k;let c=mix3(g,hex('#c9ccd0'),.5*vary(p,8)+.35*smooth(.2,.8,I.n[2]));c=mix3(c,hex('#5b6068'),.7*(I.W('wingL')+I.W('wingR')));const m=Math.max(near(p,[.075,.665,.18],.075,.1),smooth(.6,.57,p[1])*smooth(.0,.06,p[2]));if(p[1]>.54)c=mix3(c,mix3(k,w,m*smooth(-.01,.03,p[2])*smooth(.018,.034,Math.abs(p[0])+(.7-p[1])*.35)),smooth(.53,.57,p[1]));return c},
  fur(p,I){return(legsW(I)>.5&&p[1]<.075)?.08:p[1]>.55?.3:1},comb:()=>[0,-1,-.1],
  eye:{o:[0,.675,.05],d:[.55,.06,.82],r:.029,in:.35,fwd:.25},extra(q,on){const m=new THREE.Mesh(new THREE.ConeGeometry(.024,.075,14),std('#17171b',.45));m.rotation.x=Math.PI/2+.2;on('head',m,q.cast([0,.645,.05],[0,0,1]).map((v,i)=>i===2?v+.024:v))}}}};
function deer(a){const o=hex(a?'#9c6a40':'#b0703a'),w=hex('#fff4e2'),d=hex('#5b3a24');return{cell:.026,scale:a?1.62:1.12,gait:'walk',stride:2.1,len:.04,den:92,lay:1,loaf:.3,
  prims:[E('body',[0,.68,-.12],[.155,.165,.31],0,.08),E('body',[0,.72,.1],[.125,.15,.13],0,.08),C('head',[0,.78,.16],[0,1.0,.27],.09,.07,.08),E('head',[0,1.08,.3],[.105,.1,.13],0,.07),C('head',[0,1.05,.38],[0,1.02,.48],.066,.045,.06),E('earL',[.165,1.17,.22],[.1,.052,.026],[0,.3,.45],.03,1),E('earL',[.17,1.172,.245],[.07,.033,.02],[0,.3,.45],.015,1,{sub:1}),...legs4(.085,.1,-.32,.6,.05,.024,.03),E('legBL',[.095,.62,-.32],[.075,.13,.11],0,.06,1),E('tail',[0,.74,-.43],[.04,.06,.045],0,.04)],
  bones:bones4(.68,-.12,[0,.85,.19],[.09,1.14,.24],[0,.76,-.4],.085,.1,-.32,.62),
  col(p,I){let c=mix3(o,d,.4*vary(p,8));c=mix3(c,d,.5*smooth(.05,.01,Math.abs(p[0]))*smooth(.4,.9,I.n[1]));c=mix3(c,w,Math.max(smooth(-.1,-.8,I.n[1])*.9*(1-legsW(I)),near(p,[0,1.0,.47],.03,.08)*.8,near(p,[.09,1.1,.36],.03,.07)*.5));if(!a&&I.W('head')<.4&&p[1]>.62){const x=p[2]*13+.3,y=p[1]*15,fx=x-Math.round(x),fy=y+(Math.round(x)%2)*.5;c=mix3(c,w,smooth(.3,.2,Math.hypot(fx,fy-Math.round(fy)))*smooth(.86,.6,I.n[1]))}if(ears2(I)>.5&&I.sub<.012)c=mix3(w,PINK,.45);return mix3(c,hex('#33231b'),smooth(.07,.04,p[1]))},
  fur(p,I){return(ears2(I)>.5?.5:1-.3*I.W('head'))*(p[1]<.5?.16:1)*(I.W('tail')>.5?1.8:1)*(1-.8*near(p,[0,1.02,.51],.03,.1))*(1-.75*near(p,[.09,1.1,.35],.02,.07))},
  eye:{o:[0,1.095,.3],d:[.86,.08,.5],r:a?.033:.04,in:.3,fwd:.12},nose:{o:[0,1.03,.42],d:[0,0,1],c:'#241916',r:[.032,.023,.018],mouth:1.1,mc:'#553628'}}}
function duck(a){const y=hex(a?'#fbf7ee':'#f6cf4f'),d=hex(a?'#e4d8c4':'#c98f2e');return{cell:.019,scale:a?.95:.48,gait:'waddle',stride:a?3:5,len:a?.045:.075,lay:a?1:.4,den:a?92:84,loaf:.05,
  prims:[E('body',[0,.24,-.05],[.19,.17,.26],[-.12,0,0],.08),...(a?[C('head',[0,.32,.13],[0,.6,.17],.09,.065,.08),E('head',[0,.68,.19],[.1,.095,.115],0,.05)]:[E('head',[0,.5,.11],[.155,.145,.155],0,.1)]),E('wingL',[.18,.27,-.07],[.04,.11,.19],[-.2,0,.1],.03,1),E('tail',[0,.32,-.32],[.07,.04,.08],[.6,0,0],.06),C('legBL',[.08,.13,-.02],[.08,.03,-.02],.025,.018,.03,1),E('legBL',[.08,.014,.04],[.05,.014,.075],0,.02,1)],
  bones:{body:[null,[0,.24,-.05]],head:['body',a?[0,.42,.12]:[0,.39,.06]],tail:['body',[0,.3,-.26]],wingL:['body',[.15,.35,-.03]],wingR:['body',[-.15,.35,-.03]],legBL:['body',[.08,.13,-.02]],legBR:['body',[-.08,.13,-.02]]},
  col(p){return p[1]<.1?hex('#e8873a'):mix3(y,d,.6*vary(p,10))},fur(p,I){const e=a?[.08,.7,.24]:[.1,.53,.22];return p[1]<.1?.02:(1-.3*I.W('head'))*(1-.7*near(p,e,.02,.08))},
  eye:{o:a?[0,.695,.18]:[0,.52,.11],d:[.78,.12,.62],r:a?.022:.032,in:.35,fwd:.15},extra(k,on){const s=a?[0,.665,.27]:[0,.475,.25];for(const[dy,r]of[[.008,.017],[-.012,.012]]){const m=new THREE.Mesh(BALL,std('#e98a35',.45));m.scale.set(a?.045:.05,r,a?.085:.06);on('head',m,[0,s[1]+dy,s[2]+(a?.06:.03)]);m.rotation.x=.1}}}}
const makeAnimal=(k,o)=>{const s=k==='bunny'?bunny(o):KINDS[k](o);s.key=s.key||k+(o&&typeof o==='string'?'-'+o:'');const c=new Creature(s);if(k==='bunny'&&o.sex==='m')setMale(c,k,o,true);return c};

/* なでる手：ほっそりした指と、ニットのそで口 */
function handSpec(){const n=hex('#e98f98'),s1=hex('#e8ab8a'),s2=hex('#dc8f74'),tips=[],kn=[],F=[[-.062,.115,-.13,.2],[-.021,.135,-.03,.24],[.021,.13,.05,.225],[.058,.105,.16,.17]],
  pr=[E('body',[0,.005,.02],[.088,.034,.115],0,.04),E('body',[0,.008,-.09],[.058,.036,.09],0,.06),C('body',[0,.012,-.14],[0,.03,-.62],.043,.062,.05)];
  F.forEach(([x,z,a,l],i)=>{const at=(t,y)=>[x+Math.sin(a)*l*t,y,z+Math.cos(a)*l*t],b=at(.45,.014),c=at(.78,-.004),d=at(1,-.03);pr.push(C('body',[x,.004,z-.05],b,.0235,.0205,.018),C('body',b,c,.0205,.0175,.01),C('body',c,d,.0175,.0135,.01));tips.push(d);kn.push(b)});
  const t=[[-.06,-.008,-.02],[-.125,-.02,.07],[-.15,-.035,.15]];pr.push(C('body',t[0],t[1],.03,.023,.03),C('body',t[1],t[2],.022,.016,.012));tips.push(t[2]);
  return{key:'hand',cell:.0085,scale:1.35,gait:'none',len:0,den:50,prims:pr,bones:{body:[null,[0,0,0]],head:['body',[0,0,0]]},fur:()=>0,
    col(p){const nail=Math.min(...tips.map(q=>dist3(p,[q[0],q[1]+.013,q[2]+.001]))),k=Math.min(...kn.map(q=>dist3(p,[q[0],q[1]+.02,q[2]])));let c=mix3(s1,s2,Math.max(smooth(.035,.01,k)*.35,smooth(.05,.012,nail)*.4));return mix3(c,n,smooth(.0145,.0105,nail))},
    extra(k,on){const m=std('#f4d9d3',1),a=new THREE.Mesh(new THREE.CylinderGeometry(.088,.17,1.6,28).rotateX(Math.PI/2),m);on('body',a,[0,.05,-1.17]);for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.086+i*.001,.014,10,30),m);on('body',r,[0,.026,-.375-i*.024])}}}}
