'use strict';
const blocksToDress=[],wardOutlines=[];
const tradeColours=[0xd54d29,0x247875,0xf0a335,0xb03853,0x56679b,0x9d4429,0x388b84,0xcb7334];
const jobByTool={织锦:'silk',染缸:'silk',浑仪:'book',石碑:'book',竹简:'book',经架:'book',关驿:'goods',香料:'goods',药筛:'herb',花担:'flower',麦束:'field',画轴:'art',琴案:'music',汲水:'home',酒瓮:'wine',旗仗:'horse',钟磬:'music',棋席:'game',花果:'flower',茶炉:'tea',香客:'herb'};
const jobs=['art','home','flower','goods','tea','game','silk','music','herb','wine','book','horse'];
function styleOf(info){return districts.indexOf(info)*37+info.name.charCodeAt(0)*3+info.name.charCodeAt(1)}
function frontKind(k,x,z){
 const options=({0:['wineHouse','teaLoft'],1:['wineHouse'],2:['teaLoft','bookRoom'],3:['wineHouse'],4:['silkHall'],5:['bookRoom'],6:['teaLoft'],7:['bookRoom'],9:['silkHall'],11:['wineHouse'],12:['silkHall'],14:['bookRoom'],15:['teaLoft']})[k];
 const tag=Math.floor(x*17+z*41);
 return options&&tag%4!==0?options[tag%options.length]:storefronts[k]
}
function laneBuilding(mode,kind,index,bw){
 if(bw<9)return kind;
 if(index%5===0)return kind;
 const use=mode==='rich'?['loft','library','villa','courtyard','wineHouse','loft']:mode==='garden'?['courtyard','reedHome','gallery','loft','villa']:mode==='shops'?['storeyard','silkHall','bookRoom','loft','teaLoft','kiln','wineHouse']:['courtyard','reedHome','loft','storeyard','bookRoom','courtyard','scribe','loft'];
 return use[index%use.length]
}
function smallScene(x,z,job,theta,kind,cover=true){
 const c=Math.cos(theta),s=Math.sin(theta);
 const pt=(u,v)=>[x+c*u+s*v,z-s*u+c*v];
 const put=(item,u,v,size=1,color=0xffffff)=>prop(item,...pt(u,v),theta,size,color,'lane');
 const guest=(id,u,v,h=1.93)=>person(id,...pt(u,v),h);
 if(cover){
  put(kind%3===1?'trellis':'awning',0,-.1,1,kind%3===1?0xffffff:tradeColours[kind%8]);
  for(let a of [-1,1]){
   const [u,v]=pt(2.61*a,1.83);
   lantern(u,2.07,v,.83);
   flora(u+.7*c,v-.7*s,1.71,kind%2?99:97)
  }
 }
 if(job==='silk'){
  put('linen',0,-1.26);put('vat',1,.6,.86);put('silks',-1.67,.22,.69);
  guest(20,2.19,.3);guest(4,-1,1.43)
 }else if(job==='music'||job==='game'||job==='art'||job==='book'){
  if(job==='art')put('screen',0,-1.35,.83);
  if(job==='book')put('case',0,-1.33,.81);
  put(job==='music'?'zither':job==='game'?'weiqi':'table',0,.06,.96);
  guest(16,-.5,1.31);guest(job==='music'?20:28,1.68,.81);
  if(job==='music')put('drum',-2.21,-.5,.74)
 }else if(job==='goods'||job==='horse'){
  put('goods',-1.57,-.62);put('goods',-1.12,.69,.74);
  guest(job==='horse'?32:36,1,-.16,2.81);guest(24,1.6,1.18)
 }else if(job==='herb'||job==='flower'||job==='field'){
  put(job==='field'?'sheaf':'rack',0,-.81);
  for(let i=-2;i<=2;i++){
   if(job==='field')put('sheaf',i*1.07,.29,.68);
   else flora(...pt(i,.3),range(1.03,1.74),job==='herb'?100:i%2?98:99)
  }
  guest(88,2.41,.7);guest(4,-.53,1.36)
 }else{
  put(job==='home'?'well':job==='tea'?'kettle':'roundJar',-1.72,0,.87);
  put('table',1,0,.95);guest(12,1,1.24);guest(28,1,-1.29);
  if(job==='wine'||job==='home')for(let a of [-1,1])put('roundJar',-2.45,a*1.05,.63,job==='wine'?0x966338:0x69999b)
 }
 if(kind%2===0)guest(pick(family),-2,1.84)
}
function dressLane(b){
 const {x,z,w,d,info,side,mode,span,n,trade,river}=b;
 const index=styleOf(info)+Math.floor(x*11+z*3),h=d*.5,job=jobByTool[info.object]||'tea';
 const lane=z+(trade?0:side*.9);
 const drift=river?1.6:0;
 let freeSide=trade?1:side;
 if(h<15)return;
 for(let j=0;j<n;j++){
  const a=x+span*(j+.5)-w*.5;
  const nr=index+j*7,k=nr%8,theta=freeSide<0?0:PI;
  const task=j===Math.floor(n/2)?job:jobs[nr%jobs.length];
  const v=lane+freeSide*(5.85+drift);
  if(!trade&&mode==='field'){
   for(let s of [-1,1]){
    borderGarden(a,lane+s*4.9,span*.77,s>0?PI:0,wardTree(info),nr%5);
    prop('sheaf',a+span*.33,lane+s*3.02,0,.73)
   }
   if(j%2)person(88,a-2,lane+3);continue
  }
  if(trade){
   if(!river&&j%2===1)smallScene(a,z-6,task,0,nr,h>19);
   if(!river)for(let s of [-1,1])borderGarden(a+span*.3*s,z+s*5.6,span*.47,0,wardTree(info),(nr+s+5)%5);
   if(!river&&j%2===0)grove(a+4,z+6,range(6.4,9),wardTree(info));
   else if(j%2===0)borderGarden(a+3,z+4.1+drift,5,PI,wardTree(info),k);
   if(h>25&&j%2===0)smallScene(a,z-12,job,0,nr,true);
   if(j%2===1)prop('bambooFence',a+3,z+3.34+drift,0,.9);
   continue
  }
  if(h>18){
   if(j%2===0||h>25)smallScene(a-.85,v,task,theta,nr,(k!==2&&k!==5&&h>19));
   else{
    borderGarden(a,lane+freeSide*5.62,span*.61,theta,wardTree(info),k);
    grove(a,lane+freeSide*6.1,7.65,wardTree(info));
    if(k%2===0)prop('linen',a-1.6,lane+freeSide*3.41,theta,.87)
   }
   const opp=lane-freeSide*(h>24?8.7:5.82);
   if(h>23)for(let s of [-1,1]){
    const p=a+s*span*.34;
    borderGarden(p,lane-s*8.17,7.4,PI/2,wardTree(info),(nr+3)%5);
    if(s>0&&k%2===0)grove(p,lane-s*8.29,7.25,wardTree(info))
   }
   if(h>24||j%2){
    smallScene(a+1.34,opp,j%2?job:jobs[(nr+3)%12],theta+PI,nr+3,h>26)
   }else{
    borderGarden(a+1.72,opp,7.5,theta+PI,wardTree(info),k);
    if(k%2)prop('roundJar',a-3.4,opp,0,1.05,0x6ea89a)
   }
   if(h>28){
    let u=a+span*.36;
    if(j%2===1)build(k%2?'reedHome':'courtyard',a,lane-freeSide*15,10,5.3,theta+PI,.81);
    else borderGarden(a,lane-freeSide*15,11,theta,wardTree(info),nr%4);
    grove(u,lane-freeSide*4.87,range(6.3,9.1),wardTree(info))
   }
  }
  for(let s of [-1,1]){
   const u=a+s*span*.36,v=lane+s*(3.04+range(.15,1));
   if(s<0||k%3!==0)borderGarden(u,v,Math.min(5.8,span*.37),s<0?0:PI,wardTree(info),(k+2+s)%5);
   if((j+s+index)%2===0){
    tree(u,v,range(5,8.9),wardTree(info));lamp(u-1.45,v)
   }else if(s===1)prop('bambooFence',u,v,0,.73)
  }
 }
 if(!trade){
  crowd(x,lane,w-5,0,Math.ceil(w*.26),1.49,.024);
  if(w>65&&index%3===1)coach(x,lane,w-8,0,index%2?72:68)
 }
}
function wardSpine({info,x,z,w,d}){
 if(specialKinds.has(info.type))return;
 const idx=styleOf(info),id=wardTree(info);
 // Leave the centre of the cross street open. Use the edges of large courts for side stalls.
 for(let side of [-1,1])for(let half of [-1,1]){
  const sign=(side>0?'S':'N')+(half>0?'E':'W');
  const featured=sign===info.corner||sign===info.pos;
  const r=side>0?PI:0;
  for(let offset=16,j=0;offset<w/2-18;offset+=15.24,j++){
   const a=x+half*offset,k=idx+j*3+side+half;
   if(k%4!==0)borderGarden(a,z+side*4.84,range(5.6,10),r,wardTree(info),k%5);
   if(k%3===0){
    tree(a+2,z+side*4.91,range(6.44,9.3),id);
    if(k%2===0)lamp(a-2,z+side*4.1)
   }
   if(featured&&k%3===1&&!['garden','orchard','farm','herb'].includes(info.type)){
    const b=z+side*5.63;
    if(side===-1){
     const kind=jobByTool[info.object]||'home';
     smallScene(a+4.82,b,kind,0,k,k%2===0)
    }else{
     prop('gardenRock',a+4,b,0,.94);
     grove(a+6,b,7.3,wardTree(info))
    }
   }else if(k%5===0){prop('linen',a-4,z+side*4.7,r,.87);person(20,a-2,z+side*3.17)}
   else if(k%5===1)prop('bambooFence',a-4,z+side*4.19,r)
  }
  if(d>85&&x!==1385){
   let u=x+half*5.38;
   for(let t=12;t<d/2-9;t+=13){
    if((idx+Math.floor(t)+side)%3!==0)borderGarden(u,z+side*t,6,PI*.5,wardTree(info),(idx+Math.floor(t))%5)
   }
  }
 }
}
function roadEdge(x,z,len,width,vertical,index){
 const r=vertical?PI/2:0,green=[15,14,9,12,8,10,13,14][index%8];
 const pt=(u,v)=>vertical?[x+v,z-u]:[x+u,z+v];
 for(let s of [-1,1]){
  const water=vertical&&[456,684].includes(x)&&s===1||!vertical&&z===654&&x<350&&s===1;
  if(water)continue;
  const border=width-1.74;
  for(let t=-len*.5+21,j=0;t<len*.5-17;t+=14.9,j++){
   if(Math.abs(t)<8||Math.abs(t)<15&&len>160)continue;
   let tag=index+2*j+s+1,u=pt(t,border*s);
   if(tag%5!==1)borderGarden(...u,range(6,11),r,green,tag%5);
   if(tag%3===0)tree(...pt(t+3.21,border*s),range(5,10),green);
   if(tag%5===2)lamp(...pt(t-2,border*s));
   if(tag%4===0){
    let [a,b]=pt(t+4.2,border*s);
    cube(a,0,b,.14,4.64,.14,timber,r,'lane');
    cube(a,4.47,b,1.91,.16,.16,timber,r,'lane');
    for(let v of [-.67,.67]){let [q,p]=pt(t+4.2+v,border*s);lantern(q,3.03,p,.94)}
   }
   if(tag%4===1)prop('bambooFence',...pt(t,border*s),r);
   if(tag%7===3&&width>8&&!vertical)smallScene(...pt(t+1,s*(width-3.2)),jobs[tag%12],s>0?PI:0,tag,false)
  }
  let k=index+s;
  const off=width>10?8:3.62;
  const [a,b]=pt(0,s*off);
  if(width>9&&index%2===0)coach(a,b,vertical?0:len-24,vertical?len-24:0,k%2?76:64);
 }
}
function northApproach(){
 // The northern pair retain one map label apiece. The avenue stays open from Danfeng Gate.
 plane(1385,168,16.5,335,0xd8ae83,.128);
 for(let row of [0,1]){
  const l=Z[row]+dz(row),r=Z[row+1]-dz(row+1),v=(l+r)*.5,d=r-l;
  for(let s of [-1,1]){
   const u=1385+s*8.3;
   wall(u,v,d,true,2.42,[[0,10]]);
   house('gate',u,v,13,5,1,PI/2);
   for(let t=l+9;t<r;t+=12.36)if(Math.abs(t-v)>7){
    borderGarden(u-1.73*s,t,8,PI/2,14,row*3);
    if(Math.floor(t)%2)tree(u-s*1.57,t,8.92,14);
    lantern(u-1.61*s,2.52,t+2.5,1.13);
    cube(u-1.7*s,0,t+2.5,.14,4.27,.14,timber)
   }
  }
  wall(1267,v,d,true,2.5,[[0,8]]);
  for(let j of [-1,1]){
   wall(1280.5,v+d*.5*j,27,false,2.29);
   for(let k=0;k<3;k++){
    const z=v+j*(14+19*k);
    build(['courtyard','library','bookRoom','gallery','loft'][(row+k+j+2)%5],1275,z,14,7,PI*.5);
    grove(1289,z+5,7,14);party(1284,z,4,staff)
   }
  }
  crowd(1286,v,0,d-5,33,1.91);
 }
 traffic(1385,166,0,328,3);crowd(1385,166,0,328,243,4.23,.11);
 for(let s of [-1,1])for(let j=0;j<5;j++){person(84,1385+s*5,6+j*2);lamp(1385+s*7,8+j*2)}
}
function precinctLife({x,z,info,w,d}){
 const k=info.type;
 if(k==='royal'){
  for(let s of [-1,1]){
   const a=x+s*w*.25,v=z+d*.25;
   borderGarden(a,v-4,34,0,14,2);crowd(a,v,45,0,24,1.04,.18);
   for(let t of [-1,1]){lamp(a+t*6,v+3);courtLife(a+t*12,v+5,t<0?'guard':'garden')}
  }
 }
 if(k==='brick'||k==='sutra'){
  for(let t of [-1,1])for(let s of [-1,1]){
   if(k==='brick'&&s===-1&&t===-1||k==='sutra'&&t===1)continue;
   const a=x+s*(k==='brick'?w*.238:31),v=z+t*(k==='brick'?d*.235:24);
   for(let j of [-1,1]){
    borderGarden(a+j*8,v+4,8,PI/2,8,2);
    grove(a+j*7,v+4,7.71,j===s?14:9);
    lamp(a+j*5,v+2)
   }
   smallScene(a,v+5,s<0?'book':'tea',0,s>0?1:2,s===-1);
   crowd(a,v+1,22,0,12,1.04);
   for(let i=0;i<7;i++)person(k==='brick'?80:16,a+i-3,v+9);
  }
  for(let j of [-1,1]){
   const a=x+j*16;
   borderGarden(a,z+5,17,0,14,2);
   courtLife(a,z+6,j<0?'paint':'library');crowd(a,z+2,28,0,11,1)
  }
 }
 if(k==='twin'||k==='great'){
  let a=x+w*.25;
  for(let s of [-1,1]){
   let u=a+15*s;
   for(let j of [-1,1]){
    borderGarden(u,z+j*12,10,PI/2,14,j>0?4:1);
    prop('stele',u,z+9*j,.31*s,.81);lamp(u+3*s,z+9*j);
    party(u-3*s,z+j*11,5,clergy)
   }
   crowd(a+s*11,z,0,41,28,1.31);
   prop('incense',u-4*s,z-5,0,.91)
  }
  for(let t of [-1,1])if(k==='great')for(let j of [-1,1]){
   const u=x-w*.25+t*w*.115,v=z+d*.236*j;
   borderGarden(u,v+6,15,0,8,2);
   smallScene(u+6*t,v+3,j>0?'home':'tea',0,3,false);
   crowd(u,v,26,0,12,.88)
  }
 }
 if(k==='blue'||k==='abbey'){
  for(let s of [-1,1]){
   const u=x+s*w*.255;
   if(k==='blue'){
    palaceBed(u,z+25,20,9,4);courtLife(u+s*12,z+27,'garden');
    prop('stele',u,z+18);party(u,z+19,7,clergy)
   }
   crowd(u,z+22,32,0,18,1.23);
   borderGarden(x+s*15,z+10,10,0,14,3)
  }
 }
 if(info.name==='永嘉'){
  for(let t of [-1,1]){
   const a=x+t*54;
   borderGarden(a,z+15,24,0,15,1);
   smallScene(a,z+21,t>0?'book':'tea',0,1,false);
   crowd(a,z+18,53,0,17,1.22)
  }
 }
}
function dressStreets(){
 seed=793451;northApproach();
 for(let b of blocksToDress)dressLane(b);
 for(let w of wardOutlines)wardSpine(w);
 for(let w of wardOutlines)precinctLife(w);
 for(let i=1;i<10;i++)for(let j=0;j<13;j++){
  if(!(i>=3&&i<=7&&j<4||i===9&&(j===2||j===3||j>=11)))
   roadEdge(X[i],(Z[j]+Z[j+1])*.5,Z[j+1]-Z[j],dx(i),true,i*17+j*7);
  if(j>0&&!(j<4&&i>=3&&i<=6||j===5&&(i===1||i===8)||j===3&&i===9||j>=11&&i>=9))
   roadEdge((X[i]+X[i+1])*.5,Z[j],X[i+1]-X[i],dz(j),false,i*31+j*11)
 }
}
