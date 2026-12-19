"""Street-height regression: use the public tour selector, stroll and click-path walker, never teleport between samples."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
import sys,json,base64
before='--before' in sys.argv
out=Path('previews/漫游旧版' if before else 'previews/漫游新版')
out.mkdir(exist_ok=True,parents=True)
source='皇城巡游.html' if before or '--packed' in sys.argv else 'index.html'
def sheet(report):
 font=ImageFont.truetype('C:/Windows/Fonts/simhei.ttf',14)
 for j in range(3 if before else 4):
  for group in range(2):
   tile=Image.new('RGB',(1152,24+202*(6 if group==0 else 7)),'#211b17')
   ctx=ImageDraw.Draw(tile)
   for item in report:
    i=item['index']-group*24
    if not 0<=i<(24 if group==0 else 25):continue
    img=Image.open(out/f"{item['index']:02}-{j}.jpg")
    x=288*(i%4);y=202*(i//4)
    tile.paste(img.resize((288,180)),(x,y))
    ctx.text((x+4,y+182),str(item['index'])+' '+item['name'],fill='#ffe6b4',font=font)
   tile.crop((0,0,tile.width,tile.height-24)).save(out/f'walk-{j}-{group}.jpg',quality=93)
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':768,'height':480})
 errors=[]
 page.on('pageerror',lambda e:(print(e.stack,flush=True),errors.append(str(e))))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text else None)
 page.goto(Path(source).resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden',timeout=45000)
 page.evaluate("window.requestAnimationFrame=()=>0")
 page.wait_for_timeout(140)
 report=[]
 for idx in range(49):
  if any(k.isnumeric() for k in sys.argv) and str(idx) not in sys.argv:continue
  data=page.evaluate("""([i,old])=>{
    palaceVisit(i);stroll();
    if(!walker)throw Error('no walker '+i);
    let [name,,x,z]=palaceViews[i],origin=[walker.x,walker.z,walker.y],travel=0,shots=[],steps=[],legs=[],elapsed=0;
    const routes=[
      [[972,631,0],[981,617,2.91]],[[975,583,-.91],[966,567,2.68]],
      [[972,551,.99],[977,533,2.34]],[[986,493,-1.46],[967,492,2.6]],
      [[966,441,.98],[953,433,3.3]],[[990,376,-.67],[975,372,2.7]],
      [[972,294,-.11],[962,281,3.39]],[[972,241,.35],[950,245,2.7]],
      [[890,275,1.12],[882,285,3.84]],[[1049,265,-.9],[1062,275,3.4]],
      [[979,157,.37],[961,164,2.53]],[[961,83,-.73],[977,90,3.62]],
      [[1385,-14,-.12],[1399,-19,3.39]],[[1385,-77,.19],[1385,-88,3.48]],
      [[1415,-69,.52],[1405,-87,3.65]],[[1372,-148,-.5],[1394,-143,3.64]],
      [[1392,-209,.31],[1379,-211,2.74]],[[1281,-305,.5],[1261,-305,2.7]],
      [[1416,-318,.13],[1416,-337,3.2]]
    ];
    let plan=routes[i];
    if(!plan){
     let [,u,v]=ministryAngles[i-mainPalaces],s=i%2?1:-1;
     x-=u;z-=v;
     plan=[[x-11*s,z+2,-.58*s],[x+6*s,z+7,Math.PI+.33*s]]
    }
    const capture=(j,phi,tilt,lens)=>{
      Object.assign(view,{s:lens,phi,tilt});lighting([0,0,1,2][j]);dirty=true;
      draw(4+elapsed,view);shots.push(canvas.toDataURL('image/jpeg',.91).split(',')[1]);
      steps.push([walker.x,walker.z,walker.y,phi,tilt,lens].map(v=>+v.toFixed(3)))
    };
    capture(0,view.phi,view.tilt,view.s);
    for(let [j,[a,b,turn]] of plan.entries()){
     let from=travel;
     for(let attempt=0;attempt<3;attempt++){
      let xx=walker.x,zz=walker.z;
      const goal=attempt===0?[a,b]:[xx+Math.cos(turn+attempt*2)*12,zz+Math.sin(turn+attempt*2)*12];
      walker.path=routeTo(...goal);
      let frames=0;
      while(walker.path.length&&frames++<380){
       let u=walker.x,v=walker.z;
       advance(.095,0,0);
       travel+=Math.hypot(walker.x-u,walker.z-v);elapsed+=.095
      }
      if(travel-from>6)break
     }
     legs.push(+(travel-from).toFixed(2));
     capture(j+1,turn,j?.46:.411,j?29:23)
    }
    if(!old)capture(3,steps[2][3]-.67,.491,32);
    if(renderer.getContext().isContextLost())throw Error('GL');
    return {index:i,name,origin,travel:+travel.toFixed(2),legs,steps,shots}
  }""",[idx,before])
  for j,s in enumerate(data.pop('shots')):(out/f'{idx:02}-{j}.jpg').write_bytes(base64.b64decode(s))
  report.append(data)
  if idx%10==9:print(idx+1,flush=True)
  if errors:raise RuntimeError(errors[0][:1300])
 b.close()
 if len(report)<49 and '--refresh' in sys.argv and not before:
  previous=json.loads((out/'routes.json').read_text(encoding='utf8'))
  for r in report:previous[r['index']]=r
  report=previous
 if len(report)==49:
  sheet(report)
  (out/'routes.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),encoding='utf-8')
 print('walked',len(report),'short',[(a['index'],a['legs']) for a in report if min(a['legs'])<5], 'sum',round(sum(a['travel'] for a in report)))
