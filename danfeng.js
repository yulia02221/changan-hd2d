'use strict';
// Five passages. Bronze rings, door planks, coloured timber and ceramic drip ends are modelled
// on both faces. The lintel is separate from the lower wall so the player can pass under it.
model('danfengDoors',m=>{
 const B=(...p)=>m.box(...p),bronze=0x79623d,gild=0xe3ab53,red=0x982e1f,wood=0x542024;
 function ring(u,y,z,r,w,colour){
  for(let i=0;i<16;i++){
   const p=(j,a)=>[u+Math.cos(j*PI/8)*a,y+Math.sin(j*PI/8)*a,z];
   m.quad(p(i,r),p(i+1,r),p(i+1,r-w),p(i,r-w),i<7?colour:bronze,0,1,1,[0,0,Math.sign(z)])
  }
 }
 for(let j=0;j<6;j++){
  const x=(j-2.5)*5.6,half=j===0||j===5?1.995:.955;
  for(const s of [-1,1]){
   let z=s*4.83;
   B(x,.62,z,half*1.87,5.29,.14,wood,8);
   for(let i=-2;i<=2;i++)B(x+half*.346*i,.78,s*4.911,half*.334,4.97,.067,i%2?red:0x842721,8);
   for(let y of [1.04,4.84,5.45]){
    B(x,y,s*4.96,half*1.82,.166,.109,bronze);
    for(let u of [-.64,-.31,0,.31,.64])B(x+u*half,y+.016,s*5.026,.105,.107,.077,gild)
   }
   for(let a of [-1,1]){
    for(let row=0;row<6;row++)B(x+half*.71*a,1.52+row*.556,s*4.977,.116,.117,.113,gild);
    B(x+half*.85*a,.74,s*4.99,.063,5.09,.082,0xbd833a)
   }
   B(x,2.74,s*4.99,1.08,1.08,.122,0x2d453f);
   ring(x,3.28,s*5.08,.522,.12,gild);
   for(let k=0;k<8;k++)B(x+.309*Math.cos(k*PI/4),3.211+.309*Math.sin(k*PI/4),s*5.095,.16,.16,.12,0xde9639);
   B(x,3.07,s*5.157,.283,.284,.22,0xd39538);
   ring(x,2.71,s*5.25,.51,.079,0xffc16a);
   for(let side of [-1,1]){
    let u=x+(half+.049)*side;
    for(let k=0;k<4;k++)B(u,1.33,s*(.55+k*.96),.105,4.06,.92,k%2?0x992f1c:0x7e251d,8);
    for(let h of [1.51,2.4,4.29,5.11]){
     B(u+side*.092,h,s*2.11,.116,.096,3.9,bronze);
     for(let i=0;i<4;i++)B(u+side*.176,h,s*(.59+i*.93),.096,.098,.112,gild)
    }
   }
  }
 }
});
model('danfengFrieze',m=>{
 const B=(...p)=>m.box(...p);
 const wood=0x62221e,teal=0x165052,brass=0xdba651;
 for(const s of [-1,1]){
  for(let y of [6.39,8.52]){
   B(0,y,5.3*s,32.64,.32,.41,wood,8);
   B(0,y+.13,5.533*s,32.84,.083,.099,brass)
  }
  for(let i=-10;i<=10;i++){
   let x=i*1.5,z=5.259*s,y=6.86;
   B(x,y-.17,z,1.508,1.82,.17,teal);
   const p=(a,b)=>[x+s*a,y+b,5.358*s];
   m.quad(p(-.72,0),p(.72,0),p(.72,1.48),p(-.72,1.48),0xffffff,31,1,1,[0,0,s])
  }
  for(let i=-2;i<=2;i++)for(let j=-5;j<=5;j++){
   let x=i*5.6+j*.428;
   B(x,6.18,4.95*s,.319,.22,1.64,j%2?0x3c6257:0x844226);
   B(x,6.17,5.79*s,.237,.23,.092,0xf3c76e)
  }
 }
});
// Paired stone channels alongside the woven runner, corner clamps, and dressed crossings.
// A stone threshold, narrow border courses and a gilt centre in front of the paired leaves.
model('audienceSill',m=>{
 // The ceremonial floor stays on the dais when the near wall is cut away.
 // Inside the threshold, a central run of silk and two banks of reed mats
 // are divided by a dark timber aisle. Keep all pieces below the door pivots.
 const floor=(x,z,w,d,h,col,style=0)=>{
  const a=x-w*.5,b=x+w*.5,c=z-d*.5,e=z+d*.5;
  m.quad([a,h,e],[b,h,e],[b,h,c],[a,h,c],col,style)
 };
 const mid=-15.48;
 floor(0,mid,74.94,24.42,.031,0x513430);
 for(let k=0;k<28;k++){
  const z=mid+(k-13.5)*.868;
  for(let i=-3;i<=3;i++)floor(i*10.69,z,10.662,.838,.041,[0x98603f,0x905336,0xa5653c,0x87563c][(k*7+i+8)%4],8)
 }
 for(let i=-1;i<=1;i++)floor(0,mid+8*i,8,8,.072,0xffffff,32);
 for(let s of [-1,1]){
  floor(s*4.185,mid,.37,24,.058,0x4a3834);
  floor(s*4.16,mid,.089,24,.068,0xf2c66f);
  for(let row of [-1,1]){
   const center=mid+7.68*row;
   floor(s*21.26,center,29.71,6.45,.052,0x385250);
   for(let side of [-1,1])floor(s*21.26,center+side*3.02,29.69,.098,.068,0xf7c474);
   for(let j=0;j<5;j++){
    const x=s*(9.5+j*5.88);
    floor(x,center,5.68,5.72,.067,0xc18243);
    floor(x,center,5.51,5.54,.08,0x6f312a);
    floor(x,center,4.11,4.11,.091,0xffffff,31);
    for(let a of [-1,1])for(let b of [-1,1]){
     floor(x+a*2.41,center+b*2.29,.125,.608,.092,0xf5be66);
     floor(x+a*2.17,center+b*2.53,.602,.125,.092,0xf5be66)
    }
   }
  }
 }

 for(let side of [-1,1]){
  for(let i=0;i<24;i++){
   const x=(i-11.5)*2.82;
   m.box(x,0,side*2.66,2.799,.058,.237,0x64635b,9);
   m.box(x,.058,side*2.66,2.766,.012,.052,0xf0b766)
  }
  for(let i=0;i<12;i++){
   let x=(i-5.5)*5.54;
   m.box(x,0,side*2.31,.44,.068,.44,0xc68e4b);
   m.box(x,.068,side*2.31,.326,.019,.326,0x324d52)
  }
 }
 for(let j=-1;j<=1;j++){
  const x=j*2.53,w=1.23,h=.063;
  m.quad([x-w,h,w],[x+w,h,w],[x+w,h,-w],[x-w,h,-w],0xffffff,31)
 }
});
function dressDanfeng(){
 const keep=seed;seed=4517;
 add('audienceSill',1385,10.224,-92.52,1,1,1,0,0xffffff,-1,undefined,'mid',41);
 for(let part of ['danfengDoors','danfengFrieze'])add(part,1385,0,0,1.45,1.45,1.45,0,0xffffff,-1,undefined,'mid',32);
 for(let s of [-1,1]){
  for(let j=0;j<23;j++){
   let a=1385+s*4.79,z=-12.48-j*2.71;
   cube(a,.128,z,.52,.076,2.69,j%3?0xb3a089:0x988878,0,'lane');
   if(j%3===0)cube(a,.204,z,.43,.008,.27,0xd2a257,0,'lane');
   if(j%3===1)for(let k=-3;k<=3;k++)cube(a+s*.292,.139,z+k*.142,.092,.035,.082,0x5b4a3d,0,'lane')
  }
  for(let z of [-70.33,-53.1,-33.88,-14.6]){
   plane(1385+s*16,z,21,1.24,0x9e917d,.147);
   for(let dz of [-.64,.64])plane(1385+s*16,z+dz,21,.118,0xb6a57b,.156)
  }
 }
 seed=keep
}
