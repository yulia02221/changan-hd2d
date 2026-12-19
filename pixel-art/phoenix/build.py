"""Pearl roundels, paired long-tailed birds and eight-lobed flowers for the audience court."""
import math,base64,sys
from pathlib import Path
sys.path.insert(0,str(Path.home()/'.agents/skills/pixel-art-studio/scripts'))
from pixelstudio import Sprite
folder=Path(__file__).parent
N=192
sheet=Sprite(N*2,N)
colors=['#'+v for v in '481d21 682122 852725 982e22 b44329 cd6337 a67946 d69a4f f4c778 ffe59b 19383e 215558 377877 71ac90 8a4130 563128'.split()]
def put(x,y,c):
 if 0<=x<N and 0<=y<N:sheet.px(side*N+int(x),int(y),colors[c])
def stroke(points,c,size=1):
 for (x,y),(u,v) in zip(points,points[1:]):
  l=max(abs(u-x),abs(v-y),1)
  for i in range(l+1):
   a=x+round(i*(u-x)/l)
   b=y+round(i*(v-y)/l)
   for j in range(size):
    for k in range(size):put(a+j,b+k,c)
def gem(x,y,r,c):
 for i in range(-r,r+1):
  for j in range(-r,r+1):
   if i*i+j*j<=r*r:put(x+i,y+j,c if i+j<r else c-1)
for side in range(2):
 for y in range(N):
  for x in range(N):
   u=x-95.5;v=y-95.5;r=math.hypot(u,v);a=math.atan2(u,v);d=min(x,191-x)
   if side:d=min(d,y,191-y)
   c=(11 if side else 2)+int(((x+y)%9<2 and (x-y)%9<5) or (x-y+3)%19==0)
   if d<4:c=[0,6,8,6][d]
   elif d<18:
    c=10 if not side else 0
    if abs(d-11-4*math.cos((y if x<18 or x>173 else x)*math.pi/12))<1.1:c=7
    if d in (5,16,17):c=6 if d==17 else 7
   elif d<22:c=[1,6,7,0][d-18]
   if 55<r<66:c=10 if not side else 1
   if 54<r<56 or 64<r<66:c=8
   if side and r<54:c=0 if r<40 else 6 if r<41 else 2
   if r<(18 if not side else 36)+math.cos(a*8)*(5 if not side else 9):
    c=7 if math.cos(a*8)>.0 else 6
    if math.sin(a*8)**2*r<3:c=8
    if r<12+math.cos(a*8)*3:c=12
    if r<7:c=8
    if r<4:c=3
   put(x,y,c)
 for j in range(40):
  a=j*math.pi/20
  gem(round(95.5+60*math.cos(a)),round(95.5+60*math.sin(a)),2,9)
 for x,y in [(35,35),(156,35),(35,156),(156,156)]:
  gem(x,y,9,7);gem(x,y,7,10);gem(x,y,4,8)
  for u,v in [(11,0),(-12,0),(0,-12),(0,11)]:gem(x+u,y+v,2,8)
 if not side:
  for s in [-1,1]:
   def line(p,c,n=1):stroke([(x,y) if s==1 else (191-x,191-y) for x,y in p],c,n)
   line([(106,49),(96,47),(81,50),(71,57),(63,65),(55,78),(54,87),(61,93),(67,88),(63,84)],7,2)
   line([(87,54),(71,60),(60,76),(62,83),(68,79),(66,75)],6,2)
   line([(108,67),(96,56),(78,57),(89,63),(84,63),(95,69),(86,69),(104,76),(114,76)],8,3)
   line([(101,57),(105,65),(115,72)],4,2)
   line([(120,97),(114,79),(99,69),(115,70),(124,77),(127,86),(121,103),(126,114),(134,111),(133,103),(127,100)],7,3)
   line([(102,66),(111,60),(115,62),(114,65)],8,2)
   line([(121,70),(132,82),(137,97),(135,80),(128,70),(120,63)],8,2)
   line([(124,99),(132,108),(139,107)],9,1)
   line([(126,112),(120,117),(132,113)],8,2)
   line([(128,109),(130,109)],0)
   line([(124,81),(130,83),(134,92),(135,99)],6)
   line([(99,52),(108,54),(119,60)],9)
   line([(106,64),(116,68),(122,74)],6)
   for k in range(5):line([(81+k*2,78+k*2),(85+k*2,78+k*2)],6)
   line([(116,79),(124,84),(125,91),(119,99)],9)
   for i in range(6):line([(70+3*i,71-i),(71+3*i,73-i)],7,2)
  for y in [6,185]:
   for x in [63,95,127]:gem(x,y,3,7)
sheet.save_png(folder/'loom.png')
sheet.save_png(folder/'study.png',scale=2)
(folder/'loom.js').write_text("const SILK_ROUNDEL='data:image/png;base64,"+base64.b64encode((folder/'loom.png').read_bytes()).decode()+"';",encoding='utf-8')
