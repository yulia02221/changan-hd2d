'use strict';
// Name / compound / quadrant / documentary cue / activity in this interpretation.
// A dash explicitly means no confident attribution. Quadrants use screen north at the top.
const register=new Map(), destinations=new Map();
for(let row of `
修真 watch NW 汉灵台旧址 望楼下整车
普宁 temple NE 灵化寺 斋食候客
义宁 caravan NE 波斯胡寺 胡商歇驼
居德 temple SE 先天寺 香客入院
群贤 weave NE 真化尼寺 巷口挑绢
怀德 paired SW 罗汉寺 双院集香
崇化 paired NE 经行寺与静乐尼寺 经行寺朝集
丰邑 tao NE 清虚观 竹林煎茶
待贤 tao NE 天长观 花木入观
永和 shrine NE 隐太子庙 庙门香担
常安 shrine NE 太子庙 庙前车驾
和平 paired SW 庄严寺与总持寺北部 僧舍晨课
永阳 twin SW 大总持寺与大庄严寺 两寺礼佛
安定 temple SE 千福寺 门外卖花
休祥 cloister NE 崇福寺 松院讲经
金城 manor NW 汉戾园遗迹 宅院访古
醴泉 caravan SE 旧波斯胡寺 货栈交割
怀远 double SE 大云经寺东西浮图 双塔香会
长寿 yamen SW 长安县廨 县门候事
嘉会 cloister SW 褒义寺 施茶歇脚
永平 manor SE 宣城公主宅 府门迎车
通轨 goods NE - 车队理货
归义 orchard SW 隋蜀王旧宅 田园春耕
昭行 garden SE 王昕园 园亭会客
修德 temple NW 兴福寺 晨钟迎客
辅兴 tao SE 金仙女冠观 药草晒架
颁政 guard NW 右军巡院 巡卫换班
布政 guard NE 右金吾卫 旗亭列卫
延寿 scribe NW 宝应经坊 经卷装匣
光德 office SE 京兆府 府前递牒
延康 temple SW 西明寺 经堂集读
崇贤 paired NW 大觉寺与海觉寺 诸院来往
延福 tao SE 玉芝观 竹院施茶
永安 stable NE 高仙芝宅 马厩整鞍
敦义 manor NW 李光弼宅 府第候骑
大通 garden NE 郭子仪园 春池行舟
大安 goods SW 永安渠 沿渠卸货
太平 music NW 乐官院 乐人合奏
通义 studio NW 李思训宅 廊下观画
兴化 manor NW 邠王守礼宅 庭前宴客
崇德 kiln NW 铸钱院 炉前搬运
怀贞 shrine SW 介公庙 庙前供花
宣义 garden SE 池亭 水边雅集
丰安 weave NE 裴宽宅 家人晾绢
昌明 farm SW 家令寺园 园圃收菜
安乐 lodge NW 官员旧宅 驿路投宿
善和 tea NW - 茶坊迎客
通化 weave SE - 巷中裁衣
丰乐 temple NW 大开业寺 寺前施粥
安业 orchard SW 资善尼寺 花下游春
崇业 immortal NW 玄都观 桃林访道
永达 garden NE 华阳池 琴书小宴
道德 tao NE 开元观 灯下习字
光行 studio SE 文经野宅 庭中写卷
延祚 stable SW - 城南换马
兴道 manor NE 太平公主宅 宅门候客
开化 sutra SW 大荐福寺 译经讲席
安仁 brick NW 荐福寺浮图院 绕塔礼佛
光福 shrine SE 永寿公主庙 进香歇脚
靖善 abbey NW 大兴善寺 僧众集会
兰陵 studio SE 韦待价宅 小院翻书
开明 temple SW 光明寺 钟楼晚课
保宁 heaven NW 昊天观 斋醮列班
安义 shrine SE 贞顺武皇后庙 庙庭奉花
务本 college NW 国子监 学舍晨读
崇义 goods NE 盐铁常平院 仓前点货
长兴 lodge NE 礼宾院与毕罗店 宾客下马
永乐 tao SW 清都观 林下问道
靖安 cloister SW 崇敬尼寺 讲堂听经
安善 range NW 教弩场 校场列队
大业 tao SE 太平女冠观 观前采药
昌乐 herb NE 官园 园丁分苗
安德 stable SE 苏方宅 马队返城
翊善 temple NW 保寿寺 寺庭进香
永昌 tea SW 茶肆 巷口烹茶
永兴 guard SW 左金吾卫 甲士候骑
崇仁 lodge SW 礼会院与乐器店 琴坊迎宾
平康 stage NW 菩提寺等寺观 庭中歌舞
宣阳 yamen SE 万年县廨与彩缬铺 文书交递
亲仁 manor NW 于志宁宅 宴前备车
永宁 garden SE 永宁园 池亭游赏
永崇 shrine SE 七太子庙 祭前奉礼
昭国 cloister SW 崇济寺 林间问经
晋昌 great NE 大慈恩寺 塔前赏花
通善 orchard NW 杏园 杏花小宴
通济 shrine SW 官员家庙 宅旁祭礼
长乐 tao SW 兴唐观 松荫候驾
大宁 tao SW 太清宫 殿前列仪
安兴 music NE 乐官院 歌吹排演
胜业 manor NW 薛王宅 府前行骑
安邑 garden NE 奉诚园 池岸游春
宣平 music SW 鼓吹局与教坊 庭中排乐
升平 herb NW 东宫药园与胡饼铺 药畦采收
修行 scribe SE 官员宅第 纸铺写卷
修政 garden NW 尚书省亭子 池亭雅集
青龙 orchard SW 日严寺旧址 春林歇脚
曲池 shrine NE 建福寺旧址 池畔供香
十六宅 royal NW 十六宅 宫邸车驾
兴宁 guard SE 郭虔瓘宅 骑队入院
永嘉 manor NE 李纲宅 宅门迎客
道政 scribe NW 侯君集宅 书铺售纸
常乐 temple SW 赵景公寺 游僧看画
靖恭 weave NW 杨慎交宅 宅中理毡
新昌 blue SE 青龙寺 松径参禅
升道 studio NW 郑畋宅 书案清谈
立政 shrine SE 让皇帝庙 祭前献花
敦化 stable NE 都亭驿 驿骑换马
`.trim().split('\n')){
 let [name,type,corner,record,scene]=row.split(' ');
 register.set(name,{name,type,corner,record,scene});
}
const districts=[...register.values()];
const specialKinds=new Set(['office','stage','great','brick','sutra','range','heaven','immortal','abbey','twin','blue']);
function districtAt(x,z){
 let i=X.findIndex(a=>a>x)-1,j=Z.findIndex(a=>a>z)-1;
 if(i<0||j<0||z>426&&i==9&&j==2)return null;
 return register.get(wardNames[i][j])
}
