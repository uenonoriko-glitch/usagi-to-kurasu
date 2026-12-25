/* いっしょに暮らす 犬と猫。種類ごとの ちがいは 表の数字だけで あらわす */
'use strict';
/* L=足の長さ rx,ry,bl=胴の太さと長さ hd=頭 mz,mr=鼻先の長さと太さ lt=足の太さ uk=白や淡い色の強さ lw=足先の淡い色の高さ */
const DOGS={
  shiba:{n:'柴犬',c:'#c0752f',k:'#7d431a',u:'#fff0dc',L:.36,rx:.15,ry:.16,bl:.28,hd:1,mz:.1,mr:.056,lt:1,ear:'prick',es:.9,tail:'curl',sc:1,len:.07,uk:1,lw:.5,tf:1.5},
  corgi:{n:'コーギー',c:'#c97f3a',k:'#8c4f22',u:'#fffaf2',L:.17,rx:.165,ry:.165,bl:.36,hd:1.08,mz:.115,mr:.056,lt:1.15,ear:'prick',es:1.2,tail:'short',sc:1,len:.075,uk:1,lw:1,bz:1,tf:1.2},
  poodle:{n:'トイプードル',c:'#b06a3a',k:'#8a4a24',u:'#c98a58',L:.34,rx:.135,ry:.14,bl:.22,hd:1.05,mz:.085,mr:.05,lt:1.25,ear:'puff',es:1,tail:'pom',sc:.82,len:.085,uk:.3,lw:0,tf:1.1,curl:1},
  chihuahua:{n:'チワワ',c:'#d3a26c',k:'#a87545',u:'#fff3e2',L:.33,rx:.12,ry:.125,bl:.21,hd:1.12,mz:.055,mr:.045,lt:.72,ear:'prick',es:1.35,tail:'long',sc:.72,len:.04,uk:.9,lw:.35,tf:1.4,round:1},
  dachs:{n:'ダックスフンド',c:'#5a2f1b',k:'#331a10',u:'#c07b42',L:.13,rx:.135,ry:.135,bl:.42,hd:.92,mz:.155,mr:.046,lt:1,ear:'drop',es:1.1,tail:'long',sc:.95,len:.032,uk:.9,lw:.8,tf:1},
  pom:{n:'ポメラニアン',c:'#dc9a57',k:'#b06d30',u:'#fbe6c8',L:.23,rx:.155,ry:.16,bl:.2,hd:.98,mz:.06,mr:.042,lt:.75,ear:'prick',es:.62,tail:'plume',sc:.76,len:.15,uk:.7,lw:.3,tf:1.3,round:1},
  golden:{n:'ゴールデンレトリバー',c:'#cd9147',k:'#a86c2c',u:'#f0cf98',L:.42,rx:.17,ry:.18,bl:.35,hd:1.05,mz:.125,mr:.068,lt:1.2,ear:'drop',es:1,tail:'flag',sc:1.16,len:.085,uk:.75,lw:.2,tf:1.8},
  husky:{n:'シベリアンハスキー',c:'#5d636b',k:'#33373d',u:'#fdfbf7',L:.41,rx:.16,ry:.17,bl:.32,hd:1.02,mz:.12,mr:.058,lt:1.1,ear:'prick',es:.9,tail:'plume',sc:1.12,len:.08,uk:1,lw:.75,tf:1.4,mask:1,iris:['#a9d3ea','#5b93b8','#101820']}};
