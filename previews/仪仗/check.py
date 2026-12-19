from pathlib import Path
import base64,io,json,sys,re
from PIL import Image
from playwright.sync_api import sync_playwright
out=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':980,'height':620});issues=[]
 page.on('pageerror',lambda e:(print(e.stack,flush=True),issues.append(str(e))))
 page.on('console',lambda m: (print(m.text[:1800],flush=True),issues.append(m.text)) if m.type=='error' or 'GL_INVALID' in m.text else None)
 if '--inline' in sys.argv:
  html=Path('index.html').read_text(encoding='utf-8').replace('<link rel="stylesheet" href="style.css">','<style>'+Path("style.css").read_text(encoding='utf-8')+'</style>')
  page.set_content(re.sub('<script src="([^"]+)"></script>',lambda m:'<script>'+Path(m.group(1)).read_text(encoding='utf-8').replace('</script','<\\/script')+'</script>',html))
 else:page.goto(Path('index.html').resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden',timeout=48000)
 page.evaluate('window.requestAnimationFrame=()=>0')
 print(page.evaluate("""()=>{let a={};for(let c of world.values())for(let o of c.items)if(Math.abs(o.x-1385)<25&&o.z>=-70&&o.z< -6){let k=o.name+(o.name==='sprite'?o.data[11]:'');a[k]=(a[k]||0)+1}return a}"""),flush=True)
 views=[(0,-11,0,.407,27,0),(0,-22,.25,.44,33,0),(0,-32,.972,.41,24,0),(-10,-33,-.5,.405,21,1),(0,-46,.55,.43,22,0),(0,-56,0,.388,42,0),(0,-66,2.89,.39,29,1),(4,-52,-.9,.44,26,2),(43,-49,.53,.41,31,0),(-33,-67,2.12,.418,31,1),(0,-46,0,.57,115,0),(0,-28,2.86,.415,31,0),(-10,-56,-.08,.412,22,0),(13,-13,3.2,.42,21,1),(0,-61,0,.42,31,2)]
 views.extend([(0,-90,0,.40,21,0),(16,-90,1.28,.44,24,0),(-14,-90,-1.38,.47,21,1)])
 table=Image.new('RGB',(1200,6*252))
 print('retinue',page.evaluate("Array.from(world.values()).flatMap(c=>c.items.filter(t=>t.name==='courtRetinue')).length"),flush=True)
 for k,shot in enumerate(views):
  src=page.evaluate("""([x,z,phi,tilt,s,light])=>{
   free();Object.assign(view,{x:1385+x,z,phi,s,tilt});
   if(z===-90){
    Object.assign(view,{x:1385,z:-63,phi:0});stroll();
    while(walker.z>-90.21){const old=walker.z;advance(.098,0,-1);if(old===walker.z)throw Error('stair blocked')}
    for(let i=0;i<Math.abs(x)/.46;i++)advance(.098,Math.sign(x),0);
    if(walker.y<10)throw Error('failed to climb to the upper landing');
   }else stroll();
   Object.assign(view,{phi,s,tilt});lighting(light);
   draw(7.15,view);return canvas.toDataURL('image/jpeg',.946).split(',')[1]}""",shot)
  buf=base64.b64decode(src)
  (out/f'{k:02}.jpg').write_bytes(buf)
  table.paste(Image.open(io.BytesIO(buf)).resize((400,252)),((k%3)*400,(k//3)*252))
  if issues:raise RuntimeError(issues[0][:700])
 table.save(out/'sheet.jpg',quality=95)
 print(page.evaluate("""()=>{
  free();Object.assign(view,{x:1385,z:25,phi:0});stroll();for(let i=0;i<280;i++)advance(.098,0,-1);
  return [walker.x,walker.z,walker.y];
 }"""),flush=True)
 b.close()
