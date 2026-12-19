'use strict';
// Each hall is drawn in its own bay grid. Dimensions in the final scene are stylised.
const halls={
 archive:[5,3,2,0x354359,.86,.63,0],lotus:[3,3,1,0x226555,1.12,.08,0],
 longhouse:[7,2,1,0x3a4249,.86,.8,0],pavilion:[3,3,2,0x274c59,1.03,.26,0],
 veranda:[5,2,1,0x34475a,.69,.32,0],
 hanyang:[11,5,1,0x334961,1.33,.61,160],xuanzheng:[9,5,1,0x285d62,1.06,.51,161],
 zichen:[7,4,1,0x354c60,1.04,.55,162],taiji:[9,4,1,0x324356,1.12,.63,163],
 liangyi:[7,4,1,0x446260,.87,.54,164],ganlu:[5,3,1,0x434961,.92,.52,165],
 huaning:[5,3,2,0x305567,.96,.48,166],qinzheng:[5,3,2,0x304257,.94,.65,167],
 xingqing:[7,3,1,0x325656,1.18,.66,168],linde:[7,4,2,0x284e5f,.9,.45,169],
 wing:[3,3,3,0x294857,.95,.37,0],court:[5,3,1,0x444c59,.84,.61,0],
 walk:[5,1,1,0x3b4757,.55,.91,0],gatehouse:[5,2,1,0x345363,.79,.59,0],
 gateTower:[7,3,2,0x314656,.87,.68,0],gardenhall:[3,2,1,0x215858,.82,.42,0],
 templehall:[5,3,1,0x3c485f,1.04,.52,0],westhall:[3,2,2,0x43465e,.97,.59,0]
};
function makeHall(m,name,low){
 let [bays,rows,floors,tile,pitch,hip]=halls[name];
 const palette=({archive:[0x783328,0x524550,0xffdfaf],lotus:[0xa93423,0x2e8383,0xffe6a0],
  longhouse:[0x7e2f25,0x11413f,0xeac697],ganlu:[0x934023,0x477271,0xffebb7],
  zichen:[0x882127,0x355871,0xffe4cb],liangyi:[0xa62f22,0x19524d,0xdba65d],
  xingqing:[0xa3231a,0x359785,0xffe2a5],xuanzheng:[0x9c3921,0x174865,0xecad58]})[name]||[0xb13923,0x21625f,0xffe8be];
 const [beam,paint,stucco]=palette,dark=0x591f1b,
  B=(...a)=>m.box(...a),open=['walk','gatehouse','gardenhall','lotus','veranda'].includes(name),walk=name=='walk';
 const step=3.53,W=bays*step,D=rows*step;
 let y=walk?.36:.77;
 B(0,0,0,W+2.48,y,D+2.27,0xd8bfa3,9);
 for(let f=0;f<floors;f++){
  let w=W*(1-f*.114),d=D*(1-f*.088),bay=w/bays,h=walk?3.5:bays>7?7.6:f?4.92:5.46,top=y+h;
  let e=walk?1.29:bays>7?3.44:2.27;
  let noWall=open||f===0&&['qinzheng','huaning','wing'].includes(name);
  if(f){
   B(0,y-.5,0,w+2.73,.54,d+2.82,0x8c231a);
   if(!low)for(let s of [-1,1]){
    railing(m,y,s*(d*.5+1.25),w+2.66,beam);
    B(s*(w*.5+1.28),y+.72,0,.17,.2,d+2.5,beam);
    for(let i=-5;i<=5;i++)B(s*(w*.5+1.28),y,i*(d+2.5)*.1,.14,.86,.14,beam)
   }
  }
  if(!noWall)B(0,y,0,w-.45,h-.5,d-1.57,stucco,10);
  if(low)B(0,y,0,w,h,d,beam);
  else for(let s of [-1,1]){
   const p=s*d*.5;
   for(let i=0;i<=bays;i++){
    let u=bay*(i-bays*.5),v=u+bay*.5;
    const post=bays>7?.57:walk?.27:.43;
    B(u,y,p,post,h-.58,post,beam,8);
    B(u,y,p,post+.27,.25,post+.27,0xd0bbb0,9);
    if(!walk)B(u,y+.25,p,post+.055,.23,post+.055,0x695444);
    // Projecting bracket arms, blocks and painted cross beams
    for(let l=0;l<(walk?1:3);l++){
     let b=top-(walk?.49:1.41)+l*.391;
     B(u,b,p+s*l*.255,.68+l*.41,.255,.75+l*.45,l===1?paint:beam);
     B(u,b+.255,p+s*(.22+l*.28),.49+l*.22,.14,1.03+l*.42,l===0?stucco:0xeaa354)
    }
    if(i===bays||noWall)continue;
    let door=Math.abs(v)<bay*(bays>=7?1.51:.6);
    let t=door?0:1.34;
    B(v,y,p-s*.77,bay-.17,h-1.48,.26,dark);
    for(let a of [-1,1]){
     let xx=v+a*bay*.218;
     B(xx,y+t+.24,p-s*.61,bay*.37,h-t-2.06,.13,door?0x82281c:0xd99c51,door?12:6);
     if(door){
      B(xx,y+1.66,p-s*.5,.22,.26,.17,gold);
      B(xx,y+2.5,p-s*.48,bay*.28,h-4.28,.13,0xffcc85,6)
     }
    }
    if(!door)B(v,y+.54,p-s*.54,bay-.31,.14,.33,beam)
   }
   for(let i=1;i<rows;i++){
    let v=d*(i/rows-.5);
    B(s*w*.5,y,v,.43,h-.49,.43,beam);
    B(s*(w*.5+.43),top-.87,v,1.52,.68,1.33,beam);
    if(!noWall)B(s*(w*.5-.21),y+.96,v,.12,h-2.47,2.51,0xf2bd6c,6)
   }
   B(0,top-1.48,p,w+.33,.31,.49,beam);
   B(0,top-.66,p+s*.94,w+2.6,.31,.35,dark);
   B(0,top-.39,p+s*1.14,w+2.8,.21,.44,paint);
   B(0,top-.18,p+s*1.22,w+3.3,.11,.41,stucco);
   B(s*(w*.5+.63),top-.48,0,.93,.48,d+2.39,beam);
   if(!walk&&s>0&&bays>=5){
    for(let k=0;k<bays;k++){
     let a=(k+.5-bays*.5)*bay;
     B(a,top-1.39,p+.45,bay*.72,.25,.14,paint);
     B(a,top-1.3,p+.55,.33,.14,.16,gold);
     for(let side of [-1,1])B(a+side*.63,top-1.28,p+.54,.36,.067,.14,0xe6b963);
     if(['xingqing','qinzheng','huaning','zichen','liangyi','linde','veranda'].includes(name)){
      const cloth=name==='zichen'?0x8e3743:name==='xingqing'?0xe1a851:0xb93a29;
      for(let j=0;j<9;j++){
       const length=.49+Math.sin(j*.39)*.35;
       B(a+(j-4)*bay/10,top-1.41-length,p+.47,bay*.099,length,.12,cloth,11);
       B(a+(j-4)*bay/10,top-1.44-length,p+.53,bay*.1,.07,.086,gold)
      }
      for(let t of [-1,1])B(a+t*bay*.405,top-3.19,p+.48,.21,1.7,.21,cloth,11)
     }
    }
   }
   if(!walk)for(let i=0;i<4*bays+4;i++){
    let a=(i/(4*bays+3)-.5)*(w+e*1.86);
    B(a,top-.18,p+s*e*.58,.22,.2,e*.77,0xe7ceb3)
   }
  }
  if(!low){
   B(0,top-.48,0,w+e*1.26,.47,d+e*1.27,0x84241a);
   B(0,top-.17,0,w+e*1.63,.24,d+e*1.56,0xbb592e)
  }
  let height=f===floors-1?(rows*1.05+1.12)*pitch:2.57;
  if(['taiji','xingqing','archive'].includes(name)&&f===0){
   roof(m,top,w+2*e,d+2*e,height*.59,tile,true,.77,low);
   B(0,top+.91,0,w*.86,2.16,d*.81,beam,8);
   for(let j=0;j<bays;j++)if(!low)B((j-(bays-1)/2)*bay*.84,top+1.38,d*.41,bay*.74,1.35,.16,0xf7c995,6);
   top+=2.98;w*=.87;d*=.83;height*=.85
  }
  roof(m,top,w+2*e,d+2*e,height,tile,true,f==floors-1?hip:.76,low);
  if(f===floors-1&&!walk&&!low){
   for(let s of [-1,1]){
    let a=s*(w+2*e)*hip*.5;
    for(let j=0;j<8;j++){
     let r=1-j*.112;
     B(a+s*(.49-.067*j*j*.36),top+height+j*.26,0,1.42*r,.3,.83*r,0x27605b);
     B(a+s*(.49-.067*j*j*.36),top+height+j*.26,.423*r,1.26*r,.068,.045,0xdba959)
    }
   }
  }
  y=top+1.69
 }
}
for(let key of Object.keys(halls))for(let low of [true,false])model('p_'+key+(low?'L':''),m=>makeHall(m,key,low));
function hall(key,x,z,w,d,h=1,y=0,r=0,tint=0xffffff){
 let [bays,rows,floors,,,,label]=halls[key],name='p_'+key;
 let sw=w/(bays*3.53),sd=d/(rows*3.53);
 add(name,x,y,z,sw,h,sd,r,tint,-1,undefined,'@'+name+'L',Math.max(w,d));structures++;
 let high=bays>7?7.6:5.46;
 const place=(a,b)=>[x+a*Math.cos(r)+b*Math.sin(r),z+b*Math.cos(r)-a*Math.sin(r)];
 if(label){
  let [u,v]=place(0,d*.5+(bays>7?3.59:2.45)*sd);
  let width=Math.min(w*.31,6.06*sw);
  sign(u,v,label,r,y+h*(high-2.34),width)
 }
 if(key!=='walk')for(let i of [-1,1]){
  let [u,v]=place(i*w*.391,d*.5+sd*1.44);
  lantern(u,y+h*(high-1.69),v,Math.min(2,h*1.41));
 }
}
function colonnade(x,z,length,vertical=false,y=0){
 let n=Math.ceil(length/25),sz=length/n;
 for(let j=0;j<n;j++){
  let u=(j+.5-n*.5)*sz;
  hall('walk',x+(vertical?0:u),z+(vertical?u:0),sz,3.8,1,y,vertical?PI/2:0)
 }
}
