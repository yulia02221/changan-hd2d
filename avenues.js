'use strict';
function specialGround(info,x,z,w,d){
 let k=info.type;
 if(k=='stage'||k=='office')return;
 if(k=='range'){
  for(let s of [-1,1]){
   build('watch',x-48,z+s*35,11,9);
   build('stable',x+4,z+s*39,27,7, s>0?PI:0);
   for(let j=0;j<12;j++)person(j%2?84:76,x-12+j*2,z+s*32,j%2?2.11:2.9)
  }
  for(let t=-4;t<=4;t++)for(let j=0;j<4;j++)person(84,x-22-j*2.2,z+t*8.1);
  for(let j=-4;j<=4;j++){
   let v=z+j*8.1;
   plane(x+10,v,59,4.94,j%2?0xc8a46a:0xd1b17d,.097);
   plane(x-13,v,1.13,4.67,0xdabe87,.11);
   if(j%2==0){
    prop('banner',x-19,v-2,1.57,1.28,j%4?0xc32a24:0x25627b);
    prop('drum',x-31,v+2,PI/2,1.38);
    prop('banner',x+34,v-2,PI/2,1,0xc33221)
   }
   for(let m=0;m<3;m++)person(84,x-12+m*2,v+1.42);
   person(76,x+2,v,2.98);person(84,x+5,v)
  }
  for(let s of [-1,1]){
   for(let t=-3;t<=3;t++){
    let q=x+t*9;
    prop('banner',q,z+s*35,0,1.2,s>0?0xb4352d:0x287a83);
    grove(q,z+s*45,7,14);
   }
   build('watch',x+31,z+s*41,14,8);
   coach(x,z+s*29,62*s,0,76)
  }
  crowd(x-29,z,0,d*.69,21,1.32);
  return
 }
 if(['twin','abbey','blue','great'].includes(k)){
  const base=k=='great'?[x+w*.25]:k=='twin'?[x+w*.25,x-w*.25]:[x],W=k=='great'||k=='twin'?w*.45:w-7,D=d-6;
  for(let u of base){
   for(let s of [-1,1]){
    build(s>0?'belfry':'shrine',u+s*W*.31,z+D*.317,12,9,0,1.3);
    for(let j=-2;j<=2;j++){
     let zz=z+j*D*.15;
     build('gallery',u+s*W*.452,zz,D*.147,5.5,PI/2,.97);
     grove(u+s*W*.392,zz,range(7,11),k=='blue'?14:8);
     lamp(u+s*W*.182,zz)
    }
    for(let j=0;j<8;j++)person(80,u+s*(5+j*1.4),z+D*.183);
    planter(u+s*W*.267,z-D*.159,W*.136,D*.091,99);
    crowd(u+s*W*.153,z,0,D*.58,36,1.02)
   }
   prop('incense',u,z+D*.185,0,1.33);
   party(u,z+D*.27,10,clergy,3);
   crowd(u,z+D*.405,W*.64,0,46,1.12);
  }
 }else{
  for(let s of [-1,1]){
   let tx=x+s*w*.414;
   for(let t=-3;t<=3;t++){
    let zz=z+t*d*.119;
    grove(tx,zz,range(6,9),k=='immortal'?8:14);
    lamp(tx-4*s,zz+(t===0?4:0));
    if(k=='immortal'||k=='heaven'){
     grove(tx-7*s,zz-2,range(5,8),k=='immortal'?9:11);
     person(pick(clergy),tx-8*s,zz+2)
    }
   }
   if(k=='heaven'||k=='immortal'){
    build('gazebo',x+s*26,z+28,12,9);
    prop('incense',x+s*20,z+11);
    crowd(x+s*25,z,0,d*.79,27,1.37)
   }
   if(k=='sutra'){
    if(s==1)crowd(x,z+40,50,0,31,1.52);
    wardAccent(x+s*9,z+35,'reading',s);prop('screen',x+s*9,z+32);
    lamp(x+s*4,z+36);party(x+s*18,z+34,6,clergy);
    grove(x+s*19,z+39,7,9)
   }
   if(k=='brick'||k=='sutra'){
    vendor(x+s*w*.19,z-7,0,2,true);party(x+s*w*.19,z-4,5,clergy)
   }
  }
  if(k=='heaven'||k=='immortal'){
   for(let s of [-1,1]){
    for(let j=0;j<6;j++){
     let u=x+s*(5+j*3);
     if(k=='immortal'){grove(u,z+18,range(5,9),8);grove(u,z-15,7,9)}
     else{person(80,u,z+11);person(80,u,z+17);prop('banner',u,z+19,0,.88,0xc24320)}
    }
    wardAccent(x+s*24,z+15,k=='heaven'?'bell':'tea',s)
   }
   crowd(x,z+14,w*.62,0,34,1.6)
  }
 }
}
function traffic(x,z,ax,az,n){
 let major=n==4;
 for(let side of [-1,1]){
  let q=side*(major?3.41:1.63);
  for(let j=0;j<n;j++)
   coach(x+(az?q:0),z+(ax?q:0),ax*side,az*side,pick([64,68,68,72,76]),(j+.35)/n,side<0?3.32:3.01);
  let len=Math.hypot(ax,az),a=ax/len,b=az/len;
  for(let j=-1;j<=1;j+=2){
   let u=x+j*a*len*.27+b*q*2.25,v=z+j*b*len*.27+a*q*2.25;
   if(az&&[456,1488].includes(x)&&side>0)continue;
   if(rnd()<.58)party(u,v,3,family,1.12);
   if(major&&rnd()<.73){lamp(u,v);flora(u+1,v+1)}
  }
 }
}
// Broad processional routes retain a clear centre. Service courtyards have their own life.
function civicLife(){
 for(let s of [-1,1]){
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
   let x=972+s*(62+i*83),z=343+60*j;
   ministryCourt(i*5+j+(s>0?15:0),x,z);
  }
  for(let t=0;t<5;t++){
   const z=36+t*51;
   let u=972+s*211;
   const plan=(s<0?['tackHall','poolWest','booksWest','horsePass','westNotes']:['poolEast','openCourt','ritualEast','registers','easternHall'])[t];
   if(plan==='poolWest'||plan==='poolEast'){
    pond(u,z,62,36);lakeside(u,z,62,36,true);
    terrace(u,z,16,11,1.07);bridge(u,z+12,15,PI/2);
    wingHall(plan,u,z,13,9,1.12,1.08)
   }else{
    terrace(u,z-6,42,18,1.91);
    wingHall(plan,u,z-6,33,14,1.47,1.91);
    for(let side of [-1,1]){
     const a=u+side*37;
     if((t+side+s)%2)wingGallery(s<0?'bronzeGallery':'waterGallery',a,z,36,true);
     else build(s<0?'villa':'chapel',a,z-4,17,9,side*PI/2);
     grove(u+side*23,z+8,9.5,s<0?9:14);
     lamp(u+side*11,z+13);
     wardAccent(u+side*15,z+14,s===1?'reading':'flags',side)
    }
    party(u,z+13,9,staff,4);
   }
   if(t<4)crowd(u,z+25,107,0,27,1.42)
  }
  crowd(972+158*s,145,0,256,72,1.93);
  coach(972+158*s,145,0,256,64);
 }
 traffic(972,469,0,292,4);
 for(let x of [456,972,1488])traffic(x,1770,0,120,2);
 for(let x of [0,1944])for(let z of [346,654,1130])traffic(x,z,112,0,2);
 for(let s of [-1,1])for(let j=0;j<26;j++){
  let p=1734+j*6.3,z=1602+s*(80+range(0,13));
  flora(p,z,range(2,4),96);flora(p+2,z,2.4,99);
  if(j%4==0)lamp(p,z)
 }
}
function lakeside(x,z,w,d,small=false){
 let r=w*.5,q=d*.5;
 for(let i=0;i<120;i++){
  let t=i*TAU/120,a=Math.cos(t)*r,b=Math.sin(t)*q;
  let yy=Math.floor((b/q+1)*18);
  yy=clamp(yy,0,35);
  let k=(yy+.5)/18-1;
  let u=x+Math.sin(yy*.32)*w*.045+Math.sign(a)*r*Math.sqrt(1-k*k)*(.98+.04*Math.sin(yy*.72));
  for(let l=0;l<4;l++)flora(u+range(-1,2)*Math.sign(a),z+b+range(-1.8,1.8),range(1.07,2.8),pick([102,102,103,97,99]));
  if(i%5==2&&(!small||Math.abs(b)<d*.31&&Math.abs(b)>4.5))grove(u+Math.sign(a)*4,z+b,range(6,10),pick([15,8,9,11]));
  if(i%7==0&&(!small||Math.abs(b)<d*.34))lamp(u+Math.sign(a)*2,z+b+1)
 }
}
