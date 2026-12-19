'use strict';
// All court vegetation shares the same sheet and depth pass. Clamp lookups to the atlas gutter.
function courtArbor(){
 const canvas=document.createElement('canvas'),N=192;
 canvas.width=canvas.height=N*8;
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(canvas.width,canvas.height),data=im.data;
 let state=92341,offset=0;
 const random=()=>((state=Math.imul(1664525,state)+1013904223|0)>>>0)/4294967296;
 const between=(a,b)=>a+(b-a)*random(),pick=choices=>choices[(random()*choices.length)|0];
 function pos(col,row){offset=4*N*(canvas.width*row+col)}
 function pixel(x,y,color,w=1,h=1){
  x|=0;y|=0;
  if(x<2||x+w>N-2||y<2||y+h>N-2)return;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   let p=offset+4*((y+j)*canvas.width+x+i);
   data[p]=color>>16;data[p+1]=(color>>8)&255;data[p+2]=color&255;data[p+3]=255
  }
 }
 function line(x,y,u,v,color,w=1){
  const n=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y)))||1;
  for(let j=0;j<=n;j++)pixel(x+(u-x)*j/n,y+(v-y)*j/n,color,w,w)
 }
 function palette(s){return s.split(' ').map(c=>parseInt(c,16))}
 const leaves=[
  '33253e 58263f 812941 a13753 ba4361 d35571 e56c83 f68894 ffafa1 ffd7b5 fff0d4',
  '422139 672e49 84385c a0486b b95178 d9748b ee95a4 f8aeb3 ffc8bd ffd9c4 fff5df',
  '122534 113132 164236 17503a 24613b 347340 558f40 75a44d 9ebb50 c7d464 f0ed9c',
  '152435 18343b 264741 2f5a45 427440 618d48 7ba741 9bbf43 b6d34e d8e968 fff0ae',
  '122831 1c3b38 255138 38683f 4e8044 6c9947 95b645 b7c855 d2d95f e7eb8b fef4bf',
  '373545 554655 74636a 8d7c80 a49690 c8b29e e3c8b3 f9dec5 ffe9d2 fff5df fffdea',
  '101f30 102f35 153d36 17513a 1e6141 27704a 398555 549a5b 83b359 b4d171 d8eb99',
  '123342 1e4744 235843 376940 4a8149 6b9747 85ae4b a3c553 c3d854 e0e97a f4ee99'
 ].map(palette);
 const bark=palette('221a26 322432 41282e 59332d 73432e 96593a bb8045 d3a058');
 const shade=(p,i)=>p[clamp(i|0,0,p.length-1)];
 // The bark catches light on the left, with knots and flakes broken up along the grain.
 function limb(ax,ay,bx,by,r1,r2,twist=0){
  let dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)||1,n=Math.ceil(len*1.3);
  let phase=between(-6,6),cx=-dy/len,cy=dx/len;
  if(cy>Math.abs(cx)){cx=-cx;cy=-cy}
  for(let j=0;j<=n;j++){
   let t=j/n,bow=twist*Math.sin(t*PI),r=r1+(r2-r1)*t;
   let x=ax+t*dx+cx*bow,y=ay+t*dy+cy*bow;
   let grain=Math.sin(t*4+phase),knob=Math.sin(phase+j*.16);
   for(let i=-r;i<=r+.1;i+=.84){
    let band=i/Math.max(1,r);
    let index=3.38-band*2.14+.51*Math.sin(i*4+grain)+between(-.54,.54)+.38*knob;
    if(Math.abs(i)>r-.4)index=.26;
    if(band<-.23&&knob>.32&&Math.floor(i)%3===0)index+=1.55;
    pixel(x+cx*i,y+cy*i,shade(bark,index),2,2)
   }
  }
 }
 function shoot(x,y,dx,dy,w){
  const a=x+dx*.51,b=y+dy*.51+between(-5,4),c=x+dx,d=y+dy;
  limb(x,y,a,b,w,w*.57,between(-3,3));
  limb(a,b,c,d,w*.58,.57,between(-3,3));
  for(let t of [-1,1]){
   let u=a+dx*.36+t*between(2,13),v=b+dy*.38-5;
   line(a,b,u,v,bark[2],2);line(u,v,u+3*t,v-5,bark[4])
  }
 }
 // Paint overlapping leaf clumps with cool undersides, lit edges and gaps.
 function spray(k,x,y,w,h,lit,twig=false){
  const p=leaves[k],flower=k<2||k===5,pine=k===6;
  const count=Math.max(1,Math.round(w*h*.098));
  const lobes=[];
  for(let j=0;j<count;j++){
   const a=random()*TAU,t=Math.sqrt(random())*(.91+Math.sin(3*a+x)*.102);
   let u=t*Math.cos(a),v=t*Math.sin(a);
   const r=between(.55,1.32)*Math.min(5,w*.24);
   lobes.push([x+u*w,y+v*h,r,lit-u*1.13-v*2.44+between(-1,1)])
  }
  lobes.sort((a,b)=>b[1]-a[1]);
  for(let [u,v,r,lightness] of lobes){
   let col=shade(p,lightness-1.65);
   const sz=Math.ceil(r);
   pixel(u-r,v-r*.22,col,sz*2,pine?sz:sz+1);
   for(let m=0;m<22;m++){
    const a=random()*TAU,t=Math.sqrt(random())*r,px=t*Math.cos(a),py=t*Math.sin(a);
    let b=lightness-(px*.89+py*1.74)/r+between(-1.6,1.62);
    let l=u+px*(pine?1.7:1),f=v+py*(pine?.57:1);
    pixel(l,f,shade(p,b),pine?3:pick([1,2,2,3]),pick([1,1,2]));
    if(pine&&random()<.45)line(l,f,l+px*.63,f-2,shade(p,b+1.8));
    if(m===5&&flower&&b>4){
     pixel(l-1,f,shade(p,b+2),3,1);pixel(l,f-1,shade(p,b+3),1,3);pixel(l,f,0xf9bf5d)
    }
   }
  }
  if(k===7&&!twig){
   for(let t=0;t<w*.6;t++){
    let a=x+between(-w,w),b=y+3,span=between(24,66),phase=between(-3,3);
    for(let i=0;i<span;i++){
     const u=a+Math.sin(i*.094+phase)*1.93;
     let l=3.82+2.29*Math.sin(i*.074+phase)+between(-1,2);
     if(random()<.84)pixel(u,b+i,shade(p,l),1,2);
     if(i%4===0)line(u,b+i,u+pick([-2,2]),b+i-3,shade(p,l+1.86))
    }
   }
  }
 }
 function tree(k,variant){
  let a=96,y=182,x=a+[-7,9,-10,5][variant],v=[147,136,152,129][variant];
  const lean=[10,-7,15,-12][variant],pine=k===6,willow=k===7;
  for(let i=0;i<9;i++){
   const u=a+between(-27,25),b=between(182,188);
   limb(a,174,u,b,4,.62,between(-2,2))
  }
  limb(a,y,x,v,8.5,5.36,lean*.23);
  if(pine){
   limb(x,v,a+lean,85,5.42,3.5,2);
   limb(a+lean,85,a,43,3.54,1.5,-1)
  }
  let branches=[];
  const variants=[
   [[-63,78],[-31,57],[-3,87],[18,42],[51,61],[66,88],[-12,36]],
   [[54,96],[26,79],[-48,68],[-19,49],[-65,95],[4,33],[39,56]],
   [[-64,104],[-27,89],[23,65],[56,86],[62,53],[-42,61],[-8,41]],
   [[63,75],[-58,83],[-23,75],[22,62],[-39,46],[3,33],[42,44]]
  ];
  const skyline=pine?[[48,119],[-42,122],[38,94],[-28,85],[21,59],[-16,55],[0,33]]:variants[variant];
  for(let i=0;i<skyline.length;i++){
   const [dx,h]=skyline[i],ty=h+(willow?-8:0)+between(-4,4),tx=96+dx+between(-3,3);
   const rootX=pine?96+lean*(ty<80?.47:.8):x;
   const rootY=pine?ty+15:v;
   let midX=tx*.57+rootX*.43+between(-8,8),midY=ty*.45+rootY*.55+between(1,11);
   if(!pine)limb(rootX,rootY,midX,midY,4.27,2.57,between(-4,5));
   else limb(rootX,rootY,midX,midY,2.9,1.7,-1.7);
   shoot(midX,midY,tx-midX,ty-midY,2.51);
   branches.push([tx,ty,pine?between(17,25):between(18,27),pine?between(8,13):between(14,21)]);
   if(!pine&&i%2===0){
    let sx=midX+Math.sign(dx)*17,sy=midY-between(6,15);
    shoot(midX,midY,sx-midX,sy-midY,1.82);
    branches.push([sx,sy,between(11,17),between(7,11)])
   }
  }
  for(let j=0;j<16;j++)pixel(x+between(-4,1),v+between(1,10),pick([bark[2],bark[3],bark[5]]),1,2);
  for(let [u,b,w,h] of branches.sort((a,b)=>b[1]-a[1])){
   let sky=5.38-(b-40)*.021;
   if(!pine&&u>40&&u<152){w*=1.21;h*=1.23}
   spray(k,u,b+3,w,h,sky-.69);
   spray(k,u-w*.24,b-h*.31,w*.73,h*.9,sky+.55,true);
   if(!willow)for(let j=0;j<14;j++){
    const theta=random()*TAU;
    pixel(u+w*1.12*Math.cos(theta),b+h*1.05*Math.sin(theta),shade(leaves[k],sky+between(-2,2)),2,1)
   }
  }
 }
 for(let k=0;k<8;k++){
  for(let j=0;j<4;j++){pos(k,j);tree(k,j)}
  pos(k,6);
  for(let [u,v,w,h] of [[59,106,42,27],[134,104,38,30],[95,73,43,33]])spray(k,u,v,w,h,4.5)
 }
 const grasses=palette('18242d 22362f 294634 365939 426a38 5c803d 819b44 9db452 bed062 e3de83');
 const flowers=['c0ab7f d7c777 ffd879 fff0c5','365c4b 56816a 618d57 8fa851','80364b d94051 ff8e85 ffc2b0','b24931 f49947 ffd060 fff5af','784965 c07195 feb4bf fff9f1','22432c 36764a 7fa446 c4d951','604278 9063aa c494cb f1d6ff','928777 d5c5a3 f6f0be fffceb'].map(palette);
 function undergrowth(k,short){
  const p=flowers[k],width=k===0?45:75;
  for(let j=0;j<123;j++){
   const x=96+between(-width,width),edge=1-Math.abs(x-96)/width,y=between(164,183)-edge*between(2,12);
   const len=between(14,38)+20*edge+between(0,25)*(1-short*.47),d=between(-21,23),high=between(2,5.4);
   for(let t=0;t<len;t+=1.26){
    let f=t/len,q=x+d*f*f,v=y-t;
    pixel(q,v,shade(grasses,high+3*f),f>.8?2:4,3);
    if(t%7<1.4)line(q,v,q+d*.46,v-10,shade(grasses,high+f*2+1),2)
   }
   if(k!==0&&k!==1&&k!==5&&j%6===1){
    let u=x+d,b=y-len+1,r=between(4.4,9.8);
    for(let l=0;l<8;l++){
     let a=l*.785,w=u+Math.cos(a)*r,f=b+Math.sin(a)*r*.73;
     pixel(w-3,f-3,p[0],7,7);pixel(w-2,f-4,p[1],6,5);
     pixel(w-2,f-5,p[l<4?2:3],5,3)
    }
    pixel(u-4,b-5,p[2],9,9);pixel(u-2,b-4,0xf1bf4b,5,5)
   }else if(k===0&&j%7===1){
    let u=x+d,v=y-len+3;
    for(let l=0;l<12;l++)pixel(u+l*.62,v-2*l,p[l%4],3,5)
   }
  }
  if(k===1||k===5){
   for(let [x,y] of [[51,134],[131,126],[86,104]])spray(k===1?2:4,x,y-short*12,38,33,4.78,true)
  }
 }
 for(let k=0;k<8;k++){
  for(let j=0;j<2;j++){pos(k,4+j);undergrowth(k,j)}
  pos(k,7);
  if(k===7){
   // A group of pads, including the radial slit and a broken rim of sunlit pixels.
   for(const [cx,cy,r] of [[55,71,38],[72,133,26],[128,104,38],[114,45,20],[32,117,13],[144,155,12]]){
    let slit=between(-2.6,2.6);
    for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
     let a=Math.atan2(y,x),d=Math.hypot(x,y);
     if(Math.abs(a-slit)<.16||d>r+Math.sin(6*a)*1.22)continue;
     const val=3.93-(x+y)*1.55/r+between(-.81,.82)+.77*Math.cos(13*a);
     pixel(cx+x,cy+y,shade(leaves[3],val+(d>r-2?1.78:0)))
    }
   }
   continue
  }
  for(let i=0;i<1140;i++){
   let a=random()*TAU,f=Math.sqrt(random()),x=96+Math.cos(a)*83*f,y=96+Math.sin(a)*80*f;
   if(k<2){
    if(i%8===0){
     const rose=leaves[k];
     pixel(x,y,rose[2],4,3);pixel(x-1,y-1,shade(rose,between(4,10)),4,2)
    }
   }else{
    const val=between(2,7.9)+Math.cos(3*a+f*6);
    if(f>.5+Math.cos(a*4+1)*.11&&random()<f*.65)continue;
    pixel(x,y,shade(grasses,val),pick([2,3,6,9]),pick([2,3,7]));
    if(i%9===0)pixel(x-1,y-1,shade(grasses,val+2),5,2)
   }
  }
 }
 // Draw the sheet synchronously before starting the first render.
 ctx.putImageData(im,0,0);
 const tex=new T.CanvasTexture(canvas);tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter;
 return tex
}
uniforms.courtLeaves={value:courtArbor()};
// Subdivide vertically to keep the base of each plant fixed while its tips sway.
for(let [name,mode,n] of [['palaceTree',23,9],['palaceFlower',24,3],['palaceSpray',25,4],['palaceLeafFall',26,1]]){
 model(name,m=>{
  for(let j=0;j<n;j++){
   const a=j/n,b=(j+1)/n;
   m.quad([-.5,a,0],[.5,a,0],[.5,b,0],[-.5,b,0],0xffffff,mode);
   for(let i=0;i<4;i++)m.u[m.u.length-11+i*3]=i<2?a:b
  }
 })
}
function plantPalaces(){
 const keep=seed;
 // Western records courts, military grounds and grain depots; eastern ministries, workshops and observances.
 // Each entry names a local mix of canopy and understory tiles, from north to south.
 const beds=[
  ['57','467'],['62','015'],['43','035'],['16','147'],['10','234'],
  ['04','347'],['26','013'],['15','147'],['63','057'],['17','467'],
  ['62','015'],['24','013'],['65','157'],['37','051'],['62','157'],
  ['51','477'],['26','015'],['52','157'],['43','035'],['01','234'],
  ['71','467'],['36','013'],['72','067'],['14','246'],['15','447'],
  ['34','037'],['53','137'],['26','015'],['24','035'],['66','157']
 ];
 function courtBed(x,z){
  let side=Math.abs(x-972),i=Math.round((side-62)/83),j=Math.round((z-343)/60);
  if(i<0||i>2||j<0||j>4||Math.abs(side-62-i*83)>31||Math.abs(z-343-j*60)>21)return null;
  return beds[(x>972?15:0)+5*i+j]
 }
 const trees=[];
 for(const cell of world.values())for(const item of cell.items){
  const {name,x,z,data:p}=item;
  if(name!=='sprite'||!((x>690&&x<1254&&z>0&&z<660)||(x>1194&&x<1568&&z>-428&&z<=10)))continue;
  const bed=courtBed(x,z);
  if(p[11]>=104&&p[11]<112){
   if(bed)p[11]=104+Number(bed[0][Number(Math.sin(x*.27+z*.41)>.14)]);
   if(Math.abs(x-1416)<12&&z>-308&&z<-286){p[4]*=.72;p[5]*=.69}
   item.name='palaceTree';trees.push(item)
  }else if(p[11]>=96&&p[11]<104){
   if(bed)p[11]=96+Number(bed[1][Math.floor(p[7]*3)]);
   item.name='palaceFlower';p[1]=Math.max(.115,p[1]);p[4]*=.94
  }
 }
 seed=75274;
 for(let {x,z,data:p} of trees){
  let k=p[11]-104,h=p[5];
  // Detached tufts give parallax at the front, back and sides, including a reversed camera.
  const phase=range(-PI,PI);
  for(let i=0;i<(k===6?2:4);i++){
   let angle=phase+i*PI*.5,rad=range(.108,.19)*h;
   const u=x+Math.sin(angle)*rad,v=z+Math.cos(angle)*rad;
   const w=h*range(.43,.57),lift=(k===6?.58:k===7?.69:range(.56,.73))*h;
   add('palaceSpray',u,lift-w*.47,v,k===6?w*.8:w,w*.87,1,0,0xffffff,104+k,undefined,'bush',w)
   const items=world.get(Math.floor(u/50)+':'+Math.floor(v/50)).items;
   items[items.length-1].parentTree=p
  }
  // Scatter leaves beneath flowering trees and low grasses at the roots.
  if(h>=4){
   const w=Math.min(4.78,h*.58);
   add('palaceLeafFall',x,.165,z,w,w*.78,1,0,0xe2e1d1,96+clamp(k,2,6),undefined,'lane',w);
   if(k<2||k===5)add('palaceLeafFall',x,.171,z,w*1.93,w*1.68,1,0,0xfff8ea,k===5?97:96+k,undefined,'lane',w);
   const bed=courtBed(x,z);
   for(let j=0;j<3;j++){
    let a=phase+TAU*j/3,dx=.89*Math.cos(a),dz=.78*Math.sin(a);
    const flower=bed?96+Number(bed[1][j]):k<2?pick([96,97,99,103]):k===7?pick([96,100,102]):pick([97,98,101,103]);
    let size=range(.82,1.66);
    add('palaceFlower',x+dx,.146,z+dz,size*1.54,size,1,0,0xffffff,flower,undefined,'bush',2.2)
   }
  }
 }
 // Keep the central bridge, boat lanes and pavilion footprints clear.
 for(const [x,z,w] of [[1058,260,1.8],[1057,259,1.2],[1048,271,2.4],[1049,269,1.4],[1052,254,1.7],
  [1425,-311,2.9],[1428,-312,1.9],[1427,-315,3.5],[1408,-315,2.6],[1406,-318,3.4],[1410,-320,2.4],
  [1438,-325,3.5],[1435,-323,2.8],[1392,-329,3.3],[1394,-331,2.7]]){
  add('palaceLeafFall',x,.152,z,w,w*.97,1,0,0xeaf7e6,103,undefined,'lane',w)
 }
 seed=keep
}