const CATS={
  kiji:{n:'キジトラ',c:'#9a7a55',s:'#3f2d1f',u:'#d9c2a0',iris:['#c9c25a','#7e8a34','#141008'],tab:1},
  cha:{n:'茶トラ',c:'#d99046',s:'#a85a1e',u:'#ffeed6',iris:['#e0b04a','#a8741e','#1a0f06'],tab:1},
  mike:{n:'三毛',c:'#fffaf2',s:'#cf7f36',u:'#ffffff',iris:['#d8b548','#96791f','#161006'],cal:1},
  hachi:{n:'ハチワレ',c:'#2b2726',s:'#2b2726',u:'#fffdf8',iris:['#c9cf62','#7f8f33','#0f1006'],tux:1},
  shiro:{n:'白猫',c:'#fbf7f1',s:'#fbf7f1',u:'#ffffff',iris:['#8fc4e6','#4c86b4','#0d141c']},
  kuro:{n:'黒猫',c:'#262221',s:'#262221',u:'#3a3331',iris:['#ecc64a','#b48a1a','#120d05']},
  russian:{n:'ロシアンブルー',c:'#7d8894',s:'#6a747f',u:'#97a2ac',iris:['#a9cf6a','#5d9040','#0c1408']},
  siam:{n:'シャム',c:'#efe2cf',s:'#4a342a',u:'#fbf3e6',iris:['#7fb4ea','#3c78bd','#0b121c'],point:1},
  scot:{n:'スコティッシュ',c:'#a9a29b',s:'#6d665f',u:'#e8e1d8',iris:['#e3b04c','#a5721c','#160e06'],tab:.6,fold:1,round:1,len:.075},
  rag:{n:'ラグドール',c:'#f3e8da',s:'#7a6252',u:'#ffffff',iris:['#86bdf0','#3f80c6','#0b121c'],point:.8,round:1,len:.13,lh:1}};

/* 4本足の姿勢のもとになる寸法 */
const quadOf=(L,by,bz,rx,ry,zf,zb,hy,hr)=>({L,by,bz,rx,ry,zf,zb,hy,hr});

