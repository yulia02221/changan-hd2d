'use strict';
// Measured in scene units. Each line corresponds to a specific north hall, wing or gallery.
// Drawings are conjectural. Profile, bays, eave height, rise, truss finish, window & side treatment.
const yamenDrawings=[
 [ // 中书外省：双层藏阁，水榭，缮写直房
  ['books',7,5.6,4,'ink','folio','shelf'],['pyramid',5,4.2,3,'celadon','open','blind'],['gable',3,4.5,2.5,'oat','desk','fan']],
 [ // 右武卫：正中留门，两面列栅
  ['wings',7,6.6,3.6,'guard','pass','arrow'],['drum',3,6,3.7,'iron','slit','arrow'],['gable',5,4.9,2.7,'bark','stable','vent']],
 [ // 司农寺：架空粮廒、分仓、卸粮廊、仓籍
  ['vent',5,6.5,3.6,'oat','silo','vent'],['sheds',4,5.4,3.2,'bark','bin','strap'],['gable',4,4.2,2.2,'bark','open','rack'],['hip',3,4.6,2.6,'ink','desk','shelf']],
 [ // 宗正寺：谱牒楼，北库，东廊
  ['lantern',5,5.8,3.3,'wine','moon','shelf'],['gable',5,5.4,3.2,'ink','folio','strap'],['break',7,4,2.5,'plum','open','blind']],
 [ // 鸿胪寺：折檐正厅，两翼帷廊
  ['ceremony',7,6.2,4.7,'vermilion','silk','fan'],['break',5,4.3,2.3,'saffron','open','cloth'],['hip',5,4.6,2.8,'celadon','open','blind']],
 [ // 四方馆：双檐迎宾，递牒廊，驿舍
  ['crown',3,5.2,4,'sea','silk','moon'],['clerestory',7,4.6,2.6,'oat','desk','shelf'],['gable',5,4.8,3,'bark','blind','fan']],
 [
  ['signal',3,6,3.8,'iron','slit','strap'],['vent',7,5.6,3.2,'bark','stable','rack']],
 [
  ['lantern',5,6.2,3.7,'ink','folio','fan'],['vent',5,4.8,2.6,'oat','desk','shelf'],['gable',4,3.9,2,'wine','open','rack']],
 [
  ['stars',3,6.1,4.8,'night','moon','moon']],
 [
  ['books',5,4.9,3.2,'saffron','blind','fan'],['crown',3,4.5,3.4,'celadon','open','cloth'],['hip',4,4.7,2.9,'oat','stable','vent']],
 [
  ['drum',5,6.2,3.7,'guard','pass','strap'],['lantern',3,5.2,3.2,'iron','slit','arrow']],
 [
  ['sheds',8,5.9,3.6,'bark','open','rack'],['smoke',3,5.6,3,'clay','kiln','vent'],['pyramid',3,5.5,3.4,'oat','slit','strap']],
 [
  ['hip',7,6.8,4.7,'iron','bar','arrow'],['gable',3,5,2.9,'wine','slit','strap'],['gable',8,4.5,2.6,'iron','open','arrow']],
 [
  ['sheds',6,5.3,3.8,'oat','stable','rack'],['gable',3,4.1,2.4,'ink','blind','strap'],['vent',5,4.8,2.6,'bark','stable','vent']],
 [
  ['ceremony',5,4.6,3.3,'plum','open','cloth']],
 [
  ['clerestory',7,5.8,3.7,'sea','moon','fan'],['books',3,5.4,3.1,'plum','folio','shelf'],['pyramid',3,4.5,3.7,'saffron','open','blind']],
 [
  ['break',7,5.7,3.6,'guard','bar','arrow'],['signal',3,4.8,3.6,'night','slit','vent']],
 [
  ['wings',9,7.4,4.9,'vermilion','folio','fan'],['hip',9,4.6,2.1,'sea','open','rack'],['break',9,4.6,2.6,'wine','open','blind']],
 [
  ['hip',3,5.1,3.2,'iron','stable','strap'],['wings',5,5.6,3.6,'saffron','open','rack']],
 [
  ['break',9,6.1,4.4,'sea','silk','moon'],['bell',3,6.3,4.2,'vermilion','bar','cloth']],
 [
  ['pyramid',5,6.3,5.1,'celadon','open','cloth'],['hip',5,5.4,3.7,'wine','moon','fan']],
 [
  ['gable',4,4.6,2.9,'clay','stable','vent'],['drum',3,4.3,3.1,'bark','slit','strap'],['books',5,4.8,2.5,'guard','blind','arrow']],
 [
  ['clerestory',5,5.4,3.5,'celadon','open','blind'],['gable',5,4.3,3.1,'night','desk','fan']],
 [
  ['vent',7,5.3,3.4,'plum','weave','cloth'],['hip',5,5.4,3.4,'saffron','folio','shelf'],['break',5,4.2,2.4,'wine','open','cloth']],
 [
  ['crown',5,6,4.4,'plum','moon','blind'],['gable',5,4.6,2.8,'ink','open','rack'],['pyramid',3,4.8,3.5,'celadon','open','cloth']],
 [
  ['smoke',4,5.4,4.3,'clay','kiln','strap'],['vent',6,4.9,2.8,'oat','open','vent']],
 [
  ['lantern',5,5.1,3.1,'sea','folio','shelf'],['hip',3,5.6,4.2,'saffron','open','blind'],['gable',3,4.5,2.9,'plum','desk','fan']],
 [
  ['smoke',3,5,3.4,'iron','kiln','arrow'],['gable',5,6.4,3.5,'guard','silo','strap']],
 [
  ['books',5,5.7,3.8,'iron','bin','strap'],['gable',4,5.5,3.4,'clay','bin','vent'],['hip',5,5.5,3.1,'bark','silo','strap']],
 [
  ['ceremony',9,7.9,5.7,'wine','shrine','strap'],['hip',9,5.1,2.9,'vermilion','open','blind'],['gable',9,5.1,2.7,'wine','open','cloth']]
];
// Tile, lacquer, bracket course, wall finish, textile.
const officeFinishes={
 ink:[0x38445a,0x672c24,0x47615f,0xf2deb8,0x456b7e],
 sea:[0x245566,0xa92e1c,0x286e68,0xffdeae,0xc14d2e],
 celadon:[0x286156,0x973122,0x427674,0xffdeb0,0x327a83],
 plum:[0x45445a,0x88272b,0x293f59,0xefc591,0xa23941],
 wine:[0x383f50,0x922623,0x245956,0xe7b47d,0x932328],
 guard:[0x35485b,0x982e1b,0x373c41,0xc58e5e,0xb0331f],
 iron:[0x444551,0x643229,0x254656,0xc5b697,0x30576e],
 saffron:[0x405875,0x98321e,0x376254,0xf4db9a,0xde8b25],
 night:[0x293858,0x6e2423,0x185563,0xe5c697,0x294a88],
 bark:[0x5f534a,0x774328,0x55322a,0xba824d,0x885636],
 oat:[0x575e50,0x89482a,0x76442e,0xf0ca87,0xd49235],
 clay:[0x715249,0x5b3023,0x693f2e,0xc7814a,0xa8532e],
 vermilion:[0x334760,0xb9371c,0x256575,0xffde9d,0xc13c23]
};
function placeBureau(id,index,kind,x,z,w,d,y,r){
 const plan=yamenDrawings[id][index],name='bureau'+id+'_'+index+'_'+kind;
 if(!plan)throw Error('Missing drawing '+name);
 const height=(plan[2]+plan[3]+(['books','lantern','signal','stars','drum','bell'].includes(plan[0])?4:0))/8;
 for(let low of [true,false])model(name+(low?'L':''),m=>{
  drawBureau(m,plan,w,d,low,id);
  // Keep the engine's 10 × 7 collision footprint and the original ground clearance.
  for(let i=0;i<m.v.length;i+=3){m.v[i]*=10/w;m.v[i+1]/=height;m.v[i+2]*=7/d}
 });
 add(name,x,y,z,w/10,height,d/7,r,0xffffff,-1,undefined,'@'+name+'L',Math.max(w,d));structures++;
 if(plan[6]!=='vent'&&kind!=='walk')for(let s of [-1,1]){
  let a=s*(w*.5-.55),b=d*.5+1;
  lantern(x+a*Math.cos(r)+b*Math.sin(r),y+plan[2]-2.22,z+b*Math.cos(r)-a*Math.sin(r),Math.min(1.48,plan[2]*.19))
 }
}
function drawBureau(m,plan,w,d,low,id){
 const [style,bays,H,rise,palette,front,side]=plan;
 const [tile,wood,paint,wall,silk]=officeFinishes[palette];
 const B=(...a)=>m.box(...a),dark=0x452522,bronze=0xc99a54,raf=0xe6ba86;
 const plain=['oat','bark','clay'].includes(palette);
 const solid=front!=='open'&&front!=='pass',granary=front==='silo'||front==='bin';
 const W=w*.5,D=d*.5,bay=w/bays,base=granary?1.04:solid?.54:.12;
 const wing=style==='wings',e=plain?1.05:Math.min(1.94,d*.22);
 if(granary&&!low){
  for(let t of [-1,1])for(let i=0;i<=bays;i++){
   const a=i*bay-W;
   B(a,0,t*D,.7,.73,.7,0xbca47d,9);B(a,.71,t*D,.98,.18,.98,ink)
  }
  B(0,.84,0,w+1,.25,d+1,wood,8)
 }else B(0,.01,0,w+.98,base,d+1,0xc7b395,9);
 if(solid)B(0,base,0,w-.83,H-base-.55,d-.95,wall,granary?8:10);
 if(low){
  if(!solid)B(0,H-.9,0,w,.9,d,wood);
 }else{
  // Run the frame around every elevation, including side gables and the wall facing the next street.
  for(let face=0;face<4;face++){
   let flank=face>1,s=face%2?-1:1;
   let width=flank?d:w,N=flank?(d>8?3:2):bays,A=width/N,O=flank?W:D;
   const put=(u,y,v,a,b,c,color,mode=0)=>{
    if(b<=0||a<=0)return;
    if(flank)B(s*(O+v),y,u,c,b,a,color,mode);
    else B(u,y,s*(O+v),a,b,c,color,mode)
   };
   put(0,H-.97,0,width+.86,.46,.56,wood,8);
   put(0,H-.42,.36,width+1.5,.23,.48,paint);
   put(0,H-.2,.55,width+1.76,.09,.86,plain?raf:gold);
   for(let j=0;j<=N;j++){
    let a=j*A-width*.5,u=a+A*.5;
    if(!flank||j>0&&j<N){
     put(a,base,0,.39,H-base-.71,.43,wood,8);
     put(a,base,0,.57,.26,.62,0xd0b48b,9);
     put(a,H-1.41,.09,.71,.33,.7,wood);
     put(a,H-1.13,.23,1.24,.21,.93,paint);
     put(a,H-.87,.36,.42,.43,1.14,plain?wood:bronze)
    }
    if(j===N)continue;
    let mid=Math.abs(u)<A*.53;
    let span=A-.34;
    if(!plain){
     put(u,H-.96,.32,span*.77,.21,.13,paint);
     put(u,H-.93,.41,.42,.15,.08,gold)
    }
    if(front==='open'||front==='pass'){
     if(flank||mid)continue;
     if(side==='cloth'||side==='blind')valance(u,span,side==='blind');
     if(side==='rack'&&face)put(u,1,.03,span,.19,.2,paint);
     if(side==='arrow'&&face)for(let k=-2;k<=2;k++)put(u+k*span*.18,.11,0,.12,1.02,.16,wood);
     if(!mid&&face&&side!=='rack')put(u,1.11,0,span,.15,.17,wood);
     continue
    }
    if(granary){
     put(u,base+.23,-.41,span,H-base-1.54,.17,0x98512a,8);
     for(let k=0;k<5;k++)put(u+(k-2)*span*.18,base+.37,-.26,.097,H-base-1.71,.15,dark);
     for(let b of [base+.57,H-1.64])put(u,b,-.21,span,.18,.23,paint);
     if(!face&&(mid||front==='bin'))door(u,span*.7,true);
     else put(u,H-1.97,-.06,span*.54,.64,.16,ink);
     continue
    }
    if(front==='stable'){
     put(u,base,-.39,span,H-base-1,.26,dark,8);
     if(!face){
      for(let k=0;k<6;k++)put(u+(k-2.5)*span*.16,base,-.12,.26,1.15,.2,0xb36b39,8);
      put(u,base+1,-.02,span,.21,.32,paint);put(u,base+.26,.18,span,.47,.66,0x9f6234);
      put(u,base+.75,.2,span*.93,.14,.42,0xd7aa4d)
     }else vent(u,span);
     continue
    }
    if(!face&&(mid||front==='shrine'||front==='kiln'&&j===0)){
     door(u,span,false);continue
    }
    const treatment=face?((side==='fan'||side==='moon')&&!mid?(side==='fan'?'blind':'folio'):side):front;
    if(treatment==='slit'||treatment==='arrow'||treatment==='vent'||treatment==='strap'){
     vent(u,span);continue
    }
    if(treatment==='moon'||treatment==='fan'){
     const R=Math.min(span*.37,(H-base-1.9)*.39);
     let y=(H+base-.6)*.5;
     for(let k=-6;k<=6;k++){
      let f=Math.sqrt(1-k*k/43)*R*2,b=y+R*(k-.5)/6.5;
      put(u,b,-.24,f+.27,R*.16,.19,wood);
      put(u,b,-.12,f,R*.16,.09,0xedc68f,10)
     }
     for(let k=-2;k<=2;k++){
      let h=Math.sqrt(1-k*k/9)*R;
      put(u+k*R/3,y-h,-.02,.08,2*h,.09,dark)
     }
     put(u,y,-.02,2*R,.085,.14,paint);
     put(u,base+.16,-.21,span,.42,.53,wood,8);
     put(u,y-R-.24,-.06,2*R+.58,.13,.34,wood);
     continue
    }
    let sill=base+(treatment==='desk'?.81:1.31);
    put(u,sill-.17,-.36,span,H-sill-.9,.21,dark,8);
    let panes=treatment==='bar'||treatment==='folio'?3:2;
    for(let k=0;k<panes;k++){
     let f=span*(k+.5)/panes-span*.5;
     put(u+f,sill,-.21,span/panes-.12,H-sill-1.28,.13,0xffc474,6)
    }
    put(u,sill-.25,-.08,span,.18,.71,wood);
    if(treatment==='silk'||treatment==='blind'||treatment==='weave'||treatment==='cloth')valance(u,span,treatment==='blind');
    if(treatment==='desk'||treatment==='shelf'){
     put(u,sill-.23,.29,span,.19,.85,paint);
     for(let k=0;k<4;k++)put(u+(k-1.5)*.41,sill-.03,.26,.3,.28+.17*(k%3),.47,k%2?raf:silk)
    }
    if(treatment==='bar')for(let k=-3;k<=3;k++)put(u+k*span*.125,sill,-.07,.09,H-sill-1,.11,dark);
    if(treatment==='weave')for(let k=-1;k<=1;k++)put(u+k*span*.27,.88,.37,span*.26,2.38+k*.22,.056,[silk,raf,paint][k+1],11)
   }
   function door(u,span,locked){
    const y=base+.06,h=H-base-1.15;
    put(u,y,-.27,span,h,.36,dark);
    for(let k of [-1,1]){
     const p=u+k*span*.233;
     put(p,y+.07,-.05,span*.44,h-.21,.12,locked?0x743c1e:wood,12);
     if(!locked)put(p,y+h*.59,.036,span*.33,h*.29,.11,0xffba6a,6);
     put(u+k*.23,y+1.44,.086,.19,.28,.15,gold)
    }
    if(locked)for(let k of [1.27,2.42])put(u,y+k,.05,span,.24,.14,ink)
   }
   function vent(u,span){
    put(u,H-2.49,-.27,span*.77,1.02,.24,ink);
    for(let k=0;k<4;k++)put(u,H-2.44+k*.25,-.11,span*.85,.11,.35,wood,8);
    put(u,base+.12,-.28,span,.54,.43,0x898173,9);
    if(side==='strap')for(let k of [1.52,2.67])put(u,base+k,-.29,span,.21,.42,paint)
   }
   function valance(u,span,blind){
    if(blind){
     for(let k=0;k<10;k++)put(u,H-1.25-.14*k,.24,span,.13,.07,k%3?0xd09b59:0xab7842)
    }else for(let k=-3;k<=3;k++){
     let h=.68+.07*k*k;
     put(u+k*span/7,H-1.03-h,.29,span/7,h,.07,silk,11);
     put(u+k*span/7,H-1.05-h,.34,span/7,.09,.04,gold)
    }
   }
  }
 }

 // The same ridge, upper storey and flanking masses appear in the lightweight silhouette.
 const topW=w+2*e,topD=d+2*e;
 B(0,H-.07,0,w+e*.96,.22,d+.96*e,wood,8);
 function cap(x,y,width,depth,ridge,hip=.61){
  const begin=m.v.length;
  if(hip>=1)gabled(m,y,width,depth,ridge,tile,wall,low);
  else roof(m,y,width,depth,ridge,tile,!plain,hip,low);
  for(let i=begin;i<m.v.length;i+=3)m.v[i]+=x;
  if(!low&&!plain&&hip>.17&&hip<1)for(let s of [-1,1]){
   let a=x+s*width*.5*hip;
   B(a,y+ridge,.01,.56,.72,.47,paint);B(a+s*.24,y+ridge+.64,0,.34,.51,.37,bronze)
  }
 }
 function upper(u,width,depth,y,height,panes,feature){
  let top=y+height;
  if(feature!=='empty')B(u,y,0,width,height,depth,feature==='stack'?wall:wood,8);
  if(low)return;
  B(u,y,0,width+.95,.38,depth+.96,paint);
  B(u,top-.26,0,width+1.37,.27,depth+1.39,paint);
  for(let t of [-1,1]){
   const v=t*(depth/2+.03);
   for(let i=0;i<panes;i++){
    const span=width/panes,a=u+(i+.5-panes/2)*span;
    if(feature!=='empty')B(a,y+.64,v,span*.73,height-1.17,.14,feature==='louver'?ink:0xffcb7a,feature==='louver'?7:6);
    B(a-.45*span,y+.26,v,.25,height-.56,.27,wood,8)
   }
   for(let i=0;i<3;i++){
    const a=depth*(i-1)/3;
    if(feature!=='empty')B(u+t*(width/2+.03),y+.53,a,.13,height-.98,depth*.23,feature==='louver'?ink:0xffbf69,feature==='louver'?7:6)
   }
   if(feature==='louver')for(let j=0;j<4;j++)B(u,y+.74+j*.23,v+t*.21,width,.11,.27,wood);
   if(height>3.5){
    for(let k=0;k<=panes*3;k++)B(u+width*(k/(panes*3)-.5),y+.13,v+t*.77,.11,.92,.11,wood);
    B(u,y+.96,v+t*.77,width+.22,.14,.22,bronze);
    B(u,y-.19,0,width+1.6,.26,depth+1.86,wood);
    B(u+t*(width/2+.6),y+.87,0,.16,.15,depth+1.72,wood)
   }
  }
 }
 switch(style){
  case 'gable':cap(0,H,topW,topD,rise,1);break;
  case 'hip':cap(0,H,topW,topD,rise,plain?.78:.59);break;
  case 'sheds':{
   const n=bays>6?3:2,a=w/n;
   for(let j=0;j<n;j++)cap(a*(j+.5-n/2),H+(j%2)*.44,a+.99,topD,rise,1);
   break
  }
  case 'smoke':{
   cap(0,H,topW,topD,rise,.87);
   for(let j=0;j<(id===25?2:1);j++){
    const x=(id===27?1:-1)*(.26-j*.26)*w,y=H+rise+1.47-1.6*j;
    B(x,H-.12,0,1.65,y-H,1.67,0x975a42,9);
    B(x,y-.19,0,2,.39,2,ink);B(x,y+.19,0,1.53,.04,1.52,0x392a23);
    if(!low)for(let k of [.72,1.56])B(x,y-k,0,1.76,.14,1.78,0xd19476,9)
   }
   break
  }
  case 'vent':case 'clerestory':{
   let vent=style==='vent',width=w*(vent?.74:.64),depth=d*.47;
   cap(0,H,topW,topD,rise*.62,vent?1:.78);
   upper(0,width,depth,H+rise*.31,2.07,bays,vent?'louver':'glass');
   cap(0,H+rise*.31+2.07,width+2,depth+2.28,rise*.59,vent?1:.67);break
  }
  case 'pyramid':case 'crown':{
   const raised=style==='crown';
   if(raised){
    cap(0,H,topW,topD,rise*.61,.31);
    upper(0,w*.68,d*.69,H+.83,1.82,3,'glass')
   }
   const y=H+(raised?2.61:0);
   cap(0,y,topW*(raised?.79:1),topD*(raised?.79:1),rise,.03);
   for(let i=0;i<5;i++)B(0,y+rise+i*.23,0,.98-.16*i,.24,.98-.16*i,i%2?gold:paint);
   break
  }
  case 'ceremony':{
   cap(0,H,topW,topD,rise*.63,.78);
   upper(0,w*.92,d*.82,H+.91,2.32,bays,'glass');
   cap(0,H+3.17,w+.43,d+.68,rise,.68);
   if(!low)for(let s of [-1,1])for(let i=-3;i<=3;i++){
    let a=w*i*.11,z=s*(D+.66);
    B(a,H-1.32,z,1.54,.31,.27,bronze);
    B(a,H-1.28,z+s*.11,1.22,.23,.18,paint)
   }
   break
  }
  case 'break':case 'wings':{
   let width=w*(wing?.43:.35),depth=d*(wing?.88:.69);
   cap(0,H,topW,topD,rise*.67,.87);
   upper(0,width,depth,H+rise*.35,wing?2.94:1.64,wing?3:1,'glass');
   cap(0,H+rise*.35+(wing?2.94:1.64),width+3,depth+3.2,rise,wing?.45:.19);
   if(wing)for(let t of [-1,1]){
    let u=t*w*.384;
    upper(u,w*.16,d*.6,H+.65,1.66,1,'glass');
    cap(u,H+2.3,w*.19+1.56,d*.68+1.16,rise*.57,.12)
   }
   break
  }
  case 'stars':case 'bell':case 'signal':{
   let astro=style==='stars';
   cap(0,H,topW,topD,rise*.53,.44);
   const y=H+rise*.38;
   upper(0,w*.75,d*.74,y,4.46,3,astro?'glass':'empty');
   if(style==='signal'){
    cap(0,y+4.46,w+1.43,d+1.63,rise*.7,.45);
    upper(0,w*.53,d*.61,y+5.57,3.45,3,'empty');
    cap(0,y+9,w*.71+1.24,d*.8+1,rise*.74,.15);
   }else{
    const r=Math.min(w,d)*.69;
    radial(m,y+4.3,r,rise,astro?8:6,tile,bronze,low);
    if(!low&&astro)for(let j=0;j<24;j++){
     let a=j*TAU/24;
     B(Math.sin(a)*2.34,y+rise+5.09+Math.cos(a)*2.34,0,.57,.53,.29,j%6?bronze:gold)
    }
    if(!astro)for(let k=0;k<6;k++)B(0,y+1.1+k*.47,0,2.33-k*.27,.48,2.34-k*.27,k%2?0x645732:0x806e38)
   }
   break
  }
  case 'books':case 'drum':case 'lantern':{
   const broad=style==='books',post=style==='drum',h=post?3.74:4.32;
   const a=w*(broad?.88:post?.62:.73),b=d*(broad?.82:.73);
   cap(0,H,topW,topD,rise*.66,.78);
   upper(0,a,b,H+1.35,h,broad?bays:3,broad?'stack':'glass');
   cap(0,H+1.35+h,a+2.77,b+3.36,rise,broad?.74:post?.39:.14);
   if(!low&&post)for(let t of [-1,1])B(t*(a*.43),H+1.13,b*.5+.81,.95,1.85,.96,0xfda637,4);
   break
  }
 }
}
// The lane view faces the back walls. Give each precinct a continuous stone sill, a sloping tile cap,
// and service entries with through openings. Structural work stays clear of the three walking axes.
function bureauBoundaries(id,x,z){
 const i=Math.floor(id%15/5),j=id%5,half=32+2*((i+j)%3);
 const [style,,,,palette]=yamenDrawings[id][0];
 const [tile,wood,paint,wall,silk]=officeFinishes[palette];
 const military=['iron','guard'].includes(palette),rustic=['bark','oat','clay'].includes(palette);
 const spacing=military?6:rustic?11:8;
 function fence(length,a,b,r){
  const name='courtSill'+palette+'_'+length;
  if(!types[name])model(name,m=>{
   const B=(...parts)=>m.box(...parts);
   // Existing walls extend to y=2.75. Only cover their outer surfaces, without introducing a second collision.
   B(0,.04,0,length,.53,1.13,0x9f8c7c,9);
   B(0,.54,0,length,.11,1.26,0xb4a291,9);
   B(0,2.14,0,length,.22,1.11,wood,8);
   B(0,.66,0,length,1.47,.95,military?0xb78369:wall,10);
   const count=Math.round(length/spacing),w=length/count;
   for(let k=0;k<=count;k++){
    const p=(k-count/2)*w;
    B(p,.1,0,.48,2.38,1.24,wood,8);
    B(p,.1,0,.69,.65,1.35,0xab9780,9);
    B(p,2.16,0,.86,.25,1.51,paint);
    if(k===count||rustic)continue;
    if(military){
     const u=p+w*.5;
     B(u,.86,0,1.9,1.16,1.04,0x57291c);
     for(let l=-2;l<=2;l++)B(u+l*.33,1,0,.16,.86,1.07,wood)
    }else{
     for(let l=0;l<2;l++)B(p+w*.5,.79+l*1.14,0,w-1.21,.07,1.01,0xb08962);
     for(let e of [-1,1])B(p+w*.5+e*(w*.5-.6),.81,0,.077,1.15,1.01,0xb08962)
    }
   }
   for(let t of [-1,1]){
    let L=length/2+.34;
    m.quad([-L,2.69,t*.92],[L,2.69,t*.92],[L,3.24,0],[-L,3.24,0],tile,1,length*4,4,[0,.84,t*.55]);
    B(0,2.57,t*.88,length+.68,.13,.16,0x344149)
   }
   B(0,3.16,0,length+.36,.16,.18,tile)
  });
  add(name,a,0,b,1,1,1,r,0xffffff,-1,undefined,'mid',length*.51);
 }
 fence(2*half,x,z-23,0);
 for(let s of [-1,1]){
  fence(half-4.5,x+s*(half+4.5)*.5,z+23,0);
  const gx=x+s*half;
  for(let t of [-1,1])fence(20,gx,z+t*13,PI/2);
  const gate='gateSide'+palette+(s>0?'East':'West');
  const tall=military||s<0&&!rustic,lintel=tall?4.27:3.82;
  if(!types[gate])model(gate,m=>{
   for(let side of [-1,1]){
    const u=side*3.08;
    m.box(u,0,0,.48,lintel,1.21,wood,8);
    m.box(u,0,0,.85,.59,1.46,0xb9a288,9);
    m.box(u,lintel-.82,0,1.34,.26,1.42,paint);
    m.box(u,lintel-.6,0,.83,.28,1.77,wood,8);
    if(tall){
     m.box(u,lintel-.33,0,1.66,.25,1.92,paint);
     m.box(u,lintel-.44,0,1.15,.12,1.87,0xdfb267)
    }
   }
   m.box(0,lintel-.69,0,6.6,.45,.75,wood,8);
   m.box(0,lintel-.21,0,7.6,.24,1.71,paint);
   if(rustic)gabled(m,lintel,8.24,2.96,1.54,tile,wall,false);
   else roof(m,lintel,8.42,3.25,tall?1.76:1.32,tile,military,tall?.74:.55,false)
  });
  add(gate,gx,0,z,1,1,1,s*PI/2,0xffffff,-1,undefined,'mid',5);
  for(let q of [-1,1])lantern(gx+s*.99,lintel-1.73,z+q*2.84,.79);
 }
}
