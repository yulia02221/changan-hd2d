"""Exercise the actual walker on fixed street, residential and palace routes."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json,base64
out=Path('previews')/('before' if '--before' in sys.argv else 'after')
out.mkdir(exist_ok=True)
full='--large' in sys.argv
source='长安春游图.html' if '--packed' in sys.argv else 'index.html'
with sync_playwright() as session:
 b=session.chromium.launch(channel="chrome",headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport=dict(width=960 if full else 272,height=600 if full else 170))
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' or 'GL_INVALID' in m.text else None)
 page.goto(Path(source).resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden')
 page.evaluate("window.requestAnimationFrame=()=>0")
 page.wait_for_timeout(120)
 routes=page.evaluate("""()=>{
 const paths=[];
 function path(name,x,z,angle=0,l=14,lens=32){ paths.push({name,x,z,angle,l,lens}) }
 for(let [name,x,z,angle,l] of [
 ['含元前',1385,-13,0,54],['龙尾道',1428,-45,.525,40],['东阁',1469,-9,0,35],['西廊',1297,-112,0,40],['宣政',1385,-139,0,22],
 ['紫宸',1385,-202,0,22],['麟德',1270,-267,0,20],['太液南',1416,-275,0,20],
 ['丹凤门',1385,22,0,18],['承天门',972,325,0,29],['太极前',972,273,0,34],['两仪前',972,182,0,30],
 ['甘露前',972,104,0,26],['太极东',1062,285,0,31],['太极西',879,287,0,30],['北苑',970,55,0,15],
 ['兴庆前',1817,505,0,24],['龙池东',1903,605,0,42],['花萼',1747,647,0,14],['勤政',1815,641,1.57,25],
 ['朱雀门',972,676,0,29],['皇城南',972,627,0,84],['皇城北',972,438,0,91],['东外廊',1179,289,0,58],
 ['朱雀街',972,926,0,93],['明德门',972,1754,0,38],['金光门',-21,654,-1.57,40],['春明门',1972,654,1.57,43],
 ['东市',1625,816,0,65],['西市',319,838,0,65],['曲江',1829,1695,1.57,31],['乐游原',1581,1169,0,28]
 ])path(name,x,z,angle,l,39)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   path('大明'+s+'侧'+i,1385+s*141,-19-i*51,0,13,33);
   path('太极'+s+'侧'+i,972+s*211,58+i*51,0,11,33)
  }
  for(let i=0;i<3;i++)for(let j=0;j<5;j++)path('官署'+s+'-'+i+j,972+s*(62+i*83),362+60*j,0,12)
 }
 for(let i of [1,2,3,4,6,7,8,9])for(let j of [4,7,10])path('街'+i+'-'+j,X[i]-2,Z[j]+64,0,52)
 for(const info of districts){
  const n=info.name,p=destinations.get(n),i=X.findIndex(a=>a>p.x)-1,j=Z.findIndex(a=>a>p.z)-1;
  const w=X[i+1]-X[i]-dx(i)-dx(i+1),d=n==='永嘉'?66:Z[j+1]-Z[j]-dz(j)-dz(j+1);
  const x=X[i]+dx(i)+w*.5,z=n==='永嘉'?392:Z[j]+dz(j)+d*.5;
  path(n+'坊街',x-w*.5+4,z,-Math.PI/2,w-8,32)
 }
 for(const info of districts){
  const n=info.name,p=destinations.get(n),i=X.findIndex(a=>a>p.x)-1,j=Z.findIndex(a=>a>p.z)-1;
  const w=X[i+1]-X[i]-dx(i)-dx(i+1),d=n==='永嘉'?66:Z[j+1]-Z[j]-dz(j)-dz(j+1);
  const x=X[i]+dx(i)+w*.5,z=n==='永嘉'?392:Z[j]+dz(j)+d*.5;
  const corner=['SW','NE','SE','NW'].find(c=>c!==info.corner&&c!==info.pos);
  let side=corner[1]==='W'?-1:1,front=corner[0]==='N'?-1:1;
  path(n+'里巷',x+side*w*.25-13,z+front*(d*.25+.9),-Math.PI/2,26,30)
 }
 return paths
}""")
 if '--detours' in sys.argv:
  results=json.loads((out/'report.json').read_text(encoding='utf8'))
  detours=page.evaluate("""data=>{
    const extra=[],out=document.createElement('canvas'),c=out.getContext('2d');
    const samples=data.filter(a=>a.blocks>5||a.travel<7);
    out.width=canvas.width*4;out.height=canvas.height*Math.ceil(samples.length/4);
    for(const item of samples){
     free();
     Object.assign(view,{x:item.start[0],z:item.start[1],phi:0});stroll();
     let keep={dist:0};
     for(let i=0;i<16;i++){
      const phi=i*TAU/16,tx=walker.x-19*Math.sin(phi),tz=walker.z-19*Math.cos(phi);
      let path=routeTo(tx,tz);if(!path.length)continue;
      let dist=Math.hypot(path[0].x-walker.x,path[0].z-walker.z);
      if(dist>keep.dist)keep={dist,phi,path}
     }
     let start=[walker.x,walker.z];
     if(!keep.path)throw Error(item.name);
     view.phi=keep.phi;walker.path=keep.path;
     for(let j=0;j<310&&walker.path.length;j++)advance(.08,0,0);
     draw(8,view);
     let x=canvas.width*(extra.length%4),z=canvas.height*Math.floor(extra.length/4);
     c.drawImage(canvas,x,z);c.fillStyle='#28190bce';c.fillRect(x,z,96,20);c.font='14px SimSun';c.fillStyle='#ffdda2';c.fillText(item.name,x+4,z+14);
     extra.push({name:item.name,start,end:[walker.x,walker.z],distance:+Math.hypot(walker.x-start[0],walker.z-start[1]).toFixed(2)})
    }
    return [extra,out.toDataURL('image/jpeg',.92).split(',')[1]]
  }""",results)
  (out/'detours.json').write_text(json.dumps(detours[0],ensure_ascii=False),encoding='utf8')
  (out/'detours.jpg').write_bytes(base64.b64decode(detours[1]))
  assert not errors,errors[:2]
  print('Detours',len(detours[0]),'minimum distance',min(a['distance'] for a in detours[0]))
  b.close()
  sys.exit(0)
 if full:
  routes=[r for r in routes if r['name'] in sys.argv]
 report=[]
 for i in range(0,len(routes),1 if full else 20):
  pack=routes[i:i+(1 if full else 20)]
  result=page.evaluate("""([routes,full])=>{
   let out=document.createElement('canvas'),ctx=out.getContext('2d'),report=[],w=canvas.width,h=canvas.height;
   out.width=full?w:w*4;out.height=full?h:h*Math.ceil(routes.length/4);
   for(let [i,r] of routes.entries()){
    free(); Object.assign(view,{x:r.x,z:r.z,phi:r.angle,s:r.lens,tilt:.5,y:2});stroll();
    if(!walker)throw Error('no walker '+r.name);
    let start=[walker.x,walker.z],travel=0,points=[],blocks=0;
    let end=Math.ceil(r.l/.46);
    for(let j=0;j<=end;j++){
     let x=walker.x,z=walker.z;
     if(j<end)advance(.098,0,-1);
     let delta=Math.hypot(x-walker.x,z-walker.z);travel+=delta;
     if(j<end&&delta<.001)blocks++;
     if(j%8===0||j===end)points.push([+walker.x.toFixed(2),+walker.z.toFixed(2)]);
     if(j===Math.floor(end*.57)){
      view.s=r.lens;view.tilt=.49;dirty=true;draw(7,view);
      let a=(i%4)*w,b=Math.floor(i/4)*h;
      ctx.drawImage(canvas,a,b);
      const src=ctx.getImageData(a,b,w,h).data;
      let diff=0,count=0;
      for(let v=Math.floor(h*.28);v<h*.86;v+=2)for(let u=4;u<w*.97;u+=2){
       let t=(v*w+u)*4;
       diff+=+(Math.abs(src[t+1]-src[t-11])+Math.abs(src[t+1]-src[t-12*w+1])<19);count++
      }
      if(!full){ctx.fillStyle='#27180add';ctx.fillRect(a,b,110,18);ctx.fillStyle='#fff2d1';ctx.font='13px SimSun';ctx.fillText(r.name+' '+(diff/count*100).toFixed(0)+'%',a+4,b+14)}
      report.push({name:r.name,smooth:+(diff/count).toFixed(3),camera:[view.x,view.z]});
     }
    }
    Object.assign(report.at(-1),{start,travel:+travel.toFixed(1),blocks,points});
   }
   if(renderer.getContext().isContextLost())throw Error('context lost');
   return [report,out.toDataURL('image/jpeg',.91).split(',')[1]]
  }""",[pack,full])
  report.extend(result[0])
  (out/((pack[0]['name'] if full else f'walk{i//20:02d}')+'.jpg')).write_bytes(base64.b64decode(result[1]))
  if errors:raise RuntimeError(errors[:2])
  if not full:print(i,len(report),flush=True)
 if not full:
  (out/'report.json').write_text(json.dumps(report,ensure_ascii=False),encoding='utf-8')
  print('moved',sum(a['travel']>0 for a in report),'smooth',sum(a['smooth'] for a in report)/len(report))
 b.close()
