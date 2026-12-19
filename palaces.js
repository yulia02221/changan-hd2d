'use strict';
const stone=0xd7c5ae;
function terrace(x,z,w,d,h,stairs=1){
 cube(x,0,z,w,h,d,0xb89370);
 for(let i=1;i<h-.5;i++)cube(x,i,z,w+.14,.053,d+.14,0xcfae89,0,'mid');
 for(let a of [0,h*.48,h-.31])cube(x,a,z,w+.78,.32,d+.66,stone);
 let width=Math.min(14,w*.27);
 let n=Math.ceil(h*2.42);
 for(let j=0;j<stairs;j++){
  let u=x+(j-(stairs-1)*.5)*w*.31;
  for(let k=0;k<n;k++)cube(u,0,z+d/2+.32+k*.64,width,h*(1-k/n)+.04,.67,stone);
  for(let s of [-1,1]){
   for(let k=0;k<n;k+=2)cube(u+s*width*.5,0,z+d/2+.65+k*.64,.7,h*(1-k/n)+.45,1.3,0xf2dcc3);
  }
 }
}
function rail(x,y,z,w,rot=0,c=stone){
 let n=Math.ceil(w/2.42);
 for(let j=0;j<=n;j++){
  let a=(j/n-.5)*w,u=x+a*Math.cos(rot),v=z-a*Math.sin(rot);
  cube(u,y,v,.32,1.43,.32,c,rot,'mid');cube(u,y+1.41,v,.44,.19,.44,c,rot,'mid')
 }
 for(let v of [.35,1.05])cube(x,y+v,z,w,.2,.2,c,rot)
}
function parade(x,z,n,palette=[8,0,16,84]){
 for(let s of [-1,1]){
  for(let j=0;j<n;j++){
   let u=x+s*(13.4+j%2),v=z+j*3.05;
   for(let k=0;k<4;k++)person(palette[k],u+s*k*2.54,v,2.14);
   if(j%4==0){
    prop('banner',x+9.7*s,v,0,1.28,s>0?0xd54025:0x286375,'mid');
    prop('drum',x+24*s,v,0,1.59,0xffffff,'mid')
   }
  }
 }
}
function promenade(x,z,w,d,kind){
 let edge=kind===1;
 plane(x,z,w,d,0x61854c,.08,'grass');
 pond(x,z,w*.76,d*.69);lakeside(x,z,w*.76,d*.69);
 const rx=w*.38,rz=d*.345;
 for(let j=0;j<52;j++){
  let t=j*TAU/52,a=x+(rx+6)*Math.cos(t),b=z+(rz+5)*Math.sin(t);
  if(t>1.99&&t<2.94||t>4.1&&t<5.2)continue;
  // Leave the water pavilions and bridgeheads a clear line of sight.
  if(edge&&b>z&&Math.abs(a-x)<24){a=x+Math.sign(a-x||1)*(24+Math.abs(a-x)*.51);b+=3}
  grove(a,b,range(6.5,10.6),pick([8,9,12,15]));
  for(let k=0;k<5;k++)flora(a+range(-4,4),b+range(-3,3),range(1.4,3.1),pick([96,97,99,103]))
 }
 for(let s of [-1,1])barge(x+s*rx*.38,z+s*rz*.37,s*.38,s>0);
 if(edge){
  // Pavilions on piers, with bends in the water gallery.
  for(let i=0;i<5;i++){
   let a=x-47+i*19,b=z-27+Math.abs(i-2)*3;
   cube(a,.11,b,20,1.52,6.47,timber);
   wingHall(i===2?'skyGallery':'waterGallery',a,b,18,3.66,.98,1.62,(i<2?1:-1)*.15);
   for(let t of [-1,1])lantern(a+6*t,4.38,b+2.5,1.19)
  }
  for(let i=0;i<6;i++)plane(x+3,z+1,30-i*.48,13+i,0x839148,.17+i*.009,'grass',i*.51);
  for(let j=0;j<39;j++){
   let a=j/39*TAU,u=x+Math.cos(a)*13,v=z+Math.sin(a)*10;
   if(v>z&&Math.abs(u-x)<3.5)u=x+Math.sign(u-x)*4.71;
   flora(u,v,range(1.52,3.11),pick([97,99,103,102]));flora(u+1,v+.67,1.88,103);
   if(j%7===0)grove(u,v,range(5.2,9.69),j%2?9:15);
   if(j%9===0)lamp(u-1,v)
  }
  for(let s of [-1,1]){
   for(let j=0;j<9;j++){
    let u=x+s*(8+j*6),v=z-35-Math.sin(j*.43)*5;
    grove(u,v,range(7,11),pick([8,9,14,15]));
    person(pick(staff),u,z-27+Math.abs(u-x)*.13,2,1.67)
   }
   wingHall(s>0?'jadePier':'lotusPier',x+52*s,z-20,10,7,1.19,1.52);
   cube(x+52*s,.1,z-20,13,1.43,10,0x754a30);
   wingGallery('waterGallery',x+52*s,z-32,23,true,1.47);
   cube(x+52*s,0,z-32,6,1.47,23,0x79483a)
  }
  grove(x-6,z-3,9,14);grove(x+11,z,7.44,9);
  terrace(x+2,z,13,10,1.46);wingHall('island',x+2,z,10,6,1.55,1.46);
  bridge(x+2,z-14,22,PI/2)
 }else{
  // The south-west waterfront stays open for the paired street towers.
  let a=x-47,b=z-15;
  terrace(a,b,21,15,1.52);hall('gardenhall',a,b,15,9,1.54,1.52);
  for(let j=0;j<8;j++)person(pick([4,12,20]),a+j*1.87-7,b+4.42,1.87,2.73);
  bridge(x-46,z+6,30,PI/2);
  cube(x-46,0,z+27,5.22,.66,14.42,walnut);
  for(let s of [-1,1]){
   rail(x-46+s*2.42,.68,z+26,13,PI/2,brick);
   for(let j=0;j<3;j++){
    let u=x-46+s*(4+j*.82);
    flora(u,z+29-j*1.26,1.89,103);flora(u,z+30-j*1.26,2.2,102)
   }
   grove(x-46+6*s,z+33,7.5,s>0?8:15);
  }
  for(let j=-3;j<=3;j++)person(pick(family),x-46+Math.cos(j*2),z+6+j*3,2,.44+1.71*Math.cos(j*.307));
  party(x-46,z+37,7,family,2.49);
  for(let s of [-1,1]){
   planter(a+s*13,b-6,5,11,99);grove(a+s*14,b-9,8.76,8)
  }
  for(let i=0;i<15;i++)grove(x-53+i*6,z-35+3*Math.cos(i),range(5,10),pick([8,9,12,14,15]));
  for(let j=0;j<5;j++){
   let u=x-19+j*11;
   cube(u,.15,z-30,11.1,1.09,4.34,0x784331);rail(u,1.22,z-28,11,0,brick);
   for(let i=0;i<4;i++)person(pick(family),u+2.2*i-4,z-30,2,1.25);
   lantern(u,2.38,z-28,1.1)
  }
 }
}
function easternGarden(){
 const x=1817;
 enclosure(x,534,215,206,'royal');
 plane(x,534,214,205,0xc9b394,.068);
 promenade(x+8,560,182,112,0);
 terrace(x,463,54,23,3,3);hall('xingqing',x,463,47,18,1.75,3);
 for(let s of [-1,1]){
  hall(s<0?'court':'westhall',x+s*63,462,25,14,1.13);
  colonnade(x+s*40,464,27);
  hall(s<0?'gardenhall':'templehall',x+s*76,495,18,10,1.28);
  for(let j=0;j<8;j++)grove(x+s*(16+j*6),483+Math.sin(j)*3,8,pick([9,14,8]));
  colonnade(x+s*94,531,132,true);
  crowd(x+s*87,529,0,143,59,2)
 }
 // Towers on the south-west perimeter. West-facing and south-facing respectively.
 terrace(1726,605,17,32,2,0);hall('huaning',1726,605,26,13,1.65,2,-PI/2);
 terrace(1766,625,45,18,2);hall('qinzheng',1766,625,39,14,1.74,2);
 colonnade(1737,625,16);colonnade(1798,626,19);
 for(let s of [-1,1]){
  for(let j=0;j<8;j++)grove(1854+s*(j*5),615+Math.cos(j)*6,7.5,pick([8,9,12]));
  hall('gardenhall',1861+22*s,617,12,9);
  for(let j=0;j<5;j++){let u=1766+s*(4+j*4);person(8,u,636,2);person(84,u,639,2)}
 }
 crowd(1780,644,124,0,92,1.65);crowd(x,490,140,0,68,1.3)
}
function innerCourt(x){
 const saved=seed;seed=28619;
 // Court envelopes share the north-south axis. The audience, council and garden
 // courts have independent sets of gates, wings, furnishings and approaches.
 function enclosureAt(key,z,w,d,y,h,a,b,ground){
  plane(x,(z+b)/2,a*2,b-z+30,ground,.07,key==='dewChamber'?'grass':'floor');
  terrace(x,z,w+9,d+7,y,key==='westThrone'?3:1);hall(key,x,z,w,d,h,y);
  for(let s of [-1,1]){
   const gap=key==='westThrone'?16:key==='westCouncil'?11:10;
   const gallery=key==='westThrone'?'sunGallery':key==='westCouncil'?'councilGallery':'eveningGallery';
   wingGallery(gallery,x+s*a,(z+b)*.5,b-z+4,true);
   wingGallery(gallery,x+s*(a+gap)*.5,b,a-gap);
   if(key!=='westCouncil')wingGallery(gallery,x+s*(a+w*.53)*.5,z,a-w*.53);
  }
  plane(x,(b+z+d*.5)*.5,9,b-z-d*.5,0xdac19b,.116);
  crowd(x,b-5,2*a-4,0,key==='westThrone'?44:23,1.19)
 }
 enclosureAt('westThrone',212,69,27,3.85,1.98,61,277,0xb9a99a);
 hall('grandGate',x,277,32,9,1.49);
 wingHall('westDrum',x-61,220,16,10,1.16,0,PI/2);
 wingHall('eastTime',x+61,220,15,11,1.24,0,-PI/2);
 westCeremony(x);
 enclosureAt('westCouncil',133,50,19,2.54,1.57,53,187,0xb9a57e);
 westCouncilCourt(x);
 enclosureAt('dewChamber',64,32,16,1.76,1.25,35,109,0x829156);
 westDewCourt(x);
 westSideCourts(x);
 seed=saved
}
function greatPalace(){
 let x=1385;
 plane(x,-214,360,428,0xb89872,.04);
 for(let s of [-1,1])wall(x+s*180,-214,428,true,6,[[0,15]],brick);
 wall(x,-428,360,false,6,[[0,21]],brick);portal(x,-428);
 promenade(x+31,-346,218,127,1);
 terrace(x-115,-338,67,90,4);
 wingHall('lindeRear',1270,-364,40,16,1.31,4);
 hall('qilinFeast',1270,-339,43,19,1.64,4);
 wingHall('lindeStage',1270,-314,43,16,1.73,4);
 for(let j of [-1,1])wingGallery('eveningGallery',1270+j*29,-315,34,true,4);
 for(let s of [-1,1]){
  for(let k=0;k<5;k++){
   let u=x+s*(140+9*Math.sin(k*5)),z=-45-k*51;
   const key=(s<0?['dmHorse','dmPainting','dmBook','dmChime','dmGuard']:['dmSupply','dmScroll','dmTea','dmFeast','dmGarden'])[k];
   wingHall(key,u,z,[30,18,29,24,21][k],13,1.28);
   sidePalace(u,z,s,k)
  }
  wingGallery(s>0?'skyGallery':'bronzeGallery',x+167*s,-160,250,true);
  for(let i=0;i<5;i++){
   let u=x+s*112,v=-137-30*i;
   wingHall((s<0?['dmSouthMusic','dmWestWalk','dmInnerCourt','dmWesternPorch','dmInnerWest']:['dmReception','dmEasternBook','dmEastWalk','dmEasternPorch','dmInnerEast'])[i],u,v,22,11,1.1);
   for(let j=-2;j<=2;j++)grove(u+5*j,v+10,7+i*.54,pick([9,10,14]));
   crowd(u,v+14,46,0,17,1)
  }
  for(let j=0;j<16;j++){
   grove(x+s*(90+j%3*16),-280+j*9,8.88,pick([9,10,14,15]));
   grove(x+s*(140+j%2*11),-396+j*6.3,10,pick([10,12,14]))
  }
 }
 for(let [z,key,w,h] of [[-244,'zichen',41,1.44],[-183,'xuanzheng',61,1.61]]){
  terrace(x,z,w+8,27,3,key==='zichen'?1:3);hall(key==='zichen'?'violetCourt':'edictCourt',x,z,w,21,h,3);
  hall('gatehouse',x,z+43,24,8,1.18);
  for(let s of [-1,1]){
   wingGallery(key==='zichen'?'eveningGallery':'sunGallery',x+s*49,z+43,71);
   wingGallery(key==='zichen'?'waterGallery':'skyGallery',x+s*84,z+17,54,true);
   const wing=key==='zichen'?(s<0?'westZichen':'eastZichen'):(s<0?'westXuanzheng':'eastXuanzheng');
   wingHall(wing,x+s*58,z+4,s<0?22:27,12,1.28,0,-s*PI/2);
   for(let j=0;j<6;j++)grove(x+s*(21+j*8),z+26+Math.cos(j)*3,8,key=='zichen'?8:14);
   party(x+15*s,z+28,10,staff,5)
  }
  crowd(x,z+35,144,0,63,1.7)
 }
 // Hanyuan, the two raised galleries and the ascending paths.
 plane(x,-57,216,105,0xbca791,.082);
 plane(x,-42,20,84,0xd7c6a9,.108);plane(x,-41,9,80,0x9c3225,.129);
 terrace(x,-109,97,42,8.34,0);
 terrace(x,-107,87,35,10.2,1);hall('dawnCourt',x,-108,78,29,1.91,10.2);
 for(let k=0;k<25;k++){
  let y=10.27-k*.406;
  cube(x,y,-89.19+k*.64,6.52,.09,.67,0xe8cf98);
  cube(x,y+.087,-89.19+k*.64,1.7+Math.cos(k*1.74)*1.3,.035,.62,0xbd8752)
 }
 for(let s of [-1,1]){
  hall('gatehouse',x+s*67,-105,19,8,1.1,8.38)
 }
 for(let s of [-1,1]){
  terrace(x+s*79,-103,62,9,8.33,0);
  wingGallery('skyGallery',x+s*79,-103,61,false,8.34);
  terrace(x+s*100,-88,10,27,8.33,0);wingGallery('skyGallery',x+s*100,-88,27,true,8.34);
  terrace(x+s*100,-68,28,26,8.37,1);
  hall(s>0?'soaringPhoenix':'risingPhoenix',x+s*100,-68,19,16,1.31,8.37);
  rail(x+28*s,10.2,-89.8,28);
  rail(x+72*s,8.35,-98.63,46);
  for(let i=0;i<39;i++){
   let t=i/38,u=x+s*(20+23*t),z=-88+39*t,y=10.17-9.99*t;
   cube(u,0,z,10,y,1.24,stone);
   for(let j of [-1,1]){
    cube(u+4.73*j,y-.15,z,.65,1.01,1.36,0xf1d9af);
    if(i%4===0)cube(u+4.73*j,y,z,.74,1.56,.76,ivory)
   }
   if(i%5===2)person(8,u,z,2.21,y+.16)
  }
  wingHall(s>0?'eastAudience':'westAudience',x+103*s,-29,35,12,1.52,0,-s*PI/2);
  for(let j=0;j<9;j++){
   let u=x+64*s,v=-73+j*7;
   grove(u+8*s,v,range(6.88,10),14);
   prop('banner',u,v,0,1.75,0xaf2921,'mid');lamp(u-s*2,v);
   for(let k=0;k<3;k++)person(84,u-s*(5+k*2.2),v,2.13)
  }
  crowd(x+85*s,-31,0,48,34,1.57);
  coach(x+47*s,-31,0,43,76)
 }
 parade(x,-55,14);crowd(x,-10,145,0,68,1.74);
 for(let i=-5;i<=5;i++)if(i)person(84,x+i*6.1,-92.86,2.31,10.26)
 decorateDaming();
}
