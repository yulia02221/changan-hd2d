'use strict';
function hangHanyuanLights(){
 const saved=seed;
 // Move the original lettered panel clear of the angled bracket arms.
 for(let p of world.get(Math.floor(1385/50)+':'+Math.floor(-87.6/50)).items){
  if(p.x===1385&&p.data[11]===160){p.z=-108+21.28;p.data[2]=p.z}
 }
 for(let s of [-1,1]){
  for(let i of [1,2,3,4,5]){
   const u=1385+s*78*i/11;
   lantern(u,17.69,-90.52,1.66);
   if(i%2)lantern(u,17.77,-125.42,1.31)
  }
  for(let i of [-2,0,2])lantern(1385+40.2*s,17.45,-108+5.12*i,1.28)
 }
 seed=saved
}
// The palace's eleven bays and the two southern towers occupy their existing
// platforms. Timber joints, paint, joinery and heights are interpretive.
// Everything including the drapes shares the hall's cutaway and LOD state.
(function buildAudienceHall(){
 const red=0xd44025, wine=0x781e17, shadow=0x451e1d, white=0xffdfa5;
 const jade=0x1a665f, lapis=0x193b4a, blue=0x337a74, gilt=0xedb052, pale=0xe4cdac;
 function modelHall(m,side,low){
  const main=side===0, east=side>0;
  const trim=main?0x426c64:east?0x28686b:0x344f67;
  const tile=main?0x344553:east?0x2c4858:0x3d485e;
  const B=(...args)=>m.box(...args);
  // A four-way frame: local x follows the eave, z points out of the building.
  function frame(k){
   const c=[1,0,-1,0][k],s=[0,1,0,-1][k];
   const point=(x,y,z)=>[c*x+s*z,y,c*z-s*x];
   function box(x,y,z,w,h,d,col,style){
    B(...point(x,y,z),s?d:w,h,s?w:d,col,style)
   }
   const face=(a,b,c,d,color,mode,u=1,v=1)=>m.quad(point(...a),point(...b),point(...c),point(...d),color,mode,u,v);
   // A sloping beam. End grain, underside and side cheeks stay visible.
   function strut(x,y,z,Y,Z,w,h,col,style=0){
    const a=x-w*.5,b=x+w*.5;
    face([a,y+h,z],[a,Y+h,Z],[b,Y+h,Z],[b,y+h,z],col,style);
    face([a,y,z],[b,y,z],[b,Y,Z],[a,Y,Z],col,style);
    face([a,Y,Z],[b,Y,Z],[b,Y+h,Z],[a,Y+h,Z],col);
    face([a,y,z],[a,Y,Z],[a,Y+h,Z],[a,y+h,z],col,style);
    face([b,Y,Z],[b,y,z],[b,y+h,z],[b,Y+h,Z],col,style)
   }
   return {box,face,strut,point}
  }
  // The entasis is gentle. Veined socket, faceted stone torus, copper foot,
  // then a tapering cylinder carrying the squared block.
  function ring(x,y,z,r,R,h,col,mode=0,N=10){
   for(let i=0;i<N;i++){
    const a=TAU*i/N,b=TAU*(i+1)/N;
    const p=(t,d,v)=>[x+Math.cos(t)*d,v,z+Math.sin(t)*d];
    m.quad(p(b,r,y),p(a,r,y),p(a,R,y+h),p(b,R,y+h),col,mode,1,4*h)
   }
  }
  function column(a,x,y,z,h,r){
   const [u,v,w]=a.point(x,y,z);
   if(low){B(u,y,w,r*1.8,h,r*1.8,red);return}
   const first=m.u.length,size=r*2.68;
   B(u,y,w,size,r*.41,size,pale,9);
   ring(u,y+.4*r,w,1.36*r,1.12*r,r*.43,0xab9274,9);
   ring(u,y+.83*r,w,1.15*r,1.14*r,r*.29,0xf1dab0);
   ring(u,y+1.12*r,w,1.15*r,.97*r,r*.26,0x805333);
   ring(u,y+1.38*r,w,1.02*r,1.02*r,r*.27,gilt);
   ring(u,y+1.65*r,w,r,.87*r,h-1.65*r,red,8);
   ring(u,y+h-.63*r,w,.94*r,.94*r,r*.25,gilt);
   B(u,y+h-.18*r,w,1.92*r,.18*r,1.92*r,shadow);
   // Pass the support centre with each facet so close views can hide a whole pillar.
   for(let i=first;i<m.u.length;i+=3){m.u[i]=u;m.u[i+1]=w;m.u[i+2]+=40}
  }
  function bracket(a,x,top,z,r,corner=false){
   const {box:b,strut}=a;
   const block=(u,y,t,w,h,d,col)=>b(x+u*r,top+y*r,z+t*r,w*r,h*r,d*r,col,col===red||col===jade||col===blue?8:0);
   block(0,-.04,0,1.24,.31,1.19,lapis);
   block(0,.25,0,1.43,.24,1.32,blue);
   for(let j=0;j<3;j++){
    const y=.48+.71*j,t=.26+1.04*j,w=1.81+.87*j;
    block(0,y,t,w,.26,.46,j===1?red:jade);
    block(0,y+.235,t,w+.44,.144,.46,j===1?wine:blue);
    block(0,y+.08,t+.39,.42,.33,1.75,j===2?red:lapis);
    block(0,y+.39,t+.77,.54,.33,.63,j===2?gilt:blue);
    for(let sign of [-1,1]){
     block(sign*(w*.5-.14),y+.36,t,.46,.32,.51,j===1?blue:gilt);
     if(!corner&&main)block(sign*(w*.5-.14),y+.655,t+.16,.33,.18,.86,wine)
    }
   }
   // An angled tail projects beyond the final tier.
   strut(x,top+2.36*r,z+.13*r,top+1.35*r,z+3.76*r,.4*r,.36*r,red,8);
   block(0,1.31,3.76,.42,.42,.18,gilt);
   if(main){
    block(0,1.38,3.856,.24,.24,.031,wine);
    block(0,1.43,3.873,.14,.13,.04,white);
    for(let s of [-1,1]){
     block(1.37*s,2.744,3.42,.28,.28,.1,gilt);
     block(1.67*s,2.68,3.42,.35,.11,.089,white)
    }
   }
   block(0,2.52,3.18,3.94,.3,.51,blue);
   block(0,2.78,3.18,4.22,.19,.54,gilt)
  }
  function chime(x,y,z,s){
   B(x,y-1.27*s,z,.08*s,1.4*s,.08*s,shadow);
   B(x,y-1.34*s,z,.3*s,.29*s,.3*s,gilt);
   ring(x,y-1.91*s,z,.39*s,.22*s,.61*s,0xbb8138);
   B(x,y-1.98*s,z,.76*s,.108*s,.76*s,gilt);
   B(x,y-2.32*s,z,.12*s,.35*s,.12*s,red);
   B(x,y-2.83*s,z,.34*s,.62*s,.087*s,blue);
   B(x,y-2.84*s,z,.36*s,.09*s,.09*s,gilt)
  }
  function drape(a,x,y,z,w,h,cloth){
   const {box:b}=a;
   for(let j=-5;j<=5;j++){
    const u=x+j*w/11,d=h*(1-.47*Math.pow(j/5,2)),v=z-.07*(j%2===0);
    b(u,y-d,v,w/11+.003,d,.114,j%2===0?cloth:cloth===red?0x932619:0x22404b,main&&j%2!==0?0:11);
    b(u,y-d-.07,v,w/11+.003,.084,.14,gilt);
    if(main)b(u,y-d+.072,v+.068,w/11,.037,.033,white)
   }
   if(main){
    // A gilded four-petal pin holds the middle of each gathered valance.
    const base=y-h*.53;
    for(let i=-1;i<=1;i++)b(x,base+.17*i,z+.1,.67-.27*Math.abs(i),.17,.085,gilt);
    b(x,base+.02,z+.145,.25,.16,.071,lapis);
    for(let s of [-1,1]){
     b(x+.51*s,base+.08,z+.085,.28,.095,.085,white);
     b(x+.686*s,base+.176,z+.085,.071,.19,.085,gilt)
    }
   }
   for(let s of [-1,1]){
    b(x+w*s*.415,y-h*1.52,z,.27,h*.98,.14,cloth,11);
    b(x+w*s*.415,y-h*1.52,z,.29,.14,.19,gilt)
   }
  }
  function door(a,x,y,z,w,h,centre,paint){
   const b=a.box;
   b(x,y,z,w,h,.33,shadow);
   const portal=centre&&main;
   const n=main?4:2;
   for(let j=0;j<n;j++){
    if(portal&&(j===1||j===2))continue;
    const u=x+(j+.5-n*.5)*w/n,f=w/n;
    b(u,y+.36,z+.15,f-.12,h-.7,.26,paint,8);
    b(u,y+h*.39,z+.305,f*.79,h*.51,.137,0xfddda5,6);
    b(u,y+h*.07,z+.28,f*.76,h*.207,.13,wine,8);
    for(let v of [.062,.28,.364,.901])b(u,y+h*v,z+.36,f-.08,.12,.112,0xbe7942);
    b(u+((j%2)?-.19:.19)*f,y+h*.32,z+.419,.17,.21,.15,gilt)
   }
   if(portal){
    // Bronze studded double leaves under an illuminated high transom.
    const d=z+.39;
    b(0,y+.1,z+.21,w*.54,h-.23,.29,shadow);
    b(0,y+.019,z+.51,w*.54,.16,1.29,0xba9473,9);
    b(0,y+.17,z+.49,w*.53,.15,.73,0xe0be8f,9);
    for(let s of [-1,1]){
     const u=s*w*.121;
     b(u,y+.32,d,w*.233,7.04,.33,red,8);
     b(u,y+.61,d+.18,w*.183,6.38,.06,wine,8);
     b(s*w*.243,y+.31,d+.21,.18,7.23,.21,0xe5a64a);
     for(let v of [.33,1.1,6.49,7.19])b(u,y+v,d+.23,w*.226,.133,.13,0xc07f36);
     for(let j=0;j<7;j++)for(let i=-1;i<=1;i++){
      if(j>1&&j<4&&i===-s)continue;
      b(u+i*.406,y+1.42+j*.766,d+.252,.105,.114,.094,0xe8a33f)
     }
     // Ring pull, set on a stepped petal backplate.
     for(let i=-2;i<=2;i++)b(.425*s,y+3.168+i*.136,d+.275,.71-.18*Math.abs(i),.14,.11,gilt);
     b(.425*s,y+3.113,d+.36,.21,.19,.14,0x995224);
     for(let i=0;i<10;i++)b(.425*s+.19*Math.cos(TAU*i/10),y+2.94+.238*Math.sin(TAU*i/10),d+.493,.096,.108,.1,white)
    }
    b(0,y+7.42,d+.16,w*.534,.36,.52,blue);
    b(0,y+7.81,d,w*.495,2.56,.37,0xffc26f,6);
    for(let t of [-1,1])b(1.48*t,y+7.77,d+.27,.21,2.79,.33,wine);
    for(let t of [7.67,10.3])b(0,y+t,d+.36,w*.534,.09,.19,gilt)
   }
  }

  function roofDeck(H,A,D,rise,upper=true){
   const e=main?1:.66;
   const ridge=A-D+(main?2.45:1.87),flank=A-ridge;
   const span=low?6:main?14:10, courses=upper?span:span/2;
   const edge=(v,t)=>H+rise*(.51*t+.49*t*t)+1.35*e*Math.pow(Math.abs(v),6)*Math.pow(1-t,2);
   for(let k=0;k<4;k++){
    const a=frame(k),{face:f,box:b,strut}=a;
    const w=k%2?D:A,d=k%2?A:D;
    const tip=k%2?0:ridge,drop=k%2?flank:D;
    function slope(v,t,h=0,p=0){return [v*(w+(tip-w)*t),edge(v,t)+h,d-drop*t+p]}
    // Full hipped roof with independent canted fascia and ceramic drip course.
    const n=low?8:main?34:16;
    for(let j=0;j<n;j++){
     const a=2*j/n-1,c=2*(j+1)/n-1;
     for(let i=0;i<courses;i++){
      const u=i/span,v=(i+1)/span;
      f(slope(a,u),slope(c,u),slope(c,v),slope(a,v),i===0?trim:tile,1);
      if(!low&&i<4)f(slope(c,u,-.64*e),slope(a,u,-.64*e),slope(a,v,-.64*e),slope(c,v,-.64*e),0x562b22,8)
     }
     if(!low){
      for(const [lo,hi,off,col] of [[-.72,-.4,0,wine],[-.4,-.31,.04,gilt],[-.31,-.09,-.08,lapis],[-.09,.03,0,trim]]){
       f(slope(a,0,lo*e,off),slope(c,0,lo*e,off),slope(c,0,hi*e,off),slope(a,0,hi*e,off),col)
      }
     }
    }
    // Hips have a continuous jade cap over a narrow gilded fillet.
    for(let i=0;i<courses;i++){
     const u=i/span,v=(i+1)/span;
     function seam(t,s,h){return [w+(tip-w)*t+s,edge(1,t)+h*e,d-drop*t-s]}
     f(seam(u,-.39,.03),seam(u,0,.61),seam(v,0,.61),seam(v,-.39,.03),trim);
     f(seam(u,0,.61),seam(u,.39,.03),seam(v,.39,.03),seam(v,0,.61),trim);
     if(!low)f(seam(u,-.073,.56),seam(u,.075,.56),seam(v,.075,.56),seam(v,-.073,.56),gilt)
    }
    if(low)continue;
    const N=Math.round(w*2/(main?.737:.641));
    for(let j=0;j<N;j++){
     const x=(j+.5-N*.5)*w*2/N,v=x/w,h=edge(v,0);
     // Round tile ends, octagonal lotus bosses and projecting rafter heads.
     const r=(main?.199:.151), tone=j%5===0?0x347269:trim;
     for(let t=0;t<6;t++){
      const p=(i,offset=.147)=>[x+r*Math.sin(i*PI/3),h+r*Math.cos(i*PI/3),d+offset];
      f(p(t),p(t+1),p(t+1,-.25),p(t,-.25),tone);
      f([x,h,d+.148],p(t+1),p(t),[x,h,d+.148],0x315552)
     }
     b(x,h-.068,d+.158,.13,.133,.04,j%4?0x94af88:gilt);
     if(j%2===0){
      const inset=(Math.abs(v)>.91?2.11:3.45)*e;
      strut(x,h-.51*e,d-inset,h-.93*e,d-.17,.29*e,.272*e,0xb13a24,8);
      b(x,h-.92*e,d-.15,.22*e,.21*e,.09,white)
     }
    }
    for(let q=0;q<6;q++){
     const r=.87-.13*q;
     b(w-.14+q*.102,H+e*(1.44+q*.188),d-.14+.102*q,.71*r,.205*e,.81*r,q===5?gilt:trim)
    }
    chime(...a.point(w-.84*e,H+.45*e,d-.84*e),e)
   }
   // Chiwei silhouette, stepped fins and a carved inner curl.
   if(!upper)return;
   const cap=e;
   for(let l=0;l<3;l++)B(0,H+rise-.21+l*.39*cap,0,ridge*2+1.12,.47*cap,1.47*cap-l*.29*cap,l<2?trim:0x28524e);
   if(upper){
    for(let s of [-1,1]){
     for(let j=0;j<15;j++){
      const x=s*(ridge+(.52+.055*j-(main?.023:.018)*j*j)*e),y=H+rise+(j*.311+.12)*e;
      const w=(3.12-j*.157)*e,d=(1.51-j*.052)*e;
      B(x,y,0,w,.34*e,d,j%4===0?0x366b62:0x265052);
      if(!low){
       for(let t of [-1,1]){
        B(x,y+.09*e,d*.502*t,w*.91,.072*e,.06,j%3===0?gilt:0x549282);
        if(j>2&&j<11)B(x+.5*w*s,y+.04*e,0,.46*e,.17*e,d*.54,trim)
       }
      }
     }
     B(s*(ridge+1.54*e),H+rise+.97*e,0,1.13*e,.73*e,1.73*e,0x216461);
     for(let t of [-1,1])B(s*(ridge+1.62*e),H+rise+1.25*e,.861*t*e,.34*e,.27*e,.091,gilt)
    }
   }
  }
  function storey(y,w,d,h,e,roofRise,bays,depth,upper){
   const unit=main?1:.56,top=y+h,beam=top-4.7*unit;
   const W=w-(main?2.8:3.8),D=d-(main?9.2:3.8);
   B(0,y,0,W,beam-y+.12,D,low?wine:0xe8c699,10);
   B(0,beam,0,w+.24,top-beam-.35,d+.24,shadow,8);
   if(!main)B(0,y-.09,0,w+1.89,.41,d+1.89,0xb18b6d,9);
   if(!low)B(0,top-.94*unit,0,w+e*1.32,.63*unit,d+e*1.32,0x842516,8);
   for(let k=0;k<4;k++){
    const a=frame(k),b=a.box;
    const span=k%2?d:w,z=(k%2?w:d)*.5,n=k%2?depth:bays,step=span/n;
    const wall=(k%2?W:D)*.5,sw=(k%2?D:W)/n;
    for(let i=0;i<=n;i++){
     const x=(i-n*.5)*step;
     const corner=i===0||i===n;
     if(!(k%2&&corner))column(a,x,y,z,beam-y,.64*unit);
     if(low)continue;
     bracket(a,x,beam,z,unit,corner);
     if(i===n)continue;
     const u=x+step*.5,mid=(i+.5-n*.5)*sw;
     const central=Math.abs(mid)<.01;
     if(!main&&upper){
      b(mid,y+.36,wall+.04,sw-.12,beam-y-.61,.21,0xe3b976,6);
      if(!central||k%2)drape(a,u,beam-.14,z+.23,step*.79,1.14,east?red:lapis)
     }else if(!(k%2)&&Math.abs(mid)<sw*1.6){
      door(a,mid,y,wall+.12,sw-.17,beam-y,central&&k===0,red)
     }else{
      b(mid,y+.21,wall+.15,sw*.96,beam-y-.33,.17,wine,8);
      const win=main?3:2;
      for(let j=0;j<win;j++)b(mid+(j+.5-win*.5)*sw*.277,y+(beam-y)*.29,wall+.26,sw*.256,(beam-y)*.59,.16,white,6);
      for(let q of [.076,.251,.901])b(mid,y+(beam-y)*q,wall+.33,sw-.31,.18,.23,0xc57635);
      b(mid,y+.04,wall+.33,sw,.23,.37,0x8c6248,9)
     }
     if(main&&k===0&&!central){
      drape(a,u,beam-.06,z+.48,step*.86,Math.abs(u)>27?2.25:1.86,red);
      for(const s of [-1,1])b(u+.69*s,beam-1.08,z+.46,.18,.31,.13,gilt)
     }
     // Intermediate toothed cross blocks across a painted, gold-lined lintel.
     b(u,beam-.02*unit,z+.31*unit,1.22*unit,.48*unit,1.17*unit,blue);
     b(u,beam+.46*unit,z+.55*unit,1.83*unit,.33*unit,1.09*unit,gilt);
     b(u,beam+.79*unit,z+.59*unit,.55*unit,.81*unit,1.22*unit,lapis);
     b(u,beam+1.59*unit,z+.67*unit,1.57*unit,.34*unit,1.36*unit,red);
     b(u,beam+1.92*unit,z+.88*unit,2.31*unit,.36*unit,1.72*unit,jade);
     if(!main&&upper&&k%2===0&&!east)chime(...a.point(u,beam+.04,z+.81),.49)
    }
    if(low)continue;
    for(const [offset,deep,height,col] of [[-.37,0,.41,red],[0,.43,.14,gilt],[1.45,.79,.38,lapis],[2.94,3.17,.38,red],[3.29,3.21,.21,white],[3.49,3.22,.39,jade]]){
     b(0,beam+offset*unit,z+deep*unit,span+deep*unit*2+.56,height*unit,.51*unit,col,8)
    }
    if(!main&&y>1){
     b(0,y+.26,z+.66,span+1.22,.26,.57,wine);
     b(0,y+1.32,z+.66,span+1.22,.16,.21,east?red:jade);
     b(0,y+1.47,z+.66,span+1.22,.063,.22,gilt);
     for(let t=0;t<=16;t++)b((span+1.18)*(t/16-.5),y+.39,z+.66,.13,1.13,.18,east?red:jade)
    }
   }
   roofDeck(top,w*.5+e,d*.5+e,roofRise,upper)
  }
  if(main){
   storey(.015,78,33.8,16.02,5.41,12.87,11,5,true);
   // The existing hand-lettered atlas sign is anchored to a real backing.
   if(!low){
    const z=21.28,bot=1.91*(7.6-2.34),h=6.06*78/(11*3.53)*.41;
    B(0,bot-.17,z-.39,12.65,h+.27,.49,lapis);
    for(let s of [-1,1]){
     B(5.98*s,bot+.14,z-2.18,.39,h-.4,3.66,red);
     B(6.26*s,bot+.33,z-.15,.19,h-.66,.2,gilt);
     B(0,bot+h*(s>0?1:0)-.095,z-.18,12.83,.16,.29,0xd89e57);
     // Four corner mounts and stepped fretwork on both short edges.
     for(const v of [bot+.41,bot+h-.41]){
      B(5.68*s,v-.186,z+.046,.4,.372,.141,0xc7812c);
      B(5.68*s,v-.116,z+.141,.249,.23,.09,white);
      B(5.68*s,v-.057,z+.205,.142,.12,.044,0x24786e)
     }
     for(let q=0;q<5;q++){
      const dx=[.18,.42,.65,.83,.57][q];
      B((6.21+dx)*s,bot+1.86+.225*q,z-.165,.45,.234,.24,blue);
      B((6.21+dx)*s,bot+1.895+.225*q,z-.034,.34,.151,.065,gilt);
      B((6.25+dx)*s,bot+.284+.142*q,z-.143,.37,.17,.16,q%2===0?blue:gilt)
     }
     B(s*30.49,10.56,16.87,.083,.99,.09,gilt)
    }
   }
  }else{
   storey(.12,19,16,8.13,3.34,4.82,5,3,false);
   storey(10.39,16.08,13.24,7.65,3.07,4.16,5,3,false);
   storey(19.83,13.67,11.04,7.28,3.04,6.44,3,3,true)
  }
  // Model dimensions above are scene units. The hall() helper applies its own
  // scaling, which we invert before upload to retain the original bounds.
  const sx=main?78/(11*3.53):19/(3*3.53),sz=main?29/(5*3.53):16/(3*3.53),sy=main?1.91:1.31;
  for(let i=0;i<m.v.length;i+=3){m.v[i]/=sx;m.v[i+1]/=sy;m.v[i+2]/=sz}
 }
 for(const [key,side] of [['dawnCourt',0],['soaringPhoenix',1],['risingPhoenix',-1]]){
  for(const low of [true,false]){
   const name='p_'+key+(low?'L':'');
   const old=types[name];
   if(old){scene.remove(old.mesh);old.g.dispose()}
   model(name,m=>modelHall(m,side,low))
  }
 }
})();
