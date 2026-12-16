import{V as j,a as Ht,C as bt,S as Ft,D as re,N as yo,A as ds,b as Qs,O as wo,H as ks,U as bo,P as Js,M as wt,W as Ts,L as Pe,R as As,c as xo,B as Xt,d as H,I as to,e as Mo,f as eo,G as yt,g as ko,h as Ss,i as so,j as oo,k as De,l as To,m as St,n as Wt,T as Pt,o as Dt,p as qe,q as Ao,F as he,r as So,s as Co,t as zo,u as Po}from"./three-DmTlWBlX.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const ke=[{id:"manta",name:"Reef Manta Ray",latin:"Mobula alfredi",radius:15,note:"Wingspan up to five metres. It circles where the reef meets open water."},{id:"turtle",name:"Green Sea Turtle",latin:"Chelonia mydas",radius:11,note:"A grazing resident of the shallows. It surfaces for air between mouthfuls of seagrass."},{id:"shark",name:"Grey Reef Shark",latin:"Carcharhinus amblyrhynchos",radius:14,note:"Patrols the drop-off. Curious, quick, and gone before most divers look twice."},{id:"whale",name:"Humpback Whale",latin:"Megaptera novaeangliae",radius:26,note:"Its song carries for miles. In the sunlit layer it passes like a slow island."},{id:"jelly",name:"Moon Jelly",latin:"Aurelia aurita",radius:6.5,note:"A drifting lamp of the twilight zone. It pulses without hurry and glows when near."},{id:"staghorn",name:"Staghorn Coral",latin:"Acropora cervicornis",radius:4.5,note:"Fast-growing branching coral. Dense thickets shelter small fish across the shelf."},{id:"seafan",name:"Gorgonian Sea Fan",latin:"Gorgonia ventalina",radius:4.5,note:"A living lattice that turns into the current to filter food from the water."},{id:"kelp",name:"Giant Kelp",latin:"Macrocystis pyrifera",radius:5,note:"Forests of kelp rise toward the light, swaying with every swell."},{id:"anthias",name:"Anthias School",latin:"Pseudanthias squamipinnis",radius:8,note:"Orange clouds of small fish that hover around coral heads and snap back when startled."},{id:"sardines",name:"Sardine School",latin:"Sardinops sagax",radius:9,note:"Hundreds move as one silver body, flashing when they turn."},{id:"tang",name:"Yellow Tang",latin:"Zebrasoma flavescens",radius:5,note:"A bright disc of yellow that grazes algae from the coral gardens."},{id:"parrotfish",name:"Parrotfish",latin:"Scarus ghobban",radius:5.5,note:"Its beak scrapes algae from coral, and the sand it leaves behind builds beaches."},{id:"sponge",name:"Tube Sponge",latin:"Aplysina archeri",radius:4.5,note:"Long hollow tubes filter the current. Warm water and the right light wake their colours."}],Te=[{id:"colonnade",name:"Sunken Colonnade",radius:22,note:"A ring of columns from a harbour that drowned. Algae keeps the stone alive."},{id:"vents",name:"Thermal Vent Field",radius:22,note:"Mineral chimneys breathe warm smoke into the cold. Life here runs on chemistry, not sunlight."},{id:"whalefall",name:"Whale Fall",radius:20,note:"A whale that sank to the seabed and became a feast for a whole ecosystem."},{id:"shrine",name:"Geode Shrine",radius:20,note:"A split boulder around a crystal heart. Something amber waits inside."}],Se=new Map(ke.map(n=>[n.id,n])),ps=new Map(Te.map(n=>[n.id,n]));function Do(n){const t=Se.get(n);if(t)return{kind:"species",name:t.name,note:t.note,latin:t.latin};const e=ps.get(n);return e?{kind:"landmark",name:e.name,note:e.note}:null}const Ro=ke.length+Te.length,$=Math.PI*2;function V(n,t,e){return n<t?t:n>e?e:n}function Lo(n){return n<0?0:n>1?1:n}function Zt(n,t,e){return n+(t-n)*e}function ft(n,t,e){if(n===t)return e<n?0:1;const s=Lo((e-n)/(t-n));return s*s*(3-2*s)}function dt(n,t,e,s){return Zt(n,t,1-Math.exp(-e*s))}function Io(n,t){let e=(t-n)%$;return e>Math.PI&&(e-=$),e<-Math.PI&&(e+=$),e}function Eo(n,t,e,s){return n+Io(n,t)*(1-Math.exp(-7.5*s))}function Fo(n){return n>=1e3?`${(n/1e3).toFixed(2)} km`:`${n.toFixed(0)} m`}function Cs(n){return n<100?n.toFixed(1):n.toFixed(0)}const Q=n=>{const t=document.getElementById(n);if(!t)throw new Error(`Missing #${n}`);return t};class No{cb;save;compassStrip;compassDeg;compassWindow;depthNum;depthZone;zoneLabel;depthTicks;depthRail;markerPool=[];scanLayer;noticeStack;intro;logPanel;pausePanel;logBody;logStats;logCount;lastZone="";lastTickDepth=-999;lastHeadingTxt="";lastDepthTxt="";resetArmed=!1;resetTimer=0;introTitleTimer=0;introDismissed=!1;proj=new j;constructor(t,e){this.save=t,this.cb=e,this.compassStrip=Q("compass-strip"),this.compassDeg=Q("compass-deg"),this.compassWindow=document.querySelector(".compass-window"),this.depthNum=Q("depth-num"),this.depthZone=Q("depth-zone"),this.zoneLabel=Q("zone-label"),this.depthTicks=Q("depth-ticks"),this.depthRail=document.querySelector(".depth-rail"),this.scanLayer=Q("scan-layer"),this.noticeStack=Q("notice-stack"),this.intro=Q("intro"),this.logPanel=Q("log-panel"),this.pausePanel=Q("pause-panel"),this.logBody=Q("log-body"),this.logStats=Q("log-stats"),this.logCount=Q("log-count"),this.buildCompass();for(let s=0;s<5;s++){const o=document.createElement("div");o.className="marker",o.style.opacity="0";const a=document.createElement("i"),r=document.createElement("span"),i=document.createElement("b");o.append(a,r,i),this.scanLayer.appendChild(o),this.markerPool.push(o)}this.bind(),this.setTier("auto"),this.setMuted(t.muted),this.refreshLog(),this.introTitleTimer=window.setTimeout(()=>{this.introDismissed||this.intro.classList.add("is-title-gone")},4800)}bind(){Q("btn-log").addEventListener("click",()=>{this.click(),this.cb.onOpenLog()}),Q("btn-pause").addEventListener("click",()=>{this.click(),this.cb.onPauseButton()}),Q("log-close").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),Q("log-resume").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),Q("pause-close").addEventListener("click",()=>{this.click(),this.cb.onResume()}),Q("pause-resume").addEventListener("click",()=>{this.click(),this.cb.onResume()}),Q("pause-log").addEventListener("click",()=>{this.click(),this.cb.onPauseLog()}),Q("pause-return").addEventListener("click",()=>{this.click(),this.cb.onReturnToReef()}),Q("reset-log").addEventListener("click",()=>{this.click(),this.resetArmed?(this.resetArmed=!1,window.clearTimeout(this.resetTimer),Q("reset-log").textContent="Clear Field Log",this.cb.onReset()):(this.resetArmed=!0,Q("reset-log").textContent="Press again to clear the log",window.clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,Q("reset-log").textContent="Clear Field Log"},3200))}),document.querySelectorAll("[data-tier]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetTier(t.dataset.tier)})}),document.querySelectorAll("[data-sound]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetMuted(t.dataset.sound==="off")})}),document.querySelectorAll("[data-touch]").forEach(t=>{const e=t.dataset.touch,s=a=>{a.preventDefault(),t.classList.add("is-held"),this.cb.onTouch(e,!0)},o=a=>{a.preventDefault(),t.classList.remove("is-held"),this.cb.onTouch(e,!1)};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("pointerleave",o)})}click(){}buildCompass(){const t=document.createDocumentFragment(),e={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-180;s<=540;s+=15){const o=(s%360+360)%360,a=document.createElement("span");a.className="ctick";const r=o%45===0;r&&a.classList.add("is-major");let i="";r?i=e[o]??"":o%30===0&&(i=String(o)),a.textContent=i,a.style.left=`${(s+180)/15*40+20}px`,t.appendChild(a)}this.compassStrip.appendChild(t)}showPlaying(){document.body.classList.add("is-playing"),Q("hud").setAttribute("aria-hidden","false")}dismissIntro(){this.introDismissed||(this.introDismissed=!0,window.clearTimeout(this.introTitleTimer),this.intro.classList.add("is-done"),document.body.classList.add("is-exploring"),window.setTimeout(()=>{this.intro.style.display="none"},1600))}setPrompt(t){const e=Q("prompt-text");e&&(e.textContent=t)}pushNotice(t,e,s){for(;this.noticeStack.children.length>=3;)this.noticeStack.firstElementChild?.remove();const o=document.createElement("div");o.className="notice",o.dataset.kind=t;const a=document.createElement("span");a.className="notice-sigil",a.textContent=t==="relic"?"◆":t==="landmark"?"◇":"✦";const r=document.createElement("div");r.className="notice-copy";const i=document.createElement("span");i.className="notice-title",i.textContent=e;const l=document.createElement("span");l.className="notice-sub",l.textContent=s,r.append(i,l),o.append(a,r),this.noticeStack.appendChild(o),window.setTimeout(()=>{o.classList.add("is-out"),window.setTimeout(()=>o.remove(),700)},4600)}update(t){const e=(t.heading%360+360)%360,s=this.compassWindow.clientWidth||330,o=(e+180)/15*40+20;this.compassStrip.style.transform=`translate3d(${(-(o-s/2)).toFixed(1)}px, 0, 0)`;const a=`${String(Math.round(e)%360).padStart(3,"0")}°`;a!==this.lastHeadingTxt&&(this.lastHeadingTxt=a,this.compassDeg.textContent=a);const r=Cs(t.depth);r!==this.lastDepthTxt&&(this.lastDepthTxt=r,this.depthNum.textContent=r),t.zoneName!==this.lastZone&&(this.lastZone=t.zoneName,this.zoneLabel.textContent=t.zoneName.toUpperCase(),this.depthZone.textContent=t.zoneName.toUpperCase()),Math.abs(t.depth-this.lastTickDepth)>.45&&(this.lastTickDepth=t.depth,this.renderDepthTicks(t.depth));const i=t.scanActive&&t.scanMarkers.length>0,l=t.scanActive?Math.min(1,t.scanProgress/.08)*Math.min(1,(1-t.scanProgress)/.18):0;for(let c=0;c<this.markerPool.length;c++){const u=this.markerPool[c],v=t.scanMarkers[c];if(!i||!v){u.style.opacity!=="0"&&(u.style.opacity="0");continue}this.proj.set(v.x,v.y,v.z).project(t.camera);const h=this.proj.z>1||this.proj.z<-1,d=(this.proj.x*.5+.5)*window.innerWidth,p=(-this.proj.y*.5+.5)*window.innerHeight;if(!(!h&&d>30&&d<window.innerWidth-90&&p>46&&p<window.innerHeight-70)){u.style.opacity="0";continue}u.dataset.kind=v.kind,u.style.left=`${d.toFixed(1)}px`,u.style.top=`${p.toFixed(1)}px`,u.style.opacity=l.toFixed(3);const f=u.children[1],g=u.children[2],w=`${v.name.toUpperCase()}`;f.textContent!==w&&(f.textContent=w);const y=`${Math.round(v.dist)}m`;g.textContent!==y&&(g.textContent=y)}}renderDepthTicks(t){const e=this.depthRail.clientHeight||190,s=Math.round(t/10)*10,o=e/64;let a="";for(let r=-3;r<=3;r++){const i=s+r*10,l=e/2+(i-t)*o;if(l<6||l>e-6)continue;const c=Math.round(i/10)%2===0;a+=`<span class="depth-tick${c?" is-ten":""}" style="top:${l.toFixed(1)}px">${i}</span>`}this.depthTicks.innerHTML=a}setLogOpen(t){this.logPanel.hidden=!t,t&&(this.refreshLog(),this.logPanel.querySelector(".panel-card")?.focus?.())}setPaused(t){this.pausePanel.hidden=!t}isPauseOpen(){return!this.pausePanel.hidden}isLogOpen(){return!this.logPanel.hidden}setTier(t){document.querySelectorAll("[data-tier]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.tier===t))})}setMuted(t){document.querySelectorAll("[data-sound]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.sound==="off"===t))})}refreshLog(){const t=this.save,e=ke.filter(m=>t.catalog.includes(m.id)).length,s=Te.filter(m=>t.catalog.includes(m.id)).length;this.logCount.textContent=`${String(e+s).padStart(2,"0")}/${Ro}`,this.logStats.innerHTML="";const o=[["Deepest point",`${Cs(t.deepest)} m`,!1],["Furthest glide",Fo(t.bestDistance),!1],["Relics recovered",String(t.relics.length),t.relics.length>0]];for(const[m,f,g]of o){const w=document.createElement("div");w.className=`stat${g?" is-accent":""}`;const y=document.createElement("b");y.textContent=f;const b=document.createElement("span");b.textContent=m.toUpperCase(),w.append(y,b),this.logStats.appendChild(w)}this.logBody.innerHTML="";const a=(m,f)=>{const g=document.createElement("div");g.className="log-section";const w=document.createElement("h3");w.textContent=m;const y=document.createElement("span");y.textContent=f,w.appendChild(y);const b=document.createElement("div");return b.className="log-grid",g.append(w,b),this.logBody.appendChild(g),b},r=a("Species",`${e} / ${ke.length} logged`);for(const m of ke){const f=t.catalog.includes(m.id),g=document.createElement("div");g.className=`log-entry${f?"":" is-locked"}`;const w=document.createElement("span");w.className="log-entry-dot";const y=document.createElement("div");y.className="log-entry-copy";const b=document.createElement("span");if(b.className="log-entry-name",b.textContent=f?m.name:"· · ·",y.appendChild(b),f){const M=document.createElement("span");M.className="log-entry-latin",M.textContent=m.latin;const A=document.createElement("span");A.className="log-entry-note",A.textContent=m.note,y.append(M,A)}else{const M=document.createElement("span");M.className="log-entry-note",M.textContent="Not yet seen. Swim close or pulse scan nearby life.",y.appendChild(M)}g.append(w,y),r.appendChild(g)}const i=a("Landmarks",`${s} / ${Te.length} documented`);for(const m of Te){const f=t.catalog.includes(m.id),g=document.createElement("div");g.className=`log-entry${f?"":" is-locked"}`;const w=document.createElement("span");w.className="log-entry-dot";const y=document.createElement("div");y.className="log-entry-copy";const b=document.createElement("span");b.className="log-entry-name",b.textContent=f?m.name:"· · ·";const M=document.createElement("span");M.className="log-entry-note",M.textContent=f?m.note:"A structure waits somewhere in the deep. Pulse scan wide and follow the amber light.",y.append(b,M),g.append(w,y),i.appendChild(g)}const l=a("Amber relics",`${t.relics.length} recovered`),c=document.createElement("div");c.className="log-entry";const u=document.createElement("span");u.className="log-entry-dot";const v=document.createElement("div");v.className="log-entry-copy";const h=document.createElement("span");h.className="log-entry-name",h.textContent=t.relics.length>0?`${t.relics.length} relic${t.relics.length===1?"":"s"} in your hold`:"None recovered yet";const d=document.createElement("span");d.className="log-entry-note",d.textContent="Amber relics float in shrine hearts, among ruins and beside the fall. Swim through their glow to collect them.",v.append(h,d),c.append(u,v),l.appendChild(c);const p=Q("log-note");p&&(p.textContent=`Seed ${t.seed} · saved in this browser · ${t.dives} dive${t.dives===1?"":"s"}`)}showFatal(t,e,s,o){const a=Q("fatal");a.hidden=!1,a.innerHTML="";const r=document.createElement("h2");r.textContent=t;const i=document.createElement("p");if(i.textContent=e,a.append(r,i),s&&o){const l=document.createElement("button");l.type="button",l.textContent=s,l.addEventListener("click",o),a.appendChild(l)}}dispose(){window.clearTimeout(this.introTitleTimer),window.clearTimeout(this.resetTimer)}}const Bo=new j(.3,.86,.42).normalize();function Go(){return{uTime:{value:0},uCamPos:{value:new j},uSunDir:{value:Bo.clone()},uSunColor:{value:new bt(1,.8,.56).multiplyScalar(3.6)},uWaterDeep:{value:new bt(6e-4,.0022,.0062)},uWaterShallow:{value:new bt(.01,.088,.15)},uAbsorb:{value:new j(.028,.011,.0052)},uFogDensity:{value:.014},uDivePos:{value:new j},uDiveDir:{value:new j(0,0,1)},uDiveColor:{value:new bt(0,0,0)},uDiveCone:{value:new Ht(.7,.9)},uDiveRange:{value:44},uPointScale:{value:1}}}const ee=`
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uWaterDeep;
uniform vec3 uWaterShallow;
uniform vec3 uAbsorb;
uniform float uFogDensity;
uniform vec3 uDivePos;
uniform vec3 uDiveDir;
uniform vec3 uDiveColor;
uniform vec2 uDiveCone;
uniform float uDiveRange;
uniform float uPointScale;

float sat(float v) { return clamp(v, 0.0, 1.0); }

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm3(vec2 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(17.3, 9.1);
    a *= 0.5;
  }
  return s / 0.875;
}

vec3 sunTransmit(float y) {
  float d = max(0.0, -y);
  return exp(-uAbsorb * d);
}

// Water body colour seen along dir at world height y: blue-teal light near the
// surface, navy in the deep, a sun halo toward the sun, darker looking down.
vec3 waterColor(vec3 dir, float y) {
  vec3 st = sunTransmit(y);
  float up = sat(dir.y * 0.5 + 0.5);
  float depthK = mix(1.0, 0.46, smoothstep(60.0, 520.0, max(0.0, -y)));
  float upK = (0.15 + 0.85 * pow(up, 1.35)) * (0.72 + 0.28 * up);
  vec3 c = uWaterDeep * (0.55 + 0.75 * up) + uWaterShallow * st * upK;
  // Faint cold scatter in the deep keeps distant relief readable as silhouettes.
  c += vec3(0.003, 0.008, 0.018) * smoothstep(60.0, 260.0, max(0.0, -y));
  float s = pow(sat(dot(normalize(dir), normalize(uSunDir))), 6.0);
  c += uSunColor * uWaterShallow * st * s * 0.6;
  return c * depthK;
}

// Blue-green ambience: brighter from above, darker from below, fades with depth.
// Below the sunlit zone a faint cold scatter term keeps shapes legible.
vec3 waterAmbient(vec3 N, vec3 sunT) {
  vec3 top = uWaterShallow * sunT * 1.9 + uWaterDeep * 5.5 + vec3(0.003, 0.010, 0.018) * sunT;
  vec3 bot = uWaterDeep * 3.2 + top * 0.24 + vec3(0.001, 0.003, 0.006);
  float deepF = smoothstep(0.36, 0.05, sunT.g);
  float up = N.y * 0.5 + 0.5;
  vec3 c = mix(bot, top, up) + vec3(0.05, 0.108, 0.192) * deepF * (0.3 + 0.7 * up);
  return c * 0.5;
}

float fogDensityAt(float y) {
  // Murk peaks through the drop-off and clears a little in the still, cold
  // abyss so the deep zone stays readable to a distance.
  float d = max(0.0, -y);
  return uFogDensity * (1.0 + 0.45 * smoothstep(10.0, 90.0, d) - 0.38 * smoothstep(120.0, 420.0, d));
}

float fogFactor(vec3 wp) {
  float dist = length(wp - uCamPos);
  return 1.0 - exp(-dist * fogDensityAt((uCamPos.y + wp.y) * 0.5));
}

vec3 applyFog(vec3 col, vec3 wp) {
  vec3 d = wp - uCamPos;
  float dist = max(length(d), 1e-4);
  float f = fogFactor(wp);
  return mix(col, waterColor(d / dist, mix(uCamPos.y, wp.y, 0.5)), sat(f));
}

// Dave Hoskins style tiled caustic web, 4 iterations.
float caustic(vec2 uv, float t) {
  const float TAU = 6.28318530718;
  vec2 p = mod(uv * TAU, TAU) - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.0052;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.2 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0;
  c = clamp(abs(1.17 - pow(c, 1.4)), 0.0, 1.0);
  return pow(c, 14.0);
}

// The diver's dive light: returns diffuse, writes specular through specOut.
vec3 diveLighting(vec3 wp, vec3 N, vec3 V, float shininess, out vec3 specOut) {
  vec3 L = uDivePos - wp;
  float d = length(L);
  L /= max(d, 1e-4);
  float cone = smoothstep(uDiveCone.x, uDiveCone.y, dot(-L, normalize(uDiveDir)));
  float att = cone * smoothstep(uDiveRange, uDiveRange * 0.28, d) / (1.0 + d * d * 0.16);
  float nl = max(dot(N, L), 0.0);
  vec3 H = normalize(L + V);
  specOut = uDiveColor * att * pow(max(dot(N, H), 0.0), shininess);
  return uDiveColor * att * (0.16 + 0.84 * nl);
}
`,Wo=`
attribute float aBiome;
attribute float aAO;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vBiome;
varying float vAO;
void main() {
  vWorld = position;
  vNormal = normal;
  vBiome = aBiome;
  vAO = aAO;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`,_o=`
${ee}
uniform float uCausticStrength;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vBiome;
varying float vAO;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorld);
  vec2 xz = vWorld.xz;
  float depth = -vWorld.y;
  float slope = 1.0 - N.y;

  float n1 = fbm3(xz * 0.12);
  float n2 = fbm3(xz * 0.85 + vec2(4.1, 7.7));

  // Sand ripples: two crossing wave trains warped by noise (flat sediment only).
  float flatness = 1.0 - smoothstep(0.06, 0.26, slope);
  // Low warp only: directional ripple trains stay readable across metres of sand.
  float warp = n1 * 2.6 + fbm3(xz * 0.31 + 5.0) * 1.1;
  float ph1 = dot(xz, vec2(5.6, 2.4)) + warp;
  float ph2 = dot(xz, vec2(-2.0, 4.2)) * 0.62 + warp * 0.8 + 1.3;
  float ripple = sin(ph1) * 0.74 + sin(ph2) * 0.26;
  vec2 rippleGrad = cos(ph1) * vec2(5.6, 2.4) * 0.74 + cos(ph2) * vec2(-2.0, 4.2) * 0.62 * 0.26;
  float ripAmp = flatness * (1.0 - 0.6 * smoothstep(40.0, 140.0, depth));
  N = normalize(N + vec3(rippleGrad.x, 0.0, rippleGrad.y) * 0.075 * ripAmp);

  // Sand: weathered warm reef sand grading to cool silt with depth.
  vec3 sandShallow = vec3(0.37, 0.32, 0.23);
  vec3 sandMid = vec3(0.25, 0.245, 0.21);
  vec3 sandDeep = vec3(0.10, 0.118, 0.145);
  vec3 sand = mix(sandShallow, sandMid, smoothstep(18.0, 85.0, depth));
  sand = mix(sand, sandDeep, smoothstep(85.0, 260.0, depth));
  sand *= 0.80 + 0.34 * n1;
  sand *= 0.84 + 0.36 * (ripple * 0.5 + 0.5) * ripAmp;
  float mottle = fbm3(xz * 0.045 + vec2(11.0, 3.0));
  float patchy = fbm3(xz * 0.21 + vec2(1.7, 8.2));
  sand *= 0.82 + 0.30 * mottle;
  sand = mix(sand, sand * vec3(0.80, 0.86, 0.84), smoothstep(0.52, 0.78, patchy) * 0.5);
  float grain = vnoise(xz * 23.0) * 0.6 + vnoise(xz * 9.0 + 3.0) * 0.4;
  sand *= 0.93 + 0.12 * grain;

  // Rock: strata + warped noise sheared by height so cliffs never streak vertically.
  vec2 rp = xz + vec2(vWorld.y * 0.85, -vWorld.y * 0.62);
  float rN1 = fbm3(rp * 0.42);
  float rN2 = fbm3(rp * 1.25 + vec2(3.7, 1.9));
  float strata = sin(vWorld.y * 0.95 + rN1 * 10.0 + xz.x * 0.05 + xz.y * 0.03);
  float strata2 = sin(vWorld.y * 2.6 + rN2 * 6.0);
  vec3 rock = mix(vec3(0.215, 0.195, 0.165), vec3(0.095, 0.092, 0.098), smoothstep(-0.3, 0.9, strata));
  rock *= 0.84 + 0.30 * rN2;
  // Crevice seams + weathering break the large mottles into stone-like relief.
  float seam = pow(1.0 - abs(rN2 * 2.0 - 1.0), 3.0);
  float seamF = pow(1.0 - abs(vnoise(rp * 5.1) * 2.0 - 1.0), 3.0);
  rock *= 1.0 - 0.40 * seam - 0.24 * seamF;
  rock *= 0.86 + 0.30 * smoothstep(0.3, 0.75, rN2);
  rock += vec3(0.035, 0.028, 0.02) * smoothstep(0.55, 0.95, strata2);
  rock = mix(rock, rock * vec3(0.62, 0.74, 0.64), smoothstep(0.45, 0.8, fbm3(rp * 0.9 + 7.0)) * 0.55);
  vec3 crust = mix(vec3(0.12, 0.10, 0.085), vec3(0.42, 0.20, 0.085), smoothstep(0.4, 0.82, rN2));
  crust *= 0.7 + 0.55 * rN1;
  crust = mix(crust, vec3(0.34, 0.35, 0.31), smoothstep(0.62, 0.9, vnoise(xz * 2.3 + vec2(8.0, vWorld.y))) * 0.45);

  float rockMask = smoothstep(0.085, 0.30, slope + (n2 - 0.5) * 0.14);
  vec3 albedo = mix(sand, rock, rockMask);

  float ventMask = smoothstep(3.5, 3.95, vBiome);
  float abyssMask = smoothstep(2.5, 3.4, vBiome) * (1.0 - ventMask);
  albedo = mix(albedo, mix(rock * 0.9, albedo, 0.45), abyssMask * 0.5);
  albedo = mix(albedo, mix(crust, rock * 0.95, smoothstep(0.2, 0.45, slope)), ventMask);

  // Biogenic rubble flecks on reef sand.
  float reefMask = 1.0 - smoothstep(0.2, 0.9, abs(vBiome - 0.25));
  float fleck = step(0.88, vnoise(xz * 5.2 + 2.0)) * (1.0 - rockMask) * reefMask;
  albedo = mix(albedo, albedo * vec3(0.80, 0.76, 0.72), fleck * 0.3);

  // Relief normals: faceted rock noise + strata ledges + light sand grain.
  float mCx = fbm3((rp + vec2(0.16, 0.0)) * 0.42);
  float mCz = fbm3((rp + vec2(0.0, 0.16)) * 0.42);
  vec2 mGrad = vec2(mCx - rN1, mCz - rN1);
  float fC = vnoise(xz * 7.3 + 3.0);
  vec2 fGrad = vec2(vnoise(xz * 7.3 + vec2(0.05, 3.0)) - fC, vnoise(xz * 7.3 + vec2(3.0, 0.05)) - fC);
  float steep = smoothstep(0.30, 0.68, slope);
  vec3 bump = vec3(mGrad.x, 0.0, mGrad.y) * (0.5 + rockMask * 1.6) * (1.0 - 0.8 * steep)
            + vec3(fGrad.x, 0.0, fGrad.y) * (0.5 + rockMask * 0.9) * flatness;
  bump.y += (cos(vWorld.y * 0.95 + rN1 * 10.0) * 0.35 + cos(vWorld.y * 2.6 + rN2 * 6.0) * 0.18) * rockMask * (0.25 + 0.75 * steep);
  N = normalize(N + bump);

  // Sun + caustics.
  vec3 sunT = sunTransmit(vWorld.y);
  float ndl = dot(N, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  float cf = exp(-depth * 0.023) * smoothstep(0.1, 0.85, N.y) * uCausticStrength;
  float czA = caustic(xz * 0.085 + vec2(3.1, 7.7), uTime * 0.62);
  float czB = caustic(xz * 0.041 - vec2(1.2, 0.4), uTime * 0.38 + 4.0);
  float cz = clamp(czA * 0.55 + czB * 0.45, 0.0, 1.0);
  float causticMul = 1.0 + cz * 2.0 * cf;
  vec3 sun = uSunColor * sunT * (max(ndl, 0.0) * 0.50 + wrap * 0.055) * causticMul;

  // Ambient with baked AO.
  vec3 amb = waterAmbient(N, sunT) * vAO;
  vec3 col = albedo * (sun + amb);

  // Wet sheen: tight glint on ripples + broad sheen on wet rock.
  vec3 H = normalize(normalize(uSunDir) + V);
  float nh = max(dot(N, H), 0.0);
  float wet = (1.0 - rockMask) * ripAmp;
  col += uSunColor * sunT * (pow(nh, 110.0) * 0.05 * (0.3 + wet) + pow(nh, 20.0) * 0.03 * wet);

  // Dive light.
  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 44.0, ds);
  col += albedo * dl * 1.85 + ds * 0.62;

  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function Vo(n){return new Ft({uniforms:{...n,uCausticStrength:{value:1}},vertexShader:Wo,fragmentShader:_o})}const Oo=`
uniform float uTime;
uniform float uSwayStrength;
attribute vec3 aColor;
attribute vec3 aEmit;
attribute float aSway;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vEmit;

void main() {
  vec3 p = position;
  float ph = position.x * 0.21 + position.z * 0.17;
  float sw = aSway * uSwayStrength;
  p.x += (sin(uTime * 0.85 + ph) + 0.42 * sin(uTime * 1.85 + ph * 1.7 + position.y * 0.55)) * sw * 0.30;
  p.z += cos(uTime * 0.72 + ph * 1.31) * sw * 0.22;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vColor = aColor;
  vEmit = aEmit;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Uo=`
${ee}
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vEmit;

void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  vec3 sunT = sunTransmit(vWorld.y);
  float depth = -vWorld.y;

  // Procedural surface detail in world space: mottled colour, pores and a
  // slime film so merged coral, stone and bone never read as flat colour.
  vec2 dp = vWorld.xz * 3.1 + vec2(vWorld.y * 2.3, -vWorld.y * 1.7);
  float d1 = vnoise(dp);
  float d2 = vnoise(dp * 2.9 + vec2(5.2, 1.3));
  float d3 = vnoise(dp * 7.7 + vec2(1.1, 9.4));
  vec3 base = vColor * (0.72 + 0.34 * d1) * (0.84 + 0.22 * d2);
  base = mix(base, base * vec3(0.68, 0.86, 0.70), smoothstep(0.55, 0.92, d2) * 0.34);
  float e = 0.06;
  vec2 g1 = vec2(vnoise(dp + vec2(e, 0.0)) - d1, vnoise(dp + vec2(0.0, e)) - d1);
  vec2 g2 = vec2(vnoise(dp * 2.9 + vec2(5.2 + e * 2.9, 1.3)) - d2, vnoise(dp * 2.9 + vec2(5.2, 1.3 + e * 2.9)) - d2);
  vec3 Nw = normalize(N + vec3(g1.x + g2.x * 0.7, (d3 - 0.5) * 0.25, g1.y + g2.y * 0.7) * 0.85);

  float ndl = dot(Nw, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  // Translucent wrap: thin blades and branches glow a little when lit from behind.
  float diff = max(ndl, 0.0) + 0.3 * max(-ndl, 0.0);
  float cf = exp(-depth * 0.027) * smoothstep(0.0, 0.8, Nw.y);
  float cz = min(caustic(vWorld.xz * 0.085 + vec2(1.7, 3.3) + vWorld.y * 0.04, uTime * 0.6), 1.0);
  float causticMul = 1.0 + cz * 1.0 * cf;
  vec3 sun = uSunColor * sunT * (diff * 0.37 + wrap * 0.05) * causticMul;
  vec3 amb = waterAmbient(Nw, sunT) * 1.05;
  vec3 col = base * (sun + amb);
  // Translucent subsurface glow on lit edges.
  col += vColor * uSunColor * sunT * wrap * 0.03;

  // Wet coral sheen: tight glints plus a broad gloss on upward faces.
  vec3 H = normalize(normalize(uSunDir) + V);
  float nh = max(dot(Nw, H), 0.0);
  float wetness = 0.55 + 0.45 * smoothstep(0.2, 0.8, d1);
  col += uSunColor * sunT * (pow(nh, 96.0) * 0.16 + pow(nh, 22.0) * 0.022) * wetness * (0.35 + 0.65 * sat(Nw.y + 0.3));
  // Scattered-light fresnel rim (kept subtle so colours stay rich).
  float fres = pow(1.0 - sat(dot(Nw, V)), 3.5);
  col += (uWaterShallow * 1.8 * sunT + vec3(0.008, 0.02, 0.028)) * fres * 0.14;

  vec3 ds;
  vec3 dl = diveLighting(vWorld, Nw, V, 40.0, ds);
  col += base * dl * 1.7 + ds * 0.6;

  float pulse = 0.72 + 0.28 * sin(uTime * 1.35 + vWorld.x * 0.7 + vWorld.z * 0.5);
  col += vEmit * pulse;

  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function zs(n,t=1){return new Ft({uniforms:{...n,uSwayStrength:{value:t}},vertexShader:Oo,fragmentShader:Uo,side:re})}const qo=`
attribute vec3 aColor;
attribute float aTail;
attribute float aPhase;
attribute float aFin;
uniform float uTime;
uniform float uSwimSpeed;
uniform float uSwayAmp;
uniform float uFinAmp;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying float vPhase;

void main() {
  vec3 p = position;
  float ang = uTime * uSwimSpeed + aPhase + aTail * 3.6;
  p.x += sin(ang) * aTail * uSwayAmp;
  p.y += sin(uTime * uSwimSpeed * 0.82 + aPhase + aFin * 2.4) * aFin * uFinAmp;
  p.y += sin(uTime * 0.6 + aPhase * 0.41) * 0.015;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vColor = aColor;
  vPhase = aPhase;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Yo=`
${ee}
uniform vec3 uRimColor;
uniform vec3 uEmissiveColor;
uniform float uSpecStrength;
uniform float uSpecPower;
uniform float uEmitPulse;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying float vPhase;

void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float ndl = dot(N, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  float diff = max(ndl, 0.0);
  vec3 sunT = sunTransmit(vWorld.y);
  float depth = -vWorld.y;

  float cz = min(caustic(vWorld.xz * 0.085 + vWorld.y * 0.03, uTime * 0.62), 1.0);
  float causticMul = 1.0 + cz * 0.7 * exp(-depth * 0.03) * sat(N.y + 0.2);
  vec3 sun = uSunColor * sunT * (diff * 0.46 + wrap * 0.08) * causticMul;

  vec3 amb = waterAmbient(N, sunT) * 1.1;

  vec3 col = vColor * (sun + amb);

  // Wet skin specular + silvery fresnel rim.
  vec3 H = normalize(normalize(uSunDir) + V);
  float spec = pow(max(dot(N, H), 0.0), uSpecPower) * uSpecStrength;
  col += uSunColor * sunT * spec * (0.35 + 0.65 * wrap) * 0.38;
  float rim = pow(1.0 - sat(abs(dot(N, V))), 2.6);
  col += uRimColor * rim * (0.1 + 0.5 * sat(ndl * 0.5 + 0.5)) * (sunT + vec3(0.02, 0.05, 0.08));

  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 28.0, ds);
  col += vColor * dl * 1.35 + ds * 0.8 + uRimColor * dl * 0.08;

  float pulse = 0.65 + 0.35 * sin(uTime * 1.6 + vPhase * 6.2831 + vWorld.x * 0.4);
  col += uEmissiveColor * mix(1.0, pulse, uEmitPulse);

  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function Ps(n,t){return new Ft({uniforms:{...n,uSwimSpeed:{value:t.swimSpeed},uSwayAmp:{value:t.swayAmp},uFinAmp:{value:t.finAmp},uRimColor:{value:new bt(...t.rimColor)},uEmissiveColor:{value:new bt(...t.emissive??[0,0,0])},uSpecStrength:{value:t.specStrength??.75},uSpecPower:{value:t.specPower??38},uEmitPulse:{value:t.emitPulse??1}},vertexShader:qo,fragmentShader:Yo,side:re})}const Ho=`
attribute vec3 aColor;
attribute vec3 aEmit;
attribute float aPhase;
attribute float aTent;
uniform float uTime;
uniform float uSwimSpeed;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vEmit;
varying float vPulse;
varying float vPhase;

void main() {
  vec3 p = position;
  float ph = uTime * uSwimSpeed + aPhase;
  float pulse = sin(ph);
  // Bell contracts on XZ and stretches slightly in Y.
  p.xz *= 1.0 + 0.10 * pulse * mix(1.0, 0.15, aTent);
  p.y += 0.06 * pulse * mix(1.0, 0.0, aTent);
  // Tentacles trail behind and sway.
  float tn = aTent;
  p.x += sin(ph * 1.3 + p.y * 1.9 + aPhase) * tn * 0.22;
  p.z += cos(ph * 1.1 + p.y * 1.6 + aPhase * 1.7) * tn * 0.22;
  p.x += sin(uTime * 0.7 + aPhase) * 0.08;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vColor = aColor;
  vEmit = aEmit;
  vPulse = 0.5 + 0.5 * pulse;
  vPhase = aPhase;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ko=`
${ee}
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vEmit;
varying float vPulse;
varying float vPhase;
void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float ndl = sat(dot(N, uSunDir) * 0.5 + 0.5);
  vec3 sunT = sunTransmit(vWorld.y);
  float fres = pow(1.0 - sat(abs(dot(N, V))), 1.8);
  float glow = 0.45 + 0.55 * vPulse;
  vec3 col = vColor * (sunT * ndl * 0.9 + 0.08) + vColor * waterAmbient(N, sunT) * 1.5;
  col += vEmit * (0.35 + fres * 1.3) * glow;
  col += vec3(0.5, 0.7, 0.9) * sunT * fres * 0.35;
  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 22.0, ds);
  col += vColor * dl * 1.6 + vEmit * dl * 0.25;
  float fogF = fogFactor(vWorld);
  vec3 d = vWorld - uCamPos;
  col = mix(col, waterColor(normalize(d), vWorld.y), sat(fogF));
  float alpha = (0.42 + fres * 0.5) * (1.0 - fogF * 0.8);
  gl_FragColor = vec4(col, alpha);
}
`;function Xo(n){return new Ft({uniforms:{...n,uSwimSpeed:{value:1.6}},vertexShader:Ho,fragmentShader:Ko,transparent:!0,depthWrite:!1,side:re})}const jo=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,$o=`
${ee}
varying vec3 vWorld;

