"""Build the standalone viewer with no external runtime dependencies."""
from pathlib import Path
import html,re
def read(name):
    return Path(name).read_text(encoding="utf-8")
page=read("index.html")
page=page.replace('<link rel="stylesheet" href="style.css">','<style>'+read("style.css")+'</style>')
page=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+read(m[1]).replace('</script','<\\/script')+'</script>',page)
page=page.replace('</head>', '<!-- '+read('vendor/THREE-LICENSE.txt')+' --></head>')
notes=html.escape(read('README.md'))
page=page.replace('<a href="README.md" target="_blank">查看考据与场景说明 ↗</a>', '<details><summary>查看考据与场景说明</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.7 SimSun">'+notes+'</pre></details>')
Path("长安春游图.html").write_text(page,encoding='utf-8')
Path('含元殿·龙尾道.html').write_text(page.replace('<body>', '<body data-start="audience">').replace('<title>长安 · 天宝春游图', '<title>含元殿 · 龙尾道'),encoding='utf-8')
Path("皇城巡游.html").write_text(page.replace('<body>', '<body data-start="imperial">').replace('<title>长安 · 天宝春游图', '<title>盛唐长安 · 皇城巡游'),encoding='utf-8')
