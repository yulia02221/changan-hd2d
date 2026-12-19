from pathlib import Path
from playwright.sync_api import sync_playwright
import json,base64
from PIL import Image
out=Path('previews/登殿');out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':1024,'height':640})
 err=[]
 t.on('pageerror',lambda e:(print(e.stack[:500],flush=True),err.append(str(e))))
 t.on('console',lambda m:err.append(m.text[:650]) if m.type=='error' or 'GL_INVALID' in m.text else None)
 t.goto(Path('含元殿·龙尾道.html').resolve().as_uri())
 t.wait_for_selector('#loading',state='hidden',timeout=62000)
 t.wait_for_function('walker&&walker.z>29&&!dirty')
 t.screenshot(path=out/'起点.jpg',quality=90)
 t.locator('#audience').click()
 t.locator('[data-slope="1"]').click()
 t.wait_for_function('walker.z<29')
 t.keyboard.down('a');t.wait_for_function('!walker.guide&&walker.x<1384.95');t.keyboard.up('a')
 t.evaluate('window.requestAnimationFrame=()=>0')
 t.wait_for_timeout(220)
 for side in [0,1,-1]:
  d=t.evaluate("""side=>{
   audienceStart(side);lighting(side===-1?2:side);
   let report=[],shots=[],prev=0,first=walker.x,k=0,up=0;
   function photo(id){
    draw(k/24,view);shots.push([id,canvas.toDataURL('image/jpeg',.94).split(',')[1]])
   }
   while(walker.guide&&k<1700){
    let n=walker.guide.i,h=walker.y;
    walkAudience(1/24,0,0);k++;
    up=Math.max(up,Math.abs(walker.y-h));
    if(n!==prev){
     report.push([n,walker.x,walker.z,walker.y].map(x=>+x.toFixed(3)));
     photo(n);prev=n
    }
   }
   if(walker.guide||walker.y<10||walker.z> -89||up>.77)throw Error(JSON.stringify([report,k,up]));
   photo('top');
   for(let j=0;j<5;j++){
    Object.assign(view,{s:22+j*2,phi:[-1.45,-2.1,2.61,3.14,.38][j],tilt:.39});dirty=true;
    photo('r'+j)
   }
   return {report,k,up,shots}
  }""",side)
  shots=d.pop('shots');print(side,d,flush=True)
  (out/f'route{side}.json').write_text(json.dumps(d))
  sheet=Image.new('RGB',(1024,160*((len(shots)+3)//4)))
  for i,(j,s) in enumerate(shots):
   f=out/f'{side}_{j}.jpg';f.write_bytes(base64.b64decode(s))
   sheet.paste(Image.open(f).resize((256,160)),(i%4*256,i//4*160))
  sheet.save(out/f'leg{side}.jpg',quality=90)
  assert not err,err[:2]
 b.close()
