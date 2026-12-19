# Named palace plaques, bark forks, blossom clusters and reed shadows.
for i,label in enumerate('含元殿 宣政殿 紫宸殿 太極殿 兩儀殿 甘露殿 花萼相輝 勤政務本 興慶殿 麟德殿'.split()):
    tile(0,96,40)
    rect(0,0,95,39,'35171a');rect(2,2,93,37,'e1a24c');rect(4,4,91,35,'183b42')
    for j in [6,89]:
        for k in [6,33]:rect(j-1,k-1,j+1,k+1,'ffc164')
    d.text((48,19),label[::-1],fill='#ffdf98',font=ImageFont.truetype('simkai.ttf',27 if len(label)==3 else 21),anchor='mm')
    put(i+160)
for i in range(8):
    tile(0,96,96)
    rng=random.Random(604+i)
    pal=['50283e 893153 ae4160 de5674 ef8596 ffb8aa fff0cc','42223f 732954 ae5476 db7996 f3a9bc ffd1c9 fff1df','0e2931 153b37 235747 3e7555 609147 9db952 d6d977','152d30 234334 45663e 689346 8fb94c c4d960 f6f18d','182e38 264334 285e43 3a7c46 548d43 9fb34a e9df72','452b31 863b28 b14d21 cf7427 ef9c39 f5c85b ffe594','0f1f30 1a313c 1d4441 295743 397353 7f934b a8b65f','173645 244536 40643b 558547 79a348 9ebc5c d8e481'][i].split()
    poly([(34,95),(43,90),(47,79),(43,63),(31,54),(46,59),(53,42),(50,68),(53,90),(60,95)],'382531')
    d.line([40,94,48,85,46,67,33,54],'#805342',2)
    blobs=[]
    for a,b in [(15,42),(33,28),(48,16),(69,26),(80,41),(39,48),(64,52)]:
        if i==6:a=48+(a-48)*.52;b=b*1.2-7
        x=int(a+rng.uniform(-4,4));y=int(b+rng.uniform(-4,4))
        elbow=(int(x*.72+13),y+19)
        d.line([(48,77),elbow,(x,y)],'#3d2c31',4)
        d.line([(47,72),elbow,(x-6,y)],'#744434',1)
        for j in range(6):
            u=x+rng.randrange(-10,11);v=y+rng.randrange(-9,10)
            d.line([elbow,(u,v)],'#382334',1)
            blobs.append((u,v,rng.randint(7,14)))
    for x,y,r in sorted(blobs,key=lambda p:-p[1]):
        for k in range(170):
            a=rng.uniform(-1,1);b=rng.uniform(-1,1)
            if a*a+b*b>rng.uniform(.64,1.19):continue
            u=int(x+a*r);v=int(y+b*r*.78)
            val=min(6,max(0,int(3.2-b*2.6-a*.75+rng.uniform(-1.22,1.3)-(y-30)*.047)))
            rect(u,v,u+rng.randint(0,2),v+rng.randint(0,2),pal[val])
            if rng.random()<.19:rect(u-1,v-1,u,v-1,pal[min(6,val+1)])
        if i==7:
            for a in range(5):
                u=x+rng.randrange(-8,9)
                for j in range(rng.randint(12,31)):
                    if rng.random()<.9:
                        v=u+int(1.6*math.sin(j*.19));rect(v,y+j,v+1,y+j,pal[rng.randint(2,5)])
    put(104+i)
