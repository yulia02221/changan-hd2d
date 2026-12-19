'use strict';
// Elevations read left to right as seen from outdoors. The rear and each return
// are designed independently. x = mullions, m = octagonal window, s = mountain
// panel, d = doors, l = reed blind, b = balustrade, v = canopy, o = open,
// p = panelled plaster, f = brocade and q = high ventilation grille.
// Dimensions and joinery are interpretive, not archaeological measurements.
const pavilionPlans={};
function pavilionPlan(name,roofline,glaze,front,back,left,right,profile,depth=1){
 pavilionPlans[name]={roofline,glaze,front,back,left,right,profile,depth}
}
const pavilionColours={
 lake:[0x24645a,0x9e3426,0x3d807b,0xf0d698,0x872229],
 plum:[0x4b3c62,0x852337,0x523750,0xffdfb7,0xb14343],
 amber:[0x424557,0xa44125,0x256763,0xffe5b4,0xe88b3e],
 indigo:[0x273f64,0x812925,0x25506c,0xffd09b,0x29756c],
 fern:[0x266941,0x773426,0x265242,0xffdfb8,0xeba241],
 cinnabar:[0x30455a,0xb13022,0x175851,0xffe2b3,0xbd2326],
 pine:[0x315456,0x592938,0x457074,0xe6b47d,0x11847f],
 bronze:[0x393f45,0x753025,0x734027,0xe2b687,0xb84c26]
};
// Axis aligned local frame. Used for north walls, side facades and cross roofs.
function wingFrame(m,x,y,z,k){
 const c=[1,0,-1,0][k],s=[0,1,0,-1][k];
 const turn=([u,v,w])=>[u*c+w*s,v,w*c-u*s];
 const local=([u,v,w])=>[x+u*c+w*s,y+v,z+w*c-u*s];
 return {
  box(u,v,w,a,b,d,t,mode){m.box(...local([u,v,w]),s?d:a,b,s?a:d,t,mode)},
  quad(a,b,d,e,t,mode,du,dv,n){m.quad(local(a),local(b),local(d),local(e),t,mode,du,dv,n?turn(n):null)}
 }
}
// Most relief is on timber panels. Use a single face for the painted parts,
// keeping the deep window reveals, sills, posts and structural beams in 3D.
function wingFacade(m,w,h,bays,pal,low,side=false){
 const [tile,wood,paint,wall,silk]=pal,step=w/bays.length;
 const B=(...p)=>m.box(...p);
 const flat=(x,y,z,a,b,t,mode=0)=>m.quad([x-a/2,y,z],[x+a/2,y,z],[x+a/2,y+b,z],[x-a/2,y+b,z],t,mode,mode===6||mode===12?1:a*5,mode===6||mode===12?1:b*4,[0,0,1]);
 const post=h>6?.53:h<4?.28:.39;
 B(0,h-.66,0,w+.2,.6,.47,wood,8);
 if(!low){
  B(0,h-.27,.53,w+.83,.26,.51,paint);
  B(0,h-.19,.82,w+.85,.09,.11,0xffda87);
  B(0,h-.92,.03,w+.23,.29,.4,paint);
 }
 for(let i=0;i<=bays.length;i++){
  const a=i*step-w/2;
  if(!side||i!==0&&i!==bays.length){
   B(a,0,0,post,h-.5,post,wood,8);
   if(!low){
    B(a,.014,0,post+.24,.23,post+.24,stone,9);
    B(a,h-1.02,.04,post+.24,.29,.58,wood);
    B(a,h-.74,.23,post+.62,.26,.91,0xd49c62);
    B(a,h-.47,.35,post+1.02,.24,1.35,wood);
    flat(a,h-.73,.701,.24,.21,paint)
   }
  }
  if(i===bays.length)continue;
  const x=a+step/2,b=step-.24,k=bays[i],L=h-.87;
  if(!'bov'.includes(k))B(x,0,-.21,step,L+.14,.24,wall,10);
  if(low)continue;
  if('bov'.includes(k)){
   if(k==='b'){
    B(x,1.01,0,b+.05,.14,.25,wood,8);
    B(x,.25,0,b,.14,.19,paint);
    for(let j=-2;j<=2;j++)B(x+j*b*.184,.36,0,.136,.66,.12,j?wood:gold)
   }
   if(k==='v'){
    for(let j=-4;j<=4;j++){
     const drop=.33+.47*Math.cos(j*.36);
     flat(x+j*b/9,L-drop,.032,b/9+.006,drop,silk);
     flat(x+j*b/9,L-drop,.068,b/9+.009,.068,gold)
    }
    for(let s of [-1,1])B(x+s*b*.42,L-1.51,.06,.16,1.5,.14,silk,11)
   }
   continue
  }
  flat(x,.03,-.07,b,.39,wood,8);
  B(x,.36,-.008,b,.12,.24,paint);
  if(k==='m'){
   const r=Math.min(b*.413,L*.36),y=L*.539;
   // Octagonal timber surround, with an amber paper light behind the bars.
   for(let i=0;i<8;i++){
    const p=(j,l,z)=>[x+Math.cos((j+.5)*PI/4)*l,y+Math.sin((j+.5)*PI/4)*l,z];
    m.quad(p(i,r,.033),p(i+1,r,.033),p(i+1,r+.139,.033),p(i,r+.139,.033),wood,8,4,1,[0,0,1]);
    m.quad(p(i,r,-.03),p(i+1,r,-.03),p(i+1,.01,-.03),p(i,.01,-.03),0xffca6e,4,1,1,[0,0,1])
   }
   for(let j=-2;j<=2;j++){
    const length=r*(Math.abs(j)===2?.694:.92);
    flat(x+j*r*.316,y-length,.018,.086,2*length,wood)
   }
   flat(x,y,.055,r*1.86,.09,wood)
  }else if(k==='s'){
   const v=L-.98;
   flat(x,.52,-.023,b*.91,v,wood);
   flat(x,.65,.011,b*.82,v-.26,0xffe0a5);
   // Distant peaks, a dark foreground ridge and round vermilion sun.
   flat(x+b*.19,.63+v*.64,.037,.32,.31,0xc35432);
   for(let j=-5;j<=5;j++){
    const peak=.42+.26*Math.sin(j*.82+i+.4);
    flat(x+j*b*.071,.65,.04,b*.072,v*peak,0x729f97);
    flat(x+j*b*.071,.65,.061,b*.072,v*(.19+.106*Math.cos(j*.76)),0x244c54)
   }
  }else if(k==='f'){
   B(x,.7,-.043,b*.81,L-1.13,.14,0xfff2d0,16);
   for(let j of [.67,L-.48])B(x,j,.056,b*.84,.16,.17,wood)
  }else if(k==='d'){
   for(let t of [-1,1]){
    const u=x+t*b*.228;
    B(u,.06,-.034,b*.445,L-.06,.17,wood,12);
    flat(u,L*.44,.086,b*.36,L*.49,0xfed293,6);
    B(x+t*.18,L*.36,.137,.15,.19,.17,gold)
   }
  }else if(k==='p'){
   flat(x,.73,-.045,b*.78,L-1.13,paint);
   flat(x,.84,-.015,b*.71,L-1.35,wall,10);
   flat(x,L*.51,.029,.42,.42,wood)
  }else{
   const start=k==='q'?L*.62:L*.23;
   const len=L-start-.29;
   flat(x,start,-.06,b*.92,len,0x562322);
   flat(x,start+.13,-.025,b*.85,len-.23,0xefbd8b,6);
   B(x,start-.09,.064,b*.96,.18,.38,wood,8);
   if(k==='l'){
    for(let j=0;j<9;j++)flat(x,L-.34-j*len*.078,.048,b*.81,.126,j%2?0xe8c179:0xbb8d52);
    for(let s of [-1,1])flat(x+b*.22*s,L-.41-len*.62,.082,.087,len*.68,paint)
   }else{
    for(let j=-1;j<=1;j++)flat(x+b*.214*j,start,.072,.103,len,wood);
    flat(x,start+len*.61,.078,b*.86,.12,wood)
   }
  }
 }
}
function wingLevel(m,w,d,h,faces,pal,low){
 const [a,b,c,e]=faces;
 wingFacade(wingFrame(m,0,0,d*.5,0),w,h,a,pal,low);
 wingFacade(wingFrame(m,0,0,-d*.5,2),w,h,b,pal,low);
 wingFacade(wingFrame(m,-w*.5,0,0,3),d,h,c,pal,low,true);
 wingFacade(wingFrame(m,w*.5,0,0,1),d,h,e,pal,low,true);
 m.box(0,h-.14,0,w+.93,.23,d+.94,pal[1],8)
}
function wingCap(m,y,w,d,height,tile,hip,low){
 roof(m,y,w,d,height,tile,true,hip,low);
 if(low)return;
 if(hip<.12){
  for(const [n,a,h,c] of [[0,1.02,.27,tile],[.27,.63,.33,gold],[.6,.34,.66,0xbb6925],[1.26,.49,.37,gold],[1.63,.12,.56,gold]])
   m.box(0,y+height+n,0,a,h,a,c)
 }else{
  for(let s of [-1,1])for(let i=0;i<5;i++){
   const x=s*(w*hip*.5+.38-i*i*.035),h=y+height+i*.22;
   m.box(x,h,0,1.17-i*.17,.25,.56,tile);
   m.box(x,h,.001,1.18-i*.17,.052,.593,0xe7b050)
  }
 }
}
function wingStructure(m,p,w,d,low){
 const [h,pitch,hip,e=1.65]=p.profile,pal=pavilionColours[p.glaze],tile=pal[0];
 const base=/^[obv]+$/.test(p.front)?.135:.53,W=w+2*e,D=d+2*e;
 m.box(0,0,0,w+1.49,base,d+1.54,stone,9);
 if(!low)m.box(0,base-.115,0,w+1.78,.119,d+1.79,0xead9ba,9);
 const a=wingFrame(m,0,base,0,0);
 wingLevel(a,w,d,h,[p.front,p.back,p.left,p.right],pal,low);
 const cap=(f,y,W,D,H,S)=>wingCap(f,y,W,D,H,tile,S,low);
 const side=p.depth;
 switch(p.roofline){
  case 'lantern':
  case 'library':
  case 'belvedere':
  case 'watch':{
   const lookout=p.roofline==='watch',library=p.roofline==='library',lantern=p.roofline==='lantern';
   const upW=w*(lookout?.48:lantern?.75:.86),upD=d*(library?.83:.74);
   const b=wingFrame(a,lookout?w*.2*side:0,h+1.74,0,0);
   roof(a,h,W,D,2.41,tile,true,Math.max(hip,.61),low);
   a.box(lookout?w*.2*side:0,h+.71,0,upW,1.03,upD,pal[1],8);
   b.box(0,0,0,upW+2.1,.31,upD+2.14,pal[1],8);
   const H=library?4.42:3.84;
   const faces=library?['xxdxx','lxxxl','qqq','qmq']:lookout?['bbb','bvb','bb','bb']:lantern?['mxm','xxx','mxm','mxm']:['bvb','vov','bb','bb'];
   wingLevel(b,upW,upD,H,faces,pal,low);
   if((library||lantern)&&!low)for(let k=0;k<4;k++){
    const w=k%2?upD:upW,d=k%2?upW:upD;
    const rail=wingFrame(b,0,.31,0,k);
    rail.box(0,.86,d*.5+.96,w+2,.15,.15,pal[1]);
    for(let i=-4;i<=4;i++)rail.box(i*(w+2)/8,0,d*.5+.96,.14,.97,.14,i%2?pal[1]:gold)
   }
   cap(b,H,upW+e*2.1,upD+e*2.1,pitch,hip);
   break
  }
  case 'double':
   roof(a,h,W,D,2.51,tile,true,.65,low);
   a.box(0,h+.78,0,w*.89,1.72,d*.84,pal[1],8);
   if(!low)for(let s of [-1,1])for(let j=-3;j<=3;j++)
    a.box(j*w*.121,h+1.16,s*d*.423,w*.103,1.21,.11,ivory,6);
   cap(a,h+2.46,W*.91,D*.88,pitch,hip);
   break;
  case 'portico':
  case 'paired':
  case 'return':{
   cap(a,h,W,D,pitch,hip);
   const pair=p.roofline==='paired',mid=p.roofline==='portico';
   for(const s of pair?[-1,1]:[side]){
    const u=mid?0:w*.343*s,at=mid?side:1,span=mid?w*.48:w*.292;
    const arm=wingFrame(a,u,0,at*(d*.5+1.55),at===1?0:2);
    for(let t of [-1,1]){
     const x=t*span*.5;
     arm.box(x,-base,.24,.68,.31,.68,stone,9);
     arm.box(x,.27-base,.24,.39,h-.9,.39,pal[1],8);
     arm.box(x,h-1.32,.24,.77,.39,.8,pal[2]);
     arm.box(x,h-.94,.38,1.21,.21,1.21,gold)
    }
    arm.box(0,h-1.01,.17,span+.58,.29,.56,pal[1],8);
    roof(arm,h-.73,span+2.13,4.72,1.87,tile,true,.61,low)
   }
   break
  }
  case 'cross':
   cap(a,h,W,D,pitch,hip);
   cap(wingFrame(a,0,0,.07,1),h+.03,D+1.09,W*.42,pitch+.52,.56);
   break;
  default:cap(a,h,W,D,pitch,hip)
 }
}
function wingHall(id,x,z,w,d,scale=1,y=0,angle=0){
 const p=pavilionPlans[id],walk=/^[obv]+$/.test(p.front);
 const key=(walk?'walk_':'chamber_')+id;
 if(!halls[key]){
  const levels=['library','lantern','belvedere','watch'].includes(p.roofline)?2:1;
  const width=id.endsWith('Gallery')?20:w;
  halls[key]=[width/3.53,d/3.53,levels];
  for(let low of [true,false])model('p_'+key+(low?'L':''),m=>wingStructure(m,p,width,d,low))
 }
 const name='p_'+key;
 add(name,x,y,z,w/(halls[key][0]*3.53),scale,d/(halls[key][1]*3.53),angle,0xffffff,-1,undefined,'@'+name+'L',Math.max(w,d));
 structures++;
 // Chain position follows the soffit and projection of each eave. Standard
 // hall offsets would put the bulbs over the roof on our lower pavilions.
 const [H,,,overhang=1.65]=p.profile,open=walk;
 const r=Math.min(scale*(open?.79:1.04),w*.128,1.79);
 const attach=(u,v,size,h)=>{
  const a=x+u*Math.cos(angle)+v*Math.sin(angle),b=z+v*Math.cos(angle)-u*Math.sin(angle);
  lantern(a,y+h*scale-size*1.55,b,size)
 };
 if(id.endsWith('Gallery')){
  if(y===1.62)return;
  if(w>14)attach(0,d*.5+.8,.65,H+.07)
 }else for(let s of [-1,1]){
  const porch=p.roofline==='paired'||p.roofline==='return'&&s===p.depth;
  attach(w*(porch?.342:.375)*s,d*.5+(porch?2.29:overhang*.63),r,H+(open?-.07:.21)-(porch?1.19:0));
  if(!open&&w>=14)attach(w*s*.323,-d*.5-overhang*.62,r*.82,H+.19)
 }
}