function dogSpec(k){const d=DOGS[k]||DOGS.shiba,s=d.hd,by=d.L+d.ry*.55,bz=-.08,zf=bz+d.bl*.74,zb=bz-d.bl*.72,H=[0,by+.245+(d.L>.3?.03:0),zf+.13],h=(x,y,z)=>[H[0]+x*s,H[1]+y*s,H[2]+z*s],R=(...r)=>r.map(v=>v*s),x=d.rx*.6,e=d.es,z1=.1+d.mz,rd=d.round?1.08:1;
  const ears={prick:[E('earL',h(.088,.1+.055*e,-.035),R(.056*e,.088*e,.026),[-.08,.2,-.2],.04,1),E('earL',h(.092,.1+.053*e,-.008),R(.036*e,.062*e,.02),[-.08,.2,-.2],.015,1,{sub:1})],
    drop:[E('earL',h(.135,.065,-.02),R(.05,.035,.055),0,.05,1),E('earL',h(.163,-.03,-.01),R(.03,.112*e,.066),[0,0,.13],.04,1)],
    puff:[E('earL',h(.13,.05,-.01),R(.05,.045,.055),0,.05,1),E('earL',h(.17,-.055,-.005),R(.055,.12*e,.075),[0,0,.12],.05,1),E('head',h(0,.13,-.01),R(.125,.095,.115),0,.06)]}[d.ear];
  const ty=by+d.ry*.6,tz=zb-.1,tails={curl:[E('tail',[0,ty+.06,tz],[.06,.1,.06],[-.2,0,0],.07),E('tail',[0,ty+.155,tz+.06],[.062,.055,.085],0,.06),E('tail',[0,ty+.12,tz+.135],[.048,.045,.045],0,.05)],
    plume:[E('tail',[0,ty+.07,tz],[.06,.11,.065],[-.15,0,0],.08),E('tail',[0,ty+.18,tz+.05],[.07,.075,.1],0,.07)],short:[E('tail',[0,ty-.04,tz-.01],[.055,.055,.05],0,.06)],
    flag:[E('tail',[0,ty-.05,tz-.08],[.05,.055,.13],[.12,0,0],.08),E('tail',[0,ty-.07,tz-.26],[.055,.06,.14],[-.05,0,0],.07)],long:[C('tail',[0,ty-.05,tz+.03],[0,ty+.12,tz-.24],.034,.014,.06)],pom:[C('tail',[0,ty-.04,tz+.03],[0,ty+.12,tz-.05],.03,.026,.05),E('tail',[0,ty+.16,tz-.06],[.075,.075,.075],0,.04)]}[d.tail];
  const prims=[E('body',[0,by,bz],[d.rx,d.ry,d.bl],0,.08),E('body',[0,by+.02,zf-.02],[d.rx*.98,d.ry*1.12,.15],0,.09),E('body',[0,by+.005,zb+.03],[d.rx*.95,d.ry*.98,.14],0,.08),C('body',[0,by+.06,zf],[0,H[1]-.06*s,H[2]-.05],.115*(d.lt*.3+.7),.1*s,.08),
    E('head',h(0,.015,-.01),R(.15*rd,.135*rd,.145),0,.07),E('head',h(.07,-.045,.03),R(.08,.07,.085),0,.06,1),C('head',h(0,-.045,.09),h(0,-.055,z1),d.mr*s*1.12,d.mr*s*.82,.06),E('head',h(0,-.09,.09+d.mz*.4),R(d.mr*.8,.03,d.mz*.7),0,.04),...ears,...tails,
    ...legs4(x,zf,zb,d.L,.055*d.lt,.036*d.lt,.032),E('legBL',[x*1.12,d.L*.9+.02,zb+.01],[.07,Math.min(.13,d.L*.42+.03),.105],0,.06,1)];
  const eo=h(0,.022,.02),ed=[.5,.1,.84],eP=castTo(field(expand(prims)),eo,ed),c=hex(d.c),kk=hex(d.k),u=hex(d.u),tip=h(0,-.05,z1+.04),dl=(p,q)=>dist3([Math.abs(p[0]),p[1],p[2]],q);
  return{cell:.0185,scale:d.sc,gait:'walk',quad:quadOf(d.L,by,bz,d.rx,d.ry,zf,zb,H[1],.13*s),stride:d.L<.2?4:2.7,len:d.len,lay:d.curl?.15:.9,den:d.curl?30:88,thick:d.curl?.78:.62,wag:.05,prims,
    bones:bones4(by,bz,[0,H[1]-.09*s,H[2]-.07],h(d.ear==='prick'?.08:.12,.08,-.03),[0,ty-.03,tz+.05],x,zf,zb,d.L*.98),
    col(p,I){const n=vary(p,10),hd=I.W('head'),lg=Math.min(1,legsW(I)),tl=I.W('tail'),er=ears2(I),ax=Math.abs(p[0]);let q=mix3(c,kk,.55*n*smooth(-.2,.9,I.n[1])+(d.mask?.5*smooth(.1,.9,I.n[1]):0));
      let w=Math.max(smooth(-.05,-.7,I.n[1])*(1-lg)*.95,smooth(.35,.85,I.n[2])*(1-hd)*(1-lg)*smooth(by-.1,by+.02,p[1]),hd*smooth(.12*s,.05*s,dl(p,h(.06,-.075,.1))),hd*smooth(.1*s,.05*s,dl(p,h(.02,-.06,z1))));
      if(d.lw)w=Math.max(w,lg*smooth(d.L*d.lw,d.L*d.lw*.72,p[1]+n*.03));if(d.tail==='curl'||d.tail==='plume')w=Math.max(w,tl*smooth(-.1,.7,I.n[2])*.8);
      if(d.bz)w=Math.max(w,hd*smooth(.032,.018,ax-Math.max(0,p[2]-H[2])*.12)*(p[2]>H[2]?1:0),smooth(by+.22,by+.12,p[1])*smooth(zf-.12,zf-.02,p[2])*(1-hd));
      if(d.mask)w=Math.max(w,hd*smooth(.0,.04,p[2]-H[2])*smooth(H[1]+.085,H[1]+.05,p[1]+Math.max(0,.05-ax)*1.4),hd*near(p,h(.05,.085,.12),.02,.04));
      w*=1-er;q=mix3(q,u,clamp(w)*d.uk);if(er>.5&&d.ear==='prick'&&I.sub<.014)q=mix3(mix3(u,PINK,.5),q,.15);else if(er>.5)q=mix3(q,kk,.35);
      if(d.mr<.05&&k==='dachs')q=mix3(q,kk,hd*smooth(.04,.01,ax)*smooth(-.2,.5,I.n[1])*.7);return mix3(q,hex('#2a1c16'),smooth(.052,.03,dl(p,tip))*.75)},
    fur(p,I){const hd=I.W('head'),lg=Math.min(1,legsW(I)),er=ears2(I);let f=1;f=lerp(f,d.curl?1:.5,hd);f=lerp(f,d.ear==='prick'?.22:d.ear==='puff'?1.25:d.tail==='flag'?.7:.5,er);if(er>.5&&I.sub<.012)f=.1;f=lerp(f,d.curl?.95:d.tail==='flag'?.5:.32,lg);f*=lerp(.4,1,smooth(.02,.12,p[1]));f=lerp(f,d.tf,I.W('tail'));
      f+=(d.len>.06?.55:0)*smooth(.2,.8,I.n[2])*(1-hd)*(1-lg);if(k==='pom')f+=.5*(1-hd)*(1-lg);f*=.12+.88*smooth(.03*s,(.1+d.mz*.5)*s,dist3(p,tip));f*=.12+.88*smooth(.032,.075,dl(p,eP));return f},
    comb(p,I){if(I.W('tail')>.5)return[p[0]*2,.35,-.7];if(ears2(I)>.5)return d.ear==='prick'?[0,1,-.1]:[0,-1,0];return I.W('head')>.5?[p[0]*2,(p[1]-H[1])*3,-1]:[0,-.6,-.9]},
    eye:{o:eo,d:ed,r:.0345*s*(d.round?1.15:1),in:.38,fwd:.3,tall:1.02,iris:d.iris||['#6b3d1c','#2f190c','#0d0705'],pupil:d.iris?.15:.2},
    nose:{o:h(0,-.04,z1-.02),d:[0,.06,1],c:k==='poodle'?'#4a2d22':'#1c1514',r:[.027*s*(d.mr/.056),.019*s,.016],mouth:1,mc:'#3a241c'},
    extra(q,on){if(k!=='poodle'){const m=new THREE.Mesh(new THREE.TorusGeometry((d.len>.06?.128:.108)*(d.lt*.3+.7),.011,8,36),std(DOGC[k]||'#c9473f',.6));m.rotation.x=Math.PI/2-.75;m.scale.y=1.12;on('body',m,[0,(by+.06+H[1]-.06*s)/2+.01,(zf+H[2]-.05)/2]);if(d.len>.06)m.visible=false}}}}
