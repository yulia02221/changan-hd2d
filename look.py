"""Save focused offline previews or an overview of all ward cameras."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,io
from PIL import Image
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':1080,'height':675})
 page.on('console',lambda m:print(m.type,m.text[:1000],flush=True) if m.type!='warning' or 'GL_' in m.text else None)
 page.on('pageerror',lambda err:print(err.stack,flush=True))
 page.goto(Path('长安春游图.html' if '--packed' in sys.argv else 'index.html').resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden',timeout=25000)
 print(page.evaluate('({count,structures,cityData,shops:stats.shops,coaches:stats.carts,wards:destinations.size})'),flush=True)
 for arg in sys.argv[1:]:
  if arg=='--packed':continue
  n,light,*extra=(arg+':0').split(':')
  page.evaluate("""([n,light])=>{free();let walk=n.endsWith('~');if(walk)n=n.slice(0,-1);let v=n.endsWith('+')?sideVisits.get(n.slice(0,-1)):destinations.get(n);
   if(v)Object.assign(view,v);else goto(+n,true);lighting(+light);if(walk)stroll();
   if(!hidden)toggle();document.querySelector('#restore').style.opacity=0}""",[n,light])
  page.wait_for_function('!dirty')
  assert page.evaluate("!renderer.getContext().isContextLost()"),n
  shot=page.screenshot(type='jpeg',quality=91)
  assert len(Image.open(io.BytesIO(shot)).resize((54,32)).getcolors(2048))>100,n
  Path('previews/'+n+str(light)+'.jpg').write_bytes(shot)
 b.close()
