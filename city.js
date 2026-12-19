'use strict';
// North is negative Z. City footprint is compressed to one scene unit per five metres.
const X=[10,244,456,684,829,972,1115,1260,1488,1700,1934],
 Z=[10,172,346,506,654,773,892,1011,1130,1249,1368,1487,1606,1720];
const dust=0xd6ae7c,pave=0xdab588,field=0x85964d,bank=0xcfb079;
const blue=0x429e99,plum=0xad2923;
const dx=i=>i==5?16:[2,8].includes(i)?12:7,dz=j=>[2,4,8].includes(j)?12:7;
const cityData={wards:0,markets:0};
function wall(x,z,length,vertical=false,h=2.55,holes=[],color=0xd79f72){
 const t=h*.38;
 let prev=-length/2;
 for(let [p,w] of holes.concat([[length/2,0]])){
  let end=p-w/2,l=end-prev,a=(prev+end)/2;
  if(l>.01){
   let u=x+(vertical?0:a),v=z+(vertical?a:0),r=vertical?PI/2:0;
   cube(u,0,v,l,h,t,color,r);
   cube(u,h,v,l,.34,t+.48,0x494853,r);
   if(h>4){
    cube(u,h+.32,v,l,.55,t*.72,color,r);
    for(let i=-l/2+1;i<l/2;i+=1.8)cube(u+(!vertical?i:0),h+.86,v+(vertical?i:0),1.08,.78,t*.68,color,r,'mid');
   }
  }
  prev=p+w/2;
 }
}
function enclosure(x,z,w,d,kind='ward'){
 const market=kind=='market',small=kind=='small',royal=kind=='royal',h=royal?4.5:2.4;
 for(let v of [false,true]){
  let l=v?d:w,holes=kind==='split'&&!v?[[0,17]]:market?[[-l/6,9],[l/6,9]]:(small&&!v?[]:[[0,royal?16:7]]);
  for(let side of [-1,1]){
   let u=x+(v?side*w/2:0),k=z+(v?0:side*d/2);
   wall(u,k,l,v,h,holes,royal?0xbf4b33:0xe2b67c);
   if(kind==='split'&&!v)continue;
   for(let [p] of holes){
    let a=u+(v?0:p),b=k+(v?p:0);
    house('gate',a,b,royal?20:10,royal?9:5,royal?2:1,v?PI/2:0,0,royal?1.3:.85);
    if(market||royal)for(let s of [-1,1]) lantern(a+(v?3:s*3),1.95,b+(v?s*3:3));
   }
  }
 }
}
function pond(x,z,w,d,small=false){
 // Stepped shoreline
 for(let i=0;i<36;i++){
  let k=(i+.5)/18-1,l=w*Math.sqrt(1-k*k)*(.98+.04*Math.sin(i*.72)),u=x+Math.sin(i*.32)*w*.045,v=z+k*d/2;
  plane(u,v,l,d/36+.04,blue,.118,'water');
  for(let s of [-1,1]){
   cube(u+s*l/2,0,v,1,.55,d/36+.15,bank);
   if(rnd()<.66&&!small)tree(u+s*(l/2+range(1,5)),v,range(6,11),pick([1,2,3,5]));
  }
 }
}
function bridge(x,z,length,rot=0){
 for(let i=0;i<17;i++){
  let u=(i-8)/17*length,h=.42+Math.cos((i-8)*.18)*1.7;
  let pt=(x0,z0)=>[x+x0*Math.cos(rot)+z0*Math.sin(rot),z-x0*Math.sin(rot)+z0*Math.cos(rot)];
  let [a,b]=pt(u,0);cube(a,h-.4,b,length/17+.03,.44,5,0xaa5432,rot);
  for(let s of [-1,1]){
   let [c,d]=pt(u,s*2.4);
   cube(c,h,d,.22,1.15,.22,plum,rot);
   cube(c,h+.94,d,length/17+.14,.18,.22,brick,rot);
   if(i%4==0)lantern(c,h+1,d,.72);
  }
 }
}
function barge(x,z,r,k){
 const pt=(a,b)=>[x+a*Math.cos(r)+b*Math.sin(r),z-a*Math.sin(r)+b*Math.cos(r)];
 cube(x,.09,z,12,1.06,4.2,0x6b3929,r);
 cube(x,1.13,z,12.38,.19,4.46,0xdba267,r);
 for(let side of [-1,1]){
  let [a,b]=pt(side*6.59,0);cube(a,.62,b,1.42,1.02,3.56,0x87422c,r);
  for(let t of [-1,1]){
   let [u,v]=pt(side*3.51,t*1.83);cube(u,1.28,v,.19,2.69,.18,plum,r);lantern(u,2.59,v,.84)
  }
  let [c,d]=pt(4.85,side*.84);sprite(k?8:16,c,1.35,d,1.44,1.97);
 }
 cube(x,3.94,z,8.43,.43,5.12,k?pine:plum,r);
 cube(x,4.35,z,7.65,.29,3.98,k?pine:plum,r);
 cube(x,4.61,z,7.09,.25,2.07,gold,r);
}
function garden(x,z,w,d){
 plane(x,z,w,d,0xa5ab60,.078,'grass');pond(x,z,w*.79,d*.73);
 if(x===1817&&z>1500){
  for(let s of [-1,1]){
   for(let k=0;k<30;k++)tree(x+s*range(72,100),z+pick([1,-1])*range(62,95),range(5,11),pick([1,2,3,5]));
  }
  for(let k=-3;k<=3;k++){
   let r=x+k*10;
   cube(r,0,z-41,10.01,1.13,3.26,timber);
   cube(r,0,z-41,.46,2.2,3.4,brick);
   lantern(r,1.85,z-39,.89)
  }
  cube(x,0,z-21,3.6,1.15,41,timber);
  for(let k=-3;k<=3;k++)cube(x+1.68,0,z-22+k*5,.3,2.26,.3,plum);
  house('hall',x-48,z+57,25,11,2,0,1.3);
  cube(x-48,0,z+57,29,1.35,13,bank);
 }
 bridge(x,z,w*.8);
 if(w>=175){
  lakeside(x,z,w*.79,d*.73);
  for(let s of [-1,1]){
   barge(x+s*w*.19,z+d*.185,s*.46,s>0);
   barge(x+s*w*.24,z-d*.139,-s*.69,s<0);
  }
  for(let k=-3;k<=3;k++){
   let u=x+k*w*.097;
   cube(u,0,z,1.13,2.4,5.5,bank);
   if(k%2==0){build('gazebo',u,z,8,6.9,0,1,2);lantern(u,3.9,z+2.74)}
  }
  for(let k=0;k<45;k++){
   let t=range(-.46,.46);sprite(pick([4,8,12,16,20,24]),x+w*.8*t,1.69*Math.cos(t*3.06)+.55,z+range(-1.43,1.43),1.44,1.91)
  }
 }
 build(x===1817&&z>1500?'belfry':'gazebo',x,z-d*.19,16,13,0,1.4,1.34);
 cube(x,0,z-d*.19,17,14/10,14,ivory);
 for(let s of [-1,1]){
  house('hall',x+s*w*.34,z+d*.35,19,11,1);
  for(let i=0;i<w*.39;i++)tree(x+range(-.49,.49)*w,z+s*range(.39,.49)*d);
 }
}
function temple(x,z,w,d,grand=false,variant='great'){
 if(['blue','abbey','library'].includes(variant)){
  const high=variant==='blue',school=variant==='abbey';
  plane(x,z,w,d,high?0x95a34d:0xc9a982,.079,high?'grass':'floor');
  plane(x,z,13,d*.89,0xdaa97d,.087);
  const ht=high?3.78:1.55;
  terrace(x,z-d*.256,w*.42,d*.275,ht);
  hall(high?'court':school?'templehall':'westhall',x,z-d*.263,w*.34,14,high?1.78:1.42,ht);
  hall('gatehouse',x,z+d*.38,23,8,1.14);
  for(let s of [-1,1]){
   const u=x+s*w*.313;
   if(high){
    build(s<0?'shrine':'belfry',u,z-13,20,13,0,1.42);
    for(let k=0;k<22;k++)grove(u+range(-11,10),z+range(-2,18),range(4,12),pick([10,14,14]));
    pond(x+s*22,z,21,13,true);lakeside(x+s*22,z,21,13,true);
    prop('stele',x+s*8,z+3,0,1.26)
   }else{
    build(school?'chapel':'library',u,z,23,11,-s*PI/2,1.25);
    for(let j=-2;j<=2;j++){
     if(school)for(let k=0;k<4;k++)person(80,x+s*(5+2*k),z+j*2.25);
     else{prop('case',x+s*11,z+j*4,PI/2);person(80,x+s*9,z+j*4)}
    }
    planter(x+s*w*.19,z-2,6,18,school?97:99)
   }
  }
  if(high){
   for(let t of [-1,1]){
    for(let j=0;j<5;j++)grove(x+t*(19+j*5),z+13+(j%2)*6,range(5.2,8),j%2?8:14);
    for(let j=0;j<4;j++)prop('banner',x+t*9,z+j*6+10,0,.91,j%2?0xcf3926:0xedaa38);
    planter(x+t*26,z+23,18,6,99);party(x+t*15,z+19,12,clergy,4)
   }
  }
  if(school)prop('incense',x,z-3,0,1.52);
  return
 }
 plane(x,z,w,d,0xc49e77,.07);
 for(let s of [-1,1]){
  house('hall',x+s*w*.345,z,w*.125,d*.28,1,PI/2);
  for(let i=0;i<7;i++)tree(x+s*w*.235,z+(i-3)*d*.124,range(5,8),pick([1,2,5]));
 }
 house('hall',x,z-d*.29,w*.49,d*.18,grand?2:1,0,0,grand?1.45:1.05);
 house('gate',x,z+d*.38,w*.31,d*.106);
 add('pagoda',x,0,z,w/62,grand?1.62:.77,w/62,0,0xffffff,-1,undefined,'',40);
 crowd(x,z+d*.221,w*.56,0,16);
}
function court(x,z,w,d,rich,farmland){
 if(farmland){
  plane(x,z,w-1,d-1,pick([0xa2ad54,0x9d9849,0xb99653]),.072,'grass');
  for(let i=0;i<8;i++)plane(x-w*.42+w*.12*i,z,w*.078,d-2,0x778c3e,.085,'grass');
  house('hut',x,z-d*.22,10,7);return
 }
 const r=rnd(),tint=pick([0xfff9eb,0xe3d7cc,0xe1ebeb,0xffe0bf,0xf7f6f2]);
 let main=rich?'hall':r<.18?'hut':'house';
 let W=Math.min(w*.7,range(11,20)),D=Math.min(d*.33,range(6,11));
 house(main,x,z-d*.255,W,D,rich&&r<.34?2:1,0,0,range(.79,1.08),tint);
 for(let s of [-1,1]){
  if(w>29&&r>.15)house('house',x+s*w*.36,z+d*.116,Math.min(d*.41,15),Math.min(w*.18,7),1,PI/2,0,.81,tint);
  if(rnd()<.8)tree(x+s*w*.264,z+range(-.36,.38)*d);
 }
 if(r>.53&&d>29)house('house',x,z+d*.31,w*.32,d*.14,1,0,0,.8);
 else if(r>.24)tree(x,z+d*.23,range(4,7),pick([0,2,3]));
 wall(x,z+d*.472,w,false,1.25,[[0,4]]);
 wall(x-w*.485,z,d,true,1.23);
 if(rich)lantern(x+2,1.7,z+d*.46);
}
function ward(i,j){
 const small=i>=3&&i<=6,x=(X[i]+X[i+1])/2,z=(Z[j]+Z[j+1])/2;
 let w=X[i+1]-X[i]-dx(i)-dx(i+1),d=Z[j+1]-Z[j]-dz(j)-dz(j+1);
 let u=x+(dx(i)-dx(i+1))/2,v=z+(dz(j)-dz(j+1))/2;
 if(i===9&&j===2){d=66;v=392}
 cityData.wards++;
 const split=i===7&&j<2;
 if(split){u=1385;w=182}
 enclosure(u,v,w,d,split?'split':small?'small':'ward');
 plane(u,v,w,d,0xc79d68,.033,'grass');
 plane(u,v,w,6,pave,.06);
 if(!small)plane(u,v,6,d,pave,.064);
 seed=1742+i*181+j*79;
 let info=register.get(wardNames[i][j]);
 wardOutlines.push({info,x:u,z:v,w,d});
 wardLife(info,u,v,w,d,small);
 livingStreets(info,u,v,w,d);
 if(!specialKinds.has(info.type))return;
 specialGround(info,u,v,w,d);
 specialVisit(info,u,v,w,d);
 if(i===7&&j===10){
  temple(u+w*.25,v,w*.45,d-8,true);
  for(let n of [-1,1])for(let l of [-1,1])court(u-w*.25+n*w*.115,v+d*.236*l,w*.21,d*.4,true,false);
  return
 }
 if(i==5&&j==6){
  add('smallPagoda',u-w*.245,0,v-d*.235,1.35,1.32,1.35,0,0xffffff,-1,undefined,'',42);
  for(let s of [-1,1])tree(u-w*.245+s*15,v-d*.235,8,5);
  court(u+w*.2,v-d*.235,w*.4,d*.4,true,false);
  for(let s of [-1,1])court(u+s*w*.238,v+d*.235,w*.436,d*.41,true,false);
  return
 }
 if(i==5&&j==5){
  house('hall',u,v+22,41,17,2,0,0,1.23);
  for(let s of [-1,1]){
   house('hall',u+s*42,v+24,29,9,1,PI/2);
   court(u+s*31,v-24,54,35,true,false);
   for(let t=0;t<6;t++)tree(u+s*29,v+10+t*6,7,5)
  }
  return
 }
 if(i===6&&j===9){
  plane(u,v,w*.83,d*.77,0xb5975b,.067,'grass');
  for(let k=-4;k<=4;k++){
   let z0=v+k*8.1;
   cube(u+42,0,z0,.33,3,.3,timber);
   cube(u+42,1,z0,.5,2.7,2.7,ivory);
   cube(u+42,1.67,z0,.56,1.35,1.35,plum);
   sprite(k%2?0:8,u-16,0,z0,1.64,2.14);
   tree(u+52,z0,7,6)
  }
  house('hall',u-43,v,55,11,1,PI/2);
  return
 }
 if(i==4&&j==8||i==5&&j==11){
  let peach=i==4;
  for(let s of [-1,1]){
   if(peach)colonnade(u+s*39,v,60,true);
   else hall(s>0?'westhall':'templehall',u+s*39,v,28,12,1.23,0,-s*PI/2);
  }
  hall(peach?'court':'templehall',u,v-28,32,14,1.38);
  hall(peach?'westhall':'court',u,v,peach?18:34,13,1.47);
  hall('gatehouse',u,v+35,18,7,1);
  for(let s of [-1,1])party(u+s*18,v+17,6,clergy);
  for(let k=-4;k<=4;k++)for(let s of [-1,1])tree(u+27*s,v+k*10,7,2);return
 }
 if(i==0&&j==12){
  for(let s of [-1,1])temple(u+s*w*.25,v,w*.46,d-6,true,s<0?'library':'great');
  return;
 }
 if(i==5&&j==8||i==9&&j==7){
  temple(u,v,w-7,d-6,true,info.type);return
 }
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  let W=w/2-9,D=d/2-8;
  let xx=u+(a-.5)*w/2,zz=v+(b-.5)*d/2;
  if(i===2&&j===5&&a===1&&b===1){
   enclosure(xx,zz,W-2,D-2,'small');
   build('courtly',xx,zz-10.7,35,12.4,0,1.41);
   plane(xx,zz,12,40,0xad7152,.105);
   for(let s of [-1,1]){
    grove(xx+s*17,zz,8.4,14);
    planter(xx+s*17,zz,7,6,97);
    prop('table',xx+s*12,zz+9);party(xx+s*12,zz+9,6,staff);
    lamp(xx+s*9,zz+3);person(84,xx+s*4,zz-3);
   }
   crowd(xx,zz+13,42,0,17,1.46);
   for(let s of [-1,1]){
    house('house',xx+s*31,zz,22,10,1,PI/2);tree(xx+s*18,zz+9,8,1);
    for(let k=0;k<6;k++)sprite(8,xx+s*7,0,zz+3+k*2,1.6,2.13)
   }
   continue
  }
  if(i===7&&j===4&&a===0&&b===0){
   build('courtly',xx,zz-12,38,13,0,1.45);
   for(let k=-5;k<=5;k++)lantern(xx+k*3.2,6.48,zz-4,1.3);
   for(let s of [-1,1]){
    house('shop',xx+s*37,zz,26,12,2,PI/2);
    tree(xx+s*26,zz+9,11,2);vendor(xx+s*18,zz+8,0,2,true)
   }
   for(let s of [-1,1]){
    for(let j=-2;j<=2;j++){
     let x0=xx+s*12,z0=zz+3*j+4;prop('table',x0,z0);party(x0,z0,3,family,1.37)
    }
    grove(xx+s*18,zz-2,8.4,8);grove(xx+s*20,zz+14,9,9);
    for(let k=0;k<7;k++)lantern(xx+s*(k+1)*2.2,3.51,zz-4)
   }
   sprite(63,xx,.12,zz+8,7,6);sprite(62,xx,.13,zz+8,3,3);
   for(let k=0;k<26;k++)sprite(4*(k%8),xx+range(-11,11),.08,zz+range(12,18),1.5,2);
   continue
  }
  if(info.type==='stage'&&a===1&&b===1){
   enclosure(xx,zz,W-3,D-2,'small');
   hall('templehall',xx,zz-11,28,10,1.23);
   for(let t of [-1,1]){
    build('gallery',xx+t*28,zz,31,6,PI/2);
    for(let j=-2;j<=2;j++)grove(xx+t*19,zz+6*j,8,15);
    lamp(xx+t*9,zz+5)
   }
   crowd(xx,zz+12,41,0,22);continue
  }
  residential(xx,zz,W,D,b?1:-1,info,a==b?'rich':'shops');
 }
}
function specialVisit(info,x,z,w,d){
 const k=info.type;
 const [a,b,s,r]=({
  office:[-w/4,1,43,-.7],stage:[w/4,d/4,51,.24],great:[w*.25-18,23,43,-.62],
  twin:[-w*.25,12,61,-.28],blue:[-w*.31,-33,44,2.42],abbey:[22,20,50,.4],
  immortal:[20,-14,42,.7],brick:[12,-6,46,.71],heaven:[-20,21,50,-.48],
  range:[-14,32,53,-.75],sutra:[-21,34,39,-.28]
 })[k];
 const u=x+a,v=z+b;
 sideVisits.set(info.name,{x:u,z:v,s,phi:r,tilt:.53,y:2.91});
 if(k==='brick'){
  let q=x-w*.245,p=z-d*.235;
  for(let t of [-1,1]){
   build('gallery',q+t*22,p,30,5,PI/2);
   for(let j=-2;j<=2;j++){grove(q+t*17,p+j*7,7.83,14);lamp(q+t*13,p+j*7)}
   planter(q+t*12,p+13,6,8,99);party(q+t*7,p+12,6,clergy);
   crowd(q+t*10,p,0,25,17)
  }
  prop('incense',q,p+9);prop('stele',q+5,p+9)
 }
 if(k==='great'||k==='immortal'||k==='blue'){
  for(let t of [-1,1]){
   planter(u+t*6,v,6,8,k==='blue'?97:99);
   for(let j=-1;j<2;j++)grove(u+t*8,v+j*4-3,range(5,9.8),wardTree(info))
  }
 }
 if(k==='blue'){
  ribbon(u,v,18,3,26,0xc6a974,.134);
  prop('stele',u,v,PI,1.18);party(u,v-2,5,clergy);
  for(let t of [-1,1]){lamp(u+t*3,v-2);grove(u+t*11,v+2,9.52,14)}
 }else troupe(info,u,v,a<0?-1:1)
}
function vendor(x,z,r,idx,east){
 const tint=pick([0xe44731,0x3e9a96,0xf1ac50,0xc73544,0xf7dc9c,0x718cb5]);
 const pt=(u,v)=>[x+u*Math.cos(r)+v*Math.sin(r),z-u*Math.sin(r)+v*Math.cos(r)];
 if(idx%3){
  add('stand',x,0,z,1,1,1,r,tint,-1,undefined,'mid');
 }else{
  add('parasol',x,0,z,1,1,1,r,tint,-1,undefined,'mid');
  cube(x,0,z,2.9,.84,1.47,timber,r,'near');
 }
 for(let i=-1;i<2;i++){
  let [u,v]=pt(i,.19);
  let colors=east?[0xee704b,0x24bec3,0xffcb4c,0xa93659,0x80a754]:[0xde5f22,0xe6b53b,0x618646,0xdab983,0x962b25];
  let tint=colors[(i+idx+1)%5];
  cube(u,.91,v,.86,.19,.91,tint,r,'near');
  if(east){
   for(let k=0;k<3;k++)cube(u,1.11+k*.12,v,.8-k*.06,.12,.83,colors[(idx+k+1)%5],r,'near');
  }else{
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    let [l,m]=pt(i+a*.245,.18+b*.23);
    cube(l,1.1,m,.211,.23-(Math.abs(a)+Math.abs(b))*.046,.205,tint,r,'near')
   }
  }
 }
 const [u,v]=pt(.62,-1.12);sprite(pick([0,4,8,12,16,20,24]),u,.06,v,1.49,1.94)
}
function shopfront(x,z,r,i,east){
 const pt=(u,v)=>[x+u*Math.cos(r)+v*Math.sin(r),z-u*Math.sin(r)+v*Math.cos(r)];
 let level=i%5==0?3:pick([1,2,2,2]),h=range(.93,1.25);
 house(i%5==0?'tower':'shop',x,z,11,8.3,level,r,0,h,pick([0xffedcf,0xfffcf5,0xdae8ed]));
 for(let a of [-1,1]){
  let [u,v]=pt(a*4.56,4.59);
  lantern(u,2.03*h,v,1.03);
  if(level>1)lantern(u,6.42*h,v,1.16);
 }
 let [u,v]=pt(3.72,6.2);
 cube(u,0,v,.125,5.8,.125,timber,r,'near');
 sprite(48+(east?i+3:i)%12,u+.54*Math.cos(r),2.75,v-.54*Math.sin(r),1.53,3.04,'near');
 let [a,b]=pt(-1.91,7.22);
 vendor(a,b,r,i,east);
 if(i%3==1){
  let [c,d]=pt(5.47,5.85);tree(c,d,range(7.4,10.6),pick([2,3,4,1]))
 }
}
function market(east){
 cityData.markets++;
 let x=east?1594:350,z=773,w=186,d=214;
 plane(x,z,w,d,0xe6c192,.067);
 enclosure(x,z,w,d,'market');
 const saved=seed;marketDitches(x,z,w,d);seed=saved;
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  let a=x+i*w/3,b=z+j*d/3;
  for(let side of [-1,1]){
   for(let k=-1;k<=1;k++){
    shopfront(a+k*12.8,b+side*22,side>0?0:PI,Math.floor(rnd()*12),east);
    shopfront(a+side*18.7,b+k*12.55,side*PI/2,Math.floor(rnd()*12),east)
   }
  }
  if(i===-1&&j===-1){
   const state=seed;basin(a,b,east);seed=state
  }else if(!i&&!j){
   house('tower',a,b,20,15,3,0,0,1.54);
   for(let side of [-1,1])tree(a+side*10,b+8,10,2);
  }else{
   house('house',a,b,16,10,1);
   for(let t=0;t<6;t++)tree(a+range(-10,10),b+pick([-10,10]))
  }
 }
 for(let s of [-1,1]){
  let a=x+s*w/6,b=z+s*d/6;
  crowd(a,z,0,d-8,128,3.87,east?.03:.09);
  crowd(x,b,w-7,0,163,5.9,east?.02:.065);
  for(let t of [-1,1]){
   let p=x+t*w/6;
   for(let m=-1;m<=1;m++){
    let f=p+18*m+6.1;
    for(let side of [-1,1])cube(f,0,b+side*8,.16,5.27,.16,timber,0,'near');
    for(let l=-4;l<=4;l++){
     let y=5.08;
     cube(f,y,b+l*1.86,.065,.066,2,0x342023,0,'near');
     if(l%2==0)lantern(f,y-1.45,b+l*1.86,1.02);
    }
   }
   // Dancers, rugs and an audience at the crossings
   sprite(63,p,.102,b,5.5,5.5,'near');
   sprite(62,p,.13,b,2.95,3.08);
   for(let m=0;m<20;m++){
    let theta=m*TAU/20;
    sprite(pick([0,4,8,12,16,20,24,28]),p+Math.cos(theta)*4.58,.08,b+Math.sin(theta)*3.79,1.43,1.9);
   }
  }
 }
}
function avenue(){
 // Through-streets in the spaces between the walled wards
 for(let i=0;i<=10;i++){
  let x=X[i],start=i>=3&&i<=7?654:10;
  for(let j of [start,...Z.filter(v=>v>start&&v<1720)]){
   let end=Z[Z.indexOf(j)+1],z=(j+end)/2;
   let major=i===5;
   if(i==9&&j>=1487)continue;
   if(i==9&&j>=346&&j<654)continue;
   crowd(x,z,0,end-j,major?201:56,dx(i)*(i==2||i==8?.36:.59),major?.17:.075);
   traffic(x,z,0,end-j,major?4:2);
   for(let side of [-1,1]){
    let a=x+side*(dx(i)-2.9);
    for(let t=j+17;t<end-10;t+=major?10:16){
     tree(a,t,major?range(7,11):range(4.5,8),pick([0,1,5,6,7]));
     if(major){
      cube(a-side*1.5,0,t,.2,5.6,.2,brick,0,'mid');lantern(a-side*1.5,4.2,t);
     }
    }
    if(major)plane(a+side*.88,z,1.12,end-j-21,blue,.069,'water');
   }
   if(i===2||i===3){let state=seed;canal(i,j,end);seed=state}
  }
 }
 for(let j=1;j<13;j++){
  for(let i=0;i<10;i++){
   if(j<4&&i>=3&&i<=6||j==5&&(i==1||i==8)||j==3&&i==9||j>=11&&i>=9)continue;
   let x=(X[i]+X[i+1])/2,z=Z[j];
   crowd(x,z,X[i+1]-X[i]-3,0,j==4?116:64,dz(j)*.56,.07);
   traffic(x,z,X[i+1]-X[i],0,j==4||j==8?4:2);
   for(let t=X[i]+19;t<X[i+1]-12;t+=15)for(let side of [-1,1])tree(t,z+side*(dz(j)-2.3),range(4.3,7.4),pick([0,1,6,7]))
  }
 }
}
function portal(x,z,wide=3,rot=0,size=1){
 const pos=(a,b)=>[x+size*(a*Math.cos(rot)+b*Math.sin(rot)),z+size*(b*Math.cos(rot)-a*Math.sin(rot))];
 let W=wide*5.6+4;
 for(let i=0;i<=wide;i++){
  let a=(i-wide/2)*5.6,[u,v]=pos(a,0);
  const breadth=(i==0||i==wide?3.99:1.91)*size;
  cube(u,0,v,breadth,6.4*size,9*size,brick,rot);
  let keep=seed;
  cube(u,0,v,breadth+.17,size*.62,9.22*size,0x97826c,rot);
  for(let j of [-1,1]){
   let [A,B]=pos(a,j*4.56);
   cube(A,1*size,B,breadth*.77,4.22*size,.2*size,0x791e18,rot,'mid');
   for(let l of [1.13,4.03,5.32])cube(A,l*size,B,breadth*.84,.135*size,.28*size,gold,rot,'mid');
   for(let l of [1.8,2.6,3.4])for(let k of [-1,1]){
    let [q,p]=pos(a+k*.41,j*4.76);
    cube(q,l*size,p,.19*size,.2*size,.18*size,0xf7b93e,rot,'lane')
   }
  }
  seed=keep;
  for(let s of [-1,1]){
   let [c,d]=pos(a,4.85*s);lantern(c,4.7*size,d,1.3*size)
  }
 }
 cube(x,6.4*size,z,W*size,2.3*size,9.1*size,brick,rot);
 cube(x,8.7*size,z,(W+.7)*size,.61*size,10*size,ivory,rot);
 const kept=seed;
 for(let s of [-1,1]){
  let [a,b]=pos(0,s*5.04);
  for(let j of [6.45,8.37])cube(a,j*size,b,W*size,.17*size,.23*size,0xd49643,rot,'mid');
  for(let j=0;j<=wide;j++){
   let q=(j-wide*.5)*5.6;
   const [l,t]=pos(q,s*5.84);
   person(84,l,t,2.11);if(j===0||j===wide)torch(l,t)
  }
 }
 seed=kept;
 const gateId=wide===5?(z===643?0:z===302?1:x===1385?2:-1):-1;
 if(gateId>=0){crownPortal(gateId,x,z,size);return}
 hall(wide>=5?'gateTower':'gatehouse',x,z,W*.87*size,8.39*size,1.06*size,9.28*size,rot);
}
function perimeter(){
 plane(972,710,8500,8100,0x9fa756,-.12,'grass');
 plane(972,865,1944,1730,0xc19a6d,0,'grass');
 for(let p of [456,972,1488])plane(p,2032,p==972?29:18,604,dust,-.04);
 for(let p of [346,654,1130])for(let s of [-1,1])plane(972+s*2200,p,2456,18,dust,-.04);
 for(let a=-39;a<=39;a++){
  let u=972+a*126;
  plane(u,-672+Math.sin(a*.42)*49,134,108,blue,-.03,'water',-.16*Math.cos(a*.42));
  for(let i=0;i<11;i++){
   let v=range(1800,2150);
   if(Math.min(...[456,972,1488].map(a=>Math.abs(u-a)))>84)
    plane(u,v,98,52,pick([0x778d40,0xc3ad52,0xbb9a45,0x8a9a48]),-.09+i*.003,'grass');
  }
 }
 for(let v of [false,true]){
  let L=v?1730:1944;
  for(let s of [-1,1]){
   let gates=v?[346,654,1130]:s<0?[160,365,568,972,1385]:[456,972,1488];
   let x=v?972+s*972:972,z=v?865:865+s*865;
   let holes=[];
   for(let p of gates){
    let main=p==972||p==1385,n=main?5:3,k=main?1.45:1;
    holes.push([p-L/2,(n*5.6+3.6)*k]);portal(v?x:p,v?p:z,n,v?PI/2:0,k)
   }
   wall(x,z,L,v,7.35,holes,0xbb8158);
   if(v||s>0){
    plane(x+(v?s*14:0),z+(v?0:s*14),v?7:L,v?L:7,blue,.028,'water');
    for(let p of gates)plane(v?x+s*30:p,v?p:z+s*30,v?60:15,v?15:60,pave,.09);
   }
   for(let p=62;p<L;p+=96){
    if(gates.some(g=>Math.abs(g-p)<37))continue;
    house('tower',v?x:p,v?p:z,11,9,1,0,7.34)
   }
  }
 }
 for(let x of [0,1944])for(let z of [0,1730])house('tower',x,z,16,14,3,0,5);
 for(let i=0;i<1800;i++){
  let x=range(-290,2260),z=range(-550,2060);
  if((x< -20||x>1964||z< -18||z>1754)&&!(x>1130&&x<1570&&z<0))tree(x,z,range(5,13),pick([0,1,5]));
 }
}
function imperial(){
 const x=972;
 plane(x,324,560,647,0xe4bc88,.056);
 for(let i of [-1,1]){
  wall(x+i*280,324,648,true,6,[[-152,21],[22,21],[182,21]],brick);
  for(let z of [172,346,506])portal(x+i*280,z,3,PI/2);
 }
 for(let z of [302,643]){
  wall(x,z,560,false,6,[[-145,20],[0,35],[145,20]],brick);
  for(let s of [-1,1])portal(x+s*145,z);
  portal(x,z,5,0,1.13);
 }
 for(let s of [-1,1]){
  wall(x+s*143,150,300,true,4,[[0,13]],brick);
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
   let u=x+s*(62+i*83),v=343+60*j;
   let length=64+((j+i)%3)*4;
   wall(u,v-23,length,false,2.41);
   wall(u,v+23,length,false,2.41,[[0,9]]);
   for(let a of [-1,1])wall(u+a*length*.5,v,46,true,2.41,[[0,6]]);
   ministryGate(u,v+23,i*5+j+(s>0?15:0));
  }
  for(let z=333;z<626;z+=13)tree(x+s*16,z,10,pick([0,5]));
  for(let j=0;j<5;j++){

   for(let k of [69,126,164,248])tree(x+s*k,32+j*51,10,2)
  }
 }
 innerCourt(x);
 crowd(x,473,0,311,163,9,.09);
}
perimeter();
for(let i=0;i<10;i++)for(let j=0;j<13;j++){
 if(i>=3&&i<=6&&j<4||(i==1||i==8)&&(j==4||j==5))continue;
 if(i==9&&(j==3||j>=11))continue;
 ward(i,j)
}
seed=52222;market(false);market(true);avenue();imperial();greatPalace();
easternGarden();
seed=66651;
garden(1817,1602,216,212);
for(let i=0;i<7;i++){
 let u=1735+i*26;
 build(['library','gazebo','gallery','villa','belfry','lodge','chapel'][i],u,1506+range(-3,3),16,10);
 vendor(u,1514,0,i,true);party(u,1516,4)
}
crowd(1817,1519,180,0,84,1.1);
// Incoming parties and horse traffic on the southern and lateral approaches
for(let x of [456,972,1488]){
 const major=x==972;
 plane(x,1745,major?46:20,49,pave,.117);
 for(let s of [-1,1]){
  for(let k=0;k<14;k++){
   let z=1760+k*10;
   tree(x+s*(major?18:11),z,range(6,11),pick([0,1,5,6,7]));
   if(k<5&&major){vendor(x+s*24,z,s<0?PI/2:-PI/2,k,false);lantern(x+s*22,2.75,z)}
  }
 }
 for(let j=major?-2:-1;j<=(major?2:1);j++){
  crowd(x+j*5.6*(major?1.45:1),1760,0,102,major?31:18,.7,.16);
 }
}
for(let x of [0,1944])for(let z of [346,654,1130]){
 crowd(x+(x==0?-33:33),z,114,0,45,1.2,.18)
}
for(let i=0;i<820;i++){
 const x=pick([-1,1])*range(1040,2600)+972,z=range(-440,1810);
 tree(x,z,range(8,18),pick([0,1,5,6]));
 if(i%9==0){
  plane(x,z,range(50,124),range(36,80),pick([0x97a654,0xb19440,0x94924b]),-.064,'grass');
  house('hut',x,z,14,9);
 }
}
civicLife();
waterRoutes();
dressStreets();dressPalaces();vermilionWay();sideWays();
{
 const gardenSeed=seed;seed=6789;
 // Return views towards Chengtian, leaving a clear passage along the wall.
 for(let [x,z,len,k] of [[856,295,18,15],[888,296,13,9],[906,294,9,14],[1077,295,19,8],[1044,294,11,12]]){
  borderGarden(x,z,len,0,k,3);
  prop('gardenRock',x-len*.32,z-1.1,.4,1.41);
  grove(x+len*.33,z,8.91,k)
 }
 seed=gardenSeed
}
plantPalaces();layWalks();closeDetails();carveLongwei();dressHonour();dressDanfeng();
// Windblown petals are generated after the street plan so they cannot change its seed.
for(const [x,z,rx,rz] of [[350,773,92,103],[1594,773,92,103],[1817,1602,94,87],[1817,544,96,83],[1426,1427,42,45],[972,688,20,52]]){
 for(let i=0;i<rx*5;i++){
  add('cube',x+range(-rx,rx),.12,z+range(-rz,rz),.108,.051,.06,range(-2,2),pick([0xffd2b5,0xff96a1,0xffed9c]),-2,undefined,'close');
 }
}
