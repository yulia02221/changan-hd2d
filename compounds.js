'use strict';
// Low furniture, woven textures, agricultural equipment and scholarly objects.
model('zither',m=>{
 for(let x of [-1,1])m.box(x,0,0,.25,.64,.88,timber,8);
 m.box(0,.59,0,3.09,.19,.78,0x47232a,8);
 for(let j=-3;j<=3;j++)m.box(0,.794,j*.088,2.87,.027,.025,0xf2d398);
 for(let s of [-1,1])m.box(1.36*s,.75,0,.078,.1,.68,gold)
});
model('kettle',m=>{
 m.box(0,0,0,1.48,.3,1.27,slate,9);m.box(0,.3,0,1.06,.69,.87,0x684639);
 for(let j=-1;j<=1;j++)m.box(j*.23,.52,.45,.16,.24,.06,0xf78229,4);
 m.box(0,.99,0,.97,.54,.86,0x455d56);m.box(0,1.53,0,.82,.09,.74,0x888252);
 for(let s of [-1,1])m.box(s*.42,1.4,0,.07,.53,.08,ink);
 m.box(0,1.92,0,.91,.06,.07,ink)
});
model('case',m=>{
 for(let j of [-1,1])m.box(1.92*j,0,0,.22,3.4,.82,walnut,8);
 for(let i=0;i<4;i++){
  m.box(0,.18+i*.93,0,4.22,.15,.97,timber);
  if(i<3)for(let j=0;j<9;j++){
   let a=j*.39-1.57,b=.34+i*.93;
   m.box(a,b,0,.32,.5+(j%3)*.11,.72,[0xce9544,0xffdda1,0xd36c39,0x53958b][(i+j)%4]);
   m.box(a,b+.19,.36,.35,.083,.04,walnut)
  }
 }
});
model('stele',m=>{
 m.box(0,.07,0,2.88,.46,1.41,0x898076,9);m.box(0,.53,0,1.97,3.1,.48,0x6a7274);
 m.box(0,3.6,0,2.34,.33,.7,0x878b86);m.box(0,3.93,0,1.78,.18,.55,0xa6a49c);
 for(let i=0;i<5;i++)for(let j=0;j<12;j++)m.box((i-2)*.29,.9+j*.2,.245,.1+.07*((i+j)%2),.135,.03,0xd7be86)
});
model('sphere',m=>{
 m.box(0,0,0,3.74,.47,3.74,stone,9);m.box(0,.47,0,.63,1.88,.62,0x92643b);
 for(let k=0;k<3;k++)for(let j=0;j<52;j++){
  let a=j*TAU/52,r=Math.sin(a)*1.75,s=Math.cos(a)*1.75;
  m.box(k===1?0:r,3.39+(k===2?0:s),k===0?0:k===1?r:s,.175,.18,.19,k===0?gold:0x976336)
 }
 m.box(0,3.16,0,.55,.55,.55,0xe7ab39)
});
model('vat',m=>{
 for(let i=0;i<14;i++){
  const p=(j,y,r)=>[r*Math.cos(TAU*j/14),y,r*Math.sin(TAU*j/14)];
  m.quad(p(i,0,.86),p(i+1,0,.86),p(i+1,1.34,1.07),p(i,1.34,1.07),i%2?0xa25832:0x7e3924,8);
  m.quad(p(i,1.34,1.07),p(i+1,1.34,1.07),p(i+1,1.34,.89),p(i,1.34,.89),0xeaae5b);
  m.quad(p(i,1.33,.9),p(i+1,1.33,.9),[0,1.33,0],[0,1.33,0],0x254e71)
 }
});
model('loom',m=>{
 for(let i of [-1,1]){
  m.box(i*1.47,0,0,.17,3.6,.24,walnut,8);
  m.box(i*1.47,0,0,.26,.17,2.5,timber)
 }
 m.box(0,3.19,0,3.36,.28,.26,ochre);
 m.box(0,1.05,1,3.42,.27,.34,walnut);
 m.quad([-1.3,1.25,1],[1.3,1.25,1],[1.3,3.25,0],[-1.3,3.25,0],0xae3e3f,11,18,9);
 for(let i=-12;i<=12;i++)m.box(i*.1,1.21,1,.019,.54,.027,ivory)
});
model('sheaf',m=>{
 for(let i=0;i<18;i++){
  let a=Math.sin(i*13)*.72,b=Math.cos(i*13)*.72;
  m.box(a,0,b,.16,1.53,.16,0xc29339);
  m.box(a,1.53,b,.22,.35+.23*Math.sin(i),.23,0xf7c85b)
 }
 m.box(0,.66,0,1.56,.16,1.56,walnut)
});
model('weiqi',m=>{
 m.box(0,.06,0,3.67,.1,2.55,0x843431,11);
 m.box(0,.18,0,1.76,.56,1.76,0xbe733d,8);
 m.box(0,.74,0,1.8,.08,1.8,0xffce7a);
 for(let j=-9;j<=9;j++){
  m.box(j*.09,.82,0,.009,.009,1.62,ink);m.box(0,.82,j*.09,1.62,.009,.009,ink);
  for(let k=-7;k<=7;k++)if((j*13+k*19+128)%7===0)m.box(j*.09,.83,k*.09,.078,.05,.078,(j+k)%2?ivory:ink)
 }
});
const artifacts={'棋席':'weiqi','茶炉':'kettle','织锦':'loom','经架':'case','画轴':'screen','石碑':'stele','麦束':'sheaf','香客':'incense','琴案':'zither','染缸':'vat','浑仪':'sphere','竹简':'case','钟磬':'drum','药筛':'rack','汲水':'well','旗仗':'banner','花果':'rack','酒瓮':'vat','香料':'goods','关驿':'goods'};
function troupe(info,x,z,s=1,r=0){
 let k=info.object,group=['香客','经架','石碑'].includes(k)?clergy:k==='旗仗'?staff:family;
 let obj=artifacts[k];
 if(k==='花担'){
  vendor(x,z,r,4,true);for(let j=-2;j<=2;j++)flora(x+j,z+1.22,1.62,j%2?98:99)
 }else{
  prop(obj,x,z,r,1.12,k==='旗仗'?0xd03726:0xffffff);
  if(k==='茶炉'||k==='琴案')prop('table',x+2.9*s,z+.7);
  if(k==='竹简'||k==='画轴'||k==='经架')prop('table',x,z+2);
  if(k==='染缸')prop('silks',x-s*2.5,z-1.61);
  if(k==='织锦')prop('silks',x+s*2.3,z-1.88);
  if(k==='关驿')person(32,x+3*s,z+1,2.62);
  if(k==='酒瓮'||k==='麦束'||k==='香料')for(let j of [1,2])prop(obj,x+j*2*s,z-.2*j,.1*j,.81);
 }
 party(x,z+2.5,4,group,2.14)
}
function sideYard(info,x,z,w,d){
 const {name,plan,object}=info;
 const R=w*.5,H=d*.5,s=info.pos.endsWith('E')?1:-1;
 const idx=districts.indexOf(info),th=idx%5,green='林园观田亭溪'.includes(plan);
 const ox=x+Math.min(6,.14*R)*s,b=z-H+7;
 const saved=seed;seed=170000+idx*453;
 plane(x,z,w-.4,d-.3,green?0x758e42:0xc6a573,.086,green?'grass':'floor');
 // This corner is a narrow remnant beside the north boundary of Xingqing Palace.
 if(d<33){
  for(let j=-2;j<=2;j++)if(j!==0)build(j===-1?'villa':'scribe',x+j*16,z-4,12,6);
  troupe(info,x,z);grove(x+5,z+3,6,9);crowd(x,z+5,w*.82,0,31,1);
  sideVisits.set(name,{x,z,s:39,phi:.39,tilt:.51,y:2});seed=saved;return
 }
 const edge=R-7,outer=R>37;
 const L=outer?R-20:R;let focus=ox,focusZ=z-(H-20)*.36,span=44,y=3.04;
 const siding=(k,x0,z0,angle)=>build(k,x0,z0,Math.min(d*.42,17),7,angle,1.02);
 if(outer){
  const u=x-s*(R-10);
  plane(u,z,17.8,d-1,0xbda37c,.108);
  for(let j=-1;j<=1;j++){
   let v=z+j*d*.307;
   if(j!==0)build(j>0?'villa':'scribe',u,v,14,7,.0,1);
   else{outlet(u,v,(idx+3)%16,0,12,6);party(u,v+6,4)}
  }
  wall(u+9*s,z,d-1,true,1.66,[[0,7]]);
  crowd(u+7*s,z,0,d-4,15,1)
 }
 let gap=Math.min(19,L*.69);
 if('院观祠塔廊'.includes(plan)){
  let main=({院:'templehall',观:'court',祠:'gardenhall',塔:'court',廊:'westhall'})[plan];
  if(plan==='塔'){
   build(name==='开明'?'belfry':'shrine',ox-s*5,b+5,14,12,0,1.31);
   build('gallery',ox+13*s,b+6,18,6,PI/2);
   y=5;span=62
  }else{
   terrace(ox,b,24,10,1.27);
   hall(main,ox,b,Math.min(22,L*.92),7.81,plan==='祠'?1.36:1.04,1.27);
   if(plan==='院'||plan==='廊')colonnade(ox+gap*s,z,Math.min(31,d-11),true);
   if(plan==='观')build('gazebo',ox-gap*s,z,10,7,0,1.03);
   if(plan==='祠')for(let t of [-1,1])prop('banner',ox+t*8,z-2,0,1.12,0xbb4328);
   if(plan==='廊')for(let j=-1;j<=1;j++)prop('screen',ox-s*13,z+j*6,PI/2)
  }
  ribbon(ox,z+6,19,4,d*.58,0xdec498,.143,PI/2);
  troupe(info,ox+s*5,z,s);
  for(let j of [-1,1]){lamp(ox+j*4,z-3);grove(ox+j*10,z+8,7,wardTree(info))}
  crowd(ox,z+12,32,0,17,1)
 }else if('林园亭溪'.includes(plan)){
  let u=ox-7*s;
  if(plan==='林'){
   wardAccent(ox-5*s,z+7,'tea',s);
   for(let j=-3;j<=3;j++)planter(ox-9*s,z+j*4,14,4,j%2?97:98);
   for(let j=0;j<18;j++)grove(u+range(-7,7),z+range(-H+4,H-4),range(4,9),wardTree(info));
   ribbon(ox+5*s,z,24,4,d*.85,0xd7b27b,.15,PI/2)
  }else{
   let length=Math.min(28,d*.72);
   pond(u,z,16,length,true);lakeside(u,z,16,length,true);
   bridge(u,z,17);
   for(let t of [-1,1])person(16,u+t*2,z,1.98,2.03);
   if(plan==='溪')prop('well',ox+14*s,z-3)
  }
  build(plan==='园'?'villa':'gazebo',ox+8*s,b+2,13,8,0,1.13);
  troupe(info,ox+7*s,z+3,s);lamp(ox+2*s,z+4);
  focusZ=z+1;span=46
 }else if('驿营'.includes(plan)){
  build('stable',ox,b,30,8,0,1.24);
  siding(plan==='营'?'watch':'granary',ox+gap*s,z,-s*PI/2);
  for(let j=-2;j<=2;j++){
   let u=ox+j*4;
   person(plan==='营'?76:32,u,b+6,2.76);
   person(plan==='营'?84:88,u+1.21,b+7.88)
  }
  troupe(info,ox-7*s,z+1,-s);
  for(let j=-1;j<=1;j++)coach(ox,z+8+j*2,32,0,j===0?64:76,.33*(j+1),2)
 }else if('田织市巷肆'.includes(plan)){
  const farm=plan==='田',cloth=plan==='织';
  let goods=farm?[13,3,13]:cloth?[4,9,11]:plan==='市'?[12,7,2]:[3,2,7];
  for(let j=-1;j<=1;j++){
   let u=ox+13*j;
   if(farm||plan==='巷'&&j!==0)build(farm?'granary':'villa',u,b,11,6.5,0,.95);
   else outlet(u,b,goods[j+1],0,11.9,7);
   if(plan==='肆'){prop('vat',u-2,z);prop('kettle',u+1,z);party(u,z,4)}
   if(farm){planter(u,z,10,8,102);for(let k=-2;k<=2;k++)prop('sheaf',u+k*1.67,z-2,0,.79)}
   if(cloth){prop('loom',u,z);prop('vat',u+3,z);person(4,u,z+1)}
  }
  if(plan==='巷'){
   wall(ox-9,z+7,17,true,1.81,[[0,4]]);
   wall(ox+8,z+3,16,true,1.8,[[-3,4]]);
   build('gallery',ox-15,z+6,14,5,PI/2);
   grove(ox+12,z+3,7.28,wardTree(info))
  }
  focusZ=z+4;troupe(info,ox,z+(farm?7:4),s);
  crowd(ox,z+11,37,0,22,1.71);coach(ox,z+12,39,0,68)
 }else{
  let high=plan==='台'?3.66:1.21;
  terrace(ox,b+1,24,11,high);
  if(object==='浑仪'){
   prop('sphere',ox,b+1,0,1.51,0xffffff,'mid',high);
   for(let t of [-1,1])person(8,ox+t*6,b+4,2.1,high);
   y=4.5;focusZ=z-5;
   for(let t of [-1,1]){
    build(t>0?'scribe':'library',ox+19*t,b+3,19,7,t*PI/2);
    prop('case',ox+t*8,b+3,0,.83,0xffffff,'mid',high);
    prop('table',ox+t*7,z+3);party(ox+t*7,z+3,5,staff);
    prop('banner',ox+t*5,z+1,0,1.18,0x2a5973);
   }
  }else{
   hall(plan==='楼'?'westhall':plan==='台'?'gardenhall':'court',ox,b+1,20,8,1.11,high);
   troupe(info,ox+(th-2)*2.1,z+2,s)
  }
  if(plan==='邸'){
   for(let t of [-1,1])siding(t===s?'library':'gallery',ox+t*gap,z+.2,t*PI/2)
  }else{
   grove(ox+13*s,z+2,8,wardTree(info));wardAccent(ox-10*s,z+4,'tea',s)
  }
  crowd(ox,z+11,35,0,22,1.1)
 }
 if(outer){
  let a=x+s*(R-8);
  siding(plan==='田'?'granary':plan==='市'?'lodge':th%2?'gallery':'scribe',a,z,-s*PI/2);
  for(let j of [-1,1])grove(a,z+j*12,8.17,wardTree(info))
 }
 for(let t of [-1,1]){
  let a=ox+Math.min(14,gap-1)*t;
  const hedge=ox+t*Math.min(L-1.5,21);
  if('院观廊祠楼台邸'.includes(plan)){
   const u=ox+t*(11+th*.71);
   const v=z-(H-17)*.49;
   planter(u,v,6,9,th%2?98:99);
   grove(u,v-2,range(5,8.9),wardTree(info));
   lamp(u-3*t,v+3);
   if(H>25){
    if(t===s)wardAccent(ox+t*7,v-5,'reading',t);
    else prop(th%2?'drum':'stele',ox+t*7,v-4)
   }
   if(t!==s&&plan!=='台'){
    const feat=['flowers','reading','tea','painting','music'][th];
    wardAccent(ox+t*9,z+5,feat,t)
   }
   if(th%2===0)prop('banner',ox+t*5,z+8,0,.85,t===s?0xa8331b:0x246570)
  }
  if('织市肆巷田'.includes(plan)){
   const u=ox+t*10;
   if(plan==='巷'||plan==='田')wardAccent(u,z+7,plan==='巷'?'tea':'harvest',t);
   else{vendor(u,z+5,0,th+t+2,t===1);party(u,z+7,4)}
   if(H>25)for(let j=-1;j<=1;j++)prop(t>0?'rack':'goods',ox+j*8,z-9)
  }
  if(!'园溪亭'.includes(plan)){
   for(let k=0;k<3;k++){
    const v=z+H-6-k*3;
    planter(hedge,v,4,3,k%2?97:99);
    if(k!==1)grove(hedge,v,range(4.6,8),wardTree(info))
   }
  }
  if('观廊院邸祠楼台'.includes(plan)){
   let u=ox+t*9;
   planter(u,z+H-4,10,4,info.tree==='杏'?99:98);
   wall(ox+t*13,z+H-1,17,false,1.18);
   if(t===s){prop('stele',u,z+H-6,.34,.62);party(u-3*t,z+H-7,3)}
   for(let j=-1;j<=1;j++)grove(a+j*2,b+range(-6,-4),range(5.9,10),wardTree(info))
  }
  grove(a,b+5,range(4.9,7.6),wardTree(info));
  grove(a+t,z+H-4,range(5.38,8.41),wardTree(info));
  lamp(ox+7*t,z+H-5);
  for(let j=-2;j<=2;j++)flora(a+range(-2,2),b+6+j*.63,range(1.23,3.27),info.tree==='竹'?96:pick([97,98,99]))
 }
 sideVisits.set(name,{x:focus,z:focusZ,s:span,phi:s*(.21+.077*th),tilt:.49+.042*(idx%4),y});
 seed=saved
}
