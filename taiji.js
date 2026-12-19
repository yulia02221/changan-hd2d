'use strict';
// 西内。《唐六典》卷七给出了三进与东西配殿的方位。园石、仪仗、帷幕和开间为场景设计。
// These frontages attach to the hall mesh, sharing its perspective cutaway and LOD.
function westPalaceHall(key,source,tiles,pitch,hip,paintFront){
 const spec=halls[key]=[...halls[source]];
 spec[3]=tiles;spec[4]=pitch;spec[5]=hip;
 for(const low of [true,false])model('p_'+key+(low?'L':''),m=>{
  const original=halls[source];
  try{halls[source]=spec;makeHall(m,source,low)}
  finally{halls[source]=original}
  if(!low){paintFront(m,...spec);imperialReturns(m,source,spec)}
 })
}
function westChimes(m,x,y,z){
 const B=(...p)=>m.box(...p);
 B(x,y-1.29,z,.065,1.34,.06,gold);
 B(x,y-.46,z,.32,.23,.33,0xb87b25);
 B(x,y-.59,z,.47,.13,.46,0xffcf70);
 B(x,y-1.53,z,.25,.38,.07,0xc34728,11)
}
// Woven hanging borders and the five-petal rosette in the centre of each bay.
function westBrocade(m,x,y,z,cloth,drop){
 const B=(...p)=>m.box(...p);
 for(let i=-5;i<=5;i++){
  const h=drop*(1-.5*(i/5)**2);
  B(x+i*.264,y-h,z,.265,h,.072,cloth,11);
  B(x+i*.264,y-h,z+.03,.266,.061,.067,0xf9c865)
 }
 for(let s of [-1,1]){
  B(x+s*1.317,y-drop-.69,z,.18,drop+.68,.101,cloth,11);
  B(x+s*1.317,y-drop-.61,z,.21,.12,.133,gold);
  B(x+s*.24,y-drop*.48,z+.07,.18,.118,.058,ivory)
 }
 B(x,y-drop*.56,z+.07,.27,.21,.053,gold);
 for(let t of [-1,1])B(x,y-drop*.46+.163*t,z+.07,.114,.124,.057,ivory)
}
function registerWesternFronts(){
westPalaceHall('westThrone','taiji',0x24435b,1.22,.61,m=>{
 // Gold and jade capitals beneath the second roof.
 const B=(...p)=>m.box(...p);
 for(let j=-4;j<=4;j++){
  let a=j*3.53;
  westBrocade(m,a,6.94,7.47,Math.abs(j)<2?0xac2024:0x176464,j?1:1.25);
  for(let i=-2;i<=2;i++)B(a+.57*i,7.97,8.8,.26,.18,.34,i%2?0x63a59a:gold);
  B(a*.84,10.85,6.09,2.96,.18,.15,0x1b675a);
 }
 for(let j=-4.5;j<5;j++){
  const a=j*3.53;
  for(let b of [1.23,1.41,5.93,6.18])B(a,b,7.06,.632,.083,.63,gold);
  B(a,6.28,7.06,.72,.47,.69,0x1f6964);
  B(a,6.34,7.43,.21,.27,.09,gold);
 }
 for(let s of [-1,1])westChimes(m,s*18.9,10.04,9.96);
});
westPalaceHall('westCouncil','liangyi',0x128049,.94,.68,m=>{
 // Open winged shutters flank the chamber of daily business.
 for(let j of [-3,-2,2,3]){
  const a=j*3.53;
  m.box(a,1.56,7.05,2.82,.49,.83,0xb13028,8);
  m.box(a,1.95,7.05,2.87,.13,.87,gold);
  for(let k=-4;k<=4;k++)m.box(a+k*.31,2.09,7.16,.062,1.95,.11,0x76352a,8);
  for(let k=0;k<3;k++)m.box(a,2.39+k*.63,7.24,2.78,.076,.12,0x286456);
 }
 for(let s of [-1,1]){
  westChimes(m,s*13.96,7.31,8.71);
  for(let k=0;k<4;k++)m.box(s*5.28,1.38+k*.92,7.06,.512,.11,.51,gold);
  // The green roof extends in two stepped returns over the waiting bays.
  const wing={
   box(a,y,z,...args){m.box(a+s*11.58,y,z+4.8,...args)},
   quad(a,b,c,d,...args){
    const shift=([u,v,w])=>[u+s*11.58,v,w+4.8];
    m.quad(shift(a),shift(b),shift(c),shift(d),...args)
   }
  };
  roof(wing,5.61,6.3,12.26,1.64,0x14664e,true,.47);
  for(const j of [-1,1]){
   const a=s*11.58+j*2.16;
   m.box(a,.13,9.79,.41,5.4,.41,brick,8);
   m.box(a,0,9.79,.64,.24,.64,stone,9);
   m.box(a,4.76,9.79,.91,.51,1.09,0x24685a);
   m.box(a,5.27,9.79,1.43,.21,1.32,gold);
   m.box(a,4.72,9.79,.73,.12,.81,gold)
  }
  m.box(s*11.58,4.52,9.79,5.18,.28,.36,brick,8);
  westBrocade(m,s*11.58,4.59,9.81,0xd7852f,.76)
 }
});
westPalaceHall('dewChamber','ganlu',0x354761,1.07,.42,m=>{
 for(let j=-2;j<=2;j++){
  const a=j*3.53;
  if(!j){westBrocade(m,0,4.85,5.98,0xd6904b,.81);continue}
  // Layered split-reed shades, each rolled to a different height.
  const h=1.06+(j===2?.93:j===-1?.57:0);
  for(let k=0;k<h*8;k++)m.box(a,4.85-k*.125,5.63,2.82,.101,.08,k%3===0?0xc9a067:0xe8c78b,8);
  for(let s of [-1,1])m.box(a+.96*s,4.83-h,5.69,.11,h,.07,0x247369);
  m.box(a,4.79-h,5.63,2.97,.126,.17,0x5e2823);
 }
 for(let s of [-1,1]){
  westChimes(m,s*10.63,7.36,7.13);
  // Viewing seats behind a curved lattice balustrade.
  for(let j=0;j<=8;j++){
   const a=s*(2.09+j*.83),z=5.94+Math.sin(j*PI/8)*.4;
   m.box(a,.77,z,.13,.94,.13,brick,8);
   m.box(a,1.71,z,.161,.093,.161,gold);
   m.box(a,1.56,z,.88,.12,.14,brick,8);
   m.box(a,.96,z,.88,.13,.14,0x455749);
  }
 }
});
westPalaceHall('grandGate','gatehouse',0x224458,1.16,.44,m=>{
 for(let j=-2;j<=2;j++)westBrocade(m,j*3.53,4.87,4.1,Math.abs(j)===1?0x10655c:0xaf3922,.76);
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)m.box(s*(7.06+.58*j),.78,0,.51,3.96,6.69,0x9c3927,8);
  westChimes(m,10.54*s,7.07,5.46)
 }
});
}
// Raised court lantern with an open silk parasol, and pendant tassels.
model('courtSunshade',m=>{
 m.box(0,0,0,.79,.28,.82,0xb49d81,9);
 m.box(0,.28,0,.17,5.32,.17,brick,8);
 for(let j=0;j<12;j++){
  let p=(k,r,y)=>[Math.cos(k*PI/6)*r,y,Math.sin(k*PI/6)*r];
  const a=p(j,1.94,4.41),b=p(j+1,1.94,4.41);
  m.quad(a,b,p(j+1,.19,5.37),p(j,.19,5.37),j%2?0xc64d1b:0xd78625,11,5,4,[0,1,0]);
  m.quad(a,b,p(j+1,1.94,4.06),p(j,1.94,4.06),0xa22619,11,4,2,[0,1,0]);
  m.box(a[0],3.74,a[2],.1,.7,.105,gold)
 }
 m.box(0,5.37,0,.36,.34,.36,gold);
 m.box(0,5.7,0,.17,.26,.17,0xffe49c)
});
model('westFlowerTile',m=>{
 // Tang floral roundel, laid flush into the paving.
 const P=(angle,r)=>[Math.cos(angle)*r,0,Math.sin(angle)*r];
 for(let k=0;k<16;k++){
  const a=k*PI/8,b=a+PI/8,c=(a+b)*.5;
  m.quad(P(a,.92),P(b,.92),P(b,1),P(a,1),0xe6bd79,0,1,1,[0,1,0]);
  m.quad(P(c,.16),P(a,.42),P(c,k%2?.64:.87),P(b,.42),k%2?0xc48243:0xf9d28d,0,1,1,[0,1,0])
 }
});
function westTile(x,z,r,y=.217){
 add('westFlowerTile',x,y,z,r,1,r,0,0xffffff,-1,undefined,'lane',r)
}
function westCeremony(x){
 // The petition drum on the west and red stone on the east.
 prop('drum',x-18,285,0,2.12);prop('gardenRock',x+18,285,0,2,0xb4452d);
 party(x-17,287,5,[8,16,84],2);party(x+17,287,4,[8,20,84],2);
 for(let s of [-1,1]){
  for(const a of [25,44]){
   borderGarden(x+s*a,285,13,0,14,s>0?1:2);
   grove(x+s*a,285,9,a===25?8:14);lamp(x+s*(a-4),284)
  }
  prop('courtSunshade',x+s*9,283);torch(x+s*12,281);
  party(x+s*9,283,4,staff,1.75);
  for(const k of [0,1,2]){
   const a=x+s*(12+k*9);
   prop('banner',a,234,0,1.36,k%2?0xde952b:0xbf4131,'mid');
   person(84,a+1.65,233.8,2.29)
  }
  // Keep all three flights clear. Each riser carries a strip of the red runner.
  for(const a of [13.5,34.6])rail(x+s*a,3.88,228.48,a<20?11.6:7.4);
  rail(x+s*38.6,3.88,214,28,PI/2);
  for(const a of [9,18,32]){
   prop('incense',x+s*a,228,0,1.06,0xd6ad73,'near',3.9);
   person(84,x+s*(a+1.5),227.9,2.23,3.9)
  }
  for(let j=0;j<3;j++){
   const u=x+s*(j===1?44:46),v=239+j*13;
   prop('courtSunshade',u,v,0,.95);party(u,v,4,staff);
   borderGarden(x+s*53,v,10,PI/2,14,j);grove(x+s*53,v,8.5+j,14)
  }
  plane(x+29*s,253,5.1,40,0x957d68,.144);
  crowd(x+s*29,252,0,38,17,1.07);
  prop('courtSunshade',x+s*8,244,0,1.25);person(84,x+s*8,244,2.24);
  for(const z of [241,259,269])westTile(x+s*29,z,1.7)
 }
 for(let k=0;k<10;k++){
  const z=229.32+k*.64,y=3.85*(1-k/10)+.062;
  cube(x,y-.07,z,8.81,.086,.676,0xb93220);
  cube(x,y-.39,z+.34,8.8,.4,.038,0x932625);
  for(let s of [-1,1])cube(x+s*4,y+.016,z,.17,.02,.65,gold)
 }
 // Last step reaches the integral stone sill at the hall entrance.
 cube(x,4.98,226.56,10.14,.39,2.29,stone);
 for(let j=0;j<4;j++){
  const y=3.88+.38*(4-j),z=227.91+.35*j;
  cube(x,y-.4,z,10.14,.4,.36,stone);
  cube(x,y-.397,z,8.8,.417,.38,0xac2b1e)
 }
 for(let z of [239,246,253,260,267])westTile(x,z,2.38);
 // Rear audience passage. The connecting gate is only eight paces away.
 for(let s of [-1,1]){
  rail(x+s*24,3.91,195.42,27.4);
  prop('courtSunshade',x+s*21,196.4,0,1.09,0xffffff,'near',3.95);
  lantern(x+s*13,5.46,195.4,.98);lantern(x+s*33,5.46,195.4,.98);
  for(let a of [18,24,29])person(84,x+s*a,196.04,2.19,3.95);
  lamp(x+s*43,193);grove(x+s*45,196,7.3,s<0?14:9);
  borderGarden(x+s*48,196,11,0,14,2);
  for(let j=0;j<3;j++)person(j?8:16,x+s*(18+j*2.9),191.94);
  rail(x+s*18.57,2.6,120.48,20.41,0,stone);
  for(let a of [12,24])lantern(x+s*a,4.11,120.46,.85);
  person(16,x+s*17,121.45,2.13,2.62);
  grove(x+s*33,119,8.73,s<0?15:8)
 }
 crowd(x,115,62,0,16,1.18);
 parade(x,239,10)
}

