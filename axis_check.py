"""Walk the court axis and both ascents, verifying walkable heights and real street cameras."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
import sys,base64,json
old='--old' in sys.argv
out=Path('previews')/('含元旧景' if old else '含元新景')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':1152,'height':720})
 errors=[]
 page.on('pageerror',lambda e:(print(e.stack[:420],flush=True),errors.append(str(e))))
 page.on('console',lambda m:errors.append(m.text[:500]) if m.type=='error' or 'GL_INVALID' in m.text else None)
 page.goto(Path('皇城巡游.html' if old or '--packed' in sys.argv else 'index.html').resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden',timeout=60000)
 page.evaluate('window.requestAnimationFrame=()=>0')
 page.wait_for_timeout(100)
 data=page.evaluate("""()=>{
   const shots=[],positions=[];
   palaceVisit(12);stroll();
   function frame(name,a,s,tilt,t=0){
    Object.assign(view,{s,phi:a,tilt});lighting(t);dirty=true;draw(2+shots.length*2.25,view);
    shots.push([name,canvas.toDataURL('image/jpeg',.94).split(',')[1]]);
   }
   function go(x,z){
    walker.path=routeTo(x,z);
    for(let k=0;walker.path.length&&k<560;k++)advance(.09,0,0);
    positions.push([x,z,...[walker.x,walker.z,walker.y].map(v=>+v.toFixed(2))]);
   }
   frame('01',0,view.s,view.tilt);go(1385,13);frame('02',-.31,35,.32);
   go(1385,0);frame('03',0,27,.399);go(1385,-15);frame('04',0,view.s,.35);
   go(1385,-34);frame('05',.17,42,.34);frame('06',-2.95,42,.35,1);
   go(1385,-56);frame('07',0,42,.369);frame('08',-.12,72,.28,1);
   go(1385,-73);frame('09',.21,31,.33);go(1385,-82);frame('10',-.33,28,.44);
   go(1385,-90.5);frame('11',-.31,23,.331);frame('12',1.25,39,.43,1);
   frame('13',Math.PI,53,.43,2);
   for(const d of [1,-1]){
    free();Object.assign(view,{x:1385,z:-35,s:34,phi:0});stroll();
    const q=d>0?'e':'w';
    go(1385+25*d,-40);go(1385+43*d,-48);frame(q+'1',.53*d,41,.35);
    go(1385+31.5*d,-68.5);frame(q+'2',.84*d,28,.37,1);frame(q+'3',-2.4*d,27,.42);
    go(1385+20*d,-88);frame(q+'4',.89*d,40,.36);go(1385+19*d,-91);frame(q+'5',d*1.84,33,.48,2)
   }
   if(renderer.getContext().isContextLost())throw Error('WebGL context lost');
   return {shots,positions}
 }""")
 shots=data.pop('shots')
 print(data,flush=True)
 sheet=Image.new('RGB',(1152,240*((len(shots)+2)//3)))
 for i,(name,shot) in enumerate(shots):
  f=out/(name+'.jpg')
  f.write_bytes(base64.b64decode(shot))
  sheet.paste(Image.open(f).resize((384,240)),(i%3*384,i//3*240))
 sheet.save(out/'survey.jpg',quality=92)
 (out/'route.json').write_text(json.dumps(data))
 assert not errors,errors[:3]
 b.close()
