"""Original sprites for the city. Run with Python 3 and Pillow."""
from PIL import Image, ImageDraw, ImageFont
import random, math, os, sys, base64
from pathlib import Path
os.chdir(Path(__file__).parent)
sys.path.insert(0,str(Path.home()/'.agents/skills/pixel-art-studio/scripts'))
try:
    from pixelstudio import mix
except ImportError:
    def mix(a,b,t):return tuple(round((1-t)*x+t*y) for x,y in zip(a,b))
sheet=Image.new('RGBA',(768,2112))
def tile(n,w,h):
    global im,d
    im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
def put(n):
    sheet.paste(im.resize((96,96),Image.Resampling.NEAREST),(n%8*96,n//8*96))
def rect(x,y,X,Y,c):d.rectangle((x,y,X,Y),'#'+c)
def poly(pts,c):d.polygon(pts,'#'+c)
hair='2d2230'; skin='ffca8a'; shade='c37851'; trim='ffe294'
robes=['b63637 f0764d 741f37','147875 4ab39a 23425a','57427c 9b74ab 392957','cb752a f7bc57 943734','396295 6ca4b6 302e53','b32c50 ed6374 77224a','725044 bc8450 453043','c9b597 fff2be 82716c']
for i,colors in enumerate(robes):
    a,b,c=colors.split()
    for frame in range(4):
        tile(0,24,32)
        f=[0,2,0,-2][frame]; y=int(f==0)
        for v in [-1,1]:
            x=10+v*2+v*f
            rect(x,26,x+2,30,hair);rect(x,29,x+3,30,hair)
        poly([(8,14+y),(15,14+y),(19,27),(17,28),(5,28)],c)
        poly([(8,14+y),(15,14+y),(17,26),(7,26)],a)
        if i%2:
            poly([(8,16),(14,17),(17,26),(10,26)],b)
            rect(8,17,15,18,'a93137')
            rect(7,26,17,26,trim)
        else:
            rect(8,19,16,20,hair);rect(14,19,15,20,trim)
        poly([(8,14+y),(12,18+y),(15,14+y)],trim)
        for side in [-1,1]:
            x=10+5*side-int(side*f*.7)
            rect(x+1,20+y,x+3,22+y,skin)
            poly([(10+side*3,14+y),(12+side*4,14+y),(x+4,21+y),(x,21+y)],c)
            rect(x+1,17+y,x+3,20+y,b if side<0 else a)
            rect(x+1,20+y,x+3,20+y,trim)
        rect(7,6+y,17,12+y,hair);rect(9,9+y,17,14+y,shade);rect(10,9+y,17,13+y,skin)
        rect(12,10+y,12,11+y,hair);rect(16,10+y,16,11+y,hair);rect(10,12+y,11,12+y,'ef8d66')
        poly([(6,11+y),(6,6+y),(9,4+y),(15,4+y),(18,8+y),(12,8+y),(8,13+y)],hair)
        rect(8,6+y,11,6+y,'624050')
        if i%2:
            rect(8,2+y,12,5+y,hair);rect(9,1+y,11,2+y,hair);rect(5,5+y,13,5+y,trim)
            rect(6,4+y,8,6+y,'ed4654');rect(6,6+y,6,10+y,trim)
        elif i==6:
            poly([(4,7+y),(12,2+y),(20,7+y),(13,9+y)],'d5803c');rect(6,7+y,18,7+y,trim)
        elif i==2:
            rect(7,4+y,16,7+y,b);rect(8,3+y,14,4+y,a);rect(11,14+y,17,15+y,hair)
        else:
            rect(9,2+y,14,5+y,hair);rect(4,6+y,9,7+y,hair);rect(8,7+y,17,7+y,'493044')
        put(i*4+frame)
for kind in range(2):
    for j in range(4):
        tile(0,64,48)
        a,b,c=('b26835','e8ab61','753e2c') if kind else ('693633','a85636','3d2630')
        f=[0,3,0,-3][j]
        for k,x in enumerate([16,21,37,41]):
            o=(1 if k in (1,2) else -1)*f
            poly([(x,30),(x+4,29),(x+2+o,38),(x+3+o,45),(x+o,45)],c if k%2 else a)
            rect(x+o,45,x+o+4,46,hair)
        poly([(15,22),(7,25),(4,39),(9,36),(11,29),(17,27)],c)
        d.ellipse((12,19,45,34),'#'+a)
        poly([(36,26),(46,18),(48,6),(52,4),(56,9),(62,12),(60,16),(53,14),(49,28),(42,32)],a)
        rect(54,9,55,10,hair);rect(58,11,58,15,trim)
        poly([(39,20),(46,9),(50,5),(47,18)],c)
        if kind:
            for x in (19,32):d.ellipse((x-3,8,x+8,24),'#'+a)
        rect(17,20,37,30,'822335');rect(18,21,36,29,'c63e2a');rect(19,28,35,28,trim)
        rect(21,16,34,24,'206065');rect(22,16,33,17,'3f9180')
        rect(26,15,27,24,trim);rect(18,15,36,16,b)
        put(32+kind*4+j)
palettes=['213b39 315942 4b793e 82a43d b7c94e e6de79','233745 306253 41805c 74ab65 a2c453 d7de75','602e43 9f4354 d45c67 f78f86 ffb9a0 ffe3be','713044 b6555e e87d86 f8a199 ffd2bb fff0d9','61402c 955231 c08032 e8ae39 f8d054 ffee8a','213440 294739 366242 53844b 799e4a b0bc56']
for n in range(8):
    rng=random.Random(54+n)
    tile(0,96,96);p=palettes[n%6].split()
    poly([(41,95),(46,82),(44,57),(22,40),(47,54),(53,28),(51,53),(76,35),(52,60),(50,80),(54,95)],'452d32')
    poly([(43,95),(47,76),(46,58),(49,65),(48,86)],'9a573a')
    for ix in range(28):
        t=rng.uniform(0,6.28);r=math.sqrt(rng.random())
        x=48+int(31*r*math.cos(t)); y=36+int(22*r*math.sin(t))
        d.line((48,70,x,y),'#533738',2)
    for x,y in sorted([(x,y) for y in range(13,61,7) for x in range(14,84,8) if ((x-48)/37)**2+((y-36)/26)**2<1],key=lambda a:-a[1]+a[0]*.3):
        x+=rng.randrange(-4,5);y+=rng.randrange(-4,5)
        base=1 if y+x*.33<58 else 0
        for i in range(65):
            dx=rng.randint(-10,10);dy=rng.randint(-9,8)
            if dx*dx+dy*dy>104:continue
            v=base+int((9-dy-dx*.35)*.19)+rng.choice([-1,0,0,0,1])
            s=rng.randrange(1,4)
            d.rectangle((x+dx,y+dy,x+dx+s,y+dy+s//2+1),'#'+p[min(5,max(0,v))])
    put(n+40)
for i,text in enumerate('酒茶绢药香饼锦食陶乐纸玉'):
    tile(0,48,96);a=['a22c27','155664','ac5727','663047'][i%4]
    poly([(0,0),(47,0),(47,95),(23,83),(0,95)],a)
    for x in (3,43):rect(x,3,x+1,86,trim)
    for y in (5,73):rect(4,y,43,y+1,trim)
    d.text((24,39),text,fill='#ffecae',font=ImageFont.truetype('simkai.ttf',40),anchor='mm')
    put(48+i)
tile(0,32,48)
d.ellipse((1,6,30,36),'#a32227');d.ellipse((5,6,26,34),'#ea3f1d');d.ellipse((8,9,23,31),'#ff8428')
for y in (9,15,21,27,33):rect(6,y,25,y,'fb5620')
rect(10,4,21,7,hair);rect(10,34,21,36,trim);rect(15,37,16,45,'db2719');put(60)
tile(0,96,96)
for y in range(96):
    for x in range(96):
        im.putpixel((x,y),(255,158,58,int(238*max(0,1-math.hypot(x-48,y-48)/48)**3)))
put(61)
# Ribbon dancer, front view, and a hand-painted peony rug
tile(0,40,40)
poly([(17,20),(23,20),(33,35),(11,37),(6,34)],'941936')
poly([(18,20),(22,20),(29,34),(17,35),(8,33)],'f44622')
poly([(19,20),(21,20),(23,34),(18,35)],'ffac2f')
rect(15,13,24,21,'13818a');rect(15,19,24,21,trim)
for j in range(2):
    pts=[(16,15),(10,13),(5,6),(2,6),(7,17),(16,19)]
    if j:pts=[(39-x,30-y) for x,y in pts]
    poly(pts,'ffcb63')
for k in range(2):
    for i in range(28):
        x=i+1 if k else 38-i
        y=9+int(math.sin(i*.31)*5)+k*14
        rect(x,y,x,y+1,'fe5960')
rect(14,5,24,11,hair);rect(16,8,23,13,skin)
rect(16,2,21,6,hair);rect(14,4,25,4,trim);rect(20,3,22,5,'fc413a')
for a in (17,22):rect(a,10,a+1,10,hair)
put(62)
tile(0,48,48)
rect(1,1,46,46,'96322b')
for k,col in [(2,trim),(3,'742d27'),(5,'29827a'),(6,trim),(7,'bc3823')]:
    rect(k,k,47-k,47-k,col)
for r,col in [(14,trim),(11,'1d565f'),(6,trim),(4,'c73824')]:
    poly([(24,24-r),(24+r,24),(24,24+r),(24-r,24)],col)
for i in range(4):
    for j in range(11):
        rect(2+4*j,4,3+4*j,4,trim)
    im=im.rotate(90);d=ImageDraw.Draw(im)
put(63)
exec(Path('street.py').read_text(encoding='utf8'))
exec(Path('traffic.py').read_text(encoding='utf8'))
exec(Path('spring.py').read_text(encoding='utf8'))
# Wayfarer in a kingfisher-blue robe, with a bamboo case and straw travel hat.
for j,step in enumerate([0,2,0,-2]):
    tile(0,32,40)
    y=int(not step)
    for s in [-1,1]:
        u=14+(3+step)*s
        rect(u,31,u+3,38,hair)
        rect(u,37,u+5,38,'362234')
    poly([(11,17+y),(21,17+y),(26,34),(6,34)],'162943')
    poly([(11,18+y),(20,18+y),(24,32),(9,32)],'126084')
    poly([(14,20),(18,19),(23,32),(18,32)],'1bafbc')
    rect(9,32,23,32,'e7b566')
    rect(11,25,21,26,'6a3025')
    rect(17,25,19,26,trim)
    rect(5,12+y,10,28+y,'633527')
    for i in (6,8):rect(i,12+y,i+1,27+y,'c18844')
    for h in (14,21,26):rect(5,h+y,10,h+y,'793c26')
    poly([(10,19+y),(17,22+y),(23,17+y),(12,17+y)],'b62937')
    rect(3,19+y,13,20+y,'e84331')
    u=20-step
    rect(u,22+y,u+5,27+y,'154469')
    rect(u+1,24+y,u+4,27+y,'38b4bc')
    rect(u+1,28+y,u+3,29+y,skin)
    rect(10,9+y,23,17+y,hair)
    rect(14,11+y,23,17+y,shade)
    rect(15,12+y,23,16+y,skin)
    for i in [17,22]:rect(i,13+y,i,15+y,hair)
    poly([(1,11+y),(14,2+y),(18,2+y),(30,11+y),(26,12+y),(4,12+y)],'6b3826')
    poly([(3,10+y),(14,2+y),(18,2+y),(28,10+y)],'e89333')
    poly([(5,9+y),(14,2+y),(17,2+y),(12,9+y)],'ffcd56')
    rect(2,10+y,29,10+y,'ffe59b')
    rect(13,2+y,18,3+y,'813322')
    put(172+j)
sheet.save('atlas.png')
preview=Image.new('RGBA',(64*4,40*4),'#e0b782')
for i in range(8):
    preview.paste(sheet.crop((i%2*384,i//2*96,i%2*384+96,i//2*96+96)).resize((64,80),0),(i%4*64,i//4*80),sheet.crop((i%2*384,i//2*96,i%2*384+96,i//2*96+96)).resize((64,80),0))
preview.resize((768,480),0).save('cast.png')
sheet.resize((3072,8448),0).save('atlas-4x.png')
Path('atlas.js').write_text("const PIXELS='data:image/png;base64,"+base64.b64encode(Path('atlas.png').read_bytes()).decode()+"';")
