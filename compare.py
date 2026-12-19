"""Build the local side-by-side walking comparison from paired browser renders."""
import json,base64,sys
from pathlib import Path
root=Path('previews')
pairs=[
('义宁里巷','义宁坊里巷'),('含元前','含元殿前'),('紫宸','紫宸殿'),('大明1侧3','大明宫东侧院'),
('甘露前','甘露殿前'),('丰乐坊街','丰乐坊街'),('太极前','太极殿前'),('务本里巷','务本坊里巷'),
('延寿里巷','延寿坊里巷'),('靖安里巷','靖安坊里巷'),('兴庆前','兴庆宫前庭'),('永昌坊街','永昌坊街'),
('永达坊街','永达坊街'),('皇城南','皇城南段'),('朱雀街','朱雀街'),('太极-1侧1','太极宫西侧'),('龙尾道','龙尾道')]
def photo(which,key):
    return 'data:image/jpeg;base64,'+base64.b64encode((root/which/(key+'.jpg')).read_bytes()).decode()
imperial='--imperial' in sys.argv
if imperial:
    picks='朱雀门 柳岸 午朝 花径 使节 承天 门夜 东池 太极 两仪 甘露 含元 太液 太常 太庙 鸿胪 司天 都水 尚书 丹凤门 总览'.split()
    titles='朱雀门 柳荫水渠 横街斜阳 花下书案 宿卫交班 承天门 朱雀门灯夜 宫东池桥 太极殿 两仪殿 甘露殿 含元殿 太液池 太常寺 太庙 鸿胪客馆 司天监 都水监 尚书省 丹凤门 皇城俯瞰'.split()
    data=[dict(title=t,a=photo('御道旧',k),b=photo('御道',k)) for k,t in zip(picks,titles,strict=True)]
else:
    data=[dict(title=t,a=photo('before',k),b=photo('after',k)) for k,t in pairs]
page="""<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>长安 · 漫步对照</title>
<style>
*{box-sizing:border-box}body{background:#1d1916;color:#f4dfb9;max-width:1280px;padding:3vh 4vw;margin:auto;font-family:KaiTi,STKaiti,serif}
header,section,footer{display:flex;align-items:center;justify-content:space-between;gap:14px}
h1{font-size:clamp(22px,3vw,38px);font-weight:400;letter-spacing:.13em;margin:0}a{color:#f6d097}
p,small{font:14px/1.65 SimSun,serif;color:#c9aa82}p{margin:8px 0 16px}
main{position:relative;max-height:65vh;aspect-ratio:8/5;margin:auto;overflow:hidden;outline:1px solid #ae8750;touch-action:none;user-select:none;--p:38%}
main img{position:absolute;width:100%;height:100%;object-fit:cover;pointer-events:none}
#old{clip-path:inset(0 calc(100% - var(--p)) 0 0)}
b{position:absolute;background:#231812db;color:#ffedc6;padding:6px 11px;font-weight:400;top:10px;font-size:14px}
#bar{position:absolute;left:var(--p);top:0;bottom:0;background:#fff0b9;width:2px}
#bar:before{content:'‹ ›';position:absolute;top:48%;left:-18px;text-align:center;width:38px;border-radius:80px;background:#922f20;color:#ffdd93;line-height:35px;font:24px/36px Georgia;box-shadow:0 0 0 1px #ffcf89}
input{position:absolute;inset:0;width:100%;height:100%;margin:0;cursor:ew-resize;opacity:0}
main:focus-within{outline:2px solid #fff0ac}
nav{display:flex;justify-content:center;flex-wrap:wrap;gap:5px;margin:5px 0 18px}button{font:16px KaiTi,serif;color:#ebce9e;border:1px solid #755435;background:#34251d;padding:6px 12px;cursor:pointer}
button:hover,button.on{background:#963923;color:#ffe6b1;border-color:#d6a861}
h2{margin:10px 0;font-size:22px;font-weight:400}footer{border-top:1px solid #745333;padding-top:10px}
@media(max-width:600px){main{width:100%}button{font-size:14px;padding:6px}h2{font-size:19px}small{font-size:12px}}
</style><header><h1>长安 · 漫步对照</h1><a href="长安春游图.html">入城漫步 ↗</a></header>
<p>从相同起点沿同一方向行走，在相同时间取景。拖动中线查看改动。墙体、台阶或行人位置变化，可能让两次落脚位置略有不同。</p>
<main><img id="newer" alt="优化后"><img id="old" alt="优化前"><b style="left:10px">优化前</b><b style="right:10px">优化后</b><span id="bar"></span><input aria-label="拖动比较" type="range" min="0" max="100" value="38"></main>
<section><button id="back">上一景</button><h2></h2><button id="next">下一景</button></section><nav></nav>
<footer><small>长安春游图 · 两版实机画面</small><small>左右方向键切换场景</small></footer>
<script>
const scenes=DATA,q=s=>document.querySelector(s);let current=0;
function show(n){
 current=(n+scenes.length)%scenes.length;const p=scenes[current];q('h2').textContent=p.title;
 q('#old').src=p.a;q('#newer').src=p.b;
 document.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('on',i===current))
}
scenes.forEach(({title},i)=>{const b=document.createElement('button');b.textContent=title;b.onclick=()=>show(i);q('nav').append(b)});
q('input').oninput=e=>q('main').style.setProperty('--p',e.target.value+'%');
q('#back').onclick=()=>show(current-1);q('#next').onclick=()=>show(current+1);
window.onkeydown=e=>{if(e.target.tagName!=='INPUT'&&e.key.startsWith('Arrow'))show(current+(e.key==='ArrowRight'?1:-1))};show(0)
</script></html>"""
if imperial:
    page=page.replace('长安 · 漫步对照','长安 · 皇城今昔').replace('长安春游图.html','皇城巡游.html').replace('入城漫步','进入巡游')
    start=page.index('<p>从相同起点')
    page=page[:start]+'<p>拖动分界线，对照本轮打磨前后的实机画面。两版的机位、时辰与动画时间相同，部分人物和车马的位置因街景布局改变而不同。</p>'+page[page.index('<main>'):]
Path('皇城实景对照.html' if imperial else '长安漫步对照.html').write_text(page.replace('DATA',json.dumps(data,ensure_ascii=False)),encoding='utf-8')
