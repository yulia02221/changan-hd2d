"""Fixed camera studies of the imperial precinct. Pass --packed to test the standalone."""
from pathlib import Path
import sys,base64
from playwright.sync_api import sync_playwright
from PIL import Image
scenes=[
('朱雀门',972,646,66,-.21,.416,9,0),('门下',972,656,29,0,.32,3,1),
('御街',972,605,36,.21,.45,3,0),('柳岸',980,563,37,-.5,.48,3,0),
('午朝',972,500,48,-.24,.43,4,1),('花径',964,453,35,.4,.514,2,0),
('使节',978,392,42,-.51,.44,3,1),('承天',972,309,67,.23,.397,9,0),
('门夜',972,648,57,.13,.35,7,2),('东池',1060,265,41,-.4,.53,3,0),
('太极',972,226,107,-.28,.484,12,0),('两仪',972,145,77,.23,.447,7,1),
('甘露',972,75,52,-.24,.466,6,0),('含元',1385,-77,134,.33,.41,16,0),
('紫宸',1385,-219,69,-.2,.48,6,0),('太液',1416,-305,63,-.28,.46,4,1),
('太常',1034,602,49,.32,.51,4,0),('太庙',1200,602,61,-.26,.5,5,0),
('鸿胪',827,603,48,.31,.481,4,1),('司天',827,540,51,-.18,.54,6,2),
('都水',1117,481,46,-.23,.519,4,0),('尚书',1034,481,48,-.26,.49,5,0),
('丹凤门',1385,4,82,-.22,.367,10,1),('总览',972,479,540,0,1.13,2,0)]
out=Path('previews')/('御道旧' if '--old' in sys.argv else '御道')
out.mkdir(exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':1120,'height':700})
 errors=[]
 page.on('pageerror',lambda e: (print(e.stack,flush=True),errors.append(str(e))))
 page.on('console',lambda m: (print(m.text[:800],flush=True),errors.append(m.text)) if m.type=='error' else None)
 page.goto(Path('长安春游图.html' if '--packed' in sys.argv else 'index.html').resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden',timeout=24000)
 page.evaluate("window.requestAnimationFrame=()=>0")
 page.wait_for_timeout(150)
 for i,row in enumerate(scenes):
  if any(s.isdigit() for s in sys.argv) and str(i) not in sys.argv:continue
  data=page.evaluate("""([name,x,z,s,phi,tilt,y,L])=>{free();Object.assign(view,{x,z,s,phi,tilt,y});lighting(L);dirty=true;draw(7,view);return canvas.toDataURL('image/jpeg',.95).split(',')[1]}""",row)
  (out/(row[0]+'.jpg')).write_bytes(base64.b64decode(data))
  assert not errors
 print(page.evaluate('({count,structures})'))
 b.close()
 if all((out/(s[0]+'.jpg')).exists() for s in scenes):
  sheet=Image.new('RGB',(1280,1200))
  for i,s in enumerate(scenes):sheet.paste(Image.open(out/(s[0]+'.jpg')).resize((320,200)),(320*(i%4),200*(i//4)))
  sheet.save(out/'index.jpg',quality=94)
