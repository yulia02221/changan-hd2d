'use strict';
const palaceViews=[
 ['朱雀门','青瓦覆阙，门下验符',972,646,72,-.21,.404,9],
 ['绣幡御街','朱幡引路，仪马入城',972,601,36,.21,.464,3],
 ['柳岸饮马','沿渠向北，过柳荫看马群',980,563,37,-.5,.48,3],
 ['横街传书','东西横街，文书交接',972,500,48,-.24,.43,4],
 ['花下书案','桃花夹道，西侧案牍成排',963,452,36,.49,.49,2.6],
 ['宿卫交班','绕过水渠，西有编钟，东设宿卫',978,392,42,-.51,.44,3],
 ['承天门','重楼金帷，两翼置鼓',972,309,78,.23,.41,10],
 ['太极殿','朔望朝会，殿前陈乐',972,229,112,.34,.52,13],
 ['宫西乐庭','编钟与仪马',877,268,42,-.38,.51,2.89],
 ['宫东池桥','曲桥红栏，池边设茶',1060,265,41,-.4,.53,3],
 ['两仪殿','碧瓦之下，奏牍待阅',972,145,75,.25,.59,5],
 ['甘露殿','竹帘花庭，临苑小憩',972,75,66,-.28,.56,5],
 ['丹凤门','五道城门，长廊连阙',1385,4,94,-.22,.373,12],
 ['含元殿','左右双阁，金莲映阶',1385,-89,94,-.15,.51,13],
 ['龙尾道','沿东侧斜道登殿',1428,-46,38,.53,.425,4],
 ['宣政殿','列案奏事',1385,-163,31,.06,.535,6.86],
 ['紫宸殿','内朝花庭',1385,-222,36,-.12,.6,5.4],
 ['麟德殿','宴席与舞乐',1270,-291,48,.06,.5,6],
 ['太液池','过双亭，沿桥登岛',1416,-305,43,.7,.51,4]
];
// Authored, walkable ground-level approaches. The elevated scenic focus is often inside a terrace.
const courtSteps=[
 [972,662,0,36,.374],[972,601,.21],[980,563,-.5],[972,500,-.24],[963,452,.49],[978,392,-.51],
 [972,322,0,38,.386],[972,251,.13,34,.38],[879,275,.27],[1062,275,.54],
 [972,159,-.12,31,.37],[972,89,.27,30,.407],[1385,30,0,45,.339],
 [1385,-54,-.065,44,.359],[1428,-49,.595,38,.343],[1385,-155,.04],[1385,-214,-.17],
 [1270,-294,0,32,.391],[1416,-296,0,30,.407]
];
const mainPalaces=palaceViews.length;
// Look towards the action instead of using the same north-facing frame in each court.
const ministryAngles=[
 ['隔池校敕',5,4,48,-.49],['陈兵试鼓',-6,2,40,.28],['移粟量斗',9,4,39,-.39],
 ['核阅宗谱',1,1,51,.46],['彩幄迎宾',-3,3,43,-.21],['驿骑递表',-4,3,46,.34],
 ['圉人候骑',6,-1,42,.18],['廊下曝书',-8,5,42,-.38],['浑仪测候',-5,-4,46,-.41],
 ['花岸置宴',-4,6,43,.54],['候漏点名',6,3,42,.37],['锯木放样',4,5,46,-.32],
 ['列班听断',1,1,42,.14],['牵马饮水',-6,4,43,.34],['五色土坛',-1,-2,48,-.19],
 ['核读奏章',-2,3,47,-.37],['门前验符',1,4,39,.25],['两廊六席',0,0,41,.11],
 ['调车整驾',-2,5,39,-.34],['登歌排演',5,0,42,.27],['柳荫奉茶',-4,3,39,.28],
 ['检视马具',2,3,44,-.48],['沿渠验水',5,2,48,.45],['织绫染帛',-3,5,42,-.34],
 ['杏花看榜',2,6,42,.33],['匠人作器',-3,5,46,-.4],['庭前讲读',-4,2,44,.35],
 ['校验长兵',0,4,47,-.21],['点收缗帛',5,4,42,-.29],['太庙前陈列祭器',0,0,46,-.13]
];
for(let [i,name] of ministryNames.entries()){
 let k=i%15,x=972+(i<15?-1:1)*(62+83*Math.floor(k/5)),z=343+60*(i%5);
 const [topic,u,v,lens,r]=ministryAngles[i];
 palaceViews.push([name,topic,x+u,z+v,lens,r,.57,3.64])
}
let palaceIndex=-1;
const courtPanel=$('#courtPanel'),courtNotes=$('#courtNotes'),courtTrail=$('#courtTrail');
let atEntrance=false;
function palaceVisit(i,entrance=false){
 courtPanel.close();free();
 palaceIndex=(i+palaceViews.length)%palaceViews.length;
 let [title,detail,x,z,s,phi,tilt,y]=palaceViews[palaceIndex];
 atEntrance=entrance;
 $('#entrance').hidden=palaceIndex<mainPalaces;
 $('#entrance').textContent=entrance?'进前庭':'看院门';
 if(entrance){const [,u,v]=ministryAngles[palaceIndex-mainPalaces];x-=u;z+=25-v;phi=.10;s=26;y=3.6;tilt=.54;detail='匾下为南门，可向北步行入署'}
 Object.assign(view,{x,z,s,phi,tilt,y});
 here=-2;$('#place').textContent=title;
 $('#courtName').textContent=title;
 $('#courtText').textContent=detail;
 $('#palaceMenu').classList.add('active');
 courtPanel.querySelectorAll('[data-scene]').forEach(btn=>btn.classList.toggle('selected',+btn.dataset.scene===palaceIndex))
}
function courtCaption(){
 const {x,z}=view;
 const inCourt=Math.abs(x-1385)<66&&z>0&&z<44||x>=689&&x<=1256&&z>0&&z<672||x>1192&&x<1580&&z>=-430&&z<=0;
 let show=view.s<310&&inCourt;
 courtTrail.hidden=!show;
 $('#wardTour').hidden=show;
 courtNotes.hidden=here!==-2;
 $('#entrance').hidden=here!==-2||palaceIndex<mainPalaces;
 if(here!==-2)$('#palaceMenu').classList.remove('active');
 if(!show||here!==-1)return;
 const start=walker&&courtSteps[palaceIndex];
 if(start&&Math.hypot(x-start[0],z-start[1])<10){$('#place').textContent=palaceViews[palaceIndex][0];return}
 if(z>310&&z<644){
  for(let i=0;i<ministryNames.length;i++){
   let [n,,u,v]=palaceViews[mainPalaces+i];
   if(Math.abs(x-u)<34&&Math.abs(z-v+3)<25){$('#place').textContent=n;return}
  }
  if(Math.abs(x-972)<26)$('#place').textContent='承天门街'
 }
}
function chooseCourt(i){
 const onFoot=!!walker;
 palaceVisit(i);
 if(onFoot)stroll()
}
function courtNext(dir){
 if(palaceIndex<0)chooseCourt(dir>0?0:mainPalaces-1);
 else chooseCourt(palaceIndex+dir)
}
for(let [i,[name]] of palaceViews.entries()){
 const el=document.createElement('button');el.textContent=name;el.dataset.scene=i;
 el.onclick=()=>chooseCourt(i);
 $(i<mainPalaces?'#royalSpots':'#officeSpots').append(el)
}
function showCourt(){
 courtPanel.showModal();
 const el=courtPanel.querySelector('.selected');
 if(el)el.scrollIntoView({block:'nearest'})
}
const palaceMenu=document.createElement('button');
palaceMenu.id='palaceMenu';palaceMenu.textContent='皇城巡游';palaceMenu.onclick=showCourt;
$('nav').append(palaceMenu);
$('#entrance').onclick=()=>palaceVisit(palaceIndex,!atEntrance);
$('#courtList').onclick=showCourt;$('#courtClose').onclick=()=>courtPanel.close();
$('#courtPrev').onclick=()=>courtNext(-1);$('#courtNext').onclick=()=>courtNext(1);
window.addEventListener('keydown',e=>{
 if(e.repeat||document.querySelector('dialog[open]'))return;
 if(e.code==='KeyP')showCourt();
 if(e.code==='BracketLeft'||e.code==='BracketRight')courtNext(e.code==='BracketLeft'?-1:1)
});
function openPalaceWalk(){
 const match=/^#walk-(\d{1,2})(?:-([012]))?$/.exec(location.hash);
 if(!match||+match[1]>=palaceViews.length)return false;
 palaceVisit(+match[1]);stroll();
 if(match[2]!=null)lighting(+match[2]);
 return true
}
if(!openPalaceWalk()&&(location.hash==='#imperial'||document.body.dataset.start==='imperial'))palaceVisit(0);
window.addEventListener('hashchange',openPalaceWalk);
