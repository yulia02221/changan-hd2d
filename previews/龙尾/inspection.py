"""Exercise both flanking ramps, straight stair, and all three returns using the game walker."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,sys,json
from PIL import Image
out=Path(__file__).parent
root=out.parent.parent
with sync_playwright() as p:
 b=p.chromium.launch(channel="chrome",headless=True,args=["--enable-unsafe-swiftshader"])
 win=b.new_page(viewport={'width':960,'height':600})
 errors=[]
 win.on('pageerror',lambda e:(print(e.stack,flush=True),errors.append(str(e))))
 win.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text or 'GL_ERROR' in m.text else None)
 win.goto((root / ("皇城巡游.html" if "--packed" in sys.argv else "index.html")).as_uri())
 win.wait_for_selector('#loading',state='hidden',timeout=20000)
 win.evaluate("window.requestAnimationFrame=()=>0")
 win.wait_for_timeout(150)
 paths=win.evaluate("""()=>{let r=[];
 for(let s of [-1,0,1]){
  let x=1385+43*s,z=s?-49:-70;free();Object.assign(view,{x,z,phi:Math.atan(23*s/39)});stroll();
  let path=[],ds=s?105:46;
  for(let j=0;j<ds;j++){advance(.1,0,-1);if(j%4===0)path.push([walker.x,walker.y,walker.z])}
  let top=[walker.x,walker.y,walker.z];
  for(let j=0;j<ds;j++)advance(.1,0,1);
  let end=[walker.x,walker.y,walker.z];r.push({s,top,end,ok:top[1]>10&&top[2]<-89&&Math.hypot(end[0]-x,end[2]-z)<.87});
  if(!r.at(-1).ok)r.at(-1).path=path.slice(-5)
 }
 return r
 }""")
 print(paths,flush=True)
 assert all(p['ok'] for p in paths)
 looks=[
 ('approach',1385,-64,.12,.385,42,0),
 ('detail',1385,-79,.24,.607,20,0),
 ('ea',1428,-45,.47,.425,31,0),('eb',1415,-69,.47,.425,27,0),
 ('ec',1406,-88,3.64,.479,26,1),('ed',1415,-71,3.91,.57,24,2),
 ('wa',1342,-47,-.72,.453,26,1),('wb',1356,-73,-.19,.464,30,0),
 ('side',1370,-73,-.28,.375,28,0),('low',1343,-81,.58,.345,29,0),
 ('foot',1385,-73,.12,.59,24,1),('aerial',1385,-70,.21,.6,114,0),
 ('face',1397,-82,.17,.343,18,0),('head',1415,-75,-.198,.43,20,0),
 ('lamp',1421,-56,.85,.54,22,2),('reverse',1385,-83,3.04,.436,31,0)
 ]
 thumbs=[]
 for name,x,z,phi,tilt,lens,light in looks:
  data=win.evaluate("""([x,z,phi,tilt,lens,light])=>{
    free();Object.assign(view,{x:1385,z:-66,phi});stroll();walker.x=x;walker.z=z;
    walker.y=Math.max(.135,footing(x,z));Object.assign(view,{x,z,phi,s:lens,tilt,y:walker.y+2.28});lighting(light);dirty=true;
    draw(7.211,view);return canvas.toDataURL('image/jpeg',.961).split(',')[1]
  }""",[x,z,phi,tilt,lens,light])
  dest=out/(name+'.jpg');dest.write_bytes(base64.b64decode(data))
  thumbs.append(Image.open(dest).resize((350,219)))
 sheet=Image.new('RGB',(1400,876))
 for i,img in enumerate(thumbs):sheet.paste(img,(350*(i%4),219*(i//4)))
 sheet.save(out/'all.jpg',quality=92)
 print('errors',errors[:1],flush=True)
 assert not errors
 b.close()
