'use strict';
// Distinct court sequences. The names are scenic directions, not archaeological claims.
// West wing, east wing, foreground, principal structure.
const precincts={
 普宁:'厨 廊 粥 讲',居德:'林 钟 花 叠',怀德:'书 楼 幡 经',崇化:'阁 林 磬 正',丰邑:'泉 亭 茶 观',待贤:'园 林 花 观',
 永和:'廊 厨 香 祠',常安:'楼 廊 马 正',和平:'钟 书 磬 经',安定:'林 亭 花 讲',休祥:'经 林 书 经',
 修德:'钟 轩 磬 正',辅兴:'竹 圃 药 观',嘉会:'亭 书 茶 讲',延康:'书 廊 经 叠',崇贤:'楼 阁 香 正',
 延福:'竹 亭 茶 观',怀贞:'廊 园 香 祠',丰乐:'厨 轩 粥 正',道德:'书 竹 字 观',光福:'园 亭 茶 祠',
 开明:'楼 钟 磬 叠',安义:'阁 园 花 祠',永乐:'亭 泉 茶 观',靖安:'林 经 书 讲',大业:'圃 竹 药 观',
 翊善:'钟 树 幡 讲',永崇:'楼 廊 香 祠',昭国:'竹 书 书 经',通济:'厨 林 香 祠',长乐:'轩 林 幡 观',
 大宁:'阁 阁 仪 叠',曲池:'泉 园 花 正',常乐:'廊 轩 画 讲',立政:'林 厨 果 祠'
};
function courtWing(info,p,z,s,H,t){
 const saved=seed;
 seed=districts.indexOf(info)*571+678+s;
 const key=precincts[info.name].split(' ')[s<0?0:1],v=z+(t%3-1)*2.7*s;
 if('林竹树园圃'.includes(key)){
  let w=11,d=Math.min(22,H*1.13);
  planter(p,v,w,d,key==='园'?99:key==='圃'?101:97);
  for(let i=-2;i<=2;i++){
   let u=p+s*(i%2?3:-1.5),a=v+i*d*.186;
   if(key==='竹')for(let j=-2;j<=2;j++)flora(u+j,a,range(4.1,7.17),96);
   else if(key==='圃'){prop('rack',p-s*4,a,0,.73);person(88,p-s*5,a+1)}
   else grove(u,a,range(6,10.1),key==='林'?14:key==='园'?8:wardTree(info))
  }
  prop('stele',p-s*5,v+4,.3*s,.8)
 }else if(key==='泉'){
  pond(p,v,11,17,true);
  for(let j=0;j<16;j++){
   let a=j*TAU/16;
   flora(p+6.4*Math.cos(a),v+9*Math.sin(a),1.8,j%3?97:99)
  }
  for(let j of [-1,1])grove(p+s*3,v+j*7,7.6,15)
 }else{
  const k=({厨:'scribe',廊:'gallery',楼:'belfry',阁:'shrine',亭:'gazebo',钟:'shrine',书:'library',经:'chapel',轩:'villa'})[key];
  build(k,p,v,key==='廊'?H*1.28:'阁楼钟'.includes(key)?10:14,8,-s*PI/2,1.04+.062*(t%5));
  if(key==='钟')prop('drum',p-6*s,v,0,1.56);
  if(key==='厨')for(let j of [-1,1])prop('kettle',p-5*s,v+3*j);
  if(key==='书'||key==='经')prop('case',p-5*s,v,-s*PI/2);
  for(let j of [-1,1])grove(p,z+H*.68*j,range(6,9.6),wardTree(info))
 }
 seed=saved
}
function courtyards(info,x,z,a,H,t,glaze){
 const [,,ritual,name]=precincts[info.name].split(' '),b=z-H*.59;
 const h=1.13+t*.05,d=Math.min(11,H*.46),w=Math.min(32,a*1.03);
 if(name==='正'||name==='叠'||name==='经'){
  const y=name==='叠'?1.9:.64;
  terrace(x,b,w+3,d+1,y);
  hall(name==='正'?'templehall':name==='叠'?'westhall':'court',x,b,w,d,h,y);
 }else{
  build(name==='讲'?'chapel':name==='观'?'courtly':'villa',x,b,w*(name==='祠'?.77:.95),d,0,h,0,glaze)
 }
 let u=x+(t%2?1:-1)*5.1,v=z+H*.28;
 const propName=({粥:'kettle',花:'rack',香:'incense',书:'case',经:'case',字:'case',磬:'drum',茶:'kettle',药:'rack',果:'rack',画:'screen',马:'goods'})[ritual];
 if(propName)prop(propName,u,v,0,1.04);
 if(ritual==='马'){person(32,u+2,v,2.91);person(84,u+3,v+2)}
 if(ritual==='仪'||ritual==='幡')for(let j=-1;j<=1;j++)for(let s of [-1,1])prop('banner',x+s*4,z+j*4,0,1.07,s<0?0xc43f2a:0xd39520);
 if(ritual==='画'||ritual==='字')for(let j of [-1,1])prop('screen',x+j*5,z-4,-j*.26);
 if(ritual==='粥'||ritual==='茶')for(let j=0;j<4;j++){prop('table',x-j*2+3,z+7);person(24,x-j*2+3,z+8)}
}
function livingStreets(info,u,v,w,d){
 const saved=seed,index=districts.indexOf(info);
 seed=index*8122+15;
 let trade=info.object;
 if(specialKinds.has(info.type)){seed=saved;return}
 // Small lay-bys facing the transverse lane leave the centre free for carts.
 const distance=w*.5-13;
 for(let s of [-1,1]){
  let side=(index+(s>0?1:0))%2?1:-1;
  let x=u+s*distance,z=v+side*4.93;
  if(d<80||Math.abs(x-u)<15)continue;
  if(s===1){
   let object=artifacts[trade];
   if(object==='incense'||object==='stele'||object==='sphere'||object==='case')object=index%2?'rack':'table';
   if(object)prop(object,x,z,side>0?PI:0,.87);
   else vendor(x,z,side>0?PI:0,4,true);
   for(let j of [-1,1])person(pick(family),x+j*2,z-side*.8)
  }else{
   const type=(index+info.title.length)%5;
   if(type===0){person(36,x,z,2.82);prop('goods',x-2,z)}
   if(type===1){person(76,x,z,2.92);person(84,x-2,z)}
   if(type===2){prop('rack',x,z);person(88,x+2,z)}
   if(type===3){prop('kettle',x,z);prop('table',x-2.3,z);person(4,x+1,z)}
   if(type===4){prop('zither',x,z);person(16,x,z-side)}
  }
  grove(x+5*s,z+side*.87,range(5.4,7.71),wardTree(info));
  for(let j=0;j<4;j++)flora(x+s*(2+j),z+side*1.6,range(1,1.9),index%2?98:99)
 }
 seed=saved
}
