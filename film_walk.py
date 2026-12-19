"""Record the actual game canvas at deterministic time steps while the player follows tested paths."""
import base64,json,subprocess
from pathlib import Path
import imageio_ffmpeg
from playwright.sync_api import sync_playwright
routes=json.loads(Path('previews/漫游新版/routes.json').read_text(encoding='utf-8'))
# View index, destination leg, light, initial and final azimuth, lens and pitch.
scenes=[
 (7,1,0,-.26,.25,42,31,.389,.425),
 (19,1,0,-.48,.19,30,25,.47,.404),
 (46,1,0,.33,1.19,32,25,.54,.45),
 (11,1,0,.44,-.52,31,24,.45,.407),
 (10,2,1,1.78,2.69,33,29,.50,.441),
 (5,2,2,1.15,2.24,31,32,.43,.499),
 (18,1,2,-.29,.19,36,30,.531,.395)
]
fps=24
length=fps*7//2
dest='皇城漫步·七景.mp4'
cmd=[imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libx264','-threads','3','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',dest]
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':960,'height':600})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text else None)
 page.goto(Path('皇城巡游.html').resolve().as_uri())
 page.wait_for_selector('#loading',state='hidden',timeout=45000)
 page.evaluate('window.requestAnimationFrame=()=>0')
 page.wait_for_timeout(155)
 proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
 try:
  for n,shot in enumerate(scenes):
   i,leg,light,*params=shot
   steps=routes[i]['steps']
   page.evaluate("""([i,leg,light,steps])=>{
    palaceVisit(i);stroll();lighting(light);
    for(let j=1;j<=leg;j++){
     walker.path=routeTo(steps[j][0],steps[j][1]);
     if(j!==leg)for(let f=0;walker.path.length&&f<420;f++)advance(.095,0,0)
    }
    window.started=[walker.x,walker.z]
   }""",[i,leg,light,steps])
   for j in range(length):
    frame=page.evaluate("""([n,j,length,fps,[a,b,s,t,u,v]])=>{
     const p=j/(length-1),k=p*p*(3-2*p);
     if(j)advance(1/fps,0,0);
     Object.assign(view,{phi:a+(b-a)*k,s:s+(t-s)*k,tilt:u+(v-u)*k});dirty=true;
     draw(8+(n*length+j)/fps,view);
     return canvas.toDataURL('image/jpeg',.949).split(',')[1]
    }""",[n,j,length,fps,params])
    proc.stdin.write(base64.b64decode(frame))
   walked=page.evaluate('Math.hypot(walker.x-started[0],walker.z-started[1])')
   print(routes[i]['name'],round(walked,1),flush=True)
   assert walked>5 and not errors,(shot,walked,errors)
 finally:
  proc.stdin.close()
  assert proc.wait()==0
  b.close()
print('frames',length*len(scenes),Path(dest).stat().st_size)
