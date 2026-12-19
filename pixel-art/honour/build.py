"""Two-frame, three-angle court figures. 40 x 48 cells including pole arms and fans."""
from pathlib import Path
import sys,base64
from PIL import Image
sys.path.insert(0,str(Path.home()/'.agents/skills/pixel-art-studio/scripts'))
from pixelstudio import Sprite
out=Path(__file__).resolve().parent
# Warm silk, cold blued steel, oxidised bronze, cinnabar, garnet and dark outlines.
K,N,I,W,B,D,S,P,M,A,G,L,H,R,V,E,U,T,O,J,Y,C,Z,F,Q,X,WH=['#'+s for s in
'241c30 33334b 535270 9296aa 234054 934348 e48459 f8bc7a ffe2ac ab632f e9a135 ffd974 fff3af 9a1832 d93c30 ff7041 146069 219587 66c5a0 723262 ab4374 f38189 633932 793849 513d71 7456a5 fff3d9'.split()]
palette=[K,N,I,W,B,D,S,P,M,A,G,L,H,R,V,E,U,T,O,J,Y,C,Z,F,Q,X,WH]
dyes=[(R,V,E),(B,U,T),(Z,A,G),(J,Y,C),(Q,X,W),(B,U,O),(R,V,G),(J,Y,C),(R,E,L),(B,T,O),(Q,X,L),(Z,A,L)]
def figure(role,side,f):
 s=Sprite(40,48)
 r,l,p,e,g=s.rect,s.line,s.px,s.ellipse,s.polygon
 guard=role<3
 lady=role in (7,8,9)
 music=role in (6,7,10)
 front=side==0
 back=side==2
 profile=side==1
 pos=2 if profile else 0
 deep,base,edge=dyes[role]
 # Feet, overlapping hems and sleeves.
 for dx in [-3,3]:
  u=20+dx+(1-f*2 if profile and role in (3,4,5,11) else 0)
  r(u-1,41,u+1,46,K);r(u-1,45,u+1,45,N)
  if profile:r(u+1,46,u+2,46,K)
 w=3 if profile else 5
 a,b=20-w,20+w
 g([(a,32),(b,32),(b+2,43),(20,45),(a-2,44)],K)
 g([(a+1,33),(b,33),(b+1,42),(20,44),(a-1,43)],deep)
 g([(a+1,34),(b-1,34),(b-1,42),(19,43),(a,42)],base)
 r(a+1,35,a+2,41,edge)
 if lady:
  for dx in [-3,0,4]:l(20+dx,38,20+dx+(1 if dx>0 else -1),43,deep)
  r(a,35,b,36,L);r(a,37,b,37,A)
 else:
  r(a-1,37,b,38,K);r(a,37,b-1,37,Z)
  for dx in (-2,2):p(20+dx,37,G)
 if guard:
  for y in [34,36,39,41]:
   r(a,y,b-1,y,B if role!=2 else A)
   for x in range(a,b-1,2):p(x,y+1,G if role!=1 else O)
  if not profile:
   for x in [17,22]:
    e(x-2,33,x+2,37,Z);e(x-2,33,x+1,36,L);r(x-1,34,x,36,G);p(x-1,33,H)
 else:
  l(17,32,20,35,WH);l(20,35,23,32,L)
  for dx in [-1,1]:
   x=20+dx*(w+1)
   r(x-1,34,x+1,39,deep);r(x-1,34,x,38,base)
   l(x-1,34,x,34,edge);r(x-1,39,x+1,39,L if not lady else WH)
 # Head, angled face and hair.
 e(14,22,26,33,K);r(15,26,25,31,K)
 e(15,23,24,30,N);r(17,23,21,23,I)
 if not back:
  x=16+pos
  r(x,26,25,31,S);r(x+1,26,25,31,P);r(x+2,27,24,30,M)
  p(x+1,30,E);p(24,30,S);r(x+2,32,23,32,P)
  r(x+2,28,x+2,29,K)
  if not profile:r(24,28,24,29,K)
  else:r(26,29,26,30,P);r(18,28,19,30,S)
  if lady:p(x+4,31,R);p(x+4,27,V)
  elif role in (2,4,11):
   for dx in range(x+2,25):p(dx,31,K if dx!=22 else S)
   r(20,32,23,33,Z);r(21,34,22,34,K)
 else:r(16,30,24,31,K);r(17,32,23,32,Z)
 if guard:
  metal,hi=(G,L) if role!=1 else (W,WH)
  r(18,19,22,22,Z);r(19,19,21,21,metal)
  plume=role!=2
  e(16,15,22,20,V if plume else E)
  l(16,16,12,18,R);l(16,15,13,17,E);r(17,15,19,15,L)
  l(13,17,10+f,20+f,V);l(16,17,12,19,E)
  e(14,21,26,28,K);e(15,21,25,27,N if role!=2 else A)
  l(16,23,19,21,metal);l(16,23,15,25,metal)
  r(20,21,21,26,metal);r(20,21,20,24,hi)
  r(13,25,27,26,Z);r(13,25,26,25,metal);r(14,25,19,25,hi)
  for v in [14,25]:
   if profile and v==25:continue
   r(v,26,v+1,31,K);r(v,27,v+1,29,metal);r(v,28,v,31,A)
  for x in [a-1,b+1]:
   e(x-2,32,x+2,36,deep);r(x-2,33,x+1,34,metal);r(x-2,33,x-1,33,hi)
 elif lady:
  e(16,18,22,23,K);e(16,18,21,20,N)
  e(19,19,25,22,K);l(14,23,24,19,G)
  for x,y in [(15,23),(23,21),(13,25)]:
   r(x-1,y,x+1,y,C);r(x,y-1,x,y+1,C);p(x,y,L)
  r(14,27,14,30,G);p(14,31,WH)
 elif role in (6,10,11):
  e(14,20,26,26,deep);r(15,22,25,25,base);l(14,25,25,23,edge)
  r(15,26,25,26,K);r(14,25,16,26,L);l(15,26,12+f,32,deep)
 else:
  r(14,22,26,26,K);r(15,22,24,24,N);r(16,21,23,21,K)
  r(17,20,20,21,N);r(17,20,19,20,I)
  if not profile:l(25,24,29,26,K);l(29,26,30,28,K)
  l(15,24,11,25,K);l(11,25,9,28+f,K)
 if role in (0,1,2):
  # Crescent halberd and gilt buckler.
  x=30 if not back else 10
  r(x-1,10,x,46,Z);r(x,14,x,44,G)
  g([(x,2),(x+2,9),(x,13),(x-2,10)],I)
  g([(x,2),(x,12),(x-2,9)],WH);r(x,8,x,10,W)
  if role!=1:
   r(x,11,x+3,12,G);l(x+3,11,x+4,8,WH);p(x+4,9,W)
  r(x-1,13,x+1,14,V);l(x,15,x+2+f,20,R);l(x+1,15,x+3+f,19,E)
  l(25 if x>20 else 15,35,x,35,base);r(x-1,34,x+1,36,P);p(x,34,M)
  if role==2 and not back:
   e(11,31,21,42,Z);e(11,31,20,41,G);e(12,32,19,40,A)
   e(13,33,18,39,deep);r(15,34,16,38,L);r(14,36,17,36,H)
 elif role in (8,9):
  x=29 if not back else 11
  r(x,8,x+1,44,A);r(x,8,x,42,L);r(x-1,34,x+2,35,P)
  for dx in (-7,7,-4,4,0):
   b=x+dx
   t=(abs(dx)*2)//3+3+f
   g([(x-1,20),(b-2,t+4),(b,t),(b+2,t+4),(x+1,20)],U if role==9 else R)
  for dx in (-7,7,-4,4,0):
   b=x+dx
   t=(abs(dx)*2)//3+3+f
   l(x,19,b,t+1,O if role==9 else E)
   e(b-1,t+2,b+1,t+4,G);p(b,t+3,B)
   p(b,t+2,H)
  r(x-2,18,x+2,20,G);r(x-1,18,x+1,18,H);r(x,21,x+1,24,R)
  l(x+1,21,x+4+f,24,V);l(x+4+f,24,x+3+f,30,C if role==8 else O)
  l(x+2,20,x+5,21,L);l(x+5,21,x+6,25,G)
  l(x+6,25,x+3+f,28,L)
  for v in (16,19,22):p(v,42,H)
 elif role==6:
  if not back:
   l(21,31,33,25+f,G);l(22,32,33,26+f,A)
   g([(31,26+f),(34,20+f),(38,28+f)],G);l(34,20+f,38,28+f,L);l(37,27+f,34,23+f,A)
   r(24,30,26,32,P);r(28,28+f,29,30+f,M)
  else:l(9,27,17,30,G);g([(10,27),(6,23),(5,28)],L)
 elif role==7:
  l(7,31+f,29,31+f,Z);l(7,30+f,29,30+f,L)
  for dx in (13,17,23,27):
   p(dx,31+f,G);p(dx,32+f,P)
  if back:r(15,30,25,32,K)
 elif role==10:
  e(14,35,27,41,Z);r(15,36,26,40,R);e(14,34,27,37,L);e(15,34,26,36,M)
  for xx in (16,19,22,25):p(xx,38,L);l(xx,39,xx+1,40,E)
  for j in (-1,1):
   x=20+j*6; lifted=(j>0)==bool(f)
   end=x+(j*4 if lifted else -j*4); height=29 if lifted else 35
   l(x,35,end,height,Z);l(x,34,end,height-1,L)
   r(x-1,34,x+1,36,P); r(end,height-1,end+1,height,E)
  if back:r(16,34,24,40,deep);r(16,37,24,38,K)
 elif not back:
  x=22+pos*2
  r(x-2,34,x+2,37,Z);l(x+2,31+f,x,36+f,A);l(x+1,31+f,x-1,36+f,WH);l(x+2,31+f,x,36+f,M)
  r(x-3,35,x+3,36,P);r(x-2,35,x+1,35,M)
  for d in (-3,3):
   r(x+d-1,36,x+d+1,38,edge);r(x+d-1,39,x+d+1,39,base)
  p(17,38,G);p(17,39,L);r(16,40,17,41,O);p(16,40,H)
 if role in (3,4,5,11):
  for dx in (-3,2):p(20+dx,42,edge)
 return s.composite()
