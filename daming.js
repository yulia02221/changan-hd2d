'use strict';
// The three courts, Linde and the pond. Layout informed by Tang liudian VII
// and He Suili's synthesis of the excavations. Furnishings are interpretations.
model('dmLotus',m=>{
 // Stacked leaves and heart on the risers and woven streamers.
 for(let j=0;j<7;j++){
  const y=j*.14,w=[.31,.54,.72,.9,.72,.54,.31][j];
  m.box(0,y,0,w,.144,.08,j%3?0xf0ad41:0xffe392);
  if(j>0&&j<6)m.box(0,y,.048,[0,.11,.29,.51,.29,.11][j],.14,.04,j===3?0xffd582:0x904726);
  for(let s of [-1,1])if(j>0&&j<6)m.box(s*(.48+.12*Math.abs(j-3)),y,.01,.149,.146,.09,gold)
 }
 for(let s of [-1,1]){
  m.box(s*.54,.04,0,.27,.103,.08,ivory);
  m.box(s*.54,.83,0,.27,.103,.08,ivory)
 }
});
model('dmCenser',m=>{
 for(let [y,size,h,tint] of [[0,1.9,.21,stone],[.21,1.64,.19,0x9c886f],[.91,1.16,.17,0xcc8641],[1.08,1.63,.26,0x32504b],[1.34,1.84,.33,0x3b7668],[1.67,1.99,.08,gold],[1.75,1.69,.14,0x27453f],[1.89,1.86,.09,0xbf8748],[1.98,1.54,.19,0x44675a],[2.17,1.18,.14,gold],[2.31,.88,.22,0x39544e],[2.53,.47,.18,0xcc8632],[2.71,.31,.34,gold]])
  m.box(0,y,0,size,h,size,tint);
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   m.box(s*.56,.4,t*.56,.22,.62,.22,0x425543);
   m.box(s*.56,.4,t*.56,.3,.15,.3,0xb58845)
  }
  m.box(s*1.07,1.52,0,.49,.12,.26,0xc08b3b);
  m.box(s*1.29,1.53,0,.15,.71,.26,0x324a46);
  m.box(s*1.23,2.24,0,.31,.12,.27,gold);
  for(let i=-2;i<=2;i++)m.box(s*.76,2,i*.25,.13,.13,.13,0x291d1a)
 }
});
model('dmMoon',m=>{
 // Faceted silk parasol with rows of short gold pendants.
 for(let [y,w,h,c] of [[0,1.8,.26,stone],[.26,.71,.43,0xba6e22],[.69,.18,4.98,timber],[4.36,.46,.3,gold],[5.83,.44,.48,gold],[6.31,.24,.22,gold]])m.box(0,y,0,w,h,w,c);
 const rim=(j,r,y)=>[Math.cos(j*PI/8)*r,y,Math.sin(j*PI/8)*r];
 for(let j=0;j<16;j++){
  m.quad(rim(j,2.76,4.96),rim(j,0,5.96),rim(j+1,.01,5.96),rim(j+1,2.76,4.96),j%2?0xda5825:0xf99e37,11,2,2);
  m.quad(rim(j,2.76,4.42),rim(j,2.76,4.96),rim(j+1,2.76,4.96),rim(j+1,2.76,4.42),j%2?0xeeb855:0xd54b20,11,3,2);
  let [x,y,z]=rim(j,2.76,4.1);
  m.box(x,y,z,.105,.91,.105,gold);m.box(x,3.93,z,.18,.25,.18,ivory)
 }
});
model('dmRostrum',m=>{
 m.box(0,0,0,4,.25,2.24,0x58201b,8);
 for(let s of [-1,1]){
  m.box(1.47*s,.25,0,.28,.71,1.42,0x992915,8);
  m.box(1.47*s,.84,0,.47,.18,1.66,0xcf9543);
  for(let i=0;i<4;i++)m.box(s*(.91+i*.21),1.19,-.11,.19,.23,1.07,i%2?0xe9ca80:0xfce3ac)
 }
 m.box(0,1,0,3.91,.2,1.85,0x7c2916,8);m.box(0,1.1,.941,3.93,.056,.062,gold);
 m.box(0,1.2,.1,1.5,.04,1.49,0xfce9b3);
 for(let j=0;j<5;j++)m.box(j*.24-.48,1.247,.01,.066,.024,.98-.09*(j%3),0x79523c)
});
model('dmDais',m=>{
 // Rosewood open-sided porch, stepped gilt brackets, narrow roof.
 for(let x of [-5,-2.5,2.5,5])for(let z of [-1.8,1.8]){
  m.box(x,0,z,.52,.33,.52,stone);m.box(x,.33,z,.31,4.02,.31,0xa93623,8);
  for(let i=0;i<3;i++)m.box(x,3.53+.27*i,z,.66+.46*i,.26,.67+.22*i,[gold,0x276e66,gold][i])
 }
 m.box(0,4.32,0,11.79,.31,4.94,0x842827);
 m.box(0,4.63,0,12.27,.15,5.71,0x286359);
 roof(m,4.76,13.24,7.7,2.65,0x24565b,true,.62)
});
function decorateDaming(){
 const oldSeed=seed;seed=46118;
 const x=1385;
 function emblem(a,y,z,r=1){
  add('dmLotus',a,y,z,r,r,r,0,0xffffff,-1,undefined,'mid',2*r)
 }
 function censer(a,z,r=1,y=.17){
  prop('dmCenser',a,z,0,r,0xffffff,'mid',y);
  pool(a,z,1.82*r,1.24*r,.78);
  for(let j=0;j<6;j++)add('cube',a+range(-.45,.45),y+range(2.93,4.3)*r,z+range(-.26,.26),.08,.086,.075,0,0xffc253,-3,undefined,'bush')
 }
 function silk(a,y,z,width,drop,color){
  // Folded valance with a deeper central scallop.
  for(let j=-6;j<=6;j++){
   let u=a+j*width/13,h=drop*(.47+.52*Math.cos(j*.242)),v=z+(j%2===0?.08:0);
   cube(u,y-h,v,width/13+.003,h,.13,j%2===0?color:0x972e22,0,'mid');
   cube(u,y-h,v+.08,width/13+.003,.12,.09,gold,0,'mid')
  }
  emblem(a,y-drop+.32,z+.23,drop*.46)
 }
 // The timberwork and terrace now carry their own reliefs and curtains.
 hangHanyuanLights();
 for(let s of [-1,1]){
  const a=x+s*100;
  // The parade carries its own woven standards.
  censer(x+10.54*s,-79,1.51);
  for(let j=0;j<3;j++){
   let u=x+s*(32+4*j),v=-53+j*7;
   prop('dmMoon',u,v,0,1.14,0xffffff,'mid');party(u,v+2,4,[8,12,16,20],2.8)
  }
  // The complaint drum and the red stone occupy opposite sides below the paired towers.
  if(s>0){
   prop('drum',a,-37,0,2.14,0xffffff,'mid');
   prop('standard',a-5,-37,0,1.25);
   party(a,-33,6,staff,3)
  }else{
   cube(a,0,-38,4,.53,2.5,stone);
   for(let j=0;j<6;j++)cube(a+Math.sin(j)*.13,.53+.71*j,-38,2.72-j*.24,.74,1.18,0xb05132);
   party(a,-34,4,staff)
  }
  for(let j=0;j<3;j++)lantern(a+s*(j-1)*5.2,13.86,-59.43,1.18)
 }
 // Xuanzheng: a formal paved court between two writing stations.
 plane(x,-157,95,25,0xaba08b,.089);
 for(let s of [-1,1]){
  const a=x+s*41;
  prop('dmDais',a,-165,0,1.11,0xffffff,'mid');
  for(let i of [-1,1]){
   prop('dmRostrum',a+i*3.06,-164);person(i<0?8:16,a+i*3.06,-165.79);
   lantern(a+i*4.3,2.68,-162.74,.88)
  }
  party(a,-159,5,[8,16,84],2.49);courtLife(a+s*3,-149,s>0?'library':'guard',s);
  for(let i=0;i<3;i++){
   const u=x+s*(10.16+6.78*i);
   silk(u,13.82,-171.07,6.1,2.48,0xe19740);
   if(i!==0)person(84,u,-170.26,2.18,4.26)
  }
  censer(x+s*10.67,-167,1.17);
  prop('dmRostrum',x+s*13.68,-162.72);
  person(16,x+s*13.7,-164.12);
  for(let j=0;j<7;j++){
   let u=x+s*(9.44+1.52*j);
   person(j<3?16:8,u,-157.41,2.03)
  }
 }
 // Zichen: pierced screens, flowering forecourt and warm silk awnings.
 plane(x,-219,79,21,0x849557,.089,'grass');
 plane(x,-220,14.5,22,0xd6b995,.119);
 for(let s of [-1,1]){
  let a=x+s*15;
  for(let j=0;j<2;j++){
   prop('screen',a+s*5*j,-229.46,0,1.16);
   lantern(a+s*5*j,2.53,-228.98,.92)
  }
  prop('dmMoon',a,-223.2,0,.92,0xffffff,'mid');
  courtLife(a+s*14,-224.1,s<0?'tea':'paint',s);
  party(a,-222.1,5,[4,12,20,28],2.6);
  censer(x+s*8,-225.49,.92);
  for(let j=0;j<4;j++){
   let u=x+s*(9.7+j*3.8);
   prop('gardenRock',u,-228.1,j*.81,.81);
   for(let k=0;k<8;k++)flora(u+range(-1.88,1.88),range(-228.6,-226.51),range(1.05,2.44),pick([98,99,102]))
  }
  for(let j=0;j<4;j++)grove(x+s*(24+j*4.96),-227+j*.6,8+j%2*1.93,j%2?8:15);
  rail(x+s*15.85,3.03,-230.62,15.3,0,brick);
  for(let j=-1;j<=1;j++){
   const u=x+s*(15+j*4.97);
   person(j?12:4,u,-231.81,2.03,4.12);
   lantern(u,6.36,-230.47,.88)
  }
 }
 // Linde: a shaded banquet terrace, two outer towers and a raised musicians' gallery.
 const l=1270;
 for(let s of [-1,1]){
  const a=l+29*s;
  for(let j=0;j<2;j++){
   const u=l+s*(8.63+j*8.6);
   silk(u,12.09,-305.42,7.58,2.12,0xdd7835);
   for(let t of [-1,1])cube(u+t*3.52,6.08,-305.16,.36,5.41,.19,0xc0312e,0,'mid')
  }
  cube(a,0,-363,16,6.6,17,0xbe9675);
  for(let y of [4.12,5.9,6.39])cube(a,y,-363,16.62,.23,17.68,stone);
  wingHall(s>0?'lindeEast':'lindeWest',a,-363,13,13,1.45,6.6);
  wingHall(s>0?'lindeSong':'lindeReed',a,-339,11,9,1.22,4);
  wingGallery('eveningGallery',a,-349,11,true,4);
  rail(a,4.01,-374,11.6);
  rail(l+s*20.88,4.02,-293.5,24.9,0,brick);
  for(let j=-1;j<=1;j++){
   const u=l+s*(14+4.7*j);
   prop('table',u,-300,0,1.12,0xffffff,'mid',4.06);
   prop('roundJar',u+s*1.1,-299.88,0,.52,0xffffff,'mid',4.05);
   person([8,16,0][j+1],u,-301.44,1.94,4.09);
   person(j===0?4:12,u,-297.75,1.97,4.09);
   lantern(u,10.04,-303.86,1.12)
  }
  for(let j=0;j<4;j++)lantern(l+s*(9+j*4.45),5.35,-293.2,1);
  prop(s>0?'chimes':'drum',l+s*24,-299,0,1,0xffffff,'mid',4.12);
  for(let j=-1;j<=1;j++)person(j?20:12,l+s*(23+j*1.7),-296,2,4.06);
  palaceBed(l+s*25,-286,11,8,s>0?4:1);
  courtLife(l+s*24,-277,s>0?'supply':'horse',s)
 }
 plane(l,-291,11,20,0x923221,.149);
 for(let j=0;j<10;j++){
  const h=4*(1-j/10);
  cube(l,h+.026,-292.68+j*.64,8.14,.045,.651,0xa22c23);
  for(let s of [-1,1])cube(l+3.77*s,h+.075,-292.68+j*.64,.13,.03,.651,gold)
 }
 plane(l,-300,10,12,0x9a352f,4.036);
 // The rear service terrace looks north over a low stone rail. Leave the
 // middle clear for attendants between the two raised side galleries.
 rail(l,4.05,-382.28,64,0,stone);
 for(let s of [-1,1]){
  let a=l+s*16;
  prop('dmRostrum',a,-376.5,PI,1.13,0xffffff,'mid',4.12);
  prop('roundJar',a+s*3,-376.38,0,.94,0xffffff,'mid',4.13);
  prop('dmMoon',a+s*4.26,-378.18,0,.97,0xffffff,'mid',4.1);
  person(s<0?4:12,a,-375.22,2.09,4.13);person(20,a+1.12,-378.17,1.94,4.13);
  lantern(a,5.61,-382.21,1.11);
  for(let j=0;j<3;j++){
   const u=l+s*(5+j*9.52);
   sprite(j%2?16:4,u,4.11,-380.13,1.42,2.13,'near',[13*s,0,.083,.37*j],0xffffff,9)
  }
  // The flanks of the great terrace and a sheltered turn at Xuanzheng.
  rail(x+s*32.5,8.41,-129.59,29.1,0,stone);
  prop('dmMoon',x+32*s,-127.33,0,.97,0xffffff,'mid',8.45);
  for(let j=0;j<4;j++)person(84,x+s*(29+j*2),-128.42,2.14,8.42);
  rail(x+s*33.83,3.04,-183,24.8,PI/2,stone);
  for(let j of [-1,1]){
   person(j<0?8:16,x+s*32.52,-183+7*j,2.09,3.06);
   lantern(x+s*33.83,4.56,-183+9.8*j,.84)
  }
 }
 plane(l,-377.84,6.56,8.36,0x96372b,4.12);
 westTile(l,-378,2.11,4.14);
 for(let j=0;j<4;j++)person([4,12,28,20][j],l+Math.cos(j*PI/2)*2.41,-299+Math.sin(j*PI/2)*2.41,2.25,4.08);
 // Taiye. A low landing gives the south bank a continuous route onto the island.
 const q=1416;
 plane(q,-296,6,18,0xd7aa84,.133);
 bridge(q,-319,34,PI/2);
 cube(q,0,-338,7,.62,5,timber);
 for(let j=0;j<5;j++){
  const v=-307-6.07*j;
  person([12,4,16,28,20][j],q+Math.cos(j*2)*1.07,v,1.95,.48+Math.cos((v+319)*.09)*1.7)
 }
 for(let s of [-1,1]){
  const u=q+s*15;
  cube(u,0,-303.8,24.3,.67,6.87,0x975132);
  // Project over the water so shoreline willows stay clear of the roof.
  cube(u,0,-311.3,14,.67,8.3,0x975132);
  rail(u,.67,-315.36,14,0,brick);
  for(let t of [-1,1]){
   rail(u+t*9.51,.67,-307.15,5,0,brick);
   rail(u+t*6.91,.67,-311.25,8.2,PI/2,brick)
  }
  for(let j=-2;j<=2;j++){
   lantern(u+j*2.77,2.1,-315.32,.79);
   person(pick([4,12,20,16]),u+j*2.35,-309.47,1.89,.73)
  }
  prop('dmDais',u,-311.42,s<0?PI:0,1.02,0xffffff,'mid',.7);
  prop(s<0?'zither':'table',u,-310.88,0,1,0xffffff,'mid',.7);
  for(let j=0;j<7;j++)grove(q+s*(29+4*j),-295-j*1.99,range(7.9,11.41),[8,14,15,10,8,9,15][j]);
  for(let j=0;j<24;j++){
   const a=q+s*range(5,25),v=range(-319,-316.3);
   flora(a,v,range(.6,1.48),pick([98,102,103]))
  }
  for(let j=0;j<5;j++){
   let a=q+s*(9+j*3),v=-317-j*3.9;
   prop('gardenRock',a,v,j*.4,.57)
  }
  palaceBed(q+s*8,-296,8,5,s===1?1:2)
 }
 seed=oldSeed
}