// Western palace. Bay counts, roof intersections, porches and the opening
// towards a particular garden are all specified per building.
{
 const P=pavilionPlan;
 P('westDrum','watch','bronze','qddq','qssq','xpx','pqp',[5.1,3.18,.44],-1);
 P('eastTime','lantern','cinnabar','xdx','sxs','mx','qm',[4.91,3.7,.13]);
 P('spring','cross','lake','bvb','ooo','vob','bov',[5.26,3.18,.08,1.91]);
 P('autumn','library','amber','xdx','mlm','sxs','lml',[4.49,2.88,.69,1.45]);
 P('petitions','portico','pine','vovov','bboob','bo','ob',[4.42,2.72,.78],-1);
 P('rivers','single','fern','ovo','vob','vb','bv',[4.79,3.34,.053]);
 P('dewMusic','single','plum','vov','bbb','oo','ob',[4.58,3.46,.32,1.81]);
 P('dewTea','pass','pine','boo','bob','ov','bb',[3.76,2.77,.73]);
 P('shenlong','lantern','lake','ldl','xsx','mxl','xlm',[4.48,3.41,.074]);
 P('anren','return','bronze','mxdxm','xlslx','qqm','xpx',[5.07,3.23,.61],-1);
 P('reedPavilion','pass','bronze','oovoo','bobob','vb','bo',[4.47,2.53,.86]);
 P('windMusic','double','lake','vov','bbb','ovb','boov',[4.37,3.67,.05]);
 P('ancientTexts','portico','cinnabar','xxdxx','qlslq','mxm','xpx',[5.37,3.8,.57]);
 P('pictureTower','belvedere','fern','mddm','pqqp','mlm','llx',[4.96,3.07,.22]);
 P('strings','paired','plum','vovov','bbobb','oo','vb',[4.32,2.82,.8]);
 P('guests','return','amber','lxdddxl','pxsmsxp','mxl','llm',[4.96,3.57,.75]);
 P('saddles','watch','indigo','qxddd','qqxxp','xxl','sqs',[4.71,3.17,.44]);
 P('courtDance','double','pine','fxdxf','mxsmx','lll','xmx',[4.91,3.42,.33]);
 P('boatLookout','pass','lake','bob','ooo','bb','bo',[3.61,3.21,.26]);
 P('waterFlowers','single','amber','vvo','ooo','bo','bv',[4.18,3.68,.024]);
 // The outer precinct, facing its inner traffic lane.
 P('tackHall','return','bronze','llxddlq','sxxqqxx','pql','qpx',[4.84,3.21,.81],-1);
 P('poolWest','cross','indigo','bov','vob','ob','vo',[4.73,2.89,.38]);
 P('booksWest','library','pine','mxxdxxm','pqxlsqp','sxx','qqx',[4.27,3.15,.76]);
 P('horsePass','watch','cinnabar','bvoovb','bboobb','bo','ob',[4.44,3.44,.43],-1);
 P('westNotes','paired','plum','bvooovb','bbvovbb','bo','bv',[4.97,3.03,.72]);
 P('poolEast','single','fern','bvb','vov','bb','ov',[4.92,3.98,.02,2.15]);
 P('openCourt','portico','amber','vovovov','bbvoobb','obo','bov',[4.98,3.25,.68]);
 P('ritualEast','double','indigo','fxldlxf','qxsmsxq','ppx','lql',[5.14,3.94,.51]);
 P('registers','watch','lake','xxddlxp','mmxxlxx','xqp','qxx',[4.5,3.13,.29]);
 P('easternHall','cross','cinnabar','lxxdxxl','xxpspxx','xsl','mlm',[5.04,3.1,.66]);
 // Smaller rooms in the back gardens.
 P('westernTea','lantern','pine','mlm','qsq','xp','px',[4.14,2.91,.13]);
 P('easternTea','single','plum','fxd','msm','ll','pq',[4.63,3.13,.49]);
 P('paperCourt','pass','bronze','bvo','oob','bo','bb',[4.2,2.57,.69]);
 P('artistCourt','return','fern','oov','bob','oo','bo',[4.14,3.13,.36]);
 P('pipeRoom','single','amber','xdl','mqs','ml','lx',[4.42,2.12,.84]);
 P('wineRoom','library','cinnabar','lxl','qdq','pq','ml',[4.03,2.92,.47]);
 P('eastPond','single','lake','bob','bov','ovo','bo',[5.04,4.11,.044,2.09]);
 P('bells','pass','plum','vov','bbb','bo','ov',[4.74,2.86,.66,1.8]);
 P('stewards','watch','bronze','mxdx','sxxs','ml','lq',[4.27,2.52,.34],-1);

 // Daming palace: two axes of side halls on the east and two on the west.
 P('dmHorse','watch','cinnabar','qxxddxx','sxxpqqm','mqp','xpx',[4.97,3.69,.57],-1);
 P('dmPainting','single','lake','vobov','bvvvb','bo','ob',[4.66,3.91,.29]);
 P('dmBook','portico','amber','lxxdxxl','qqxmxqq','lml','pxp',[5.14,3.64,.79],-1);
 P('dmChime','paired','pine','lmdml','fxsxf','mxx','mqq',[5.38,3.89,.62]);
 P('dmGuard','belvedere','indigo','qxddq','mxxm','qpl','xxl',[4.53,3.32,.3]);
 P('dmSupply','return','bronze','lqlxddx','ppqlxlq','xxq','mqp',[5.28,3.47,.85]);
 P('dmScroll','library','fern','mxdxm','lsmsl','xlm','xxq',[4.37,3.16,.58]);
 P('dmTea','cross','cinnabar','fxdddxf','qxxfxxq','pxp','lml',[5.52,3.43,.51]);
 P('dmFeast','double','plum','vvovv','bbobb','ovb','bvo',[4.61,2.61,.71]);
 P('dmGarden','watch','lake','xlsdx','qsmqq','mml','sxx',[4.42,3.64,.34]);
 P('dmSouthMusic','paired','amber','vovov','bobob','vo','ob',[4.24,3.37,.6]);
 P('dmWestWalk','pass','indigo','bvoob','boobb','bo','ob',[4.68,3.48,.78]);
 P('dmInnerCourt','double','fern','xldlx','lxsxl','xmq','psp',[4.93,3.37,.55]);
 P('dmWesternPorch','library','bronze','mdxdm','qqsqq','llx','xll',[4.83,3.24,.67]);
 P('dmInnerWest','return','plum','lxxdx','sxqxs','mxx','mpm',[4.74,3.48,.54],-1);
 P('dmReception','single','pine','vvovo','bobob','ob','bb',[5.11,3.13,.78]);
 P('dmEasternBook','watch','cinnabar','qddxl','xxslq','mql','mxq',[4.88,3.25,.31]);
 P('dmEastWalk','portico','amber','vvoov','bbobv','ob','vo',[4.38,3.68,.48],-1);
 P('dmEasternPorch','cross','lake','bovob','vvovv','vob','bob',[4.63,3.24,.41]);
 P('dmInnerEast','single','indigo','xldlx','mqxqm','lxl','qxq',[5.09,3.27,.84]);
 // Banquet halls and water galleries.
 P('lindeRear','library','indigo','xxdddddxx','qlxmsmxlq','qxxq','slls',[4.99,4.12,.73]);
 P('lindeStage','paired','cinnabar','bvvvvvvvb','bbvooovbb','vob','bov',[5.16,3.71,.68,2.24]);
 P('lindeWest','lantern','pine','mxm','xlx','qqq','xmx',[4.04,3.4,.08]);
 P('lindeEast','belvedere','cinnabar','ldl','qlq','mlm','qqx',[4.32,3.87,.26]);
 P('lindeReed','pass','amber','obo','bvb','bo','ov',[4.01,2.97,.51]);
 P('lindeSong','single','plum','vov','vob','bb','bv',[4.61,3.17,.03]);
 P('jadePier','single','lake','bv','vb','bo','ob',[4.33,3.47,.026]);
 P('lotusPier','single','plum','oo','bo','vb','vo',[4.02,2.73,.54]);
 P('island','double','amber','vov','bvb','bob','vob',[4.46,3.27,.048,1.62]);
 // Court wings, front terraces and the two flanking watchtowers.
 P('westZichen','single','lake','bvovb','oovoo','bo','ob',[4.34,3.67,.32,1.97]);
 P('eastZichen','portico','plum','vovov','bboob','bv','oo',[4.86,3.22,.62]);
 P('westXuanzheng','library','indigo','mxdxm','qqsqq','qmx','xxq',[4.41,3.52,.5]);
 P('eastXuanzheng','double','cinnabar','fxdxf','lxmlx','xxx','xmx',[4.98,3.25,.57]);
 P('westAudience','paired','cinnabar','qxxdxxq','mqxsxqm','lxl','xmx',[5.13,3.71,.68,2.16]);
 P('eastAudience','portico','indigo','lxdddxl','xspxpsx','xxm','llx',[5.26,3.92,.57,2.05]);
 // The four bridge corridors share a frame but have distinct guardrails,
 // eave heights and aperture rhythms. Each segment remains walkable.
 P('sunGallery','pass','cinnabar','voovoo','bboobb','o','o',[3.69,1.74,.93,1.04]);
 P('waterGallery','pass','lake','bvoob','ovovo','o','o',[3.27,1.93,.83,1.06]);
 P('councilGallery','pass','fern','ovovo','obobo','o','o',[3.53,1.67,.91,1.15]);
 P('eveningGallery','pass','plum','boob','vovv','o','o',[3.31,1.57,.93,1.09]);
 P('bronzeGallery','pass','bronze','oovoov','oobboo','o','o',[3.8,1.83,.91,1.12]);
 P('skyGallery','pass','indigo','bovob','vbobv','o','o',[3.81,2.01,.89,1.18]);
}
function wingGallery(id,x,z,length,vertical=false,y=0){
 const n=Math.ceil(length/25),seg=length/n;
 for(let i=0;i<n;i++){
  const u=(i+.5-n/2)*seg;
  wingHall(id,x+(vertical?0:u),z+(vertical?u:0),seg,3.8,1,y,vertical?PI/2:0)
 }
}