const DOGC={chihuahua:'#e58aa5',dachs:'#5f8fc4'};

function catSpec(k){const d=CATS[k]||CATS.kiji,L=.31,rx=.13,ry=.14,bl=.29,by=.385,bz=-.09,zf=.11,zb=-.3,rd=d.round?1.09:1,s=1,H=[0,.615,.245],h=(x,y,z)=>[x*rd,H[1]+y*rd,H[2]+z*rd],x=.082,lt=d.round?1.12:1;
  const ears=d.fold?[E('earL',h(.09,.108,.035),[.05,.026,.045],[.55,.3,-.45],.03,1)]:[E('earL',h(.087,.148,-.01),[.058,.088,.024],[-.05,.3,-.26],.035,1),E('earL',h(.092,.146,.016),[.038,.062,.02],[-.05,.3,-.26],.015,1,{sub:1})];
  const prims=[E('body',[0,by,bz],[rx*lt,ry*lt,bl],0,.08),E('body',[0,by+.015,zf-.01],[rx*.95,ry*1.02,.13],0,.09),E('body',[0,by+.005,zb+.03],[rx*1.02*lt,ry*1.02*lt,.14],0,.08),C('body',[0,by+.05,zf],[0,H[1]-.05,H[2]-.05],.1,.09,.08),
    E('head',h(0,.01,-.01),[.142*rd,.122*rd,.13*rd],0,.06),E('head',h(.066,-.035,.035),[.075,.066,.075],0,.05,1),E('head',h(.024,-.05,.115),[.041,.033,.038],0,.035,1),E('head',h(0,-.075,.095),[.036,.024,.035],0,.035),E('head',h(0,-.01,.105),[.03,.045,.045],0,.05),...ears,
    C('tail',[0,by+.06,zb-.09],[0,by+.02,zb-.27],.036,.034,.06),C('tail',[0,by+.02,zb-.27],[0,by+.14,zb-.43],.034,.032,.05),C('tail',[0,by+.14,zb-.43],[0,by+.3,zb-.45],.032,.028,.05),
    ...legs4(x,zf,zb,L,.05*lt,.034*lt,.03),E('legBL',[x*1.12,L*.95,zb+.015],[.065,.115,.1],0,.06,1)];
  const eo=h(0,.012,.01),ed=[.5,.05,.85],eP=castTo(field(expand(prims)),eo,ed),c=hex(d.c),st=hex(d.s),u=hex(d.u),ink=hex('#2f2623'),dl=(p,q)=>dist3([Math.abs(p[0]),p[1],p[2]],q),tip=h(0,-.03,.15);
  return{cell:.0175,scale:.95,gait:'walk',quad:quadOf(L,by,bz,rx,ry,zf,zb,H[1],.12),cat:1,stride:2.9,len:d.len||.045,lay:.95,den:92,wag:.22,prims,
    bones:bones4(by,bz,[0,H[1]-.075,H[2]-.06],h(.08,.09,-.01),[0,by+.05,zb-.08],x,zf,zb,L*.98),
    col(p,I){const n=vary(p,9),n2=vary(p,26),hd=I.W('head'),lg=Math.min(1,legsW(I)),tl=I.W('tail'),er=ears2(I),ax=Math.abs(p[0]),y=p[1]-H[1],z=p[2]-H[2];let q=mix3(c,c.map(v=>v*.78),.5*n2);
      const belly=Math.max(smooth(0,-.75,I.n[1])*(1-lg)*(1-tl),hd*smooth(.095,.045,dl(p,h(.028,-.06,.12))),smooth(.5,.9,I.n[2])*(1-hd)*(1-lg)*.8);
      if(d.tab){let t=0;const up=smooth(-.35,.25,I.n[1]);t=Math.max(t,(1-hd-tl)*(1-lg)*up*smooth(.35,.75,Math.sin(p[2]*46+Math.sin(p[1]*16+n*5)*1.3)));t=Math.max(t,(1-hd-tl)*(1-lg)*smooth(.03,.012,ax)*up);t=Math.max(t,lg*smooth(.4,.8,Math.sin(p[1]*62+n*3))*.8);t=Math.max(t,tl*smooth(.1,.6,Math.sin((p[2]*.8-p[1])*52)));
        t=Math.max(t,hd*smooth(.045,.07,y)*(z>-.03?smooth(.2,.75,Math.cos(ax*150)):.7)*(1-er));t=Math.max(t,hd*smooth(.055,.075,ax)*smooth(.5,.85,Math.sin(y*95+ax*36))*(y<.03?.85:0));q=mix3(q,st,t*.85*d.tab);q=mix3(q,u,belly*.85)}
      if(d.cal){const m=noise3(p[0]*4.6+2.3,p[1]*4.2+1,p[2]*4.4+4.2),top=smooth(-.35,.15,I.n[1]);let o=smooth(.52,.56,m)*top,b=smooth(.55,.59,noise3(p[0]*4.4+9,p[1]*4+5,p[2]*4.7+1))*top;if(hd>.4||er>.4){const v=smooth(.028,.045,ax-Math.max(0,.03-y)*.5)*smooth(-.02,.02,y+.01);o=p[0]>0?v:0;b=p[0]<0?v:0}o=Math.max(o,tl*smooth(by+.1,by+.13,p[1]));o*=1-lg;b*=(1-lg)*(1-tl);q=mix3(mix3(q,st,o),ink,b)}
      if(d.tux){const v=hd*smooth(.012,-.006,ax-Math.max(0,.055-y)*.62)*(z>0?1:0);q=mix3(q,u,Math.max(v,belly,lg*smooth(.13,.09,p[1]+n*.02)))}
      if(d.point){const m=Math.max(er,hd*smooth(.125,.05,dl(p,h(0,-.01,.11))),lg*smooth(.24,.08,p[1]),tl);q=mix3(q,st,m*d.point);q=mix3(q,u,belly*.5*(1-m))}
      if(!d.tab&&!d.cal&&!d.tux&&!d.point)q=mix3(q,u,belly*.5);if(er>.5&&I.sub<.012)q=mix3(q,PINK,.75);return q},
    fur(p,I){const hd=I.W('head'),lg=Math.min(1,legsW(I)),er=ears2(I);let f=1;f=lerp(f,d.lh?.5:.62,hd);f=lerp(f,.25,er);if(er>.5&&I.sub<.012)f=.12;f=lerp(f,d.lh?.4:.5,lg);f*=lerp(.4,1,smooth(.02,.12,p[1]));f=lerp(f,d.lh?1.5:1.25,I.W('tail'));if(d.lh)f+=.6*smooth(.2,.8,I.n[2])*(1-hd)*(1-lg);f*=.12+.88*smooth(.025,.09,dist3(p,tip));f*=.1+.9*smooth(.035,.07,dl(p,eP));return f},
    comb(p,I){return I.W('tail')>.5?[p[0]*2,p[1]>by+.08?.6:0,-.7]:ears2(I)>.5?[0,1,0]:I.W('head')>.5?[p[0]*2,(p[1]-H[1])*3,-1]:[0,-.55,-.9]},
    eye:{o:eo,d:ed,r:.0375*rd,in:.56,fwd:.3,tall:.95,iris:d.iris,pupil:.215},nose:{o:h(0,-.03,.1),d:[0,.05,1],c:k==='kuro'||k==='russian'?'#3b3233':'#d98c86',r:[.016,.011,.01],wh:.24,mouth:.85,mc:'#7a5148'}}}
