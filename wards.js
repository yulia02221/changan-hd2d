function wardAt(x,z){
 let i=X.findIndex(a=>a>x)-1,j=Z.findIndex(a=>a>z)-1;
 if(i<0||j<0||Math.min(x-X[i],X[i+1]-x,z-Z[j],Z[j+1]-z)<7)return '';
 let name=wardNames[i][j];
 return !name||name=='-'?'':name+(name.length==2?'坊':'')
}
const atlasPanel=$('#atlasPanel'),grid=$('#grid');
let atlasSide=false,atlasLane=false;
function enterLane(info){
 const b=blocksToDress.filter(b=>b.info===info).sort((a,b)=>b.w-a.w)[0];
 const w=wardOutlines.find(w=>w.info===info);
 const start=b?{x:b.x-b.w*.24,z:b.z+(b.river?4:b.trade?0:b.side*.9),phi:-1.28}:{
 x:w.x,z:w.z+Math.min(w.d*.31,31),phi:.28};
 free();Object.assign(view,start,{s:51,tilt:.59,y:3});routeIndex=itinerary.indexOf(info.name);
 stroll()
}
const placeFilter=$('#findPlace');
function updateAtlas(side,lane=false){
 atlasLane=lane;
 $('#laneView').classList.toggle('active',lane);
 atlasSide=side;
 $('#mainView').classList.toggle('active',!side&&!lane);
 $('#sideView').classList.toggle('active',side);
 const query=placeFilter.value.trim().replace(/坊$/,'');
 let n=0;
 for(const button of grid.children){
  const name=button.dataset.name,rec=register.get(name);
  const text=rec?[name,rec.scene,rec.title,rec.cue,rec.record,rec.object].join(' '):name;
  const match=!!query&&text.includes(query);
  if(match)n++;
  button.classList.toggle('matched',match);button.classList.toggle('faded',!!query&&!match);
  if(rec){
   const alt=match&&!name.includes(query)&&[rec.title,rec.cue,rec.object].some(v=>v.includes(query))&&(side||![rec.scene,rec.record].some(v=>v.includes(query)));
   button.dataset.secondary=String(match&&!name.includes(query)?alt:side);
   button.querySelector('small').textContent=lane?(specialKinds.has(rec.type)?'庭院漫步':'巷中漫步'):button.dataset.secondary==='true'?rec.title:rec.scene
  }
 }
 $('#mapTip').textContent=query?'找到 '+n+' 处，点亮起的地名直达匹配场景。':'北 ↑　点坊名直达。小字为游览主题，生活场景为艺术推演。'
}
$('#mainView').onclick=()=>updateAtlas(false);
$('#sideView').onclick=()=>updateAtlas(true);
$('#laneView').onclick=()=>updateAtlas(false,true);
placeFilter.oninput=()=>updateAtlas(atlasSide,atlasLane);
placeFilter.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();grid.querySelector('button.matched')?.click()}};
function mapButton(name,i,j,w,h,x,z,s,kind=''){
 const btn=document.createElement('button');
 btn.textContent=name;btn.style.gridColumn=(i+1)+' / span '+w;btn.style.gridRow=(j+2)+' / span '+h;
 btn.className=kind;btn.dataset.name=name;
 const data=register.get(name);
 if(data){
  btn.title=data.scene+' / '+data.title+(data.record==='-'?' · 推演':' · '+data.record);
  const caption=document.createElement('small');caption.textContent=data.scene;btn.append(caption);
 }
 btn.onclick=()=>{
  atlasPanel.close();free();
  if(data&&atlasLane){enterLane(data);return}
  if(data){visit(name);if(btn.dataset.secondary==='true')otherVisit();return}
  if(kind==='royal'){goto(stops.findIndex(a=>a[0]===name),true);return}
  Object.assign(view,{x,z,s,y:4,phi:0,tilt:.89});
  if(name=='西市'||name=='东市')goto(name=='西市'?1:2,true)
 };
 grid.append(btn)
}
for(let i=0;i<10;i++)for(let j=0;j<13;j++){
 let n=wardNames[i][j];if(n=='-')continue;
 let market=n=='东市'||n=='西市';
 if(market&&j==5)continue;
 let x=(X[i]+X[i+1])/2,z=(Z[j]+Z[j+1])/2;
 if(n=='兴庆'){n='兴庆宫';z=530}
 if(n=='永嘉')z=390;
 if(n=='晋昌')x=1426;
 if(n=='安仁')x=1012;
 if(n=='平康'){x=1320;z=695}
 mapButton(n,i,j,1,market?2:1,x,z,market?46:133,market?'bazaar':n=='兴庆宫'?'royal':j>=11&&i==9?'lake':'')
}
mapButton('大明宫',6,-1,2,1,1385,-104,265,'royal');
mapButton('太极宫',3,0,4,2,972,211,215,'royal');
mapButton('皇城',3,2,4,2,972,460,235,'royal');
$('#openAtlas').onclick=()=>{placeFilter.value='';updateAtlas(false);atlasPanel.showModal()};
$('#back').onclick=()=>atlasPanel.close();
const highlights=['永达','永昌','务本','义宁','平康','怀远','升平','崇仁','安仁','通善','安善','光德','宣阳','长寿','新昌','敦化'];
const itinerary=[...new Set([...highlights,...register.keys()])];
let routeIndex=0;
function visit(name){
 let p=destinations.get(name);
 if(!p)return;
 free();Object.assign(view,p);
 routeIndex=itinerary.indexOf(name)
}
function stepWard(delta){
 const here=districtAt(view.x,view.z);
 let index=here?itinerary.indexOf(here.name):delta>0?-1:0;
 visit(itinerary[(index+delta+itinerary.length)%itinerary.length])
}
$('#nextWard').onclick=()=>stepWard(1);
$('#prevWard').onclick=()=>stepWard(-1);
$('#road').onclick=()=>{
 const current=districtAt(view.x,view.z);
 if(!current){visit(itinerary[routeIndex]);return}
 let i=X.findIndex(a=>a>view.x)-1,j=Z.findIndex(a=>a>view.z)-1;
 let x=(X[i]+X[i+1]+dx(i)-dx(i+1))/2,z=(Z[j]+Z[j+1]+dz(j)-dz(j+1))/2;
 if(i===9&&j===2)z=392;
 if(i===7&&j<2)x=1385;
 if(specialKinds.has(current.type)&&current.type!='office'&&current.type!='stage'){
  visit(current.name);view.s*=1.33;view.tilt=1.09;return
 }
 free();Object.assign(view,{x:x+8,z,s:38,phi:1.52,tilt:.46,y:2.1})
};
function inAnnex(data){
 const p=sideVisits.get(data.name);
 return p&&Math.hypot(view.x-p.x,view.z-p.z)<Math.min(12,p.s*.25)
}
function otherVisit(){
 const data=districtAt(view.x,view.z)||register.get(itinerary[routeIndex]);
 if(inAnnex(data))return visit(data.name);
 free();Object.assign(view,sideVisits.get(data.name));routeIndex=itinerary.indexOf(data.name)
}
$('#another').onclick=otherVisit;
window.addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!document.querySelector('dialog[open]'))otherVisit()});
function caption(){
 const data=view.s<310?districtAt(view.x,view.z):null;
 const valid=data&&wardAt(view.x,view.z)&&!(view.x>1700&&view.z>426&&view.z<654);
 $('#wardNote').hidden=!valid;
 $('#another').hidden=!valid;
 if(!valid)return;
 const second=inAnnex(data),clue=second?data.cue:data.record;
 $('#another').textContent=second?'返主景':'访别院';
 const cue=clue=='-'?'街坊生活推演':'史料线索 · '+clue;
 $('#wardRecord').textContent=cue;
 const inLane=walker&&!second&&Math.hypot(view.x-destinations.get(data.name).x,view.z-destinations.get(data.name).z)>19;
 if(inLane)$('#wardRecord').textContent='街坊生活推演';
 $('#activity').textContent=inLane?(specialKinds.has(data.type)?'庭院漫步':'街巷漫步'):second?data.title:data.scene;
 $('#road').textContent=specialKinds.has(data.type)&&data.type!='office'&&data.type!='stage'?'看院落':'看坊街';
}
visit('永达');
