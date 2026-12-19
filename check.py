from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,io
from PIL import Image
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':1280,'height':800})
 page.on('console',lambda m:print(m.type,m.text[:1100],flush=True) if m.type!='warning' or 'GL_' in m.text else None)
 page.on('pageerror',lambda err:print(err,flush=True))
 page.goto(Path('长安春游图.html' if Path('长安春游图.html').exists() else 'index.html').resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden',timeout=25000)
 print(page.evaluate('({count,structures,cityData,draws:renderer.info.render.calls})'),flush=True)
 for arg in sys.argv[1:] or ['1','0','6']:
  i=int(arg[0]);j=int(arg[1]) if len(arg)>1 else 0
  page.evaluate(f'goto({i},true);lighting({j});if(hidden!={str(len(arg)>2).lower()})toggle()')
  page.wait_for_function('!dirty')
  page.evaluate("document.querySelector('#restore').style.opacity=0")
  assert page.evaluate("!renderer.getContext().isContextLost()"),arg
  shot=page.screenshot(timeout=40000)
  assert len(Image.open(io.BytesIO(shot)).resize((54,32)).getcolors(2048))>100,arg
  Path('previews/'+arg+'.png').write_bytes(shot)
  print('done',arg,flush=True)
 b.close()