KINDS.dog=dogSpec;KINDS.cat=catSpec;

/* 犬と猫の姿勢。胴の高さと足の角度を 寸法から求め、足のうらが 床につくようにする */
function quadPose(c,P,a,K,T){const q=c.spec.quad,cat=c.spec.cat,ang=(h,L=q.L)=>-Math.acos(clamp((h-.025)/L,-1,1)),lie=()=>{const d=q.by-q.ry*.98;P.by-=d*K;const w=ang(q.L-d);P.hl=P.hr=w*.94*K;return[d,w]};
  if(a==='loaf'||a==='lie'||a==='sleep'){const[d,w]=lie();P.fl=P.fr=w*K;if(cat){P.fz=-.17*K;P.ft=.02*K}P.tx=.1*K;P.hh-=.05*K;if(a==='sleep'){P.eye=.07;P.hh-=Math.max(0,q.hy-d-q.hr-.15)*.9*K;P.hx+=.22*K;P.hz+=.12*K;P.by+=Math.sin(T*1.5)*.006;P.ex-=.12*K}return 1}
  if(a==='sit'||a==='stand'||a==='groom'){const sp=q.zf-q.zb,th=Math.asin(clamp((q.L-.1)/sp,0,cat?.72:.64)),dp=(q.zf-q.bz)*Math.sin(th)-(q.L-q.by)*(Math.cos(th)-1);P.by-=dp*K;P.br-=th*K;P.fl=P.fr=th*K;const hr=q.by-dp+(q.L-q.by)*Math.cos(th)-(q.bz-q.zb)*Math.sin(th);P.hl=P.hr=(th+ang(Math.max(.03,hr)))*K;P.hx+=th*.92*K;P.tx=(th+.05)*K;
    if(a==='groom'){P.fr-=1.5*K;P.hx+=(.42+Math.sin(T*7)*.1)*K;P.hy-=.35*K;P.eye=.3}if(a==='stand')P.hy+=Math.sin(T*.8)*.4*K;return 1}
  if(a==='bowp'){const th=.5,sn=Math.sin(th);P.by-=(q.bz-q.zb)*sn*K;P.br+=th*K;const h=Math.max(.05,q.L-(q.zf-q.zb)*sn);P.fl=P.fr=(ang(h)-th)*K;P.hl=P.hr=-th*K;P.hx-=.55*K;P.tx=-.2*K;return 1}
  if(a==='flop'){P.bw=1.38*K;P.by-=(q.by-q.rx*.98)*K;P.fl=P.fr=-.5*K;P.hl=P.hr=-.35*K;P.hy+=.15;P.eye=.1;return 1}
  if(a==='eat'){P.hx+=(.8+Math.sin(T*11)*.05)*K;P.hh-=Math.min(.2,q.hy*.3)*K;P.br+=.16*K;P.fl=P.fr=-.16*K;P.hl=P.hr=-.16*K;return 1}
  if(a==='pounce'){const u=clamp(c.at/.6),s=Math.sin(u*Math.PI);P.up=s*.38;P.br-=Math.cos(u*Math.PI)*.4;P.fl=P.fr=-s*1.1;P.hl=P.hr=s*.9;return 1}
  if(a==='binky'){const u=clamp(c.at/.7),s=Math.sin(u*Math.PI);P.up=s*.3;P.spin=Math.sin(u*Math.PI*2)*.5;P.fl=P.fr=-s*.8;P.hl=P.hr=s*.6;return 1}
  return 0}

