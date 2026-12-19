"""Review the palace route from the entry build, including the actual walker."""
from pathlib import Path
import base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
out=Path('previews/御道')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel="chrome",headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':1200,'height':750})
 errors=[]
 page.on('pageerror',lambda e:(print(e.stack,flush=True),errors.append(str(e))))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text else None)
 page.goto(Path('皇城巡游.html').resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden')
 assert page.locator('#place').inner_text()=='朱雀门'
 page.screenshot(path=out/'巡游入口.jpg',quality=93)
 page.locator('#courtNext').click()
 page.wait_for_function('!dirty&&palaceIndex===1')
 page.keyboard.press('p')
 page.locator('#officeSpots button').filter(has_text='太常寺').click()
 page.wait_for_function('!dirty')
 page.locator('#entrance').click()
 page.wait_for_function('!dirty&&atEntrance')
 page.locator('#stroll').click()
 page.wait_for_function('walker&&!dirty')
 page.keyboard.press('v')
 page.set_viewport_size({'width':390,'height':844})
 page.locator('#courtList').click()
 assert page.evaluate("courtPanel.scrollWidth===courtPanel.clientWidth")
 page.locator('#royalSpots button').first.click()
 page.wait_for_function('!dirty')
 page.screenshot(path=out/'窄屏.jpg')
 page.set_viewport_size({'width':960,'height':600})
 page.evaluate("window.requestAnimationFrame=()=>0")
 page.wait_for_timeout(220)
 print(page.evaluate("""()=>{
 let walk=(x,z,n)=>{free();Object.assign(view,{x,z,phi:0});stroll();for(let i=0;i<n;i++)advance(.098,0,-1);return [walker.x,walker.z,walker.y]};
 let a=walk(972,678,860);
 if(a[1]>291)throw Error('御街 '+a);
 let bridge=walk(1416,-289,108);
 if(bridge[1]>-336)throw Error('太液 '+bridge);
 for(let i=mainPalaces;i<palaceViews.length;i++){
   let [name,,x,z]=palaceViews[i],[,u,v]=ministryAngles[i-mainPalaces];x-=u;z-=v;let w=walk(x,z+30,63);
   if(w[1]>z+6)throw Error(name+w)
 }
 return {main:a,bridge,entries:palaceViews.length-mainPalaces}
 }"""),flush=True)
 for k,num in [('巡游',49),('南门',30),('实走',15)]:
  sheet=Image.new('RGB',(1250,156*((num+4)//5)))
  for i in range(num):
   data=page.evaluate("""([k,i])=>{
   if(k==='实走'){
     free();Object.assign(view,{x:972,z:[661,628,594,569,525,507,458,432,391,361,334,312,651,645,305][i],phi:i%2?.26:-.31});stroll();
     for(let j=0;j<17;j++)advance(.098,0,-1);
     Object.assign(view,{tilt:.42,s:31});dirty=true;
   }else palaceVisit(k==='南门'?i+mainPalaces:i,k==='南门');
   draw(7,view);return canvas.toDataURL('image/jpeg',.95).split(',')[1]}""",[k,i])
   buf=base64.b64decode(data)
   im=Image.open(io.BytesIO(buf))
   sheet.paste(im.resize((250,156)),(250*(i%5),156*(i//5)))
   if i<19 and k!='南门':(out/(k+str(i)+'.jpg')).write_bytes(buf)
  sheet.save(out/(k+'总览.jpg'),quality=94)
 assert not errors,errors[:1]
 print('OK',flush=True)
 b.close()