vec2 waveGrad(vec2 p, float t) {
  vec2 g = vec2(0.0);
  vec2 d1 = vec2(0.83, 0.56);
  vec2 d2 = vec2(-0.48, 0.88);
  vec2 d3 = vec2(0.31, -0.95);
  vec2 d4 = vec2(-0.89, -0.45);
  vec2 d5 = vec2(0.62, 0.78);
  vec2 d6 = vec2(-0.72, 0.69);
  vec2 d7 = vec2(0.92, -0.39);
  vec2 d8 = vec2(-0.36, -0.93);
  g += d1 * 0.048 * cos(dot(p, d1) * 0.52 + t * 1.05);
  g += d2 * 0.050 * cos(dot(p, d2) * 0.81 + t * 1.35 + 1.3);
  g += d3 * 0.072 * cos(dot(p, d3) * 1.35 + t * 1.8 + 2.1);
  g += d4 * 0.066 * cos(dot(p, d4) * 2.10 + t * 2.3 + 4.2);
  g += d5 * 0.058 * cos(dot(p, d5) * 3.35 + t * 2.9 + 0.7);
  g += d6 * 0.052 * cos(dot(p, d6) * 5.40 + t * 3.4 + 2.6);
  g += d7 * 0.042 * cos(dot(p, d7) * 8.60 + t * 4.1 + 5.0);
  g += d8 * 0.034 * cos(dot(p, d8) * 13.2 + t * 5.2 + 1.9);
  return g;
}

void main() {
  vec2 p = vWorld.xz;
  vec2 g = waveGrad(p, uTime);
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  // Fine capillary chop sharpens the ceiling at close range.
  float chop = vnoise(p * 1.6 + vec2(uTime * 0.35, uTime * 0.22)) - 0.5 + (vnoise(p * 3.7 - vec2(uTime * 0.5, uTime * 0.31)) - 0.5) * 0.6;
  N = normalize(N + vec3(chop, 0.0, chop * 0.7) * 0.22);
  vec3 I = normalize(vWorld - uCamPos);        // camera -> surface (upward)
  vec3 R = refract(I, -N, 1.33);               // into air; zero vector under TIR
  float win = smoothstep(0.02, 0.28, length(R));
  vec3 Rdir = normalize(R + vec3(0.0001, 1.0, 0.0));
  float s = max(dot(Rdir, normalize(uSunDir)), 0.0);

  // Above the surface, seen through the Snell window: bright sky and sun glare.
  vec3 sky = mix(vec3(0.08, 0.26, 0.46), vec3(0.30, 0.52, 0.72), sat(Rdir.y));
  sky += uSunColor * (pow(s, 900.0) * 3.2 + pow(s, 90.0) * 0.30 + pow(s, 8.0) * 0.045);
  float cz = min(caustic(p * 0.13 + vec2(0.0, 2.0), uTime * 0.55), 1.0);
  sky *= 0.88 + 0.24 * cz;

  // Total internal reflection: a rolling ceiling of wave undersides. Crests tilted
  // toward the sun catch light; caustic filaments trace the moving surface.
  vec3 reflDir = reflect(I, N);
  reflDir.y = min(reflDir.y, -0.06);
  vec3 under = waterColor(reflDir, uCamPos.y) * 1.25;
  float cz1 = caustic(p * 0.16 + vec2(0.0, 2.0), uTime * 0.55);
  float cz2 = min(caustic(p * 0.071 + vec2(5.3, 1.1), uTime * 0.31 + 2.0), 1.0);
  // Wave faces tilted toward the sun catch light; grazing mirrors stay dark.
  float crest = sat(0.5 + dot(g, normalize(uSunDir.xz)) * 4.2);
  float crest2 = crest * crest;
  float elev = smoothstep(0.06, 0.55, I.y);
  vec3 ceilTint = mix(vec3(0.025, 0.11, 0.17), vec3(0.34, 0.66, 0.80), crest2);
  under += ceilTint * (0.10 * crest2 + 0.85 * cz1 * (0.22 + 0.78 * crest2) + 0.26 * cz2) * sunTransmit(uCamPos.y + 5.0) * (0.25 + 0.75 * elev);
  under += vec3(0.008, 0.034, 0.05) * (0.25 + 0.75 * crest2) * elev * sunTransmit(uCamPos.y + 10.0);
  // Grazing wave streaks: compressed bright ripples near the horizon so the
  // ceiling melts into open water without a hard line.
  under += vec3(0.04, 0.105, 0.145) * pow(crest, 3.0) * (1.0 - elev) * 1.05 * sunTransmit(uCamPos.y + 4.0);
  float fres = pow(1.0 - sat(dot(-I, N)), 3.0);
  under *= 0.82 + 0.36 * fres;

  vec3 col = mix(under, sky, win);
  // Bright silvery rim at the critical angle.
  float rim = win * (1.0 - win) * 3.4;
  col += vec3(0.30, 0.56, 0.66) * rim * (0.3 + 0.7 * sat(dot(I, uSunDir)));

  // Fog to the same water colour as the backdrop so the ceiling melts into
  // open water instead of ending in a horizon line.
  vec3 d = vWorld - uCamPos;
  float dist = max(length(d), 1e-3);
  float f = 1.0 - exp(-dist * fogDensityAt(uCamPos.y));
  col = mix(col, waterColor(d / dist, uCamPos.y), sat(f));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), 1.0);
}
`;function Zo(n){return new Ft({uniforms:{...n},vertexShader:jo,fragmentShader:$o,side:re})}const Qo=`
attribute vec2 aBase;
attribute vec4 aParams;
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec2 uWrapBox;
varying vec2 vUv;
varying float vFade;
varying float vPhase;
float sat(float v) { return clamp(v, 0.0, 1.0); }