/* ───── オスの たまたま ─────
   毛の生えた体とは べつの部品にして、おしりの下に ぶらさげる。体の動きの はやさの変化で ゆれる */
const TAMA={
  /* o=さがしはじめの点 d=さがす向き r=大きさ x=左右の間 l=ぶらさがる長さ fz=毛の長さ（うさぎと犬は ほとんど 毛がない） */
  bunny:(s,o)=>({o:[0,s.bones.body[1][1]-.02,s.bones.body[1][2]-.16],d:[0,-.5,-1],r:[.04,.062,.045],x:.043,l:.045,fz:0,c:mix3(PINK,hex((COATS[o.coat]||COATS.cream).c),o.coat==='white'?.1:.38)}),
  dog:(s,k)=>{const d=DOGS[k]||DOGS.shiba,z=d.rx/.15;return{o:[0,s.quad.by,s.quad.zb+.02],d:[0,-.75,-.8],r:[.035*z,.045*z,.04*z],x:.031*z,l:.05*z,fz:0,c:mix3(hex(d.k),hex('#c08a78'),d.mask?.5:.42)}},
  cat:(s,k)=>{const d=CATS[k]||CATS.kiji;return{o:[0,s.quad.by-.01,s.quad.zb],d:[0,-.42,-1],r:[.036,.038,.037],x:.031,l:.026,fz:.02,c:d.tab?mix3(hex(d.c),hex(d.u),.35):hex(d.point||d.cal?d.s:d.c)}},
  hamster:(s,v)=>({o:s.bones.body[1],d:[0,-.62,-1],r:[.062,.078,.082],x:.052,l:.03,fz:.02,c:mix3(PINK,hex({gray:'#cfcac6',white:'#f6ece0'}[v]||'#f0d2a8'),.45)})};
