# Front and rear elevation of a wagon / rider. Four foot positions in each run.
for g in range(4):
    for back in range(2):
        for f in range(4):
            tile(0,40,48)
            a=['995139','b88054','bbb1a0','71312b'][g];b=['d38452','e6b881','ffefc9','aa5234'][g]
            c=['91292b','9b6337','1d6566','225861'][g]
            def horse():
                for i in range(4):
                    x=[14,18,22,26][i];y=44+([0,1,2,1][(f+i*2)%4])
                    rect(x-1,33,x+1,y,a);rect(x-1,y,x+2,y+1,hair)
                d.ellipse((11,23,29,37),'#'+a)
                rect(11,24,29,28,c);rect(11,28,29,29,trim)
                if back:
                    poly([(16,24),(23,24),(21,36),(22+f,42),(17+f,39)],hair)
                else:
                    disk(20,24,6,b);rect(16,21,24,30,b);rect(16,29,24,31,'472e2d')
                    rect(15,16,16,22,a);rect(24,16,25,22,a)
                    for x in [16,23]:rect(x,22,x+1,23,hair)
                    rect(16,26,24,26,trim)
            if g==3:
                rect(14,10,26,23,c);rect(16,4,24,11,hair if back else skin);rect(15,3,25,7,hair)
                rect(17,1,22,3,hair)
                if not back:
                    for x in (18,22):rect(x,8,x,9,hair)
                horse()
            else:
                if back:horse()
                for x in (5,31):
                    rect(x,25,x+3,42,hair);rect(x+1,26,x+2,39,'975628')
                rect(6,10,33,29,c);rect(7,24,32,25,trim)
                rect(5,28,34,31,'5e352a');rect(8,17,31,18,trim)
                if g!=1:
                    poly([(2,11),(9,4),(30,4),(37,11)],'373948')
                    rect(3,10,36,11,'77716a');rect(4,12,35,12,trim)
                    rect(12,13,27,23,'452125');rect(14,14,25,21,'ffb861')
                    for j in range(15,26,3):rect(j,14,j,22,c)
                else:
                    for x in (6,15,24):rect(x,13,x+1,27,'603326')
                    rect(10,7,30,11,'287568');rect(13,7,14,11,trim)
                if not back:horse()
            put(128+8*g+back*4+f)
