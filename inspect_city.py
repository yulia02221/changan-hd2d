"""Render every ward in the packed file and collect low resolution camera proofs."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,json,base64
secondary='--secondary' in sys.argv
source='index.html' if '--source' in sys.argv else '长安春游图.html'
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
    page=b.new_page(viewport={'width':320,'height':200})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text else None)
    page.goto(Path(source).resolve().as_uri())
    page.wait_for_selector('#loading',state='hidden')
    page.evaluate("window.requestAnimationFrame=()=>0")
    page.evaluate("second=>window.proofSecond=second",secondary)
    page.wait_for_timeout(120)
    report=page.evaluate("""()=>{
      const data=[...world.values()].flatMap(c=>c.items),statsFor=(fn)=>data.filter(fn).length;
      return {count,structures,blocks:blocksToDress.length,secondary:sideVisits.size,wards:register.size,visits:destinations.size,stores:stats.shops,coaches:stats.carts,
      walkers:statsFor(p=>p.name=='sprite'&&p.data[14]>0&&(p.data[11]<32||p.data[11]>=80)),
      riders:statsFor(p=>p.data[11]===76&&p.data[14]>0),
      types:[...new Set(districts.map(x=>x.type))].length,
      unknown:data.filter(p=>!types[p.name]||p.data.some(x=>!Number.isFinite(x))).length}
    }""")
    print(report,flush=True)
    assert report['unknown']==0 and report['secondary']==report['wards']==report['visits']==107
    for group in range(6):
        result=page.evaluate("""g=>{
          let out=document.createElement('canvas'),c=out.getContext('2d');
          out.width=1280;out.height=g===5?400:1000;
          c.fillStyle='#251d1b';c.fillRect(0,0,1280,out.height);
          if(g===5){c.fillStyle='#ffd9a7';c.font='22px SimSun';c.fillText('长安春游图　·　百坊巡览',984,307)}
          for(let i=0;i<20&&g*20+i<itinerary.length;i++){
            let name=itinerary[g*20+i],x=i%4*320,y=Math.floor(i/4)*200;
            visit(name);if(proofSecond)otherVisit();chart();
            if(inAnnex(register.get(name))!==proofSecond)throw Error('Wrong caption '+name);draw(5,view);
            if(districtAt(view.x,view.z)?.name!==name)throw Error('Wrong district '+name);
            if(!types.sprite.mesh.visible)throw Error('No figures '+name);
            c.drawImage(canvas,x,y);
            const pixels=c.getImageData(x+100,y+60,120,80);
            if(renderer.getContext().isContextLost()||new Set(new Uint32Array(pixels.data.buffer)).size<40)throw Error('Blank '+name);
            c.fillStyle='#211810cc';c.fillRect(x,y,92,19);c.fillStyle='white';
            c.font='13px SimSun';c.fillText(name+' '+register.get(name)[proofSecond?'title':'scene'],x+3,y+14)
          }
          return out.toDataURL('image/jpeg',.86).split(',')[1]
        }""",group)
        Path(('previews/拾景' if secondary else 'previews/坊览')+str(group+1)+'.jpg').write_bytes(base64.b64decode(result))
    assert page.evaluate("""()=>{
        indexGround();
        for(let stop of [...destinations.values(), ...sideVisits.values()]){
            const p=findStart(stop.x,stop.z);
            if(!p||Math.hypot(p.x-stop.x,p.z-stop.z)>50)return false
        }
        return true
    }""")
    print('107 destinations rendered, 214 walking starts checked',flush=True)
    assert not errors,errors[:3]
    b.close()
