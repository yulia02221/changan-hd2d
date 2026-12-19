'use strict';
// Court finishes. The index runs N to S down each government street, starting at the western inner column.
// Each pair gives the wearing course in the yard and the setts leading in from the gate.
const yardStone=[
 [1,2],[3,8],[4,9],[0,1],[2,11],
 [9,3],[4,0],[1,11],[2,3],[9,2],
 [8,3],[4,10],[3,2],[4,8],[0,2],
 [1,0],[8,1],[2,11],[4,3],[0,1],
 [11,0],[4,9],[9,1],[1,10],[0,2],
 [4,8],[9,11],[3,8],[4,0],[2,1]
];
function inPalace(x,z){
 return x>685&&x<1257&&z>=0&&z<672||x>1190&&x<1580&&z<1&&z>-440
}
function stoneCourse(x,z,w,d,y){
 if(z>307&&z<644){
  const s=Math.abs(x-972),j=Math.round((z-343)/60),i=Math.round((s-62)/83);
  if(y>.078&&y<.122&&i>=0&&i<=2&&j>=0&&j<=4&&Math.abs(z-343-j*60)<24&&Math.abs(s-62-i*83)<36){
   let pair=yardStone[(x<972?0:15)+i*5+j];
   return pair[w<=8||d<=6?1:0]
  }
  if(s<10)return s<5?0:1;
  if(w>100)return z<400?1:z<520?3:9;
  if(d>100)return s>225?9:8
 }
 if(z<0){
  if(z< -270)return x<1310?3:9;
  if(z< -188)return Math.abs(x-1385)<12?1:0;
  if(z< -116)return 11;
  return Math.abs(x-1385)<50?2:8
 }
 if(z>618||Math.abs(z-302)<15)return 2;
 if(Math.abs(x-972)>71)return z<130?1:x<972?3:9;
 return z<113?9:z<183?1:2
}
function prepareCourts(){
 // Keep the building, its hanging lights and sign in one visibility group when the camera walks behind it.
 const architecture=[],pendants=[];
 for(let cell of world.values())for(let p of cell.items){
  const {x,z,data:a}=p;
  if(!inPalace(x,z))continue;
  const [,, ,r,w,h,d]=a;
  if(p.name==='floor'&&a[1]>.068&&a[1]<.17&&!(a[1]>=.123&&a[1]<=.13&&a[8]>a[9]*1.32)){
   a[11]=-4-stoneCourse(x,z,w,d,a[1]);
  }
  if(p.lod.startsWith('@')){
   const dims=halls[p.name.slice(2)];
   const W=w*(dims?dims[0]*3.53:10),D=d*(dims?dims[1]*3.53:7);
   p.bounds={a:W*.5,b:D*.5,c:Math.cos(r),s:Math.sin(r)};
   architecture.push(p)
  }else if((a[11]===60&&a[1]>2.23)||(a[11]===61&&a[1]>.01)||a[11]>=160&&a[11]<172)pendants.push(p)
 }
 for(let ob of pendants){
  let best=6.8;
  for(let hall of architecture){
   let x=ob.x-hall.x,z=ob.z-hall.z;
   if(Math.abs(x)>58||Math.abs(z)>48)continue;
   let {a,b,c,s}=hall.bounds;
   let u=Math.abs(x*c-z*s)-a,v=Math.abs(x*s+z*c)-b;
   let score=Math.min(Math.abs(u)+Math.max(0,v),Math.abs(v)+Math.max(0,u));
   if(score<best){ob.parentHall=hall;best=score}
  }
 }
}
// Subtle saw-cut edging, inlaid brass strips and flowers blown onto the stones.
function layWalks(){
 const saved=seed;seed=72114;
 for(let t of [-1,1]){
  for(let z of [317,377,437,497,557,617]){
   const length=Math.min(50,628-z);
   if(length<1)continue;
   let u=972+5.64*t;
   for(let k=0;k<length;k+=2.5){
    let h=Math.min(2.47,length-k);
    cube(u,.115,z+k+h*.5,.23,.058,h,pick([0x635755,0x7b7164,0x695749]),0,'lane');
    if(k%10===0)cube(u,.174,z+k+.6,.19,.03,.27,0xda9852,0,'lane')
   }
  }
 }
 for(let i=0;i<yardStone.length;i++){
  let x=972+(i<15?-1:1)*(62+83*Math.floor(i%15/5)),z=343+i%5*60;
  const narrow=[0,7,8,9,14,20,22,26].includes(i),edge=narrow?2.83:3.4;
  for(let s of [-1,1]){
   for(let k=0;k<8;k++){
    const v=z+4.1+2.21*k;
    cube(x+s*edge,.089,v,.22,.064,2.16,pick([0xb69f81,0x7b7271,0xcbb692]),0,'lane')
   }
   if([0,7,8,9,14,20,22,26,29].includes(i))for(let j=0;j<18;j++){
    let u=x+s*(edge+range(-.71,.49)),v=z+range(6,18);
    add('cube',u,.157,v,range(.052,.165),.021,.11,range(-2,2),pick([0xeab099,0xfedfc6,0xe5a881,0x83803a]),-1,undefined,'lane')
   }
  }
 }
 seed=saved;
 prepareCourts()
}
// Two-sided court screens. The ink landscape on the reverse is seen when leaving the hall.
for(let variant=0;variant<3;variant++)model('returnScreen'+variant,m=>{
 const silk=[0xffe2a0,0xf8d7b1,0xede5c7][variant],bar=[0x562728,0x72351f,0x283637][variant];
 m.box(0,.29,0,5.74,3.47,.19,bar,8);
 m.box(0,.48,0,5.46,3.06,.211,0xcda053);
 m.box(0,.57,0,5.32,2.88,.238,silk);
 for(let t of [-1,1]){
  m.box(t*2.11,0,0,.28,.69,1.28,bar,8);
  m.box(t*2.11,.16,0,.31,.09,1.29,gold);
  const phase=t*.93+variant*1.72;
  for(let k=0;k<48;k++){
   const x=(k-23.5)*.11;
   const h=.64+Math.cos(x*1.46+phase)*.32+Math.cos(x*5.1+phase)*.12+Math.cos(k*1.17)*.06;
   m.box(x,.57,t*.128,.111,h+.47,.023,0xa4b8a4);
   m.box(x,.57,t*.151,.111,h,.024,variant===0?0x4a7071:variant===1?0x666656:0x446261);
   m.box(x,.57,t*.173,.111,.33+.13*Math.cos(k*.26+phase),.023,0x294557)
  }
  for(let i=-3;i<=3;i++)m.box(-1.47*t,2.49+i*.072,t*.131,.49-i*i*.034,.08,.021,0xc7482e);
  for(let j=0;j<3;j++){
   const x=t*(.52+j*.45);
   for(let k=-3;k<=3;k++)m.box(x+k*.048,2.36+j*.18+Math.abs(k)*.034,t*.144,.053,.046,.023,bar)
  }
  for(let k=-2;k<=2;k++)m.box(k*1.06,.48,t*.192,.038,3.07,.026,0x966c37)
 }
});
// Five passages. A low cap, battered corner posts and gilded ties are visible even with the upper hall cut away.
for(let k=0;k<3;k++)model('portalLining'+k,m=>{
 let pigment=[0x2b746e,0x294e66,0x833021][k];
 for(let i=0;i<=5;i++){
  const a=(i-2.5)*5.6,w=i===0||i===5?3.99:1.91;
  for(let s of [-1,1]){
   for(let t of [-1,1]){
    const x=a+t*(w*.5+.054);
    m.box(x,1.04,4.34*s,.16,5.21,.26,0x72402b,8);
    m.box(x,1.08,4.34*s,.18,.14,.33,gold);
    for(let u of [2.9,1.37]){
     m.box(x,.62,u*s,.128,5.71,.15,0x7f291d,8);
     m.box(x,5.53,u*s,.31,.41,.57,pigment);
     m.box(x,5.84,u*s,.43,.11,.73,0xecc385)
    }
   }
   if(s>0){
   m.box(a,1.04,0,w+.143,.116,8.98,0xe7b45a);
   m.box(a,5.92,0,w+.41,.49,9.24,pigment,16);
   m.box(a,6.34,0,w+.44,.094,9.27,0xe0b874);
   m.box(a,6.423,0,w+.16,.051,9.06,0x807369,9);
   for(let q=-4;q<=4;q++)m.box(a,6.48,q,w-.08,.06,.969,0xab9b84,9);
   }
   for(let y of [1.73,3.1,4.48]){
    m.box(a,y,s*4.619,.77,.75,.058,0x5a2721);
    m.box(a,y+.066,s*4.658,.64,.63,.05,0xffffff,17)
   }
  }
 }
});
// Twin lanterns hang along the curb. Their pools follow the two paper shades.
model('twinSconce',m=>{
 const bronze=0x314d48,ochre=0xe6ad4d;
 m.box(0,0,0,1.26,.4,1.26,0xbfa589,9);
 m.box(0,.4,0,.84,.43,.84,bronze);
 m.box(0,.82,0,.27,4.82,.27,0x992c1b,8);
 for(const y of [.83,1.07,3.83,4.86,5.54])m.box(0,y,0,.41,.092,.41,ochre);
 m.box(0,4.96,0,.31,.2,3.58,bronze);
 m.box(0,5.16,0,.35,.08,3.68,ochre);
 for(let s of [-1,1]){
  for(let t=0;t<3;t++)m.box(0,4.39+t*.19,s*(.24+t*.19),.25,.2,.41,bronze);
  m.box(0,5.21,s*1.7,.27,.26,.28,ochre);
  m.box(0,4.47,s*1.31,.06,.5,.06,bronze);
  m.box(0,4.38,s*1.31,.75,.105,.75,ochre);
  m.box(0,4.24,s*1.31,.99,.145,.99,bronze)
 }
 m.box(0,5.62,0,.29,.26,.29,ochre)
});
function lightPromenade(){
 for(const z of [606,498,365])for(let side of [-1,1]){
  const x=972+side*8.59;
  prop('twinSconce',x,z,0,1,0xffffff,'mid');
  for(const dz of [-1.31,1.31]){
   sprite(60,x,2.59,z+dz,1.32,1.67,'mid');
   sprite(61,x,.18,z+dz,6.62,6.62,'lane')
  }
 }
 // Low lights face the horse pool, flanking studies, bell court and flower walk.
 for(const [x,z] of [[963,580],[981,579],[982,563],[990,569],[963,569],[963,543],[981,534],[992,536],[954,540],
  [963,512],[981,509],[990,479],[963,469],[981,448],[946,446],[954,437],[963,441],[994,450],[960,417],
  [981,415],[992,391],[963,384],[981,381],[951,358],[951,593],[994,588],[881,292],[897,290],[1060,292]])lamp(x,z);
 for(const z of [551,433,397])for(let s of [-1,1])torch(972+s*8.61,z+(z===551?-3:5.6));
}
function closeDetails(){
 let state=seed;seed=710;lightPromenade();
 for(const cell of world.values())for(const p of cell.items)if(inPalace(p.x,p.z)){
  if(p.name==='screen')p.name='returnScreen'+Math.floor(p.data[7]*3);
 }
 for(const [k,x,z,s] of [[0,972,643,1.13],[1,972,302,1.13],[2,1385,0,1.45]]){
  add('portalLining'+k,x,0,z,s,s,s,0,0xffffff,-1,undefined,'mid',25*s)
 }
 seed=state
}