def silk(j):
 s=Sprite(40,48)
 r,l,p,e,g=s.rect,s.line,s.px,s.ellipse,s.polygon
 d,c,h=[(K,R,V),(N,U,T),(R,A,G),(K,Q,X),(R,V,E),(B,U,O)][j]
 r(4,0,35,41,d)
 r(5,0,34,40,c)
 for x in (0,37):
  for y in range(42):r(x+(y//6)%2,y,x+1+(y//6)%2,y,G if y%11==0 else c)
  r(x,41,x+2,43,G);r(x+1,44,x+1,47,V)
 for x in (4,7,32,35):l(x,0,x,40,L if x in (4,35) else G)
 for y in (1,5,36,40):l(4,y,35,y,G)
 for x in range(6,35,4):
  for y in (3,38):p(x,y,L);p(x+1,y,h);p(x+2,y,d)
 for y in range(7,36):
  for x in range(9,32):
   if (x+2*y)%9==0 and ((x-y)//4)%2:p(x,y,h)
 for x in range(5,35,3):
  l(x,41,x,42+min(5,(x-5)//2,(35-x)//2),G if x%2 else c)
 for x in (10,29):
  for y in (8,33):
   e(x-1,y-1,x+1,y+1,G);p(x,y,H)
 e(9,10,30,31,d);e(10,11,29,30,G);e(11,12,28,29,c)
 # Sun bird / moon hare, star rosette / crossed clouds, long-tailed birds.
 if j==0:
  e(12,13,27,28,L)
  g([(13,16),(19,20),(23,17),(25,17),(26,19),(23,19),(21,23),(14,26),(17,22)],R)
  l(19,22,21,25,R);l(20,22,23,24,R)
 elif j==1:
  e(12,13,27,28,WH);e(14,12,26,25,c)
  e(15,20,21,24,H);e(19,18,24,21,H)
  l(21,18,18,15,H);l(22,18,21,15,H);p(23,19,R)
 elif j in (2,3):
  for x,y in [(0,5),(0,-5),(5,0),(-5,0),(-4,-4),(4,4),(4,-4),(-4,4)]:
   e(18+x,18+y,21+x,21+y,L);p(20+x,19+y,c)
  e(17,17,22,22,d);e(18,18,21,21,H)
 else:
  g([(13,16),(20,19),(23,15),(26,18),(23,18),(22,23),(14,25),(17,22)],L)
  l(14,25,17,28,H);l(17,28,24,24,H)
 return s.composite()
sheet=Image.new('RGBA',(240,624))
for j in range(12):
 for side in range(3):
  for f in (0,1):sheet.paste(figure(j,side,f),((2*side+f)*40,j*48))
for i in range(6):sheet.paste(silk(i),(i*40,576))
sheet.save(out/'figures.png')
sheet.crop((0,576,240,624)).resize((1200,240),Image.Resampling.NEAREST).save(out/'silks.png')
prev=Image.new('RGBA',(480,288),'#807263')
for j in range(12):
 prev.alpha_composite(sheet.crop((0,j*48,240,j*48+48)),(240*(j//6),48*(j%6)))
prev.resize((1920,1152),Image.Resampling.NEAREST).save(out/'preview.png')
(out/'figures.js').write_text("const HONOUR_PIXELS='data:image/png;base64,"+base64.b64encode((out/'figures.png').read_bytes()).decode()+"';\n",encoding='utf-8')
