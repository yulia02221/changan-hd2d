"""Additional sprite cells. Executed in build.py's drawing context."""
def disk(x,y,r,c):
    d.ellipse((x-r,y-r,x+r,y+r),'#'+c)
for group in range(4):
    for f in range(4):
        tile(0,96 if group<3 else 48,48)
        o=48 if group<3 else 0
        a,b,c=[('995139','d38452','5c3433'),('b88054','e6b881','805037'),('bbb1a0','ffefc9','746463'),('71312b','aa5234','422434')][group]
        bob=f%2
        for k,x in enumerate([o+11,o+16,o+30,o+34]):
            j=[0,4,0,-4][f]*(1 if k in [1,2] else -1)
            poly([(x-2,32),(x+2,32),(x+j,40),(x+j//2,45),(x+j-2,39)],c if k%2 else a)
            rect(x+j//2-1,44,x+j//2+2,46,hair)
        poly([(o+12,25),(o+5,28),(o+2,40),(o+7,37),(o+11,30)],c)
        d.ellipse((o+7,24+bob,o+36,36+bob),'#'+a)
        poly([(o+27,27),(o+35,14+bob),(o+38,12),(o+40,17),(o+46,22),(o+44,25),(o+37,23),(o+35,32),(o+30,34)],a)
        poly([(o+24,26),(o+31,17),(o+36,15),(o+30,26)],c)
        rect(o+39,19,o+40,20,hair);rect(o+42,21,o+42,24,trim)
        rect(o+13,25,o+27,31,'792232');rect(o+14,26,o+26,29,'c53521')
        rect(o+16,25,o+16,31,trim)
        if group==3:
            rect(16,12+bob,25,24,'21656b')
            rect(17,8+bob,24,14+bob,skin);rect(21,10+bob,21,11+bob,hair)
            rect(15,5+bob,24,9+bob,hair);rect(18,2+bob,22,4+bob,hair)
            rect(13,15+bob,17,23,'87362c');rect(19,24,22,33,hair)
            d.line((24,16,30,21,43,22),'#442330')
        else:
            rect(7,29,76,31,'552d2c');rect(9,29,76,29,'d79646')
            rect(7,23,44,28,'9b4027');rect(6,21,45,22,trim)
            if group==1:
                for x in range(10,42,8):
                    rect(x,13,x+7,21,'743629');rect(x,14,x+6,20,'d68c42')
                    rect(x+2,14,x+3,20,trim)
                rect(14,8,37,13,'1d605b');rect(16,9,36,9,'57b6a6')
            else:
                wall='91292b' if group==0 else '1d6566'
                rect(10,8,41,21,wall)
                for x in (12,23,34):
                    rect(x,12,x+5,18,'ffcb68')
                    rect(x+2,12,x+2,18,'71362c')
                poly([(3,8),(12,3),(38,3),(47,8),(44,11),(6,11)],'3b3645')
                rect(7,8,44,9,'54606a');rect(7,10,44,10,trim)
                for x in (8,42):
                    rect(x,11,x+1,20,trim);disk(x,16,2,'ec4522')
            disk(24,36,11,hair);disk(24,36,9,'a85a2d');disk(24,36,8,'67382b')
            for j in range(10):
                theta=j*math.pi/5+f*math.pi/20
                d.line((24,36,24+int(math.cos(theta)*9),36+int(math.sin(theta)*9)),'#e4a050',1)
            disk(24,36,3,'492d2b');disk(24,36,2,trim)
        put(64+4*group+f)
# Monk with staff, guard, porter with a shoulder pole and flower seller.
for g in range(4):
    for f in range(4):
        tile(0,32,32)
        n=[12,0,24,4][g]+f
        im.paste(sheet.crop((n%8*96,n//8*96,n%8*96+96,n//8*96+96)).resize((24,32),0),(4,0))
        if g==0:
            d.rectangle((5,0,24,11),fill=(0,0,0,0))
            disk(16,9+f%2,5,'e2a474');rect(18,10+f%2,19,10+f%2,hair)
            rect(24,6,24,30,'563126');disk(24,5,2,trim)
            d.line((12,14,16,20,20,15),'#622c28',1)
        if g==1:
            rect(10,6,22,8,'3a4053');rect(14,2,19,5,'5e656c');rect(16,0,17,2,'e02d1a')
            rect(12,16,20,22,'3f4852')
            for j in [16,19,22]:rect(12,j,20,j,trim)
            rect(25,6,25,30,'4c2321');poly([(23,7),(25,0),(27,7)],'cfcfcf')
            poly([(24,7),(20,9),(24,13)],'cc4626')
        if g==2:
            rect(1,14,30,14,'5c312c')
            for k in (4,28):
                rect(k,15,k,22,'623431');rect(k-3,22,k+3,26,'8b4531');rect(k-3,22,k+3,23,'ffbe64')
        if g==3:
            rect(19,19,28,23,'a86836')
            for k in range(8):disk(19+k,18-k%3,1,['ef5359','feab65','f5d7ae'][k%3])
        put(80+4*g+f)
# Broken silhouettes of reeds, bamboo, flowering shrubs and low rocks.
for i in range(8):
    rng=random.Random(i*311+51);tile(0,64,64)
    if i==0:
        for k in range(9):
            x=rng.randrange(9,54);y=rng.randrange(4,32);h=rng.randint(-8,8)
            d.line((x,64,x+h,y),'#587038',2)
            for j in range(7):
                a=rng.randrange(5,20)*rng.choice([-1,1]);b=y+rng.randrange(24)
                poly([(x+h,b),(x+h+a,b-6),(x+h+a//2,b+2)],rng.choice(['1e4a39','31724c','7aa640','acc854']))
    elif i==7:
        for x,y,r in [(20,43,15),(39,34,23),(51,47,12)]:
            poly([(x-r,y+r),(x-r,y),(x-6,y-r),(x+5,y-r),(x+r,y),(x+8,y+r)],'4e534c')
            poly([(x-r,y),(x-6,y-r),(x+5,y-r),(x+1,y+4),(x-9,y+7)],'858979')
            poly([(x-r,y),(x-6,y-r),(x+5,y-r),(x,y-r+6)],'b6b097')
    else:
        for j in range(110):
            x=rng.randrange(5,59);y=int(rng.uniform(6,42)*(1-abs(32-x)/37))
            if i==6:y=int(y*1.36)
            d.line((x,64,x+rng.randrange(-6,6),63-y),'#'+rng.choice(['234837','557835','82a247','517b42']),2)
            if i!=6:
                disk(x,63-y,rng.randrange(2,6),rng.choice(['204339','2d6144','567c38','7d9737']))
            if 2<=i<=5 and y>11 and j%3==0:
                disk(x,59-y,2,['ffdbc0','ef6272','ffd74c','cd92d3'][i-2]);disk(x,58-y,1,trim)
    put(96+i)
# New tree crowns, highlights placed on upper left of branching clusters.
for i in range(8):
    tile(0,96,96);rng=random.Random(115+i)
    pal=palettes[[2,3,5,1,0,4,5,1][i]].split()
    if i==7:pal='3a3941 425345 678746 88a944 b6c94c dfe56d'.split()
    poly([(37,95),(44,85),(39,68),(23,53),(44,62),(54,41),(49,71),(52,92),(57,95)],'412937')
    d.line((42,94,46,85,43,66,32,59),'#865237',2)
    cl=[]
    for j in range(20):
        x=rng.randrange(14,81);y=rng.randint(15,43)+int(abs(x-47)*.56)
        if i==6:x=48+(x-48)//2;y=rng.randint(12,57)
        d.line((46,73,x,y+4,x+rng.randrange(-9,9),y-3),'#513633',rng.randint(2,4))
        cl.append((x,y))
    for x,y in sorted(cl,key=lambda p:-p[1]):
        for j in range(140):
            a=rng.randint(-13,13);b=rng.randint(-11,11)
            if a*a+b*b*1.7>163:continue
            k=max(0,min(5,int(2.15-b*.22-a*.09+rng.uniform(-1,1.75))))
            rect(x+a,y+b,x+a+rng.randrange(1,5),y+b+rng.randint(1,3),pal[k])
        if i==7:
            for j in range(6):
                a=x+rng.randrange(-8,9)
                d.line((a,y+1,a-2,y+rng.randrange(14,34)),'#'+rng.choice(pal[2:]),1)
    put(104+i)
for i,label in enumerate('客舍 酒肆 茶坊 胡饼 绫锦 香药 食店 书肆 车马 绢行 陶坊 邸店 花铺 粮行 琴坊 汤饼'.split()):
    tile(0,96,40)
    rect(0,0,95,39,'391e1e');rect(2,2,93,37,'e8b660');rect(4,4,91,35,['862e21','1d5752','233349','713328'][i%4])
    d.text((48,19),label,fill='#ffe6a4',font=ImageFont.truetype('simkai.ttf',29),anchor='mm')
    put(112+i)
