'use strict';
// Three separate elevations. Each gate retains the original five walkable passages.
const gateTitles=['朱雀門','承天門','丹鳳門'];
function inscribedBoards(){
 const sheet=document.createElement('canvas');sheet.width=192;sheet.height=64*3;
 const g=sheet.getContext('2d');
 for(let i=0;i<3;i++){
  g.save();g.translate(0,i*64);
  for(const [r,c] of [[0,'#411d1c'],[2,'#b26c33'],[4,'#ffcf79'],[6,'#4a2d27'],[8,['#15454c','#28344a','#512230'][i]]]){
   g.fillStyle=c;g.fillRect(r,r,192-2*r,64-2*r)
  }
  g.textBaseline='middle';g.textAlign='center';g.font='bold 43px KaiTi, STKaiti, SimSun, serif';
  [...gateTitles[i]].forEach((letter,k)=>{
   g.fillStyle='#9a542d';g.fillText(letter,150-k*54,35);
   g.fillStyle='#ffe89a';g.fillText(letter,149-k*54,33);
  });
  g.restore()
 }
 const tx=new T.CanvasTexture(sheet);tx.magFilter=T.NearestFilter;
 uniforms.gateMap={value:tx}
}
inscribedBoards();
for(let [k,title] of gateTitles.entries()){
 model('imperialGate'+k,m=>{
  const B=(...a)=>m.box(...a),red=0xb83220,brown=0x59202a, jade=0x197476,ochre=0xe7a94c;
  const blue=[0x20635b,0x29384c,0x364650][k];
  function crest(x,y,z,rise){
   for(let side of [-1,1])for(let j=0;j<12;j++){
    const t=j/11, dx=side*(.27+.35*Math.sin(t*4)-t*t*.77);
    B(x+side*rise+dx,y+j*.178,z,1.4-t*.93,.225,.75-t*.29,blue);
    B(x+side*rise+dx,y+j*.178,z+.385-t*.145,1.11-t*.86,.062,.047,j%3===1?gold:0x8e935f)
   }
  }
  function canopy(y,w,d,h,hip,top=true,x=0){
   const piece=new Model();roof(piece,y,w,d,h,blue,true,hip);
   let start=m.v.length/3;
   for(let i=0;i<piece.v.length;i+=3)m.v.push(piece.v[i]+x,piece.v[i+1],piece.v[i+2]);
   m.n.push(...piece.n);m.u.push(...piece.u);m.c.push(...piece.c);
   for(let id of piece.ids)m.ids.push(id+start);
   if(top)crest(x,y+h,0,w*hip*.5);
   B(x,y-.4,0,w-3.2,.37,d-2.1,brown,8);
   for(let s of [-1,1]){
    B(x,y-.18,s*(d/2-1.08),w-3.1,.19,.31,ochre);
    for(let j=-Math.floor(w*1.12);j<=w*1.12;j++){
     let u=j*.423;
     B(x+u,y-.31+.31*h*Math.pow(Math.abs(u)/(w*.5),6),s*(d/2-.83),.197,.21,1.49,0xf4cb87)
    }
   }
  }
  function stage(y,w,d,h,n,open,x=0,screen=0){
   const top=y+h,step=w/n;
   B(x,y,0,w+2,.39,d+1.6,brown,8);B(x,y+.39,0,w+1.81,.13,d+1.61,ochre);
   if(!open)B(x,y+.46,0,w-.84,h-1.24,d-1.76,0x75261a,8);
   for(let s of [-1,1]){
    let z=d*.5*s;
    for(let j=0;j<=n;j++){
     let u=x+(j-n*.5)*step,v=u+step*.5;
     B(u,y+.5,z,.49,h-1,.49,red,8);B(u,y+.48,z,.65,.31,.66,0xe5caa5,9);
     for(let l of [.86,h-1.72,h-1.56])B(u,y+l,z,.55,.079,.55,gold);
     for(let l=0;l<3;l++){
      B(u,top-1.29+l*.313,z+s*l*.37,.88+l*.52,.27,.85+l*.33,l%2?jade:0x802222);
      B(u,top-1.11+l*.313,z+s*(.33+l*.39),.38+l*.22,.19,.91+l*.27,ivory)
     }
     if(j===n)continue;
     if(!open){
      for(let t of [-1,1])B(v+t*.216*step,y+1,z-s*.85,step*.4,h-2.26,.22,ivory,k===1?12:6)
     }else if(screen&&j>0&&j<n-1){
      B(v,y+.59,z-s*.98,step*.94,h-1.67,.22,0x852b27,8);
      B(v,y+1.12,z-s*.83,step*.79,h-2.59,.14,ivory,6)
     }
     let valance=(k===0&&j!==3)||(k===1&&n>5)||(k===2&&n>7&&j%2===0);
     if(valance)for(let l=-5;l<=5;l++){
      const L=.49+.74*(1-l*l*.04);
      B(v+l*step*.083,top-1.24-L,z+s*.48,step*.084,L,.12,k===1?0xd98224:k===0?0xac212a:0x1c575e,8);
      B(v+l*step*.083,top-1.29-L,z+s*.48,step*.084,.085,.145,ochre)
     }
     B(v,top-1.52,z+s*.39,step-.65,.27,.25,0xe69337);
     B(v,top-1.02,z+s*.67,step-.48,.54,.37,jade,16)
    }
    railing(m,y+.47,z+s*.72,w+1.6,red);
    B(x,top-.51,z+s*.91,w+2.15,.15,.61,ivory);
    B(x,top-.41,z+s*1.06,w+2.38,.19,.53,jade)
   }
  }
  // A single green hip over the open lookout, a recessed upper gallery, and a long eleven-bay balcony.
  if(k===0){
   stage(0,28,8.8,6.4,7,true,0,1);
   canopy(6.4,34,14.8,5.84,.47);
   for(let s of [-1,1]){
    B(12.46*s,1.66,0,1.87,1.72,2.51,red,8);
    B(12.46*s,1.61,1.31,1.88,1.76,.22,ochre,16)
   }
  }else if(k===1){
   stage(0,29,8,5.2,9,false);
   canopy(5.2,34.8,13.8,2.81,.81,false);
   stage(6.48,21.4,6.56,4.98,5,true,0,1);
   canopy(11.46,27.2,11.68,4.25,.61)
  }else{
   stage(0,31,9,5.84,11,true,0,1);
   canopy(5.84,36.75,13,3,.77,false);
   stage(7.6,26.2,7.36,3.93,9,false);
   canopy(11.53,33,13.8,4.18,.73)
  }
  // Tiled band, door lintel and bronze roundels, set proud of the old gatehouse base.
  for(let s of [-1,1]){
   for(let i=-15;i<=15;i++)B(i,-2.42,s*5.19,.992,1.42,.13,0xffffff,k===2?17:16);
   B(0,-.32,s*5.25,32.62,.32,.38,0xc0ae8d,9);
   for(let i=-8;i<=8;i++){
    B(i*1.94,-.17,s*5.15,.24,.93,.21,0xd3bf9c);
    B(i*1.94,.73,s*5.15,.33,.21,.3,ivory)
   }
   B(0,.41,s*5.15,31.4,.16,.18,0xdeca96);
   let y=k===0?2.32:k===1?1.64:1.71, v=5.42*s;
   m.quad([-3.21*s,y,v],[3.21*s,y,v],[3.21*s,y+2.14,v],[-3.21*s,y+2.14,v],0xffffff,18+k,1,1,[0,0,s])
  }
 })
}
function crownPortal(id,x,z,size){
 const saved=seed;
 add('imperialGate'+id,x,9.28*size,z,size,size,size,0,0xffffff,-1,undefined,'',27*size);
 structures++;
 for(let s of [-1,1]){
  for(let j of (id===2?[-4,-3,-2,2,3,4]:[-3,-2,2,3])){
   lantern(x+j*(id===2?3.18:3.91)*size,(id===0?13.58:12.88)*size,z+s*5.78*size,1.24*size)
  }
  const a=x+s*(id===1?30:id===2?40:25);
  if(id===0){
   hall('walk',a,z,16.6,4.56,.94,7.06);
   hall('pavilion',x+s*39,z,10.8,8,.89,6.8);
   courtLife(x+s*22,z+5.22,'guard',s)
  }else if(id===1){
   hall('walk',x+s*22,z,11,5.2,1.05,7);
   hall('lotus',a+3*s,z,12.2,9.89,1.37,6.82);
   for(let t of [-1,1])prop('drum',a+s*(3+2.5*t),z+3,0,1.45,0xffffff,'mid',7.5)
  }else{
   hall('walk',x+s*34,z,21,6,1.14,7.7);
   hall('westhall',x+s*52,z,15.4,10,1.23,7.42)
  }
  for(let t of [-1,1]){
   let u=x+s*14.2*size;
   prop('standard',u,z+7.9*t*size,0,1.26);prop('standard',u+s*2.21,z+9*t*size,0,.91)
  }
 }
 seed=saved
}
// Paths between the compounds and the two long strips at the foot of the palace walls.
function sideWays(){
 const saved=seed;seed=8031;
 for(let s of [-1,1]){
  const x=972+147*s;
  for(let z of [312,626]){
   plane(x,z,244,7.43,z===312?0xc2b096:0xa69883,.108);
   crowd(x,z,243,0,z===312?89:69,2.4);
   coach(x,z,237,0,z===312?76:68);
   for(let i=0;i<9;i++){
    let a=972+s*(36+i*27);
    if(Math.abs(a-972-s*145)<9)continue;
    const north=z===312;
    const u=z+(north?5.4:8);
    borderGarden(a,u,north?16:21,0,north?10:8,i%5);
    grove(a+4,u,north?9.3:11,(north?[14,8,12,10,14,15,10,9,12]:[9,12,14,8,9,12,8,15,14])[i]);
    if(i%2===1)torch(a-4,u);
    else if(!north)palaceBed(a-4,u,7,5,i%6)
   }
  }
  // Leave room for the north/south streets past the gates at x=827 and 1117.
  for(let u of [103.5,186.5,269]){
   const X=972+s*u;
   plane(X,464,7.4,305,0xb5ad99,.097);
   for(let [j,z] of [343,403,463,523,583].entries()){
    let sign=((u|0)+j)%2?1:-1;
    const a=X+3.99*sign;
    const north=z-14,south=z+10;
    let treeIndex=s<0?[8,10,14,9,12][j]:[15,9,8,14,12][j];
    borderGarden(a,north,12,PI/2,treeIndex,j);
    grove(a,north+1,range(7,9.9),treeIndex);
    grove(X-4.25*sign,south+6,7.6,[9,14,12,8,10][j]);
    if(j===0||j===3)lamp(a,north+5);
    if(j===2||j===4)lamp(X-3.6*sign,south+2);
    if(u>260){
     const x=X+s*5;
     courtLife(x,south-2,(s<0?['guard','supply','library','horse','garden']:['supply','paint','guard','library','chimes'])[j],s)
    }
   }
  }
 }
 hall('veranda',783,635,18,5,1.12);courtLife(783,631,'banquet');
 courtLife(851,634,'horse');courtLife(927,634,'library');
 hall('walk',1044,635,27,5,.94);courtLife(1044,631,'chimes');
 courtLife(1142,634,'supply');courtLife(1198,634,'guard');
 courtLife(730,308,'guard');courtLife(792,308,'horse');
 courtLife(870,308,'library');courtLife(916,308,'garden');
 courtLife(1034,308,'paint');courtLife(1090,308,'guard');
 courtLife(1161,308,'tea');courtLife(1226,308,'supply');
 // West music courtyard. Music stands and petals surround the open tuning space.
 for(let [x,z] of [[873,266],[879,263],[868,271],[881,275]]){
  prop('zither',x,z,-.4);person(16,x+.7,z+1.16,1.91)
 }
 plane(876,269,13,10,0xe3aa76,.151,'courtBrocade');
 palaceBed(889,264,8,5,3);palaceBed(854,269,6,10,1);
 prop('dmCenser',883,270);torch(885,275);
 windStandard(863,274,-.17);
 seed=saved
}
model('lotusTile',m=>m.box(0,0,0,1,0,1,0xffffff,14));
model('courtBrocade',m=>m.box(0,0,0,1,0,1,0xffffff,15));
// A pair of silk tails hang from the high arm. Their displacement increases towards the free edge.
model('silkTree',m=>{
 for(const [w,y,h,c] of [[1.48,0,.25,0xa28b75],[1.14,.25,.37,stone],[.86,.62,.69,0x607071],[.32,1.31,8.58,0x9e2d1a],[.6,9.89,.32,gold],[.38,10.21,.48,0xfbe595]])
  m.box(0,y,0,w,h,w,c);
 for(let s of [-1,1]){
  m.box(s*1.24,9.23,0,2.69,.16,.17,0x713226);m.box(s*2.56,9.16,0,.29,.32,.29,gold);
  for(let i=0;i<11;i++){
   let z=i*.075, y=9.25-i*.62,u=s*(1.38+.22*Math.sin(i*.73)),t=s*(1.38+.22*Math.sin((i+1)*.73));
   m.quad([t-.81,y-.62,z+.075],[t+.81,y-.62,z+.075],[u+.81,y,z],[u-.81,y,z],0xffffff,21,1,1,[0,0,1])
  }
 }
});
function windStandard(x,z,rot=0,tint=0xffffff){
 add('silkTree',x,0,z,1,1,1,rot,tint,-1,undefined,'mid',5);
 pool(x,z,1.35,1.1,.74)
}
function vermilionWay(){
 const saved=seed;seed=87123;
 // The three thresholds have different aprons, uninterrupted along the walk axis.
 for(let [x,z,w,d] of [[972,643,39,28],[972,302,37,27],[1385,0,47,25]]){
  plane(x,z,w,d,0xb2a085,.127);
  plane(x,z,8,d+.03,0xe6d6b8,.151,'lotusTile');
  for(let t of [-1,1]){
   let a=x+t*(w*.5+3.2);
   for(let q of [-1,1]){
    let p=z+q*(d/2-2.1);
    palaceBed(a,p,6.8,8.4,z===302?1:z===643?4:2);
    grove(a+3*t,p+q,10.8,z===302?14:9);
    borderGarden(a+7*t,p-2*q,12.4,0,12,z===643?1:4);
    lamp(a-3.4*t,p+3*q);
    if(q>0)windStandard(a-4.77*t,p,-.19*t)
   }
   plane(x+t*8,z,1.35,d,0xc4ac87,.151,'lotusTile');
   plane(x+t*(w*.5-.35),z,.64,d,0x677275,.151)
  }
 }
 // Light and dark curbs keep the passage legible in both directions.
 plane(972,472,19,315,0xc7af8d,.105);
 for(let s of [-1,1]){
  plane(972+s*6.55,472,1.6,315,0xd2c094,.134,'lotusTile');
  plane(972+s*5.39,472,.56,315,0x647274,.133);
  plane(972+s*7.51,472,.32,315,0x6b7073,.133);
  plane(972+s*8.74,472,2.1,315,0xb2a381,.125);
  for(let i=0;i<18;i++){
   let z=321+i*17.5;
   if([373,433,493,553,613].some(t=>Math.abs(t-z)<5))continue;
   pool(972+s*9.91,z,4.9,7.3,.43);
   for(let j=0;j<9;j++)flora(972+s*range(9.42,10.8),z+range(-3,3),range(.65,1.48),pick([97,99,102,98]))
  }
 }
 // The street borders reference the neighbouring courts. Openings align with the cross streets.
 function bank(side,from,to,trees,stoneEdge=false){
  let x=972+side*14.6,l=to-from,z=(from+to)/2;
  plane(x,z,9.8,l,0x92a252,.091,'grass');
  if(stoneEdge){
   plane(x-side*3.31,z,1.68,l-.71,blue,.122,'water');
   for(let t of [-1,1])cube(x-side*3.31+t*.98,.014,z,.27,.37,l,0xb2a797,0,'mid');
  }
  for(let [dz,h,type] of trees){
   let p=x+side*range(-.96,2.3),v=from+dz;
   grove(p,v,h,type);
   for(let i=0;i<24;i++){
    let u=x+range(-2.33,3.78)*side,b=v+range(-4.1,4.1);
    flora(u,b,range(1.,2.),pick(type===14?[99,98,97,102]:[100,97,99,103]));
    if(i<9)add('cube',u,range(.2,4.5),b,.144,.049,.09,0,pick([0xffd09d,0xffc0c5,0xffe9c8]),-2,undefined,'bush')
   }
  }
 }
 // Near the gate, foreign mounts and the first tuning of bells.
 bank(-1,580,608,[[4,10,12],[11,8,9],[23,9,9]],true);
 bank(1,582,609,[[2,11,15],[13,8,14],[25,10,9]]);
 courtLife(994,591,'chimes');courtLife(951,597,'horse',-1);
 hall('walk',950,585,11,4.18,.89,0,PI/2);
 prop('dmCenser',992,597);windStandard(962,618,.4);windStandard(982,618,-.4);
 grove(958,622,10,9);grove(988,624,9,14);
 // A pause at the horse pool, and a raised watch facing the astronomers.
 bank(1,560,575,[[4,11,15],[12,9,9]],true);
 bank(-1,560,576,[[2,9,10],[7,7,14],[13,11,10]]);
 prop('gardenRock',987,564);courtLife(991,566,'horse');
 hall('lotus',951,567,8.55,6,.97);
 courtLife(951,572,'library',-1);lamp(953,561);
 bank(-1,523,548,[[5,11,12],[16,9,15],[22,9,12]],true);
 bank(1,522,548,[[4,10,14],[15,9,8],[23,11,9]]);
 hall('veranda',994,531,12,6,1.06,0,-PI/2);
 prop('stele',951,537);courtLife(951,542,'paint');
 // Ministry crossing, document cases and shaded waiting bays.
 bank(-1,500,516,[[4,9,14],[8,12,9],[14,7,8]]);
 bank(1,501,516,[[6,12,8],[13,10,14]],true);
 for(let s of [-1,1]){
  windStandard(972+s*10.8,497,-.46*s);
  courtLife(972+s*21,508,s>0?'library':'tea',s);
  torch(972+10*s,488)
 }
 bank(1,462,486,[[3,8,9],[14,11,12],[21,9,15]]);
 bank(-1,461,487,[[5,10,10],[12,8,8],[21,8,9]],true);
 courtLife(993,479,'paint',-1);prop('dmCenser',991,465);prop('screen',951,467);
 hall('walk',950,479,13,4,.92,0,PI/2);
 // Text-bearing screens under flowering trees, leading into the guard precinct.
 bank(1,439,454,[[4,10,12],[8,7,14],[13,8,8]]);
 bank(-1,439,454,[[3,9,9],[10,11,9],[14,7,14]]);
 courtLife(950,448,'library');grove(954,441,11.8,9);
 courtLife(993,447,'tea');borderGarden(992,452,8,0,8,2);
 bank(-1,404,427,[[2,8,14],[13,11,14],[20,9,9]],true);
 bank(1,404,427,[[5,10,15],[16,9,15],[21,8,14]]);
 courtLife(950,417,'horse');hall('pavilion',994,419,8.4,6,.89);
 bank(1,381,395,[[3,12,14],[8,9,8],[13,8,9]],true);
 bank(-1,380,394,[[2,8,8],[8,12,9],[13,9,12]]);
 courtLife(992,387,'guard');courtLife(951,388,'chimes');
 // The approach to Chengtian. White rails turn inward to frame the drums on the wall.
 bank(1,342,368,[[2,11,10],[11,10,15],[20,10,8]],true);
 bank(-1,341,367,[[5,10,14],[14,8,12],[23,12,10]]);
 for(let s of [-1,1]){
  const x=972+16*s;
  windStandard(x-s*6,362,.26*s);
  courtLife(972+s*20,356,s>0?'library':'guard',s);
  palaceBed(x,326,11,12,s===1?1:2);rail(x-6*s,.06,326,12,PI/2);
  prop('dmCenser',x-5*s,318);windStandard(x+2*s,336,-.26*s);
  grove(x+s*7,331,11.6,s<0?9:14);
  for(let j=0;j<7;j++)person(j%3?84:8,972+7.97*s,318+2.4*j)
 }
 // Cross streets and small side lanes of the government precinct.
 for(let z of [373,433,493,553,613])for(let s of [-1,1]){
  let u=972+139*s;
  plane(u,z,261,9.6,0xac9e91,.103);
  plane(u,z,261,1.34,0xd1c8b7,.119,'lotusTile');
  for(let a of [41,79,124,169,208,249]){
   let v=972+s*a,t=(a+Math.floor(z/60)+s+9)%3-1;
   grove(v,z-4.9,range(6.6,9.2),[14,10,9][1+t]);
   borderGarden(v,z+5.1,9,0,t===0?8:15,(a+z)%5);
   if(t===0)lamp(v-1.7,z+4.9)
  }
 }
 seed=saved
}
