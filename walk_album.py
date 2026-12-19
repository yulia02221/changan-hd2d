"""Assemble a small local index of the actual in-game walking photos."""
from pathlib import Path
import json
names=None
for folder,frames in [('漫游旧版',3),('漫游新版',4)]:
 root=Path('previews')/folder
 data=json.loads((root/'routes.json').read_text(encoding='utf8'))
 assert len(data)==49
 for i,r in enumerate(data):
  assert r['index']==i and len(r['steps'])==frames and min(r['legs'])>0
  for j in range(frames):
   assert (root/f'{i:02}-{j}.jpg').stat().st_size>2000
 if names:assert names==[r['name'] for r in data]
 names=[r['name'] for r in data]
page="""<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>长安 · 皇城步行实录</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 18% 0,#35322b,transparent 65%),#151818;color:#f8ebd0;font:15px/1.6 "Microsoft YaHei",sans-serif}
main{max-width:1140px;margin:0 auto;padding:24px 4vw 20px}
header,section,footer,nav{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap}
header{border-bottom:1px solid #d6b37555;padding-bottom:15px}
h1,strong{font:600 clamp(20px,3vw,29px) 'STKaiti','KaiTi',serif;letter-spacing:.08em;margin:0}
h1 small{background:#9d462d;color:#ffe8be;font-size:16px;padding:5px 7px;margin-right:14px;font-weight:400;border:1px solid #d58259}
select,button,a{font:inherit;background:#292a26;color:inherit;border:1px solid #cbaa6e66;border-radius:3px;cursor:pointer;min-height:38px;padding:6px 14px;text-decoration:none}
select{min-width:172px}button:hover,a:hover,select:hover{border-color:#eec583}
a{background:#ab492d;border-color:#d9774a;color:#fff0ce;font-weight:bold}
a.film{background:transparent;color:#e6c48a;font-weight:normal;border-color:transparent;padding:6px 0;margin-right:auto}button[aria-pressed=true]{background:#e6c48a;color:#342619}
button:disabled{opacity:.4;cursor:default}
section{margin:16px 0}nav{gap:8px}section span{color:#e4bf81;letter-spacing:.12em;font:15px Georgia,serif}
figure{margin:0 auto 16px;width:min(100%,max(620px,106vh));box-shadow:0 8px 25px #0005;background:#181818;border:1px solid #ac8b58}
img{display:block;width:100%;height:auto;aspect-ratio:8/5}
p{font-size:13px;margin:12px 0 0;color:#beb6a3}
@media(max-width:730px){footer{gap:6px!important}footer a,footer button{padding:6px 7px;font-size:13px}a.film{margin-right:0}main{padding:16px 3vw}header,section,footer{gap:10px}button,a,select{padding:6px 10px;font-size:14px}nav{gap:5px}h1{font-size:21px}section span{font-size:13px}select{min-width:148px}figure{margin-bottom:12px}}
</style>
<main>
<header><h1><small>长安</small>皇城步行实录</h1><nav><button id="prev" aria-label="上一景">←</button><select id="places" aria-label="选择一处景点"></select><button id="next" aria-label="下一景">→</button></nav></header>
<section><nav><span id="count"></span><strong id="title" aria-live="polite"></strong></nav><nav id="views"><button>起步</button><button>近看</button><button>斜阳回望</button><button>灯夜</button></nav></section>
<figure><img id="shot" width="768" height="480"></figure>
<footer><nav><button id="now">本版</button><button id="old">上一版</button></nav><a class="film" href="皇城漫步·七景.mp4" target="_blank" rel="noopener">▷ 七景短片</a><a id="walk" target="_blank" rel="noopener">到此漫步 ↗</a></footer>
<p id="note"></p>
<p>← → 换景，数字 1 至 4 切换视角。点「到此漫步」从本版该景起点出发，按 WASD 行走，拖动转向。</p>
</main>
<script>
const names=__NAMES__,q=id=>document.getElementById(id),places=q('places'),btns=[...q('views').children];
let index=0,frame=0,previous=false;
const pad=i=>String(i).padStart(2,'0');
let group;
names.forEach((name,i)=>{
 if([0,7,12,19,34].includes(i)){
  group=document.createElement('optgroup');group.label=({0:'御街与宫门',7:'太极宫',12:'大明宫',19:'御街之西',34:'御街之东'})[i];places.append(group)
 }
 group.append(new Option(pad(i+1)+'　'+name,i))
});
function show(i=index,j=frame,old=previous){
 index=(i+names.length)%names.length;frame=j;previous=old&&j!==3;
 places.value=index;
 const name=names[index];
 q('count').textContent=pad(index+1)+' / 49';
 q('title').textContent=name;
 const version=previous?'旧版':'新版';
 q('shot').src='previews/漫游'+version+'/'+pad(index)+'-'+frame+'.jpg';
 q('shot').alt=name+' · '+btns[frame].textContent+' · '+version;
 q('walk').href='皇城巡游.html#walk-'+index+'-'+[0,0,1,2][j];
 q('old').disabled=j===3;
 q('now').setAttribute('aria-pressed',!previous);q('old').setAttribute('aria-pressed',previous);
 btns.forEach((el,n)=>el.setAttribute('aria-pressed',j===n));
 q('note').textContent=j===3?'灯夜为本版新增实拍，在回望处转身拍摄。':'两版画面均取自游戏漫步模式。因步行起点和路线调整，两版的取景位置可能不同。'
}
q('prev').onclick=()=>show(index-1);q('next').onclick=()=>show(index+1);
places.onchange=()=>show(+places.value);
btns.forEach((el,j)=>el.onclick=()=>show(index,j));
q('old').onclick=()=>show(index,frame,true);q('now').onclick=()=>show(index,frame,false);
document.onkeydown=e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target===places)return;
 if(e.key==='ArrowLeft')show(index-1);
 if(e.key==='ArrowRight')show(index+1);
 if(/^[1-4]$/.test(e.key))show(index,+e.key-1)
};
show(10,2)
</script></html>"""
Path('皇城步行实录.html').write_text(page.replace('__NAMES__',json.dumps(names,ensure_ascii=False)),encoding='utf8')
