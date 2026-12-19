'use strict';
// Court dress and heraldry are an interpretation of 唐六典 卷二十四 and the
// 阙楼仪仗图 procession. Ranks are condensed to fit the playable forecourt.
function honourMaterials(){
 const cloth=new T.TextureLoader().load(HONOUR_PIXELS,()=>{sheetLoaded();dirty=true;shadowTime=-1});
 cloth.magFilter=T.NearestFilter;cloth.minFilter=T.NearestMipmapLinearFilter;
 const shelter=`
  if(traveller.y>0.&&casting<.5){
   vec3 forward=normalize(cameraPosition-traveller),offset=pose.xyz-traveller;
   float d=dot(forward.xz,offset.xz)/max(.0001,dot(forward.xz,forward.xz));
   if(d>0.&&length(offset.xz-d*forward.xz)<2.24&&forward.y*d<.14+8.16*stretch.z-traveller.y)cutaway=2.;
  }`;
 // Keep the shared shadow, fog, reflections and lamp response. Only this draw
 // call selects the separate 6 x 13 sheet and camera-relative costume angles.
 const vertexShader=`
 attribute vec4 pose, stretch, pigment, route;
 attribute vec3 paint, detail;
 varying vec3 wc,n,c,uvm,localP;
 varying vec2 roofCoord,toRim,faceUV;
 varying float cutaway,tile,randV;
 uniform float clock,angle,casting;
 uniform vec3 traveller;
 void main(){
  vec3 origin=pose.xyz,q=position*stretch.xyz;
  localP=position;roofCoord=toRim=faceUV=detail.xy;
  tile=88.;randV=stretch.w;cutaway=0.;
  vec3 right=vec3(cos(angle),0.,-sin(angle)), toward=vec3(sin(angle),0.,cos(angle));
  c=paint*pigment.rgb;
  float row=route.x,column=0.;
  vec2 uv=detail.xy;
  if(row>11.5){
   ${shelter}
   column=route.y;
   float loose=1.-position.y;
   vec3 across=vec3(cos(pose.w),0.,-sin(pose.w)),forward=vec3(sin(pose.w),0.,cos(pose.w));
   float flutter=sin(3.8*loose+clock*1.93+origin.x*.23);
   q.x+=loose*(.16+.19*flutter)*stretch.x;
   q.z+=.18+loose*(.38+.25*sin(5.3*loose+1.9*clock+q.x*.52+origin.x*.21));
   q.y+=loose*.16*sin(1.92*clock+q.x+origin.x);
   wc=origin+across*q.x+vec3(0.,q.y,0.)+forward*q.z;
   n=forward;
   c*=.91+.09*cos(q.x*3.+clock*loose);
   if(dot(forward,toward)<0.)uv.x=1.-uv.x;
  }else{
   float spin=pose.w-angle;
   float side=sin(spin),face=cos(spin);
   float phase=clock*(row==10.?2.45:row>=6.&&row<10.?1.32:.61)+randV*1.8;
   column=abs(side)>.717?2.:(face<0.?4.:0.);
   column+=step(.5,fract(phase));
   if(side<0.&&abs(side)>.717)uv.x=1.-uv.x;
   if(route.y>.0){
    float course=clock*route.z+route.w;
    float swing=sin(course);
    origin.z+=swing*route.y;
    float signZ=cos(course)>0.?1.:-1.;
    column=(abs(toward.z)>.717?(toward.z*signZ>0.?0.:4.):2.)+step(.5,fract(clock*1.94+randV));
    uv.x=(right.z*signZ<0.?1.-detail.x:detail.x);
    q.y+=.051*abs(sin(clock*6.1+randV*3.));
   }else{
    q.y+=.038*position.y*sin(phase*2.8);q.x+=.068*position.y*position.y*sin(phase*1.86);
   }
   float pitch=casting>.5?0.:smoothstep(.64,1.47,asin(clamp((cameraPosition.y-origin.y)/max(.001,length(cameraPosition-origin)),0.,1.)));
   wc=origin+right*q.x+vec3(0.,q.y,0.)-toward*pitch*q.y;
   n=vec3(0.,1.,0.);
   // Keep embroidery visible below the gate eaves.
   c*=.98+.12*position.y;
  }
  uvm=vec3((vec2(column,12.-row)+.005+.99*uv)/vec2(6.,13.),0.);
  if(detail.z==22.){
   wc=origin+vec3(q.x,0.,(position.y-.5)*.44*stretch.y);wc.y+=.033;
   uvm.z=22.;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(wc,1.);
 }`;
 const fragmentShader=fs.replace('texture2D(atlas,uv)','texture2D(atlas,uvm.xy)');
 const fabric=new T.ShaderMaterial({uniforms:{...uniforms,atlas:{value:cloth}},vertexShader,fragmentShader,side:T.DoubleSide});
 model('courtRetinue',m=>m.quad([-.5,0,0],[.5,0,0],[.5,1,0],[-.5,1,0],0xffffff));
 model('courtFeet',m=>m.quad([-.5,0,0],[.5,0,0],[.5,1,0],[-.5,1,0],0xffffff,22));
 model('silkBadge',m=>{
  for(let j=0;j<12;j++)for(let i=0;i<8;i++){
   let a=i/8,b=j/12,u=a+.125,v=b+1/12;
   m.quad([a-.5,b,0],[u-.5,b,0],[u-.5,v,0],[a-.5,v,0],0xffffff);
   m.u.splice(-12,12,a,b,0,u,b,0,u,v,0,a,v,0)
  }
 });
 types.courtRetinue.mesh.material=types.silkBadge.mesh.material=fabric;
 types.courtFeet.mesh.material=new T.ShaderMaterial({uniforms:fabric.uniforms,vertexShader,fragmentShader,side:T.DoubleSide,transparent:true,depthWrite:false});
 types.honourPole.mesh.material=new T.ShaderMaterial({uniforms,vertexShader:vs.replace('gl_Position=projectionMatrix',shelter+'gl_Position=projectionMatrix'),fragmentShader:fs,side:T.DoubleSide});
}
model('honourPole',m=>{
 const jade=0x275057,gilt=0xe5aa45,red=0x922619;
 for(let [y,w,h,c] of [[0,1.61,.32,0x9d887a],[.29,1.26,.37,0xc7af8c],[.61,.91,.23,jade],[.84,.74,.18,gilt],[.98,.194,6.44,red],[6.86,.41,.46,jade],[7.3,.61,.24,gilt],[7.54,.44,.232,0x884227],[7.78,.255,.31,gilt]])m.box(0,y,0,w,h,w,c);
 for(let y of [1.05,1.32,2.16,6.6,7.04])m.box(0,y,0,.31,.103,.315,gilt);
 m.box(0,6.92,.175,3.69,.15,.19,red);
 for(let s of [-1,1]){
  m.box(1.83*s,6.847,.175,.21,.31,.29,gilt);
  m.box(1.55*s,6.73,.175,.076,.2,.077,gilt);
  m.box(1.42*s,6.93,.175,.113,.24,.28,jade)
 }
});
// A great drum hung inside a bird-headed lacquer frame. The end-grain,
// boss rings, skins and shoulders read separately from either side.
model('courtKettle',m=>{
 const red=0xab2716,black=0x372532,gilt=0xf0b341;
 for(let s of [-1,1]){
  m.box(s*1.99,0,0,.61,.28,2.84,black);
  m.box(s*1.99,.26,0,.31,4.08,.29,red,8);
  for(const y of [.26,.49,2.08,3.9,4.28])m.box(s*1.99,y,0,.39,.13,.39,gilt);
  m.box(1.97*s,4.47,0,.53,.43,.48,red);m.box(s*2.19,4.67,0,.65,.34,.36,gilt);
  m.box(2.59*s,4.59,0,.42,.14,.24,0xb86e25);
  m.box(s*2.26,3.16,0,.087,1.31,.12,gilt);m.box(s*2.26,2.81,0,.17,.37,.17,red);
 }
 m.box(0,4.09,0,4.47,.24,.26,black);m.box(0,2.11,0,4.11,.12,.13,black);
 for(let j=0;j<24;j++){
  const edge=(i,r,z)=>[Math.cos(PI*i/12)*r,2.24+Math.sin(PI*i/12)*r,z];
  m.quad(edge(j,1.54,-.71),edge(j+1,1.54,-.71),edge(j+1,1.54,.71),edge(j,1.54,.71),j%3?red:0x821b20);
  for(let s of [-1,1]){
   for(const [r,w,c] of [[1.54,1.32,red],[1.32,1.26,gilt],[1.26,1.12,black],[1.12,.45,0xf1cd89],[.45,.37,gilt],[.37,.01,red]]){
    m.quad(edge(j,r,.72*s),edge(j+1,r,.72*s),edge(j+1,w,.72*s),edge(j,w,.72*s),c)
   }
   let [x,y,z]=edge(j,1.433,.75*s);
   m.box(x,y-.068,z,.125,.126,.123,gilt)
  }
 }
});
function dressHonour(){
 const saved=seed;seed=678021;
 honourMaterials();
 const x=1385;
 // Retire the old parade ranks, central identical banners, moving commoners
 // and single-colour polearms. Retain the existing side traffic, steps and lamps.
 for(let cell of world.values()){
  cell.items=cell.items.filter(({name,x:u,z,data:a})=>{
   const off=Math.abs(u-x);
   if(z> -6||z< -94||off>71)return true;
   let remove=false;
   if(name==='sprite'&&(a[11]<40||a[11]>=80&&a[11]<96)&&(
    (z> -75&&off<25&&a[1]<1)||
    (z< -91&&off<32&&a[11]===84)||
    (a[11]===84&&off>53&&off<60&&z>-75)))remove=true;
   if(name==='standard'&&off<=21&&z>-75&&a[1]<1)remove=true;
   if(name==='banner'&&(Math.abs(off-9.7)<.01||off===64)&&z>-75)remove=true;
   if(name==='drum'&&off===24&&z>-58)remove=true;
   if(remove)count--;
   return !remove
  })
 }
 const figure=(k,u,z,heading,size=1,y=.177,travel=0,cycle=0)=>{
  const h=4.26*size;
  const route=[k,travel,travel?.257:0,cycle];
  add('courtRetinue',x+u,y,z,h*5/6,h,1,heading,0xffffff,88,route,'near',h+travel);
  if(travel)add('courtFeet',x+u,y,z,1.87*size,2.53*size,1,0,0xffffff,88,route,'lane',2+travel);
  else add('shadowFeet',x+u,y,z,1.87*size,2.53*size,1,0,0xffffff,88,undefined,'lane',2)
 };
 const standard=(u,z,pattern,s=1,rot=0)=>{
  add('honourPole',x+u,.14,z,s,s,s,rot,0xffffff,-1,undefined,'mid',8*s);
  add('silkBadge',x+u,.14+2.17*s,z,3.21*s,4.74*s,s,rot,0xffffff,88,[12,pattern,0,0],'mid',8*s)
 };
 for(let hand of [-1,1]){
  const on=(k,u,z,heading=PI*.5,size=1,y=.177)=>figure(k,u*hand,z,-hand*heading,size,y);
  // Threshold: braced shields and halberds mark the five gate passages.
  for(let j=0;j<4;j++){
   on(j===0||j===3?2:0,5.3+j*2.21,-9.24,.13,1.04);
   on(1,19.2+j*2.18,-10.2,.09)
  }
  standard(hand*17.45,-10.48,2,.88,-hand*.31);
  standard(hand*8.41,-17.4,hand>0?0:1,.97,-hand*.19);
  // Two honour guards under the pennants and staggered cavalry behind.
  for(let j=0;j<4;j++){
   on(j%2?1:0,6.3,-13.3-j*2.86,1.23);
   on(j===1?2:1,13.12,-14.2-j*2.85,1.15);
   person(j%2?32:76,x+hand*20.43,-13.64-j*3.2,3.09);
   on(1,18.14,-12.92-j*3.2,1.1)
  }
  // Horns and transverse flutes precede the paired drums. Interrupt the
  // alignment between groups so the lateral passage remains easy to read.
  standard(hand*14.7,-26.8,hand>0?4:5,.81,-hand*.78);
  for(let j=0;j<4;j++){
   on(hand>0?6:7,8.46,-27.6-j*2.71,1.35);
   on(hand>0?7:6,11.43,-28.5-j*2.74,1.05);
   on(10,19.43,-27.26-j*3.13,1.08);
   on(4,23.88,-27.93-j*3.21,2.79)
  }
  prop('courtKettle',x+hand*15.14,-32,-hand*.48,1.14,0xffffff,'mid');
  on(10,13.77,-30.1,.34);on(6,16.87,-34.6,1.11);
  lamp(x+hand*11.89,-25.62);lamp(x+hand*17.76,-36.62);
  // Civil officers wait in successively deeper colours. Foreign guests
  // and interpreters wait by the outer gallery, the centre stays clear.
  standard(9.23*hand,-41.64,3,.94,-hand*.37);
  lamp(x+hand*19.81,-40);lamp(x+hand*10.37,-52.09);
  for(let j=0;j<5;j++){
   on(j===0||j===4?4:3,12.34,-41.34-j*2.79,2.87);
   on(j%2===0?5:4,15.2,-42.72-j*2.66,2.69);
   on(j%2===0?11:5,18.14,-42.18-j*2.59,2.49);
   on(j%2?4:11,22.12,-43.47-j*2.54,2.62)
  }
  // A short, moving file along each carpet edge, below the top of the staircase.
  for(let j=0;j<3;j++)figure([3,4,5][j],3.62*hand,-17-j*11,PI,1,.20,3.51,j*1.91+hand);
  for(let j=0;j<2;j++)figure([4,11][j],3.55*hand,-48-j*11,PI,1,.20,3.1,j*1.9+hand);
  // Upper court. The fans are separate from the soldiers and changing guards.
  standard(9.69*hand,-56.13,hand>0?0:1,1.14,-hand*.17);
  for(let j=0;j<5;j++){
   on(j===2?2:j%2?0:1,6.81,-52.32-j*2.84,1.4,1.04);
   on(j%2?8:9,11.68-j*.26,-58.82-j*2.72,1.06,1.08);
   on(j%2?1:0,16.44,-57.18-j*3.08,.71)
  }
  for(let j=0;j<3;j++)on(2,7.8+j*2.12,-70.94,.37,1.12);
  for(let j=0;j<2;j++){
   standard(hand*(19.16+j*5.8),-73.82,2+j*2,.92,-hand*.47);
   on(0,18+j*4.32,-76.12,1.37);
   on(1,17.22+j*3.3,-79,1.34)
  }
  // Approaches to the two inclined passageways.
  const roles=hand<0?[0,5,4,3,1,11,5]:[2,4,3,1,5,4,11];
  for(const [j,t] of [.056,.19,.263,.392,.562,.727,.865].entries()){
   const [a,y]=longweiProfile(t),ceremonial=j===0||j===4;
   on(roles[j],a+(j%2?2.11:2.31),-88+39*t,ceremonial?1.14:2.77,.93,y+.045)
  }
  lamp(x+hand*48.76,-43.11);
  // Escort on the upper landing, between the open approaches from the ramps.
  for(let [role,u] of [[0,5.82],[3,12.66],[9,27.93],[2,34.06]])on(role,u,-90.29,.14,.95,10.226);
  for(let j=0;j<4;j++){
   on(j%2?11:5,49.6+j*.74,-46.77-j*3.21,1.1);
   on(j%2?3:4,52.8+j*.62,-46.91-j*3.43,1.2)
  }
  for(let j=0;j<9;j++){
   let v=-73+j*7;
   if(j%2===0)standard(64*hand,v,hand>0?4:5,1.24,-hand*.7);
   for(let k=0;k<(j%3===2?2:3);k++)on([1,2,0,6,10,4,11,5,1][j],59-k*2.32,v,1.32);
  }
 }
 seed=saved
}