// The return elevations of the main halls. Windowed side bays sit between
// the main columns and their projecting brackets. A secondary rear portico
// faces the next court instead of repeating the full ceremonial front.
function imperialReturns(m,source,spec){
 const plans={
  taiji:['cinnabar','sfxdddxfs','qmmq','qxxq',4.99,10.71],
  liangyi:['fern','lxsdsxl','mlxm','msxm',3.92,7.38],
  ganlu:['amber','mxdlm','llm','mll',3.78,4.48],
  hanyang:['indigo','flxqdddqflx','sqxqs','pqxqp',5.24,13.67],
  xuanzheng:['pine','qxldddlxq','mxslm','mlxlm',4.86,11.56],
  zichen:['plum','msxdxsm','mlxm','lmsl',3.91,5.13],
  linde:['amber','lxdxdxl','xsxm','msml',3.98,8.64]
 };
 const cfg=plans[source];
 if(!cfg)return;
 const [glaze,back,left,right,top,span]=cfg,pal=pavilionColours[glaze];
 const w=spec[0]*3.53,d=spec[1]*3.53,h=spec[0]>7?7.6:5.46;
 const b=wingFrame(m,0,.77,-d*.5-.48,2);
 wingFacade(b,w,h-.43,back,pal,false);
 for(let s of [-1,1]){
  const arm=wingFrame(m,s*(w*.5+.54),.77,0,s>0?1:3);
  wingFacade(arm,d,h-.48,s>0?right:left,pal,false);
  arm.box(0,.23,.29,d+.69,.16,.58,0xd3b799,9);
  arm.box(0,.39,.14,d+.19,.13,.44,pal[2]);
  // The back porch sits within the stone platform.
  b.box(s*span*.5,0,1.14,.61,.33,.62,stone,9);
  b.box(s*span*.5,.28,1.14,.37,top-.38,.37,pal[1],8);
  b.box(s*span*.5,top-.81,1.14,.71,.37,.81,pal[2]);
  b.box(s*span*.5,top-.44,1.14,1.32,.17,1.18,gold)
 }
 b.box(0,top-.31,1.12,span+1.08,.34,.68,pal[1],8);
 roof(wingFrame(b,0,0,1.03,0),top,span+2.44,3.14,1.24,spec[3],true,.67,false);
 for(let i=-1;i<=1;i++)westChimes(b,i*span*.48,top,2.38);
}
registerWesternFronts();
westPalaceHall('dawnCourt','hanyang',0x334961,1.33,.61,m=>{
 for(let s of [-1,1]){
  for(let i=0;i<6;i++){
   const u=s*(i+.5)*3.53;
   m.box(u,1.24,8.83,.66,.12,.66,gold);
   m.box(u,6.41,8.83,.68,.34,.67,0x145359)
  }
  westChimes(m,s*21.3,9.46,11.74)
 }
});
westPalaceHall('edictCourt','xuanzheng',0x285d62,1.06,.51,m=>{
 for(let s of [-1,1])for(let j=0;j<4;j++){
  const u=s*(j+.5)*3.53;
  m.box(u,1.27,8.82,.63,.19,.62,0xb58241);
  m.box(u,6.41,8.82,.65,.27,.67,0x21675d)
 }
});
westPalaceHall('violetCourt','zichen',0x454462,1.04,.55,m=>{
 for(let s of [-1,1])for(let i=2;i<=3;i++){
  const u=s*i*3.53;
  m.box(u,1.78,7.09,3.22,.22,.59,0x8e302f);
  m.box(u,1.96,7.09,3.25,.09,.62,gold)
 }
});
westPalaceHall('qilinFeast','linde',0x284e5f,.9,.45,m=>{
 for(let s of [-1,1])for(let j=-3;j<=3;j++){
  westBrocade(m,j*3.53,4.74,s*7.39,0xad2923,.94);
  westChimes(m,j*3.53,4.66,s*8.05)
 }
});
// The east and west gate-towers form a symmetrical silhouette from below,
// one has a woven curtain gallery, the other carries gilded bell racks.
westPalaceHall('soaringPhoenix','wing',0x295966,1,.29,m=>{
 for(let k=0;k<4;k++){
  const a=wingFrame(m,0,0,0,k);
  for(let j=-1;j<=1;j++){
   westBrocade(a,j*3.53,4.79,5.72,0xac3029,1.1);
   westChimes(a,j*2.77,11.81,6.14)
  }
  a.box(0,14.23,4.62,7.92,.14,.37,gold)
 }
});
westPalaceHall('risingPhoenix','wing',0x374c60,.96,.46,m=>{
 for(let k=0;k<4;k++){
  const a=wingFrame(m,0,0,0,k);
  for(let j=-2;j<=2;j++)westChimes(a,j*1.94,4.96,6.22);
  a.box(0,4.96,6.18,10.87,.27,.29,0x9f3124,8);
  a.box(0,5.17,6.18,10.91,.11,.31,gold);
  for(let s of [-1,1])a.box(3.72*s,4.91,5.63,.28,.22,1.19,0x9f3124);
  for(let j=-1;j<=1;j++)westBrocade(a,j*3.11,11.78,5.29,0x225453,.81)
 }
});
