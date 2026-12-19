'use strict';
// Court tableaux, modelled at street height. Ceremonial lanes remain open down their axes.
model('standard',m=>{
 m.box(0,0,0,1.1,.32,1.04,0xb59678,9);
 m.box(0,.31,0,.18,6.88,.19,0x79361a,8);
 for(let j=0;j<4;j++){
  let w=1.02-j*.21;
  m.box(0,6.16+j*.25,0,w,.29,w,0xe5a62c)
 }
 for(let s of [-1,1]){
  m.box(0,5.97,0,2.54,.13,.18,0xe4ac4e);
  m.box(1.05*s,3.13,0,.16,2.98,.11,0xf7bd58);
  m.box(1.05*s,3.02,0,.29,.41,.22,0xc5301a)
 }
 m.box(0,2.15,.14,1.54,3.83,.091,0xb4261d,11);
 for(let v of [2.21,2.42,5.66])m.box(0,v,.14,1.54,.08,.115,gold);
 for(let j=-4;j<=4;j++)m.box(0,3.98+j*.156,.17,1.18-.223*Math.abs(j),.157,.111,j%3?0xeeaa3c:ivory)
});
model('palaceTorch',m=>{
 for(let [h,w,d,c] of [[0,1.68,.32,stone],[.32,1.25,.3,stone],[.62,.58,2.05,0xb63520],[2.67,1.11,.18,0xb37532],[2.85,1.56,.25,pine],[3.1,1.14,1.6,0xffc376],[4.7,1.7,.19,0x263944]]){
  m.box(0,h,0,w,d,w,c,h===3.1?4:0)
 }
 for(let j=0;j<5;j++)m.box(0,4.89+j*.17,0,1.63-j*.3,.18,1.63-j*.3,j===4?gold:0x274548);
 for(let i of [-1,1])for(let j of [-1,1])m.box(.55*i,3,.55*j,.142,1.8,.14,0x56251e);
 for(let j of [3.31,4.4])m.box(0,j,0,1.23,.095,1.23,0x783324)
});
model('chimes',m=>{
 for(let s of [-1,1]){
  m.box(2.76*s,.08,0,.34,3.92,.36,0x6f3023,8);
  m.box(2.76*s,.06,0,.47,.33,2.01,0x8e3825);
  m.box(2.76*s,4.13,0,.56,.38,.57,gold)
 }
 for(let y of [2.14,3.89]){
  m.box(0,y,0,6.5,.24,.39,0xa22a1b);
  for(let j=0;j<8;j++){
   let h=1.28-j*.065;
   m.box(-2.12+j*.61,y-.45,0,.08,.5,.08,gold);
   m.box(-2.12+j*.61,y-h,0,.51,h-.28,.47,0x4d7261);
   m.box(-2.12+j*.61,y-h,0,.59,.14,.51,0xd29d45)
  }
 }
});
function torch(x,z){
 prop('palaceTorch',x,z,0,.98,0xffffff,'mid');
 sprite(61,x,-.8,z,9.4,9.4,'lane');pool(x,z,9,9,.97,1)
}
function palaceBed(x,z,w,d,n){
 const dir=w>d?0:PI/2;
 plane(x,z,w+.71,d+.71,0x9e9075,.135);
 plane(x,z,w,d,0x638540,.148,'grass');
 let count=Math.ceil(w*d*.28);
 for(let i=0;i<count;i++)flora(x+range(-.46,.46)*w,z+range(-.46,.46)*d,range(.92,1.92),pick([97,99,98,n%2?102:99]));
 for(let j of [-1,1]){
  const u=x+w*.29*j,v=z+d*.23*j;
  tree(u,v,range(5.7,9.2),[14,8,15,9,10,12][n%6]);
  prop('gardenRock',u+.94,v+.71,dir,range(.86,1.52))
 }
}
function courtLife(x,z,role,s=1){
 let unit=(k,u,v,h=1)=>prop(k,x+u*s,z+v,0,h);
 switch(role){
 case 'chimes':
  unit('chimes',0,-1,1.09);unit('zither',1,2);unit('drum',-3,1,1.13);
  for(let j=-2;j<=2;j++)person(j%2?4:20,x+j*1.84,z+3);
  break;
 case 'library':
  unit('case',-2,-2);unit('case',2,-2);
  for(let t of [-1,1]){unit('table',t*2,1);person(16,x+t*2,z+2)}
  break;
 case 'guard':
  unit('standard',-4,-1);unit('drum',3,0);
  for(let j=-1;j<=1;j++)for(let t of [-1,1])person(84,x+j*1.54,z+t*1.3);
  break;
 case 'horse':
  for(let i=-1;i<=1;i++){person(76,x+i*3,z,2.94);person(84,x+i*3+1,z+2)}
  break;
 case 'tea':
  unit('trellis',0,0,1.22);unit('kettle',-1,0);unit('table',1,0);
  party(x,z,6,[4,20,28,16],2.58);break;
 case 'banquet':
  unit('screen',0,-2,1.23);
  for(let i=-1;i<=1;i++){unit('table',i*3,1);person(i%2?4:12,x+i*3,z)}
  unit('roundJar',-4,1.8);break;
 case 'paint':
  unit('screen',-2,-1);unit('table',1,1);unit('case',3,-2,.8);
  party(x+1,z+1,5,[8,16,20],2);break;
 case 'supply':
  unit('awning',0,0);unit('goods',-2,0);unit('rack',1,0);
  party(x,z,6,[88,84,16],2.73);break;
 case 'garden':
  palaceBed(x,z,9,6,1);lamp(x+4,z+4);break;
 default:
  unit('incense',0,-1,1.38);unit('standard',3,0);party(x,z+1,6,staff,2.83)
 }
}
function sidePalace(u,v,s,k){
 const n=k+(s>0?5:0);
 const pair=[['guard','horse'],['tea','paint'],['library','banquet'],['chimes','garden'],['horse','guard'],['supply','guard'],['paint','library'],['garden','tea'],['banquet','chimes'],['library','garden']][n];
 const saved=seed;seed=44+n*17591;
 plane(u,v+17,38,32,n%3?0xbdac8a:0x789343,.076,n%3?'floor':'grass');
 plane(u,v+19,6,27,0xd2af83,.118);
 for(let t of [-1,1]){
  let x=u+t*(n%2?10.41:9.55);
  courtLife(x,v+15+(t===s?0:6),pair[+(t>0)],t);
  if(t===s||n%3===0)palaceBed(x,v+28,11,5,n);
  else{
   build(n%2?'gazebo':'gallery',x,v+29,12,6,0,.84);
   borderGarden(x,v+24,10,0,9,n%5)
  }
  torch(u+4.64*t,v+11);grove(u+t*16,v+10,range(6.4,9.6),[8,9,14,12,10][k])
 }
 crowd(u,v+24,37,0,18,1.07);seed=saved
}
function procession(x,z,len,ranks,colors,step=4.7){
 for(let t of [-1,1])for(let j=0;j<ranks;j++){
  let a=x+t*(3.35+j*1.94);
  sprite(colors[(j+(t+1))%colors.length],a,.16,z,1.71,2.19,'near',[0,-len,1.8/len,(j*.35+.1)%1],0xffffff,len/2+3);
  for(let i=0;i<Math.floor(len/step);i++){
   const phase=(i+.27*j+.31)/Math.floor(len/step);
   sprite(colors[(j+i)%colors.length],a+t*.35,.16,z,1.63,2.12,'near',[0,-len,1.8/len,phase],0xffffff,len/2+3)
  }
 }
}
function dressPalaces(){
 seed=727183;
 // Crimson passage up to Hanyuan, side flights and the inner courts.
 for(let [x,z,len,width,mode] of [[1385,-47,69,9,0],[972,251,42,9,1],[1385,-153,21,7,2],[1385,-214,21,5,3],[972,163,28,5,4],[1817,488,21,6,5]]){
  plane(x,z,width,len,mode===3?0x5d8073:mode===4?0xc89c68:0x952f24,.18);
  for(let s of [-1,1]){
   plane(x+s*(width*.5-.33),z,.17,len,0xe4b261,.198);
   plane(x+s*(width*.5-.67),z,.073,len,0xe3b973,.198);
   for(let j=-1;j<=1;j++){
    const v=z+j*(len*.33);
    if(j===0||mode<=1)torch(x+s*(width*.5+1.09),v);
    if(j===-1||j===1)prop('standard',x+s*(width*.5+2.5),v,0,mode===0?1.25:.91)
   }
   if(mode>1){
    borderGarden(x+s*10,z+2,11,PI/2,mode%2?8:14,mode);
    if(mode===3||mode===5)palaceBed(x+s*21,z+3,12,6,mode);
    else courtLife(x+s*23,z+1,mode===2?'guard':'paint',s)
   }
  }
  procession(x,z,len-4,1,mode===0?[8,16,84]:[4,8,16],6)
 }
 for(let s of [-1,1]){
  // Hanyuan wing walks; musicians and the guard stand clear of the ramps.
  for(let j=0;j<4;j++){
   const u=1385+s*(32+j%2*15),v=-19-14*Math.floor(j/2);
   courtLife(u,v,['chimes','guard','horse','supply'][s<0?j:3-j],s)
  }
  for(let k=0;k<3;k++)palaceBed(1385+s*82,-19-k*10,6,8,k%2?0:5);
  for(let t of [-1,1]){
   let a=1385+s*108;
   for(let k=0;k<3;k++)borderGarden(a+t*8,-137-k*41,18,PI*.5,14,k);
   borderGarden(1385+t*57,-118+s*6,27,0,14,2)
  }
  for(let j=0;j<8;j++){
   let u=1385+s*(54+j*5.5);person(j%2?84:8,u,-100,2.18,8.71);
   if(j%3===0)prop('standard',u,-99,0,.84,0xffffff,'mid',8.41)
  }
  for(let k=0;k<3;k++){
   let x=1385+s*20,z=-69+k*7;
   borderGarden(x,z,8,0,14,4);person(84,x-s*3,z);person(84,x-s*4.56,z);
   if(k!==1)prop('standard',x,z,0,1.33)
  }
  for(let j=0;j<5;j++)lamp(1385+s*14,-83+j*4.38);
  // Taiji's two flanking precincts: pavilion court to the east, delivery and music court to the west.
  const u=972+s*94;
  for(let j=0;j<4;j++){
   const a=972+s*(85+23*(j%2)),v=50+57*j;
   let program=(s<0?['tea','library','chimes','supply']:['garden','paint','banquet','guard'])[j];
   if(j<3)wingHall((s<0?['westernTea','paperCourt','pipeRoom']:['easternTea','artistCourt','wineRoom'])[j],a+(j%2?-25:25)*s,v,14,9,1.14);
   courtLife(u,v+21,program,s);
   palaceBed(u+s*16,v+21,10,15,j+1);
   borderGarden(u-s*11,v+17,13,PI/2,8,j);
   crowd(u,v+28,47,0,19,1.21)
  }
  plane(u,269,58,56,s>0?0x79944c:0xc6aa7a,.081,s>0?'grass':'floor');
  plane(u,271,8,52,0xd9b98f,.132);
  if(s>0){
   pond(u-12,265,17,28,true);bridge(u-12,265,18);
   for(let k=0;k<40;k++){
    let a=k/40*TAU,b=u-12+Math.cos(a)*8.89,v=265+Math.sin(a)*14;
    if(Math.abs(v-265)<2.6)continue;
    prop('gardenRock',b,v,a,range(.72,1.38));
    for(let n=0;n<5;n++)flora(b+range(-1,1),v+range(-1.2,1.2),range(.78,2.28),pick([103,102,98,97]))
   }
   courtLife(u+10,282,'banquet');crowd(u,266,0,50,17,.73);
   for(let j=-3;j<=3;j++)person(j%2?4:12,u-12+j*2,265,1.87,.48+Math.cos(j*.34)*1.7);
   for(let t of [-1,1]){
    borderGarden(u-12,265+15*t,16,0,15,1);
    if(t>0)grove(u-17,283,7.9,8);
    for(let j=0;j<12;j++)flora(u+range(-18,-7),265+t*range(13.45,16.8),range(.9,1.94),pick([98,99,103,102]))
   }
   borderGarden(u+6,268,25,PI/2,15,3)
   for(let j=-3;j<=3;j++){grove(u-22,266+j*4,7.51,j%2?15:8);borderGarden(u-3,265+j*4,4,0,15,3)}
   wingHall('eastPond',u+13,257,13,9,1.17);courtLife(u+13,271,'tea');
   palaceBed(u+18,284,8,7,1)
  }else{
   wingHall('bells',u-14,255,15,7);wingHall('stewards',u+14,255,16,8,.94);
   courtLife(u+11,269,'chimes');courtLife(u-14,271,'horse');
   for(let t of [-1,1]){palaceBed(u+t*14,281,16,6,4);torch(u+t*5,272)}
  }
  crowd(u,288,52,0,26,1.37);
  for(let j=0;j<3;j++)courtLife(972+s*37,241+j*11,s>0?['guard','horse','guard'][j]:['chimes','guard','chimes'][j],s);
  for(let j=0;j<5;j++){
   let p=972+s*211,v=36+j*51;
   if(s===1&&j===0||s===-1&&j===1)continue;
   for(let t of [-1,1])borderGarden(p+16*t,v+12,12,PI/2,wardTree(districts[8+j]),j);
   if(j%2===0)prop('standard',p+4*s,v+9,0,.97)
  }
  for(let j=0;j<3;j++)palaceBed(972+s*(7+8*j),87+Math.cos(j)*6,6.21,6,1+j);
  courtLife(972+s*13,43,s<0?'garden':'tea',s);
  borderGarden(972+s*8,42,12,0,15,2);
  // Court road and gate arrivals.
  for(let j=0;j<5;j++){
   const v=345+j*60;
   for(let t of [-1,1]){
    const a=972+s*12.42;
    borderGarden(a,v+t*13,16,PI/2,14,j);
    if(t===-1)torch(a,v+t*14)
   }
   courtLife(972+s*20,v,s<0?['guard','horse','supply','library','guard'][j]:['horse','supply','guard','library','horse'][j],s);
   prop('standard',972+s*10,v+3,0,1.08)
  }
  for(let j=0;j<4;j++){
   let a=1817+s*(39+j*12);
   borderGarden(a,497,11,0,j%2?8:15,1);
   if(j%2===0)courtLife(a,493,j?'paint':'chimes',s)
  }
  for(let j=0;j<4;j++)palaceBed(1416+s*(15+j*18),-282,13,8,j+1);
  courtLife(1270+13*s,-281,s<0?'banquet':'chimes');torch(1270+5*s,-281);
  borderGarden(1270+16*s,-288,23,0,14,2);
  for(let i=0;i<5;i++){
   let u=972+s*198,z=36+i*51;
   if(i===(s<0?1:0))continue;
   borderGarden(u,z+21,16,0,14,i);
   if(i%2)grove(u,z+19,8.8,12);
   courtLife(u+26,z+19,(s>0?['garden','library','chimes','horse','guard']:['paint','garden','tea','garden','banquet'])[i],s)
  }
  for(let k=0;k<4;k++){
   let a=1385+s*(97+k*14);
   borderGarden(a,-119,10,0,8,k);if(k===0)torch(a,-116)
  }
  for(let [x,z] of [[1385,-8],[972,309],[972,631],[972,291]]){
   for(let k=0;k<6;k++)person(84,x+s*(4.7+k*1.86),z,2.21);
   prop('standard',x+s*8.5,z,0,1.03);torch(x+s*15,z);
   crowd(x+s*18,z+1,24,0,15,1.24)
  }
 }
 for(let s of [-1,1]){
  for(let x of [456,972,1488]){
   let u=x+(x===972?10:6)*s;
   rail(u,.11,1744,21,PI/2,stone);torch(u,1738);torch(u,1750);
   prop('standard',u,1720);party(u,1719,5,staff)
  }
  for(let k=0;k<3;k++){
   let u=1385+s*(34+18*k);
   borderGarden(u,-126,12,0,14,2);borderGarden(u,-132,12,0,9,1);
   if(k!==1)grove(u,-129,7.8,14)
  }
  for(let j=-1;j<=1;j++){
   const z=-292+j*4;
   let x=1416+s*(8+j*2);
   borderGarden(x,z,10,0,8,1);if(j===0)grove(x,z,7.4,15)
  }
  for(let a of [1270,1416]){
   crowd(a,-278,45,0,29,1.28);prop('standard',a+s*5,-276)
  }
  for(let z of [257,154,77]){
   const a=972+s*(z===257?81:62);
   borderGarden(a,z,24,PI/2,14,4);
   if(z!==257)grove(a,z+5,8,10)
  }
 }
 // The open stretch inside the side gates, seen from the diagonal walk.
 const savedCourtSeed=seed;
 for(let s of [-1,1]){
  let x=972+s*207;
  plane(x,281,8,37,0xc9b28d,.113);
  plane(x,284,96,6,0xceba99,.114);
  crowd(x,284,94,0,51,1.33);
  for(let t of [-1,1]){
   let a=x+t*14;
   palaceBed(a,272,13,6,s+t+3);
   courtLife(a,279,(s>0?t>0?'horse':'paint':t>0?'tea':'supply'),t);
   torch(x+7*t,277);prop('standard',x+7*t,288);
   grove(a+t*6,279,9,s*t>0?14:8);
   borderGarden(a,291,14,0,9,1);
   courtLife(x+32*t,274,s*t>0?'guard':'garden',t)
  }
  crowd(x,280,0,33,17,1.34)
 }
 // Yongyang, along the shaded side of the pagoda.
 for(let j=0;j<3;j++){
  let x=173+8*j;
  borderGarden(x,1639,7,0,10,j+1);
  prop(j===1?'incense':'stele',x,1640,PI/2,.91);
  lamp(x+2,1641);
  if(j!==1)grove(x-1,1638,7.5,j?9:14);
  party(x,1642,3,clergy,1.33)
 }
 crowd(182,1648,25,0,12,.93);
 seed=savedCourtSeed;
 plane(972,470,10,326,0xb5a185,.148);
 procession(972,469,307,1,[8,16,84],7.54);
 for(let x of [0,1944])for(let z of [346,654,1130])for(let t of [-1,1]){
  const a=x+(x===0?-1:1)*14;
  borderGarden(x+(x===0?-1:1)*28,z+11*t,16,0,15,3);
  rail(a,.11,z+7*t,21,0,stone);torch(a,z+t*6.88);
  for(let k=0;k<4;k++)person(84,x+(x===0?1:-1)*(6+k*2),z+4*t);
  prop('standard',x+(x===0?-1:1)*8,z+5.3*t,0,1.14)
 }
}
