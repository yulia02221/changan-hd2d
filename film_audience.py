"""A continuous in-engine take of the east route. No game assets or UI from any reference footage."""
from pathlib import Path
import imageio_ffmpeg,base64,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
from io import BytesIO
out=Path('previews/登殿')
fps=20
dest=Path('丹凤门至含元殿·东龙尾道.mp4')
args=[imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libx264','-threads','3','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(dest)]
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 t=b.new_page(viewport={'width':1024,'height':640})
 errors=[]
 t.on('pageerror',lambda e:errors.append(e.stack))
 t.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text else None)
 t.goto(Path('含元殿·龙尾道.html').resolve().as_uri())
 t.wait_for_selector('#loading',state='hidden',timeout=62000)
 t.evaluate('window.requestAnimationFrame=()=>0')
 t.wait_for_timeout(180)
 t.evaluate('audienceStart(1);lighting(1)')
 assert not errors,errors[:1]
 proc=subprocess.Popen(args,stdin=subprocess.PIPE)
 n=0
 try:
  while n<600:
   batch=t.evaluate("""start=>{
     const frames=[];
     for(let i=start;i<start+6;i++){
      if(i>=9&&walker.guide){
        // Use two game ticks per recorded frame so the walk clears joints and asks the same collision tests.
        walkAudience(.065,0,0);if(walker.guide)walkAudience(.065,0,0)
      }
      if(!walker.guide){
       if(window.turnAt===undefined)window.turnAt=i;
       let u=Math.min(1,(i-turnAt)/48),t=u*u*(3-2*u);
       view.phi=1.02+2.04*t;view.s=24+22*t;view.tilt=.44+.031*t;dirty=true;
       if(i>turnAt+59)break
      }
      draw(4+i/20,view);
      frames.push(canvas.toDataURL('image/jpeg',.945).split(',')[1])
     }
     return frames
   }""",n)
   if not batch:break
   for s in batch:
    data=base64.b64decode(s)
    proc.stdin.write(data)
    if n%15==0 or 399<=n<=412:(out/f'take{n:03}.jpg').write_bytes(data)
    n+=1
   if n%60==0:print('frames',n,flush=True)
   assert not errors,errors[:1]
  print(n,'frames',t.evaluate('[walker.x,walker.z,walker.y]'))
  assert t.evaluate('walker.y>10&&walker.z<-90&&!walker.guide')
 finally:
  proc.stdin.close()
  assert proc.wait()==0
  b.close()
 import cv2
 v=cv2.VideoCapture(str(dest))
 assert v.get(cv2.CAP_PROP_FRAME_COUNT)==n
 clips=[out/f'take{i:03}.jpg' for i in range(0,n,15)]
 board=Image.new('RGB',(1024,160*((len(clips)+3)//4)))
 for i,f in enumerate(clips):
  board.paste(Image.open(f).resize((256,160)),(i%4*256,i//4*160))
 board.save(out/'东线全程.jpg',quality=94)
 print('seconds',n/fps,'size',dest.stat().st_size)
