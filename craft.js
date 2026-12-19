'use strict';
// Metre-scale kits. Front is local +Z. All include a lightweight skyline mesh.
const slate=0x364153, ochre=0x9c522d, walnut=0x542d25, chalk=0xf3dfba, jade=0x28625e;
const kits={
 lodge:[0x4c5360,0xaa552d,0x68281e], weave:[0x424d63,0xf4d9a6,0x813222],
 scribe:[0x334959,0xf0e1c8,0x4e342b], granary:[0x726352,0xac6e3c,0x673e25],
 stable:[0x9d7847,0x996339,0x54322c], villa:[0x364c5a,0xffdeb1,0x862e20],
 courtly:[0x216464,0xc45432,0x962f1e], chapel:[0x425361,0xf5c97f,0x75372a],
 tavern:[0x405567,0x894028,0x62261e], kiln:[0x744f43,0xc68159,0x552f26],
 library:[0x314354,0xdbb582,0x822e21], watch:[0x505266,0xdbb777,0x753223],
 gallery:[0x465660,0xf3c681,0x9b3220], gazebo:[0x276057,0xf4c881,0xa7341f],
 shrine:[0x40546a,0xc5592e,0x8c261a], belfry:[0x214d56,0xf3c374,0xbd361e]
};
function radial(m,y,r,h,sides,c,accent,low){
 function pt(i,l,v){let a=(i+.5)*TAU/sides;return [l*Math.cos(a),v,l*Math.sin(a)]}
 for(let i=0;i<sides;i++){
  let a=[pt(i,r,y+.34),pt(i,r*.63,y+h*.19),pt(i,r*.24,y+h*.65),pt(i,0,y+h)],
      b=[pt(i+1,r,y+.34),pt(i+1,r*.63,y+h*.19),pt(i+1,r*.24,y+h*.65),pt(i+1,0,y+h)];
  for(let k=0;k<3;k++){
   const n=[Math.cos((i+1)*TAU/sides)*.6,1,Math.sin((i+1)*TAU/sides)*.6];
   m.quad(a[k],b[k],b[k+1],a[k+1],c,1,r*4,6,n);
   if(!low)m.quad(a[k],a[k+1],a[k+1].map((v,j)=>j==1?v+.15:v),a[k].map((v,j)=>j==1?v+.15:v),accent,0,1,1,n)
  }
  if(!low)m.quad(pt(i,r,y),pt(i+1,r,y),b[0],a[0],accent);
 }
 m.box(0,y+h,0,.33,.54,.33,gold);
}
function gabled(m,y,w,d,h,c,wall,low){
 let a=w/2,b=d/2;
 for(let side of [-1,1]){
  let p=(t,s)=>[s*a,y+(t*.62+t*t*.38)*h,side*b*(1-t)];
  for(let t of [0,.5])m.quad(p(t,-1),p(t,1),p(t+.5,1),p(t+.5,-1),c,1,42,8,[0,.82,side*(.57+t)]);
  if(!low){
   let x=side*(a-.52);
   m.quad([x,y,-b+.44],[x,y,b-.44],[x,y+h,0],[x,y+h,0],wall,7,1,1,[side,0,0]);
   m.box(x,y,0,.18,h,.22,walnut);
   m.box(0,y-.15,b*side,w,.21,.19,0x292933);
   for(let s of [-1,1])for(let j of [0,.5]){
    let t=p(j,s),v=p(j+.5,s);
    m.quad(t,v,[v[0],v[1]+.17,v[2]],[t[0],t[1]+.17,t[2]],0x989392);
   }
  }
 }
 m.box(0,y+h,0,w+.2,.22,.28,0x737071);
}
function railing(m,y,z,w,c){
 for(let i=0;i<=12;i++)m.box((i/12-.5)*w,y,z,.09,.83,.12,c);
 m.box(0,y+.79,z,w+.26,.095,.16,c);m.box(0,y+.23,z,w,.12,.12,c)
}
function structure(m,k,low){
 let [tile,plaster,beam]=kits[k],B=(...a)=>m.box(...a);
 if(['gazebo','belfry','shrine'].includes(k)){
  let num=k=='shrine'?4:k=='belfry'?2:1;
  B(0,0,0,8,.65,8,0xd5b692);
  for(let i=0;i<num;i++){
   const r=4.9-i*.59,y=.65+i*3.6;
   if(k=='shrine')B(0,y,0,r,3.47,r,plaster);
   for(let j=0;j<8;j++){
    let a=TAU*(j+.5)/8;
    B(Math.cos(a)*r*.75,y,Math.sin(a)*r*.75,.24,3.32,.24,beam);
   }
   if(k=='belfry'&&i==1){B(0,y+1,0,1.72,1.98,1.7,0x9b733e);B(0,y+.69,0,2,.4,1.97,gold)}
   if(k=='shrine'&&!low)for(let s of [-1,1])B(0,y+.57,r*s*.5,r*.63,2,.12,gold,6);
   radial(m,y+3.07,r,i==num-1?3.4:1.66,8,tile,gold,low);
  }
  return
 }
 const raised=['courtly','granary','chapel','library'].includes(k);
 const double=['tavern','watch','villa','library','lodge'].includes(k);
 const open=['gallery','stable','watch'].includes(k);
 const merchant=['weave','lodge','tavern','scribe','kiln'].includes(k);
 const hip=['courtly','gallery','chapel','library','villa','watch'].includes(k);
 let floor=raised?1.06:.38;
 B(0,0,0,9.78,floor,6.9,raised?0xd7b38f:0x9c704f,9);
 if(!low)for(let i=0;i<3;i++)B(0,0,3.46+i*.35,3.3-i*.22,floor*(3-i)/3,.4,0xd9b995,9);
 for(let f=0;f<=+double;f++){
  let y=floor+4*f,w=f?7.72:8.84,d=f?4.28:5.26,t=f?3.2:3.66;
  if(!open||f){
   B(0,y,merchant&&!f?-.55:0,w,t,merchant&&!f?d-1.1:d,plaster,k=='granary'?8:10);
  }else if(k=='stable') B(0,y,-2.52,w,t,.24,plaster,8);
  if(f)B(0,y-.33,0,9.9,.41,6.62,beam);
  if(!low){
   if(f)for(let s of [-1,1])railing(m,y,s*3.22,9.7,beam);
   const bays=k=='granary'?6:merchant?4:5;
   for(let side of [-1,1]){
    let front=side>0&&merchant&&!f,z=side*d*.5-(front?1.1:0);
    for(let j=0;j<=bays;j++){
     let x=w*(j/bays-.5),p=side*(d*.5+.25);
     B(x,y,p,.204,t,.24,beam,8);
     B(x,y,p,.31,.27,.34,0xb49b7c,9);
     if(hip){
      B(x,y+t-.59,p,.53,.2,.54,0x96613a);
      B(x,y+t-.38,p,.74,.2,.75,j%2?jade:beam);
     }
     if(j==bays||open&&!f)continue;
     x+=w/bays*.5;
     let entry=!f&&Math.abs(x)<1.1;
     if(front){
      B(x,y+1,z+.075,w/bays-.09,1.66,.15,0x372029);
      B(x,y+.11,z+.69,w/bays-.05,.84,1.15,walnut,8);
      B(x,y+.94,z+.78,w/bays-.02,.18,1.31,ochre,8);
      for(let l=-1;l<=1;l++)B(x+l*.51,y+1.11,z+1.08,.4,.19+.15*(l+1),.31,[0xc46536,0xf1bf78,0x74a299][(l+j+1)%3]);
     }else if(k=='granary'){
      B(x,y+.19,z+side*.07,w/bays-.09,2.59,.15,entry?walnut:0xad7048,8);
      for(let l of [.4,2.45])B(x,y+l,z+side*.18,w/bays-.06,.11,.12,beam)
     }else{
      B(x,y+(entry?0:.8),z+side*.07,w/bays-.24,entry?2.79:1.93,.19,entry?0x3b2323:0xffce80,entry?12:6);
      B(x,y+.7,z+side*.19,w/bays-.2,.14,.23,beam)
     }
    }
    B(0,y+t-.24,side*(d*.5+.26),w+.72,.32,.59,beam,8);
    B(0,y+2.76,side*(d*.5+.29),w+.42,.12,.31,hip?gold:0xc58042);
    if(!open||f){
     B(side*w*.5,y+.86,-.38,.15,1.64,1.96,0xfeca72,6);
     for(let j of [-1,1])B(side*(w*.5+.05),y,j*1.34,.18,t,.22,beam)
    }
   }
  }else for(let s of [-1,1])for(let j of [-1,1])B(s*4,y,j*2.5,.44,t,.44,beam);
  if(f||!double){
   let h=k=='watch'?3.2:k=='chapel'?3.9:k=='granary'?2.66:2.23;
   if(hip)roof(m,y+t,w+2.54,d+2.7,h,tile,k!='gallery',k=='watch'?.15:.52,low);
   else gabled(m,y+t,w+1.57,d+2,h,tile,plaster,low)
  }else roof(m,y+t-.53,11.22,7.75,1.38,tile,hip,.66,low);
 }
 if(k=='courtly'||k=='chapel'){
  B(0,floor+4.45,0,7.34,1.56,3.95,plaster,6);
  roof(m,floor+5.98,9.28,6.25,2.22,tile,true,.57,low)
 }
 if(k=='kiln'){
  B(-3.3,0,-1,1.81,7.7,1.84,0xa85c40,9);
  B(-3.3,7.63,-1,2.07,.32,2.08,walnut)
 }
 if((merchant||k=='stable')&&!low){
  let c={weave:0x207972,tavern:0xa32723,scribe:0x364766,kiln:0xbb643a,lodge:0xa46331,stable:0x94744a}[k];
  for(let i=0;i<11;i++){
   let x=i*.84-4.62;
   m.quad([x,2.64,4.33],[x+.84,2.64,4.33],[x+.84,3.32,2.68],[x,3.32,2.68],i%3==0?0xecc787:c);
   B(x+.42,2.23,4.3,.835,.45,.055,c,11);B(x+.42,2.29,4.335,.83,.046,.018,gold)
  }
  for(let s of [-1,1])B(s*4.55,0,4.15,.11,2.75,.11,walnut)
 }
}
for(let k in kits)for(let low of [false,true])model(k+(low?'L':''),m=>structure(m,k,low));
function build(k,x,z,w=12,d=8,r=0,h=1,y=0,tint=0xffffff){
 add(k,x,y,z,w/10,h,d/7,r,tint,-1,undefined,'@'+k+'L',Math.max(w,d));structures++
}
model('stoneLamp',m=>{
 m.box(0,0,0,.83,.37,.83,0x968572);
 m.box(0,.37,0,.39,1,.39,0xb79c83);
 m.box(0,1.37,0,.84,.2,.84,walnut);
 m.box(0,1.57,0,.56,.65,.56,0xffbb60,4);
 radial(m,2.15,.83,.45,4,slate,walnut,true)
});
model('well',m=>{
 for(let i=0;i<8;i++){
  let a=i*PI/4,b=a+PI/4;
  const p=(t,r,y)=>[r*Math.cos(t),y,r*Math.sin(t)];
  m.quad(p(a,1,0),p(b,1,0),p(b,1,.92),p(a,1,.92),0xb9a58a,9);
  m.quad(p(a,1,.92),p(b,1,.92),p(b,.7,.92),p(a,.7,.92),ivory);
 }
 m.box(0,.55,0,1.48,.1,1.48,0x275257);
 for(let s of [-1,1])m.box(.99*s,0,0,.17,2.4,.18,timber);
 m.box(0,2.2,0,2.42,.13,.13,walnut);m.box(0,.59,0,.06,1.63,.06,ochre)
});
model('silks',m=>{
 for(let s of [-1,1])m.box(3.1*s,0,0,.13,3.33,.13,walnut);
 m.box(0,3,0,6.5,.137,.13,walnut);
 for(let i=0;i<5;i++){
  let x=i*1.13-2.26,c=[0xe05948,0xf8bd5b,0x208889,0xe34968,0x606498][i];
  m.box(x,.54+i*.111,0,1.03,2.51-i*.111,.09,c);
  for(let j=0;j<2;j++)m.box(x,.68+i*.111+j*.18,0,1.04,.063,.13,ivory)
 }
});
model('table',m=>{
 m.box(0,.49,0,2.33,.14,1.13,0x9c5433,8);
 for(let s of [-1,1]){m.box(s*.89,0,0,.17,.53,.76,timber);m.box(s*.72,.64,0,.35,.15,.31,ivory)}
 m.box(0,.63,0,.76,.035,.52,0xffdda4)
});
model('goods',m=>{
 for(let j=-1;j<=1;j++){
  let x=j*.95,y=j==0?1.45:1.05;
  m.box(x,0,0,.91,y,.94,0xc48949,8);
  for(let h of [.16,y-.18])m.box(x,h,0,.94,.1,.97,0x624134);
  m.box(x,y,0,.76,.22,.86,[jade,brick,ivory][j+1])
 }
});
model('incense',m=>{
 for(let j=0;j<5;j++)m.box(0,[0,.3,1.34,1.65,2.2][j],0,[2,1.07,2.32,1.78,2.13][j],[.3,1.08,.32,.56,.25][j],[1.78,.89,1.67,1.48,1.65][j],j%2?0x4c5442:0x93713d);
 for(let j=-1;j<=1;j++)m.box(j*.38,2.45,0,.056,1.15,.056,0xb42120)
});
