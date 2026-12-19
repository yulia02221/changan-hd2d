'use strict';
// Each bend is walked by the normal player controller. Camera directions are interpolated
// along the actual path. Dragging the view or steering cancels the guide immediately.
const visitButton=$('#audience');
const wayNames=['西龙尾道','中轴石阶','东龙尾道'];
function audienceCaption(){
 const near=walker&&Math.abs(walker.x-1385)<65&&walker.z<=43&&walker.z>=-98;
 visitButton.hidden=!near;
 if(!near)return;
 const {x,z,guide}=walker;
 visitButton.textContent=guide?'停下':'登殿';
 const u=x-1385;
 $('#place').textContent=z> -8?'丹凤门':z< -88.2?'含元殿':z< -47&&Math.abs(u)>13&&Math.abs(u)<49?(u>0?'东龙尾道':'西龙尾道'):z< -72&&Math.abs(u)<8?'含元殿 · 御阶':z< -57?'含元殿前':'丹凤门内 · 朝班';
 if(guide)$('#hint').textContent='循'+wayNames[guide.side+1]+'登殿　·　拖动或按 WASD 接管　·　H 收起界面'
}
function stopAudience(){
 if(!walker?.guide)return;
 delete walker.guide;walker.path=[];dirty=true;
 $('#hint').textContent='点地面或 WASD 行走　·　Shift 快行　·　拖动转向　·　V 退出'
}
function audienceStart(side=1){
 palaceVisit(12);stroll();
 const via=[
  [0,30,45,0,.339],[0,12,33,0,.377],[0,-6,31,0,.397],
  [0,-20,33,.036,.39],[0,-35,38,-.06,.373]
 ];
 if(!side)via.push([0,-54,44,.046,.357],[0,-69,36,.113,.364],[0,-81,30,-.16,.39],[0,-91.45,24,.22,.43]);
 else via.push([18*side,-38,34,-.26*side,.443],[35*side,-43,31,.23*side,.407],
  [43*side,-49,36,.59*side,.36],[38.56*side,-59,33,.73*side,.375],[31.5*side,-68.5,30,.9*side,.428],
  [24.7*side,-78.4,32,.67*side,.411],[20*side,-88,30,.96*side,.463],
  [18.12*side,-91.4,23,1.26*side,.437],[5*side,-92,24,1.02*side,.44]);
 walker.guide={via,side,i:0,count:0};dirty=true
}
function walkAudience(dt,dx,dz){
 const guide=walker.guide;
 if(dx||dz||keys.KeyQ||keys.KeyE){stopAudience();advance(dt,dx,dz);return}
 if(document.querySelector('dialog[open]'))return;
 const {via}=guide;
 if(!walker.path.length){
  let to=via[++guide.i];
  if(!to){
   palaceIndex=13;
   stopAudience();advance(0,0,0);return
  }
  walker.path=routeTo(1385+to[0],to[1]);
  guide.count=walker.path.length;
  if(!guide.count){stopAudience();return}
 }
 const a=via[guide.i-1],b=via[guide.i];
 advance(dt,0,0);
 const next=walker.path.at(-1);
 const partial=next?1-clamp(Math.hypot(walker.x-next.x,walker.z-next.z)/Math.hypot(next.x-next.prev.x,next.z-next.prev.z),0,1):0;
 const u=1-(walker.path.length-partial)/guide.count,t=u*u*(3-2*u);
 view.s=a[2]+t*(b[2]-a[2]);view.phi=a[3]+t*(b[3]-a[3]);view.tilt=a[4]+t*(b[4]-a[4]);dirty=true
}
visitButton.onclick=()=>{
 if(walker?.guide){stopAudience();return}
 showCourt();courtPanel.scrollTop=0;courtPanel.querySelector('[data-slope="1"]').focus({preventScroll:true})
};
for(const b of document.querySelectorAll('[data-slope]'))b.onclick=()=>audienceStart(Number(b.dataset.slope));
canvas.addEventListener('pointerdown',stopAudience,{capture:true});
canvas.addEventListener('wheel',stopAudience,{capture:true});
for(const key of ['plus','minus','north'])$('#'+key).addEventListener('click',stopAudience,{capture:true});
function enterAudience(){
 if(location.hash==='#axis'||document.body.dataset.start==='audience'&&!location.hash){
  palaceVisit(12);stroll();lighting(1);
  $('#hint').textContent='点「登殿」选择路线　·　WASD 行走　·　拖动转向　·　H 收起界面';
 }
}
window.addEventListener('hashchange',enterAudience);
enterAudience()