void main() {
  vec2 rel = mod(aBase - uCamPos.xz + uWrapBox, uWrapBox * 2.0) - uWrapBox;
  vec3 top = vec3(uCamPos.x + rel.x, 0.0, uCamPos.z + rel.y);
  vec3 axis = normalize(-uSunDir + vec3(aParams.w, 0.0, aParams.z * 0.5 - 0.25));
  vec3 toCam = vec3(uCamPos.x - top.x, 0.0, uCamPos.z - top.z);
  float tl = length(toCam);
  toCam = tl > 1e-3 ? toCam / tl : vec3(0.0, 0.0, 1.0);
  vec3 side = normalize(cross(axis, toCam) + vec3(1e-4, 0.0, 0.0));
  float u = position.x;
  float v = position.y;
  vec3 wp = top + side * (u * aParams.x) + axis * (v * aParams.y);
  vUv = vec2(u * 0.5 + 0.5, v);
  vPhase = aParams.z;
  float distTop = length(top - uCamPos);
  vec3 viewDir = normalize(top - uCamPos + vec3(0.0, 0.35, 0.0));
  float sunAlign = 0.35 + 0.65 * sat(dot(viewDir, normalize(uSunDir)) * 0.5 + 0.5);
  float camD = max(0.0, -uCamPos.y);
  vFade = smoothstep(9.0, 28.0, distTop) * exp(-camD * 0.030) * sunAlign
        * exp(-distTop * 0.012 * (1.0 + 0.85 * smoothstep(30.0, 380.0, camD)));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Jo=`
uniform float uTime;
uniform float uShaftAlpha;
varying vec2 vUv;
varying float vFade;
varying float vPhase;
void main() {
  float across = sin(vUv.x * 3.14159265);
  across = pow(max(across, 0.0), 2.2);
  float along = smoothstep(0.0, 0.07, vUv.y) * pow(max(1.0 - vUv.y, 0.0), 2.1) * 1.25;
  float s1 = sin(vUv.x * 21.0 + vPhase * 17.0 + uTime * 0.22);
  float s2 = sin(vUv.x * 6.0 - vPhase * 9.0 + uTime * 0.11);
  float streaks = 0.74 + 0.26 * s1 * s2;
  float flicker = 0.82 + 0.18 * sin(uTime * 0.45 + vPhase * 8.0);
  float a = across * along * streaks * flicker * vFade * uShaftAlpha;
  vec3 col = mix(vec3(0.50, 0.90, 1.0), vec3(1.0, 0.95, 0.82), 0.35);
  gl_FragColor = vec4(col * 1.05, a);
}
`;function tn(n){return new Ft({uniforms:{...n,uShaftAlpha:{value:.5},uWrapBox:{value:new Ht(95,95)}},vertexShader:Qo,fragmentShader:Jo,transparent:!0,depthWrite:!1,blending:ds,side:re})}const en=`
attribute vec3 aColor;
attribute float aSize;
attribute float aKind;
uniform float uTime;
uniform vec3 uCamPos;
uniform float uBox;
uniform float uPointScale;
uniform vec3 uDivePos;
uniform float uDiveOn;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec3 drift = vec3(
    sin(uTime * 0.11 + position.y * 0.7 + position.x * 0.3),
    -uTime * 0.02,
    cos(uTime * 0.09 + position.x * 0.6)
  ) * 0.9;
  vec3 rel = mod(position + drift - uCamPos + uBox * 0.5, uBox) - uBox * 0.5;
  vec3 wp = uCamPos + rel;
  wp.y = min(wp.y, -0.35);
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  float dist = max(-mv.z, 0.3);
  float dl = uDiveOn * smoothstep(10.0, 0.0, distance(wp, uDivePos));
  float size = aSize * (300.0 / dist) * (1.0 + dl * 1.6);
  float edge = sat((uBox * 0.5 - length(rel.xz)) / (uBox * 0.18));
  float depthFade = sat(1.0 - dist / (uBox * 0.62));
  vAlpha = edge * smoothstep(0.6, 2.2, dist) * (0.28 + 0.72 * depthFade) * (0.55 + dl * 0.8);
  float pulse = 0.68 + 0.32 * sin(uTime * (1.1 + aKind * 2.6) + position.x * 3.7 + position.z * 2.1);
  vColor = aColor * (0.45 + 0.75 * pulse + dl * 2.2) * mix(1.0, 3.2, aKind);
  if (vAlpha < 0.004 || -mv.z < 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(size * uPointScale, 1.0, 34.0);
}
`,sn=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  float a = smoothstep(1.0, 0.0, r);
  a *= a;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;function on(n){return new Ft({uniforms:{...n,uBox:{value:46},uDiveOn:{value:0}},vertexShader:en,fragmentShader:sn,transparent:!0,depthWrite:!1,blending:ds})}const nn=`
attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;
attribute float aKind;
uniform float uPointScale;
varying vec3 vColor;
varying float vAlpha;
varying float vKind;

void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vKind = aKind;
  if (aAlpha <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = max(-mv.z, 0.2);
  gl_PointSize = clamp(aSize * (320.0 / dist) * uPointScale, 1.0, 96.0);
}
`,an=`
varying vec3 vColor;
varying float vAlpha;
varying float vKind;

void main() {
  vec2 pc = gl_PointCoord - 0.5;
  float r = length(pc) * 2.0;
  if (r > 1.0) discard;
  vec3 col = vColor;
  float a = 0.0;
  if (vKind < 0.5) {
    // Bubble: bright rim, faint core, tiny specular dot.
    float rim = smoothstep(1.0, 0.78, r) * smoothstep(0.5, 0.86, r);
    float core = smoothstep(0.8, 0.0, r) * 0.16;
    float spec = smoothstep(0.30, 0.0, length(pc - vec2(0.17, -0.16))) * 0.9;
    a = (rim * 0.9 + core + spec) * vAlpha;
  } else if (vKind < 1.5) {
    // Vent smoke: soft round puff (normal blended, so dark mineral smoke works).
    float s = smoothstep(1.0, 0.05, r);
    a = s * s * vAlpha * 0.82;
  } else {
    // Spark: cross flare plus soft core.
    float core = smoothstep(0.55, 0.0, r);
    float rays = smoothstep(0.11, 0.0, abs(pc.x)) * smoothstep(1.0, 0.2, abs(pc.y))
               + smoothstep(0.11, 0.0, abs(pc.y)) * smoothstep(1.0, 0.2, abs(pc.x));
    a = (core + rays * 0.55) * vAlpha;
    col *= 1.8;
  }
  gl_FragColor = vec4(col, a * 0.92);
}
`;function rn(n){return new Ft({uniforms:{...n},vertexShader:nn,fragmentShader:an,transparent:!0,depthWrite:!1,blending:yo})}const cn=`
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ln=`
${ee}
uniform vec3 uColor;
uniform vec3 uEmissive;
uniform vec3 uRimColor;
uniform float uSpecPower;
uniform float uSpecStrength;
uniform float uRimStrength;
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float ndl = dot(N, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  vec3 sunT = sunTransmit(vWorld.y);
  vec3 sun = uSunColor * sunT * (max(ndl, 0.0) * 0.5 + wrap * 0.07);
  vec3 amb = waterAmbient(N, sunT) * 1.15;
  vec3 col = uColor * (sun + amb);
  vec3 H = normalize(normalize(uSunDir) + V);
  col += uSunColor * sunT * pow(max(dot(N, H), 0.0), uSpecPower) * uSpecStrength;
  float rim = pow(1.0 - sat(abs(dot(N, V))), 2.8);
  col += uRimColor * rim * uRimStrength * (0.25 + sunT * 0.9);
  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 30.0, ds);
  col += uColor * dl * 1.4 + ds * 0.7 + uRimColor * dl * 0.06;
  col += uEmissive;
  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function Ds(n,t){return new Ft({uniforms:{...n,uColor:{value:new bt(...t.color)},uEmissive:{value:new bt(...t.emissive??[0,0,0])},uRimColor:{value:new bt(...t.rimColor??[.25,.5,.65])},uSpecPower:{value:t.specPower??36},uSpecStrength:{value:t.specStrength??.35},uRimStrength:{value:t.rimStrength??.22}},vertexShader:cn,fragmentShader:ln,side:re})}const hn=`
attribute vec3 aColor;
attribute vec3 aRimCol;
attribute vec4 aProps;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vRimCol;
varying vec4 vProps;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vColor = aColor;
  vRimCol = aRimCol;
  vProps = aProps;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,un=`
${ee}
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vRimCol;
varying vec4 vProps;
void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float ndl = dot(N, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  vec3 sunT = sunTransmit(vWorld.y);
  vec3 sun = uSunColor * sunT * (max(ndl, 0.0) * 0.5 + wrap * 0.07);
  vec3 amb = waterAmbient(N, sunT) * 1.15;
  vec3 col = vColor * (sun + amb);
  vec3 H = normalize(normalize(uSunDir) + V);
  col += uSunColor * sunT * pow(max(dot(N, H), 0.0), vProps.y) * vProps.z;
  float rim = pow(1.0 - sat(abs(dot(N, V))), 2.8);
  col += vRimCol * rim * vProps.x * (0.25 + sunT * 0.9);
  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 30.0, ds);
  col += vColor * dl * 1.4 + ds * 0.7 + vRimCol * dl * 0.06;
  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function dn(n){return new Ft({uniforms:{...n},vertexShader:hn,fragmentShader:un,side:re})}const no={show:{id:"show",label:"Show",dprCap:1.75,msaa:4,chunkRadius:3,particles:4200,godrays:!0,bloomLevels:5,shafts:14,fxScale:1,scatter:1},balanced:{id:"balanced",label:"Balanced",dprCap:1.4,msaa:2,chunkRadius:3,particles:3200,godrays:!0,bloomLevels:5,shafts:10,fxScale:.85,scatter:.8},light:{id:"light",label:"Light",dprCap:1,msaa:0,chunkRadius:2,particles:1900,godrays:!1,bloomLevels:4,shafts:5,fxScale:.65,scatter:.55}},pn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,mn=`
uniform sampler2D tInput;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 prefilter(vec3 c) {
  c = min(c, vec3(48.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  return c * contrib;
}
void main() {
  vec3 c = vec3(0.0);
  c += prefilter(texture2D(tInput, vUv + uTexel * vec2(-1.0, -1.0)).rgb);
  c += prefilter(texture2D(tInput, vUv + uTexel * vec2( 1.0, -1.0)).rgb);
  c += prefilter(texture2D(tInput, vUv + uTexel * vec2(-1.0,  1.0)).rgb);
  c += prefilter(texture2D(tInput, vUv + uTexel * vec2( 1.0,  1.0)).rgb);
  c += prefilter(texture2D(tInput, vUv).rgb) * 2.0;
  gl_FragColor = vec4(c / 6.0, 1.0);
}
`,fn=`
uniform sampler2D tInput;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tInput, vUv).rgb * 4.0;
  c += texture2D(tInput, vUv + uTexel * vec2(-1.0, 0.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2( 1.0, 0.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2(0.0, -1.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2(0.0,  1.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tInput, vUv + uTexel * vec2( 1.0, -1.0)).rgb;
  c += texture2D(tInput, vUv + uTexel * vec2(-1.0,  1.0)).rgb;
  c += texture2D(tInput, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
  gl_FragColor = vec4(c / 16.0, 1.0);
}
`,vn=`
uniform sampler2D tInput;
uniform sampler2D tBase;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tInput, vUv).rgb * 4.0;
  c += texture2D(tInput, vUv + uTexel * vec2(-1.0, 0.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2( 1.0, 0.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2(0.0, -1.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2(0.0,  1.0)).rgb * 2.0;
  c += texture2D(tInput, vUv + uTexel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tInput, vUv + uTexel * vec2( 1.0, -1.0)).rgb;
  c += texture2D(tInput, vUv + uTexel * vec2(-1.0,  1.0)).rgb;
  c += texture2D(tInput, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
  vec3 base = texture2D(tBase, vUv).rgb;
  gl_FragColor = vec4(base + c / 16.0 * uWeight, 1.0);
}
`,gn=`
uniform sampler2D tInput;
uniform vec2 uSun;
varying vec2 vUv;
void main() {
  const int N = 28;
  vec2 delta = (uSun - vUv) / float(N) * 0.94;
  vec2 uv = vUv;
  float illum = 1.0;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < N; i++) {
    uv += delta;
    vec2 cuv = clamp(uv, vec2(0.002), vec2(0.998));
    sum += texture2D(tInput, cuv).rgb * illum;
    illum *= 0.935;
  }
  sum /= float(N);
  gl_FragColor = vec4(sum, 1.0);
}
`,yn=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tGod;
uniform float uTime;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uGodStrength;
uniform float uWobble;
uniform float uCA;
uniform float uVignette;
uniform float uGrain;
uniform float uFade;
uniform vec3 uTint;
uniform vec3 uLift;
uniform vec2 uResolution;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 aces(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 c = uv - 0.5;
  float r2 = dot(c, c);

  vec2 wob = vec2(
    sin(uv.y * 19.0 + uTime * 1.15) + sin(uv.y * 7.0 - uTime * 0.6),
    cos(uv.x * 16.0 + uTime * 1.0) + cos(uv.x * 6.0 + uTime * 0.5)
  ) * (0.00042 * uWobble) * (0.25 + r2 * 4.5);
  vec2 wuv = uv + wob;

  vec2 ca = c * r2 * (0.009 * uCA);
  vec3 col;
  col.r = texture2D(tScene, wuv + ca).r;
  col.g = texture2D(tScene, wuv).g;
  col.b = texture2D(tScene, wuv - ca).b;

  vec3 bloom = texture2D(tBloom, wuv).rgb;
  col += bloom * uBloomStrength;

  vec3 god = texture2D(tGod, uv).rgb;
  col += god * uGodStrength;

  col = col * uTint + uLift;
  col *= uExposure;
  col = aces(col);

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 vc = c * vec2(max(aspect, 1.0) * 0.82, 1.0);
  float vig = smoothstep(0.30, 0.92, length(vc));
  col *= 1.0 - uVignette * vig;

  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  float g = hash(uv * uResolution + fract(uTime) * 173.0) - 0.5;
  col += g * (uGrain + 1.0 / 255.0);
  col *= uFade;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,wn=`
${ee}
uniform vec3 uFwd;
uniform vec3 uRight;
uniform vec3 uUp;
uniform float uTanHalf;
uniform float uAspect;
varying vec2 vUv;
void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 dir = normalize(uFwd + uRight * (ndc.x * uAspect * uTanHalf) + uUp * (ndc.y * uTanHalf));
  // Same water colour model as applyFog(), so distant geometry melts into
  // the backdrop without a horizon line.
  vec3 col = waterColor(dir, uCamPos.y);
  // Light welling down from the surface around the sun direction.
  float sunAmt = pow(sat(dot(dir, normalize(uSunDir))), 5.0);
  col += uWaterShallow * sunTransmit(uCamPos.y) * sunAmt * 0.5;
  // Soft murk variation so open water is never a flat gradient.
  vec2 mp = dir.xz / max(0.22, abs(dir.y) + 0.22);
  float murk = vnoise(mp * 2.6 + vec2(uTime * 0.015, -uTime * 0.01)) * 0.65 + vnoise(mp * 6.1 + vec2(2.3, 4.1)) * 0.35;
  col *= 0.9 + 0.2 * murk;
  gl_FragColor = vec4(col, 1.0);
}
`,Rs=new j,Ls=new j,Is=new j;class bn{renderer;hdr;bloomDown=[];bloomUp=[];bloomResult;raysA;raysB;quadScene=new Qs;quadCam=new wo(-1,1,1,-1,0,1);quad;brightPass;downPass;upPass;godPass;backdrop;composite;sceneStats={calls:0,triangles:0,points:0};width=1;height=1;levels=5;godrays=!0;msaa=4;hdrType=ks;constructor(t,e){this.renderer=t;const s=t.extensions,o=s.has("EXT_color_buffer_float")||s.has("EXT_color_buffer_half_float");this.hdrType=o?ks:bo;const a=new Js(2,2),r=(i,l)=>({material:new Ft({uniforms:l,vertexShader:pn,fragmentShader:i,depthTest:!1,depthWrite:!1})});this.brightPass=r(mn,{tInput:{value:null},uTexel:{value:new Ht},uThreshold:{value:1},uKnee:{value:.4}}),this.downPass=r(fn,{tInput:{value:null},uTexel:{value:new Ht}}),this.upPass=r(vn,{tInput:{value:null},tBase:{value:null},uTexel:{value:new Ht},uWeight:{value:1}}),this.godPass=r(gn,{tInput:{value:null},uSun:{value:new Ht(.5,.8)}}),this.composite=r(yn,{tScene:{value:null},tBloom:{value:null},tGod:{value:null},uTime:{value:0},uExposure:{value:1.08},uBloomStrength:{value:.62},uGodStrength:{value:0},uWobble:{value:1},uCA:{value:1},uVignette:{value:.42},uGrain:{value:.032},uFade:{value:1},uTint:{value:new bt(1,1,1)},uLift:{value:new bt(0,0,0)},uResolution:{value:new Ht(1,1)}}),this.backdrop=r(wn,{...e,uFwd:{value:new j(0,0,1)},uRight:{value:new j(1,0,0)},uUp:{value:new j(0,1,0)},uTanHalf:{value:.5},uAspect:{value:1}}),this.quad=new wt(a,this.brightPass.material),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(t,e,s){const o=Math.max(2,Math.floor(t)),a=Math.max(2,Math.floor(e));if(o===this.width&&a===this.height&&s.levels===this.levels&&s.godrays===this.godrays&&s.msaa===this.msaa&&this.hdr)return;this.width=o,this.height=a,this.levels=s.levels,this.godrays=s.godrays,this.msaa=s.msaa,this.disposeTargets();const r={type:this.hdrType,format:As,minFilter:Pe,magFilter:Pe,depthBuffer:!0,stencilBuffer:!1};this.hdr=new Ts(o,a,{...r,samples:s.msaa}),this.hdr.texture.name="hdr";const i=(h,d,p)=>{const m=new Ts(Math.max(2,h),Math.max(2,d),{type:this.hdrType,format:As,minFilter:Pe,magFilter:Pe,depthBuffer:!1,stencilBuffer:!1});return m.texture.name=p,m};let l=Math.max(2,Math.floor(o/2)),c=Math.max(2,Math.floor(a/2));for(let h=0;h<this.levels;h++)this.bloomDown.push(i(l,c,`bloomDown${h}`)),this.bloomUp.push(i(l,c,`bloomUp${h}`)),l=Math.max(2,Math.floor(l/2)),c=Math.max(2,Math.floor(c/2));this.bloomResult=i(Math.max(2,Math.floor(o/2)),Math.max(2,Math.floor(a/2)),"bloomResult");const u=Math.max(2,Math.floor(o/4)),v=Math.max(2,Math.floor(a/4));this.raysA=i(u,v,"raysA"),this.raysB=i(u,v,"raysB"),this.composite.material.uniforms.uResolution.value.set(o,a)}get pixelWidth(){return this.width}get pixelHeight(){return this.height}disposeTargets(){this.hdr?.dispose();for(const t of this.bloomDown)t.dispose();for(const t of this.bloomUp)t.dispose();this.bloomDown=[],this.bloomUp=[],this.bloomResult?.dispose(),this.raysA?.dispose(),this.raysB?.dispose()}run(t,e){this.quad.material=t.material,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t,e,s){const o=this.renderer,a=o.autoClear;if(o.setRenderTarget(this.hdr),o.setClearColor(0,1),o.autoClear=!1,o.clear(!0,!0,!0),s.backdrop&&e.isPerspectiveCamera){const h=e;h.updateMatrixWorld(),h.getWorldDirection(Rs),Ls.setFromMatrixColumn(h.matrixWorld,0).normalize(),Is.setFromMatrixColumn(h.matrixWorld,1).normalize();const d=this.backdrop.material.uniforms;d.uFwd.value.copy(Rs),d.uRight.value.copy(Ls),d.uUp.value.copy(Is),d.uTanHalf.value=Math.tan(xo.degToRad(h.fov*.5)),d.uAspect.value=h.aspect,this.quad.material=this.backdrop.material,o.render(this.quadScene,this.quadCam),o.clearDepth()}o.render(t,e),this.sceneStats.calls=o.info.render.calls,this.sceneStats.triangles=o.info.render.triangles,this.sceneStats.points=o.info.render.points,o.autoClear=!1;const r=new Ht(1/this.width,1/this.height),i=this.brightPass.material.uniforms;i.tInput.value=this.hdr.texture,i.uTexel.value.copy(r),this.run(this.brightPass,this.bloomDown[0]);for(let h=1;h<this.levels;h++){const d=this.bloomDown[h-1],p=this.downPass.material.uniforms;p.tInput.value=d.texture,p.uTexel.value.set(1/d.width,1/d.height),this.run(this.downPass,this.bloomDown[h])}let l=this.bloomDown[this.levels-1];for(let h=this.levels-2;h>=0;h--){const d=this.bloomDown[h],p=this.upPass.material.uniforms;p.tInput.value=l.texture,p.tBase.value=d.texture,p.uTexel.value.set(1/l.width,1/l.height),p.uWeight.value=1,this.run(this.upPass,this.bloomUp[h]),l=this.bloomUp[h]}const c=this.levels>1?this.bloomUp[0].texture:this.bloomDown[0].texture;let u=this.raysA.texture;if(this.godrays&&s.godStrength>.002){const h=this.godPass.material.uniforms;h.tInput.value=this.bloomDown[Math.min(1,this.levels-1)].texture,h.uSun.value.copy(s.sunUv),this.run(this.godPass,this.raysB),h.tInput.value=this.raysB.texture,this.run(this.godPass,this.raysA),u=this.raysA.texture}const v=this.composite.material.uniforms;v.tScene.value=this.hdr.texture,v.tBloom.value=c,v.tGod.value=u,v.uGodStrength.value=this.godrays?s.godStrength:0,v.uExposure.value=s.exposure,v.uBloomStrength.value=s.bloom,this.run(this.composite,null),o.autoClear=a,o.setRenderTarget(null)}dispose(){this.disposeTargets(),this.quad.geometry.dispose(),this.brightPass.material.dispose(),this.downPass.material.dispose(),this.upPass.material.dispose(),this.godPass.material.dispose(),this.backdrop.material.dispose(),this.composite.material.dispose()}}function Es(n,t,e=0){let s=Math.imul(n|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761);return s^=s>>>15,s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,s>>>0}function ue(n,t,e,s=0){return Es(n^Es(t,e,s),1374496523,625341585)/4294967296}class Ot{s;constructor(t){this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}sign(){return this.next()<.5?-1:1}pick(t){return t[Math.min(t.length-1,Math.floor(this.next()*t.length))]}sym(){return this.next()+this.next()-1}unit(){const t=this.range(-1,1),e=this.range(0,Math.PI*2),s=Math.sqrt(Math.max(0,1-t*t));return[s*Math.cos(e),t,s*Math.sin(e)]}}const xn=.5*(Math.sqrt(3)-1),be=(3-Math.sqrt(3))/6,Ye=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[.7071,.7071],[-.7071,.7071],[.7071,-.7071],[-.7071,-.7071]];class Gt{perm;permMod12;constructor(t){const e=new Ot(t),s=new Uint8Array(256);for(let o=0;o<256;o++)s[o]=o;for(let o=255;o>0;o--){const a=Math.floor(e.next()*(o+1)),r=s[o];s[o]=s[a],s[a]=r}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let o=0;o<512;o++)this.perm[o]=s[o&255],this.permMod12[o]=this.perm[o]%12}noise(t,e){const s=this.perm,o=this.permMod12,a=(t+e)*xn,r=Math.floor(t+a),i=Math.floor(e+a),l=(r+i)*be,c=r-l,u=i-l,v=t-c,h=e-u;let d,p;v>h?(d=1,p=0):(d=0,p=1);const m=v-d+be,f=h-p+be,g=v-1+2*be,w=h-1+2*be,y=r&255,b=i&255;let M=0,A=.5-v*v-h*h;if(A>0){const x=Ye[o[y+s[b]]];A*=A,M=A*A*(x[0]*v+x[1]*h)}let S=0,k=.5-m*m-f*f;if(k>0){const x=Ye[o[y+d+s[b+p]]];k*=k,S=k*k*(x[0]*m+x[1]*f)}let C=0,z=.5-g*g-w*w;if(z>0){const x=Ye[o[y+1+s[b+1]]];z*=z,C=z*z*(x[0]*g+x[1]*w)}return 70*(M+S+C)}fbm(t,e,s,o=2,a=.5){let r=1,i=1,l=0,c=0;for(let u=0;u<s;u++)l+=r*this.noise(t*i+u*19.37,e*i-u*7.13),c+=r,r*=a,i*=o;return l/c}ridged(t,e,s){let o=1,a=1,r=0,i=0;for(let l=0;l<s;l++){const c=1-Math.abs(this.noise(t*a+l*11.71,e*a+l*5.37));r+=o*c*c,i+=o,o*=.5,a*=2.05}return r/i}}const ge=1337,It=64,Mn=40,kn=-760,Tn=-4.6,An={reef:0,kelp:1,dropoff:2,abyss:3,vents:4},He=[{id:"sunlit",name:"Sunlit Reef",band:"0–40 m",min:0,max:40,tint:"#7fe9f5"},{id:"twilight",name:"Twilight",band:"40–120 m",min:40,max:120,tint:"#58b6e8"},{id:"midnight",name:"Midnight",band:"120–300 m",min:120,max:300,tint:"#6f8dff"},{id:"abyssal",name:"Abyssal",band:"300–600 m",min:300,max:600,tint:"#9a8cff"},{id:"hadal",name:"Hadal",band:"600 m +",min:600,max:1/0,tint:"#ffb454"}];function ms(n){const t=Math.max(0,n);for(const e of He)if(t<e.max)return e;return He[He.length-1]}const Fs=new Map;function fs(n){let t=Fs.get(n);return t||(t={big:new Gt(n*31+11),biome:new Gt(n*31+23),mid:new Gt(n*31+37),detail:new Gt(n*31+41),warp:new Gt(n*31+53),ridge:new Gt(n*31+67),trench:new Gt(n*31+71),curated:new Gt(n*31+83),vent:new Gt(n*31+97),kelp:new Gt(n*31+101)},Fs.set(n,t)),t}const Re=n=>n*.5+.5;function vs(n,t,e){const s=fs(e),o=Math.hypot(n,t);return s.biome.fbm(n*.0021-19.4,t*.0021+6.2,3)-.6*Math.exp(-(o*o)/(360*360))}function ot(n,t,e=ge){const s=fs(e),o=s.big.fbm(n*.0026+3.1,t*.0026-7.7,4),a=vs(n,t,e),r=s.mid.fbm(n*.02+11,t*.02-4,3),i=s.detail.fbm(n*.035+1.3,t*.035+8.8,3),l=-9.5-4.5*Re(i)-2*o,c=-23-14*Re(i)-5*o,u=-64-60*Re(i)-18*o,v=-195-70*Re(o*.95+r*.12+i*.04)+8*o;let h=l;h=Zt(h,c,ft(-.34,-.04,a)),h=Zt(h,u,ft(.03,.3,a)),h=Zt(h,v,ft(.12,.38,a));const d=n+26*s.warp.fbm(n*.004+5,t*.004+2,2),p=t+26*s.warp.fbm(n*.004-9,t*.004+12,2),m=s.ridge.ridged(d*.013,p*.013,3),f=ft(0,.5,a),g=ft(.36,.62,a),w=5+20*f-22*g;h-=(m-.35)*w,h+=r*(.9+1.2*f-1.35*g);const y=s.trench.fbm(n*.0019+31,t*.0019-17,2),b=ft(0,.36,y)*ft(.1,.4,a),M=b*(.74+.26*ft(.3,.72,b));h-=M*(45+60*f);const A=Math.hypot(n,t),S=1-ft(115,195,A);if(S>.001){const k=t*.74+n*.52,C=s.curated.fbm(n*.035+7,t*.035+3,3),z=s.curated.fbm(n*.11+2,t*.11+9,2),x=-11.2-2*C-.55*z+2.6*ft(-34,16,k),T=ft(18,108,k),P=x-T*54-T*T*44;h=Zt(h,P,S)}return V(h,kn,Tn)}function Sn(n,t,e=ge){const o=ot(n-.6,t,e),a=ot(n+.6,t,e),r=ot(n,t-.6,e),i=ot(n,t+.6,e),l=(o-a)/(2*.6),c=(r-i)/(2*.6),u=1/Math.hypot(l,1,c);return[l*u,u,c*u]}function Ke(n,t,e=ge){const[,s]=Sn(n,t,e);return V(1-s,0,1)}function ao(n,t,e,s,o=ge){const a=fs(o);if(n>.36)return t>195&&a.vent.fbm(e*.011+41,s*.011-23,2)>.16?"vents":"abyss";if(n>.05)return"dropoff";const r=Math.hypot(e,s),i=a.kelp.fbm(e*.008-7,s*.008+14,2);return n>-.34||r>150&&i>-.05?t>13&&t<85?"kelp":t>=85?"dropoff":"reef":"reef"}function gs(n,t,e=ge){const s=-ot(n,t,e);return ao(vs(n,t,e),s,n,t,e)}function Cn(n,t,e){const s=It,o=Mn,a=s/o,r=o+3,i=new Float32Array(r*r),l=n*s,c=t*s;for(let b=0;b<r;b++){const M=c+(b-1)*a;for(let A=0;A<r;A++){const S=l+(A-1)*a;i[b*r+A]=ot(S,M,e)}}const u=o+1,v=u*u,h=new Float32Array(v*3),d=new Float32Array(v*3),p=new Float32Array(v),m=new Float32Array(v),f=new Uint32Array(o*o*6);let g=0;for(let b=0;b<=o;b++){const M=c+b*a;for(let A=0;A<=o;A++,g++){const S=l+A*a,k=A+1,C=b+1,z=i[C*r+k],x=i[C*r+k-1],T=i[C*r+k+1],P=i[(C-1)*r+k],R=i[(C+1)*r+k],B=(x-T)/(2*a),G=(P-R)/(2*a),N=1/Math.hypot(B,1,G);h[g*3]=S,h[g*3+1]=z,h[g*3+2]=M,d[g*3]=B*N,d[g*3+1]=N,d[g*3+2]=G*N;const U=vs(S,M,e),O=ao(U,-z,S,M,e);p[g]=An[O];const q=(x+T+P+R)*.25,X=z-q,E=1-N,_=V(.88+X*.34,.48,1.04)*(1-.22*ft(.25,.7,E));m[g]=_}}let w=0;for(let b=0;b<o;b++)for(let M=0;M<o;M++){const A=b*u+M,S=A+1,k=A+u,C=k+1;f[w++]=A,f[w++]=k,f[w++]=S,f[w++]=S,f[w++]=k,f[w++]=C}const y=new Xt;return y.setAttribute("position",new H(h,3)),y.setAttribute("normal",new H(d,3)),y.setAttribute("aBiome",new H(p,1)),y.setAttribute("aAO",new H(m,1)),y.setIndex(new H(f,1)),y.computeBoundingSphere(),y}function D(n,t,e,s=1){const o=a=>Math.pow(Math.max(0,a)/255,2.2)*s;return[o(n),o(t),o(e)]}function F(n,t,e){return[Zt(n[0],t[0],e),Zt(n[1],t[1],e),Zt(n[2],t[2],e)]}function et(n,t){return[n[0]*t,n[1]*t,n[2]*t]}function Mt(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function Ns(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class jt{pos=[];nor=[];col=[];emit=[];sway=[];idx=[];vert(t,e,s,o,a){const r=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.emit.push(o[0],o[1],o[2]),this.sway.push(a),r}tube(t,e,s,o,a,r,i,l=0,c=0,u=[0,0,0],v=[0,0,0]){const h=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=Math.hypot(h[0],h[1],h[2]);if(d<1e-5)return;const p=[h[0]/d,h[1]/d,h[2]/d],m=Math.abs(p[1])<.92?[0,1,0]:[1,0,0],f=Mt(Ns(p,m)),g=Ns(p,f),w=this.pos.length/3;for(let y=0;y<2;y++){const b=y===0?t:e,M=y===0?s:o,A=y===0?r:i,S=y===0?l:c,k=y===0?u:v;for(let C=0;C<a;C++){const z=C/a*$,x=Math.cos(z),T=Math.sin(z),P=[f[0]*x+g[0]*T,f[1]*x+g[1]*T,f[2]*x+g[2]*T];this.vert([b[0]+P[0]*M,b[1]+P[1]*M,b[2]+P[2]*M],P,A,k,S)}}for(let y=0;y<a;y++){const b=(y+1)%a,M=w+y,A=w+b,S=w+a+y,k=w+a+b;this.idx.push(M,S,k,M,k,A)}}blob(t,e,s,o,a,r=0,i){const l=new to(1,s),c=l.getAttribute("position"),u=l.getAttribute("normal"),v=this.pos.length/3;for(let d=0;d<c.count;d++){const p=Mt([c.getX(d),c.getY(d),c.getZ(d)]),m={x:p[0],y:p[1],z:p[2]},f=i?i(m):1,g=[t[0]+p[0]*e[0]*f,t[1]+p[1]*e[1]*f,t[2]+p[2]*e[2]*f],w={x:g[0],y:g[1],z:g[2]},y=Mt([u.getX(d),u.getY(d),u.getZ(d)]);this.vert(g,y,o(m,w),a?a(m):[0,0,0],r)}const h=l.getIndex();if(h)for(let d=0;d<h.count;d++)this.idx.push(v+h.getX(d));else for(let d=0;d<c.count;d++)this.idx.push(v+d);l.dispose()}toTemplate(t){return{id:t,pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),emit:new Float32Array(this.emit),sway:new Float32Array(this.sway),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}const I={roseBase:D(126,42,46),roseTip:D(198,110,88),amberBase:D(148,82,38),amberTip:D(210,150,84),violetBase:D(72,54,102),violetTip:D(140,116,184),tealBase:D(28,88,86),tealTip:D(96,162,146),creamBase:D(126,96,62),creamTip:D(192,144,92),fanRed:D(144,48,50),fanGold:D(186,122,56),fanViolet:D(106,84,158),spongeOrange:D(184,104,54),spongeViolet:D(110,88,154),spongeYellow:D(188,154,84),kelpDark:D(44,78,32),kelpMid:D(108,134,48),kelpGold:D(160,140,58),grass:D(52,108,44),rock:D(158,142,118),rockDark:D(102,92,80),stone:D(152,140,114),stoneAlgae:D(66,92,70),basalt:D(46,42,40),ochre:D(178,112,52),pale:D(214,198,168),bone:D(214,204,178),boneDark:D(128,118,98),crystal:D(150,232,255),glowCyan:D(40,210,220),glowViolet:D(150,110,255)};function $t(n,t,e,s=2,o){const a=new jt,r=(i,l,c,u,v,h)=>{const d=h+.16,p=[i[0]+l[0]*c*.55+n.sym()*c*.07,i[1]+l[1]*c*.55+n.sym()*c*.04,i[2]+l[2]*c*.55+n.sym()*c*.07],m=Mt([l[0]+n.sym()*.22,l[1]+.12+n.sym()*.1,l[2]+n.sym()*.22]),f=[p[0]+m[0]*c*.5,p[1]+m[1]*c*.5,p[2]+m[2]*c*.5],g=v/(s+1),w=F(t,e,g*.45+.04),y=F(t,e,g*.45+.22),b=F(t,e,Math.min(1,g*.8+.3)),M=v>=s,A=M&&o?o:[0,0,0];if(a.tube(i,p,u,u*.9,5,w,y,h,h+.14,[0,0,0],[0,0,0]),a.tube(p,f,u*.9,u*.76,5,y,b,h+.14,d,[0,0,0],A),M){const k=[f[0]+m[0]*u*1.6,f[1]+m[1]*u*1.6,f[2]+m[2]*u*1.6];a.tube(f,k,u*.76,.012,5,b,F(e,[1,.95,.85],.16),d,d+.06,A,A);return}const S=2+(n.next()<.45?1:0);for(let k=0;k<S;k++){const C=Mt([m[0]+n.sym()*.95,m[1]+.34+n.sym()*.28,m[2]+n.sym()*.95]);r(f,C,c*n.range(.6,.8),u*n.range(.68,.78),v+1,d)}};return r([0,-.2,0],Mt([n.sym()*.16,1,n.sym()*.16]),n.range(.85,1.15),.105,0,0),a.toTemplate("staghorn")}function zn(n,t,e,s){const o=new jt,a=n.range(.35,.62),r=n.range(.62,.95),i=4,l=14,c=et(t,.45);o.tube([0,-.25,0],[0,a,0],.11,.085,7,c,c,0,.05);const u=o.pos.length/3;for(let m=0;m<=i;m++){const f=m/i,g=r*Math.pow(f,.82)+.015;for(let w=0;w<l;w++){const y=w/l*$,b=1+.14*Math.sin(y*3+n.range(0,.4))*f+.05*Math.cos(y*5),M=g*b,A=Math.cos(y)*M,S=Math.sin(y)*M,k=.035*Math.sin(f*15+y*2)*(.25+.75*f),C=a+.1*Math.sin(f*Math.PI)-.12*f*f+.05*Math.sin(y*4)*f+k,z=F(F(t,e,Math.pow(f,1.8)),et(t,.72),.22*(.5+.5*Math.sin(y*7+f*9))*f),x=Mt([Math.cos(y)*f*.35,1,Math.sin(y)*f*.35]);o.vert([A,C,S],x,et(z,.92+.16*f),[0,0,0],f)}}for(let m=0;m<i;m++)for(let f=0;f<l;f++){const g=(f+1)%l,w=u+m*l+f,y=u+m*l+g,b=u+(m+1)*l+f,M=u+(m+1)*l+g;o.idx.push(w,M,b,w,y,M)}const v=o.pos.length/3;for(let m=1;m<=i;m++){const f=m/i,g=r*Math.pow(f,.82)+.015;for(let w=0;w<l;w++){const y=w/l*$,b=1+.14*Math.sin(y*3+.2)*f+.05*Math.cos(y*5),M=g*b,A=Math.cos(y)*M,S=Math.sin(y)*M,k=a+.1*Math.sin(f*Math.PI)-.12*f*f-.075-.02*f,C=m===i?F(s,e,.3):s;o.vert([A,k,S],Mt([Math.cos(y)*.25,-1,Math.sin(y)*.25]),C,[0,0,0],f)}}const h=i;for(let m=0;m<h-1;m++)for(let f=0;f<l;f++){const g=(f+1)%l,w=v+m*l+f,y=v+m*l+g,b=v+(m+1)*l+f,M=v+(m+1)*l+g;o.idx.push(w,M,b,w,y,M)}const d=u+i*l,p=v+(h-1)*l;for(let m=0;m<l;m++){const f=(m+1)%l,g=d+m,w=d+f,y=p+m,b=p+f;o.idx.push(g,y,b,g,b,w)}return o.toTemplate("table")}function Pn(n,t,e){const s=new jt,o=n.range(.42,.72),a=n.range(.32,.55),r=n.range(0,$);return s.blob([0,a*.35,0],[o,a,o*n.range(.85,1.1)],2,i=>{const l=.5+.5*Math.sin(i.x*13+i.y*8+Math.sin(i.z*9+r)*2.2+i.z*11),c=Math.pow(l,1.6),u=.78+.3*V(i.y*.5+.5,0,1);return et(F(t,e,c),u)},void 0,0,i=>1+.045*Math.sin(i.x*15+i.y*9+Math.sin(i.z*11+r)*2.4)),s.toTemplate("brain")}function Xe(n,t,e,s){const o=new jt,a=4,r=n.range(.75,1.1),i=(l,c,u,v,h)=>{const d=[l[0]+c[0]*u+n.sym()*.03,l[1]+c[1]*u,l[2]+c[2]*u+n.sym()*.015],p=h/(a+1),m=F(t,e,p*.7+.1),f=F(t,e,p*.7+.45),g=h===a-1&&s?s:[0,0,0];if(o.tube(l,d,v,v*.72,3,m,f,p*1.2,p*1.2+.25,[0,0,0],g),h>=a)return;const w=2+(n.next()<.5?1:0);for(let y=0;y<w;y++){const b=.55-h*.06,M=Mt([c[0]+n.sym()*b+c[0]*.1,c[1]+n.sym()*.12+.22,c[2]+n.sym()*b*.22]);i(d,M,u*n.range(.7,.84),v*.8,h+1)}};return i([0,-.1,0],Mt([0,1,0]),r*.36,.04,0),o.toTemplate("seafan")}function Dn(n,t,e){const s=new jt,o=3+n.int(3),a=et(t,.32);for(let r=0;r<o;r++){const i=n.range(0,$),l=r===0?0:n.range(.14,.32),c=Math.cos(i)*l,u=Math.sin(i)*l,v=r===0?n.range(1.05,1.65):n.range(.55,1.25),h=n.range(.085,.14),d=n.range(.08,.24),p=[c+Math.cos(i)*d*v,v,u+Math.sin(i)*d*v],m=F(t,e,.85);s.tube([c,-.15,u],[c+(p[0]-c)*.5,v*.5,u+(p[2]-u)*.5],h*.82,h*.95,7,a,t,0,.35),s.tube([c+(p[0]-c)*.5,v*.5,u+(p[2]-u)*.5],p,h*.95,h*1.12,7,t,m,.35,.7),s.tube([p[0],p[1]-.08,p[2]],[p[0]-(p[0]-c)*.25,p[1]-.55,p[2]-(p[2]-u)*.25],h*.86,h*.5,7,et(a,.5),[.004,.004,.004],.7,.35)}return s.toTemplate("sponge")}function Rn(n,t=5){const e=new jt,s=9;for(let o=0;o<t;o++){const a=n.range(0,$),r=Math.cos(a)*n.range(.05,.42),i=Math.sin(a)*n.range(.05,.42),l=n.range(3.4,6.4)*(o===0?1.12:1),c=n.range(.075,.125),u=n.range(-1.1,1.1),v=n.range(0,$),h=n.range(.1,.28),d=n.range(0,$),p=e.pos.length/3;for(let m=0;m<=s;m++){const f=m/s,g=f*l-.2,w=Math.sin(f*6+d)*.055*l*f,y=r+Math.cos(v)*h*l*f*f+Math.cos(v+1.6)*w,b=i+Math.sin(v)*h*l*f*f+Math.sin(v+1.6)*w,M=c*(.3+.95*Math.sin(Math.min(1,f*1.1)*Math.PI)+.2*f),A=u*f*2.6+n.sym()*.08,S=Math.cos(A)*M,k=Math.sin(A)*M,C=F(I.kelpDark,I.kelpMid,V(f*1.4,0,1)),z=F(C,I.kelpGold,V((f-.55)*2,0,1)),x=Mt([-Math.sin(A),.25,Math.cos(A)]),T=Math.pow(f,1.35)*1.55;e.vert([y-S,g,b-k],x,z,[0,0,0],T),e.vert([y+S,g,b+k],x,z,[0,0,0],T)}for(let m=0;m<s;m++){const f=p+m*2;e.idx.push(f,f+2,f+3,f,f+3,f+1)}}return e.toTemplate("kelp")}function Ln(n,t=7){const e=new jt,s=3;for(let o=0;o<t;o++){const a=n.range(0,$),r=Math.cos(a)*n.range(.02,.3),i=Math.sin(a)*n.range(.02,.3),l=n.range(.5,1.15),c=n.range(.035,.06),u=n.range(0,$),v=e.pos.length/3;for(let h=0;h<=s;h++){const d=h/s,p=d*l-.05,m=r+Math.sin(u)*.25*l*d*d,f=i+Math.cos(u)*.25*l*d*d,g=c*(1-.7*d),w=Mt([-Math.sin(u),.2,Math.cos(u)]),y=F(I.kelpDark,I.grass,.35+.6*d);e.vert([m-g,p,f],w,y,[0,0,0],Math.pow(d,1.3)*.9),e.vert([m+g,p,f],w,y,[0,0,0],Math.pow(d,1.3)*.9)}for(let h=0;h<s;h++){const d=v+h*2;e.idx.push(d,d+2,d+3,d,d+3,d+1)}}return e.toTemplate("grass")}function Bs(n,t=I.rock){const e=new jt,s=n.range(.5,1.1),o=n.range(.35,.7),a=n.range(.5,1.05),r=n.range(0,$),i=et(t,.62);return e.blob([0,o*.34,0],[s,o,a],2,l=>{const c=.5+.5*Math.sin(l.x*3.1+r)*Math.cos(l.z*2.7-r)+.25*Math.sin(l.y*4.2+r*2),u=V(.74+.42*c+.22*V(l.y,-.5,1),.55,1.4),v=V(.5+.5*Math.sin(l.x*6.3+l.z*4.1+r*3),0,1),h=V(.5+.5*Math.sin(l.x*2.1-l.z*3.3+r*1.7+l.y*2.6),0,1);return et(F(F(i,t,V(.42+.5*l.y,0,1)),I.stoneAlgae,v*.3+h*.18),u)},void 0,0,l=>1+.3*Math.sin(l.x*2.3+r)+.2*Math.sin(l.z*3.7+r*1.7)+.15*Math.sin(l.y*5.1+l.x*4.3)+.11*Math.sin(l.z*8.1+r)+.07*Math.sin(l.x*11.3+l.y*9.7+r*1.3)),e.toTemplate("rock")}function In(n,t,e,s,o,a=.5){const r=I.stone,i=I.stoneAlgae,l=s;n.tube([e[0],e[1]-.7,e[2]],[e[0],e[1]+.32,e[2]],a*1.34,a*1.26,8,et(r,.55),F(r,i,.35),0,0,[0,0,0]);const c=e[1]+.32;if(o){const h=Math.max(.9,l*t.range(.35,.72)),d=3;for(let p=0;p<d;p++){const m=p/d,f=(p+1)/d,g=a*(1-.08*m),w=a*(1-.08*f);n.tube([e[0]+t.sym()*.02,c+h*m,e[2]+t.sym()*.02],[e[0]+t.sym()*.1*f,c+h*f,e[2]+t.sym()*.1*f],g,w*(p===d-1?.82:1),10,F(r,i,V(.55-m*.9,0,.6)),F(r,i,V(.45-f*.9,0,.5)),0,0)}return}const u=4;for(let h=0;h<u;h++){const d=h/u,p=(h+1)/u,m=a*(1-.1*d)+.03*Math.sin(d*Math.PI),f=a*(1-.1*p)+.03*Math.sin(p*Math.PI);n.tube([e[0],c+l*d,e[2]],[e[0],c+l*p,e[2]],m,f,12,F(r,i,V(.5-d*1.4,0,.55)),F(r,i,V(.45-p*1.4,0,.5)),0,0),n.tube([e[0],c+l*p-.02,e[2]],[e[0],c+l*p+.03,e[2]],f*1.045,f*1.045,12,et(r,.72),et(r,.8),0,0)}const v=c+l;n.tube([e[0],v,e[2]],[e[0],v+.28,e[2]],a*.95,a*1.4,12,r,F(r,i,.18),0,0),n.tube([e[0],v+.28,e[2]],[e[0],v+.5,e[2]],a*1.52,a*1.52,4,et(r,.92),F(r,[1,1,1],.1),0,0)}function Gs(n,t,e,s,o,a){const r=I.bone,i=7;let l=[e[0],e[1],e[2]];for(let c=1;c<=i;c++){const u=c/i,v=u*a,h=e[0]+s*Math.sin(v)*o*(.55+.25*u),d=e[1]+u*o*(1-.32*u)-.35*u*u,p=e[2]+t.sym()*.12*u+u*u*o*.22,m=[h,d,p],f=.15*(1-u*.72)+.035,g=.15*(1-(c+1)/i*.72)+.03,w=F(I.boneDark,r,V(.45+u*.6,0,1)),y=F(I.boneDark,r,V(.45+(u+.1)*.6,0,1));n.tube(l,m,f,g,6,w,y,0,0),l=m}}function Ws(n,t,e,s,o,a,r){const i=Mt(e),l=[t[0]+i[0]*s,t[1]+i[1]*s,t[2]+i[2]*s],c=[t[0]+i[0]*s*.72,t[1]+i[1]*s*.72,t[2]+i[2]*s*.72];n.tube(t,c,o,o*.94,6,F(a,[1,1,1],.15),a,0,0,r,r),n.tube(c,l,o*.94,.008,6,a,F(a,[1,1,1],.4),0,0,r,et(r,.6))}function io(n,t){let e=0,s=0;for(const d of t){const p=n[d.tpl];e+=p.pos.length/3,s+=p.idx.length}const o=new Float32Array(e*3),a=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e*3),l=new Float32Array(e),c=new Uint32Array(s);let u=0,v=0;for(const d of t){const p=n[d.tpl],m=d.scale??1,f=d.yaw??0,g=d.tiltX??0,w=d.tiltZ??0,y=Math.cos(f),b=Math.sin(f),M=Math.cos(g),A=Math.sin(g),S=Math.cos(w),k=Math.sin(w),C=y*S+b*A*k,z=-y*k+b*A*S,x=b*M,T=M*k,P=M*S,R=-A,B=-b*S+y*A*k,G=b*k+y*A*S,N=y*M,U=d.tint?d.tint[0]:1,O=d.tint?d.tint[1]:1,q=d.tint?d.tint[2]:1,X=d.swayMul??1,E=d.emitMul??1,_=p.pos.length/3;for(let W=0;W<_;W++){const K=p.pos[W*3]*m,nt=p.pos[W*3+1]*m,Y=p.pos[W*3+2]*m,at=(u+W)*3;o[at]=C*K+z*nt+x*Y+d.x,o[at+1]=T*K+P*nt+R*Y+d.y,o[at+2]=B*K+G*nt+N*Y+d.z;const At=p.nor[W*3],Nt=p.nor[W*3+1],ut=p.nor[W*3+2];a[at]=C*At+z*Nt+x*ut,a[at+1]=T*At+P*Nt+R*ut,a[at+2]=B*At+G*Nt+N*ut;const qt=.74+.26*Math.min(1,Math.max(0,nt*m/1.1+.1));r[at]=p.col[W*3]*U*qt,r[at+1]=p.col[W*3+1]*O*qt,r[at+2]=p.col[W*3+2]*q*qt,i[at]=p.emit[W*3]*E,i[at+1]=p.emit[W*3+1]*E,i[at+2]=p.emit[W*3+2]*E,l[u+W]=p.sway[W]*X}for(let W=0;W<p.idx.length;W++)c[v+W]=p.idx[W]+u;u+=_,v+=p.idx.length}const h=new Xt;return h.setAttribute("position",new H(o,3)),h.setAttribute("normal",new H(a,3)),h.setAttribute("aColor",new H(r,3)),h.setAttribute("aEmit",new H(i,3)),h.setAttribute("aSway",new H(l,1)),h.setIndex(new H(c,1)),h.computeBoundingSphere(),h}function En(n){const t=c=>new Ot(n*7919+c*104729+17),e=[],s=c=>(e.push(c),e.length-1),o={staghorn:[],table:[],brain:[],seafan:[],seafanGlow:[],sponge:[],kelp:[],grass:[],rock:[],rockDark:[],staghornGlow:[]};o.staghorn.push(s($t(t(1),I.roseBase,I.roseTip,2))),o.staghorn.push(s($t(t(2),I.amberBase,I.amberTip,2))),o.staghorn.push(s($t(t(3),I.tealBase,I.tealTip,2))),o.staghorn.push(s($t(t(4),I.violetBase,I.violetTip,3))),o.staghorn.push(s($t(t(5),I.creamBase,I.creamTip,2))),o.staghorn.push(s($t(t(6),I.roseBase,I.creamTip,3))),o.staghornGlow.push(s($t(t(7),I.tealBase,I.tealTip,2,[.08,1.25,1.8]))),o.staghornGlow.push(s($t(t(8),I.violetBase,I.violetTip,2,[.65,.45,1.9]))),[[D(128,94,62),D(198,164,118),D(64,46,30)],[D(64,102,92),D(128,174,158),D(30,52,48)],[D(86,72,106),D(152,132,178),D(42,34,56)],[D(128,64,60),D(194,124,104),D(58,28,28)],[D(134,118,94),D(200,186,158),D(62,54,44)]].forEach((c,u)=>o.table.push(s(zn(t(20+u),c[0],c[1],c[2])))),[[D(108,112,72),D(172,172,116)],[D(134,94,70),D(198,152,118)],[D(94,104,112),D(156,170,176)],[D(116,84,100),D(180,144,164)]].forEach((c,u)=>o.brain.push(s(Pn(t(40+u),c[0],c[1])))),[[et(I.fanRed,.45),I.fanRed],[et(I.fanGold,.45),I.fanGold],[et(I.fanViolet,.45),I.fanViolet],[et(I.roseBase,.45),I.roseTip]].forEach((c,u)=>o.seafan.push(s(Xe(t(60+u),c[0],c[1])))),o.seafanGlow.push(s(Xe(t(70),et(I.tealBase,.45),I.glowCyan,[.06,1.3,1.9]))),o.seafanGlow.push(s(Xe(t(71),et(I.violetBase,.45),I.glowViolet,[.75,.45,2]))),[[I.spongeOrange,I.spongeYellow],[I.spongeViolet,D(204,186,216)],[I.spongeYellow,D(224,212,176)],[I.spongeOrange,D(222,184,140)]].forEach((c,u)=>o.sponge.push(s(Dn(t(80+u),c[0],c[1]))));for(let c=0;c<3;c++)o.kelp.push(s(Rn(t(90+c),8+c*2)));for(let c=0;c<2;c++)o.grass.push(s(Ln(t(95+c),6+c*2)));for(let c=0;c<4;c++)o.rock.push(s(Bs(t(100+c),I.rock)));for(let c=0;c<3;c++)o.rockDark.push(s(Bs(t(110+c),I.rockDark)));return{templates:e,ids:o}}function Kt(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function Qt(n,t){return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}function de(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class ys{pos=[];nor=[];col=[];tail=[];fin=[];phase=[];idx=[];vert(t,e,s,o=0,a=0,r=0){const i=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.tail.push(o),this.fin.push(a),this.phase.push(r),i}tri(t,e,s,o,a,r,i,l,c,u){const v=u??Kt(de(Qt(e,t),Qt(s,t))),h=this.pos.length/3;this.vert(t,v,o,i[0],l[0],c),this.vert(e,v,a,i[1],l[1],c),this.vert(s,v,r,i[2],l[2],c),this.idx.push(h,h+1,h+2)}quad(t,e,s,o,a,r,i,l,c,u,v){const h=Kt(de(Qt(e,t),Qt(o,t))),d=this.pos.length/3;this.vert(t,h,a,c[0],u[0],v),this.vert(e,h,r,c[1],u[1],v),this.vert(s,h,i,c[2],u[2],v),this.vert(o,h,l,c[3],u[3],v),this.idx.push(d,d+1,d+2,d,d+2,d+3)}tube(t,e,s,o,a,r,i,l=0,c=0,u=0,v=0,h=0){const d=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],p=Math.hypot(d[0],d[1],d[2]);if(p<1e-5)return;const m=[d[0]/p,d[1]/p,d[2]/p],f=Math.abs(m[1])<.92?[0,1,0]:[1,0,0],g=Kt(de(m,f)),w=de(m,g),y=this.pos.length/3;for(let b=0;b<2;b++){const M=b===0?t:e,A=b===0?s:o,S=b===0?r:i,k=b===0?c:u,C=b===0?v:h;for(let z=0;z<a;z++){const x=z/a*$,T=Math.cos(x),P=Math.sin(x),R=[g[0]*T+w[0]*P,g[1]*T+w[1]*P,g[2]*T+w[2]*P];this.vert([M[0]+R[0]*A,M[1]+R[1]*A,M[2]+R[2]*A],R,S,k,C,l)}}for(let b=0;b<a;b++){const M=(b+1)%a,A=y+b,S=y+M,k=y+a+b,C=y+a+M;this.idx.push(A,k,C,A,C,S)}}blob(t,e,s,o,a=0,r,i=0,l){const c=new to(1,s),u=c.getAttribute("position"),v=c.getAttribute("normal"),h=this.pos.length/3;for(let p=0;p<u.count;p++){const m=Kt([u.getX(p),u.getY(p),u.getZ(p)]),f={x:m[0],y:m[1],z:m[2]},g=l?l(f):1,w=[t[0]+m[0]*e[0]*g,t[1]+m[1]*e[1]*g,t[2]+m[2]*e[2]*g],y={x:w[0],y:w[1],z:w[2]},b=Kt([v.getX(p),v.getY(p),v.getZ(p)]);this.vert(w,b,o(f,y),a,r?r(f):0,i)}const d=c.getIndex();if(d)for(let p=0;p<d.count;p++)this.idx.push(h+d.getX(p));else for(let p=0;p<u.count;p++)this.idx.push(h+p);c.dispose()}toTemplate(){return{pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),tail:new Float32Array(this.tail),fin:new Float32Array(this.fin),phase:new Float32Array(this.phase),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}function ce(n,t){const{L:e,W:s,H:o,back:a,side:r,belly:i,fin:l}=t,c=t.phase??0,u=t.finScale??1,v=7,h=10,d=E=>-e*.5+E*e,p=E=>(s*(.2+.8*Math.sin(Math.PI*V(E,0,1)))*(1-.52*E*E*E)+.012*s)*1,m=E=>o*(.22+.78*Math.sin(Math.PI*V(E,0,1)))*(1-.34*E*E*E)+.012*o,f=E=>o*(.18+.62*Math.sin(Math.PI*V(E,0,1)))*(1-.3*E*E*E)+.012*o,g=(E,_)=>{const W=Math.sin(_),K=W>=0?m(E)*W:f(E)*W;return[p(E)*Math.cos(_),K,d(E)]},w=(E,_)=>{const W=Math.sin(_),K=a,nt=r??F(a,i,.55);let Y;W>0?Y=F(F(a,nt,.35),K,V(W*1.1,0,1)):Y=F(F(a,nt,.55),i,V(-W*1.25-.05,0,1));const at=Math.exp(-Math.pow((W+.1)/.28,2));if(Y=F(Y,F(r,i,.35),at*.35),t.pattern){const At=t.pattern(E,_);At&&(Y=At)}return Y},y=n.pos.length/3,b=.01;for(let E=0;E<=h;E++){const _=E/h;for(let W=0;W<=v;W++){const K=W/v*$,nt=g(_,K),Y=g(_,K+.04),at=g(_,K-.04),At=g(V(_+b,0,1),K),Nt=g(V(_-b,0,1),K),ut=Qt(Y,at),qt=Qt(At,Nt);let Bt=Kt(de(ut,qt));ut[0]===0&&ut[1]===0&&ut[2]===0&&(Bt=[Math.cos(K),Math.sin(K),0]),(Bt[2]>.96||_>.999)&&(Bt=Kt([Bt[0]*.4,Bt[1]*.4,1]));const we=Math.pow(1-_,1.7)*.92;n.vert(nt,Bt,w(_,K),we,0,c)}}const M=v+1;for(let E=0;E<h;E++)for(let _=0;_<v;_++){const W=y+E*M+_,K=W+1,nt=W+M,Y=nt+1;n.idx.push(W,nt,Y,W,Y,K)}const A=y+h*M,S=[0,0,d(1)+e*.035],k=n.vert(S,[0,0,1],w(1,1.5),0,0,c);for(let E=0;E<v;E++)n.idx.push(A+E,k,A+E+1);const C=(t.tailLen??.3)*e,z=o*2.25+.06*e,x=d(0)+.02*e,T=[0,m(0)*.9,x],P=[0,-f(0)*.9,x],R=[0,z*.62,x-C],B=[0,.02,x-C*.58],G=[0,-z*.56,x-C*.92],N=F(l,r,.25),U=F(l,i,.3),O=[1,0,0];n.tri(T,R,B,N,U,N,[.55,1.2,.95],[0,0,0],c,O),n.tri(T,B,P,N,N,N,[.55,.95,.55],[0,0,0],c,O),n.tri(P,G,B,N,U,N,[.55,1.2,.95],[0,0,0],c,O);const q=.56,X=[0,m(q)+o*.62*u,d(q)-e*.16];n.tri([0,m(q)-.01,d(q)+e*.08],X,[0,m(q-.16)-.01,d(q-.16)],N,U,N,[.35,.5,.55],[0,.25,0],c,O);for(const E of[-1,1]){const W=[E*p(.62)*.9,-o*.1,d(.62)],K=[E*p(.62-.12)*.9,-o*.18,d(.62-.14)],nt=[E*(p(.62)+s*2.6*u+.03*e),-o*.3,d(.62-.24)];n.tri(W,nt,K,F(r,l,.4),U,N,[.4,.75,.45],[0,.95,.1],c)}o>s*1.6&&n.tri([0,-f(.42)+.01,d(.42)],[0,-f(.42)-o*.5,d(.42)-e*.1],[0,-f(.3)+.01,d(.3)],N,U,N,[.45,.55,.6],[0,.2,0],c,O)}const je={back:D(30,78,116),side:D(160,192,208),belly:D(240,246,246),fin:D(110,146,170)},Fn={back:D(230,74,44),side:D(255,128,88),belly:D(255,184,150),fin:D(255,96,140)},Nn={back:D(238,178,22),side:D(252,212,54),belly:D(255,232,118),fin:D(250,206,48)},Bn={back:D(26,132,128),side:D(72,188,162),belly:D(232,126,132),fin:D(90,208,184)},Gn={back:D(82,92,100),side:D(140,148,152),belly:D(232,234,230),fin:D(96,104,110)},Yt={back:D(26,40,58),side:D(58,76,96),belly:D(202,212,218),fin:D(214,222,224)};function $e(n){const t=new ys;if(n==="sardine")ce(t,{L:.34,W:.05,H:.07,...je,tailLen:.34,finScale:.8,pattern:e=>Math.sin(e*3)>.86?F(je.back,je.side,.3):null});else if(n==="anthias")ce(t,{L:.24,W:.05,H:.082,...Fn,tailLen:.36,finScale:1});else if(n==="tang")ce(t,{L:.27,W:.036,H:.15,...Nn,tailLen:.3,finScale:1.25,pattern:(e,s)=>Math.sin(s)>.25&&e>.55&&Math.sin(e*42)>.7?D(60,46,12):null});else if(n==="parrotfish")ce(t,{L:.62,W:.115,H:.17,...Bn,tailLen:.3,finScale:1.1,pattern:(e,s)=>e>.86?D(232,216,196):Math.sin(s)>.15&&Math.sin(e*9+s*2)>.72?D(230,108,128):null});else if(n==="shark")ce(t,{L:2.7,W:.24,H:.3,...Gn,tailLen:.36,finScale:1.5,pattern:(e,s)=>{const o=Math.sin(s);return e>.02&&e<.2&&o<-.1?D(34,38,42):e>.52&&e<.79&&o>-.05&&o<.55&&Math.sin(e*150)>.3?D(38,44,50):null}});else{const e={L:12.5,W:1.75,H:1.85,...Yt,tailLen:.01,finScale:.1};ce(t,{...e,finScale:.25,pattern:(r,i)=>{const l=Math.sin(i);if(l<-.25){const c=.5+.5*Math.sin(i*46);return F(Yt.belly,D(150,166,176),c*.22*(1-r*.4))}return r>.82&&l>.15?F(Yt.back,D(140,152,164),.35):r>.7&&Math.sin(r*190+i*8)>.86?D(196,202,200):null}});const s=-6.25,o=F(Yt.fin,Yt.back,.25),a=F(Yt.fin,Yt.belly,.2);for(const r of[-1,1]){const i=[0,0,s+.3],l=[r*.45,0,s-.2],c=[r*2.6,.04,s-.95],u=[.02*r,0,s-.52],v=[0,1,0];t.tri(i,l,c,o,a,a,[1.35,1.25,1.45],[0,0,0],0,v),t.tri(i,c,u,o,a,o,[1.35,1.45,1.2],[0,0,0],0,v)}for(const r of[-1,1]){const i=[r*1.55,-.45,1.6],l=[r*1.6,-.5,.7],c=[r*3.1,-.85,.4],u=[r*4.6,-1.05,.25],v=F(Yt.fin,Yt.belly,.3),h=D(226,232,232);t.tri(i,l,c,v,v,h,[.25,.25,.2],[0,0,.55],0),t.tri(l,u,c,v,h,h,[.25,.15,.2],[0,1,.55],0)}}return t.toTemplate()}function Wn(){const n=new ys,t=2.35,e=12,s=6,o=D(18,26,40),a=D(64,82,104),r=D(212,220,224),i=D(36,48,66),l=g=>-.25-1.15*g*g,c=g=>1.85*Math.sqrt(Math.max(.04,1-.94*g*g)),u=(g,w,y)=>{const b=c(g),M=l(g)+(w-.5)*2*b,A=Math.abs(g),S=Math.sin(Math.PI*w),k=(y?.2:-.15)*(.35+.65*Math.sqrt(Math.max(0,1-g*g*.96)))*(.4+.6*S),C=.1*(w-.5)*A;return[g*t,k+C,M]},v=(g,w)=>{const y=Math.abs(g),b=Math.exp(-Math.pow((y-(.18+.25*(1-w)))/.07,2))*(w>.42?1:0),M=.5+.5*Math.sin(g*13+w*9)*Math.sin(g*7-w*11);let A=F(o,a,.12+.28*M);return A=F(A,D(150,168,184),b*.55),A=F(A,i,Math.pow(y,3)*.4),A},h=(g,w)=>{const y=Math.abs(g),b=Math.exp(-Math.pow((y-.62)/.09,2))*Math.exp(-Math.pow((w-.5)/.2,2));return F(r,D(96,110,124),b*.5+Math.pow(y,4)*.35)},d=g=>{const w=n.pos.length/3,y=g?v:h;for(let M=0;M<=e;M++){const A=-1+2*M/e;for(let S=0;S<=s;S++){const k=S/s,C=u(A,k,g),z=u(V(A+.01,-1,1),k,g),x=u(V(A-.01,-1,1),k,g),T=u(A,V(k+.02,0,1),g),P=u(A,V(k-.02,0,1),g);let R=Kt(de(Qt(z,x),Qt(T,P)));g||(R=[-R[0],-R[1],-R[2]]),R[1]*(g?1:-1)<0&&(R=[-R[0],-R[1],-R[2]]);const B=Math.pow(Math.abs(A),1.25),G=.12*Math.pow(Math.abs(A),1.6);n.vert(C,R,y(Math.abs(A)*Math.sign(A),k),G,B,0)}}const b=s+1;for(let M=0;M<e;M++)for(let A=0;A<s;A++){const S=w+M*b+A,k=S+b,C=S+1,z=k+1;g?n.idx.push(S,k,z,S,z,C):n.idx.push(S,z,k,S,C,z)}};d(!0),d(!1);for(const g of[-1,1]){const w=[g*.34,0,1.15],y=[g*.42,-.06,1.9];n.tube(w,y,.11,.035,5,F(o,a,.3),i,0,.05,.15,.1,.4)}const p=[0,.02,-1.35],m=[0,.05,-2.5],f=[.05,-.02,-3.9];return n.tube(p,m,.055,.03,5,o,i,0,.2,.55,0,0),n.tube(m,f,.03,.008,5,i,i,0,.55,1,0,0),n.toTemplate()}function _n(){const n=new ys,t=D(104,86,48),e=D(58,48,28),s=D(164,142,82),o=D(116,108,70),a=D(168,156,108);n.blob([0,.08,0],[.52,.26,.68],2,i=>{if(i.y<-.2)return F(D(204,194,158),D(140,132,102),.4);const l=.5+.5*Math.sin(i.x*9.5)*Math.sin(i.z*8.5+i.x*3),c=Math.pow(V(Math.abs(i.z),0,1),2.2);let u=F(e,t,V(i.y*.8+.3+l*.4,0,1));return u=F(u,s,Math.pow(l,2)*.55+c*.25),u},0,void 0,0,i=>1+.035*Math.sin(i.x*10)*Math.sin(i.z*9)),n.tube([0,.04,.55],[0,.12,.86],.13,.115,6,o,F(o,a,.4),0,.05,.1,0,0),n.blob([0,.14,.98],[.135,.115,.185],1,i=>F(F(o,a,.45),D(214,204,170),V(-i.y*.6+.1,0,.7)),.08),n.tube([0,.02,-.62],[0,-.02,-.9],.07,.02,5,o,Vn(o),0,.1,.3,0,0);const r=(i,l,c,u,v,h,d,p)=>{const m=[i*c,-.04,l+h*.5],f=[i*c,-.05,l-h*.5],g=[i*(c+u),-.09,l+v+h*.18],w=[i*(c+u),-.1,l+v-h*.22],y=F(o,a,.3),b=F(a,s,.4);n.quad(m,f,w,g,y,y,b,b,[.1,.1,.2,.2],[d,d,p,p],0)};return r(1,.34,.44,.95,-.35,.34,.15,1),r(-1,.34,.44,.95,-.35,.34,.15,1),r(1,-.5,.3,.5,-.42,.26,.15,.85),r(-1,-.5,.3,.5,-.42,.26,.15,.85),n.toTemplate()}function Vn(n){return et(n,.5)}function On(n){const t=new Ot(n*911+5),e=[],s=[],o=[],a=[],r=[],i=[],l=[],c=(v,h,d,p,m,f)=>{const g=e.length/3;return e.push(v[0],v[1],v[2]),s.push(h[0],h[1],h[2]),o.push(d[0],d[1],d[2]),a.push(p[0],p[1],p[2]),r.push(m),i.push(f),g},u=3+t.int(2);for(let v=0;v<u;v++){const h=v===0?0:t.range(-1.5,1.5),d=v===0?0:t.range(-1.5,1.5),p=v===0?0:t.range(-.9,.9),m=t.range(.3,.5),f=m*t.range(.8,1.05),g=t.range(0,$),w=t.next()<.3,y=w?D(236,176,168):D(146,202,228),b=w?[.95,.42,.62]:[.14,.85,1.35],M=5,A=10,S=e.length/3;for(let x=0;x<=M;x++){const T=x/M;for(let P=0;P<=A;P++){const R=P/A*$,B=m*Math.sin(T*Math.PI*.5)+.001,G=f*Math.cos(T*Math.PI*.5)*.95+.02,N=T*Math.PI*.5,U=Kt([Math.cos(R)*Math.cos(N),Math.sin(N),Math.sin(R)*Math.cos(N)]),O=Math.pow(T,2.5),q=F(y,[.85,.95,1],.3*(1-T)),X=[b[0]*(.25+O*1.3),b[1]*(.25+O*1.3),b[2]*(.25+O*1.3)];c([h+Math.cos(R)*B,p+G,d+Math.sin(R)*B],U,q,X,g,0)}}const k=A+1;for(let x=0;x<M;x++)for(let T=0;T<A;T++){const P=S+x*k+T,R=P+1,B=P+k,G=B+1;l.push(P,B,G,P,G,R)}const C=e.length/3;for(let x=0;x<=2;x++){const T=x/2;for(let P=0;P<=A;P++){const R=P/A*$,B=m*.92*T,G=f*.35*(1-T*T)-.02;c([h+Math.cos(R)*B,p+G,d+Math.sin(R)*B],[0,-1,0],F(y,[1,1,1],.3),[b[0]*.5,b[1]*.5,b[2]*.5],g,0)}}for(let x=0;x<2;x++)for(let T=0;T<A;T++){const P=C+x*k+T,R=P+1,B=P+k,G=B+1;l.push(P,G,B,P,R,G)}const z=9;for(let x=0;x<z;x++){const T=x/z*$+t.range(-.15,.15),P=m*t.range(.62,.98),R=t.range(1,1.9),B=h+Math.cos(T)*P,G=d+Math.sin(T)*P,N=4,U=e.length/3,O=t.range(.018,.032),q=F(y,[1,1,1],.25),X=[b[0]*.7,b[1]*.7,b[2]*.7];for(let E=0;E<=N;E++){const _=E/N,W=p-.02-_*R,K=O*(1-_*.55),nt=.05*Math.sin(_*5+x)*_,Y=_;c([B-K,W,G+nt],[1,0,0],q,X,g,Y),c([B+K,W,G+nt],[1,0,0],q,X,g,Y)}for(let E=0;E<N;E++){const _=U+E*2;l.push(_,_+2,_+3,_,_+3,_+1)}}for(let x=0;x<4;x++){const T=x/4*$+.4,P=m*.35,R=t.range(.6,1.1),B=e.length/3,G=h+Math.cos(T)*P,N=d+Math.sin(T)*P,U=3;for(let O=0;O<=U;O++){const q=O/U,X=p-.03-q*R,E=.075*m*(1-q*.65)*2.2;c([G-E,X,N],[1,0,0],F(y,[1,1,1],.45),[b[0]*.45,b[1]*.45,b[2]*.45],g,q*.85),c([G+E,X,N],[1,0,0],F(y,[1,1,1],.45),[b[0]*.45,b[1]*.45,b[2]*.45],g,q*.85)}for(let O=0;O<U;O++){const q=B+O*2;l.push(q,q+2,q+3,q,q+3,q+1)}}}return{pos:new Float32Array(e),nor:new Float32Array(s),col:new Float32Array(o),emit:new Float32Array(a),phase:new Float32Array(r),tent:new Float32Array(i),idx:new Uint32Array(l),tris:l.length/3}}function Un(n,t,e,s,o=0){const a=new Ot(t),r=n.pos.length/3,i=n.idx.length,l=new Float32Array(r*e*3),c=new Float32Array(r*e*3),u=new Float32Array(r*e*3),v=new Float32Array(r*e),h=new Float32Array(r*e),d=new Float32Array(r*e),p=new Uint32Array(i*e);for(let f=0;f<e;f++){const[g,w,y]=a.unit(),b=Math.cbrt(a.next()),M=g*s[0]*b,A=w*s[1]*b*.8,S=y*s[2]*b,k=o+a.range(-.55,.55),C=a.range(-.12,.12),z=a.range(.82,1.18),x=a.range(0,$),T=Math.cos(k),P=Math.sin(k),R=Math.cos(C),B=Math.sin(C),G=T,N=P*B,U=P*R,O=0,q=R,X=-B,E=-P,_=T*B,W=T*R,K=f*r;for(let Y=0;Y<r;Y++){const at=n.pos[Y*3]*z,At=n.pos[Y*3+1]*z,Nt=n.pos[Y*3+2]*z,ut=(K+Y)*3;l[ut]=G*at+N*At+U*Nt+M,l[ut+1]=O*at+q*At+X*Nt+A,l[ut+2]=E*at+_*At+W*Nt+S;const qt=n.nor[Y*3],Bt=n.nor[Y*3+1],we=n.nor[Y*3+2];c[ut]=G*qt+N*Bt+U*we,c[ut+1]=O*qt+q*Bt+X*we,c[ut+2]=E*qt+_*Bt+W*we,u[ut]=n.col[Y*3],u[ut+1]=n.col[Y*3+1],u[ut+2]=n.col[Y*3+2],v[K+Y]=n.tail[Y]*(n.tail[Y]>.05||Math.abs(Nt)>.05,1),h[K+Y]=n.fin[Y],d[K+Y]=x+n.phase[Y]*.2}const nt=f*i;for(let Y=0;Y<i;Y++)p[nt+Y]=n.idx[Y]+K}const m=new Xt;return m.setAttribute("position",new H(l,3)),m.setAttribute("normal",new H(c,3)),m.setAttribute("aColor",new H(u,3)),m.setAttribute("aTail",new H(v,1)),m.setAttribute("aFin",new H(h,1)),m.setAttribute("aPhase",new H(d,1)),m.setIndex(new H(p,1)),m.computeBoundingSphere(),m}function Le(n){const t=new Xt;return t.setAttribute("position",new H(n.pos,3)),t.setAttribute("normal",new H(n.nor,3)),t.setAttribute("aColor",new H(n.col,3)),t.setAttribute("aTail",new H(n.tail,1)),t.setAttribute("aFin",new H(n.fin,1)),t.setAttribute("aPhase",new H(n.phase,1)),t.setIndex(new H(n.idx,1)),t.computeBoundingSphere(),t}function qn(n){const t=new Xt;return t.setAttribute("position",new H(n.pos,3)),t.setAttribute("normal",new H(n.nor,3)),t.setAttribute("aColor",new H(n.col,3)),t.setAttribute("aEmit",new H(n.emit,3)),t.setAttribute("aPhase",new H(n.phase,1)),t.setAttribute("aTent",new H(n.tent,1)),t.setIndex(new H(n.idx,1)),t.computeBoundingSphere(),t}const se={sardines:{fish:"sardine",count:78,spread:[2.6,1,3.3],look:{swimSpeed:14,swayAmp:.065,finAmp:.03,rimColor:[.36,.56,.72],specStrength:1.25,specPower:64}},anthias:{fish:"anthias",count:58,spread:[1.7,.85,1.7],look:{swimSpeed:15,swayAmp:.05,finAmp:.03,rimColor:[.72,.28,.14],specStrength:.8,specPower:42}},tang:{fish:"tang",count:12,spread:[1.5,.65,1.5],look:{swimSpeed:11,swayAmp:.055,finAmp:.05,rimColor:[.85,.64,.14],specStrength:.85,specPower:40}},parrotfish:{fish:"parrotfish",count:5,spread:[1.9,.55,1.9],look:{swimSpeed:9,swayAmp:.09,finAmp:.06,rimColor:[.2,.58,.52],specStrength:.95,specPower:36}}},_s={manta:{swimSpeed:1.55,swayAmp:.14,finAmp:.62,rimColor:[.26,.42,.58],specStrength:.7,specPower:30},shark:{swimSpeed:2.7,swayAmp:.36,finAmp:.14,rimColor:[.36,.46,.56],specStrength:.6,specPower:28},turtle:{swimSpeed:1.85,swayAmp:.05,finAmp:.3,rimColor:[.42,.36,.2],specStrength:.4,specPower:22},whale:{swimSpeed:1.05,swayAmp:.95,finAmp:.55,rimColor:[.22,.44,.62],specStrength:.5,specPower:20}};class Yn{single=new Map;schoolMats=new Map;singleMats=new Map;jellyMat;jellyGeos;geos;constructor(t){for(const i of Object.keys(se))this.schoolMats.set(i,Ps(t,se[i].look)),this.single.set(se[i].fish,$e(se[i].fish));for(const i of Object.keys(_s))this.singleMats.set(i,Ps(t,_s[i]));this.jellyMat=Xo(t),this.jellyGeos=[11,23,37,51].map(i=>qn(On(i)));const e=new Map;for(const i of Object.keys(se)){const l=se[i].fish;e.has(l)||e.set(l,this.single.get(l))}const s=$e("shark"),o=$e("whale"),a=Wn(),r=_n();this.geos={shark:Le(s),whale:Le(o),manta:Le(a),turtle:Le(r)}}makeSchool(t,e){const s=se[t],o=this.single.get(s.fish),a=Un(o,e,s.count,s.spread),r=new wt(a,this.schoolMats.get(t));return r.matrixAutoUpdate=!0,r}makeSingle(t){const e=this.geos[t],s=new wt(e,this.singleMats.get(t));return s.frustumCulled=!1,s}makeJelly(t){const e=new wt(this.jellyGeos[t%this.jellyGeos.length],this.jellyMat);return e.renderOrder=5,e}}function Vs(n,t){return`${n},${t}`}const Ze=n=>n|0;function gt(n,t,e,s,o){return ue(n^49734321,Ze(t)*73856093+Ze(s)*83492791,Ze(e)*19349663,o)}const Hn={reef:{staghorn:11,table:6,brain:6,seafan:7,sponge:6,kelp:0,grass:8,rock:6,glow:0},kelp:{staghorn:4,table:1,brain:3,seafan:6,sponge:5,kelp:28,grass:7,rock:6,glow:0},dropoff:{staghorn:6,table:2,brain:4,seafan:13,sponge:11,kelp:4,grass:4,rock:9,glow:0},abyss:{staghorn:0,table:0,brain:0,seafan:0,sponge:12,kelp:0,grass:0,rock:10,glow:22},vents:{staghorn:0,table:0,brain:0,seafan:0,sponge:9,kelp:0,grass:0,rock:10,glow:16}},Ie={staghorn:6,staghornGlow:2,table:5,brain:4,seafan:4,seafanGlow:2,sponge:4,kelp:3,grass:2,rock:4,rockDark:3};function ws(n,t,e,s=1){const o=It,a=x=>Math.max(0,Math.round(x*s)),r=n*o,i=t*o,l=r+o/2,c=i+o/2,u=gs(l,c,e),v=-ot(l,c,e),h=Hn[u],d=[],p=[],m=Math.abs(l)<60&&Math.abs(c)<60;let f=0;const g=(x,T,P,R,B,G,N,U,O)=>{for(let q=0;q<T;q++){f++;const X=r+(.05+.9*gt(e,n,t,f,11))*o,E=i+(.05+.9*gt(e,n,t,f,12))*o;if(Math.hypot(X,E)<3.2)continue;const _=ot(X,E,e),W=-_;if(W<B||W>G||Ke(X,E,e)>R)continue;const K=Math.floor(gt(e,n,t,f,13)*Ie[x])%Ie[x];d.push({kind:x,x:X,y:_-.05,z:E,yaw:gt(e,n,t,f,14)*Math.PI*2,scale:N+(U-N)*gt(e,n,t,f,15),variant:K,tint:Math.floor(gt(e,n,t,f,16)*3)%3,species:P})}};if(g("staghorn",a(h.staghorn),"staghorn",.5,3,60,.75,1.55),g("table",a(h.table),"staghorn",.55,3,70,.7,1.45),g("brain",a(h.brain),"staghorn",.6,3,80,.75,1.6),g("seafan",a(h.seafan),"seafan",.65,5,130,.8,1.5),g("sponge",a(h.sponge),"sponge",.6,5,400,.75,1.5),g("kelp",a(h.kelp),"kelp",.55,12,78,.9,1.45),g("grass",a(h.grass),void 0,.4,4,40,.8,1.4),g("rock",a(h.rock),void 0,1,2,800,.6,1.9),h.glow>0&&(g("staghornGlow",Math.ceil(h.glow*.5*s),"staghorn",.6,60,800,.8,1.5),g("seafanGlow",Math.floor(h.glow*.5*s),"seafan",.65,60,800,.9,1.6),g("rockDark",a(2),void 0,1,60,800,.7,2)),u==="vents"&&g("rockDark",a(3),void 0,1,100,800,.7,2.2),Math.abs(l-o/2)<120&&Math.abs(c-o/2)<120){const x=new Ot(e*17+911),T=(R,B,G,N,U,O)=>{if(Math.floor(R/o)!==n||Math.floor(B/o)!==t)return;const q=ot(R,B,e);-q>44||d.push({kind:G,x:R,y:q-.06,z:B,yaw:x.range(0,Math.PI*2),scale:N,variant:U,tint:x.int(3),species:O})},P=[[-5.8,4,2.1],[6.2,3.4,2.2],[-8.8,8.8,2.4],[8.8,8,2.4],[-3.8,12.4,2.2],[4.2,13.2,2.4],[-12.2,15.4,2.2],[12.2,14.2,2.2],[-1.4,20.5,2.3],[7.4,21.5,2.2],[-9.2,23,2.4],[-16.5,7.5,2.2],[16.2,8.6,2.2],[1.8,29,2.6],[-6,31,2.4],[12,29.5,2.4],[-13,-3,2],[13.5,-1.5,2],[-18,22,2.3],[19,21,2.3]];for(const[R,B,G]of P){const N=x.next()<.45;T(R,B,N?"table":"brain",N?1.55+x.next()*.5:1.4+x.next()*.6,x.int(N?5:4),"staghorn");const U=5+x.int(3),O=x.range(0,Math.PI*2);for(let q=0;q<U;q++){const X=q/U*Math.PI*2+O+x.sym()*.3,E=G*(.5+x.next()*.6),_=R+Math.cos(X)*E,W=B+Math.sin(X)*E,K=x.next();K<.34?T(_,W,"staghorn",1.15+x.next()*.8,x.int(6),"staghorn"):K<.5?T(_,W,"seafan",1.3+x.next()*.65,x.int(4),"seafan"):K<.64?T(_,W,"sponge",1.15+x.next()*.6,x.int(4),"sponge"):K<.78?T(_,W,"brain",1+x.next()*.6,x.int(4),"staghorn"):K<.9?T(_,W,"table",1.05+x.next()*.5,x.int(5),"staghorn"):T(_,W,"rock",1+x.next()*.8,x.int(4))}for(let q=0;q<3;q++){const X=x.range(0,Math.PI*2),E=G*(1.05+x.next()*.5);T(R+Math.cos(X)*E,B+Math.sin(X)*E,"grass",1.1+x.next()*.7,x.int(2))}}}const w=new Ot(e*31+(n+512)*977+(t+512)*1319+4241),y={staghorn:[3,85,.75],brain:[3,100,.85],table:[3,90,.8],seafan:[5,220,.85],sponge:[3,600,.85],kelp:[10,95,.8],grass:[3,70,.85],rock:[1,800,.95],rockDark:[1,800,.95],staghornGlow:[45,800,.85],seafanGlow:[45,800,.85]},b=(x,T,P,R,B)=>{if(T<r+1.5||T>r+o-1.5||P<i+1.5||P>i+o-1.5||Math.hypot(T,P)<3.6)return;const G=y[x]??[1,800,.9],N=ot(T,P,e),U=-N;if(U<G[0]||U>G[1]||Ke(T,P,e)>G[2])return;const O=Ie[x];d.push({kind:x,x:T,y:N-.05,z:P,yaw:w.range(0,Math.PI*2),scale:R,variant:Math.floor(w.next()*O)%O,tint:w.int(3),species:B})},M=Math.max(.35,s),A=(x,T,P,R)=>{for(const[B,G,N,U,O]of R){const q=Math.round(G*M);for(let X=0;X<q;X++){const E=w.range(0,Math.PI*2),_=P*Math.sqrt(w.next());b(B,x+Math.cos(E)*_,T+Math.sin(E)*_,N+w.next()*(U-N),O)}}};if(u==="kelp")for(let x=0;x<4;x++){const T=r+(.12+.76*w.next())*o,P=i+(.12+.76*w.next())*o;A(T,P,5,[["kelp",4,1,1.5,"kelp"],["kelp",2,.8,1.25,"kelp"],["seafan",1,.85,1.35,"seafan"],["sponge",1,.9,1.4,"sponge"],["grass",1,.9,1.35,void 0]])}else if(u==="dropoff")for(let x=0;x<4;x++){const T=r+(.12+.76*w.next())*o,P=i+(.12+.76*w.next())*o;A(T,P,4.4,[["seafan",2,.9,1.45,"seafan"],["sponge",2,.9,1.4,"sponge"],["kelp",1,.9,1.4,"kelp"],["staghorn",1,.8,1.3,"staghorn"],["brain",1,.8,1.25,"staghorn"],["rock",1,.9,1.55,void 0]])}else if(u==="abyss")for(let x=0;x<6;x++){const T=r+(.12+.76*w.next())*o,P=i+(.12+.76*w.next())*o;A(T,P,5.2,[["seafanGlow",3,.9,1.45,"seafan"],["staghornGlow",3,.85,1.35,"staghorn"],["sponge",2,.9,1.45,"sponge"],["rockDark",2,1,1.65,void 0],["rock",1,1,1.6,void 0]])}else if(u==="vents")for(let x=0;x<5;x++){const T=r+(.12+.76*w.next())*o,P=i+(.12+.76*w.next())*o;A(T,P,4.8,[["rockDark",2,.95,1.65,void 0],["rock",1,.95,1.55,void 0],["sponge",2,.9,1.45,"sponge"],["seafanGlow",2,.85,1.3,"seafan"],["staghornGlow",2,.8,1.25,"staghorn"]])}for(const x of Ce){if(x.x<r||x.x>=r+o||x.z<i||x.z>=i+o)continue;const T=[[11.5,5,[["staghorn",1,.85,1.3,"staghorn"],["seafan",1,.9,1.35,"seafan"],["sponge",1,.85,1.3,"sponge"],["brain",1,.85,1.25,"staghorn"],["grass",1,.9,1.25,void 0]]],[17,6,[["table",1,.8,1.25,"staghorn"],["brain",1,.85,1.3,"staghorn"],["rock",1,.8,1.4,void 0],["grass",1,.9,1.3,void 0]]]];for(const[P,R,B]of T)for(let G=0;G<R;G++){const N=G/R*Math.PI*2+w.range(-.2,.2),U=P*w.range(.86,1.18),O=x.x+Math.sin(N)*U,q=x.z+Math.cos(N)*U;for(const[X,E,_,W,K]of B){const nt=Math.round(E*M);for(let Y=0;Y<nt;Y++)b(X,O+w.sym()*2,q+w.sym()*2,_+w.next()*(W-_),K)}}}m&&gt(e,n,t,900,3)<.9&&[["seafan","seafan",.9],["sponge","sponge",.95],["staghorn","staghorn",1.1]].forEach(([T,P,R],B)=>{for(let G=0;G<4;G++){const N=r+(.15+.7*gt(e,n,t,950+B,10+G))*o,U=i+(.15+.7*gt(e,n,t,950+B,20+G))*o;if(Math.hypot(N,U)<7)continue;const O=ot(N,U,e);if(!(-O>40||Ke(N,U,e)>.5)){d.push({kind:T,x:N,y:O-.05,z:U,yaw:gt(e,n,t,960+B,31)*Math.PI*2,scale:R,variant:B%Math.max(1,Ie[T]-1),tint:B%3,species:P});break}}});const S=(x,T)=>gt(e,n,t,500+x,T)+0,k=(x,T,P,R)=>{const B=l+(S(T,52)-.5)*o*.7,G=c+(S(T,53)-.5)*o*.7,N=ot(B,G,e),U=P[0]+(P[1]-P[0])*S(T,54),O=Math.floor(S(T,55)*3)%3;p.push({kind:x,x:B,y:Math.min(-1.6,N+U),z:G,scale:R,phase:S(T,56)*Math.PI*2,variant:O})},C=(x,T)=>S(x,57)<T;u==="reef"?(C(1,.52)&&k("anthias",1,[2.2,5],1),C(2,.32)&&k("tang",2,[1.4,3.4],1),C(3,.26)&&k("parrotfish",3,[1.2,3],1),C(4,.22)&&k("sardines",4,[2.5,6],1),C(5,.13)&&k("turtle",5,[1.5,3.2],1),C(6,.07)&&k("jelly",6,[2.2,4.5],1)):u==="kelp"?(C(1,.5)&&k("sardines",1,[2.4,6],1),C(2,.16)&&k("shark",2,[4,8],1),C(3,.16)&&k("turtle",3,[1.6,3.4],1),C(4,.16)&&k("anthias",4,[2,4],1),C(5,.13)&&k("jelly",5,[2.4,5],1)):u==="dropoff"?(C(1,.2)&&k("shark",1,[5,10],1),C(2,.15)&&k("manta",2,[5,9],1),C(3,.24)&&k("jelly",3,[3,7],1),C(4,.16)&&k("sardines",4,[3.5,8],1),C(5,.05)&&k("turtle",5,[2,4],1)):u==="abyss"?(C(1,.62)&&k("jelly",1,[3,9],1.5),C(2,.07)&&k("shark",2,[6,12],1.15),C(3,.06)&&k("manta",3,[6,11],1.1)):(C(1,.4)&&k("jelly",1,[3,8],1.4),C(2,.06)&&k("shark",2,[6,12],1.1));let z=null;if(gt(e,n,t,700,7)<.035){const x=l+(gt(e,n,t,701,8)-.5)*o*.55,T=c+(gt(e,n,t,702,9)-.5)*o*.55,P=ot(x,T,e);z={x,y:V(P+1.5,-760,-1.2),z:T}}return{cx:n,cz:t,biome:u,depth:v,items:d,life:p,relic:z}}const Kn=14,Jt=Kn*It,Ce=[{key:"hero-shrine",kind:"shrine",x:26,z:-19},{key:"hero-colonnade",kind:"colonnade",x:-15,z:45}];function ns(n,t,e){if(ue(e,n,t,901)>.62)return null;const s=ue(e,n,t,902),o=(n+.2+.6*ue(e,n,t,903))*Jt,a=(t+.2+.6*ue(e,n,t,904))*Jt,r=ot(o,a,e),i=-r;let l;return i>165?l=s<.55?"vents":s<.8?"whalefall":"shrine":i>52?(l=s<.3?"whalefall":s<.6?"colonnade":s<.82?"shrine":"vents",l==="vents"&&(l="colonnade")):l=s<.55?"colonnade":"shrine",{key:`lm:${n},${t}`,gx:n,gz:t,kind:l,x:o,y:r,z:a,seed:Math.floor(ue(e,n,t,905)*1e9),hero:!1}}function We(n,t){return{key:n.key,gx:Math.floor(n.x/Jt),gz:Math.floor(n.z/Jt),kind:n.kind,x:n.x,y:ot(n.x,n.z,t),z:n.z,seed:t*13+n.x*7+n.z*3,hero:!0}}const as=(()=>{const n=new Mo(.24,0);return n.scale(1,1.65,1),n.computeBoundingSphere(),n})(),is=new eo({color:new bt(4.6,2.15,.5)});function Xn(n,t){const e=n.toTemplate("landmark"),s=io([e],[{tpl:0,x:0,y:0,z:0}]),o=new wt(s,t);return o.frustumCulled=!0,o}function Qe(n,t,e,s,o,a,r,i,l,c,u){n.blob([e,s,o],[a,r,i],2,v=>{const h=.5+.5*Math.sin(v.x*2.7+u)*Math.cos(v.z*2.3-u)+.25*Math.sin(v.y*3.6+u*2.1),d=F(l,c,Math.max(0,v.y)**1.6*.55+h*.25),p=.5+.5*Math.sin(v.x*7.3+v.y*5.1+u*1.3)*Math.cos(v.z*6.1-v.y*3.3+u);return et(d,.58+.42*h+.22*p)},void 0,void 0,v=>1+.19*Math.sin(v.x*2.5+u)*Math.cos(v.z*2.1-u*.7)+.13*Math.sin(v.y*3.3+u*1.7)+.11*Math.sin(v.z*5.4+v.x*3.9+u*.6)+.07*Math.sin(v.x*8.1+v.y*6.3+u*1.9))}function jn(n,t,e,s){const o=new Ot(t),a=new jt,r=new yt;let i=null;const l=[];let c=14;if(n==="colonnade"){c=15;const h=8.4,d=9,p=new Set([o.int(d),o.int(d)]);p.size<2&&p.add((o.int(d)+3)%d);const m=[],f=[],g=[];for(let y=0;y<d;y++){const b=y/d*$+.2,M=Math.cos(b)*h,A=Math.sin(b)*h,S=s(M,A),k=p.has(y),C=k?2.2:4.5+o.range(0,1.7);In(a,o,[M,S+.12,A],C,k,.52),f.push(M),g.push(A),m.push(S+.12+.32+C+.5)}for(let y=0;y<d;y++){const b=(y+1)%d;if(p.has(y)||p.has(b)||o.next()>.62)continue;const M=o.range(.1,.3);a.tube([f[y],m[y]+M,g[y]],[f[b],m[b]+M+o.range(-.18,.18),g[b]],.48,.46,4,F(I.stone,I.stoneAlgae,.25),F(I.stone,I.stoneAlgae,.35))}for(let y=0;y<4;y++){const b=o.range(0,$),M=o.range(3.2,10.5),A=Math.cos(b)*M,S=Math.sin(b)*M,k=s(A,S),C=o.range(0,$),z=o.range(1.1,1.8),x=A+Math.cos(C)*z,T=S+Math.sin(C)*z;a.tube([A,k+.36,S],[x,s(x,T)+.4,T],.42,.4,10,F(I.stone,I.stoneAlgae,.55),I.stoneAlgae)}const w=s(0,0);a.tube([0,w-.6,0],[0,w+.28,0],2.3,2.15,16,et(I.stone,.6),F(I.stone,I.stoneAlgae,.4)),a.tube([0,w+.28,0],[0,w+.5,0],1.7,1.62,16,F(I.stone,I.stoneAlgae,.35),I.stone),i=new j(0,w+2.1,0)}else if(n==="vents"){c=17;const h=6;for(let p=0;p<h;p++){const m=p/h*$+o.range(-.4,.4),f=p===0?.4:o.range(2,7.2),g=Math.cos(m)*f,w=Math.sin(m)*f;let y=s(g,w);const b=p===0?o.range(6.2,7.4):o.range(2.6,5.4),M=p===0?6:4,A=p===0?1.15:o.range(.6,.95);let S=g,k=w,C=y-.8;for(let T=0;T<M;T++){const P=T/M,R=(T+1)/M,B=A*(1-.66*P)*(1+.35*Math.sin(P*Math.PI)),G=A*(1-.66*R)*(1+.35*Math.sin(R*Math.PI)),N=(b+.8)/M,U=o.sym()*.34*(.3+R),O=o.sym()*.34*(.3+R),q=S+U,X=k+O,E=T===M-1?y+b:C+N,_=F(F(I.basalt,I.ochre,.15+.3*P),I.pale,Math.pow(P,2.2)*.5),W=F(F(I.basalt,I.ochre,.15+.3*R),I.pale,Math.pow(R,2.2)*.5);a.tube([S,C,k],[q,E,X],B,G,8,_,W),S=q,k=X,C=E}const z=A*.34*1.6;a.tube([S,C-.35,k],[S,C+.12,k],z*1.25,z*1.05,8,F(I.pale,I.ochre,.35),I.pale),a.tube([S,C+.14,k],[S,C-.55,k],z*.82,z*.45,8,[.02,.02,.02],[.02,.02,.02],0,0,[2.8,.85,.14],[.25,.05,.01]),l.push(new j(S,C+.1,k));const x=4+o.int(5);for(let T=0;T<x;T++){const P=o.range(0,$),R=A*o.range(.9,1.9),B=g+Math.cos(P)*R,G=w+Math.sin(P)*R,N=s(B,G)-.1,U=o.range(.55,1.15),O=o.range(-.14,.14);a.tube([B,N,G],[B+O,N+U,G+o.sym()*.12],.04,.034,4,Rt(196,188,168),Rt(226,214,190)),a.tube([B+O,N+U,G+o.sym()*.03],[B+O*1.1,N+U+.16,G+o.sym()*.03],.05,.035,4,Rt(206,42,44),Rt(236,72,60),0,0,[.4,.05,.03],[.55,.06,.04])}}s(0,0);for(let p=0;p<7;p++){const m=o.range(0,$),f=o.range(2.5,9),g=Math.cos(m)*f,w=Math.sin(m)*f;Qe(a,o,g,s(g,w)+.2,w,o.range(.35,.9),o.range(.25,.6),o.range(.35,.9),I.basalt,I.ochre,o.range(0,9))}const d=l[0];i=new j(d.x+1.9,s(d.x+1.9,d.z)+1.7,d.z+.6)}else if(n==="whalefall"){c=14;for(let f=0;f<11;f++){const g=f/10,w=-5.2+g*11,y=Math.sin(g*Math.PI*1.15-.4)*1.15,b=s(w,y),M=.62-.3*g+.1*Math.sin(g*Math.PI),A=F(I.boneDark,I.bone,.35+.5*g+.15*Math.sin(f*2.3));a.blob([w,b+M*.62,y],[M*.72,M*.86,M*1.02],1,S=>et(A,.72+.36*Math.max(0,S.y)),void 0,0),a.tube([w,b+M*1.2,y],[w-.22,b+M*1.2+.6+M*.5,y+o.sym()*.1],.11,.045,5,A,I.bone)}const h=8;for(let f=0;f<h;f++){const g=f/(h-1),w=-3.9+g*7.8,y=Math.sin((w+5.2)/11*Math.PI*1.15-.4)*1.15,b=s(w,y),M=2.1+1.25*Math.sin(g*Math.PI)+o.range(-.15,.15);Gs(a,o,[w,b+.5,y],1,M,1.75+o.range(0,.35)),Gs(a,o,[w,b+.5,y],-1,M*o.range(.88,1.04),1.75+o.range(0,.35))}const d=-7,p=Math.sin((-7+5.2)/11*Math.PI*1.15-.4)*1.15,m=s(d,p);a.blob([d,m+.85,p],[1.75,.75,.72],2,f=>et(F(I.boneDark,I.bone,.55+.3*f.y),.82+.25*Math.sin(f.x*5)),void 0,0,f=>1+.1*Math.sin(f.x*3.3+f.z*2.7));for(const f of[-1,1])a.tube([d-1.3,m+.45,p+f*.5],[d+2.2,m+.28,p+f*.62],.16,.09,6,I.bone,F(I.bone,I.boneDark,.4));for(let f=0;f<3;f++){const g=-3+f*3.2+o.sym(),w=o.sym()*2.5;a.blob([g,s(g,w)+.06,w],[o.range(1.2,2.2),.12,o.range(1,1.8)],1,y=>et(Rt(212,206,186),.45+.25*y.y),void 0,0)}for(let f=0;f<5;f++){const g=o.range(0,$),w=o.range(3.5,8.5),y=Math.cos(g)*w,b=Math.sin(g)*w,M=o.range(0,$),A=o.range(.6,1.3);a.tube([y,s(y,b)+.14,b],[y+Math.cos(M)*A,s(y+Math.cos(M)*A,b+Math.sin(M)*A)+.16,b+Math.sin(M)*A],.1,.04,5,I.boneDark,I.bone)}i=new j(.3,s(.3,2.3)+1.25,2.3)}else{c=13,Qe(a,o,-2.05,s(-2.05,-.1)+1.4,-.1,1.75,2.25,1.6,Rt(96,102,114),Rt(142,150,166),1.7),Qe(a,o,2.2,s(2.2,.2)+1.28,.2,1.65,2,1.5,Rt(88,94,106),Rt(132,140,156),4.1);const h=s(0,.4);a.blob([0,h+.15,.55],[1.45,.55,1.15],1,m=>et(Rt(108,112,122),.6+.3*Math.max(0,m.y)),void 0,0);const d=[.16,.8,1.16],p=[1.45,.66,.13];for(let m=0;m<22;m++){const f=o.range(0,$),g=o.range(.2,1),w=[Math.cos(f)*(1-g*.5),g+.18,Math.sin(f)*(1-g*.5)+.45],y=Math.cos(f)*o.range(.05,.85),b=h+.3+o.range(0,.9),M=.65+Math.sin(f)*o.range(.05,.55),A=m%5===0;Ws(a,[y,b,M],w,o.range(.75,2.35),o.range(.08,.2),A?Rt(255,196,110):I.crystal,A?p:d)}for(let m=0;m<10;m++){const f=o.range(0,$),g=o.range(2.4,4.6),w=Math.cos(f)*g,y=Math.sin(f)*g;Ws(a,[w,s(w,y)-.1,y],[o.sym()*.6,1,o.sym()*.6],o.range(.45,1.05),o.range(.07,.13),I.crystal,[.09,.46,.68])}i=new j(0,h+1.85,1.05)}const u=Xn(a,e);r.add(u);let v=null;return i&&(v=new wt(as,is),v.position.copy(i),r.add(v)),{group:r,relic:v,relicLocal:i,emitters:l,radius:c}}function Rt(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}const Os=[[1,1,1],[1.07,1,.93],[.93,1,1.08]],Us={anthias:{rx:3.4,ry:.7,rz:2.8,speed:.3,bank:.05},sardines:{rx:5,ry:.9,rz:4,speed:.27,bank:.08},tang:{rx:3.6,ry:.6,rz:3,speed:.24,bank:.05},parrotfish:{rx:3,ry:.5,rz:2.6,speed:.22,bank:.1}},$n={manta:{rx:[10,15],ry:1.4,rz:[7,11],speed:.25,bank:.3,radius:15},shark:{rx:[11,17],ry:2,rz:[8,13],speed:.36,bank:.22,radius:14},turtle:{rx:[3.5,6],ry:.6,rz:[3,5.5],speed:.2,bank:.14,radius:11},jelly:{rx:[1.2,2.6],ry:1.1,rz:[1.2,2.6],speed:.22,bank:0,radius:6.5}};class Zn{scene=new Qs;shared;seed;life;kit;terrainMat;kitMat;cells=new Map;landmarks=new Map;heroes=[];collected=new Set;landmarkMat;chunkRadius=3;density=1;constructor(t,e,s,o=1){this.shared=t,this.seed=e,this.chunkRadius=s,this.density=o,this.kit=En(e),this.life=new Yn(t),this.terrainMat=Vo(t),this.kitMat=zs(t,1),this.landmarkMat=zs(t,0),this.buildHeroes()}buildHeroes(){const t=(e,s,o,a,r,i,l,c,u,v,h,d)=>{const p=this.createEntity(e,this.seed+s.length*131,h,s,o,a,r,i,l,c,u,v,d,!0);p&&this.heroes.push(p)};t("manta","hero:manta",[-4,-4.9,20],8,1,6,.24,-1,1.15,1,0,.3),t("whale","hero:whale",[30,-8.5,92],30,1.1,20,.06,1,2.6,1,0,.06),t("turtle","hero:turtle",[7,-7.2,17],4.4,.6,5.4,.2,1,.4,1,0,.14),t("anthias","hero:anthias",[-3.5,-7.4,11],3,.6,2.5,.3,1,.5,1,0,.05),t("sardines","hero:sardines",[5.5,-5.4,30],4.6,.8,3.8,.26,-1,1.9,1,0,.08),t("tang","hero:tang",[9.5,-6.6,22],3.4,.5,2.8,.24,1,4,1,0,.05),t("parrotfish","hero:parrotfish",[2.2,-7.3,15],2.8,.4,2.4,.22,-1,2.2,1,0,.1),this.updateEntities(0)}createEntity(t,e,s,o,a,r,i,l,c,u,v,h,d,p){let m,f=!1;t==="sardines"||t==="anthias"||t==="tang"||t==="parrotfish"?(m=this.life.makeSchool(t,e),f=!0):t==="jelly"?m=this.life.makeJelly(s):m=this.life.makeSingle(t),m.rotation.order="YXZ",h!==1&&m.scale.setScalar(h),m.frustumCulled=t==="jelly"||f;const g=p&&t==="manta"?15:p&&t==="whale"?26:Se.get(t)?.radius??8,w={kind:t,speciesId:t,id:o,mesh:m,anchor:new j(a[0],a[1],a[2]),rx:r,ry:i,rz:l,speed:c,dir:u,phase:v,bank:d,radius:g,ownGeo:f,hero:p};return this.scene.add(m),w}setStreaming(t,e,s){const o=e!==this.density;this.chunkRadius=t,this.density=e;const a=Math.floor(s.x/It),r=Math.floor(s.z/It);for(const[i,l]of this.cells){const c=Math.max(Math.abs(l.cx-a),Math.abs(l.cz-r));(o||c>t)&&this.dropCell(i)}}update(t,e,s=2,o=!1){const a=this.chunkRadius,r=Math.floor(t.x/It),i=Math.floor(t.z/It);for(const[p,m]of this.cells)Math.max(Math.abs(m.cx-r),Math.abs(m.cz-i))>a+1&&this.dropCell(p);const l=[];for(let p=-a;p<=a;p++)for(let m=-a;m<=a;m++){const f=r+m,g=i+p;this.cells.has(Vs(f,g))||l.push([f,g,m*m+p*p])}l.sort((p,m)=>p[2]-m[2]);const c=o?l.length:Math.min(s,l.length);for(let p=0;p<c;p++)this.buildCell(l[p][0],l[p][1]);const u=new Map;for(const p of Ce){const m=We(p,this.seed);Math.hypot(m.x-t.x,m.z-t.z)<620&&u.set(m.key,m)}const v=Math.floor(t.x/Jt),h=Math.floor(t.z/Jt);for(let p=-1;p<=1;p++)for(let m=-1;m<=1;m++){const f=ns(v+p,h+m,this.seed);f&&Math.hypot(f.x-t.x,f.z-t.z)<580&&u.set(f.key,f)}for(const[p,m]of this.landmarks){const f=Math.hypot(m.site.x-t.x,m.site.z-t.z);!u.has(p)&&f>720&&this.dropLandmark(p)}let d=0;for(const[p,m]of u)if(!this.landmarks.has(p)){if(!o&&d>=1)break;this.buildLandmarkSite(m),d++}this.updateEntities(e)}updateEntities(t){const e=s=>{const o=s.mesh,a=s.phase+t*s.speed*s.dir;if(s.kind==="jelly"){o.position.set(s.anchor.x+Math.cos(a)*s.rx,s.anchor.y+Math.sin(t*.35+s.phase)*s.ry,s.anchor.z+Math.sin(a)*s.rz),o.rotation.y=t*.06+s.phase;return}const r=Math.cos(a),i=Math.sin(a);o.position.set(s.anchor.x+r*s.rx,s.anchor.y+Math.sin(t*.42+s.phase*1.3)*s.ry,s.anchor.z+i*s.rz);const l=-i*s.rx*s.dir,c=r*s.rz*s.dir;o.rotation.y=Math.atan2(l,c),o.rotation.x=Math.sin(t*.3+s.phase)*.06,o.rotation.z=Math.sin(a*2+s.phase)*s.bank*s.dir};for(const s of this.heroes)e(s);for(const s of this.cells.values())for(const o of s.entities)e(o);for(const s of this.cells.values()){const o=s.relic;o&&(o.mesh.position.y=o.baseY+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}for(const s of this.landmarks.values()){const o=s.relic;o&&s.build.relic&&s.build.relicLocal&&(o.mesh.position.y=s.build.relicLocal.y+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}}buildCell(t,e){const s=Vs(t,e);if(this.cells.has(s))return;const o=t*It+It/2,a=e*It+It/2,r=Math.hypot(o,a)<330?1.45:1,i=ws(t,e,this.seed,this.density*r),l=Cn(t,e,this.seed),c=new wt(l,this.terrainMat);c.matrixAutoUpdate=!1,c.updateMatrix(),this.scene.add(c);let u=null;if(i.items.length>0){const d=i.items.map(m=>{const f=this.kit.ids[m.kind],g=f[m.variant%f.length],w=m.kind==="rock"||m.kind==="rockDark";return{tpl:g,x:m.x,y:m.y,z:m.z,yaw:m.yaw,scale:m.scale,tint:Os[m.tint]??Os[0],swayMul:w?0:1}}),p=io(this.kit.templates,d);u=new wt(p,this.kitMat),u.matrixAutoUpdate=!1,u.updateMatrix(),this.scene.add(u)}const v=[];i.life.forEach((d,p)=>{const m=t*73856093^e*19349663^p*83492791^this.seed;let f,g,w,y,b;if(d.kind in Us){const S=Us[d.kind];f=S.rx,g=S.ry,w=S.rz,y=S.speed,b=S.bank}else{const S=$n[d.kind];f=S.rx[0]+(S.rx[1]-S.rx[0])*((m>>>8)%100)/100,w=S.rz[0]+(S.rz[1]-S.rz[0])*((m>>>16)%100)/100,g=S.ry,y=S.speed,b=S.bank}const M=m&1?-1:1,A=this.createEntity(d.kind,m,d.variant,`cell:${s}:${p}`,[d.x,d.y,d.z],f,g,w,y,M,d.phase,d.scale,b,!1);A&&v.push(A)});let h=null;if(i.relic){const d=new wt(as,is.clone());d.position.set(i.relic.x,i.relic.y,i.relic.z);const p=`relic:cell:${s}`;d.visible=!this.collected.has(p),this.scene.add(d),h={mesh:d,baseY:i.relic.y,x:i.relic.x,y:i.relic.y,z:i.relic.z,id:p,phase:t*1.3+e*2.1}}this.cells.set(s,{cx:t,cz:e,key:s,plan:i,terrain:c,scatter:u,entities:v,relic:h})}dropCell(t){const e=this.cells.get(t);if(e){this.scene.remove(e.terrain),e.terrain.geometry.dispose(),e.scatter&&(this.scene.remove(e.scatter),e.scatter.geometry.dispose());for(const s of e.entities)this.scene.remove(s.mesh),s.ownGeo&&s.mesh.geometry.dispose();e.relic&&(this.scene.remove(e.relic.mesh),e.relic.mesh.material.dispose()),this.cells.delete(t)}}buildLandmarkSite(t){if(this.landmarks.has(t.key))return;const e=(r,i)=>ot(t.x+r,t.z+i,this.seed)-t.y,s=jn(t.kind,t.seed,this.landmarkMat,e);s.group.position.set(t.x,t.y,t.z),this.scene.add(s.group);let o=null;if(s.relic&&s.relicLocal){const r=`relic:${t.key}`;s.relic.material=is.clone(),s.relic.visible=!this.collected.has(r),o={mesh:s.relic,baseY:s.relicLocal.y,id:r,phase:t.seed%6.28}}const a=ps.get(t.kind);this.landmarks.set(t.key,{site:t,build:s,relic:o,radius:a?.radius??20})}dropLandmark(t){const e=this.landmarks.get(t);e&&(this.scene.remove(e.build.group),e.build.group.traverse(s=>{if(s.isMesh){const o=s;o.geometry!==as&&o.geometry.dispose()}}),this.landmarks.delete(t))}ensureLandmark(t){this.buildLandmarkSite(t)}discoverablesNear(t,e,s,o=38){const a=[],r=(i,l,c,u,v,h,d)=>{const p=Math.hypot(u-t,v-e,h-s);p<=o+d&&a.push({id:i,speciesId:l,kind:c,x:u,y:v,z:h,radius:d,dist:p})};for(const i of this.heroes)r(i.id,i.speciesId,"species",i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,i.radius);for(const i of this.cells.values()){const l=new Set;for(const c of i.plan.items){if(!c.species||l.has(c.species))continue;l.add(c.species);const u=Se.get(c.species);u&&r(`sp:${i.key}:${c.species}`,c.species,"species",c.x,c.y+.8,c.z,u.radius)}for(const c of i.entities)r(c.id,c.speciesId,"species",c.mesh.position.x,c.mesh.position.y,c.mesh.position.z,c.radius);i.relic&&!this.collected.has(i.relic.id)&&r(i.relic.id,"relic","relic",i.relic.x,i.relic.mesh.position.y,i.relic.z,3.4)}for(const i of this.landmarks.values()){r(`lm:${i.site.key}`,i.site.kind,"landmark",i.site.x,i.site.y+2.5,i.site.z,i.radius);const l=i.relic;l&&i.build.relic&&i.build.relicLocal&&!this.collected.has(l.id)&&r(l.id,"relic","relic",i.site.x+i.build.relicLocal.x,i.site.y+l.mesh.position.y,i.site.z+i.build.relicLocal.z,3.2)}return a.sort((i,l)=>i.dist-l.dist),a}collectRelic(t){this.collected.add(t);for(const e of this.cells.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1);for(const e of this.landmarks.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1)}markCollected(t){for(const e of t)this.collected.add(e)}ventEmitters(){const t=[];for(const e of this.landmarks.values())e.site.kind==="vents"&&e.build.emitters.forEach((s,o)=>{t.push({x:e.site.x+s.x,y:e.site.y+s.y,z:e.site.z+s.z,strength:o===0?1.4:1,seed:e.site.seed+o*17})});return t}findLandmark(t,e,s){let o=null,a=1/0;const r=c=>{if(!c||c.kind!==t)return;const u=Math.hypot(c.x-e,c.z-s);u<a&&(a=u,o=c)};for(const c of Ce)r(We(c,this.seed));const i=Math.floor(e/Jt),l=Math.floor(s/Jt);for(let c=0;c<=6;c++)for(let u=-c;u<=c;u++)for(let v=-c;v<=c;v++)Math.max(Math.abs(v),Math.abs(u))===c&&r(ns(i+v,l+u,this.seed));return o}stats(){let t=this.heroes.length,e=0;for(const s of this.cells.values())t+=s.entities.length,e+=s.plan.items.length;return{cells:this.cells.size,landmarks:this.landmarks.size,entities:t,scatterInstances:e}}}const Ee=95;class Qn{surface;surfaceMat;shafts;shaftsMat;plankton;planktonMat;constructor(t,e,s,o=7){this.surfaceMat=Zo(t);const a=new Js(1500,1500,1,1);if(a.rotateX(-Math.PI/2),this.surface=new wt(a,this.surfaceMat),this.surface.frustumCulled=!1,this.surface.renderOrder=-2,s>0){const h=new Ot(o*53+9),d=new ko;d.setAttribute("position",new H(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),d.setIndex([0,1,2,0,2,3]);const p=new Float32Array(s*2),m=new Float32Array(s*4);for(let f=0;f<s;f++)p[f*2]=h.range(-Ee,Ee),p[f*2+1]=h.range(-Ee,Ee),m[f*4]=h.range(2.4,5.6),m[f*4+1]=h.range(44,76),m[f*4+2]=h.range(0,1),m[f*4+3]=h.range(-.22,.22);d.setAttribute("aBase",new Ss(p,2)),d.setAttribute("aParams",new Ss(m,4)),d.instanceCount=s,this.shaftsMat=tn(t),this.shafts=new wt(d,this.shaftsMat),this.shafts.frustumCulled=!1,this.shafts.renderOrder=3}else this.shafts=null,this.shaftsMat=null;this.planktonMat=on(t);const r=new Xt,i=new Ot(o*191+3),l=new Float32Array(e*3),c=new Float32Array(e*3),u=new Float32Array(e),v=new Float32Array(e);for(let h=0;h<e;h++){l[h*3]=i.range(-23,23),l[h*3+1]=i.range(-23,23),l[h*3+2]=i.range(-23,23);const d=i.next()<.16;if(v[h]=d?1:0,u[h]=d?i.range(.016,.04):i.range(.012,.05),d){const p=i.next()<.25;c[h*3]=p?.42:.1,c[h*3+1]=.62,c[h*3+2]=p?.9:.78}else{const p=i.range(.55,.95);c[h*3]=.72*p,c[h*3+1]=.88*p,c[h*3+2]=1*p}}r.setAttribute("position",new H(l,3)),r.setAttribute("aColor",new H(c,3)),r.setAttribute("aSize",new H(u,1)),r.setAttribute("aKind",new H(v,1)),r.boundingSphere=new so(new j,1e9),this.plankton=new oo(r,this.planktonMat),this.plankton.frustumCulled=!1,this.plankton.renderOrder=4}addTo(t){t.add(this.surface),this.shafts&&t.add(this.shafts),t.add(this.plankton)}update(t,e,s,o){if(this.surface.position.set(t.position.x,0,t.position.z),this.surface.updateMatrix(),this.shaftsMat){const a=Math.exp(-Math.max(0,e)*.042);this.shaftsMat.uniforms.uShaftAlpha.value=.62*a*(o?.6:1),this.shafts&&(this.shafts.visible=a>.02)}this.planktonMat.uniforms.uDiveOn.value=s}}class Jn{points;max;pos;col;size;alpha;kind;vx;vy;vz;life;maxLife;grow;seed;cursor=0;rng=new Ot(90210);geo;attrPos;attrCol;attrSize;attrAlpha;active=0;constructor(t,e=520){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.kind=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.vz=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.seed=new Float32Array(e),this.geo=new Xt,this.attrPos=new H(this.pos,3),this.attrCol=new H(this.col,3),this.attrSize=new H(this.size,1),this.attrAlpha=new H(this.alpha,1),this.attrPos.setUsage(De),this.attrCol.setUsage(De),this.attrSize.setUsage(De),this.attrAlpha.setUsage(De),this.geo.setAttribute("position",this.attrPos),this.geo.setAttribute("aColor",this.attrCol),this.geo.setAttribute("aSize",this.attrSize),this.geo.setAttribute("aAlpha",this.attrAlpha),this.geo.setAttribute("aKind",new H(this.kind,1)),this.geo.boundingSphere=new so(new j,1e9);const s=rn(t);this.points=new oo(this.geo,s),this.points.frustumCulled=!1,this.points.renderOrder=7}spawn(t,e,s,o,a,r,i,l,c,u,v,h,d=1,p=0){const m=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[m*3]=e,this.pos[m*3+1]=s,this.pos[m*3+2]=o,this.col[m*3]=u,this.col[m*3+1]=v,this.col[m*3+2]=h,this.size[m]=l,this.alpha[m]=d,this.kind[m]=t,this.vx[m]=a,this.vy[m]=r,this.vz[m]=i,this.life[m]=c,this.maxLife[m]=c,this.grow[m]=p,this.seed[m]=this.rng.next()*100,this.active=Math.min(this.max,this.active+1)}bubble(t,e,s,o=0,a=.8,r=0,i=.2,l=5){this.spawn(0,t,e,s,o+this.rng.sym()*.15,a+this.rng.range(-.1,.25),r+this.rng.sym()*.15,i,l,.55,.82,.95,.85,.04)}bubbleBurst(t,e,s,o,a=0,r=.6,i=0,l=.7){for(let c=0;c<o;c++)this.bubble(t+this.rng.sym()*.15,e+this.rng.sym()*.12,s+this.rng.sym()*.15,a+this.rng.sym()*l,r+this.rng.range(0,.6),i+this.rng.sym()*l,this.rng.range(.1,.3),this.rng.range(2.5,5))}sparks(t,e,s,o,a=[1.4,.85,.3]){for(let r=0;r<o;r++){const[i,l,c]=this.rng.unit(),u=this.rng.range(.6,2.4);this.spawn(2,t,e,s,i*u,l*u+.5,c*u,this.rng.range(.14,.34),this.rng.range(.9,2),a[0],a[1],a[2],.95,-.04)}}smokeAcc=new Map;feedVents(t,e,s,o,a,r){for(const i of t){if(Math.hypot(i.x-e,i.y-s,i.z-o)>85)continue;let c=this.smokeAcc.get(i.seed)??0;for(c+=a*13*i.strength;c>=1;){c-=1;const u=this.rng.sym()*.22,v=this.rng.sym()*.22,h=this.rng.next()<.35,d=this.rng.range(4.5,8),p=h?.21:.05,m=h?.12:.062,f=h?.075:.082;this.spawn(1,i.x+u,i.y+.1,i.z+v,this.rng.sym()*.12+Math.sin(r*.4+i.seed)*.1,this.rng.range(1.1,2.1),this.rng.sym()*.12+Math.cos(r*.33+i.seed)*.1,this.rng.range(.62,1.12),d,p,m,f,h?.55:.46,.28),this.rng.next()<.12&&this.spawn(2,i.x+u,i.y+.2,i.z+v,this.rng.sym()*.3,this.rng.range(1,2.2),this.rng.sym()*.3,.12,1.6,2.2,.75,.2,.9,0)}this.smokeAcc.set(i.seed,c)}}update(t){if(this.active===0)return;let e=!1;for(let s=0;s<this.max;s++){if(this.life[s]<=0){this.alpha[s]!==0&&(this.alpha[s]=0);continue}e=!0,this.life[s]-=t;const o=this.kind[s],a=1-Math.max(0,this.life[s])/this.maxLife[s],r=this.seed[s];if(o===0){const i=Math.sin(this.life[s]*5.2+r)*.34;this.vx[s]*=1-1.6*t,this.vz[s]*=1-1.6*t,this.vy[s]+=(1.15-this.vy[s])*Math.min(1,t*2.2),this.pos[s*3]+=(this.vx[s]+i*.35)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(this.life[s]*4.1+r)*.2)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*12)*Math.min(1,(1-a)*6)*.8,this.pos[s*3+1]>-.05&&(this.life[s]=0)}else o===1?(this.vy[s]+=(.35- -this.vy[s])*0,this.vy[s]*=1-.22*t,this.pos[s*3]+=(this.vx[s]+Math.sin(a*5+r)*.16)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(a*4+r)*.16)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*7)*Math.pow(Math.max(0,1-a),1.3)*.55):(this.vx[s]*=1-2.2*t,this.vy[s]=this.vy[s]*(1-2*t)+.15*t,this.vz[s]*=1-2.2*t,this.pos[s*3]+=this.vx[s]*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=this.vz[s]*t,this.alpha[s]=Math.pow(Math.max(0,1-a),1.6));this.life[s]<=0&&(this.alpha[s]=0)}e||(this.active=0),this.attrPos.needsUpdate=!0,this.attrCol.needsUpdate=!0,this.attrSize.needsUpdate=!0,this.attrAlpha.needsUpdate=!0}}function Lt(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}class ta{group=new yt;legL=new yt;legR=new yt;kneeL=new yt;kneeR=new yt;finL=new yt;finR=new yt;armL=new yt;armR=new yt;foreL=new yt;foreR=new yt;torso=new yt;head=new yt;handLight=new To;kitMat;lensMat;computerMat;lightPos=new j;lightDir=new j(0,0,1);disposables=[];constructor(t){this.group.rotation.order="YXZ";const e=(z,x={})=>({color:z,...x}),s={wetsuit:e(Lt(20,28,40),{rimColor:[.2,.42,.58],rimStrength:.22,specStrength:.22,specPower:34}),suitPanel:e(Lt(16,70,88),{rimColor:[.2,.5,.58],rimStrength:.22,specStrength:.26,specPower:36}),bcd:e(Lt(44,50,58),{rimColor:[.24,.42,.52],rimStrength:.24,specStrength:.3,specPower:30}),bcdTrim:e(Lt(150,108,44),{rimColor:[.4,.34,.2],rimStrength:.2,specStrength:.3,specPower:30}),skin:e(Lt(192,138,102),{rimColor:[.4,.3,.22],rimStrength:.14,specStrength:.18,specPower:22}),tank:e(Lt(168,128,46),{rimColor:[.42,.36,.2],rimStrength:.16,specStrength:.42,specPower:44}),metal:e(Lt(164,172,180),{rimColor:[.5,.58,.66],rimStrength:.35,specStrength:.75,specPower:64}),rubber:e(Lt(13,15,19),{rimColor:[.18,.28,.36],rimStrength:.32,specStrength:.42,specPower:38}),glass:e(Lt(9,34,48),{rimColor:[.3,.78,.98],rimStrength:.7,specStrength:1,specPower:100}),fins:e(Lt(16,58,86),{rimColor:[.2,.5,.68],rimStrength:.07,specStrength:.03,specPower:90}),finsTip:e(Lt(34,104,132),{rimColor:[.26,.56,.72],rimStrength:.06,specStrength:.03,specPower:90})};this.lensMat=Ds(t,{color:[.05,.04,.03],emissive:[0,0,0],rimStrength:.2}),this.computerMat=Ds(t,{color:[.01,.02,.03],emissive:[.12,1.1,1.5],rimStrength:.1}),this.kitMat=dn(t),this.disposables.push(this.kitMat,this.lensMat,this.computerMat);const o=(z,x,T,P=0,R=0,B=0)=>{const G=!T.isMaterial,N=new wt(x,G?this.kitMat:T);return G&&(N.userData.look=T),N.position.set(P,R,B),z.add(N),this.disposables.push(x),N},a=(z,x,T,P,R,B,G,N=1,U=1)=>{const O=o(z,new qe(x,T,6,14),P,R,B,G);return O.rotation.x=Math.PI/2,O.scale.set(N,1,U),O};this.group.add(this.torso),a(this.torso,.165,.34,s.wetsuit,0,0,.14,1.15,.86),a(this.torso,.178,.2,s.bcd,0,.012,.22,1.18,.95);for(const z of[-1,1])o(this.torso,new St(.035,.11,.24),s.suitPanel,z*.2,0,.2);for(const z of[-1,1]){o(this.torso,new Wt(.084,14,10),s.bcd,z*.19,.02,.355).scale.set(1,.8,1.06);const T=o(this.torso,new St(.052,.024,.3),s.rubber,z*.105,.168,.2);T.rotation.x=.06}o(this.torso,new St(.3,.035,.045),s.bcdTrim,0,-.158,.3),o(this.torso,new St(.05,.045,.055),s.metal,.04,-.17,.3),o(this.torso,new Pt(.13,.018,6,16,Math.PI*.95),s.rubber,-.16,-.06,.26).rotation.set(Math.PI/2,.25,.5);const i=o(this.torso,new Dt(.024,.024,.05,10),s.metal,-.17,-.165,.36);i.rotation.x=Math.PI/2,a(this.torso,.152,.14,s.wetsuit,0,-.005,-.16,1.14,.88),o(this.torso,new Pt(.17,.028,8,22),s.rubber,0,-.004,-.13).scale.set(1.12,.88,1),o(this.torso,new St(.062,.042,.06),s.metal,0,-.155,-.13);for(const z of[-1,1]){const x=o(this.torso,new qe(.036,.07,4,10),s.bcd,z*.185,-.02,-.13);x.rotation.x=Math.PI/2}o(this.torso,new St(.31,.026,.32),s.bcd,0,.162,.19);for(const z of[-1,1]){a(this.torso,.066,.42,s.tank,z*.08,.232,.17,1,1);const x=o(this.torso,new Dt(.0685,.066,.075,14),s.rubber,z*.08,.232,-.072);x.rotation.x=Math.PI/2,o(this.torso,new Pt(.07,.011,6,16),s.metal,z*.08,.232,.03).scale.set(1,1,1.4),o(this.torso,new Pt(.07,.011,6,16),s.metal,z*.08,.232,.31).scale.set(1,1,1.4);const R=o(this.torso,new Dt(.024,.028,.07,10),s.metal,z*.08,.232,.446);R.rotation.x=Math.PI/2;const B=o(this.torso,new Dt(.036,.036,.02,12),s.rubber,z*.08,.232,.488);B.rotation.x=Math.PI/2}const c=o(this.torso,new Dt(.02,.02,.12,10),s.metal,0,.232,.446);c.rotation.z=Math.PI/2;const u=o(this.torso,new Dt(.034,.03,.085,12),s.metal,0,.285,.446);u.rotation.x=Math.PI/2,o(this.torso,new Dt(.045,.045,.03,14),s.rubber,0,.288,.442),o(this.torso,new Pt(.16,.017,6,20,Math.PI*.95),s.rubber,.12,.16,.455).rotation.set(Math.PI/2,.5,Math.PI*.42),this.head.position.set(0,.03,.575),this.torso.add(this.head),a(this.head,.056,.05,s.wetsuit,0,-.005,-.06,1.1,.95),o(this.head,new Wt(.118,20,16),s.wetsuit,0,.005,0).scale.set(.94,.98,1.08),o(this.head,new Wt(.07,14,12),s.skin,0,-.04,.06).scale.set(1,.82,.9),o(this.head,new Pt(.082,.018,8,24),s.rubber,0,.012,.1).scale.set(1.16,.84,1.15),o(this.head,new Wt(.092,20,14),s.glass,0,.012,.088).scale.set(1.1,.78,.62);const f=o(this.head,new St(.13,.024,.03),s.rubber,0,.085,.085);f.rotation.x=-.25,o(this.head,new Pt(.121,.015,6,20),s.rubber,0,.012,-.012).scale.set(.97,.95,1.2);const w=o(this.head,new Dt(.032,.027,.07,12),s.metal,.015,-.062,.112);w.rotation.x=Math.PI/2;const y=o(this.head,new Dt(.024,.03,.04,10),s.rubber,.015,-.062,.155);y.rotation.x=Math.PI/2,o(this.head,new Pt(.085,.014,6,14,Math.PI*.8),s.rubber,.075,-.03,.02).rotation.set(.9,.5,.9);const M=(z,x,T)=>{x.position.set(z*.21,.012,.365),this.torso.add(x),o(x,new Wt(.07,14,10),s.bcd,0,.004,0).scale.set(1.04,.88,1.05),a(x,.048,.19,s.wetsuit,0,0,.13,1,1);const R=o(x,new St(.022,.05,.13),s.suitPanel,z*.04,0,.13);R.rotation.z=z*.2,o(x,new Wt(.05,12,10),s.wetsuit,0,0,.26),x.add(T),T.position.set(0,0,.26),a(T,.042,.19,s.wetsuit,0,0,.115,1,1),o(T,new Pt(.045,.013,6,14),s.suitPanel,0,0,.215).scale.set(1.05,1.05,1.6),o(T,new Wt(.05,14,10),s.rubber,0,0,.275).scale.set(.92,.72,1.25),o(T,new qe(.017,.036,4,8),s.rubber,z*-.04,-.012,.262).rotation.set(.5,0,z*.9)};M(1,this.armR,this.foreR),M(-1,this.armL,this.foreL);const A=o(this.foreR,new Dt(.032,.028,.15,14),s.metal,0,-.022,.4);A.rotation.x=Math.PI/2,o(this.foreR,new Pt(.034,.01,6,14),s.rubber,0,-.022,.36).scale.set(1,1,1.8);const k=o(this.foreR,new Dt(.05,.036,.06,14),s.rubber,0,-.022,.49);k.rotation.x=Math.PI/2,o(this.foreR,new Ao(.044,18),this.lensMat,0,-.022,.522),this.foreR.add(this.handLight),this.handLight.position.set(0,-.022,.54),o(this.foreL,new St(.072,.036,.05),this.computerMat,0,.048,.19),o(this.foreL,new St(.082,.018,.03),s.rubber,0,.045,.19);const C=(z,x,T,P)=>{x.position.set(z*.095,-.03,-.2),this.torso.add(x),a(x,.074,.24,s.wetsuit,0,0,-.165,1.06,1);const R=o(x,new St(.03,.13,.2),s.suitPanel,z*.06,.005,-.16);R.rotation.z=z*.25,x.add(T),T.position.set(0,0,-.33),o(T,new Wt(.07,12,10),s.suitPanel,0,.015,0).scale.set(.92,.78,1.08),a(T,.056,.22,s.wetsuit,0,0,-.15,1.02,.95),o(T,new Wt(.052,12,10),s.rubber,0,-.005,-.285),T.add(P),P.position.set(0,0,-.285),a(P,.055,.12,s.rubber,0,-.004,-.04,1.02,.86),o(P,new Pt(.05,.012,6,12,Math.PI),s.metal,0,-.01,.02).rotation.set(Math.PI/2,0,Math.PI*.5),o(P,ea(),s.fins,0,0,-.09),o(P,new St(.1,.012,.035),s.finsTip,0,-.012,-.69)};C(1,this.legR,this.kneeR,this.finR),C(-1,this.legL,this.kneeL,this.finL),this.bakeRig(),this.armR.rotation.set(.26,.08,0),this.foreR.rotation.set(-.08,0,0),this.armL.rotation.set(.5,-.32,0),this.foreL.rotation.set(-.4,0,0)}bakeRig(){const t=[this.torso,this.head,this.armL,this.armR,this.foreL,this.foreR,this.legL,this.legR,this.kneeL,this.kneeR,this.finL,this.finR];for(const e of t){const s=e.children.filter(v=>v.isMesh&&!!v.userData.look);if(s.length===0)continue;const o=[],a=[],r=[],i=[],l=[];for(const v of s){v.updateMatrix();const h=v.userData.look,d=v.geometry.index?v.geometry.toNonIndexed():v.geometry.clone();d.applyMatrix4(v.matrix);const p=d.getAttribute("position"),m=d.getAttribute("normal"),f=h.rimColor??[.25,.5,.65],g=h.rimStrength??.22,w=h.specPower??36,y=h.specStrength??.35;for(let M=0;M<p.count;M++)o.push(p.getX(M),p.getY(M),p.getZ(M)),a.push(m.getX(M),m.getY(M),m.getZ(M)),r.push(h.color[0],h.color[1],h.color[2]),i.push(f[0],f[1],f[2]),l.push(g,w,y,0);d.dispose(),e.remove(v);const b=this.disposables.indexOf(v.geometry);b>=0&&this.disposables.splice(b,1),v.geometry.dispose()}const c=new Xt;c.setAttribute("position",new he(o,3)),c.setAttribute("normal",new he(a,3)),c.setAttribute("aColor",new he(r,3)),c.setAttribute("aRimCol",new he(i,3)),c.setAttribute("aProps",new he(l,4)),c.computeBoundingSphere();const u=new wt(c,this.kitMat);u.frustumCulled=!1,e.add(u),this.disposables.push(c)}}animate(t,e,s,o){const a=s,r=Math.sin(e),i=Math.sin(e+Math.PI);this.legR.rotation.x=r*.4*a-.04,this.legL.rotation.x=i*.4*a-.04,this.kneeR.rotation.x=(.1+.3*Math.max(0,Math.sin(e-.9)))*a+.05,this.kneeL.rotation.x=(.1+.3*Math.max(0,Math.sin(e+Math.PI-.9)))*a+.05,this.finR.rotation.x=Math.sin(e-1.7)*.32*a,this.finL.rotation.x=Math.sin(e+Math.PI-1.7)*.32*a,this.torso.rotation.z=Math.sin(e*.5)*.035*a,this.torso.rotation.x=Math.sin(t*.8)*.012+o*.03,this.head.rotation.x=-.06+Math.sin(t*.5)*.03,this.armR.rotation.x=.26+Math.sin(t*.9)*.022-o*.06,this.armL.rotation.x=.5+Math.sin(t*.8+1.2)*.028-o*.05,this.armL.rotation.y=-.32+Math.sin(t*.6)*.04;const l=.85+.15*Math.sin(t*2.2);this.computerMat.uniforms.uEmissive.value.setRGB(.12*l,1.1*l,1.5*l)}sync(t,e,s,o,a){this.group.position.copy(t),this.group.rotation.set(-s,e,o),this.group.updateMatrixWorld(!0),this.handLight.getWorldPosition(this.lightPos),this.lightDir.set(0,-.075,1).normalize().applyQuaternion(this.group.quaternion);const r=.25+a*5.2;this.lensMat.uniforms.uEmissive.value.setRGB(r*1,r*.78,r*.48)}dispose(){for(const t of this.disposables)t.dispose()}}function ea(){const e=[-1,-.5,0,.5,1],s=[],o=[];for(let r=0;r<=6;r++){const i=r/6,l=-i*.62,c=.062+.052*Math.pow(i,.75),u=.03*Math.sin(i*Math.PI)-.018*i;for(let v=0;v<5;v++){const h=v===1||v===3?-.012:v===2?.008:.011;s.push(e[v]*c,u+h,l)}}for(let r=0;r<6;r++){const i=r*5,l=i+5;for(let c=0;c<4;c++){const u=i+c,v=i+c+1,h=l+c,d=l+c+1;o.push(u,v,h,v,d,h)}}const a=new Xt;return a.setAttribute("position",new he(s,3)),a.setIndex(o),a.computeVertexNormals(),a}class sa{camera;pos=new j;look=new j;roll=0;fov=58;lastYaw=0;yawRate=0;trauma=0;constructor(t){this.camera=new So(58,t,.08,420)}addTrauma(t){this.trauma=V(this.trauma+t,0,1)}snap(t,e,s,o){const a=_e(e,s);this.pos.copy(t).addScaledVector(a,-4.1),this.pos.y+=1.02,this.pos.y=Math.min(-.6,Math.max(ot(this.pos.x,this.pos.z,o)+.72,this.pos.y)),this.look.copy(t).addScaledVector(a,2.4),this.look.y+=.25,this.roll=0,this.fov=58,this.lastYaw=e,this.apply(0)}update(t,e,s,o,a,r){const i=_e(a.yaw,a.pitch),l=4.1+.8*V(a.boost,0,1),c=oa.copy(s).addScaledVector(i,-l);c.y+=1.02+.16*V(a.boost,0,1);const u=5.2;this.pos.x=dt(this.pos.x,c.x,u,t),this.pos.y=dt(this.pos.y,c.y,u,t),this.pos.z=dt(this.pos.z,c.z,u,t);const v=ot(this.pos.x,this.pos.z,r)+.72;this.pos.y<v&&(this.pos.y=dt(this.pos.y,v,14,t)),this.pos.y>-.55&&(this.pos.y=-.55);const h=na.copy(s).addScaledVector(i,2.4);h.y+=.36,h.x+=o.x*.045,h.z+=o.z*.045,h.y=Math.max(h.y,ot(h.x,h.z,r)+.55);const d=7.5;this.look.x=dt(this.look.x,h.x,d,t),this.look.y=dt(this.look.y,h.y,d,t),this.look.z=dt(this.look.z,h.z,d,t);let p=a.yaw-this.lastYaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.lastYaw=a.yaw,this.yawRate=dt(this.yawRate,t>0?p/t:0,6,t);const m=a.reducedMotion?0:V(-a.strafe*.055-this.yawRate*.028,-.09,.09);this.roll=dt(this.roll,m,4.5,t);const f=58+15*V(a.speedNorm*.95,0,1)*.65+9*V(a.boost,0,1);this.fov=dt(this.fov,f,4,t),this.trauma=Math.max(0,this.trauma-t*1.9),this.apply(e)}apply(t){this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.roll!==0&&this.camera.rotateZ(this.roll);const e=this.trauma*this.trauma;if(e>2e-4){const s=t*34;this.camera.rotateX(Math.sin(s*1.13+1.7)*e*.045),this.camera.rotateY(Math.sin(s*.91+.4)*e*.04),this.camera.rotateZ(Math.sin(s*1.31+2.9)*e*.05)}Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const oa=new j,na=new j;function _e(n,t){const e=Math.cos(t);return new j(Math.sin(n)*e,Math.sin(t),Math.cos(n)*e)}class aa{keys=new Set;lookDX=0;lookDY=0;scanQueued=!1;logQueued=!1;pauseQueued=!1;enabled=!0;locked=!1;touchMode=!1;touchMoveX=0;touchMoveZ=0;touchVertical=0;touchBoost=!1;dragging=!1;lastPX=0;lastPY=0;lookPointer=null;movePointer=null;stickOriginX=0;stickOriginY=0;stickEl=null;stickKnob=null;canvas;cb;detach=[];constructor(t,e){this.canvas=t,this.cb=e,this.touchMode=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.innerWidth<1200,this.bind()}setStickElements(t,e){this.stickEl=t,this.stickKnob=e}on(t,e,s,o){t.addEventListener(e,s,o),this.detach.push(()=>t.removeEventListener(e,s,o))}bind(){const t=o=>{const a=o.target;return!!a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable)};this.on(window,"keydown",o=>{if(t(o))return;const a=o.code;["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a)&&(this.enabled||a==="Space"||a==="Tab")&&o.preventDefault(),!o.repeat&&(this.cb.onFirstGesture?.(),this.keys.add(a),a==="KeyE"&&(this.scanQueued=!0),(a==="KeyL"||a==="Tab")&&(this.logQueued=!0),(a==="Escape"||a==="KeyP")&&(this.pauseQueued=!0),this.cb.onKey?.(a))}),this.on(window,"keyup",o=>{this.keys.delete(o.code)}),this.on(window,"blur",()=>{this.keys.clear(),this.touchBoost=!1,this.touchMoveX=0,this.touchMoveZ=0,this.touchVertical=0}),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"&&(this.cb.onFirstGesture?.(),!!this.enabled)){if(!this.locked&&this.canvas.requestPointerLock){const r=this.canvas.requestPointerLock();r&&typeof r.catch=="function"&&r.catch(()=>{})}this.dragging=!0,this.lastPX=a.clientX,this.lastPY=a.clientY}}),this.on(window,"pointerup",o=>{o.pointerType!=="touch"&&(this.dragging=!1)}),this.on(window,"mousemove",o=>{const a=o;this.enabled&&(this.locked?(this.lookDX+=a.movementX,this.lookDY+=a.movementY):this.dragging&&(this.lookDX+=a.clientX-this.lastPX,this.lookDY+=a.clientY-this.lastPY,this.lastPX=a.clientX,this.lastPY=a.clientY))});const e=()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)};document.addEventListener("pointerlockchange",e),this.detach.push(()=>document.removeEventListener("pointerlockchange",e)),this.on(this.canvas,"contextmenu",o=>o.preventDefault()),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"||(this.cb.onFirstGesture?.(),this.touchMode=!0,!this.enabled))return;if(a.clientX<window.innerWidth*.42&&a.clientY>window.innerHeight*.4&&this.stickEl){this.movePointer=a.pointerId;const i=this.stickEl.getBoundingClientRect();this.stickOriginX=i.left+i.width/2,this.stickOriginY=i.top+i.height/2,this.updateStick(a.clientX,a.clientY,i.width*.42)}else(this.lookPointer===null||this.lookPointer===a.pointerId)&&this.lookPointer===null&&(this.lookPointer=a.pointerId,this.lastPX=a.clientX,this.lastPY=a.clientY)}),this.on(window,"pointermove",o=>{const a=o;if(a.pointerType==="touch"){if(a.pointerId===this.movePointer&&this.stickEl){const r=this.stickEl.getBoundingClientRect();this.updateStick(a.clientX,a.clientY,r.width*.42)}else if(a.pointerId===this.lookPointer){if(!this.enabled)return;this.lookDX+=(a.clientX-this.lastPX)*1.35,this.lookDY+=(a.clientY-this.lastPY)*1.35,this.lastPX=a.clientX,this.lastPY=a.clientY}}});const s=o=>{const a=o;a.pointerType==="touch"&&(a.pointerId===this.movePointer&&(this.movePointer=null,this.touchMoveX=0,this.touchMoveZ=0,this.stickKnob&&(this.stickKnob.style.transform="translate(-50%, -50%)")),a.pointerId===this.lookPointer&&(this.lookPointer=null))};this.on(window,"pointerup",s),this.on(window,"pointercancel",s)}updateStick(t,e,s){let o=(t-this.stickOriginX)/s,a=(e-this.stickOriginY)/s;const r=Math.hypot(o,a);r>1&&(o/=r,a/=r);const i=.14,l=c=>Math.abs(c)<i?0:(c-Math.sign(c)*i)/(1-i);this.touchMoveX=l(o),this.touchMoveZ=l(-a),this.stickKnob&&(this.stickKnob.style.transform=`translate(calc(-50% + ${o*s}px), calc(-50% + ${a*s}px))`)}pressTouch(t,e){this.cb.onFirstGesture?.(),t==="scan"&&e&&(this.scanQueued=!0),t==="log"&&e&&(this.logQueued=!0),t==="pause"&&e&&(this.pauseQueued=!0),t==="boost"&&(this.touchBoost=e)}setEnabled(t){this.enabled=t,t||(this.lookDX=0,this.lookDY=0)}requestLock(){if(!this.locked&&this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}exitLock(){this.locked&&document.exitPointerLock&&document.exitPointerLock()}frame(t){const e=this.keys;let s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),o=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),a=(e.has("Space")?1:0)-(e.has("KeyC")||e.has("ControlLeft")?1:0),r=e.has("ShiftLeft")||e.has("ShiftRight"),i=this.lookDX,l=this.lookDY,c=this.scanQueued,u=this.logQueued,v=this.pauseQueued;this.lookDX=0,this.lookDY=0,this.scanQueued=!1,this.logQueued=!1,this.pauseQueued=!1,s+=this.touchMoveX,o+=this.touchMoveZ,a+=this.touchVertical,r=r||this.touchBoost;const h=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[];for(const p of h){if(!p||!p.connected)continue;const m=g=>Math.abs(p.axes[g]??0)>.16?p.axes[g]:0;i+=m(0)*620*t,l+=m(1)*420*t,s+=m(2),o+=-m(3);const f=g=>!!p.buttons[g]?.pressed;f(7)&&(r=!0),f(0)&&(a+=1),f(1)&&(a-=1),f(2)&&(c=!0),f(3)&&(u=!0),f(9)&&(v=!0);break}s=V(s,-1,1),o=V(o,-1,1),a=V(a,-1,1);const d=Math.abs(s)+Math.abs(o)+Math.abs(a)+Math.abs(i)+Math.abs(l)>.001||r||c||u||v;return{moveX:this.enabled?s:0,moveZ:this.enabled?o:0,vertical:this.enabled?a:0,boost:r&&this.enabled,lookX:this.enabled?i:0,lookY:this.enabled?l:0,scan:c&&this.enabled,log:u&&this.enabled,pause:v,anyInput:d,pointerLocked:this.locked}}dispose(){for(const t of this.detach)t();this.detach=[]}}const Je=[[110,164.81,261.63,329.63,392],[87.31,130.81,220,329.63,349.23],[130.81,196,261.63,392,440],[98,146.83,246.94,329.63,369.99]];class ia{ctx=null;master=null;sfx=null;pad=null;revIn=null;noiseBuf=null;padOsc=[];bodyGain=null;rumbleGain=null;subGain=null;shimmerGain=null;whaleTimer=20;chordTimer=0;chordIndex=0;lastKick=0;started=!1;muted=!1;paused=!1;ensure(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e;try{e=new t}catch{return}this.ctx=e,this.started=!0;const s=e.createGain();s.gain.value=this.muted?0:.85;const o=e.createDynamicsCompressor();o.threshold.value=-16,o.knee.value=18,o.ratio.value=5,o.attack.value=.01,o.release.value=.3,s.connect(o),o.connect(e.destination),this.master=s;const a=e.createConvolver();a.buffer=this.makeImpulse(e,2.6,2.6);const r=e.createGain();r.gain.value=.5,a.connect(r),r.connect(s);const i=e.createGain();i.gain.value=.55,i.connect(a),this.revIn=i;const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),c=l.getChannelData(0);let u=0;for(let k=0;k<c.length;k++){const C=Math.random()*2-1;u=(u+.02*C)/1.02,c[k]=u*3.2}this.noiseBuf=l;const v=e.createGain();v.gain.value=.9,v.connect(s);const h=(k,C,z,x)=>{const T=e.createBufferSource();T.buffer=l,T.loop=!0;const P=e.createBiquadFilter();P.type=k,P.frequency.value=C,P.Q.value=z;const R=e.createGain();return R.gain.value=x,T.connect(P),P.connect(R),R.connect(v),T.start(e.currentTime+Math.random()*.5),R};this.rumbleGain=h("lowpass",150,.6,.5),this.bodyGain=h("bandpass",420,.55,.32),this.shimmerGain=h("highpass",2600,.5,.03);const d=e.createOscillator();d.frequency.value=.08;const p=e.createGain();p.gain.value=.1,d.connect(p),p.connect(this.bodyGain.gain),d.start();const m=e.createOscillator();m.type="sine",m.frequency.value=46;const f=e.createOscillator();f.type="sine",f.frequency.value=69.3;const g=e.createGain();g.gain.value=0,m.connect(g);const w=e.createGain();w.gain.value=.25,f.connect(w),w.connect(g),g.connect(v),m.start(),f.start(),this.subGain=g;const y=e.createGain();y.gain.value=.05;const b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=640,b.Q.value=.4,y.connect(b),b.connect(s),b.connect(i);const M=e.createOscillator();M.frequency.value=.06;const A=e.createGain();A.gain.value=.018,M.connect(A),A.connect(y.gain),M.start(),this.pad=y;for(let k=0;k<5;k++){const C=e.createOscillator();C.type=k<2?"sine":"triangle",C.frequency.value=Je[0][k],C.detune.value=(k-2)*4;const z=e.createGain();z.gain.value=k<2?.5:.3,C.connect(z),z.connect(y),C.start(),this.padOsc.push(C)}const S=e.createGain();S.gain.value=.9,S.connect(s),S.connect(i),this.sfx=S,this.whaleTimer=14+Math.random()*10}makeImpulse(t,e,s){const o=Math.floor(t.sampleRate*e),a=t.createBuffer(2,o,t.sampleRate);for(let r=0;r<2;r++){const i=a.getChannelData(r);for(let l=0;l<o;l++){const c=l/o;i[l]=(Math.random()*2-1)*Math.pow(1-c,s)*(1-.5*c)}}return a}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.paused?.4:.85,this.ctx.currentTime,.08)}setPaused(t){this.paused=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:t?.42:.85,this.ctx.currentTime,.12)}update(t,e,s,o){const a=this.ctx;if(!a||!this.started)return;const r=a.currentTime,i=Math.max(0,e);if(this.bodyGain&&this.bodyGain.gain.setTargetAtTime(.34*(1-.55*Math.min(1,i/160)),r,.6),this.shimmerGain&&this.shimmerGain.gain.setTargetAtTime(.034*Math.exp(-i*.028),r,.6),this.subGain&&this.subGain.gain.setTargetAtTime(.02+.22*Math.min(1,Math.max(0,(i-30)/160)),r,.8),this.rumbleGain&&this.rumbleGain.gain.setTargetAtTime(.42+.3*Math.min(1,i/240)+.1*s,r,.5),this.pad&&this.pad.gain.setTargetAtTime(.045+.02*Math.min(1,i/120),r,1),this.chordTimer+=t,this.chordTimer>15){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%Je.length;const l=Je[this.chordIndex];this.padOsc.forEach((c,u)=>c.frequency.setTargetAtTime(l[u],r+.1,1.6))}o&&(this.whaleTimer-=t,this.whaleTimer<=0&&(this.whaleTimer=24+Math.random()*24,this.whaleCall()))}kick(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuf)return;const s=e.currentTime;if(s-this.lastKick<.16)return;this.lastKick=s;const o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(230,s),a.frequency.exponentialRampToValueAtTime(110,s+.25),a.Q.value=1.1;const r=e.createGain(),i=.16*t;r.gain.setValueAtTime(1e-4,s),r.gain.exponentialRampToValueAtTime(i,s+.03),r.gain.exponentialRampToValueAtTime(1e-4,s+.32),o.connect(a),a.connect(r),r.connect(this.sfx),o.start(s,Math.random()*2),o.stop(s+.4);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(64,s),l.frequency.exponentialRampToValueAtTime(38,s+.22);const c=e.createGain();c.gain.setValueAtTime(i*.9,s),c.gain.exponentialRampToValueAtTime(1e-4,s+.26),l.connect(c),c.connect(this.sfx),l.start(s),l.stop(s+.3)}bubbles(t=3){const e=this.ctx;if(!(!e||!this.sfx))for(let s=0;s<t;s++){const o=e.currentTime+s*(.045+Math.random()*.07),a=e.createOscillator();a.type="sine";const r=460+Math.random()*520;a.frequency.setValueAtTime(r,o),a.frequency.exponentialRampToValueAtTime(r*2.1,o+.07);const i=e.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(.035,o+.012),i.gain.exponentialRampToValueAtTime(1e-4,o+.1),a.connect(i),i.connect(this.sfx),a.start(o),a.stop(o+.14)}}boost(){const t=this.ctx;if(!t||!this.sfx||!this.noiseBuf)return;const e=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(220,e),o.frequency.exponentialRampToValueAtTime(1500,e+.35),o.frequency.exponentialRampToValueAtTime(240,e+1),o.Q.value=1.2;const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.32,e+.12),a.gain.exponentialRampToValueAtTime(1e-4,e+1.1),s.connect(o),o.connect(a),a.connect(this.sfx),s.start(e,Math.random()*2),s.stop(e+1.2);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(88,e),r.frequency.exponentialRampToValueAtTime(42,e+.7);const i=t.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.8),r.connect(i),i.connect(this.sfx),r.start(e),r.stop(e+.9)}ping(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(o,a,r,i,l)=>{const c=t.createOscillator();c.type="sine",c.frequency.setValueAtTime(r,o),c.frequency.exponentialRampToValueAtTime(i,o+l*.8);const u=t.createOscillator();u.type="sine",u.frequency.setValueAtTime(r*2.01,o),u.frequency.exponentialRampToValueAtTime(i*2.01,o+l*.8);const v=t.createGain();v.gain.setValueAtTime(1e-4,o),v.gain.exponentialRampToValueAtTime(a,o+.015),v.gain.exponentialRampToValueAtTime(1e-4,o+l);const h=t.createGain();h.gain.value=.28,c.connect(v),u.connect(h),h.connect(v),v.connect(this.sfx),this.revIn&&v.connect(this.revIn),c.start(o),u.start(o),c.stop(o+l+.05),u.stop(o+l+.05)};s(e,.2,1180,880,1.2),s(e+.34,.075,1180*.985,880,1)}discover(t){const e=this.ctx;if(!e||!this.sfx)return;const s=e.currentTime;({species:[659.25,987.77,1318.51],landmark:[293.66,440,587.33,739.99],relic:[440,659.25,880,1108.73]})[t].forEach((r,i)=>{const l=s+i*(t==="landmark"?.14:.085);for(let c=0;c<2;c++){const u=e.createOscillator();u.type=c===0?"sine":"triangle",u.frequency.setValueAtTime(r*(c===0?1:2.005),l);const v=e.createGain(),h=(c===0?.16:.045)*(t==="relic"?1.15:1);v.gain.setValueAtTime(1e-4,l),v.gain.exponentialRampToValueAtTime(h,l+.02),v.gain.exponentialRampToValueAtTime(1e-4,l+1.4+i*.15),u.connect(v),v.connect(this.sfx),this.revIn&&v.connect(this.revIn),u.start(l),u.stop(l+1.8+i*.15)}})}ui(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=t.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,e),s.frequency.exponentialRampToValueAtTime(520,e+.06);const o=t.createGain();o.gain.setValueAtTime(.05,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.08),s.connect(o),o.connect(this.sfx),s.start(e),s.stop(e+.1)}whaleCall(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(a,r,i,l,c)=>{const u=t.createOscillator();u.type="sine",u.frequency.setValueAtTime(r,a),u.frequency.exponentialRampToValueAtTime(i,a+l*.55),u.frequency.exponentialRampToValueAtTime(r*1.12,a+l);const v=t.createOscillator();v.frequency.value=4.6+Math.random();const h=t.createGain();h.gain.value=3.2,v.connect(h),h.connect(u.frequency);const d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=520,d.Q.value=2.5;const p=t.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.exponentialRampToValueAtTime(c,a+.55),p.gain.setValueAtTime(c,a+l*.55),p.gain.exponentialRampToValueAtTime(1e-4,a+l),u.connect(d),d.connect(p),p.connect(this.sfx),this.revIn&&p.connect(this.revIn),u.start(a),v.start(a),u.stop(a+l+.1),v.stop(a+l+.1)},o=150+Math.random()*70;s(e,o,o*1.42,2.6,.075),s(e+2.9,o*1.32,o*.86,2.2,.055)}}const le=5,qs=1.85,Me=new j(0,-6.4,-2.6),Ne=.06,rs=-.055;class ra{constructor(t,e,s){this.save=t,this.world=e,this.events=s,this.pos.y=Math.max(ot(this.pos.x,this.pos.z,e.seed)+2.5,-6.4),this.scanCooldown=0}pos=Me.clone();vel=new j;yaw=Ne;pitch=rs;diveYaw=Ne;divePitch=rs;roll=0;boost=0;justBoosted=!1;speedNorm=0;kickPhase=0;kickAmp=.25;lightPower=0;depth=6.4;scanTime=0;scanCooldown=0;scanOrigin=new j;scanMarkerTargets=[];distance=0;bubbleTimer=0;discoverTimer=0;saveTimer=0;lastBoostHeld=!1;kickTick=0;prevYaw=Ne;yawRate=0;nearby=[];time=0;teleport(t,e,s,o,a){this.pos.set(t,e,s),this.vel.set(0,0,0),this.yaw=o,this.pitch=a,this.diveYaw=o,this.divePitch=a,this.roll=0,this.prevYaw=o,this.boost=0,this.updateLightAndDepth()}updateLightAndDepth(){this.depth=Math.max(0,-this.pos.y),this.lightPower=ft(14,44,this.depth)}update(t,e,s,o){this.time=e,this.updateLightAndDepth(),this.yaw+=s.lookX*.0022,this.pitch-=s.lookY*.0019,this.pitch=V(this.pitch,-1.12,1.12);const a=_e(this.yaw,this.pitch),r=new j(Math.cos(this.yaw),0,-Math.sin(this.yaw)),i=s.boost,l=i&&!this.lastBoostHeld;this.lastBoostHeld=i,this.boost=dt(this.boost,i?1:0,i?5.5:2,t);let c=s.moveZ;i&&c<.05&&(c=1);const u=le*(1+(qs-1)*this.boost),v=a.x*c*u+r.x*s.moveX*u*.68,h=a.y*c*u+s.vertical*u*.62,d=a.z*c*u+r.z*s.moveX*u*.68,p=Math.abs(c)+Math.abs(s.moveX)+Math.abs(s.vertical)>.01,m=p?3.2:1.15;this.vel.x=dt(this.vel.x,v,m,t),this.vel.y=dt(this.vel.y,h,p?3.4:1.6,t),this.vel.z=dt(this.vel.z,d,m,t),this.justBoosted=l,l&&(this.vel.addScaledVector(a,1.7),this.events.onBoost()),this.pos.addScaledVector(this.vel,t);const f=ot(this.pos.x,this.pos.z,this.world.seed)+.85;this.pos.y<f&&(this.pos.y=f,this.vel.y<0&&(this.vel.y=0)),this.pos.y>-.55&&(this.pos.y=-.55,this.vel.y>0&&(this.vel.y=0));const g=this.vel.length()*t;this.distance+=g,this.distance>this.save.bestDistance&&(this.save.bestDistance=this.distance),this.depth>this.save.deepest&&(this.save.deepest=this.depth),this.diveYaw,this.diveYaw=Eo(this.diveYaw,this.yaw,7.5,t),this.divePitch=dt(this.divePitch,this.pitch,7.5,t);let w=this.yaw-this.prevYaw;w>Math.PI&&(w-=Math.PI*2),w<-Math.PI&&(w+=Math.PI*2),this.prevYaw=this.yaw;const y=t>0?V(w/t,-3.5,3.5):0;this.yawRate=dt(this.yawRate,y,6,t);const b=o?0:V(-s.moveX*.3-this.yawRate*.055,-.58,.58);this.roll=dt(this.roll,b,4.5,t);const M=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.6;this.speedNorm=V(M/(le*qs),0,1);const A=4.4+5.4*V(M/le,0,2);this.kickPhase+=t*A,this.kickAmp=dt(this.kickAmp,.2+.8*V(M/le,0,1.6),3.2,t);const S=Math.floor(this.kickPhase/Math.PI);if(S!==this.kickTick&&(this.kickTick=S,this.events.onKick(.32+.68*V(M/le,0,1.4)),M>.8)){const k=S%2===0?1:-1,C=this.pos.x-a.x*1.5+r.x*k*.12,z=this.pos.y+.15,x=this.pos.z-a.z*1.5+r.z*k*.12;this.events.onBubble(C,z,x,-a.x*.35,.5,-a.z*.35,.11+Math.random()*.07)}if(this.bubbleTimer-=t,this.bubbleTimer<=0){this.bubbleTimer=.42-.2*V(M/le,0,1.4);const k=this.pos.x+a.x*.62+r.x*.08,C=this.pos.y+.26,z=this.pos.z+a.z*.62+r.z*.08;this.events.onBubble(k,C,z,this.vel.x*.12,.55,this.vel.z*.12,.12+Math.random()*.12),Math.random()<.35&&this.events.onBubble(k+.07,C+.03,z,this.vel.x*.1+.1,.6,this.vel.z*.1,.08+Math.random()*.08)}this.scanCooldown=Math.max(0,this.scanCooldown-t),this.scanTime>0?(this.scanTime=Math.max(0,this.scanTime-t),this.refreshScanMarkers()):this.scanMarkerTargets.length>0&&(this.scanMarkerTargets=[]),s.scan&&this.scanCooldown<=0&&(this.scanCooldown=3.6,this.scanTime=2.8,this.scanOrigin.copy(this.pos),this.events.onScan(this.scanOrigin.clone()),this.checkDiscoveries(!0),this.refreshScanMarkers()),this.discoverTimer-=t,this.discoverTimer<=0&&(this.discoverTimer=.22,this.checkDiscoveries(!1)),this.scanTime>0&&this.refreshScanMarkers(),this.saveTimer+=t,this.saveTimer>3.5&&(this.saveTimer=0,this.events.onAutosave())}isLogged(t){return t.kind==="relic"?this.save.relics.includes(t.id):this.save.catalog.includes(t.speciesId)}checkDiscoveries(t){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,t?40:36);this.nearby=e;for(const s of e){const o=t?Math.max(s.radius*1.8,s.radius+11):s.radius;if(s.dist>o)continue;if(s.kind==="relic"){if(this.save.relics.includes(s.id))continue;this.save.relics.push(s.id),this.world.collectRelic(s.id);const r=this.save.relics.length;this.events.onNotice("relic","Amber Relic recovered",`${r} relic${r===1?"":"s"} in your Field Log`),this.events.onDiscover("relic",s.x,s.y,s.z),this.events.onAutosave();continue}if(this.save.catalog.includes(s.speciesId))continue;const a=Do(s.speciesId);if(a){if(this.save.catalog.push(s.speciesId),s.kind==="species"){const r=Se.get(s.speciesId);this.events.onNotice("species",`New species · ${a.name}`,r?r.latin:"")}else this.events.onNotice("landmark",`Landmark documented · ${a.name}`,"Added to your Field Log");this.events.onDiscover(s.kind,s.x,s.y,s.z),this.events.onAutosave()}}}refreshScanMarkers(){const t=[];for(const e of this.nearby)if(!this.isLogged(e)&&!(e.dist>44)){if(e.kind==="relic")t.push({id:e.id,name:"Amber Relic",kind:"relic",x:e.x,y:e.y,z:e.z,dist:e.dist});else if(e.kind==="landmark"){const s=ps.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"landmark",x:e.x,y:e.y,z:e.z,dist:e.dist})}else{const s=Se.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"species",x:e.x,y:e.y,z:e.z,dist:e.dist})}if(t.length>=5)break}this.scanMarkerTargets=t}forceDiscoverAll(t=5){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,120);let s=0;for(const o of e)if(!this.isLogged(o)&&(o.kind==="relic"?(this.save.relics.push(o.id),this.world.collectRelic(o.id),this.events.onDiscover("relic",o.x,o.y,o.z),s++):(this.save.catalog.push(o.speciesId),this.events.onDiscover(o.kind,o.x,o.y,o.z),s++),s>=t))break;this.events.onAutosave()}speed(){return this.vel.length()}get headingDeg(){return(this.yaw*180/Math.PI%360+360)%360}get nearbyCount(){return this.nearby.length}get timeNow(){return this.time}}const ro="hadal.save.v1",ca=["show","balanced","light"];function pe(){return{v:1,seed:ge,deepest:0,bestDistance:0,dives:0,catalog:[],relics:[],quality:"auto",muted:!1,visitedAt:0}}const la=n=>n==="auto"||n==="show"||n==="balanced"||n==="light";function ha(n){const t=pe();if(!n||typeof n!="object")return t;const e=n,s=(a,r,i,l)=>typeof a=="number"&&Number.isFinite(a)?Math.min(l,Math.max(i,a)):r,o=(a,r)=>Array.isArray(a)?Array.from(new Set(a.filter(i=>typeof i=="string"&&i.length<=80))).slice(0,r):[];return{v:1,seed:Math.floor(s(e.seed,t.seed,1,2**31-1)),deepest:s(e.deepest,0,0,2e3),bestDistance:s(e.bestDistance,0,0,1e9),dives:Math.floor(s(e.dives,0,0,1e7)),catalog:o(e.catalog,64),relics:o(e.relics,256),quality:la(e.quality)?e.quality:"auto",muted:typeof e.muted=="boolean"?e.muted:!1,visitedAt:s(e.visitedAt,0,0,4e12)}}function ua(n){if(!n)return pe();try{const t=n.getItem(ro);return t?ha(JSON.parse(t)):pe()}catch{return pe()}}function co(n,t){if(!n)return!1;try{return n.setItem(ro,JSON.stringify(t)),!0}catch{return!1}}const xt=new URLSearchParams(location.search),lo=xt.get("shot"),da=xt.get("bench")==="1",pa=xt.get("hud")==="1",ma=xt.has("t")&&Number.isFinite(Number(xt.get("t")))?Number(xt.get("t")):null,ct=lo?"shot":da?"bench":"play";function _t(n,t){const e=xt.get(n);if(e===null||e==="")return t;const s=Number(e);return Number.isFinite(s)?s:t}function fa(){try{const n="__hadal_probe__";return localStorage.setItem(n,"1"),localStorage.removeItem(n),localStorage}catch{return null}}const bs=fa(),tt=ct==="play"?ua(bs):pe();if(xt.has("seed")){const n=_t("seed",tt.seed);tt.seed=ct==="play"?V(Math.floor(n),1,2**31-1):Math.floor(n)||1337}const it=tt.seed,ts=xt.get("tier");ts&&ca.includes(ts)&&(tt.quality=ts);function va(){if(ct!=="play")return"show";const n=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=window.innerWidth<900;return n||t||(navigator.hardwareConcurrency??8)<=4?"balanced":"show"}let ne=tt.quality==="auto"?va():tt.quality,Ct=no[ne],me=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change",t=>{me=t.matches});ct==="play"&&(tt.dives+=1,tt.visitedAt=Date.now());function xs(n,t,e,s){const o=document.getElementById("fatal");if(!o)return;o.hidden=!1,o.innerHTML="";const a=document.createElement("h2");a.textContent=n;const r=document.createElement("p");if(r.textContent=t,o.append(a,r),e&&s){const i=document.createElement("button");i.type="button",i.textContent=e,i.addEventListener("click",s),o.appendChild(i)}}const Ut=document.getElementById("scene");if(!Ut)throw xs("HADAL could not start","The canvas element is missing from the page."),new Error("Missing #scene canvas");let rt;try{rt=new Co({canvas:Ut,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(n){throw xs("WebGL 2 is not available","HADAL needs WebGL 2 with hardware acceleration. Use a recent Chrome, Edge, Firefox or Safari and turn graphics acceleration on.","Try again",()=>location.reload()),n}rt.toneMapping=zo;rt.outputColorSpace=Po;rt.autoClear=!0;const vt=Go(),oe=new bn(rt,vt),Z=new Zn(vt,it,Ct.chunkRadius,Ct.scatter);Z.markCollected(tt.relics);const te=new Jn(vt,640);Z.scene.add(te.points);const ae=new ta(vt);Z.scene.add(ae.group);let mt;function ho(){mt&&(Z.scene.remove(mt.surface,mt.plankton),mt.shafts&&Z.scene.remove(mt.shafts),mt.surface.geometry.dispose(),mt.plankton.geometry.dispose(),mt.shafts?.geometry.dispose(),mt.surfaceMat.dispose(),mt.planktonMat.dispose(),mt.shaftsMat?.dispose()),mt=new Qn(vt,Math.round(Ct.particles),Ct.shafts,it),mt.addTo(Z.scene)}ho();const J=new sa(window.innerWidth/Math.max(1,window.innerHeight)),uo=new eo({color:new bt(.35,1.5,1.9),wireframe:!0,transparent:!0,opacity:0,blending:ds,depthWrite:!1}),Et=new wt(new Wt(1,28,16),uo);Et.visible=!1;Et.frustumCulled=!1;Et.renderOrder=6;Z.scene.add(Et);const ht=new ia;ht.setMuted(tt.muted);let zt=0,kt=!1,Tt=!1,cs=!1,fe=!1,Vt=1,Be=ct==="play"?0:1,es=!1,po=0,ls=0,st,pt,L;const lt={x:Me.x,y:Math.max(ot(Me.x,Me.z,it)+2.5,-6.4),z:Me.z,yaw:Ne,pitch:rs};function ye(){ct==="play"&&(tt.visitedAt=Date.now(),co(bs,tt))}const ga={onNotice:(n,t,e)=>st.pushNotice(n,t,e),onScan:n=>{ht.ping(),Et.position.copy(n),J.addTrauma(.07)},onBubble:(n,t,e,s,o,a,r)=>te.bubble(n,t,e,s,o,a,r),onKick:n=>ht.kick(n),onBoost:()=>{ht.boost(),ht.bubbles(3),J.addTrauma(.15);const n=_e(L.yaw,L.pitch);te.bubbleBurst(L.pos.x+n.x*.5,L.pos.y+.1,L.pos.z+n.z*.5,14,-n.x*.9,.7,-n.z*.9,.7)},onDiscover:(n,t,e,s)=>{ht.discover(n),J.addTrauma(n==="relic"?.14:.05),te.sparks(t,e,s,n==="relic"?28:16,n==="landmark"?[.45,1.1,1.35]:[1.4,.85,.3]),st.refreshLog()},onAutosave:()=>ye()};L=new ra(tt,Z,ga);function Ue(){ct!=="play"||kt||Tt||(kt=!0,st.setPaused(!0),pt.setEnabled(!1),pt.exitLock(),st.dismissIntro(),ht.setPaused(!0),ht.ui())}function ve(){ct==="play"&&(Tt=!1,kt=!1,st.setLogOpen(!1),st.setPaused(!1),document.activeElement?.blur?.(),pt.setEnabled(!0),ht.setPaused(!1),ht.ui(),pt.requestLock())}function Ve(n){ct!=="play"||Tt||(cs=n,n||(kt=!0,ht.setPaused(!0)),st.setPaused(!1),Tt=!0,st.setLogOpen(!0),pt.setEnabled(!1),pt.exitLock(),st.dismissIntro(),ht.ui())}function Oe(){Tt&&(Tt=!1,st.setLogOpen(!1),document.activeElement?.blur?.(),cs?(cs=!1,st.setPaused(!0),ht.ui()):ve())}function ya(){const n=pe();n.seed=tt.seed,n.quality=tt.quality,n.muted=tt.muted,n.dives=tt.dives,co(bs,n),location.reload()}function mo(){ct==="play"&&(L.teleport(lt.x,lt.y,lt.z,lt.yaw,lt.pitch),J.snap(L.pos,lt.yaw,lt.pitch,it),Z.update(L.pos,zt,999,!0),ve())}function fo(n){if(tt.quality=n,ne=n,Ct=no[n],Z.setStreaming(Ct.chunkRadius,Ct.scatter,L.pos),ct==="play"){const t=kt&&!Tt;Z.update(L.pos,zt,t?999:4,t)}ho(),Vt=1,ie(),st.setTier(n),ye(),ht.ui()}function vo(n){tt.muted=n,ht.setMuted(n),st.setMuted(n),ye()}function ie(){const n=Math.max(2,window.innerWidth),t=Math.max(2,window.innerHeight),e=Math.min(window.devicePixelRatio||1,Ct.dprCap)*Vt,s=Math.max(2,Math.round(n*e)),o=Math.max(2,Math.round(t*e));rt.setPixelRatio(1),rt.setSize(s,o,!1);const a=rt.capabilities.maxSamples??0,r=Math.min(Ct.msaa,a);oe.setSize(s,o,{levels:Ct.bloomLevels,godrays:Ct.godrays,msaa:r}),J.setAspect(n/t),vt.uPointScale.value=V(o/1e3,.55,2.6)}window.addEventListener("resize",()=>ie());window.addEventListener("orientationchange",()=>ie());const wa={onOpenLog:()=>Ve(!1),onCloseLog:()=>Oe(),onPauseButton:()=>{kt?ve():Ue()},onResume:()=>ve(),onPauseLog:()=>Ve(!0),onSetTier:n=>fo(n),onSetMuted:n=>vo(n),onReset:()=>ya(),onReturnToReef:()=>mo(),onTouch:(n,t)=>pt.pressTouch(n,t)};st=new No(tt,wa);st.setTier(ne);const ba={onFirstGesture:()=>{ct==="play"&&(ht.ensure(),ht.setMuted(tt.muted),st.dismissIntro())},onLockChange:n=>{if(ct==="play"){if(n){es=!0;return}es&&!kt&&!Tt&&fe&&(po=performance.now()+280,Ue()),es=!1}}};pt=new aa(Ut,ba);pt.setStickElements(document.getElementById("stick"),document.getElementById("stick-knob"));document.body.classList.toggle("has-touch",pt.touchMode);st.setPrompt(pt.touchMode?"Drag to look · left thumb to swim":"Click to dive — sound on");const Ys=new Ht(.5,.8),ss=new j,Hs=new j;function Ms(n){const t=J.camera;t.updateMatrixWorld();const e=t.position;vt.uCamPos.value.copy(e),vt.uTime.value=n;const s=L.lightPower;vt.uDivePos.value.copy(ae.lightPos),vt.uDiveDir.value.copy(ae.lightDir),s>.004?vt.uDiveColor.value.setRGB(1*s*17,.76*s*17,.48*s*17):vt.uDiveColor.value.setRGB(0,0,0),t.getWorldDirection(Hs);const o=vt.uSunDir.value,a=Hs.dot(o);ss.copy(e).addScaledVector(o,600).project(t),Ys.set(ss.x*.5+.5,ss.y*.5+.5);const r=Math.max(0,-e.y),i=ft(14,420,r),l=Math.exp(-r*.05),c=Ct.godrays?.5*l*ft(0,.45,a):0,u=.98+.34*i,v=.42+.08*i,h=oe.composite.material.uniforms;h.uTime.value=n,h.uTint.value.setRGB(1-.1*i,1-.02*i,1+.1*i),h.uLift.value.setRGB(0,.002+.004*i,.005+.012*i),h.uWobble.value=me?.25:1,h.uCA.value=me?.25:.7,h.uVignette.value=.44,h.uGrain.value=.03,h.uFade.value=Be,oe.render(Z.scene,t,{sunUv:Ys,godStrength:c,exposure:u,bloom:v,backdrop:!0})}function xa(){return{moveX:0,moveZ:.55,vertical:0,boost:!1,lookX:0,lookY:0,scan:!1,log:!1,pause:!1,anyInput:!0,pointerLocked:!1}}function Ks(n,t,e){const s=zt;e&&L.update(n,s,t,me),ae.animate(s,L.kickPhase,L.kickAmp,L.speedNorm),ae.sync(L.pos,L.diveYaw,L.divePitch,L.roll,L.lightPower);const o={yaw:L.yaw,pitch:L.pitch,strafe:t.moveX,boost:L.boost,speedNorm:L.speedNorm,reducedMotion:me};if(J.update(e?n:0,s,L.pos,L.vel,o,it),Z.update(L.pos,s,e?2:1),te.feedVents(Z.ventEmitters(),J.camera.position.x,J.camera.position.y,J.camera.position.z,n,s),te.update(n),mt.update(J.camera,Math.max(0,-J.camera.position.y),L.lightPower,me),L.scanTime>0){const a=V(1-L.scanTime/2.8,0,1),r=.8+(1-Math.pow(1-a,2.2))*23;Et.visible=!0,Et.position.copy(L.scanOrigin),Et.scale.setScalar(r),uo.opacity=Math.pow(1-a,1.5)*.5,Et.rotation.y=s*.2}else Et.visible&&(Et.visible=!1);if(ht.update(n,L.depth,L.speedNorm,e&&(L.speedNorm>.05||L.scanTime>0)),ct==="play"){document.body.classList.toggle("has-touch",pt.touchMode);const a=ms(L.depth);st.update({depth:L.depth,heading:L.headingDeg,zoneName:a.name,zoneId:a.id,camera:J.camera,scanMarkers:L.scanMarkerTargets,scanActive:L.scanTime>0,scanProgress:V(1-L.scanTime/2.8,0,1),logOpen:Tt,paused:kt})}Ms(s)}let hs=performance.now(),os=0,Fe=0,xe=0;const go=V(Math.floor(_t("warm",100)),5,300),Ma=V(Math.floor(_t("frames",180)),30,1500);let Xs=0,Ae=[];function ka(n){if(ct!=="play")return;const t=performance.now();n.log&&(Tt?Oe():Ve(kt&&st.isPauseOpen())),n.pause&&(t<po||(Tt?Oe():kt?ve():Ue()))}function us(n){const t=Math.max(0,(n-hs)/1e3);hs=n;const e=Math.min(t,.05);if(ct==="bench"){if(zt+=e,Ks(e,xa(),!0),Xs<go)Xs++;else if(Ae.push(t*1e3),Ae.length>=Ma){Ta();return}requestAnimationFrame(us);return}const s=pt.frame(e);ka(s);const o=!kt&&!Tt;if(o?zt+=e:zt+=e*.55,Be<1&&(Be=Math.min(1,Be+e/.5)),Ks(e,s,o),o&&fe&&(ls++,ls>150&&(os+=t,Fe++,Fe>=90))){const a=os/Fe*1e3;os=0,Fe=0,a>23&&Vt>.6?(Vt=Math.max(.6,Vt-.1),xe=0,ie()):a<11.5&&Vt<1?(xe++,xe>=3&&(xe=0,Vt=Math.min(1,Vt+.07),ie())):xe=0}requestAnimationFrame(us)}function Ta(){const n=[...Ae].sort((l,c)=>l-c),t=l=>n[Math.min(n.length-1,Math.max(0,Math.floor(l*(n.length-1))))],e=Ae.reduce((l,c)=>l+c,0)/Math.max(1,Ae.length),s=rt.getContext();let o="unknown";try{const l=s.getExtension("WEBGL_debug_renderer_info");l&&(o=String(s.getParameter(l.UNMASKED_RENDERER_WEBGL)))}catch{}const a=l=>Math.round(l*100)/100,r=rt.info.render,i={tier:ne,mode:"auto-swim through origin reef",frames:n.length,warmup:go,canvas:[Ut.width,Ut.height],css:[window.innerWidth,window.innerHeight],devicePixelRatio:window.devicePixelRatio,renderScale:Vt,avgMs:a(e),p50Ms:a(t(.5)),p95Ms:a(t(.95)),p99Ms:a(t(.99)),fpsAvg:a(1e3/Math.max(e,.001)),render:{sceneCalls:oe.sceneStats.calls,sceneTriangles:oe.sceneStats.triangles,scenePoints:oe.sceneStats.points,lastPassCalls:r.calls},memory:{geometries:rt.info.memory.geometries,textures:rt.info.memory.textures},world:Z.stats(),gpu:o,userAgent:navigator.userAgent};window.__bench=i,window.__benchDone=!0,console.log("[HADAL bench]",JSON.stringify(i))}function ze(n,t){return ot(n,t,it)}function Ge(n,t,e,s){let o=0;for(let a=0;a<8;a++){const r=a/8*Math.PI*2;for(const i of[s*.5,s])o=Math.max(o,Math.abs(ot(n+Math.cos(r)*i,t+Math.sin(r)*i,it)-e))}return o}function js(n,t,e){let s=null,o=1/0;for(let a=-t;a<=t;a++)for(let r=-t;r<=t;r++){const i=ns(r,a,it);if(!i||i.kind!==n)continue;const l=Ge(i.x,i.z,i.y,e),c=Math.hypot(i.x,i.z)+l*320;c<o&&(o=c,s=i)}return s}function $s(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t,l=Math.min(-2.2,Math.max(ze(r,i)+2.8,n.y+e)),c=Math.atan2(n.x-r,n.z-i);return{x:r,y:l,z:i,yaw:c,pitch:s,t:o,site:n}}function Zs(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t;let l=ze(r,i)+2.6;for(let h=1;h<=6;h++){const d=h/7;l=Math.max(l,ze(r+(n.x-r)*d,i+(n.z-i)*d)+2.1)}const c=Math.max(Math.min(n.y+e,l+e),l),u=Math.atan2(n.x-r,n.z-i),v=V(Math.atan2(n.y+s-c,t),-.9,.9);return{x:r,y:c,z:i,yaw:u,pitch:v,t:o,site:n}}function Aa(n){const t=ze;if(n==="mobile"||n==="reef")return{x:.3,y:Math.max(t(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:.06,pitch:0,t:4.2};if(n==="surface")return{x:2.6,y:-1.7,z:5,yaw:.3,pitch:.22,t:3.4};if(n==="dropoff"){let e=null,s=-1/0;for(let o=-26;o<=26;o++)for(let a=-26;a<=26;a++){const r=a*24+7,i=o*24-3,l=Math.hypot(r,i);if(l<40||l>650)continue;const c=t(r,i),u=-c;if(u<26||u>80||gs(r,i,it)!=="dropoff")continue;const v=Ge(r,i,c,6);if(!(v>2.6))for(let h=0;h<16;h++){const d=h/16*Math.PI*2,p=Math.sin(d),m=Math.cos(d),f=t(r+p*16,i+m*16)-c,g=t(r+p*24,i+m*24)-c,w=t(r+p*34,i+m*34)-c,y=-(f*.3+g*.3+w*.4);if(!(y<4||f>.6))for(const b of[-.72,.72]){const M=d+b,A=Math.sin(M),S=Math.cos(M),k=c+5.2;let C=!0;for(const x of[6,12,19,27]){const T=t(r+A*x,i+S*x);if(T>k-1||T>c+2){C=!1;break}}if(!C||t(r-A*6,i-S*6)>k-.6||t(r-A*12,i-S*12)>c+2.4)continue;const z=Math.min(y,25)*.6-v*2.2-l*.012;z<=s||(s=z,e={x:r,y:k,z:i,yaw:M,pitch:-.1,t:5})}}}if(e)return e}if(n==="kelp"){const e=new Map,s=(r,i)=>{const l=r+","+i;let c=e.get(l);if(!c){const u=Math.hypot(r*64+32,i*64+32)<330?1.45:1;c=ws(r,i,it,u).items,e.set(l,c)}return c};let o=null,a=-1/0;for(let r=-12;r<=12;r++)for(let i=-12;i<=12;i++){const l=i*16+3,c=r*16-5,u=Math.hypot(l,c);if(u<40||u>420)continue;const v=t(l,c),h=-v;if(h<17||h>46)continue;const d=Ge(l,c,v,8);if(d>3.2)continue;let p=0,m=0,f=0,g=0;const w=Math.floor(l/64),y=Math.floor(c/64);for(let A=-1;A<=1;A++)for(let S=-1;S<=1;S++)for(const k of s(w+S,y+A)){const C=k.x-l,z=k.z-c;C*C+z*z>484||(k.kind==="kelp"?(p++,f+=C,g+=z):(k.kind==="seafan"||k.kind==="sponge"||k.kind==="staghorn"||k.kind==="brain"||k.kind==="table")&&m++)}if(p<8)continue;const b=p*2+m-d*3-u*.01;if(b<=a)continue;const M=Math.hypot(f,g)>1?Math.atan2(f,g):Math.atan2(-l,-c);a=b,o={x:l,y:Math.min(-2.2,v+4.4),z:c,yaw:M,pitch:.02,t:6.2}}if(o)return o}if(n==="deep"){let e=null,s=-1/0;for(let o=-24;o<=24;o++)for(let a=-24;a<=24;a++){const r=a*24+5,i=o*24-3,l=Math.hypot(r,i);if(l>640)continue;const c=t(r,i);if(-c<190)continue;const v=Ge(r,i,c,10);if(v>5)continue;const h=c+4.6;for(let d=0;d<24;d++){const p=d/24*Math.PI*2,m=Math.sin(p),f=Math.cos(p);let g=!0;for(const S of[6,12,20,30,42,56,72,90]){const k=t(r+m*S,i+f*S);if(k>h-1.2||S>=20&&k>c+1.2){g=!1;break}}if(!g||t(r-m*6,i-f*6)>h-1||t(r-m*12,i-f*12)>h-.2)continue;const w=c-(t(r+m*42,i+f*42)+t(r+m*64,i+f*64)*1.2+t(r+m*90,i+f*90)*1.4)/3.6;let y=-1/0,b=0,M=!1;for(const S of[-1,1]){let k=-1/0,C=-1/0;for(const z of[16,22,30,40,52,66,82])for(const x of[.25,.7,1.15]){const T=t(r+m*z*x-f*S*z,i+f*z*x+m*S*z)-h;z<=24?C=Math.max(C,T):z<=70&&(k=Math.max(k,T))}C>3&&(M=!0),k>6&&b++,y=Math.max(y,k)}const A=Math.min(w+6,16)*.6+Math.min(y,45)*.55+(b===2?8:0)-(M?20:0)-v*1.5-l*.008;A<=s||(s=A,e={x:r,y:h,z:i,yaw:p,pitch:-.08,t:4.6})}}if(e)return e}if(n==="vent"){const e=js("vents",9,17);if(e)return Zs(e,17,7.5,2.6,6.4)}if(n==="whalefall"){const e=js("whalefall",9,14);if(e)return Zs(e,14,5.2,1.1,4.8)}if(n==="shrine"){const e=Ce.find(o=>o.kind==="shrine"),s=We(e,it);return $s(s,9.5,2.6,.04,4.6)}if(n==="colonnade"){const e=Ce.find(o=>o.kind==="colonnade"),s=We(e,it);return $s(s,12,3,.02,4.2)}return{x:.3,y:Math.max(t(.3,-2.6)+2.5,-6.9),z:-2.6,yaw:.06,pitch:-.055,t:4.2}}async function Sa(n){const t=Aa(n),e=_t("x",t.x),s=_t("z",t.z),o=xt.has("y")?_t("y",t.y):xt.has("x")||xt.has("z")||xt.has("alt")?Math.max(ze(e,s)+_t("alt",2.9),-700):t.y,a=_t("yaw",t.yaw),r=_t("pitch",t.pitch),i=ma??_t("t",t.t),l=pa||n==="mobile";if(n==="mobile"&&(pt.touchMode=!0,document.body.classList.add("has-touch")),l){document.body.classList.remove("is-loading"),st.showPlaying(),st.setTier(ne);const u=document.getElementById("intro");u&&(u.style.display="none")}else document.body.classList.add("shot-mode");t.site&&Z.ensureLandmark(t.site),L.teleport(e,o,s,a,r),t.site&&Z.ensureLandmark(t.site),Z.update(L.pos,i,999,!0),ae.animate(i,2.3+i,.32,.12),ae.sync(L.pos,L.yaw,L.pitch,0,L.lightPower),J.snap(L.pos,L.yaw,L.pitch,it),J.update(.016,i,L.pos,L.vel,{yaw:L.yaw,pitch:L.pitch,strafe:0,boost:0,speedNorm:0,reducedMotion:!1},it),zt=i,vt.uTime.value=i,mt.update(J.camera,Math.max(0,-J.camera.position.y),L.lightPower,!1);const c=Z.ventEmitters();if(c.length>0){const u=J.camera.position.x,v=J.camera.position.y,h=J.camera.position.z;for(let d=0;d<90;d++)te.feedVents(c,u,v,h,.066,i-6+d*.066),te.update(.066)}if(l){J.camera.updateMatrixWorld();const u=ms(L.depth);st.update({depth:L.depth,heading:L.headingDeg,zoneName:u.name,zoneId:u.id,camera:J.camera,scanMarkers:[],scanActive:!1,scanProgress:0,logOpen:!1,paused:!1})}ie();try{await rt.compileAsync(Z.scene,J.camera)}catch{}for(let u=0;u<3;u++)zt=i+u*.016,Ms(zt);fe=!0,window.__ready=!0,window.__shot={name:n,x:e,y:o,z:s,yaw:a,pitch:r,t:i,tier:ne,canvas:[Ut.width,Ut.height]}}function Ca(){return zt}const za={state:()=>{const n=ms(L.depth);return{ready:fe,mode:ct,seed:it,tier:ne,quality:tt.quality,renderScale:Vt,paused:kt,logOpen:Tt,pos:[L.pos.x,L.pos.y,L.pos.z],yaw:L.yaw,pitch:L.pitch,depth:L.depth,speed:L.speed(),heading:L.headingDeg,zone:n.id,scanTime:L.scanTime,scanCooldown:L.scanCooldown,scanMarkers:L.scanMarkerTargets.length,catalog:[...tt.catalog],relics:[...tt.relics],deepest:tt.deepest,distance:L.distance,bestDistance:tt.bestDistance,world:Z.stats(),notices:document.getElementById("notice-stack")?.children.length??0,render:{calls:rt.info.render.calls,triangles:rt.info.render.triangles},canvas:[Ut.width,Ut.height]}},teleport:(n,t,e,s=0,o=0)=>{L.teleport(n,t,e,s,o),J.snap(L.pos,s,o,it),Z.update(L.pos,zt,999,!0)},startPose:()=>({x:lt.x,y:lt.y,z:lt.z,yaw:lt.yaw,pitch:lt.pitch}),returnToReef:()=>mo(),setTier:n=>fo(n),setMuted:n=>vo(n),pause:()=>Ue(),resume:()=>ve(),openLog:(n=!1)=>Ve(n),closeLog:()=>Oe(),findLandmark:n=>Z.findLandmark(n,L.pos.x,L.pos.z),discoverNearby:(n=5)=>{L.forceDiscoverAll(n),st.refreshLog()},notice:(n,t,e)=>st.pushNotice(n,t,e),markers:()=>L.scanMarkerTargets,draw:()=>Ms(zt),seabedY:(n,t)=>ot(n,t,it),biomeAt:(n,t)=>gs(n,t,it),cellPlan:(n,t)=>ws(n,t,it),save:tt,player:L,world:Z,camera:J,audio:ht,input:pt,pipeline:oe,shared:vt,renderer:rt,hud:st,time:Ca};window.__HADAL__=za;Ut.addEventListener("webglcontextlost",n=>{n.preventDefault(),ct==="play"&&(kt=!0,pt.setEnabled(!1)),xs("The graphics context was lost","The browser reset the graphics device. Your dive is saved. Reload to return to the water.","Reload dive",()=>location.reload())});window.addEventListener("pagehide",()=>ye());document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&ye()});function Pa(){if(ie(),ct==="shot"){Sa(lo);return}L.teleport(lt.x,lt.y,lt.z,lt.yaw,lt.pitch),J.snap(L.pos,lt.yaw,lt.pitch,it);const n=Z.chunkRadius;Z.chunkRadius=1,Z.update(L.pos,0,0,!0),Z.chunkRadius=n;const t=()=>{hs=performance.now(),requestAnimationFrame(us)};if(ct==="bench"){document.body.classList.add("shot-mode"),Z.update(L.pos,0,999,!0);const s=()=>t();rt.compileAsync?rt.compileAsync(Z.scene,J.camera).then(s,s):s();return}st.showPlaying(),document.body.classList.remove("is-loading"),ye();const e=()=>{ls=0,t();const s=()=>{fe||(fe=!0,window.__ready=!0)};requestAnimationFrame(()=>requestAnimationFrame(s))};rt.compileAsync?rt.compileAsync(Z.scene,J.camera).then(e,e):e()}Pa();
