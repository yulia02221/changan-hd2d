'use strict';
const $=s=>document.querySelector(s);
const stops=[
 ['全城',972,701,0,0,1.525,0],['西市',319,808,35,.211,.534,1.56],
 ['东市',1625,737,49,-.56,.616,3],['朱雀街',972,685,109,0,.53,8],
 ['明德门',972,1730,127,.37,.53,11],['太极宫',972,198,198,-.48,.664,10],
 ['大明宫',1385,-84,257,-.08,.59,13],['兴庆宫',1784,553,78,-.38,.445,4],
 ['慈恩寺',1426,1427,156,.48,.59,14],['曲江池',1817,1588,146,.65,.54,6],
 ['含元殿',1385,-86,127,.36,.417,15],['太液池',1415,-351,104,.48,.45,6],['花萼楼',1741,619,103,-.86,.41,8],['华阳池',0,0,0,0,0,0],['皇城',972,646,72,-.21,.404,9],['贮木潭',288,701.66,42,-.37,.81,2.41],['放生池',1532,701.66,40,.28,.61,2.46],['永安渠',463,952,59,.47,.55,2.1],
 ['宫东池桥',1064,266,43,-.29,.58,2.8],['宫西乐庭',877,268,42,-.38,.51,2.89],['丹凤门街',1385,53,59,.11,.49,3.15],['紫宸殿',1385,-222,36,-.12,.60,5.4]
];
const view={x:0,z:0,s:44,phi:0,tilt:.5,y:2,dusk:0,night:0};
let here=-1,flight=null,keys={},last=performance.now(),clockTime=0,hidden=false;
const maxSpan=()=>Math.max(4290,3550/camera.aspect);
function goto(i,instant=false){
 if(walker)endStroll();
 if(i===13){visit('永达');return}
 let [name,x,z,s,phi,tilt,y]=stops[i];s=s||maxSpan();
 let end={x,z,s,phi,tilt,y};
 if(instant)Object.assign(view,end);
 flight=instant?null:{start:{...view},end,t:0};
 here=i;document.querySelectorAll('nav button').forEach((b,k)=>b.classList.toggle('active',i==k));
 $('#place').textContent=name;dirty=true
}
for(let [i,row] of stops.entries()){
 const el=document.createElement('button');el.textContent=row[0];el.onclick=()=>goto(i);$('nav').append(el)
}
function free(keep=false){
 if(walker&&!keep)endStroll();
 if(here!=-1)document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active'));
 here=-1;flight=null;dirty=true
}
function label(){
 const {x,z,s}=view;
 if(s>2400)return '长安全图';
 if(z<0&&x>1170&&x<1600)return '大明宫';
 if(z<646&&x>690&&x<1255)return z<304?'太极宫':'皇城';
 if(z>426&&z<650&&x>1700)return '兴庆宫';
 if(z>650&&z<892&&x>244&&x<456)return '西市';
 if(z>650&&z<892&&x>1488&&x<1700)return '东市';
 if(z>1487&&x>1700)return '曲江池';
 if(x>1009&&x<1115&&z>892&&z<1011)return '安仁坊 · 浮图院';
 if(x>987&&x<1115&&z>1130&&z<1249)return '靖善坊 · 大兴善寺';
 if(x>829&&x<957&&z>1130&&z<1249)return '崇业坊 · 玄都观';
 if(x>1115&&x<1260&&z>1249&&z<1368)return '安善坊 · 教弩场';
 if(z>1368&&z<1487&&x>1370&&x<1488)return '大慈恩寺';
 if(Math.abs(x-972)<24&&z>643)return z>1700?'明德门':'朱雀大街';
 if(z<0||z>1730||x<0||x>1944)return '城郊';
 return wardAt(x,z)||(x<972?'长安县':'万年县')
}
function pan(dx,dz){
 free();
 let c=Math.cos(view.phi),s=Math.sin(view.phi);
 view.x=clamp(view.x+dx*c+dz*s,-90,2034);view.z=clamp(view.z+dz*c-dx*s,-480,1810);
}
function zoom(f){
 if(walker){view.s=clamp(view.s*f,14,52);dirty=true;return}
 free();
 view.s=clamp(view.s*f,14,maxSpan());
 view.y=clamp(view.y,1.9,view.s*.082);
 view.tilt=.473+.15*clamp((view.s-32)/150,0,1)+.9*clamp((view.s-201)/2050,0,1);
}
function lighting(i){
 view.dusk=+(i==1);view.night=+(i==2);dirty=true;
 document.querySelectorAll('#lights button').forEach((b,j)=>b.classList.toggle('active',i==j))
}
document.querySelectorAll('#lights button').forEach((b,i)=>b.onclick=()=>lighting(i));
$('#plus').onclick=()=>zoom(.67);$('#minus').onclick=()=>zoom(1.5);
$('#north').onclick=()=>{free(true);view.phi=0};
$('#info').onclick=()=>$('dialog').showModal();$('#close').onclick=()=>$('dialog').close();
function toggle(){hidden=!hidden;$('#hud').hidden=hidden;$('#restore').hidden=!hidden}
$('#hide').onclick=$('#restore').onclick=toggle;
let pointers=new Map();
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])};
canvas.onpointerup=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
canvas.onpointermove=e=>{
 let a=pointers.get(e.pointerId);if(!a)return;
 let x=e.clientX,y=e.clientY,k=.65*view.s/innerHeight;
 if(pointers.size>1){
  let b=Array.from(pointers.values()).find(p=>p!==a);
  zoom(Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))/Math.max(1,Math.hypot(x-b[0],y-b[1])));
  view.phi+=Math.atan2(y-b[1],x-b[0])-Math.atan2(a[1]-b[1],a[0]-b[0])
 }else if(e.buttons==2||walker){free(true);view.phi-=(x-a[0])*.006;view.tilt=clamp(view.tilt+(y-a[1])*.005,.33,1.55)}
 else pan((a[0]-x)*k,(a[1]-y)*k/Math.sin(view.tilt));
 pointers.set(e.pointerId,[x,y]);
};
function hit(x,y,h=0){
 let r=new T.Raycaster();r.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera);
 return r.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-h),new T.Vector3())
}
canvas.ondblclick=e=>{
 if(walker)return;
 let p=hit(e.clientX,e.clientY);if(p){zoom(.41);view.x=clamp(p.x,0,1944);view.z=clamp(p.z,-428,1730)}
};
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-240,240)*.00165))};
window.onkeydown=e=>{
 if(document.querySelector('dialog[open]'))return;
 keys[e.code]=true;if(e.repeat)return;
 if(e.code=='KeyV')stroll();
 if(e.code=='KeyN')stepWard(e.shiftKey?-1:1);
 if(e.code=='KeyH')toggle();if(e.code=='Space'){e.preventDefault();goto(0)}
};
window.addEventListener('resize',()=>{if(here===0)goto(0,true)});
window.onkeyup=e=>delete keys[e.code];window.onblur=()=>{keys={};pointers.clear()};
const map=$('#map'),ctx=map.getContext('2d');
map.onclick=e=>{
 let r=map.getBoundingClientRect();free();
 view.x=clamp(((e.clientX-r.left)*360/r.width-15)/.17,0,1944);
 view.z=clamp(((e.clientY-r.top)*380/r.height-79)/.17,-428,1730);
 if(view.s>700)zoom(154/view.s);view.y=2
};
function chart(){
 let c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,360,380);c.setTransform(.17,0,0,.17,15,79);
 c.fillStyle='#917453';c.fillRect(0,0,1944,1730);
 c.fillStyle='#422f23';
 for(let i=0;i<10;i++)for(let j=0;j<13;j++)c.fillRect(X[i]+9,Z[j]+9,X[i+1]-X[i]-18,Z[j+1]-Z[j]-18);
 c.fillStyle='#995138';
 for(let [x,z,w,d] of [[1205,-428,360,428],[694,0,556,299],[694,310,556,333],[1706,426,218,215],[253,665,194,215],[1498,665,194,215]])c.fillRect(x,z,w,d);
 c.fillStyle='#568885';c.beginPath();c.ellipse(1817,1590,92,89,0,0,TAU);c.fill();
 c.fillStyle='#f2ce91';c.font='82px SimSun';c.textAlign='center';
 for(let [name,x,z] of [['大明宫',1385,-178],['太极宫',972,170],['皇城',972,515],['西市',350,802],['东市',1594,802],['曲江',1817,1620]])c.fillText(name,x,z);
 c.translate(view.x,view.z);c.rotate(-view.phi);
 c.fillStyle='#ffdb7488';c.beginPath();c.moveTo(0,0);c.lineTo(-80,-150);c.lineTo(80,-150);c.fill();
 c.beginPath();c.arc(0,0,29,0,TAU);c.fillStyle='#fff2b1';c.fill();c.lineWidth=8;c.strokeStyle='#ba3e1e';c.stroke();
 $('#level').textContent=view.s>1300?'全城':view.s>160?'坊间':'街巷';
 if(here===-1)$('#place').textContent=label();caption();courtCaption();audienceCaption()
}
const markers=stops.map(([name,x,z],i)=>{
 if(!i||i>9)return;
 let tag=document.createElement('button');
 tag.textContent=name;tag.onclick=()=>goto(i);
 $('#markers').append(tag);
 return {tag,point:new T.Vector3(i==1?350:i==2?1594:x,0,i==3?1060:i<3?773:z)}
});
function showMarkers(){
 let active=here===0&&!flight;
 $('#markers').hidden=!active;
 $('#hud').classList.toggle('overview',active);
 if(!active)return;
 camera.updateMatrixWorld();
 for(let item of markers.slice(1,10)){
  let p=item.point.clone().project(camera);
  item.tag.style.left=(p.x+1)*50+'%';
  item.tag.style.top=(1-p.y)*50+'%';
 }
}
function loop(now){
 let dt=clamp((now-last)*.001,0,.1);last=now;clockTime+=dt;
 if(flight){
  let f=flight;f.t+=dt*1.13;let a=clamp(f.t,0,1),k=a*a*(3-2*a);
  for(let p in f.end)view[p]=f.start[p]*(1-k)+f.end[p]*k;
  view.s+=Math.sin(k*PI)*Math.min(450,Math.hypot(f.end.x-f.start.x,f.end.z-f.start.z)*.35);
  if(a>=1)flight=null;
  dirty=true
 }
 const move=dt*view.s*.49;
 let dx=+(!!keys.KeyD||!!keys.ArrowRight)-+(!!keys.KeyA||!!keys.ArrowLeft),dz=+(!!keys.KeyS||!!keys.ArrowDown)-+(!!keys.KeyW||!!keys.ArrowUp);
 if(walker?.guide)walkAudience(dt,dx,dz);
 else if(walker)advance(dt,dx,dz);
 else if(dx||dz)pan(dx*move,dz*move);
 if(keys.KeyQ||keys.KeyE){free(true);view.phi+=dt*(keys.KeyE?1:-1)}
 if(ready&&typeof audienceCaption==='function'&&!renderer.getContext().isContextLost()&&(dirty||view.s<300)){
  if(dirty)chart();
  let refresh=dirty;
  draw(clockTime,view);if(refresh)showMarkers();$('#loading').hidden=true;$('#loading').style.display='none'
 }
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop);
