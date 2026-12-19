'use strict';
// The canal courses are schematic. Street crossings and gates are covered.
function reach(x,z,len,width,across=false,green=true){
 const r=across?PI/2:0,lip=width*.5+.16;
 const along=(i,j)=>across?[x+j,z-i]:[x+i,z+j];
 plane(x,z,width,len,0x419996,.115,'water',r);
 for(let t of [-1,1]){
  let [a,b]=along(t*lip,0);
  cube(a,.04,b,.29,.27,len,width===.5?0xa67e63:0x897664,r,'mid');
  if(green)for(let j=4;j<len-3;j+=range(4,10)){
   const [u,v]=along(t*(lip+.28),j-len*.5);
   for(let k=-1;k<=1;k++)flora(u+(across?k:0),v+(across?0:k),range(.65,1.34),k?102:99)
  }
 }
}
function canal(i,j,end){
 let x=X[i]+(i===2?7:4.8),w=i===2?3.74:1.92;
 let gaps=[(j+end)*.5];
 if(i===2&&j===654)gaps.push(737.33);
 if(i===2&&j===773)gaps.push(808.66);
 let cursor=j+dz(Z.indexOf(j))*.8;
 for(let b of [...gaps.sort((a,b)=>a-b),end-dz(Z.indexOf(end))*.8+4]){
  let len=b-4-cursor;
  if(len>0)reach(x,cursor+len*.5,len,w);
  if(b<end-4){
   for(let t of [-1,1]){
    cube(x,.09,b+4*t,w+.77,.56,.28,stone,0,'mid');
    for(let m of [-1,1])cube(x+m*w*.52,0,b+4*t,.44,1.03,.43,stone,0,'mid')
   }
   for(let k=-4;k<=4;k++)cube(x,.01,b+k*.876,w+.5,.086,.85,0xb49775,0,'mid')
  }
  cursor=b+4;
 }
}
function marketDitches(x,z,w,d){
 for(let side of [-1,1])for(let k=-1;k<=1;k++){
  for(let a of [-1,1]){
   let q=x+side*(w/6)+a*5.4,p=z+side*(d/6)+a*7.1;
   for(let t of [-1,1]){
    reach(q,z+k*d/3+t*13.1,19,.5,false,false);
    reach(x+k*w/3+t*12,p,17,.5,true,false)
   }
  }
 }
}
function basin(x,z,east){
 if(east){
  plane(x,z,30,35,0x829346,.093,'grass');
  pond(x,z,17,24,true);
  for(let t of [-1,1])for(let k=-2;k<=2;k++){
   grove(x+t*11,z+k*6,range(5,8),k%2?15:8);
   if(t===1)person(80,x+t*8,z+k*3)
  }
  bridge(x,z,19);party(x-10,z+3,6,clergy);prop('stele',x-5,z+13);
  build('gazebo',x,z-14,10,7);
 }else{
  plane(x,z,21,30,blue,.117,'water');
  build('granary',x,z-15,24,6);
  for(let k=-1;k<=1;k++){
   for(let t=-3;t<=3;t++){
    const a=x+k*6.5+t*.64;
    cube(a,.1,z, .6,.61,17+range(-1,1),pick([0x754032,0xb77439,0xd29144]),0);
    for(let s of [-1,1])cube(a,.71,z+s*6,.65,.09,.25,walnut)
   }
   sprite(k===1?92:88,x+k*6.5,.77,z-4+k*3.9,1.9,2.11);
   cube(x+k*6.5+1,.76,z+k*3.9-3,.093,3.83,.09,timber);
   if(k!==0)for(let j=-1;j<=1;j++)flora(x+12*k,z+10+j,1.96,102)
  }
  for(let s of [-1,1]){
   cube(x+11*s,0,z,4.3,.35,32,timber);
   prop('goods',x+11*s,z-4);party(x+12*s,z+8,7);
   for(let j=0;j<5;j++)cube(x+11*s,.35,z+2+j*.6,4,.55,.55,0xb38757,0)
  }
  crowd(x,z+16.51,27,0,16);coach(x,z+17,26,0,68)
 }
}
function waterRoutes(){
 // West branch near Yongjia, Longchi and the southern edges of Shengye and Chongren.
 reach(1881,426,123,2.38,true);
 reach(1820,445,38,2.38);
 for(let x of [1374,1594]){
  for(let t of [-1,1])reach(x+t*50,510.8,90,2.17,true)
 }
 // Timber transport on the west approach.
 for(let [x,w] of [[64,105],[180,107],[275,45]])reach(x,661.3,w,2.85,true);
 reach(1816,1709,47,3.2)
}