const tamaGeo={};
class Tama{
  constructor(c,kind,opt){this.c=c;this.kind=kind;const t=this.t=TAMA[kind](c.spec,opt),n=kind+JSON.stringify([t.c,t.r]);let G=tamaGeo[n];
    if(!G){G=tamaGeo[n]=new THREE.SphereGeometry(1,24,18);const p=G.attributes.position,k=p.count,co=new Float32Array(k*3),f=new Float32Array(k),cb=new Float32Array(k*3);for(let i=0;i<k;i++){const y=p.getY(i),w=1+(y<0?.06:-.16*y);p.setXYZ(i,p.getX(i)*t.r[0]*w,y*t.r[1],p.getZ(i)*t.r[2]*w);co.set(t.c.map(v=>v*(.86+.14*(1-y)/2)),i*3);f[i]=1;cb.set([0,-.6,-.3],i*3)}G.computeVertexNormals();G.setAttribute('color',new THREE.BufferAttribute(co,3));G.setAttribute('fur',new THREE.BufferAttribute(f,1));G.setAttribute('comb',new THREE.BufferAttribute(cb,3));G.computeBoundingSphere()}
    const p=c.cast(t.o,t.d);this.h=new THREE.Group();c.on('body',this.h,[0,p[1],p[2]]);this.y0=this.h.position.y;this.up=0;this.b=[];
    const M=Tama.m||(Tama.m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72}));
    for(const s of[1,-1]){const g=new THREE.Group(),m=new THREE.Mesh(G,M);g.position.x=s*t.x;m.position.y=-t.l;m.castShadow=m.receiveShadow=true;g.add(m);if(t.fz){const fm=furMat({len:t.fz,den:150,thick:.6,lay:.7,skin:false}),sg=shellGeo(G);fm.userData.u.uN.value=8;sg.instanceCount=8;const sh=new THREE.Mesh(sg,fm);sh.renderOrder=2;m.add(sh)}this.h.add(g);this.b.push({g,m,s,a:0,va:0,e:0,ve:0,q:0,vq:0,k:s>0?118:104})}
    this.p=null;this.v=V3();this.w=V3()}
  center(){return this.w}
  /* さわられて ぷるん */
  poke(){for(const b of this.b){b.va+=6+Math.random()*3;b.ve+=b.s*(3+Math.random()*3);b.vq-=3.5}}
  step(dt){if(!(dt>0))return;const c=this.c,k=c.g.scale.x,w=this.h.getWorldPosition(this.w);let ax=0,ay=0,az=0;
    if(this.p){const v=V3().subVectors(w,this.p).multiplyScalar(1/dt);if(v.length()<7){const a=V3().subVectors(v,this.v).multiplyScalar(1/Math.max(dt,.016)),L=14,y=c.g.rotation.y+c.in.rotation.y,cs=Math.cos(y),sn=Math.sin(y);ax=clamp(a.x*cs-a.z*sn,-L,L);az=clamp(a.x*sn+a.z*cs,-L,L);ay=clamp(a.y,-L,L);this.v.copy(v)}else this.v.set(0,0,0)}
    this.p=(this.p||V3()).copy(w);
    /* 床に めりこまない */const low=w.y-(this.t.l+this.t.r[1])*k-c.g.position.y-c.in.position.y,need=clamp(this.up-low/k,0,.14);this.up+=(need-this.up)*Math.min(1,dt*14);this.h.position.y=this.y0+this.up;
    /* 歩くと 足の運びに あわせて 左右に ふれる */const mv=clamp(c.sp/1.1),ph=c.ph*Math.PI,wk={bunny:.12,hamster:1.6}[this.kind]||.26;
    const st=c.st,a0=clamp(-(st.br||0)*.8,-.35,.6)+Math.sin(ph*2)*wk*.55*mv,e0=clamp(-(st.bw||0)*.45,-.5,.5)+Math.sin(ph)*wk*mv,n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;
    for(const b of this.b){for(let i=0;i<n;i++){b.va+=((a0-b.a)*b.k+(az-ay*.25)*5.5-b.va*4.2)*h;b.a+=b.va*h;b.ve+=((e0-b.e)*b.k*1.1-ax*5.5-b.ve*7.5)*h;b.e+=b.ve*h;b.vq+=(-b.q*210+ay*1.5-b.vq*6)*h;b.q+=b.vq*h}
      b.a=clamp(b.a,-.75,.95);b.e=clamp(b.e,-.8,.8);b.q=clamp(b.q,-.22,.28);b.g.rotation.set(b.a,0,b.e);b.g.scale.set(1-b.q*.4,1+b.q,1-b.q*.4)}}
}
/* オスに する・メスに する。こうさぎは まだ 目立たない */
function setMale(c,kind,opt,on){if(c.tama){c.tama.h.parent.remove(c.tama.h);c.tama=null}if(on&&TAMA[kind]&&!(kind==='bunny'&&!opt.age))c.tama=new Tama(c,kind,opt)}
