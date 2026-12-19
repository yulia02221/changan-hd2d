'use strict';
// A coarse index of solid buildings, walkable thresholds, stairs and waterways.
const terrain=new Map(),walkButton=$('#stroll'),defaultHint=$('#hint').textContent;
function indexGround(){
 if(terrain.size)return;
 for(let cell of world.values())for(let p of cell.items){
  const {name,lod,data}=p;
  let [x,y,z,r,w,h,d]=data,kind='block';
  if(lod.startsWith('@')){
   if(y>5||/gate|walk|gallery|gazebo|gardenhall|lotus|veranda/i.test(name))continue;
   let dims=halls[name.slice(2)];
   w*=dims?dims[0]*3.53:10;d*=dims?dims[1]*3.53:7
  }else if(name==='water')kind='wet';
  else if(name==='floor'&&Math.abs(y-.09)<.001&&Math.max(w,d)===60)kind='deck';
  else if(name==='cube'){
   // Gate lintels and brass mouldings above head height are not steps.
   if(y>5&&(d<.55&&w>12||h>1||d>5&&w>10&&!(h<.4&&d>16)))continue;
   if((w===10&&d===1.24)||(d===.67&&h>0))kind='step';
   else if(y<.28&&h>1.2&&Math.max(w,d)>4&&Math.min(w,d)<2.7&&h/Math.min(w,d)>1.6){
    if(d<1&&w>4&&h>2&&h/w<2&&d>.59&&d<.71)kind='step'
   }else if(w*d>.32&&h+y>.14&&y+h<20&&Math.max(w,d)>1.31&&Math.min(w,d)>.29)kind='step';
   else continue
  }else if(name==='pagoda'||name==='smallPagoda'){w*=10;d*=10}
  else if(['linen','bambooFence'].includes(name)){w*=name==='linen'?5:4;d*=.25}
  else if(name==='stand'||name==='parasol'){w*=3.5;d*=1.79}
  else if(name==='honourPole'){w*=1.54;d*=1.54}
  else if(name==='courtKettle'){w*=4.42;d*=1.78}
  else if(name==='watchClepsydra'){w*=5.9;d*=2.56}
  else if(name==='saddleStand'){w*=2.36;d*=1.24}
  else if(name==='tallyBooth'){w*=6.2;d*=2.45}
  else if(name==='proofRack'){w*=6.29;d*=1.6}
  else if(name.startsWith('returnScreen')){w*=5.7;d*=.23}
  else if(['case','screen','loom','incense','well','stele','goods','stoneLamp','twinSconce','vat','table'].includes(name)){w*=1.6;d*=1.2}
  else continue;
  const co=Math.cos(r),si=Math.sin(r),pad=kind==='block'?.35:kind==='wet'?0:.03;
  const a=w*.5+pad,b=d*.5+pad,bx=Math.abs(co)*a+Math.abs(si)*b,bz=Math.abs(si)*a+Math.abs(co)*b;
  const entry={x,z,a,b,co,si,kind,top:y+h};
  for(let i=Math.floor((x-bx)/8);i<=Math.floor((x+bx)/8);i++)
   for(let j=Math.floor((z-bz)/8);j<=Math.floor((z+bz)/8);j++){
    let id=i*4096+j;
    if(!terrain.has(id))terrain.set(id,[]);
    terrain.get(id).push(entry)
   }
 }
}
function footing(x,z){
 if(x< -90||x>2034||z< -480||z>1810)return -1;
 if(Math.abs(x-1385)<37.43&&z< -95.48&&z> -120.46)return -1;
 if(Math.abs(Math.abs(x-1385)-100)<7.61&&Math.abs(z+68)<6.1)return -1;
 let wet=false,deck=false,y=.135;
 for(let p of terrain.get(Math.floor(x/8)*4096+Math.floor(z/8))||[]){
  let a=x-p.x,b=z-p.z;
  if(Math.abs(a*p.co-b*p.si)>p.a||Math.abs(a*p.si+b*p.co)>p.b)continue;
  if(p.kind==='block')return -1;
  if(p.kind==='wet')wet=true;
  else if(p.kind==='deck')deck=true;
  else y=Math.max(y,p.top)
 }
 if(typeof longweiGround==='function')y=longweiGround(x,z,y);
 return wet&&!deck&&y<.2?-1:y
}
function findStart(x,z){
 for(let r=0;r<100;r+=.88)for(let k=0;k<=r*7;k++){
  let a=k/Math.max(r,1),u=x+r*Math.sin(a),v=z+r*Math.cos(a),y=footing(u,v);
  if(y<0||y>2.6)continue;
  if([[.53,0],[-.53,0],[0,.53],[0,-.53]].every(([dx,dz])=>Math.abs(footing(u+dx,v+dz)-y)<.74))
   return {x:u,y,z:v,left:false,path:[],moving:false}
 }
}
function stroll(){
 if(walker){endStroll();return}
 if(!terrain.size)indexGround();
 const active=here===-2;
 const start=active&&!atEntrance?courtSteps[palaceIndex]:null;
 const origin=start?findStart(start[0],start[1]):findStart(view.x,view.z);
 if(start)view.phi=start[2];
 if(active&&atEntrance)view.phi=0;
 if(!origin)return;
 free();walker=origin;
 walker.lens={s:view.s,tilt:view.tilt,y:view.y};
 Object.assign(view,{x:walker.x,z:walker.z,s:start?.[3]??(active?29:33),y:walker.y+2.28,tilt:start?.[4]??(active?.445:.515)});
 walkButton.classList.add('active');walkButton.textContent='离开';
 $('#hint').textContent='点地面或 WASD 行走　·　Shift 快行　·　拖动转向　·　V 退出';
 dirty=true
}
function endStroll(){
 Object.assign(view,walker.lens);walker=null;dirty=true;
 walkButton.classList.remove('active');walkButton.textContent='漫步';$('#hint').textContent=defaultHint
}
walkButton.onclick=stroll;
let touchStart;
canvas.addEventListener('pointerdown',e=>{touchStart=walker&&!e.button&&pointers.size===1?[e.clientX,e.clientY]:null});
canvas.addEventListener('pointerup',e=>{
 if(!walker||!touchStart||Math.hypot(touchStart[0]-e.clientX,touchStart[1]-e.clientY)>5)return;
 let p=hit(e.clientX,e.clientY,walker.y);
 if(p)walker.path=routeTo(p.x,p.z)
});
// Short click paths are limited to the visible neighbourhood.
function routeTo(x,z){
 const s=walker,g=.48,initial={i:0,j:0,cost:0,y:s.y,x:s.x,z:s.z};
 let queue=[initial],seen=new Set([0]),closest=initial,dist=Math.hypot(x-s.x,z-s.z);
 for(let k=0;k<1700&&queue.length;k++){
  let best=0;
  for(let i=1;i<queue.length;i++)if(queue[i].score<queue[best].score)best=i;
  let node=queue[best];queue[best]=queue.at(-1);queue.pop();
  if(node.dist<dist){closest=node;dist=node.dist;if(dist<.38)break}
  for(let [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   let i=node.i+a,j=node.j+b,key=i*2048+j;
   if(seen.has(key)||Math.abs(i)>77||Math.abs(j)>77)continue;
   let u=s.x+i*g,v=s.z+j*g,y=footing(u,v);
   if(y<0||Math.abs(y-node.y)>.77)continue;
   if(a&&b&&(footing(node.x,v)<0||footing(u,node.z)<0))continue;
   const cost=node.cost+(a&&b?1.414:1)*g,d=Math.hypot(x-u,z-v);
   seen.add(key);queue.push({i,j,x:u,y,z:v,dist:d,cost,score:cost+d*1.12,prev:node})
  }
 }
 const path=[];while(closest.prev){path.push(closest);closest=closest.prev}return path
}
function advance(dt,dx,dz){
 const w=walker,c=Math.cos(view.phi),s=Math.sin(view.phi);
 let vx=dx*c+dz*s,vz=dz*c-dx*s,dist=dt*(keys.ShiftLeft||keys.ShiftRight?9.8:4.7);
 if(dx||dz)w.path=[];
 else if(w.path.length){
  let p=w.path.at(-1);vx=p.x-w.x;vz=p.z-w.z;
  let l=Math.hypot(vx,vz);if(l<=dist+.001){w.path.pop();dist=l}
 }
 let len=Math.hypot(vx,vz),moving=false;
 if(len>.001){
  let n=Math.ceil(dist/.15);
  for(let i=0;i<n;i++){
   let a=vx/len*dist/n,b=vz/len*dist/n;
   let step=(a,b)=>{
    if(!a&&!b)return false;
    let h=footing(w.x+a,w.z+b);
    if(h<0||Math.abs(h-w.y)>.77)return false;
    w.x+=a;w.z+=b;w.y=h;return true
   };
   if(step(a,b)||step(a,0)||step(0,b))moving=true;
   else{w.path=[];break}
  }
  if(Math.abs(vx*c-vz*s)>.014)w.left=vx*c-vz*s<0
 }
 if(moving||moving!==w.moving){
  view.x=w.x;view.z=w.z;view.y=w.y+2.28;w.moving=moving;dirty=true
 }
}
