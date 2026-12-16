import{V as J,C as yt,a as Ut,S as Wt,D as pe,N as Go,A as Ps,b as mo,O as Wo,H as Os,U as Vo,P as vo,M as zt,W as _s,L as qe,R as Us,c as Oo,B as Zt,d as X,I as Ds,e as _o,f as go,G as St,g as Uo,h as qs,i as wo,j as yo,k as Ye,l as qo,m as Dt,n as _t,T as Vt,o as Rt,p as cs,q as Yo,F as ge,r as Ho,s as Ko,t as Xo,u as jo}from"./three-DmTlWBlX.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const Be=[{id:"manta",name:"Reef Manta Ray",latin:"Mobula alfredi",radius:15,note:"Wingspan up to five metres. It circles where the reef meets open water."},{id:"turtle",name:"Green Sea Turtle",latin:"Chelonia mydas",radius:11,note:"A grazing resident of the shallows. It surfaces for air between mouthfuls of seagrass."},{id:"shark",name:"Grey Reef Shark",latin:"Carcharhinus amblyrhynchos",radius:14,note:"Patrols the drop-off. Curious, quick, and gone before most divers look twice."},{id:"whale",name:"Humpback Whale",latin:"Megaptera novaeangliae",radius:26,note:"Its song carries for miles. In the sunlit layer it passes like a slow island."},{id:"jelly",name:"Moon Jelly",latin:"Aurelia aurita",radius:6.5,note:"A drifting lamp of the twilight zone. It pulses without hurry and glows when near."},{id:"staghorn",name:"Staghorn Coral",latin:"Acropora cervicornis",radius:4.5,note:"Fast-growing branching coral. Dense thickets shelter small fish across the shelf."},{id:"seafan",name:"Gorgonian Sea Fan",latin:"Gorgonia ventalina",radius:4.5,note:"A living lattice that turns into the current to filter food from the water."},{id:"kelp",name:"Giant Kelp",latin:"Macrocystis pyrifera",radius:5,note:"Forests of kelp rise toward the light, swaying with every swell."},{id:"anthias",name:"Anthias School",latin:"Pseudanthias squamipinnis",radius:8,note:"Orange clouds of small fish that hover around coral heads and snap back when startled."},{id:"sardines",name:"Sardine School",latin:"Sardinops sagax",radius:9,note:"Hundreds move as one silver body, flashing when they turn."},{id:"tang",name:"Yellow Tang",latin:"Zebrasoma flavescens",radius:5,note:"A bright disc of yellow that grazes algae from the coral gardens."},{id:"parrotfish",name:"Parrotfish",latin:"Scarus ghobban",radius:5.5,note:"Its beak scrapes algae from coral, and the sand it leaves behind builds beaches."},{id:"barracuda",name:"Great Barracuda",latin:"Sphyraena barracuda",radius:9,note:"A silver patrol of the kelp forest and the drop-off. It hangs in the blue, then is gone in one flick."},{id:"grouper",name:"Reef Grouper",latin:"Epinephelus fuscoguttatus",radius:7,note:"A patient hunter of the coral floor. It drifts between bommies and watches divers pass."},{id:"sponge",name:"Tube Sponge",latin:"Aplysina archeri",radius:4.5,note:"Long hollow tubes filter the current. Warm water and the right light wake their colours."}],Ne=[{id:"colonnade",name:"Sunken Colonnade",radius:22,note:"A ring of columns from a harbour that drowned. Algae keeps the stone alive."},{id:"vents",name:"Thermal Vent Field",radius:22,note:"Mineral chimneys breathe warm smoke into the cold. Life here runs on chemistry, not sunlight."},{id:"whalefall",name:"Whale Fall",radius:20,note:"A whale that sank to the seabed and became a feast for a whole ecosystem."},{id:"shrine",name:"Geode Shrine",radius:20,note:"A split boulder around a crystal heart. Something amber waits inside."}],Ge=new Map(Be.map(n=>[n.id,n])),Rs=new Map(Ne.map(n=>[n.id,n]));function $o(n){const t=Ge.get(n);if(t)return{kind:"species",name:t.name,note:t.note,latin:t.latin};const e=Rs.get(n);return e?{kind:"landmark",name:e.name,note:e.note}:null}const Zo=Be.length+Ne.length,j=Math.PI*2;function q(n,t,e){return n<t?t:n>e?e:n}function Qo(n){return n<0?0:n>1?1:n}function se(n,t,e){return n+(t-n)*e}function bt(n,t,e){if(n===t)return e<n?0:1;const s=Qo((e-n)/(t-n));return s*s*(3-2*s)}function wt(n,t,e,s){return se(n,t,1-Math.exp(-e*s))}function Jo(n,t){let e=(t-n)%j;return e>Math.PI&&(e-=j),e<-Math.PI&&(e+=j),e}function tn(n,t,e,s){return n+Jo(n,t)*(1-Math.exp(-7.5*s))}function en(n){return n>=1e3?`${(n/1e3).toFixed(2)} km`:`${n.toFixed(0)} m`}function Ys(n){return n<100?n.toFixed(1):n.toFixed(0)}function sn(n){return{x:-Math.cos(n),z:Math.sin(n)}}function on(n){return(-n*180/Math.PI%360+360)%360}const et=n=>{const t=document.getElementById(n);if(!t)throw new Error(`Missing #${n}`);return t};class nn{cb;save;compassStrip;compassDeg;compassWindow;depthNum;depthZone;zoneLabel;depthTicks;depthRail;markerPool=[];scanLayer;noticeStack;intro;logPanel;pausePanel;logBody;logStats;logCount;lastZone="";lastBiome="";lastTickDepth=-999;lastHeadingTxt="";lastDepthTxt="";resetArmed=!1;resetTimer=0;introTitleTimer=0;introDismissed=!1;proj=new J;constructor(t,e){this.save=t,this.cb=e,this.compassStrip=et("compass-strip"),this.compassDeg=et("compass-deg"),this.compassWindow=document.querySelector(".compass-window"),this.depthNum=et("depth-num"),this.depthZone=et("depth-zone"),this.zoneLabel=et("zone-label"),this.depthTicks=et("depth-ticks"),this.depthRail=document.querySelector(".depth-rail"),this.scanLayer=et("scan-layer"),this.noticeStack=et("notice-stack"),this.intro=et("intro"),this.logPanel=et("log-panel"),this.pausePanel=et("pause-panel"),this.logBody=et("log-body"),this.logStats=et("log-stats"),this.logCount=et("log-count"),this.buildCompass();for(let s=0;s<5;s++){const o=document.createElement("div");o.className="marker",o.style.opacity="0";const a=document.createElement("i"),c=document.createElement("span"),i=document.createElement("b");o.append(a,c,i),this.scanLayer.appendChild(o),this.markerPool.push(o)}this.bind(),this.setTier("auto"),this.setMuted(t.muted),this.refreshLog(),this.introTitleTimer=window.setTimeout(()=>{this.introDismissed||this.intro.classList.add("is-title-gone")},4800)}bind(){et("btn-log").addEventListener("click",()=>{this.click(),this.cb.onOpenLog()}),et("btn-pause").addEventListener("click",()=>{this.click(),this.cb.onPauseButton()}),et("log-close").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),et("log-resume").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),et("pause-close").addEventListener("click",()=>{this.click(),this.cb.onResume()}),et("pause-resume").addEventListener("click",()=>{this.click(),this.cb.onResume()}),et("pause-log").addEventListener("click",()=>{this.click(),this.cb.onPauseLog()}),et("pause-return").addEventListener("click",()=>{this.click(),this.cb.onReturnToReef()}),et("reset-log").addEventListener("click",()=>{this.click(),this.resetArmed?(this.resetArmed=!1,window.clearTimeout(this.resetTimer),et("reset-log").textContent="Clear Field Log",this.cb.onReset()):(this.resetArmed=!0,et("reset-log").textContent="Press again to clear the log",window.clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,et("reset-log").textContent="Clear Field Log"},3200))}),document.querySelectorAll("[data-tier]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetTier(t.dataset.tier)})}),document.querySelectorAll("[data-sound]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetMuted(t.dataset.sound==="off")})}),document.querySelectorAll("[data-touch]").forEach(t=>{const e=t.dataset.touch,s=a=>{a.preventDefault(),t.classList.add("is-held"),this.cb.onTouch(e,!0)},o=a=>{a.preventDefault(),t.classList.remove("is-held"),this.cb.onTouch(e,!1)};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("pointerleave",o)})}click(){}buildCompass(){const t=document.createDocumentFragment(),e={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-180;s<=540;s+=15){const o=(s%360+360)%360,a=document.createElement("span");a.className="ctick";const c=o%45===0;c&&a.classList.add("is-major");let i="";c?i=e[o]??"":o%30===0&&(i=String(o)),a.textContent=i,a.style.left=`${(s+180)/15*40+20}px`,t.appendChild(a)}this.compassStrip.appendChild(t)}showPlaying(){document.body.classList.add("is-playing"),et("hud").setAttribute("aria-hidden","false")}dismissIntro(){this.introDismissed||(this.introDismissed=!0,window.clearTimeout(this.introTitleTimer),this.intro.classList.add("is-done"),document.body.classList.add("is-exploring"),window.setTimeout(()=>{this.intro.style.display="none"},1600))}setPrompt(t){const e=et("prompt-text");e&&(e.textContent=t)}pushNotice(t,e,s){for(;this.noticeStack.children.length>=3;)this.noticeStack.firstElementChild?.remove();const o=document.createElement("div");o.className="notice",o.dataset.kind=t;const a=document.createElement("span");a.className="notice-sigil",a.textContent=t==="relic"?"◆":t==="landmark"?"◇":"✦";const c=document.createElement("div");c.className="notice-copy";const i=document.createElement("span");i.className="notice-title",i.textContent=e;const l=document.createElement("span");l.className="notice-sub",l.textContent=s,c.append(i,l),o.append(a,c),this.noticeStack.appendChild(o),window.setTimeout(()=>{o.classList.add("is-out"),window.setTimeout(()=>o.remove(),700)},4600)}update(t){const e=(t.heading%360+360)%360,s=this.compassWindow.clientWidth||330,o=(e+180)/15*40+20;this.compassStrip.style.transform=`translate3d(${(-(o-s/2)).toFixed(1)}px, 0, 0)`;const a=`${String(Math.round(e)%360).padStart(3,"0")}°`;a!==this.lastHeadingTxt&&(this.lastHeadingTxt=a,this.compassDeg.textContent=a);const c=Ys(t.depth);c!==this.lastDepthTxt&&(this.lastDepthTxt=c,this.depthNum.textContent=c),t.zoneName!==this.lastZone&&(this.lastZone=t.zoneName,this.depthZone.textContent=t.zoneName.toUpperCase()),t.biomeName!==this.lastBiome&&(this.lastBiome=t.biomeName,this.zoneLabel.textContent=t.biomeName.toUpperCase()),Math.abs(t.depth-this.lastTickDepth)>.45&&(this.lastTickDepth=t.depth,this.renderDepthTicks(t.depth));const i=t.scanActive&&t.scanMarkers.length>0,l=t.scanActive?Math.min(1,t.scanProgress/.08)*Math.min(1,(1-t.scanProgress)/.18):0;for(let r=0;r<this.markerPool.length;r++){const f=this.markerPool[r],m=t.scanMarkers[r];if(!i||!m){f.style.opacity!=="0"&&(f.style.opacity="0");continue}this.proj.set(m.x,m.y,m.z).project(t.camera);const u=this.proj.z>1||this.proj.z<-1,d=(this.proj.x*.5+.5)*window.innerWidth,h=(-this.proj.y*.5+.5)*window.innerHeight;if(!(!u&&d>30&&d<window.innerWidth-90&&h>46&&h<window.innerHeight-70)){f.style.opacity="0";continue}f.dataset.kind=m.kind,f.style.left=`${d.toFixed(1)}px`,f.style.top=`${h.toFixed(1)}px`,f.style.opacity=l.toFixed(3);const g=f.children[1],w=f.children[2],x=`${m.name.toUpperCase()}`;g.textContent!==x&&(g.textContent=x);const S=`${Math.round(m.dist)}m`;w.textContent!==S&&(w.textContent=S)}}renderDepthTicks(t){const e=this.depthRail.clientHeight||190,s=Math.round(t/10)*10,o=e/64;let a="";for(let c=-3;c<=3;c++){const i=s+c*10,l=e/2+(i-t)*o;if(l<6||l>e-6)continue;const r=Math.round(i/10)%2===0;a+=`<span class="depth-tick${r?" is-ten":""}" style="top:${l.toFixed(1)}px">${i}</span>`}this.depthTicks.innerHTML=a}setLogOpen(t){this.logPanel.hidden=!t,t&&(this.refreshLog(),this.logPanel.querySelector(".panel-card")?.focus?.())}setPaused(t){this.pausePanel.hidden=!t}isPauseOpen(){return!this.pausePanel.hidden}isLogOpen(){return!this.logPanel.hidden}setTier(t){document.querySelectorAll("[data-tier]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.tier===t))})}setMuted(t){document.querySelectorAll("[data-sound]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.sound==="off"===t))})}refreshLog(){const t=this.save,e=Be.filter(p=>t.catalog.includes(p.id)).length,s=Ne.filter(p=>t.catalog.includes(p.id)).length;this.logCount.textContent=`${String(e+s).padStart(2,"0")}/${Zo}`,this.logStats.innerHTML="";const o=[["Deepest point",`${Ys(t.deepest)} m`,!1],["Furthest glide",en(t.bestDistance),!1],["Relics recovered",String(t.relics.length),t.relics.length>0]];for(const[p,g,w]of o){const x=document.createElement("div");x.className=`stat${w?" is-accent":""}`;const S=document.createElement("b");S.textContent=g;const v=document.createElement("span");v.textContent=p.toUpperCase(),x.append(S,v),this.logStats.appendChild(x)}this.logBody.innerHTML="";const a=(p,g)=>{const w=document.createElement("div");w.className="log-section";const x=document.createElement("h3");x.textContent=p;const S=document.createElement("span");S.textContent=g,x.appendChild(S);const v=document.createElement("div");return v.className="log-grid",w.append(x,v),this.logBody.appendChild(w),v},c=a("Species",`${e} / ${Be.length} logged`);for(const p of Be){const g=t.catalog.includes(p.id),w=document.createElement("div");w.className=`log-entry${g?"":" is-locked"}`;const x=document.createElement("span");x.className="log-entry-dot";const S=document.createElement("div");S.className="log-entry-copy";const v=document.createElement("span");if(v.className="log-entry-name",v.textContent=g?p.name:"· · ·",S.appendChild(v),g){const y=document.createElement("span");y.className="log-entry-latin",y.textContent=p.latin;const A=document.createElement("span");A.className="log-entry-note",A.textContent=p.note,S.append(y,A)}else{const y=document.createElement("span");y.className="log-entry-note",y.textContent="Not yet seen. Swim close or pulse scan nearby life.",S.appendChild(y)}w.append(x,S),c.appendChild(w)}const i=a("Landmarks",`${s} / ${Ne.length} documented`);for(const p of Ne){const g=t.catalog.includes(p.id),w=document.createElement("div");w.className=`log-entry${g?"":" is-locked"}`;const x=document.createElement("span");x.className="log-entry-dot";const S=document.createElement("div");S.className="log-entry-copy";const v=document.createElement("span");v.className="log-entry-name",v.textContent=g?p.name:"· · ·";const y=document.createElement("span");y.className="log-entry-note",y.textContent=g?p.note:"A structure waits somewhere in the deep. Pulse scan wide and follow the amber light.",S.append(v,y),w.append(x,S),i.appendChild(w)}const l=a("Amber relics",`${t.relics.length} recovered`),r=document.createElement("div");r.className="log-entry";const f=document.createElement("span");f.className="log-entry-dot";const m=document.createElement("div");m.className="log-entry-copy";const u=document.createElement("span");u.className="log-entry-name",u.textContent=t.relics.length>0?`${t.relics.length} relic${t.relics.length===1?"":"s"} in your hold`:"None recovered yet";const d=document.createElement("span");d.className="log-entry-note",d.textContent="Amber relics float in shrine hearts, among ruins and beside the fall. Swim through their glow to collect them.",m.append(u,d),r.append(f,m),l.appendChild(r);const h=et("log-note");h&&(h.textContent=`Seed ${t.seed} · saved in this browser · ${t.dives} dive${t.dives===1?"":"s"}`)}showFatal(t,e,s,o){const a=et("fatal");a.hidden=!1,a.innerHTML="";const c=document.createElement("h2");c.textContent=t;const i=document.createElement("p");if(i.textContent=e,a.append(c,i),s&&o){const l=document.createElement("button");l.type="button",l.textContent=s,l.addEventListener("click",o),a.appendChild(l)}}dispose(){window.clearTimeout(this.introTitleTimer),window.clearTimeout(this.resetTimer)}}const an=new J(.3,.86,.42).normalize();function rn(){return{uTime:{value:0},uCamPos:{value:new J},uSunDir:{value:an.clone()},uSunColor:{value:new yt(1,.8,.56).multiplyScalar(3.6)},uWaterDeep:{value:new yt(6e-4,.0022,.0062)},uWaterShallow:{value:new yt(.01,.088,.15)},uAbsorb:{value:new J(.028,.011,.0052)},uFogDensity:{value:.014},uDivePos:{value:new J},uDiveDir:{value:new J(0,0,1)},uDiveColor:{value:new yt(0,0,0)},uDiveCone:{value:new Ut(.7,.9)},uDiveRange:{value:44},uPointScale:{value:1},uBiomeShallow:{value:new yt(1,1,1)},uBiomeDeep:{value:new yt(1,1,1)},uBiomeAmbient:{value:new yt(1,1,1)},uBiomeLift:{value:new yt(0,0,0)},uBiomeFog:{value:1}}}const ae=`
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
uniform vec3 uBiomeShallow;
uniform vec3 uBiomeDeep;
uniform vec3 uBiomeAmbient;
uniform vec3 uBiomeLift;
uniform float uBiomeFog;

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
  vec3 wDeep = uWaterDeep * uBiomeDeep;
  vec3 wShallow = uWaterShallow * uBiomeShallow;
  vec3 c = wDeep * (0.55 + 0.75 * up) + wShallow * st * upK;
  // Faint cold scatter in the deep keeps distant relief readable as silhouettes.
  c += vec3(0.003, 0.008, 0.018) * uBiomeDeep * smoothstep(60.0, 260.0, max(0.0, -y));
  // Biome haze and glow: green-gold murk in kelp, violet indigo in the abyss,
  // ember-warm smoke around vent fields.
  c += uBiomeLift * (0.35 + 0.65 * up);
  float s = pow(sat(dot(normalize(dir), normalize(uSunDir))), 6.0);
  c += uSunColor * wShallow * st * s * 0.6;
  return c * depthK;
}

// Blue-green ambience: brighter from above, darker from below, fades with depth.
// Below the sunlit zone a faint cold scatter term keeps shapes legible.
vec3 waterAmbient(vec3 N, vec3 sunT) {
  vec3 wDeep = uWaterDeep * uBiomeDeep;
  vec3 wShallow = uWaterShallow * uBiomeShallow;
  vec3 top = wShallow * sunT * 1.9 + wDeep * 5.5 + vec3(0.003, 0.010, 0.018) * uBiomeDeep * sunT;
  vec3 bot = wDeep * 3.2 + top * 0.24 + vec3(0.001, 0.003, 0.006) * uBiomeDeep;
  float deepF = smoothstep(0.36, 0.05, sunT.g);
  float up = N.y * 0.5 + 0.5;
  vec3 c = mix(bot, top, up) + vec3(0.05, 0.108, 0.192) * uBiomeAmbient * deepF * (0.3 + 0.7 * up);
  return c * uBiomeAmbient * 0.5 + uBiomeLift * (0.25 + 0.5 * up);
}

float fogDensityAt(float y) {
  // Murk peaks through the drop-off and clears a little in the still, cold
  // abyss so the deep zone stays readable to a distance.
  float d = max(0.0, -y);
  return uFogDensity * uBiomeFog * (1.0 + 0.45 * smoothstep(10.0, 90.0, d) - 0.38 * smoothstep(120.0, 420.0, d));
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

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Animated caustic light net: distance to the nearest edge of a gently
// wobbling Voronoi lattice, two octaves (broad cells + fine filaments). It
// brightens upward-facing surfaces under shallow sunlit water.
float causticWeb(vec2 p, float t) {
  float acc = 0.0;
  float amp = 0.62;
  float sc = 1.0;
  for (int o = 0; o < 2; o++) {
    vec2 q = p * sc + vec2(7.3, 2.1) * float(o);
    vec2 ip = floor(q);
    vec2 fp = fract(q);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 h = hash22(ip + g);
        vec2 pt = g + 0.5 + 0.40 * sin(t * (1.0 - 0.3 * float(o)) + 6.2831853 * h);
        vec2 r = pt - fp;
        float d = dot(r, r);
        if (d < d1) { d2 = d1; d1 = d; }
        else if (d < d2) { d2 = d; }
      }
    }
    float edge = sqrt(d2) - sqrt(d1);
    float line = 1.0 - smoothstep(0.0, 0.21, edge);
    acc += line * line * amp;
    amp *= 0.55;
    sc *= 1.9;
  }
  return acc;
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
`,cn=`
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
`,ln=`
${ae}
uniform float uCausticStrength;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vBiome;
varying float vAO;

// Warped low-frequency field behind the vent fissure contours.
float ventField(vec2 p) {
  vec2 w = vec2(fbm3(p * 0.05 + vec2(1.7, 5.2)), fbm3(p * 0.05 + vec2(8.3, 2.4))) - 0.5;
  return fbm3(p * 0.17 + w * 2.6 + vec2(3.0, 8.0));
}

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
  vec3 sandShallow = vec3(0.262, 0.212, 0.140);
  vec3 sandMid = vec3(0.190, 0.180, 0.150);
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

  // ---- Biome identity (wReef, wKelp, wDrop, wAbyss, wVent sum to 1) ----
  vec4 bw4 = clamp(1.0 - abs(vec4(vBiome) - vec4(0.0, 1.0, 2.0, 3.0)), 0.0, 1.0);
  float wVent = clamp(1.0 - abs(vBiome - 4.0), 0.0, 1.0);
  float wReef = bw4.x;
  float wKelp = bw4.y;
  float wDrop = bw4.z;
  float wAbyss = bw4.w;

  // Sediment: pale warm reef sand, olive kelp silt with pebbles, cool drop-off
  // gravel, rippled pale abyssal ooze with manganese nodules, basalt ash with
  // rust and sulphur staining in the vent fields.
  float pebble = smoothstep(0.60, 0.80, vnoise(xz * 4.3 + 7.0));
  float rubble = smoothstep(0.55, 0.82, vnoise(xz * 1.7 + 2.0));
  float nodules = smoothstep(0.68, 0.86, vnoise(xz * 2.9 + vec2(5.0, 1.0)));
  vec3 sandReef = sand * vec3(1.10, 0.94, 0.72);
  sandReef = mix(sandReef, vec3(0.32, 0.22, 0.20) * (0.7 + 0.5 * n2), rubble * 0.42);
  vec3 sandKelp = sand * vec3(0.62, 0.66, 0.42);
  sandKelp = mix(sandKelp, vec3(0.085, 0.105, 0.062), pebble * 0.55);
  vec3 sandDrop = sand * vec3(0.66, 0.72, 0.82);
  sandDrop = mix(sandDrop, vec3(0.16, 0.18, 0.21), pebble * 0.35);
  vec3 sandAbyss = mix(vec3(0.19, 0.20, 0.235), vec3(0.29, 0.30, 0.34), n2);
  sandAbyss *= 0.80 + 0.42 * (ripple * 0.5 + 0.5) * ripAmp;
  sandAbyss = mix(sandAbyss, vec3(0.055, 0.058, 0.07), nodules * 0.55);
  vec3 sandVent = vec3(0.068, 0.062, 0.064) * (0.65 + 0.7 * n2);
  float sulfur = smoothstep(0.62, 0.86, fbm3(xz * 0.33 + vec2(7.0, 2.0)));
  sandVent = mix(sandVent, vec3(0.26, 0.14, 0.045), sulfur * 0.35);
  vec3 sandB = sandReef * wReef + sandKelp * wKelp + sandDrop * wDrop + sandAbyss * wAbyss + sandVent * wVent;

  // Rock: coral rock on the reef, algae-stained in kelp, blue slate on the
  // drop-off, dark basalt in the abyss, rust-crusted basalt at the vents.
  vec3 rockKelp = mix(rock, rock * vec3(0.62, 0.80, 0.55), 0.55) * 0.88;
  vec3 rockDrop = rock * vec3(0.72, 0.82, 0.98);
  vec3 rockAbyss = rock * vec3(0.56, 0.58, 0.68);
  vec3 rockVent = mix(crust, rock * 0.72, smoothstep(0.2, 0.45, slope)) * 0.9;
  vec3 rockB = rock * wReef + rockKelp * wKelp + rockDrop * wDrop + rockAbyss * wAbyss + rockVent * wVent;

  // Rock exposure shifts per biome: more outcrop in kelp and on the wall,
  // open rippled silt in the abyss, low basalt ash across vent fields.
  float rockBias = 0.055 * wKelp + 0.035 * wDrop - 0.02 * wAbyss - 0.03 * wVent;
  float rockMask = smoothstep(0.085, 0.30, slope + (n2 - 0.5) * 0.14 + rockBias);
  vec3 albedo = mix(sandB, rockB, rockMask);

  // Biogenic rubble flecks on reef sand (shell and coralline chips).
  float fleck = step(0.86, vnoise(xz * 5.2 + 2.0)) * (1.0 - rockMask) * wReef;
  albedo = mix(albedo, albedo * vec3(0.78, 0.70, 0.66), fleck * 0.35);

  // Relief normals: faceted rock noise + strata ledges + light sand grain.
  float mCx = fbm3((rp + vec2(0.16, 0.0)) * 0.42);
  float mCz = fbm3((rp + vec2(0.0, 0.16)) * 0.42);
  vec2 mGrad = vec2(mCx - rN1, mCz - rN1);
  float fC = vnoise(xz * 7.3 + 3.0);
  vec2 fGrad = vec2(vnoise(xz * 7.3 + vec2(0.05, 3.0)) - fC, vnoise(xz * 7.3 + vec2(3.0, 0.05)) - fC);
  float steep = smoothstep(0.30, 0.68, slope);
  vec3 bump = vec3(mGrad.x, 0.0, mGrad.y) * (0.5 + rockMask * 1.6) * (1.0 - 0.8 * steep)
            + vec3(fGrad.x, 0.0, fGrad.y) * (0.28 + rockMask * 1.1) * flatness;
  bump.y += (cos(vWorld.y * 0.95 + rN1 * 10.0) * 0.35 + cos(vWorld.y * 2.6 + rN2 * 6.0) * 0.18) * rockMask * (0.25 + 0.75 * steep);
  N = normalize(N + bump);

  // Sun + caustics.
  vec3 sunT = sunTransmit(vWorld.y);
  float ndl = dot(N, uSunDir);
  float wrap = sat(ndl * 0.5 + 0.5);
  float cf = exp(-depth * 0.023) * smoothstep(0.1, 0.85, N.y) * uCausticStrength;
  float camD = length(vWorld - uCamPos);
  // Two caustic layers: fine grain sparkle right at the lens, plus a broad
  // moving light net (causticWeb) on sunlit sand and rock in the shallow
  // biomes. The old sharp ring web stays out of the sediment.
  // Sparkle only close and when facing the sand: at grazing angles or past a
  // few metres its footprint exceeds the noise cells and would smear.
  float nearF = (1.0 - smoothstep(1.5, 8.0, camD)) * smoothstep(0.25, 0.65, dot(N, V));
  float slow = fbm3(xz * 0.055 + vec2(4.0, 9.0));
  float gs = 38.0 / (1.0 + camD * 0.22);
  float glint = vnoise(xz * gs + vec2(uTime * 0.5, -uTime * 0.35)) * 0.55
              + vnoise(xz * gs * 2.1 - vec2(uTime * 0.6, uTime * 0.3)) * 0.45;
  float causticMul = 1.0 + (0.26 * (slow - 0.5) * (1.0 - 0.5 * nearF) + 0.85 * glint * glint * nearF) * (0.35 + 0.65 * grain) * 0.9 * cf;
  float netVis = (wReef + 0.80 * wKelp + 0.50 * wDrop) * exp(-depth * 0.020) * (1.0 - smoothstep(16.0, 46.0, camD));
  float net = 0.0;
  if (netVis > 0.001) {
    net = causticWeb(xz * 0.44 + vec2(N.x, N.z) * 0.5, uTime * 0.62) * netVis * smoothstep(0.12, 0.7, N.y);
  }
  vec3 sun = uSunColor * sunT * (max(ndl, 0.0) * 0.44 + wrap * 0.055) * causticMul;
  sun += uSunColor * sunT * net * (0.42 + 0.28 * n1) * 1.05;

  // Ambient with baked AO.
  vec3 amb = waterAmbient(N, sunT) * vAO;
  vec3 col = albedo * (sun + amb);

  // Wet sheen: soft wide gloss instead of tight glints. A tight pow(110)
  // highlight on the bumped sand normal traced thin pale worm/ring contours
  // wherever the normal crossed the half-vector (the "caustic rings" seen in
  // close-ups and on the drop-off slope); a wide, dim lobe reads as damp
  // satin sand and leaves the grain visible.
  vec3 H = normalize(normalize(uSunDir) + V);
  float nh = max(dot(N, H), 0.0);
  float wet = (1.0 - rockMask) * ripAmp;
  col += uSunColor * sunT * (pow(nh, 40.0) * 0.014 * (0.3 + wet) + pow(nh, 16.0) * 0.02 * wet);

  // Vent ground: thin molten cracks between basalt plates in a few glowing
  // patches, pulsing slowly. Low-frequency domain-warped contours give long
  // sparse seams with short branches; the rest of the ground stays bare rock.
  // Crack width is a distance in metres from the seam (|f| / |grad f|), not a
  // band of field values, so a seam keeps the same thin physical width at
  // every distance and does not blow up into broad swirls where the warp
  // flattens the contour (near the camera under the dive lamp). A slow noise
  // gate breaks the contours into separate stretches, the width never drops
  // below about one pixel (so distant seams stay solid lines, not dots), and
  // past ~45 m the fissures fade into the dark hills.
  if (wVent > 0.002) {
    vec2 fWarp = vec2(fbm3(xz * 0.05 + vec2(1.7, 5.2)), fbm3(xz * 0.05 + vec2(8.3, 2.4))) - 0.5;
    vec2 fXZ = xz * 0.17 + fWarp * 2.6;
    float fN = fbm3(fXZ + vec2(3.0, 8.0));
    float ventPatch = smoothstep(0.48, 0.68, fbm3(xz * 0.05 + vec2(9.0, 4.0)));
    float plate = (1.0 - 0.75 * rockMask) * ventPatch;
    float fE = 0.12;
    vec2 fGrad = vec2(ventField(xz + vec2(fE, 0.0)), ventField(xz + vec2(0.0, fE))) - fN;
    float fSpeed = max(length(fGrad) / fE, 0.012);
    float dM = abs(fN - 0.5) / fSpeed;
    float px = camD * 0.0013;
    float wC = max(0.048, px * 1.15);
    float wH = max(0.16, px * 3.4);
    float seamOn = smoothstep(0.30, 0.52, fbm3(xz * 0.085 + vec2(4.0, 7.0)));
    float core = (1.0 - smoothstep(wC * 0.25, wC, dM)) * seamOn;
    float halo = (1.0 - smoothstep(wC * 0.5, wH, dM)) * seamOn;
    float fN2 = fbm3(fXZ * 2.3 + vec2(11.0, 4.0) + fWarp * 2.0);
    float dB = abs(fN2 - 0.5) / (fSpeed * 2.3);
    float branch = (1.0 - smoothstep(wC * 0.15, wC * 0.6, dB)) * (1.0 - smoothstep(0.06, 0.6, dM)) * smoothstep(0.48, 0.7, fbm3(xz * 0.23 + vec2(2.0, 6.0))) * seamOn;
    float fissPulse = 0.66 + 0.34 * sin(uTime * 0.9 + xz.x * 0.35 + xz.y * 0.22);
    float ventVis = wVent * (0.35 + 0.65 * exp(-depth * 0.0035)) * (1.0 - smoothstep(42.0, 85.0, camD));
    col += vec3(0.95, 0.30, 0.07) * halo * 0.16 * plate * ventVis;
    col += vec3(0.85, 0.16, 0.025) * halo * halo * 0.16 * plate * ventVis;
    col += vec3(1.0, 0.30, 0.05) * (core + branch * 0.7) * plate * fissPulse * ventVis * 1.5;
    col += vec3(1.0, 0.72, 0.28) * core * core * plate * ventVis * 1.0;
  }
  // Abyssal ooze: sparse bioluminescent specks.
  float speck = step(0.955, vnoise(xz * 5.5 + 3.0)) * (1.0 - rockMask) * wAbyss;
  col += vec3(0.12, 0.78, 0.95) * speck * (0.45 + 0.55 * sin(uTime * 1.6 + xz.x * 2.1 + xz.y * 1.4)) * 0.7 * exp(-depth * 0.0015);

  // Dive light.
  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 44.0, ds);
  col += albedo * dl * 1.85 + ds * 0.62;

  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function hn(n){return new Wt({uniforms:{...n,uCausticStrength:{value:1}},vertexShader:cn,fragmentShader:ln})}const un=`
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
`,dn=`
${ae}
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
  base = mix(vec3(dot(base, vec3(0.30, 0.59, 0.11))), base, 1.08);
  base = mix(base, base * vec3(0.68, 0.86, 0.70), smoothstep(0.55, 0.92, d2) * 0.30);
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
  float kitD = length(vWorld - uCamPos);
  float kitNetVis = exp(-depth * 0.026) * (1.0 - smoothstep(14.0, 42.0, kitD));
  float net = 0.0;
  if (kitNetVis > 0.01) {
    net = causticWeb(vWorld.xz * 0.44 + vec2(vWorld.y * 0.25, 0.0), uTime * 0.62) * kitNetVis * smoothstep(0.05, 0.65, Nw.y);
  }
  float causticMul = 1.0 + cz * 0.8 * cf + net * 0.85;
  vec3 sun = uSunColor * sunT * (diff * 0.42 + wrap * 0.06) * causticMul;
  vec3 amb = waterAmbient(Nw, sunT) * 1.05;
  vec3 col = base * (sun + amb);
  // Translucent subsurface glow on lit edges.
  col += vColor * uSunColor * sunT * wrap * 0.045;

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
`;function Hs(n,t=1){return new Wt({uniforms:{...n,uSwayStrength:{value:t}},vertexShader:un,fragmentShader:dn,side:pe})}const pn=`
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
`,fn=`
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
`;function Ks(n,t){return new Wt({uniforms:{...n,uSwimSpeed:{value:t.swimSpeed},uSwayAmp:{value:t.swayAmp},uFinAmp:{value:t.finAmp},uRimColor:{value:new yt(...t.rimColor)},uEmissiveColor:{value:new yt(...t.emissive??[0,0,0])},uSpecStrength:{value:t.specStrength??.75},uSpecPower:{value:t.specPower??38},uEmitPulse:{value:t.emitPulse??1}},vertexShader:pn,fragmentShader:fn,side:pe})}const mn=`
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
`,vn=`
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
`;function gn(n){return new Wt({uniforms:{...n,uSwimSpeed:{value:1.6}},vertexShader:mn,fragmentShader:vn,transparent:!0,depthWrite:!1,side:pe})}const wn=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,yn=`
${ae}
varying vec3 vWorld;

vec2 waveGrad(vec2 p, float t, float hf) {
  vec2 g = vec2(0.0);
  // Ten directions with slower amplitude falloff and close wavelengths: a few
  // low-frequency waves interfere into long parallel streaks on the ceiling,
  // many irregular waves break the surface into organic drifting patches.
  vec2 d1 = vec2(0.92, 0.39);
  vec2 d2 = vec2(-0.20, 0.98);
  vec2 d3 = vec2(-0.97, 0.24);
  vec2 d4 = vec2(0.35, -0.94);
  vec2 d5 = vec2(0.70, 0.71);
  vec2 d6 = vec2(-0.63, -0.78);
  vec2 d7 = vec2(-0.76, 0.65);
  vec2 d8 = vec2(0.46, 0.89);
  vec2 d9 = vec2(-0.38, -0.92);
  vec2 d10 = vec2(0.99, -0.14);
  float h2 = hf * hf;
  g += d1 * 0.050 * cos(dot(p, d1) * 0.72 + t * 1.15 + 0.4);
  g += d2 * 0.042 * cos(dot(p, d2) * 0.95 + t * 1.40 + 1.9);
  g += d3 * 0.046 * cos(dot(p, d3) * 1.22 + t * 1.75 + 3.1) * (0.35 + 0.65 * hf);
  g += d4 * 0.040 * cos(dot(p, d4) * 1.58 + t * 2.05 + 4.6) * (0.30 + 0.70 * hf);
  g += d5 * 0.040 * cos(dot(p, d5) * 1.95 + t * 2.40 + 0.9) * (0.20 + 0.80 * h2);
  g += d6 * 0.034 * cos(dot(p, d6) * 2.45 + t * 2.80 + 2.7) * h2;
  g += d7 * 0.034 * cos(dot(p, d7) * 3.15 + t * 3.20 + 5.2) * h2 * (0.3 + 0.7 * hf);
  g += d8 * 0.032 * cos(dot(p, d8) * 4.10 + t * 3.80 + 1.4) * h2 * hf;
  g += d9 * 0.030 * cos(dot(p, d9) * 5.30 + t * 4.40 + 3.7) * h2 * h2;
  g += d10 * 0.026 * cos(dot(p, d10) * 7.10 + t * 5.10 + 0.2) * h2 * h2 * hf;
  return g;
}

// Low-frequency wave gradient (wavelengths >= 5 m): used for the Snell window
// threshold so its edges stay smooth instead of zig-zagging on fine ripples.
vec2 waveGradLow(vec2 p, float t) {
  vec2 d1 = vec2(0.92, 0.39);
  vec2 d2 = vec2(-0.20, 0.98);
  vec2 d3 = vec2(-0.97, 0.24);
  vec2 d4 = vec2(0.35, -0.94);
  vec2 g = d1 * (0.050 * cos(dot(p, d1) * 0.72 + t * 1.15 + 0.4));
  g += d2 * (0.042 * cos(dot(p, d2) * 0.95 + t * 1.40 + 1.9));
  g += d3 * (0.046 * cos(dot(p, d3) * 1.22 + t * 1.75 + 3.1));
  g += d4 * (0.040 * cos(dot(p, d4) * 1.58 + t * 2.05 + 4.6));
  return g;
}

void main() {
  vec2 p = vWorld.xz;
  vec3 dW = vWorld - uCamPos;
  float dist = max(length(dW), 1e-3);
  vec3 I = dW / dist;                          // camera -> surface (upward)
  // High-frequency ripples fade with distance and grazing so the far ceiling
  // keeps broad ripple bands instead of aliasing into a regular moire grid.
  float hf = clamp(1.0 - (dist - 10.0) / 32.0, 0.08, 1.0) * clamp(0.25 + I.y * 2.2, 0.25, 1.0);
  float czK = 0.08 + 0.92 * hf * hf * hf;
  // Bend the wave field with slow noise so crests curve and break into
  // patches instead of lining up as long straight bands across the ceiling.
  vec2 warp = (vec2(fbm3(p * 0.045 + vec2(1.7, 5.2)), fbm3(p * 0.045 + vec2(19.4, 2.2))) - 0.5) * 4.2;
  vec2 pw = p + warp;
  vec2 g = waveGrad(pw, uTime, hf);
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
  // Fine capillary chop sharpens the ceiling at close range.
  float chop = vnoise(p * 1.6 + vec2(uTime * 0.35, uTime * 0.22)) - 0.5 + (vnoise(p * 3.7 - vec2(uTime * 0.5, uTime * 0.31)) - 0.5) * 0.6;
  N = normalize(N + vec3(chop, 0.0, chop * 0.7) * 0.22 * (0.1 + 0.9 * hf * hf));
  // Snell window with a soft edge. refract returns zero under total internal
  // reflection and a unit vector the moment refraction succeeds, so threshold
  // its criticality term kT over a wide band. The window uses a smoothed low
  // frequency normal: hard win/lose facets from the fine chop flipped between
  // sky and ceiling pixel by pixel and read as a checker-grid moire.
  vec3 R = refract(I, -N, 1.33);
  vec2 gW = waveGradLow(pw, uTime);
  vec3 Nw = normalize(vec3(-gW.x, 1.0, -gW.y));
  float ndi = sat(dot(I, -Nw));
  float kT = 1.0 - 1.33 * 1.33 * (1.0 - ndi * ndi);
  float win = smoothstep(-0.07, 0.3, kT);
  vec3 Rdir = normalize(R + vec3(0.0001, 1.0, 0.0));
  float s = max(dot(Rdir, normalize(uSunDir)), 0.0);

  // Above the surface, seen through the Snell window: bright sky and sun glare.
  vec3 sky = mix(vec3(0.07, 0.30, 0.40), vec3(0.24, 0.56, 0.64), sat(Rdir.y));
  sky += uSunColor * (pow(s, 600.0) * 5.2 + pow(s, 70.0) * 0.85 + pow(s, 7.0) * 0.14);
  float cz = min(caustic(p * 0.13 + vec2(0.0, 2.0), uTime * 0.55), 1.0) * czK;
  sky *= 0.88 + 0.24 * cz;

  // Total internal reflection: a rolling ceiling of wave undersides. Wave
  // faces tilted toward the sun catch light, broken into drifting patches by
  // slow noise; caustic filaments trace the moving surface.
  vec3 reflDir = reflect(I, N);
  reflDir.y = min(reflDir.y, -0.06);
  vec3 under = waterColor(reflDir, uCamPos.y) * 1.22;
  float cz1 = caustic(pw * 0.16 + vec2(0.0, 2.0), uTime * 0.55) * czK;
  float cz2 = min(caustic(pw * 0.071 + vec2(5.3, 1.1), uTime * 0.31 + 2.0), 1.0) * czK;
  float elev = smoothstep(0.06, 0.55, I.y);
  // Sunlit water body: a teal base glow under the ceiling keeps the surface
  // luminous instead of reading as a flat night-blue lid.
  under += (uWaterShallow * uBiomeShallow) * sunTransmit(uCamPos.y + 3.0) * (0.55 - 0.15 * elev);
  // Patchy light on the underside: slow noise modulates the directional wave
  // tilt so highlights clump into soft blotches instead of parallel streaks.
  vec2 sunXZ = normalize(uSunDir.xz);
  float faceN = fbm3(pw * 0.17 + vec2(uTime * 0.035, 4.0));
  float crest = sat(0.30 + dot(g, sunXZ) * 2.6 + (faceN - 0.5) * 1.45);
  float crest2 = crest * crest;
  float crest3 = crest2 * crest;
  vec3 ceilTint = mix(vec3(0.016, 0.075, 0.115), vec3(0.30, 0.62, 0.78), crest2);
  // Wave troughs stay dark; soft light patches and caustic filaments carry the
  // brightness so the ceiling reads as moving water, not brushed bands.
  under *= 0.82 + 0.28 * crest2;
  under += ceilTint * (0.16 * crest3 + 1.35 * cz1 * (0.20 + 0.80 * crest2) + 0.65 * cz2 * (0.35 + 0.65 * crest)) * sunTransmit(uCamPos.y + 5.0) * (0.25 + 0.75 * elev);
  under += vec3(0.085, 0.21, 0.27) * crest3 * crest3 * 0.32 * (0.25 + 0.75 * elev) * sunTransmit(uCamPos.y + 3.0);
  under += vec3(0.010, 0.045, 0.065) * (0.3 + 0.7 * crest2) * elev * sunTransmit(uCamPos.y + 10.0);
  // Soft highlights across the field, stronger near grazing where the ceiling
  // melts into open water toward the horizon.
  under += vec3(0.045, 0.115, 0.155) * crest3 * (0.55 + 0.45 * (1.0 - elev)) * sunTransmit(uCamPos.y + 4.0);
  float fres = pow(1.0 - sat(dot(-I, N)), 3.0);
  under *= 0.84 + 0.32 * fres;

  vec3 col = mix(under, sky, win);
  // Sun path: a glittering band of surface light toward the sun azimuth that
  // keeps the ceiling alive near the horizon even under total reflection.
  vec2 hDir = normalize(dW.xz + vec2(1e-4));
  float az = sat(dot(hDir, normalize(uSunDir.xz)) * 0.5 + 0.5);
  float glit = min(caustic(pw * 0.15 + vec2(3.0, 5.0), uTime * 0.6), 1.0);
  float faceSun = sat(0.45 + dot(g, normalize(uSunDir.xz)) * 2.2);
  float sunPath = pow(az, 3.2) * (0.35 + 0.65 * faceSun) * (0.30 + 0.70 * glit) * (1.0 - win);
  col += uSunColor * sunTransmit(uCamPos.y + 2.0) * sunPath * (0.07 + 0.30 * glit * faceSun);
  // Bright silvery rim at the critical angle.
  float rim = win * (1.0 - win) * 3.4;
  col += vec3(0.30, 0.56, 0.66) * rim * (0.3 + 0.7 * sat(dot(I, uSunDir)));

  // Grazing view near the horizon: let the lit ceiling carry further before
  // it melts into open water; distance fog still closes the horizon line.
  float graze = smoothstep(0.015, 0.24, I.y);
  col = mix(waterColor(dW / dist, uCamPos.y), col, 0.40 + 0.60 * graze);
  // Fog to the same water colour as the backdrop so the ceiling melts into
  // open water instead of ending in a horizon line.
  float f = 1.0 - exp(-dist * fogDensityAt(uCamPos.y));
  col = mix(col, waterColor(dW / dist, uCamPos.y), sat(f));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), 1.0);
}
`;function bn(n){return new Wt({uniforms:{...n},vertexShader:wn,fragmentShader:yn,side:pe})}const xn=`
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
  vFade = smoothstep(13.0, 34.0, distTop) * exp(-camD * 0.021) * sunAlign
        * exp(-distTop * 0.012 * (1.0 + 0.85 * smoothstep(30.0, 380.0, camD)));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Mn=`
