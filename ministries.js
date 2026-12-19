'use strict';
// 宋敏求《长安志·唐皇城》承天门街两侧诸署。六段横街压为五排，横向择其代表，邻署有合院。
// 院内陈设与人物为叙事设计，不对应已发掘的单体遗构。各列从北至南，先西后东。
const ministryNames=[
 '中书外省','右武卫','司农寺','宗正寺','鸿胪寺',
 '四方馆','右骁卫','秘书省','司天监','鸿胪客馆',
 '右监门卫','将作监','大理寺','骅骝马坊','大社',
 '门下外省','左监门卫','尚书省','太仆寺','太常寺',
 '殿中省','东宫仆寺','都水监','少府监','礼部南院',
 '东宫内作坊','詹事府','军器监','左藏外库院','太庙'
];
// Ritual bronze on three feet. Turquoise patination and gold bosses.
model('ritualBronze',m=>{
 const B=(...args)=>m.box(...args), pat=0x386158;
 for(let i of [-1,1]){
  B(.61*i,.02,.49,.31,1,.33,pat);B(.7*i,1.98,0,.17,.65,.36,pat);
  B(.94*i,2.47,0,.6,.15,.36,0x988045);B(1.17*i,1.98,0,.15,.65,.36,pat)
 }
 B(0,0,-.51,.34,1,.34,pat);
 B(0,.78,0,1.93,.32,1.32,0x244839);
 B(0,1,0,2.32,.94,1.59,pat);
 for(let y of [1.1,1.69,1.94])B(0,y,0,2.4,.09,1.71,0xbf9554);
 for(let i=-3;i<=3;i++){
  B(i*.32,1.26,.81,.18,.22,.11,0x75a18a);
  B(i*.32,1.36,.9,.07,.07,.06,gold)
 }
 B(0,2.03,0,2,.01,1.4,0x2e3637)
});
// Measuring post and bronze scale.
model('shadowRule',m=>{
 m.box(0,0,0,1.62,.28,8,0xdac69f,9);
 m.box(0,.28,3.6,.25,4.6,.25,0x345953);
 m.box(0,4.85,3.6,1.82,.13,.18,gold);
 for(let i=0;i<32;i++)m.box(0,.28,3.4-.224*i,i%4?.6:1,.028,.06,walnut)
});
model('armsRest',m=>{
 for(let a of [-1,1]){
  m.box(2.12*a,0,0,.22,2.08,.26,walnut,8);
  m.box(2.12*a,0,0,.42,.25,1.36,walnut,8)
 }
 for(let y of [.3,1.76])m.box(0,y,0,4.52,.21,.26,0x953321);
 for(let j=-3;j<=3;j++){
  let u=j*.55;
  m.box(u,.22,.16,.107,3.31,.12,timber);
  m.box(u,3.22,.16,.17,.22,.18,0xd26532);
  for(let l=0;l<4;l++)m.box(u,3.44+l*.14,.16,.32-.074*l,.144,.1,0xc6c9cc)
 }
});
// Visiting envoys' textile canopy with stepped valance, gilt poles and overlapping woven bands.
model('envoyTent',m=>{
 for(let t of [-1,1])for(let s of [-1,1]){
  m.box(3*t,0,1.86*s,.16,3.93,.16,walnut,8);
  m.box(3*t,3.84,1.86*s,.26,.48,.26,gold);
 }
 for(let s of [-1,1])for(let j=-5;j<=5;j++){
  const x=.61*j,u=x-.31,v=x+.31;
  let c=j%3?0xb34029:0xf1b051;
  m.quad([u,3.62,s*2.18],[v,3.62,s*2.18],[v,4.83,0],[u,4.83,0],c,11,4,8,[0,.92,s*.41]);
  m.box(x,3.15,2.18*s,.61,.48,.08,c,11);
  m.box(x,3.16,2.18*s,.61,.08,.11,gold)
 }
 m.box(0,4.77,0,7,.16,.15,timber)
});
// Four different guard precincts. These props interpret the activities, not excavated objects.
model('saddleStand',m=>{
 for(let s of [-1,1]){
  m.box(.85*s,.02,0,.23,1.24,.23,0x622b20,8);
  m.box(.85*s,0,0,.35,.19,1.24,walnut,8)
 }
 m.box(0,1.12,0,2.36,.22,.33,0x8f4929,8);
 for(let s of [-1,1]){
  m.box(0,.69,.47*s,1.73,.78,.12,0x166065);
  for(let h of [.74,1.24])m.box(0,h,.47*s,1.76,.075,.145,0xe8b557);
  for(let i=-1;i<=1;i++)m.box(i*.49,1,.5*s,.17,.17,.14,0xe99645);
  m.box(.18,.41,.6*s,.065,1.13,.071,walnut);
  for(let side of [-1,1])m.box(.18+side*.13,.33,.6*s,.046,.26,.064,gold);
  m.box(.18,.306,.6*s,.31,.062,.08,gold);
  m.box(s*.57,1.48,0,.26,.42,.89,0x9c3522);
  m.box(s*.57,1.89,0,.31,.066,.99,gold)
 }
 m.box(0,1.37,0,1.67,.22,1.04,0x9f3428)
});
model('watchClepsydra',m=>{
 // Bronze vessels on descending red lacquer benches, feeding the graduated float.
 const jade=0x2f6562,brass=0xe2ad55;
 m.box(0,0,0,5.9,.24,2.56,0xa99c84,9);
 for(let i=0;i<3;i++){
  const x=-1.85+i*1.85,y=3.08-i*1.33;
  for(let s of [-1,1])for(let t of [-1,1])m.box(x+s*.59,.23,.61*t,.22,y-.22,.23,0x983324,8);
  m.box(x,y,0,1.74,.21,1.76,0x60281e);
  m.box(x,y+.18,0,1.78,.068,1.8,brass);
  m.box(x,y+.26,0,1.13,.99,1.13,jade);
  m.box(x,y+.51,0,1.33,.63,1.33,0x3e8172);
  for(const v of [.42,.71,1.21])m.box(x,y+v,0,1.43,.09,1.43,brass);
  m.box(x,y+1.26,0,1.18,.05,1.18,0x388798,2);
  if(i<2){
   m.box(x+.99,y+.59,0,1.08,.147,.15,brass);
   m.box(x+1.47,y-.009,0,.061,.6,.065,0x99e4db)
  }
 }
 m.box(1.89,1.7,0,.18,2.08,.17,0xfad18b);
 for(let i=0;i<10;i++)m.box(1.89,1.86+i*.17,0,.19,.049,.191,walnut);
 m.box(1.89,3.78,0,.38,.31,.4,0xb52c1c)
});
model('tallyBooth',m=>{
 // Open checking shelter with a rack for inscribed wooden passes.
 m.box(0,0,0,6.78,.18,2.83,0x997d62,9);
 for(let s of [-1,1])for(let t of [-1,1]){
  m.box(2.71*s,.12,1.03*t,.28,3.63,.28,0x8f2d20,8);
  m.box(2.71*s,.13,1.03*t,.51,.31,.52,0x586067,9);
  m.box(2.71*s,3.39,1.03*t,.63,.15,.58,gold)
 }
 m.box(0,3.6,0,6.67,.24,3.18,0x204c4a);
 for(let j=0;j<6;j++)m.box(0,3.82+.15*j,0,6.75-j*.18,.16,3.39-j*.51,0x365b5b);
 m.box(0,4.72,0,6.26,.18,.2,gold);
 for(let s of [-1,1]){
  m.box(0,3.34,1.45*s,6.52,.4,.13,0x8f281c);
  m.box(0,3.29,1.45*s,6.56,.086,.16,gold);
  m.box(2.17*s,1.48,0,.19,1.11,1.61,0x6c251b);
  m.box(2.17*s,2.58,0,.23,.08,1.63,gold)
 }
 m.box(0,.18,0,4.43,1.06,1.15,0x672819,8);
 m.box(0,1.24,0,4.7,.21,1.42,0xaa5d35,8);
 for(let j=-5;j<=5;j++){
  m.box(j*.36,1.48,0,.264,.76,.155,j%2?0xd79a56:0xffdb8d);
  for(let s of [-1,1])for(let a=0;a<3;a++)m.box(j*.36,1.79+a*.132,.079*s,.126,.065,.025,walnut)
 }
 m.box(0,1.44,0,4.12,.21,.52,0x444538)
});
model('proofRack',m=>{
 for(let s of [-1,1]){
  m.box(2.98*s,0,0,.27,2.61,.27,walnut,8);
  m.box(2.98*s,0,0,.38,.22,1.82,0x733329)
 }
 m.box(0,1.52,0,6.29,.17,.27,0x902b1c);
 for(let j=-1;j<=1;j++){
  const x=j*1.83;
  m.box(x,0,0,.126,3.67,.13,walnut);
  m.box(x,3.42,0,.28,.39,.29,0xc83217);
  for(let t=0;t<4;t++)m.box(x,3.81+t*.22,0,.39-t*.099,.221,.12,0xb1c1be);
  for(const side of [-1,1]){
   for(let t=-2;t<=2;t++){
    let w=1.61-Math.max(0,Math.abs(t)-1)*.57;
    m.box(x,1.26+t*.43,.26*side,w,.43,.19,gold);
    m.box(x,1.29+t*.43,.39*side,w-.18,.379,.092,j?0x335560:0x941e16)
   }
   for(let t=-1;t<=1;t++)m.box(x,1.35+t*.23,.46*side,.91-.44*Math.abs(t),.23,.09,gold);
   m.box(x,1.29,.55*side,.33,.33,.19,0x522f22)
  }
 }
});
function ministryCourt(id,x,z){
 const saved=seed;
 seed=7921+id*394777;
 const turn=PI/2;
 let drawing=0;
 function hallAt(kind,u,v,w,d,step=0,r=0){
  if(step)terrace(x+u,z+v,w+2.6,d+2.9,step);
  placeBureau(id,drawing++,kind,x+u,z+v,w,d,step,r)
 }
 function houseAt(kind,u,v,w,d,r=0){placeBureau(id,drawing++,kind,x+u,z+v,w,d,0,r)}
 function object(kind,u,v,size=1,r=0,h=.14){prop(kind,x+u,z+v,r,size,0xffffff,'mid',h)}
 function sceneAt(kind,u,v,s=1){courtLife(x+u,z+v,kind,s)}
 function group(u,v,n=5,cast=staff,r=2.5){party(x+u,z+v,n,cast,r)}
 function patch(u,v,w,d,c,y=.091){plane(x+u,z+v,w,d,c,y)}
 function trees(...pts){
  for(let [u,v,k,h=8] of pts){
   planter(x+u,z+v,5,4,k===14?99:98);
   grove(x+u,z+v,h,k)
  }
 }
 function poolAt(u,v,w,d){
  pond(x+u,z+v,w,d,true);
  for(let j of [-1,1]){
   let a=x+u+j*w*.48,b=z+v+j*d*.21;
   prop('gardenRock',a,b,0,1.25);
   for(let k=0;k<5;k++)flora(a+j*.7,b+.72*k,1.22,k%2?99:103)
  }
 }
 function arrayAt(u,v,n,who=84,step=1.84){
  for(let j=0;j<n;j++)person(who,x+u+(j-(n-1)/2)*step,z+v,who===32?2.73:2.11)
 }
 function lamps(...pts){for(let [u,v] of pts)lamp(x+u,z+v)}
 function footway(u,v,w,d,c=0xd9c19c){patch(u,v,w,d,c,.111)}
 function runner(width,l,v){
  patch(0,v,width,l,0x9c3025,.124);
  for(let t of [-1,1]){
   patch(t*(width/2-.24),v,.18,l,0xeab35d,.126);
   for(let n=0;n<l;n+=2)patch(t*(width/2-.54),v+n-l/2+.52,.36,.32,0xffd887,.129)
  }
 }
 // Designed sight lines towards the north. The southern entry and the east-west cross path are kept open.
 const grass=[0,7,8,9,14,20,22,26].includes(id);
 plane(x,z,63,45,grass?0x869657:[1,2,6,11,13,18,21,27].includes(id)?0xd4b282:0xb6a48d,.079,grass?'grass':'floor');
 footway(0,10,grass?5.8:7,26,grass?0xe3c7a2:0xccb699);
 patch(0,0,64,5,0xcebd9f,.101);
 switch(id){
 case 0: // 中书外省，隔池校敕
  hallAt('archive',-6,-12,25,10,.93);
  hallAt('veranda',22,-6,17,6,0,-turn);
  houseAt('scribe',-21,11,13,7);poolAt(17,11,17,11);
  sceneAt('library',-10,6);object('screen',8,-4);
  group(10,-4);trees([-25,-9,9,11],[26,15,14],[12,17,8]);break;
 case 1: // 右武卫，陈兵试鼓
  hallAt('gatehouse',0,-13,27,9);
  houseAt('watch',-23,-11,9,10,0);
  houseAt('stable',21,-10,15,8,-turn);
  for(let u of [-13,13]){object('armsRest',u,13,1.2);object('drum',u,-5,1.4);arrayAt(u,5,7);arrayAt(u,8,7)}
  sceneAt('guard',23,12);trees([-26,11,10]);break;
 case 2: // 司农寺，移粟量斗
  houseAt('granary',-15,-12,22,11,0);houseAt('granary',11,-12,19,9);
  houseAt('gallery',25,10,14,6,-turn);houseAt('scribe',-19,13,15,8);
  for(let j=0;j<7;j++)object('sheaf',10+j*1.5,6+(j%2)*2,1.32);
  object('vat',10,11);object('vat',13,11,.81);group(16,12,6,[88,16]);
  sceneAt('supply',-13,-3);trees([26,-14,8],[-26,5,10]);break;
 case 3: // 宗正寺，展谱与封藏
  hallAt('westhall',7,-12,19,10,1.3);
  houseAt('library',-17,-10,16,9);
  hallAt('walk',25,2,27,4,0,-turn);sceneAt('paint',11,8);
  object('stele',-17,5);object('stele',-20,5,.76);
  group(-16,8);trees([-24,8,14],[-12,14,9],[19,15,9]);break;
 case 4: // 鸿胪寺，迎宾彩幄
  hallAt('court',0,-11,29,12,1.47);
  for(let s of [-1,1]){
   hallAt('veranda',s*24,-7,17,6,0,-s*turn);
   object('standard',s*6,4,1.12);object('envoyTent',s*16,10,1.23);
   object(s>0?'silks':'goods',s*16,10);group(s*16,11,7,[8,20,28,16],3.12);
   arrayAt(s*9,16,4,8);torch(x+4*s,z+12)
  }
  runner(6,20,10);trees([-26,13,8],[25,12,9]);break;
 case 5: // 四方馆，递表
  hallAt('pavilion',-15,-10,15,11,.84);
  hallAt('longhouse',10,-13,25,8);
  object('envoyTent',-13,8);object('table',-13,8);group(-13,9);
  houseAt('lodge',20,12,15,8);sceneAt('horse',9,6);
  trees([-24,7,8],[-20,15,8],[26,-7,10]);break;
 case 6: // 右骁卫，圉人候骑
  hallAt('wing',-21,-10,11,10);
  houseAt('stable',6,-12,25,9,0);
  object('well',24,-6);arrayAt(6,-5,5,32,3.7);
  for(let j=0;j<4;j++)object('bambooFence',12+j*4,13);
  arrayAt(18,10,5);
  object('saddleStand',-14,5,1.12);object('saddleStand',-18,7,.9,.37);
  person(76,x-15,z+9,3.06);person(84,x-13,z+9);person(88,x-16,z+6);
  trees([-24,12,10],[-17,15,14],[26,8,8]);break;
 case 7: // 秘书省，散帙与曝书
  hallAt('archive',8,-12,23,9);
  houseAt('library',-18,-11,17,8);
  hallAt('walk',-24,8,16,4,0,turn);footway(-14,9,13,14);
  for(let j=0;j<3;j++){
   object('case',-17+4*j,5,.82);object('table',-17+4*j,10);
   person(16,x-17+4*j,z+11)
  }
  sceneAt('tea',13,8);object('weiqi',17,11);
  trees([24,-5,14],[23,9,14],[18,16,9],[-8,17,8]);break;
 case 8: // 司天监，浑仪测候与圭表
  terrace(x-12,z-10,19,15,2.84);
  object('sphere',-12,-10,1.96,0,2.87);
  for(let s of [-1,1])rail(x-12+s*9,2.9,z-10,14,turn);
  hallAt('pavilion',13,-11,14,10,1.07);
  footway(-12,7,8,18);object('shadowRule',-12,8,1.3);
  group(-17,6,4,[8,16]);sceneAt('library',15,9);
  trees([-26,8,10],[24,-7,14],[22,13,10]);break;
 case 9: // 鸿胪客馆，花岸置宴
  houseAt('lodge',-17,-11,17,9,0);
  hallAt('lotus',5,-12,15,10);
  houseAt('stable',24,-10,14,8,-turn);
  poolAt(-15,10,21,12);
  bridge(x-15,z+10,22);
  footway(16,10,18,11);sceneAt('banquet',16,10);group(16,13,7,[0,4,20,28],3.75);
  object('zither',23,7);trees([-27,4,14],[-11,17,8],[25,14,9],[12,-5,14]);break;
 case 10: // 右监门卫，候漏点名
  hallAt('gateTower',-4,-11,23,9);
  houseAt('watch',21,-11,10,10);
  object('watchClepsydra',-14,5);object('table',-18,8);lamps([-18,4],[-10,6]);
  person(16,x-18,z+7);arrayAt(-14,9,4);person(8,x-16,z+6.89);
  object('banner',10,-4);object('table',12,5);arrayAt(14,8,6);group(11,5,3);
  object('drum',20,6);trees([26,9,10],[-25,-11,14],[-25,15,10]);break;
 case 11: // 将作监，木场放样
  houseAt('gallery',-9,-12,32,8,0);
  houseAt('kiln',20,-10,13,10);houseAt('watch',-23,10,8,8);
  for(let j=0;j<5;j++){
   cube(x+15,.18,z+8+j,14-j*.78,.72,.91,0x975531);
   cube(x+15,.92,z+8+j,.41,.05,.91,0x543122)
  }
  object('rack',-14,6);object('table',-10,6);group(-12,8,6,[88]);
  group(15,5,6,[88,16]);trees([-8,16,8],[25,6,14]);break;
 case 12: // 大理寺，听断
  hallAt('templehall',0,-11,27,10,1.47);
  houseAt('courtly',-23,-9,12,8,turn);
  hallAt('walk',24,0,31,4,0,-turn);
  object('drum',-17,8,1.56);object('stele',16,6);
  for(let u of [-9,9]){arrayAt(u,4,4);arrayAt(u,7,4,16)}
  trees([-24,11,14],[16,14,10]);break;
 case 13: // 骅骝马坊，牵马饮水
  houseAt('stable',-14,-10,22,12,0);
  houseAt('lodge',13,-13,15,7);
  houseAt('stable',25,6,19,7,-turn);
  object('well',-22,9);arrayAt(-13,6,4,32,3.9);
  sceneAt('horse',12,12);
  for(let u of [-18,-14,-10])object('bambooFence',u,12);
  trees([-24,16,8],[10,-5,14],[24,-13,9]);break;
 case 14: // 大社，五色土坛
  terrace(x,z-10,20,14,1.66);
  for(let [u,v,w,d,c] of [[0,-10,17,11,0xdba34b],[0,-14,17,3,0x524a47],[0,-6,17,3,0xb64b32],[-6,-10,5,5,0xe4d8bc],[6,-10,5,5,0x608272]])
   patch(u,v,w,d,c,1.71);
  object('ritualBronze',0,-10,1.68,0,1.77);
  hallAt('veranda',-23,-9,15,6,0,turn);
  object('stele',20,-8,1.25);
  for(let s of [-1,1]){footway(13*s,9,15,6);arrayAt(13*s,9,6,8);object('incense',6*s,4)}
  trees([23,-12,10,12],[24,12,14],[-23,11,10],[-16,15,10]);break;
 case 15: // 门下外省，封驳
  hallAt('court',5,-12,24,10,.82);
  houseAt('library',-19,-10,13,10,turn);
  hallAt('gardenhall',17,11,13,7);
  sceneAt('library',-15,7);sceneAt('paint',17,10);
  trees([-23,9,9],[-13,15,14],[24,-5,8]);break;
 case 16: // 左监门卫，验符
  hallAt('longhouse',-8,-12,27,9);
  hallAt('wing',16,-11,12,8,.87);
  for(let j=0;j<3;j++){object('table',-16+4*j,6);person(16,x-16+j*4,z+5)}
  arrayAt(-12,9,8,8);object('standard',-20,8);
  object('tallyBooth',13,10);person(16,x+13,z+8);
  person(84,x+9,z+10);person(84,x+17,z+10);arrayAt(13,12,3,8);lamps([17,8]);trees([-26,-7,14],[25,11,8],[25,-5,10]);break;
 case 17: // 尚书省，两廊六席
  hallAt('templehall',0,-11,33,12,1.35);
  for(let s of [-1,1]){
   hallAt('walk',25*s,0,36,4,0,-turn*s);
   for(let j=0;j<3;j++){
    let v=3+j*5;object('table',s*14,v,1,turn);person(16,x+s*16,z+v);person(8,x+s*12,z+v)
   }
   object('standard',s*7,-2,1.27);torch(x+s*6,z+9);
   arrayAt(10*s,17,5,8);trees([19*s,6,8],[20*s,14,9])
  }
  runner(8,21,10);break;
 case 18: // 太仆寺，调车整驾
  houseAt('stable',-18,-12,15,9);hallAt('veranda',9,-11,23,9);
  arrayAt(-17,-5,3,32,4);object('rack',-23,7);sceneAt('horse',11,14);
  coach(x,z+7,36,0,64,.42,2.11);group(20,5,6,[84,88]);
  trees([-18,14,14],[25,14,8],[26,-7,9]);break;
 case 19: // 太常寺，登歌排演
  hallAt('longhouse',-3,-11,31,11,1.23);
  houseAt('belfry',22,-10,9,9,0);
  for(let s of [-1,1]){
   patch(s*13,7,14,9,0x983531,.122);
   sceneAt(s===1?'chimes':'banquet',13*s,6,s);
   object(s===1?'drum':'zither',18*s,10,1.3);
   arrayAt(s*12,14,6,4);object('standard',6*s,9,1.18);
   trees([24*s,10,9,10],[19*s,16,14])
  }
  object('chimes',-13,10,.83);trees([-26,-9,8]);break;
 case 20: // 殿中省，柳荫奉茶
  hallAt('lotus',-12,-11,17,11,1.05);
  houseAt('villa',15,-10,16,11);
  poolAt(16,9,17,11);sceneAt('tea',-11,9);
  object('trellis',-18,9);object('table',-18,9);group(-18,11);
  trees([24,5,14],[10,16,9],[-24,8,14],[-18,16,8]);break;
 case 21: // 东宫仆寺，检视马具
  houseAt('stable',-23,-6,16,8,turn);
  houseAt('watch',-20,11,9,8);hallAt('westhall',7,-12,17,10);
  object('well',23,-9);object('rack',20,6);group(20,8,5,[88,84]);
  arrayAt(10,6,3,32,3);arrayAt(10,9,3,88,3);sceneAt('horse',-10,10);
  trees([24,14,10],[-11,-9,9]);break;
 case 22: // 都水监，水渠、跨桥和岸边木尺
  hallAt('gardenhall',-15,-12,17,9);
  houseAt('scribe',12,-13,15,7);sceneAt('paint',-15,-7);
  plane(x+15,z+6,9,28,blue,.118,'water');
  for(let u of [10,20]){cube(x+u,.1,z+6,.67,.39,28,stone);lamps([u,-5],[u,16])}
  bridge(x+15,z,13);object('trellis',-16,7);object('table',-16,7);
  group(-15,9);group(25,5,4,[88]);
  for(let i=0;i<12;i++)cube(x+11,.12+i*.22,z+6,.31,.22,.31,i%2?brick:ivory);
  trees([-24,10,8],[-11,14,14],[7,12,14],[25,13,14],[25,-7,9]);break;
 case 23: // 少府监，织绫
  houseAt('weave',-14,-11,21,10,0);houseAt('library',12,-11,19,9);
  houseAt('gallery',25,8,16,6,-turn);
  for(let u of [-16,-10,12]){
   object('loom',u,6,1.16);object('silks',u,11);person(4,x+u,z+8)
  }
  object('linen',17,7);object('vat',18,11);group(18,12,4,[4,88]);
  trees([-25,7,9],[24,-10,8],[-18,15,14]);break;
 case 24: // 礼部南院，杏花看榜
  hallAt('pavilion',-12,-11,17,9);
  hallAt('veranda',12,-12,19,7);houseAt('gazebo',21,11,10,8);
  object('screen',-14,4,1.27);object('screen',-9,4);
  group(-12,9,11,[0,8,16,20],4);sceneAt('library',10,6);
  trees([-25,-6,9],[-23,9,8],[-17,15,9],[24,-4,9],[13,16,8]);break;
 case 25: // 东宫内作坊，作器
  houseAt('kiln',-16,-10,14,12,0);houseAt('gallery',10,-10,23,9);
  sceneAt('supply',10,6);object('rack',-16,8);object('vat',-10,9);
  for(let u=0;u<6;u++)object('roundJar',18+u*1.51,9+u%2,.83);
  group(-15,10,6,[88]);trees([-24,13,8],[24,-11,10],[11,16,14]);break;
 case 26: // 詹事府，讲读
  hallAt('archive',-13,-12,18,9);
  hallAt('gardenhall',11,-8,14,9,.9);
  houseAt('scribe',-21,11,13,7);
  footway(12,8,14,11);object('screen',12,4);
  object('table',12,6);arrayAt(12,9,5,8);arrayAt(12,12,5,16);
  sceneAt('library',-11,-4);trees([-26,-5,14],[-11,14,9],[24,9,8],[24,-8,14]);break;
 case 27: // 军器监，校验长兵
  houseAt('kiln',17,-11,14,9);
  houseAt('granary',-10,-11,23,11,0);
  for(let j of [-1,0,1]){object('armsRest',-14+5*j,6);person(88,x-14+5*j,z+8)}
  object('proofRack',14,6);person(88,x+10,z+7);person(84,x+11,z+8);
  object('armsRest',19,9,.97,.62);person(88,x+16,z+9);object('vat',23,11);group(-10,12,5,[84,88]);
  trees([-26,10,10],[24,-4,8],[16,16,14]);break;
 case 28: // 左藏外库院，点收缗帛
  hallAt('archive',1,-11,20,10,1.3);
  houseAt('granary',-22,-7,15,8,turn);
  houseAt('granary',23,-6,15,8,-turn);
  object('silks',10,6);object('goods',15,6);object('goods',20,6);group(15,10,6,[88,16]);
  sceneAt('library',-12,7);object('standard',-19,7);
  trees([-25,12,10],[24,13,14]);break;
 case 29: // 太庙，献器陈列
  hallAt('templehall',0,-11,36,12,1.68);
  runner(7,19,10);
  for(let s of [-1,1]){
   hallAt('walk',26*s,0,34,4.2,0,-turn*s);
   for(let j of [0,1,2]){
    let u=s*(8+5*j);object('ritualBronze',u,5,1.38-.16*j);
    arrayAt(u,9,2,8)
   }
   object('incense',s*6,13,1.24);object('standard',s*21,5,1.29);
   trees([21*s,-4,10,10],[19*s,14,10,11],[13*s,16,14]);torch(x+s*6,z+4)
  }
  break;
 }
 // Foreground compositions along the processional approach. Keep x ± 3 passable.
 function fringe(u,v,length,kind){
  planter(x+u,z+v,length,3.2,kind);
  for(let t of [-1,1]){
   cube(x+u,.09,z+v+t*1.57,length+.2,.22,.19,stone);
   cube(x+u+t*length*.5,.09,z+v,.22,.22,3.25,stone)
  }
 }
 switch(id){
  case 0: fringe(-10,12,6,98);object('gardenRock',7,14);group(-7,4,3);break;
  case 1: object('standard',-6,10);object('standard',6,10);
   footway(-13,6,15,6,0xb19572);footway(13,6,15,6,0xb19572);break;
  case 2: object('envoyTent',-11,9,.84);object('goods',-11,9);
   group(-10,11,4,[16,88]);trees([21,15,9]);break;
  case 3: fringe(-12,6,6,99);object('screen',-8,-4);group(-7,-3,4);lamps([6,8]);break;
  case 4: fringe(-20,-4,6,99);fringe(20,-4,6,99);break;
  case 5: trees([-7,14,14]);object('silks',-9,5);arrayAt(8,13,3,16);break;
  case 6: footway(0,12,25,4);trees([-9,8,9],[11,16,14]);
   object('sheaf',10,6);object('sheaf',12,6);group(11,7,4,[88]);break;
  case 7: fringe(12,15,10,98);object('stele',7,6);break;
  case 8: object('gardenRock',8,11);fringe(12,14,9,102);group(-7,-3,3);break;
  case 9: object('envoyTent',16,9,1.48);lamps([-6,6],[-5,14],[23,5]);break;
  case 10: trees([11,14,9],[-8,13,8]);object('banner',-6,-4);
   footway(13,6,12,8,0xcbb69c);break;
  case 11: object('trellis',-14,6);group(6,12,4,[88,8]);fringe(18,16,13,102);break;
  case 12: fringe(-12,14,12,98);fringe(12,14,12,98);object('standard',6,-3);break;
  case 13: object('sheaf',-9,14);group(9,-5,6,[84,88]);object('rack',12,5);break;
  case 14: fringe(-12,15,11,99);fringe(12,15,11,99);lamps([-10,5],[10,5]);break;
  case 15: fringe(-12,14,13,99);object('gardenRock',7,8);lamps([6,6],[-6,8]);break;
  case 16: trees([-16,15,8],[8,-5,14]);object('armsRest',12,5);fringe(14,16,11,102);break;
  case 17: lamps([-6,4],[6,4]);break;
  case 18: object('sheaf',-10,11);object('vat',-8,11);group(-9,13,4,[88]);break;
  case 19: torch(x-6,z+4);torch(x+6,z+4);runner(5,14,8);break;
  case 20: group(7,7,4,[4,16]);lamps([-8,5],[7,4]);fringe(-12,15,8,98);break;
  case 21: trees([-10,15,8],[18,13,14]);object('banner',9,-4);object('vat',-7,5);break;
  case 22: object('shadowRule',-8,9,.81);group(-11,5,4,[88,16]);break;
  case 23: fringe(12,16,14,99);object('trellis',-15,6);lamps([6,5],[-6,5]);break;
  case 24: fringe(8,13,6,98);object('gardenRock',-8,16);group(9,-5,4,[16]);break;
  case 25: trees([6,14,9],[-19,14,14]);object('envoyTent',-12,9);
   object('table',-11,7);object('roundJar',-9,8);break;
  case 26: fringe(11,16,11,98);object('weiqi',-9,6);group(-10,6,5);break;
  case 27: object('standard',-6,10);object('standard',6,10);
   trees([-18,14,10]);group(8,-5,4,[84,88]);break;
  case 28: object('envoyTent',14,6,1.27);fringe(15,15,11,102);group(-16,13,4,[88]);break;
  case 29: lamps([-11,14],[11,14]);break;
 }
 lamps([-6,18],[6,18]);
 if(![14,17,19,29].includes(id))crowd(x,z,53,0,id===22?10:16,1.22);
 crowd(x,z+30,80,0,30,2.03);
 coach(x,z+30,80,0,[2,11,23,25,27,28].includes(id)?68:76);
 crowd(x+(id<15?-41:41),z,0,62,23,1.85);
 bureauBoundaries(id,x,z);
 seed=saved
}
// The dimensions here follow each compound. Shape, cap, flank and escort are selected per office.
// Pitch family, front width, depth, eave, ridge rise, tile, bearing wall, west and east accessories.
const ministryPortals=[
 ['hip',13,5,5,2.8,0x335263,0x996032,'book','bloom'],
 ['tower',15,6,5.8,3.6,0x41495a,0x9c2b1a,'arms','drum'],
 ['gable',12,5,4.2,2.8,0x586052,0x83442b,'grain','shed'],
 ['swept',14,6,5,3.3,0x404054,0xad361f,'stele','pine'],
 ['double',17,5.5,5.4,3.1,0x24535f,0xa73326,'silk','drum'],
 ['swept',12,5,4.5,2.1,0x284757,0x95372d,'shade','silk'],
 ['gable',16,6,5.4,3.7,0x3e4757,0x733f2f,'watch','horse'],
 ['hip',11,5,4.5,2.2,0x354a5b,0x863331,'pine','book'],
 ['tower',12,5.5,4.8,3.1,0x36415c,0x813f36,'stele','bloom'],
 ['double',13,5,4.9,2.7,0x265654,0x963935,'bloom','shade'],
 ['tower',14,5,5.5,2.5,0x394552,0xad492f,'watch','arms'],
 ['gable',11,4,4.4,3.2,0x644e47,0x813e25,'shed','pine'],
 ['hip',15,6,6,3.4,0x35414f,0x7e2723,'drum','stele'],
 ['swept',11,4,4,2.4,0x475853,0x874b2e,'horse','grain'],
 ['hip',12,5,5.3,3.5,0x455249,0x8b3922,'pine','pine'],
 ['swept',14,5,4.9,3.3,0x355665,0xa0311b,'bloom','book'],
 ['double',14,6,5.1,3.4,0x334853,0xb33a29,'arms','watch'],
 ['tower',18,6,6,4.1,0x2a505d,0x9e2918,'guard','guard'],
 ['gable',14,5.3,5,2.2,0x63564c,0x8d4923,'horse','shade'],
 ['double',16,5,5.2,3.4,0x2b5451,0xb7351d,'drum','bells'],
 ['hip',12,5,4.6,2.4,0x22595b,0x9d361f,'shade','bloom'],
 ['gable',13,4,4.5,2.8,0x37434a,0x813a30,'shed','horse'],
 ['swept',13,5,4.8,2.4,0x2c4c56,0x8e4728,'pine','shade'],
 ['gable',10,4,4.1,2.7,0x414a52,0x7b4322,'silk','shed'],
 ['double',12,5,4.5,3.3,0x355068,0x9e4228,'bloom','bloom'],
 ['hip',11,4,4.1,2.3,0x58554f,0x9c5134,'shed','stele'],
 ['swept',15,5.5,5.1,3.3,0x36596b,0xa13126,'book','pine'],
 ['gable',14,5,5.3,3,0x473e48,0x76452d,'arms','shed'],
 ['tower',13,5,4.7,2.9,0x48505a,0x812e29,'guard','watch'],
 ['double',18,6,6,4.2,0x374354,0xad321c,'bronze','bronze']
];
// Cut the gilded characters into quad strips once at startup. No dependent texture or network font.
function ministryPanel(m,id,y,z){
 const c=document.createElement('canvas'),text=ministryNames[id];
 const width=c.width=text.length*24,height=c.height=24;
 const g=c.getContext('2d');
 g.font='bold 23px KaiTi,STKaiti,SimSun,serif';g.textBaseline='middle';g.textAlign='center';
 for(let i=0;i<text.length;i++)g.fillText(text[i],width-12-24*i,12);
 const mask=g.getImageData(0,0,width,height).data;
 const b=1.24/height,half=width*b*.5;
 m.box(0,y-.82,z,2*half+.58,1.64,.17,0xe4ac55);
 m.box(0,y-.75,z+.1,2*half+.43,1.5,.08,0x1a3638);
 for(let j=0;j<height;j++)for(let i=0;i<width;i++){
  const filled=k=>k<width&&mask[(j*width+k)*4+3]>104;
  if(!filled(i))continue;
  let x=i;while(filled(i+1))i++;
  let a=x*b-half,h=y+(.5*height-j)*b,f=z+.151,r=(i+1)*b-half;
  m.quad([a,h-b,f],[r,h-b,f],[r,h,f],[a,h,f],0xffe492,4)
 }
}
function carveMinistryGate(m,id,low){
 const [style,w,d,h,rise,slates,wood]=ministryPortals[id];
 const B=(...a)=>m.box(...a);
 const angle=style==='swept'?.12:.63;
 for(let t of [-1,1]){
  const z=t*d/2;
  B(0,h-1,z,w+.5,1,.41,wood,8);
  for(let s of [-1,1])for(let u of [2.9,w/2]){
   B(s*u,0,z,.48,h,.48,wood,8);
   if(low)continue;
   B(s*u,.02,z,.78,.35,.78,stone,9);
   B(s*u,.36,z,.56,.13,.56,gold);
   for(let k=0;k<3;k++){
    B(s*u,h-1.33+.34*k,z+t*k*.24,.86+k*.42,.25,.8+k*.33,k===1?pine:wood);
    B(s*u,h-1.08+.34*k,z+t*k*.24,.48+k*.49,.09,1+k*.33,k===2?gold:ivory)
   }
  }
  if(low)continue;
  B(0,h-.32,z+t*.73,w+2,.19,.69,pine);
  B(0,h-.14,z+t*.89,w+2,.12,.76,gold);
  for(let s of [-1,1]){
   const a=(2.9+w*.5)/2;
   B(a*s,h-1.41,z+t*.18,w/2-3,.49,.16,pine);
   B(a*s,h-1.36,z+t*.27,w/2-3,.06,.1,ivory);
   B(a*s,h-1.37,z+t*.34,.37,.34,.08,gold)
  }
 }
 for(let s of [-1,1]){
  const v=(w*.5+3.04)*.5;
  B(v*s,0,0,w*.5-3.16,h-.5,.43,wood,8);
  B(w*s*.5,h-1,0,.48,.9,d+.72,wood,8);
  if(!low){
   for(let j=0;j<4;j++)B(v*s,.38+.62*j,.25,w*.5-3.08,.17,.17,0x6b2719);
   B(v*s,2.69,.25,w*.5-3.28,h-3.23,.16,0xeda154,6)
  }
 }
 let y=h;
 if(style==='tower'||style==='double'){
  roof(m,h,w+3.84,d+4,rise*.51,slates,true,.67,low);
  const tall=style==='tower',hh=tall?3.48:1.69;
  B(0,h+.52,0,w*.8,hh,d*.85,wood,8);
  if(!low)for(let s of [-1,1]){
   for(let j=-2;j<=2;j++)B(j*w*.15,h+1.13,s*d*.43,w*.117,hh-.89,.1,0xe0a55a,6);
   if(tall)railing(m,h+1.18,s*(d*.5+.71),w*.94,wood)
  }
  y+=hh+.51
 }
 if(style==='gable')gabled(m,y,w+2.6,d+3.34,rise,slates,ivory,low);
 else roof(m,y,w+3,d+3.67,rise,slates,true,angle,low);
 if(!low)ministryPanel(m,id,h-.94,d*.5+1)
}
function ministryGate(x,z,id){
 let key='gateOffice'+id;
 if(!types[key])for(let low of [true,false])
  model(key+(low?'L':''),m=>carveMinistryGate(m,id,low));
 const [,w,d,h,,,,left,right]=ministryPortals[id];
 add(key,x,0,z,1,1,1,0,0xffffff,-1,undefined,'@'+key+'L',w);structures++;
 const saved=seed;
 seed=13034+id*4201;
 pool(x,z,w*.79,d*.88,.77);
 for(let t of [-1,1]){
  const a=x+t*(w*.5+5.1),b=z+2.17;
  const kind=t<0?left:right;
  lantern(x+t*(w*.5-1),h-2.65,z+d*.5+.57,.89);
  switch(kind){
   case 'guard': case 'watch':
    if(kind==='guard'){prop('standard',a,b);torch(a+3*t,b)}
    else build('watch',a,z,6,4.5,0,.66);
    for(let i=0;i<3;i++)person(84,a+t*(i-1)*1.59,b+1.07,2.09);
    break;
   case 'bloom':case 'pine':
    borderGarden(a,b,10,0,12,kind==='pine'?1:3);grove(a,b,7.32,kind==='pine'?10:9);break;
   case 'shade':case 'shed':
    if(kind==='shade')prop('trellis',a,b);
    else hall('walk',a,z,8,3.38,.79);
    prop('table',a,b);person(16,a,b+1);break;
   case 'horse': person(32,a,b,2.81);person(88,a+t*2,b+1);break;
   default:{
    let name={arms:'armsRest',grain:'sheaf',bronze:'ritualBronze',bells:'chimes',book:'case',silk:'silks'}[kind]||kind;
    prop(name,a,b,0,['grain','drum','bronze'].includes(kind)?1.44:.91);
    person(['arms','bronze'].includes(kind)?84:8,a+2.75*t,b+.26);
    lamp(a-3*t,b-.31)
   }
  }
 }
 seed=saved
}
