'use strict';
const ink=0x34333a, brick=0xab4127, gold=0xf5bb5d, timber=0x773424, pine=0x23635f, ivory=0xffe2b1;
for(let [name,mode] of Object.entries({cube:7,lit:4,floor:2,water:3,grass:5})){
 model(name,m=>m.box(0,0,0,1,['cube','lit'].includes(name)?1:0,1,0xffffff,mode))
}
function roof(m,y,w,d,h,tile,rich,hip=.62,low=false){
 const W=w/2,D=d/2,R=W*hip;
 function pt(t,u,s){
  return [(W+(R-W)*t)*u,y+h*(.34*t+.66*t*t+.336*(1-t)*Math.pow(Math.abs(u),6)),s*D*(1-t)]
 }
 const steps=low?[-1,1]:[-1,-.82,-.55,.55,.82,1],levels=low?[0,1]:[0,.33,.67,1];
 for(let s of [1,-1]){
  for(let j=1;j<steps.length;j++){
   let a=steps[j-1],b=steps[j];
   for(let i=1;i<levels.length;i++){
    let u=levels[i-1],v=levels[i];
    m.quad(pt(u,a,s),pt(u,b,s),pt(v,b,s),pt(v,a,s),tile,1,(b-a)*W*4,(v-u)*D*3,[0,.86,s*(.35+u*.48)]);
   }
   if(low)continue;
   let A=pt(0,a,s),B=pt(0,b,s),down=(q,f)=>[q[0],q[1]-f,q[2]];
   m.quad(down(A,.33),down(B,.33),B,A,ink,0,1,1,[0,0,s]);
   m.quad(down(A,.12),down(B,.12),B,A,rich?0xab6632:0x88756b,1,(b-a)*W*4,1,[0,1,0]);
  }
  for(let i=1;i<levels.length;i++){
   let u=levels[i-1],v=levels[i];
   m.quad(pt(u,s,1),pt(u,s,-1),pt(v,s,-1),pt(v,s,1),tile,1,d*3,(v-u)*D*3,[s*.65,.8,0]);
   if(!low)for(let e of [-1,1]){
    let A=pt(u,s,e),B=pt(v,s,e);
    m.quad(A,B,[B[0],B[1]+.14,B[2]],[A[0],A[1]+.14,A[2]],rich?0xce9759:0x90908c,0,1,1,[0,1,0]);
   }
  }
 }
 if(!low){
  m.box(0,y+h-.03,0,2*R+.45,.24,.32,rich?0x99623b:0x74777a);
  for(let s of [-1,1]){
   m.box(s*(R+.05),y+h,0,.31,.49,.39,tile);
   m.box(s*(R+.22),y+h+.39,0,.19,.26,.3,rich?gold:tile);
  }
 }
}
function building(m,kind,floors,low){
 const rich=kind=='hall'||kind=='tower',shop=kind=='shop',gate=kind=='gate',hut=kind=='hut';
 const tile=rich?0x3c6566:hut?0xb28c5a:0x505663;
 const wall=rich?brick:shop?0x954629:0xf4d7a8,wood=rich?0xc4371c:0x753c29;
 const base=rich?.86:.34;
 if(!low)m.box(0,0,0,10,base,6.9,0xd2b392);
 for(let f=0;f<floors;f++){
  let Y=base+f*4.45, scale=1-f*.105;
  let w=8.8*scale,d=5.65*scale;
  if(!gate||f>0)m.box(0,Y-(low?base:0),0,w,3.87+(low?base:0),d,wall,rich?7:10);
  if(!low){
   if(f){
    m.box(0,Y-.14,0,w+1.85,.36,d+1.82,wood);
    for(let s of [-1,1]){
     m.box(0,Y+.75,s*(d/2+.91),w+1.8,.13,.13,brick);
     m.box(s*(w/2+.86),Y+.75,0,.13,.14,d+1.84,brick);
     for(let j=-5;j<=5;j++)m.box(j*(w+1.65)/10,Y,s*(d/2+.87),.12,.8,.12,wood);
    }
   }
   let bays=rich?(kind=='hall'?9:5):3;
   for(let s of [-1,1]){
    let z=s*(d/2+.15);
    if(!gate||f>0)for(let i=0;i<bays;i++){
     let x=w*((i+.5)/bays-.5);
     let entry=(i==Math.floor(bays/2)&&!f)||shop&&!f;
     if(rich&&i%2==0)m.box(x,Y+3.28,z+s*.24,w/bays*.74,.15,.16,gold);
     m.box(x,Y+(entry?0:.83),z,w/bays-.32,entry?2.85:1.97,.18,entry?0x422629:0xf8b963,entry?12:6);
     if(entry&&shop){
      m.box(x,Y+.05,z+s*.4,w/bays-.21,.86,.8,timber);
      m.box(x,Y+.91,z+s*.4,w/bays-.21,.12,.84,0xd48a4b);
      for(let k=-1;k<=1;k++){
       m.box(x+k*.69,Y+1,z+s*.57,.54,.24,.32,[0xdca64e,0x8c402c,0x7f9b80][k+1]);
       m.box(x+k*.69,Y+1.23,z+s*.57,.29,.13,.19,ivory)
      }
     }
    }
    for(let i=0;i<=bays;i++){
     let x=w*(i/bays-.5);
     m.box(x,Y,z+s*.22,rich?.18:.27,3.6,.29,wood);
     m.box(x,Y,z+s*.22,.39,.27,.39,0xb6a690);
     m.box(x,Y+3.17,z+s*.29,.56,.32,.58,rich?gold:wood);
     m.box(x,Y+3.44,z+s*.29,.76,.25,.8,rich?pine:0x523535);
    }
    m.box(0,Y+2.88,z,w+.6,.31,.44,wood,8);
    m.box(0,Y+3.06,z+s*.17,w+.42,.08,.43,rich?0xe8af5f:0xab6538);
    m.box(0,Y+3.52,z+s*.23,w+1.37,.145,.78,rich?0x29635e:0x583533);
    m.box(0,Y+3.61,z,w+.84,.24,.56,rich?0x35918b:wood);
    if(!gate)for(let i=-1;i<=1;i++){
     m.box(s*(w/2+.08),Y,i*d*.47,.21,3.7,.26,wood);
     if(i!=1)m.box(s*(w/2+.06),Y+.98,(i+.5)*d*.46,.15,1.77,1.5,0xffc375,6);
    }
   }
  }
  if(!low||f==floors-1)roof(m,Y+3.75,w+2.6,d+2.44,f==floors-1?2.3:1.46,tile,rich,kind=='house'||hut?.88:.55,low);
 }
}
for(let [kind,max] of Object.entries({hall:2,shop:3,house:2,hut:1,tower:3,gate:2})){
 for(let f=1;f<=max;f++)for(let low of [false,true]) model(kind+f+(low?'L':''),m=>building(m,kind,f,low))
}
model('parasol',m=>{
 m.box(0,0,0,.095,2.85,.095,0x613c31);
 for(let i=0;i<16;i++){
  function pt(j,r,h){return [Math.cos(j*PI/8)*r,h,Math.sin(j*PI/8)*r]}
  m.quad(pt(i,1.88,2.3),[0,3.07,0],[0,3.07,0],pt(i+1,1.88,2.3),i%2?0xffffff:0xe7d0b4,0,1,1,[Math.cos(i*PI/8)*.38,1,Math.sin(i*PI/8)*.38]);
  m.quad(pt(i,1.88,2.27),pt(i+1,1.88,2.27),pt(i+1,1.88,2.38),pt(i,1.88,2.38),ivory,0,1,1,[0,1,0])
 }
 m.box(0,3,0,.15,.3,.15,timber)
});
model('stand',m=>{
 m.box(0,0,0,3.6,.86,1.64,0x7c462b);
 m.box(0,.84,0,3.8,.17,1.7,0xedbc77);
 for(let s of [-1,1])m.box(s*1.68,.85,-.58,.11,2.3,.11,timber);
 for(let i=0;i<9;i++){
  let a=i*.47-2.115,b=a+.47,color=i%2?0xffedc3:0xf4c27d;
  m.quad([a,2.58,1],[b,2.58,1],[b,3.17,-1],[a,3.17,-1],color);
  m.box(a+.235,2.25,1,.47,.34,.08,color)
 }
});
model('pagoda',m=>{
 m.box(0,0,0,12,1.8,12,0xe6c59c);
 for(let i=0;i<7;i++){
  let w=9.5-i*.88,y=1.8+i*4.1;
  m.box(0,y,0,w,4.16,w,0xeec087,7);
  for(let s of [-1,1]){
   m.box(0,y+.5,s*w/2,.89,2.34,.1,0x503332);
   m.box(s*w/2,y+.5,0,.1,2.34,.89,0x503332);
   for(let j=-2;j<=2;j++){
    m.box(j*w*.238,y,s*w/2,.24,3.98,.2,0xc08051)
    m.box(s*w/2,y,j*w*.238,.2,3.98,.24,0xc08051)
   }
  }
  m.box(0,y+3.26,0,w+.59,.39,w+.59,0x945032);
  m.box(0,y+3.66,0,w+1.29,.43,w+1.29,0x644744);
 }
 roof(m,30.5,5.7,5.7,2.5,0x465757,true,0);
 for(let i=0;i<7;i++)m.box(0,33+i*.47,0,1.7-i*.23,.51,1.7-i*.23,gold)
});
model('smallPagoda',m=>{
 m.box(0,0,0,13,1.5,13,0xcc9871);
 let y=1.5;
 for(let i=0;i<15;i++){
  let w=8.4-5.1*Math.pow(i/14,1.9),h=i===0?6:1.75-.03*i;
  m.box(0,y,0,w,h,w,0xdbab7a,7);
  for(let s of [-1,1]){
   m.box(0,y+.18,s*w/2,.74,h*.72,.1,0x45272a);
   m.box(s*w/2,y+.18,0,.1,h*.72,.74,0x45272a);
  }
  m.box(0,y+h-.42,0,w+.91,.24,w+.91,0xb7714f);
  m.box(0,y+h-.18,0,w+1.52,.19,w+1.52,0x7e543f);
  y+=h
 }
 for(let j=0;j<7;j++)m.box(0,y+j*.36,0,2-j*.238,.36,2-j*.238,gold)
});
function cube(x,y,z,w,h,d,c,rot=0,lod='',lit=false){add(lit?'lit':'cube',x,y,z,w,h,d,rot,c,-1,undefined,lod,Math.max(w,d)/2)}
function plane(x,z,w,d,c,y=.02,kind='floor',rot=0){add(kind,x,y,z,w,1,d,rot,c,-1,undefined,'',Math.hypot(w,d)*.5)}
function sprite(n,x,y,z,w,h,lod='near',route,tint=0xffffff,rad=0){add(n==61?'glow':'sprite',x,y,z,w,h,1,0,tint,n,route,lod,rad)}
function lantern(x,y,z,r=1){
 sprite(60,x,y,z,r,r*1.47);sprite(61,x,y-1.85*r,z,5*r,5*r)
}
function tree(x,z,h=range(5.3,9.5),type=pick([0,0,1,5,6,7,2,3,4])){
 let id=type>=8?96+type:40+type;
 if(type<8)id=[108,107,104,105,109,110,106,111][type];
 sprite(id,x,0,z,h*1.23,h*1.083,'',undefined,0xffffff,h);
}
let structures=0;
function house(kind,x,z,w,d,levels=1,rot=0,y=0,h=1,tint=0xffffff){
 let key=kind+levels;
 add(key,x,y,z,w/10,h,d/7,rot,tint,-1,undefined,'@'+key+'L',Math.max(w,d));structures++;
}
function crowd(x,z,dx,dz,num,width=1,animals=0){
 for(let i=0;i<num;i++){
  let dir=rnd()<.5?-1:1,beast=rnd()<animals,n=beast?pick([32,36,76]):pick([0,4,8,12,16,20,24,28,88,92]);
  let h=beast?range(2.35,2.85):range(1.55,2.12),speed=beast?2.6:range(.7,2.1);
  let q=range(-width,width);
  sprite(n,x+(dz?q:0),.05,z+(dx?q:0),h*(n==76?1.02:beast?1.36:n>=80?1:.76),h,'near',[dx*dir,dz*dir,speed/Math.hypot(dx,dz),rnd()],0xffffff,Math.hypot(dx,dz)*.5)
 }
}
