'use strict';
// The excavated sloped earthworks, brick skin, stone posts and dragon-head drains
// inform these details. The approach combines the game's axial stair with two
// flanking walks. Their curve, ornament and shortened lengths are interpretive.
function longweiProfile(t){
 return [20+23*t-1.13*Math.sin(2*Math.PI*t),10.21-10.04*t,4.91-.71*t]
}
// Clear a flanking wall only when the ground-level camera looks back across
// it. A soft margin on both its footprint and the camera's reach lets the view
// rise before occlusion, and leaves the player's stored pitch unchanged.
function longweiTilt(x,z,y,phi,span,pitch){
 const u=x-1385,d=Math.abs(u);
 if(d<8||d>94||z< -124||z> -23||pitch>=1.19||y>5.2||span>95)return pitch;
 const ease=a=>{a=clamp(a,0,1);return a*a*(3-2*a)};
 // Do not follow the slope with the camera when the traveller is on it.
 // Only the low, outside approach needs extra headroom over the lamp finials.
 const [centre,grade,half]=longweiProfile(clamp((z+88)/39,0,1));
 const outside=ease((Math.abs(d-centre)-half+.64)/1.27);
 const weight=ease((d-8)/6)*ease((94-d)/10)*ease((z+124)/9)*ease((-23-z)/7)*ease((5.2-y)/2.5)*ease((95-span)/21)*outside;
 if(!weight)return pitch;
 const range=Math.min(51,span*Math.cos(pitch)+3),dx=Math.sin(phi),dz=Math.cos(phi);
 let rise=0;
 for(let r=1.7;r<=range;r+=.37){
  const v=z+dz*r;
  if(v< -93||v> -47)continue;
  const [a,h,w]=longweiProfile(clamp((v+88)/39,0,1));
  if(h<1)continue;
  const gap=Math.abs(Math.abs(u+r*dx)-a)-w;
  if(gap>3.2)continue;
  const coverage=ease((3.2-gap)/3.12)*ease((v+93)/5)*ease((range-r)/6);
  const required=Math.min(1.19,Math.atan2(h+5.94-y,r));
  rise=Math.max(rise,(required-pitch)*coverage*ease((h-1)/2))
 }
 return pitch+weight*rise
}
function longweiGround(x,z,h){
 const u=Math.abs(x-1385);
 if(z< -93||z> -48||u>50)return h;
 if(z>=-89.54&&z<=-88&&u>6.8&&u<=43.55)h=Math.max(h,10.21);
 if(z>=-89.5&&z<=-73.5&&u<6.8){
  const r=(z+89.5)/16;
  h=Math.max(h,u<1.94?10.695-10.2*r:10.263-.408*Math.floor(r*25))
 }
 if(z>=-88&&z<=-49&&u>11){
  const [c,y,w]=longweiProfile((z+88)/39),d=Math.abs(u-c);
  if(d>w-.98&&d<w+.11)return -1;
  if(d<=w-.98)return y
 }
 if(z>=-88.53&&z<=-73.21&&u>6.47&&u<7.82)return -1;
 if(z>=-89.34&&z<=-88.11&&((u>7.2&&u<14.68)||(u>25.3&&u<43.4)))return -1;
 return h
}
function carveLongwei(){
 const C=1385,keep=seed;
 seed=901787;
 const milk=0xeadabc,ash=0xbaa78b,flint=0x82766a,slate=0x516164,deep=0x313c46;
 const brass=0xc18b45,leaf=0xd7b36f,amber=0xf5d090,lacquer=0x9c3924,teal=0x2a605e;
 const sides=[-1,1];
 const put=(name,x,y,z,w=1,h=1,d=1,r=0,rad=3,lod='near')=>add('lw'+name,C+x,y,z,w,h,d,r,0xffffff,-1,undefined,lod,rad);
 // A continuous load-bearing surface replaces the coarse stepped boxes. Retain
 // the original central stair collisions and remove just its floating decoration.
 function oldPart(p){
  const [x,y,z,r,w,h,d]=p.data,u=Math.abs(x-C);
  if(z< -90.2||z> -48.1||u>49)return false;
  if(p.name==='cube'){
   if(u<.01&&z>=-89.2&&(y>0&&w<=6.53&&h<.11))return true;
   if(Math.abs(u-7)<.01&&w===.7&&d===1.3)return true;
   if(u<.01&&y===0&&w===14&&d===.67){
    // Drop the old visible cap and keep its footprint for central stair physics.
    p.data[5]-=.129;
    return false
   }
   if(z===-89.8&&y>=10.2&&u>=13.9&&u<=42.1&&d<=.44)return true;
   if(z>=-88&&z<=-49){
    const v=Math.abs(u-(20+(z+88)*23/39));
    if(v<.01&&w===10&&d===1.24)return true;
    if(Math.abs(v-4.73)<.01&&(w===.65||w===.74))return true;
   }
  }
  // The former diagonal file of courtiers now follows the actual elevation in dressHonour.
  if(z> -88&&z< -49&&p.name==='sprite'&&p.data[11]===8&&Math.abs(u-(20+(z+88)*23/39))<.01)return true;
  return false
 }
 for(const cell of world.values()){
  if(Math.abs(cell.x-C)>76||cell.z< -117||cell.z> -23)continue;
  const n=cell.items.length;
  cell.items=cell.items.filter(p=>!oldPart(p));
  count-=n-cell.items.length
 }
 // A tapered beam with level end cuts, for uncanted rails and raking cornices.
 function beam(m,a,b,w,h,c,mode=0){
  const [x,y,z]=a,[X,Y,Z]=b,L=Math.hypot(X-x,Z-z)||1;
  const dx=(Z-z)*w*.5/L,dz=(x-X)*w*.5/L;
  const p=(s,k,l)=>[(s?X:x)+k*dx,(s?Y:y)+l*h,(s?Z:z)+k*dz];
  m.quad(p(0,-1,1),p(1,-1,1),p(1,1,1),p(0,1,1),c,mode);
  m.quad(p(0,1,0),p(1,1,0),p(1,-1,0),p(0,-1,0),c,mode);
  for(let s of sides){
   let j=s>0?1:0;
   m.quad(p(j,s,0),p(1-j,s,0),p(1-j,s,1),p(j,s,1),c,mode);
   m.quad(p(j,-s,0),p(j,s,0),p(j,s,1),p(j,-s,1),c,mode)
  }
 }
 // Chiselled lotus petals, faceted roundels and curling twin honeysuckle stems.
 // Map a local plane into the facade or the top of the ceremonial treads.
 function blossom(m,P,r,light,dark,leaves=false){
  const q=(pts,c)=>m.quad(...pts.map(([u,v,h])=>P(r*u,r*v,r*h)),c);
  for(let i=0;i<8;i++){
   let a=PI*i/4,b=a+PI/4;
   const p=(t,l,h)=>[Math.cos(t)*l,Math.sin(t)*l,h];
   q([p(a,.76,0),p(a,.84,0),p(b,.84,0),p(b,.76,0)],i>3?dark:light);
   // Split petals around a raised arris, with a rolled edge turned back on itself.
   const stem=p(a,.13,.045),tip=p(a,.735,.064),ridge=p(a,.479,.158);
   const col=i>0&&i<=4;
   for(const s of sides){
    const lip=p(a+s*.194,.644,.091),back=p(a+s*.334,.46,.071),root=p(a+s*.39,.204,.029);
    q([stem,root,back,ridge],(s>0)===col?light:dark);
    q([ridge,back,lip,tip],(s>0)===col?light:dark);
    q([lip,p(a+s*.336,.651,.032),p(a+s*.383,.469,.028),back],s>0?flint:leaf)
   }
   q([p(a,.175,.12),p(b,.175,.12),[0,0,.194],[0,0,.194]],i>3?brass:amber);
   for(let j=0;j<3;j++){
    const t=a+j*PI/12;
    q([p(t-.047,.895,.03),p(t,.847,.014),p(t+.047,.895,.03),p(t,.947,.069)],i>3?dark:light)
   }
  }
  if(!leaves)return;
  for(const s of sides){
   const pts=[[.76,0],[1.08,.31],[1.35,.35],[1.54,.14],[1.52,-.12],[1.29,-.21],[1.12,-.08],[1.27,.08]];
   for(let i=0;i<pts.length-1;i++){
    const [x,y]=pts[i],[u,v]=pts[i+1],k=Math.atan2(v-y,u-x),dx=.052*Math.sin(k),dy=.052*Math.cos(k);
    q([[s*(x+dx),y-dy,.011],[s*(u+dx),v-dy,.011],[s*(u-dx),v+dy,.072],[s*(x-dx),y+dy,.072]],i>4?dark:light)
   }
   for(let t of sides)q([[s*.84,t*.31,.01],[s*1.44,t*.51,.01],[s*1.65,t*.7,.01],[s*1.02,t*.58,.09]],t<0?dark:light)
  }
 }
 model('lwPost',m=>{
  for(let [y,w,h,c] of [[0,.78,.13,flint],[.13,.69,.14,ash],[.27,.58,.13,milk],[.4,.47,.92,ash],[1.32,.6,.13,flint],[1.45,.68,.105,milk],[1.56,.39,.13,teal],[1.69,.53,.139,ash],[1.825,.42,.174,milk],[1.99,.23,.14,leaf]]){
   m.box(0,y,0,w,h,w,c)
  }
  for(let s of sides){
   m.box(.237*s,.5,0,.032,.69,.26,flint);
   m.box(.263*s,.64,0,.026,.41,.071,milk);
   m.box(0,.5,.237*s,.26,.69,.032,flint);
   m.box(0,.65,.261*s,.071,.41,.027,milk);
   m.box(s*.226,1.65,0,.2,.19,.15,milk);
   m.box(0,1.65,s*.226,.15,.19,.2,milk)
  }
 });
 model('lwBeacon',m=>{
  for(let [y,w,h,c] of [[0,.65,.16,deep],[.16,.86,.13,brass],[.29,1.07,.104,teal],[.394,.77,.13,leaf],[1.54,1.16,.14,deep],[1.68,.91,.115,teal],[1.795,.61,.13,slate],[1.925,.33,.13,brass],[2.055,.169,.195,amber]]){
   m.box(0,y,0,w,h,w,c)
  }
  m.box(0,.505,0,.758,1.04,.766,0xffbb5d,4);
  for(let s of sides)for(let k of sides){
   m.box(.398*s,.467,k*.398,.087,1.12,.087,deep);
   m.box(.398*s,1.481,k*.398,.137,.091,.137,brass);
   m.box(.511*s,1.684,k*.511,.16,.105,.16,brass);
   m.box(.546*s,1.786,k*.546,.075,.094,.075,amber);
   if(k===1)for(let j=-1;j<=1;j++){
    let x=.398*s,w=.339-Math.abs(j)*.158,y=1.005+j*.107;
    m.box(x,y,0,.05,.114,w,0x9a3e1b);
    m.box(0,y,x,w,.114,.054,0x9a3e1b)
   }
  }
  for(const y of [.69,1.338])m.box(0,y,0,.818,.049,.818,0x8b5c31)
 });
 model('lwChi',m=>{
  // Projecting open-jawed spout. The dark groove carries runoff clear of the wall.
  m.box(0,-.46,.37,.86,.52,1.09,ash);
  m.box(0,-.59,.98,.96,.18,.91,milk);
  m.box(0,-.405,1,.74,.139,.84,deep);
  m.box(0,-.271,1.04,.98,.21,.91,milk);
  m.box(0,-.065,.59,.97,.23,.95,ash);
  for(let s of sides){
   m.box(s*.45,-.57,.51,.257,.67,.49,flint);
   m.box(s*.415,.106,.39,.207,.354,.26,milk);
   m.box(s*.357,.038,1.064,.246,.237,.211,deep);
   m.box(s*.357,.121,1.186,.12,.105,.059,amber);
   m.box(s*.289,-.069,1.369,.207,.177,.21,flint);
   m.box(s*.402,-.358,1.326,.109,.141,.101,milk);
   m.box(s*.499,.297,.28,.112,.21,.357,leaf);
   m.box(s*.507,-.256,.622,.186,.197,.756,milk);
   m.box(s*.503,-.136,.806,.229,.137,.516,ash);
   m.box(s*.335,-.008,1.451,.084,.068,.092,slate);
   m.box(s*.528,.172,.171,.11,.131,.544,flint);
   m.box(s*.629,.152,.132,.118,.119,.35,milk)
  }
 });
 model('lwLotus',m=>blossom(m,(x,y,z)=>[x,y,z],1,milk,0x9c814f,true));
 model('lwFloret',m=>blossom(m,(x,y,z)=>[x,y,z],1,leaf,0x936c41));
 
 function post(x,y,z,scale=1,lit=false,angle=0){
  put('Post',x,y,z,scale,lit?scale*.76:scale,scale,angle,3,'mid');
  if(lit){
   const by=y+1.5*scale;
   put('Beacon',x,by,z,scale,scale,scale,angle,4,'mid');
   sprite(61,C+x,by-2.41*scale,z,6.8*scale,6.8*scale,'lane');
   pool(C+x,z,4,4,.48,1)
  }
 }

 // A single raking rail bay. Ends mitre into the stone posts. Light passes
 // through the stepped square openings and reflects off the bronze collars.
 function panel(m,a,b,scale,stoneOnly=false){
  const interp=(t,h)=>a.map((v,k)=>v+(b[k]-v)*t+(k===1?h*scale:0));
  const line=(t0,t1,y,d,w,c,mode=0)=>beam(m,interp(t0,y),interp(t1,y),w*scale,d*scale,c,mode);
  line(0,1,-.09,.31,.51,flint,9);
  line(0,1,.19,.09,.54,ash);
  line(0,1,.29,.12,.33,milk);
  line(0,1,1.064,.127,.22,stoneOnly?flint:slate);
  line(0,1,1.185,.149,.338,stoneOnly?ash:teal);
  line(0,1,1.333,.066,.35,milk);
  for(let s of sides){
   const i=.5+s*.246,ij=.5+s*.119;
   m.box(...interp(i,.41),.146*scale,.661*scale,.146*scale,ash);
   m.box(...interp(i,.9),.207*scale,.164*scale,.207*scale,milk);
   line(i,ij,.642,.09,.16,stoneOnly?ash:brass);
   m.box(...interp(ij,.642),.095*scale,.419*scale,.095*scale,stoneOnly?ash:brass)
  }
  const loc=interp(.5,.724);
  for(let s of sides){
   let end=interp(.5+s*.088,.709),mid=interp(.5,.714);
   for(let k of sides)beam(m,end,[mid[0],mid[1]+k*.285*scale,mid[2]],.117,.08,stoneOnly?ash:brass)
  }
  m.box(...loc,.14,.14,.14,stoneOnly?milk:amber)
 }
 // Smooth, slightly tapered carriers on each side of the stairs. Retaining
 // walls are battered, with a limestone water table below the grey brick skin.
 for(let s of sides){
  const ramp=s<0?'West':'East';
  const point=(t,lateral=0,h=0)=>{
   const [x,y]=longweiProfile(t);return [s*x+lateral,y+h,-88+t*39]
  };
  const edge=(t,j,off=0,h=0)=>point(t,j*(longweiProfile(t)[2]+off),h);
  const postPoint=(t,j)=>edge(t,j,-.408);
  const count=12;
  model('lw'+ramp,m=>{
   for(let i=0;i<48;i++){
    const a=i/48,b=(i+1)/48;
    m.quad(edge(b,-1),edge(b,1),edge(a,1),edge(a,-1),i%4?0xbdaa90:0xa79985,9);
    for(let j of sides){
     const at=(t,r)=>edge(t,j,-r);
     const A=j>0?b:a,B=j>0?a:b,p=at(A,0),q=at(B,0);
     const bottom=([x,y,z])=>[x+j*y*.076,-.01,z];
     m.quad(bottom(p),bottom(q),q,p,i%9?0x998a7a:0x928171,9,2,2);
     if(i<45){
      let f=bottom(p),g=bottom(q);f[1]=g[1]=.096;
      beam(m,f,g,.33,.25,slate,9);f[1]=g[1]=.346;
      beam(m,f,g,.349,.097,ash)
     }
     const rule=(r,h,w,d,col,mode=0)=>beam(m,edge(a,j,-r,h),edge(b,j,-r,h),w,d,col,mode);
     rule(.032,-.41,.318,.23,flint,9);
     rule(.046,-.192,.367,.088,milk);
     rule(.045,-.104,.384,.124,slate);
     rule(1.18,.016,.167,.031,slate);
     rule(1.18,.048,.046,.008,leaf);
     rule(1.44,.014,.076,.012,flint);
     rule(1.74,.014,.061,.011,flint)
    }
    // Cross joints in the original long paving stones, plus short chisel marks.
    if(i%4===0){
     const groove=(p,q,y,col)=>m.quad(edge(a,-1,-p,y),edge(a,-1,-q,y),edge(a+.00147,-1,-q,y),edge(a+.00147,-1,-p,y),col,0,1,1,[0,1,0]);
     groove(.53,longweiProfile(a)[2]*2-.61,.014,0x968776)
    }
   }
   m.quad(edge(1,-1,0,-.21),edge(1,1,0,-.21),edge(1,1),edge(1,-1),ash);
   for(let j of sides)for(let i=0;i<count;i++)panel(m,postPoint(i/count,j),postPoint((i+1)/count,j),.96);
   // Slightly projecting vertical quoins and a pale drip course beneath
   // the moulded coping break the long mass without painting it gold.
   for(let j of sides)for(let i=0;i<10;i++){
    const t=i/count,[u,y,v]=edge(t,j);
    const length=y-.723;
    if(i%2===0){
     for(let k=0;k<5;k++){
      const g=.424+k*length/5,width=.652-.05*k;
      m.box(u+j*(y-g)*.079,g,v,width,length/5-.042,.809,k%2?0x928571:0xafa18c,9);
      m.box(u+j*(y-g)*.079,g-.066,v,width+.062,.087,.838,flint)
     }
     m.box(u+j*(y-.496)*.079,.329,v,.76,.31,.986,ash,9)
    }
    for(let n=0;n<4;n++){
     const q=t+n/48,p=(t,h)=>edge(t,j,h*.076,-h);
     beam(m,p(q,.939),p(q+1/48,.939),.131,.081,ash);
     beam(m,p(q,1.098),p(q+1/48,1.098),.107,.14,slate)
    }
   }
  });
  put(ramp,0,0,0,1,1,1,0,104,'');
  for(let j of sides)for(let i=0;i<=count;i++){
   const t=i/count,[x,y,z]=postPoint(t,j),onOuter=j===s;
   const [a,_,b]=postPoint(t+.001,j),rot=Math.atan2(a-x,b-z);
   post(x,y,z,i===0||i===count?1.15:.993,i===count||i===0||i%3===0&&onOuter,rot);
   if(i>0&&i<10&&i%2===0){
    const [u,h,v]=edge(t,j,.03);
    put('Chi',u,h-.37,v,.85,.85,.85,rot+j*PI/2)
   }
  }
  for(let i=1;i<count;i+=2){
   const t=i/count,[x,y,z]=point(t);
   const [u,v,w]=point(t+.002);
   const k=Math.atan2(u-x,w-z);
   // A stone-and-brass rosette centred on the shallow grade.
   const part='RampCoin'+ramp+i;
   model('lw'+part,m=>{
    const P=(a,b,h)=>[a*Math.cos(k)-b*Math.sin(k),b*.25744*Math.cos(k)+a*.25744*Math.sin(k)+h,-a*Math.sin(k)-b*Math.cos(k)];
    for(const [r,h,c] of [[1.21,.025,slate],[1.1,.03,leaf],[1.04,.037,0x726658]]){
     m.quad(P(-r,0,h),P(0,-r,h),P(r,0,h),P(0,r,h),c)
    }
    blossom(m,(a,b,h)=>P(a*1.038,b*1.038,.055+h),1,0xf1d7a0,0xad8c62)
   });
   put(part,x,y,z)
  }
 }
 // An axial stair in three belts. Broad pale outer steps, dark keyed edges,
 // and a continuous narrow floral relief over an inset panel of warm stone.
 model('lwSteps',m=>{
  for(let i=0;i<25;i++){
   const y=10.24-.408*i,z=-89.18+.64*i;
   const t=i%3===0?0xb6a791:i%3===1?0xccbba0:0xc9baa8;
   for(const j of sides){
    m.box(4.46*j,y-.147,z,5.4,.17,.645,t,9);
    m.box(4.46*j,y-.141,z+.316,5.48,.128,.109,flint);
    m.box(4.46*j,y-.066,z+.348,5.45,.103,.075,milk);
    m.box(4.46*j,y-.419,z+.344,5.38,.279,.045,ash,9);
    m.box(j*5.98,y+.023,z,.25,.008,.638,slate);
    m.box(j*5.98,y+.031,z,.088,.007,.638,leaf);
    m.box(j*4.32,y+.023,z,.033,.013,.62,flint);
   }
  }
  for(let j of sides)for(let i=0;i<6;i++){
   const pt=i=>[7.039*j,10.25-1.691*i,-89.18+i*2.67];
   panel(m,pt(i),pt(i+1),1.05,true);
   const low=pt(i);low[1]-=.51;
   const high=pt(i+1);high[1]-=.51;
   beam(m,low,high,.8,.559,flint,9)
  }
  const top=(x,t,h)=>[x,10.527-10.2*t+h,-89.5+16*t];
  m.quad(top(-1.9,1,-.197),top(1.9,1,-.197),top(1.9,1,.245),top(-1.9,1,.245),flint,9);
  const face=(l,r,h,c,a=0,b=1)=>m.quad(top(l,b,h),top(r,b,h),top(r,a,h),top(l,a,h),c);
  face(-1.899,1.899,.078,slate);
  face(-1.75,1.75,.096,ash);
  face(-1.53,1.53,.112,0x876850);
  for(let j of sides){
   beam(m,top(j*1.86,0,-.18),top(j*1.86,1,-.18),.186,.37,flint,9);
   beam(m,top(j*1.84,0,.186),top(j*1.84,1,.186),.19,.093,milk);
   face(j*1.58-.04,j*1.58+.04,.123,amber);
  }
  // The long floral spine is book-matched like a single run of cut stones.
  // Four large roundels alternate with smaller buds on scalloped palmettes.
  for(let i=0;i<8;i++){
   const P=(x,y,h)=>top(x,(i+.5)/8-y*.0625,h+.16);
   const small=i===1||i===3||i===4||i===6;
   face(-1.48,1.48,.128,small?0x5a5448:0x705d4c,i/8+.002,(i+1)/8-.002);
   blossom(m,P,small?.629:.88,small?amber:milk,0xc1975e,!small);
   for(let j of sides){
    for(let k of sides){
     const u=1.14*j,v=.72*k;
     m.quad(P(u-.199,v,.02),P(u,v-.113,.02),P(u+.199,v,.02),P(u,v+.113,.02),leaf);
     if(small){
      const Q=(r,t,h)=>P(j*r,k*t,h);
      m.quad(Q(.49,.37,.03),Q(.55,.56,.03),Q(1.027,.75,.03),Q(.86,.481,.058),milk);
      m.quad(Q(.49,.37,.03),Q(.86,.481,.058),Q(1.027,.75,.03),Q(.866,.583,.01),flint);
      m.quad(Q(.87,.089,.02),Q(1.352,.51,.02),Q(1.19,.44,.062),Q(.702,.171,.024),brass)
     }
    }
    if(small)blossom(m,(u,v,h)=>P(u*.352+j*.991,v*.352,.034+.6*h),1,milk,brass);
    else for(let k of sides)m.quad(P(j*.39,k*.81,.015),P(j*.435,k*.943,.024),P(j*.807,k*.844,.012),P(j*.637,k*.75,.026),amber)
   }
  }
 });
 put('Steps',0,0,0,1,1,1,0,99,'');
 for(let s of sides){
  for(let i=0;i<=6;i++)post(7.039*s,10.25-1.691*i,-89.18+i*2.67,i===0||i===6?1.21:1.09,i===0||i===6);
  put('Chi',7.039*s,.89,-73.12,1.14,1.14,1.14)
 }

 // The tall terrace carries a set-back upper storey. Keep the landing continuous
 // where the two sloping walks cross the lip of the older low podium.
 model('lwPanel',m=>{
  m.box(0,.02,.014,1,.959,.121,0x746556,9);
  m.box(0,.114,.101,.91,.773,.086,0x4c5153);
  for(let s of sides){
   m.box(.475*s,.029,.086,.054,.945,.149,ash,9);
   m.box(.424*s,.122,.187,.012,.759,.071,leaf);
   m.box(0,.479+.428*s,.164,.988,.056,.117,milk);
   m.box(0,.485+.374*s,.203,.879,.017,.11,leaf);
   for(let k of sides){
    m.box(.355*s,.48+k*.257,.178,.124,.025,.119,brass);
    m.box(.309*s,.427+k*.293,.178,.017,.11,.115,brass)
   }
  }
 });
 model('lwFace',m=>{
  for(let s of sides){
   m.box(25.17*s,8.29,-88.876,36.7,1.914,1.79,ash,9);
   m.box(25.17*s,9.89,-88.841,36.75,.316,1.969,0xc8b394,9);
   m.box(27.6*s,.119,-87.946,41.7,7.953,.148,0x937e64,9);
   for(let [y,h,d,c] of [[.12,.32,.68,slate],[.44,.19,.78,milk],[.63,.15,.58,flint],[7.29,.31,.57,flint],[7.59,.13,.64,milk],[7.73,.2,.68,deep],[7.93,.31,.81,ash]]){
    m.box(27.61*s,y,-87.899,41.7,h,d,c,9)
   }
   for(let [a,b,n] of [[7.16,14.99,2],[25.09,43.03,5]]){
    let pt=i=>[s*(a+(b-a)*i/n),10.22,-88.764];
    for(let i=0;i<n;i++)panel(m,pt(i),pt(i+1),.94);
    const stop=b<20?0:1,corner=pt(stop?n:0),join=[stop?43.04*s:7.035*s,10.22,-89.18];
    const rampEnd=[stop?24.5*s:15.5*s,10.21,-88];
    const next=pt(stop?0:n);
    for(const [p,q] of [[corner,join],[next,rampEnd]]) for(const h of [.24,1.21])beam(m,[p[0],p[1]+h,p[2]],[q[0],q[1]+h,q[2]],.261,.163,h>1?teal:ash)
   }
   for(let a of [7.51,16.72,25.59,36.45,47.42]){
    m.box(a*s,.64,-87.67,.983,6.91,.76,ash,9);
    m.box(a*s,.83,-87.219,.41,6.26,.166,flint);
    for(let y of [.75,6.77,7.39]){
     m.box(a*s,y,-87.395,1.406,.35,.791,flint,9);
     m.box(a*s,y+.255,-87.315,1.605,.172,.856,milk,9)
    }
   }
  }
 });
 put('Face',0,0,0,1,1,1,0,103,'');
 for(let s of sides){
  for(let [a,b,n] of [[7.16,14.99,2],[25.09,43.03,5]]){
   for(let i=0;i<=n;i++){
    const u=s*(a+(b-a)*i/n);
    if(!(a<10&&i===0))post(u,10.21,-88.764,.98,b>30&&i===n);
    if(i>0&&i<n||b>30&&i===n)put('Chi',u,9.661,-87.969,1,1,1)
   }
  }
  for(const [a,w] of [[12.12,8.21],[31.02,9.89],[41.89,9.87]]){
   put('Panel',s*a,.893,-87.836,w,6.33,1,0,9,'mid');
   put('Lotus',s*a,4.019,-87.536,w*.257,2.37,1.66,0,6,'mid');
   for(let j of sides)put('Floret',s*(a+j*w*.324),4.03,-87.398,.449,.584,.9)
  }
  for(let a of [7.51,25.59,36.45,47.42]){
   put('Chi',a*s,7.847,-86.955,1.26,1.26,1.26);
   for(let t of [-1,0,1])put('Floret',a*s,3.868+t*1.622,-87.101,.391,.682,.71)
  }
 }
 seed=keep
}
