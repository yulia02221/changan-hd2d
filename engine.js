'use strict';
const T=THREE, PI=Math.PI, TAU=2*PI, clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let seed=742;
function rnd(){seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}
const pick=a=>a[Math.floor(rnd()*a.length)], range=(a,b)=>a+(b-a)*rnd();
const canvas=document.querySelector('#city'), renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false});
renderer.setClearColor(0xeac394);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.35,4000), sun=new T.OrthographicCamera(-70,70,70,-70,.1,700);
const depth=new T.WebGLRenderTarget(2048,2048,{depthTexture:new T.DepthTexture(2048,2048)}), color=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),magFilter:T.NearestFilter,minFilter:T.NearestFilter});
let ready=false,loadedSheets=0;
const sheetLoaded=()=>{ready=++loadedSheets===5;dirty=true};
const silkMap=new T.TextureLoader().load(SILK_ROUNDEL,sheetLoaded);
silkMap.magFilter=T.NearestFilter;silkMap.minFilter=T.LinearMipmapLinearFilter;
silkMap.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
const stoneMap=new T.TextureLoader().load(STONE_PNG,sheetLoaded);
stoneMap.magFilter=T.NearestFilter;stoneMap.minFilter=T.LinearMipmapLinearFilter;
stoneMap.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
const courtMap=new T.TextureLoader().load(COURT_SHEET,sheetLoaded);
courtMap.magFilter=T.NearestFilter; courtMap.minFilter=T.LinearMipmapLinearFilter;
const atlas=new T.TextureLoader().load(PIXELS,sheetLoaded);
atlas.magFilter=T.NearestFilter;atlas.minFilter=T.NearestMipmapLinearFilter;
const reflection=new T.WebGLRenderTarget(640,400),mirror=new T.PerspectiveCamera();
const lampPositions=Array.from({length:10},()=>new T.Vector4(0,0,0,0));
const uniforms={silkMap:{value:silkMap},skyView:{value:new T.Vector3()},approach:{value:0},lensRise:{value:0},localLamps:{value:lampPositions},cityLens:{value:0},courtLeaves:{value:atlas},traveller:{value:new T.Vector3(0,-100,0)},mirrorMap:{value:null},mirrorPV:{value:new T.Matrix4()},reflecting:{value:0}};
for(const [name,value] of Object.entries({atlas,stoneMap,courtMap,shadows:depth.depthTexture,light:new T.Matrix4(),clock:0,dusk:0,night:0,angle:0,span:50,casting:0,pixel:new T.Vector2(),frame:color.texture,ztex:color.depthTexture,clip:new T.Vector2(),sunDir:new T.Vector3(),focus:50})) uniforms[name]={value};
const vs=`
attribute vec4 pose, stretch, pigment, route;
attribute vec3 paint, detail;
varying vec3 wc,n,c,uvm;
varying vec2 roofCoord;
varying vec3 localP;
varying vec2 toRim;
varying float cutaway;
varying vec2 faceUV;
varying float tile,randV;
uniform float clock,angle,casting;
uniform vec3 traveller;
void main(){
 vec3 q=position*stretch.xyz;
 localP=position;
 toRim=stretch.xz;
 faceUV=detail.xy;
 roofCoord=vec2((abs(normal.z)>abs(normal.x)?position.x:position.z)*4.3,(abs(normal.z)>abs(normal.x)?abs(position.z):abs(position.x))*4.2+position.y*.23);
 float co=cos(pose.w),si=sin(pose.w);
 mat3 r=mat3(co,0.,-si,0.,1.,0.,si,0.,co);
 vec3 origin=pose.xyz;
 cutaway=max(0.,-route.w);
 randV=stretch.w;tile=pigment.w;
 c=paint*pigment.rgb;uvm=detail;
 if(detail.z>=40.&&traveller.y>0.&&casting<.5){
   vec3 eye=cameraPosition-traveller;
   vec2 pillar=(origin+r*vec3(detail.x,0.,detail.y)-traveller).xz;
   float k=dot(pillar,eye.xz)/max(.01,dot(eye.xz,eye.xz));
   if(k>-.029&&k<1.06&&length(pillar-k*eye.xz)<2.22&&traveller.y+k*eye.y<pose.y+13.)cutaway=2.;
 }
 if(tile>=0.){
  if(tile>=172.){if(route.z>0.)tile+=mod(floor(clock*8.),4.);if(route.x<0.)uvm.x=1.-uvm.x;}
  if(tile<40.||(tile>=64.&&tile<96.)){
   float f=fract(clock*route.z+route.w);
   origin.xz+=route.xy*(f-.5);
   if(abs(origin.y-.385)<.0001&&route.z>0.){origin.y=.385+1.88*cos((f-.5)*2.78);}
   vec2 center=vec2(origin.x<972.?350.:1594.,773.);
   vec2 crossing=center+sign(origin.xz-center)*vec2(31.,35.6667);
   vec2 delta=origin.xz-crossing;
   if(route.z>0.&&length(delta)<5.7){
    if(abs(route.x)>0.)origin.z+=sign(delta.y)*max(0.,sqrt(max(0.,32.5-delta.x*delta.x))-abs(delta.y));
    else origin.x+=sign(delta.x)*max(0.,sqrt(max(0.,32.5-delta.y*delta.y))-abs(delta.x));
   }
   if(traveller.y>0.&&route.z>0.){
    vec2 deltaWalk=origin.xz-traveller.xz;
    float sep=tile>=32.&&tile<80.?2.37:1.39;
    vec2 orth=normalize(vec2(-route.y,route.x)+vec2(.00001));
    float dist=length(deltaWalk);
    if(dist<sep)origin.xz+=orth*(dot(deltaWalk,orth)>0.?1.:-1.)*(sep-dist);
   }
   float side=dot(route.xy,vec2(cos(angle),-sin(angle)));
   if(side<0. || (abs(side)<.001 && randV<.5)) uvm.x=1.-uvm.x;
   if(tile>=64.&&tile<80.&&route.z>0.&&abs(side)<length(route.xy)*.54){
    float away=dot(route.xy,vec2(sin(angle),cos(angle)));
    q.x*=tile==76.?.85:.426;
    q.y*=1.17;
    tile=128.+(tile-64.)*2.+(away<0.?4.:0.);
   }
   if(route.z>0.) tile+=mod(floor(clock*7.+randV*8.),4.);
   q.y+=sin(4.*clock+randV*45.)*.018;
  }
  if((tile>=40. && tile<60.)||(tile>=96.&&tile<112.))q.x+=sin(clock*1.6+randV*90.+q.y*.5)*position.y*.07;
  if(tile==60.)q.x+=sin(clock*2.+randV*75.)*.055;
  if(detail.z>=23.&&detail.z<=25.)q.x+=sin(clock*1.81+pose.x*.34+q.y*.86+pose.z*.29)*position.y*.14;
  vec3 right=vec3(cos(angle),0.,-sin(angle));
  float pitch=casting>.5?0.:smoothstep(.64,1.47,asin(clamp((cameraPosition.y-origin.y)/max(.001,length(cameraPosition-origin)),0.,1.)));
  wc=origin+right*q.x+vec3(-sin(angle)*pitch*q.y,q.y,-cos(angle)*pitch*q.y);
  if((tile>=112.&&tile<128.)||(tile>=160.&&tile<172.))wc=origin+r*q;
  if(tile==62.){
    float t=clock*4.+randV;
    wc=origin+right*(q.x*(.6+.4*abs(cos(t)))+sin(t)*q.y*.12)+vec3(0.,q.y+.14*abs(sin(t)),0.);
    if(cos(t)<0.)uvm.x=1.-uvm.x;
  }
  if(tile==63.||detail.z==26.)wc=origin+vec3(q.x,0.,q.y-stretch.y*.5);
  if(detail.z==22.){
   wc=origin+vec3(q.x*.97,0.,(position.y-.5)*.44*stretch.y);
   wc.y=max(origin.y+.032,.206);
  }
  n=vec3(0.,1.,0.);
 }else{
  if(detail.z==21.){
   float tip=clamp(1.-q.y/9.25,0.,1.);
   q.z+=tip*(sin(clock*1.75+q.y*1.5+origin.x)*.49+.4);
   q.x+=tip*.41*sin(clock*1.89+q.y+origin.z);
  }
  wc=r*q+origin;
  if(tile==-3.){
   float t=clock+randV*71.;
   wc=origin+q+vec3(1.7*sin(t*.5),sin(t*.8)*.61,cos(t*.63)*1.45);
  }
  if(tile==-2.){
   float phase=randV*200.;
   wc=origin+q+vec3(2.5*sin(clock*.41+phase),mod(phase-.94*clock,7.),sin(clock*.65+phase)*1.85);
  }
  n=normalize(r*(normal/stretch.xyz));
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(wc,1.);
 if(tile>=172.&&detail.z!=22.&&casting<.5){
  // Keep the traveller legible when a horse or a nearby display crosses the view.
  // Use a world-space depth bias. A fixed NDC offset changes the clearance on zoom.
  float w=gl_Position.w,clearance=min(3.65,w*.19);
  gl_Position.z+=projectionMatrix[3][2]*clearance/(w-clearance);
 }
}`;
const fs=`
varying vec3 wc,n,c,uvm;
varying vec2 roofCoord;
varying vec3 localP;
varying vec2 toRim;
varying float cutaway;
varying vec2 faceUV;
varying float tile,randV;
uniform float clock,span,casting,dusk,night,approach;
uniform mat4 light;
uniform vec3 sunDir,traveller;
uniform vec4 localLamps[10];
uniform sampler2D silkMap,stoneMap,courtLeaves,gateMap,courtMap,atlas,shadows,baked,mirrorMap,weaveMap,crowns;
vec3 mineral(float k,vec2 p){
 vec2 s=vec2(.25,1./3.);
 vec2 uv=(vec2(mod(k,4.),floor(k*.25))+.005+.99*fract(p))*s;
 return textureGrad(stoneMap,vec2(uv.x,1.-uv.y),dFdx(p)*s,dFdy(p)*s).rgb;
}
vec3 courtTile(float id,vec2 p){
 vec2 grid=vec2(.25,.5);
 vec2 pos=(vec2(mod(id,4.),floor(id*.25))+.008+.984*fract(p))*grid;
 return textureGrad(courtMap,vec2(pos.x,1.-pos.y),dFdx(p)*grid,dFdy(p)*grid).rgb;
}
vec3 swatch(float id,vec2 p){
 vec2 pos=vec2(mod(id,4.),floor(id*.25))+(fract(p)*.99+.005);
 return texture2D(weaveMap,vec2(pos.x,4.-pos.y)*.25).rgb;
}
uniform float reflecting;
uniform mat4 mirrorPV;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float terrainNoise(vec2 q){
 vec2 p=floor(q),f=fract(q);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+vec2(1)),f.x),f.y);
}
float shadow(){
 vec4 sc=light*vec4(wc+n*.045,1.);
 vec3 p=sc.xyz*.5+.5;
 if(any(greaterThan(abs(p.xy-.5),vec2(.499)))||span>280.)return 1.;
 float s=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
 s+=step(p.z-.00046,texture2D(shadows,p.xy+vec2(float(i),float(j))/2048.).r);
 return mix(s/9.,1.,smoothstep(.40,.5,max(abs(p.x-.5),abs(p.y-.5))));
}
void main(){
 if(reflecting>.5&&wc.y<.24)discard;
 vec3 base=c;
 float mode=floor(uvm.z+.5);
 bool support=mode>=40.;if(support)mode-=40.;
 if(mode==22.){
  if(casting>.5||reflecting>.5)discard;
  float r=dot(faceUV-.5,faceUV-.5);
  gl_FragColor=vec4(.078,.05,.105,.48*(1.-smoothstep(.008,.25,r)));return;
 }
 if(mode==13.){
  float edge=length(localP.xz*vec2(1.79,2.11));
  float grain=hash(floor(wc.xz*6.));
  if(edge>.7+.32*grain+.085*sin(wc.x*4.+wc.z))discard;
  mode=5.;
 }
 if(tile>=0.){
  vec2 uv=(vec2(mod(floor(tile+.5),8.),21.-floor((tile+.5)/8.))+.008+.984*uvm.xy)/vec2(8.,22.);
  vec4 tex=texture2D(atlas,uv);
  if(tile>=104.&&tile<112.){
   vec2 st=(vec2(tile-104.,floor(randV*3.999))+.007+.986*uvm.xy)/vec2(8.,4.);
   tex=texture2D(crowns,st);
  }
  if(tile==61.){if(cutaway>.5)discard;gl_FragColor=vec4(tex.rgb,tex.a*(.09+.47*dusk+.98*night));return;}
  if(mode>=23.&&mode<=26.){
   float row=(mode==23.?0.:mode==24.?4.:mode==25.?6.:7.)+floor(randV*(mode==23.?3.999:mode==24.?1.999:0.));
   vec2 st=(vec2(mod(tile,8.),7.-row)+.007+.986*uvm.xy)*.125;
   tex=texture2D(courtLeaves,st);
  }
  if(tex.a<.46)discard;
  base*=tex.rgb;
 }
 if(tile==-3.){
  if(casting>.5||night+dusk<.1)discard;
  gl_FragColor=vec4(vec3(1.,.93,.45)*(.85+.35*sin(randV*21.+clock*2.4)),1.);return;
 }
 if(tile==-2.){gl_FragColor=vec4(c*(1.-.35*night),1.);return;}
 if(casting>.5){gl_FragColor=vec4(1.);return;}
 float dist=distance(wc,cameraPosition);
 if(traveller.y>0.&&tile<172.&&reflecting<.5){
  if(cutaway>2.5){
   // Sweep the near side away as the camera tracks across the colonnade.
   // Keep the far bays in frame and do not remove their cast shadows.
   vec2 dir=normalize(cameraPosition.xz-traveller.xz+vec2(.0001));
   float along=dot(wc.xz-traveller.xz,dir);
   float lip=mix(-64.,-1.6,smoothstep(-.69,.015,dir.y))
            +smoothstep(.005,.305,dir.y)*.97*span;
   if(along>lip+3.4*(hash(floor(gl_FragCoord.xy))-.5))discard;
  }else if(cutaway>.5&&(cutaway>1.5||tile>=0.||wc.y>traveller.y-.8))discard;
  if(approach>.1&&dist<span*.32&&abs(wc.z)<7.4&&abs(wc.x-1385.)<23.9&&tile<0.&&wc.y>1.2)discard;
  vec3 sight=traveller-cameraPosition,ray=wc-cameraPosition;
  float k=dot(ray,sight)/dot(sight,sight);
  float gap=length(ray-sight*k);
  if(!support&&k>.01&&k<.995&&wc.y>traveller.y-1.22){
   float radius=mix(1.53,min(17.,span*.45),smoothstep(.085,.55,1.-k));
   if(tile>=0.&&tile<172.)radius=min(radius,2.18);
   if(mode==23.||mode==25.)radius=0.;
   if(tile>=0.&&tile<40.||tile>=64.&&tile<96.||tile>=128.&&tile<160.)radius=0.;
   if(mode!=1.&&mode!=7.&&mode!=8.&&mode!=10.)radius=min(radius,3.15);
   if(tile<0.&&wc.y<traveller.y+3.5){
    // Short objects stay whole beside the player. Only cut into a distant obstruction.
    radius=min(radius,1.16)*(smoothstep(2.85,3.52,(1.-k)*length(sight)));
   }
   if(mode==2.||mode==3.||mode==5.||mode==14.||mode==15.||n.y>.8&&mode==7.&&wc.y<traveller.y+1.7)radius=0.;
   if(wc.y>traveller.y-.41&&gap<radius*k && hash(floor(gl_FragCoord.xy))>smoothstep(.77,1.,gap/(radius*k)))discard;
  }
 }
 if(!support&&span<78.&&wc.y>2.5&&dist<span*.31&&tile<60.){
  float cut=smoothstep(.18,.31,dist/span);
  if(hash(floor(gl_FragCoord.xy))>cut)discard;
 }
 float fine=1.-smoothstep(110.,380.,dist);
 float glow=0.;
 vec2 ground=wc.xz;
 if(mode==1.){
  vec2 a=roofCoord;
  float rib=fract(a.x*.56);
  float tileLit=(1.-smoothstep(.0,.27,abs(rib-.37)))*.41-.19*(1.-smoothstep(.0,.16,abs(rib-.65)));
  float edge=smoothstep(.14,.2,rib)-smoothstep(.29,.33,rib);
  float v=.85+.12*edge+tileLit+.16*hash(floor(a));
  v-=.12*step(.89,fract(a.y));
  base*=mix(.99,v,fine)*(1.-.12*(1.-n.y))*(.925+.095*hash(floor(wc.xz*1.12)));
  base+=vec3(.027,.035,.05)*max(0.,n.y);
 }else if(mode==2.){
  vec2 t=ground*vec2(1.22,2.45);
  t.x+=mod(floor(t.y),2.)*.5;
  vec2 a=fract(t);
  float l=hash(floor(t));
  float value=.925+.13*l+.037*hash(floor(ground*10.))-.105*step(min(a.x,a.y),.048)*(1.-smoothstep(55.,132.,dist));
  base*=mix(1.,value,fine*fine)+.032*(hash(floor(ground*1.3))-.5);
 }else if(mode==3.){
  float r=hash(floor(ground*vec2(2.,13.)+vec2(clock,0.)));
  float b=sin(ground.y*5.+sin(ground.x*.85+clock)+clock*2.);
  float wave=.5+.5*sin(ground.y*.49+cos(ground.x*.66+clock*.39)+clock*.48);
  base=mix(base*vec3(.37,.68,.85),base*vec3(.88,1.1,.97),.39+.18*wave+.08*sin(ground.x*.22+ground.y*.33+clock*.2));
  base*=.96+.05*r+(.08*b+.1*r)*fine+.055*cos(ground.y*.23+ground.x*.12+clock*.45)+.03*sin(.44*ground.y+.2*sin(ground.x*.8));
  glow=(step(.92,r)*step(.55,b)*.64+step(.963,wave)*.091)*fine;
 }else if(mode==4.){
  glow=.15+.65*dusk+1.15*night;
 }else if(mode==5.){
  base*=.87+.12*hash(floor(ground*4.))+.075*hash(floor(ground*.65));
  base*=1.+.062*sin(ground.x*1.73+sin(ground.y*3.49))+.056*sin(ground.y*.53+ground.x*.48);
  if(wc.y<0.){
   float cloud=terrainNoise(ground*.003);
   float leaf=terrainNoise(ground*.018);
   float scrub=terrainNoise(ground*.086);
   vec2 parcels=ground*vec2(.011,.018);
   float seed=hash(floor(parcels));
   vec3 fields=mix(vec3(.42,.53,.24),vec3(.81,.68,.32),seed)*(.93+.07*scrub);
   vec3 wild=mix(vec3(.19,.37,.23),vec3(.65,.68,.32),smoothstep(.23,.83,cloud*.52+leaf*.37+scrub*.11));
   vec3 farm=mix(wild,fields,smoothstep(.57,.72,cloud)*.79);
   base=mix(base,farm,smoothstep(195.,620.,dist)*.84);
  }
 }else if(mode==6.){
  vec2 t=uvm.xy*.52;
  float g=max(step(.84,fract(t.x)),step(.87,fract(t.y)));
  base=mix(base,vec3(.17,.084,.075),g*fine);
  glow=(1.-g*fine)*(.75*night+.39*dusk+.094);
 }else if(mode==7.){
  base*=.95+.1*hash(floor(wc.xz*6.+wc.y*19.));
 }
 if(mode==8.){
  vec2 p=vec2(wc.x+wc.z,wc.y);
  base*=.82+.18*hash(floor(p*vec2(3.,12.)))+.056*sin(p.x*8.);
 }
 if(mode==9.){
  vec2 p=vec2(wc.x+wc.z,wc.y)*vec2(1.5,3.);
  p.x+=floor(p.y)*.5;
  base*=.93+.14*hash(floor(p))-.18*step(min(fract(p.x),fract(p.y)),.07);
 }
 vec2 lightUV=(wc.xz+vec2(160.,468.))/2352.;
 vec2 env=texture2D(baked,clamp(vec2(lightUV.x,1.-lightUV.y),.001,.999)).rg;
 if(wc.y<0.)env=vec2(0.);
 float relief=1.-smoothstep(88.,244.,dist);
 if(mode==1.){
  vec3 clay=swatch(0.,roofCoord/32.);
  base=mix(base,clay*(vec3(.45)+c*1.29),.97*relief);
 }else if(mode==2.||mode==5.){
  float arid=mode==2.?1.:step(c.g,c.r*.946);
  float hard=mode==2.&&wc.y>.068?1.:0.;
  float index=mix(3.,mix(2.,1.,hard),arid);
  vec3 face=swatch(index,ground*(hard>.5?.069:.101));
  if(arid>.5)face*=mix(vec3(.82,.81,.78)+c*.23,vec3(.76)+c*.36,hard);
  if(mode==2.&&wc.y>.169&&wc.y<.19)face*=.27+c*.94;
  if(arid>.5&&wc.y>=0.){
   float gran=hash(floor(ground*7.5));
   float mark=terrainNoise(floor(ground*7.)*.064);
   float softEdge=smoothstep(.46,.87,mark);
   face*=.98+.16*(gran-.5)-.16*softEdge;
   if(gran>.975&&softEdge>.36)face+=vec3(.15,.18,.08);
  }
  base=mix(base,face,(arid>.5?.76:.96)*relief);
 }else if(mode==3.){
  base=mix(base,swatch(4.,ground*vec2(.068,.13)),.6*relief);
 }else if(mode==8.||mode==9.){
  vec2 p=vec2(wc.x+wc.z,-wc.y);
  base*=mix(vec3(1.),swatch(mode==8.?5.:11.,p*.16)*(mode==8.?vec3(1.81,2.92,3.81):vec3(1.47,1.46,1.55)),relief*.69);
 }else if(mode==10.||mode==11.){
  vec3 tex=swatch(mode==10.?10.:12.+floor(randV*4.),vec2(faceUV.x,-faceUV.y)*vec2(.05,.12));
  base=mix(base,tex,relief*.79);
 }else if(mode==6.||mode==12.){
  vec3 lattice=swatch(mode==12.?8.:6.+floor(4.*randV),vec2(faceUV.x,1.-faceUV.y)*.489+.006);
  base=mix(c,lattice,relief);
  glow=smoothstep(.75,.99,lattice.r)*(.43+.45*dusk+.91*night)*relief+.25*night*(1.-relief);
 }
 bool axis=wc.x>1256.&&wc.x<1514.&&wc.z> -144.&&wc.z<46.;
 bool court=axis||(wc.x>685.&&wc.x<1257.&&wc.z>=0.&&wc.z<672.)||(wc.x>1190.&&wc.x<1580.&&wc.z<1.&&wc.z> -440.);
 float polish=0.;
 if(court&&tile<0.&&relief>.0){
  vec2 side=vec2(wc.x+wc.z,-wc.y);
  if(mode==1.){
   vec3 slate=mineral(6.,roofCoord*vec2(.073,.083));
   base=mix(base,slate*(.235+c*2.57)*vec3(1.14,1.18,.93),.86*relief);
   float line=floor(roofCoord.x*.664);
   float patina=hash(vec2(line,floor(roofCoord.y*.81)));
   base*=.89+.19*patina+.094*terrainNoise(floor(wc.xz*6.)*.16);
   base+=vec3(.048,.046,.032)*step(.975,patina);
   polish=.17*slate.b;
  }else if(mode==2.&&abs(wc.y-.18)<.001){
   float k=c.g>c.r?6.:c.b>c.g*.87?7.:5.;
   base=mix(base,courtTile(k,vec2(wc.x-971.,wc.z)/2.),.86*relief);
  }else if(mode==2.&&abs(wc.y-.124)<.0001&&c.r>c.g*1.8){
   base=mix(c,courtTile(5.,ground*.52),.78);
  }else if(mode==2.&&(abs(wc.y-.126)<.0001||abs(wc.y-.129)<.0001||abs(wc.y-1.71)<.0001||abs(wc.y-.198)<.0001)){
   base=c*(.964+.072*hash(floor(ground*11.)));
  }else if(mode==2.&&wc.y>.068&&n.y>.7){
   float style=tile<=-4.?-4.-tile:0.;
   vec2 grid=ground*(style==9.?.136:style==2.?.179:style==8.?.161:.169);
   if(style==1.)grid=mat2(.7071,-.7071,.7071,.7071)*grid;
   vec3 paver=mineral(style,grid);
   float wear=terrainNoise(floor(ground*6.)*.053);
   vec3 cooled=mix(vec3(.71,.78,.86),vec3(1.08,1.03,.95),wear);
   if(style==4.){
    float rut=1.-smoothstep(.025,.087,abs(fract(wc.x*.38+wear*.092)-.46));
    base=mix(base,paver*(.58+.69*c)*(.79+.29*wear-.085*rut),.94*relief);
   }else{
    float pores=hash(floor(ground*13.));
    float scuff=terrainNoise(floor(ground*9.)*.32);
    vec3 paving=paver*cooled*(.49+.69*c)*(.92+.16*scuff);
    float green=smoothstep(.66,.96,wear+.16*(scuff-.5))*smoothstep(.23,.48,1.-paver.g);
    paving=mix(paving,paving*vec3(.65,.86,.51),green*.79);
    if(pores>.976&&green>.3)paving+=vec3(.14,.16,.05);
    base=mix(base,paving,.94*relief);
   }
   float rim=min((.5-abs(localP.x))*toRim.x,(.5-abs(localP.z))*toRim.y);
   if(wc.y<.123&&min(toRim.x,toRim.y)>3.&&rim<.8){
     float soil=terrainNoise(floor(ground*12.)*.083);
     float chalk=hash(floor(ground*17.));
     float creep=(1.-smoothstep(.02,.69,rim))*smoothstep(.3,.78,soil+.13*chalk);
     base=mix(base,mix(vec3(.23,.29,.15),vec3(.62,.63,.31),chalk),.75*creep);
     base*=1.-.16*(1.-smoothstep(0.,.12,rim));
   }
   polish=(style==4.?.018:.165)*wear*wear;
  }else if(mode==5.&&wc.y>=0.){
   float scrub=terrainNoise(floor(ground*8.)*.04);
   vec3 grain=mineral(c.g>c.r?5.:4.,ground*.124);
   base=mix(base,grain*(.77+.4*scrub)*vec3(1.,1.025,1.08),.79*relief);
  }else if(mode==7.||mode==9.){
   vec2 uv=abs(n.y)>.6?ground:side;
   if(c.r>c.g*1.53){
    vec3 lacquer=mineral(7.,uv*vec2(.25,.15));
    if(n.y>.77)lacquer=mineral(10.,uv*vec2(.121,.155))*vec3(1.22,.93,.88);
    base=mix(base,lacquer*(.61+c*.81),.83*relief);
    polish=.055;
   }else if(c.r>.43&&c.b>c.r*.49){
    vec3 cutstone=mineral(abs(n.y)>.6?0.:8.,uv*vec2(.144,.177));
    base=mix(base,cutstone*(c*1.13+.47),.84*relief);
    base*=.89+.11*smoothstep(.02,.76,wc.y);
   }
  }else if(mode==8.){
   base=mix(base,mineral(7.,side*.19)*(c*vec3(1.58,3.6,4.65)),.4*relief);
   base*=.93+.12*sin(floor(side.x*22.)+sin(floor(wc.y*16.)*.09))+.06*hash(floor(side*17.));
   polish=.075;
  }else if(mode>=14.&&mode<=17.){
   vec2 uv=mode==14.?ground*.625:mode==15.?ground*.51:vec2(faceUV.x*.206,1.-faceUV.y*.33);
   base=courtTile(mode-10.,uv)*c;
   polish=.15*base.r;
  }
 }
 if(axis&&tile<0.&&mode==2.&&abs(wc.y-.18)<.001&&abs(wc.x-1385.)<4.5){
   vec2 coords=vec2((wc.x-1380.5)/9.,(wc.z+81.5)/8.625);
   vec2 uv=vec2(.005+.49*coords.x,.005+.99*fract(coords.y));
   vec3 pattern=textureGrad(silkMap,uv,dFdx(coords)*vec2(.49,.99),dFdy(coords)*vec2(.49,.99)).rgb;
   float warp=.89+.12*hash(floor(wc.xz*vec2(28.,14.)));
   base=mix(c*vec3(.83,.61,.48),pattern,relief*.88)*warp;
   polish=pattern.g*.12;
 }
 if(mode==32.){
   base=texture2D(silkMap,vec2(.005+.49*faceUV.x,.005+.99*faceUV.y)).rgb;
   base*=.93+.12*hash(floor(wc.xz*vec2(28.,14.)));polish=.078;
 }
 if(mode==31.){base=texture2D(silkMap,vec2(.504+.49*faceUV.x,.01+.98*faceUV.y)).rgb;polish=.11;}
 if(mode==21.){
   base=courtTile(wc.z<400.?6.:5.,vec2(faceUV.x,localP.y*.61))*c;
   glow=.103*base.r;
 }
 if(mode>=18.&&mode<=20.){
   base=texture2D(gateMap,vec2(faceUV.x,(20.-mode+faceUV.y)/3.)).rgb;
   glow=smoothstep(.61,.94,base.r)*(.47+night*.6);
 }
 float sh=shadow();
 float d=max(0.,dot(n,sunDir));
 if(tile>=0.)d=.78;
 if(tile>=172.)sh=max(.65,sh);
 if((tile>=104.&&tile<112.)||(tile>=40.&&tile<48.)){
  d=.51+.5*uvm.y+.15*(1.-uvm.x);
  sh=mix(sh,1.,.27);
 }
 vec3 ambient=mix(vec3(.48,.541,.672),vec3(.59,.47,.58),dusk);
 vec3 direct=mix(vec3(.815,.718,.533),vec3(.97,.636,.356),dusk);
 vec3 rgb=base*(ambient+direct*d*sh);
 if(mode==1.)rgb*=vec3(.96,.99,1.04);
 if(mode==6.)rgb+=vec3(.075,.031,.01)*base.r;
 if(mode==2.||mode==5.)rgb*=mix(1.,.88+.18*smoothstep(-.74,.82,sin(ground.x*.15+sin(ground.y*.07)*2.)*cos(ground.y*.22)),fine);
 rgb=mix(rgb,base*(vec3(.264,.371,.61)+vec3(.115,.133,.17)*d*sh),night);
 float footing=1.-smoothstep(.05,2.45,wc.y);
 if(tile<0.)rgb*=1.-footing*env.r*.52;
 if(tile>=172.)rgb+=base*(.17+.25*night);
 if(court){
   vec3 h=normalize(normalize(cameraPosition-wc)+sunDir);
   float shine=pow(max(0.,dot(n,h)),13.);
   rgb+=vec3(1.,.89,.57)*shine*sh*polish*relief*(1.-night);
   if(tile<0.&&wc.y<.23&&mode!=3.)rgb*=.91+.115*terrainNoise(floor(wc.xz*7.)*.024);
   // Porous stone and glazed tile pick up light from nearby fixtures.
   if(span<160.&&night+dusk>.01&&reflecting<.5){
    vec3 eye=normalize(cameraPosition-wc);
    float bounce=0.;
    for(int i=0;i<10;i++){
     vec4 l=localLamps[i];
     vec3 delta=l.xyz-wc;
     float ds=dot(delta,delta);
     if(ds>=130.||l.w==0.)continue;
     vec3 L=delta*inversesqrt(.025+ds);
     float diffuse=max(dot(n,L),0.);
     float radius=max(0.,1.-ds/130.);
     float gloss=pow(max(0.,dot(n,normalize(L+eye))),19.);
     bounce+=radius*radius*(.12+.63*diffuse+polish*gloss*3.2)*l.w/(1.+ds*.092);
    }
    rgb+=vec3(1.,.53,.158)*(night+.34*dusk)*min(.88,bounce)*(.31+base);
   }
   if(mode!=3.&&tile<0.&&n.y<.4)rgb*=.81+.19*smoothstep(.03,1.32,wc.y);
   if((mode==23.||mode==25.)&&night<.5){
    float edge=pow(max(0.,dot(-sunDir,normalize(cameraPosition-wc))),3.);
    rgb+=vec3(.17,.129,.048)*edge*sh*uvm.y;
   }
 }
 if(!court&&mode==2.&&abs(wc.y-.18)<.0002){
  vec2 med=fract(wc.xz*.42)-.5;
  float motif=abs(abs(med.x)+abs(med.y)-.34);
  rgb=rgb*.45+base*.35+c*(.41+.12*sh);
  rgb=mix(rgb,vec3(.99,.69,.27)*(.78-.46*night),.48*step(motif,.025));
 }
 if(tile>=112.&&tile<128.||(tile>=160.&&tile<172.))rgb=mix(rgb,base*vec3(1.07,1.,.86),.68);
 rgb+=vec3(1.,.55,.19)*env.g*(court?.56:1.)*(night*1.31+dusk*.45+.045)*base*(.46+.54*footing);
 if(tile==60.)glow=.29+.41*dusk+night*.84;
 rgb+=vec3(1.,.49,.125)*glow*base.r;
 if(night>0. && dist<360.){
   vec2 rel=vec2(abs(abs(wc.x-972.)-622.),abs(wc.z-773.));
   if(rel.x<104.&&rel.y<115.){
    vec2 a=abs(rel-vec2(31.,35.66));
    float pool=exp(-.032*dot(a,a))+.5*exp(-.047*(a.y-8.)*(a.y-8.))+.3*exp(-.046*(a.x-7.)*(a.x-7.));
    rgb+=pool*night*vec3(.46,.22,.07)*base*clamp(1.-wc.y*.085,0.,1.);
   }
 }
 if(mode==3.&&span<185.&&reflecting<.5){
   vec4 projected=mirrorPV*vec4(wc,1.);
   vec2 uv=.5+.5*projected.xy/projected.w;
   uv.y+=.003*sin(wc.z*7.1+sin(wc.x)*2.+clock)+.008*(hash(floor(wc.xz*vec2(1.3,7.)))-.5);
   vec3 reflected=texture2D(mirrorMap,clamp(uv,0.,1.)).rgb;
   float shore=clamp((env.r-.07)*1.9,0.,.58);
   rgb=mix(rgb,reflected*vec3(.8,.96,1.),.41+shore*.34);
   rgb+=vec3(.012,.082,.072)*(1.-night);
  }
  if(mode==2.||mode==5.){
   float lightPattern=sin(ground.x*.26+sin(ground.y*.24))+cos(ground.y*.41+sin(ground.x*.28))+.38*cos((ground.y+ground.x)*.63);
   rgb*=.974+.041*lightPattern*fine+.043*hash(floor(ground*3.))*fine;
   rgb=mix(rgb,rgb*vec3(.66,.83,.95),.24+.14*step(lightPattern,-.8));
  }
  float mist=smoothstep(span*1.14,span*2.44,dist);
  if(court){
    mist*=.71;
    if(axis)mist=mix(mist,.53*smoothstep(span+11.,span+146.,dist),approach);
    rgb=mix(rgb,rgb*vec3(.9,1.012,1.042)+vec3(.021,.012,.031),.54*(1.-sh*d));
    rgb+=vec3(.045,.041,.024)*smoothstep(.83,1.71,dist/span)*(1.-night);
    // Six samples between the surface and the eye, in the same light space as the shadow pass.
    if(night<.5&&span<112.&&reflecting<.5&&dist>4.&&tile<172.){
     vec3 ray=(cameraPosition-wc)/dist;
     float trail=min(dist*.76,14.);
     vec3 o=(light*vec4(wc,1.)).xyz*.5+.5;
     vec3 drift=(light*vec4(ray*trail,0.)).xyz*.5;
     float fogLight=0.;
     float dither=hash(floor(gl_FragCoord.xy*.5))*.54;
     for(int j=0;j<6;j++){
      vec3 test=o+drift*((float(j)+dither)/6.);
      fogLight+=step(test.z-.00022,texture2D(shadows,test.xy).r);
     }
     float glint=.58+.42*max(0.,dot(-ray,sunDir));
     float power=glint*smoothstep(.39,1.46,dist/span)*(.094+.085*dusk);
     float shaft=smoothstep(.6,5.83,fogLight);
     rgb+=power*(shaft*vec3(1.,.82-.27*dusk,.49-.24*dusk)-vec3(.31,.264,.122));
    }
  }
 if(approach>.0){
   if(axis&&tile<0.){
    float elevation=smoothstep(9.,25.,wc.y);
    float shade=1.-sh;
    float goldLeaf=smoothstep(.16,.41,c.r-c.b)*smoothstep(.41,.73,c.g);
    float glaze=mode==1.?1.:0.;
    // Dark recesses below the eaves, warm bounce at the bracket ends, gold and ceramic glints.
    float cornice=1.-smoothstep(.18,1.,n.y);
    rgb*=1.-.14*cornice*elevation*shade*(1.-night);
    rgb+=vec3(.078,.031,.012)*elevation*cornice*base.r*(1.-night);
    vec3 lightHalf=normalize(normalize(cameraPosition-wc)+sunDir);
    float sheen=pow(max(dot(lightHalf,n),0.),16.);
    rgb+=vec3(1.,.789,.362)*sh*(.14+.64*sheen)*(goldLeaf*.59+glaze*.21)*(1.-night);
    if(mode==1.){
     vec2 rim=fract(roofCoord*vec2(.49,.65));
     float glint=(1.-smoothstep(.018,.19,abs(rim.x-.19)))*smoothstep(.56,.93,rim.y);
     rgb+=vec3(.196,.153,.098)*glint*(.5+.5*sh)*relief;
    }
    float cloud=terrainNoise(ground*.047+vec2(clock*.017,0.));
    rgb*=1.-.168*smoothstep(.48,.84,cloud)*sh*(1.-night);
    if(mode==1.){
     float edge=smoothstep(.55,.94,hash(floor(roofCoord*.59)));
     rgb+=vec3(.47,.31,.18)*pow(max(0.,dot(normalize(n+vec3(.17*edge,.0,-.13)),lightHalf)),11.)*sh*(.43+.43*edge)*(1.-night);
    }
    if(wc.y<10.53&&n.y>.67&&mode!=3.){
     float beam=terrainNoise(ground*.11+vec2(.02*clock,0.));
     rgb*=1.+(.18*smoothstep(.47,.79,beam)-.07)*(1.-night);
    }
    mist*=1.-elevation*.28;
   }
   mist=mix(mist,.91,approach*smoothstep(span+91.,span+192.,dist));
 }
 vec3 haze=mix(mix(vec3(.82,.845,.795),vec3(1.,.758,.59),dusk),vec3(.127,.192,.34),night);
 rgb=mix(rgb,haze,mist*.94);
 gl_FragColor=vec4(rgb,1.);
}`;
const mat=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide});
const glowMat=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
const postScene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
postScene.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,depthTest:false,vertexShader:`
varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
varying vec2 v;
uniform sampler2D frame,ztex;
uniform vec2 pixel,clip;
uniform float focus,dusk,night,cityLens,angle,approach,lensRise,clock;
uniform vec3 skyView;
float randSky(vec2 p){vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);}
float skyNoise(vec2 p){
 vec2 u=floor(p),f=fract(p);f*=f*(3.-2.*f);
 return mix(mix(randSky(u),randSky(u+vec2(1,0)),f.x),mix(randSky(u+vec2(0,1)),randSky(u+1.),f.x),f.y);
}
vec3 morningSky(){
 vec2 q=(2.*v-1.+vec2(0.,lensRise))*skyView.y*vec2(skyView.z,1.);
 vec3 r=normalize(vec3(q.x,q.y*cos(skyView.x)-sin(skyView.x),q.y*sin(skyView.x)+cos(skyView.x)));
 vec2 bearing=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*r.xz;
 vec2 s=vec2(atan(bearing.x,bearing.y),r.y);
 s=floor(s*492.)/492.;
 float h=smoothstep(-.14,.48,s.y);
 vec3 horizon=mix(mix(vec3(.91,.855,.717),vec3(1.,.73,.438),dusk),vec3(.158,.237,.38),night);
 vec3 high=mix(mix(vec3(.245,.552,.696),vec3(.455,.329,.515),dusk),vec3(.052,.075,.206),night);
 vec3 sky=mix(horizon,high,h);
 vec2 p=vec2(bearing.x*5.2+bearing.y*3.7+.008*clock,s.y*25.);
 float billow=skyNoise(p)*.63+skyNoise(2.*p)*.24+skyNoise(p*4.)*.117+skyNoise(p*8.)*.039;
 float cloud=smoothstep(.50,.71,billow)*smoothstep(.004,.1,s.y);
 sky=mix(sky,mix(vec3(1.,.964,.861),vec3(1.,.633,.444),dusk),cloud*.75*(1.-night*.91));
 vec2 sunPos=vec2(-.524+.1*dusk,.362-.175*dusk);
 float disk=length(s-sunPos);
 sky+=vec3(1.,.692,.29)*(.29*exp(-7.3*disk)+.94*(1.-smoothstep(.027,.03,disk)))*(1.-night);
 if(night>.0){
  float star=randSky(floor(s*461.));
  sky+=night*step(.9984,star)*(.49+.16*sin(clock*2.+star*7256.))*smoothstep(.06,.28,s.y);
  float moon=distance(s,vec2(.354,.245));
  sky+=vec3(.82,.849,.769)*night*(1.-smoothstep(.034,.036,moon)+.28*exp(-12.*moon));
 }
 for(int layer=0;layer<3;layer++){
  float i=float(layer);
  vec2 g=bearing*(4.+3.*i)+i*3.5;
  float ridge=.035-.042*i+.118*(skyNoise(g)-.4)+.046*skyNoise(g*3.1)+.016*skyNoise(g*9.)+.008*skyNoise(g*41.);
  vec3 cold=mix(mix(vec3(.316,.442,.484),vec3(.42,.265,.319),dusk),vec3(.034,.077,.162),night);
  sky=mix(sky,mix(horizon,cold,.21+.147*i),.92*(1.-smoothstep(ridge-.003,ridge,s.y)));
 }
 return sky;
}
void main(){
 float z=texture2D(ztex,v).x;
 float d=clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
 float tilt=abs(v.y-.51+.029*(v.x-.5));
 float blur=smoothstep(.192,.658,.46*tilt+.44*min(.8,abs(1.-d/focus)*1.33))*(1.-smoothstep(128.,385.,focus));
 if(approach>.0){
  // A broad plane of focus keeps the brackets legible above the player.
  float focal=.5-.5*lensRise;
  float distanceBlur=smoothstep(.24,1.,abs(1.-d/focus));
  float lens=distanceBlur*mix(1.08,.45,step(focus,d))+.24*smoothstep(.29,.8,abs(v.y-focal))+.26*smoothstep(.18,.48,abs(v.x-.5))*distanceBlur;
  blur=mix(blur,clamp(lens,0.,1.)*(1.-smoothstep(112.,202.,focus)),approach);
 }
 float shade=0.;
 if(focus<200.)for(int j=0;j<6;j++){
  float a=float(j)*1.08;
  vec2 off=vec2(cos(a),sin(a))*pixel*(4.+float(j)*.87);
  float d1=clip.x*clip.y/(clip.y-texture2D(ztex,v+off).r*(clip.y-clip.x));
  float d2=clip.x*clip.y/(clip.y-texture2D(ztex,v-off).r*(clip.y-clip.x));
  float corner=(d-d1+d-d2)/max(.01,d);
  shade+=.043*smoothstep(.0015,.022,corner)*(1.-smoothstep(.051,.152,corner));
 }
 vec3 orig=texture2D(frame,v).rgb,soft=vec3(0.),bloom=vec3(0.);
 for(int i=0;i<12;i++){
  float t=float(i)*2.4;
  vec2 off=vec2(cos(t),sin(t))*pixel*sqrt(float(i)+.2);
  soft+=texture2D(frame,v+off*blur*1.6).rgb;
  vec3 a=texture2D(frame,v+off*3.8).rgb;
  bloom+=max(a-vec3(.77,.69,.52),0.)*smoothstep(.65,.96,a.r);
 }
 vec3 rgb=mix(orig*(1.-shade),soft/12.,blur)+bloom*(.038+.075*night+.028*dusk);
 if(approach>.0&&d>focus+110.)rgb=mix(rgb,morningSky(),approach*smoothstep(focus+110.,focus+184.,d));
 float vig=dot(v-.5,v-.5);
 rgb=(rgb-.41)*1.058+.41;
 rgb+=vec3(-.032,.002,.039)*(1.-smoothstep(.05,.6,rgb.g));
 rgb*=1.-.08*smoothstep(.83,1.,rgb.r)*smoothstep(.67,1.,rgb.g);
 rgb=mix(vec3(dot(rgb,vec3(.24,.61,.15))),rgb,1.045);
 rgb+=vec3(1.,.73,.32)*pow(max(0.,v.y-v.x*.54),4.)*(.135+.16*dusk)*(1.-night);
 if(cityLens>.01){
   vec3 film=rgb;
   float luma=dot(film,vec3(.25,.64,.11));
   film*=1.-.045*(1.-smoothstep(.16,.68,luma));
   film+=vec3(-.022,.011,.032)*(1.-smoothstep(.054,.54,luma));
   film+=vec3(.063,.04,.014)*smoothstep(.3,.91,luma)*(1.-night);
   film-=max(film-.89,0.)*.34;
   float sunSide=.5-.48*cos(angle)+.14*sin(angle);
   vec2 offset=(v-vec2(sunSide,1.16))*vec2(1.29,1.);
   film+=vec3(.99,.76,.43)*max(0.,.64-dot(offset,offset))*(.12+.056*dusk)*(1.-night);
   if(approach>0.){
    vec3 deeper=film*vec3(1.027,.993,.961)+vec3(-.036,-.035,-.013);
    deeper+=vec3(.01,.025,.043)*(1.-smoothstep(.0,.44,luma));
    float high=smoothstep(.68,1.,luma);
    deeper=mix(deeper,film,high*.45+night*.7);
    float edge=smoothstep(.063,.424,vig);
    deeper*=1.-.21*edge;
    film=mix(film,deeper,approach);
   }
   film*=1.-vig*.24;
   rgb=mix(rgb,film,cityLens);
 }
 gl_FragColor=vec4(rgb*(1.-vig*.74),1.);
}`})));
const shadowFeetMat=new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,transparent:true,depthWrite:false});
function rgb(hex){return [(hex>>16&255)/255,(hex>>8&255)/255,(hex&255)/255]}
class Model{
 constructor(){this.v=[];this.n=[];this.u=[];this.c=[];this.ids=[]}
 quad(a,b,c,d,col,mode=0,u=1,v=1,normal=null){
  let n=normal||new T.Vector3().subVectors(new T.Vector3(...b),new T.Vector3(...a)).cross(new T.Vector3().subVectors(new T.Vector3(...c),new T.Vector3(...a))).normalize().toArray();
  const i=this.v.length/3;
  this.v.push(...a,...b,...c,...d);
  this.ids.push(i,i+1,i+2,i,i+2,i+3);
  const tint=rgb(col);
  for(let k=0;k<4;k++){this.n.push(...n);this.c.push(...tint)}
  this.u.push(0,0,mode,u,0,mode,u,v,mode,0,v,mode);
 }
 box(x,y,z,w,h,l,col,mode=0){
  let a=x-w/2,b=x+w/2,e=z-l/2,f=z+l/2,t=y+h;
  this.quad([a,t,f],[b,t,f],[b,t,e],[a,t,e],col,mode);
  if(h==0)return;
  let unit=mode==6||mode==12;
  this.quad([a,y,f],[b,y,f],[b,t,f],[a,t,f],col,mode,unit?1:w*5,unit?1:h*4);
  this.quad([b,y,e],[a,y,e],[a,t,e],[b,t,e],col,mode,unit?1:w*5,unit?1:h*4);
  this.quad([b,y,f],[b,y,e],[b,t,e],[b,t,f],col,mode,unit?1:l*5,unit?1:h*4);
  this.quad([a,y,e],[a,y,f],[a,t,f],[a,t,e],col,mode,unit?1:l*5,unit?1:h*4);
  if(y>0)this.quad([a,y,e],[b,y,e],[b,y,f],[a,y,f],col,mode);
 }
}
const types={},world=new Map();
function model(name,fn){
 const m=new Model();fn(m);
 let g=new T.InstancedBufferGeometry();
 for(let [a,data] of Object.entries({position:m.v,normal:m.n,paint:m.c,detail:m.u}))g.setAttribute(a,new T.Float32BufferAttribute(data,3));
 g.setIndex(m.ids);
 let mesh=new T.Mesh(g,name=='glow'?glowMat:name==='shadowFeet'?shadowFeetMat:mat);mesh.frustumCulled=false;
 scene.add(mesh);types[name]={mesh,g,capacity:0,items:[]};
}
model('shadowFeet',m=>m.quad([-.5,0,0],[.5,0,0],[.5,1,0],[-.5,1,0],0xffffff,22));
model('sprite',m=>m.quad([-.5,0,0],[.5,0,0],[.5,1,0],[-.5,1,0],0xffffff));
model('glow',m=>m.quad([-.5,0,0],[.5,0,0],[.5,1,0],[-.5,1,0],0xffffff));
// Red carries ground contact shading, green is a soft falloff around lanterns.
const groundBake=document.createElement('canvas');
groundBake.width=groundBake.height=2048;
const bake=groundBake.getContext('2d',{alpha:false,willReadFrequently:true});
bake.globalCompositeOperation='lighter';
const stamps=['255,0,0','0,255,0'].map(col=>{
 const stamp=document.createElement('canvas');stamp.width=stamp.height=96;
 const ctx=stamp.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);
 for(const [stop,p] of [[0,1],[.37,.65],[.67,.244],[1,0]])g.addColorStop(stop,'rgba('+col+','+p+')');
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return stamp;
});
function pool(x,z,w,d,power=.76,lit=0){
 const f=groundBake.width/2352;
 bake.globalAlpha=power;
 bake.drawImage(stamps[lit],(x+160-w)*f,(z+468-d)*f,w*2*f,d*2*f);
}
uniforms.baked={value:new T.CanvasTexture(groundBake)};
uniforms.baked.value.generateMipmaps=false;
uniforms.baked.value.minFilter=T.LinearFilter;
let count=0;
function add(name,x,y,z,w=1,h=1,d=1,rot=0,col=0xffffff,tile=-1,route=[0,0,0,0],lod='',rad=0){
 if(tile===60)pool(x,z,w*6.6,w*6.6,.94,1);
 if(tile>=104&&tile<112&&name!=='palaceSpray'||tile>=40&&tile<48)pool(x,z,w*.57,w*.45,.61);
 if(tile>=96&&tile<104)pool(x,z,w*.6,w*.31,.46);
 if(tile===-1&&lod[0]==='@'){
  let side=Math.abs(Math.sin(rot))>.7;
  pool(x,z,side?d*6.7:w*9,side?w*9:d*6.7,.94);
  if(!name.startsWith('gate'))pool(x,z,side?d*6:w*9,side?w*9:d*6,.28,1);
 }
 let cx=Math.floor(x/50),cz=Math.floor(z/50),key=cx+':'+cz;
 let cell=world.get(key);
 if(!cell){cell={x:cx*50+25,z:cz*50+25,items:[],max:115};world.set(key,cell)}
 cell.max=Math.max(cell.max,rad+56);
 cell.items.push({name,lod,rad,x,z,data:[x,y,z,rot,w,h,d,rnd(),...rgb(col),tile,...route]});count++;
}
let dirty=true,walker=null;
function populate(cx,cz,s,phi,tilt){
 for(let o of Object.values(types))o.items.length=0;
 let co=Math.cos(phi),si=Math.sin(phi),sn=Math.sin(tilt),cs=Math.cos(tilt);
 const planeHalf=Math.tan(camera.fov*PI/360);
 const a=camera.aspect*(planeHalf+.02), b=planeHalf*(1+uniforms.lensRise.value)+.021;
 const axial=uniforms.approach.value;
 let far=s>388, detail=s<275;
 for(let cell of world.values()){
  let x=cell.x-cx,z=cell.z-cz,dx=Math.abs(x*co-z*si),dz=x*si+z*co;
  let extent=s-dz*cs;
  if(dx>extent*a+cell.max || Math.abs(dz)*sn>extent*b+cell.max || extent< -cell.max)continue;
  for(let p of cell.items){
   let u=p.x-cx,v=p.z-cz,k=u*si+v*co,ex=s-k*cs,margin=p.rad+16;
   if(Math.abs(u*co-v*si)>ex*a+margin || Math.abs(k*sn)>ex*b+margin+28 || axial>.98&&s<66&&ex>s+225+margin)continue;
   let l=p.lod;
   if(l=='bush'&&(s>205||ex>219)||l=='lane'&&(s>155||ex>167)||l=='near' && (!detail||ex>322) || l=='mid' && (far||ex>530) || l=='close' && s>74)continue;
   let simple=p.name.startsWith('p_')?s>496||ex>562:s>365||ex>365||(s>285||ex>321)&&p.rad<21;
   let name=(l && l.startsWith('@') && simple)?l.slice(1):p.name;
   if(walker&&axial>.01&&s<120){
    if((p.data[11]===60||p.data[11]===61)&&p.data[1]>10&&k>.6&&k<s+3&&
       Math.abs(u*co-v*si)<(k>s*.55?6.25:2.96)&&Math.abs(p.z+90.52)<3.53)continue;
    // Lintels, gongs, lanterns and bands are a single assembly, including their far face.
    if(Math.abs(p.z)<9.27&&Math.abs(p.x-1385)<26.1&&
     Math.abs((1385-cx)*co+cz*si)<24*Math.abs(co)+9*Math.abs(si)+3&&
     (1385-cx)*si-cz*co<cs*s+10&&(1385-cx)*si-cz*co> -8.1){
     if(((cz< -8&&co>.02)||(cz>8&&co<-.02))&&(name==='portalLining2'||name==='danfengDoors'||name==='cube'&&Math.abs(p.z)<7.16&&Math.abs(p.x-1385)<23.8&&p.data[4]<9&&p.data[1]<9.3)){
      const cut=p.data.slice();cut[15]=-2;types[name].items.push(cut);continue
     }
     if(p.data[11]===61||p.data[11]===60&&p.data[1]>10)continue;
     if(name==='imperialGate2'||name==='cube'&&p.data[1]>9.18&&p.data[4]>31||name==='danfengFrieze'){
      const cut=p.data.slice();cut[15]=-2;types[name].items.push(cut);continue
     }
    }
    // Selecting a lower angle on the terrace must not send the camera through a solid hall.
    // Turn under the eaves without dropping the far end of the colonnade.
    const crossingEave=cz< -87.7&&co<.312;
    const intoHall=cz> -96&&cz< -48&&Math.abs(cx-1385)<60&&(crossingEave||co<0&&cz+s*cs*co< -89);
    if(intoHall){
     const atWall=crossingEave?0:(cz+90)/Math.max(.001,-co),crossX=cx+atWall*si;
     if(Math.abs(crossX-1385)<44&&p.z<=-85.7&&p.z>=-127&&Math.abs(p.x-1385)<46&&
      (name==='p_dawnCourt'||p.data[11]===160||p.data[1]>10.29&&p.data[11]!==-3&&p.data[5]>1.18)){
       const cut=p.data.slice();cut[15]=crossingEave?-3:-2;types[name].items.push(cut);continue
     }
    }
   }
   if(walker&&(s<=53||axial>.1&&s<120)){
    // Do not punch a round hole through a canopy. Hide the whole obstructing crown,
    // including its separate sprays, but keep its ground cover and projected shadow.
    if(name==='palaceTree'||name==='palaceSpray'){
     const tree=p.parentTree||p.data;
     const tx=tree[0]-cx,tz=tree[2]-cz,a=tx*si+tz*co,h=tree[5];
     const lateral=Math.abs(tx*co-tz*si);
     if(a>-.27&&a<s*cs+1.1&&lateral<h*.53+1.65&&tree[1]+h*1.06>walker.y+a*Math.tan(tilt)-.68){
      let cut=p.data.slice();cut[15]=-1;types[name].items.push(cut);continue
     }
    }else if(p.parentHall&&(k>-3.2||p.parentHall.name==='p_dawnCourt')){
     const owner=p.parentHall,bounds=owner.bounds;
     const a=owner.x-cx,b=owner.z-cz;
     const dep=a*si+b*co,off=Math.abs(a*co-b*si);
     const r=owner.data[3]-phi;
     if(dep>0&&off<bounds.a*Math.abs(Math.cos(r))+bounds.b*Math.abs(Math.sin(r))+3){
      let cut=p.data.slice();cut[15]=-1;types[name].items.push(cut);continue
     }
    }else if(k>0&&Math.abs(u*co-v*si)<3.59&&/^(?:envoyTent|trellis|silkTree|returnScreen[0-2]|screen|case|banner|standard|palaceTorch|awning|parasol)$/.test(name)){
     const projected=k*Math.tan(tilt)+walker.y;
     const limit=({envoyTent:5,trellis:4.5,silkTree:10.5,screen:3.75,case:3.2,banner:6.8,standard:7.5,palaceTorch:5.6,awning:3.5,parasol:4.25})[name]||3.75;
     if(projected+.62<limit*p.data[5]+p.data[1]&&Math.abs(u*co-v*si)<(name.startsWith('returnScreen')||name==='envoyTent'?3.33:1.96)){
      const cut=p.data.slice();cut[15]=-2;types[name].items.push(cut);continue
     }
    }
   }
   // Hide only the overhead part of the intervening gate. Keep pillars at street level.
   if(walker&&p.data[1]>3.95&&(k> -7||axial>.1&&Math.abs(p.z)<9.64)&&s<=(axial>.1?120:53)){
    const gx=cz<126?1385:972,gz=cz<126?0:cz<470?302:643;
    const w=gz===0?1.45:1.13;
    const dz=gz-cz,dx=gx-cx,along=dx*si+dz*co;
    if(Math.abs(p.z-gz)<6.25*w&&Math.abs(p.x-gx)<17*w&&
       Math.abs(dx*co-dz*si)<(16.7*Math.abs(co)+6*Math.abs(si))*w+3&&
       along<cs*s+7*w&&along> -4.6*w){
     const cut=p.data.slice();
     // A negative phase doubles as a cutaway marker only for solid geometry.
     if(cut[11]===-1){cut[15]=gz===0?-2:-1;types[name].items.push(cut);continue}
     if(cut[11]===60||cut[11]===61)continue
    }
   }
   if(walker&&l.startsWith('@')&&k>0&&ex>0){
    let data=p.data,r=data[3]-phi,c=Math.abs(Math.cos(r)),ss=Math.abs(Math.sin(r));
    const hall=halls[name.slice(2)],W=data[4]*(hall?hall[0]*3.53:10),D=data[6]*(hall?hall[1]*3.53:7);
    let height=data[1]+(hall?hall[2]*5+3:7)*data[5];
    if(Math.abs(u*co-v*si)<(W*c+D*ss)*.56+2 && (k-(W*ss+D*c)*.62)*Math.tan(tilt)<height-walker.y+2.8){
     let cut=data.slice();cut[15]=-1;types[name].items.push(cut);continue
    }
   }
   types[name].items.push(p.data);
  }
 }
 if(inPalace(cx,cz)&&s<160){
  const candidates=[];
  const lightAt=(p,y,w)=>{
   let d=(cx-p[0])**2+(cz-p[2])**2;
   if(d<2304)candidates.push([d,p[0],y,p[2],w])
  };
  for(let p of types.sprite.items)if(p[11]===60&&p[15]>=0)lightAt(p,p[1]+p[5]*.48,1.15);
  for(let p of types.palaceTorch.items)lightAt(p,p[1]+3.8,1.43);
  for(let p of types.stoneLamp.items)lightAt(p,p[1]+1.8,.89);
  if(types.lwBeacon)for(let p of types.lwBeacon.items)lightAt(p,p[1]+p[5],1.31);
  candidates.sort((a,b)=>a[0]-b[0]);
  for(let i=0;i<lampPositions.length;i++){
   const a=candidates[i];
   if(a)lampPositions[i].set(a[1],a[2],a[3],a[4]*clamp(1-a[0]/1550,0,1));
   else lampPositions[i].w=0
  }
 }else for(let p of lampPositions)p.w=0;
 if(walker){
  let {x,y,z,left,moving}=walker;
  uniforms.traveller.value.set(x,y+1.25,z);
  types.sprite.items.push([x,y,z,0,2.12,2.65,1,.71,1,1,1,172,left?-1:1,0,+moving,0])
 }else uniforms.traveller.value.y=-100;
 if(s<106&&((cx>670&&cx<1280&&cz>=0&&cz<690)||(cx>1180&&cx<1600&&cz<0))){
  for(const p of types.sprite.items){
   const a=p[11];
   if(a<40||a>=64&&a<96||a>=172)types.shadowFeet.items.push(p)
  }
 }
 for(let o of Object.values(types)){
  let n=o.items.length;
  o.mesh.visible=!!n;if(!n)continue;
  if(n>o.capacity){
   o.capacity=Math.max(Math.ceil(n*1.5),32);
   if(o.buffer)o.g.dispose();
   o.buffer=new T.InstancedInterleavedBuffer(new Float32Array(o.capacity*16),16).setUsage(T.DynamicDrawUsage);
   ['pose','stretch','pigment','route'].forEach((key,i)=>o.g.setAttribute(key,new T.InterleavedBufferAttribute(o.buffer,4,i*4)));
  }
  for(let i=0;i<n;i++)o.buffer.array.set(o.items[i],i*16);
  o.g.instanceCount=n;o.buffer.clearUpdateRanges();o.buffer.addUpdateRange(0,n*16);o.buffer.needsUpdate=true;
 }
}
function resize(){
 let scale=Math.min(devicePixelRatio,1500/innerWidth,1020/innerHeight);
 let w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale);
 renderer.setSize(w,h,false);color.setSize(w,h);
 uniforms.pixel.value.set(1/w,1/h);camera.aspect=w/h;dirty=true;
}
resize();window.addEventListener('resize',resize);
let shadowTime=-1,mirrorTime=-1;
canvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault();
 const label=document.querySelector('#loading');
 label.textContent='正在恢复画面…';label.hidden=false;label.style.display='grid'
});
canvas.addEventListener('webglcontextrestored',()=>{shadowTime=-1;dirty=true});
function draw(t,view){
 let {x,z,s,phi,tilt,y,dusk,night}=view;
 let U=uniforms;
 U.cityLens.value=inPalace(x,z)?clamp((225-s)/95,0,1):0;
 U.clock.value=t;U.dusk.value=dusk;U.night.value=night;U.angle.value=phi;U.span.value=s;
 if(dirty){
  const ease=q=>{q=clamp(q,0,1);return q*q*(3-2*q)};
  const vicinity=ease((138-Math.abs(x-1385))/24)*ease((z+156)/35)*ease((68-z)/30)*ease((244-s)/108);
  const stride=walker?vicinity*ease((.72-tilt)/.29):0;
  const aim=Math.max(0,Math.cos(phi));
  const rise=stride*(.24+.194*aim);
  U.approach.value=vicinity; U.lensRise.value=rise;
  tilt-=stride*(.034+.069*aim);
  if(walker&&typeof longweiTilt==='function')tilt=longweiTilt(x,z,y,phi,s,tilt);
  camera.fov=36+stride*(6+10*aim);
  camera.position.set(x+s*Math.cos(tilt)*Math.sin(phi),y+s*Math.sin(tilt),z+s*Math.cos(tilt)*Math.cos(phi));
  camera.near=Math.max(.25,s*.03);camera.far=s*3+200;
  camera.lookAt(x,y,z);camera.updateProjectionMatrix();
  U.skyView.value.set(tilt,Math.tan(camera.fov*PI/360),camera.aspect);
  if(rise>0){camera.projectionMatrix.elements[9]=rise;camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()}
  U.focus.value=s;U.clip.value.set(camera.near,camera.far);
  populate(x,z,s,phi,tilt);
 }
 U.sunDir.value.set(-.82+dusk*.094,1.13-dusk*.61,.43-dusk*.74).normalize();
 if(s<=280 && (dirty||t-shadowTime>.12)){
  let width=Math.min(255,Math.max(38+U.approach.value*16,s*.53*Math.max(1.45,camera.aspect)));
  sun.left=sun.bottom=-width;sun.right=sun.top=width;sun.updateProjectionMatrix();
  let dir=U.sunDir.value.set(-.82+dusk*.094,1.13-dusk*.61,.43-dusk*.74).normalize();
  sun.position.set(x,0,z).addScaledVector(dir,335);sun.lookAt(x,0,z);sun.updateMatrixWorld();
  U.light.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
  U.casting.value=1;U.shadows.value=null;
  const glow=types.glow.mesh, visible=glow.visible;glow.visible=false;
  renderer.setRenderTarget(depth);renderer.render(scene,sun);glow.visible=visible;
  U.casting.value=0;U.shadows.value=depth.depthTexture;shadowTime=t;
 }
 if(s<185&&types.water.mesh.visible&&(dirty||t-mirrorTime>.145)){
  mirror.copy(camera);mirror.position.y=.236-camera.position.y;
  mirror.up.set(0,-1,0);mirror.lookAt(x,.236-y,z);mirror.updateMatrixWorld();
  U.mirrorPV.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
  U.reflecting.value=1;U.mirrorMap.value=null;
  renderer.setClearColor(night?0x12233b:dusk?0xcf8154:0x60abb5);
  renderer.setRenderTarget(reflection);renderer.render(scene,mirror);
  renderer.setClearColor(0xeac394);
  U.mirrorMap.value=reflection.texture;U.reflecting.value=0;mirrorTime=t
 }
 dirty=false;
 renderer.setClearColor(night?0x213155:dusk?0xffaf77:0xcdd6cb);
 renderer.setRenderTarget(color);renderer.render(scene,camera);
 renderer.setRenderTarget(null);renderer.render(postScene,ortho);
}
