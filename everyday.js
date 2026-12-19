'use strict';
// Local scale 10 by 7. The lower arcade, rear wing, upper shop and covered drying yard have distinct footprints.
const fronts={
  teaLoft:[0x204652,0x853123,0xeab177,0xbb371d,2,4],
  silkHall:[0x454358,0x592127,0xefe2bc,0x186e76,1,5],
  bookRoom:[0x2f3946,0x593126,0xf7e7ce,0x32587b,1,3],
  wineHouse:[0x414250,0x752d23,0xc5884f,0xa2362a,2,3],
  courtyard:[0x515659,0x743921,0xeac492,0x8e4636,1,4],
  reedHome:[0x84633d,0x502e24,0xd99853,0x946231,1,3],
  loft:[0x2a424e,0x683426,0xf4d9ae,0x376c6b,2,5],
  storeyard:[0x605a53,0x5c3020,0x9d6840,0xa96932,1,5]
};
function vernacular(m,key,low){
 const [tile,wood,wall,cloth,n,bays]=fronts[key],B=(...v)=>m.box(...v);
 const shop=['teaLoft','silkHall','bookRoom','wineHouse'].includes(key);
 const off=key==='loft'?1.4:key==='wineHouse'?-1.12:0;
 const thatch=key==='reedHome',barn=key==='storeyard';
 B(0,0,0,9.86,.38,6.62,0x978378,9);
 for(let j=0;j<n;j++){
  let half=j?4.6-Math.abs(off):4.69,z=j?1.83:2.27,y=.38+j*3.98,h=j?3.16:3.66,step=2*half/bays;
  const u=j?off:0;
  B(u,y,-.36,half*2,h,z*2,wall,barn?8:10);
  B(u,y+h-.24,0,half*2+.82,.35,6.03,wood,8);
  if(!low)for(let s of [-1,1]){
   const face=s*z-.36;
   B(u,y+.06,face+.14*s,half*2+.12,.41,.38,wood,8);
   for(let k=0;k<=bays;k++){
    let a=u-half+k*step;
    B(a,y,face+.14*s,.24,h,.26,wood,8);
    B(a,y,face+.14*s,.39,.25,.44,0x9c9184,9);
    if(k===bays)continue;
    a+=step*.5;
    let door=k===Math.floor(bays*.5)&&!j;
    if(barn||door){
     B(a,y+.12,face+.04*s,step-.22,2.75,.17,wood,8);
     for(let v of [.38,2.24])B(a,y+v,face+.16*s,step-.19,.13,.15,0x49212b);
     if(door)for(let t of [-1,1])B(a+t*.21,y+1.52,face+.22*s,.11,.19,.08,gold)
    }else{
     B(a,y+.76,face+.05*s,step-.27,1.94,.16,0xffc477,6);
     for(let v of [.73,2.66])B(a,y+v,face+.175*s,step-.11,.14,.17,wood)
    }
    if(!j&&s===1&&!door&&shop){
     B(a,y,2.85,step-.17,.85,.94,wood,8);
     B(a,y+.86,2.85,step,.12,1.02,0xd69552);
     for(let t=-1;t<=1;t++)B(a+t*step*.27,y+.98,2.9,step*.231,.21+.07*(k+t)%3,.57,[0x94bba1,0xe97736,0xf2d172][(t+k+1)%3])
    }
   }
   B(u+half*s,y+.8,-.34,.21,1.94,2.54,0xf7ce74,6);
   for(let t of [-1,1])B(u+half*s,y,-.34+t*1.38,.26,h,.28,wood);
   if(j){
    B(u,y-.22,s*2.52,half*2+.4,.27,1.6,wood);
    for(let k=-6;k<=6;k++)B(u+k*half/6,y,s*3.01,.106,.97,.12,wood);
    for(let b of [.28,.89])B(u,y+b,s*3.01,half*2+.28,.095,.18,0xb34c26)
   }
  }
  if(!j&&n===2){
   roof(m,y+3.44,10.94,7.5,1.34,tile,false,.77,low);
   if(off){
    B(off,y+h,0,7.2,3.29,4.38,wall,10);
    // Shift the gable without moving the overhang over the entire ground floor.
    let start=m.v.length;
    if(key==='loft')gabled(m,y+7.08,7.61,6.26,2.28,tile,wall,low);
    else roof(m,y+7.05,8.37,6.29,2.17,tile,true,.41,low);
    for(let k=start;k<m.v.length;k+=3)m.v[k]+=off
   }
  }else if(!off){
   if(thatch||key==='bookRoom'||key==='courtyard')gabled(m,y+h,10.72,7.72,thatch?3.91:2.96,tile,wall,low);
   else roof(m,y+h,11.42,7.78,barn?2.99:2.45,tile,shop,key==='silkHall'?.31:.69,low)
  }
 }
 if(low)return;
 for(let t of [-1,1]){
  B(t*4.57,0,3.82,.2,3.26,.22,wood,8);
  B(t*4.57,.05,3.82,.43,.44,.46,0xc9b28c,9);
  B(t*4.51,2.87,3.82,.68,.2,.54,wood)
 }
 B(0,3.07,3.78,9.6,.19,.23,wood);
 if(shop){
  for(let j=0;j<14;j++){
   let x=(j-7)*.69,c=j===0||j===13?0xf1c478:cloth;
   m.quad([x,2.94,4.18],[x+.7,2.94,4.18],[x+.7,3.79,2.19],[x,3.79,2.19],c,11,3,4,[0,.89,.41]);
   let h=.42+Math.sin(j*.97)*.11;
   B(x+.35,2.94-h,4.17,.675,h,.069,c,11);
   B(x+.35,3.01-h,4.218,.668,.057,.029,0xf8cb77)
  }
 }else{
  for(let t of [-1,1])for(let j=0;j<7;j++)B(t*(2+j*.37),.36,3.25,.14,.89,.16,wood,8);
  for(let t of [-1,1])B(t*3.18,1.2,3.25,2.67,.14,.19,wood);
  if(key==='courtyard'||thatch)for(let j=0;j<12;j++)B(-4.64+j*.82,3.14,2.98,.78,.18,2.07,thatch?0xb78a48:tile,8)
 }
}
for(let k of Object.keys(fronts))for(let low of [false,true])model(k+(low?'L':''),m=>vernacular(m,k,low));
model('bambooFence',m=>{
 for(let k=-4;k<=4;k++){
  let h=k%4===0?1.32:.96;
  m.box(k*.49,0,0,.126,h,.13,0x915c2f,8);
  m.box(k*.49,h,0,.142,.075,.147,0xe1bd77)
 }
 for(let h of [.32,.81])m.box(0,h,0,4.14,.104,.19,0xc58a4a,8)
});
model('linen',m=>{
 for(let s of [-1,1])m.box(s*2.51,0,0,.13,3.08,.14,walnut,8);
 m.box(0,2.93,0,5.64,.14,.13,0xc59661);
 for(let j=0;j<4;j++){
  let a=1.15*j-2.21,b=.6+j%3*.21;
  m.quad([a+.1,b,.22],[a+1.18,b,.22],[a+1.05,2.96,0],[a,2.96,0],[0x35877a,0xf0cc91,0xa23529,0x3a5779][j],11,6,5);
  m.box(a+.64,b+.08,.22,1.03,.055,.064,ivory)
 }
});
model('trellis',m=>{
 for(let t of [-1,1])for(let s of [-1,1])m.box(s*2.61,0,t*1.63,.22,3.66,.22,walnut,8);
 for(let s of [-1,1])m.box(0,3.46,s*1.61,6.4,.29,.25,0x995336,8);
 for(let j=-5;j<=5;j++)m.box(j*.6,3.71,0,.18,.2,4.41,0xad6738,8);
 for(let i=0;i<210;i++){
  let a=Math.sin(i*170.3)*2.79,b=Math.cos(i*39.6)*1.92;
  m.box(a,3.79+.21*Math.sin(i*6),b,.55,.14,.59,[0x25553b,0x578332,0x91a743,0x447134][i%4]);
  if(i%8===0)m.box(a,3.24,b,.22,.52,.24,0x8f5280)
 }
});
model('roundJar',m=>{
 let profile=[.45,.63,.67,.63,.44,.32,.44];
 for(let j=0;j<6;j++)for(let i=0;i<10;i++){
  let p=(t,k)=>[Math.cos(t*TAU/10)*profile[k],k*.265,Math.sin(t*TAU/10)*profile[k]];
  m.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),j===4||j===0?0x9b6642:0xffe9bc,0,1,1,[Math.cos((i+.5)*TAU/10),.41,Math.sin((i+.5)*TAU/10)])
 }
 m.box(0,1.54,0,.59,.1,.59,0x672720)
});
model('gardenRock',m=>{
 for(let i=0;i<5;i++)m.box(.58*Math.sin(i*23),0,.52*Math.cos(i*9),1.06,.7+.52*Math.sin(i*3.63),.89,[0x5c6355,0x908d76,0x82905f,0x596361,0x74784e][i],9)
});
model('awning',m=>{
 for(let s of [-1,1])for(let t of [-1,1])m.box(t*3.1,0,s*1.74,.17,3.52,.17,walnut,8);
 for(let s of [-1,1]){
  for(let j=-5;j<=5;j++){
   let x=(j-.5)*.65;
   m.quad([x,3.5,s*2.02],[x+.66,3.5,s*2.02],[x+.66,4.38,0],[x,4.38,0],0xffffff,11,3,6,[0,.91,s*.4]);
   m.box(x+.32,3.05,2.02*s,.64,.45,.08,0xffffff,11);
   m.box(x+.32,3.12,2.02*s,.64,.08,.11,0xffe29a)
  }
 }
 m.box(0,4.36,0,7.67,.15,.17,0xffd485)
});
// A continuous strip of loosely spaced plants. Each instance uses its own deterministic clumps.
model('verge',m=>m.quad([-.5,0,-.5],[-.5,0,.5],[.5,0,.5],[.5,0,-.5],0xffffff,13));
function borderGarden(x,z,len,r,id,style=0){
 const along=(u,v)=>[x+u*Math.cos(r)+v*Math.sin(r),z-u*Math.sin(r)+v*Math.cos(r)];
 add('verge',x,.169,z,len,1,2.76,r,0x6f893d,-1,undefined,'lane',len*.57);
 for(let i=0;i<len*1.24;i++){
  let [a,b]=along(range(-.49,.49)*len,range(-.72,.72));
  flora(a,b,range(.84,1.84),i%4===1?97:[98,99,100,102,103][style%5])
 }
 if(len>4){
  const [a,b]=along(.13*len,.04);
  prop('gardenRock',a,b,r,range(.51,.91),0xffffff,'lane');
  if(style%3===0)tree(a+.35,b,range(5,7.4),id);
  if(style%2===0){
   let [u,v]=along(-len*.18,.87);
   prop('bambooFence',u,v,r,.97,0xffffff,'lane')
  }
 }
}
