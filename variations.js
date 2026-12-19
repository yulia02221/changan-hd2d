'use strict';
// Deliberate secondary features at named courtyards. These are stage dressings.
const details={
 普宁:'meal',居德:'flowers',怀德:'prayer',丰邑:'tea',待贤:'flowers',和平:'prayer',安定:'flowers',休祥:'reading',
 修德:'bell',辅兴:'herbs',嘉会:'tea',延康:'reading',崇贤:'prayer',延福:'tea',怀贞:'flowers',丰乐:'meal',
 道德:'reading',光福:'tea',开明:'bell',永乐:'tea',靖安:'reading',大业:'herbs',翊善:'prayer',
 永崇:'prayer',昭国:'reading',通济:'prayer',长乐:'flags',大宁:'flags',曲池:'flowers',常乐:'painting',立政:'flowers',
 通义:'painting',兴化:'meal',亲仁:'meal',永平:'flags',胜业:'flags',十六宅:'flags',敦义:'flags',宣阳:'writing',长寿:'writing',
 通善:'meal',安业:'tea',归义:'harvest',青龙:'tea',昌明:'herbs',安义:'harvest',永和:'harvest'
};
model('banner',m=>{
 m.box(0,0,0,.16,6.68,.16,walnut);
 m.box(0,6.51,0,2.53,.13,.13,gold);
 m.box(0,2.37,.09,1.89,4.13,.07,0xffffff);
 for(let s of [-1,1]){
  m.box(s*.78,2,.1,.13,4.5,.09,0xffdf93);
  m.box(s*.36,3.63,.1,.18,1.47,.1,0xffe5ac)
 }
 for(let y of [2.7,3.55,5.1,6.14])m.box(0,y,.11,1.5,.14,.11,0xffe09c);
 m.box(0,6.66,0,.31,.39,.31,gold)
});
model('drum',m=>{
 for(let s of [-1,1]){
  m.box(s*.72,0,0,.15,2.2,.23,walnut);
  m.box(s*.72,0,0,.31,.16,1.28,walnut)
 }
 m.box(0,.42,0,1.65,.21,.27,ochre);
 for(let j=-3;j<=3;j++){
  let w=Math.sqrt(1.09-j*j/10)*1.44;
  m.box(0,1.32+j*.213,0,w,.217,.97,0xb7211c);
  m.box(0,1.32+j*.213,0,w*.92,.208,1.01,0xffd697);
 }
 m.box(0,1.18,.51,.39,.41,.02,0xac3522)
});
model('rack',m=>{
 for(let s of [-1,1])m.box(2*s,0,0,.14,2,.77,walnut);
 for(let y of [.27,1.04,1.83]){
  m.box(0,y,0,4.43,.11,1.25,ochre);
  for(let i=-3;i<=3;i++)m.box(i*.56,y+.11,0,.49,.29,.83,[0xfabad2,0xf8cc55,0x79a542][(i+3)%3])
 }
});
model('screen',m=>{
 m.box(0,.3,0,5.74,3.4,.17,walnut);m.box(0,.62,0,5.31,2.82,.19,0xffedb0);
 for(let j=0;j<16;j++){
  let h=1+Math.cos(j*.87)*.52;
  m.box(j*.32-2.4,.62,.1,.33,h,.02,0x849f89);
  m.box(j*.32-2.4,.62,.13,.33,h*.53,.02,0x396b65)
 }
 m.box(1.6,2.46,.11,.44,.44,.03,0xdb5937);
 for(let s of [-1,1])m.box(2*s,0,0,.25,.4,1.28,walnut)
});
function wardAccent(x,z,theme,side){
 let hue=side==1?0xc83627:0x2b7992;
 switch(theme){
  case 'herbs':case 'harvest':
   prop(theme=='herbs'?'rack':'goods',x,z,0,1.16);
   for(let t=-1;t<=1;t++){flora(x+t*1.4,z-1,1.87,theme=='herbs'?100:102);person(88,x+t*1.5,z+1.64)}
   break;
  case 'flowers':
   vendor(x,z,0,side+1,true);
   for(let t=-2;t<=2;t++)flora(x+t,z+1,1.56,t%2?99:98);
   party(x,z+2.35,4,family,1.47);break;
  case 'flags':case 'prayer':
   prop('banner',x,z,0,1,theme=='prayer'?0xf6a643:hue);
   for(let j=0;j<3;j++)person(theme=='prayer'?80:84,x-side*1.89,z+1.65*j);
   lamp(x+side*1.32,z+.89);break;
  case 'bell':case 'music':
   prop('drum',x,z,0,1.32);
   person(theme=='music'?0:80,x,z+1.19);
   prop('banner',x+side*2,z-.5,0,.88,hue);break;
  default:
   let food=theme=='tea'||theme=='meal';
   plane(x,z,6.6,4.7,food?0xa94d35:0x92764f,.149);
   plane(x,z,6.26,4.32,food?0xda9859:0xd9b36e,.155);
   if(theme=='painting')prop('screen',x,z-1.62);
   if(food)add('parasol',x+side*1.83,0,z-.43,1.21,1.32,1.21,0,side>0?0xe8982e:0xac3630,-1,undefined,'bush');
   for(let j of [-1,1]){
    prop('table',x+j*1.31,z);
    person(food?4:16,x+j*1.31,z+1.08);
    if(theme!='painting')person(food?24:80,x+j*1.31,z-1.07)
   }
 }
}
function embellish(x,z,w,d,info,t,monastic){
 const {name,type:k}=info,W=w*.5,H=d*.5,cam=destinations.get(name);
 const ritual=details[name]||({music:'music',guard:'flags',watch:'flags',herb:'herbs',manor:'tea'})[k]||'reading';
 if(!['永昌','义宁','务本','怀远','永达'].includes(name)){
  cam.phi=[.4,-.51,.16,-.23,.61,-.69,.32,-.37][t];
  cam.tilt=[.51,.62,.47,.73,.54,.58,.69,.52][t];
  cam.s*=([.87,.84,.74,.92,.79,.91,.79,.84][t]);
  cam.x+=w*(t%3-1)*.053;
 }
 const field=['orchard','farm','herb'].includes(k);
 const lecture=['college','studio','music','scribe'].includes(k);
 const home=['manor','royal','guard','watch','yamen'].includes(k);
 if(!(monastic||field||lecture||home))return;
 let edge=H*.78;
 // Frame wider precincts without obstructing the axial approach.
 if(!field&&w>=62){
  let saved=seed,formal=k==='guard'||k==='watch'||k==='yamen';
  for(let s of [-1,1]){
   const q=x+s*Math.min(W*.37,14),v=z-4.65;
   if(!lecture){
    planter(q,v,6.42,3.13,formal?97:t%3===1?98:99);
    grove(q,v,range(5.87,8.5),formal?14:[8,10,15,9,12,13,9,8][t]);
    for(let j of [-1,1])flora(q+j*2.1,v+1.2,2.71,96);
    lamp(q-s*3.42,v+.64);
    for(let n=0;n<3;n++)person(monastic?80:formal?84:4,q-s*(3.63+n*1.25),v+2)
   }
   const px=x+s*W*.5;
   if(w>79){
    let gz=z-H*.64;
    build(monastic?(t%2?'gallery':'gazebo'):formal?'watch':'gallery',px,gz,13,6.33,0,1);
    for(let j of [-1,1])lantern(px+j*4,2.53,gz+3.31,1.16);
    party(px,gz+6,5,monastic?clergy:staff,1.95)
   }
   if(monastic){
    if(t%3==1)prop('banner',x+s*6.5,z+4,0,.92,0xea9431);
    else{
     planter(x+s*7,z+5,4,3.25,99);
     grove(x+s*7,z+5,range(4.85,6.14),s<0?8:10)
    }
   }
   if(!lecture&&H>25){
    let px=x+s*W*.52,pz=z+H*.73;
    if(monastic&&t%2==0){vendor(px,pz,PI,2,true);party(px,pz-2.25,4,clergy)}
    else {grove(px,pz,7.53,formal?12:9);party(px-s*3,pz,4,formal?staff:family)}
   }
  }
  if(monastic){
   crowd(x,z+H*.26,0,H*.88,16,1.84);
   crowd(x,z+H*.32,w*.56,0,22,1.45)
  }else if(home)crowd(x,z+H*.26,w*.51,0,18,1.21);
  seed=saved
 }
 for(let s of [-1,1]){
  let p=x+s*Math.min(W*.433,14.8);
  if(field){
   let q=x+s*(W*.58);
   if(k!='orchard'){
    for(let j of [-1,1]){
     prop(j<0?'rack':'goods',q+j*2.2,z+edge,0,.92);
     person(88,q+j*2.2,z+edge+1.18);
     for(let n=-2;n<=2;n++)flora(x+s*(W-4),z+n*3,4.3,96)
    }
    grove(x+s*W*.76,z-H*.39,7.3,k=='farm'?11:9);
    for(let j of [-1,1]){
     let ax=x+s*Math.min(W*.64,14),az=z+j*H*.42;
     grove(ax,az,6.28,k=='farm'?12:9);
     person(88,ax-2.5,az+2);prop('goods',ax-2.5,az+.5,0,.74)
    }
    lamp(x+3*s,z-5);lamp(x+3*s,z+7);
   }
   wardAccent(x+7.83*s,z-2,ritual,s);
   continue
  }
  let f=z+H*(lecture?.57:monastic?.42:.63);
  if(home&&d>49)f=z+H*.79;
  wardAccent(p,f,ritual,s);
  if(monastic||lecture){
   let side=s*(t%2?1:-1);
   let px=x+s*W*.74,pz=z+edge;
   if(side>0&&W>32&&k!='double')build(t<4?'gallery':'gazebo',px,pz,w*.209,5.7,0,.9);
   else grove(px,pz,range(5.21,8.5),side>0?8:13);
   if(monastic){
    grove(x+s*W*.38,z+edge+1,range(5.54,7.62),t%3==1?14:9);
    for(let j=0;j<3;j++)flora(x+s*(W*.38+j),z+edge,2.1,99);
    person(80,x+s*4,z+edge);
    if(ritual==='tea'||ritual==='meal')prop('well',p+s*4,f+2)
   }
  }
  lamp(x+s*5,z+edge);
 }
 if(field&&k!=='orchard'){
  cam.s=42;cam.z+=3;
  prop('well',x-4,z+5);party(x+4,z+4,5,[88,4,92],1.6);
  build(k==='herb'?'gallery':'stable',x,z-H*.72,10,6)
 }
 if(k==='scribe'||k==='studio')prop('screen',x,z-4.7);
 if(k==='music')for(let s of [-1,1])prop('drum',x+s*4.68,z-2,0,1.28);
 if(k==='guard'||k==='watch')for(let s of [-1,1])prop('banner',x+s*4,z-5,0,1.2,0xb5311b)
}
