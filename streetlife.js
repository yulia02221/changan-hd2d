'use strict';
const stats={shops:0,carts:0,wards:[],blocks:0};
const family=[0,4,8,12,16,20,24,28,88,92], clergy=[80,80,80,28,12,4], staff=[8,16,84,84,0];
function prop(k,x,z,r=0,s=1,c=0xffffff,lod='bush',y=.07){
 add(k,x,y,z,s,s,s,r,c,-1,undefined,lod,4*s)
}
function person(n,x,z,h=range(1.72,2.13),y=.1){
 sprite(n,x,y,z,h*(n>=64&&n<76?2:n==32||n==36?1.38:n>=76?1:.76),h,'near')
}
function party(x,z,n,cast=family,r=2.1){
 const start=range(0,TAU);
 for(let i=0;i<n;i++){
  let a=start+TAU*i/n;
  person(pick(cast),x+Math.cos(a)*r,z+Math.sin(a)*r,range(1.67,2.09));
 }
}
function coach(x,z,ax,az,n=64,time=rnd(),speed=3.3){
 let h=n==76?2.84:3.06;
 sprite(n,x,.12,z,n==76?h:h*2.11,h,'near',[ax,az,speed/Math.hypot(ax,az),time],0xffffff,Math.hypot(ax,az)*.5+4);
 if(n!==76)stats.carts++
}
function flora(x,z,h=range(1,2.4),n=pick([97,97,98,99,100,101,102])){
 sprite(n,x,.08,z,n==96?h*.78:h*1.52,h,'bush')
}
function grove(x,z,h=range(5.4,9.8),id=pick([8,9,10,11,12,13,14,15])){
 tree(x,z,h,id);
 if(id==8||id==9||id==15){
  for(let i=0;i<3;i++){
   let light=i==0;
   add('cube',x+range(-4,4),light?range(1,3):.13,z+range(-4,4),.108,.089,.082,0,light?0xfff787:0xffc6b4,light?-3:-2,undefined,'bush')
  }
 }
 for(let j=0;j<4;j++)flora(x+range(-2.2,2.2),z+range(-1.3,1.3),range(.9,2.2),pick([97,98,99,100,102,103]));
}
function lamp(x,z){
 prop('stoneLamp',x,z);
 pool(x,z,6,6,.94,1);
 sprite(61,x,-.47,z,4.7,4.7,'bush')
}
function planter(x,z,w,d,kind){
 plane(x,z,w,d,pick([0x6c853d,0x788d49,0x94a653]),.112,'grass');
 for(let n=0;n<w*d*.31;n++)
  flora(x+range(-.48,.48)*w,z+range(-.48,.48)*d,range(.83,1.75),kind||pick([98,99,102,97]));
}
function sign(x,z,k,r=0,y=3.61,w=3.06){
 add('sprite',x,y,z,w,w*.41,1,r,0xffffff,k,undefined,'near',w)
}
const storefronts=['lodge','tavern','scribe','tavern','weave','scribe','tavern','scribe','stable','weave','kiln','lodge','weave','granary','weave','tavern'];
function outlet(x,z,k,r=0,w=12,d=7.1){
 let type=frontKind(k,x,z),dir=Math.cos(r),t=dir*d/7;
 build(type,x,z,w,d,r);
 const kept=seed;
 for(let a of [-1,1]){
  let u=x+a*w*.423,v=z+5.2*t;
  if(a===1&&k%3===1)prop('vat',u,v,r,.61);
  else for(let j=-1;j<=1;j++)flora(u+j*.54,v+range(-.42,.42),range(.95,1.69),k%2?98:99);
 }
 seed=kept;
 let y=fronts[type]?3.22:['lodge','tavern'].includes(type)?3.19:2.71;
 if(type=='granary')y=3.45;
 sign(x,z+4.47*t,k+112,r,y,3.47);
 for(let side of [-1,1])lantern(x+w*.35*side,1.75,z+4.5*t,.9);
 if(k==4||k==9)prop('silks',x,z+5.42*t,r,.8);
 else if(k==8)person(32,x,z+5.48*t,2.48);
 else if(k==0||k==11||k==13||k==10)prop('goods',x-1,z+5.57*t,r);
 else if(k==12)for(let i=-2;i<=2;i++)flora(x+i*1.4,z+5.74*t,1.51,pick([98,99,100,101]));
 else prop('table',x-1,z+5.71*t,r);
 person(pick([4,8,16,24,92]),x+w*.23,z+5.42*t);
 if(rnd()<.78)person(pick(family),x-1,z+6.84*t);
 const post=x-w*.425;
 cube(post,0,z+5.25*t,.102,4.36,.102,timber,0,'bush');
 sprite(48+[7,0,1,5,6,4,7,10,7,2,8,4,1,5,9,7][k],post+.52,1.94,z+5.23*t,1.17,2.32);
 for(let j=0;j<3;j++)flora(x+w*.46+range(-.76,.76),z+(4.83+range(-.38,.46))*t,1.46+j*.18,pick([97,98,99]));
 if(k==1||k==11||k==0)for(let j of [-1,1])lantern(x+j*w*.285,5.21,z+3.38*t,1.12);
 const save=seed;
 for(let s of [-1,1]){
  const u=x+s*w*.41;
  cube(u,0,z+4.1*t,.2,3.31,.2,timber,0,'bush');
  cube(u,.03,z+4.1*t,.48,.27,.48,stone,0,'bush');
  if(k!==8&&k!==13&&k!==11){
   let l=x+s*w*.27,v=z+4.97*t;
   cube(l,.12,v,w*.22,.57,1.04,0x743624,0,'bush');
   cube(l,.69,v,w*.23,.12,1.16,0xb17a40,0,'bush');
   for(let j=-1;j<=1;j++)cube(l+j*.67,.8,v,.63,.16+(j===0?.21:.04),.97,[0xf4b54f,0xc73629,0x3c9679,0xe8d49c,0x734369][(j+1+k)%5],0,'bush')
  }
 }
 seed=save;
 stats.shops++
}
// A run of dwellings faces a service yard or cross street. Alleys remain continuous.
function residential(x,z,w,d,side,info,mode){
 let count=Math.max(2,Math.floor(w/range(15.3,20.4))),span=w/count;
 let front=z-side*(d*.5-7.15),back=z+side*(d*.5-6.25),r=side==1?PI:0;
 const signs={caravan:[11,8,5],goods:[13,11,8],music:[14,2,1],stable:[8,0,13],weave:[4,9,12],herb:[5,12,2],farm:[13,3,15],temple:[12,7,2],college:[7,2,15],kiln:[10,13,6],tea:[2,3,15]};
 let retail=mode=='shops'?2:mode=='field'?0:1;
 let edge=Math.floor(rnd()*count);
 let lawn=mode==='garden'||mode==='field';
 plane(x,z,w-.68,d-1,lawn?0x899752:pick([0xbc925f,0xc39b70,0xcdaa7a,0xd4ae82]),.072,'grass');
 let lane=z+side*.9;
 blocksToDress.push({x,z,w,d,info,side,span,n:count,mode});
 const themeIndex=styleOf(info)+Math.floor(x*7+z*31);
 plane(x,lane,w,3.62,0xd3b082,.094);
 if(mode==='rich')wall(x,back+side*5.2,w,false,1.73);
 for(let i=0;i<count;i++){
  let a=x-w/2+span*(i+.5),m=(i+count-edge)%count;
  let bw=span*range(.7,.838),bd=Math.min(7.68,d*.18);
  let occupied=d>31;
  if(mode=='field'){
   planter(a,back,span*.84,8,pick([97,100,102]));
   build(i%2?'granary':'stable',a,front,bw,bd,r,.84);
   person(88,a,lane);prop('goods',a+4,lane-2);
   if(i%2)grove(a-4,lane+2,6,12);
   continue
  }
  if(mode==='garden'&&i%2==0){
   build(i%4==0?'gazebo':'gallery',a,back,bw*.88,bd,0,1.06);
   grove(a-2,back-side*5,7.94,pick([8,9,15]));
  }else{
   let use=mode=='rich'?pick(['villa','library','courtly']):mode=='shops'?pick(['granary','lodge','library','kiln']):pick(['weave','scribe','villa','house','house','granary']);
   use=laneBuilding(mode,use,themeIndex+i*17,bw);
   if(bw>11&&i===1&&d>38&&mode!='shops')build(mode=='rich'?'villa':'scribe',a,back,bd*1.36,bw*.58,side*PI/2,1.1);
   else if(use=='house')house('house',a,back,bw,bd,rnd()<.14?2:1,r,0,range(.77,1.06));
   else build(use,a,back,bw,bd,r,range(.82,1.13),0,pick([0xfff5ed,0xe6efff,0xf4e2c4,0xffffff]));
  }
  if(!occupied){party(a,lane,3);continue}
  if(m<retail){
   let id=pick(signs[info.type]||[2,3,6,0,7,9,12,15,11]);
   if(m===0)id=({宣阳:9,升平:3,崇仁:14,长兴:6,延寿:7,宣平:6})[info.name]??id;
   outlet(a,front,id,r,bw,Math.min(7.5,bd));
  }else if(m==retail&&mode!=='shops'){
   if(mode=='rich')house('gate',a,front,bw*.72,4.7,1,r);
   else if(i%2==0)prop('well',a,front);
   else vendor(a,front,r,i,i%3==0);
   grove(a+span*.29,front+side*1.5,range(6.1,9.8));
   party(a,front-side*3,3,family,1.58)
  }else if(mode==='rich'||i%3==0)build('gallery',a,front,bw,5.17,r);
  else if((themeIndex+i)%4===0)house('house',a,front,bw,bd,1,r,0,.86);
  else build(['courtyard','reedHome','loft','bookRoom','wineHouse'][(themeIndex+i)%5],a,front,bw,bd,r,.96);
  if(d>45){
   let zz=z+side*(d*.5-16);
   if(i%2)build('gallery',a+span*.28,zz,d*.19,4.7,PI/2,.85);
   else prop('silks',a-1,zz,0,.96);
   grove(a-span*.32,zz,range(5,9));party(a,zz-side*2,3)
  }
  if(i===edge||i%3==2){prop(pick(['table','well','goods']),a,lane+2.32);party(a,lane+2.32,2)}
  if(i<count-1){
   if(d>40)wall(a+span*.48,back-side*2.6,15,true,1.65);
   if(rnd()<.86)grove(a+span*.45,front+side*4.89,range(5.2,8.6));
  }
  if(rnd()<.63)flora(a+span*.34,lane-2.24,range(2.8,5.33),96);
 }
 crowd(x,lane,w-6,0,Math.ceil(w*.218),.94);
 if(retail)coach(x,lane,w-5,0,68,rnd(),1.76);
 for(let s of [-1,1]){
  lamp(x+s*(w*.5-2.2),lane-2.04);
  if(d>38)grove(x+s*(w*.5-2.8),z+side*6.16,7.1)
 }
 stats.blocks++
}
function yard(x,z,w,d,info){
 const k=info.type,H=d*.5,W=w*.5;
 const t=districts.indexOf(info)%8,face=t%2?1:-1;
 const glazes=[0xfff7f1,0xf3edd1,0xe0ecff,0xffe8d9,0xd1f8ec,0xfffbec,0xe6e3ff,0xffffff];
 let a=Math.min(w*.335,32),b=z-H*.59,front=z+H*.52;
 const set=(s=64,y=3,angle=.21,dip=.58,X=x,Z=z)=>destinations.set(info.name,{x:X,z:Z,s,phi:angle,tilt:dip,y});
 set(Math.min(82,w*.91),4,.24,.66);
 let sides=[-1,1],monastic=['temple','cloister','paired','double','tao','shrine'].includes(k);
 plane(x,z,w-.8,d-.5,monastic?0xc6ad84:0xcda779,.082);
 plane(x,z,6,d,0xe3c793,.094);
 for(let s of sides){
  grove(x+s*W*.882,b,range(6.7,10.8),wardTree(info));
  lamp(x+s*W*.218,front+2);
  for(let i=0;i<5;i++)flora(x+s*(W-2),z+(i-2)*d*.14,range(3.2,5.95),96)
 }
 if(monastic){
  const main=k=='tao'?['courtly','villa','courtly','chapel'][t%4]:['chapel','courtly','library','chapel','villa','chapel','courtly','library'][t];
  if(precincts[info.name])courtyards(info,x,z,a,H,t,glazes[t]);
  else if(t===0||t===3||t===5)hall(t===3?'court':'templehall',x,b,a*.86,Math.min(10,H*.43),1.07+t*.047);
  else build(main,x,b,a*(.82+.062*(t%5)),Math.min(12,H*.48),0,1.16+t*.055,0,glazes[t]);
  for(let s of sides){
   let p=x+s*w*(.33+.012*(t%4));
   if(precincts[info.name])courtWing(info,p,z,s,H,t);
   else if(k=='double'||k=='paired'){
    if(k=='double')add('pagoda',p,0,z,.98,.67,.98,0,0xffffff,-1,undefined,'',24);
    else build(s<0?'shrine':'belfry',p,z,12.4,10.4,0,1.33)
   }else{
    let wing=k==='cloister'&&s===face?'library':k==='tao'&&s===face?'gazebo':s===face?'gallery':['belfry','gallery','gazebo','gallery','villa','belfry','gallery','gazebo'][t];
    build(wing,p,z+(s===face?-1:1)*H*.11,wing==='gallery'?17:12,8.2,-s*PI/2,1.01+t*.038);
    for(let j of [-1,1])grove(p,z+H*.61*j,7.6,k=='tao'?8:14)
   }
   for(let j=0;j<3;j++)person(80,x+s*(6+j*1.62),z+2)
  }
  for(let s of sides){grove(x+s*W*.48,z-4,8.1,k=='tao'?9:14);planter(x+s*W*.51,front,7,4,98);lamp(x+s*4,z-4)}
  if(['开明','翊善','修德','立政'].includes(info.name))build(k=='shrine'?'belfry':'shrine',x+face*a*.61,z+1.2,8,7,0,.84+.051*t);
  prop('incense',x,z+.7);party(x,front,6,clergy,3.41);crowd(x,front+1,w*.63,0,24,1.57);
  set(k=='double'?91:71,k=='double'?8:4,.19,.55);
 }else if(['garden','orchard','herb','farm'].includes(k)){
  plane(x,z,w,d,0x7e984e,.101,'grass');
  if(k=='garden'){gardenWard(x,z,w,d,info);return}
  else{
   for(let s of sides)for(let j=0;j<3;j++){
    let xx=x+s*(4+(W-6)*(j+.5)/3);
    let width=(W-8)/3;
    planter(xx,z+H*.14,width-2,H*1.23,k=='farm'?102:k=='herb'?[97,101,100][j]:98);
    if(k=='orchard')for(let u of [-1,0,1])grove(xx+range(-2,2),z+H*(u*.52+.13),range(5.2,8.43),pick([8,9,9]));
    else{person(88,xx,front+H*.29);prop('goods',xx-1,b+1)}
   }
   for(let s of sides)build(k=='orchard'?'gazebo':k=='farm'?'granary':'scribe',x+s*a*.69,b-1,15,7,0,1.02);
   plane(x,z,5,d,pave,.14);
   crowd(x,z,0,d-5,17,1.61);
   if(k=='orchard')for(let s of sides){prop('table',x+s*5,front);party(x+s*5,front,4)}
  }
  if(k=='orchard'){
   for(let j of [-1,1]){
    for(let l=0;l<11;l++)grove(x+range(-.42,.42)*w,z+H*j*range(.75,.94),range(6,10),pick([8,9,11]));
    for(let l=0;l<5;l++)lamp(x+j*3,z+(l-2)*7);
    planter(x+j*5,z,4,d*.88,99)
   }
  }
  set(57,2.44,-.42,.58)
 }else if(['caravan','stable','goods','kiln','lodge','weave','tea'].includes(k)){
  let shops={caravan:[11,5,8],stable:[8,0,8],goods:[13,11,13],kiln:[10,10,6],lodge:[1,0,15],weave:[4,9,4],tea:[3,2,15]}[k];
  if(info.name=='崇仁')shops=[14,0,14];
  let sw=Math.min(16,w*.243);
  for(let j=-1;j<=1;j++)outlet(x+j*sw*1.16,b,shops[j+1],0,sw,8.2);
  for(let s of sides){
   let p=x+s*(W-7.5);
   build(k=='goods'?'granary':'stable',p,z+3,d*.48,8.33,-s*PI/2,.96);
   for(let j=-1;j<=1;j++){
    let xx=x+s*(W*.48),zz=z+4*j+3;
    if(['lodge','tea'].includes(k)){
     prop('table',xx,zz);party(xx,zz,3,family,1.41);
     if(j!=0)add('parasol',xx,0,zz,1.21,1.18,1.21,0,s==1?0xefa547:0xc1341c,-1,undefined,'bush')
    }else if(['goods','kiln'].includes(k)){prop('goods',xx,zz);person(88,xx-2.15,zz)}
    else if(k=='weave'){prop('silks',xx,zz);person(4,xx+3.2,zz)}
    else {person(k=='caravan'?36:32,xx,zz,2.73);person(24,xx-s*2,zz+.3)}
   }
   vendor(x+s*9.5,z+1.4,0,s+2,k=='weave');party(x+s*9,z+4.1,4)
  }
  const savedTrade=seed;
  const theme=({崇仁:'zither',崇德:'kettle',靖恭:'loom',丰安:'vat',通化:'loom',群贤:'silks',永昌:'kettle',安乐:'well',长兴:'kettle',善和:'table',宣平:'drum',醴泉:'vat',崇义:'rack',大安:'sheaf',通轨:'goods'})[info.name];
  if(theme)for(let side of [-1,1]){
   let a=x+side*5.72;
   prop(theme,a,z+.92,side*.32,.94);
   person(theme==='loom'?4:theme==='zither'?16:88,a,z+2.4)
  }
  seed=savedTrade;
  const tea=k=='tea'||k=='lodge',cargo=k=='caravan'||k=='goods'||k=='stable';
  for(let s of sides){
   let px=x+s*(sw*.595),zz=b+7.65;
   grove(px,zz,range(6.42,9.21),tea?(s>0?8:13):cargo?12:9);
   planter(px,zz,3.6,3.4,99);
   lamp(px+s*1.85,zz+1.04);
   let sideX=x+s*(sw*1.88);
   if(w>75)build(cargo?'granary':'gazebo',sideX,b+2,11,9,0,1.14);
   let q=front-2;
   if(H>25){
    if(cargo){
     prop('goods',x+s*12,q);prop('goods',x+s*14,q+1.51);
     person(88,x+s*9,q);
     person(k=='caravan'?36:32,x+s*6,q,2.51);
    }else{
     prop('table',x+s*7,q);party(x+s*7,q,4,family,1.78);
     add('parasol',x+s*7,0,q,1.31,1.41,1.31,0,s>0?0xe6a345:0xdc5240,-1,undefined,'bush')
    }
   }
   grove(x+s*17,front+5,range(6.12,9.8),tea?8:13);
   lamp(x+s*5,z+3.7);
   for(let j=0;j<3;j++){
    let u=x+s*range(12,18),v=z+range(-7,5);
    person(pick(family),u,v)
   }
  }
  if(tea){
   prop('table',x+3.8,z-2);party(x+3.8,z-2,3);
   prop('well',x-4.2,z-2.5);party(x-4.2,z-2.5,3);
  }else if(cargo){
   for(let j=-1;j<=1;j++){prop('goods',x-4,z+j*1.6);person(88,x-6,z+j*1.89)}
  }
  for(let j=-1;j<=1;j++){
   let a=x+j*16,z0=front+7;
   if(H>25){vendor(a,z0,PI,j+3,k=='weave');party(a,z0-2,3)}
  }
  crowd(x,b+9.65,w*.67,0,Math.floor(w*.41),1.51);
  crowd(x,z+6,w*.79,0,Math.floor(w*.34),1.23);
  crowd(x,z+2,0,H*1.43,19,1.88);
  crowd(x,front+1.27,w*.75,0,33,1.4);
  coach(x,front+3.4,w*.82,0,k=='goods'?68:72);
  coach(x,front+5.67,-w*.76,0,76);
  let saved=seed;
  const deck=H*.59;
  for(let s of [-1,1]){
   let a=x+s*13.8;
   grove(a,z+5.6,range(5.17,7.7),s===1&&cargo?13:8);
   for(let j=0;j<7;j++)flora(a+range(-2,2),z+range(4,7),1.21,pick([97,98,99]));
   if(cargo){prop('goods',x+s*7.6,z+7);prop('rack',x+s*13,z+8,0,.81)}
   if(!cargo&&t%2===0)prop('silks',x+s*11.8,z+9,0,.81);
   if(k==='tea'||k==='lodge'){
    prop('rack',x+s*6.2,z-H*.59+6.5,0,.84);
    prop('table',x+s*3.62,z+6.95);person(4,x+s*3.62,z+7.93);
   }
   let u=x+s*sw*.59;
   cube(u,0,b+6.41,.14,5.1,.14,walnut,0,'bush');
   for(let j=0;j<4;j++)lantern(u,2.44+j*.78,b+6.63,.83)
  }
  for(let j=-5;j<=5;j++){
   let u=x+j*sw*.097;
   cube(u,4.49+.02*j*j,b+6.4,sw*.1,.05,.06,timber,0,'bush');
   if(j%2===0)lantern(u,3.9+.02*j*j,b+6.4,.79)
  }
  seed=saved;
  set(tea?40:46,2.59,tea?-.39:.38,.448,x,z-(H>28?4:2))
 }else if(['music','college','studio','scribe'].includes(k)){
  let music=k=='music';
  build(music?t%2?'courtly':'chapel':k=='college'?'library':['library','villa','chapel','courtly','villa'][t%5],x,b,Math.min(28,w*.4),9.4,0,1.13+t*.037,0,glazes[t]);
  for(let s of sides){
   build(music?'belfry':s==face||k=='college'?'gallery':t%3?'gazebo':'library',x+s*a,z,15,8.25,-s*PI/2);
   grove(x+s*w*.206,z-1,8.3,music?13:8);
   for(let j=0;j<3;j++){
    let p=x+s*(3.4+j*3.75);
    for(let row=0;row<2;row++){
     let q=z+row*3.25+2;
     prop(music?(row==0?'drum':'table'):'table',p,q);
     person(music?0:16,p,q+1);
    }
   }
  }
  for(let s of sides){
   let u=x+s*W*.38;
   planter(u,z-3,5.18,4.53,100);lamp(x+s*4,z-3);
   for(let j=0;j<4;j++){flora(x+s*W*.52,z+1+j*2,2.53,96);person(16,x+s*(W*.61),z-5+j*2.5)}
   grove(x+s*W*.565,front+3.67,8.7,pick([10,12]));
   prop('table',x+s*W*.43,z+6,PI/2)
  }
  if(music){sprite(63,x,.145,z-1,6,5);sprite(62,x,.15,z-1,2.97,3)}
  else person(8,x,z-3);
  crowd(x,front+2,w*.62,0,16,1);
  set(51,3,.24,.58)
 }else{
  let military=k=='guard'||k=='watch',formal=k=='yamen'||military;
  let kind=military?t%2?'watch':'courtly':formal?info.name=='长寿'?'chapel':'courtly':k=='royal'?'chapel':['library','villa','courtly','villa','chapel'][t%5];
  if(t===2||t===4||t===6)hall(military?'gatehouse':formal?'court':'westhall',x,b,Math.min(25,w*.39),9.07,1.14);
  else build(kind,x,b,Math.min(31,w*.436),10.2,0,1.16+t*.052,0,glazes[t]);
  for(let s of sides){
   build(military&&s==face?'stable':formal?s==face||t%2?'gallery':'watch':s==face?'gazebo':t%3?'library':'gallery',x+s*a,z,Math.min(21,d*.44),8.08,-s*PI/2);
   for(let j=0;j<4;j++){
    let p=x+s*(6+j*2.25);person(military?84:formal?8:4,p,z+1);
    if(!formal)flora(p,z-3,1.53,99);
   }
   if(!formal){prop('table',x+s*10,z+6);party(x+s*10,z+6,4)}
   else for(let j=0;j<3;j++)person(military?76:16,x+s*14,z+4+j*2.65,military?2.81:1.85);
   grove(x+s*W*.67,front,8,pick([8,10,13]));
   lantern(x+s*a*.28,3.71,b+6,1.46)
  }
  for(let s of sides){
   let x0=x+s*(W*.46);
   planter(x0,z-3,6.54,4.72,formal?97:99);
   grove(x0,z-3.2,range(7,9.7),formal?14:pick([8,13,15]));
   lamp(x+s*5,z-4);
   if(!military){
    for(let i=0;i<2;i++)flora(x0+s*2,z-4+i*3,4.56,96);
    for(let j=0;j<3;j++)person(formal?16:4,x+s*(5.5+j*2.3),z+6.2)
   }
   if(d>49)build('gallery',x+s*W*.49,front+5,w*.24,5.41,0,.95)
  }
  crowd(x,z+4,0,d*.61,14,1.03);
  crowd(x,front+2,w*.5,0,28,1.24);
  coach(x,front+4.37,w*.67,0,formal?76:64);
  set(60,3.42,.23,.6)
 }
 embellish(x,z,w,d,info,t,monastic);
 const saved=seed;
 if(monastic||['yamen','guard','watch','manor','royal'].includes(k)){
  for(let s of [-1,1]){
   const u=x+s*Math.min(.45*W,15),v=z+H*.24;
   if(k!=='double'&&k!=='paired'){
    planter(u,v,5,8,t%2?98:97);
    grove(u,v+1,5.3+t*.47,wardTree(info))
   }
   if(k==='yamen'||k==='guard'){
    prop('banner',x+s*6,b+7,0,1.2,s<0?0x8a251e:0x284768);
    prop('case',u,b+6,0,.86)
   }
   if(k==='temple'&&t%2)prop('stele',u-s*4,v,.25*s,.89)
  }
 }
 seed=saved
}
function layout(u,v,w,d,i,j,info){
 const theme=info.type;
 for(let sx of [-1,1])for(let sz of [-1,1]){
  let onX=info.corner[1]==(sx==1?'E':'W'),onZ=info.corner[0]==(sz==1?'S':'N');
  let x=u+sx*w*.25,z=v+sz*d*.25,W=w*.5-8,D=d*.5-8;
  if(i===7&&j<2){x+=sx*3;W-=6}
  if(onX&&onZ){yard(x,z,W,D,info);continue}
  if(info.pos===(sz===1?'S':'N')+(sx===1?'E':'W')){sideYard(info,x,z,W,D);continue}
  if(info.name==='崇化'&&sx<0&&sz>0){
   hall('templehall',x,z-9,26,10,1.1);
   for(let t of [-1,1]){
    build('library',x+t*25,z,24,9,t*PI/2);
    for(let j=-2;j<=2;j++)grove(x+t*14,z+6*j,7,14);
    planter(x+t*7,z+7,6,9,99)
   }
   prop('incense',x,z+2);party(x,z+6,9,clergy);continue
  }
  if(theme=='college'&&onX){
   build('library',x,z-6,25,10);for(let s of [-1,1])build('gallery',x+18*s,z+4,14,5,PI/2);
   for(let k=-2;k<=2;k++){prop('table',x+k*5,z+5);person(16,x+k*5,z+6)}
   let saved=seed;
   plane(x,z+3,W-3,D-8,0xc9aa7f,.093);
   for(let t of [-1,1]){
    prop('case',x+t*8,z+1);prop('screen',x+t*10,z+10,0,.8);
    borderGarden(x+13*t,z+5,12,PI/2,10,3);grove(x+t*13,z+2,7.8,10);
    smallScene(x+7*t,z+13,t<0?'book':'game',0,5,false)
   }
   crowd(x,z+2.3,W-7,0,18,.84);seed=saved
   continue
  }
  if(theme=='royal'){
   for(let a of [-1,1])for(let b of [-1,1]){
    let xx=x+a*W*.24,zz=z+b*D*.24;
    hall((sx>0?['lotus','pavilion','archive','veranda']:['longhouse','court','templehall','westhall'])[(a+1)+(b+1)*.5],xx,zz-5,22,10,1.14);
     const keeper=seed;
     borderGarden(xx,zz+10,15,0,8,a*b>0?0:2);
     courtLife(xx,zz+5,a>0?b>0?'chimes':'library':b>0?'paint':'horse');
     seed=keeper;
    for(let t of [-1,1])grove(xx+t*13,zz+4,7,8);
    party(xx,zz+4,6,staff,4)
   }
   continue
  }

  let choices=j>=10?['field','village','garden','shops']:i==7||i==2||j<4?['rich','village','rich','shops','garden']:['village','shops','rich','garden'];
  let mode=onZ?'shops':pick(choices);
  const variant=(districts.indexOf(info)+i+3*j+(sx+1)*3+sz+1)%6;
  if(D>38&&(!onZ&&variant<3||onX&&['布政','大安'].includes(info.name)))tradesCourt(x,z,W,D,info,sz,variant);
  else residential(x,z,W,D,sz,info,mode)
 }
}
function wardLife(info,u,v,w,d,small){
 if(!info)throw Error('Missing ward');
 let k=info.type;
 const restricted=['abbey','range','immortal','heaven','twin','blue'].includes(k);
 let before=count,shopCount=stats.shops,cartCount=stats.carts;
 let cfg={x:u,z:v,s:94,y:4,phi:.21,tilt:.7};
 if(k=='range')Object.assign(cfg,{x:u-12,z:v+6,s:73,y:3,tilt:.54,phi:1.13});
 if(k=='immortal'||k=='heaven')Object.assign(cfg,{x:u+(k=='immortal'?-21:16),z:v+14,s:70,y:3.5,tilt:.735,phi:k=='immortal'?-.24:.21});
 if(k=='office')Object.assign(cfg,{x:u+w*.25,z:v+d*.25,s:70});
 if(k=='stage')Object.assign(cfg,{x:u-w*.25,z:v-d*.25+6,s:52,tilt:.525});
 if(k=='great')Object.assign(cfg,{x:1426,z:1427,s:147,y:14,phi:.48,tilt:.59});
 if(k=='brick')Object.assign(cfg,{x:u-w*.245,z:v-d*.235,s:102,y:12});
 if(k=='sutra')Object.assign(cfg,{z:v+36,s:59,phi:-.38,tilt:.47});
 if(k=='blue'||k=='abbey')Object.assign(cfg,{s:151,y:11});
 if(k=='twin')Object.assign(cfg,{s:162,y:9});
 destinations.set(info.name,cfg);
 if(!restricted){
  crowd(u,v,w-6,0,Math.floor(w*.44),2.09,.028);
  coach(u,v-.87,w-8,0,pick([64,68,72]));
  coach(u,v+.85,-w+8,0,76);
  if(!small&&k!=='great'){
   crowd(u,v,0,d-7,Math.floor(d*.35),1.76,.036);
   coach(u+.8,v,0,d-7,68)
  }
  for(let side of [-1,1]){
   for(let t=12;t<w*.5-6;t+=13.7){
    for(let s of [-1,1]){
     let x=u+t*s,z=v+side*3.63;
     if(rnd()<.69)grove(x,z,range(4.13,6.91),pick([8,10,11,12,14]));
     else lamp(x,z)
    }
   }
  }
 }
 if(!specialKinds.has(k))layout(u,v,w,d,X.findIndex(a=>a>u)-1,Z.findIndex(a=>a>v)-1,info);
 if(!restricted&&k!=='great'&&k!=='brick'&&k!=='sutra'){
  let saved=seed;
  for(let s of [-1,1]){
   let q=v+s*5.42,side=s*(districts.indexOf(info)%2?1:-1),a=u+side*7.57;
   if(k==='college'||k==='scribe'){
    prop('table',a,q,0,.95);person(16,a,q+.91);person(8,a-1.5,q-.52)
   }else if(['guard','watch','royal','yamen','office'].includes(k)){
    person(84,a,q);person(84,a+side*1.8,q);lamp(a-side*1.5,q)
   }else if(rnd()<.53){
    prop(rnd()<.47?'goods':'table',a,q,0,.82);
    party(a,q,3,family,1.38);
    add('parasol',a,0,q,1,1.14,1,0,pick([0xb73627,0xe69731,0xdc7b47]),-1,undefined,'bush')
   }else{
    flora(a,q,2.26,99);flora(a+side,q,2.53,96);lamp(a-side*1.5,q);
    person(92,a-side*2.62,q)
   }
  }
  if(k==='college'){
   build('gallery',u-14,v+10,17,6,PI,.94);
   for(let t=0;t<4;t++){
    prop('table',u-8-t*3.25,v+5.3);
    person(16,u-8-t*3.25,v+6.1)
   }
   grove(u-5,v+9,7.62,8)
  }
  crowd(u,v,29,0,14,2.51);
  seed=saved
 }
 districtEdges(info,u,v,w,d);
 stats.wards.push({name:info.name,first:before,shops:stats.shops-shopCount,carts:stats.carts-cartCount});
}
