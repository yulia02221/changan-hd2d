'use strict';
// Offline pixel painting for Chang'an. Each surface has a tile in the shared 4x4 sheet.
function brocade(){
 const sheet=document.createElement('canvas'),N=256;
 sheet.width=sheet.height=4*N;
 const ctx=sheet.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingEnabled=false;
 let state=2317;
 const random=()=>((state=(Math.imul(state,22695477)+1)>>>0)/4294967296),roll=n=>Math.floor(random()*n);
 const px=(u,v,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(u),Math.round(v),w,h)};
 const choose=colors=>colors[roll(colors.length)];
 const patch=(k,fn)=>{
  ctx.save();ctx.translate(k%4*N,Math.floor(k/4)*N);ctx.beginPath();ctx.rect(0,0,N,N);ctx.clip();fn();ctx.restore()
 };
 // Interlocking flat tiles, round covers and occasional lichen.
 patch(0,()=>{
  px(0,0,256,256,'#152033');
  for(let y=-8;y<256;y+=8)for(let x=0;x<256;x+=8){
   const blue=choose(['#344660','#394d63','#31415a','#415367','#3b4b61']);
   px(x+2,y,6,7,blue);px(x+3,y+6,5,1,'#738089');
   if(roll(8)==0)px(x+4,y+roll(6),2,1,'#66755d');
   const yy=y+4;
   px(x,yy,4,8,'#152331');px(x,yy,3,7,'#566c80');px(x,yy,1,6,'#97a4aa');
   px(x+2,yy,1,6,'#334157');px(x,yy+6,3,1,'#819497')
  }
 });
 patch(1,()=>{
  for(let y=0;y<256;y+=16)for(let x=0;x<256;x+=16){
   px(x,y,16,16,'#74614f');px(x+1,y+1,15,15,choose(['#bcb09a','#b3a38e','#c0b09c','#bbad95']));
   px(x+1,y,15,1,'#ddd4bb');px(x+1,y+1,1,12,'#d3c8aa');
   if(roll(6)==0){px(x,y+13,3,3,'#7d7458');px(x+1,y+12,2,2,'#9b935b')}
   for(let k=0;k<9;k++)px(x+2+roll(13),y+1+roll(14),1+roll(2),1,choose(['#d0c2a5','#9f9685','#cdc1aa']))
  }
 });
 for(let k=2;k<=5;k++)patch(k,()=>{
  let green=k===3,water=k===4,wood=k===5;
  let colors=(green?'22553b 356f44 538541 70a044 97b557 b2c75a':water?'18455a 115e71 1c7b80 218d87 369b90 6fbfb1':wood?'3c2422 563026 794132 945534 b8754a e69967':'986b4b b0895e bd996c d6b584 e0c195 f5d9a2').split(' ').map(x=>'#'+x);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
   let q=Math.PI/128;
   let level=2.55+Math.sin(i*q*3+Math.sin(j*q*5))*.56+Math.sin(j*q*7+Math.cos(i*q*4))*.43+random()*1.9-.85;
   if(wood)level+=.85*Math.sin(i*.71+Math.sin(j*q*2));
   px(i,j,1,1,colors[Math.max(0,Math.min(5,Math.floor(level)))])
  }
  for(let n=0;n<(green?2250:850);n++){
   let x=roll(256),y=roll(256);
   if(green){
    for(let b=0;b<3;b++){
     let h=roll(5)+1;
     px(x+b*2,y-h,1,h,colors[roll(2)+1]);px(x+b*2+1,y-h,1,2,colors[4+roll(2)])
    }
    if(roll(24)==0)px(x,y-5,2,2,choose(['#efe5ab','#f9b449','#ffccaf']))
   }else if(water)px(x,y,2+roll(12),1,colors[1+roll(4)]);
   else if(wood)px(x,y,1,roll(26),colors[roll(5)]);
   else{
    let w=2+roll(5);px(x,y,w,2,colors[1]);px(x,y-1,w,2,colors[2+roll(3)]);px(x+1,y-1,w-1,1,colors[5])
   }
  }
 });
 // Four kinds of Tang timber screens. Emissive pixels are coded in the red channel.
 for(let k=0;k<4;k++)patch(6+k,()=>{
  let frame=['#642c1f','#44232a','#692021','#214944'][k];
  for(let j=0;j<2;j++)for(let i=0;i<2;i++){
   let x=i*128,y=j*128;
   px(x,y,128,128,'#291d28');px(x+3,y+2,122,123,'#b96630');px(x+5,y+4,118,120,frame);
   for(let side of [0,1]){
    let u=x+10+side*56;
    px(u,y+10,51,105,'#301c22');px(u+3,y+13,45,97,'#f6ae54');
    for(let row=0;row<7;row++)for(let col=0;col<4;col++){
     let a=u+3+col*11,b=y+12+row*14;
     px(a,b,11,14,frame);px(a+2,b+2,9,12,choose(['#ffc36a','#ffcb73','#ffd282','#f7bf72']));
     if(k===0&&(row==0||row==6)||k===2&&(col+row)%2===0)px(a+4,b+5,7,2,frame);
     if(k===1||k===3)px(a+3,b+1,2,11,'#995234');
     if(k===3&&(row===1||row===5))px(a+2,b+4,9,5,frame)
    }
    if(k===2||k===1){
     px(u,y+85,51,32,frame);px(u+4,y+89,43,24,'#391f25');px(u+7,y+91,37,19,'#9c472c');
     px(u+8,y+91,35,2,'#ce8548')
    }
   }
   for(let i=0;i<6;i++)px(x+11+i*20,y+118,8,2,'#d99452')
  }
 });
 patch(10,()=>{
  px(0,0,N,N,'#e9d6b7');
  for(let i=0;i<8400;i++)px(roll(N),roll(N),1+roll(5),1,choose(['#cdbfa9','#fff2d9','#dfcfb8']));
  for(let j=0;j<2;j++)for(let i=0;i<2;i++){
   let x=i*128,y=j*128;
   for(let b of [0,107,117]){px(x,y+b,128,10,'#552c25');px(x,y+b,128,2,'#bd743f')}
   for(let b=0;b<128;b+=16){px(x+b,y+7,8,9,'#36272b');px(x+b+1,y+9,6,4,'#a55732')}
   for(let b of [0,122]){px(x+b,y,6,112,'#72361e');px(x+b,y,2,106,'#b7623f')}
  }
 });
 patch(11,()=>{
  px(0,0,256,256,'#5f6263');
  for(let j=0;j<256;j+=12)for(let i=-24;i<256;i+=32){
   let x=i+(j%24?16:0);
   px(x,j,31,11,choose(['#9f9a88','#afa693','#8e9188']));px(x,j,30,1,'#ccc3aa')
  }
 });
 for(let k=0;k<4;k++)patch(12+k,()=>{
  let bg=['#aa3328','#1c6260','#ba682d','#2a435b'][k];
  px(0,0,N,N,bg);
  for(let j=0;j<256;j+=32)for(let i=0;i<256;i+=32){
   for(let b=0;b<12;b++)for(let s of [-1,1])for(let t of [-1,1]){
    px(i+16+s*b,j+16+t*(12-b),2,2,'#f3b755');
    if(b<6)px(i+16+s*b,j+16+t*(6-b),2,2,'#f7df96')
   }
   px(i+15,j+14,4,5,'#fff0b4')
  }
 });
 const tex=new T.CanvasTexture(sheet);tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestMipmapLinearFilter;
 return tex
}
uniforms.weaveMap={value:brocade()};
