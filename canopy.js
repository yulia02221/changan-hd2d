'use strict';
// A separate 8 x 4 sheet gives the canopies space for isolated leaves and branch tips.
function arbor(){
 let map=document.createElement('canvas');map.width=1536;map.height=768;
 let c=map.getContext('2d',{willReadFrequently:true});
 const hues=[
  '52233d 7b2a4b a0345a c8466b e75e79 fc8592 ffadb0 ffdfbf fff2ce',
  '4c2844 73355c 97436d bd5d84 e488a3 f5a5ad ffc2bd ffd9c9 fff7e2',
  '182c32 163d38 1e5047 216951 358757 619c47 8eb753 c5d95f f5e590',
  '193532 1c5034 35633c 487937 6d9940 98b342 bcc953 dbe67b f7efa7',
  '172b32 254135 285537 39703c 62873c 93a441 bfb548 e0d05e f8ec84',
  '472330 6a2c21 923829 ad4b22 d66927 e98c36 fab353 ffd26e fff3b4',
  '102139 182e37 174139 215548 20674f 388055 639e5c 83bc65 b3d478',
  '143643 204c43 2e6440 4b8246 6e9740 98bd4b b2cb54 d2d768 eded9d'
 ].map(row=>row.split(' ').map(col=>'#'+col));
 let r=6547;
 const rng=()=>((r=Math.imul(r,16807)>>>0)/4294967296),between=(a,b)=>a+(b-a)*rng();
 function dot(x,y,color,w=1,h=1){c.fillStyle=color;c.fillRect(x|0,y|0,w,h)}
 function mark(a,b,u,v,r0,r1,col){
  let n=Math.ceil(Math.hypot(u-a,v-b)*1.35);
  for(let j=0;j<=n;j++){let t=j/n,s=Math.max(1,Math.round(r0+(r1-r0)*t));dot(a+(u-a)*t-s*.5,b+(v-b)*t-s*.5,col,s,s)}
 }
 for(let id=0;id<32;id++){
  let k=id%8,p=hues[k],kind=Math.floor(id/8);
  c.save();c.translate(192*k,192*kind);c.beginPath();c.rect(0,0,192,192);c.clip();
  const timber=(x,y,u,v,h)=>{
   mark(x,y,u,v,h,h*.51,'#372532');
   mark(x-.14*h,y,u-.14*h,v,h*.58,h*.25,'#684134');
   mark(x-.24*h,y,u-.24*h,v,h*.18,1,'#bc7746')
  };
  const fork=between(-9,10);
  for(let i=0;i<7;i++)timber(96,178,between(77,116),189,5);
  timber(96,187,96+fork,148,16);timber(96+fork,149,96-fork,107,10);
  let sprays=[];
  for(let arm=0;arm<9;arm++){
   let dx=(arm-4)/4,tx=96+dx*(k===6?31:62),ty=between(29,56)+Math.abs(dx)*(k===6?69:38);
   let x=96+dx*between(18,39),y=ty+between(26,51);
   timber(96+fork,145,x,y,between(5,10));timber(x,y,tx,ty,5);
   for(let j=0;j<6;j++){
    let a=tx+between(-15,15),b=ty+between(-11,18);
    timber(x,y,a,b,between(1.6,3.42));
    sprays.push([a,b,between(8,18),between(.61,1.23)])
   }
  }
  for(let [x,y,size,w] of sprays.sort((a,b)=>b[1]-a[1])){
   const crown=(x,y,r,high)=>{
    for(let j=0;j<r*r*1.89;j++){
     let an=6.2832*rng(),t=Math.sqrt(rng())*(.87+.2*Math.sin(an*5+y)+.1*rng());
     let a=t*Math.cos(an),b=t*Math.sin(an);
     let val=3.26+high+(.8-y*.012)-a*1.38-b*2.82+between(-1.8,1.75);
     let u=x+a*r*w,v=y+b*r*.78;
     dot(u,v,p[clamp(val|0,0,8)],rng()<.74?2:1,rng()<.45?1:2);
     if(k<2&&rng()<.063){dot(u,v,p[7],3,1);dot(u+1,v-1,p[8],1,3);dot(u+1,v,'#ea8485')}
    }
   };
   if(k===7)for(let i=0;i<7;i++){
    let shift=between(-10,10),size=between(14,57);
    for(let j=0;j<size;j++)if(rng()>.18)dot(x+shift+2.46*Math.cos(j*.105),y+j,p[1+Math.floor(6*rng())],1,2)
   }
   crown(x,y,size,0);crown(x-4,y-size*.43,size*.62,1.05)
  }
  c.restore()
 }
 let t=new T.CanvasTexture(map);t.magFilter=T.NearestFilter;t.minFilter=T.NearestMipmapLinearFilter;return t
}
uniforms.crowns={value:arbor()};
