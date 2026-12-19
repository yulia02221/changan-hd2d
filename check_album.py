"""Test local image links and navigating from the gallery into the standalone game."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':1280,'height':860})
 errors=[]
 def listen(tab):
  tab.on('pageerror',lambda e:errors.append(str(e)))
  tab.on('console',lambda m:errors.append(m.text) if m.type=='error' or 'GL_INVALID' in m.text else None)
 listen(page)
 page.goto(Path('皇城步行实录.html').resolve().as_uri())
 page.wait_for_function('document.querySelector("#shot").naturalWidth>0')
 assert page.locator('#places option').count()==49
 page.screenshot(path='previews/步行实录.jpg',quality=89)
 page.locator('#prev').click()
 assert page.locator('#title').inner_text()=='宫东池桥'
 page.locator('#old').click()
 assert '旧版' in page.locator('#shot').get_attribute('src')
 page.locator('#places').select_option(value='13')
 page.get_by_role('button',name='灯夜',exact=True).click()
 assert page.locator('#old').is_disabled()
 assert page.locator('#walk').get_attribute('href').endswith('#walk-13-2')
 page.set_viewport_size({'width':360,'height':740})
 assert page.evaluate('document.body.scrollWidth<=innerWidth')
 with page.expect_popup() as evt:page.locator('#walk').click()
 game=evt.value
 listen(game)
 game.wait_for_selector('#loading',state='hidden',timeout=60000)
 game.wait_for_function('walker&&palaceIndex===13&&view.night&&!dirty')
 assert game.locator('#place').inner_text()=='含元殿'
 game.set_viewport_size({'width':1160,'height':720})
 game.wait_for_function('!dirty')
 game.screenshot(path='previews/灯夜入口.jpg',quality=91)
 game.keyboard.press(']')
 game.wait_for_function('walker&&palaceIndex===14&&!dirty')
 game.keyboard.press('p')
 game.locator('#officeSpots button').filter(has_text='太常寺').click()
 game.wait_for_function('walker&&palaceIndex===38&&!dirty')
 game.keyboard.press('[')
 game.wait_for_function('walker&&palaceIndex===37&&!dirty')
 game.goto(Path('皇城巡游.html').resolve().as_uri()+'#walk-10-1')
 game.wait_for_function('walker&&palaceIndex===10&&view.dusk&&!dirty')
 assert not errors,errors
 print('49 destinations / mobile layout / night entry / walking via brackets, P and hash OK')
 b.close()