uniform float uTime;
uniform float uShaftAlpha;
varying vec2 vUv;
varying float vFade;
varying float vPhase;
void main() {
  float across = sin(vUv.x * 3.14159265);
  across = pow(max(across, 0.0), 3.6);
  float along = smoothstep(0.0, 0.07, vUv.y) * pow(max(1.0 - vUv.y, 0.0), 2.1) * 1.25;
  float s1 = sin(vUv.x * 21.0 + vPhase * 17.0 + uTime * 0.22);
  float s2 = sin(vUv.x * 6.0 - vPhase * 9.0 + uTime * 0.11);
  float streaks = 0.74 + 0.26 * s1 * s2;
  float flicker = 0.82 + 0.18 * sin(uTime * 0.45 + vPhase * 8.0);
  float a = across * along * streaks * flicker * vFade * uShaftAlpha;
  vec3 col = mix(vec3(0.58, 0.94, 1.0), vec3(1.0, 0.92, 0.74), 0.48);
  gl_FragColor = vec4(col * 1.05, a);
}
`;function kn(n){return new Wt({uniforms:{...n,uShaftAlpha:{value:.5},uWrapBox:{value:new Ut(70,70)}},vertexShader:xn,fragmentShader:Mn,transparent:!0,depthWrite:!1,blending:Ps,side:pe})}const Tn=`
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
float sat(float v) { return clamp(v, 0.0, 1.0); }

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
  vAlpha = edge * smoothstep(0.6, 2.2, dist) * (0.36 + 0.80 * depthFade) * (0.72 + dl * 0.9);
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
`,Sn=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  float a = smoothstep(1.0, 0.0, r);
  a *= a;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;function An(n){return new Wt({uniforms:{...n,uBox:{value:46},uDiveOn:{value:0}},vertexShader:Tn,fragmentShader:Sn,transparent:!0,depthWrite:!1,blending:Ps})}const zn=`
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
`,Cn=`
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
`;function Pn(n){return new Wt({uniforms:{...n},vertexShader:zn,fragmentShader:Cn,transparent:!0,depthWrite:!1,blending:Go})}const Dn=`
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Rn=`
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
`;function Xs(n,t){return new Wt({uniforms:{...n,uColor:{value:new yt(...t.color)},uEmissive:{value:new yt(...t.emissive??[0,0,0])},uRimColor:{value:new yt(...t.rimColor??[.25,.5,.65])},uSpecPower:{value:t.specPower??36},uSpecStrength:{value:t.specStrength??.35},uRimStrength:{value:t.rimStrength??.22}},vertexShader:Dn,fragmentShader:Rn,side:pe})}const Ln=`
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
`,In=`
${ae}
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
`;function En(n){return new Wt({uniforms:{...n},vertexShader:Ln,fragmentShader:In,side:pe})}const bo={show:{id:"show",label:"Show",dprCap:1.75,msaa:4,chunkRadius:3,particles:4200,godrays:!0,bloomLevels:5,shafts:18,fxScale:1,scatter:1},balanced:{id:"balanced",label:"Balanced",dprCap:1.4,msaa:2,chunkRadius:3,particles:3200,godrays:!0,bloomLevels:5,shafts:13,fxScale:.85,scatter:.64},light:{id:"light",label:"Light",dprCap:1,msaa:0,chunkRadius:2,particles:1900,godrays:!1,bloomLevels:4,shafts:7,fxScale:.65,scatter:.46}},Bn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Nn=`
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
`,Fn=`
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
`,Gn=`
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
`,Wn=`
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
`,Vn=`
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
uniform vec2 uSunUv;
uniform float uSunGlow;
uniform float uSat;
uniform float uContrast;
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
  col += god * uGodStrength * vec3(1.04, 0.98, 0.90);

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  // Warm halo + anamorphic streak bleeding from the sun's screen position.
  // Runs before tonemap, so it rolls off softly and feeds the grade.
  vec2 sdc = (uv - uSunUv) * vec2(aspect, 1.0);
  float sd = length(sdc);
  float halo = exp(-sd * 4.2) * 0.5 + exp(-sd * 11.0) * 0.8;
  float streak = exp(-abs(sdc.y) * 46.0) * exp(-abs(sdc.x) * 2.4) * 0.5;
  col += vec3(1.0, 0.74, 0.46) * (halo + streak) * uSunGlow;

  col = col * uTint + uLift;
  col *= uExposure;
  col = aces(col);

  // Rich grade: saturation lift plus a gentle S-curve for punch.
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = clamp(mix(vec3(luma), col, uSat), 0.0, 1.0);
  col = mix(col, col * col * (3.0 - 2.0 * col), uContrast);

  vec2 vc = c * vec2(max(aspect, 1.0) * 0.82, 1.0);
  float vig = smoothstep(0.30, 0.92, length(vc));
  col *= 1.0 - uVignette * vig;

  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  float g = hash(uv * uResolution + fract(uTime) * 173.0) - 0.5;
  col += g * (uGrain + 1.0 / 255.0);
  col *= uFade;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,On=`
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
`,js=new J,$s=new J,Zs=new J;class _n{renderer;hdr;bloomDown=[];bloomUp=[];bloomResult;raysA;raysB;quadScene=new mo;quadCam=new Wo(-1,1,1,-1,0,1);quad;brightPass;downPass;upPass;godPass;backdrop;composite;sceneStats={calls:0,triangles:0,points:0};width=1;height=1;levels=5;godrays=!0;msaa=4;hdrType=Os;constructor(t,e){this.renderer=t;const s=t.extensions,o=s.has("EXT_color_buffer_float")||s.has("EXT_color_buffer_half_float");this.hdrType=o?Os:Vo;const a=new vo(2,2),c=(i,l)=>({material:new Wt({uniforms:l,vertexShader:Bn,fragmentShader:i,depthTest:!1,depthWrite:!1})});this.brightPass=c(Nn,{tInput:{value:null},uTexel:{value:new Ut},uThreshold:{value:.9},uKnee:{value:.45}}),this.downPass=c(Fn,{tInput:{value:null},uTexel:{value:new Ut}}),this.upPass=c(Gn,{tInput:{value:null},tBase:{value:null},uTexel:{value:new Ut},uWeight:{value:1}}),this.godPass=c(Wn,{tInput:{value:null},uSun:{value:new Ut(.5,.8)}}),this.composite=c(Vn,{tScene:{value:null},tBloom:{value:null},tGod:{value:null},uTime:{value:0},uExposure:{value:1.08},uBloomStrength:{value:.62},uGodStrength:{value:0},uWobble:{value:1},uCA:{value:1},uVignette:{value:.42},uGrain:{value:.032},uFade:{value:1},uTint:{value:new yt(1,1,1)},uLift:{value:new yt(0,0,0)},uSunUv:{value:new Ut(.5,.8)},uSunGlow:{value:0},uSat:{value:1},uContrast:{value:0},uResolution:{value:new Ut(1,1)}}),this.backdrop=c(On,{...e,uFwd:{value:new J(0,0,1)},uRight:{value:new J(1,0,0)},uUp:{value:new J(0,1,0)},uTanHalf:{value:.5},uAspect:{value:1}}),this.quad=new zt(a,this.brightPass.material),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(t,e,s){const o=Math.max(2,Math.floor(t)),a=Math.max(2,Math.floor(e));if(o===this.width&&a===this.height&&s.levels===this.levels&&s.godrays===this.godrays&&s.msaa===this.msaa&&this.hdr)return;this.width=o,this.height=a,this.levels=s.levels,this.godrays=s.godrays,this.msaa=s.msaa,this.disposeTargets();const c={type:this.hdrType,format:Us,minFilter:qe,magFilter:qe,depthBuffer:!0,stencilBuffer:!1};this.hdr=new _s(o,a,{...c,samples:s.msaa}),this.hdr.texture.name="hdr";const i=(u,d,h)=>{const p=new _s(Math.max(2,u),Math.max(2,d),{type:this.hdrType,format:Us,minFilter:qe,magFilter:qe,depthBuffer:!1,stencilBuffer:!1});return p.texture.name=h,p};let l=Math.max(2,Math.floor(o/2)),r=Math.max(2,Math.floor(a/2));for(let u=0;u<this.levels;u++)this.bloomDown.push(i(l,r,`bloomDown${u}`)),this.bloomUp.push(i(l,r,`bloomUp${u}`)),l=Math.max(2,Math.floor(l/2)),r=Math.max(2,Math.floor(r/2));this.bloomResult=i(Math.max(2,Math.floor(o/2)),Math.max(2,Math.floor(a/2)),"bloomResult");const f=Math.max(2,Math.floor(o/4)),m=Math.max(2,Math.floor(a/4));this.raysA=i(f,m,"raysA"),this.raysB=i(f,m,"raysB"),this.composite.material.uniforms.uResolution.value.set(o,a)}get pixelWidth(){return this.width}get pixelHeight(){return this.height}disposeTargets(){this.hdr?.dispose();for(const t of this.bloomDown)t.dispose();for(const t of this.bloomUp)t.dispose();this.bloomDown=[],this.bloomUp=[],this.bloomResult?.dispose(),this.raysA?.dispose(),this.raysB?.dispose()}run(t,e){this.quad.material=t.material,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t,e,s){const o=this.renderer,a=o.autoClear;if(o.setRenderTarget(this.hdr),o.setClearColor(0,1),o.autoClear=!1,o.clear(!0,!0,!0),s.backdrop&&e.isPerspectiveCamera){const u=e;u.updateMatrixWorld(),u.getWorldDirection(js),$s.setFromMatrixColumn(u.matrixWorld,0).normalize(),Zs.setFromMatrixColumn(u.matrixWorld,1).normalize();const d=this.backdrop.material.uniforms;d.uFwd.value.copy(js),d.uRight.value.copy($s),d.uUp.value.copy(Zs),d.uTanHalf.value=Math.tan(Oo.degToRad(u.fov*.5)),d.uAspect.value=u.aspect,this.quad.material=this.backdrop.material,o.render(this.quadScene,this.quadCam),o.clearDepth()}o.render(t,e),this.sceneStats.calls=o.info.render.calls,this.sceneStats.triangles=o.info.render.triangles,this.sceneStats.points=o.info.render.points,o.autoClear=!1;const c=new Ut(1/this.width,1/this.height),i=this.brightPass.material.uniforms;i.tInput.value=this.hdr.texture,i.uTexel.value.copy(c),this.run(this.brightPass,this.bloomDown[0]);for(let u=1;u<this.levels;u++){const d=this.bloomDown[u-1],h=this.downPass.material.uniforms;h.tInput.value=d.texture,h.uTexel.value.set(1/d.width,1/d.height),this.run(this.downPass,this.bloomDown[u])}let l=this.bloomDown[this.levels-1];for(let u=this.levels-2;u>=0;u--){const d=this.bloomDown[u],h=this.upPass.material.uniforms;h.tInput.value=l.texture,h.tBase.value=d.texture,h.uTexel.value.set(1/l.width,1/l.height),h.uWeight.value=1,this.run(this.upPass,this.bloomUp[u]),l=this.bloomUp[u]}const r=this.levels>1?this.bloomUp[0].texture:this.bloomDown[0].texture;let f=this.raysA.texture;if(this.godrays&&s.godStrength>.002){const u=this.godPass.material.uniforms;u.tInput.value=this.bloomDown[Math.min(1,this.levels-1)].texture,u.uSun.value.copy(s.sunUv),this.run(this.godPass,this.raysB),u.tInput.value=this.raysB.texture,this.run(this.godPass,this.raysA),f=this.raysA.texture}const m=this.composite.material.uniforms;m.tScene.value=this.hdr.texture,m.tBloom.value=r,m.tGod.value=f,m.uGodStrength.value=this.godrays?s.godStrength:0,m.uExposure.value=s.exposure,m.uBloomStrength.value=s.bloom,this.run(this.composite,null),o.autoClear=a,o.setRenderTarget(null)}dispose(){this.disposeTargets(),this.quad.geometry.dispose(),this.brightPass.material.dispose(),this.downPass.material.dispose(),this.upPass.material.dispose(),this.godPass.material.dispose(),this.backdrop.material.dispose(),this.composite.material.dispose()}}function Qs(n,t,e=0){let s=Math.imul(n|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761);return s^=s>>>15,s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,s>>>0}function we(n,t,e,s=0){return Qs(n^Qs(t,e,s),1374496523,625341585)/4294967296}class Kt{s;constructor(t){this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}sign(){return this.next()<.5?-1:1}pick(t){return t[Math.min(t.length-1,Math.floor(this.next()*t.length))]}sym(){return this.next()+this.next()-1}unit(){const t=this.range(-1,1),e=this.range(0,Math.PI*2),s=Math.sqrt(Math.max(0,1-t*t));return[s*Math.cos(e),t,s*Math.sin(e)]}}const Un=.5*(Math.sqrt(3)-1),Re=(3-Math.sqrt(3))/6,ls=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[.7071,.7071],[-.7071,.7071],[.7071,-.7071],[-.7071,-.7071]];class Ot{perm;permMod12;constructor(t){const e=new Kt(t),s=new Uint8Array(256);for(let o=0;o<256;o++)s[o]=o;for(let o=255;o>0;o--){const a=Math.floor(e.next()*(o+1)),c=s[o];s[o]=s[a],s[a]=c}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let o=0;o<512;o++)this.perm[o]=s[o&255],this.permMod12[o]=this.perm[o]%12}noise(t,e){const s=this.perm,o=this.permMod12,a=(t+e)*Un,c=Math.floor(t+a),i=Math.floor(e+a),l=(c+i)*Re,r=c-l,f=i-l,m=t-r,u=e-f;let d,h;m>u?(d=1,h=0):(d=0,h=1);const p=m-d+Re,g=u-h+Re,w=m-1+2*Re,x=u-1+2*Re,S=c&255,v=i&255;let y=0,A=.5-m*m-u*u;if(A>0){const b=ls[o[S+s[v]]];A*=A,y=A*A*(b[0]*m+b[1]*u)}let M=0,k=.5-p*p-g*g;if(k>0){const b=ls[o[S+d+s[v+h]]];k*=k,M=k*k*(b[0]*p+b[1]*g)}let C=0,P=.5-w*w-x*x;if(P>0){const b=ls[o[S+1+s[v+1]]];P*=P,C=P*P*(b[0]*w+b[1]*x)}return 70*(y+M+C)}fbm(t,e,s,o=2,a=.5){let c=1,i=1,l=0,r=0;for(let f=0;f<s;f++)l+=c*this.noise(t*i+f*19.37,e*i-f*7.13),r+=c,c*=a,i*=o;return l/r}ridged(t,e,s){let o=1,a=1,c=0,i=0;for(let l=0;l<s;l++){const r=1-Math.abs(this.noise(t*a+l*11.71,e*a+l*5.37));c+=o*r*r,i+=o,o*=.5,a*=2.05}return c/i}}const Ae=1337,Nt=64,qn=40,Yn=-760,Hn=-4.6,Kn={reef:0,kelp:1,dropoff:2,abyss:3,vents:4},hs=[{id:"sunlit",name:"Sunlit Reef",band:"0–40 m",min:0,max:40,tint:"#7fe9f5"},{id:"twilight",name:"Twilight",band:"40–120 m",min:40,max:120,tint:"#58b6e8"},{id:"midnight",name:"Midnight",band:"120–300 m",min:120,max:300,tint:"#6f8dff"},{id:"abyssal",name:"Abyssal",band:"300–600 m",min:300,max:600,tint:"#9a8cff"},{id:"hadal",name:"Hadal",band:"600 m +",min:600,max:1/0,tint:"#ffb454"}];function Ls(n){const t=Math.max(0,n);for(const e of hs)if(t<e.max)return e;return hs[hs.length-1]}const Me={reef:{id:"reef",name:"Coral Garden",tagline:"Sunlit reef · anthias clouds, tang and turtles"},kelp:{id:"kelp",name:"Kelp Forest",tagline:"Green-gold light · sardines, barracuda and sharks"},dropoff:{id:"dropoff",name:"Drop-off Wall",tagline:"Open blue · manta rays and patrolling sharks"},abyss:{id:"abyss",name:"Abyssal Plain",tagline:"Cold dark · glowing gardens and jelly blooms"},vents:{id:"vents",name:"Vent Field",tagline:"Warm smoke and ember light · chimneys and jellies"}},xo=["reef","kelp","dropoff","abyss","vents"],Js=new Map;function Is(n){let t=Js.get(n);return t||(t={big:new Ot(n*31+11),biome:new Ot(n*31+23),mid:new Ot(n*31+37),detail:new Ot(n*31+41),warp:new Ot(n*31+53),ridge:new Ot(n*31+67),trench:new Ot(n*31+71),curated:new Ot(n*31+83),vent:new Ot(n*31+97),kelp:new Ot(n*31+101)},Js.set(n,t)),t}const He=n=>n*.5+.5;function Es(n,t,e){const s=Is(e),o=Math.hypot(n,t);return s.biome.fbm(n*.0021-19.4,t*.0021+6.2,3)-.6*Math.exp(-(o*o)/(360*360))}function ht(n,t,e=Ae){const s=Is(e),o=s.big.fbm(n*.0026+3.1,t*.0026-7.7,4),a=Es(n,t,e),c=s.mid.fbm(n*.02+11,t*.02-4,3),i=s.detail.fbm(n*.035+1.3,t*.035+8.8,3),l=-9.5-4.5*He(i)-2*o,r=-23-14*He(i)-5*o,f=-64-60*He(i)-18*o,m=-195-70*He(o*.95+c*.12+i*.04)+8*o;let u=l;u=se(u,r,bt(-.34,-.04,a)),u=se(u,f,bt(.03,.3,a)),u=se(u,m,bt(.12,.38,a));const d=n+26*s.warp.fbm(n*.004+5,t*.004+2,2),h=t+26*s.warp.fbm(n*.004-9,t*.004+12,2),p=s.ridge.ridged(d*.013,h*.013,3),g=bt(0,.5,a),w=bt(.36,.62,a),x=5+20*g-22*w;u-=(p-.35)*x,u+=c*(.9+1.2*g-1.35*w);const S=s.trench.fbm(n*.0019+31,t*.0019-17,2),v=bt(0,.36,S)*bt(.1,.4,a),y=v*(.74+.26*bt(.3,.72,v));u-=y*(45+60*g);const A=Math.hypot(n,t),M=1-bt(115,195,A);if(M>.001){const k=t*.74+n*.52,C=s.curated.fbm(n*.035+7,t*.035+3,3),P=s.curated.fbm(n*.11+2,t*.11+9,2),b=-11.2-2*C-.55*P+2.6*bt(-34,16,k),T=bt(18,108,k),z=b-T*54-T*T*44;u=se(u,z,M)}return q(u,Yn,Hn)}function Xn(n,t,e=Ae){const o=ht(n-.6,t,e),a=ht(n+.6,t,e),c=ht(n,t-.6,e),i=ht(n,t+.6,e),l=(o-a)/(2*.6),r=(c-i)/(2*.6),f=1/Math.hypot(l,1,r);return[l*f,f,r*f]}function us(n,t,e=Ae){const[,s]=Xn(n,t,e);return q(1-s,0,1)}function Mo(n,t,e,s,o=Ae){const a=Is(o);if(n>.36)return t>195&&a.vent.fbm(e*.011+41,s*.011-23,2)>.16&&a.vent.fbm(e*.0031+17,s*.0031-7,2)>.24?"vents":"abyss";if(n>.05)return"dropoff";const c=Math.hypot(e,s),i=a.kelp.fbm(e*.008-7,s*.008+14,2);return n>-.34||c>150&&i>-.05?t>13&&t<85?"kelp":t>=85?"dropoff":"reef":"reef"}function Gt(n,t,e=Ae){const s=-ht(n,t,e);return Mo(Es(n,t,e),s,n,t,e)}function jn(n,t,e){const s=Nt,o=qn,a=s/o,c=o+3,i=new Float32Array(c*c),l=n*s,r=t*s;for(let v=0;v<c;v++){const y=r+(v-1)*a;for(let A=0;A<c;A++){const M=l+(A-1)*a;i[v*c+A]=ht(M,y,e)}}const f=o+1,m=f*f,u=new Float32Array(m*3),d=new Float32Array(m*3),h=new Float32Array(m),p=new Float32Array(m),g=new Uint32Array(o*o*6);let w=0;for(let v=0;v<=o;v++){const y=r+v*a;for(let A=0;A<=o;A++,w++){const M=l+A*a,k=A+1,C=v+1,P=i[C*c+k],b=i[C*c+k-1],T=i[C*c+k+1],z=i[(C-1)*c+k],D=i[(C+1)*c+k],L=(b-T)/(2*a),E=(z-D)/(2*a),I=1/Math.hypot(L,1,E);u[w*3]=M,u[w*3+1]=P,u[w*3+2]=y,d[w*3]=L*I,d[w*3+1]=I,d[w*3+2]=E*I;const W=Es(M,y,e),G=Mo(W,-P,M,y,e);h[w]=Kn[G];const U=(b+T+z+D)*.25,Y=P-U,B=1-I,_=q(.88+Y*.34,.48,1.04)*(1-.22*bt(.25,.7,B));p[w]=_}}let x=0;for(let v=0;v<o;v++)for(let y=0;y<o;y++){const A=v*f+y,M=A+1,k=A+f,C=k+1;g[x++]=A,g[x++]=k,g[x++]=M,g[x++]=M,g[x++]=k,g[x++]=C}const S=new Zt;return S.setAttribute("position",new X(u,3)),S.setAttribute("normal",new X(d,3)),S.setAttribute("aBiome",new X(h,1)),S.setAttribute("aAO",new X(p,1)),S.setIndex(new X(g,1)),S.computeBoundingSphere(),S}function R(n,t,e,s=1){const o=a=>Math.pow(Math.max(0,a)/255,2.2)*s;return[o(n),o(t),o(e)]}function V(n,t,e){return[se(n[0],t[0],e),se(n[1],t[1],e),se(n[2],t[2],e)]}function $(n,t){return[n[0]*t,n[1]*t,n[2]*t]}function ut(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function ke(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class Qt{pos=[];nor=[];col=[];emit=[];sway=[];idx=[];vert(t,e,s,o,a){const c=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.emit.push(o[0],o[1],o[2]),this.sway.push(a),c}tube(t,e,s,o,a,c,i,l=0,r=0,f=[0,0,0],m=[0,0,0],u){const d=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=Math.hypot(d[0],d[1],d[2]);if(h<1e-5)return;const p=[d[0]/h,d[1]/h,d[2]/h],g=Math.abs(p[1])<.92?[0,1,0]:[1,0,0],w=ut(ke(p,g)),x=ke(p,w),S=this.pos.length/3;for(let v=0;v<2;v++){const y=v===0?t:e,A=v===0?s:o,M=v===0?c:i,k=v===0?l:r,C=v===0?f:m;for(let P=0;P<a;P++){const b=P/a*j,T=Math.cos(b),z=Math.sin(b),D=[w[0]*T+x[0]*z,w[1]*T+x[1]*z,w[2]*T+x[2]*z];let L=A,E=M,I=D,W=0;if(u){const G=v===0?u.phase:u.phaseB??u.phase+1.1,U=b*u.lobes+G,Y=Math.cos(U);L=A*(1+u.amp*Y),E=$(M,.68+.52*Y);const B=u.amp*u.lobes*Math.sin(U)*1;I=ut([D[0]+(-w[0]*z+x[0]*T)*B,D[1]+(-w[1]*z+x[1]*T)*B,D[2]+(-w[2]*z+x[2]*T)*B]),W=A*u.amp*.95*Y}this.vert([y[0]+D[0]*L+p[0]*W,y[1]+D[1]*L+p[1]*W,y[2]+D[2]*L+p[2]*W],I,E,C,k)}}for(let v=0;v<a;v++){const y=(v+1)%a,A=S+v,M=S+y,k=S+a+v,C=S+a+y;this.idx.push(A,k,C,A,C,M)}}blob(t,e,s,o,a,c=0,i){const l=new Ds(1,s),r=l.getAttribute("position"),f=l.getAttribute("normal"),m=this.pos.length/3;for(let d=0;d<r.count;d++){const h=ut([r.getX(d),r.getY(d),r.getZ(d)]),p={x:h[0],y:h[1],z:h[2]},g=i?i(p):1,w=[t[0]+h[0]*e[0]*g,t[1]+h[1]*e[1]*g,t[2]+h[2]*e[2]*g],x={x:w[0],y:w[1],z:w[2]},S=ut([f.getX(d),f.getY(d),f.getZ(d)]);this.vert(w,S,o(p,x),a?a(p):[0,0,0],c)}const u=l.getIndex();if(u)for(let d=0;d<u.count;d++)this.idx.push(m+u.getX(d));else for(let d=0;d<r.count;d++)this.idx.push(m+d);l.dispose()}toTemplate(t){return{id:t,pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),emit:new Float32Array(this.emit),sway:new Float32Array(this.sway),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}const F={roseBase:R(126,42,46),roseTip:R(198,110,88),amberBase:R(148,82,38),amberTip:R(210,150,84),violetBase:R(72,54,102),violetTip:R(140,116,184),tealBase:R(28,88,86),tealTip:R(96,162,146),creamBase:R(126,96,62),creamTip:R(192,144,92),fanRed:R(144,48,50),fanGold:R(186,122,56),fanViolet:R(106,84,158),spongeOrange:R(184,104,54),spongeViolet:R(110,88,154),spongeYellow:R(188,154,84),kelpDark:R(44,78,32),kelpMid:R(108,134,48),kelpGold:R(160,140,58),grass:R(52,108,44),rock:R(158,142,118),rockDark:R(102,92,80),stone:R(152,140,114),stoneAlgae:R(66,92,70),basalt:R(46,42,40),ochre:R(178,112,52),pale:R(214,198,168),bone:R(214,204,178),boneDark:R(128,118,98),crystal:R(150,232,255),glowCyan:R(40,210,220),glowViolet:R(150,110,255)};function te(n,t,e,s=2,o){const a=new Qt,c=(i,l,r,f,m,u)=>{const d=u+.16,h=[i[0]+l[0]*r*.55+n.sym()*r*.07,i[1]+l[1]*r*.55+n.sym()*r*.04,i[2]+l[2]*r*.55+n.sym()*r*.07],p=ut([l[0]+n.sym()*.22,l[1]+.12+n.sym()*.1,l[2]+n.sym()*.22]),g=[h[0]+p[0]*r*.5,h[1]+p[1]*r*.5,h[2]+p[2]*r*.5],w=m/(s+1),x=V(t,e,w*.45+.04),S=V(t,e,w*.45+.22),v=V(t,e,Math.min(1,w*.8+.3)),y=m>=s,A=y&&o?o:[0,0,0],M=i[0]*2.7+i[2]*1.9+m*1.3;if(a.tube(i,h,f,f*.9,6,x,S,u,u+.14,[0,0,0],[0,0,0],{lobes:3,amp:.27,phase:M,phaseB:M+1.5}),a.tube(h,g,f*.9,f*.76,6,S,v,u+.14,d,[0,0,0],A,{lobes:3,amp:.27,phase:M+.8,phaseB:M+2.4}),y){const C=[g[0]+p[0]*f*1.6,g[1]+p[1]*f*1.6,g[2]+p[2]*f*1.6];a.tube(g,C,f*.76,.012,5,v,V(e,[1,.95,.85],.16),d,d+.06,A,A);return}const k=2+(n.next()<.45?1:0);for(let C=0;C<k;C++){const P=ut([p[0]+n.sym()*.95,p[1]+.34+n.sym()*.28,p[2]+n.sym()*.95]);c(g,P,r*n.range(.6,.8),f*n.range(.68,.78),m+1,d)}};return c([0,-.2,0],ut([n.sym()*.16,1,n.sym()*.16]),n.range(.85,1.15),.105,0,0),a.toTemplate("staghorn")}function $n(n,t,e,s){const o=new Qt,a=n.range(.55,.95),c=n.range(.55,.88),i=n.range(0,j),l=4,r=14,f=$(t,.5),m=(v,y,A)=>{const M=q((A-v)/(y-v),0,1);return M*M*(3-2*M)};o.tube([0,-.3,0],[0,a*.45,0],.24,.16,7,$(f,.82),f,0,.02),o.tube([0,a*.45,0],[0,a-.04,0],.16,.14,7,f,V(f,e,.12),.02,.05);const u=(v,y)=>1+(.28*Math.sin(v*3+i)+.13*Math.sin(v*5-i*1.7))*y,d=(v,y)=>a+.12*Math.sin(v*Math.PI)-.1*v*v+.06*Math.sin(y*4+i)*v+.045*Math.sin(v*16+y*2)*(.25+.75*v),h=v=>.05+.11*m(.25,.95,v),p=o.pos.length/3;for(let v=0;v<=l;v++){const y=v/l,A=c*Math.pow(y,.82)+.015;for(let M=0;M<r;M++){const k=M/r*j,C=1+.05*y,P=A*u(k,y)*C,b=Math.cos(k)*P,T=Math.sin(k)*P,z=d(y,k),D=V(V(t,e,Math.pow(y,1.8)*.85),$(t,.7),.25*(.5+.5*Math.sin(k*7+y*9))*y),L=ut([Math.cos(k)*y*.4,1,Math.sin(k)*y*.4]);o.vert([b,z,T],L,$(D,.9+.18*y),[0,0,0],y)}}for(let v=0;v<l;v++)for(let y=0;y<r;y++){const A=(y+1)%r,M=p+v*r+y,k=p+v*r+A,C=p+(v+1)*r+y,P=p+(v+1)*r+A;o.idx.push(M,P,C,M,k,P)}const g=o.pos.length/3;for(let v=1;v<=l;v++){const y=v/l,A=c*Math.pow(y,.82)+.015;for(let M=0;M<r;M++){const k=M/r*j,C=1-.08*y*y,P=A*u(k,y)*(1+.03*y)*C,b=Math.cos(k)*P,T=Math.sin(k)*P,z=h(y)+.03*y*Math.sin(k*3+i+1.2),D=d(y,k)-z,L=v===l?V(s,e,.22):s;o.vert([b,D,T],ut([Math.cos(k)*.25,-1,Math.sin(k)*.25]),L,[0,0,0],y*.8)}}const w=l;for(let v=0;v<w-1;v++)for(let y=0;y<r;y++){const A=(y+1)%r,M=g+v*r+y,k=g+v*r+A,C=g+(v+1)*r+y,P=g+(v+1)*r+A;o.idx.push(M,P,C,M,k,P)}const x=p+l*r,S=g+(w-1)*r;for(let v=0;v<r;v++){const y=(v+1)%r,A=x+v,M=x+y,k=S+v,C=S+y;o.idx.push(A,k,C,A,C,M)}return o.toTemplate("table")}function Zn(n,t,e){const s=new Qt,o=n.range(.44,.74),a=n.range(.36,.6),c=o*n.range(.85,1.1),i=n.range(0,j),l=9+n.int(4),r=(M,k)=>.62*Math.sin(k*.9+i)+.34*Math.sin(M*2-k*.7+i*1.7),f=.2,m=7,u=28,d=(M,k,C,P)=>{const b=Math.max(0,Math.cos(k)),T=1-k/1.5708,z=Math.pow(b,.68)+.12*T,D=.5+.5*Math.sin(M*2+i*1.3)*Math.cos(k*2.6-i),L=1+f*1.35*C-P*f*1.5+.05*D,E=-.14*a+a*.86*Math.pow(Math.sin(Math.min(k,1.5708)),.92)*(1+.075*(C-.45))+a*.05*T;return[Math.cos(M)*o*z*L,E,Math.sin(M)*c*z*L]},h=(M,k,C,P)=>{if(k>1.5)return[0,1,0];const b=.02,T=Math.max(.001,k),z=d(M-b,T,C,P),D=d(M+b,T,C,P),L=d(M,Math.max(.001,T-b),C,P),E=d(M,T+b,C,P),I=[D[0]-z[0],D[1]-z[1],D[2]-z[2]],W=[E[0]-L[0],E[1]-L[1],E[2]-L[2]],G=ut(ke(W,I)),U=d(M,T,C,P),Y=U[0],B=U[1]+.3*a,_=U[2];return G[0]*Y+G[1]*B+G[2]*_<0?[-G[0],-G[1],-G[2]]:G},p=[],g=[],w=[];for(let M=0;M<=m;M++){const k=M/m,C=M%2===1&&M<m;p.push(k*1.5),g.push(C?1:0),w.push(C?0:M===m?.2:1)}const x=$(t,.16),S=V(e,[1,1,1],.1),v=(M,k)=>.5+.5*Math.cos(l*M*.5+r(M,k));for(let M=0;M<=m;M++){const k=p[M];for(let C=0;C<u;C++){const P=C/u*j,b=v(P,M),T=g[M]===1,z=T?b:0,D=w[M]*(.45+.55*(1-b)),L=d(P,k,z,D),E=h(P,k,z,D),I=.72+.34*q(Math.sin(k),0,1),W=T?$(V(x,S,.55+.45*b),I):$(x,.9+.2*b);s.vert(L,E,W,[0,0,0],0)}}for(let M=0;M<m;M++)for(let k=0;k<u;k++){const C=(k+1)%u,P=M*u+k,b=M*u+C,T=(M+1)*u+k,z=(M+1)*u+C;s.idx.push(P,T,z,P,z,b)}const y=s.pos.length/3;s.vert([0,a*.9,0],[0,1,0],$(x,.8),[0,0,0],0);const A=m*u;for(let M=0;M<u;M++)s.idx.push(A+M,y,A+(M+1)%u);return s.toTemplate("brain")}function ds(n,t,e,s){const o=new Qt,a=4,c=n.range(.75,1.1),i=(l,r,f,m,u)=>{const d=[l[0]+r[0]*f+n.sym()*.03,l[1]+r[1]*f,l[2]+r[2]*f+n.sym()*.015],h=u/(a+1),p=V(t,e,h*.7+.1),g=V(t,e,h*.7+.45),w=u===a-1&&s?s:[0,0,0];if(o.tube(l,d,m,m*.72,3,p,g,h*1.2,h*1.2+.25,[0,0,0],w),u>=a)return;const x=2+(n.next()<.5?1:0);for(let S=0;S<x;S++){const v=.55-u*.06,y=ut([r[0]+n.sym()*v+r[0]*.1,r[1]+n.sym()*.12+.22,r[2]+n.sym()*v*.22]);i(d,y,f*n.range(.7,.84),m*.8,u+1)}};return i([0,-.1,0],ut([0,1,0]),c*.36,.04,0),o.toTemplate("seafan")}function Qn(n,t,e){const s=new Qt,o=(i,l,r,f,m)=>{const u=n.range(-.9,.9),d=n.range(.14,.3),h=n.range(0,j),p=Math.sin(u)*d,g=Math.cos(u)*d*.55,w=[{t:0,rf:.52,cf:1,inside:!1},{t:.3,rf:.98,cf:1,inside:!1},{t:.58,rf:.94,cf:1,inside:!1},{t:.8,rf:.84,cf:1,inside:!1},{t:1,rf:1,cf:1,inside:!1},{t:.9,rf:.78,cf:.16,inside:!0},{t:.62,rf:.58,cf:.045,inside:!0}],x=w.length,S=w.map(z=>z.t*r-.12),v=$(t,.55),y=V(t,e,.85),A=[],M=[],k=[];for(let z=0;z<x;z++){const{t:D,rf:L,cf:E,inside:I}=w[z],W=S[z],G=i+p*W+Math.sin(D*Math.PI)*.05*Math.cos(h),U=l+g*W+Math.sin(D*Math.PI)*.05*Math.sin(h),Y=w[Math.max(0,z-1)],B=w[Math.min(x-1,z+1)],_=S[Math.max(0,z-1)],O=S[Math.min(x-1,z+1)],K=(f*B.rf-f*Y.rf)/Math.max(1e-4,O-_),Z=I?1:-K,H=[],ct=[],ot=[];for(let pt=0;pt<m;pt++){const tt=pt/m*j,nt=tt*3+h+D*2.2,lt=tt*2-h*1.1+D*1.9,kt=.5+.5*Math.sin(nt),Jt=I?.3:1,rs=q((D-.72)*4,0,1),Oe=1+Jt*(1-.5*rs)*(.26*(kt-.5)+.11*Math.sin(lt)),_e=f*L*Oe;H.push([G+Math.cos(tt)*_e,W,U+Math.sin(tt)*_e]);const Ce=Math.cos(tt),Pe=Math.sin(tt),Ue=I?0:(1-.5*rs)*(.26*1.5*Math.cos(nt)+.11*2*Math.cos(lt));let fe=Ce+Pe*Ue*.42,me=Pe-Ce*Ue*.42;const Vs=Math.hypot(fe,me)||1;fe/=Vs,me/=Vs;const Fo=ut(I?[-fe,.75,-me]:[fe,Z,me]);ct.push(Fo);let De=V(v,t,q(D*1.8,0,1));De=V(De,y,q((D-.78)*5,0,1)),De=$(De,E*(.84+.24*kt+.05*Math.sin(lt))),ot.push(De)}A.push(H),M.push(ct),k.push(ot)}const C=s.pos.length/3;for(let z=0;z<x;z++)for(let D=0;D<m;D++)s.vert(A[z][D],M[z][D],k[z][D],[0,0,0],.04+w[z].t*.5);for(let z=0;z<x-1;z++)for(let D=0;D<m;D++){const L=(D+1)%m,E=C+z*m+D,I=C+z*m+L,W=C+(z+1)*m+D,G=C+(z+1)*m+L;s.idx.push(E,W,G,E,G,I)}const P=x-1,b=S[P]-.05,T=s.vert([i+p*b,b,l+g*b],[0,1,0],[.012,.012,.014],[0,0,0],.42);for(let z=0;z<m;z++){const D=(z+1)%m;s.idx.push(C+P*m+z,T,C+P*m+D)}};o(0,0,n.range(1.05,1.55),n.range(.27,.35),24);const a=n.range(0,j),c=n.range(.24,.4);return o(Math.cos(a)*c,Math.sin(a)*c,n.range(.5,.9),n.range(.17,.24),24),s.toTemplate("sponge")}function Jn(n,t=5){const e=new Qt,s=6;e.tube([0,-.28,0],[0,.16,0],.3,.13,7,$(F.kelpDark,.42),$(F.kelpDark,.72),0,0,[0,0,0],[0,0,0],{lobes:3,amp:.24,phase:n.range(0,j)});for(let o=0;o<t;o++){const a=n.range(0,j),c=Math.cos(a)*n.range(.04,.36),i=Math.sin(a)*n.range(.04,.36),l=n.range(3.4,6.4)*(o===0?1.12:1),r=n.range(.038,.064),f=n.range(-1.1,1.1),m=n.range(0,j),u=n.range(.16,.4),d=n.range(0,j),h=n.range(0,j),p=e.pos.length/3,g=[],w=[],x=[],S=[];for(let v=0;v<=s;v++){const y=v/s,A=y*l-.2,M=Math.sin(y*5.2+d)*.1*l*y,k=c+Math.cos(m)*u*l*y*y+Math.cos(m+1.6)*M,C=i+Math.sin(m)*u*l*y*y+Math.sin(m+1.6)*M,P=r*(.22+.95*Math.sin(Math.min(1,y*1.05)*Math.PI)+.1*y),b=f*y*2.6+n.sym()*.08,z=(Math.sin(y*5.5+h)*.75+Math.sin(y*9+h*1.6)*.25)*P*.85,D=Math.cos(b)*P,L=Math.sin(b)*P,E=-Math.sin(b),I=Math.cos(b),W=-z*.95;g.push([[k-D+E*z,A-Math.abs(z)*.1,C-L+I*z],[k+E*W,A+.04*P,C+I*W],[k+D+E*z*.8,A-Math.abs(z)*.08,C+L+I*z*.8]]),x.push(ut([E,.25,I]));const G=V(F.kelpDark,F.kelpMid,q(y*1.4,0,1)),U=V(G,F.kelpGold,q((y-.55)*2,0,1)),Y=$(U,.76+.22*Math.sin(y*5.5+h));w.push([Y,U,$(Y,.9)]),S.push(Math.pow(y,1.35)*1.55)}for(let v=0;v<=s;v++){const y=Math.max(0,v-1),A=Math.min(s,v+1),M=[g[A][1][0]-g[y][1][0],g[A][1][1]-g[y][1][1],g[A][1][2]-g[y][1][2]];for(let k=0;k<3;k++){const C=k===2?1:0,P=k===0?1:2,b=[g[v][P][0]-g[v][C][0],g[v][P][1]-g[v][C][1],g[v][P][2]-g[v][C][2]];let T=ut(ke(b,M));const z=x[v];T[0]*z[0]+T[1]*z[1]+T[2]*z[2]<0&&(T=[-T[0],-T[1],-T[2]]),e.vert(g[v][k],T,w[v][k],[0,0,0],S[v])}}for(let v=0;v<s;v++){const y=p+v*3,A=y+3;e.idx.push(y,A,A+1,y,A+1,y+1,y+1,A+1,A+2,y+1,A+2,y+2)}}return e.toTemplate("kelp")}function ta(n,t=7){const e=new Qt,s=3;for(let o=0;o<t;o++){const a=n.range(0,j),c=Math.cos(a)*n.range(.02,.3),i=Math.sin(a)*n.range(.02,.3),l=n.range(.5,1.15),r=n.range(.035,.06),f=n.range(0,j),m=e.pos.length/3;for(let u=0;u<=s;u++){const d=u/s,h=d*l-.05,p=c+Math.sin(f)*.25*l*d*d,g=i+Math.cos(f)*.25*l*d*d,w=r*(1-.7*d),x=ut([-Math.sin(f),.2,Math.cos(f)]),S=V(F.kelpDark,F.grass,.35+.6*d);e.vert([p-w,h,g],x,S,[0,0,0],Math.pow(d,1.3)*.9),e.vert([p+w,h,g],x,S,[0,0,0],Math.pow(d,1.3)*.9)}for(let u=0;u<s;u++){const d=m+u*2;e.idx.push(d,d+2,d+3,d,d+3,d+1)}}return e.toTemplate("grass")}function to(n,t=F.rock){const e=new Qt,s=n.range(.5,1.1),o=n.range(.35,.7),a=n.range(.5,1.05),c=n.range(0,j),i=$(t,.5),l=[0,o*.3,0],r=(p,g,w)=>{const x=.17*Math.sin(p*2.3+c)+.12*Math.sin(w*3.7+c*1.7)+.09*Math.sin(g*4.3+p*2.9+c*.6),S=.12*Math.sin(g*7.1+.7*Math.sin(p*3.1+w*2.4+c))+.07*Math.sin(p*7.9+w*2.2+c*.4),v=Math.pow(Math.abs(Math.sin(p*2.7+w*1.9+c*.8)),.5),y=Math.pow(Math.abs(Math.sin(w*4.1-g*2.4+c*1.9)),.45),A=(L,E,I,W,G)=>{const U=q((p*L+g*E+w*I-W)/G,0,1);return U*U*(3-2*U)},M=Math.cos(c),k=Math.sin(c),C=(L,E,I,W,G)=>A(L*M-I*k,E,L*k+I*M,W,G),P=C(.72,.34+.22*Math.sin(c),.56,.34,.14),b=C(-.6,.32,.72,.38,.13),T=C(.28,-.86,.32,.3,.18),z=C(-.3,.55,-.78,.42,.14),D=C(.85,-.1,-.5,.42,.14);return 1+x+S-.16*(1-v)-.1*(1-y)-.34*P-.3*b-.22*T-.24*z-.2*D},f=new Ds(1,2),m=f.getAttribute("position"),u=e.pos.length/3,d=.075;for(let p=0;p<m.count;p++){const g=ut([m.getX(p),m.getY(p),m.getZ(p)]),[w,x,S]=g,v=r(w,x,S),y=Math.abs(x)<.9?[0,1,0]:[1,0,0],A=ut(ke(g,y)),M=ke(g,A),k=(_,O)=>r(w+A[0]*_+M[0]*O,x+A[1]*_+M[1]*O,S+A[2]*_+M[2]*O),C=k(d,0),P=k(-d,0),b=k(0,d),T=k(0,-d),z=(C-P)/(2*d),D=(b-T)/(2*d),L=ut([w-(A[0]*z+M[0]*D)*.7,x-(A[1]*z+M[1]*D)*.7,S-(A[2]*z+M[2]*D)*.7]),E=[l[0]+w*s*v,l[1]+x*o*v,l[2]+S*a*v],I=(C+P+b+T)*.25,W=q((I-v)*11,-1,1),G=q(1+.55*W+.3*(v-1),.42,1.3),U=q(.5+.5*Math.sin(w*6.3+S*4.1+c*3),0,1),Y=q(.5+.5*Math.sin(w*2.1-S*3.3+c*1.7+x*2.6),0,1);let B=V(i,t,q(.32+.46*x+.28*(v-1),0,1));B=V(B,F.stoneAlgae,U*.24+Y*.16),B=V(B,$(F.stoneAlgae,.36),q(W,0,1)*.62),B=$(B,G*(.84+.22*q(x*.5+.5,0,1))),e.vert(E,L,B,[0,0,0],0)}const h=f.getIndex();if(h)for(let p=0;p<h.count;p++)e.idx.push(u+h.getX(p));else for(let p=0;p<m.count;p++)e.idx.push(u+p);return f.dispose(),e.toTemplate("rock")}function ea(n,t,e,s,o,a=.5){const c=F.stone,i=F.stoneAlgae,l=s;n.tube([e[0],e[1]-.7,e[2]],[e[0],e[1]+.32,e[2]],a*1.34,a*1.26,8,$(c,.55),V(c,i,.35),0,0,[0,0,0]);const r=e[1]+.32;if(o){const u=Math.max(.9,l*t.range(.35,.72)),d=3;for(let h=0;h<d;h++){const p=h/d,g=(h+1)/d,w=a*(1-.08*p),x=a*(1-.08*g);n.tube([e[0]+t.sym()*.02,r+u*p,e[2]+t.sym()*.02],[e[0]+t.sym()*.1*g,r+u*g,e[2]+t.sym()*.1*g],w,x*(h===d-1?.82:1),10,V(c,i,q(.55-p*.9,0,.6)),V(c,i,q(.45-g*.9,0,.5)),0,0)}return}const f=4;for(let u=0;u<f;u++){const d=u/f,h=(u+1)/f,p=a*(1-.1*d)+.03*Math.sin(d*Math.PI),g=a*(1-.1*h)+.03*Math.sin(h*Math.PI);n.tube([e[0],r+l*d,e[2]],[e[0],r+l*h,e[2]],p,g,12,V(c,i,q(.5-d*1.4,0,.55)),V(c,i,q(.45-h*1.4,0,.5)),0,0),n.tube([e[0],r+l*h-.02,e[2]],[e[0],r+l*h+.03,e[2]],g*1.045,g*1.045,12,$(c,.72),$(c,.8),0,0)}const m=r+l;n.tube([e[0],m,e[2]],[e[0],m+.28,e[2]],a*.95,a*1.4,12,c,V(c,i,.18),0,0),n.tube([e[0],m+.28,e[2]],[e[0],m+.5,e[2]],a*1.52,a*1.52,4,$(c,.92),V(c,[1,1,1],.1),0,0)}function eo(n,t,e,s,o,a){const c=F.bone,i=7;let l=[e[0],e[1],e[2]];for(let r=1;r<=i;r++){const f=r/i,m=f*a,u=e[0]+s*Math.sin(m)*o*(.55+.25*f),d=e[1]+f*o*(1-.32*f)-.35*f*f,h=e[2]+t.sym()*.12*f+f*f*o*.22,p=[u,d,h],g=.15*(1-f*.72)+.035,w=.15*(1-(r+1)/i*.72)+.03,x=V(F.boneDark,c,q(.45+f*.6,0,1)),S=V(F.boneDark,c,q(.45+(f+.1)*.6,0,1));n.tube(l,p,g,w,6,x,S,0,0),l=p}}function so(n,t,e,s,o,a,c){const i=ut(e),l=[t[0]+i[0]*s,t[1]+i[1]*s,t[2]+i[2]*s],r=[t[0]+i[0]*s*.72,t[1]+i[1]*s*.72,t[2]+i[2]*s*.72];n.tube(t,r,o,o*.94,6,V(a,[1,1,1],.15),a,0,0,c,c),n.tube(r,l,o*.94,.008,6,a,V(a,[1,1,1],.4),0,0,c,$(c,.6))}function ko(n,t){let e=0,s=0;for(const d of t){const h=n[d.tpl];e+=h.pos.length/3,s+=h.idx.length}const o=new Float32Array(e*3),a=new Float32Array(e*3),c=new Float32Array(e*3),i=new Float32Array(e*3),l=new Float32Array(e),r=new Uint32Array(s);let f=0,m=0;for(const d of t){const h=n[d.tpl],p=d.scale??1,g=d.yaw??0,w=d.tiltX??0,x=d.tiltZ??0,S=Math.cos(g),v=Math.sin(g),y=Math.cos(w),A=Math.sin(w),M=Math.cos(x),k=Math.sin(x),C=S*M+v*A*k,P=-S*k+v*A*M,b=v*y,T=y*k,z=y*M,D=-A,L=-v*M+S*A*k,E=v*k+S*A*M,I=S*y,W=d.tint?d.tint[0]:1,G=d.tint?d.tint[1]:1,U=d.tint?d.tint[2]:1,Y=d.swayMul??1,B=d.emitMul??1,_=h.pos.length/3;for(let O=0;O<_;O++){const K=h.pos[O*3]*p,Z=h.pos[O*3+1]*p,H=h.pos[O*3+2]*p,ct=(f+O)*3;o[ct]=C*K+P*Z+b*H+d.x,o[ct+1]=T*K+z*Z+D*H+d.y,o[ct+2]=L*K+E*Z+I*H+d.z;const ot=h.nor[O*3],pt=h.nor[O*3+1],tt=h.nor[O*3+2];a[ct]=C*ot+P*pt+b*tt,a[ct+1]=T*ot+z*pt+D*tt,a[ct+2]=L*ot+E*pt+I*tt;const nt=.74+.26*Math.min(1,Math.max(0,Z*p/1.1+.1));c[ct]=h.col[O*3]*W*nt,c[ct+1]=h.col[O*3+1]*G*nt,c[ct+2]=h.col[O*3+2]*U*nt,i[ct]=h.emit[O*3]*B,i[ct+1]=h.emit[O*3+1]*B,i[ct+2]=h.emit[O*3+2]*B,l[f+O]=h.sway[O]*Y}for(let O=0;O<h.idx.length;O++)r[m+O]=h.idx[O]+f;f+=_,m+=h.idx.length}const u=new Zt;return u.setAttribute("position",new X(o,3)),u.setAttribute("normal",new X(a,3)),u.setAttribute("aColor",new X(c,3)),u.setAttribute("aEmit",new X(i,3)),u.setAttribute("aSway",new X(l,1)),u.setIndex(new X(r,1)),u.computeBoundingSphere(),u}function sa(n){const t=r=>new Kt(n*7919+r*104729+17),e=[],s=r=>(e.push(r),e.length-1),o={staghorn:[],table:[],brain:[],seafan:[],seafanGlow:[],sponge:[],kelp:[],grass:[],rock:[],rockDark:[],staghornGlow:[]};o.staghorn.push(s(te(t(1),F.roseBase,F.roseTip,2))),o.staghorn.push(s(te(t(2),F.amberBase,F.amberTip,2))),o.staghorn.push(s(te(t(3),F.tealBase,F.tealTip,2))),o.staghorn.push(s(te(t(4),F.violetBase,F.violetTip,3))),o.staghorn.push(s(te(t(5),F.creamBase,F.creamTip,2))),o.staghorn.push(s(te(t(6),F.roseBase,F.creamTip,3))),o.staghornGlow.push(s(te(t(7),F.tealBase,F.tealTip,2,[.08,1.25,1.8]))),o.staghornGlow.push(s(te(t(8),F.violetBase,F.violetTip,2,[.65,.45,1.9]))),[[R(112,72,60),R(184,122,92),R(58,36,30)],[R(44,88,84),R(102,156,142),R(24,46,44)],[R(78,64,104),R(138,116,170),R(38,32,54)],[R(112,70,82),R(176,122,132),R(56,36,42)],[R(110,94,62),R(170,148,98),R(54,46,30)]].forEach((r,f)=>o.table.push(s($n(t(20+f),r[0],r[1],r[2])))),[[R(96,112,60),R(168,180,104)],[R(132,84,58),R(204,144,102)],[R(70,98,114),R(136,170,186)],[R(110,72,98),R(182,136,170)]].forEach((r,f)=>o.brain.push(s(Zn(t(40+f),r[0],r[1])))),[[$(F.fanRed,.45),F.fanRed],[$(F.fanGold,.45),F.fanGold],[$(F.fanViolet,.45),F.fanViolet],[$(F.roseBase,.45),F.roseTip]].forEach((r,f)=>o.seafan.push(s(ds(t(60+f),r[0],r[1])))),o.seafanGlow.push(s(ds(t(70),$(F.tealBase,.45),F.glowCyan,[.06,1.3,1.9]))),o.seafanGlow.push(s(ds(t(71),$(F.violetBase,.45),F.glowViolet,[.75,.45,2]))),[[F.spongeOrange,F.spongeYellow],[F.spongeViolet,R(204,186,216)],[F.spongeYellow,R(224,212,176)],[F.spongeOrange,R(222,184,140)]].forEach((r,f)=>o.sponge.push(s(Qn(t(80+f),r[0],r[1]))));for(let r=0;r<3;r++)o.kelp.push(s(Jn(t(90+r),5+r*2)));for(let r=0;r<2;r++)o.grass.push(s(ta(t(95+r),6+r*2)));for(let r=0;r<4;r++)o.rock.push(s(to(t(100+r),F.rock)));for(let r=0;r<3;r++)o.rockDark.push(s(to(t(110+r),F.rockDark)));return{templates:e,ids:o}}function $t(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function oe(n,t){return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}function be(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class Bs{pos=[];nor=[];col=[];tail=[];fin=[];phase=[];idx=[];vert(t,e,s,o=0,a=0,c=0){const i=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.tail.push(o),this.fin.push(a),this.phase.push(c),i}tri(t,e,s,o,a,c,i,l,r,f){const m=f??$t(be(oe(e,t),oe(s,t))),u=this.pos.length/3;this.vert(t,m,o,i[0],l[0],r),this.vert(e,m,a,i[1],l[1],r),this.vert(s,m,c,i[2],l[2],r),this.idx.push(u,u+1,u+2)}quad(t,e,s,o,a,c,i,l,r,f,m){const u=$t(be(oe(e,t),oe(o,t))),d=this.pos.length/3;this.vert(t,u,a,r[0],f[0],m),this.vert(e,u,c,r[1],f[1],m),this.vert(s,u,i,r[2],f[2],m),this.vert(o,u,l,r[3],f[3],m),this.idx.push(d,d+1,d+2,d,d+2,d+3)}tube(t,e,s,o,a,c,i,l=0,r=0,f=0,m=0,u=0){const d=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=Math.hypot(d[0],d[1],d[2]);if(h<1e-5)return;const p=[d[0]/h,d[1]/h,d[2]/h],g=Math.abs(p[1])<.92?[0,1,0]:[1,0,0],w=$t(be(p,g)),x=be(p,w),S=this.pos.length/3;for(let v=0;v<2;v++){const y=v===0?t:e,A=v===0?s:o,M=v===0?c:i,k=v===0?r:f,C=v===0?m:u;for(let P=0;P<a;P++){const b=P/a*j,T=Math.cos(b),z=Math.sin(b),D=[w[0]*T+x[0]*z,w[1]*T+x[1]*z,w[2]*T+x[2]*z];this.vert([y[0]+D[0]*A,y[1]+D[1]*A,y[2]+D[2]*A],D,M,k,C,l)}}for(let v=0;v<a;v++){const y=(v+1)%a,A=S+v,M=S+y,k=S+a+v,C=S+a+y;this.idx.push(A,k,C,A,C,M)}}blob(t,e,s,o,a=0,c,i=0,l){const r=new Ds(1,s),f=r.getAttribute("position"),m=r.getAttribute("normal"),u=this.pos.length/3;for(let h=0;h<f.count;h++){const p=$t([f.getX(h),f.getY(h),f.getZ(h)]),g={x:p[0],y:p[1],z:p[2]},w=l?l(g):1,x=[t[0]+p[0]*e[0]*w,t[1]+p[1]*e[1]*w,t[2]+p[2]*e[2]*w],S={x:x[0],y:x[1],z:x[2]},v=$t([m.getX(h),m.getY(h),m.getZ(h)]);this.vert(x,v,o(g,S),a,c?c(g):0,i)}const d=r.getIndex();if(d)for(let h=0;h<d.count;h++)this.idx.push(u+d.getX(h));else for(let h=0;h<f.count;h++)this.idx.push(u+h);r.dispose()}toTemplate(){return{pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),tail:new Float32Array(this.tail),fin:new Float32Array(this.fin),phase:new Float32Array(this.phase),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}function ee(n,t){const{L:e,W:s,H:o,back:a,side:c,belly:i,fin:l}=t,r=t.phase??0,f=t.finScale??1,m=7,u=10,d=B=>-e*.5+B*e,h=B=>(s*(.2+.8*Math.sin(Math.PI*q(B,0,1)))*(1-.52*B*B*B)+.012*s)*1,p=B=>o*(.22+.78*Math.sin(Math.PI*q(B,0,1)))*(1-.34*B*B*B)+.012*o,g=B=>o*(.18+.62*Math.sin(Math.PI*q(B,0,1)))*(1-.3*B*B*B)+.012*o,w=(B,_)=>{const O=Math.sin(_),K=O>=0?p(B)*O:g(B)*O;return[h(B)*Math.cos(_),K,d(B)]},x=(B,_)=>{const O=Math.sin(_),K=a,Z=c??V(a,i,.55);let H;O>0?H=V(V(a,Z,.35),K,q(O*1.1,0,1)):H=V(V(a,Z,.55),i,q(-O*1.25-.05,0,1));const ct=Math.exp(-Math.pow((O+.1)/.28,2));if(H=V(H,V(c,i,.35),ct*.35),t.pattern){const ot=t.pattern(B,_);ot&&(H=ot)}return H},S=n.pos.length/3,v=.01;for(let B=0;B<=u;B++){const _=B/u;for(let O=0;O<=m;O++){const K=O/m*j,Z=w(_,K),H=w(_,K+.04),ct=w(_,K-.04),ot=w(q(_+v,0,1),K),pt=w(q(_-v,0,1),K),tt=oe(H,ct),nt=oe(ot,pt);let lt=$t(be(tt,nt));tt[0]===0&&tt[1]===0&&tt[2]===0&&(lt=[Math.cos(K),Math.sin(K),0]),(lt[2]>.96||_>.999)&&(lt=$t([lt[0]*.4,lt[1]*.4,1]));const kt=Math.pow(1-_,1.7)*.92;n.vert(Z,lt,x(_,K),kt,0,r)}}const y=m+1;for(let B=0;B<u;B++)for(let _=0;_<m;_++){const O=S+B*y+_,K=O+1,Z=O+y,H=Z+1;n.idx.push(O,Z,H,O,H,K)}const A=S+u*y,M=[0,0,d(1)+e*.035],k=n.vert(M,[0,0,1],x(1,1.5),0,0,r);for(let B=0;B<m;B++)n.idx.push(A+B,k,A+B+1);const C=(t.tailLen??.3)*e,P=o*2.25+.06*e,b=d(0)+.02*e,T=[0,p(0)*.9,b],z=[0,-g(0)*.9,b],D=[0,P*.62,b-C],L=[0,.02,b-C*.58],E=[0,-P*.56,b-C*.92],I=V(l,c,.25),W=V(l,i,.3),G=[1,0,0];n.tri(T,D,L,I,W,I,[.55,1.2,.95],[0,0,0],r,G),n.tri(T,L,z,I,I,I,[.55,.95,.55],[0,0,0],r,G),n.tri(z,E,L,I,W,I,[.55,1.2,.95],[0,0,0],r,G);const U=.56,Y=[0,p(U)+o*.62*f,d(U)-e*.16];n.tri([0,p(U)-.01,d(U)+e*.08],Y,[0,p(U-.16)-.01,d(U-.16)],I,W,I,[.35,.5,.55],[0,.25,0],r,G);for(const B of[-1,1]){const O=[B*h(.62)*.9,-o*.1,d(.62)],K=[B*h(.62-.12)*.9,-o*.18,d(.62-.14)],Z=[B*(h(.62)+s*2.6*f+.03*e),-o*.3,d(.62-.24)];n.tri(O,Z,K,V(c,l,.4),W,I,[.4,.75,.45],[0,.95,.1],r)}o>s*1.6&&n.tri([0,-g(.42)+.01,d(.42)],[0,-g(.42)-o*.5,d(.42)-e*.1],[0,-g(.3)+.01,d(.3)],I,W,I,[.45,.55,.6],[0,.2,0],r,G)}const ps={back:R(30,78,116),side:R(160,192,208),belly:R(240,246,246),fin:R(110,146,170)},oa={back:R(230,74,44),side:R(255,128,88),belly:R(255,184,150),fin:R(255,96,140)},na={back:R(238,178,22),side:R(252,212,54),belly:R(255,232,118),fin:R(250,206,48)},aa={back:R(26,132,128),side:R(72,188,162),belly:R(232,126,132),fin:R(90,208,184)},ia={back:R(82,92,100),side:R(140,148,152),belly:R(232,234,230),fin:R(96,104,110)},jt={back:R(26,40,58),side:R(58,76,96),belly:R(202,212,218),fin:R(214,222,224)},ra={back:R(34,70,82),side:R(168,190,196),belly:R(240,246,246),fin:R(86,112,124)},ca={back:R(84,68,46),side:R(142,116,78),belly:R(204,186,152),fin:R(100,82,56)};function Ke(n){const t=new Bs;if(n==="sardine")ee(t,{L:.34,W:.05,H:.07,...ps,tailLen:.34,finScale:.8,pattern:e=>Math.sin(e*3)>.86?V(ps.back,ps.side,.3):null});else if(n==="anthias")ee(t,{L:.24,W:.05,H:.082,...oa,tailLen:.36,finScale:1});else if(n==="tang")ee(t,{L:.27,W:.036,H:.15,...na,tailLen:.3,finScale:1.25,pattern:(e,s)=>Math.sin(s)>.25&&e>.55&&Math.sin(e*42)>.7?R(60,46,12):null});else if(n==="parrotfish")ee(t,{L:.62,W:.115,H:.17,...aa,tailLen:.3,finScale:1.1,pattern:(e,s)=>e>.86?R(232,216,196):Math.sin(s)>.15&&Math.sin(e*9+s*2)>.72?R(230,108,128):null});else if(n==="shark")ee(t,{L:2.7,W:.24,H:.3,...ia,tailLen:.36,finScale:1.5,pattern:(e,s)=>{const o=Math.sin(s);return e>.02&&e<.2&&o<-.1?R(34,38,42):e>.52&&e<.79&&o>-.05&&o<.55&&Math.sin(e*150)>.3?R(38,44,50):null}});else if(n==="barracuda")ee(t,{L:1,W:.07,H:.11,...ra,tailLen:.34,finScale:.95,pattern:(e,s)=>{const o=Math.sin(s);return e<.16?R(40,58,68):o>-.05&&Math.sin(e*34+o*2.2)>.55?R(44,76,88):null}});else if(n==="grouper")ee(t,{L:1.15,W:.21,H:.31,...ca,tailLen:.26,finScale:1.15,pattern:(e,s)=>{const o=Math.sin(s);if(e>.88&&o<.15)return R(198,178,146);const a=Math.sin(e*19+Math.sin(s*3)*2)*Math.sin(s*7+e*11);return a>.42?R(58,46,32):a<-.62?R(168,142,100):null}});else{const e={L:12.5,W:1.75,H:1.85,...jt,tailLen:.01,finScale:.1};ee(t,{...e,finScale:.25,pattern:(c,i)=>{const l=Math.sin(i);if(l<-.25){const r=.5+.5*Math.sin(i*46);return V(jt.belly,R(150,166,176),r*.22*(1-c*.4))}return c>.82&&l>.15?V(jt.back,R(140,152,164),.35):c>.7&&Math.sin(c*190+i*8)>.86?R(196,202,200):null}});const s=-6.25,o=V(jt.fin,jt.back,.25),a=V(jt.fin,jt.belly,.2);for(const c of[-1,1]){const i=[0,0,s+.3],l=[c*.45,0,s-.2],r=[c*2.6,.04,s-.95],f=[.02*c,0,s-.52],m=[0,1,0];t.tri(i,l,r,o,a,a,[1.35,1.25,1.45],[0,0,0],0,m),t.tri(i,r,f,o,a,o,[1.35,1.45,1.2],[0,0,0],0,m)}for(const c of[-1,1]){const i=[c*1.55,-.45,1.6],l=[c*1.6,-.5,.7],r=[c*3.1,-.85,.4],f=[c*4.6,-1.05,.25],m=V(jt.fin,jt.belly,.3),u=R(226,232,232);t.tri(i,l,r,m,m,u,[.25,.25,.2],[0,0,.55],0),t.tri(l,f,r,m,u,u,[.25,.15,.2],[0,1,.55],0)}}return t.toTemplate()}function la(){const n=new Bs,t=2.35,e=12,s=6,o=R(18,26,40),a=R(64,82,104),c=R(212,220,224),i=R(36,48,66),l=w=>-.25-1.15*w*w,r=w=>1.85*Math.sqrt(Math.max(.04,1-.94*w*w)),f=(w,x,S)=>{const v=r(w),y=l(w)+(x-.5)*2*v,A=Math.abs(w),M=Math.sin(Math.PI*x),k=(S?.2:-.15)*(.35+.65*Math.sqrt(Math.max(0,1-w*w*.96)))*(.4+.6*M),C=.1*(x-.5)*A;return[w*t,k+C,y]},m=(w,x)=>{const S=Math.abs(w),v=Math.exp(-Math.pow((S-(.18+.25*(1-x)))/.07,2))*(x>.42?1:0),y=.5+.5*Math.sin(w*13+x*9)*Math.sin(w*7-x*11);let A=V(o,a,.12+.28*y);return A=V(A,R(150,168,184),v*.55),A=V(A,i,Math.pow(S,3)*.4),A},u=(w,x)=>{const S=Math.abs(w),v=Math.exp(-Math.pow((S-.62)/.09,2))*Math.exp(-Math.pow((x-.5)/.2,2));return V(c,R(96,110,124),v*.5+Math.pow(S,4)*.35)},d=w=>{const x=n.pos.length/3,S=w?m:u;for(let y=0;y<=e;y++){const A=-1+2*y/e;for(let M=0;M<=s;M++){const k=M/s,C=f(A,k,w),P=f(q(A+.01,-1,1),k,w),b=f(q(A-.01,-1,1),k,w),T=f(A,q(k+.02,0,1),w),z=f(A,q(k-.02,0,1),w);let D=$t(be(oe(P,b),oe(T,z)));w||(D=[-D[0],-D[1],-D[2]]),D[1]*(w?1:-1)<0&&(D=[-D[0],-D[1],-D[2]]);const L=Math.pow(Math.abs(A),1.25),E=.12*Math.pow(Math.abs(A),1.6);n.vert(C,D,S(Math.abs(A)*Math.sign(A),k),E,L,0)}}const v=s+1;for(let y=0;y<e;y++)for(let A=0;A<s;A++){const M=x+y*v+A,k=M+v,C=M+1,P=k+1;w?n.idx.push(M,k,P,M,P,C):n.idx.push(M,P,k,M,C,P)}};d(!0),d(!1);for(const w of[-1,1]){const x=[w*.34,0,1.15],S=[w*.42,-.06,1.9];n.tube(x,S,.11,.035,5,V(o,a,.3),i,0,.05,.15,.1,.4)}const h=[0,.02,-1.35],p=[0,.05,-2.5],g=[.05,-.02,-3.9];return n.tube(h,p,.055,.03,5,o,i,0,.2,.55,0,0),n.tube(p,g,.03,.008,5,i,i,0,.55,1,0,0),n.toTemplate()}function ha(){const n=new Bs,t=R(104,86,48),e=R(58,48,28),s=R(164,142,82),o=R(116,108,70),a=R(168,156,108);n.blob([0,.08,0],[.52,.26,.68],2,i=>{if(i.y<-.2)return V(R(204,194,158),R(140,132,102),.4);const l=.5+.5*Math.sin(i.x*9.5)*Math.sin(i.z*8.5+i.x*3),r=Math.pow(q(Math.abs(i.z),0,1),2.2);let f=V(e,t,q(i.y*.8+.3+l*.4,0,1));return f=V(f,s,Math.pow(l,2)*.55+r*.25),f},0,void 0,0,i=>1+.035*Math.sin(i.x*10)*Math.sin(i.z*9)),n.tube([0,.04,.55],[0,.12,.86],.13,.115,6,o,V(o,a,.4),0,.05,.1,0,0),n.blob([0,.14,.98],[.135,.115,.185],1,i=>V(V(o,a,.45),R(214,204,170),q(-i.y*.6+.1,0,.7)),.08),n.tube([0,.02,-.62],[0,-.02,-.9],.07,.02,5,o,ua(o),0,.1,.3,0,0);const c=(i,l,r,f,m,u,d,h)=>{const p=[i*r,-.04,l+u*.5],g=[i*r,-.05,l-u*.5],w=[i*(r+f),-.09,l+m+u*.18],x=[i*(r+f),-.1,l+m-u*.22],S=V(o,a,.3),v=V(a,s,.4);n.quad(p,g,x,w,S,S,v,v,[.1,.1,.2,.2],[d,d,h,h],0)};return c(1,.34,.44,.95,-.35,.34,.15,1),c(-1,.34,.44,.95,-.35,.34,.15,1),c(1,-.5,.3,.5,-.42,.26,.15,.85),c(-1,-.5,.3,.5,-.42,.26,.15,.85),n.toTemplate()}function ua(n){return $(n,.5)}function da(n){const t=new Kt(n*911+5),e=[],s=[],o=[],a=[],c=[],i=[],l=[],r=(m,u,d,h,p,g)=>{const w=e.length/3;return e.push(m[0],m[1],m[2]),s.push(u[0],u[1],u[2]),o.push(d[0],d[1],d[2]),a.push(h[0],h[1],h[2]),c.push(p),i.push(g),w},f=3+t.int(2);for(let m=0;m<f;m++){const u=m===0?0:t.range(-1.5,1.5),d=m===0?0:t.range(-1.5,1.5),h=m===0?0:t.range(-.9,.9),p=t.range(.3,.5),g=p*t.range(.8,1.05),w=t.range(0,j),x=t.next()<.3,S=x?R(236,176,168):R(146,202,228),v=x?[.95,.42,.62]:[.14,.85,1.35],y=5,A=10,M=e.length/3;for(let b=0;b<=y;b++){const T=b/y;for(let z=0;z<=A;z++){const D=z/A*j,L=p*Math.sin(T*Math.PI*.5)+.001,E=g*Math.cos(T*Math.PI*.5)*.95+.02,I=T*Math.PI*.5,W=$t([Math.cos(D)*Math.cos(I),Math.sin(I),Math.sin(D)*Math.cos(I)]),G=Math.pow(T,2.5),U=V(S,[.85,.95,1],.3*(1-T)),Y=[v[0]*(.25+G*1.3),v[1]*(.25+G*1.3),v[2]*(.25+G*1.3)];r([u+Math.cos(D)*L,h+E,d+Math.sin(D)*L],W,U,Y,w,0)}}const k=A+1;for(let b=0;b<y;b++)for(let T=0;T<A;T++){const z=M+b*k+T,D=z+1,L=z+k,E=L+1;l.push(z,L,E,z,E,D)}const C=e.length/3;for(let b=0;b<=2;b++){const T=b/2;for(let z=0;z<=A;z++){const D=z/A*j,L=p*.92*T,E=g*.35*(1-T*T)-.02;r([u+Math.cos(D)*L,h+E,d+Math.sin(D)*L],[0,-1,0],V(S,[1,1,1],.3),[v[0]*.5,v[1]*.5,v[2]*.5],w,0)}}for(let b=0;b<2;b++)for(let T=0;T<A;T++){const z=C+b*k+T,D=z+1,L=z+k,E=L+1;l.push(z,E,L,z,D,E)}const P=9;for(let b=0;b<P;b++){const T=b/P*j+t.range(-.15,.15),z=p*t.range(.62,.98),D=t.range(1,1.9),L=u+Math.cos(T)*z,E=d+Math.sin(T)*z,I=4,W=e.length/3,G=t.range(.018,.032),U=V(S,[1,1,1],.25),Y=[v[0]*.7,v[1]*.7,v[2]*.7];for(let B=0;B<=I;B++){const _=B/I,O=h-.02-_*D,K=G*(1-_*.55),Z=.05*Math.sin(_*5+b)*_,H=_;r([L-K,O,E+Z],[1,0,0],U,Y,w,H),r([L+K,O,E+Z],[1,0,0],U,Y,w,H)}for(let B=0;B<I;B++){const _=W+B*2;l.push(_,_+2,_+3,_,_+3,_+1)}}for(let b=0;b<4;b++){const T=b/4*j+.4,z=p*.35,D=t.range(.6,1.1),L=e.length/3,E=u+Math.cos(T)*z,I=d+Math.sin(T)*z,W=3;for(let G=0;G<=W;G++){const U=G/W,Y=h-.03-U*D,B=.075*p*(1-U*.65)*2.2;r([E-B,Y,I],[1,0,0],V(S,[1,1,1],.45),[v[0]*.45,v[1]*.45,v[2]*.45],w,U*.85),r([E+B,Y,I],[1,0,0],V(S,[1,1,1],.45),[v[0]*.45,v[1]*.45,v[2]*.45],w,U*.85)}for(let G=0;G<W;G++){const U=L+G*2;l.push(U,U+2,U+3,U,U+3,U+1)}}}return{pos:new Float32Array(e),nor:new Float32Array(s),col:new Float32Array(o),emit:new Float32Array(a),phase:new Float32Array(c),tent:new Float32Array(i),idx:new Uint32Array(l),tris:l.length/3}}function pa(n,t,e,s,o=0){const a=new Kt(t),c=n.pos.length/3,i=n.idx.length,l=new Float32Array(c*e*3),r=new Float32Array(c*e*3),f=new Float32Array(c*e*3),m=new Float32Array(c*e),u=new Float32Array(c*e),d=new Float32Array(c*e),h=new Uint32Array(i*e);for(let g=0;g<e;g++){const[w,x,S]=a.unit(),v=Math.cbrt(a.next()),y=w*s[0]*v,A=x*s[1]*v*.8,M=S*s[2]*v,k=o+a.range(-.55,.55),C=a.range(-.12,.12),P=a.range(.82,1.18),b=a.range(0,j),T=Math.cos(k),z=Math.sin(k),D=Math.cos(C),L=Math.sin(C),E=T,I=z*L,W=z*D,G=0,U=D,Y=-L,B=-z,_=T*L,O=T*D,K=g*c;for(let H=0;H<c;H++){const ct=n.pos[H*3]*P,ot=n.pos[H*3+1]*P,pt=n.pos[H*3+2]*P,tt=(K+H)*3;l[tt]=E*ct+I*ot+W*pt+y,l[tt+1]=G*ct+U*ot+Y*pt+A,l[tt+2]=B*ct+_*ot+O*pt+M;const nt=n.nor[H*3],lt=n.nor[H*3+1],kt=n.nor[H*3+2];r[tt]=E*nt+I*lt+W*kt,r[tt+1]=G*nt+U*lt+Y*kt,r[tt+2]=B*nt+_*lt+O*kt,f[tt]=n.col[H*3],f[tt+1]=n.col[H*3+1],f[tt+2]=n.col[H*3+2],m[K+H]=n.tail[H]*(n.tail[H]>.05||Math.abs(pt)>.05,1),u[K+H]=n.fin[H],d[K+H]=b+n.phase[H]*.2}const Z=g*i;for(let H=0;H<i;H++)h[Z+H]=n.idx[H]+K}const p=new Zt;return p.setAttribute("position",new X(l,3)),p.setAttribute("normal",new X(r,3)),p.setAttribute("aColor",new X(f,3)),p.setAttribute("aTail",new X(m,1)),p.setAttribute("aFin",new X(u,1)),p.setAttribute("aPhase",new X(d,1)),p.setIndex(new X(h,1)),p.computeBoundingSphere(),p}function Le(n){const t=new Zt;return t.setAttribute("position",new X(n.pos,3)),t.setAttribute("normal",new X(n.nor,3)),t.setAttribute("aColor",new X(n.col,3)),t.setAttribute("aTail",new X(n.tail,1)),t.setAttribute("aFin",new X(n.fin,1)),t.setAttribute("aPhase",new X(n.phase,1)),t.setIndex(new X(n.idx,1)),t.computeBoundingSphere(),t}function fa(n){const t=new Zt;return t.setAttribute("position",new X(n.pos,3)),t.setAttribute("normal",new X(n.nor,3)),t.setAttribute("aColor",new X(n.col,3)),t.setAttribute("aEmit",new X(n.emit,3)),t.setAttribute("aPhase",new X(n.phase,1)),t.setAttribute("aTent",new X(n.tent,1)),t.setIndex(new X(n.idx,1)),t.computeBoundingSphere(),t}const ie={sardines:{fish:"sardine",count:62,spread:[2.6,1,3.3],look:{swimSpeed:14,swayAmp:.065,finAmp:.03,rimColor:[.36,.56,.72],specStrength:1.25,specPower:64}},anthias:{fish:"anthias",count:46,spread:[1.7,.85,1.7],look:{swimSpeed:15,swayAmp:.05,finAmp:.03,rimColor:[.72,.28,.14],specStrength:.8,specPower:42}},tang:{fish:"tang",count:14,spread:[1.5,.65,1.5],look:{swimSpeed:11,swayAmp:.055,finAmp:.05,rimColor:[.85,.64,.14],specStrength:.85,specPower:40}},parrotfish:{fish:"parrotfish",count:5,spread:[1.9,.55,1.9],look:{swimSpeed:9,swayAmp:.09,finAmp:.06,rimColor:[.2,.58,.52],specStrength:.95,specPower:36}},barracuda:{fish:"barracuda",count:14,spread:[2.9,.9,3.6],look:{swimSpeed:12,swayAmp:.075,finAmp:.04,rimColor:[.44,.6,.68],specStrength:1.2,specPower:56}}},oo={manta:{swimSpeed:1.55,swayAmp:.14,finAmp:.62,rimColor:[.26,.42,.58],specStrength:.7,specPower:30},shark:{swimSpeed:2.7,swayAmp:.36,finAmp:.14,rimColor:[.36,.46,.56],specStrength:.6,specPower:28},turtle:{swimSpeed:1.85,swayAmp:.05,finAmp:.3,rimColor:[.42,.36,.2],specStrength:.4,specPower:22},whale:{swimSpeed:1.05,swayAmp:.95,finAmp:.55,rimColor:[.22,.44,.62],specStrength:.5,specPower:20},grouper:{swimSpeed:3.1,swayAmp:.16,finAmp:.18,rimColor:[.34,.28,.16],specStrength:.85,specPower:30}};class ma{single=new Map;schoolMats=new Map;singleMats=new Map;jellyMat;jellyGeos;geos;constructor(t){for(const l of Object.keys(ie))this.schoolMats.set(l,Ks(t,ie[l].look)),this.single.set(ie[l].fish,Ke(ie[l].fish));for(const l of Object.keys(oo))this.singleMats.set(l,Ks(t,oo[l]));this.jellyMat=gn(t),this.jellyGeos=[11,23,37,51].map(l=>fa(da(l)));const e=new Map;for(const l of Object.keys(ie)){const r=ie[l].fish;e.has(r)||e.set(r,this.single.get(r))}const s=Ke("shark"),o=Ke("whale"),a=la(),c=ha(),i=Ke("grouper");this.geos={shark:Le(s),whale:Le(o),manta:Le(a),turtle:Le(c),grouper:Le(i)}}makeSchool(t,e){const s=ie[t],o=this.single.get(s.fish),a=pa(o,e,s.count,s.spread),c=new zt(a,this.schoolMats.get(t));return c.matrixAutoUpdate=!0,c}makeSingle(t){const e=this.geos[t],s=new zt(e,this.singleMats.get(t));return s.frustumCulled=!1,s}makeJelly(t){const e=new zt(this.jellyGeos[t%this.jellyGeos.length],this.jellyMat);return e.renderOrder=5,e}}function no(n,t){return`${n},${t}`}const fs=n=>n|0;function Tt(n,t,e,s,o){return we(n^49734321,fs(t)*73856093+fs(s)*83492791,fs(e)*19349663,o)}const va={reef:{staghorn:11,table:6,brain:6,seafan:7,sponge:6,kelp:0,grass:8,rock:6,glow:0},kelp:{staghorn:4,table:1,brain:3,seafan:6,sponge:5,kelp:34,grass:7,rock:6,glow:0},dropoff:{staghorn:6,table:2,brain:4,seafan:13,sponge:11,kelp:4,grass:4,rock:9,glow:0},abyss:{staghorn:0,table:0,brain:0,seafan:0,sponge:12,kelp:0,grass:0,rock:10,glow:26},vents:{staghorn:0,table:0,brain:0,seafan:0,sponge:9,kelp:0,grass:0,rock:10,glow:20}},Xe={staghorn:6,staghornGlow:2,table:5,brain:4,seafan:4,seafanGlow:2,sponge:4,kelp:3,grass:2,rock:4,rockDark:3};function Ns(n,t,e,s=1){const o=Nt,a=b=>Math.max(0,Math.round(b*s)),c=n*o,i=t*o,l=c+o/2,r=i+o/2,f=Gt(l,r,e),m=-ht(l,r,e),u=va[f],d=[],h=[],p=Math.abs(l)<60&&Math.abs(r)<60;let g=0;const w=(b,T,z,D,L,E,I,W,G)=>{for(let U=0;U<T;U++){g++;const Y=c+(.05+.9*Tt(e,n,t,g,11))*o,B=i+(.05+.9*Tt(e,n,t,g,12))*o;if(Math.hypot(Y,B)<3.2)continue;const _=ht(Y,B,e),O=-_;if(O<L||O>E||us(Y,B,e)>D)continue;const K=Math.floor(Tt(e,n,t,g,13)*Xe[b])%Xe[b];d.push({kind:b,x:Y,y:_-.05,z:B,yaw:Tt(e,n,t,g,14)*Math.PI*2,scale:I+(W-I)*Tt(e,n,t,g,15),variant:K,tint:Math.floor(Tt(e,n,t,g,16)*3)%3,species:z})}};if(w("staghorn",a(u.staghorn),"staghorn",.5,3,60,.75,1.55),w("table",a(u.table),"staghorn",.55,3,70,.7,1.45),w("brain",a(u.brain),"staghorn",.6,3,80,.75,1.6),w("seafan",a(u.seafan),"seafan",.65,5,130,.8,1.5),w("sponge",a(u.sponge),"sponge",.6,5,400,.75,1.5),w("kelp",a(u.kelp),"kelp",.55,12,78,.9,1.45),w("grass",a(u.grass),void 0,.4,4,40,.8,1.4),w("rock",a(u.rock),void 0,1,2,800,.6,1.9),u.glow>0&&(w("staghornGlow",Math.ceil(u.glow*.5*s),"staghorn",.6,60,800,.8,1.5),w("seafanGlow",Math.floor(u.glow*.5*s),"seafan",.65,60,800,.9,1.6),w("rockDark",a(4),void 0,1,60,800,.7,2)),f==="vents"&&w("rockDark",a(6),void 0,1,100,800,.7,2.4),Math.abs(l-o/2)<120&&Math.abs(r-o/2)<120){const b=new Kt(e*17+911),T=(L,E,I,W,G,U)=>{if(Math.floor(L/o)!==n||Math.floor(E/o)!==t)return;const Y=ht(L,E,e);-Y>44||d.push({kind:I,x:L,y:Y-.06,z:E,yaw:b.range(0,Math.PI*2),scale:W,variant:G,tint:b.int(3),species:U})},z=[[-5.8,4,2.1],[6.2,3.4,2.2],[-8.8,8.8,2.4],[8.8,8,2.4],[-3.8,12.4,2.2],[4.2,13.2,2.4],[-12.2,15.4,2.2],[12.2,14.2,2.2],[-1.4,20.5,2.3],[7.4,21.5,2.2],[-9.2,23,2.4],[-16.5,7.5,2.2],[16.2,8.6,2.2],[1.8,29,2.6],[-6,31,2.4],[12,29.5,2.4],[-13,-3,2],[13.5,-1.5,2],[-18,22,2.3],[19,21,2.3]];for(const[L,E,I]of z){const W=b.next()<.45;T(L,E,W?"table":"brain",W?1.55+b.next()*.5:1.4+b.next()*.6,b.int(W?5:4),"staghorn");const G=5+b.int(3),U=b.range(0,Math.PI*2);for(let Y=0;Y<G;Y++){const B=Y/G*Math.PI*2+U+b.sym()*.3,_=I*(.5+b.next()*.6),O=L+Math.cos(B)*_,K=E+Math.sin(B)*_,Z=b.next();Z<.34?T(O,K,"staghorn",1.15+b.next()*.8,b.int(6),"staghorn"):Z<.5?T(O,K,"seafan",1.3+b.next()*.65,b.int(4),"seafan"):Z<.64?T(O,K,"sponge",1.15+b.next()*.6,b.int(4),"sponge"):Z<.78?T(O,K,"brain",1+b.next()*.6,b.int(4),"staghorn"):Z<.9?T(O,K,"table",1.05+b.next()*.5,b.int(5),"staghorn"):T(O,K,"rock",1+b.next()*.8,b.int(4))}for(let Y=0;Y<3;Y++){const B=b.range(0,Math.PI*2),_=I*(1.05+b.next()*.5);T(L+Math.cos(B)*_,E+Math.sin(B)*_,"grass",1.1+b.next()*.7,b.int(2))}}const D=[["rock",-3.4,1,1.7,3],["staghorn",-2.75,1.7,1.25,5,"staghorn"],["brain",-3.95,2.1,1.45,1,"staghorn"],["seafan",-2.45,2.65,1.5,1,"seafan"],["grass",-2.2,.35,1.25,0],["grass",-4.2,.8,1.35,1],["rock",3.35,.95,1.8,3],["brain",2.65,1.75,1.5,2,"staghorn"],["table",4.05,1.95,1.35,0,"staghorn"],["staghorn",2.35,2.75,1.2,1,"staghorn"],["grass",2.05,.3,1.2,0],["grass",4.3,.65,1.3,1],["rock",-1.95,6.2,1.45,1],["staghorn",-1.6,7.1,1.15,2,"staghorn"],["grass",-2.35,5.6,1.25,1],["table",2.05,6.6,1.3,1,"staghorn"],["brain",1.75,7.7,1.25,0,"staghorn"],["grass",2.55,5.9,1.2,0],["grass",-.45,8.7,1.15,1],["staghorn",.65,9.2,1.05,0,"staghorn"]];for(const[L,E,I,W,G,U]of D)T(E,I,L,W,G,U)}const x=new Kt(e*31+(n+512)*977+(t+512)*1319+4241),S={staghorn:[3,85,.75],brain:[3,100,.85],table:[3,90,.8],seafan:[5,220,.85],sponge:[3,600,.85],kelp:[10,95,.8],grass:[3,70,.85],rock:[1,800,.95],rockDark:[1,800,.95],staghornGlow:[45,800,.85],seafanGlow:[45,800,.85]},v=(b,T,z,D,L)=>{if(T<c+1.5||T>c+o-1.5||z<i+1.5||z>i+o-1.5||Math.hypot(T,z)<3.6)return;const E=S[b]??[1,800,.9],I=ht(T,z,e),W=-I;if(W<E[0]||W>E[1]||us(T,z,e)>E[2])return;const G=Xe[b];d.push({kind:b,x:T,y:I-.05,z,yaw:x.range(0,Math.PI*2),scale:D,variant:Math.floor(x.next()*G)%G,tint:x.int(3),species:L})},y=Math.max(.35,s),A=(b,T,z,D)=>{for(const[L,E,I,W,G]of D){const U=Math.round(E*y);for(let Y=0;Y<U;Y++){const B=x.range(0,Math.PI*2),_=z*Math.sqrt(x.next());v(L,b+Math.cos(B)*_,T+Math.sin(B)*_,I+x.next()*(W-I),G)}}};if(f==="kelp")for(let b=0;b<4;b++){const T=c+(.12+.76*x.next())*o,z=i+(.12+.76*x.next())*o;A(T,z,5.2,[["kelp",5,1.05,1.65,"kelp"],["kelp",3,.85,1.3,"kelp"],["seafan",1,.85,1.35,"seafan"],["sponge",1,.9,1.4,"sponge"],["grass",1,.9,1.35,void 0],["staghorn",1,.8,1.2,"staghorn"]])}else if(f==="dropoff")for(let b=0;b<4;b++){const T=c+(.12+.76*x.next())*o,z=i+(.12+.76*x.next())*o;A(T,z,4.4,[["seafan",2,.9,1.45,"seafan"],["sponge",2,.9,1.4,"sponge"],["kelp",1,.9,1.4,"kelp"],["staghorn",1,.8,1.3,"staghorn"],["brain",1,.8,1.25,"staghorn"],["rock",1,.9,1.55,void 0]])}else if(f==="abyss")for(let b=0;b<6;b++){const T=c+(.12+.76*x.next())*o,z=i+(.12+.76*x.next())*o;A(T,z,5.2,[["seafanGlow",3,.9,1.45,"seafan"],["staghornGlow",3,.85,1.35,"staghorn"],["sponge",2,.9,1.45,"sponge"],["rockDark",2,1,1.65,void 0],["rock",1,1,1.6,void 0]])}else if(f==="vents")for(let b=0;b<5;b++){const T=c+(.12+.76*x.next())*o,z=i+(.12+.76*x.next())*o;A(T,z,4.8,[["rockDark",2,.95,1.65,void 0],["rock",1,.95,1.55,void 0],["sponge",2,.9,1.45,"sponge"],["seafanGlow",2,.85,1.3,"seafan"],["staghornGlow",2,.8,1.25,"staghorn"]])}for(const b of We){if(b.x<c||b.x>=c+o||b.z<i||b.z>=i+o)continue;const T=[[11.5,5,[["staghorn",1,.85,1.3,"staghorn"],["seafan",1,.9,1.35,"seafan"],["sponge",1,.85,1.3,"sponge"],["brain",1,.85,1.25,"staghorn"],["grass",1,.9,1.25,void 0]]],[17,6,[["table",1,.8,1.25,"staghorn"],["brain",1,.85,1.3,"staghorn"],["rock",1,.8,1.4,void 0],["grass",1,.9,1.3,void 0]]]];for(const[z,D,L]of T)for(let E=0;E<D;E++){const I=E/D*Math.PI*2+x.range(-.2,.2),W=z*x.range(.86,1.18),G=b.x+Math.sin(I)*W,U=b.z+Math.cos(I)*W;for(const[Y,B,_,O,K]of L){const Z=Math.round(B*y);for(let H=0;H<Z;H++)v(Y,G+x.sym()*2,U+x.sym()*2,_+x.next()*(O-_),K)}}}p&&Tt(e,n,t,900,3)<.9&&[["seafan","seafan",.9],["sponge","sponge",.95],["staghorn","staghorn",1.1]].forEach(([T,z,D],L)=>{for(let E=0;E<4;E++){const I=c+(.15+.7*Tt(e,n,t,950+L,10+E))*o,W=i+(.15+.7*Tt(e,n,t,950+L,20+E))*o;if(Math.hypot(I,W)<7)continue;const G=ht(I,W,e);if(!(-G>40||us(I,W,e)>.5)){d.push({kind:T,x:I,y:G-.05,z:W,yaw:Tt(e,n,t,960+L,31)*Math.PI*2,scale:D,variant:L%Math.max(1,Xe[T]-1),tint:L%3,species:z});break}}});const M=(b,T)=>Tt(e,n,t,500+b,T)+0,k=(b,T,z,D)=>{const L=l+(M(T,52)-.5)*o*.7,E=r+(M(T,53)-.5)*o*.7,I=ht(L,E,e),W=z[0]+(z[1]-z[0])*M(T,54),G=Math.floor(M(T,55)*3)%3;h.push({kind:b,x:L,y:Math.min(-1.6,I+W),z:E,scale:D,phase:M(T,56)*Math.PI*2,variant:G})},C=(b,T)=>M(b,57)<T;f==="reef"?(C(1,.8)&&k("anthias",1,[2.2,5],1),C(7,.32)&&k("anthias",7,[1.8,4.2],1.08),C(2,.55)&&k("tang",2,[1.4,3.4],1),C(3,.45)&&k("parrotfish",3,[1.2,3],1),C(4,.42)&&k("sardines",4,[2.5,6],1),C(8,.35)&&k("grouper",8,[.7,1.9],1),C(5,.14)&&k("turtle",5,[1.5,3.2],1),C(6,.06)&&k("jelly",6,[2.2,4.5],1)):f==="kelp"?(C(1,.7)&&k("sardines",1,[2.4,6],1),C(7,.3)&&k("sardines",7,[2,5],1.1),C(2,.5)&&k("barracuda",2,[2.6,5.5],1),C(3,.2)&&k("shark",3,[4,8],1),C(4,.22)&&k("turtle",4,[1.6,3.4],1),C(8,.3)&&k("anthias",8,[2,4],1),C(9,.22)&&k("grouper",9,[.8,2],1),C(5,.14)&&k("jelly",5,[2.4,5],1)):f==="dropoff"?(C(1,.26)&&k("shark",1,[5,10],1),C(2,.2)&&k("manta",2,[5,9],1),C(3,.38)&&k("jelly",3,[3,7],1.1),C(4,.3)&&k("sardines",4,[3.5,8],1),C(6,.42)&&k("barracuda",6,[3.5,7],1),C(7,.2)&&k("grouper",7,[.9,2.2],1.05),C(5,.08)&&k("turtle",5,[2,4],1)):f==="abyss"?(C(1,.8)&&k("jelly",1,[3,9],1.5),C(4,.45)&&k("jelly",4,[2.5,7],1.25),C(2,.08)&&k("shark",2,[6,12],1.15),C(3,.08)&&k("manta",3,[6,11],1.1)):(C(1,.6)&&k("jelly",1,[3,8],1.4),C(4,.3)&&k("jelly",4,[2.5,6],1.2),C(2,.06)&&k("shark",2,[6,12],1.1));let P=null;if(Tt(e,n,t,700,7)<.035){const b=l+(Tt(e,n,t,701,8)-.5)*o*.55,T=r+(Tt(e,n,t,702,9)-.5)*o*.55,z=ht(b,T,e);P={x:b,y:q(z+1.5,-760,-1.2),z:T}}return{cx:n,cz:t,biome:f,depth:m,items:d,life:h,relic:P}}const ga=14,Ht=ga*Nt,We=[{key:"hero-shrine",kind:"shrine",x:26,z:-19},{key:"hero-colonnade",kind:"colonnade",x:-15,z:45}];function es(n,t,e){if(we(e,n,t,901)>.62)return null;const s=we(e,n,t,902),o=(n+.2+.6*we(e,n,t,903))*Ht,a=(t+.2+.6*we(e,n,t,904))*Ht,c=ht(o,a,e),i=-c;let l;return i>165?l=s<.55?"vents":s<.8?"whalefall":"shrine":i>52?(l=s<.3?"whalefall":s<.6?"colonnade":s<.82?"shrine":"vents",l==="vents"&&(l="colonnade")):l=s<.55?"colonnade":"shrine",{key:`lm:${n},${t}`,gx:n,gz:t,kind:l,x:o,y:c,z:a,seed:Math.floor(we(e,n,t,905)*1e9),hero:!1}}function ss(n,t){return{key:n.key,gx:Math.floor(n.x/Ht),gz:Math.floor(n.z/Ht),kind:n.kind,x:n.x,y:ht(n.x,n.z,t),z:n.z,seed:t*13+n.x*7+n.z*3,hero:!0}}const Ms=(()=>{const n=new _o(.24,0);return n.scale(1,1.65,1),n.computeBoundingSphere(),n})(),ks=new go({color:new yt(4.6,2.15,.5)});function wa(n,t){const e=n.toTemplate("landmark"),s=ko([e],[{tpl:0,x:0,y:0,z:0}]),o=new zt(s,t);return o.frustumCulled=!0,o}function ms(n,t,e,s,o,a,c,i,l,r,f){n.blob([e,s,o],[a,c,i],2,m=>{const u=.5+.5*Math.sin(m.x*2.7+f)*Math.cos(m.z*2.3-f)+.25*Math.sin(m.y*3.6+f*2.1),d=V(l,r,Math.max(0,m.y)**1.6*.55+u*.25),h=.5+.5*Math.sin(m.x*7.3+m.y*5.1+f*1.3)*Math.cos(m.z*6.1-m.y*3.3+f);return $(d,.58+.42*u+.22*h)},void 0,void 0,m=>1+.19*Math.sin(m.x*2.5+f)*Math.cos(m.z*2.1-f*.7)+.13*Math.sin(m.y*3.3+f*1.7)+.11*Math.sin(m.z*5.4+m.x*3.9+f*.6)+.07*Math.sin(m.x*8.1+m.y*6.3+f*1.9))}function ya(n,t,e,s){const o=new Kt(t),a=new Qt,c=new St;let i=null;const l=[];let r=14;if(n==="colonnade"){r=15;const u=8.4,d=9,h=new Set([o.int(d),o.int(d)]);h.size<2&&h.add((o.int(d)+3)%d);const p=[],g=[],w=[];for(let S=0;S<d;S++){const v=S/d*j+.2,y=Math.cos(v)*u,A=Math.sin(v)*u,M=s(y,A),k=h.has(S),C=k?2.2:4.5+o.range(0,1.7);ea(a,o,[y,M+.12,A],C,k,.52),g.push(y),w.push(A),p.push(M+.12+.32+C+.5)}for(let S=0;S<d;S++){const v=(S+1)%d;if(h.has(S)||h.has(v)||o.next()>.62)continue;const y=o.range(.1,.3);a.tube([g[S],p[S]+y,w[S]],[g[v],p[v]+y+o.range(-.18,.18),w[v]],.48,.46,4,V(F.stone,F.stoneAlgae,.25),V(F.stone,F.stoneAlgae,.35))}for(let S=0;S<4;S++){const v=o.range(0,j),y=o.range(3.2,10.5),A=Math.cos(v)*y,M=Math.sin(v)*y,k=s(A,M),C=o.range(0,j),P=o.range(1.1,1.8),b=A+Math.cos(C)*P,T=M+Math.sin(C)*P;a.tube([A,k+.36,M],[b,s(b,T)+.4,T],.42,.4,10,V(F.stone,F.stoneAlgae,.55),F.stoneAlgae)}const x=s(0,0);a.tube([0,x-.6,0],[0,x+.28,0],2.3,2.15,16,$(F.stone,.6),V(F.stone,F.stoneAlgae,.4)),a.tube([0,x+.28,0],[0,x+.5,0],1.7,1.62,16,V(F.stone,F.stoneAlgae,.35),F.stone),i=new J(0,x+2.1,0)}else if(n==="vents"){r=17;const u=6;for(let h=0;h<u;h++){const p=h/u*j+o.range(-.4,.4),g=h===0?.4:o.range(2,7.2),w=Math.cos(p)*g,x=Math.sin(p)*g;let S=s(w,x);const v=h===0?o.range(6.2,7.4):o.range(2.6,5.4),y=h===0?6:4,A=h===0?1.15:o.range(.6,.95);let M=w,k=x,C=S-.8;for(let T=0;T<y;T++){const z=T/y,D=(T+1)/y,L=A*(1-.66*z)*(1+.35*Math.sin(z*Math.PI)),E=A*(1-.66*D)*(1+.35*Math.sin(D*Math.PI)),I=(v+.8)/y,W=o.sym()*.34*(.3+D),G=o.sym()*.34*(.3+D),U=M+W,Y=k+G,B=T===y-1?S+v:C+I,_=V(V(F.basalt,F.ochre,.15+.3*z),F.pale,Math.pow(z,2.2)*.5),O=V(V(F.basalt,F.ochre,.15+.3*D),F.pale,Math.pow(D,2.2)*.5);a.tube([M,C,k],[U,B,Y],L,E,8,_,O),M=U,k=Y,C=B}const P=A*.34*1.6;a.tube([M,C-.35,k],[M,C+.12,k],P*1.25,P*1.05,8,V(F.pale,F.ochre,.35),F.pale),a.tube([M,C+.14,k],[M,C-.55,k],P*.82,P*.45,8,[.02,.02,.02],[.02,.02,.02],0,0,[2.8,.85,.14],[.25,.05,.01]),l.push(new J(M,C+.1,k));const b=4+o.int(5);for(let T=0;T<b;T++){const z=o.range(0,j),D=A*o.range(.9,1.9),L=w+Math.cos(z)*D,E=x+Math.sin(z)*D,I=s(L,E)-.1,W=o.range(.55,1.15),G=o.range(-.14,.14);a.tube([L,I,E],[L+G,I+W,E+o.sym()*.12],.04,.034,4,Et(196,188,168),Et(226,214,190)),a.tube([L+G,I+W,E+o.sym()*.03],[L+G*1.1,I+W+.16,E+o.sym()*.03],.05,.035,4,Et(206,42,44),Et(236,72,60),0,0,[.4,.05,.03],[.55,.06,.04])}}s(0,0);for(let h=0;h<7;h++){const p=o.range(0,j),g=o.range(2.5,9),w=Math.cos(p)*g,x=Math.sin(p)*g;ms(a,o,w,s(w,x)+.2,x,o.range(.35,.9),o.range(.25,.6),o.range(.35,.9),F.basalt,F.ochre,o.range(0,9))}const d=l[0];i=new J(d.x+1.9,s(d.x+1.9,d.z)+1.7,d.z+.6)}else if(n==="whalefall"){r=14;for(let g=0;g<11;g++){const w=g/10,x=-5.2+w*11,S=Math.sin(w*Math.PI*1.15-.4)*1.15,v=s(x,S),y=.62-.3*w+.1*Math.sin(w*Math.PI),A=V(F.boneDark,F.bone,.35+.5*w+.15*Math.sin(g*2.3));a.blob([x,v+y*.62,S],[y*.72,y*.86,y*1.02],1,M=>$(A,.72+.36*Math.max(0,M.y)),void 0,0),a.tube([x,v+y*1.2,S],[x-.22,v+y*1.2+.6+y*.5,S+o.sym()*.1],.11,.045,5,A,F.bone)}const u=8;for(let g=0;g<u;g++){const w=g/(u-1),x=-3.9+w*7.8,S=Math.sin((x+5.2)/11*Math.PI*1.15-.4)*1.15,v=s(x,S),y=2.1+1.25*Math.sin(w*Math.PI)+o.range(-.15,.15);eo(a,o,[x,v+.5,S],1,y,1.75+o.range(0,.35)),eo(a,o,[x,v+.5,S],-1,y*o.range(.88,1.04),1.75+o.range(0,.35))}const d=-7,h=Math.sin((-7+5.2)/11*Math.PI*1.15-.4)*1.15,p=s(d,h);a.blob([d,p+.85,h],[1.75,.75,.72],2,g=>$(V(F.boneDark,F.bone,.55+.3*g.y),.82+.25*Math.sin(g.x*5)),void 0,0,g=>1+.1*Math.sin(g.x*3.3+g.z*2.7));for(const g of[-1,1])a.tube([d-1.3,p+.45,h+g*.5],[d+2.2,p+.28,h+g*.62],.16,.09,6,F.bone,V(F.bone,F.boneDark,.4));for(let g=0;g<3;g++){const w=-3+g*3.2+o.sym(),x=o.sym()*2.5;a.blob([w,s(w,x)+.06,x],[o.range(1.2,2.2),.12,o.range(1,1.8)],1,S=>$(Et(212,206,186),.45+.25*S.y),void 0,0)}for(let g=0;g<5;g++){const w=o.range(0,j),x=o.range(3.5,8.5),S=Math.cos(w)*x,v=Math.sin(w)*x,y=o.range(0,j),A=o.range(.6,1.3);a.tube([S,s(S,v)+.14,v],[S+Math.cos(y)*A,s(S+Math.cos(y)*A,v+Math.sin(y)*A)+.16,v+Math.sin(y)*A],.1,.04,5,F.boneDark,F.bone)}i=new J(.3,s(.3,2.3)+1.25,2.3)}else{r=13,ms(a,o,-2.05,s(-2.05,-.1)+1.4,-.1,1.75,2.25,1.6,Et(96,102,114),Et(142,150,166),1.7),ms(a,o,2.2,s(2.2,.2)+1.28,.2,1.65,2,1.5,Et(88,94,106),Et(132,140,156),4.1);const u=s(0,.4);a.blob([0,u+.15,.55],[1.45,.55,1.15],1,p=>$(Et(108,112,122),.6+.3*Math.max(0,p.y)),void 0,0);const d=[.16,.8,1.16],h=[1.45,.66,.13];for(let p=0;p<22;p++){const g=o.range(0,j),w=o.range(.2,1),x=[Math.cos(g)*(1-w*.5),w+.18,Math.sin(g)*(1-w*.5)+.45],S=Math.cos(g)*o.range(.05,.85),v=u+.3+o.range(0,.9),y=.65+Math.sin(g)*o.range(.05,.55),A=p%5===0;so(a,[S,v,y],x,o.range(.75,2.35),o.range(.08,.2),A?Et(255,196,110):F.crystal,A?h:d)}for(let p=0;p<10;p++){const g=o.range(0,j),w=o.range(2.4,4.6),x=Math.cos(g)*w,S=Math.sin(g)*w;so(a,[x,s(x,S)-.1,S],[o.sym()*.6,1,o.sym()*.6],o.range(.45,1.05),o.range(.07,.13),F.crystal,[.09,.46,.68])}i=new J(0,u+1.85,1.05)}const f=wa(a,e);c.add(f);let m=null;return i&&(m=new zt(Ms,ks),m.position.copy(i),c.add(m)),{group:c,relic:m,relicLocal:i,emitters:l,radius:r}}function Et(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}const ao=[[1,1,1],[1.07,1,.93],[.93,1,1.08]],io={anthias:{rx:3.4,ry:.7,rz:2.8,speed:.3,bank:.05},sardines:{rx:5,ry:.9,rz:4,speed:.27,bank:.08},tang:{rx:3.6,ry:.6,rz:3,speed:.24,bank:.05},parrotfish:{rx:3,ry:.5,rz:2.6,speed:.22,bank:.1},barracuda:{rx:5.4,ry:.8,rz:4.2,speed:.33,bank:.07}},ba={manta:{rx:[10,15],ry:1.4,rz:[7,11],speed:.25,bank:.3,radius:15},shark:{rx:[11,17],ry:2,rz:[8,13],speed:.36,bank:.22,radius:14},turtle:{rx:[3.5,6],ry:.6,rz:[3,5.5],speed:.2,bank:.14,radius:11},jelly:{rx:[1.2,2.6],ry:1.1,rz:[1.2,2.6],speed:.22,bank:0,radius:6.5},grouper:{rx:[1.6,3],ry:.25,rz:[1.2,2.4],speed:.16,bank:.05,radius:7}},To=[{id:"hero:kelp-anthias",kind:"anthias",anchor:[-138.3,-16,-78],rx:2,ry:.45,rz:1.7,speed:.3,dir:1,phase:.3,scale:1.05,bank:.05},{id:"hero:kelp-tang",kind:"tang",anchor:[-144.8,-15.3,-81.7],rx:2,ry:.4,rz:1.6,speed:.24,dir:-1,phase:2.1,scale:1,bank:.05},{id:"hero:kelp-barracuda",kind:"barracuda",anchor:[-143.1,-14.2,-75.3],rx:4.2,ry:.6,rz:3.4,speed:.3,dir:1,phase:2.6,scale:1,bank:.07}];class xa{scene=new mo;shared;seed;life;kit;terrainMat;kitMat;cells=new Map;landmarks=new Map;heroes=[];collected=new Set;landmarkMat;chunkRadius=3;density=1;constructor(t,e,s,o=1){this.shared=t,this.seed=e,this.chunkRadius=s,this.density=o,this.kit=sa(e),this.life=new ma(t),this.terrainMat=hn(t),this.kitMat=Hs(t,1),this.landmarkMat=Hs(t,0),this.buildHeroes()}buildHeroes(){const t=(e,s,o,a,c,i,l,r,f,m,u,d)=>{const h=this.createEntity(e,this.seed+s.length*131,u,s,o,a,c,i,l,r,f,m,d,!0);h&&this.heroes.push(h)};t("manta","hero:manta",[-4,-4.9,20],8,1,6,.24,-1,1.15,1,0,.3),t("whale","hero:whale",[30,-8.5,92],30,1.1,20,.06,1,2.6,1,0,.06),t("turtle","hero:turtle",[6.2,-6.9,11.5],4,.6,4.4,.2,1,.4,1,0,.14),t("anthias","hero:anthias",[-1.9,-6.2,1.9],2.2,.55,1.8,.3,1,.5,1.1,0,.05),t("sardines","hero:sardines",[5.5,-5.4,30],4.6,.8,3.8,.26,-1,1.9,1,0,.08),t("tang","hero:tang",[7,-6.2,13.5],3.2,.5,2.6,.24,1,4,1,0,.05),t("parrotfish","hero:parrotfish",[4.4,-7.2,11],2.6,.4,2.2,.22,-1,2.2,1,0,.1),t("sardines","hero:sardines2",[3.6,-5.9,3.4],2.6,.7,2.2,.27,-1,1.4,1.15,0,.08),t("anthias","hero:anthias2",[-.8,-7,16],2.4,.5,2,.35,-1,2.4,1.05,0,.05),t("barracuda","hero:barracuda",[7.6,-6.9,16.5],6,.8,4.6,.3,-1,.9,1,0,.07),t("grouper","hero:grouper",[4.2,-8.6,9.5],2.2,.25,1.8,.16,1,.7,1,0,.05),t("turtle","hero:turtle2",[-9,-7.4,26],5,.6,4.2,.17,-1,2,1,0,.14),t("shark","hero:shark",[24,-14,58],14,2.2,9,.34,1,1.2,1.05,0,.22);for(const e of To)t(e.kind,e.id,e.anchor,e.rx,e.ry,e.rz,e.speed,e.dir,e.phase,e.scale,0,e.bank);this.updateEntities(0)}createEntity(t,e,s,o,a,c,i,l,r,f,m,u,d,h){let p,g=!1;t==="sardines"||t==="anthias"||t==="tang"||t==="parrotfish"||t==="barracuda"?(p=this.life.makeSchool(t,e),g=!0):t==="jelly"?p=this.life.makeJelly(s):p=this.life.makeSingle(t),p.rotation.order="YXZ",u!==1&&p.scale.setScalar(u),p.frustumCulled=!0;const w=h&&t==="manta"?15:h&&t==="whale"?26:Ge.get(t)?.radius??8,x={kind:t,speciesId:t,id:o,mesh:p,anchor:new J(a[0],a[1],a[2]),rx:c,ry:i,rz:l,speed:r,dir:f,phase:m,bank:d,radius:w,ownGeo:g,hero:h};return this.scene.add(p),x}setStreaming(t,e,s){const o=e!==this.density;this.chunkRadius=t,this.density=e;const a=Math.floor(s.x/Nt),c=Math.floor(s.z/Nt);for(const[i,l]of this.cells){const r=Math.max(Math.abs(l.cx-a),Math.abs(l.cz-c));(o||r>t)&&this.dropCell(i)}}update(t,e,s=2,o=!1){const a=this.chunkRadius,c=Math.floor(t.x/Nt),i=Math.floor(t.z/Nt);for(const[h,p]of this.cells)Math.max(Math.abs(p.cx-c),Math.abs(p.cz-i))>a+1&&this.dropCell(h);const l=[];for(let h=-a;h<=a;h++)for(let p=-a;p<=a;p++){const g=c+p,w=i+h;this.cells.has(no(g,w))||l.push([g,w,p*p+h*h])}l.sort((h,p)=>h[2]-p[2]);const r=o?l.length:Math.min(s,l.length);for(let h=0;h<r;h++)this.buildCell(l[h][0],l[h][1]);const f=new Map;for(const h of We){const p=ss(h,this.seed);Math.hypot(p.x-t.x,p.z-t.z)<620&&f.set(p.key,p)}const m=Math.floor(t.x/Ht),u=Math.floor(t.z/Ht);for(let h=-1;h<=1;h++)for(let p=-1;p<=1;p++){const g=es(m+h,u+p,this.seed);g&&Math.hypot(g.x-t.x,g.z-t.z)<580&&f.set(g.key,g)}for(const[h,p]of this.landmarks){const g=Math.hypot(p.site.x-t.x,p.site.z-t.z);!f.has(h)&&g>720&&this.dropLandmark(h)}let d=0;for(const[h,p]of f)if(!this.landmarks.has(h)){if(!o&&d>=1)break;this.buildLandmarkSite(p),d++}this.updateEntities(e)}updateEntities(t){const e=s=>{const o=s.mesh,a=s.phase+t*s.speed*s.dir;if(s.kind==="jelly"){o.position.set(s.anchor.x+Math.cos(a)*s.rx,s.anchor.y+Math.sin(t*.35+s.phase)*s.ry,s.anchor.z+Math.sin(a)*s.rz),o.rotation.y=t*.06+s.phase;return}const c=Math.cos(a),i=Math.sin(a);o.position.set(s.anchor.x+c*s.rx,s.anchor.y+Math.sin(t*.42+s.phase*1.3)*s.ry,s.anchor.z+i*s.rz);const l=-i*s.rx*s.dir,r=c*s.rz*s.dir;o.rotation.y=Math.atan2(l,r),o.rotation.x=Math.sin(t*.3+s.phase)*.06,o.rotation.z=Math.sin(a*2+s.phase)*s.bank*s.dir};for(const s of this.heroes)e(s);for(const s of this.cells.values())for(const o of s.entities)e(o);for(const s of this.cells.values()){const o=s.relic;o&&(o.mesh.position.y=o.baseY+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}for(const s of this.landmarks.values()){const o=s.relic;o&&s.build.relic&&s.build.relicLocal&&(o.mesh.position.y=s.build.relicLocal.y+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}}buildCell(t,e){const s=no(t,e);if(this.cells.has(s))return;const o=t*Nt+Nt/2,a=e*Nt+Nt/2,c=Math.hypot(o,a)<330?1.45:1,i=Ns(t,e,this.seed,this.density*c),l=jn(t,e,this.seed),r=new zt(l,this.terrainMat);r.matrixAutoUpdate=!1,r.updateMatrix(),this.scene.add(r);let f=null;if(i.items.length>0){const d=i.items.map(p=>{const g=this.kit.ids[p.kind],w=g[p.variant%g.length],x=p.kind==="rock"||p.kind==="rockDark";return{tpl:w,x:p.x,y:p.y,z:p.z,yaw:p.yaw,scale:p.scale,tint:ao[p.tint]??ao[0],swayMul:x?0:1}}),h=ko(this.kit.templates,d);f=new zt(h,this.kitMat),f.matrixAutoUpdate=!1,f.updateMatrix(),this.scene.add(f)}const m=[];i.life.forEach((d,h)=>{const p=t*73856093^e*19349663^h*83492791^this.seed;let g,w,x,S,v;if(d.kind in io){const M=io[d.kind];g=M.rx,w=M.ry,x=M.rz,S=M.speed,v=M.bank}else{const M=ba[d.kind];g=M.rx[0]+(M.rx[1]-M.rx[0])*((p>>>8)%100)/100,x=M.rz[0]+(M.rz[1]-M.rz[0])*((p>>>16)%100)/100,w=M.ry,S=M.speed,v=M.bank}const y=p&1?-1:1,A=this.createEntity(d.kind,p,d.variant,`cell:${s}:${h}`,[d.x,d.y,d.z],g,w,x,S,y,d.phase,d.scale,v,!1);A&&m.push(A)});let u=null;if(i.relic){const d=new zt(Ms,ks.clone());d.position.set(i.relic.x,i.relic.y,i.relic.z);const h=`relic:cell:${s}`;d.visible=!this.collected.has(h),this.scene.add(d),u={mesh:d,baseY:i.relic.y,x:i.relic.x,y:i.relic.y,z:i.relic.z,id:h,phase:t*1.3+e*2.1}}this.cells.set(s,{cx:t,cz:e,key:s,plan:i,terrain:r,scatter:f,entities:m,relic:u})}dropCell(t){const e=this.cells.get(t);if(e){this.scene.remove(e.terrain),e.terrain.geometry.dispose(),e.scatter&&(this.scene.remove(e.scatter),e.scatter.geometry.dispose());for(const s of e.entities)this.scene.remove(s.mesh),s.ownGeo&&s.mesh.geometry.dispose();e.relic&&(this.scene.remove(e.relic.mesh),e.relic.mesh.material.dispose()),this.cells.delete(t)}}buildLandmarkSite(t){if(this.landmarks.has(t.key))return;const e=(c,i)=>ht(t.x+c,t.z+i,this.seed)-t.y,s=ya(t.kind,t.seed,this.landmarkMat,e);s.group.position.set(t.x,t.y,t.z),this.scene.add(s.group);let o=null;if(s.relic&&s.relicLocal){const c=`relic:${t.key}`;s.relic.material=ks.clone(),s.relic.visible=!this.collected.has(c),o={mesh:s.relic,baseY:s.relicLocal.y,id:c,phase:t.seed%6.28}}const a=Rs.get(t.kind);this.landmarks.set(t.key,{site:t,build:s,relic:o,radius:a?.radius??20})}dropLandmark(t){const e=this.landmarks.get(t);e&&(this.scene.remove(e.build.group),e.build.group.traverse(s=>{if(s.isMesh){const o=s;o.geometry!==Ms&&o.geometry.dispose()}}),this.landmarks.delete(t))}ensureLandmark(t){this.buildLandmarkSite(t)}discoverablesNear(t,e,s,o=38){const a=[],c=(i,l,r,f,m,u,d)=>{const h=Math.hypot(f-t,m-e,u-s);h<=o+d&&a.push({id:i,speciesId:l,kind:r,x:f,y:m,z:u,radius:d,dist:h})};for(const i of this.heroes)c(i.id,i.speciesId,"species",i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,i.radius);for(const i of this.cells.values()){const l=new Set;for(const r of i.plan.items){if(!r.species||l.has(r.species))continue;l.add(r.species);const f=Ge.get(r.species);f&&c(`sp:${i.key}:${r.species}`,r.species,"species",r.x,r.y+.8,r.z,f.radius)}for(const r of i.entities)c(r.id,r.speciesId,"species",r.mesh.position.x,r.mesh.position.y,r.mesh.position.z,r.radius);i.relic&&!this.collected.has(i.relic.id)&&c(i.relic.id,"relic","relic",i.relic.x,i.relic.mesh.position.y,i.relic.z,3.4)}for(const i of this.landmarks.values()){c(`lm:${i.site.key}`,i.site.kind,"landmark",i.site.x,i.site.y+2.5,i.site.z,i.radius);const l=i.relic;l&&i.build.relic&&i.build.relicLocal&&!this.collected.has(l.id)&&c(l.id,"relic","relic",i.site.x+i.build.relicLocal.x,i.site.y+l.mesh.position.y,i.site.z+i.build.relicLocal.z,3.2)}return a.sort((i,l)=>i.dist-l.dist),a}collectRelic(t){this.collected.add(t);for(const e of this.cells.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1);for(const e of this.landmarks.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1)}markCollected(t){for(const e of t)this.collected.add(e)}ventEmitters(){const t=[];for(const e of this.landmarks.values())e.site.kind==="vents"&&e.build.emitters.forEach((s,o)=>{t.push({x:e.site.x+s.x,y:e.site.y+s.y,z:e.site.z+s.z,strength:o===0?1.4:1,seed:e.site.seed+o*17})});return t}findLandmark(t,e,s){let o=null,a=1/0;const c=r=>{if(!r||r.kind!==t)return;const f=Math.hypot(r.x-e,r.z-s);f<a&&(a=f,o=r)};for(const r of We)c(ss(r,this.seed));const i=Math.floor(e/Ht),l=Math.floor(s/Ht);for(let r=0;r<=6;r++)for(let f=-r;f<=r;f++)for(let m=-r;m<=r;m++)Math.max(Math.abs(m),Math.abs(f))===r&&c(es(i+m,l+f,this.seed));return o}stats(){let t=this.heroes.length,e=0;for(const s of this.cells.values())t+=s.entities.length,e+=s.plan.items.length;return{cells:this.cells.size,landmarks:this.landmarks.size,entities:t,scatterInstances:e}}}const je=70;class Ma{surface;surfaceMat;shafts;shaftsMat;plankton;planktonMat;constructor(t,e,s,o=7){this.surfaceMat=bn(t);const a=new vo(1500,1500,1,1);if(a.rotateX(-Math.PI/2),this.surface=new zt(a,this.surfaceMat),this.surface.frustumCulled=!1,this.surface.renderOrder=-2,s>0){const u=new Kt(o*53+9),d=new Uo;d.setAttribute("position",new X(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),d.setIndex([0,1,2,0,2,3]);const h=new Float32Array(s*2),p=new Float32Array(s*4);for(let g=0;g<s;g++)h[g*2]=u.range(-je,je),h[g*2+1]=u.range(-je,je),p[g*4]=u.range(2.4,5.6),p[g*4+1]=u.range(44,76),p[g*4+2]=u.range(0,1),p[g*4+3]=u.range(-.22,.22);d.setAttribute("aBase",new qs(h,2)),d.setAttribute("aParams",new qs(p,4)),d.instanceCount=s,this.shaftsMat=kn(t),this.shafts=new zt(d,this.shaftsMat),this.shafts.frustumCulled=!1,this.shafts.renderOrder=3}else this.shafts=null,this.shaftsMat=null;this.planktonMat=An(t);const c=new Zt,i=new Kt(o*191+3),l=new Float32Array(e*3),r=new Float32Array(e*3),f=new Float32Array(e),m=new Float32Array(e);for(let u=0;u<e;u++){l[u*3]=i.range(-23,23),l[u*3+1]=i.range(-23,23),l[u*3+2]=i.range(-23,23);const d=i.next()<.24;if(m[u]=d?1:0,f[u]=d?i.range(.016,.04):i.range(.012,.05),d){const h=i.next()<.25;r[u*3]=h?.42:.1,r[u*3+1]=.62,r[u*3+2]=h?.9:.78}else{const h=i.range(.55,.95);r[u*3]=.72*h,r[u*3+1]=.88*h,r[u*3+2]=1*h}}c.setAttribute("position",new X(l,3)),c.setAttribute("aColor",new X(r,3)),c.setAttribute("aSize",new X(f,1)),c.setAttribute("aKind",new X(m,1)),c.boundingSphere=new wo(new J,1e9),this.plankton=new yo(c,this.planktonMat),this.plankton.frustumCulled=!1,this.plankton.renderOrder=4}addTo(t){t.add(this.surface),this.shafts&&t.add(this.shafts),t.add(this.plankton)}update(t,e,s,o){if(this.surface.position.set(t.position.x,0,t.position.z),this.surface.updateMatrix(),this.shaftsMat){const a=Math.exp(-Math.max(0,e)*.032);this.shaftsMat.uniforms.uShaftAlpha.value=.95*a*(o?.6:1),this.shafts&&(this.shafts.visible=a>.02)}this.planktonMat.uniforms.uDiveOn.value=s}}class ka{points;max;pos;col;size;alpha;kind;vx;vy;vz;life;maxLife;grow;seed;cursor=0;rng=new Kt(90210);geo;attrPos;attrCol;attrSize;attrAlpha;active=0;constructor(t,e=520){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.kind=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.vz=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.seed=new Float32Array(e),this.geo=new Zt,this.attrPos=new X(this.pos,3),this.attrCol=new X(this.col,3),this.attrSize=new X(this.size,1),this.attrAlpha=new X(this.alpha,1),this.attrPos.setUsage(Ye),this.attrCol.setUsage(Ye),this.attrSize.setUsage(Ye),this.attrAlpha.setUsage(Ye),this.geo.setAttribute("position",this.attrPos),this.geo.setAttribute("aColor",this.attrCol),this.geo.setAttribute("aSize",this.attrSize),this.geo.setAttribute("aAlpha",this.attrAlpha),this.geo.setAttribute("aKind",new X(this.kind,1)),this.geo.boundingSphere=new wo(new J,1e9);const s=Pn(t);this.points=new yo(this.geo,s),this.points.frustumCulled=!1,this.points.renderOrder=7}spawn(t,e,s,o,a,c,i,l,r,f,m,u,d=1,h=0){const p=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[p*3]=e,this.pos[p*3+1]=s,this.pos[p*3+2]=o,this.col[p*3]=f,this.col[p*3+1]=m,this.col[p*3+2]=u,this.size[p]=l,this.alpha[p]=d,this.kind[p]=t,this.vx[p]=a,this.vy[p]=c,this.vz[p]=i,this.life[p]=r,this.maxLife[p]=r,this.grow[p]=h,this.seed[p]=this.rng.next()*100,this.active=Math.min(this.max,this.active+1)}bubble(t,e,s,o=0,a=.8,c=0,i=.2,l=5){this.spawn(0,t,e,s,o+this.rng.sym()*.15,a+this.rng.range(-.1,.25),c+this.rng.sym()*.15,i,l,.55,.82,.95,.85,.04)}bubbleBurst(t,e,s,o,a=0,c=.6,i=0,l=.7){for(let r=0;r<o;r++)this.bubble(t+this.rng.sym()*.15,e+this.rng.sym()*.12,s+this.rng.sym()*.15,a+this.rng.sym()*l,c+this.rng.range(0,.6),i+this.rng.sym()*l,this.rng.range(.1,.3),this.rng.range(2.5,5))}sparks(t,e,s,o,a=[1.4,.85,.3]){for(let c=0;c<o;c++){const[i,l,r]=this.rng.unit(),f=this.rng.range(.6,2.4);this.spawn(2,t,e,s,i*f,l*f+.5,r*f,this.rng.range(.14,.34),this.rng.range(.9,2),a[0],a[1],a[2],.95,-.04)}}smokeAcc=new Map;feedVents(t,e,s,o,a,c){for(const i of t){if(Math.hypot(i.x-e,i.y-s,i.z-o)>85)continue;let r=this.smokeAcc.get(i.seed)??0;for(r+=a*13*i.strength;r>=1;){r-=1;const f=this.rng.sym()*.22,m=this.rng.sym()*.22,u=this.rng.next()<.35,d=this.rng.range(4.5,8),h=u?.21:.05,p=u?.12:.062,g=u?.075:.082;this.spawn(1,i.x+f,i.y+.1,i.z+m,this.rng.sym()*.12+Math.sin(c*.4+i.seed)*.1,this.rng.range(1.1,2.1),this.rng.sym()*.12+Math.cos(c*.33+i.seed)*.1,this.rng.range(.62,1.12),d,h,p,g,u?.55:.46,.28),this.rng.next()<.12&&this.spawn(2,i.x+f,i.y+.2,i.z+m,this.rng.sym()*.3,this.rng.range(1,2.2),this.rng.sym()*.3,.12,1.6,2.2,.75,.2,.9,0)}this.smokeAcc.set(i.seed,r)}}update(t){if(this.active===0)return;let e=!1;for(let s=0;s<this.max;s++){if(this.life[s]<=0){this.alpha[s]!==0&&(this.alpha[s]=0);continue}e=!0,this.life[s]-=t;const o=this.kind[s],a=1-Math.max(0,this.life[s])/this.maxLife[s],c=this.seed[s];if(o===0){const i=Math.sin(this.life[s]*5.2+c)*.34;this.vx[s]*=1-1.6*t,this.vz[s]*=1-1.6*t,this.vy[s]+=(1.15-this.vy[s])*Math.min(1,t*2.2),this.pos[s*3]+=(this.vx[s]+i*.35)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(this.life[s]*4.1+c)*.2)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*12)*Math.min(1,(1-a)*6)*.8,this.pos[s*3+1]>-.05&&(this.life[s]=0)}else o===1?(this.vy[s]+=(.35- -this.vy[s])*0,this.vy[s]*=1-.22*t,this.pos[s*3]+=(this.vx[s]+Math.sin(a*5+c)*.16)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(a*4+c)*.16)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*7)*Math.pow(Math.max(0,1-a),1.3)*.55):(this.vx[s]*=1-2.2*t,this.vy[s]=this.vy[s]*(1-2*t)+.15*t,this.vz[s]*=1-2.2*t,this.pos[s*3]+=this.vx[s]*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=this.vz[s]*t,this.alpha[s]=Math.pow(Math.max(0,1-a),1.6));this.life[s]<=0&&(this.alpha[s]=0)}e||(this.active=0),this.attrPos.needsUpdate=!0,this.attrCol.needsUpdate=!0,this.attrSize.needsUpdate=!0,this.attrAlpha.needsUpdate=!0}}function Bt(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}class Ta{group=new St;legL=new St;legR=new St;kneeL=new St;kneeR=new St;finL=new St;finR=new St;armL=new St;armR=new St;foreL=new St;foreR=new St;torso=new St;head=new St;handLight=new qo;kitMat;lensMat;computerMat;lightPos=new J;lightDir=new J(0,0,1);disposables=[];constructor(t){this.group.rotation.order="YXZ";const e=(P,b={})=>({color:P,...b}),s={wetsuit:e(Bt(25,34,47),{rimColor:[.2,.42,.58],rimStrength:.18,specStrength:.14,specPower:32}),suitPanel:e(Bt(16,70,88),{rimColor:[.2,.5,.58],rimStrength:.22,specStrength:.26,specPower:36}),bcd:e(Bt(44,50,58),{rimColor:[.24,.42,.52],rimStrength:.24,specStrength:.3,specPower:30}),bcdTrim:e(Bt(150,108,44),{rimColor:[.4,.34,.2],rimStrength:.2,specStrength:.3,specPower:30}),skin:e(Bt(192,138,102),{rimColor:[.4,.3,.22],rimStrength:.14,specStrength:.18,specPower:22}),tank:e(Bt(86,94,98),{rimColor:[.3,.42,.5],rimStrength:.16,specStrength:.5,specPower:46}),metal:e(Bt(164,172,180),{rimColor:[.5,.58,.66],rimStrength:.35,specStrength:.75,specPower:64}),rubber:e(Bt(16,18,22),{rimColor:[.18,.28,.36],rimStrength:.26,specStrength:.26,specPower:30}),glass:e(Bt(26,86,104),{rimColor:[.45,.9,1],rimStrength:.85,specStrength:1,specPower:90}),fins:e(Bt(16,58,86),{rimColor:[.2,.5,.68],rimStrength:.07,specStrength:.03,specPower:90}),finsTip:e(Bt(34,104,132),{rimColor:[.26,.56,.72],rimStrength:.06,specStrength:.03,specPower:90})};this.lensMat=Xs(t,{color:[.015,.022,.03],emissive:[0,0,0],rimStrength:.7}),this.computerMat=Xs(t,{color:[.01,.02,.03],emissive:[.12,1.1,1.5],rimStrength:.1}),this.kitMat=En(t),this.disposables.push(this.kitMat,this.lensMat,this.computerMat);const o=(P,b,T,z=0,D=0,L=0)=>{const E=!T.isMaterial,I=new zt(b,E?this.kitMat:T);return E&&(I.userData.look=T),I.position.set(z,D,L),P.add(I),this.disposables.push(b),I},a=(P,b,T,z,D,L,E,I=1,W=1)=>{const G=o(P,new cs(b,T,6,14),z,D,L,E);return G.rotation.x=Math.PI/2,G.scale.set(I,1,W),G};this.group.add(this.torso),a(this.torso,.165,.34,s.wetsuit,0,0,.14,1.15,.86),a(this.torso,.178,.2,s.bcd,0,.012,.22,1.18,.95);for(const P of[-1,1])o(this.torso,new Dt(.035,.11,.24),s.suitPanel,P*.2,0,.2);for(const P of[-1,1]){o(this.torso,new _t(.084,14,10),s.bcd,P*.19,.02,.355).scale.set(1,.8,1.06);const T=o(this.torso,new Dt(.052,.024,.3),s.rubber,P*.105,.168,.2);T.rotation.x=.06}o(this.torso,new Dt(.3,.035,.045),s.bcdTrim,0,-.158,.3),o(this.torso,new Dt(.05,.045,.055),s.metal,.04,-.17,.3),o(this.torso,new Vt(.13,.018,6,16,Math.PI*.95),s.rubber,-.16,-.06,.26).rotation.set(Math.PI/2,.25,.5);const i=o(this.torso,new Rt(.024,.024,.05,10),s.metal,-.17,-.165,.36);i.rotation.x=Math.PI/2,a(this.torso,.152,.14,s.wetsuit,0,-.005,-.16,1.14,.88),o(this.torso,new Vt(.17,.028,8,22),s.rubber,0,-.004,-.13).scale.set(1.12,.88,1),o(this.torso,new Dt(.062,.042,.06),s.metal,0,-.155,-.13);for(const P of[-1,1]){const b=o(this.torso,new cs(.036,.07,4,10),s.bcd,P*.185,-.02,-.13);b.rotation.x=Math.PI/2}o(this.torso,new Dt(.31,.026,.32),s.bcd,0,.162,.19);for(const P of[-1,1]){a(this.torso,.058,.56,s.tank,P*.074,.226,.14,1,1);for(const L of[.05,.3])o(this.torso,new Vt(.062,.01,6,16),s.metal,P*.074,.226,L).scale.set(1,1,1.4);const b=o(this.torso,new Rt(.0595,.0595,.026,14),s.rubber,P*.074,.226,-.02);b.rotation.x=Math.PI/2;const T=o(this.torso,new Rt(.022,.026,.07,10),s.metal,P*.074,.226,.498);T.rotation.x=Math.PI/2;const z=o(this.torso,new Rt(.029,.029,.018,12),s.metal,P*.074,.226,.538);z.rotation.x=Math.PI/2;const D=o(this.torso,new Rt(.013,.013,.022,8),s.rubber,P*.074,.226,.54);D.rotation.x=Math.PI/2}const r=o(this.torso,new Rt(.018,.018,.105,10),s.metal,0,.226,.5);r.rotation.z=Math.PI/2;const f=o(this.torso,new Rt(.032,.028,.082,12),s.metal,0,.276,.5);f.rotation.x=Math.PI/2,o(this.torso,new Rt(.042,.042,.03,14),s.rubber,0,.279,.496),o(this.torso,new Vt(.16,.017,6,20,Math.PI*.95),s.rubber,.12,.16,.51).rotation.set(Math.PI/2,.5,Math.PI*.42),this.head.position.set(0,.03,.575),this.torso.add(this.head),a(this.head,.056,.05,s.wetsuit,0,-.005,-.06,1.1,.95),o(this.head,new _t(.118,20,16),s.wetsuit,0,.005,0).scale.set(.94,.98,1.08),o(this.head,new _t(.07,14,12),s.skin,0,-.04,.06).scale.set(1,.82,.9),o(this.head,new Vt(.082,.018,8,24),s.rubber,0,.012,.1).scale.set(1.16,.84,1.15),o(this.head,new _t(.092,20,14),s.glass,0,.012,.088).scale.set(1.1,.78,.62);const g=o(this.head,new Dt(.13,.024,.03),s.rubber,0,.085,.085);g.rotation.x=-.25,o(this.head,new Vt(.121,.015,6,20),s.rubber,0,.012,-.012).scale.set(.97,.95,1.2);const x=o(this.head,new Rt(.032,.027,.07,12),s.metal,.015,-.062,.112);x.rotation.x=Math.PI/2;const S=o(this.head,new Rt(.024,.03,.04,10),s.rubber,.015,-.062,.155);S.rotation.x=Math.PI/2,o(this.head,new Vt(.085,.014,6,14,Math.PI*.8),s.rubber,.075,-.03,.02).rotation.set(.9,.5,.9);const y=(P,b,T)=>{b.position.set(P*.21,.012,.365),this.torso.add(b),o(b,new _t(.07,14,10),s.bcd,0,.004,0).scale.set(1.04,.88,1.05),a(b,.048,.19,s.wetsuit,0,0,.13,1,1);const D=o(b,new Dt(.022,.05,.13),s.suitPanel,P*.04,0,.13);D.rotation.z=P*.2,o(b,new _t(.05,12,10),s.wetsuit,0,0,.26),b.add(T),T.position.set(0,0,.26),a(T,.042,.19,s.wetsuit,0,0,.115,1,1),o(T,new Vt(.045,.013,6,14),s.suitPanel,0,0,.215).scale.set(1.05,1.05,1.6),o(T,new _t(.05,14,10),s.rubber,0,0,.275).scale.set(.92,.72,1.25),o(T,new cs(.017,.036,4,8),s.rubber,P*-.04,-.012,.262).rotation.set(.5,0,P*.9)};y(1,this.armR,this.foreR),y(-1,this.armL,this.foreL);const A=o(this.foreR,new Rt(.032,.028,.15,14),s.metal,0,-.022,.4);A.rotation.x=Math.PI/2,o(this.foreR,new Vt(.034,.01,6,14),s.rubber,0,-.022,.36).scale.set(1,1,1.8);const k=o(this.foreR,new Rt(.05,.036,.06,14),s.rubber,0,-.022,.49);k.rotation.x=Math.PI/2,o(this.foreR,new Yo(.044,18),this.lensMat,0,-.022,.522),this.foreR.add(this.handLight),this.handLight.position.set(0,-.022,.54),o(this.foreL,new Dt(.072,.036,.05),this.computerMat,0,.048,.19),o(this.foreL,new Dt(.082,.018,.03),s.rubber,0,.045,.19);const C=(P,b,T,z)=>{b.position.set(P*.095,-.03,-.2),this.torso.add(b),a(b,.074,.24,s.wetsuit,0,0,-.165,1.06,1);const D=o(b,new Dt(.03,.13,.2),s.suitPanel,P*.06,.005,-.16);D.rotation.z=P*.25,b.add(T),T.position.set(0,0,-.33),o(T,new _t(.07,12,10),s.suitPanel,0,.015,0).scale.set(.92,.78,1.08),a(T,.056,.22,s.wetsuit,0,0,-.15,1.02,.95),o(T,new _t(.052,12,10),s.rubber,0,-.005,-.285),T.add(z),z.position.set(0,0,-.285),a(z,.055,.12,s.rubber,0,-.004,-.04,1.02,.86),o(z,new Vt(.05,.012,6,12,Math.PI),s.metal,0,-.01,.02).rotation.set(Math.PI/2,0,Math.PI*.5),o(z,Sa(),s.fins,0,0,-.09),o(z,new Dt(.1,.012,.035),s.finsTip,0,-.012,-.69)};C(1,this.legR,this.kneeR,this.finR),C(-1,this.legL,this.kneeL,this.finL),this.bakeRig(),this.armR.rotation.set(.26,.08,0),this.foreR.rotation.set(-.08,0,0),this.armL.rotation.set(.5,-.32,0),this.foreL.rotation.set(-.4,0,0)}bakeRig(){const t=[this.torso,this.head,this.armL,this.armR,this.foreL,this.foreR,this.legL,this.legR,this.kneeL,this.kneeR,this.finL,this.finR];for(const e of t){const s=e.children.filter(m=>m.isMesh&&!!m.userData.look);if(s.length===0)continue;const o=[],a=[],c=[],i=[],l=[];for(const m of s){m.updateMatrix();const u=m.userData.look,d=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();d.applyMatrix4(m.matrix);const h=d.getAttribute("position"),p=d.getAttribute("normal"),g=u.rimColor??[.25,.5,.65],w=u.rimStrength??.22,x=u.specPower??36,S=u.specStrength??.35;for(let y=0;y<h.count;y++)o.push(h.getX(y),h.getY(y),h.getZ(y)),a.push(p.getX(y),p.getY(y),p.getZ(y)),c.push(u.color[0],u.color[1],u.color[2]),i.push(g[0],g[1],g[2]),l.push(w,x,S,0);d.dispose(),e.remove(m);const v=this.disposables.indexOf(m.geometry);v>=0&&this.disposables.splice(v,1),m.geometry.dispose()}const r=new Zt;r.setAttribute("position",new ge(o,3)),r.setAttribute("normal",new ge(a,3)),r.setAttribute("aColor",new ge(c,3)),r.setAttribute("aRimCol",new ge(i,3)),r.setAttribute("aProps",new ge(l,4)),r.computeBoundingSphere();const f=new zt(r,this.kitMat);f.frustumCulled=!1,e.add(f),this.disposables.push(r)}}animate(t,e,s,o){const a=s,c=Math.sin(e),i=Math.sin(e+Math.PI);this.legR.rotation.x=c*.4*a-.04,this.legL.rotation.x=i*.4*a-.04,this.kneeR.rotation.x=(.1+.3*Math.max(0,Math.sin(e-.9)))*a+.05,this.kneeL.rotation.x=(.1+.3*Math.max(0,Math.sin(e+Math.PI-.9)))*a+.05,this.finR.rotation.x=Math.sin(e-1.7)*.32*a,this.finL.rotation.x=Math.sin(e+Math.PI-1.7)*.32*a,this.torso.rotation.z=Math.sin(e*.5)*.035*a,this.torso.rotation.x=Math.sin(t*.8)*.012+o*.03,this.head.rotation.x=-.06+Math.sin(t*.5)*.03,this.armR.rotation.x=.26+Math.sin(t*.9)*.022-o*.06,this.armL.rotation.x=.5+Math.sin(t*.8+1.2)*.028-o*.05,this.armL.rotation.y=-.32+Math.sin(t*.6)*.04;const l=.85+.15*Math.sin(t*2.2);this.computerMat.uniforms.uEmissive.value.setRGB(.12*l,1.1*l,1.5*l)}sync(t,e,s,o,a){this.group.position.copy(t),this.group.rotation.set(-s,e,o),this.group.updateMatrixWorld(!0),this.handLight.getWorldPosition(this.lightPos),this.lightDir.set(0,-.075,1).normalize().applyQuaternion(this.group.quaternion);const c=.03+a*5.2;this.lensMat.uniforms.uEmissive.value.setRGB(c*1,c*.78,c*.48)}dispose(){for(const t of this.disposables)t.dispose()}}function Sa(){const e=[-1,-.5,0,.5,1],s=[],o=[];for(let c=0;c<=6;c++){const i=c/6,l=-i*.62,r=.062+.052*Math.pow(i,.75),f=.03*Math.sin(i*Math.PI)-.018*i;for(let m=0;m<5;m++){const u=m===1||m===3?-.012:m===2?.008:.011;s.push(e[m]*r,f+u,l)}}for(let c=0;c<6;c++){const i=c*5,l=i+5;for(let r=0;r<4;r++){const f=i+r,m=i+r+1,u=l+r,d=l+r+1;o.push(f,m,u,m,d,u)}}const a=new Zt;return a.setAttribute("position",new ge(s,3)),a.setIndex(o),a.computeVertexNormals(),a}class Aa{camera;pos=new J;look=new J;roll=0;fov=58;lastYaw=0;yawRate=0;trauma=0;constructor(t){this.camera=new Ho(58,t,.08,420)}addTrauma(t){this.trauma=q(this.trauma+t,0,1)}snap(t,e,s,o){const a=os(e,s);this.pos.copy(t).addScaledVector(a,-4.1),this.pos.y+=1.02,this.pos.y=Math.min(-.6,Math.max(ht(this.pos.x,this.pos.z,o)+.72,this.pos.y)),this.look.copy(t).addScaledVector(a,2.4),this.look.y+=.25,this.roll=0,this.fov=58,this.lastYaw=e,this.apply(0)}update(t,e,s,o,a,c){const i=os(a.yaw,a.pitch),l=4.1+.8*q(a.boost,0,1),r=za.copy(s).addScaledVector(i,-l);r.y+=1.02+.16*q(a.boost,0,1);const f=5.2;this.pos.x=wt(this.pos.x,r.x,f,t),this.pos.y=wt(this.pos.y,r.y,f,t),this.pos.z=wt(this.pos.z,r.z,f,t);const m=ht(this.pos.x,this.pos.z,c)+.72;this.pos.y<m&&(this.pos.y=wt(this.pos.y,m,14,t)),this.pos.y>-.55&&(this.pos.y=-.55);const u=Ca.copy(s).addScaledVector(i,2.4);u.y+=.36,u.x+=o.x*.045,u.z+=o.z*.045,u.y=Math.max(u.y,ht(u.x,u.z,c)+.55);const d=7.5;this.look.x=wt(this.look.x,u.x,d,t),this.look.y=wt(this.look.y,u.y,d,t),this.look.z=wt(this.look.z,u.z,d,t);let h=a.yaw-this.lastYaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.lastYaw=a.yaw,this.yawRate=wt(this.yawRate,t>0?h/t:0,6,t);const p=a.reducedMotion?0:q(-a.strafe*.055+this.yawRate*.028,-.09,.09);this.roll=wt(this.roll,p,4.5,t);const g=58+15*q(a.speedNorm*.95,0,1)*.65+9*q(a.boost,0,1);this.fov=wt(this.fov,g,4,t),this.trauma=Math.max(0,this.trauma-t*1.9),this.apply(e)}apply(t){this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.roll!==0&&this.camera.rotateZ(this.roll);const e=this.trauma*this.trauma;if(e>2e-4){const s=t*34;this.camera.rotateX(Math.sin(s*1.13+1.7)*e*.045),this.camera.rotateY(Math.sin(s*.91+.4)*e*.04),this.camera.rotateZ(Math.sin(s*1.31+2.9)*e*.05)}Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const za=new J,Ca=new J;function os(n,t){const e=Math.cos(t);return new J(Math.sin(n)*e,Math.sin(t),Math.cos(n)*e)}class Pa{keys=new Set;lookDX=0;lookDY=0;scanQueued=!1;logQueued=!1;pauseQueued=!1;enabled=!0;locked=!1;touchMode=!1;touchMoveX=0;touchMoveZ=0;touchVertical=0;touchBoost=!1;dragging=!1;lastPX=0;lastPY=0;lookPointer=null;movePointer=null;stickOriginX=0;stickOriginY=0;stickEl=null;stickKnob=null;canvas;cb;detach=[];constructor(t,e){this.canvas=t,this.cb=e,this.touchMode=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.innerWidth<1200,this.bind()}setStickElements(t,e){this.stickEl=t,this.stickKnob=e}on(t,e,s,o){t.addEventListener(e,s,o),this.detach.push(()=>t.removeEventListener(e,s,o))}bind(){const t=o=>{const a=o.target;return!!a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable)};this.on(window,"keydown",o=>{if(t(o))return;const a=o.code;["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a)&&(this.enabled||a==="Space"||a==="Tab")&&o.preventDefault(),!o.repeat&&(this.cb.onFirstGesture?.(),this.keys.add(a),a==="KeyE"&&(this.scanQueued=!0),(a==="KeyL"||a==="Tab")&&(this.logQueued=!0),(a==="Escape"||a==="KeyP")&&(this.pauseQueued=!0),this.cb.onKey?.(a))}),this.on(window,"keyup",o=>{this.keys.delete(o.code)}),this.on(window,"blur",()=>{this.keys.clear(),this.touchBoost=!1,this.touchMoveX=0,this.touchMoveZ=0,this.touchVertical=0}),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"&&(this.cb.onFirstGesture?.(),!!this.enabled)){if(!this.locked&&this.canvas.requestPointerLock){const c=this.canvas.requestPointerLock();c&&typeof c.catch=="function"&&c.catch(()=>{})}this.dragging=!0,this.lastPX=a.clientX,this.lastPY=a.clientY}}),this.on(window,"pointerup",o=>{o.pointerType!=="touch"&&(this.dragging=!1)}),this.on(window,"mousemove",o=>{const a=o;this.enabled&&(this.locked?(this.lookDX+=a.movementX,this.lookDY+=a.movementY):this.dragging&&(this.lookDX+=a.clientX-this.lastPX,this.lookDY+=a.clientY-this.lastPY,this.lastPX=a.clientX,this.lastPY=a.clientY))});const e=()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)};document.addEventListener("pointerlockchange",e),this.detach.push(()=>document.removeEventListener("pointerlockchange",e)),this.on(this.canvas,"contextmenu",o=>o.preventDefault()),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"||(this.cb.onFirstGesture?.(),this.touchMode=!0,!this.enabled))return;if(a.clientX<window.innerWidth*.42&&a.clientY>window.innerHeight*.4&&this.stickEl){this.movePointer=a.pointerId;const i=this.stickEl.getBoundingClientRect();this.stickOriginX=i.left+i.width/2,this.stickOriginY=i.top+i.height/2,this.updateStick(a.clientX,a.clientY,i.width*.42)}else(this.lookPointer===null||this.lookPointer===a.pointerId)&&this.lookPointer===null&&(this.lookPointer=a.pointerId,this.lastPX=a.clientX,this.lastPY=a.clientY)}),this.on(window,"pointermove",o=>{const a=o;if(a.pointerType==="touch"){if(a.pointerId===this.movePointer&&this.stickEl){const c=this.stickEl.getBoundingClientRect();this.updateStick(a.clientX,a.clientY,c.width*.42)}else if(a.pointerId===this.lookPointer){if(!this.enabled)return;this.lookDX+=(a.clientX-this.lastPX)*1.35,this.lookDY+=(a.clientY-this.lastPY)*1.35,this.lastPX=a.clientX,this.lastPY=a.clientY}}});const s=o=>{const a=o;a.pointerType==="touch"&&(a.pointerId===this.movePointer&&(this.movePointer=null,this.touchMoveX=0,this.touchMoveZ=0,this.stickKnob&&(this.stickKnob.style.transform="translate(-50%, -50%)")),a.pointerId===this.lookPointer&&(this.lookPointer=null))};this.on(window,"pointerup",s),this.on(window,"pointercancel",s)}updateStick(t,e,s){let o=(t-this.stickOriginX)/s,a=(e-this.stickOriginY)/s;const c=Math.hypot(o,a);c>1&&(o/=c,a/=c);const i=.14,l=r=>Math.abs(r)<i?0:(r-Math.sign(r)*i)/(1-i);this.touchMoveX=l(o),this.touchMoveZ=l(-a),this.stickKnob&&(this.stickKnob.style.transform=`translate(calc(-50% + ${o*s}px), calc(-50% + ${a*s}px))`)}pressTouch(t,e){this.cb.onFirstGesture?.(),t==="scan"&&e&&(this.scanQueued=!0),t==="log"&&e&&(this.logQueued=!0),t==="pause"&&e&&(this.pauseQueued=!0),t==="boost"&&(this.touchBoost=e)}setEnabled(t){this.enabled=t,t||(this.lookDX=0,this.lookDY=0)}requestLock(){if(!this.locked&&this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}exitLock(){this.locked&&document.exitPointerLock&&document.exitPointerLock()}frame(t){const e=this.keys;let s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),o=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),a=(e.has("Space")?1:0)-(e.has("KeyC")||e.has("ControlLeft")?1:0),c=e.has("ShiftLeft")||e.has("ShiftRight"),i=this.lookDX,l=this.lookDY,r=this.scanQueued,f=this.logQueued,m=this.pauseQueued;this.lookDX=0,this.lookDY=0,this.scanQueued=!1,this.logQueued=!1,this.pauseQueued=!1,s+=this.touchMoveX,o+=this.touchMoveZ,a+=this.touchVertical,c=c||this.touchBoost;const u=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[];for(const h of u){if(!h||!h.connected)continue;const p=w=>Math.abs(h.axes[w]??0)>.16?h.axes[w]:0;i+=p(0)*620*t,l+=p(1)*420*t,s+=p(2),o+=-p(3);const g=w=>!!h.buttons[w]?.pressed;g(7)&&(c=!0),g(0)&&(a+=1),g(1)&&(a-=1),g(2)&&(r=!0),g(3)&&(f=!0),g(9)&&(m=!0);break}s=q(s,-1,1),o=q(o,-1,1),a=q(a,-1,1);const d=Math.abs(s)+Math.abs(o)+Math.abs(a)+Math.abs(i)+Math.abs(l)>.001||c||r||f||m;return{moveX:this.enabled?s:0,moveZ:this.enabled?o:0,vertical:this.enabled?a:0,boost:c&&this.enabled,lookX:this.enabled?i:0,lookY:this.enabled?l:0,scan:r&&this.enabled,log:f&&this.enabled,pause:m,anyInput:d,pointerLocked:this.locked}}dispose(){for(const t of this.detach)t();this.detach=[]}}const vs=[[110,164.81,261.63,329.63,392],[87.31,130.81,220,329.63,349.23],[130.81,196,261.63,392,440],[98,146.83,246.94,329.63,369.99]];class Da{ctx=null;master=null;sfx=null;pad=null;revIn=null;noiseBuf=null;padOsc=[];bodyGain=null;rumbleGain=null;subGain=null;shimmerGain=null;whaleTimer=20;chordTimer=0;chordIndex=0;lastKick=0;started=!1;muted=!1;paused=!1;ensure(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e;try{e=new t}catch{return}this.ctx=e,this.started=!0;const s=e.createGain();s.gain.value=this.muted?0:.85;const o=e.createDynamicsCompressor();o.threshold.value=-16,o.knee.value=18,o.ratio.value=5,o.attack.value=.01,o.release.value=.3,s.connect(o),o.connect(e.destination),this.master=s;const a=e.createConvolver();a.buffer=this.makeImpulse(e,2.6,2.6);const c=e.createGain();c.gain.value=.5,a.connect(c),c.connect(s);const i=e.createGain();i.gain.value=.55,i.connect(a),this.revIn=i;const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),r=l.getChannelData(0);let f=0;for(let k=0;k<r.length;k++){const C=Math.random()*2-1;f=(f+.02*C)/1.02,r[k]=f*3.2}this.noiseBuf=l;const m=e.createGain();m.gain.value=.9,m.connect(s);const u=(k,C,P,b)=>{const T=e.createBufferSource();T.buffer=l,T.loop=!0;const z=e.createBiquadFilter();z.type=k,z.frequency.value=C,z.Q.value=P;const D=e.createGain();return D.gain.value=b,T.connect(z),z.connect(D),D.connect(m),T.start(e.currentTime+Math.random()*.5),D};this.rumbleGain=u("lowpass",150,.6,.5),this.bodyGain=u("bandpass",420,.55,.32),this.shimmerGain=u("highpass",2600,.5,.03);const d=e.createOscillator();d.frequency.value=.08;const h=e.createGain();h.gain.value=.1,d.connect(h),h.connect(this.bodyGain.gain),d.start();const p=e.createOscillator();p.type="sine",p.frequency.value=46;const g=e.createOscillator();g.type="sine",g.frequency.value=69.3;const w=e.createGain();w.gain.value=0,p.connect(w);const x=e.createGain();x.gain.value=.25,g.connect(x),x.connect(w),w.connect(m),p.start(),g.start(),this.subGain=w;const S=e.createGain();S.gain.value=.05;const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=640,v.Q.value=.4,S.connect(v),v.connect(s),v.connect(i);const y=e.createOscillator();y.frequency.value=.06;const A=e.createGain();A.gain.value=.018,y.connect(A),A.connect(S.gain),y.start(),this.pad=S;for(let k=0;k<5;k++){const C=e.createOscillator();C.type=k<2?"sine":"triangle",C.frequency.value=vs[0][k],C.detune.value=(k-2)*4;const P=e.createGain();P.gain.value=k<2?.5:.3,C.connect(P),P.connect(S),C.start(),this.padOsc.push(C)}const M=e.createGain();M.gain.value=.9,M.connect(s),M.connect(i),this.sfx=M,this.whaleTimer=14+Math.random()*10}makeImpulse(t,e,s){const o=Math.floor(t.sampleRate*e),a=t.createBuffer(2,o,t.sampleRate);for(let c=0;c<2;c++){const i=a.getChannelData(c);for(let l=0;l<o;l++){const r=l/o;i[l]=(Math.random()*2-1)*Math.pow(1-r,s)*(1-.5*r)}}return a}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.paused?.4:.85,this.ctx.currentTime,.08)}setPaused(t){this.paused=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:t?.42:.85,this.ctx.currentTime,.12)}update(t,e,s,o){const a=this.ctx;if(!a||!this.started)return;const c=a.currentTime,i=Math.max(0,e);if(this.bodyGain&&this.bodyGain.gain.setTargetAtTime(.34*(1-.55*Math.min(1,i/160)),c,.6),this.shimmerGain&&this.shimmerGain.gain.setTargetAtTime(.034*Math.exp(-i*.028),c,.6),this.subGain&&this.subGain.gain.setTargetAtTime(.02+.22*Math.min(1,Math.max(0,(i-30)/160)),c,.8),this.rumbleGain&&this.rumbleGain.gain.setTargetAtTime(.42+.3*Math.min(1,i/240)+.1*s,c,.5),this.pad&&this.pad.gain.setTargetAtTime(.045+.02*Math.min(1,i/120),c,1),this.chordTimer+=t,this.chordTimer>15){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%vs.length;const l=vs[this.chordIndex];this.padOsc.forEach((r,f)=>r.frequency.setTargetAtTime(l[f],c+.1,1.6))}o&&(this.whaleTimer-=t,this.whaleTimer<=0&&(this.whaleTimer=24+Math.random()*24,this.whaleCall()))}kick(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuf)return;const s=e.currentTime;if(s-this.lastKick<.16)return;this.lastKick=s;const o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(230,s),a.frequency.exponentialRampToValueAtTime(110,s+.25),a.Q.value=1.1;const c=e.createGain(),i=.16*t;c.gain.setValueAtTime(1e-4,s),c.gain.exponentialRampToValueAtTime(i,s+.03),c.gain.exponentialRampToValueAtTime(1e-4,s+.32),o.connect(a),a.connect(c),c.connect(this.sfx),o.start(s,Math.random()*2),o.stop(s+.4);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(64,s),l.frequency.exponentialRampToValueAtTime(38,s+.22);const r=e.createGain();r.gain.setValueAtTime(i*.9,s),r.gain.exponentialRampToValueAtTime(1e-4,s+.26),l.connect(r),r.connect(this.sfx),l.start(s),l.stop(s+.3)}bubbles(t=3){const e=this.ctx;if(!(!e||!this.sfx))for(let s=0;s<t;s++){const o=e.currentTime+s*(.045+Math.random()*.07),a=e.createOscillator();a.type="sine";const c=460+Math.random()*520;a.frequency.setValueAtTime(c,o),a.frequency.exponentialRampToValueAtTime(c*2.1,o+.07);const i=e.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(.035,o+.012),i.gain.exponentialRampToValueAtTime(1e-4,o+.1),a.connect(i),i.connect(this.sfx),a.start(o),a.stop(o+.14)}}boost(){const t=this.ctx;if(!t||!this.sfx||!this.noiseBuf)return;const e=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(220,e),o.frequency.exponentialRampToValueAtTime(1500,e+.35),o.frequency.exponentialRampToValueAtTime(240,e+1),o.Q.value=1.2;const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.32,e+.12),a.gain.exponentialRampToValueAtTime(1e-4,e+1.1),s.connect(o),o.connect(a),a.connect(this.sfx),s.start(e,Math.random()*2),s.stop(e+1.2);const c=t.createOscillator();c.type="sine",c.frequency.setValueAtTime(88,e),c.frequency.exponentialRampToValueAtTime(42,e+.7);const i=t.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.8),c.connect(i),i.connect(this.sfx),c.start(e),c.stop(e+.9)}ping(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(o,a,c,i,l)=>{const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(c,o),r.frequency.exponentialRampToValueAtTime(i,o+l*.8);const f=t.createOscillator();f.type="sine",f.frequency.setValueAtTime(c*2.01,o),f.frequency.exponentialRampToValueAtTime(i*2.01,o+l*.8);const m=t.createGain();m.gain.setValueAtTime(1e-4,o),m.gain.exponentialRampToValueAtTime(a,o+.015),m.gain.exponentialRampToValueAtTime(1e-4,o+l);const u=t.createGain();u.gain.value=.28,r.connect(m),f.connect(u),u.connect(m),m.connect(this.sfx),this.revIn&&m.connect(this.revIn),r.start(o),f.start(o),r.stop(o+l+.05),f.stop(o+l+.05)};s(e,.2,1180,880,1.2),s(e+.34,.075,1180*.985,880,1)}discover(t){const e=this.ctx;if(!e||!this.sfx)return;const s=e.currentTime;({species:[659.25,987.77,1318.51],landmark:[293.66,440,587.33,739.99],relic:[440,659.25,880,1108.73]})[t].forEach((c,i)=>{const l=s+i*(t==="landmark"?.14:.085);for(let r=0;r<2;r++){const f=e.createOscillator();f.type=r===0?"sine":"triangle",f.frequency.setValueAtTime(c*(r===0?1:2.005),l);const m=e.createGain(),u=(r===0?.16:.045)*(t==="relic"?1.15:1);m.gain.setValueAtTime(1e-4,l),m.gain.exponentialRampToValueAtTime(u,l+.02),m.gain.exponentialRampToValueAtTime(1e-4,l+1.4+i*.15),f.connect(m),m.connect(this.sfx),this.revIn&&m.connect(this.revIn),f.start(l),f.stop(l+1.8+i*.15)}})}ui(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=t.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,e),s.frequency.exponentialRampToValueAtTime(520,e+.06);const o=t.createGain();o.gain.setValueAtTime(.05,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.08),s.connect(o),o.connect(this.sfx),s.start(e),s.stop(e+.1)}whaleCall(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(a,c,i,l,r)=>{const f=t.createOscillator();f.type="sine",f.frequency.setValueAtTime(c,a),f.frequency.exponentialRampToValueAtTime(i,a+l*.55),f.frequency.exponentialRampToValueAtTime(c*1.12,a+l);const m=t.createOscillator();m.frequency.value=4.6+Math.random();const u=t.createGain();u.gain.value=3.2,m.connect(u),u.connect(f.frequency);const d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=520,d.Q.value=2.5;const h=t.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(r,a+.55),h.gain.setValueAtTime(r,a+l*.55),h.gain.exponentialRampToValueAtTime(1e-4,a+l),f.connect(d),d.connect(h),h.connect(this.sfx),this.revIn&&h.connect(this.revIn),f.start(a),m.start(a),f.stop(a+l+.1),m.stop(a+l+.1)},o=150+Math.random()*70;s(e,o,o*1.42,2.6,.075),s(e+2.9,o*1.32,o*.86,2.2,.055)}}const ve=5,ro=1.85,Ee=new J(0,-6.4,-2.6),Qe=.06,Ts=-.055;class Ra{constructor(t,e,s){this.save=t,this.world=e,this.events=s,this.pos.y=Math.max(ht(this.pos.x,this.pos.z,e.seed)+2.5,-6.4),this.scanCooldown=0}pos=Ee.clone();vel=new J;yaw=Qe;pitch=Ts;diveYaw=Qe;divePitch=Ts;roll=0;boost=0;justBoosted=!1;speedNorm=0;kickPhase=0;kickAmp=.25;lightPower=0;depth=6.4;scanTime=0;scanCooldown=0;scanOrigin=new J;scanMarkerTargets=[];distance=0;bubbleTimer=0;discoverTimer=0;saveTimer=0;lastBoostHeld=!1;kickTick=0;prevYaw=Qe;yawRate=0;nearby=[];time=0;teleport(t,e,s,o,a){this.pos.set(t,e,s),this.vel.set(0,0,0),this.yaw=o,this.pitch=a,this.diveYaw=o,this.divePitch=a,this.roll=0,this.prevYaw=o,this.boost=0,this.updateLightAndDepth()}updateLightAndDepth(){this.depth=Math.max(0,-this.pos.y),this.lightPower=bt(14,44,this.depth)}update(t,e,s,o){this.time=e,this.updateLightAndDepth(),this.yaw-=s.lookX*.0022,this.pitch-=s.lookY*.0019,this.pitch=q(this.pitch,-1.12,1.12);const a=os(this.yaw,this.pitch),c=sn(this.yaw),i=s.boost,l=i&&!this.lastBoostHeld;this.lastBoostHeld=i,this.boost=wt(this.boost,i?1:0,i?5.5:2,t);let r=s.moveZ;i&&r<.05&&(r=1);const f=ve*(1+(ro-1)*this.boost),m=a.x*r*f+c.x*s.moveX*f*.68,u=a.y*r*f+s.vertical*f*.62,d=a.z*r*f+c.z*s.moveX*f*.68,h=Math.abs(r)+Math.abs(s.moveX)+Math.abs(s.vertical)>.01,p=h?3.2:1.15;this.vel.x=wt(this.vel.x,m,p,t),this.vel.y=wt(this.vel.y,u,h?3.4:1.6,t),this.vel.z=wt(this.vel.z,d,p,t),this.justBoosted=l,l&&(this.vel.addScaledVector(a,1.7),this.events.onBoost()),this.pos.addScaledVector(this.vel,t);const g=ht(this.pos.x,this.pos.z,this.world.seed)+.85;this.pos.y<g&&(this.pos.y=g,this.vel.y<0&&(this.vel.y=0)),this.pos.y>-.55&&(this.pos.y=-.55,this.vel.y>0&&(this.vel.y=0));const w=this.vel.length()*t;this.distance+=w,this.distance>this.save.bestDistance&&(this.save.bestDistance=this.distance),this.depth>this.save.deepest&&(this.save.deepest=this.depth),this.diveYaw,this.diveYaw=tn(this.diveYaw,this.yaw,7.5,t),this.divePitch=wt(this.divePitch,this.pitch,7.5,t);let x=this.yaw-this.prevYaw;x>Math.PI&&(x-=Math.PI*2),x<-Math.PI&&(x+=Math.PI*2),this.prevYaw=this.yaw;const S=t>0?q(x/t,-3.5,3.5):0;this.yawRate=wt(this.yawRate,S,6,t);const v=o?0:q(s.moveX*.3-this.yawRate*.055,-.58,.58);this.roll=wt(this.roll,v,4.5,t);const y=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.6;this.speedNorm=q(y/(ve*ro),0,1);const A=4.4+5.4*q(y/ve,0,2);this.kickPhase+=t*A,this.kickAmp=wt(this.kickAmp,.2+.8*q(y/ve,0,1.6),3.2,t);const M=Math.floor(this.kickPhase/Math.PI);if(M!==this.kickTick&&(this.kickTick=M,this.events.onKick(.32+.68*q(y/ve,0,1.4)),y>.8)){const k=M%2===0?1:-1,C=this.pos.x-a.x*1.5+c.x*k*.12,P=this.pos.y+.15,b=this.pos.z-a.z*1.5+c.z*k*.12;this.events.onBubble(C,P,b,-a.x*.35,.5,-a.z*.35,.11+Math.random()*.07)}if(this.bubbleTimer-=t,this.bubbleTimer<=0){this.bubbleTimer=.42-.2*q(y/ve,0,1.4);const k=this.pos.x+a.x*.62+c.x*.08,C=this.pos.y+.26,P=this.pos.z+a.z*.62+c.z*.08;this.events.onBubble(k,C,P,this.vel.x*.12,.55,this.vel.z*.12,.12+Math.random()*.12),Math.random()<.35&&this.events.onBubble(k+.07,C+.03,P,this.vel.x*.1+.1,.6,this.vel.z*.1,.08+Math.random()*.08)}this.scanCooldown=Math.max(0,this.scanCooldown-t),this.scanTime>0?(this.scanTime=Math.max(0,this.scanTime-t),this.refreshScanMarkers()):this.scanMarkerTargets.length>0&&(this.scanMarkerTargets=[]),s.scan&&this.scanCooldown<=0&&(this.scanCooldown=3.6,this.scanTime=2.8,this.scanOrigin.copy(this.pos),this.events.onScan(this.scanOrigin.clone()),this.checkDiscoveries(!0),this.refreshScanMarkers()),this.discoverTimer-=t,this.discoverTimer<=0&&(this.discoverTimer=.22,this.checkDiscoveries(!1)),this.scanTime>0&&this.refreshScanMarkers(),this.saveTimer+=t,this.saveTimer>3.5&&(this.saveTimer=0,this.events.onAutosave())}isLogged(t){return t.kind==="relic"?this.save.relics.includes(t.id):this.save.catalog.includes(t.speciesId)}checkDiscoveries(t){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,t?40:36);this.nearby=e;for(const s of e){const o=t?Math.max(s.radius*1.8,s.radius+11):s.radius;if(s.dist>o)continue;if(s.kind==="relic"){if(this.save.relics.includes(s.id))continue;this.save.relics.push(s.id),this.world.collectRelic(s.id);const c=this.save.relics.length;this.events.onNotice("relic","Amber Relic recovered",`${c} relic${c===1?"":"s"} in your Field Log`),this.events.onDiscover("relic",s.x,s.y,s.z),this.events.onAutosave();continue}if(this.save.catalog.includes(s.speciesId))continue;const a=$o(s.speciesId);if(a){if(this.save.catalog.push(s.speciesId),s.kind==="species"){const c=Ge.get(s.speciesId);this.events.onNotice("species",`New species · ${a.name}`,c?c.latin:"")}else this.events.onNotice("landmark",`Landmark documented · ${a.name}`,"Added to your Field Log");this.events.onDiscover(s.kind,s.x,s.y,s.z),this.events.onAutosave()}}}refreshScanMarkers(){const t=[];for(const e of this.nearby)if(!this.isLogged(e)&&!(e.dist>44)){if(e.kind==="relic")t.push({id:e.id,name:"Amber Relic",kind:"relic",x:e.x,y:e.y,z:e.z,dist:e.dist});else if(e.kind==="landmark"){const s=Rs.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"landmark",x:e.x,y:e.y,z:e.z,dist:e.dist})}else{const s=Ge.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"species",x:e.x,y:e.y,z:e.z,dist:e.dist})}if(t.length>=5)break}this.scanMarkerTargets=t}forceDiscoverAll(t=5){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,120);let s=0;for(const o of e)if(!this.isLogged(o)&&(o.kind==="relic"?(this.save.relics.push(o.id),this.world.collectRelic(o.id),this.events.onDiscover("relic",o.x,o.y,o.z),s++):(this.save.catalog.push(o.speciesId),this.events.onDiscover(o.kind,o.x,o.y,o.z),s++),s>=t))break;this.events.onAutosave()}speed(){return this.vel.length()}get headingDeg(){return on(this.yaw)}get nearbyCount(){return this.nearby.length}get timeNow(){return this.time}}const So="hadal.save.v1",La=["show","balanced","light"];function xe(){return{v:1,seed:Ae,deepest:0,bestDistance:0,dives:0,catalog:[],relics:[],quality:"auto",muted:!1,visitedAt:0}}const Ia=n=>n==="auto"||n==="show"||n==="balanced"||n==="light";function Ea(n){const t=xe();if(!n||typeof n!="object")return t;const e=n,s=(a,c,i,l)=>typeof a=="number"&&Number.isFinite(a)?Math.min(l,Math.max(i,a)):c,o=(a,c)=>Array.isArray(a)?Array.from(new Set(a.filter(i=>typeof i=="string"&&i.length<=80))).slice(0,c):[];return{v:1,seed:Math.floor(s(e.seed,t.seed,1,2**31-1)),deepest:s(e.deepest,0,0,2e3),bestDistance:s(e.bestDistance,0,0,1e9),dives:Math.floor(s(e.dives,0,0,1e7)),catalog:o(e.catalog,64),relics:o(e.relics,256),quality:Ia(e.quality)?e.quality:"auto",muted:typeof e.muted=="boolean"?e.muted:!1,visitedAt:s(e.visitedAt,0,0,4e12)}}function Ba(n){if(!n)return xe();try{const t=n.getItem(So);return t?Ea(JSON.parse(t)):xe()}catch{return xe()}}function Ao(n,t){if(!n)return!1;try{return n.setItem(So,JSON.stringify(t)),!0}catch{return!1}}const At=new URLSearchParams(location.search),zo=At.get("shot"),Na=At.get("bench")==="1",Fa=At.get("hud")==="1",Ga=At.has("t")&&Number.isFinite(Number(At.get("t")))?Number(At.get("t")):null,dt=zo?"shot":Na?"bench":"play";let Co=!1;function qt(n,t){const e=At.get(n);if(e===null||e==="")return t;const s=Number(e);return Number.isFinite(s)?s:t}function Wa(){try{const n="__hadal_probe__";return localStorage.setItem(n,"1"),localStorage.removeItem(n),localStorage}catch{return null}}const Fs=Wa(),it=dt==="play"?Ba(Fs):xe();if(At.has("seed")){const n=qt("seed",it.seed);it.seed=dt==="play"?q(Math.floor(n),1,2**31-1):Math.floor(n)||1337}const st=it.seed,gs=At.get("tier");gs&&La.includes(gs)&&(it.quality=gs);function Va(){if(dt!=="play")return"show";const n=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=window.innerWidth<900;return n||t||(navigator.hardwareConcurrency??8)<=4?"balanced":"show"}let he=it.quality==="auto"?Va():it.quality,Lt=bo[he],re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change",t=>{re=t.matches});dt==="play"&&(it.dives+=1,it.visitedAt=Date.now());function Gs(n,t,e,s){const o=document.getElementById("fatal");if(!o)return;o.hidden=!1,o.innerHTML="";const a=document.createElement("h2");a.textContent=n;const c=document.createElement("p");if(c.textContent=t,o.append(a,c),e&&s){const i=document.createElement("button");i.type="button",i.textContent=e,i.addEventListener("click",s),o.appendChild(i)}}const Xt=document.getElementById("scene");if(!Xt)throw Gs("HADAL could not start","The canvas element is missing from the page."),new Error("Missing #scene canvas");let mt;try{mt=new Ko({canvas:Xt,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(n){throw Gs("WebGL 2 is not available","HADAL needs WebGL 2 with hardware acceleration. Use a recent Chrome, Edge, Firefox or Safari and turn graphics acceleration on.","Try again",()=>location.reload()),n}mt.toneMapping=Xo;mt.outputColorSpace=jo;mt.autoClear=!0;const ft=rn(),ce=new _n(mt,ft),Q=new xa(ft,st,Lt.chunkRadius,Lt.scatter);Q.markCollected(it.relics);const ne=new ka(ft,640);Q.scene.add(ne.points);const ue=new Ta(ft);Q.scene.add(ue.group);let Mt;function Po(){Mt&&(Q.scene.remove(Mt.surface,Mt.plankton),Mt.shafts&&Q.scene.remove(Mt.shafts),Mt.surface.geometry.dispose(),Mt.plankton.geometry.dispose(),Mt.shafts?.geometry.dispose(),Mt.surfaceMat.dispose(),Mt.planktonMat.dispose(),Mt.shaftsMat?.dispose()),Mt=new Ma(ft,Math.round(Lt.particles),Lt.shafts,st),Mt.addTo(Q.scene)}Po();const at=new Aa(window.innerWidth/Math.max(1,window.innerHeight)),Do=new go({color:new yt(.35,1.5,1.9),wireframe:!0,transparent:!0,opacity:0,blending:Ps,depthWrite:!1}),Ft=new zt(new _t(1,28,16),Do);Ft.visible=!1;Ft.frustumCulled=!1;Ft.renderOrder=6;Q.scene.add(Ft);const gt=new Da;gt.setMuted(it.muted);let It=0,Ct=!1,Pt=!1,Ss=!1,Te=!1,Yt=1,Je=dt==="play"?0:1,ws=!1,Ro=0,As=0,rt,xt,N;const vt={x:Ee.x,y:Math.max(ht(Ee.x,Ee.z,st)+2.5,-6.4),z:Ee.z,yaw:Qe,pitch:Ts};function ze(){dt==="play"&&(it.visitedAt=Date.now(),Ao(Fs,it))}const Oa={onNotice:(n,t,e)=>rt.pushNotice(n,t,e),onScan:n=>{gt.ping(),Ft.position.copy(n),at.addTrauma(.07)},onBubble:(n,t,e,s,o,a,c)=>ne.bubble(n,t,e,s,o,a,c),onKick:n=>gt.kick(n),onBoost:()=>{gt.boost(),gt.bubbles(3),at.addTrauma(.15);const n=os(N.yaw,N.pitch);ne.bubbleBurst(N.pos.x+n.x*.5,N.pos.y+.1,N.pos.z+n.z*.5,14,-n.x*.9,.7,-n.z*.9,.7)},onDiscover:(n,t,e,s)=>{gt.discover(n),at.addTrauma(n==="relic"?.14:.05),ne.sparks(t,e,s,n==="relic"?28:16,n==="landmark"?[.45,1.1,1.35]:[1.4,.85,.3]),rt.refreshLog()},onAutosave:()=>ze()};N=new Ra(it,Q,Oa);function is(){dt!=="play"||Ct||Pt||(Ct=!0,rt.setPaused(!0),xt.setEnabled(!1),xt.exitLock(),rt.dismissIntro(),gt.setPaused(!0),gt.ui())}function Se(){dt==="play"&&(Pt=!1,Ct=!1,rt.setLogOpen(!1),rt.setPaused(!1),document.activeElement?.blur?.(),xt.setEnabled(!0),gt.setPaused(!1),gt.ui(),xt.requestLock())}function ns(n){dt!=="play"||Pt||(Ss=n,n||(Ct=!0,gt.setPaused(!0)),rt.setPaused(!1),Pt=!0,rt.setLogOpen(!0),xt.setEnabled(!1),xt.exitLock(),rt.dismissIntro(),gt.ui())}function as(){Pt&&(Pt=!1,rt.setLogOpen(!1),document.activeElement?.blur?.(),Ss?(Ss=!1,rt.setPaused(!0),gt.ui()):Se())}function _a(){const n=xe();n.seed=it.seed,n.quality=it.quality,n.muted=it.muted,n.dives=it.dives,Ao(Fs,n),location.reload()}function Lo(){dt==="play"&&(N.teleport(vt.x,vt.y,vt.z,vt.yaw,vt.pitch),at.snap(N.pos,vt.yaw,vt.pitch,st),Q.update(N.pos,It,999,!0),Se())}function Io(n){if(it.quality=n,he=n,Lt=bo[n],Q.setStreaming(Lt.chunkRadius,Lt.scatter,N.pos),dt==="play"){const t=Ct&&!Pt;Q.update(N.pos,It,t?999:4,t)}Po(),Yt=1,de(),rt.setTier(n),ze(),gt.ui()}function Eo(n){it.muted=n,gt.setMuted(n),rt.setMuted(n),ze()}function de(){const n=Math.max(2,window.innerWidth),t=Math.max(2,window.innerHeight),e=Math.min(window.devicePixelRatio||1,Lt.dprCap)*Yt,s=Math.max(2,Math.round(n*e)),o=Math.max(2,Math.round(t*e));mt.setPixelRatio(1),mt.setSize(s,o,!1);const a=mt.capabilities.maxSamples??0,c=Math.min(Lt.msaa,a);ce.setSize(s,o,{levels:Lt.bloomLevels,godrays:Lt.godrays,msaa:c}),at.setAspect(n/t),ft.uPointScale.value=q(o/1e3,.55,2.6)}window.addEventListener("resize",()=>de());window.addEventListener("orientationchange",()=>de());const Ua={onOpenLog:()=>ns(!1),onCloseLog:()=>as(),onPauseButton:()=>{Ct?Se():is()},onResume:()=>Se(),onPauseLog:()=>ns(!0),onSetTier:n=>Io(n),onSetMuted:n=>Eo(n),onReset:()=>_a(),onReturnToReef:()=>Lo(),onTouch:(n,t)=>xt.pressTouch(n,t)};rt=new nn(it,Ua);rt.setTier(he);const qa={onFirstGesture:()=>{dt==="play"&&(gt.ensure(),gt.setMuted(it.muted),rt.dismissIntro())},onLockChange:n=>{if(dt==="play"){if(n){ws=!0;return}ws&&!Ct&&!Pt&&Te&&(Ro=performance.now()+280,is()),ws=!1}}};xt=new Pa(Xt,qa);xt.setStickElements(document.getElementById("stick"),document.getElementById("stick-knob"));document.body.classList.toggle("has-touch",xt.touchMode);rt.setPrompt(xt.touchMode?"Drag to look · left thumb to swim":"Click to dive — sound on");const ys=new Ut(.5,.8),bs=new J,co=new J,Ya={reef:{shallow:[.92,1.16,1.2],deep:[.92,1.04,1.12],ambient:[.98,1.02,1.02],lift:[0,0,0],fog:.92},kelp:{shallow:[.7,1.3,.66],deep:[.7,1.04,.68],ambient:[1,1.1,.86],lift:[.006,.015,.002],fog:1.12},dropoff:{shallow:[.62,.94,1.3],deep:[.68,.88,1.34],ambient:[.82,.95,1.14],lift:[.002,.004,.011],fog:.9},abyss:{shallow:[.48,.48,1.08],deep:[.66,.54,1.25],ambient:[.74,.74,1.1],lift:[.005,.004,.015],fog:.86},vents:{shallow:[1.08,.78,.55],deep:[.96,.66,.46],ambient:[1.04,.86,.68],lift:[.02,.008,.002],fog:1.32}},ye=[1,0,0,0,0],$e=[1,0,0,0,0];let le=null;function Ha(){let n=0,t=0,e=0,s=0,o=0,a=0,c=0,i=0,l=0,r=0,f=0,m=0,u=0;for(let d=0;d<5;d++){const h=ye[d];if(h<=0)continue;const p=Ya[xo[d]];n+=p.shallow[0]*h,t+=p.shallow[1]*h,e+=p.shallow[2]*h,s+=p.deep[0]*h,o+=p.deep[1]*h,a+=p.deep[2]*h,c+=p.ambient[0]*h,i+=p.ambient[1]*h,l+=p.ambient[2]*h,r+=p.lift[0]*h,f+=p.lift[1]*h,m+=p.lift[2]*h,u+=p.fog*h}ft.uBiomeShallow.value.setRGB(n,t,e),ft.uBiomeDeep.value.setRGB(s,o,a),ft.uBiomeAmbient.value.setRGB(c,i,l),ft.uBiomeLift.value.setRGB(r,f,m),ft.uBiomeFog.value=u}function Bo(n,t,e,s,o){const a=Gt(t,e,st),c=xo.indexOf(a);for(let i=0;i<5;i++)$e[i]=i===c?1:0;if(s)for(let i=0;i<5;i++)ye[i]=$e[i];else if(n>0){const i=1-Math.exp(-n*1.15);for(let l=0;l<5;l++)ye[l]+=($e[l]-ye[l])*i;if(Math.abs(ye[c]-1)<.0015)for(let l=0;l<5;l++)ye[l]=$e[l]}if(Ha(),a!==le){const i=le===null;le=a,o&&!i&&dt==="play"&&rt.pushNotice("landmark",`Entering the ${Me[a].name}`,Me[a].tagline)}return a}function Ws(n){const t=at.camera;if(Co){const p=N.pos,g=N.diveYaw,w=Math.sin(g),x=Math.cos(g),S=Math.cos(g),v=-Math.sin(g);t.position.set(p.x+w*1.95-S*.62,p.y+.2,p.z+x*1.95-v*.62),t.up.set(0,1,0),t.lookAt(p.x+w*.5,p.y+.06,p.z+x*.5)}t.updateMatrixWorld();const e=t.position;ft.uCamPos.value.copy(e),ft.uTime.value=n;const s=N.lightPower;ft.uDivePos.value.copy(ue.lightPos),ft.uDiveDir.value.copy(ue.lightDir),s>.004?ft.uDiveColor.value.setRGB(1*s*17,.76*s*17,.48*s*17):ft.uDiveColor.value.setRGB(0,0,0),t.getWorldDirection(co);const o=ft.uSunDir.value,a=co.dot(o);bs.copy(e).addScaledVector(o,600).project(t),ys.set(bs.x*.5+.5,bs.y*.5+.5);const c=Math.max(0,-e.y),i=bt(14,420,c),l=Math.exp(-c*.038),r=bt(-.02,.42,a),f=Lt.godrays?1*l*r:0,m=.3*l*bt(.02,.45,a),u=1.12+.34*i,d=.64+.08*i,h=ce.composite.material.uniforms;h.uTime.value=n,h.uTint.value.setRGB(1-.1*i,1-.02*i,1+.1*i),h.uLift.value.setRGB(0,.002+.004*i,.005+.012*i),h.uWobble.value=re?.25:1,h.uCA.value=re?.25:.7,h.uVignette.value=.42,h.uGrain.value=.028,h.uFade.value=Je,h.uSunUv.value.copy(ys),h.uSunGlow.value=re?m*.7:m,h.uSat.value=1.16+.05*i,h.uContrast.value=.16+.06*i,ce.render(Q.scene,t,{sunUv:ys,godStrength:f,exposure:u,bloom:d,backdrop:!0})}function Ka(){return{moveX:0,moveZ:.55,vertical:0,boost:!1,lookX:0,lookY:0,scan:!1,log:!1,pause:!1,anyInput:!0,pointerLocked:!1}}function lo(n,t,e){const s=It;e&&N.update(n,s,t,re),ue.animate(s,N.kickPhase,N.kickAmp,N.speedNorm),ue.sync(N.pos,N.diveYaw,N.divePitch,N.roll,N.lightPower);const o={yaw:N.yaw,pitch:N.pitch,strafe:t.moveX,boost:N.boost,speedNorm:N.speedNorm,reducedMotion:re};if(at.update(e?n:0,s,N.pos,N.vel,o,st),Q.update(N.pos,s,e?2:1),Bo(e?n:0,N.pos.x,N.pos.z,!1,e),ne.feedVents(Q.ventEmitters(),at.camera.position.x,at.camera.position.y,at.camera.position.z,n,s),ne.update(n),Mt.update(at.camera,Math.max(0,-at.camera.position.y),N.lightPower,re),N.scanTime>0){const a=q(1-N.scanTime/2.8,0,1),c=.8+(1-Math.pow(1-a,2.2))*23;Ft.visible=!0,Ft.position.copy(N.scanOrigin),Ft.scale.setScalar(c),Do.opacity=Math.pow(1-a,1.5)*.5,Ft.rotation.y=s*.2}else Ft.visible&&(Ft.visible=!1);if(gt.update(n,N.depth,N.speedNorm,e&&(N.speedNorm>.05||N.scanTime>0)),dt==="play"){document.body.classList.toggle("has-touch",xt.touchMode);const a=Ls(N.depth);rt.update({depth:N.depth,heading:N.headingDeg,zoneName:a.name,zoneId:a.id,biomeName:le?Me[le].name:Me.reef.name,camera:at.camera,scanMarkers:N.scanMarkerTargets,scanActive:N.scanTime>0,scanProgress:q(1-N.scanTime/2.8,0,1),logOpen:Pt,paused:Ct})}Ws(s)}let zs=performance.now(),xs=0,Ze=0,Ie=0;const No=q(Math.floor(qt("warm",100)),5,300),Xa=q(Math.floor(qt("frames",180)),30,1500);let ho=0,Fe=[];function ja(n){if(dt!=="play")return;const t=performance.now();n.log&&(Pt?as():ns(Ct&&rt.isPauseOpen())),n.pause&&(t<Ro||(Pt?as():Ct?Se():is()))}function Cs(n){const t=Math.max(0,(n-zs)/1e3);zs=n;const e=Math.min(t,.05);if(dt==="bench"){if(It+=e,lo(e,Ka(),!0),ho<No)ho++;else if(Fe.push(t*1e3),Fe.length>=Xa){$a();return}requestAnimationFrame(Cs);return}const s=xt.frame(e);ja(s);const o=!Ct&&!Pt;if(o?It+=e:It+=e*.55,Je<1&&(Je=Math.min(1,Je+e/.5)),lo(e,s,o),o&&Te&&(As++,As>150&&(xs+=t,Ze++,Ze>=90))){const a=xs/Ze*1e3;xs=0,Ze=0,a>23&&Yt>.6?(Yt=Math.max(.6,Yt-.1),Ie=0,de()):a<11.5&&Yt<1?(Ie++,Ie>=3&&(Ie=0,Yt=Math.min(1,Yt+.07),de())):Ie=0}requestAnimationFrame(Cs)}function $a(){const n=[...Fe].sort((l,r)=>l-r),t=l=>n[Math.min(n.length-1,Math.max(0,Math.floor(l*(n.length-1))))],e=Fe.reduce((l,r)=>l+r,0)/Math.max(1,Fe.length),s=mt.getContext();let o="unknown";try{const l=s.getExtension("WEBGL_debug_renderer_info");l&&(o=String(s.getParameter(l.UNMASKED_RENDERER_WEBGL)))}catch{}const a=l=>Math.round(l*100)/100,c=mt.info.render,i={tier:he,mode:"auto-swim through origin reef",frames:n.length,warmup:No,canvas:[Xt.width,Xt.height],css:[window.innerWidth,window.innerHeight],devicePixelRatio:window.devicePixelRatio,renderScale:Yt,avgMs:a(e),p50Ms:a(t(.5)),p95Ms:a(t(.95)),p99Ms:a(t(.99)),fpsAvg:a(1e3/Math.max(e,.001)),render:{sceneCalls:ce.sceneStats.calls,sceneTriangles:ce.sceneStats.triangles,scenePoints:ce.sceneStats.points,lastPassCalls:c.calls},memory:{geometries:mt.info.memory.geometries,textures:mt.info.memory.textures},world:Q.stats(),gpu:o,userAgent:navigator.userAgent};window.__bench=i,window.__benchDone=!0,console.log("[HADAL bench]",JSON.stringify(i))}function Ve(n,t){return ht(n,t,st)}function ts(n,t,e,s){let o=0;for(let a=0;a<8;a++){const c=a/8*Math.PI*2;for(const i of[s*.5,s])o=Math.max(o,Math.abs(ht(n+Math.cos(c)*i,t+Math.sin(c)*i,st)-e))}return o}function uo(n,t,e){let s=null,o=1/0;for(let a=-t;a<=t;a++)for(let c=-t;c<=t;c++){const i=es(c,a,st);if(!i||i.kind!==n)continue;const l=ts(i.x,i.z,i.y,e),r=Math.hypot(i.x,i.z)+l*320;r<o&&(o=r,s=i)}return s}function po(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),c=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t,l=Math.min(-2.2,Math.max(Ve(c,i)+2.8,n.y+e)),r=Math.atan2(n.x-c,n.z-i);return{x:c,y:l,z:i,yaw:r,pitch:s,t:o,site:n}}function fo(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),c=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t;let l=Ve(c,i)+2.6;for(let u=1;u<=6;u++){const d=u/7;l=Math.max(l,Ve(c+(n.x-c)*d,i+(n.z-i)*d)+2.1)}const r=Math.max(Math.min(n.y+e,l+e),l),f=Math.atan2(n.x-c,n.z-i),m=q(Math.atan2(n.y+s-r,t),-.9,.9);return{x:c,y:r,z:i,yaw:f,pitch:m,t:o,site:n}}function Za(n,t){const e=Ve;if(n==="diver")return{x:.3,y:Math.max(e(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:Math.PI+.06,pitch:0,t:4.2};if(n==="mobile"||n==="reef")return{x:.3,y:Math.max(e(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:.06,pitch:0,t:4.2};if(n==="surface")return{x:2.6,y:-1.7,z:5,yaw:.3,pitch:.22,t:3.4};if(n==="dropoff"){let s=null,o=-1/0;for(let a=-26;a<=26;a++)for(let c=-26;c<=26;c++){const i=c*24+7,l=a*24-3,r=Math.hypot(i,l);if(r<40||r>650)continue;const f=e(i,l),m=-f;if(m<26||m>80||Gt(i,l,st)!=="dropoff")continue;const u=ts(i,l,f,6);if(!(u>2.6))for(let d=0;d<16;d++){const h=d/16*Math.PI*2,p=Math.sin(h),g=Math.cos(h),w=e(i+p*16,l+g*16)-f,x=e(i+p*24,l+g*24)-f,S=e(i+p*34,l+g*34)-f,v=-(w*.3+x*.3+S*.4);if(!(v<4||w>.6))for(const y of[-.72,.72]){const A=h+y,M=Math.sin(A),k=Math.cos(A),C=f+5.2;let P=!0;for(const T of[6,12,19,27]){const z=e(i+M*T,l+k*T);if(z>C-1||z>f+2){P=!1;break}}if(!P||e(i-M*6,l-k*6)>C-.6||e(i-M*12,l-k*12)>f+2.4)continue;const b=Math.min(v,25)*.6-u*2.2-r*.012;b<=o||(o=b,s={x:i,y:C,z:l,yaw:A,pitch:-.1,t:5})}}}if(s)return s}if(n==="kelp"){const s={sardines:{w:6,rx:5,ry:.9,rz:4,speed:.27,sx:2.6,sy:1,sz:3.3},anthias:{w:5.5,rx:3.4,ry:.7,rz:2.8,speed:.3,sx:1.7,sy:.85,sz:1.7},barracuda:{w:4.5,rx:5.4,ry:.8,rz:4.2,speed:.33,sx:2.9,sy:.9,sz:3.6},tang:{w:3,rx:3.6,ry:.6,rz:3,speed:.24,sx:1.5,sy:.65,sz:1.5},parrotfish:{w:2.5,rx:3,ry:.5,rz:2.6,speed:.22,sx:1.9,sy:.55,sz:1.9}},o=[];for(let u=4.2;u<=14.21;u+=.4)o.push(Math.round(u*100)/100);const a=(u,d)=>{let h=u-d;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;return Math.abs(h)},c=new Map,i=(u,d)=>{const h=u+","+d;let p=c.get(h);if(!p){const g=Math.hypot(u*64+32,d*64+32)<330?1.45:1,w=Ns(u,d,st,t*g),x=new Map;for(const S of o){const v=[];w.life.forEach((y,A)=>{const M=s[y.kind];if(!M)return;const C=(u*73856093^d*19349663^A*83492791^st)&1?-1:1,P=y.phase+S*M.speed*C;v.push({kind:y.kind,w:M.w,sx:M.sx,sy:M.sy,sz:M.sz,x:y.x+Math.cos(P)*M.rx,y:y.y+Math.sin(S*.42+y.phase*1.3)*M.ry,z:y.z+Math.sin(P)*M.rz})});for(const y of To){const A=s[y.kind];if(!A)continue;const M=y.phase+S*y.speed*y.dir;v.push({kind:y.kind,w:A.w,sx:A.sx,sy:A.sy,sz:A.sz,x:y.anchor[0]+Math.cos(M)*y.rx,y:y.anchor[1]+Math.sin(S*.42+y.phase*1.3)*y.ry,z:y.anchor[2]+Math.sin(M)*y.rz})}x.set(S,v)}p={items:w.items,fishByT:x},c.set(h,p)}return p},l=Math.atan(Math.tan(29*Math.PI/180)*(16/9)),r=.506;let f=null,m=-1/0;for(let u=-22;u<=22;u++)for(let d=-22;d<=22;d++){const h=d*10+3,p=u*10-5,g=Math.hypot(h,p);if(g<40||g>420||Gt(h,p,st)!=="kelp")continue;const w=e(h,p),x=-w;if(x<17||x>46)continue;const S=ts(h,p,w,8);if(S>3.4)continue;const v=Math.floor(h/64),y=Math.floor(p/64),A=[],M=[];for(let C=-1;C<=1;C++)for(let P=-1;P<=1;P++){const b=i(v+P,y+C);M.push(b);for(const T of b.items)T.kind==="kelp"&&Math.hypot(T.x-h,T.z-p)<34&&A.push(T)}if(A.length<8)continue;const k=Math.min(-2.2,w+4.4);for(const C of o){const P=[];for(const b of M)for(const T of b.fishByT.get(C))Math.hypot(T.x-h,T.z-p)<48&&P.push(T);for(let b=0;b<48;b++){const T=b/48*Math.PI*2,z=Math.sin(T),D=Math.cos(T),L=h-z*4.1,E=k+1.02,I=p-D*4.1;let W=0,G=0,U=0;for(const ot of A){const pt=ot.x-L,tt=ot.z-I,nt=Math.hypot(pt,tt),lt=a(Math.atan2(pt,tt),T);nt<17&&(G+=(1-nt/18)*1.2),nt<9&&lt<.5&&(U+=1-nt/9),!(nt>34||lt>.78)&&(W+=(1-nt/36)*(1-lt/.95)*1.5)}let Y=0;const B=[!1,!1,!1],_=[!1,!1];let O=0;const K=new Set;for(const ot of P){const pt=ot.x-L,tt=ot.z-I,nt=Math.hypot(pt,tt);if(nt>46)continue;let lt=Math.atan2(pt,tt)-T;for(;lt>Math.PI;)lt-=Math.PI*2;for(;lt<-Math.PI;)lt+=Math.PI*2;const kt=Math.abs(lt),Jt=Math.atan2(ot.y-E,nt);if(kt>1.15)continue;const Oe=5.4+Math.max(ot.sx,ot.sz)*.85*.25;if(nt<Oe&&kt<.95&&Math.abs(Jt)<.75){Y-=(Oe-nt)*2.6;continue}const _e=Math.atan2(Math.max(ot.sx,ot.sz)*.8,Math.max(nt,1)),Ce=Math.atan2(ot.sy*.8,Math.max(nt,1));if(kt-_e>l-.06||Jt-Ce>r-.03||Jt+Ce<-r+.07||kt>l-.07||Jt>r-.03||Jt<-r+.07)continue;const Pe=Math.tan(lt)/Math.tan(l),Ue=Math.tan(Jt-.02)/Math.tan(r);B[Pe<-.33?0:Pe>.33?2:1]=!0,_[Ue>.12?1:0]=!0,K.add(ot.kind),O++;const fe=16/(4+nt),me=1-.45*Math.pow(kt/l,1.5);Y+=ot.w*fe*me+(nt<=20?1.6:0)}const Z=B.filter(Boolean).length,H=Z*2.5+(Z===3?2.5:0)+Math.max(0,O-1)*1+Math.max(0,K.size-1)*.8+_.filter(Boolean).length*.4,ct=W*.5+G*.6+Y*1.5+H*1.6-U*5.5-S*2.2-g*.008;ct<=m||(m=ct,f={x:h,y:k,z:p,yaw:T,pitch:.02,t:C})}}}if(f)return f}if(n==="deep"){const s=[];for(let r=-800;r<=800;r+=6)for(let f=-800;f<=800;f+=6){const m=Math.hypot(f,r);if(m>800)continue;const u=e(f,r);if(-u<190||Gt(f,r,st)!=="abyss")continue;const h=ts(f,r,u,10);if(h>5)continue;const p=u+4.6;for(let g=0;g<48;g++){const w=g/48*Math.PI*2,x=Math.sin(w),S=Math.cos(w);let v=!0;for(const P of[6,12,20,30,42,56,72,90]){const b=e(f+x*P,r+S*P);if(b>p-1.2||P>=20&&b>u+1.2){v=!1;break}}if(!v||e(f-x*6,r-S*6)>p-1||e(f-x*12,r-S*12)>p-.2)continue;const y=u-(e(f+x*42,r+S*42)+e(f+x*64,r+S*64)*1.2+e(f+x*90,r+S*90)*1.4)/3.6;let A=-1/0,M=0,k=!1;for(const P of[-1,1]){let b=-1/0,T=-1/0;for(const z of[16,22,30,40,52,66,82])for(const D of[.25,.7,1.15]){const L=e(f+x*z*D-S*P*z,r+S*z*D+x*P*z)-p;z<=24?T=Math.max(T,L):z<=70&&(b=Math.max(b,L))}T>3&&(k=!0),b>6&&M++,A=Math.max(A,b)}const C=Math.min(y+6,16)*.6+Math.min(A,45)*.55+(M===2?8:0)-(k?20:0)-h*1.5-m*.008;s.push({score:C,pose:{x:f,y:p,z:r,yaw:w,pitch:-.08,t:4.6},fx:x,fz:S})}}s.sort((r,f)=>f.score-r.score);const o=330,a=(r,f,m,u)=>{let d=900;for(let h=18;h<=o;h+=10)for(const p of[-1.15,-.85,-.55,-.25,0,.25,.55,.85,1.15])Gt(r+m*h-u*p*h,f+u*h+m*p*h,st)==="vents"&&(d=Math.min(d,h));for(let h=0;h<8;h++){const p=h/8*Math.PI*2;for(const g of[30,60,90,110])Gt(r+Math.cos(p)*g,f+Math.sin(p)*g,st)==="vents"&&(d=Math.min(d,g))}return d},c=(r,f,m,u)=>{const d=Math.floor(r/Ht),h=Math.floor(f/Ht);for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++){const w=es(d+g,h+p,st);if(!w||w.kind!=="vents")continue;const x=w.x-r,S=w.z-f,v=x*m+S*u,y=-x*u+S*m;if(v>-16&&v<600&&Math.abs(y)<Math.max(0,v)*1.2+16)return!0}return!1};let i=null,l=-1/0;for(const r of s){if(i&&r.score<=l)break;const f=r.pose.x-r.fx*4.1,m=r.pose.z-r.fz*4.1;if(c(f,m,r.fx,r.fz))continue;const u=a(f,m,r.fx,r.fz);let d=r.score;u<o&&(d-=(o-u)*.8),u<90&&(d-=80),!(d<=l)&&(l=d,i=r.pose)}if(i)return i}if(n==="vent"){const s=uo("vents",9,17);if(s)return fo(s,17,7.5,2.6,6.4)}if(n==="whalefall"){const s=uo("whalefall",9,14);if(s)return fo(s,14,5.2,1.1,4.8)}if(n==="shrine"){const s=We.find(a=>a.kind==="shrine"),o=ss(s,st);return po(o,9.5,2.6,.04,4.6)}if(n==="colonnade"){const s=We.find(a=>a.kind==="colonnade"),o=ss(s,st);return po(o,12,3,.02,4.2)}return{x:.3,y:Math.max(e(.3,-2.6)+2.5,-6.9),z:-2.6,yaw:.06,pitch:-.055,t:4.2}}async function Qa(n){Co=n==="diver"||At.get("view")==="front";const t=Za(n,Q.density),e=qt("x",t.x),s=qt("z",t.z),o=At.has("y")?qt("y",t.y):At.has("x")||At.has("z")||At.has("alt")?Math.max(Ve(e,s)+qt("alt",2.9),-700):t.y,a=qt("yaw",t.yaw),c=qt("pitch",t.pitch),i=Ga??qt("t",t.t),l=Fa||n==="mobile";if(n==="mobile"&&(xt.touchMode=!0,document.body.classList.add("has-touch")),l){document.body.classList.remove("is-loading"),rt.showPlaying(),rt.setTier(he);const m=document.getElementById("intro");m&&(m.style.display="none")}else document.body.classList.add("shot-mode");t.site&&Q.ensureLandmark(t.site),N.teleport(e,o,s,a,c),t.site&&Q.ensureLandmark(t.site),Q.update(N.pos,i,999,!0),ue.animate(i,2.3+i,.32,.12),ue.sync(N.pos,N.yaw,N.pitch,0,N.lightPower),at.snap(N.pos,N.yaw,N.pitch,st),at.update(.016,i,N.pos,N.vel,{yaw:N.yaw,pitch:N.pitch,strafe:0,boost:0,speedNorm:0,reducedMotion:!1},st),It=i,ft.uTime.value=i;const r=Bo(0,e,s,!0,!1);Mt.update(at.camera,Math.max(0,-at.camera.position.y),N.lightPower,!1);const f=Q.ventEmitters();if(f.length>0){const m=at.camera.position.x,u=at.camera.position.y,d=at.camera.position.z;for(let h=0;h<90;h++)ne.feedVents(f,m,u,d,.066,i-6+h*.066),ne.update(.066)}if(l){at.camera.updateMatrixWorld();const m=Ls(N.depth);rt.update({depth:N.depth,heading:N.headingDeg,zoneName:m.name,zoneId:m.id,biomeName:Me[r].name,camera:at.camera,scanMarkers:[],scanActive:!1,scanProgress:0,logOpen:!1,paused:!1})}de();try{await mt.compileAsync(Q.scene,at.camera)}catch{}for(let m=0;m<3;m++)It=i+m*.016,Ws(It);Te=!0,window.__ready=!0,window.__shot={name:n,x:e,y:o,z:s,yaw:a,pitch:c,t:i,tier:he,canvas:[Xt.width,Xt.height],biome:Gt(e,s,st)}}function Ja(){return It}const ti={state:()=>{const n=Ls(N.depth);return{ready:Te,mode:dt,seed:st,tier:he,quality:it.quality,renderScale:Yt,paused:Ct,logOpen:Pt,pos:[N.pos.x,N.pos.y,N.pos.z],yaw:N.yaw,pitch:N.pitch,depth:N.depth,speed:N.speed(),heading:N.headingDeg,zone:n.id,biome:le??Gt(N.pos.x,N.pos.z,st),biomeName:Me[le??Gt(N.pos.x,N.pos.z,st)].name,scanTime:N.scanTime,scanCooldown:N.scanCooldown,scanMarkers:N.scanMarkerTargets.length,catalog:[...it.catalog],relics:[...it.relics],deepest:it.deepest,distance:N.distance,bestDistance:it.bestDistance,world:Q.stats(),notices:document.getElementById("notice-stack")?.children.length??0,render:{calls:mt.info.render.calls,triangles:mt.info.render.triangles},canvas:[Xt.width,Xt.height]}},teleport:(n,t,e,s=0,o=0)=>{N.teleport(n,t,e,s,o),at.snap(N.pos,s,o,st),Q.update(N.pos,It,999,!0)},startPose:()=>({x:vt.x,y:vt.y,z:vt.z,yaw:vt.yaw,pitch:vt.pitch}),returnToReef:()=>Lo(),setTier:n=>Io(n),setMuted:n=>Eo(n),pause:()=>is(),resume:()=>Se(),openLog:(n=!1)=>ns(n),closeLog:()=>as(),findLandmark:n=>Q.findLandmark(n,N.pos.x,N.pos.z),discoverNearby:(n=5)=>{N.forceDiscoverAll(n),rt.refreshLog()},notice:(n,t,e)=>rt.pushNotice(n,t,e),markers:()=>N.scanMarkerTargets,draw:()=>Ws(It),seabedY:(n,t)=>ht(n,t,st),biomeAt:(n,t)=>Gt(n,t,st),cellPlan:(n,t)=>Ns(n,t,st),save:it,player:N,world:Q,camera:at,audio:gt,input:xt,pipeline:ce,shared:ft,renderer:mt,hud:rt,time:Ja};window.__HADAL__=ti;Xt.addEventListener("webglcontextlost",n=>{n.preventDefault(),dt==="play"&&(Ct=!0,xt.setEnabled(!1)),Gs("The graphics context was lost","The browser reset the graphics device. Your dive is saved. Reload to return to the water.","Reload dive",()=>location.reload())});window.addEventListener("pagehide",()=>ze());document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&ze()});function ei(){if(de(),dt==="shot"){Qa(zo);return}N.teleport(vt.x,vt.y,vt.z,vt.yaw,vt.pitch),at.snap(N.pos,vt.yaw,vt.pitch,st);const n=Q.chunkRadius;Q.chunkRadius=1,Q.update(N.pos,0,0,!0),Q.chunkRadius=n;const t=()=>{zs=performance.now(),requestAnimationFrame(Cs)};if(dt==="bench"){document.body.classList.add("shot-mode"),Q.update(N.pos,0,999,!0);const s=()=>t();mt.compileAsync?mt.compileAsync(Q.scene,at.camera).then(s,s):s();return}rt.showPlaying(),document.body.classList.remove("is-loading"),ze();const e=()=>{As=0,t();const s=()=>{Te||(Te=!0,window.__ready=!0)};requestAnimationFrame(()=>requestAnimationFrame(s))};mt.compileAsync?mt.compileAsync(Q.scene,at.camera).then(e,e):e()}ei();
