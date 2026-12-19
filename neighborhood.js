'use strict';
// Orchard paths follow the shoreline so each garden has its own depth and silhouette.
function ribbon(x,z,w,d,length,color,y=.156,rot=0){
 plane(x,z,length,d,color,y,'floor',rot);
 for(let i=0;i<w;i++){
  let a=range(-.48,.48)*length,b=pick([-1,1])*(d*.5+range(-.51,.8));
  flora(x+a*Math.cos(rot)+b*Math.sin(rot),z+b*Math.cos(rot)-a*Math.sin(rot),range(.51,1.36),pick([98,99,100,102,102]))
 }
}
function gardenWard(x,z,w,d,info){
 const id=['永达','昭行','宣义','大通','永宁','安邑','修政'].indexOf(info.name);
 const pondLength=d*.84,waterWidth=Math.min(w*.51,29),r=waterWidth/2;
 const wide=w>71;
 plane(x,z,w,d,0x738647,.086,'grass');
 pond(x,z,waterWidth,pondLength,true);lakeside(x,z,waterWidth,pondLength,true);
 let focusZ=z+1;
 if(id===0||id===2||id===5){
  // A high timber bridge with newel posts, a second rail and a shaded plank deck.
  let len=waterWidth+3;
  for(let i=-13;i<=13;i++){
   let a=i*len/27,h=.38+1.88*Math.cos(i*.112);
   cube(x+a,h-.4,z,len/27+.025,.39,3.4,i%2?0x965738:0xae6a40);
   for(let s of [-1,1]){
    let b=z+s*1.61;
    cube(x+a,h-1.21,b,len/27+.04,1.34,.24,0x653123);
    for(let j of [.35,1.15])cube(x+a,h+j,b,len/27+.09,.14,.17,0x883d25);
    if(i%2===0)cube(x+a,h,b,.115,1.18,.12,timber);
    if(i%6===0){
     cube(x+a,h,b,.29,1.64,.29,walnut);
     cube(x+a,h+1.63,b,.4,.17,.4,0xd9a85b);
     if(i)lantern(x+a,h+1.76,b,.73)
    }
   }
   if(i%4===0){let dir=(i%8===0?1:-1);sprite(pick([4,8,16,20,24]),x,.385,z+dir*.6,1.43,1.91,'near',[dir*len*.92,0,.057,(i+14)/28],0xffffff,len)}
  }
 }else{
  let wood=id===3;
  if(wood)barge(x,z,.7,false);
  else{
   terrace(x,z-3,12,10,1.18);
   hall(id===4?'westhall':'gardenhall',x,z-3,10,7,1.01,1.18);
   bridge(x,z+10,14,PI/2)
  }
 }
 for(let s of [-1,1]){
  let u=x+s*Math.min(r+4,w*.32);
  let v=z-d*.31;
  let key=id==0?(s<0?'villa':'library'):['courtly','gazebo','scribe','chapel','villa','belfry','gallery'][(id+(s>0?2:0))%7];
  build(key,u,v,11,7,0,s>0?1.01:.82);
  for(let j of [-1,1])lantern(u+j*3.87,2.45,v+3.62,1.04);
  ribbon(u,z-4,17,3,11,0xd5b580,.158,PI/2);
  ribbon(x+s*(r+4),z,18,4.05,10,0xd7b67c);
  for(let j of [-1,1])grove(u+5.51*j,v+3,range(4.33,6.22),pick([8,9,12,15]));
  for(let j=0;j<4;j++){
   grove(u+range(-2,5)*s,z+range(6,d*.39),range(5.74,9),pick([8,9,12,10,11]));
   flora(u+range(-4,4),v+range(3.8,6),range(2,4),96)
  }
  if(wide){
   let p=x+s*(w*.5-9);
   hall(s>0?'gardenhall':'westhall',p,z-4,13,9,1,0,-s*PI/2);
   wardAccent(p,z+9,id%2?'painting':'tea',s);
   ribbon(p,z+4,22,3.9,18,0xc7a773,.143,PI/2);
   grove(p,z+16,7,9);
   party(p,z+4,5)
  }
  party(u,z+1,4,family,1.88);
  lamp(u-2*s,z+2.96);
  for(let j=0;j<20;j++){
   let a=x+s*range(r*.5,r+5),b=z+range(-d*.4,d*.42);
   if(Math.abs(b-z)<3)continue;
   flora(a,b,range(.72,1.99),pick([97,99,102,103]));
   add('cube',a,range(.8,3.66),b,.109,.11,.11,0,0xfff1af,-3,undefined,'close')
  }
 }
 for(let j=0;j<6;j++)grove(x+range(-13,13),z-pondLength*.49,range(4.54,7.3),pick([8,9,12,10]));
 if(id===0){
  hall('westhall',x+1,z-d*.396,10,6,.94);
  for(let s of [-1,1]){
   lamp(x+s*12.6,z-12);
   lantern(x+s*5,6.57,z-d*.396+3.1,1.13)
  }
 }
 for(let j=0;j<17;j++){
  const a=x+range(-7,7),b=z+range(5,12)*pick([-1,1]);
  plane(a,b,.55,.43,0x668541,.208,'grass',range(0,3));
  if(j%2)cube(a,.21,b,.19,.22,.25,0xf5b5bb)
 }
 const cam=[
 [55,-.246,.477,5.13],[57,.51,.58,4],[44,.63,.49,3],[52,-.56,.64,2],
 [61,-.71,.52,4],[46,.21,.52,2.6],[48,-.48,.37,3.41]
 ][id]||[55,.52,.52,3];
 destinations.set(info.name,{x,z:focusZ-2,s:cam[0],phi:cam[1],tilt:cam[2],y:cam[3]})
}
function tradesCourt(x,z,w,d,info,side,style){
 const h=d*.5,r=w*.5,river=info.name==='大安'||info.name==='布政';
 plane(x,z,w,d,0x899356,.087,'grass');
 plane(x,z,w*.87,d*.68,0xbca57e,.105);
 let dz0=z-h+6.4;
 if(river){
  plane(x,z,w,5,blue,.131,'water');
  for(let j of [-1,1]){
   cube(x,0,z+j*2.5,w,.44,.39,0x8b7351);
   bridge(x+j*r*.52,z,8,PI/2);
   for(let a=-r+2;a<r;a+=6)flora(x+a,z+j*2.26,range(1,2),102)
  }
 }else ribbon(x,z,28,4.2,w,0xd9b583);
 let n=Math.max(3,Math.floor(w/14.1));
 blocksToDress.push({x,z,w,d,info,side,span:w/n,n,trade:true,river});
 for(let i=0;i<n;i++){
  let u=x+(i+.5)*w/n-r,p=w/n*.79;
  if(i===1)outlet(u,dz0,({weave:4,goods:13,music:14,scribe:7,tea:2})[info.type]??[12,3,9,11,13,0][style],0,p,7);
  else if(i===n-1&&w>70)hall('westhall',u,dz0+1,p*.77,7,.82);
  else build(['stable','weave','kiln','granary','gallery','scribe'][(i+style)%6],u,dz0,p,7,0,range(.79,1.09));
  let v=z+h-6;
  if(i===0||i===n-1){
   build(i?'gallery':'stable',u,v-2,10,6,i?-PI/2:PI/2);
   grove(u+4,v+1,7,style%2?8:10)
  }else if(i%2){
   wardAccent(u,v-2,['herbs','tea','painting','meal','harvest','flowers'][style],1)
  }else{
   build('villa',u,v,p,7,PI,.81);prop('goods',u,v-5)
  }
  party(u,z+6,4);
  if(i%2)prop('silks',u,z+9,0,.87);
  if(i%2===0)grove(u,z-6,range(5,8),pick([8,12,13]));
  lamp(u-4,z-4.6)
 }
 crowd(x,z+(river?3.88:0),w-8,0,Math.floor(w*.38),1.43);
 if(!river)coach(x,z,w-7,0,68);
 stats.blocks++
}
function districtEdges(info,u,v,w,d){
 const a=districts.indexOf(info);
 if(specialKinds.has(info.type))return;
 const saved=seed;
 for(let s of [-1,1]){
  let p=v+s*3.27;
  if(['布政','大安','通轨','延寿'].includes(info.name)){
   for(let side of [-1,1]){
    let len=w*.5-12,c=u+side*(6+len*.5);
    plane(c,p,len,.87,0x4b8282,.122,'water');
    for(let j=-1;j<=1;j++)cube(c+j*len*.31,.12,p,3,.16,1.22,timber)
   }
  }
  for(let j=10;j<w*.5-8;j+=8.7){
   for(let side of [-1,1]){
    let x=u+j*side;
    if((a+Math.floor(j))%4===1)continue;
    for(let i=0;i<3;i++)flora(x+range(-1.6,1.6),p+s*range(.19,1.36),range(.96,1.82),pick([97,98,99,102]));
    if(j%3<1){cube(x,0,p,.135,3.69,.135,timber,0,'bush');lantern(x,2.72,p,1.11)}
   }
  }
 }
 seed=saved
}
