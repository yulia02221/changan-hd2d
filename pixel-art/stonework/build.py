"""Tileable, low resolution surface studies for the walking camera. White bevels receive sun."""
from pathlib import Path
import random,sys,math,base64
sys.path.insert(0,str(Path.home()/'.agents/skills/pixel-art-studio/scripts'))
from pixelstudio import Sprite
path=Path(__file__).parent
R=random.Random(714)
def dice(n):return R.randrange(n)
N=128
sheet=Sprite(N*4,N*3)
def palette(s):return ['#'+p for p in s.split()]
def put(i,x,y,p):sheet.px((i%4)*N+x%N,(i//4)*N+y%N,p)
def piece(i,pal,x,y,w,h):
 hue=R.choice([2,3,3,3,3,4])
 for v in range(h):
  for u in range(w):
   a=hue
   if not u or not v:a=0
   elif u==1 or v==1:a=5 if dice(6) else 2
   elif u==w-1 or v==h-1:a=2 if dice(2) else 1
   elif v==h-2 and not dice(4):a=2
   if 0<u<3 and v<3 and not dice(3):a=1
   if a>=2 and dice(13)==0:a+=R.choice([-1,1])
   put(i,x+u,y+v,pal[min(a,6)])
 for _ in range(w*h//49):
  u,v=dice(w-5)+2,dice(h-4)+2;tone=pal[R.choice([2,3,4,5])]
  for j in range(1+dice(4)):put(i,x+u+j,y+v,tone)
 if w>15 and dice(5)==0:
  u=3+dice(w-7)
  for v in range(1+dice(h//2)):
   u+=R.choice([-1,-1,0,1])
   put(i,x+u,y+v,pal[1]);put(i,x+u+1,y+v,pal[4])
# Different laying patterns for the palace, official residences, lanes and training yards.
warms=palette('645958 88776b 9e8d7b b5a692 c5b69e dbcaaf e8e1c7')
cool=palette('3c4051 586270 697583 838a91 949c9f b1b5b1 d3d6c8')
pale=palette('665c5b 8e8073 aa9c89 bfb49e cdc5af e0d6b9 f7e9cb')
iron=palette('39323c 584745 76655e 917a69 a18f7a b9a58d d6c2a8')
for i,pal in enumerate([warms,cool,pale,iron]):
 for y in range(0,N,16 if i!=2 else 32):
  if i==1:
   for x in range(0,N,16):
    if (x+y)%32:
     for u in [0,8]:piece(i,pal,x+u,y,8,16)
    else:
     for v in [0,8]:piece(i,pal,x,y+v,16,8)
   continue
  widths=[[32,40,24,32],[40,32,32,24],[24,24,48,32]][dice(3)] if i==0 else [32]*4 if i==2 else [16]*8
  x=12*(y//16%2) if i!=2 else 0
  for w in widths:
   piece(i,pal,x,y,w,32 if i==2 else 16);x+=w
# Raked soil, turf, grey roof ceramic and lacquered cedar.
for k,pal in enumerate(map(palette,[
 '6c534a 906f53 a78a67 bea078 c9ae87 e0bd8f eed6a5',
 '2d4136 435839 566c39 687e41 869447 a3ac4e dbbb5b',
 '142134 203143 304458 42596a 557181 70919c 98b2b4',
 '45222b 57242b 752b26 943523 b5492e cc6838 e68b49']),4):
 for y in range(N):
  for x in range(N):
   t=3+R.choice([0,0,0,0,-1,1])
   if k==6:
    u=x%16;v=y%16
    t=[0,1,3,5,6,4,3,2,0,1,2,3,3,3,2,2][u]
    if (v+8*(u>8))%16==15:t=0
    elif (v+8*(u>8))%16==14:t+=1
    if not dice(10):t-=1
   elif k==7:
    t=3+round(math.sin(.32*x+math.sin(.049*y+math.sin(.098*x)))*.67)+R.choice([0,0,0,0,-1,1])
   put(k,x,y,pal[max(0,min(6,t))])
 for q in range([510,1100,0,160][k-4]):
  x,y=dice(N),dice(N)
  t=R.choice([1,2,3,4,5])
  for j in range(1+dice(4 if k!=7 else 10)):
   put(k,x+(j if k==4 else j//2 if k==5 else 0),y-(j if k>4 else 0),pal[t])
  if k==4 and t==1:put(k,x,y+1,pal[5])
# Stonework: header courses, courtyard cobbles, plank walkways, alternating slate bands.
wood=palette('342226 45272a 62332a 8b4730 a55c3b c17949 de9963')
for y in range(0,N,8):
 for x in range(0,N,32):piece(8,iron,x+(12 if y%16 else 0),y,32,8)
 for x in range(0,N,16):piece(9,warms,x+(8 if y%16 else 0),y,16,8)
 for x in range(0,N,64):piece(10,wood,x+16*(y//8%4),y,64,8)
for y in range(0,N,32):
 for x in range(0,N,32):
  piece(11,cool,x,y,32,16)
  piece(11,pale,x,y+16,16,16)
  piece(11,warms,x+16,y+16,16,16)
# Aggregate near chipped corners, occasional petals, wood knots and recessed nail heads.
for i,pal in [(0,warms),(1,cool),(2,pale),(3,iron),(8,iron),(9,warms),(11,cool)]:
 for _ in range(11 if i!=2 else 5):
  x,y=dice(N),16*dice(8)
  for j in range(3+dice(8)):
   u,v=x+dice(9)-4,y+dice(6)-3
   put(i,u,v,pal[2]);put(i,u+1,v,pal[1])
   if dice(3)==0:put(i,u+1,v+1,pal[5])
for j in range(16):
 x,y=j*16,j*8+4
 for u in (x+3,x+61):
  put(10,u,y,wood[0]);put(10,u+1,y,wood[2]);put(10,u,y+1,wood[5])
 for k in range(8):
  u=x+dice(120)
  for l in range(dice(9)):put(10,u+l,y+(k%4)-1,wood[2+(k%2)*2])
sheet.save_png(path/'stone.png')
sheet.save_png(path/'details.png',scale=2)
(path/'stone.js').write_text("const STONE_PNG='data:image/png;base64,"+base64.b64encode((path/'stone.png').read_bytes()).decode()+"';\n",encoding='utf-8')
