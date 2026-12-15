import{V as j,a as Ut,C as wt,S as Gt,D as fe,N as yo,A as us,b as $s,O as wo,H as xs,U as xo,P as Zs,M as bt,W as bs,L as ze,R as Ms,c as bo,B as Qt,d as H,I as Qs,e as Mo,f as Js,G as gt,g as ko,h as ks,i as to,j as eo,k as Ce,l as To,m as Et,T as Jt,n as Pe,o as Ie,p as we,q as So,F as Ao,r as zo,s as Co,t as Po,u as Do}from"./three-DTXbmITg.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const ke=[{id:"manta",name:"Reef Manta Ray",latin:"Mobula alfredi",radius:15,note:"Wingspan up to five metres. It circles where the reef meets open water."},{id:"turtle",name:"Green Sea Turtle",latin:"Chelonia mydas",radius:11,note:"A grazing resident of the shallows. It surfaces for air between mouthfuls of seagrass."},{id:"shark",name:"Grey Reef Shark",latin:"Carcharhinus amblyrhynchos",radius:14,note:"Patrols the drop-off. Curious, quick, and gone before most divers look twice."},{id:"whale",name:"Humpback Whale",latin:"Megaptera novaeangliae",radius:26,note:"Its song carries for miles. In the sunlit layer it passes like a slow island."},{id:"jelly",name:"Moon Jelly",latin:"Aurelia aurita",radius:6.5,note:"A drifting lamp of the twilight zone. It pulses without hurry and glows when near."},{id:"staghorn",name:"Staghorn Coral",latin:"Acropora cervicornis",radius:4.5,note:"Fast-growing branching coral. Dense thickets shelter small fish across the shelf."},{id:"seafan",name:"Gorgonian Sea Fan",latin:"Gorgonia ventalina",radius:4.5,note:"A living lattice that turns into the current to filter food from the water."},{id:"kelp",name:"Giant Kelp",latin:"Macrocystis pyrifera",radius:5,note:"Forests of kelp rise toward the light, swaying with every swell."},{id:"anthias",name:"Anthias School",latin:"Pseudanthias squamipinnis",radius:8,note:"Orange clouds of small fish that hover around coral heads and snap back when startled."},{id:"sardines",name:"Sardine School",latin:"Sardinops sagax",radius:9,note:"Hundreds move as one silver body, flashing when they turn."},{id:"tang",name:"Yellow Tang",latin:"Zebrasoma flavescens",radius:5,note:"A bright disc of yellow that grazes algae from the coral gardens."},{id:"parrotfish",name:"Parrotfish",latin:"Scarus ghobban",radius:5.5,note:"Its beak scrapes algae from coral, and the sand it leaves behind builds beaches."},{id:"sponge",name:"Tube Sponge",latin:"Aplysina archeri",radius:4.5,note:"Long hollow tubes filter the current. Warm water and the right light wake their colours."}],Te=[{id:"colonnade",name:"Sunken Colonnade",radius:22,note:"A ring of columns from a harbour that drowned. Algae keeps the stone alive."},{id:"vents",name:"Thermal Vent Field",radius:22,note:"Mineral chimneys breathe warm smoke into the cold. Life here runs on chemistry, not sunlight."},{id:"whalefall",name:"Whale Fall",radius:20,note:"A whale that sank to the seabed and became a feast for a whole ecosystem."},{id:"shrine",name:"Geode Shrine",radius:20,note:"A split boulder around a crystal heart. Something amber waits inside."}],Ae=new Map(ke.map(n=>[n.id,n])),ds=new Map(Te.map(n=>[n.id,n]));function Lo(n){const t=Ae.get(n);if(t)return{kind:"species",name:t.name,note:t.note,latin:t.latin};const e=ds.get(n);return e?{kind:"landmark",name:e.name,note:e.note}:null}const Ro=ke.length+Te.length,X=Math.PI*2;function _(n,t,e){return n<t?t:n>e?e:n}function Eo(n){return n<0?0:n>1?1:n}function Kt(n,t,e){return n+(t-n)*e}function yt(n,t,e){if(n===t)return e<n?0:1;const s=Eo((e-n)/(t-n));return s*s*(3-2*s)}function dt(n,t,e,s){return Kt(n,t,1-Math.exp(-e*s))}function Io(n,t){let e=(t-n)%X;return e>Math.PI&&(e-=X),e<-Math.PI&&(e+=X),e}function Fo(n,t,e,s){return n+Io(n,t)*(1-Math.exp(-7.5*s))}function Bo(n){return n>=1e3?`${(n/1e3).toFixed(2)} km`:`${n.toFixed(0)} m`}function Ts(n){return n<100?n.toFixed(1):n.toFixed(0)}const Z=n=>{const t=document.getElementById(n);if(!t)throw new Error(`Missing #${n}`);return t};class No{cb;save;compassStrip;compassDeg;compassWindow;depthNum;depthZone;zoneLabel;depthTicks;depthRail;markerPool=[];scanLayer;noticeStack;intro;logPanel;pausePanel;logBody;logStats;logCount;lastZone="";lastTickDepth=-999;lastHeadingTxt="";lastDepthTxt="";resetArmed=!1;resetTimer=0;introTitleTimer=0;introDismissed=!1;proj=new j;constructor(t,e){this.save=t,this.cb=e,this.compassStrip=Z("compass-strip"),this.compassDeg=Z("compass-deg"),this.compassWindow=document.querySelector(".compass-window"),this.depthNum=Z("depth-num"),this.depthZone=Z("depth-zone"),this.zoneLabel=Z("zone-label"),this.depthTicks=Z("depth-ticks"),this.depthRail=document.querySelector(".depth-rail"),this.scanLayer=Z("scan-layer"),this.noticeStack=Z("notice-stack"),this.intro=Z("intro"),this.logPanel=Z("log-panel"),this.pausePanel=Z("pause-panel"),this.logBody=Z("log-body"),this.logStats=Z("log-stats"),this.logCount=Z("log-count"),this.buildCompass();for(let s=0;s<5;s++){const o=document.createElement("div");o.className="marker",o.style.opacity="0";const a=document.createElement("i"),r=document.createElement("span"),i=document.createElement("b");o.append(a,r,i),this.scanLayer.appendChild(o),this.markerPool.push(o)}this.bind(),this.setTier("auto"),this.setMuted(t.muted),this.refreshLog(),this.introTitleTimer=window.setTimeout(()=>{this.introDismissed||this.intro.classList.add("is-title-gone")},4800)}bind(){Z("btn-log").addEventListener("click",()=>{this.click(),this.cb.onOpenLog()}),Z("btn-pause").addEventListener("click",()=>{this.click(),this.cb.onPauseButton()}),Z("log-close").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),Z("log-resume").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),Z("pause-close").addEventListener("click",()=>{this.click(),this.cb.onResume()}),Z("pause-resume").addEventListener("click",()=>{this.click(),this.cb.onResume()}),Z("pause-log").addEventListener("click",()=>{this.click(),this.cb.onPauseLog()}),Z("pause-return").addEventListener("click",()=>{this.click(),this.cb.onReturnToReef()}),Z("reset-log").addEventListener("click",()=>{this.click(),this.resetArmed?(this.resetArmed=!1,window.clearTimeout(this.resetTimer),Z("reset-log").textContent="Clear Field Log",this.cb.onReset()):(this.resetArmed=!0,Z("reset-log").textContent="Press again to clear the log",window.clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,Z("reset-log").textContent="Clear Field Log"},3200))}),document.querySelectorAll("[data-tier]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetTier(t.dataset.tier)})}),document.querySelectorAll("[data-sound]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetMuted(t.dataset.sound==="off")})}),document.querySelectorAll("[data-touch]").forEach(t=>{const e=t.dataset.touch,s=a=>{a.preventDefault(),t.classList.add("is-held"),this.cb.onTouch(e,!0)},o=a=>{a.preventDefault(),t.classList.remove("is-held"),this.cb.onTouch(e,!1)};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("pointerleave",o)})}click(){}buildCompass(){const t=document.createDocumentFragment(),e={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-180;s<=540;s+=15){const o=(s%360+360)%360,a=document.createElement("span");a.className="ctick";const r=o%45===0;r&&a.classList.add("is-major");let i="";r?i=e[o]??"":o%30===0&&(i=String(o)),a.textContent=i,a.style.left=`${(s+180)/15*40+20}px`,t.appendChild(a)}this.compassStrip.appendChild(t)}showPlaying(){document.body.classList.add("is-playing"),Z("hud").setAttribute("aria-hidden","false")}dismissIntro(){this.introDismissed||(this.introDismissed=!0,window.clearTimeout(this.introTitleTimer),this.intro.classList.add("is-done"),document.body.classList.add("is-exploring"),window.setTimeout(()=>{this.intro.style.display="none"},1600))}setPrompt(t){const e=Z("prompt-text");e&&(e.textContent=t)}pushNotice(t,e,s){for(;this.noticeStack.children.length>=3;)this.noticeStack.firstElementChild?.remove();const o=document.createElement("div");o.className="notice",o.dataset.kind=t;const a=document.createElement("span");a.className="notice-sigil",a.textContent=t==="relic"?"◆":t==="landmark"?"◇":"✦";const r=document.createElement("div");r.className="notice-copy";const i=document.createElement("span");i.className="notice-title",i.textContent=e;const l=document.createElement("span");l.className="notice-sub",l.textContent=s,r.append(i,l),o.append(a,r),this.noticeStack.appendChild(o),window.setTimeout(()=>{o.classList.add("is-out"),window.setTimeout(()=>o.remove(),700)},4600)}update(t){const e=(t.heading%360+360)%360,s=this.compassWindow.clientWidth||330,o=(e+180)/15*40+20;this.compassStrip.style.transform=`translate3d(${(-(o-s/2)).toFixed(1)}px, 0, 0)`;const a=`${String(Math.round(e)%360).padStart(3,"0")}°`;a!==this.lastHeadingTxt&&(this.lastHeadingTxt=a,this.compassDeg.textContent=a);const r=Ts(t.depth);r!==this.lastDepthTxt&&(this.lastDepthTxt=r,this.depthNum.textContent=r),t.zoneName!==this.lastZone&&(this.lastZone=t.zoneName,this.zoneLabel.textContent=t.zoneName.toUpperCase(),this.depthZone.textContent=t.zoneName.toUpperCase()),Math.abs(t.depth-this.lastTickDepth)>.45&&(this.lastTickDepth=t.depth,this.renderDepthTicks(t.depth));const i=t.scanActive&&t.scanMarkers.length>0,l=t.scanActive?Math.min(1,t.scanProgress/.08)*Math.min(1,(1-t.scanProgress)/.18):0;for(let c=0;c<this.markerPool.length;c++){const u=this.markerPool[c],v=t.scanMarkers[c];if(!i||!v){u.style.opacity!=="0"&&(u.style.opacity="0");continue}this.proj.set(v.x,v.y,v.z).project(t.camera);const h=this.proj.z>1||this.proj.z<-1,d=(this.proj.x*.5+.5)*window.innerWidth,p=(-this.proj.y*.5+.5)*window.innerHeight;if(!(!h&&d>30&&d<window.innerWidth-90&&p>46&&p<window.innerHeight-70)){u.style.opacity="0";continue}u.dataset.kind=v.kind,u.style.left=`${d.toFixed(1)}px`,u.style.top=`${p.toFixed(1)}px`,u.style.opacity=l.toFixed(3);const f=u.children[1],g=u.children[2],b=`${v.name.toUpperCase()}`;f.textContent!==b&&(f.textContent=b);const y=`${Math.round(v.dist)}m`;g.textContent!==y&&(g.textContent=y)}}renderDepthTicks(t){const e=this.depthRail.clientHeight||190,s=Math.round(t/10)*10,o=e/64;let a="";for(let r=-3;r<=3;r++){const i=s+r*10,l=e/2+(i-t)*o;if(l<6||l>e-6)continue;const c=Math.round(i/10)%2===0;a+=`<span class="depth-tick${c?" is-ten":""}" style="top:${l.toFixed(1)}px">${i}</span>`}this.depthTicks.innerHTML=a}setLogOpen(t){this.logPanel.hidden=!t,t&&(this.refreshLog(),this.logPanel.querySelector(".panel-card")?.focus?.())}setPaused(t){this.pausePanel.hidden=!t}isPauseOpen(){return!this.pausePanel.hidden}isLogOpen(){return!this.logPanel.hidden}setTier(t){document.querySelectorAll("[data-tier]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.tier===t))})}setMuted(t){document.querySelectorAll("[data-sound]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.sound==="off"===t))})}refreshLog(){const t=this.save,e=ke.filter(m=>t.catalog.includes(m.id)).length,s=Te.filter(m=>t.catalog.includes(m.id)).length;this.logCount.textContent=`${String(e+s).padStart(2,"0")}/${Ro}`,this.logStats.innerHTML="";const o=[["Deepest point",`${Ts(t.deepest)} m`,!1],["Furthest glide",Bo(t.bestDistance),!1],["Relics recovered",String(t.relics.length),t.relics.length>0]];for(const[m,f,g]of o){const b=document.createElement("div");b.className=`stat${g?" is-accent":""}`;const y=document.createElement("b");y.textContent=f;const w=document.createElement("span");w.textContent=m.toUpperCase(),b.append(y,w),this.logStats.appendChild(b)}this.logBody.innerHTML="";const a=(m,f)=>{const g=document.createElement("div");g.className="log-section";const b=document.createElement("h3");b.textContent=m;const y=document.createElement("span");y.textContent=f,b.appendChild(y);const w=document.createElement("div");return w.className="log-grid",g.append(b,w),this.logBody.appendChild(g),w},r=a("Species",`${e} / ${ke.length} logged`);for(const m of ke){const f=t.catalog.includes(m.id),g=document.createElement("div");g.className=`log-entry${f?"":" is-locked"}`;const b=document.createElement("span");b.className="log-entry-dot";const y=document.createElement("div");y.className="log-entry-copy";const w=document.createElement("span");if(w.className="log-entry-name",w.textContent=f?m.name:"· · ·",y.appendChild(w),f){const M=document.createElement("span");M.className="log-entry-latin",M.textContent=m.latin;const x=document.createElement("span");x.className="log-entry-note",x.textContent=m.note,y.append(M,x)}else{const M=document.createElement("span");M.className="log-entry-note",M.textContent="Not yet seen. Swim close or pulse scan nearby life.",y.appendChild(M)}g.append(b,y),r.appendChild(g)}const i=a("Landmarks",`${s} / ${Te.length} documented`);for(const m of Te){const f=t.catalog.includes(m.id),g=document.createElement("div");g.className=`log-entry${f?"":" is-locked"}`;const b=document.createElement("span");b.className="log-entry-dot";const y=document.createElement("div");y.className="log-entry-copy";const w=document.createElement("span");w.className="log-entry-name",w.textContent=f?m.name:"· · ·";const M=document.createElement("span");M.className="log-entry-note",M.textContent=f?m.note:"A structure waits somewhere in the deep. Pulse scan wide and follow the amber light.",y.append(w,M),g.append(b,y),i.appendChild(g)}const l=a("Amber relics",`${t.relics.length} recovered`),c=document.createElement("div");c.className="log-entry";const u=document.createElement("span");u.className="log-entry-dot";const v=document.createElement("div");v.className="log-entry-copy";const h=document.createElement("span");h.className="log-entry-name",h.textContent=t.relics.length>0?`${t.relics.length} relic${t.relics.length===1?"":"s"} in your hold`:"None recovered yet";const d=document.createElement("span");d.className="log-entry-note",d.textContent="Amber relics float in shrine hearts, among ruins and beside the fall. Swim through their glow to collect them.",v.append(h,d),c.append(u,v),l.appendChild(c);const p=Z("log-note");p&&(p.textContent=`Seed ${t.seed} · saved in this browser · ${t.dives} dive${t.dives===1?"":"s"}`)}showFatal(t,e,s,o){const a=Z("fatal");a.hidden=!1,a.innerHTML="";const r=document.createElement("h2");r.textContent=t;const i=document.createElement("p");if(i.textContent=e,a.append(r,i),s&&o){const l=document.createElement("button");l.type="button",l.textContent=s,l.addEventListener("click",o),a.appendChild(l)}}dispose(){window.clearTimeout(this.introTitleTimer),window.clearTimeout(this.resetTimer)}}const Go=new j(.3,.86,.42).normalize();function Wo(){return{uTime:{value:0},uCamPos:{value:new j},uSunDir:{value:Go.clone()},uSunColor:{value:new wt(1,.8,.56).multiplyScalar(3.6)},uWaterDeep:{value:new wt(.0012,.0045,.014)},uWaterShallow:{value:new wt(.007,.068,.128)},uAbsorb:{value:new j(.018,.008,.0045)},uFogDensity:{value:.0115},uDivePos:{value:new j},uDiveDir:{value:new j(0,0,1)},uDiveColor:{value:new wt(0,0,0)},uDiveCone:{value:new Ut(.8,.94)},uDiveRange:{value:36},uPointScale:{value:1}}}const ae=`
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

vec3 waterColor(vec3 dir, float y) {
  vec3 st = sunTransmit(y);
  vec3 c = uWaterDeep + uWaterShallow * st;
  float s = pow(sat(dot(normalize(dir), normalize(uSunDir))), 4.0);
  c += uSunColor * st * s * 0.28;
  float dd = max(0.0, -y);
  c *= mix(1.0, 0.5, smoothstep(60.0, 520.0, dd));
  return c;
}

float fogFactor(vec3 wp) {
  float dist = length(wp - uCamPos);
  float dens = uFogDensity * (1.0 + 0.45 * smoothstep(20.0, 400.0, -wp.y));
  return 1.0 - exp(-dist * dens);
}

vec3 applyFog(vec3 col, vec3 wp) {
  vec3 d = wp - uCamPos;
  float dist = max(length(d), 1e-4);
  float f = fogFactor(wp);
  return mix(col, waterColor(d / dist, wp.y), sat(f));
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
`,_o=`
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
`,Oo=`
${ae}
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
  float n3 = vnoise(xz * 6.5);

  // Sand ripples: analytic micro-normal on flat sediment.
  float flatness = 1.0 - smoothstep(0.07, 0.30, slope);
  float phase = xz.x * 1.9 + xz.y * 0.72 + n1 * 11.0 + sin(xz.y * 1.3 + xz.x * 0.4) * 1.4;
  float ripple = sin(phase);
  float drip = cos(phase);
  N = normalize(N + vec3(drip * 0.09, 0.0, drip * 0.04) * flatness);

  // Materials.
  vec3 sandShallow = vec3(0.40, 0.31, 0.20);
  vec3 sandDeep = vec3(0.15, 0.17, 0.20);
  vec3 sand = mix(sandShallow, sandDeep, smoothstep(36.0, 190.0, depth));
  sand *= 0.80 + 0.36 * n1;
  sand *= 0.90 + 0.14 * (ripple * 0.5 + 0.5);
  sand *= 0.90 + 0.22 * smoothstep(0.6, 0.95, n3);
  // Coarse mottling and fine grain keep wide sand fields from looking flat.
  float mottle = fbm3(xz * 0.05 + vec2(11.0, 3.0));
  float grain = vnoise(xz * 17.0) * vnoise(xz * 6.1 + vec2(3.0, 1.0));
  sand *= 0.80 + 0.34 * mottle;
  sand *= 0.91 + 0.17 * smoothstep(0.22, 0.85, grain);

  vec3 rock = vec3(0.10, 0.09, 0.08) * (0.5 + 0.9 * n2);
  rock *= 0.78 + 0.38 * sin(vWorld.y * 1.25 + n1 * 5.5);
  vec3 crust = mix(vec3(0.075, 0.068, 0.062), vec3(0.40, 0.175, 0.065), smoothstep(0.38, 0.82, n2));
  crust *= 0.7 + 0.6 * n1;
  crust = mix(crust, vec3(0.34, 0.35, 0.31), smoothstep(0.62, 0.9, vnoise(xz * 2.3 + 8.0)) * 0.45);

  float rockMask = smoothstep(0.09, 0.32, slope + (n2 - 0.5) * 0.16);
  vec3 albedo = mix(sand, rock, rockMask);

  float ventMask = smoothstep(3.5, 3.95, vBiome);
  float abyssMask = smoothstep(2.5, 3.4, vBiome) * (1.0 - ventMask);
  albedo = mix(albedo, mix(rock * 0.72, albedo, 0.35), abyssMask * 0.55);
  albedo = mix(albedo, mix(crust, rock * 0.85, smoothstep(0.2, 0.45, slope)), ventMask);

  // Biogenic rubble flecks on reef sand.
  float reefMask = 1.0 - smoothstep(0.2, 0.9, abs(vBiome - 0.25));
  float fleck = step(0.84, vnoise(xz * 4.6 + 2.0)) * (1.0 - rockMask) * reefMask;
  albedo = mix(albedo, albedo * vec3(0.78, 0.74, 0.70), fleck * 0.38);

  // Break up smooth slopes and rock faces with procedural surface relief.
  float mE = 0.17;
  float mC = vnoise(xz * 2.3);
  vec2 mGrad = vec2(vnoise((xz + vec2(mE, 0.0)) * 2.3) - mC, vnoise((xz + vec2(0.0, mE)) * 2.3) - mC);
  float fC = vnoise(xz * 7.3 + 3.0);
  vec2 fGrad = vec2(vnoise((xz + vec2(0.045, 0.0)) * 7.3 + 3.0) - fC, vnoise((xz + vec2(0.0, 0.045)) * 7.3 + 3.0) - fC);
  float bumpW = 0.55 + rockMask * 2.4 + abyssMask * 0.8 + ventMask * 1.2;
  float steep = smoothstep(0.35, 0.72, slope);
  N = normalize(N + vec3(mGrad.x, 0.0, mGrad.y) * 1.9 * bumpW * (1.0 - 0.55 * steep) + vec3(fGrad.x, 0.0, fGrad.y) * (1.3 + rockMask * 1.8) * (0.35 + 0.65 * flatness) * (1.0 - 0.95 * steep));

  // Sun + caustics.
  vec3 sunT = sunTransmit(vWorld.y);
  float ndl = dot(N, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  float cf = exp(-depth * 0.021) * smoothstep(0.1, 0.85, N.y) * uCausticStrength;
  float czA = caustic(xz * 0.085 + vec2(3.1, 7.7), uTime * 0.62);
  float czB = caustic(xz * 0.041 - vec2(1.2, 0.4), uTime * 0.38 + 4.0);
  float cz = clamp(czA * 0.55 + czB * 0.45, 0.0, 1.0);
  float causticMul = 1.0 + cz * 1.9 * cf;
  vec3 sun = uSunColor * sunT * (max(ndl, 0.0) * 0.46 + wrap * 0.066) * causticMul;

  // Ambient with baked AO.
  vec3 ambTop = (uWaterShallow * sunT + uWaterDeep * 3.2) * 0.52;
  vec3 ambBot = uWaterDeep * 1.8 + ambTop * 0.3;
  vec3 amb = mix(ambBot, ambTop, N.y * 0.5 + 0.5) * vAO;

  vec3 col = albedo * (sun + amb);

  // Wet glint.
  vec3 H = normalize(normalize(uSunDir) + V);
  col += uSunColor * sunT * pow(max(dot(N, H), 0.0), 90.0) * 0.035 * (1.0 - rockMask * 0.6);

  // Dive light.
  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 44.0, ds);
  col += albedo * dl * 1.4 + ds * 0.45;

  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function Uo(n){return new Gt({uniforms:{...n,uCausticStrength:{value:1}},vertexShader:_o,fragmentShader:Oo})}const Vo=`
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
`,qo=`
${ae}
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec3 vEmit;

void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float ndl = dot(N, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  // Translucent wrap: thin blades and branches glow a little when lit from behind.
  float diff = max(ndl, 0.0) + 0.3 * max(-ndl, 0.0);
  vec3 sunT = sunTransmit(vWorld.y);
  float depth = -vWorld.y;

  float cf = exp(-depth * 0.027) * smoothstep(0.0, 0.8, N.y);
  float cz = min(caustic(vWorld.xz * 0.085 + vec2(1.7, 3.3) + vWorld.y * 0.04, uTime * 0.6), 1.0);
  float causticMul = 1.0 + cz * 1.0 * cf;
  vec3 sun = uSunColor * sunT * (diff * 0.38 + wrap * 0.07) * causticMul;

  vec3 ambTop = (uWaterShallow * sunT + uWaterDeep * 3.2) * 0.5;
  vec3 ambBot = uWaterDeep * 1.8 + ambTop * 0.34;
  vec3 amb = mix(ambBot, ambTop, (N.y * 0.5 + 0.5));

  vec3 col = vColor * (sun + amb);
  // Translucent subsurface glow on lit edges.
  col += vColor * uSunColor * sunT * wrap * 0.035;

  vec3 H = normalize(normalize(uSunDir) + V);
  col += uSunColor * sunT * pow(max(dot(N, H), 0.0), 64.0) * 0.026;

  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 36.0, ds);
  col += vColor * dl * 1.35 + ds * 0.45;

  float pulse = 0.72 + 0.28 * sin(uTime * 1.35 + vWorld.x * 0.7 + vWorld.z * 0.5);
  col += vEmit * pulse;

  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function Ss(n,t=1){return new Gt({uniforms:{...n,uSwayStrength:{value:t}},vertexShader:Vo,fragmentShader:qo,side:fe})}const Yo=`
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
`,Ho=`
${ae}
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
  vec3 sun = uSunColor * sunT * (diff * 0.4 + wrap * 0.08) * causticMul;

  vec3 ambTop = (uWaterShallow * sunT + uWaterDeep * 3.2) * 0.58;
  vec3 ambBot = uWaterDeep * 1.8 + ambTop * 0.36;
  vec3 amb = mix(ambBot, ambTop, N.y * 0.5 + 0.5);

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
`;function As(n,t){return new Gt({uniforms:{...n,uSwimSpeed:{value:t.swimSpeed},uSwayAmp:{value:t.swayAmp},uFinAmp:{value:t.finAmp},uRimColor:{value:new wt(...t.rimColor)},uEmissiveColor:{value:new wt(...t.emissive??[0,0,0])},uSpecStrength:{value:t.specStrength??.75},uSpecPower:{value:t.specPower??38},uEmitPulse:{value:t.emitPulse??1}},vertexShader:Yo,fragmentShader:Ho,side:fe})}const jo=`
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
${ae}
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
  vec3 col = vColor * (sunT * ndl * 0.9 + 0.08);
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
`;function Xo(n){return new Gt({uniforms:{...n,uSwimSpeed:{value:1.6}},vertexShader:jo,fragmentShader:Ko,transparent:!0,depthWrite:!1,side:fe})}const $o=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Zo=`
${ae}
varying vec3 vWorld;

vec2 waveGrad(vec2 p, float t) {
  vec2 g = vec2(0.0);
  vec2 d1 = vec2(0.83, 0.56);
  vec2 d2 = vec2(-0.48, 0.88);
  vec2 d3 = vec2(0.31, -0.95);
  vec2 d4 = vec2(-0.89, -0.45);
  vec2 d5 = vec2(0.62, 0.78);
  g += d1 * 0.08 * cos(dot(p, d1) * 0.52 + t * 1.05);
  g += d2 * 0.065 * cos(dot(p, d2) * 0.81 + t * 1.35 + 1.3);
  g += d3 * 0.045 * cos(dot(p, d3) * 1.35 + t * 1.8 + 2.1);
  g += d4 * 0.03 * cos(dot(p, d4) * 2.10 + t * 2.3 + 4.2);
  g += d5 * 0.02 * cos(dot(p, d5) * 3.35 + t * 2.9 + 0.7);
  return g;
}

void main() {
  vec2 p = vWorld.xz;
  vec2 g = waveGrad(p, uTime);
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 I = normalize(vWorld - uCamPos);        // camera -> surface (upward)
  vec3 R = refract(I, -N, 1.33);               // into air; zero on TIR
  float win = smoothstep(0.0, 0.34, length(R));
  vec3 Rdir = normalize(R + vec3(0.0001, 1.0, 0.0));
  float s = max(dot(Rdir, normalize(uSunDir)), 0.0);

  // Snell's window: the bright sky seen through the surface.
  vec3 sky = mix(vec3(0.045, 0.13, 0.27), vec3(0.13, 0.28, 0.45), sat(Rdir.y * 0.5 + 0.5)) * 0.9;
  sky += uSunColor * (pow(s, 1400.0) * 1.2 + pow(s, 130.0) * 0.055 + pow(s, 14.0) * 0.008);
  float cz = min(caustic(p * 0.13 + vec2(0.0, 2.0), uTime * 0.55), 1.0);
  sky *= 0.86 + 0.28 * cz;

  // Total internal reflection: the underside of the sea.
  vec3 reflDir = reflect(I, N);
  vec3 refl = waterColor(reflDir, -26.0) * 1.2;
  float cz3 = min(caustic(p * 0.07 + 7.0, uTime * 0.3), 1.0);
  refl += vec3(0.008, 0.04, 0.05) * (0.35 + 0.65 * cz3) * (0.45 + 0.55 * sat(dot(I, uSunDir)));
  float fres = pow(1.0 - sat(dot(-I, N)), 3.0);
  vec3 under = refl * (0.78 + 0.4 * fres);

  vec3 col = mix(under, sky, win);
  // Bright silvery rim at the critical angle.
  float rim = win * (1.0 - win) * 4.0;
  col += vec3(0.3, 0.6, 0.74) * rim * (0.25 + 0.75 * sat(dot(I, uSunDir)));

  // Horizon haze so the surface melts into the water.
  vec3 d = vWorld - uCamPos;
  float dist = max(length(d), 1e-3);
  float f = 1.0 - exp(-dist * uFogDensity * 1.1);
  col = mix(col, waterColor(d / dist, -2.0) * 0.92, sat(f));
  col = min(col, vec3(1.05, 1.05, 1.0));
  gl_FragColor = vec4(col, 1.0);
}
`;function Qo(n){return new Gt({uniforms:{...n},vertexShader:$o,fragmentShader:Zo,side:fe})}const Jo=`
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
  vFade = smoothstep(9.0, 28.0, distTop) * exp(-max(0.0, -uCamPos.y) * 0.030) * sunAlign;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,tn=`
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
`;function en(n){return new Gt({uniforms:{...n,uShaftAlpha:{value:.5},uWrapBox:{value:new Ut(95,95)}},vertexShader:Jo,fragmentShader:tn,transparent:!0,depthWrite:!1,blending:us,side:fe})}const sn=`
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
`,on=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  float a = smoothstep(1.0, 0.0, r);
  a *= a;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;function nn(n){return new Gt({uniforms:{...n,uBox:{value:46},uDiveOn:{value:0}},vertexShader:sn,fragmentShader:on,transparent:!0,depthWrite:!1,blending:us})}const an=`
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
`,rn=`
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
`;function cn(n){return new Gt({uniforms:{...n},vertexShader:an,fragmentShader:rn,transparent:!0,depthWrite:!1,blending:yo})}const ln=`
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,hn=`
${ae}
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
  vec3 sun = uSunColor * sunT * (max(ndl, 0.0) * 0.42 + wrap * 0.08);
  vec3 ambTop = (uWaterShallow * sunT + uWaterDeep * 3.4) * 0.62;
  vec3 ambBot = uWaterDeep * 2.0 + ambTop * 0.4;
  vec3 amb = mix(ambBot, ambTop, N.y * 0.5 + 0.5);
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
`;function Ct(n,t){return new Gt({uniforms:{...n,uColor:{value:new wt(...t.color)},uEmissive:{value:new wt(...t.emissive??[0,0,0])},uRimColor:{value:new wt(...t.rimColor??[.25,.5,.65])},uSpecPower:{value:t.specPower??36},uSpecStrength:{value:t.specStrength??.35},uRimStrength:{value:t.rimStrength??.22}},vertexShader:ln,fragmentShader:hn,side:fe})}const so={show:{id:"show",label:"Show",dprCap:1.75,msaa:4,chunkRadius:3,particles:4200,godrays:!0,bloomLevels:5,shafts:14,fxScale:1,scatter:1},balanced:{id:"balanced",label:"Balanced",dprCap:1.4,msaa:2,chunkRadius:3,particles:3200,godrays:!0,bloomLevels:5,shafts:10,fxScale:.85,scatter:.8},light:{id:"light",label:"Light",dprCap:1,msaa:0,chunkRadius:2,particles:1900,godrays:!1,bloomLevels:4,shafts:5,fxScale:.65,scatter:.55}},un=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,dn=`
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
`,pn=`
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
`,mn=`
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
`,fn=`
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
`,vn=`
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

  vec2 ca = c * r2 * (0.016 * uCA);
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
`,gn=`
${ae}
uniform vec3 uFwd;
uniform vec3 uRight;
uniform vec3 uUp;
uniform float uTanHalf;
uniform float uAspect;
varying vec2 vUv;
void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 dir = normalize(uFwd + uRight * (ndc.x * uAspect * uTanHalf) + uUp * (ndc.y * uTanHalf));
  float yEnd = dir.y > 0.0 ? mix(uCamPos.y, -0.4, sat(dir.y * 2.4)) : uCamPos.y + dir.y * 120.0;
  yEnd = clamp(yEnd, -520.0, -0.4);
  vec3 col = waterColor(dir, yEnd);
  // Soft glow where the sun's light pours down from the surface.
  col += uWaterShallow * 2.4 * pow(sat(dot(normalize(vec3(dir.x, 0.45, dir.z)), normalize(uSunDir))), 6.0);
  gl_FragColor = vec4(col, 1.0);
}
`,zs=new j,Cs=new j,Ps=new j;class yn{renderer;hdr;bloomDown=[];bloomUp=[];bloomResult;raysA;raysB;quadScene=new $s;quadCam=new wo(-1,1,1,-1,0,1);quad;brightPass;downPass;upPass;godPass;backdrop;composite;sceneStats={calls:0,triangles:0,points:0};width=1;height=1;levels=5;godrays=!0;msaa=4;hdrType=xs;constructor(t,e){this.renderer=t;const s=t.extensions,o=s.has("EXT_color_buffer_float")||s.has("EXT_color_buffer_half_float");this.hdrType=o?xs:xo;const a=new Zs(2,2),r=(i,l)=>({material:new Gt({uniforms:l,vertexShader:un,fragmentShader:i,depthTest:!1,depthWrite:!1})});this.brightPass=r(dn,{tInput:{value:null},uTexel:{value:new Ut},uThreshold:{value:1},uKnee:{value:.4}}),this.downPass=r(pn,{tInput:{value:null},uTexel:{value:new Ut}}),this.upPass=r(mn,{tInput:{value:null},tBase:{value:null},uTexel:{value:new Ut},uWeight:{value:1}}),this.godPass=r(fn,{tInput:{value:null},uSun:{value:new Ut(.5,.8)}}),this.composite=r(vn,{tScene:{value:null},tBloom:{value:null},tGod:{value:null},uTime:{value:0},uExposure:{value:1.08},uBloomStrength:{value:.62},uGodStrength:{value:0},uWobble:{value:1},uCA:{value:1},uVignette:{value:.42},uGrain:{value:.032},uFade:{value:1},uTint:{value:new wt(1,1,1)},uLift:{value:new wt(0,0,0)},uResolution:{value:new Ut(1,1)}}),this.backdrop=r(gn,{...e,uFwd:{value:new j(0,0,1)},uRight:{value:new j(1,0,0)},uUp:{value:new j(0,1,0)},uTanHalf:{value:.5},uAspect:{value:1}}),this.quad=new bt(a,this.brightPass.material),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(t,e,s){const o=Math.max(2,Math.floor(t)),a=Math.max(2,Math.floor(e));if(o===this.width&&a===this.height&&s.levels===this.levels&&s.godrays===this.godrays&&s.msaa===this.msaa&&this.hdr)return;this.width=o,this.height=a,this.levels=s.levels,this.godrays=s.godrays,this.msaa=s.msaa,this.disposeTargets();const r={type:this.hdrType,format:Ms,minFilter:ze,magFilter:ze,depthBuffer:!0,stencilBuffer:!1};this.hdr=new bs(o,a,{...r,samples:s.msaa}),this.hdr.texture.name="hdr";const i=(h,d,p)=>{const m=new bs(Math.max(2,h),Math.max(2,d),{type:this.hdrType,format:Ms,minFilter:ze,magFilter:ze,depthBuffer:!1,stencilBuffer:!1});return m.texture.name=p,m};let l=Math.max(2,Math.floor(o/2)),c=Math.max(2,Math.floor(a/2));for(let h=0;h<this.levels;h++)this.bloomDown.push(i(l,c,`bloomDown${h}`)),this.bloomUp.push(i(l,c,`bloomUp${h}`)),l=Math.max(2,Math.floor(l/2)),c=Math.max(2,Math.floor(c/2));this.bloomResult=i(Math.max(2,Math.floor(o/2)),Math.max(2,Math.floor(a/2)),"bloomResult");const u=Math.max(2,Math.floor(o/4)),v=Math.max(2,Math.floor(a/4));this.raysA=i(u,v,"raysA"),this.raysB=i(u,v,"raysB"),this.composite.material.uniforms.uResolution.value.set(o,a)}get pixelWidth(){return this.width}get pixelHeight(){return this.height}disposeTargets(){this.hdr?.dispose();for(const t of this.bloomDown)t.dispose();for(const t of this.bloomUp)t.dispose();this.bloomDown=[],this.bloomUp=[],this.bloomResult?.dispose(),this.raysA?.dispose(),this.raysB?.dispose()}run(t,e){this.quad.material=t.material,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t,e,s){const o=this.renderer,a=o.autoClear;if(o.setRenderTarget(this.hdr),o.setClearColor(0,1),o.autoClear=!1,o.clear(!0,!0,!0),s.backdrop&&e.isPerspectiveCamera){const h=e;h.updateMatrixWorld(),h.getWorldDirection(zs),Cs.setFromMatrixColumn(h.matrixWorld,0).normalize(),Ps.setFromMatrixColumn(h.matrixWorld,1).normalize();const d=this.backdrop.material.uniforms;d.uFwd.value.copy(zs),d.uRight.value.copy(Cs),d.uUp.value.copy(Ps),d.uTanHalf.value=Math.tan(bo.degToRad(h.fov*.5)),d.uAspect.value=h.aspect,this.quad.material=this.backdrop.material,o.render(this.quadScene,this.quadCam),o.clearDepth()}o.render(t,e),this.sceneStats.calls=o.info.render.calls,this.sceneStats.triangles=o.info.render.triangles,this.sceneStats.points=o.info.render.points,o.autoClear=!1;const r=new Ut(1/this.width,1/this.height),i=this.brightPass.material.uniforms;i.tInput.value=this.hdr.texture,i.uTexel.value.copy(r),this.run(this.brightPass,this.bloomDown[0]);for(let h=1;h<this.levels;h++){const d=this.bloomDown[h-1],p=this.downPass.material.uniforms;p.tInput.value=d.texture,p.uTexel.value.set(1/d.width,1/d.height),this.run(this.downPass,this.bloomDown[h])}let l=this.bloomDown[this.levels-1];for(let h=this.levels-2;h>=0;h--){const d=this.bloomDown[h],p=this.upPass.material.uniforms;p.tInput.value=l.texture,p.tBase.value=d.texture,p.uTexel.value.set(1/l.width,1/l.height),p.uWeight.value=1,this.run(this.upPass,this.bloomUp[h]),l=this.bloomUp[h]}const c=this.levels>1?this.bloomUp[0].texture:this.bloomDown[0].texture;let u=this.raysA.texture;if(this.godrays&&s.godStrength>.002){const h=this.godPass.material.uniforms;h.tInput.value=this.bloomDown[Math.min(1,this.levels-1)].texture,h.uSun.value.copy(s.sunUv),this.run(this.godPass,this.raysB),h.tInput.value=this.raysB.texture,this.run(this.godPass,this.raysA),u=this.raysA.texture}const v=this.composite.material.uniforms;v.tScene.value=this.hdr.texture,v.tBloom.value=c,v.tGod.value=u,v.uGodStrength.value=this.godrays?s.godStrength:0,v.uExposure.value=s.exposure,v.uBloomStrength.value=s.bloom,this.run(this.composite,null),o.autoClear=a,o.setRenderTarget(null)}dispose(){this.disposeTargets(),this.quad.geometry.dispose(),this.brightPass.material.dispose(),this.downPass.material.dispose(),this.upPass.material.dispose(),this.godPass.material.dispose(),this.backdrop.material.dispose(),this.composite.material.dispose()}}function Ds(n,t,e=0){let s=Math.imul(n|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761);return s^=s>>>15,s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,s>>>0}function ce(n,t,e,s=0){return Ds(n^Ds(t,e,s),1374496523,625341585)/4294967296}class qt{s;constructor(t){this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}sign(){return this.next()<.5?-1:1}pick(t){return t[Math.min(t.length-1,Math.floor(this.next()*t.length))]}sym(){return this.next()+this.next()-1}unit(){const t=this.range(-1,1),e=this.range(0,Math.PI*2),s=Math.sqrt(Math.max(0,1-t*t));return[s*Math.cos(e),t,s*Math.sin(e)]}}const wn=.5*(Math.sqrt(3)-1),xe=(3-Math.sqrt(3))/6,qe=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[.7071,.7071],[-.7071,.7071],[.7071,-.7071],[-.7071,-.7071]];class It{perm;permMod12;constructor(t){const e=new qt(t),s=new Uint8Array(256);for(let o=0;o<256;o++)s[o]=o;for(let o=255;o>0;o--){const a=Math.floor(e.next()*(o+1)),r=s[o];s[o]=s[a],s[a]=r}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let o=0;o<512;o++)this.perm[o]=s[o&255],this.permMod12[o]=this.perm[o]%12}noise(t,e){const s=this.perm,o=this.permMod12,a=(t+e)*wn,r=Math.floor(t+a),i=Math.floor(e+a),l=(r+i)*xe,c=r-l,u=i-l,v=t-c,h=e-u;let d,p;v>h?(d=1,p=0):(d=0,p=1);const m=v-d+xe,f=h-p+xe,g=v-1+2*xe,b=h-1+2*xe,y=r&255,w=i&255;let M=0,x=.5-v*v-h*h;if(x>0){const z=qe[o[y+s[w]]];x*=x,M=x*x*(z[0]*v+z[1]*h)}let k=0,T=.5-m*m-f*f;if(T>0){const z=qe[o[y+d+s[w+p]]];T*=T,k=T*T*(z[0]*m+z[1]*f)}let A=0,L=.5-g*g-b*b;if(L>0){const z=qe[o[y+1+s[w+1]]];L*=L,A=L*L*(z[0]*g+z[1]*b)}return 70*(M+k+A)}fbm(t,e,s,o=2,a=.5){let r=1,i=1,l=0,c=0;for(let u=0;u<s;u++)l+=r*this.noise(t*i+u*19.37,e*i-u*7.13),c+=r,r*=a,i*=o;return l/c}ridged(t,e,s){let o=1,a=1,r=0,i=0;for(let l=0;l<s;l++){const c=1-Math.abs(this.noise(t*a+l*11.71,e*a+l*5.37));r+=o*c*c,i+=o,o*=.5,a*=2.05}return r/i}}const ve=1337,Pt=64,xn=40,bn=-760,Mn=-4.6,kn={reef:0,kelp:1,dropoff:2,abyss:3,vents:4},Ye=[{id:"sunlit",name:"Sunlit Reef",band:"0–40 m",min:0,max:40,tint:"#7fe9f5"},{id:"twilight",name:"Twilight",band:"40–120 m",min:40,max:120,tint:"#58b6e8"},{id:"midnight",name:"Midnight",band:"120–300 m",min:120,max:300,tint:"#6f8dff"},{id:"abyssal",name:"Abyssal",band:"300–600 m",min:300,max:600,tint:"#9a8cff"},{id:"hadal",name:"Hadal",band:"600 m +",min:600,max:1/0,tint:"#ffb454"}];function ps(n){const t=Math.max(0,n);for(const e of Ye)if(t<e.max)return e;return Ye[Ye.length-1]}const Ls=new Map;function ms(n){let t=Ls.get(n);return t||(t={big:new It(n*31+11),biome:new It(n*31+23),mid:new It(n*31+37),detail:new It(n*31+41),warp:new It(n*31+53),ridge:new It(n*31+67),trench:new It(n*31+71),curated:new It(n*31+83),vent:new It(n*31+97),kelp:new It(n*31+101)},Ls.set(n,t)),t}const De=n=>n*.5+.5;function fs(n,t,e){const s=ms(e),o=Math.hypot(n,t);return s.biome.fbm(n*.0021-19.4,t*.0021+6.2,3)-.6*Math.exp(-(o*o)/(360*360))}function ot(n,t,e=ve){const s=ms(e),o=s.big.fbm(n*.0026+3.1,t*.0026-7.7,4),a=fs(n,t,e),r=s.mid.fbm(n*.02+11,t*.02-4,3),i=s.detail.fbm(n*.035+1.3,t*.035+8.8,3),l=-9.5-4.5*De(i)-2*o,c=-23-14*De(i)-5*o,u=-64-60*De(i)-18*o,v=-185-115*De(i)+22*o;let h=l;h=Kt(h,c,yt(-.32,-.04,a)),h=Kt(h,u,yt(.05,.3,a)),h=Kt(h,v,yt(.36,.62,a));const d=n+26*s.warp.fbm(n*.004+5,t*.004+2,2),p=t+26*s.warp.fbm(n*.004-9,t*.004+12,2),m=s.ridge.ridged(d*.013,p*.013,3),f=yt(0,.5,a);h-=(m-.35)*(5+20*f),h+=r*(.9+1.2*f);const g=s.trench.fbm(n*.0045+31,t*.0045-17,2),b=yt(.28,.62,g)*yt(.1,.4,a);h-=b*(70+90*f);const y=Math.hypot(n,t),w=1-yt(115,195,y);if(w>.001){const M=t*.74+n*.52,x=s.curated.fbm(n*.035+7,t*.035+3,3),k=s.curated.fbm(n*.11+2,t*.11+9,2),T=-11.2-2*x-.55*k+2.6*yt(-34,16,M),A=yt(18,108,M),L=T-A*54-A*A*44;h=Kt(h,L,w)}return _(h,bn,Mn)}function Tn(n,t,e=ve){const o=ot(n-.6,t,e),a=ot(n+.6,t,e),r=ot(n,t-.6,e),i=ot(n,t+.6,e),l=(o-a)/(2*.6),c=(r-i)/(2*.6),u=1/Math.hypot(l,1,c);return[l*u,u,c*u]}function Rs(n,t,e=ve){const[,s]=Tn(n,t,e);return _(1-s,0,1)}function oo(n,t,e,s,o=ve){const a=ms(o);if(n>.36)return t>195&&a.vent.fbm(e*.011+41,s*.011-23,2)>.16?"vents":"abyss";if(n>.05)return"dropoff";const r=Math.hypot(e,s),i=a.kelp.fbm(e*.008-7,s*.008+14,2);return n>-.34||r>150&&i>-.05?t>13&&t<85?"kelp":t>=85?"dropoff":"reef":"reef"}function Ne(n,t,e=ve){const s=-ot(n,t,e);return oo(fs(n,t,e),s,n,t,e)}function Sn(n,t,e){const s=Pt,o=xn,a=s/o,r=o+3,i=new Float32Array(r*r),l=n*s,c=t*s;for(let w=0;w<r;w++){const M=c+(w-1)*a;for(let x=0;x<r;x++){const k=l+(x-1)*a;i[w*r+x]=ot(k,M,e)}}const u=o+1,v=u*u,h=new Float32Array(v*3),d=new Float32Array(v*3),p=new Float32Array(v),m=new Float32Array(v),f=new Uint32Array(o*o*6);let g=0;for(let w=0;w<=o;w++){const M=c+w*a;for(let x=0;x<=o;x++,g++){const k=l+x*a,T=x+1,A=w+1,L=i[A*r+T],z=i[A*r+T-1],P=i[A*r+T+1],R=i[(A-1)*r+T],I=i[(A+1)*r+T],N=(z-P)/(2*a),U=(R-I)/(2*a),G=1/Math.hypot(N,1,U);h[g*3]=k,h[g*3+1]=L,h[g*3+2]=M,d[g*3]=N*G,d[g*3+1]=G,d[g*3+2]=U*G;const q=fs(k,M,e),W=oo(q,-L,k,M,e);p[g]=kn[W];const O=(z+P+R+I)*.25,Q=L-O,F=1-G,V=_(.88+Q*.34,.48,1.04)*(1-.22*yt(.25,.7,F));m[g]=V}}let b=0;for(let w=0;w<o;w++)for(let M=0;M<o;M++){const x=w*u+M,k=x+1,T=x+u,A=T+1;f[b++]=x,f[b++]=T,f[b++]=k,f[b++]=k,f[b++]=T,f[b++]=A}const y=new Qt;return y.setAttribute("position",new H(h,3)),y.setAttribute("normal",new H(d,3)),y.setAttribute("aBiome",new H(p,1)),y.setAttribute("aAO",new H(m,1)),y.setIndex(new H(f,1)),y.computeBoundingSphere(),y}function S(n,t,e,s=1){const o=a=>Math.pow(Math.max(0,a)/255,2.2)*s;return[o(n),o(t),o(e)]}function E(n,t,e){return[Kt(n[0],t[0],e),Kt(n[1],t[1],e),Kt(n[2],t[2],e)]}function st(n,t){return[n[0]*t,n[1]*t,n[2]*t]}function Mt(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function Es(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class Yt{pos=[];nor=[];col=[];emit=[];sway=[];idx=[];vert(t,e,s,o,a){const r=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.emit.push(o[0],o[1],o[2]),this.sway.push(a),r}tube(t,e,s,o,a,r,i,l=0,c=0,u=[0,0,0],v=[0,0,0]){const h=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=Math.hypot(h[0],h[1],h[2]);if(d<1e-5)return;const p=[h[0]/d,h[1]/d,h[2]/d],m=Math.abs(p[1])<.92?[0,1,0]:[1,0,0],f=Mt(Es(p,m)),g=Es(p,f),b=this.pos.length/3;for(let y=0;y<2;y++){const w=y===0?t:e,M=y===0?s:o,x=y===0?r:i,k=y===0?l:c,T=y===0?u:v;for(let A=0;A<a;A++){const L=A/a*X,z=Math.cos(L),P=Math.sin(L),R=[f[0]*z+g[0]*P,f[1]*z+g[1]*P,f[2]*z+g[2]*P];this.vert([w[0]+R[0]*M,w[1]+R[1]*M,w[2]+R[2]*M],R,x,T,k)}}for(let y=0;y<a;y++){const w=(y+1)%a,M=b+y,x=b+w,k=b+a+y,T=b+a+w;this.idx.push(M,k,T,M,T,x)}}blob(t,e,s,o,a,r=0,i){const l=new Qs(1,s),c=l.getAttribute("position"),u=l.getAttribute("normal"),v=this.pos.length/3;for(let d=0;d<c.count;d++){const p=Mt([c.getX(d),c.getY(d),c.getZ(d)]),m={x:p[0],y:p[1],z:p[2]},f=i?i(m):1,g=[t[0]+p[0]*e[0]*f,t[1]+p[1]*e[1]*f,t[2]+p[2]*e[2]*f],b={x:g[0],y:g[1],z:g[2]},y=Mt([u.getX(d),u.getY(d),u.getZ(d)]);this.vert(g,y,o(m,b),a?a(m):[0,0,0],r)}const h=l.getIndex();if(h)for(let d=0;d<h.count;d++)this.idx.push(v+h.getX(d));else for(let d=0;d<c.count;d++)this.idx.push(v+d);l.dispose()}toTemplate(t){return{id:t,pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),emit:new Float32Array(this.emit),sway:new Float32Array(this.sway),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}const C={roseBase:S(156,30,44),roseTip:S(226,82,66),amberBase:S(178,78,22),amberTip:S(236,146,54),violetBase:S(72,38,128),violetTip:S(140,90,224),tealBase:S(14,98,96),tealTip:S(58,178,158),creamBase:S(148,118,84),creamTip:S(214,178,130),fanRed:S(168,32,46),fanGold:S(210,118,32),fanViolet:S(114,64,186),spongeOrange:S(210,104,34),spongeViolet:S(122,78,182),spongeYellow:S(208,162,54),kelpDark:S(44,78,32),kelpMid:S(108,134,48),kelpGold:S(160,140,58),grass:S(52,108,44),rock:S(138,124,106),rockDark:S(80,72,62),stone:S(152,140,114),stoneAlgae:S(66,92,70),basalt:S(46,42,40),ochre:S(178,112,52),pale:S(214,198,168),bone:S(214,204,178),boneDark:S(128,118,98),crystal:S(150,232,255),slate:S(72,76,86),glowCyan:S(40,210,220),glowViolet:S(150,110,255)};function Ht(n,t,e,s=2,o){const a=new Yt,r=(i,l,c,u,v,h)=>{const d=h+.16,p=[i[0]+l[0]*c*.55+n.sym()*c*.07,i[1]+l[1]*c*.55+n.sym()*c*.04,i[2]+l[2]*c*.55+n.sym()*c*.07],m=Mt([l[0]+n.sym()*.22,l[1]+.12+n.sym()*.1,l[2]+n.sym()*.22]),f=[p[0]+m[0]*c*.5,p[1]+m[1]*c*.5,p[2]+m[2]*c*.5],g=v/(s+1),b=E(t,e,g*.45+.04),y=E(t,e,g*.45+.22),w=E(t,e,Math.min(1,g*.8+.3)),M=v>=s,x=M&&o?o:[0,0,0];if(a.tube(i,p,u,u*.9,5,b,y,h,h+.14,[0,0,0],[0,0,0]),a.tube(p,f,u*.9,u*.76,5,y,w,h+.14,d,[0,0,0],x),M){const T=[f[0]+m[0]*u*1.6,f[1]+m[1]*u*1.6,f[2]+m[2]*u*1.6];a.tube(f,T,u*.76,.012,5,w,E(e,[1,.95,.85],.16),d,d+.06,x,x);return}const k=2+(n.next()<.45?1:0);for(let T=0;T<k;T++){const A=Mt([m[0]+n.sym()*.95,m[1]+.34+n.sym()*.28,m[2]+n.sym()*.95]);r(f,A,c*n.range(.6,.8),u*n.range(.62,.74),v+1,d)}};return r([0,-.2,0],Mt([n.sym()*.16,1,n.sym()*.16]),n.range(.85,1.15),.085,0,0),a.toTemplate("staghorn")}function An(n,t,e,s){const o=new Yt,a=n.range(.35,.62),r=n.range(.62,.95),i=4,l=14,c=st(t,.45);o.tube([0,-.25,0],[0,a,0],.11,.085,7,c,c,0,.05);const u=o.pos.length/3;for(let m=0;m<=i;m++){const f=m/i,g=r*Math.pow(f,.82)+.015;for(let b=0;b<l;b++){const y=b/l*X,w=1+.14*Math.sin(y*3+n.range(0,.4))*f+.05*Math.cos(y*5),M=g*w,x=Math.cos(y)*M,k=Math.sin(y)*M,T=a+.1*Math.sin(f*Math.PI)-.12*f*f+.05*Math.sin(y*4)*f,A=E(t,e,Math.pow(f,1.8)),L=Mt([Math.cos(y)*f*.35,1,Math.sin(y)*f*.35]);o.vert([x,T,k],L,st(A,.92+.16*f),[0,0,0],f)}}for(let m=0;m<i;m++)for(let f=0;f<l;f++){const g=(f+1)%l,b=u+m*l+f,y=u+m*l+g,w=u+(m+1)*l+f,M=u+(m+1)*l+g;o.idx.push(b,M,w,b,y,M)}const v=o.pos.length/3;for(let m=1;m<=i;m++){const f=m/i,g=r*Math.pow(f,.82)+.015;for(let b=0;b<l;b++){const y=b/l*X,w=1+.14*Math.sin(y*3+.2)*f+.05*Math.cos(y*5),M=g*w,x=Math.cos(y)*M,k=Math.sin(y)*M,T=a+.1*Math.sin(f*Math.PI)-.12*f*f-.075-.02*f,A=m===i?E(s,e,.3):s;o.vert([x,T,k],Mt([Math.cos(y)*.25,-1,Math.sin(y)*.25]),A,[0,0,0],f)}}const h=i;for(let m=0;m<h-1;m++)for(let f=0;f<l;f++){const g=(f+1)%l,b=v+m*l+f,y=v+m*l+g,w=v+(m+1)*l+f,M=v+(m+1)*l+g;o.idx.push(b,M,w,b,y,M)}const d=u+i*l,p=v+(h-1)*l;for(let m=0;m<l;m++){const f=(m+1)%l,g=d+m,b=d+f,y=p+m,w=p+f;o.idx.push(g,y,w,g,w,b)}return o.toTemplate("table")}function zn(n,t,e){const s=new Yt,o=n.range(.42,.72),a=n.range(.32,.55),r=n.range(0,X);return s.blob([0,a*.35,0],[o,a,o*n.range(.85,1.1)],2,i=>{const l=.5+.5*Math.sin(i.x*13+i.y*8+Math.sin(i.z*9+r)*2.2+i.z*11),c=Math.pow(l,1.6),u=.78+.3*_(i.y*.5+.5,0,1);return st(E(t,e,c),u)},void 0,0,i=>1+.045*Math.sin(i.x*15+i.y*9+Math.sin(i.z*11+r)*2.4)),s.toTemplate("brain")}function He(n,t,e,s){const o=new Yt,a=4,r=n.range(.75,1.1),i=(l,c,u,v,h)=>{const d=[l[0]+c[0]*u+n.sym()*.03,l[1]+c[1]*u,l[2]+c[2]*u+n.sym()*.015],p=h/(a+1),m=E(t,e,p*.7+.1),f=E(t,e,p*.7+.45),g=h===a-1&&s?s:[0,0,0];if(o.tube(l,d,v,v*.72,3,m,f,p*1.2,p*1.2+.25,[0,0,0],g),h>=a)return;const b=2+(n.next()<.5?1:0);for(let y=0;y<b;y++){const w=.55-h*.06,M=Mt([c[0]+n.sym()*w+c[0]*.1,c[1]+n.sym()*.12+.22,c[2]+n.sym()*w*.22]);i(d,M,u*n.range(.7,.84),v*.8,h+1)}};return i([0,-.1,0],Mt([0,1,0]),r*.36,.04,0),o.toTemplate("seafan")}function Cn(n,t,e){const s=new Yt,o=3+n.int(3),a=st(t,.32);for(let r=0;r<o;r++){const i=n.range(0,X),l=r===0?0:n.range(.14,.32),c=Math.cos(i)*l,u=Math.sin(i)*l,v=r===0?n.range(1.05,1.65):n.range(.55,1.25),h=n.range(.085,.14),d=n.range(.08,.24),p=[c+Math.cos(i)*d*v,v,u+Math.sin(i)*d*v],m=E(t,e,.85);s.tube([c,-.15,u],[c+(p[0]-c)*.5,v*.5,u+(p[2]-u)*.5],h*.82,h*.95,7,a,t,0,.35),s.tube([c+(p[0]-c)*.5,v*.5,u+(p[2]-u)*.5],p,h*.95,h*1.12,7,t,m,.35,.7),s.tube([p[0],p[1]-.08,p[2]],[p[0]-(p[0]-c)*.25,p[1]-.55,p[2]-(p[2]-u)*.25],h*.86,h*.5,7,st(a,.5),[.004,.004,.004],.7,.35)}return s.toTemplate("sponge")}function Pn(n,t=5){const e=new Yt,s=9;for(let o=0;o<t;o++){const a=n.range(0,X),r=Math.cos(a)*n.range(.05,.42),i=Math.sin(a)*n.range(.05,.42),l=n.range(3.4,6.4)*(o===0?1.12:1),c=n.range(.075,.125),u=n.range(-1.1,1.1),v=n.range(0,X),h=n.range(.1,.28),d=n.range(0,X),p=e.pos.length/3;for(let m=0;m<=s;m++){const f=m/s,g=f*l-.2,b=Math.sin(f*6+d)*.055*l*f,y=r+Math.cos(v)*h*l*f*f+Math.cos(v+1.6)*b,w=i+Math.sin(v)*h*l*f*f+Math.sin(v+1.6)*b,M=c*(.3+.95*Math.sin(Math.min(1,f*1.1)*Math.PI)+.2*f),x=u*f*2.6+n.sym()*.08,k=Math.cos(x)*M,T=Math.sin(x)*M,A=E(C.kelpDark,C.kelpMid,_(f*1.4,0,1)),L=E(A,C.kelpGold,_((f-.55)*2,0,1)),z=Mt([-Math.sin(x),.25,Math.cos(x)]),P=Math.pow(f,1.35)*1.55;e.vert([y-k,g,w-T],z,L,[0,0,0],P),e.vert([y+k,g,w+T],z,L,[0,0,0],P)}for(let m=0;m<s;m++){const f=p+m*2;e.idx.push(f,f+2,f+3,f,f+3,f+1)}}return e.toTemplate("kelp")}function Dn(n,t=7){const e=new Yt,s=3;for(let o=0;o<t;o++){const a=n.range(0,X),r=Math.cos(a)*n.range(.02,.3),i=Math.sin(a)*n.range(.02,.3),l=n.range(.5,1.15),c=n.range(.035,.06),u=n.range(0,X),v=e.pos.length/3;for(let h=0;h<=s;h++){const d=h/s,p=d*l-.05,m=r+Math.sin(u)*.25*l*d*d,f=i+Math.cos(u)*.25*l*d*d,g=c*(1-.7*d),b=Mt([-Math.sin(u),.2,Math.cos(u)]),y=E(C.kelpDark,C.grass,.35+.6*d);e.vert([m-g,p,f],b,y,[0,0,0],Math.pow(d,1.3)*.9),e.vert([m+g,p,f],b,y,[0,0,0],Math.pow(d,1.3)*.9)}for(let h=0;h<s;h++){const d=v+h*2;e.idx.push(d,d+2,d+3,d,d+3,d+1)}}return e.toTemplate("grass")}function Is(n,t=C.rock){const e=new Yt,s=n.range(.5,1.1),o=n.range(.35,.7),a=n.range(.5,1.05),r=n.range(0,X),i=st(t,.34);return e.blob([0,o*.3,0],[s,o,a],2,l=>{const c=.5+.5*Math.sin(l.x*3.1+r)*Math.cos(l.z*2.7-r)+.25*Math.sin(l.y*4.2+r*2),u=_(.62+.55*c+.26*_(l.y,-.5,1),.42,1.5),v=_(.5+.5*Math.sin(l.x*6.3+l.z*4.1+r*3),0,1);return st(E(E(i,t,_(.35+.55*l.y,0,1)),C.stoneAlgae,v*.35),u)},void 0,0,l=>1+.24*Math.sin(l.x*2.3+r)+.16*Math.sin(l.z*3.7+r*1.7)+.12*Math.sin(l.y*5.1+l.x*4.3)+.09*Math.sin(l.z*8.1+r)+.055*Math.sin(l.x*11.3+l.y*9.7+r*1.3)),e.toTemplate("rock")}function Ln(n,t,e,s,o,a=.5){const r=C.stone,i=C.stoneAlgae,l=s;n.tube([e[0],e[1]-.7,e[2]],[e[0],e[1]+.32,e[2]],a*1.34,a*1.26,8,st(r,.55),E(r,i,.35),0,0,[0,0,0]);const c=e[1]+.32;if(o){const h=Math.max(.9,l*t.range(.35,.72)),d=3;for(let p=0;p<d;p++){const m=p/d,f=(p+1)/d,g=a*(1-.08*m),b=a*(1-.08*f);n.tube([e[0]+t.sym()*.02,c+h*m,e[2]+t.sym()*.02],[e[0]+t.sym()*.1*f,c+h*f,e[2]+t.sym()*.1*f],g,b*(p===d-1?.82:1),10,E(r,i,_(.55-m*.9,0,.6)),E(r,i,_(.45-f*.9,0,.5)),0,0)}return}const u=4;for(let h=0;h<u;h++){const d=h/u,p=(h+1)/u,m=a*(1-.1*d)+.03*Math.sin(d*Math.PI),f=a*(1-.1*p)+.03*Math.sin(p*Math.PI);n.tube([e[0],c+l*d,e[2]],[e[0],c+l*p,e[2]],m,f,12,E(r,i,_(.5-d*1.4,0,.55)),E(r,i,_(.45-p*1.4,0,.5)),0,0),n.tube([e[0],c+l*p-.02,e[2]],[e[0],c+l*p+.03,e[2]],f*1.045,f*1.045,12,st(r,.72),st(r,.8),0,0)}const v=c+l;n.tube([e[0],v,e[2]],[e[0],v+.28,e[2]],a*.95,a*1.4,12,r,E(r,i,.18),0,0),n.tube([e[0],v+.28,e[2]],[e[0],v+.5,e[2]],a*1.52,a*1.52,4,st(r,.92),E(r,[1,1,1],.1),0,0)}function Fs(n,t,e,s,o,a){const r=C.bone,i=7;let l=[e[0],e[1],e[2]];for(let c=1;c<=i;c++){const u=c/i,v=u*a,h=e[0]+s*Math.sin(v)*o*(.55+.25*u),d=e[1]+u*o*(1-.32*u)-.35*u*u,p=e[2]+t.sym()*.12*u+u*u*o*.22,m=[h,d,p],f=.15*(1-u*.72)+.035,g=.15*(1-(c+1)/i*.72)+.03,b=E(C.boneDark,r,_(.45+u*.6,0,1)),y=E(C.boneDark,r,_(.45+(u+.1)*.6,0,1));n.tube(l,m,f,g,6,b,y,0,0),l=m}}function Bs(n,t,e,s,o,a,r){const i=Mt(e),l=[t[0]+i[0]*s,t[1]+i[1]*s,t[2]+i[2]*s],c=[t[0]+i[0]*s*.72,t[1]+i[1]*s*.72,t[2]+i[2]*s*.72];n.tube(t,c,o,o*.94,6,E(a,[1,1,1],.15),a,0,0,r,r),n.tube(c,l,o*.94,.008,6,a,E(a,[1,1,1],.4),0,0,r,st(r,.6))}function no(n,t){let e=0,s=0;for(const d of t){const p=n[d.tpl];e+=p.pos.length/3,s+=p.idx.length}const o=new Float32Array(e*3),a=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e*3),l=new Float32Array(e),c=new Uint32Array(s);let u=0,v=0;for(const d of t){const p=n[d.tpl],m=d.scale??1,f=d.yaw??0,g=d.tiltX??0,b=d.tiltZ??0,y=Math.cos(f),w=Math.sin(f),M=Math.cos(g),x=Math.sin(g),k=Math.cos(b),T=Math.sin(b),A=y*k+w*x*T,L=-y*T+w*x*k,z=w*M,P=M*T,R=M*k,I=-x,N=-w*k+y*x*T,U=w*T+y*x*k,G=y*M,q=d.tint?d.tint[0]:1,W=d.tint?d.tint[1]:1,O=d.tint?d.tint[2]:1,Q=d.swayMul??1,F=d.emitMul??1,V=p.pos.length/3;for(let B=0;B<V;B++){const K=p.pos[B*3]*m,ct=p.pos[B*3+1]*m,Y=p.pos[B*3+2]*m,nt=(u+B)*3;o[nt]=A*K+L*ct+z*Y+d.x,o[nt+1]=P*K+R*ct+I*Y+d.y,o[nt+2]=N*K+U*ct+G*Y+d.z;const St=p.nor[B*3],Lt=p.nor[B*3+1],ut=p.nor[B*3+2];a[nt]=A*St+L*Lt+z*ut,a[nt+1]=P*St+R*Lt+I*ut,a[nt+2]=N*St+U*Lt+G*ut;const Wt=.74+.26*Math.min(1,Math.max(0,ct*m/1.1+.1));r[nt]=p.col[B*3]*q*Wt,r[nt+1]=p.col[B*3+1]*W*Wt,r[nt+2]=p.col[B*3+2]*O*Wt,i[nt]=p.emit[B*3]*F,i[nt+1]=p.emit[B*3+1]*F,i[nt+2]=p.emit[B*3+2]*F,l[u+B]=p.sway[B]*Q}for(let B=0;B<p.idx.length;B++)c[v+B]=p.idx[B]+u;u+=V,v+=p.idx.length}const h=new Qt;return h.setAttribute("position",new H(o,3)),h.setAttribute("normal",new H(a,3)),h.setAttribute("aColor",new H(r,3)),h.setAttribute("aEmit",new H(i,3)),h.setAttribute("aSway",new H(l,1)),h.setIndex(new H(c,1)),h.computeBoundingSphere(),h}function Rn(n){const t=c=>new qt(n*7919+c*104729+17),e=[],s=c=>(e.push(c),e.length-1),o={staghorn:[],table:[],brain:[],seafan:[],seafanGlow:[],sponge:[],kelp:[],grass:[],rock:[],rockDark:[],staghornGlow:[]};o.staghorn.push(s(Ht(t(1),C.roseBase,C.roseTip,2))),o.staghorn.push(s(Ht(t(2),C.amberBase,C.amberTip,2))),o.staghorn.push(s(Ht(t(3),C.tealBase,C.tealTip,2))),o.staghorn.push(s(Ht(t(4),C.violetBase,C.violetTip,3))),o.staghorn.push(s(Ht(t(5),C.creamBase,C.creamTip,2))),o.staghorn.push(s(Ht(t(6),C.roseBase,C.creamTip,3))),o.staghornGlow.push(s(Ht(t(7),C.tealBase,C.tealTip,2,[.08,1.25,1.8]))),o.staghornGlow.push(s(Ht(t(8),C.violetBase,C.violetTip,2,[.65,.45,1.9]))),[[S(148,100,58),S(232,190,126),S(70,48,30)],[S(56,112,100),S(150,210,188),S(28,54,50)],[S(98,68,134),S(178,138,224),S(44,32,62)],[S(148,58,62),S(230,128,104),S(64,26,28)],[S(146,124,94),S(224,204,168),S(68,58,44)]].forEach((c,u)=>o.table.push(s(An(t(20+u),c[0],c[1],c[2])))),[[S(120,128,70),S(190,196,112)],[S(150,96,64),S(224,164,118)],[S(96,110,120),S(172,190,196)],[S(130,84,110),S(208,150,184)]].forEach((c,u)=>o.brain.push(s(zn(t(40+u),c[0],c[1])))),[[st(C.fanRed,.45),C.fanRed],[st(C.fanGold,.45),C.fanGold],[st(C.fanViolet,.45),C.fanViolet],[st(C.roseBase,.45),C.roseTip]].forEach((c,u)=>o.seafan.push(s(He(t(60+u),c[0],c[1])))),o.seafanGlow.push(s(He(t(70),st(C.tealBase,.45),C.glowCyan,[.06,1.3,1.9]))),o.seafanGlow.push(s(He(t(71),st(C.violetBase,.45),C.glowViolet,[.75,.45,2]))),[[C.spongeOrange,C.spongeYellow],[C.spongeViolet,S(236,200,255)],[C.spongeYellow,S(255,240,190)],[C.spongeOrange,S(255,196,128)]].forEach((c,u)=>o.sponge.push(s(Cn(t(80+u),c[0],c[1]))));for(let c=0;c<3;c++)o.kelp.push(s(Pn(t(90+c),8+c*2)));for(let c=0;c<2;c++)o.grass.push(s(Dn(t(95+c),6+c*2)));for(let c=0;c<4;c++)o.rock.push(s(Is(t(100+c),C.rock)));for(let c=0;c<3;c++)o.rockDark.push(s(Is(t(110+c),C.rockDark)));return{templates:e,ids:o}}function Vt(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function Xt(n,t){return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}function le(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class vs{pos=[];nor=[];col=[];tail=[];fin=[];phase=[];idx=[];vert(t,e,s,o=0,a=0,r=0){const i=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.tail.push(o),this.fin.push(a),this.phase.push(r),i}tri(t,e,s,o,a,r,i,l,c,u){const v=u??Vt(le(Xt(e,t),Xt(s,t))),h=this.pos.length/3;this.vert(t,v,o,i[0],l[0],c),this.vert(e,v,a,i[1],l[1],c),this.vert(s,v,r,i[2],l[2],c),this.idx.push(h,h+1,h+2)}quad(t,e,s,o,a,r,i,l,c,u,v){const h=Vt(le(Xt(e,t),Xt(o,t))),d=this.pos.length/3;this.vert(t,h,a,c[0],u[0],v),this.vert(e,h,r,c[1],u[1],v),this.vert(s,h,i,c[2],u[2],v),this.vert(o,h,l,c[3],u[3],v),this.idx.push(d,d+1,d+2,d,d+2,d+3)}tube(t,e,s,o,a,r,i,l=0,c=0,u=0,v=0,h=0){const d=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],p=Math.hypot(d[0],d[1],d[2]);if(p<1e-5)return;const m=[d[0]/p,d[1]/p,d[2]/p],f=Math.abs(m[1])<.92?[0,1,0]:[1,0,0],g=Vt(le(m,f)),b=le(m,g),y=this.pos.length/3;for(let w=0;w<2;w++){const M=w===0?t:e,x=w===0?s:o,k=w===0?r:i,T=w===0?c:u,A=w===0?v:h;for(let L=0;L<a;L++){const z=L/a*X,P=Math.cos(z),R=Math.sin(z),I=[g[0]*P+b[0]*R,g[1]*P+b[1]*R,g[2]*P+b[2]*R];this.vert([M[0]+I[0]*x,M[1]+I[1]*x,M[2]+I[2]*x],I,k,T,A,l)}}for(let w=0;w<a;w++){const M=(w+1)%a,x=y+w,k=y+M,T=y+a+w,A=y+a+M;this.idx.push(x,T,A,x,A,k)}}blob(t,e,s,o,a=0,r,i=0,l){const c=new Qs(1,s),u=c.getAttribute("position"),v=c.getAttribute("normal"),h=this.pos.length/3;for(let p=0;p<u.count;p++){const m=Vt([u.getX(p),u.getY(p),u.getZ(p)]),f={x:m[0],y:m[1],z:m[2]},g=l?l(f):1,b=[t[0]+m[0]*e[0]*g,t[1]+m[1]*e[1]*g,t[2]+m[2]*e[2]*g],y={x:b[0],y:b[1],z:b[2]},w=Vt([v.getX(p),v.getY(p),v.getZ(p)]);this.vert(b,w,o(f,y),a,r?r(f):0,i)}const d=c.getIndex();if(d)for(let p=0;p<d.count;p++)this.idx.push(h+d.getX(p));else for(let p=0;p<u.count;p++)this.idx.push(h+p);c.dispose()}toTemplate(){return{pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),tail:new Float32Array(this.tail),fin:new Float32Array(this.fin),phase:new Float32Array(this.phase),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}function ie(n,t){const{L:e,W:s,H:o,back:a,side:r,belly:i,fin:l}=t,c=t.phase??0,u=t.finScale??1,v=7,h=10,d=F=>-e*.5+F*e,p=F=>(s*(.2+.8*Math.sin(Math.PI*_(F,0,1)))*(1-.52*F*F*F)+.012*s)*1,m=F=>o*(.22+.78*Math.sin(Math.PI*_(F,0,1)))*(1-.34*F*F*F)+.012*o,f=F=>o*(.18+.62*Math.sin(Math.PI*_(F,0,1)))*(1-.3*F*F*F)+.012*o,g=(F,V)=>{const B=Math.sin(V),K=B>=0?m(F)*B:f(F)*B;return[p(F)*Math.cos(V),K,d(F)]},b=(F,V)=>{const B=Math.sin(V),K=a,ct=r??E(a,i,.55);let Y;B>0?Y=E(E(a,ct,.35),K,_(B*1.1,0,1)):Y=E(E(a,ct,.55),i,_(-B*1.25-.05,0,1));const nt=Math.exp(-Math.pow((B+.1)/.28,2));if(Y=E(Y,E(r,i,.35),nt*.35),t.pattern){const St=t.pattern(F,V);St&&(Y=St)}return Y},y=n.pos.length/3,w=.01;for(let F=0;F<=h;F++){const V=F/h;for(let B=0;B<=v;B++){const K=B/v*X,ct=g(V,K),Y=g(V,K+.04),nt=g(V,K-.04),St=g(_(V+w,0,1),K),Lt=g(_(V-w,0,1),K),ut=Xt(Y,nt),Wt=Xt(St,Lt);let Rt=Vt(le(ut,Wt));ut[0]===0&&ut[1]===0&&ut[2]===0&&(Rt=[Math.cos(K),Math.sin(K),0]),(Rt[2]>.96||V>.999)&&(Rt=Vt([Rt[0]*.4,Rt[1]*.4,1]));const ye=Math.pow(1-V,1.7)*.92;n.vert(ct,Rt,b(V,K),ye,0,c)}}const M=v+1;for(let F=0;F<h;F++)for(let V=0;V<v;V++){const B=y+F*M+V,K=B+1,ct=B+M,Y=ct+1;n.idx.push(B,ct,Y,B,Y,K)}const x=y+h*M,k=[0,0,d(1)+e*.035],T=n.vert(k,[0,0,1],b(1,1.5),0,0,c);for(let F=0;F<v;F++)n.idx.push(x+F,T,x+F+1);const A=(t.tailLen??.3)*e,L=o*2.25+.06*e,z=d(0)+.02*e,P=[0,m(0)*.9,z],R=[0,-f(0)*.9,z],I=[0,L*.62,z-A],N=[0,.02,z-A*.58],U=[0,-L*.56,z-A*.92],G=E(l,r,.25),q=E(l,i,.3),W=[1,0,0];n.tri(P,I,N,G,q,G,[.55,1.2,.95],[0,0,0],c,W),n.tri(P,N,R,G,G,G,[.55,.95,.55],[0,0,0],c,W),n.tri(R,U,N,G,q,G,[.55,1.2,.95],[0,0,0],c,W);const O=.56,Q=[0,m(O)+o*.62*u,d(O)-e*.16];n.tri([0,m(O)-.01,d(O)+e*.08],Q,[0,m(O-.16)-.01,d(O-.16)],G,q,G,[.35,.5,.55],[0,.25,0],c,W);for(const F of[-1,1]){const B=[F*p(.62)*.9,-o*.1,d(.62)],K=[F*p(.62-.12)*.9,-o*.18,d(.62-.14)],ct=[F*(p(.62)+s*2.6*u+.03*e),-o*.3,d(.62-.24)];n.tri(B,ct,K,E(r,l,.4),q,G,[.4,.75,.45],[0,.95,.1],c)}o>s*1.6&&n.tri([0,-f(.42)+.01,d(.42)],[0,-f(.42)-o*.5,d(.42)-e*.1],[0,-f(.3)+.01,d(.3)],G,q,G,[.45,.55,.6],[0,.2,0],c,W)}const je={back:S(30,78,116),side:S(160,192,208),belly:S(240,246,246),fin:S(110,146,170)},En={back:S(230,74,44),side:S(255,128,88),belly:S(255,184,150),fin:S(255,96,140)},In={back:S(238,178,22),side:S(252,212,54),belly:S(255,232,118),fin:S(250,206,48)},Fn={back:S(26,132,128),side:S(72,188,162),belly:S(232,126,132),fin:S(90,208,184)},Bn={back:S(82,92,100),side:S(140,148,152),belly:S(232,234,230),fin:S(96,104,110)},_t={back:S(26,40,58),side:S(58,76,96),belly:S(202,212,218),fin:S(214,222,224)};function Ke(n){const t=new vs;if(n==="sardine")ie(t,{L:.34,W:.05,H:.07,...je,tailLen:.34,finScale:.8,pattern:e=>Math.sin(e*3)>.86?E(je.back,je.side,.3):null});else if(n==="anthias")ie(t,{L:.24,W:.05,H:.082,...En,tailLen:.36,finScale:1});else if(n==="tang")ie(t,{L:.27,W:.036,H:.15,...In,tailLen:.3,finScale:1.25,pattern:(e,s)=>Math.sin(s)>.25&&e>.55&&Math.sin(e*42)>.7?S(60,46,12):null});else if(n==="parrotfish")ie(t,{L:.62,W:.115,H:.17,...Fn,tailLen:.3,finScale:1.1,pattern:(e,s)=>e>.86?S(232,216,196):Math.sin(s)>.15&&Math.sin(e*9+s*2)>.72?S(230,108,128):null});else if(n==="shark")ie(t,{L:2.7,W:.24,H:.3,...Bn,tailLen:.36,finScale:1.5,pattern:(e,s)=>{const o=Math.sin(s);return e>.02&&e<.2&&o<-.1?S(34,38,42):e>.52&&e<.79&&o>-.05&&o<.55&&Math.sin(e*150)>.3?S(38,44,50):null}});else{const e={L:12.5,W:1.75,H:1.85,..._t,tailLen:.01,finScale:.1};ie(t,{...e,finScale:.25,pattern:(r,i)=>{const l=Math.sin(i);if(l<-.25){const c=.5+.5*Math.sin(i*46);return E(_t.belly,S(150,166,176),c*.22*(1-r*.4))}return r>.82&&l>.15?E(_t.back,S(140,152,164),.35):r>.7&&Math.sin(r*190+i*8)>.86?S(196,202,200):null}});const s=-6.25,o=E(_t.fin,_t.back,.25),a=E(_t.fin,_t.belly,.2);for(const r of[-1,1]){const i=[0,0,s+.3],l=[r*.45,0,s-.2],c=[r*2.6,.04,s-.95],u=[.02*r,0,s-.52],v=[0,1,0];t.tri(i,l,c,o,a,a,[1.35,1.25,1.45],[0,0,0],0,v),t.tri(i,c,u,o,a,o,[1.35,1.45,1.2],[0,0,0],0,v)}for(const r of[-1,1]){const i=[r*1.55,-.45,1.6],l=[r*1.6,-.5,.7],c=[r*3.1,-.85,.4],u=[r*4.6,-1.05,.25],v=E(_t.fin,_t.belly,.3),h=S(226,232,232);t.tri(i,l,c,v,v,h,[.25,.25,.2],[0,0,.55],0),t.tri(l,u,c,v,h,h,[.25,.15,.2],[0,1,.55],0)}}return t.toTemplate()}function Nn(){const n=new vs,t=2.35,e=12,s=6,o=S(18,26,40),a=S(64,82,104),r=S(212,220,224),i=S(36,48,66),l=g=>-.25-1.15*g*g,c=g=>1.85*Math.sqrt(Math.max(.04,1-.94*g*g)),u=(g,b,y)=>{const w=c(g),M=l(g)+(b-.5)*2*w,x=Math.abs(g),k=Math.sin(Math.PI*b),T=(y?.2:-.15)*(.35+.65*Math.sqrt(Math.max(0,1-g*g*.96)))*(.4+.6*k),A=.1*(b-.5)*x;return[g*t,T+A,M]},v=(g,b)=>{const y=Math.abs(g),w=Math.exp(-Math.pow((y-(.18+.25*(1-b)))/.07,2))*(b>.42?1:0),M=.5+.5*Math.sin(g*13+b*9)*Math.sin(g*7-b*11);let x=E(o,a,.12+.28*M);return x=E(x,S(150,168,184),w*.55),x=E(x,i,Math.pow(y,3)*.4),x},h=(g,b)=>{const y=Math.abs(g),w=Math.exp(-Math.pow((y-.62)/.09,2))*Math.exp(-Math.pow((b-.5)/.2,2));return E(r,S(96,110,124),w*.5+Math.pow(y,4)*.35)},d=g=>{const b=n.pos.length/3,y=g?v:h;for(let M=0;M<=e;M++){const x=-1+2*M/e;for(let k=0;k<=s;k++){const T=k/s,A=u(x,T,g),L=u(_(x+.01,-1,1),T,g),z=u(_(x-.01,-1,1),T,g),P=u(x,_(T+.02,0,1),g),R=u(x,_(T-.02,0,1),g);let I=Vt(le(Xt(L,z),Xt(P,R)));g||(I=[-I[0],-I[1],-I[2]]),I[1]*(g?1:-1)<0&&(I=[-I[0],-I[1],-I[2]]);const N=Math.pow(Math.abs(x),1.25),U=.12*Math.pow(Math.abs(x),1.6);n.vert(A,I,y(Math.abs(x)*Math.sign(x),T),U,N,0)}}const w=s+1;for(let M=0;M<e;M++)for(let x=0;x<s;x++){const k=b+M*w+x,T=k+w,A=k+1,L=T+1;g?n.idx.push(k,T,L,k,L,A):n.idx.push(k,L,T,k,A,L)}};d(!0),d(!1);for(const g of[-1,1]){const b=[g*.34,0,1.15],y=[g*.42,-.06,1.9];n.tube(b,y,.11,.035,5,E(o,a,.3),i,0,.05,.15,.1,.4)}const p=[0,.02,-1.35],m=[0,.05,-2.5],f=[.05,-.02,-3.9];return n.tube(p,m,.055,.03,5,o,i,0,.2,.55,0,0),n.tube(m,f,.03,.008,5,i,i,0,.55,1,0,0),n.toTemplate()}function Gn(){const n=new vs,t=S(104,86,48),e=S(58,48,28),s=S(164,142,82),o=S(116,108,70),a=S(168,156,108);n.blob([0,.08,0],[.52,.26,.68],2,i=>{if(i.y<-.2)return E(S(204,194,158),S(140,132,102),.4);const l=.5+.5*Math.sin(i.x*9.5)*Math.sin(i.z*8.5+i.x*3),c=Math.pow(_(Math.abs(i.z),0,1),2.2);let u=E(e,t,_(i.y*.8+.3+l*.4,0,1));return u=E(u,s,Math.pow(l,2)*.55+c*.25),u},0,void 0,0,i=>1+.035*Math.sin(i.x*10)*Math.sin(i.z*9)),n.tube([0,.04,.55],[0,.12,.86],.13,.115,6,o,E(o,a,.4),0,.05,.1,0,0),n.blob([0,.14,.98],[.135,.115,.185],1,i=>E(E(o,a,.45),S(214,204,170),_(-i.y*.6+.1,0,.7)),.08),n.tube([0,.02,-.62],[0,-.02,-.9],.07,.02,5,o,Wn(o),0,.1,.3,0,0);const r=(i,l,c,u,v,h,d,p)=>{const m=[i*c,-.04,l+h*.5],f=[i*c,-.05,l-h*.5],g=[i*(c+u),-.09,l+v+h*.18],b=[i*(c+u),-.1,l+v-h*.22],y=E(o,a,.3),w=E(a,s,.4);n.quad(m,f,b,g,y,y,w,w,[.1,.1,.2,.2],[d,d,p,p],0)};return r(1,.34,.44,.95,-.35,.34,.15,1),r(-1,.34,.44,.95,-.35,.34,.15,1),r(1,-.5,.3,.5,-.42,.26,.15,.85),r(-1,-.5,.3,.5,-.42,.26,.15,.85),n.toTemplate()}function Wn(n){return st(n,.5)}function _n(n){const t=new qt(n*911+5),e=[],s=[],o=[],a=[],r=[],i=[],l=[],c=(v,h,d,p,m,f)=>{const g=e.length/3;return e.push(v[0],v[1],v[2]),s.push(h[0],h[1],h[2]),o.push(d[0],d[1],d[2]),a.push(p[0],p[1],p[2]),r.push(m),i.push(f),g},u=3+t.int(2);for(let v=0;v<u;v++){const h=v===0?0:t.range(-1.5,1.5),d=v===0?0:t.range(-1.5,1.5),p=v===0?0:t.range(-.9,.9),m=t.range(.3,.5),f=m*t.range(.8,1.05),g=t.range(0,X),b=t.next()<.3,y=b?S(236,176,168):S(146,202,228),w=b?[.95,.42,.62]:[.14,.85,1.35],M=5,x=10,k=e.length/3;for(let z=0;z<=M;z++){const P=z/M;for(let R=0;R<=x;R++){const I=R/x*X,N=m*Math.sin(P*Math.PI*.5)+.001,U=f*Math.cos(P*Math.PI*.5)*.95+.02,G=P*Math.PI*.5,q=Vt([Math.cos(I)*Math.cos(G),Math.sin(G),Math.sin(I)*Math.cos(G)]),W=Math.pow(P,2.5),O=E(y,[.85,.95,1],.3*(1-P)),Q=[w[0]*(.25+W*1.3),w[1]*(.25+W*1.3),w[2]*(.25+W*1.3)];c([h+Math.cos(I)*N,p+U,d+Math.sin(I)*N],q,O,Q,g,0)}}const T=x+1;for(let z=0;z<M;z++)for(let P=0;P<x;P++){const R=k+z*T+P,I=R+1,N=R+T,U=N+1;l.push(R,N,U,R,U,I)}const A=e.length/3;for(let z=0;z<=2;z++){const P=z/2;for(let R=0;R<=x;R++){const I=R/x*X,N=m*.92*P,U=f*.35*(1-P*P)-.02;c([h+Math.cos(I)*N,p+U,d+Math.sin(I)*N],[0,-1,0],E(y,[1,1,1],.3),[w[0]*.5,w[1]*.5,w[2]*.5],g,0)}}for(let z=0;z<2;z++)for(let P=0;P<x;P++){const R=A+z*T+P,I=R+1,N=R+T,U=N+1;l.push(R,U,N,R,I,U)}const L=9;for(let z=0;z<L;z++){const P=z/L*X+t.range(-.15,.15),R=m*t.range(.62,.98),I=t.range(1,1.9),N=h+Math.cos(P)*R,U=d+Math.sin(P)*R,G=4,q=e.length/3,W=t.range(.018,.032),O=E(y,[1,1,1],.25),Q=[w[0]*.7,w[1]*.7,w[2]*.7];for(let F=0;F<=G;F++){const V=F/G,B=p-.02-V*I,K=W*(1-V*.55),ct=.05*Math.sin(V*5+z)*V,Y=V;c([N-K,B,U+ct],[1,0,0],O,Q,g,Y),c([N+K,B,U+ct],[1,0,0],O,Q,g,Y)}for(let F=0;F<G;F++){const V=q+F*2;l.push(V,V+2,V+3,V,V+3,V+1)}}for(let z=0;z<4;z++){const P=z/4*X+.4,R=m*.35,I=t.range(.6,1.1),N=e.length/3,U=h+Math.cos(P)*R,G=d+Math.sin(P)*R,q=3;for(let W=0;W<=q;W++){const O=W/q,Q=p-.03-O*I,F=.075*m*(1-O*.65)*2.2;c([U-F,Q,G],[1,0,0],E(y,[1,1,1],.45),[w[0]*.45,w[1]*.45,w[2]*.45],g,O*.85),c([U+F,Q,G],[1,0,0],E(y,[1,1,1],.45),[w[0]*.45,w[1]*.45,w[2]*.45],g,O*.85)}for(let W=0;W<q;W++){const O=N+W*2;l.push(O,O+2,O+3,O,O+3,O+1)}}}return{pos:new Float32Array(e),nor:new Float32Array(s),col:new Float32Array(o),emit:new Float32Array(a),phase:new Float32Array(r),tent:new Float32Array(i),idx:new Uint32Array(l),tris:l.length/3}}function On(n,t,e,s,o=0){const a=new qt(t),r=n.pos.length/3,i=n.idx.length,l=new Float32Array(r*e*3),c=new Float32Array(r*e*3),u=new Float32Array(r*e*3),v=new Float32Array(r*e),h=new Float32Array(r*e),d=new Float32Array(r*e),p=new Uint32Array(i*e);for(let f=0;f<e;f++){const[g,b,y]=a.unit(),w=Math.cbrt(a.next()),M=g*s[0]*w,x=b*s[1]*w*.8,k=y*s[2]*w,T=o+a.range(-.55,.55),A=a.range(-.12,.12),L=a.range(.82,1.18),z=a.range(0,X),P=Math.cos(T),R=Math.sin(T),I=Math.cos(A),N=Math.sin(A),U=P,G=R*N,q=R*I,W=0,O=I,Q=-N,F=-R,V=P*N,B=P*I,K=f*r;for(let Y=0;Y<r;Y++){const nt=n.pos[Y*3]*L,St=n.pos[Y*3+1]*L,Lt=n.pos[Y*3+2]*L,ut=(K+Y)*3;l[ut]=U*nt+G*St+q*Lt+M,l[ut+1]=W*nt+O*St+Q*Lt+x,l[ut+2]=F*nt+V*St+B*Lt+k;const Wt=n.nor[Y*3],Rt=n.nor[Y*3+1],ye=n.nor[Y*3+2];c[ut]=U*Wt+G*Rt+q*ye,c[ut+1]=W*Wt+O*Rt+Q*ye,c[ut+2]=F*Wt+V*Rt+B*ye,u[ut]=n.col[Y*3],u[ut+1]=n.col[Y*3+1],u[ut+2]=n.col[Y*3+2],v[K+Y]=n.tail[Y]*(n.tail[Y]>.05||Math.abs(Lt)>.05,1),h[K+Y]=n.fin[Y],d[K+Y]=z+n.phase[Y]*.2}const ct=f*i;for(let Y=0;Y<i;Y++)p[ct+Y]=n.idx[Y]+K}const m=new Qt;return m.setAttribute("position",new H(l,3)),m.setAttribute("normal",new H(c,3)),m.setAttribute("aColor",new H(u,3)),m.setAttribute("aTail",new H(v,1)),m.setAttribute("aFin",new H(h,1)),m.setAttribute("aPhase",new H(d,1)),m.setIndex(new H(p,1)),m.computeBoundingSphere(),m}function Le(n){const t=new Qt;return t.setAttribute("position",new H(n.pos,3)),t.setAttribute("normal",new H(n.nor,3)),t.setAttribute("aColor",new H(n.col,3)),t.setAttribute("aTail",new H(n.tail,1)),t.setAttribute("aFin",new H(n.fin,1)),t.setAttribute("aPhase",new H(n.phase,1)),t.setIndex(new H(n.idx,1)),t.computeBoundingSphere(),t}function Un(n){const t=new Qt;return t.setAttribute("position",new H(n.pos,3)),t.setAttribute("normal",new H(n.nor,3)),t.setAttribute("aColor",new H(n.col,3)),t.setAttribute("aEmit",new H(n.emit,3)),t.setAttribute("aPhase",new H(n.phase,1)),t.setAttribute("aTent",new H(n.tent,1)),t.setIndex(new H(n.idx,1)),t.computeBoundingSphere(),t}const te={sardines:{fish:"sardine",count:78,spread:[2.6,1,3.3],look:{swimSpeed:14,swayAmp:.065,finAmp:.03,rimColor:[.36,.56,.72],specStrength:1.25,specPower:64}},anthias:{fish:"anthias",count:58,spread:[1.7,.85,1.7],look:{swimSpeed:15,swayAmp:.05,finAmp:.03,rimColor:[.72,.28,.14],specStrength:.8,specPower:42}},tang:{fish:"tang",count:12,spread:[1.5,.65,1.5],look:{swimSpeed:11,swayAmp:.055,finAmp:.05,rimColor:[.85,.64,.14],specStrength:.85,specPower:40}},parrotfish:{fish:"parrotfish",count:5,spread:[1.9,.55,1.9],look:{swimSpeed:9,swayAmp:.09,finAmp:.06,rimColor:[.2,.58,.52],specStrength:.95,specPower:36}}},Ns={manta:{swimSpeed:1.55,swayAmp:.14,finAmp:.62,rimColor:[.26,.42,.58],specStrength:.7,specPower:30},shark:{swimSpeed:2.7,swayAmp:.36,finAmp:.14,rimColor:[.36,.46,.56],specStrength:.6,specPower:28},turtle:{swimSpeed:1.85,swayAmp:.05,finAmp:.3,rimColor:[.42,.36,.2],specStrength:.4,specPower:22},whale:{swimSpeed:1.05,swayAmp:.95,finAmp:.55,rimColor:[.22,.44,.62],specStrength:.5,specPower:20}};class Vn{single=new Map;schoolMats=new Map;singleMats=new Map;jellyMat;jellyGeos;geos;constructor(t){for(const i of Object.keys(te))this.schoolMats.set(i,As(t,te[i].look)),this.single.set(te[i].fish,Ke(te[i].fish));for(const i of Object.keys(Ns))this.singleMats.set(i,As(t,Ns[i]));this.jellyMat=Xo(t),this.jellyGeos=[11,23,37,51].map(i=>Un(_n(i)));const e=new Map;for(const i of Object.keys(te)){const l=te[i].fish;e.has(l)||e.set(l,this.single.get(l))}const s=Ke("shark"),o=Ke("whale"),a=Nn(),r=Gn();this.geos={shark:Le(s),whale:Le(o),manta:Le(a),turtle:Le(r)}}makeSchool(t,e){const s=te[t],o=this.single.get(s.fish),a=On(o,e,s.count,s.spread),r=new bt(a,this.schoolMats.get(t));return r.matrixAutoUpdate=!0,r}makeSingle(t){const e=this.geos[t],s=new bt(e,this.singleMats.get(t));return s.frustumCulled=!1,s}makeJelly(t){const e=new bt(this.jellyGeos[t%this.jellyGeos.length],this.jellyMat);return e.renderOrder=5,e}}function Gs(n,t){return`${n},${t}`}const Xe=n=>n|0;function vt(n,t,e,s,o){return ce(n^49734321,Xe(t)*73856093+Xe(s)*83492791,Xe(e)*19349663,o)}const qn={reef:{staghorn:11,table:6,brain:6,seafan:7,sponge:6,kelp:0,grass:8,rock:6,glow:0},kelp:{staghorn:5,table:2,brain:3,seafan:7,sponge:5,kelp:20,grass:5,rock:7,glow:0},dropoff:{staghorn:5,table:1,brain:3,seafan:13,sponge:11,kelp:4,grass:3,rock:9,glow:0},abyss:{staghorn:0,table:0,brain:0,seafan:0,sponge:7,kelp:0,grass:0,rock:7,glow:7},vents:{staghorn:0,table:0,brain:0,seafan:0,sponge:5,kelp:0,grass:0,rock:8,glow:6}},$e={staghorn:6,staghornGlow:2,table:5,brain:4,seafan:4,seafanGlow:2,sponge:4,kelp:3,grass:2,rock:4,rockDark:3};function ao(n,t,e,s=1){const o=Pt,a=x=>Math.max(0,Math.round(x*s)),r=n*o,i=t*o,l=r+o/2,c=i+o/2,u=Ne(l,c,e),v=-ot(l,c,e),h=qn[u],d=[],p=[],m=Math.abs(l)<60&&Math.abs(c)<60;let f=0;const g=(x,k,T,A,L,z,P,R,I)=>{for(let N=0;N<k;N++){f++;const U=r+(.05+.9*vt(e,n,t,f,11))*o,G=i+(.05+.9*vt(e,n,t,f,12))*o;if(Math.hypot(U,G)<3.2)continue;const q=ot(U,G,e),W=-q;if(W<L||W>z||Rs(U,G,e)>A)continue;const O=Math.floor(vt(e,n,t,f,13)*$e[x])%$e[x];d.push({kind:x,x:U,y:q-.05,z:G,yaw:vt(e,n,t,f,14)*Math.PI*2,scale:P+(R-P)*vt(e,n,t,f,15),variant:O,tint:Math.floor(vt(e,n,t,f,16)*3)%3,species:T})}};if(g("staghorn",a(h.staghorn),"staghorn",.5,3,60,.75,1.55),g("table",a(h.table),"staghorn",.55,3,70,.7,1.45),g("brain",a(h.brain),"staghorn",.6,3,80,.75,1.6),g("seafan",a(h.seafan),"seafan",.65,5,130,.8,1.5),g("sponge",a(h.sponge),"sponge",.6,5,400,.75,1.5),g("kelp",a(h.kelp),"kelp",.55,12,78,.9,1.45),g("grass",a(h.grass),void 0,.4,4,40,.8,1.4),g("rock",a(h.rock),void 0,1,2,800,.6,1.9),h.glow>0&&(g("staghornGlow",Math.ceil(h.glow*.5*s),"staghorn",.6,60,800,.8,1.5),g("seafanGlow",Math.floor(h.glow*.5*s),"seafan",.65,60,800,.9,1.6),g("rockDark",a(2),void 0,1,60,800,.7,2)),u==="vents"&&g("rockDark",a(3),void 0,1,100,800,.7,2.2),Math.abs(l-o/2)<120&&Math.abs(c-o/2)<120){const x=new qt(e*17+911),k=(A,L,z,P,R,I)=>{if(Math.floor(A/o)!==n||Math.floor(L/o)!==t)return;const N=ot(A,L,e);-N>44||d.push({kind:z,x:A,y:N-.06,z:L,yaw:x.range(0,Math.PI*2),scale:P,variant:R,tint:x.int(3),species:I})},T=[[-5.8,4,2.1],[6.2,3.4,2.2],[-8.8,8.8,2.4],[8.8,8,2.4],[-3.8,12.4,2.2],[4.2,13.2,2.4],[-12.2,15.4,2.2],[12.2,14.2,2.2],[-1.4,20.5,2.3],[7.4,21.5,2.2],[-9.2,23,2.4],[-16.5,7.5,2.2],[16.2,8.6,2.2],[1.8,29,2.6],[-6,31,2.4],[12,29.5,2.4],[-13,-3,2],[13.5,-1.5,2],[-18,22,2.3],[19,21,2.3]];for(const[A,L,z]of T){const P=x.next()<.45;k(A,L,P?"table":"brain",P?1.55+x.next()*.5:1.4+x.next()*.6,x.int(P?5:4),"staghorn");const R=5+x.int(3),I=x.range(0,Math.PI*2);for(let N=0;N<R;N++){const U=N/R*Math.PI*2+I+x.sym()*.3,G=z*(.5+x.next()*.6),q=A+Math.cos(U)*G,W=L+Math.sin(U)*G,O=x.next();O<.34?k(q,W,"staghorn",1.15+x.next()*.8,x.int(6),"staghorn"):O<.5?k(q,W,"seafan",1.3+x.next()*.65,x.int(4),"seafan"):O<.64?k(q,W,"sponge",1.15+x.next()*.6,x.int(4),"sponge"):O<.78?k(q,W,"brain",1+x.next()*.6,x.int(4),"staghorn"):O<.9?k(q,W,"table",1.05+x.next()*.5,x.int(5),"staghorn"):k(q,W,"rock",1+x.next()*.8,x.int(4))}for(let N=0;N<3;N++){const U=x.range(0,Math.PI*2),G=z*(1.05+x.next()*.5);k(A+Math.cos(U)*G,L+Math.sin(U)*G,"grass",1.1+x.next()*.7,x.int(2))}}}m&&vt(e,n,t,900,3)<.9&&[["seafan","seafan",.9],["sponge","sponge",.95],["staghorn","staghorn",1.1]].forEach(([k,T,A],L)=>{for(let z=0;z<4;z++){const P=r+(.15+.7*vt(e,n,t,950+L,10+z))*o,R=i+(.15+.7*vt(e,n,t,950+L,20+z))*o;if(Math.hypot(P,R)<7)continue;const I=ot(P,R,e);if(!(-I>40||Rs(P,R,e)>.5)){d.push({kind:k,x:P,y:I-.05,z:R,yaw:vt(e,n,t,960+L,31)*Math.PI*2,scale:A,variant:L%Math.max(1,$e[k]-1),tint:L%3,species:T});break}}});const b=(x,k)=>vt(e,n,t,500+x,k)+0,y=(x,k,T,A)=>{const L=l+(b(k,52)-.5)*o*.7,z=c+(b(k,53)-.5)*o*.7,P=ot(L,z,e),R=T[0]+(T[1]-T[0])*b(k,54),I=Math.floor(b(k,55)*3)%3;p.push({kind:x,x:L,y:Math.min(-1.6,P+R),z,scale:A,phase:b(k,56)*Math.PI*2,variant:I})},w=(x,k)=>b(x,57)<k;u==="reef"?(w(1,.52)&&y("anthias",1,[2.2,5],1),w(2,.32)&&y("tang",2,[1.4,3.4],1),w(3,.26)&&y("parrotfish",3,[1.2,3],1),w(4,.22)&&y("sardines",4,[2.5,6],1),w(5,.13)&&y("turtle",5,[1.5,3.2],1),w(6,.07)&&y("jelly",6,[2.2,4.5],1)):u==="kelp"?(w(1,.5)&&y("sardines",1,[2.4,6],1),w(2,.16)&&y("shark",2,[4,8],1),w(3,.16)&&y("turtle",3,[1.6,3.4],1),w(4,.16)&&y("anthias",4,[2,4],1),w(5,.13)&&y("jelly",5,[2.4,5],1)):u==="dropoff"?(w(1,.2)&&y("shark",1,[5,10],1),w(2,.15)&&y("manta",2,[5,9],1),w(3,.24)&&y("jelly",3,[3,7],1),w(4,.16)&&y("sardines",4,[3.5,8],1),w(5,.05)&&y("turtle",5,[2,4],1)):u==="abyss"?(w(1,.62)&&y("jelly",1,[3,9],1.5),w(2,.07)&&y("shark",2,[6,12],1.15),w(3,.06)&&y("manta",3,[6,11],1.1)):(w(1,.4)&&y("jelly",1,[3,8],1.4),w(2,.06)&&y("shark",2,[6,12],1.1));let M=null;if(vt(e,n,t,700,7)<.035){const x=l+(vt(e,n,t,701,8)-.5)*o*.55,k=c+(vt(e,n,t,702,9)-.5)*o*.55,T=ot(x,k,e);M={x,y:_(T+1.5,-760,-1.2),z:k}}return{cx:n,cz:t,biome:u,depth:v,items:d,life:p,relic:M}}const Yn=14,$t=Yn*Pt,Ge=[{key:"hero-shrine",kind:"shrine",x:26,z:-19},{key:"hero-colonnade",kind:"colonnade",x:-15,z:45}];function os(n,t,e){if(ce(e,n,t,901)>.62)return null;const s=ce(e,n,t,902),o=(n+.2+.6*ce(e,n,t,903))*$t,a=(t+.2+.6*ce(e,n,t,904))*$t,r=ot(o,a,e),i=-r;let l;return i>165?l=s<.55?"vents":s<.8?"whalefall":"shrine":i>52?(l=s<.3?"whalefall":s<.6?"colonnade":s<.82?"shrine":"vents",l==="vents"&&(l="colonnade")):l=s<.55?"colonnade":"shrine",{key:`lm:${n},${t}`,gx:n,gz:t,kind:l,x:o,y:r,z:a,seed:Math.floor(ce(e,n,t,905)*1e9),hero:!1}}function We(n,t){return{key:n.key,gx:Math.floor(n.x/$t),gz:Math.floor(n.z/$t),kind:n.kind,x:n.x,y:ot(n.x,n.z,t),z:n.z,seed:t*13+n.x*7+n.z*3,hero:!0}}const ns=(()=>{const n=new Mo(.24,0);return n.scale(1,1.65,1),n.computeBoundingSphere(),n})(),as=new Js({color:new wt(4.6,2.15,.5)});function Hn(n,t){const e=n.toTemplate("landmark"),s=no([e],[{tpl:0,x:0,y:0,z:0}]),o=new bt(s,t);return o.frustumCulled=!0,o}function Ze(n,t,e,s,o,a,r,i,l,c,u){n.blob([e,s,o],[a,r,i],2,v=>{const h=.5+.5*Math.sin(v.x*2.7+u)*Math.cos(v.z*2.3-u)+.25*Math.sin(v.y*3.6+u*2.1),d=E(l,c,Math.max(0,v.y)**1.6*.55+h*.25);return st(d,.72+.4*h)},void 0,void 0,v=>1+.14*Math.sin(v.x*2.3+u)+.1*Math.sin(v.y*3.1+u*1.7)+.08*Math.sin(v.z*4.3+u*.6))}function jn(n,t,e,s){const o=new qt(t),a=new Yt,r=new gt;let i=null;const l=[];let c=14;if(n==="colonnade"){c=15;const h=8.4,d=9,p=new Set([o.int(d),o.int(d)]);p.size<2&&p.add((o.int(d)+3)%d);const m=[],f=[],g=[];for(let y=0;y<d;y++){const w=y/d*X+.2,M=Math.cos(w)*h,x=Math.sin(w)*h,k=s(M,x),T=p.has(y),A=T?2.2:4.5+o.range(0,1.7);Ln(a,o,[M,k+.12,x],A,T,.52),f.push(M),g.push(x),m.push(k+.12+.32+A+.5)}for(let y=0;y<d;y++){const w=(y+1)%d;if(p.has(y)||p.has(w)||o.next()>.62)continue;const M=o.range(.1,.3);a.tube([f[y],m[y]+M,g[y]],[f[w],m[w]+M+o.range(-.18,.18),g[w]],.48,.46,4,E(C.stone,C.stoneAlgae,.25),E(C.stone,C.stoneAlgae,.35))}for(let y=0;y<4;y++){const w=o.range(0,X),M=o.range(3.2,10.5),x=Math.cos(w)*M,k=Math.sin(w)*M,T=s(x,k),A=o.range(0,X),L=o.range(1.1,1.8),z=x+Math.cos(A)*L,P=k+Math.sin(A)*L;a.tube([x,T+.36,k],[z,s(z,P)+.4,P],.42,.4,10,E(C.stone,C.stoneAlgae,.55),C.stoneAlgae)}const b=s(0,0);a.tube([0,b-.6,0],[0,b+.28,0],2.3,2.15,16,st(C.stone,.6),E(C.stone,C.stoneAlgae,.4)),a.tube([0,b+.28,0],[0,b+.5,0],1.7,1.62,16,E(C.stone,C.stoneAlgae,.35),C.stone),i=new j(0,b+2.1,0)}else if(n==="vents"){c=17;const h=6;for(let p=0;p<h;p++){const m=p/h*X+o.range(-.4,.4),f=p===0?.4:o.range(2,7.2),g=Math.cos(m)*f,b=Math.sin(m)*f;let y=s(g,b);const w=p===0?o.range(6.2,7.4):o.range(2.6,5.4),M=p===0?6:4,x=p===0?1.15:o.range(.6,.95);let k=g,T=b,A=y-.8;for(let P=0;P<M;P++){const R=P/M,I=(P+1)/M,N=x*(1-.66*R)*(1+.35*Math.sin(R*Math.PI)),U=x*(1-.66*I)*(1+.35*Math.sin(I*Math.PI)),G=(w+.8)/M,q=o.sym()*.34*(.3+I),W=o.sym()*.34*(.3+I),O=k+q,Q=T+W,F=P===M-1?y+w:A+G,V=E(E(C.basalt,C.ochre,.15+.3*R),C.pale,Math.pow(R,2.2)*.5),B=E(E(C.basalt,C.ochre,.15+.3*I),C.pale,Math.pow(I,2.2)*.5);a.tube([k,A,T],[O,F,Q],N,U,8,V,B),k=O,T=Q,A=F}const L=x*.34*1.6;a.tube([k,A-.35,T],[k,A+.12,T],L*1.25,L*1.05,8,E(C.pale,C.ochre,.35),C.pale),a.tube([k,A+.14,T],[k,A-.55,T],L*.82,L*.45,8,[.02,.02,.02],[.02,.02,.02],0,0,[2.8,.85,.14],[.25,.05,.01]),l.push(new j(k,A+.1,T));const z=4+o.int(5);for(let P=0;P<z;P++){const R=o.range(0,X),I=x*o.range(.9,1.9),N=g+Math.cos(R)*I,U=b+Math.sin(R)*I,G=s(N,U)-.1,q=o.range(.55,1.15),W=o.range(-.14,.14);a.tube([N,G,U],[N+W,G+q,U+o.sym()*.12],.04,.034,4,jt(196,188,168),jt(226,214,190)),a.tube([N+W,G+q,U+o.sym()*.03],[N+W*1.1,G+q+.16,U+o.sym()*.03],.05,.035,4,jt(206,42,44),jt(236,72,60),0,0,[.4,.05,.03],[.55,.06,.04])}}s(0,0);for(let p=0;p<7;p++){const m=o.range(0,X),f=o.range(2.5,9),g=Math.cos(m)*f,b=Math.sin(m)*f;Ze(a,o,g,s(g,b)+.2,b,o.range(.35,.9),o.range(.25,.6),o.range(.35,.9),C.basalt,C.ochre,o.range(0,9))}const d=l[0];i=new j(d.x+1.9,s(d.x+1.9,d.z)+1.7,d.z+.6)}else if(n==="whalefall"){c=14;for(let f=0;f<11;f++){const g=f/10,b=-5.2+g*11,y=Math.sin(g*Math.PI*1.15-.4)*1.15,w=s(b,y),M=.62-.3*g+.1*Math.sin(g*Math.PI),x=E(C.boneDark,C.bone,.35+.5*g+.15*Math.sin(f*2.3));a.blob([b,w+M*.62,y],[M*.72,M*.86,M*1.02],1,k=>st(x,.72+.36*Math.max(0,k.y)),void 0,0),a.tube([b,w+M*1.2,y],[b-.22,w+M*1.2+.6+M*.5,y+o.sym()*.1],.11,.045,5,x,C.bone)}const h=8;for(let f=0;f<h;f++){const g=f/(h-1),b=-3.9+g*7.8,y=Math.sin((b+5.2)/11*Math.PI*1.15-.4)*1.15,w=s(b,y),M=2.1+1.25*Math.sin(g*Math.PI)+o.range(-.15,.15);Fs(a,o,[b,w+.5,y],1,M,1.75+o.range(0,.35)),Fs(a,o,[b,w+.5,y],-1,M*o.range(.88,1.04),1.75+o.range(0,.35))}const d=-7,p=Math.sin((-7+5.2)/11*Math.PI*1.15-.4)*1.15,m=s(d,p);a.blob([d,m+.85,p],[1.75,.75,.72],2,f=>st(E(C.boneDark,C.bone,.55+.3*f.y),.82+.25*Math.sin(f.x*5)),void 0,0,f=>1+.1*Math.sin(f.x*3.3+f.z*2.7));for(const f of[-1,1])a.tube([d-1.3,m+.45,p+f*.5],[d+2.2,m+.28,p+f*.62],.16,.09,6,C.bone,E(C.bone,C.boneDark,.4));for(let f=0;f<3;f++){const g=-3+f*3.2+o.sym(),b=o.sym()*2.5;a.blob([g,s(g,b)+.06,b],[o.range(1.2,2.2),.12,o.range(1,1.8)],1,y=>st(jt(212,206,186),.45+.25*y.y),void 0,0)}for(let f=0;f<5;f++){const g=o.range(0,X),b=o.range(3.5,8.5),y=Math.cos(g)*b,w=Math.sin(g)*b,M=o.range(0,X),x=o.range(.6,1.3);a.tube([y,s(y,w)+.14,w],[y+Math.cos(M)*x,s(y+Math.cos(M)*x,w+Math.sin(M)*x)+.16,w+Math.sin(M)*x],.1,.04,5,C.boneDark,C.bone)}i=new j(.3,s(.3,2.3)+1.25,2.3)}else{c=13,Ze(a,o,-2.05,s(-2.05,-.1)+1.5,-.1,1.7,2.3,1.55,C.slate,jt(140,148,166),1.7),Ze(a,o,2.2,s(2.2,.2)+1.35,.2,1.6,2.05,1.45,C.slate,jt(128,136,154),4.1);const h=s(0,.4);a.blob([0,h+.15,.55],[1.45,.55,1.15],1,m=>st(C.slate,.5+.3*Math.max(0,m.y)),void 0,0);const d=[.3,1.55,2.25],p=[2.5,1.15,.22];for(let m=0;m<22;m++){const f=o.range(0,X),g=o.range(.2,1),b=[Math.cos(f)*(1-g*.5),g+.18,Math.sin(f)*(1-g*.5)+.45],y=Math.cos(f)*o.range(.05,.85),w=h+.3+o.range(0,.9),M=.65+Math.sin(f)*o.range(.05,.55),x=m%5===0;Bs(a,[y,w,M],b,o.range(.75,2.35),o.range(.08,.2),x?jt(255,196,110):C.crystal,x?p:d)}for(let m=0;m<10;m++){const f=o.range(0,X),g=o.range(2.4,4.6),b=Math.cos(f)*g,y=Math.sin(f)*g;Bs(a,[b,s(b,y)-.1,y],[o.sym()*.6,1,o.sym()*.6],o.range(.45,1.05),o.range(.07,.13),C.crystal,[.16,.85,1.25])}i=new j(0,h+1.85,1.05)}const u=Hn(a,e);r.add(u);let v=null;return i&&(v=new bt(ns,as),v.position.copy(i),r.add(v)),{group:r,relic:v,relicLocal:i,emitters:l,radius:c}}function jt(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}const Ws=[[1,1,1],[1.07,1,.93],[.93,1,1.08]],_s={anthias:{rx:3.4,ry:.7,rz:2.8,speed:.3,bank:.05},sardines:{rx:5,ry:.9,rz:4,speed:.27,bank:.08},tang:{rx:3.6,ry:.6,rz:3,speed:.24,bank:.05},parrotfish:{rx:3,ry:.5,rz:2.6,speed:.22,bank:.1}},Kn={manta:{rx:[10,15],ry:1.4,rz:[7,11],speed:.25,bank:.3,radius:15},shark:{rx:[11,17],ry:2,rz:[8,13],speed:.36,bank:.22,radius:14},turtle:{rx:[3.5,6],ry:.6,rz:[3,5.5],speed:.2,bank:.14,radius:11},jelly:{rx:[1.2,2.6],ry:1.1,rz:[1.2,2.6],speed:.22,bank:0,radius:6.5}};class Xn{scene=new $s;shared;seed;life;kit;terrainMat;kitMat;cells=new Map;landmarks=new Map;heroes=[];collected=new Set;landmarkMat;chunkRadius=3;density=1;constructor(t,e,s,o=1){this.shared=t,this.seed=e,this.chunkRadius=s,this.density=o,this.kit=Rn(e),this.life=new Vn(t),this.terrainMat=Uo(t),this.kitMat=Ss(t,1),this.landmarkMat=Ss(t,0),this.buildHeroes()}buildHeroes(){const t=(e,s,o,a,r,i,l,c,u,v,h,d)=>{const p=this.createEntity(e,this.seed+s.length*131,h,s,o,a,r,i,l,c,u,v,d,!0);p&&this.heroes.push(p)};t("manta","hero:manta",[-4,-4.9,20],8,1,6,.24,-1,1.15,1,0,.3),t("whale","hero:whale",[30,-8.5,92],30,1.1,20,.06,1,2.6,1,0,.06),t("turtle","hero:turtle",[7,-7.2,17],4.4,.6,5.4,.2,1,.4,1,0,.14),t("anthias","hero:anthias",[-3.5,-7.4,11],3,.6,2.5,.3,1,.5,1,0,.05),t("sardines","hero:sardines",[5.5,-5.4,30],4.6,.8,3.8,.26,-1,1.9,1,0,.08),t("tang","hero:tang",[9.5,-6.6,22],3.4,.5,2.8,.24,1,4,1,0,.05),t("parrotfish","hero:parrotfish",[2.2,-7.3,15],2.8,.4,2.4,.22,-1,2.2,1,0,.1),this.updateEntities(0)}createEntity(t,e,s,o,a,r,i,l,c,u,v,h,d,p){let m,f=!1;t==="sardines"||t==="anthias"||t==="tang"||t==="parrotfish"?(m=this.life.makeSchool(t,e),f=!0):t==="jelly"?m=this.life.makeJelly(s):m=this.life.makeSingle(t),m.rotation.order="YXZ",h!==1&&m.scale.setScalar(h),m.frustumCulled=t==="jelly"||f;const g=p&&t==="manta"?15:p&&t==="whale"?26:Ae.get(t)?.radius??8,b={kind:t,speciesId:t,id:o,mesh:m,anchor:new j(a[0],a[1],a[2]),rx:r,ry:i,rz:l,speed:c,dir:u,phase:v,bank:d,radius:g,ownGeo:f,hero:p};return this.scene.add(m),b}setStreaming(t,e,s){const o=e!==this.density;this.chunkRadius=t,this.density=e;const a=Math.floor(s.x/Pt),r=Math.floor(s.z/Pt);for(const[i,l]of this.cells){const c=Math.max(Math.abs(l.cx-a),Math.abs(l.cz-r));(o||c>t)&&this.dropCell(i)}}update(t,e,s=2,o=!1){const a=this.chunkRadius,r=Math.floor(t.x/Pt),i=Math.floor(t.z/Pt);for(const[p,m]of this.cells)Math.max(Math.abs(m.cx-r),Math.abs(m.cz-i))>a+1&&this.dropCell(p);const l=[];for(let p=-a;p<=a;p++)for(let m=-a;m<=a;m++){const f=r+m,g=i+p;this.cells.has(Gs(f,g))||l.push([f,g,m*m+p*p])}l.sort((p,m)=>p[2]-m[2]);const c=o?l.length:Math.min(s,l.length);for(let p=0;p<c;p++)this.buildCell(l[p][0],l[p][1]);const u=new Map;for(const p of Ge){const m=We(p,this.seed);Math.hypot(m.x-t.x,m.z-t.z)<620&&u.set(m.key,m)}const v=Math.floor(t.x/$t),h=Math.floor(t.z/$t);for(let p=-1;p<=1;p++)for(let m=-1;m<=1;m++){const f=os(v+p,h+m,this.seed);f&&Math.hypot(f.x-t.x,f.z-t.z)<580&&u.set(f.key,f)}for(const[p,m]of this.landmarks){const f=Math.hypot(m.site.x-t.x,m.site.z-t.z);!u.has(p)&&f>720&&this.dropLandmark(p)}let d=0;for(const[p,m]of u)if(!this.landmarks.has(p)){if(!o&&d>=1)break;this.buildLandmarkSite(m),d++}this.updateEntities(e)}updateEntities(t){const e=s=>{const o=s.mesh,a=s.phase+t*s.speed*s.dir;if(s.kind==="jelly"){o.position.set(s.anchor.x+Math.cos(a)*s.rx,s.anchor.y+Math.sin(t*.35+s.phase)*s.ry,s.anchor.z+Math.sin(a)*s.rz),o.rotation.y=t*.06+s.phase;return}const r=Math.cos(a),i=Math.sin(a);o.position.set(s.anchor.x+r*s.rx,s.anchor.y+Math.sin(t*.42+s.phase*1.3)*s.ry,s.anchor.z+i*s.rz);const l=-i*s.rx*s.dir,c=r*s.rz*s.dir;o.rotation.y=Math.atan2(l,c),o.rotation.x=Math.sin(t*.3+s.phase)*.06,o.rotation.z=Math.sin(a*2+s.phase)*s.bank*s.dir};for(const s of this.heroes)e(s);for(const s of this.cells.values())for(const o of s.entities)e(o);for(const s of this.cells.values()){const o=s.relic;o&&(o.mesh.position.y=o.baseY+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}for(const s of this.landmarks.values()){const o=s.relic;o&&s.build.relic&&s.build.relicLocal&&(o.mesh.position.y=s.build.relicLocal.y+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}}buildCell(t,e){const s=Gs(t,e);if(this.cells.has(s))return;const o=t*Pt+Pt/2,a=e*Pt+Pt/2,r=Math.hypot(o,a)<330?1.45:1,i=ao(t,e,this.seed,this.density*r),l=Sn(t,e,this.seed),c=new bt(l,this.terrainMat);c.matrixAutoUpdate=!1,c.updateMatrix(),this.scene.add(c);let u=null;if(i.items.length>0){const d=i.items.map(m=>{const f=this.kit.ids[m.kind],g=f[m.variant%f.length],b=m.kind==="rock"||m.kind==="rockDark";return{tpl:g,x:m.x,y:m.y,z:m.z,yaw:m.yaw,scale:m.scale,tint:Ws[m.tint]??Ws[0],swayMul:b?0:1}}),p=no(this.kit.templates,d);u=new bt(p,this.kitMat),u.matrixAutoUpdate=!1,u.updateMatrix(),this.scene.add(u)}const v=[];i.life.forEach((d,p)=>{const m=t*73856093^e*19349663^p*83492791^this.seed;let f,g,b,y,w;if(d.kind in _s){const k=_s[d.kind];f=k.rx,g=k.ry,b=k.rz,y=k.speed,w=k.bank}else{const k=Kn[d.kind];f=k.rx[0]+(k.rx[1]-k.rx[0])*((m>>>8)%100)/100,b=k.rz[0]+(k.rz[1]-k.rz[0])*((m>>>16)%100)/100,g=k.ry,y=k.speed,w=k.bank}const M=m&1?-1:1,x=this.createEntity(d.kind,m,d.variant,`cell:${s}:${p}`,[d.x,d.y,d.z],f,g,b,y,M,d.phase,d.scale,w,!1);x&&v.push(x)});let h=null;if(i.relic){const d=new bt(ns,as.clone());d.position.set(i.relic.x,i.relic.y,i.relic.z);const p=`relic:cell:${s}`;d.visible=!this.collected.has(p),this.scene.add(d),h={mesh:d,baseY:i.relic.y,x:i.relic.x,y:i.relic.y,z:i.relic.z,id:p,phase:t*1.3+e*2.1}}this.cells.set(s,{cx:t,cz:e,key:s,plan:i,terrain:c,scatter:u,entities:v,relic:h})}dropCell(t){const e=this.cells.get(t);if(e){this.scene.remove(e.terrain),e.terrain.geometry.dispose(),e.scatter&&(this.scene.remove(e.scatter),e.scatter.geometry.dispose());for(const s of e.entities)this.scene.remove(s.mesh),s.ownGeo&&s.mesh.geometry.dispose();e.relic&&(this.scene.remove(e.relic.mesh),e.relic.mesh.material.dispose()),this.cells.delete(t)}}buildLandmarkSite(t){if(this.landmarks.has(t.key))return;const e=(r,i)=>ot(t.x+r,t.z+i,this.seed)-t.y,s=jn(t.kind,t.seed,this.landmarkMat,e);s.group.position.set(t.x,t.y,t.z),this.scene.add(s.group);let o=null;if(s.relic&&s.relicLocal){const r=`relic:${t.key}`;s.relic.material=as.clone(),s.relic.visible=!this.collected.has(r),o={mesh:s.relic,baseY:s.relicLocal.y,id:r,phase:t.seed%6.28}}const a=ds.get(t.kind);this.landmarks.set(t.key,{site:t,build:s,relic:o,radius:a?.radius??20})}dropLandmark(t){const e=this.landmarks.get(t);e&&(this.scene.remove(e.build.group),e.build.group.traverse(s=>{if(s.isMesh){const o=s;o.geometry!==ns&&o.geometry.dispose()}}),this.landmarks.delete(t))}ensureLandmark(t){this.buildLandmarkSite(t)}discoverablesNear(t,e,s,o=38){const a=[],r=(i,l,c,u,v,h,d)=>{const p=Math.hypot(u-t,v-e,h-s);p<=o+d&&a.push({id:i,speciesId:l,kind:c,x:u,y:v,z:h,radius:d,dist:p})};for(const i of this.heroes)r(i.id,i.speciesId,"species",i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,i.radius);for(const i of this.cells.values()){const l=new Set;for(const c of i.plan.items){if(!c.species||l.has(c.species))continue;l.add(c.species);const u=Ae.get(c.species);u&&r(`sp:${i.key}:${c.species}`,c.species,"species",c.x,c.y+.8,c.z,u.radius)}for(const c of i.entities)r(c.id,c.speciesId,"species",c.mesh.position.x,c.mesh.position.y,c.mesh.position.z,c.radius);i.relic&&!this.collected.has(i.relic.id)&&r(i.relic.id,"relic","relic",i.relic.x,i.relic.mesh.position.y,i.relic.z,3.4)}for(const i of this.landmarks.values()){r(`lm:${i.site.key}`,i.site.kind,"landmark",i.site.x,i.site.y+2.5,i.site.z,i.radius);const l=i.relic;l&&i.build.relic&&i.build.relicLocal&&!this.collected.has(l.id)&&r(l.id,"relic","relic",i.site.x+i.build.relicLocal.x,i.site.y+l.mesh.position.y,i.site.z+i.build.relicLocal.z,3.2)}return a.sort((i,l)=>i.dist-l.dist),a}collectRelic(t){this.collected.add(t);for(const e of this.cells.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1);for(const e of this.landmarks.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1)}markCollected(t){for(const e of t)this.collected.add(e)}ventEmitters(){const t=[];for(const e of this.landmarks.values())e.site.kind==="vents"&&e.build.emitters.forEach((s,o)=>{t.push({x:e.site.x+s.x,y:e.site.y+s.y,z:e.site.z+s.z,strength:o===0?1.4:1,seed:e.site.seed+o*17})});return t}findLandmark(t,e,s){let o=null,a=1/0;const r=c=>{if(!c||c.kind!==t)return;const u=Math.hypot(c.x-e,c.z-s);u<a&&(a=u,o=c)};for(const c of Ge)r(We(c,this.seed));const i=Math.floor(e/$t),l=Math.floor(s/$t);for(let c=0;c<=6;c++)for(let u=-c;u<=c;u++)for(let v=-c;v<=c;v++)Math.max(Math.abs(v),Math.abs(u))===c&&r(os(i+v,l+u,this.seed));return o}stats(){let t=this.heroes.length,e=0;for(const s of this.cells.values())t+=s.entities.length,e+=s.plan.items.length;return{cells:this.cells.size,landmarks:this.landmarks.size,entities:t,scatterInstances:e}}}const Re=95;class $n{surface;surfaceMat;shafts;shaftsMat;plankton;planktonMat;constructor(t,e,s,o=7){this.surfaceMat=Qo(t);const a=new Zs(1500,1500,1,1);if(a.rotateX(-Math.PI/2),this.surface=new bt(a,this.surfaceMat),this.surface.frustumCulled=!1,this.surface.renderOrder=-2,s>0){const h=new qt(o*53+9),d=new ko;d.setAttribute("position",new H(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),d.setIndex([0,1,2,0,2,3]);const p=new Float32Array(s*2),m=new Float32Array(s*4);for(let f=0;f<s;f++)p[f*2]=h.range(-Re,Re),p[f*2+1]=h.range(-Re,Re),m[f*4]=h.range(2.4,5.6),m[f*4+1]=h.range(44,76),m[f*4+2]=h.range(0,1),m[f*4+3]=h.range(-.22,.22);d.setAttribute("aBase",new ks(p,2)),d.setAttribute("aParams",new ks(m,4)),d.instanceCount=s,this.shaftsMat=en(t),this.shafts=new bt(d,this.shaftsMat),this.shafts.frustumCulled=!1,this.shafts.renderOrder=3}else this.shafts=null,this.shaftsMat=null;this.planktonMat=nn(t);const r=new Qt,i=new qt(o*191+3),l=new Float32Array(e*3),c=new Float32Array(e*3),u=new Float32Array(e),v=new Float32Array(e);for(let h=0;h<e;h++){l[h*3]=i.range(-23,23),l[h*3+1]=i.range(-23,23),l[h*3+2]=i.range(-23,23);const d=i.next()<.16;if(v[h]=d?1:0,u[h]=d?i.range(.016,.04):i.range(.012,.05),d){const p=i.next()<.25;c[h*3]=p?.42:.1,c[h*3+1]=.62,c[h*3+2]=p?.9:.78}else{const p=i.range(.55,.95);c[h*3]=.72*p,c[h*3+1]=.88*p,c[h*3+2]=1*p}}r.setAttribute("position",new H(l,3)),r.setAttribute("aColor",new H(c,3)),r.setAttribute("aSize",new H(u,1)),r.setAttribute("aKind",new H(v,1)),r.boundingSphere=new to(new j,1e9),this.plankton=new eo(r,this.planktonMat),this.plankton.frustumCulled=!1,this.plankton.renderOrder=4}addTo(t){t.add(this.surface),this.shafts&&t.add(this.shafts),t.add(this.plankton)}update(t,e,s,o){if(this.surface.position.set(t.position.x,0,t.position.z),this.surface.updateMatrix(),this.shaftsMat){const a=Math.exp(-Math.max(0,e)*.042);this.shaftsMat.uniforms.uShaftAlpha.value=.62*a*(o?.6:1),this.shafts&&(this.shafts.visible=a>.02)}this.planktonMat.uniforms.uDiveOn.value=s}}class Zn{points;max;pos;col;size;alpha;kind;vx;vy;vz;life;maxLife;grow;seed;cursor=0;rng=new qt(90210);geo;attrPos;attrCol;attrSize;attrAlpha;active=0;constructor(t,e=520){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.kind=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.vz=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.seed=new Float32Array(e),this.geo=new Qt,this.attrPos=new H(this.pos,3),this.attrCol=new H(this.col,3),this.attrSize=new H(this.size,1),this.attrAlpha=new H(this.alpha,1),this.attrPos.setUsage(Ce),this.attrCol.setUsage(Ce),this.attrSize.setUsage(Ce),this.attrAlpha.setUsage(Ce),this.geo.setAttribute("position",this.attrPos),this.geo.setAttribute("aColor",this.attrCol),this.geo.setAttribute("aSize",this.attrSize),this.geo.setAttribute("aAlpha",this.attrAlpha),this.geo.setAttribute("aKind",new H(this.kind,1)),this.geo.boundingSphere=new to(new j,1e9);const s=cn(t);this.points=new eo(this.geo,s),this.points.frustumCulled=!1,this.points.renderOrder=7}spawn(t,e,s,o,a,r,i,l,c,u,v,h,d=1,p=0){const m=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[m*3]=e,this.pos[m*3+1]=s,this.pos[m*3+2]=o,this.col[m*3]=u,this.col[m*3+1]=v,this.col[m*3+2]=h,this.size[m]=l,this.alpha[m]=d,this.kind[m]=t,this.vx[m]=a,this.vy[m]=r,this.vz[m]=i,this.life[m]=c,this.maxLife[m]=c,this.grow[m]=p,this.seed[m]=this.rng.next()*100,this.active=Math.min(this.max,this.active+1)}bubble(t,e,s,o=0,a=.8,r=0,i=.2,l=5){this.spawn(0,t,e,s,o+this.rng.sym()*.15,a+this.rng.range(-.1,.25),r+this.rng.sym()*.15,i,l,.55,.82,.95,.85,.04)}bubbleBurst(t,e,s,o,a=0,r=.6,i=0,l=.7){for(let c=0;c<o;c++)this.bubble(t+this.rng.sym()*.15,e+this.rng.sym()*.12,s+this.rng.sym()*.15,a+this.rng.sym()*l,r+this.rng.range(0,.6),i+this.rng.sym()*l,this.rng.range(.1,.3),this.rng.range(2.5,5))}sparks(t,e,s,o,a=[1.4,.85,.3]){for(let r=0;r<o;r++){const[i,l,c]=this.rng.unit(),u=this.rng.range(.6,2.4);this.spawn(2,t,e,s,i*u,l*u+.5,c*u,this.rng.range(.14,.34),this.rng.range(.9,2),a[0],a[1],a[2],.95,-.04)}}smokeAcc=new Map;feedVents(t,e,s,o,a,r){for(const i of t){if(Math.hypot(i.x-e,i.y-s,i.z-o)>85)continue;let c=this.smokeAcc.get(i.seed)??0;for(c+=a*13*i.strength;c>=1;){c-=1;const u=this.rng.sym()*.22,v=this.rng.sym()*.22,h=this.rng.next()<.35,d=this.rng.range(4.5,8),p=h?.21:.05,m=h?.12:.062,f=h?.075:.082;this.spawn(1,i.x+u,i.y+.1,i.z+v,this.rng.sym()*.12+Math.sin(r*.4+i.seed)*.1,this.rng.range(1.1,2.1),this.rng.sym()*.12+Math.cos(r*.33+i.seed)*.1,this.rng.range(.62,1.12),d,p,m,f,h?.55:.46,.28),this.rng.next()<.12&&this.spawn(2,i.x+u,i.y+.2,i.z+v,this.rng.sym()*.3,this.rng.range(1,2.2),this.rng.sym()*.3,.12,1.6,2.2,.75,.2,.9,0)}this.smokeAcc.set(i.seed,c)}}update(t){if(this.active===0)return;let e=!1;for(let s=0;s<this.max;s++){if(this.life[s]<=0){this.alpha[s]!==0&&(this.alpha[s]=0);continue}e=!0,this.life[s]-=t;const o=this.kind[s],a=1-Math.max(0,this.life[s])/this.maxLife[s],r=this.seed[s];if(o===0){const i=Math.sin(this.life[s]*5.2+r)*.34;this.vx[s]*=1-1.6*t,this.vz[s]*=1-1.6*t,this.vy[s]+=(1.15-this.vy[s])*Math.min(1,t*2.2),this.pos[s*3]+=(this.vx[s]+i*.35)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(this.life[s]*4.1+r)*.2)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*12)*Math.min(1,(1-a)*6)*.8,this.pos[s*3+1]>-.05&&(this.life[s]=0)}else o===1?(this.vy[s]+=(.35- -this.vy[s])*0,this.vy[s]*=1-.22*t,this.pos[s*3]+=(this.vx[s]+Math.sin(a*5+r)*.16)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(a*4+r)*.16)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*7)*Math.pow(Math.max(0,1-a),1.3)*.55):(this.vx[s]*=1-2.2*t,this.vy[s]=this.vy[s]*(1-2*t)+.15*t,this.vz[s]*=1-2.2*t,this.pos[s*3]+=this.vx[s]*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=this.vz[s]*t,this.alpha[s]=Math.pow(Math.max(0,1-a),1.6));this.life[s]<=0&&(this.alpha[s]=0)}e||(this.active=0),this.attrPos.needsUpdate=!0,this.attrCol.needsUpdate=!0,this.attrSize.needsUpdate=!0,this.attrAlpha.needsUpdate=!0}}function Ot(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}class Qn{group=new gt;legL=new gt;legR=new gt;kneeL=new gt;kneeR=new gt;finL=new gt;finR=new gt;armL=new gt;armR=new gt;foreL=new gt;foreR=new gt;torso=new gt;handLight=new To;lensMat;computerMat;lightPos=new j;lightDir=new j(0,0,1);disposables=[];constructor(t){this.group.rotation.order="YXZ";const e=Ct(t,{color:Ot(16,24,38),rimColor:[.22,.44,.62],rimStrength:.22,specStrength:.24,specPower:30}),s=Ct(t,{color:Ot(22,86,104),rimColor:[.2,.5,.58],rimStrength:.2,specStrength:.26,specPower:30}),o=Ct(t,{color:Ot(196,140,102),rimColor:[.4,.3,.22],rimStrength:.14,specStrength:.2,specPower:24}),a=Ct(t,{color:Ot(232,172,34),rimColor:[.55,.45,.2],rimStrength:.3,specStrength:.5,specPower:44}),r=Ct(t,{color:Ot(150,158,164),rimColor:[.5,.58,.66],rimStrength:.35,specStrength:.7,specPower:60}),i=Ct(t,{color:Ot(10,12,16),rimColor:[.18,.28,.36],rimStrength:.35,specStrength:.45,specPower:38}),l=Ct(t,{color:Ot(8,26,36),rimColor:[.3,.75,.95],rimStrength:.75,specStrength:.9,specPower:90}),c=Ct(t,{color:Ot(8,30,54),rimColor:[.2,.5,.68],rimStrength:.07,specStrength:.03,specPower:90}),u=Ct(t,{color:Ot(20,62,94),rimColor:[.26,.56,.72],rimStrength:.06,specStrength:.03,specPower:90});this.lensMat=Ct(t,{color:[.05,.04,.03],emissive:[0,0,0],rimStrength:.2}),this.computerMat=Ct(t,{color:[.01,.02,.03],emissive:[.12,1.1,1.5],rimStrength:.1});const v={navy:e,navyPanel:s,skin:o,tank:a,metal:r,rubber:i,glass:l,fins:c,finsTip:u};for(const q of[...Object.values(v),this.lensMat,this.computerMat])this.disposables.push(q);const h=(q,W,O,Q=0,F=0,V=0)=>{const B=new bt(W,O);return B.position.set(Q,F,V),q.add(B),this.disposables.push(W),B};this.group.add(this.torso);const d=h(this.torso,new Et(.185,.4,6,14),v.navy,0,0,.2);d.rotation.x=Math.PI/2,d.scale.set(1.18,1,.92);const p=h(this.torso,new Et(.1,.2,5,12),v.navyPanel,0,.075,.32);p.rotation.x=Math.PI/2,p.scale.set(1.55,1,.6);const m=h(this.torso,new Et(.165,.12,5,12),v.navy,0,-.005,-.12);m.rotation.x=Math.PI/2,m.scale.set(1.16,1,.9);const f=h(this.torso,new Jt(.195,.024,6,18),v.rubber,0,-.01,-.12);f.rotation.x=Math.PI/2,f.scale.set(1.1,.92,1);const g=h(this.torso,new Jt(.205,.018,6,18),v.rubber,0,0,.26);g.rotation.x=Math.PI/2,g.scale.set(1.1,.92,1);const b=h(this.torso,new Jt(.2,.018,6,18),v.rubber,0,0,.02);b.rotation.x=Math.PI/2,b.scale.set(1.1,.92,1);const y=h(this.torso,new Et(.088,.36,6,14),v.tank,0,.185,.14);y.rotation.x=Math.PI/2;const w=h(this.torso,new Jt(.092,.012,5,14),v.metal,0,.185,.2);w.rotation.y=0;const M=h(this.torso,new Pe(.03,.036,.09,8),v.metal,0,.19,.39);M.rotation.x=Math.PI/2;const x=h(this.torso,new Et(.048,.2,5,10),v.navyPanel,.125,.16,.1);x.rotation.x=Math.PI/2,h(this.torso,new Jt(.17,.017,6,16,Math.PI*.85),v.rubber,.09,.14,.48).rotation.set(Math.PI/2,.4,Math.PI*.45);const T=new gt;T.position.set(0,.055,.68),this.torso.add(T),h(T,new Ie(.128,18,14),v.skin),h(T,new Ie(.138,18,14),v.navy,0,.022,-.022).scale.set(1,.94,.95),h(T,new we(.2,.095,.07),v.glass,0,.018,.108).geometry.translate(0,0,0),h(T,new we(.225,.04,.085),v.rubber,0,.068,.096);const z=h(T,new Jt(.132,.016,6,16),v.rubber,0,.03,-.005);z.rotation.x=Math.PI/2,z.scale.set(1.02,.92,1);const P=h(T,new Pe(.036,.03,.085,8),v.metal,0,-.07,.1);P.rotation.x=Math.PI/2,h(T,new we(.07,.04,.05),v.navyPanel,0,-.072,.15);const R=(q,W,O)=>{W.position.set(q*.235,.015,.44),this.torso.add(W);const Q=h(W,new Et(.056,.22,5,10),v.navy,0,0,.14);Q.rotation.x=Math.PI/2,W.add(O),O.position.set(0,0,.29);const F=h(O,new Et(.048,.22,5,10),v.navy,0,0,.13);F.rotation.x=Math.PI/2,h(O,new Jt(.05,.014,5,12),v.navyPanel,0,0,.235),h(O,new Ie(.054,12,10),v.skin,0,0,.285)};R(1,this.armR,this.foreR),R(-1,this.armL,this.foreL);const I=h(this.foreR,new Pe(.042,.032,.17,12),v.metal,0,-.005,.4);I.rotation.x=Math.PI/2;const N=h(this.foreR,new Pe(.055,.042,.06,12),v.rubber,0,-.005,.49);N.rotation.x=Math.PI/2;const U=h(this.foreR,new So(.05,16),this.lensMat,0,-.005,.522);U.rotation.y=0,this.foreR.add(this.handLight),this.handLight.position.set(0,-.005,.54),h(this.foreL,new we(.075,.04,.05),this.computerMat,0,.052,.2);const G=(q,W,O,Q)=>{W.position.set(q*.1,-.025,-.2),this.torso.add(W);const F=h(W,new Et(.078,.3,5,10),v.navy,0,0,-.19);F.rotation.x=Math.PI/2,W.add(O),O.position.set(0,0,-.38);const V=h(O,new Et(.06,.28,5,10),v.navy,0,0,-.17);V.rotation.x=Math.PI/2,O.add(Q),Q.position.set(0,0,-.34),h(Q,Jn(),v.fins,0,0,0);const B=h(Q,new we(.095,.012,.04),v.finsTip,0,0,-.57);B.rotation.x=0;const K=h(Q,new Et(.052,.14,4,8),v.rubber,0,0,-.03);K.rotation.x=Math.PI/2,K.scale.set(1.05,.8,1)};G(1,this.legR,this.kneeR,this.finR),G(-1,this.legL,this.kneeL,this.finL),this.armR.rotation.set(.3,.06,0),this.foreR.rotation.set(-.1,0,0),this.armL.rotation.set(.52,-.3,0),this.foreL.rotation.set(-.38,0,0)}animate(t,e,s,o){const a=s,r=Math.sin(e),i=Math.sin(e+Math.PI);this.legR.rotation.x=r*.42*a-.04,this.legL.rotation.x=i*.42*a-.04,this.kneeR.rotation.x=(.12+.3*Math.max(0,Math.sin(e-.9)))*a+.05,this.kneeL.rotation.x=(.12+.3*Math.max(0,Math.sin(e+Math.PI-.9)))*a+.05,this.finR.rotation.x=Math.sin(e-1.7)*.32*a,this.finL.rotation.x=Math.sin(e+Math.PI-1.7)*.32*a,this.torso.rotation.z=Math.sin(e*.5)*.03*a,this.armR.rotation.x=.3+Math.sin(t*.9)*.025-o*.08,this.armL.rotation.x=.52+Math.sin(t*.8+1.2)*.03-o*.06,this.armL.rotation.y=-.3+Math.sin(t*.6)*.04;const l=.85+.15*Math.sin(t*2.2);this.computerMat.uniforms.uEmissive.value.setRGB(.12*l,1.1*l,1.5*l)}sync(t,e,s,o,a){this.group.position.copy(t),this.group.rotation.set(-s,e,o),this.group.updateMatrixWorld(!0),this.handLight.getWorldPosition(this.lightPos),this.lightDir.set(0,-.075,1).normalize().applyQuaternion(this.group.quaternion);const r=.25+a*5.2;this.lensMat.uniforms.uEmissive.value.setRGB(r*1,r*.78,r*.48)}dispose(){for(const t of this.disposables)t.dispose()}}function Jn(){const e=[],s=[];for(let a=0;a<=5;a++){const r=a/5,i=-r*.56,l=.06+.055*Math.pow(r,.8),c=.012*Math.sin(r*Math.PI)-.008*r;e.push(-l,c+.012,i,0,c-.006,i,l,c+.012,i)}for(let a=0;a<5;a++){const r=a*3,i=r+3;s.push(r,i,r+1,r+1,i,i+1),s.push(r+1,i+1,r+2,r+2,i+1,i+2)}const o=new Qt;return o.setAttribute("position",new Ao(e,3)),o.setIndex(s),o.computeVertexNormals(),o}class ta{camera;pos=new j;look=new j;roll=0;fov=58;lastYaw=0;yawRate=0;trauma=0;constructor(t){this.camera=new zo(58,t,.08,420)}addTrauma(t){this.trauma=_(this.trauma+t,0,1)}snap(t,e,s,o){const a=_e(e,s);this.pos.copy(t).addScaledVector(a,-4.1),this.pos.y+=1.02,this.pos.y=Math.min(-.6,Math.max(ot(this.pos.x,this.pos.z,o)+.72,this.pos.y)),this.look.copy(t).addScaledVector(a,2.4),this.look.y+=.25,this.roll=0,this.fov=58,this.lastYaw=e,this.apply(0)}update(t,e,s,o,a,r){const i=_e(a.yaw,a.pitch),l=4.1+.8*_(a.boost,0,1),c=ea.copy(s).addScaledVector(i,-l);c.y+=1.02+.16*_(a.boost,0,1);const u=5.2;this.pos.x=dt(this.pos.x,c.x,u,t),this.pos.y=dt(this.pos.y,c.y,u,t),this.pos.z=dt(this.pos.z,c.z,u,t);const v=ot(this.pos.x,this.pos.z,r)+.72;this.pos.y<v&&(this.pos.y=dt(this.pos.y,v,14,t)),this.pos.y>-.55&&(this.pos.y=-.55);const h=sa.copy(s).addScaledVector(i,2.4);h.y+=.36,h.x+=o.x*.045,h.z+=o.z*.045,h.y=Math.max(h.y,ot(h.x,h.z,r)+.55);const d=7.5;this.look.x=dt(this.look.x,h.x,d,t),this.look.y=dt(this.look.y,h.y,d,t),this.look.z=dt(this.look.z,h.z,d,t);let p=a.yaw-this.lastYaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.lastYaw=a.yaw,this.yawRate=dt(this.yawRate,t>0?p/t:0,6,t);const m=a.reducedMotion?0:_(-a.strafe*.055-this.yawRate*.028,-.09,.09);this.roll=dt(this.roll,m,4.5,t);const f=58+15*_(a.speedNorm*.95,0,1)*.65+9*_(a.boost,0,1);this.fov=dt(this.fov,f,4,t),this.trauma=Math.max(0,this.trauma-t*1.9),this.apply(e)}apply(t){this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.roll!==0&&this.camera.rotateZ(this.roll);const e=this.trauma*this.trauma;if(e>2e-4){const s=t*34;this.camera.rotateX(Math.sin(s*1.13+1.7)*e*.045),this.camera.rotateY(Math.sin(s*.91+.4)*e*.04),this.camera.rotateZ(Math.sin(s*1.31+2.9)*e*.05)}Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const ea=new j,sa=new j;function _e(n,t){const e=Math.cos(t);return new j(Math.sin(n)*e,Math.sin(t),Math.cos(n)*e)}class oa{keys=new Set;lookDX=0;lookDY=0;scanQueued=!1;logQueued=!1;pauseQueued=!1;enabled=!0;locked=!1;touchMode=!1;touchMoveX=0;touchMoveZ=0;touchVertical=0;touchBoost=!1;dragging=!1;lastPX=0;lastPY=0;lookPointer=null;movePointer=null;stickOriginX=0;stickOriginY=0;stickEl=null;stickKnob=null;canvas;cb;detach=[];constructor(t,e){this.canvas=t,this.cb=e,this.touchMode=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.innerWidth<1200,this.bind()}setStickElements(t,e){this.stickEl=t,this.stickKnob=e}on(t,e,s,o){t.addEventListener(e,s,o),this.detach.push(()=>t.removeEventListener(e,s,o))}bind(){const t=o=>{const a=o.target;return!!a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable)};this.on(window,"keydown",o=>{if(t(o))return;const a=o.code;["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a)&&(this.enabled||a==="Space"||a==="Tab")&&o.preventDefault(),!o.repeat&&(this.cb.onFirstGesture?.(),this.keys.add(a),a==="KeyE"&&(this.scanQueued=!0),(a==="KeyL"||a==="Tab")&&(this.logQueued=!0),(a==="Escape"||a==="KeyP")&&(this.pauseQueued=!0),this.cb.onKey?.(a))}),this.on(window,"keyup",o=>{this.keys.delete(o.code)}),this.on(window,"blur",()=>{this.keys.clear(),this.touchBoost=!1,this.touchMoveX=0,this.touchMoveZ=0,this.touchVertical=0}),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"&&(this.cb.onFirstGesture?.(),!!this.enabled)){if(!this.locked&&this.canvas.requestPointerLock){const r=this.canvas.requestPointerLock();r&&typeof r.catch=="function"&&r.catch(()=>{})}this.dragging=!0,this.lastPX=a.clientX,this.lastPY=a.clientY}}),this.on(window,"pointerup",o=>{o.pointerType!=="touch"&&(this.dragging=!1)}),this.on(window,"mousemove",o=>{const a=o;this.enabled&&(this.locked?(this.lookDX+=a.movementX,this.lookDY+=a.movementY):this.dragging&&(this.lookDX+=a.clientX-this.lastPX,this.lookDY+=a.clientY-this.lastPY,this.lastPX=a.clientX,this.lastPY=a.clientY))});const e=()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)};document.addEventListener("pointerlockchange",e),this.detach.push(()=>document.removeEventListener("pointerlockchange",e)),this.on(this.canvas,"contextmenu",o=>o.preventDefault()),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"||(this.cb.onFirstGesture?.(),this.touchMode=!0,!this.enabled))return;if(a.clientX<window.innerWidth*.42&&a.clientY>window.innerHeight*.4&&this.stickEl){this.movePointer=a.pointerId;const i=this.stickEl.getBoundingClientRect();this.stickOriginX=i.left+i.width/2,this.stickOriginY=i.top+i.height/2,this.updateStick(a.clientX,a.clientY,i.width*.42)}else(this.lookPointer===null||this.lookPointer===a.pointerId)&&this.lookPointer===null&&(this.lookPointer=a.pointerId,this.lastPX=a.clientX,this.lastPY=a.clientY)}),this.on(window,"pointermove",o=>{const a=o;if(a.pointerType==="touch"){if(a.pointerId===this.movePointer&&this.stickEl){const r=this.stickEl.getBoundingClientRect();this.updateStick(a.clientX,a.clientY,r.width*.42)}else if(a.pointerId===this.lookPointer){if(!this.enabled)return;this.lookDX+=(a.clientX-this.lastPX)*1.35,this.lookDY+=(a.clientY-this.lastPY)*1.35,this.lastPX=a.clientX,this.lastPY=a.clientY}}});const s=o=>{const a=o;a.pointerType==="touch"&&(a.pointerId===this.movePointer&&(this.movePointer=null,this.touchMoveX=0,this.touchMoveZ=0,this.stickKnob&&(this.stickKnob.style.transform="translate(-50%, -50%)")),a.pointerId===this.lookPointer&&(this.lookPointer=null))};this.on(window,"pointerup",s),this.on(window,"pointercancel",s)}updateStick(t,e,s){let o=(t-this.stickOriginX)/s,a=(e-this.stickOriginY)/s;const r=Math.hypot(o,a);r>1&&(o/=r,a/=r);const i=.14,l=c=>Math.abs(c)<i?0:(c-Math.sign(c)*i)/(1-i);this.touchMoveX=l(o),this.touchMoveZ=l(-a),this.stickKnob&&(this.stickKnob.style.transform=`translate(calc(-50% + ${o*s}px), calc(-50% + ${a*s}px))`)}pressTouch(t,e){this.cb.onFirstGesture?.(),t==="scan"&&e&&(this.scanQueued=!0),t==="log"&&e&&(this.logQueued=!0),t==="pause"&&e&&(this.pauseQueued=!0),t==="boost"&&(this.touchBoost=e)}setEnabled(t){this.enabled=t,t||(this.lookDX=0,this.lookDY=0)}requestLock(){if(!this.locked&&this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}exitLock(){this.locked&&document.exitPointerLock&&document.exitPointerLock()}frame(t){const e=this.keys;let s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),o=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),a=(e.has("Space")?1:0)-(e.has("KeyC")||e.has("ControlLeft")?1:0),r=e.has("ShiftLeft")||e.has("ShiftRight"),i=this.lookDX,l=this.lookDY,c=this.scanQueued,u=this.logQueued,v=this.pauseQueued;this.lookDX=0,this.lookDY=0,this.scanQueued=!1,this.logQueued=!1,this.pauseQueued=!1,s+=this.touchMoveX,o+=this.touchMoveZ,a+=this.touchVertical,r=r||this.touchBoost;const h=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[];for(const p of h){if(!p||!p.connected)continue;const m=g=>Math.abs(p.axes[g]??0)>.16?p.axes[g]:0;i+=m(0)*620*t,l+=m(1)*420*t,s+=m(2),o+=-m(3);const f=g=>!!p.buttons[g]?.pressed;f(7)&&(r=!0),f(0)&&(a+=1),f(1)&&(a-=1),f(2)&&(c=!0),f(3)&&(u=!0),f(9)&&(v=!0);break}s=_(s,-1,1),o=_(o,-1,1),a=_(a,-1,1);const d=Math.abs(s)+Math.abs(o)+Math.abs(a)+Math.abs(i)+Math.abs(l)>.001||r||c||u||v;return{moveX:this.enabled?s:0,moveZ:this.enabled?o:0,vertical:this.enabled?a:0,boost:r&&this.enabled,lookX:this.enabled?i:0,lookY:this.enabled?l:0,scan:c&&this.enabled,log:u&&this.enabled,pause:v,anyInput:d,pointerLocked:this.locked}}dispose(){for(const t of this.detach)t();this.detach=[]}}const Qe=[[110,164.81,261.63,329.63,392],[87.31,130.81,220,329.63,349.23],[130.81,196,261.63,392,440],[98,146.83,246.94,329.63,369.99]];class na{ctx=null;master=null;sfx=null;pad=null;revIn=null;noiseBuf=null;padOsc=[];bodyGain=null;rumbleGain=null;subGain=null;shimmerGain=null;whaleTimer=20;chordTimer=0;chordIndex=0;lastKick=0;started=!1;muted=!1;paused=!1;ensure(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e;try{e=new t}catch{return}this.ctx=e,this.started=!0;const s=e.createGain();s.gain.value=this.muted?0:.85;const o=e.createDynamicsCompressor();o.threshold.value=-16,o.knee.value=18,o.ratio.value=5,o.attack.value=.01,o.release.value=.3,s.connect(o),o.connect(e.destination),this.master=s;const a=e.createConvolver();a.buffer=this.makeImpulse(e,2.6,2.6);const r=e.createGain();r.gain.value=.5,a.connect(r),r.connect(s);const i=e.createGain();i.gain.value=.55,i.connect(a),this.revIn=i;const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),c=l.getChannelData(0);let u=0;for(let T=0;T<c.length;T++){const A=Math.random()*2-1;u=(u+.02*A)/1.02,c[T]=u*3.2}this.noiseBuf=l;const v=e.createGain();v.gain.value=.9,v.connect(s);const h=(T,A,L,z)=>{const P=e.createBufferSource();P.buffer=l,P.loop=!0;const R=e.createBiquadFilter();R.type=T,R.frequency.value=A,R.Q.value=L;const I=e.createGain();return I.gain.value=z,P.connect(R),R.connect(I),I.connect(v),P.start(e.currentTime+Math.random()*.5),I};this.rumbleGain=h("lowpass",150,.6,.5),this.bodyGain=h("bandpass",420,.55,.32),this.shimmerGain=h("highpass",2600,.5,.03);const d=e.createOscillator();d.frequency.value=.08;const p=e.createGain();p.gain.value=.1,d.connect(p),p.connect(this.bodyGain.gain),d.start();const m=e.createOscillator();m.type="sine",m.frequency.value=46;const f=e.createOscillator();f.type="sine",f.frequency.value=69.3;const g=e.createGain();g.gain.value=0,m.connect(g);const b=e.createGain();b.gain.value=.25,f.connect(b),b.connect(g),g.connect(v),m.start(),f.start(),this.subGain=g;const y=e.createGain();y.gain.value=.05;const w=e.createBiquadFilter();w.type="lowpass",w.frequency.value=640,w.Q.value=.4,y.connect(w),w.connect(s),w.connect(i);const M=e.createOscillator();M.frequency.value=.06;const x=e.createGain();x.gain.value=.018,M.connect(x),x.connect(y.gain),M.start(),this.pad=y;for(let T=0;T<5;T++){const A=e.createOscillator();A.type=T<2?"sine":"triangle",A.frequency.value=Qe[0][T],A.detune.value=(T-2)*4;const L=e.createGain();L.gain.value=T<2?.5:.3,A.connect(L),L.connect(y),A.start(),this.padOsc.push(A)}const k=e.createGain();k.gain.value=.9,k.connect(s),k.connect(i),this.sfx=k,this.whaleTimer=14+Math.random()*10}makeImpulse(t,e,s){const o=Math.floor(t.sampleRate*e),a=t.createBuffer(2,o,t.sampleRate);for(let r=0;r<2;r++){const i=a.getChannelData(r);for(let l=0;l<o;l++){const c=l/o;i[l]=(Math.random()*2-1)*Math.pow(1-c,s)*(1-.5*c)}}return a}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.paused?.4:.85,this.ctx.currentTime,.08)}setPaused(t){this.paused=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:t?.42:.85,this.ctx.currentTime,.12)}update(t,e,s,o){const a=this.ctx;if(!a||!this.started)return;const r=a.currentTime,i=Math.max(0,e);if(this.bodyGain&&this.bodyGain.gain.setTargetAtTime(.34*(1-.55*Math.min(1,i/160)),r,.6),this.shimmerGain&&this.shimmerGain.gain.setTargetAtTime(.034*Math.exp(-i*.028),r,.6),this.subGain&&this.subGain.gain.setTargetAtTime(.02+.22*Math.min(1,Math.max(0,(i-30)/160)),r,.8),this.rumbleGain&&this.rumbleGain.gain.setTargetAtTime(.42+.3*Math.min(1,i/240)+.1*s,r,.5),this.pad&&this.pad.gain.setTargetAtTime(.045+.02*Math.min(1,i/120),r,1),this.chordTimer+=t,this.chordTimer>15){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%Qe.length;const l=Qe[this.chordIndex];this.padOsc.forEach((c,u)=>c.frequency.setTargetAtTime(l[u],r+.1,1.6))}o&&(this.whaleTimer-=t,this.whaleTimer<=0&&(this.whaleTimer=24+Math.random()*24,this.whaleCall()))}kick(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuf)return;const s=e.currentTime;if(s-this.lastKick<.16)return;this.lastKick=s;const o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(230,s),a.frequency.exponentialRampToValueAtTime(110,s+.25),a.Q.value=1.1;const r=e.createGain(),i=.16*t;r.gain.setValueAtTime(1e-4,s),r.gain.exponentialRampToValueAtTime(i,s+.03),r.gain.exponentialRampToValueAtTime(1e-4,s+.32),o.connect(a),a.connect(r),r.connect(this.sfx),o.start(s,Math.random()*2),o.stop(s+.4);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(64,s),l.frequency.exponentialRampToValueAtTime(38,s+.22);const c=e.createGain();c.gain.setValueAtTime(i*.9,s),c.gain.exponentialRampToValueAtTime(1e-4,s+.26),l.connect(c),c.connect(this.sfx),l.start(s),l.stop(s+.3)}bubbles(t=3){const e=this.ctx;if(!(!e||!this.sfx))for(let s=0;s<t;s++){const o=e.currentTime+s*(.045+Math.random()*.07),a=e.createOscillator();a.type="sine";const r=460+Math.random()*520;a.frequency.setValueAtTime(r,o),a.frequency.exponentialRampToValueAtTime(r*2.1,o+.07);const i=e.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(.035,o+.012),i.gain.exponentialRampToValueAtTime(1e-4,o+.1),a.connect(i),i.connect(this.sfx),a.start(o),a.stop(o+.14)}}boost(){const t=this.ctx;if(!t||!this.sfx||!this.noiseBuf)return;const e=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(220,e),o.frequency.exponentialRampToValueAtTime(1500,e+.35),o.frequency.exponentialRampToValueAtTime(240,e+1),o.Q.value=1.2;const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.32,e+.12),a.gain.exponentialRampToValueAtTime(1e-4,e+1.1),s.connect(o),o.connect(a),a.connect(this.sfx),s.start(e,Math.random()*2),s.stop(e+1.2);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(88,e),r.frequency.exponentialRampToValueAtTime(42,e+.7);const i=t.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.8),r.connect(i),i.connect(this.sfx),r.start(e),r.stop(e+.9)}ping(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(o,a,r,i,l)=>{const c=t.createOscillator();c.type="sine",c.frequency.setValueAtTime(r,o),c.frequency.exponentialRampToValueAtTime(i,o+l*.8);const u=t.createOscillator();u.type="sine",u.frequency.setValueAtTime(r*2.01,o),u.frequency.exponentialRampToValueAtTime(i*2.01,o+l*.8);const v=t.createGain();v.gain.setValueAtTime(1e-4,o),v.gain.exponentialRampToValueAtTime(a,o+.015),v.gain.exponentialRampToValueAtTime(1e-4,o+l);const h=t.createGain();h.gain.value=.28,c.connect(v),u.connect(h),h.connect(v),v.connect(this.sfx),this.revIn&&v.connect(this.revIn),c.start(o),u.start(o),c.stop(o+l+.05),u.stop(o+l+.05)};s(e,.2,1180,880,1.2),s(e+.34,.075,1180*.985,880,1)}discover(t){const e=this.ctx;if(!e||!this.sfx)return;const s=e.currentTime;({species:[659.25,987.77,1318.51],landmark:[293.66,440,587.33,739.99],relic:[440,659.25,880,1108.73]})[t].forEach((r,i)=>{const l=s+i*(t==="landmark"?.14:.085);for(let c=0;c<2;c++){const u=e.createOscillator();u.type=c===0?"sine":"triangle",u.frequency.setValueAtTime(r*(c===0?1:2.005),l);const v=e.createGain(),h=(c===0?.16:.045)*(t==="relic"?1.15:1);v.gain.setValueAtTime(1e-4,l),v.gain.exponentialRampToValueAtTime(h,l+.02),v.gain.exponentialRampToValueAtTime(1e-4,l+1.4+i*.15),u.connect(v),v.connect(this.sfx),this.revIn&&v.connect(this.revIn),u.start(l),u.stop(l+1.8+i*.15)}})}ui(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=t.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,e),s.frequency.exponentialRampToValueAtTime(520,e+.06);const o=t.createGain();o.gain.setValueAtTime(.05,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.08),s.connect(o),o.connect(this.sfx),s.start(e),s.stop(e+.1)}whaleCall(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(a,r,i,l,c)=>{const u=t.createOscillator();u.type="sine",u.frequency.setValueAtTime(r,a),u.frequency.exponentialRampToValueAtTime(i,a+l*.55),u.frequency.exponentialRampToValueAtTime(r*1.12,a+l);const v=t.createOscillator();v.frequency.value=4.6+Math.random();const h=t.createGain();h.gain.value=3.2,v.connect(h),h.connect(u.frequency);const d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=520,d.Q.value=2.5;const p=t.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.exponentialRampToValueAtTime(c,a+.55),p.gain.setValueAtTime(c,a+l*.55),p.gain.exponentialRampToValueAtTime(1e-4,a+l),u.connect(d),d.connect(p),p.connect(this.sfx),this.revIn&&p.connect(this.revIn),u.start(a),v.start(a),u.stop(a+l+.1),v.stop(a+l+.1)},o=150+Math.random()*70;s(e,o,o*1.42,2.6,.075),s(e+2.9,o*1.32,o*.86,2.2,.055)}}const re=5,Os=1.85,Me=new j(0,-6.4,-2.6),Fe=.06,is=-.055;class aa{constructor(t,e,s){this.save=t,this.world=e,this.events=s,this.pos.y=Math.max(ot(this.pos.x,this.pos.z,e.seed)+2.5,-6.4),this.scanCooldown=0}pos=Me.clone();vel=new j;yaw=Fe;pitch=is;diveYaw=Fe;divePitch=is;roll=0;boost=0;justBoosted=!1;speedNorm=0;kickPhase=0;kickAmp=.25;lightPower=0;depth=6.4;scanTime=0;scanCooldown=0;scanOrigin=new j;scanMarkerTargets=[];distance=0;bubbleTimer=0;discoverTimer=0;saveTimer=0;lastBoostHeld=!1;kickTick=0;prevYaw=Fe;yawRate=0;nearby=[];time=0;teleport(t,e,s,o,a){this.pos.set(t,e,s),this.vel.set(0,0,0),this.yaw=o,this.pitch=a,this.diveYaw=o,this.divePitch=a,this.roll=0,this.prevYaw=o,this.boost=0,this.updateLightAndDepth()}updateLightAndDepth(){this.depth=Math.max(0,-this.pos.y),this.lightPower=yt(14,44,this.depth)}update(t,e,s,o){this.time=e,this.updateLightAndDepth(),this.yaw+=s.lookX*.0022,this.pitch-=s.lookY*.0019,this.pitch=_(this.pitch,-1.12,1.12);const a=_e(this.yaw,this.pitch),r=new j(Math.cos(this.yaw),0,-Math.sin(this.yaw)),i=s.boost,l=i&&!this.lastBoostHeld;this.lastBoostHeld=i,this.boost=dt(this.boost,i?1:0,i?5.5:2,t);let c=s.moveZ;i&&c<.05&&(c=1);const u=re*(1+(Os-1)*this.boost),v=a.x*c*u+r.x*s.moveX*u*.68,h=a.y*c*u+s.vertical*u*.62,d=a.z*c*u+r.z*s.moveX*u*.68,p=Math.abs(c)+Math.abs(s.moveX)+Math.abs(s.vertical)>.01,m=p?3.2:1.15;this.vel.x=dt(this.vel.x,v,m,t),this.vel.y=dt(this.vel.y,h,p?3.4:1.6,t),this.vel.z=dt(this.vel.z,d,m,t),this.justBoosted=l,l&&(this.vel.addScaledVector(a,1.7),this.events.onBoost()),this.pos.addScaledVector(this.vel,t);const f=ot(this.pos.x,this.pos.z,this.world.seed)+.85;this.pos.y<f&&(this.pos.y=f,this.vel.y<0&&(this.vel.y=0)),this.pos.y>-.55&&(this.pos.y=-.55,this.vel.y>0&&(this.vel.y=0));const g=this.vel.length()*t;this.distance+=g,this.distance>this.save.bestDistance&&(this.save.bestDistance=this.distance),this.depth>this.save.deepest&&(this.save.deepest=this.depth),this.diveYaw,this.diveYaw=Fo(this.diveYaw,this.yaw,7.5,t),this.divePitch=dt(this.divePitch,this.pitch,7.5,t);let b=this.yaw-this.prevYaw;b>Math.PI&&(b-=Math.PI*2),b<-Math.PI&&(b+=Math.PI*2),this.prevYaw=this.yaw;const y=t>0?_(b/t,-3.5,3.5):0;this.yawRate=dt(this.yawRate,y,6,t);const w=o?0:_(-s.moveX*.3-this.yawRate*.055,-.58,.58);this.roll=dt(this.roll,w,4.5,t);const M=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.6;this.speedNorm=_(M/(re*Os),0,1);const x=4.4+5.4*_(M/re,0,2);this.kickPhase+=t*x,this.kickAmp=dt(this.kickAmp,.2+.8*_(M/re,0,1.6),3.2,t);const k=Math.floor(this.kickPhase/Math.PI);if(k!==this.kickTick&&(this.kickTick=k,this.events.onKick(.32+.68*_(M/re,0,1.4)),M>.8)){const T=k%2===0?1:-1,A=this.pos.x-a.x*1.5+r.x*T*.12,L=this.pos.y+.15,z=this.pos.z-a.z*1.5+r.z*T*.12;this.events.onBubble(A,L,z,-a.x*.35,.5,-a.z*.35,.11+Math.random()*.07)}if(this.bubbleTimer-=t,this.bubbleTimer<=0){this.bubbleTimer=.42-.2*_(M/re,0,1.4);const T=this.pos.x+a.x*.62+r.x*.08,A=this.pos.y+.26,L=this.pos.z+a.z*.62+r.z*.08;this.events.onBubble(T,A,L,this.vel.x*.12,.55,this.vel.z*.12,.12+Math.random()*.12),Math.random()<.35&&this.events.onBubble(T+.07,A+.03,L,this.vel.x*.1+.1,.6,this.vel.z*.1,.08+Math.random()*.08)}this.scanCooldown=Math.max(0,this.scanCooldown-t),this.scanTime>0?(this.scanTime=Math.max(0,this.scanTime-t),this.refreshScanMarkers()):this.scanMarkerTargets.length>0&&(this.scanMarkerTargets=[]),s.scan&&this.scanCooldown<=0&&(this.scanCooldown=3.6,this.scanTime=2.8,this.scanOrigin.copy(this.pos),this.events.onScan(this.scanOrigin.clone()),this.checkDiscoveries(!0),this.refreshScanMarkers()),this.discoverTimer-=t,this.discoverTimer<=0&&(this.discoverTimer=.22,this.checkDiscoveries(!1)),this.scanTime>0&&this.refreshScanMarkers(),this.saveTimer+=t,this.saveTimer>3.5&&(this.saveTimer=0,this.events.onAutosave())}isLogged(t){return t.kind==="relic"?this.save.relics.includes(t.id):this.save.catalog.includes(t.speciesId)}checkDiscoveries(t){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,t?40:36);this.nearby=e;for(const s of e){const o=t?Math.max(s.radius*1.8,s.radius+11):s.radius;if(s.dist>o)continue;if(s.kind==="relic"){if(this.save.relics.includes(s.id))continue;this.save.relics.push(s.id),this.world.collectRelic(s.id);const r=this.save.relics.length;this.events.onNotice("relic","Amber Relic recovered",`${r} relic${r===1?"":"s"} in your Field Log`),this.events.onDiscover("relic",s.x,s.y,s.z),this.events.onAutosave();continue}if(this.save.catalog.includes(s.speciesId))continue;const a=Lo(s.speciesId);if(a){if(this.save.catalog.push(s.speciesId),s.kind==="species"){const r=Ae.get(s.speciesId);this.events.onNotice("species",`New species · ${a.name}`,r?r.latin:"")}else this.events.onNotice("landmark",`Landmark documented · ${a.name}`,"Added to your Field Log");this.events.onDiscover(s.kind,s.x,s.y,s.z),this.events.onAutosave()}}}refreshScanMarkers(){const t=[];for(const e of this.nearby)if(!this.isLogged(e)&&!(e.dist>44)){if(e.kind==="relic")t.push({id:e.id,name:"Amber Relic",kind:"relic",x:e.x,y:e.y,z:e.z,dist:e.dist});else if(e.kind==="landmark"){const s=ds.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"landmark",x:e.x,y:e.y,z:e.z,dist:e.dist})}else{const s=Ae.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"species",x:e.x,y:e.y,z:e.z,dist:e.dist})}if(t.length>=5)break}this.scanMarkerTargets=t}forceDiscoverAll(t=5){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,120);let s=0;for(const o of e)if(!this.isLogged(o)&&(o.kind==="relic"?(this.save.relics.push(o.id),this.world.collectRelic(o.id),this.events.onDiscover("relic",o.x,o.y,o.z),s++):(this.save.catalog.push(o.speciesId),this.events.onDiscover(o.kind,o.x,o.y,o.z),s++),s>=t))break;this.events.onAutosave()}speed(){return this.vel.length()}get headingDeg(){return(this.yaw*180/Math.PI%360+360)%360}get nearbyCount(){return this.nearby.length}get timeNow(){return this.time}}const io="hadal.save.v1",ia=["show","balanced","light"];function he(){return{v:1,seed:ve,deepest:0,bestDistance:0,dives:0,catalog:[],relics:[],quality:"auto",muted:!1,visitedAt:0}}const ra=n=>n==="auto"||n==="show"||n==="balanced"||n==="light";function ca(n){const t=he();if(!n||typeof n!="object")return t;const e=n,s=(a,r,i,l)=>typeof a=="number"&&Number.isFinite(a)?Math.min(l,Math.max(i,a)):r,o=(a,r)=>Array.isArray(a)?Array.from(new Set(a.filter(i=>typeof i=="string"&&i.length<=80))).slice(0,r):[];return{v:1,seed:Math.floor(s(e.seed,t.seed,1,2**31-1)),deepest:s(e.deepest,0,0,2e3),bestDistance:s(e.bestDistance,0,0,1e9),dives:Math.floor(s(e.dives,0,0,1e7)),catalog:o(e.catalog,64),relics:o(e.relics,256),quality:ra(e.quality)?e.quality:"auto",muted:typeof e.muted=="boolean"?e.muted:!1,visitedAt:s(e.visitedAt,0,0,4e12)}}function la(n){if(!n)return he();try{const t=n.getItem(io);return t?ca(JSON.parse(t)):he()}catch{return he()}}function ro(n,t){if(!n)return!1;try{return n.setItem(io,JSON.stringify(t)),!0}catch{return!1}}const xt=new URLSearchParams(location.search),co=xt.get("shot"),ha=xt.get("bench")==="1",ua=xt.get("hud")==="1",da=xt.has("t")&&Number.isFinite(Number(xt.get("t")))?Number(xt.get("t")):null,rt=co?"shot":ha?"bench":"play";function Ft(n,t){const e=xt.get(n);if(e===null||e==="")return t;const s=Number(e);return Number.isFinite(s)?s:t}function pa(){try{const n="__hadal_probe__";return localStorage.setItem(n,"1"),localStorage.removeItem(n),localStorage}catch{return null}}const gs=pa(),tt=rt==="play"?la(gs):he();if(xt.has("seed")){const n=Ft("seed",tt.seed);tt.seed=rt==="play"?_(Math.floor(n),1,2**31-1):Math.floor(n)||1337}const at=tt.seed,Je=xt.get("tier");Je&&ia.includes(Je)&&(tt.quality=Je);function ma(){if(rt!=="play")return"show";const n=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=window.innerWidth<900;return n||t||(navigator.hardwareConcurrency??8)<=4?"balanced":"show"}let se=tt.quality==="auto"?ma():tt.quality,At=so[se],ue=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change",t=>{ue=t.matches});rt==="play"&&(tt.dives+=1,tt.visitedAt=Date.now());function ys(n,t,e,s){const o=document.getElementById("fatal");if(!o)return;o.hidden=!1,o.innerHTML="";const a=document.createElement("h2");a.textContent=n;const r=document.createElement("p");if(r.textContent=t,o.append(a,r),e&&s){const i=document.createElement("button");i.type="button",i.textContent=e,i.addEventListener("click",s),o.appendChild(i)}}const Nt=document.getElementById("scene");if(!Nt)throw ys("HADAL could not start","The canvas element is missing from the page."),new Error("Missing #scene canvas");let it;try{it=new Co({canvas:Nt,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(n){throw ys("WebGL 2 is not available","HADAL needs WebGL 2 with hardware acceleration. Use a recent Chrome, Edge, Firefox or Safari and turn graphics acceleration on.","Try again",()=>location.reload()),n}it.toneMapping=Po;it.outputColorSpace=Do;it.autoClear=!0;const ft=Wo(),ee=new yn(it,ft),$=new Xn(ft,at,At.chunkRadius,At.scatter);$.markCollected(tt.relics);const Zt=new Zn(ft,640);$.scene.add(Zt.points);const oe=new Qn(ft);$.scene.add(oe.group);let mt;function lo(){mt&&($.scene.remove(mt.surface,mt.plankton),mt.shafts&&$.scene.remove(mt.shafts),mt.surface.geometry.dispose(),mt.plankton.geometry.dispose(),mt.shafts?.geometry.dispose(),mt.surfaceMat.dispose(),mt.planktonMat.dispose(),mt.shaftsMat?.dispose()),mt=new $n(ft,Math.round(At.particles),At.shafts,at),mt.addTo($.scene)}lo();const J=new ta(window.innerWidth/Math.max(1,window.innerHeight)),ho=new Js({color:new wt(.35,1.5,1.9),wireframe:!0,transparent:!0,opacity:0,blending:us,depthWrite:!1}),Dt=new bt(new Ie(1,28,16),ho);Dt.visible=!1;Dt.frustumCulled=!1;Dt.renderOrder=6;$.scene.add(Dt);const ht=new na;ht.setMuted(tt.muted);let zt=0,kt=!1,Tt=!1,rs=!1,de=!1,Bt=1,Be=rt==="play"?0:1,ts=!1,uo=0,cs=0,et,pt,D;const lt={x:Me.x,y:Math.max(ot(Me.x,Me.z,at)+2.5,-6.4),z:Me.z,yaw:Fe,pitch:is};function ge(){rt==="play"&&(tt.visitedAt=Date.now(),ro(gs,tt))}const fa={onNotice:(n,t,e)=>et.pushNotice(n,t,e),onScan:n=>{ht.ping(),Dt.position.copy(n),J.addTrauma(.07)},onBubble:(n,t,e,s,o,a,r)=>Zt.bubble(n,t,e,s,o,a,r),onKick:n=>ht.kick(n),onBoost:()=>{ht.boost(),ht.bubbles(3),J.addTrauma(.15);const n=_e(D.yaw,D.pitch);Zt.bubbleBurst(D.pos.x+n.x*.5,D.pos.y+.1,D.pos.z+n.z*.5,14,-n.x*.9,.7,-n.z*.9,.7)},onDiscover:(n,t,e,s)=>{ht.discover(n),J.addTrauma(n==="relic"?.14:.05),Zt.sparks(t,e,s,n==="relic"?28:16,n==="landmark"?[.45,1.1,1.35]:[1.4,.85,.3]),et.refreshLog()},onAutosave:()=>ge()};D=new aa(tt,$,fa);function Ve(){rt!=="play"||kt||Tt||(kt=!0,et.setPaused(!0),pt.setEnabled(!1),pt.exitLock(),et.dismissIntro(),ht.setPaused(!0),ht.ui())}function pe(){rt==="play"&&(Tt=!1,kt=!1,et.setLogOpen(!1),et.setPaused(!1),document.activeElement?.blur?.(),pt.setEnabled(!0),ht.setPaused(!1),ht.ui(),pt.requestLock())}function Oe(n){rt!=="play"||Tt||(rs=n,n||(kt=!0,ht.setPaused(!0)),et.setPaused(!1),Tt=!0,et.setLogOpen(!0),pt.setEnabled(!1),pt.exitLock(),et.dismissIntro(),ht.ui())}function Ue(){Tt&&(Tt=!1,et.setLogOpen(!1),document.activeElement?.blur?.(),rs?(rs=!1,et.setPaused(!0),ht.ui()):pe())}function va(){const n=he();n.seed=tt.seed,n.quality=tt.quality,n.muted=tt.muted,n.dives=tt.dives,ro(gs,n),location.reload()}function po(){rt==="play"&&(D.teleport(lt.x,lt.y,lt.z,lt.yaw,lt.pitch),J.snap(D.pos,lt.yaw,lt.pitch,at),$.update(D.pos,zt,999,!0),pe())}function mo(n){if(tt.quality=n,se=n,At=so[n],$.setStreaming(At.chunkRadius,At.scatter,D.pos),rt==="play"){const t=kt&&!Tt;$.update(D.pos,zt,t?999:4,t)}lo(),Bt=1,ne(),et.setTier(n),ge(),ht.ui()}function fo(n){tt.muted=n,ht.setMuted(n),et.setMuted(n),ge()}function ne(){const n=Math.max(2,window.innerWidth),t=Math.max(2,window.innerHeight),e=Math.min(window.devicePixelRatio||1,At.dprCap)*Bt,s=Math.max(2,Math.round(n*e)),o=Math.max(2,Math.round(t*e));it.setPixelRatio(1),it.setSize(s,o,!1);const a=it.capabilities.maxSamples??0,r=Math.min(At.msaa,a);ee.setSize(s,o,{levels:At.bloomLevels,godrays:At.godrays,msaa:r}),J.setAspect(n/t),ft.uPointScale.value=_(o/1e3,.55,2.6)}window.addEventListener("resize",()=>ne());window.addEventListener("orientationchange",()=>ne());const ga={onOpenLog:()=>Oe(!1),onCloseLog:()=>Ue(),onPauseButton:()=>{kt?pe():Ve()},onResume:()=>pe(),onPauseLog:()=>Oe(!0),onSetTier:n=>mo(n),onSetMuted:n=>fo(n),onReset:()=>va(),onReturnToReef:()=>po(),onTouch:(n,t)=>pt.pressTouch(n,t)};et=new No(tt,ga);et.setTier(se);const ya={onFirstGesture:()=>{rt==="play"&&(ht.ensure(),ht.setMuted(tt.muted),et.dismissIntro())},onLockChange:n=>{if(rt==="play"){if(n){ts=!0;return}ts&&!kt&&!Tt&&de&&(uo=performance.now()+280,Ve()),ts=!1}}};pt=new oa(Nt,ya);pt.setStickElements(document.getElementById("stick"),document.getElementById("stick-knob"));document.body.classList.toggle("has-touch",pt.touchMode);et.setPrompt(pt.touchMode?"Drag to look · left thumb to swim":"Click to dive — sound on");const Us=new Ut(.5,.8),es=new j,Vs=new j;function ws(n){const t=J.camera;t.updateMatrixWorld();const e=t.position;ft.uCamPos.value.copy(e),ft.uTime.value=n;const s=D.lightPower;ft.uDivePos.value.copy(oe.lightPos),ft.uDiveDir.value.copy(oe.lightDir),s>.004?ft.uDiveColor.value.setRGB(1*s*15,.76*s*15,.48*s*15):ft.uDiveColor.value.setRGB(0,0,0),t.getWorldDirection(Vs);const o=ft.uSunDir.value,a=Vs.dot(o);es.copy(e).addScaledVector(o,600).project(t),Us.set(es.x*.5+.5,es.y*.5+.5);const r=Math.max(0,-e.y),i=yt(14,420,r),l=Math.exp(-r*.05),c=At.godrays?.5*l*yt(0,.45,a):0,u=.98+.26*i,v=.42+.08*i,h=ee.composite.material.uniforms;h.uTime.value=n,h.uTint.value.setRGB(1-.1*i,1-.02*i,1+.1*i),h.uLift.value.setRGB(0,.002+.004*i,.005+.012*i),h.uWobble.value=ue?.25:1,h.uCA.value=ue?.35:1,h.uVignette.value=.44,h.uGrain.value=.03,h.uFade.value=Be,ee.render($.scene,t,{sunUv:Us,godStrength:c,exposure:u,bloom:v,backdrop:!0})}function wa(){return{moveX:0,moveZ:.55,vertical:0,boost:!1,lookX:0,lookY:0,scan:!1,log:!1,pause:!1,anyInput:!0,pointerLocked:!1}}function qs(n,t,e){const s=zt;e&&D.update(n,s,t,ue),oe.animate(s,D.kickPhase,D.kickAmp,D.speedNorm),oe.sync(D.pos,D.diveYaw,D.divePitch,D.roll,D.lightPower);const o={yaw:D.yaw,pitch:D.pitch,strafe:t.moveX,boost:D.boost,speedNorm:D.speedNorm,reducedMotion:ue};if(J.update(e?n:0,s,D.pos,D.vel,o,at),$.update(D.pos,s,e?2:1),Zt.feedVents($.ventEmitters(),J.camera.position.x,J.camera.position.y,J.camera.position.z,n,s),Zt.update(n),mt.update(J.camera,Math.max(0,-J.camera.position.y),D.lightPower,ue),D.scanTime>0){const a=_(1-D.scanTime/2.8,0,1),r=.8+(1-Math.pow(1-a,2.2))*23;Dt.visible=!0,Dt.position.copy(D.scanOrigin),Dt.scale.setScalar(r),ho.opacity=Math.pow(1-a,1.5)*.5,Dt.rotation.y=s*.2}else Dt.visible&&(Dt.visible=!1);if(ht.update(n,D.depth,D.speedNorm,e&&(D.speedNorm>.05||D.scanTime>0)),rt==="play"){document.body.classList.toggle("has-touch",pt.touchMode);const a=ps(D.depth);et.update({depth:D.depth,heading:D.headingDeg,zoneName:a.name,zoneId:a.id,camera:J.camera,scanMarkers:D.scanMarkerTargets,scanActive:D.scanTime>0,scanProgress:_(1-D.scanTime/2.8,0,1),logOpen:Tt,paused:kt})}ws(s)}let ls=performance.now(),ss=0,Ee=0,be=0;const vo=_(Math.floor(Ft("warm",100)),5,300),xa=_(Math.floor(Ft("frames",180)),30,1500);let Ys=0,Se=[];function ba(n){if(rt!=="play")return;const t=performance.now();n.log&&(Tt?Ue():Oe(kt&&et.isPauseOpen())),n.pause&&(t<uo||(Tt?Ue():kt?pe():Ve()))}function hs(n){const t=Math.max(0,(n-ls)/1e3);ls=n;const e=Math.min(t,.05);if(rt==="bench"){if(zt+=e,qs(e,wa(),!0),Ys<vo)Ys++;else if(Se.push(t*1e3),Se.length>=xa){Ma();return}requestAnimationFrame(hs);return}const s=pt.frame(e);ba(s);const o=!kt&&!Tt;if(o?zt+=e:zt+=e*.55,Be<1&&(Be=Math.min(1,Be+e/.5)),qs(e,s,o),o&&de&&(cs++,cs>150&&(ss+=t,Ee++,Ee>=90))){const a=ss/Ee*1e3;ss=0,Ee=0,a>23&&Bt>.6?(Bt=Math.max(.6,Bt-.1),be=0,ne()):a<11.5&&Bt<1?(be++,be>=3&&(be=0,Bt=Math.min(1,Bt+.07),ne())):be=0}requestAnimationFrame(hs)}function Ma(){const n=[...Se].sort((l,c)=>l-c),t=l=>n[Math.min(n.length-1,Math.max(0,Math.floor(l*(n.length-1))))],e=Se.reduce((l,c)=>l+c,0)/Math.max(1,Se.length),s=it.getContext();let o="unknown";try{const l=s.getExtension("WEBGL_debug_renderer_info");l&&(o=String(s.getParameter(l.UNMASKED_RENDERER_WEBGL)))}catch{}const a=l=>Math.round(l*100)/100,r=it.info.render,i={tier:se,mode:"auto-swim through origin reef",frames:n.length,warmup:vo,canvas:[Nt.width,Nt.height],css:[window.innerWidth,window.innerHeight],devicePixelRatio:window.devicePixelRatio,renderScale:Bt,avgMs:a(e),p50Ms:a(t(.5)),p95Ms:a(t(.95)),p99Ms:a(t(.99)),fpsAvg:a(1e3/Math.max(e,.001)),render:{sceneCalls:ee.sceneStats.calls,sceneTriangles:ee.sceneStats.triangles,scenePoints:ee.sceneStats.points,lastPassCalls:r.calls},memory:{geometries:it.info.memory.geometries,textures:it.info.memory.textures},world:$.stats(),gpu:o,userAgent:navigator.userAgent};window.__bench=i,window.__benchDone=!0,console.log("[HADAL bench]",JSON.stringify(i))}function me(n,t){return ot(n,t,at)}function Hs(n,t=950){let e=null,s=1/0;const o=48;for(let a=-20;a<=20;a++)for(let r=-20;r<=20;r++){const i=r*o+17,l=a*o-11,c=Math.hypot(i,l);if(c>t||c<36||c>=s)continue;const u=-me(i,l);n(i,l,u,Ne(i,l,at))&&(s=c,e={x:i,z:l,depth:u,biome:Ne(i,l,at)})}return e}function go(n,t,e,s){let o=0;for(let a=0;a<8;a++){const r=a/8*Math.PI*2;for(const i of[s*.5,s])o=Math.max(o,Math.abs(ot(n+Math.cos(r)*i,t+Math.sin(r)*i,at)-e))}return o}function js(n,t,e){let s=null,o=1/0;for(let a=-t;a<=t;a++)for(let r=-t;r<=t;r++){const i=os(r,a,at);if(!i||i.kind!==n)continue;const l=go(i.x,i.z,i.y,e),c=Math.hypot(i.x,i.z)+l*320;c<o&&(o=c,s=i)}return s}function Ks(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t,l=Math.min(-2.2,Math.max(me(r,i)+2.8,n.y+e)),c=Math.atan2(n.x-r,n.z-i);return{x:r,y:l,z:i,yaw:c,pitch:s,t:o,site:n}}function Xs(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t;let l=me(r,i)+2.6;for(let h=1;h<=6;h++){const d=h/7;l=Math.max(l,me(r+(n.x-r)*d,i+(n.z-i)*d)+2.1)}const c=Math.max(Math.min(n.y+e,l+e),l),u=Math.atan2(n.x-r,n.z-i),v=_(Math.atan2(n.y+s-c,t),-.9,.9);return{x:r,y:c,z:i,yaw:u,pitch:v,t:o,site:n}}function ka(n){const t=me;if(n==="mobile"||n==="reef")return{x:.3,y:Math.max(t(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:.06,pitch:0,t:4.2};if(n==="surface")return{x:2.6,y:-1.7,z:5,yaw:.3,pitch:.22,t:3.4};if(n==="dropoff"){const e=Hs((r,i,l,c)=>c==="dropoff"&&l>12&&l<42)??{x:24,z:70},s=Math.atan2(e.x,e.z),o=e.x-Math.sin(s)*9,a=e.z-Math.cos(s)*9;return{x:o,y:Math.min(-3,Math.max(t(o,a)+3.4,-70)),z:a,yaw:s,pitch:-.07,t:5}}if(n==="kelp"){const e=Hs((r,i,l,c)=>c==="kelp"&&l>16&&l<56)??{x:120,z:-40,depth:30},s=Math.atan2(-e.x,-e.z)+.55,o=e.x,a=e.z;return{x:o,y:Math.min(-2.2,Math.max(t(o,a)+4.2,e.depth<34?-9:-30)),z:a,yaw:s,pitch:.02,t:6.2}}if(n==="deep"){let e=null,s=1/0;for(let o=-20;o<=20;o++){for(let a=-20;a<=20;a++){const r=a*64+11,i=o*64-7;if(-t(r,i)<135)continue;const c=go(r,i,t(r,i),12),u=Math.hypot(r,i)*.25+c*14;if(u>=s)continue;s=u;const v=t(r+8,i)-t(r-8,i),h=t(r,i+8)-t(r,i-8),d=Math.atan2(-v,-h)+.25;e={x:r,y:t(r,i)+4.6,z:i,yaw:d,pitch:-.07,t:4.6}}if(e&&s<260)break}if(e)return e}if(n==="vent"){const e=js("vents",9,17);if(e)return Xs(e,17,7.5,2.6,6.4)}if(n==="whalefall"){const e=js("whalefall",9,14);if(e)return Xs(e,14,5.2,1.1,4.8)}if(n==="shrine"){const e=Ge.find(o=>o.kind==="shrine"),s=We(e,at);return Ks(s,9.5,2.6,.04,4.6)}if(n==="colonnade"){const e=Ge.find(o=>o.kind==="colonnade"),s=We(e,at);return Ks(s,12,3,.02,4.2)}return{x:.3,y:Math.max(t(.3,-2.6)+2.5,-6.9),z:-2.6,yaw:.06,pitch:-.055,t:4.2}}async function Ta(n){const t=ka(n),e=Ft("x",t.x),s=Ft("z",t.z),o=xt.has("y")?Ft("y",t.y):xt.has("x")||xt.has("z")||xt.has("alt")?Math.max(me(e,s)+Ft("alt",2.9),-700):t.y,a=Ft("yaw",t.yaw),r=Ft("pitch",t.pitch),i=da??Ft("t",t.t),l=ua||n==="mobile";if(n==="mobile"&&(pt.touchMode=!0,document.body.classList.add("has-touch")),l){document.body.classList.remove("is-loading"),et.showPlaying(),et.setTier(se);const u=document.getElementById("intro");u&&(u.style.display="none")}else document.body.classList.add("shot-mode");t.site&&$.ensureLandmark(t.site),D.teleport(e,o,s,a,r),t.site&&$.ensureLandmark(t.site),$.update(D.pos,i,999,!0),oe.animate(i,2.3+i,.32,.12),oe.sync(D.pos,D.yaw,D.pitch,0,D.lightPower),J.snap(D.pos,D.yaw,D.pitch,at),J.update(.016,i,D.pos,D.vel,{yaw:D.yaw,pitch:D.pitch,strafe:0,boost:0,speedNorm:0,reducedMotion:!1},at),zt=i,ft.uTime.value=i,mt.update(J.camera,Math.max(0,-J.camera.position.y),D.lightPower,!1);const c=$.ventEmitters();if(c.length>0){const u=J.camera.position.x,v=J.camera.position.y,h=J.camera.position.z;for(let d=0;d<90;d++)Zt.feedVents(c,u,v,h,.066,i-6+d*.066),Zt.update(.066)}if(l){J.camera.updateMatrixWorld();const u=ps(D.depth);et.update({depth:D.depth,heading:D.headingDeg,zoneName:u.name,zoneId:u.id,camera:J.camera,scanMarkers:[],scanActive:!1,scanProgress:0,logOpen:!1,paused:!1})}ne();try{await it.compileAsync($.scene,J.camera)}catch{}for(let u=0;u<3;u++)zt=i+u*.016,ws(zt);de=!0,window.__ready=!0,window.__shot={name:n,x:e,y:o,z:s,yaw:a,pitch:r,t:i,tier:se,canvas:[Nt.width,Nt.height]}}function Sa(){return zt}const Aa={state:()=>{const n=ps(D.depth);return{ready:de,mode:rt,seed:at,tier:se,quality:tt.quality,renderScale:Bt,paused:kt,logOpen:Tt,pos:[D.pos.x,D.pos.y,D.pos.z],yaw:D.yaw,pitch:D.pitch,depth:D.depth,speed:D.speed(),heading:D.headingDeg,zone:n.id,scanTime:D.scanTime,scanCooldown:D.scanCooldown,scanMarkers:D.scanMarkerTargets.length,catalog:[...tt.catalog],relics:[...tt.relics],deepest:tt.deepest,distance:D.distance,bestDistance:tt.bestDistance,world:$.stats(),notices:document.getElementById("notice-stack")?.children.length??0,render:{calls:it.info.render.calls,triangles:it.info.render.triangles},canvas:[Nt.width,Nt.height]}},teleport:(n,t,e,s=0,o=0)=>{D.teleport(n,t,e,s,o),J.snap(D.pos,s,o,at),$.update(D.pos,zt,999,!0)},startPose:()=>({x:lt.x,y:lt.y,z:lt.z,yaw:lt.yaw,pitch:lt.pitch}),returnToReef:()=>po(),setTier:n=>mo(n),setMuted:n=>fo(n),pause:()=>Ve(),resume:()=>pe(),openLog:(n=!1)=>Oe(n),closeLog:()=>Ue(),findLandmark:n=>$.findLandmark(n,D.pos.x,D.pos.z),discoverNearby:(n=5)=>{D.forceDiscoverAll(n),et.refreshLog()},notice:(n,t,e)=>et.pushNotice(n,t,e),markers:()=>D.scanMarkerTargets,draw:()=>ws(zt),seabedY:(n,t)=>ot(n,t,at),biomeAt:(n,t)=>Ne(n,t,at),cellPlan:(n,t)=>ao(n,t,at),save:tt,player:D,world:$,camera:J,audio:ht,input:pt,pipeline:ee,shared:ft,renderer:it,hud:et,time:Sa};window.__HADAL__=Aa;Nt.addEventListener("webglcontextlost",n=>{n.preventDefault(),rt==="play"&&(kt=!0,pt.setEnabled(!1)),ys("The graphics context was lost","The browser reset the graphics device. Your dive is saved. Reload to return to the water.","Reload dive",()=>location.reload())});window.addEventListener("pagehide",()=>ge());document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&ge()});function za(){if(ne(),rt==="shot"){Ta(co);return}D.teleport(lt.x,lt.y,lt.z,lt.yaw,lt.pitch),J.snap(D.pos,lt.yaw,lt.pitch,at);const n=$.chunkRadius;$.chunkRadius=1,$.update(D.pos,0,0,!0),$.chunkRadius=n;const t=()=>{ls=performance.now(),requestAnimationFrame(hs)};if(rt==="bench"){document.body.classList.add("shot-mode"),$.update(D.pos,0,999,!0);const s=()=>t();it.compileAsync?it.compileAsync($.scene,J.camera).then(s,s):s();return}et.showPlaying(),document.body.classList.remove("is-loading"),ge();const e=()=>{cs=0,t();const s=()=>{de||(de=!0,window.__ready=!0)};requestAnimationFrame(()=>requestAnimationFrame(s))};it.compileAsync?it.compileAsync($.scene,J.camera).then(e,e):e()}za();
