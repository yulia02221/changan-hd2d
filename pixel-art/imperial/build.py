"""Draw the imperial surface atlas and embed its PNG for the offline build."""
from pathlib import Path
import sys,math,random,base64
sys.path.insert(0,str(Path.home()/'.agents/skills/pixel-art-studio/scripts'))
from pixelstudio import Sprite
root=Path(__file__).parent
a=Sprite(384,192)
random.seed(743)
def dot(k,x,y,c):a.px(k%4*96+x,k//4*96+y,c)
def tile(k,x,y,w,h,c):a.rect(k%4*96+x,k//4*96+y,k%4*96+x+w-1,k//4*96+y+h-1,c)
def rose(k,cx,cy,r,ink):
 for y in range(-r,r+1):
  for x in range(-r,r+1):
   d=math.hypot(x,y)/r
   b=math.atan2(y,x)
   p=(.5+.5*math.cos(8*b))**.35
   if d<.19: col=3 if d<.13 else 0
   elif d<.36+.42*p: col=1 if d<.23+.38*p else 3 if x+y<0 else 2
   elif d<.58+.34*(1-p):col=0
   elif .91<d<1:col=2 if d<.965 else 0
   else:continue
   dot(k,cx+x,cy+y,ink[col])
# warm limestone, glaucous glazed tiles, rammed masonry and worn cinnabar
for k,pal,w,h in [
 (0,['#6c6670','#867d7b','#aba396','#b9b2a4','#c3b9a4','#d3caba','#f1e3c7'],32,16),
 (1,['#121f2e','#192b38','#263d4c','#304a5b','#466477','#618496','#b4c5c4'],12,12),
 (2,['#59464b','#675451','#89756c','#948478','#ab9581','#bdae9a','#d6bc94'],24,12),
 (3,['#542433','#702731','#81272a','#9c3827','#a9482e','#bb5332','#da8052'],48,16)]:
 for j in range(0,96,h):
  for i in range(0,96,w):
   b=random.choice([2,3,3,3,4])
   for v in range(h):
    for u in range(w):
     v1=b
     if k==1:
      v1=[1,2,5,4,3,1,0,2,2,2,2,2][u]
      if v==11:v1=0
      if v==10:v1+=1
      if u==2 and v in (1,2,4):v1=6
      if v==0:v1=max(0,v1-1)
     elif k!=3:
      if u==0 or v==0:v1=0
      elif u==1 or v==1:v1=5
      elif v==h-1 or u==w-1:v1=b-1
      if random.random()<.15:v1+=random.choice([-1,1])
      if (v-1)**2+(u-1)**2<random.randrange(6):v1=1
     else:v1=3+random.choice([0,0,0,0,1,-1])+int(math.sin((j+v)*.4)*1.07)
     dot(k,(i+u+(j//h%2)*(w//2 if k!=1 else 0))%96,j+v,pal[min(6,max(0,v1))])
for k,bg,ink in [
 (4,'#a99c84',['#796857','#9c8b74','#c3b597','#e2d5b2']),
 (5,'#983225',['#521e29','#c44824','#ec9c48','#ffe393']),
 (6,'#17424a',['#10253c','#29817d','#d88c46','#ffe1a4']),
 (7,'#202f3e',['#171f31','#315269','#c59147','#ffda83'])]:
 tile(k,0,0,96,96,bg)
 for a0 in range(96):
  for b in range(96):
   x,y=abs(a0-47.5),abs(b-47.5)
   d=min(47.5-x,47.5-y)
   if d in [0,1,4,6,7]:dot(k,a0,b,ink[{0:0,1:2,4:2,6:3,7:0}[d]])
   if d==10 and max(x,y)%6<3:dot(k,a0,b,ink[2])
   if d>9 and (abs(x-28-5*math.sin(y*.35))<1.6 or abs(y-28-5*math.sin(x*.35))<1.6):dot(k,a0,b,ink[1 if x+y>45 else 2])
 for x in [18,77]:
  for y in [18,77]:rose(k,x,y,8,ink)
 rose(k,48,48,25 if k!=6 else 19,ink)
a.save_png(root/'surface.png')
a.save_png(root/'preview.png',scale=2)
(root/'surface.js').write_text("const COURT_SHEET='data:image/png;base64,"+base64.b64encode((root/'surface.png').read_bytes()).decode()+"';\n",encoding='utf8')
