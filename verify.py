"""Smoke test offline rendering, navigation and responsive layout in Chrome."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as p:
    browser=p.chromium.launch(channel="chrome",headless=True,args=["--enable-unsafe-swiftshader"])
    page=browser.new_page(viewport={"width":1280,"height":800})
    failures=[]
    page.on("pageerror",lambda e:failures.append(str(e)))
    page.on("console",lambda m:failures.append(m.text) if m.type=="error" or "GL_INVALID" in m.text else None)
    page.on("request",lambda req:failures.append(req.url) if req.url.startswith("http") else None)
    page.goto(Path("长安春游图.html" if "--packed" in sys.argv else "index.html").resolve().as_uri())
    page.wait_for_selector("#loading",state="hidden")
    assert page.evaluate("cityData.wards===107 && cityData.markets===2")
    assert page.locator('#grid button').count()==115
    assert page.evaluate('districtAt(view.x,view.z).name==="永达"')
    page.screenshot(path="previews/华阳池.jpg",quality=92)
    page.locator('#another').click()
    page.wait_for_function("!dirty")
    assert page.locator('#activity').inner_text()=='半隐读书'
    page.keyboard.press("f")
    page.wait_for_function("!dirty")
    assert page.locator('#activity').inner_text()=='琴书小宴'
    page.locator('#stroll').click()
    page.wait_for_function("walker && !dirty")
    assert page.evaluate("walker.y>1.7 && walker.y<2.5")
    start=page.evaluate("[walker.x,walker.z]")
    page.keyboard.down("d")
    page.wait_for_function("x=>walker.x>x+.43",arg=start[0],timeout=6000)
    page.keyboard.up("d")
    page.keyboard.press("v")
    assert page.evaluate("!walker")
    page.evaluate("visit('永达');stroll();view.phi=0;dirty=true")
    page.wait_for_function("!dirty")
    page.mouse.click(792,471)
    page.wait_for_function("x=>walker.x>x+1.2",arg=start[0],timeout=6000)
    assert page.evaluate("""()=>{
        visit('永达');stroll();view.phi=0;
        for(let i=0;i<85;i++)advance(.05,1,0);
        return walker.x>destinations.get('永达').x+14&&walker.y<.8
    }""")
    page.keyboard.press("n")
    page.wait_for_function("!dirty")
    assert page.evaluate("!walker && sideVisits.size===107")
    assert page.evaluate('districtAt(view.x,view.z).name==="永昌"')
    page.screenshot(path="previews/长安春游.jpg",quality=92)
    page.keyboard.press("n")
    assert page.evaluate('districtAt(view.x,view.z).name==="务本"')
    page.locator('#road').click()
    page.wait_for_function('!dirty')
    page.screenshot(path="previews/坊街.jpg",quality=90)
    page.keyboard.press("Shift+n")
    assert page.evaluate('districtAt(view.x,view.z).name==="永昌"')
    page.locator('#openAtlas').click()
    page.screenshot(path="previews/wards.png")
    page.locator('#sideView').click()
    page.locator('#findPlace').fill('司天监')
    assert page.locator('#grid .matched').count()==1
    page.locator('#findPlace').press('Enter')
    page.wait_for_function('!dirty')
    assert page.locator('#activity').inner_text()=='观象候星'
    page.locator('#openAtlas').click()
    page.locator('#grid button').filter(has_text="晋昌").click()
    assert page.evaluate("view.x===1426 && view.z>1368")
    page.mouse.move(560,410)
    page.mouse.wheel(0,-220)
    page.wait_for_function("view.s<130")
    page.mouse.down()
    page.mouse.move(618,453,steps=5)
    page.mouse.up()
    assert page.evaluate("view.x<1426")
    for name in ['太极宫','大明宫','兴庆宫','皇城']:
        page.locator('#openAtlas').click()
        page.locator('#grid button').filter(has_text=name).first.click()
        page.wait_for_function("!dirty")
        assert page.evaluate("stops[here][0]")==name
    for name in ['含元殿','太液池','花萼楼','华阳池']:
        page.locator('nav').get_by_role('button',name=name,exact=True).click()
        page.wait_for_function('!flight&&!dirty')
        assert page.evaluate("!renderer.getContext().isContextLost()")
    for name in ['贮木潭','放生池','永安渠']:
        page.get_by_role('button',name=name,exact=True).click()
        page.wait_for_function("!flight&&!dirty")
        assert page.evaluate("types.water.mesh.visible")
    page.keyboard.press("Space")
    page.wait_for_function("!flight&&here==0")
    assert page.locator('#markers button').first.is_visible()
    page.keyboard.press("h")
    assert not page.locator('#hud').is_visible()
    page.keyboard.press("h")
    assert page.locator('#hud').is_visible()
    page.set_viewport_size({"width":390,"height":844})
    page.locator('#markers').get_by_role('button',name='西市',exact=True).click()
    page.wait_for_function('!flight && here==1')
    page.locator('#lights button').last.click()
    page.screenshot(path="previews/mobile.png")
    assert page.evaluate("view.night===1 && document.body.scrollWidth<=innerWidth")
    page.locator('#openAtlas').click()
    assert page.evaluate("atlasPanel.scrollWidth <= atlasPanel.clientWidth+1")
    page.locator('#back').click()
    page.locator('#info').click()
    page.locator('#close').click()
    page.evaluate("visit('永昌')")
    page.wait_for_function("!dirty")
    assert page.evaluate("$('#road').getBoundingClientRect().right<$('#buttons').getBoundingClientRect().left")
    page.locator('#stroll').click()
    page.wait_for_function("walker && !dirty")
    page.locator('#another').click()
    page.wait_for_function("!walker && !dirty")
    assert page.evaluate("inAnnex(register.get('永昌'))")
    page.locator('#openAtlas').click()
    page.locator('#laneView').click()
    page.locator('#grid button').filter(has_text="义宁").click()
    page.wait_for_function("walker && !dirty")
    assert page.evaluate("districtAt(walker.x,walker.z).name==='义宁'")
    page.set_viewport_size({"width":1280,"height":800})
    assert page.evaluate("""()=>{
        for(const info of districts){
          enterLane(info);
          if(!walker||districtAt(walker.x,walker.z)?.name!==info.name)throw Error(info.name)
        }
        free();Object.assign(view,{x:1385,z:310,phi:0});stroll();
        for(let i=0;i<710;i++)advance(.098,0,-1);
        if(walker.z>=0)throw Error('Danfeng street blocked at '+walker.z);
        free();Object.assign(view,{x:1428,z:-49,phi:Math.atan(23/39)});stroll();
        for(let j=0;j<93;j++)advance(.098,0,-1);
        if(walker.y<8.5)throw Error('Ramp blocked at '+walker.z);
        return true
    }""")
    for name in ['宫东池桥','宫西乐庭','丹凤门街','紫宸殿']:
        page.get_by_role('button',name=name,exact=True).click()
        page.wait_for_function("!flight&&!dirty")
        assert page.evaluate("stops[here][0]")==name
    assert not failures,failures
    print(page.evaluate('({count,structures,cityData,stops:stops.length,buttons:grid.childElementCount})'))
    browser.close()