// Small lacquer desks with unrolling edicts, inkstones and cinnabar seals.
model('edictDesk',m=>{
 const B=(...p)=>m.box(...p);
 for(const s of [-1,1]){
  B(s*1.04,0,0,.22,.82,.97,0x75301b,8);
  B(s*1.04,.11,0,.28,.065,1.01,gold)
 }
 B(0,.67,0,2.44,.12,1.24,0xa63923);
 B(0,.79,0,2.86,.12,1.33,0x4a201a,8);
 B(0,.907,0,1.42,.013,.86,0xffe2a4);
 for(const s of [-1,1]){
  B(.72*s,.92,0,.12,.12,1.06,0xd79644);
  B(.72*s,.94,0,.06,.08,1.27,0x79412c)
 }
 for(let i=-3;i<=3;i++)B(i*.144,.923,-.034,.041,.016,.31+(i%3)*.076,0x785132);
 B(1,.91,0,.32,.088,.43,0x343137);B(-1,.91,0,.21,.174,.21,0xc74321);
 B(-1,1.084,0,.143,.097,.131,gold)
});
function westCouncilCourt(x){
 // Wanchun in the east, Qianqiu in the west. The council gate is smaller than Taiji Gate.
 hall('gatehouse',x,187,22,7,1.1);
 wingHall('spring',x+43,135,12,10,1.53);
 wingHall('autumn',x-43,135,13,9,1.24);
 wingGallery('councilGallery',x+43,145,9,true);wingGallery('eveningGallery',x-43,145,9,true);
 wingHall('petitions',x-26,173,17,6,.93);
 wingHall('rivers',x+24,175,13,7,1.02);
 prop('screen',x+24,173,.03,1.18);prop('zither',x+24,175);
 for(let i=0;i<3;i++){
  const a=x-31+5*i;
  prop('edictDesk',a,174);person(i===1?16:8,a,172.6);person(4,a+1.1,175.7)
 }
 for(let s of [-1,1]){
  let u=x+s*43;
  plane(u,154,6.4,24,0xd0b699,.122);westTile(u,158,2.12);
  crowd(u,154,0,23,8,.89);
  prop('courtSunshade',x+s*7,151,0,.88);
  prop('edictDesk',x+s*7,151);person(s>0?8:16,x+s*7,149.8);
  person(84,x+s*3.7,147,2.23);
  rail(x+s*18.3,2.57,145.41,18.41);
  rail(x+s*29,2.56,133,23,PI/2);
  lamp(x+s*10,148);
  for(let j=0;j<4;j++){
   let v=150+j*8.3;
   grove(x+s*48,v,s<0?9.5:7.1,s<0?14:8);
   if(j%2===1)lamp(x+s*46,v+1.83)
  }
  prop('screen',x+s*15,153,0,1.41);party(x+20*s,152,4,staff);
  for(let a of [12,16]){
   const u=x+s*a;
   prop('edictDesk',u,156);person(s>0?16:8,u,154.7);person(4,u,157.4)
  }
  party(x+s*32,160,6,staff,3.1)
 }
 for(let a of [-28,28]){
  grove(x+a,151,8.72,a>0?8:14);borderGarden(x+a,151,11,0,14,a>0?1:2)
 }
 // A curved lake shore beside the spring hall; a cypress and stele garden opposite.
 pond(x+35,165,11,15,true);
 for(let j=0;j<20;j++){
  let a=TAU*j/20,b=x+35+Math.cos(a)*5.9,z=165+Math.sin(a)*7.94;
  prop('gardenRock',b,z,a,.71+j%4*.14);flora(b,z,1.8,j%2?99:103)
 }
 grove(x+38,161,8.73,15);grove(x+32,171,8.1,8);
 borderGarden(x-37,157,19,PI/2,14,2);
 for(let j=0;j<3;j++){
  let v=150+j*6;
  prop('stele',x-36,v,PI/2,1.23);grove(x-38,v+1.1,8.37,14);
 }
 for(let j=0;j<3;j++)westTile(x,154+j*8,1.51);
}
function westDewCourt(x){
 hall('gatehouse',x,109,20,6,.83);
 wingHall('dewMusic',x+23,96,10,6,1.19);
 wingHall('dewTea',x-22,98,11,7,.95);
 wingHall('shenlong',x+49,64,12,10,1.25);
 wingHall('anren',x-48,64,17,9,1);
 courtLife(x-48,74,'tea');courtLife(x+49,75,'paint');
 for(let s of [-1,1]){
  let a=x+s*31;
  borderGarden(a,84,28,PI/2,9,1);
  for(let j=0;j<4;j++){
   grove(a,74+j*8,j%2?7.4:8.2,s>0?8:15);
   if(j%2)lamp(a-s*2.1,75+j*8)
  }
  rail(x+s*12.46,1.82,75.06,13.1,0,0xe1c89d);
  person(s>0?4:12,x+9*s,74.56,2.03,1.83);
  person(s>0?12:4,x+10.75*s,74.38,1.91,1.83);
  grove(x+s*16.8,78,9.37,s>0?8:15);
  borderGarden(x+s*12,79,13,0,15,3);
  lamp(x+5.4*s,78);lamp(x+s*5,94);
  borderGarden(x+s*15,102,15,0,8,s>0?1:4);
  grove(x+s*17,102,7.5,s>0?15:8);
  prop('kettle',x+s*21,96);prop('table',x+s*23,97);
  party(x+s*23,97,4,[4,12,20],2);
  for(let j=0;j<17;j++){
   let u=x+s*range(2.9,5.3),v=range(79,103);
   add('cube',u,.2,v,.1,.029,.084,range(0,3),j%2?0xffb5bf:0xffedde,-2,undefined,'bush')
  }
 }
 crowd(x,91,0,26,10,2.61);
 westTile(x,81,2.14);westTile(x,99,2.14);
 rail(x,1.84,52.89,29);party(x-8,50,6,staff,2.1)
}
function westSideCourts(x){
 // Use the gaps between the palace's flanking halls for distinct stops.
 wingHall('reedPavilion',x-85,49,22,10,1.07);
 wingHall('windMusic',x+85,49,16,14,1.41);
 wingHall('ancientTexts',x-108,107,21,12,1.26);
 wingHall('pictureTower',x+108,107,19,11,1.03);
 wingHall('strings',x-85,164,23,10,1.34);
 wingHall('guests',x+85,164,29,11,1.19);
 wingHall('saddles',x-105,221,25,12,1.24);
 wingHall('courtDance',x+108,221,19,13,1.29);
 for(let s of [-1,1]){
  wingGallery(s>0?'waterGallery':'bronzeGallery',x+s*128,157,260,true);
  plane(x+s*70,149,6.7,266,0xcfae87,.103);
  crowd(x+s*71,149,0,242,86,1.5);
  for(let [z,a,len] of [[78,98,56],[135,99,50],[192,100,54],[249,94,48]]){
   plane(x+s*a,z,len,5.1,0xbda17c,.109);
   westTile(x+s*70,z,2.25);torch(x+s*74,z+3.7)
  }
  for(let [u,v,h] of [[79,66,9.2],[115,87,7.5],[92,100,8.5],[76,118,7.1],[103,145,9],[80,180,7.9],[93,206,9.3],[82,230,8.2]]){
   grove(x+s*u,v,h,s>0?8:14);lamp(x+s*(u-2),v+3);
   borderGarden(x+s*u,v,10,PI/2,s>0?9:14,s>0?2:4)
  }
 }
 // West wing scriptorium, music rehearsal, saddle inspection.
 for(let j=0;j<4;j++){
  const a=x-115+j*4.6;
  prop('edictDesk',a,117);person(16,a,116)
 }
 prop('screen',x-85,161,0,1.19);prop('zither',x-86,165);
 party(x-85,165,5,[4,8,16],2.38);
 courtLife(x-97,234,'horse');courtLife(x-110,234,'guard');
 // East wing: waterside concert, drying paintings and a side gallery for the feast.
 pond(x+100,31,34,23,true);bridge(x+100,31,25,PI/2);
 for(let i=0;i<22;i++){
  const a=TAU*i/22,u=x+100+17.5*Math.cos(a),v=31+11.6*Math.sin(a);
  if(Math.abs(u-x-100)<3)continue;
  prop('gardenRock',u,v,a,1.26);flora(u,v,1.91,102);
  if(i%3===0)grove(u,v,7.83,i%2===0?8:15)
 }
 courtLife(x+85,52,'chimes');courtLife(x+81,140,'paint');
 for(let i=0;i<3;i++)prop('screen',x+103+i*4.67,117,.16-.14*i,1.13);
 for(let j=0;j<2;j++)courtLife(x+81,210+j*10,j?'banquet':'tea');
 party(x+109,232,6,staff,3.22);
 pond(x,25,111,31);lakeside(x,25,111,31);
 wingHall('boatLookout',x-26,38,11,6);wingHall('waterFlowers',x+26,38,9,7,1.27);
 // Lake viewing walk, a light stepped landward approach.
 for(let k=0;k<4;k++){
  const z=37-k*4;
  cube(x,.12,z,6,.48,4.06,0x8e4828);
  for(let s of [-1,1])rail(x+s*2.87,.62,z,4,PI/2,brick)
 }
 cube(x,.12,21,12,.48,5,0xa65c32);rail(x,.62,18.62,12,0,brick);
 for(let s of [-1,1]){
  lantern(x+s*2.86,1.73,35,1.07);lantern(x+s*5.45,1.69,19.08);
  person(12,x+s*1.2,21,2,.66)
 }
}
