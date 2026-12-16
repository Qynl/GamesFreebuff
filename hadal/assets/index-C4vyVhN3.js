import{V as Z,C as mt,a as Kt,S as Ft,D as ue,N as Fo,A as xs,b as po,O as Go,H as Gs,U as Wo,P as fo,M as At,W as Ws,L as Ge,R as Vs,c as Vo,B as Xt,d as H,I as Ms,e as _o,f as mo,G as kt,g as Oo,h as _s,i as vo,j as go,k as We,l as Uo,m as Pt,n as Vt,T as Gt,o as Dt,p as ts,q as qo,F as pe,r as Yo,s as Ko,t as Ho,u as jo}from"./three-DmTlWBlX.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const De=[{id:"manta",name:"Reef Manta Ray",latin:"Mobula alfredi",radius:15,note:"Wingspan up to five metres. It circles where the reef meets open water."},{id:"turtle",name:"Green Sea Turtle",latin:"Chelonia mydas",radius:11,note:"A grazing resident of the shallows. It surfaces for air between mouthfuls of seagrass."},{id:"shark",name:"Grey Reef Shark",latin:"Carcharhinus amblyrhynchos",radius:14,note:"Patrols the drop-off. Curious, quick, and gone before most divers look twice."},{id:"whale",name:"Humpback Whale",latin:"Megaptera novaeangliae",radius:26,note:"Its song carries for miles. In the sunlit layer it passes like a slow island."},{id:"jelly",name:"Moon Jelly",latin:"Aurelia aurita",radius:6.5,note:"A drifting lamp of the twilight zone. It pulses without hurry and glows when near."},{id:"staghorn",name:"Staghorn Coral",latin:"Acropora cervicornis",radius:4.5,note:"Fast-growing branching coral. Dense thickets shelter small fish across the shelf."},{id:"seafan",name:"Gorgonian Sea Fan",latin:"Gorgonia ventalina",radius:4.5,note:"A living lattice that turns into the current to filter food from the water."},{id:"kelp",name:"Giant Kelp",latin:"Macrocystis pyrifera",radius:5,note:"Forests of kelp rise toward the light, swaying with every swell."},{id:"anthias",name:"Anthias School",latin:"Pseudanthias squamipinnis",radius:8,note:"Orange clouds of small fish that hover around coral heads and snap back when startled."},{id:"sardines",name:"Sardine School",latin:"Sardinops sagax",radius:9,note:"Hundreds move as one silver body, flashing when they turn."},{id:"tang",name:"Yellow Tang",latin:"Zebrasoma flavescens",radius:5,note:"A bright disc of yellow that grazes algae from the coral gardens."},{id:"parrotfish",name:"Parrotfish",latin:"Scarus ghobban",radius:5.5,note:"Its beak scrapes algae from coral, and the sand it leaves behind builds beaches."},{id:"barracuda",name:"Great Barracuda",latin:"Sphyraena barracuda",radius:9,note:"A silver patrol of the kelp forest and the drop-off. It hangs in the blue, then is gone in one flick."},{id:"grouper",name:"Reef Grouper",latin:"Epinephelus fuscoguttatus",radius:7,note:"A patient hunter of the coral floor. It drifts between bommies and watches divers pass."},{id:"sponge",name:"Tube Sponge",latin:"Aplysina archeri",radius:4.5,note:"Long hollow tubes filter the current. Warm water and the right light wake their colours."}],Re=[{id:"colonnade",name:"Sunken Colonnade",radius:22,note:"A ring of columns from a harbour that drowned. Algae keeps the stone alive."},{id:"vents",name:"Thermal Vent Field",radius:22,note:"Mineral chimneys breathe warm smoke into the cold. Life here runs on chemistry, not sunlight."},{id:"whalefall",name:"Whale Fall",radius:20,note:"A whale that sank to the seabed and became a feast for a whole ecosystem."},{id:"shrine",name:"Geode Shrine",radius:20,note:"A split boulder around a crystal heart. Something amber waits inside."}],Ie=new Map(De.map(n=>[n.id,n])),ks=new Map(Re.map(n=>[n.id,n]));function Xo(n){const t=Ie.get(n);if(t)return{kind:"species",name:t.name,note:t.note,latin:t.latin};const e=ks.get(n);return e?{kind:"landmark",name:e.name,note:e.note}:null}const $o=De.length+Re.length,X=Math.PI*2;function q(n,t,e){return n<t?t:n>e?e:n}function Zo(n){return n<0?0:n>1?1:n}function te(n,t,e){return n+(t-n)*e}function yt(n,t,e){if(n===t)return e<n?0:1;const s=Zo((e-n)/(t-n));return s*s*(3-2*s)}function ft(n,t,e,s){return te(n,t,1-Math.exp(-e*s))}function Qo(n,t){let e=(t-n)%X;return e>Math.PI&&(e-=X),e<-Math.PI&&(e+=X),e}function Jo(n,t,e,s){return n+Qo(n,t)*(1-Math.exp(-7.5*s))}function tn(n){return n>=1e3?`${(n/1e3).toFixed(2)} km`:`${n.toFixed(0)} m`}function Os(n){return n<100?n.toFixed(1):n.toFixed(0)}const J=n=>{const t=document.getElementById(n);if(!t)throw new Error(`Missing #${n}`);return t};class en{cb;save;compassStrip;compassDeg;compassWindow;depthNum;depthZone;zoneLabel;depthTicks;depthRail;markerPool=[];scanLayer;noticeStack;intro;logPanel;pausePanel;logBody;logStats;logCount;lastZone="";lastBiome="";lastTickDepth=-999;lastHeadingTxt="";lastDepthTxt="";resetArmed=!1;resetTimer=0;introTitleTimer=0;introDismissed=!1;proj=new Z;constructor(t,e){this.save=t,this.cb=e,this.compassStrip=J("compass-strip"),this.compassDeg=J("compass-deg"),this.compassWindow=document.querySelector(".compass-window"),this.depthNum=J("depth-num"),this.depthZone=J("depth-zone"),this.zoneLabel=J("zone-label"),this.depthTicks=J("depth-ticks"),this.depthRail=document.querySelector(".depth-rail"),this.scanLayer=J("scan-layer"),this.noticeStack=J("notice-stack"),this.intro=J("intro"),this.logPanel=J("log-panel"),this.pausePanel=J("pause-panel"),this.logBody=J("log-body"),this.logStats=J("log-stats"),this.logCount=J("log-count"),this.buildCompass();for(let s=0;s<5;s++){const o=document.createElement("div");o.className="marker",o.style.opacity="0";const a=document.createElement("i"),r=document.createElement("span"),i=document.createElement("b");o.append(a,r,i),this.scanLayer.appendChild(o),this.markerPool.push(o)}this.bind(),this.setTier("auto"),this.setMuted(t.muted),this.refreshLog(),this.introTitleTimer=window.setTimeout(()=>{this.introDismissed||this.intro.classList.add("is-title-gone")},4800)}bind(){J("btn-log").addEventListener("click",()=>{this.click(),this.cb.onOpenLog()}),J("btn-pause").addEventListener("click",()=>{this.click(),this.cb.onPauseButton()}),J("log-close").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),J("log-resume").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),J("pause-close").addEventListener("click",()=>{this.click(),this.cb.onResume()}),J("pause-resume").addEventListener("click",()=>{this.click(),this.cb.onResume()}),J("pause-log").addEventListener("click",()=>{this.click(),this.cb.onPauseLog()}),J("pause-return").addEventListener("click",()=>{this.click(),this.cb.onReturnToReef()}),J("reset-log").addEventListener("click",()=>{this.click(),this.resetArmed?(this.resetArmed=!1,window.clearTimeout(this.resetTimer),J("reset-log").textContent="Clear Field Log",this.cb.onReset()):(this.resetArmed=!0,J("reset-log").textContent="Press again to clear the log",window.clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,J("reset-log").textContent="Clear Field Log"},3200))}),document.querySelectorAll("[data-tier]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetTier(t.dataset.tier)})}),document.querySelectorAll("[data-sound]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetMuted(t.dataset.sound==="off")})}),document.querySelectorAll("[data-touch]").forEach(t=>{const e=t.dataset.touch,s=a=>{a.preventDefault(),t.classList.add("is-held"),this.cb.onTouch(e,!0)},o=a=>{a.preventDefault(),t.classList.remove("is-held"),this.cb.onTouch(e,!1)};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("pointerleave",o)})}click(){}buildCompass(){const t=document.createDocumentFragment(),e={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-180;s<=540;s+=15){const o=(s%360+360)%360,a=document.createElement("span");a.className="ctick";const r=o%45===0;r&&a.classList.add("is-major");let i="";r?i=e[o]??"":o%30===0&&(i=String(o)),a.textContent=i,a.style.left=`${(s+180)/15*40+20}px`,t.appendChild(a)}this.compassStrip.appendChild(t)}showPlaying(){document.body.classList.add("is-playing"),J("hud").setAttribute("aria-hidden","false")}dismissIntro(){this.introDismissed||(this.introDismissed=!0,window.clearTimeout(this.introTitleTimer),this.intro.classList.add("is-done"),document.body.classList.add("is-exploring"),window.setTimeout(()=>{this.intro.style.display="none"},1600))}setPrompt(t){const e=J("prompt-text");e&&(e.textContent=t)}pushNotice(t,e,s){for(;this.noticeStack.children.length>=3;)this.noticeStack.firstElementChild?.remove();const o=document.createElement("div");o.className="notice",o.dataset.kind=t;const a=document.createElement("span");a.className="notice-sigil",a.textContent=t==="relic"?"◆":t==="landmark"?"◇":"✦";const r=document.createElement("div");r.className="notice-copy";const i=document.createElement("span");i.className="notice-title",i.textContent=e;const l=document.createElement("span");l.className="notice-sub",l.textContent=s,r.append(i,l),o.append(a,r),this.noticeStack.appendChild(o),window.setTimeout(()=>{o.classList.add("is-out"),window.setTimeout(()=>o.remove(),700)},4600)}update(t){const e=(t.heading%360+360)%360,s=this.compassWindow.clientWidth||330,o=(e+180)/15*40+20;this.compassStrip.style.transform=`translate3d(${(-(o-s/2)).toFixed(1)}px, 0, 0)`;const a=`${String(Math.round(e)%360).padStart(3,"0")}°`;a!==this.lastHeadingTxt&&(this.lastHeadingTxt=a,this.compassDeg.textContent=a);const r=Os(t.depth);r!==this.lastDepthTxt&&(this.lastDepthTxt=r,this.depthNum.textContent=r),t.zoneName!==this.lastZone&&(this.lastZone=t.zoneName,this.depthZone.textContent=t.zoneName.toUpperCase()),t.biomeName!==this.lastBiome&&(this.lastBiome=t.biomeName,this.zoneLabel.textContent=t.biomeName.toUpperCase()),Math.abs(t.depth-this.lastTickDepth)>.45&&(this.lastTickDepth=t.depth,this.renderDepthTicks(t.depth));const i=t.scanActive&&t.scanMarkers.length>0,l=t.scanActive?Math.min(1,t.scanProgress/.08)*Math.min(1,(1-t.scanProgress)/.18):0;for(let c=0;c<this.markerPool.length;c++){const p=this.markerPool[c],m=t.scanMarkers[c];if(!i||!m){p.style.opacity!=="0"&&(p.style.opacity="0");continue}this.proj.set(m.x,m.y,m.z).project(t.camera);const h=this.proj.z>1||this.proj.z<-1,u=(this.proj.x*.5+.5)*window.innerWidth,d=(-this.proj.y*.5+.5)*window.innerHeight;if(!(!h&&u>30&&u<window.innerWidth-90&&d>46&&d<window.innerHeight-70)){p.style.opacity="0";continue}p.dataset.kind=m.kind,p.style.left=`${u.toFixed(1)}px`,p.style.top=`${d.toFixed(1)}px`,p.style.opacity=l.toFixed(3);const g=p.children[1],w=p.children[2],k=`${m.name.toUpperCase()}`;g.textContent!==k&&(g.textContent=k);const z=`${Math.round(m.dist)}m`;w.textContent!==z&&(w.textContent=z)}}renderDepthTicks(t){const e=this.depthRail.clientHeight||190,s=Math.round(t/10)*10,o=e/64;let a="";for(let r=-3;r<=3;r++){const i=s+r*10,l=e/2+(i-t)*o;if(l<6||l>e-6)continue;const c=Math.round(i/10)%2===0;a+=`<span class="depth-tick${c?" is-ten":""}" style="top:${l.toFixed(1)}px">${i}</span>`}this.depthTicks.innerHTML=a}setLogOpen(t){this.logPanel.hidden=!t,t&&(this.refreshLog(),this.logPanel.querySelector(".panel-card")?.focus?.())}setPaused(t){this.pausePanel.hidden=!t}isPauseOpen(){return!this.pausePanel.hidden}isLogOpen(){return!this.logPanel.hidden}setTier(t){document.querySelectorAll("[data-tier]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.tier===t))})}setMuted(t){document.querySelectorAll("[data-sound]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.sound==="off"===t))})}refreshLog(){const t=this.save,e=De.filter(f=>t.catalog.includes(f.id)).length,s=Re.filter(f=>t.catalog.includes(f.id)).length;this.logCount.textContent=`${String(e+s).padStart(2,"0")}/${$o}`,this.logStats.innerHTML="";const o=[["Deepest point",`${Os(t.deepest)} m`,!1],["Furthest glide",tn(t.bestDistance),!1],["Relics recovered",String(t.relics.length),t.relics.length>0]];for(const[f,g,w]of o){const k=document.createElement("div");k.className=`stat${w?" is-accent":""}`;const z=document.createElement("b");z.textContent=g;const v=document.createElement("span");v.textContent=f.toUpperCase(),k.append(z,v),this.logStats.appendChild(k)}this.logBody.innerHTML="";const a=(f,g)=>{const w=document.createElement("div");w.className="log-section";const k=document.createElement("h3");k.textContent=f;const z=document.createElement("span");z.textContent=g,k.appendChild(z);const v=document.createElement("div");return v.className="log-grid",w.append(k,v),this.logBody.appendChild(w),v},r=a("Species",`${e} / ${De.length} logged`);for(const f of De){const g=t.catalog.includes(f.id),w=document.createElement("div");w.className=`log-entry${g?"":" is-locked"}`;const k=document.createElement("span");k.className="log-entry-dot";const z=document.createElement("div");z.className="log-entry-copy";const v=document.createElement("span");if(v.className="log-entry-name",v.textContent=g?f.name:"· · ·",z.appendChild(v),g){const y=document.createElement("span");y.className="log-entry-latin",y.textContent=f.latin;const T=document.createElement("span");T.className="log-entry-note",T.textContent=f.note,z.append(y,T)}else{const y=document.createElement("span");y.className="log-entry-note",y.textContent="Not yet seen. Swim close or pulse scan nearby life.",z.appendChild(y)}w.append(k,z),r.appendChild(w)}const i=a("Landmarks",`${s} / ${Re.length} documented`);for(const f of Re){const g=t.catalog.includes(f.id),w=document.createElement("div");w.className=`log-entry${g?"":" is-locked"}`;const k=document.createElement("span");k.className="log-entry-dot";const z=document.createElement("div");z.className="log-entry-copy";const v=document.createElement("span");v.className="log-entry-name",v.textContent=g?f.name:"· · ·";const y=document.createElement("span");y.className="log-entry-note",y.textContent=g?f.note:"A structure waits somewhere in the deep. Pulse scan wide and follow the amber light.",z.append(v,y),w.append(k,z),i.appendChild(w)}const l=a("Amber relics",`${t.relics.length} recovered`),c=document.createElement("div");c.className="log-entry";const p=document.createElement("span");p.className="log-entry-dot";const m=document.createElement("div");m.className="log-entry-copy";const h=document.createElement("span");h.className="log-entry-name",h.textContent=t.relics.length>0?`${t.relics.length} relic${t.relics.length===1?"":"s"} in your hold`:"None recovered yet";const u=document.createElement("span");u.className="log-entry-note",u.textContent="Amber relics float in shrine hearts, among ruins and beside the fall. Swim through their glow to collect them.",m.append(h,u),c.append(p,m),l.appendChild(c);const d=J("log-note");d&&(d.textContent=`Seed ${t.seed} · saved in this browser · ${t.dives} dive${t.dives===1?"":"s"}`)}showFatal(t,e,s,o){const a=J("fatal");a.hidden=!1,a.innerHTML="";const r=document.createElement("h2");r.textContent=t;const i=document.createElement("p");if(i.textContent=e,a.append(r,i),s&&o){const l=document.createElement("button");l.type="button",l.textContent=s,l.addEventListener("click",o),a.appendChild(l)}}dispose(){window.clearTimeout(this.introTitleTimer),window.clearTimeout(this.resetTimer)}}const sn=new Z(.3,.86,.42).normalize();function on(){return{uTime:{value:0},uCamPos:{value:new Z},uSunDir:{value:sn.clone()},uSunColor:{value:new mt(1,.8,.56).multiplyScalar(3.6)},uWaterDeep:{value:new mt(6e-4,.0022,.0062)},uWaterShallow:{value:new mt(.01,.088,.15)},uAbsorb:{value:new Z(.028,.011,.0052)},uFogDensity:{value:.014},uDivePos:{value:new Z},uDiveDir:{value:new Z(0,0,1)},uDiveColor:{value:new mt(0,0,0)},uDiveCone:{value:new Kt(.7,.9)},uDiveRange:{value:44},uPointScale:{value:1},uBiomeShallow:{value:new mt(1,1,1)},uBiomeDeep:{value:new mt(1,1,1)},uBiomeAmbient:{value:new mt(1,1,1)},uBiomeLift:{value:new mt(0,0,0)},uBiomeFog:{value:1}}}const ne=`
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
`,nn=`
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
`,an=`
${ne}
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
  vec3 sandShallow = vec3(0.335, 0.295, 0.215);
  vec3 sandMid = vec3(0.235, 0.232, 0.205);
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
  vec3 sandReef = sand * vec3(1.12, 1.02, 0.86);
  sandReef = mix(sandReef, vec3(0.32, 0.22, 0.20) * (0.7 + 0.5 * n2), rubble * 0.42);
  vec3 sandKelp = sand * vec3(0.60, 0.68, 0.46);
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
  // Caustics land on sand as fine grain only: the sharp caustic() web is NOT
  // used on sand at all (any web scale shows its thin pale ring / worm curls
  // on close-ups and slopes). Instead the sun brightness = a smooth low-
  // frequency fbm light envelope plus per-grain sparkle near the camera, both
  // multiplied by the sand grain term.
  float camD = length(vWorld - uCamPos);
  // Sparkle only close and when facing the sand: at grazing angles or past a
  // few metres its footprint exceeds the noise cells and would smear.
  float nearF = (1.0 - smoothstep(1.5, 8.0, camD)) * smoothstep(0.25, 0.65, dot(N, V));
  float slow = fbm3(xz * 0.055 + vec2(4.0, 9.0));
  float gs = 38.0 / (1.0 + camD * 0.22);
  float glint = vnoise(xz * gs + vec2(uTime * 0.5, -uTime * 0.35)) * 0.55
              + vnoise(xz * gs * 2.1 - vec2(uTime * 0.6, uTime * 0.3)) * 0.45;
  float causticMul = 1.0 + (0.26 * (slow - 0.5) * (1.0 - 0.5 * nearF) + 0.85 * glint * glint * nearF) * (0.35 + 0.65 * grain) * 0.9 * cf;
  vec3 sun = uSunColor * sunT * (max(ndl, 0.0) * 0.50 + wrap * 0.055) * causticMul;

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

  // Vent ground: glowing fissures between basalt plates, pulsing slowly.
  float fN = fbm3(xz * 0.62 + vec2(3.0, 8.0));
  float ventPatch = smoothstep(0.42, 0.68, fbm3(xz * 0.055 + vec2(9.0, 4.0)));
  float fissure = smoothstep(0.032, 0.0, abs(fN - 0.5)) * (1.0 - 0.6 * rockMask) * ventPatch;
  float fissPulse = 0.62 + 0.38 * sin(uTime * 0.9 + xz.x * 0.35 + xz.y * 0.22);
  col += vec3(0.95, 0.27, 0.055) * fissure * fissPulse * wVent * (0.4 + 0.6 * exp(-depth * 0.0035));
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
`;function rn(n){return new Ft({uniforms:{...n,uCausticStrength:{value:1}},vertexShader:nn,fragmentShader:an})}const cn=`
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
`,ln=`
${ne}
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
`;function Us(n,t=1){return new Ft({uniforms:{...n,uSwayStrength:{value:t}},vertexShader:cn,fragmentShader:ln,side:ue})}const hn=`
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
`,un=`
${ne}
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
`;function qs(n,t){return new Ft({uniforms:{...n,uSwimSpeed:{value:t.swimSpeed},uSwayAmp:{value:t.swayAmp},uFinAmp:{value:t.finAmp},uRimColor:{value:new mt(...t.rimColor)},uEmissiveColor:{value:new mt(...t.emissive??[0,0,0])},uSpecStrength:{value:t.specStrength??.75},uSpecPower:{value:t.specPower??38},uEmitPulse:{value:t.emitPulse??1}},vertexShader:hn,fragmentShader:un,side:ue})}const dn=`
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
`,pn=`
${ne}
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
`;function fn(n){return new Ft({uniforms:{...n,uSwimSpeed:{value:1.6}},vertexShader:dn,fragmentShader:pn,transparent:!0,depthWrite:!1,side:ue})}const mn=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,vn=`
${ne}
varying vec3 vWorld;

vec2 waveGrad(vec2 p, float t, float hf) {
  vec2 g = vec2(0.0);
  vec2 d1 = vec2(0.83, 0.56);
  vec2 d2 = vec2(-0.48, 0.88);
  vec2 d3 = vec2(0.31, -0.95);
  vec2 d4 = vec2(-0.89, -0.45);
  vec2 d5 = vec2(0.62, 0.78);
  vec2 d6 = vec2(-0.72, 0.69);
  vec2 d7 = vec2(0.92, -0.39);
  vec2 d8 = vec2(-0.36, -0.93);
  g += d1 * 0.040 * cos(dot(p, d1) * 0.52 + t * 1.05);
  g += d2 * 0.044 * cos(dot(p, d2) * 0.81 + t * 1.35 + 1.3);
  g += d3 * 0.078 * cos(dot(p, d3) * 1.35 + t * 1.8 + 2.1) * (0.45 + 0.55 * hf);
  g += d4 * 0.082 * cos(dot(p, d4) * 2.10 + t * 2.3 + 4.2) * (0.25 + 0.75 * hf);
  // Higher frequencies fade with steeper powers of hf: at distance only the
  // broad bands survive, so bright wave-face highlights never resolve into a
  // diamond/checker lattice on the far ceiling.
  float h2 = hf * hf;
  g += d5 * 0.078 * cos(dot(p, d5) * 3.35 + t * 2.9 + 0.7) * h2;
  g += d6 * 0.070 * cos(dot(p, d6) * 5.40 + t * 3.4 + 2.6) * h2 * hf;
  g += d7 * 0.058 * cos(dot(p, d7) * 8.60 + t * 4.1 + 5.0) * h2 * h2;
  g += d8 * 0.048 * cos(dot(p, d8) * 13.2 + t * 5.2 + 1.9) * h2 * h2 * hf;
  return g;
}

// Low-frequency wave gradient (wavelengths >= 3 m): used for the Snell window
// threshold so its edges stay smooth instead of zig-zagging on fine ripples.
vec2 waveGradLow(vec2 p, float t) {
  vec2 d1 = vec2(0.83, 0.56);
  vec2 d2 = vec2(-0.48, 0.88);
  vec2 d3 = vec2(0.31, -0.95);
  vec2 d4 = vec2(-0.89, -0.45);
  vec2 g = d1 * (0.040 * cos(dot(p, d1) * 0.52 + t * 1.05));
  g += d2 * (0.044 * cos(dot(p, d2) * 0.81 + t * 1.35 + 1.3));
  g += d3 * (0.078 * cos(dot(p, d3) * 1.35 + t * 1.8 + 2.1));
  g += d4 * (0.082 * cos(dot(p, d4) * 2.10 + t * 2.3 + 4.2));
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
  vec2 g = waveGrad(p, uTime, hf);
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
  vec2 gW = waveGradLow(p, uTime);
  vec3 Nw = normalize(vec3(-gW.x, 1.0, -gW.y));
  float ndi = sat(dot(I, -Nw));
  float kT = 1.0 - 1.33 * 1.33 * (1.0 - ndi * ndi);
  float win = smoothstep(-0.07, 0.3, kT);
  vec3 Rdir = normalize(R + vec3(0.0001, 1.0, 0.0));
  float s = max(dot(Rdir, normalize(uSunDir)), 0.0);

  // Above the surface, seen through the Snell window: bright sky and sun glare.
  vec3 sky = mix(vec3(0.08, 0.26, 0.46), vec3(0.30, 0.52, 0.72), sat(Rdir.y));
  sky += uSunColor * (pow(s, 900.0) * 3.2 + pow(s, 90.0) * 0.30 + pow(s, 8.0) * 0.045);
  float cz = min(caustic(p * 0.13 + vec2(0.0, 2.0), uTime * 0.55), 1.0) * czK;
  sky *= 0.88 + 0.24 * cz;

  // Total internal reflection: a rolling ceiling of wave undersides. Crests tilted
  // toward the sun catch light; caustic filaments trace the moving surface.
  vec3 reflDir = reflect(I, N);
  reflDir.y = min(reflDir.y, -0.06);
  vec3 under = waterColor(reflDir, uCamPos.y) * 1.25;
  float cz1 = caustic(p * 0.16 + vec2(0.0, 2.0), uTime * 0.55) * czK;
  float cz2 = min(caustic(p * 0.071 + vec2(5.3, 1.1), uTime * 0.31 + 2.0), 1.0) * czK;
  // Wave faces tilted toward the sun catch light; grazing mirrors stay dark.
  float crest = sat(0.5 + dot(g, normalize(uSunDir.xz)) * 5.4);
  float crest2 = crest * crest;
  float crest3 = crest2 * crest;
  float elev = smoothstep(0.06, 0.55, I.y);
  vec3 ceilTint = mix(vec3(0.02, 0.085, 0.13), vec3(0.36, 0.68, 0.82), crest2);
  // Wave troughs stay dark; ripple faces and caustic filaments carry the light
  // so ripple structure reads across the mid and upper ceiling.
  under *= 0.70 + 0.45 * crest2;
  under += ceilTint * (0.20 * crest3 + 1.25 * cz1 * (0.16 + 0.84 * crest2) + 0.42 * cz2 * (0.4 + 0.6 * crest)) * sunTransmit(uCamPos.y + 5.0) * (0.25 + 0.75 * elev);
  under += vec3(0.10, 0.24, 0.30) * crest3 * crest3 * 0.60 * (0.25 + 0.75 * elev) * sunTransmit(uCamPos.y + 3.0);
  under += vec3(0.012, 0.050, 0.070) * (0.2 + 0.8 * crest2) * elev * sunTransmit(uCamPos.y + 10.0);
  // Ripple highlights across the field, stronger near grazing where the wave
  // lines compress toward the horizon and the ceiling melts into open water.
  under += vec3(0.060, 0.150, 0.200) * crest3 * (0.55 + 0.45 * (1.0 - elev)) * sunTransmit(uCamPos.y + 4.0);
  float fres = pow(1.0 - sat(dot(-I, N)), 3.0);
  under *= 0.82 + 0.36 * fres;

  vec3 col = mix(under, sky, win);
  // Bright silvery rim at the critical angle.
  float rim = win * (1.0 - win) * 3.4;
  col += vec3(0.30, 0.56, 0.66) * rim * (0.3 + 0.7 * sat(dot(I, uSunDir)));

  // Grazing view near the horizon: melt the ceiling into open-water colour so
  // the surface never ends in a hard horizon line against the backdrop.
  float graze = smoothstep(0.015, 0.24, I.y);
  col = mix(waterColor(dW / dist, uCamPos.y), col, 0.22 + 0.78 * graze);
  // Fog to the same water colour as the backdrop so the ceiling melts into
  // open water instead of ending in a horizon line.
  float f = 1.0 - exp(-dist * fogDensityAt(uCamPos.y));
  col = mix(col, waterColor(dW / dist, uCamPos.y), sat(f));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), 1.0);
}
`;function gn(n){return new Ft({uniforms:{...n},vertexShader:mn,fragmentShader:vn,side:ue})}const wn=`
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
`,yn=`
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
`;function bn(n){return new Ft({uniforms:{...n,uShaftAlpha:{value:.5},uWrapBox:{value:new Kt(70,70)}},vertexShader:wn,fragmentShader:yn,transparent:!0,depthWrite:!1,blending:xs,side:ue})}const xn=`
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
  vAlpha = edge * smoothstep(0.6, 2.2, dist) * (0.28 + 0.72 * depthFade) * (0.72 + dl * 0.9);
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
`,Mn=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  float a = smoothstep(1.0, 0.0, r);
  a *= a;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;function kn(n){return new Ft({uniforms:{...n,uBox:{value:46},uDiveOn:{value:0}},vertexShader:xn,fragmentShader:Mn,transparent:!0,depthWrite:!1,blending:xs})}const Tn=`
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
`,An=`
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
`;function Sn(n){return new Ft({uniforms:{...n},vertexShader:Tn,fragmentShader:An,transparent:!0,depthWrite:!1,blending:Fo})}const zn=`
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Cn=`
${ne}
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
`;function Ys(n,t){return new Ft({uniforms:{...n,uColor:{value:new mt(...t.color)},uEmissive:{value:new mt(...t.emissive??[0,0,0])},uRimColor:{value:new mt(...t.rimColor??[.25,.5,.65])},uSpecPower:{value:t.specPower??36},uSpecStrength:{value:t.specStrength??.35},uRimStrength:{value:t.rimStrength??.22}},vertexShader:zn,fragmentShader:Cn,side:ue})}const Pn=`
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
`,Dn=`
${ne}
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
`;function Rn(n){return new Ft({uniforms:{...n},vertexShader:Pn,fragmentShader:Dn,side:ue})}const wo={show:{id:"show",label:"Show",dprCap:1.75,msaa:4,chunkRadius:3,particles:4200,godrays:!0,bloomLevels:5,shafts:18,fxScale:1,scatter:1},balanced:{id:"balanced",label:"Balanced",dprCap:1.4,msaa:2,chunkRadius:3,particles:3200,godrays:!0,bloomLevels:5,shafts:13,fxScale:.85,scatter:.64},light:{id:"light",label:"Light",dprCap:1,msaa:0,chunkRadius:2,particles:1900,godrays:!1,bloomLevels:4,shafts:7,fxScale:.65,scatter:.46}},Ln=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,In=`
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
`,En=`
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
`,Bn=`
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
`,Nn=`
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
`,Fn=`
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
`,Gn=`
${ne}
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
`,Ks=new Z,Hs=new Z,js=new Z;class Wn{renderer;hdr;bloomDown=[];bloomUp=[];bloomResult;raysA;raysB;quadScene=new po;quadCam=new Go(-1,1,1,-1,0,1);quad;brightPass;downPass;upPass;godPass;backdrop;composite;sceneStats={calls:0,triangles:0,points:0};width=1;height=1;levels=5;godrays=!0;msaa=4;hdrType=Gs;constructor(t,e){this.renderer=t;const s=t.extensions,o=s.has("EXT_color_buffer_float")||s.has("EXT_color_buffer_half_float");this.hdrType=o?Gs:Wo;const a=new fo(2,2),r=(i,l)=>({material:new Ft({uniforms:l,vertexShader:Ln,fragmentShader:i,depthTest:!1,depthWrite:!1})});this.brightPass=r(In,{tInput:{value:null},uTexel:{value:new Kt},uThreshold:{value:1},uKnee:{value:.4}}),this.downPass=r(En,{tInput:{value:null},uTexel:{value:new Kt}}),this.upPass=r(Bn,{tInput:{value:null},tBase:{value:null},uTexel:{value:new Kt},uWeight:{value:1}}),this.godPass=r(Nn,{tInput:{value:null},uSun:{value:new Kt(.5,.8)}}),this.composite=r(Fn,{tScene:{value:null},tBloom:{value:null},tGod:{value:null},uTime:{value:0},uExposure:{value:1.08},uBloomStrength:{value:.62},uGodStrength:{value:0},uWobble:{value:1},uCA:{value:1},uVignette:{value:.42},uGrain:{value:.032},uFade:{value:1},uTint:{value:new mt(1,1,1)},uLift:{value:new mt(0,0,0)},uResolution:{value:new Kt(1,1)}}),this.backdrop=r(Gn,{...e,uFwd:{value:new Z(0,0,1)},uRight:{value:new Z(1,0,0)},uUp:{value:new Z(0,1,0)},uTanHalf:{value:.5},uAspect:{value:1}}),this.quad=new At(a,this.brightPass.material),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(t,e,s){const o=Math.max(2,Math.floor(t)),a=Math.max(2,Math.floor(e));if(o===this.width&&a===this.height&&s.levels===this.levels&&s.godrays===this.godrays&&s.msaa===this.msaa&&this.hdr)return;this.width=o,this.height=a,this.levels=s.levels,this.godrays=s.godrays,this.msaa=s.msaa,this.disposeTargets();const r={type:this.hdrType,format:Vs,minFilter:Ge,magFilter:Ge,depthBuffer:!0,stencilBuffer:!1};this.hdr=new Ws(o,a,{...r,samples:s.msaa}),this.hdr.texture.name="hdr";const i=(h,u,d)=>{const f=new Ws(Math.max(2,h),Math.max(2,u),{type:this.hdrType,format:Vs,minFilter:Ge,magFilter:Ge,depthBuffer:!1,stencilBuffer:!1});return f.texture.name=d,f};let l=Math.max(2,Math.floor(o/2)),c=Math.max(2,Math.floor(a/2));for(let h=0;h<this.levels;h++)this.bloomDown.push(i(l,c,`bloomDown${h}`)),this.bloomUp.push(i(l,c,`bloomUp${h}`)),l=Math.max(2,Math.floor(l/2)),c=Math.max(2,Math.floor(c/2));this.bloomResult=i(Math.max(2,Math.floor(o/2)),Math.max(2,Math.floor(a/2)),"bloomResult");const p=Math.max(2,Math.floor(o/4)),m=Math.max(2,Math.floor(a/4));this.raysA=i(p,m,"raysA"),this.raysB=i(p,m,"raysB"),this.composite.material.uniforms.uResolution.value.set(o,a)}get pixelWidth(){return this.width}get pixelHeight(){return this.height}disposeTargets(){this.hdr?.dispose();for(const t of this.bloomDown)t.dispose();for(const t of this.bloomUp)t.dispose();this.bloomDown=[],this.bloomUp=[],this.bloomResult?.dispose(),this.raysA?.dispose(),this.raysB?.dispose()}run(t,e){this.quad.material=t.material,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t,e,s){const o=this.renderer,a=o.autoClear;if(o.setRenderTarget(this.hdr),o.setClearColor(0,1),o.autoClear=!1,o.clear(!0,!0,!0),s.backdrop&&e.isPerspectiveCamera){const h=e;h.updateMatrixWorld(),h.getWorldDirection(Ks),Hs.setFromMatrixColumn(h.matrixWorld,0).normalize(),js.setFromMatrixColumn(h.matrixWorld,1).normalize();const u=this.backdrop.material.uniforms;u.uFwd.value.copy(Ks),u.uRight.value.copy(Hs),u.uUp.value.copy(js),u.uTanHalf.value=Math.tan(Vo.degToRad(h.fov*.5)),u.uAspect.value=h.aspect,this.quad.material=this.backdrop.material,o.render(this.quadScene,this.quadCam),o.clearDepth()}o.render(t,e),this.sceneStats.calls=o.info.render.calls,this.sceneStats.triangles=o.info.render.triangles,this.sceneStats.points=o.info.render.points,o.autoClear=!1;const r=new Kt(1/this.width,1/this.height),i=this.brightPass.material.uniforms;i.tInput.value=this.hdr.texture,i.uTexel.value.copy(r),this.run(this.brightPass,this.bloomDown[0]);for(let h=1;h<this.levels;h++){const u=this.bloomDown[h-1],d=this.downPass.material.uniforms;d.tInput.value=u.texture,d.uTexel.value.set(1/u.width,1/u.height),this.run(this.downPass,this.bloomDown[h])}let l=this.bloomDown[this.levels-1];for(let h=this.levels-2;h>=0;h--){const u=this.bloomDown[h],d=this.upPass.material.uniforms;d.tInput.value=l.texture,d.tBase.value=u.texture,d.uTexel.value.set(1/l.width,1/l.height),d.uWeight.value=1,this.run(this.upPass,this.bloomUp[h]),l=this.bloomUp[h]}const c=this.levels>1?this.bloomUp[0].texture:this.bloomDown[0].texture;let p=this.raysA.texture;if(this.godrays&&s.godStrength>.002){const h=this.godPass.material.uniforms;h.tInput.value=this.bloomDown[Math.min(1,this.levels-1)].texture,h.uSun.value.copy(s.sunUv),this.run(this.godPass,this.raysB),h.tInput.value=this.raysB.texture,this.run(this.godPass,this.raysA),p=this.raysA.texture}const m=this.composite.material.uniforms;m.tScene.value=this.hdr.texture,m.tBloom.value=c,m.tGod.value=p,m.uGodStrength.value=this.godrays?s.godStrength:0,m.uExposure.value=s.exposure,m.uBloomStrength.value=s.bloom,this.run(this.composite,null),o.autoClear=a,o.setRenderTarget(null)}dispose(){this.disposeTargets(),this.quad.geometry.dispose(),this.brightPass.material.dispose(),this.downPass.material.dispose(),this.upPass.material.dispose(),this.godPass.material.dispose(),this.backdrop.material.dispose(),this.composite.material.dispose()}}function Xs(n,t,e=0){let s=Math.imul(n|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761);return s^=s>>>15,s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,s>>>0}function fe(n,t,e,s=0){return Xs(n^Xs(t,e,s),1374496523,625341585)/4294967296}class Ut{s;constructor(t){this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}sign(){return this.next()<.5?-1:1}pick(t){return t[Math.min(t.length-1,Math.floor(this.next()*t.length))]}sym(){return this.next()+this.next()-1}unit(){const t=this.range(-1,1),e=this.range(0,Math.PI*2),s=Math.sqrt(Math.max(0,1-t*t));return[s*Math.cos(e),t,s*Math.sin(e)]}}const Vn=.5*(Math.sqrt(3)-1),Se=(3-Math.sqrt(3))/6,es=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[.7071,.7071],[-.7071,.7071],[.7071,-.7071],[-.7071,-.7071]];class Wt{perm;permMod12;constructor(t){const e=new Ut(t),s=new Uint8Array(256);for(let o=0;o<256;o++)s[o]=o;for(let o=255;o>0;o--){const a=Math.floor(e.next()*(o+1)),r=s[o];s[o]=s[a],s[a]=r}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let o=0;o<512;o++)this.perm[o]=s[o&255],this.permMod12[o]=this.perm[o]%12}noise(t,e){const s=this.perm,o=this.permMod12,a=(t+e)*Vn,r=Math.floor(t+a),i=Math.floor(e+a),l=(r+i)*Se,c=r-l,p=i-l,m=t-c,h=e-p;let u,d;m>h?(u=1,d=0):(u=0,d=1);const f=m-u+Se,g=h-d+Se,w=m-1+2*Se,k=h-1+2*Se,z=r&255,v=i&255;let y=0,T=.5-m*m-h*h;if(T>0){const M=es[o[z+s[v]]];T*=T,y=T*T*(M[0]*m+M[1]*h)}let x=0,b=.5-f*f-g*g;if(b>0){const M=es[o[z+u+s[v+d]]];b*=b,x=b*b*(M[0]*f+M[1]*g)}let A=0,P=.5-w*w-k*k;if(P>0){const M=es[o[z+1+s[v+1]]];P*=P,A=P*P*(M[0]*w+M[1]*k)}return 70*(y+x+A)}fbm(t,e,s,o=2,a=.5){let r=1,i=1,l=0,c=0;for(let p=0;p<s;p++)l+=r*this.noise(t*i+p*19.37,e*i-p*7.13),c+=r,r*=a,i*=o;return l/c}ridged(t,e,s){let o=1,a=1,r=0,i=0;for(let l=0;l<s;l++){const c=1-Math.abs(this.noise(t*a+l*11.71,e*a+l*5.37));r+=o*c*c,i+=o,o*=.5,a*=2.05}return r/i}}const ke=1337,Bt=64,_n=40,On=-760,Un=-4.6,qn={reef:0,kelp:1,dropoff:2,abyss:3,vents:4},ss=[{id:"sunlit",name:"Sunlit Reef",band:"0–40 m",min:0,max:40,tint:"#7fe9f5"},{id:"twilight",name:"Twilight",band:"40–120 m",min:40,max:120,tint:"#58b6e8"},{id:"midnight",name:"Midnight",band:"120–300 m",min:120,max:300,tint:"#6f8dff"},{id:"abyssal",name:"Abyssal",band:"300–600 m",min:300,max:600,tint:"#9a8cff"},{id:"hadal",name:"Hadal",band:"600 m +",min:600,max:1/0,tint:"#ffb454"}];function Ts(n){const t=Math.max(0,n);for(const e of ss)if(t<e.max)return e;return ss[ss.length-1]}const ye={reef:{id:"reef",name:"Coral Garden",tagline:"Sunlit reef · anthias clouds, tang and turtles"},kelp:{id:"kelp",name:"Kelp Forest",tagline:"Green-gold light · sardines, barracuda and sharks"},dropoff:{id:"dropoff",name:"Drop-off Wall",tagline:"Open blue · manta rays and patrolling sharks"},abyss:{id:"abyss",name:"Abyssal Plain",tagline:"Cold dark · glowing gardens and jelly blooms"},vents:{id:"vents",name:"Vent Field",tagline:"Warm smoke and ember light · chimneys and jellies"}},yo=["reef","kelp","dropoff","abyss","vents"],$s=new Map;function As(n){let t=$s.get(n);return t||(t={big:new Wt(n*31+11),biome:new Wt(n*31+23),mid:new Wt(n*31+37),detail:new Wt(n*31+41),warp:new Wt(n*31+53),ridge:new Wt(n*31+67),trench:new Wt(n*31+71),curated:new Wt(n*31+83),vent:new Wt(n*31+97),kelp:new Wt(n*31+101)},$s.set(n,t)),t}const Ve=n=>n*.5+.5;function Ss(n,t,e){const s=As(e),o=Math.hypot(n,t);return s.biome.fbm(n*.0021-19.4,t*.0021+6.2,3)-.6*Math.exp(-(o*o)/(360*360))}function at(n,t,e=ke){const s=As(e),o=s.big.fbm(n*.0026+3.1,t*.0026-7.7,4),a=Ss(n,t,e),r=s.mid.fbm(n*.02+11,t*.02-4,3),i=s.detail.fbm(n*.035+1.3,t*.035+8.8,3),l=-9.5-4.5*Ve(i)-2*o,c=-23-14*Ve(i)-5*o,p=-64-60*Ve(i)-18*o,m=-195-70*Ve(o*.95+r*.12+i*.04)+8*o;let h=l;h=te(h,c,yt(-.34,-.04,a)),h=te(h,p,yt(.03,.3,a)),h=te(h,m,yt(.12,.38,a));const u=n+26*s.warp.fbm(n*.004+5,t*.004+2,2),d=t+26*s.warp.fbm(n*.004-9,t*.004+12,2),f=s.ridge.ridged(u*.013,d*.013,3),g=yt(0,.5,a),w=yt(.36,.62,a),k=5+20*g-22*w;h-=(f-.35)*k,h+=r*(.9+1.2*g-1.35*w);const z=s.trench.fbm(n*.0019+31,t*.0019-17,2),v=yt(0,.36,z)*yt(.1,.4,a),y=v*(.74+.26*yt(.3,.72,v));h-=y*(45+60*g);const T=Math.hypot(n,t),x=1-yt(115,195,T);if(x>.001){const b=t*.74+n*.52,A=s.curated.fbm(n*.035+7,t*.035+3,3),P=s.curated.fbm(n*.11+2,t*.11+9,2),M=-11.2-2*A-.55*P+2.6*yt(-34,16,b),S=yt(18,108,b),C=M-S*54-S*S*44;h=te(h,C,x)}return q(h,On,Un)}function Yn(n,t,e=ke){const o=at(n-.6,t,e),a=at(n+.6,t,e),r=at(n,t-.6,e),i=at(n,t+.6,e),l=(o-a)/(2*.6),c=(r-i)/(2*.6),p=1/Math.hypot(l,1,c);return[l*p,p,c*p]}function os(n,t,e=ke){const[,s]=Yn(n,t,e);return q(1-s,0,1)}function bo(n,t,e,s,o=ke){const a=As(o);if(n>.36)return t>195&&a.vent.fbm(e*.011+41,s*.011-23,2)>.16?"vents":"abyss";if(n>.05)return"dropoff";const r=Math.hypot(e,s),i=a.kelp.fbm(e*.008-7,s*.008+14,2);return n>-.34||r>150&&i>-.05?t>13&&t<85?"kelp":t>=85?"dropoff":"reef":"reef"}function jt(n,t,e=ke){const s=-at(n,t,e);return bo(Ss(n,t,e),s,n,t,e)}function Kn(n,t,e){const s=Bt,o=_n,a=s/o,r=o+3,i=new Float32Array(r*r),l=n*s,c=t*s;for(let v=0;v<r;v++){const y=c+(v-1)*a;for(let T=0;T<r;T++){const x=l+(T-1)*a;i[v*r+T]=at(x,y,e)}}const p=o+1,m=p*p,h=new Float32Array(m*3),u=new Float32Array(m*3),d=new Float32Array(m),f=new Float32Array(m),g=new Uint32Array(o*o*6);let w=0;for(let v=0;v<=o;v++){const y=c+v*a;for(let T=0;T<=o;T++,w++){const x=l+T*a,b=T+1,A=v+1,P=i[A*r+b],M=i[A*r+b-1],S=i[A*r+b+1],C=i[(A-1)*r+b],D=i[(A+1)*r+b],L=(M-S)/(2*a),E=(C-D)/(2*a),I=1/Math.hypot(L,1,E);h[w*3]=x,h[w*3+1]=P,h[w*3+2]=y,u[w*3]=L*I,u[w*3+1]=I,u[w*3+2]=E*I;const V=Ss(x,y,e),W=bo(V,-P,x,y,e);d[w]=qn[W];const _=(M+S+C+D)*.25,K=P-_,B=1-I,U=q(.88+K*.34,.48,1.04)*(1-.22*yt(.25,.7,B));f[w]=U}}let k=0;for(let v=0;v<o;v++)for(let y=0;y<o;y++){const T=v*p+y,x=T+1,b=T+p,A=b+1;g[k++]=T,g[k++]=b,g[k++]=x,g[k++]=x,g[k++]=b,g[k++]=A}const z=new Xt;return z.setAttribute("position",new H(h,3)),z.setAttribute("normal",new H(u,3)),z.setAttribute("aBiome",new H(d,1)),z.setAttribute("aAO",new H(f,1)),z.setIndex(new H(g,1)),z.computeBoundingSphere(),z}function R(n,t,e,s=1){const o=a=>Math.pow(Math.max(0,a)/255,2.2)*s;return[o(n),o(t),o(e)]}function G(n,t,e){return[te(n[0],t[0],e),te(n[1],t[1],e),te(n[2],t[2],e)]}function $(n,t){return[n[0]*t,n[1]*t,n[2]*t]}function ct(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function be(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class $t{pos=[];nor=[];col=[];emit=[];sway=[];idx=[];vert(t,e,s,o,a){const r=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.emit.push(o[0],o[1],o[2]),this.sway.push(a),r}tube(t,e,s,o,a,r,i,l=0,c=0,p=[0,0,0],m=[0,0,0],h){const u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=Math.hypot(u[0],u[1],u[2]);if(d<1e-5)return;const f=[u[0]/d,u[1]/d,u[2]/d],g=Math.abs(f[1])<.92?[0,1,0]:[1,0,0],w=ct(be(f,g)),k=be(f,w),z=this.pos.length/3;for(let v=0;v<2;v++){const y=v===0?t:e,T=v===0?s:o,x=v===0?r:i,b=v===0?l:c,A=v===0?p:m;for(let P=0;P<a;P++){const M=P/a*X,S=Math.cos(M),C=Math.sin(M),D=[w[0]*S+k[0]*C,w[1]*S+k[1]*C,w[2]*S+k[2]*C];let L=T,E=x,I=D,V=0;if(h){const W=v===0?h.phase:h.phaseB??h.phase+1.1,_=M*h.lobes+W,K=Math.cos(_);L=T*(1+h.amp*K),E=$(x,.68+.52*K);const B=h.amp*h.lobes*Math.sin(_)*1;I=ct([D[0]+(-w[0]*C+k[0]*S)*B,D[1]+(-w[1]*C+k[1]*S)*B,D[2]+(-w[2]*C+k[2]*S)*B]),V=T*h.amp*.95*K}this.vert([y[0]+D[0]*L+f[0]*V,y[1]+D[1]*L+f[1]*V,y[2]+D[2]*L+f[2]*V],I,E,A,b)}}for(let v=0;v<a;v++){const y=(v+1)%a,T=z+v,x=z+y,b=z+a+v,A=z+a+y;this.idx.push(T,b,A,T,A,x)}}blob(t,e,s,o,a,r=0,i){const l=new Ms(1,s),c=l.getAttribute("position"),p=l.getAttribute("normal"),m=this.pos.length/3;for(let u=0;u<c.count;u++){const d=ct([c.getX(u),c.getY(u),c.getZ(u)]),f={x:d[0],y:d[1],z:d[2]},g=i?i(f):1,w=[t[0]+d[0]*e[0]*g,t[1]+d[1]*e[1]*g,t[2]+d[2]*e[2]*g],k={x:w[0],y:w[1],z:w[2]},z=ct([p.getX(u),p.getY(u),p.getZ(u)]);this.vert(w,z,o(f,k),a?a(f):[0,0,0],r)}const h=l.getIndex();if(h)for(let u=0;u<h.count;u++)this.idx.push(m+h.getX(u));else for(let u=0;u<c.count;u++)this.idx.push(m+u);l.dispose()}toTemplate(t){return{id:t,pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),emit:new Float32Array(this.emit),sway:new Float32Array(this.sway),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}const F={roseBase:R(126,42,46),roseTip:R(198,110,88),amberBase:R(148,82,38),amberTip:R(210,150,84),violetBase:R(72,54,102),violetTip:R(140,116,184),tealBase:R(28,88,86),tealTip:R(96,162,146),creamBase:R(126,96,62),creamTip:R(192,144,92),fanRed:R(144,48,50),fanGold:R(186,122,56),fanViolet:R(106,84,158),spongeOrange:R(184,104,54),spongeViolet:R(110,88,154),spongeYellow:R(188,154,84),kelpDark:R(44,78,32),kelpMid:R(108,134,48),kelpGold:R(160,140,58),grass:R(52,108,44),rock:R(158,142,118),rockDark:R(102,92,80),stone:R(152,140,114),stoneAlgae:R(66,92,70),basalt:R(46,42,40),ochre:R(178,112,52),pale:R(214,198,168),bone:R(214,204,178),boneDark:R(128,118,98),crystal:R(150,232,255),glowCyan:R(40,210,220),glowViolet:R(150,110,255)};function Qt(n,t,e,s=2,o){const a=new $t,r=(i,l,c,p,m,h)=>{const u=h+.16,d=[i[0]+l[0]*c*.55+n.sym()*c*.07,i[1]+l[1]*c*.55+n.sym()*c*.04,i[2]+l[2]*c*.55+n.sym()*c*.07],f=ct([l[0]+n.sym()*.22,l[1]+.12+n.sym()*.1,l[2]+n.sym()*.22]),g=[d[0]+f[0]*c*.5,d[1]+f[1]*c*.5,d[2]+f[2]*c*.5],w=m/(s+1),k=G(t,e,w*.45+.04),z=G(t,e,w*.45+.22),v=G(t,e,Math.min(1,w*.8+.3)),y=m>=s,T=y&&o?o:[0,0,0],x=i[0]*2.7+i[2]*1.9+m*1.3;if(a.tube(i,d,p,p*.9,6,k,z,h,h+.14,[0,0,0],[0,0,0],{lobes:3,amp:.27,phase:x,phaseB:x+1.5}),a.tube(d,g,p*.9,p*.76,6,z,v,h+.14,u,[0,0,0],T,{lobes:3,amp:.27,phase:x+.8,phaseB:x+2.4}),y){const A=[g[0]+f[0]*p*1.6,g[1]+f[1]*p*1.6,g[2]+f[2]*p*1.6];a.tube(g,A,p*.76,.012,5,v,G(e,[1,.95,.85],.16),u,u+.06,T,T);return}const b=2+(n.next()<.45?1:0);for(let A=0;A<b;A++){const P=ct([f[0]+n.sym()*.95,f[1]+.34+n.sym()*.28,f[2]+n.sym()*.95]);r(g,P,c*n.range(.6,.8),p*n.range(.68,.78),m+1,u)}};return r([0,-.2,0],ct([n.sym()*.16,1,n.sym()*.16]),n.range(.85,1.15),.105,0,0),a.toTemplate("staghorn")}function Hn(n,t,e,s){const o=new $t,a=n.range(.55,.95),r=n.range(.55,.88),i=n.range(0,X),l=4,c=14,p=$(t,.5),m=(v,y,T)=>{const x=q((T-v)/(y-v),0,1);return x*x*(3-2*x)};o.tube([0,-.3,0],[0,a*.45,0],.24,.16,7,$(p,.82),p,0,.02),o.tube([0,a*.45,0],[0,a-.04,0],.16,.14,7,p,G(p,e,.12),.02,.05);const h=(v,y)=>1+(.28*Math.sin(v*3+i)+.13*Math.sin(v*5-i*1.7))*y,u=(v,y)=>a+.12*Math.sin(v*Math.PI)-.1*v*v+.06*Math.sin(y*4+i)*v+.045*Math.sin(v*16+y*2)*(.25+.75*v),d=v=>.05+.11*m(.25,.95,v),f=o.pos.length/3;for(let v=0;v<=l;v++){const y=v/l,T=r*Math.pow(y,.82)+.015;for(let x=0;x<c;x++){const b=x/c*X,A=1+.05*y,P=T*h(b,y)*A,M=Math.cos(b)*P,S=Math.sin(b)*P,C=u(y,b),D=G(G(t,e,Math.pow(y,1.8)*.85),$(t,.7),.25*(.5+.5*Math.sin(b*7+y*9))*y),L=ct([Math.cos(b)*y*.4,1,Math.sin(b)*y*.4]);o.vert([M,C,S],L,$(D,.9+.18*y),[0,0,0],y)}}for(let v=0;v<l;v++)for(let y=0;y<c;y++){const T=(y+1)%c,x=f+v*c+y,b=f+v*c+T,A=f+(v+1)*c+y,P=f+(v+1)*c+T;o.idx.push(x,P,A,x,b,P)}const g=o.pos.length/3;for(let v=1;v<=l;v++){const y=v/l,T=r*Math.pow(y,.82)+.015;for(let x=0;x<c;x++){const b=x/c*X,A=1-.08*y*y,P=T*h(b,y)*(1+.03*y)*A,M=Math.cos(b)*P,S=Math.sin(b)*P,C=d(y)+.03*y*Math.sin(b*3+i+1.2),D=u(y,b)-C,L=v===l?G(s,e,.22):s;o.vert([M,D,S],ct([Math.cos(b)*.25,-1,Math.sin(b)*.25]),L,[0,0,0],y*.8)}}const w=l;for(let v=0;v<w-1;v++)for(let y=0;y<c;y++){const T=(y+1)%c,x=g+v*c+y,b=g+v*c+T,A=g+(v+1)*c+y,P=g+(v+1)*c+T;o.idx.push(x,P,A,x,b,P)}const k=f+l*c,z=g+(w-1)*c;for(let v=0;v<c;v++){const y=(v+1)%c,T=k+v,x=k+y,b=z+v,A=z+y;o.idx.push(T,b,A,T,A,x)}return o.toTemplate("table")}function jn(n,t,e){const s=new $t,o=n.range(.44,.74),a=n.range(.36,.6),r=o*n.range(.85,1.1),i=n.range(0,X),l=9+n.int(4),c=(x,b)=>.62*Math.sin(b*.9+i)+.34*Math.sin(x*2-b*.7+i*1.7),p=.2,m=7,h=28,u=(x,b,A,P)=>{const M=Math.max(0,Math.cos(b)),S=1-b/1.5708,C=Math.pow(M,.68)+.12*S,D=.5+.5*Math.sin(x*2+i*1.3)*Math.cos(b*2.6-i),L=1+p*1.35*A-P*p*1.5+.05*D,E=-.14*a+a*.86*Math.pow(Math.sin(Math.min(b,1.5708)),.92)*(1+.075*(A-.45))+a*.05*S;return[Math.cos(x)*o*C*L,E,Math.sin(x)*r*C*L]},d=(x,b,A,P)=>{if(b>1.5)return[0,1,0];const M=.02,S=Math.max(.001,b),C=u(x-M,S,A,P),D=u(x+M,S,A,P),L=u(x,Math.max(.001,S-M),A,P),E=u(x,S+M,A,P),I=[D[0]-C[0],D[1]-C[1],D[2]-C[2]],V=[E[0]-L[0],E[1]-L[1],E[2]-L[2]],W=ct(be(V,I)),_=u(x,S,A,P),K=_[0],B=_[1]+.3*a,U=_[2];return W[0]*K+W[1]*B+W[2]*U<0?[-W[0],-W[1],-W[2]]:W},f=[],g=[],w=[];for(let x=0;x<=m;x++){const b=x/m,A=x%2===1&&x<m;f.push(b*1.5),g.push(A?1:0),w.push(A?0:x===m?.2:1)}const k=$(t,.16),z=G(e,[1,1,1],.1),v=(x,b)=>.5+.5*Math.cos(l*x*.5+c(x,b));for(let x=0;x<=m;x++){const b=f[x];for(let A=0;A<h;A++){const P=A/h*X,M=v(P,x),S=g[x]===1,C=S?M:0,D=w[x]*(.45+.55*(1-M)),L=u(P,b,C,D),E=d(P,b,C,D),I=.72+.34*q(Math.sin(b),0,1),V=S?$(G(k,z,.55+.45*M),I):$(k,.9+.2*M);s.vert(L,E,V,[0,0,0],0)}}for(let x=0;x<m;x++)for(let b=0;b<h;b++){const A=(b+1)%h,P=x*h+b,M=x*h+A,S=(x+1)*h+b,C=(x+1)*h+A;s.idx.push(P,S,C,P,C,M)}const y=s.pos.length/3;s.vert([0,a*.9,0],[0,1,0],$(k,.8),[0,0,0],0);const T=m*h;for(let x=0;x<h;x++)s.idx.push(T+x,y,T+(x+1)%h);return s.toTemplate("brain")}function ns(n,t,e,s){const o=new $t,a=4,r=n.range(.75,1.1),i=(l,c,p,m,h)=>{const u=[l[0]+c[0]*p+n.sym()*.03,l[1]+c[1]*p,l[2]+c[2]*p+n.sym()*.015],d=h/(a+1),f=G(t,e,d*.7+.1),g=G(t,e,d*.7+.45),w=h===a-1&&s?s:[0,0,0];if(o.tube(l,u,m,m*.72,3,f,g,d*1.2,d*1.2+.25,[0,0,0],w),h>=a)return;const k=2+(n.next()<.5?1:0);for(let z=0;z<k;z++){const v=.55-h*.06,y=ct([c[0]+n.sym()*v+c[0]*.1,c[1]+n.sym()*.12+.22,c[2]+n.sym()*v*.22]);i(u,y,p*n.range(.7,.84),m*.8,h+1)}};return i([0,-.1,0],ct([0,1,0]),r*.36,.04,0),o.toTemplate("seafan")}function Xn(n,t,e){const s=new $t,o=(i,l,c,p,m)=>{const h=n.range(-.9,.9),u=n.range(.14,.3),d=n.range(0,X),f=Math.sin(h)*u,g=Math.cos(h)*u*.55,w=[{t:0,rf:.52,cf:1,inside:!1},{t:.3,rf:.98,cf:1,inside:!1},{t:.58,rf:.94,cf:1,inside:!1},{t:.8,rf:.84,cf:1,inside:!1},{t:1,rf:1,cf:1,inside:!1},{t:.9,rf:.78,cf:.16,inside:!0},{t:.62,rf:.58,cf:.045,inside:!0}],k=w.length,z=w.map(C=>C.t*c-.12),v=$(t,.55),y=G(t,e,.85),T=[],x=[],b=[];for(let C=0;C<k;C++){const{t:D,rf:L,cf:E,inside:I}=w[C],V=z[C],W=i+f*V+Math.sin(D*Math.PI)*.05*Math.cos(d),_=l+g*V+Math.sin(D*Math.PI)*.05*Math.sin(d),K=w[Math.max(0,C-1)],B=w[Math.min(k-1,C+1)],U=z[Math.max(0,C-1)],O=z[Math.min(k-1,C+1)],j=(p*B.rf-p*K.rf)/Math.max(1e-4,O-U),it=I?1:-j,Y=[],rt=[],gt=[];for(let bt=0;bt<m;bt++){const nt=bt/m*X,Ct=nt*3+d+D*2.2,xt=nt*2-d*1.1+D*1.9,Zt=.5+.5*Math.sin(Ct),Eo=I?.3:1,Ls=q((D-.72)*4,0,1),Bo=1+Eo*(1-.5*Ls)*(.26*(Zt-.5)+.11*Math.sin(xt)),Is=p*L*Bo;Y.push([W+Math.cos(nt)*Is,V,_+Math.sin(nt)*Is]);const Es=Math.cos(nt),Bs=Math.sin(nt),Ns=I?0:(1-.5*Ls)*(.26*1.5*Math.cos(Ct)+.11*2*Math.cos(xt));let Ne=Es+Bs*Ns*.42,Fe=Bs-Es*Ns*.42;const Fs=Math.hypot(Ne,Fe)||1;Ne/=Fs,Fe/=Fs;const No=ct(I?[-Ne,.75,-Fe]:[Ne,it,Fe]);rt.push(No);let Ae=G(v,t,q(D*1.8,0,1));Ae=G(Ae,y,q((D-.78)*5,0,1)),Ae=$(Ae,E*(.84+.24*Zt+.05*Math.sin(xt))),gt.push(Ae)}T.push(Y),x.push(rt),b.push(gt)}const A=s.pos.length/3;for(let C=0;C<k;C++)for(let D=0;D<m;D++)s.vert(T[C][D],x[C][D],b[C][D],[0,0,0],.04+w[C].t*.5);for(let C=0;C<k-1;C++)for(let D=0;D<m;D++){const L=(D+1)%m,E=A+C*m+D,I=A+C*m+L,V=A+(C+1)*m+D,W=A+(C+1)*m+L;s.idx.push(E,V,W,E,W,I)}const P=k-1,M=z[P]-.05,S=s.vert([i+f*M,M,l+g*M],[0,1,0],[.012,.012,.014],[0,0,0],.42);for(let C=0;C<m;C++){const D=(C+1)%m;s.idx.push(A+P*m+C,S,A+P*m+D)}};o(0,0,n.range(1.05,1.55),n.range(.27,.35),24);const a=n.range(0,X),r=n.range(.24,.4);return o(Math.cos(a)*r,Math.sin(a)*r,n.range(.5,.9),n.range(.17,.24),24),s.toTemplate("sponge")}function $n(n,t=5){const e=new $t,s=6;e.tube([0,-.28,0],[0,.16,0],.3,.13,7,$(F.kelpDark,.42),$(F.kelpDark,.72),0,0,[0,0,0],[0,0,0],{lobes:3,amp:.24,phase:n.range(0,X)});for(let o=0;o<t;o++){const a=n.range(0,X),r=Math.cos(a)*n.range(.04,.36),i=Math.sin(a)*n.range(.04,.36),l=n.range(3.4,6.4)*(o===0?1.12:1),c=n.range(.055,.095),p=n.range(-1.1,1.1),m=n.range(0,X),h=n.range(.1,.28),u=n.range(0,X),d=n.range(0,X),f=e.pos.length/3,g=[],w=[],k=[],z=[];for(let v=0;v<=s;v++){const y=v/s,T=y*l-.2,x=Math.sin(y*6+u)*.055*l*y,b=r+Math.cos(m)*h*l*y*y+Math.cos(m+1.6)*x,A=i+Math.sin(m)*h*l*y*y+Math.sin(m+1.6)*x,P=c*(.26+.95*Math.sin(Math.min(1,y*1.1)*Math.PI)+.22*y),M=p*y*2.6+n.sym()*.08,C=(Math.sin(y*5.5+d)*.75+Math.sin(y*9+d*1.6)*.25)*P*.55,D=Math.cos(M)*P,L=Math.sin(M)*P,E=-Math.sin(M),I=Math.cos(M),V=-C*.75;g.push([[b-D+E*C,T-Math.abs(C)*.1,A-L+I*C],[b+E*V,T+.04*P,A+I*V],[b+D+E*C*.8,T-Math.abs(C)*.08,A+L+I*C*.8]]),k.push(ct([E,.25,I]));const W=G(F.kelpDark,F.kelpMid,q(y*1.4,0,1)),_=G(W,F.kelpGold,q((y-.55)*2,0,1)),K=$(_,.76+.22*Math.sin(y*5.5+d));w.push([K,_,$(K,.9)]),z.push(Math.pow(y,1.35)*1.55)}for(let v=0;v<=s;v++){const y=Math.max(0,v-1),T=Math.min(s,v+1),x=[g[T][1][0]-g[y][1][0],g[T][1][1]-g[y][1][1],g[T][1][2]-g[y][1][2]];for(let b=0;b<3;b++){const A=b===2?1:0,P=b===0?1:2,M=[g[v][P][0]-g[v][A][0],g[v][P][1]-g[v][A][1],g[v][P][2]-g[v][A][2]];let S=ct(be(M,x));const C=k[v];S[0]*C[0]+S[1]*C[1]+S[2]*C[2]<0&&(S=[-S[0],-S[1],-S[2]]),e.vert(g[v][b],S,w[v][b],[0,0,0],z[v])}}for(let v=0;v<s;v++){const y=f+v*3,T=y+3;e.idx.push(y,T,T+1,y,T+1,y+1,y+1,T+1,T+2,y+1,T+2,y+2)}}return e.toTemplate("kelp")}function Zn(n,t=7){const e=new $t,s=3;for(let o=0;o<t;o++){const a=n.range(0,X),r=Math.cos(a)*n.range(.02,.3),i=Math.sin(a)*n.range(.02,.3),l=n.range(.5,1.15),c=n.range(.035,.06),p=n.range(0,X),m=e.pos.length/3;for(let h=0;h<=s;h++){const u=h/s,d=u*l-.05,f=r+Math.sin(p)*.25*l*u*u,g=i+Math.cos(p)*.25*l*u*u,w=c*(1-.7*u),k=ct([-Math.sin(p),.2,Math.cos(p)]),z=G(F.kelpDark,F.grass,.35+.6*u);e.vert([f-w,d,g],k,z,[0,0,0],Math.pow(u,1.3)*.9),e.vert([f+w,d,g],k,z,[0,0,0],Math.pow(u,1.3)*.9)}for(let h=0;h<s;h++){const u=m+h*2;e.idx.push(u,u+2,u+3,u,u+3,u+1)}}return e.toTemplate("grass")}function Zs(n,t=F.rock){const e=new $t,s=n.range(.5,1.1),o=n.range(.35,.7),a=n.range(.5,1.05),r=n.range(0,X),i=$(t,.5),l=[0,o*.3,0],c=(f,g,w)=>{const k=.17*Math.sin(f*2.3+r)+.12*Math.sin(w*3.7+r*1.7)+.09*Math.sin(g*4.3+f*2.9+r*.6),z=.12*Math.sin(g*7.1+.7*Math.sin(f*3.1+w*2.4+r))+.07*Math.sin(f*7.9+w*2.2+r*.4),v=Math.pow(Math.abs(Math.sin(f*2.7+w*1.9+r*.8)),.5),y=Math.pow(Math.abs(Math.sin(w*4.1-g*2.4+r*1.9)),.45),T=(L,E,I,V,W)=>{const _=q((f*L+g*E+w*I-V)/W,0,1);return _*_*(3-2*_)},x=Math.cos(r),b=Math.sin(r),A=(L,E,I,V,W)=>T(L*x-I*b,E,L*b+I*x,V,W),P=A(.72,.34+.22*Math.sin(r),.56,.34,.14),M=A(-.6,.32,.72,.38,.13),S=A(.28,-.86,.32,.3,.18),C=A(-.3,.55,-.78,.42,.14),D=A(.85,-.1,-.5,.42,.14);return 1+k+z-.16*(1-v)-.1*(1-y)-.34*P-.3*M-.22*S-.24*C-.2*D},p=new Ms(1,2),m=p.getAttribute("position"),h=e.pos.length/3,u=.075;for(let f=0;f<m.count;f++){const g=ct([m.getX(f),m.getY(f),m.getZ(f)]),[w,k,z]=g,v=c(w,k,z),y=Math.abs(k)<.9?[0,1,0]:[1,0,0],T=ct(be(g,y)),x=be(g,T),b=(U,O)=>c(w+T[0]*U+x[0]*O,k+T[1]*U+x[1]*O,z+T[2]*U+x[2]*O),A=b(u,0),P=b(-u,0),M=b(0,u),S=b(0,-u),C=(A-P)/(2*u),D=(M-S)/(2*u),L=ct([w-(T[0]*C+x[0]*D)*.7,k-(T[1]*C+x[1]*D)*.7,z-(T[2]*C+x[2]*D)*.7]),E=[l[0]+w*s*v,l[1]+k*o*v,l[2]+z*a*v],I=(A+P+M+S)*.25,V=q((I-v)*11,-1,1),W=q(1+.55*V+.3*(v-1),.42,1.3),_=q(.5+.5*Math.sin(w*6.3+z*4.1+r*3),0,1),K=q(.5+.5*Math.sin(w*2.1-z*3.3+r*1.7+k*2.6),0,1);let B=G(i,t,q(.32+.46*k+.28*(v-1),0,1));B=G(B,F.stoneAlgae,_*.24+K*.16),B=G(B,$(F.stoneAlgae,.36),q(V,0,1)*.62),B=$(B,W*(.84+.22*q(k*.5+.5,0,1))),e.vert(E,L,B,[0,0,0],0)}const d=p.getIndex();if(d)for(let f=0;f<d.count;f++)e.idx.push(h+d.getX(f));else for(let f=0;f<m.count;f++)e.idx.push(h+f);return p.dispose(),e.toTemplate("rock")}function Qn(n,t,e,s,o,a=.5){const r=F.stone,i=F.stoneAlgae,l=s;n.tube([e[0],e[1]-.7,e[2]],[e[0],e[1]+.32,e[2]],a*1.34,a*1.26,8,$(r,.55),G(r,i,.35),0,0,[0,0,0]);const c=e[1]+.32;if(o){const h=Math.max(.9,l*t.range(.35,.72)),u=3;for(let d=0;d<u;d++){const f=d/u,g=(d+1)/u,w=a*(1-.08*f),k=a*(1-.08*g);n.tube([e[0]+t.sym()*.02,c+h*f,e[2]+t.sym()*.02],[e[0]+t.sym()*.1*g,c+h*g,e[2]+t.sym()*.1*g],w,k*(d===u-1?.82:1),10,G(r,i,q(.55-f*.9,0,.6)),G(r,i,q(.45-g*.9,0,.5)),0,0)}return}const p=4;for(let h=0;h<p;h++){const u=h/p,d=(h+1)/p,f=a*(1-.1*u)+.03*Math.sin(u*Math.PI),g=a*(1-.1*d)+.03*Math.sin(d*Math.PI);n.tube([e[0],c+l*u,e[2]],[e[0],c+l*d,e[2]],f,g,12,G(r,i,q(.5-u*1.4,0,.55)),G(r,i,q(.45-d*1.4,0,.5)),0,0),n.tube([e[0],c+l*d-.02,e[2]],[e[0],c+l*d+.03,e[2]],g*1.045,g*1.045,12,$(r,.72),$(r,.8),0,0)}const m=c+l;n.tube([e[0],m,e[2]],[e[0],m+.28,e[2]],a*.95,a*1.4,12,r,G(r,i,.18),0,0),n.tube([e[0],m+.28,e[2]],[e[0],m+.5,e[2]],a*1.52,a*1.52,4,$(r,.92),G(r,[1,1,1],.1),0,0)}function Qs(n,t,e,s,o,a){const r=F.bone,i=7;let l=[e[0],e[1],e[2]];for(let c=1;c<=i;c++){const p=c/i,m=p*a,h=e[0]+s*Math.sin(m)*o*(.55+.25*p),u=e[1]+p*o*(1-.32*p)-.35*p*p,d=e[2]+t.sym()*.12*p+p*p*o*.22,f=[h,u,d],g=.15*(1-p*.72)+.035,w=.15*(1-(c+1)/i*.72)+.03,k=G(F.boneDark,r,q(.45+p*.6,0,1)),z=G(F.boneDark,r,q(.45+(p+.1)*.6,0,1));n.tube(l,f,g,w,6,k,z,0,0),l=f}}function Js(n,t,e,s,o,a,r){const i=ct(e),l=[t[0]+i[0]*s,t[1]+i[1]*s,t[2]+i[2]*s],c=[t[0]+i[0]*s*.72,t[1]+i[1]*s*.72,t[2]+i[2]*s*.72];n.tube(t,c,o,o*.94,6,G(a,[1,1,1],.15),a,0,0,r,r),n.tube(c,l,o*.94,.008,6,a,G(a,[1,1,1],.4),0,0,r,$(r,.6))}function xo(n,t){let e=0,s=0;for(const u of t){const d=n[u.tpl];e+=d.pos.length/3,s+=d.idx.length}const o=new Float32Array(e*3),a=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e*3),l=new Float32Array(e),c=new Uint32Array(s);let p=0,m=0;for(const u of t){const d=n[u.tpl],f=u.scale??1,g=u.yaw??0,w=u.tiltX??0,k=u.tiltZ??0,z=Math.cos(g),v=Math.sin(g),y=Math.cos(w),T=Math.sin(w),x=Math.cos(k),b=Math.sin(k),A=z*x+v*T*b,P=-z*b+v*T*x,M=v*y,S=y*b,C=y*x,D=-T,L=-v*x+z*T*b,E=v*b+z*T*x,I=z*y,V=u.tint?u.tint[0]:1,W=u.tint?u.tint[1]:1,_=u.tint?u.tint[2]:1,K=u.swayMul??1,B=u.emitMul??1,U=d.pos.length/3;for(let O=0;O<U;O++){const j=d.pos[O*3]*f,it=d.pos[O*3+1]*f,Y=d.pos[O*3+2]*f,rt=(p+O)*3;o[rt]=A*j+P*it+M*Y+u.x,o[rt+1]=S*j+C*it+D*Y+u.y,o[rt+2]=L*j+E*it+I*Y+u.z;const gt=d.nor[O*3],bt=d.nor[O*3+1],nt=d.nor[O*3+2];a[rt]=A*gt+P*bt+M*nt,a[rt+1]=S*gt+C*bt+D*nt,a[rt+2]=L*gt+E*bt+I*nt;const Ct=.74+.26*Math.min(1,Math.max(0,it*f/1.1+.1));r[rt]=d.col[O*3]*V*Ct,r[rt+1]=d.col[O*3+1]*W*Ct,r[rt+2]=d.col[O*3+2]*_*Ct,i[rt]=d.emit[O*3]*B,i[rt+1]=d.emit[O*3+1]*B,i[rt+2]=d.emit[O*3+2]*B,l[p+O]=d.sway[O]*K}for(let O=0;O<d.idx.length;O++)c[m+O]=d.idx[O]+p;p+=U,m+=d.idx.length}const h=new Xt;return h.setAttribute("position",new H(o,3)),h.setAttribute("normal",new H(a,3)),h.setAttribute("aColor",new H(r,3)),h.setAttribute("aEmit",new H(i,3)),h.setAttribute("aSway",new H(l,1)),h.setIndex(new H(c,1)),h.computeBoundingSphere(),h}function Jn(n){const t=c=>new Ut(n*7919+c*104729+17),e=[],s=c=>(e.push(c),e.length-1),o={staghorn:[],table:[],brain:[],seafan:[],seafanGlow:[],sponge:[],kelp:[],grass:[],rock:[],rockDark:[],staghornGlow:[]};o.staghorn.push(s(Qt(t(1),F.roseBase,F.roseTip,2))),o.staghorn.push(s(Qt(t(2),F.amberBase,F.amberTip,2))),o.staghorn.push(s(Qt(t(3),F.tealBase,F.tealTip,2))),o.staghorn.push(s(Qt(t(4),F.violetBase,F.violetTip,3))),o.staghorn.push(s(Qt(t(5),F.creamBase,F.creamTip,2))),o.staghorn.push(s(Qt(t(6),F.roseBase,F.creamTip,3))),o.staghornGlow.push(s(Qt(t(7),F.tealBase,F.tealTip,2,[.08,1.25,1.8]))),o.staghornGlow.push(s(Qt(t(8),F.violetBase,F.violetTip,2,[.65,.45,1.9]))),[[R(112,96,78),R(166,150,128),R(62,50,40)],[R(74,90,86),R(114,136,130),R(36,48,46)],[R(86,82,96),R(130,124,142),R(44,42,52)],[R(112,84,78),R(160,134,122),R(56,40,38)],[R(120,112,98),R(174,166,150),R(60,54,46)]].forEach((c,p)=>o.table.push(s(Hn(t(20+p),c[0],c[1],c[2])))),[[R(108,112,72),R(172,172,116)],[R(134,94,70),R(198,152,118)],[R(94,104,112),R(156,170,176)],[R(116,84,100),R(180,144,164)]].forEach((c,p)=>o.brain.push(s(jn(t(40+p),c[0],c[1])))),[[$(F.fanRed,.45),F.fanRed],[$(F.fanGold,.45),F.fanGold],[$(F.fanViolet,.45),F.fanViolet],[$(F.roseBase,.45),F.roseTip]].forEach((c,p)=>o.seafan.push(s(ns(t(60+p),c[0],c[1])))),o.seafanGlow.push(s(ns(t(70),$(F.tealBase,.45),F.glowCyan,[.06,1.3,1.9]))),o.seafanGlow.push(s(ns(t(71),$(F.violetBase,.45),F.glowViolet,[.75,.45,2]))),[[F.spongeOrange,F.spongeYellow],[F.spongeViolet,R(204,186,216)],[F.spongeYellow,R(224,212,176)],[F.spongeOrange,R(222,184,140)]].forEach((c,p)=>o.sponge.push(s(Xn(t(80+p),c[0],c[1]))));for(let c=0;c<3;c++)o.kelp.push(s($n(t(90+c),5+c*2)));for(let c=0;c<2;c++)o.grass.push(s(Zn(t(95+c),6+c*2)));for(let c=0;c<4;c++)o.rock.push(s(Zs(t(100+c),F.rock)));for(let c=0;c<3;c++)o.rockDark.push(s(Zs(t(110+c),F.rockDark)));return{templates:e,ids:o}}function Ht(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function ee(n,t){return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}function ve(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class zs{pos=[];nor=[];col=[];tail=[];fin=[];phase=[];idx=[];vert(t,e,s,o=0,a=0,r=0){const i=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.tail.push(o),this.fin.push(a),this.phase.push(r),i}tri(t,e,s,o,a,r,i,l,c,p){const m=p??Ht(ve(ee(e,t),ee(s,t))),h=this.pos.length/3;this.vert(t,m,o,i[0],l[0],c),this.vert(e,m,a,i[1],l[1],c),this.vert(s,m,r,i[2],l[2],c),this.idx.push(h,h+1,h+2)}quad(t,e,s,o,a,r,i,l,c,p,m){const h=Ht(ve(ee(e,t),ee(o,t))),u=this.pos.length/3;this.vert(t,h,a,c[0],p[0],m),this.vert(e,h,r,c[1],p[1],m),this.vert(s,h,i,c[2],p[2],m),this.vert(o,h,l,c[3],p[3],m),this.idx.push(u,u+1,u+2,u,u+2,u+3)}tube(t,e,s,o,a,r,i,l=0,c=0,p=0,m=0,h=0){const u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=Math.hypot(u[0],u[1],u[2]);if(d<1e-5)return;const f=[u[0]/d,u[1]/d,u[2]/d],g=Math.abs(f[1])<.92?[0,1,0]:[1,0,0],w=Ht(ve(f,g)),k=ve(f,w),z=this.pos.length/3;for(let v=0;v<2;v++){const y=v===0?t:e,T=v===0?s:o,x=v===0?r:i,b=v===0?c:p,A=v===0?m:h;for(let P=0;P<a;P++){const M=P/a*X,S=Math.cos(M),C=Math.sin(M),D=[w[0]*S+k[0]*C,w[1]*S+k[1]*C,w[2]*S+k[2]*C];this.vert([y[0]+D[0]*T,y[1]+D[1]*T,y[2]+D[2]*T],D,x,b,A,l)}}for(let v=0;v<a;v++){const y=(v+1)%a,T=z+v,x=z+y,b=z+a+v,A=z+a+y;this.idx.push(T,b,A,T,A,x)}}blob(t,e,s,o,a=0,r,i=0,l){const c=new Ms(1,s),p=c.getAttribute("position"),m=c.getAttribute("normal"),h=this.pos.length/3;for(let d=0;d<p.count;d++){const f=Ht([p.getX(d),p.getY(d),p.getZ(d)]),g={x:f[0],y:f[1],z:f[2]},w=l?l(g):1,k=[t[0]+f[0]*e[0]*w,t[1]+f[1]*e[1]*w,t[2]+f[2]*e[2]*w],z={x:k[0],y:k[1],z:k[2]},v=Ht([m.getX(d),m.getY(d),m.getZ(d)]);this.vert(k,v,o(g,z),a,r?r(g):0,i)}const u=c.getIndex();if(u)for(let d=0;d<u.count;d++)this.idx.push(h+u.getX(d));else for(let d=0;d<p.count;d++)this.idx.push(h+d);c.dispose()}toTemplate(){return{pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),tail:new Float32Array(this.tail),fin:new Float32Array(this.fin),phase:new Float32Array(this.phase),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}function Jt(n,t){const{L:e,W:s,H:o,back:a,side:r,belly:i,fin:l}=t,c=t.phase??0,p=t.finScale??1,m=7,h=10,u=B=>-e*.5+B*e,d=B=>(s*(.2+.8*Math.sin(Math.PI*q(B,0,1)))*(1-.52*B*B*B)+.012*s)*1,f=B=>o*(.22+.78*Math.sin(Math.PI*q(B,0,1)))*(1-.34*B*B*B)+.012*o,g=B=>o*(.18+.62*Math.sin(Math.PI*q(B,0,1)))*(1-.3*B*B*B)+.012*o,w=(B,U)=>{const O=Math.sin(U),j=O>=0?f(B)*O:g(B)*O;return[d(B)*Math.cos(U),j,u(B)]},k=(B,U)=>{const O=Math.sin(U),j=a,it=r??G(a,i,.55);let Y;O>0?Y=G(G(a,it,.35),j,q(O*1.1,0,1)):Y=G(G(a,it,.55),i,q(-O*1.25-.05,0,1));const rt=Math.exp(-Math.pow((O+.1)/.28,2));if(Y=G(Y,G(r,i,.35),rt*.35),t.pattern){const gt=t.pattern(B,U);gt&&(Y=gt)}return Y},z=n.pos.length/3,v=.01;for(let B=0;B<=h;B++){const U=B/h;for(let O=0;O<=m;O++){const j=O/m*X,it=w(U,j),Y=w(U,j+.04),rt=w(U,j-.04),gt=w(q(U+v,0,1),j),bt=w(q(U-v,0,1),j),nt=ee(Y,rt),Ct=ee(gt,bt);let xt=Ht(ve(nt,Ct));nt[0]===0&&nt[1]===0&&nt[2]===0&&(xt=[Math.cos(j),Math.sin(j),0]),(xt[2]>.96||U>.999)&&(xt=Ht([xt[0]*.4,xt[1]*.4,1]));const Zt=Math.pow(1-U,1.7)*.92;n.vert(it,xt,k(U,j),Zt,0,c)}}const y=m+1;for(let B=0;B<h;B++)for(let U=0;U<m;U++){const O=z+B*y+U,j=O+1,it=O+y,Y=it+1;n.idx.push(O,it,Y,O,Y,j)}const T=z+h*y,x=[0,0,u(1)+e*.035],b=n.vert(x,[0,0,1],k(1,1.5),0,0,c);for(let B=0;B<m;B++)n.idx.push(T+B,b,T+B+1);const A=(t.tailLen??.3)*e,P=o*2.25+.06*e,M=u(0)+.02*e,S=[0,f(0)*.9,M],C=[0,-g(0)*.9,M],D=[0,P*.62,M-A],L=[0,.02,M-A*.58],E=[0,-P*.56,M-A*.92],I=G(l,r,.25),V=G(l,i,.3),W=[1,0,0];n.tri(S,D,L,I,V,I,[.55,1.2,.95],[0,0,0],c,W),n.tri(S,L,C,I,I,I,[.55,.95,.55],[0,0,0],c,W),n.tri(C,E,L,I,V,I,[.55,1.2,.95],[0,0,0],c,W);const _=.56,K=[0,f(_)+o*.62*p,u(_)-e*.16];n.tri([0,f(_)-.01,u(_)+e*.08],K,[0,f(_-.16)-.01,u(_-.16)],I,V,I,[.35,.5,.55],[0,.25,0],c,W);for(const B of[-1,1]){const O=[B*d(.62)*.9,-o*.1,u(.62)],j=[B*d(.62-.12)*.9,-o*.18,u(.62-.14)],it=[B*(d(.62)+s*2.6*p+.03*e),-o*.3,u(.62-.24)];n.tri(O,it,j,G(r,l,.4),V,I,[.4,.75,.45],[0,.95,.1],c)}o>s*1.6&&n.tri([0,-g(.42)+.01,u(.42)],[0,-g(.42)-o*.5,u(.42)-e*.1],[0,-g(.3)+.01,u(.3)],I,V,I,[.45,.55,.6],[0,.2,0],c,W)}const as={back:R(30,78,116),side:R(160,192,208),belly:R(240,246,246),fin:R(110,146,170)},ta={back:R(230,74,44),side:R(255,128,88),belly:R(255,184,150),fin:R(255,96,140)},ea={back:R(238,178,22),side:R(252,212,54),belly:R(255,232,118),fin:R(250,206,48)},sa={back:R(26,132,128),side:R(72,188,162),belly:R(232,126,132),fin:R(90,208,184)},oa={back:R(82,92,100),side:R(140,148,152),belly:R(232,234,230),fin:R(96,104,110)},Yt={back:R(26,40,58),side:R(58,76,96),belly:R(202,212,218),fin:R(214,222,224)},na={back:R(34,70,82),side:R(168,190,196),belly:R(240,246,246),fin:R(86,112,124)},aa={back:R(84,68,46),side:R(142,116,78),belly:R(204,186,152),fin:R(100,82,56)};function _e(n){const t=new zs;if(n==="sardine")Jt(t,{L:.34,W:.05,H:.07,...as,tailLen:.34,finScale:.8,pattern:e=>Math.sin(e*3)>.86?G(as.back,as.side,.3):null});else if(n==="anthias")Jt(t,{L:.24,W:.05,H:.082,...ta,tailLen:.36,finScale:1});else if(n==="tang")Jt(t,{L:.27,W:.036,H:.15,...ea,tailLen:.3,finScale:1.25,pattern:(e,s)=>Math.sin(s)>.25&&e>.55&&Math.sin(e*42)>.7?R(60,46,12):null});else if(n==="parrotfish")Jt(t,{L:.62,W:.115,H:.17,...sa,tailLen:.3,finScale:1.1,pattern:(e,s)=>e>.86?R(232,216,196):Math.sin(s)>.15&&Math.sin(e*9+s*2)>.72?R(230,108,128):null});else if(n==="shark")Jt(t,{L:2.7,W:.24,H:.3,...oa,tailLen:.36,finScale:1.5,pattern:(e,s)=>{const o=Math.sin(s);return e>.02&&e<.2&&o<-.1?R(34,38,42):e>.52&&e<.79&&o>-.05&&o<.55&&Math.sin(e*150)>.3?R(38,44,50):null}});else if(n==="barracuda")Jt(t,{L:1,W:.07,H:.11,...na,tailLen:.34,finScale:.95,pattern:(e,s)=>{const o=Math.sin(s);return e<.16?R(40,58,68):o>-.05&&Math.sin(e*34+o*2.2)>.55?R(44,76,88):null}});else if(n==="grouper")Jt(t,{L:1.15,W:.21,H:.31,...aa,tailLen:.26,finScale:1.15,pattern:(e,s)=>{const o=Math.sin(s);if(e>.88&&o<.15)return R(198,178,146);const a=Math.sin(e*19+Math.sin(s*3)*2)*Math.sin(s*7+e*11);return a>.42?R(58,46,32):a<-.62?R(168,142,100):null}});else{const e={L:12.5,W:1.75,H:1.85,...Yt,tailLen:.01,finScale:.1};Jt(t,{...e,finScale:.25,pattern:(r,i)=>{const l=Math.sin(i);if(l<-.25){const c=.5+.5*Math.sin(i*46);return G(Yt.belly,R(150,166,176),c*.22*(1-r*.4))}return r>.82&&l>.15?G(Yt.back,R(140,152,164),.35):r>.7&&Math.sin(r*190+i*8)>.86?R(196,202,200):null}});const s=-6.25,o=G(Yt.fin,Yt.back,.25),a=G(Yt.fin,Yt.belly,.2);for(const r of[-1,1]){const i=[0,0,s+.3],l=[r*.45,0,s-.2],c=[r*2.6,.04,s-.95],p=[.02*r,0,s-.52],m=[0,1,0];t.tri(i,l,c,o,a,a,[1.35,1.25,1.45],[0,0,0],0,m),t.tri(i,c,p,o,a,o,[1.35,1.45,1.2],[0,0,0],0,m)}for(const r of[-1,1]){const i=[r*1.55,-.45,1.6],l=[r*1.6,-.5,.7],c=[r*3.1,-.85,.4],p=[r*4.6,-1.05,.25],m=G(Yt.fin,Yt.belly,.3),h=R(226,232,232);t.tri(i,l,c,m,m,h,[.25,.25,.2],[0,0,.55],0),t.tri(l,p,c,m,h,h,[.25,.15,.2],[0,1,.55],0)}}return t.toTemplate()}function ia(){const n=new zs,t=2.35,e=12,s=6,o=R(18,26,40),a=R(64,82,104),r=R(212,220,224),i=R(36,48,66),l=w=>-.25-1.15*w*w,c=w=>1.85*Math.sqrt(Math.max(.04,1-.94*w*w)),p=(w,k,z)=>{const v=c(w),y=l(w)+(k-.5)*2*v,T=Math.abs(w),x=Math.sin(Math.PI*k),b=(z?.2:-.15)*(.35+.65*Math.sqrt(Math.max(0,1-w*w*.96)))*(.4+.6*x),A=.1*(k-.5)*T;return[w*t,b+A,y]},m=(w,k)=>{const z=Math.abs(w),v=Math.exp(-Math.pow((z-(.18+.25*(1-k)))/.07,2))*(k>.42?1:0),y=.5+.5*Math.sin(w*13+k*9)*Math.sin(w*7-k*11);let T=G(o,a,.12+.28*y);return T=G(T,R(150,168,184),v*.55),T=G(T,i,Math.pow(z,3)*.4),T},h=(w,k)=>{const z=Math.abs(w),v=Math.exp(-Math.pow((z-.62)/.09,2))*Math.exp(-Math.pow((k-.5)/.2,2));return G(r,R(96,110,124),v*.5+Math.pow(z,4)*.35)},u=w=>{const k=n.pos.length/3,z=w?m:h;for(let y=0;y<=e;y++){const T=-1+2*y/e;for(let x=0;x<=s;x++){const b=x/s,A=p(T,b,w),P=p(q(T+.01,-1,1),b,w),M=p(q(T-.01,-1,1),b,w),S=p(T,q(b+.02,0,1),w),C=p(T,q(b-.02,0,1),w);let D=Ht(ve(ee(P,M),ee(S,C)));w||(D=[-D[0],-D[1],-D[2]]),D[1]*(w?1:-1)<0&&(D=[-D[0],-D[1],-D[2]]);const L=Math.pow(Math.abs(T),1.25),E=.12*Math.pow(Math.abs(T),1.6);n.vert(A,D,z(Math.abs(T)*Math.sign(T),b),E,L,0)}}const v=s+1;for(let y=0;y<e;y++)for(let T=0;T<s;T++){const x=k+y*v+T,b=x+v,A=x+1,P=b+1;w?n.idx.push(x,b,P,x,P,A):n.idx.push(x,P,b,x,A,P)}};u(!0),u(!1);for(const w of[-1,1]){const k=[w*.34,0,1.15],z=[w*.42,-.06,1.9];n.tube(k,z,.11,.035,5,G(o,a,.3),i,0,.05,.15,.1,.4)}const d=[0,.02,-1.35],f=[0,.05,-2.5],g=[.05,-.02,-3.9];return n.tube(d,f,.055,.03,5,o,i,0,.2,.55,0,0),n.tube(f,g,.03,.008,5,i,i,0,.55,1,0,0),n.toTemplate()}function ra(){const n=new zs,t=R(104,86,48),e=R(58,48,28),s=R(164,142,82),o=R(116,108,70),a=R(168,156,108);n.blob([0,.08,0],[.52,.26,.68],2,i=>{if(i.y<-.2)return G(R(204,194,158),R(140,132,102),.4);const l=.5+.5*Math.sin(i.x*9.5)*Math.sin(i.z*8.5+i.x*3),c=Math.pow(q(Math.abs(i.z),0,1),2.2);let p=G(e,t,q(i.y*.8+.3+l*.4,0,1));return p=G(p,s,Math.pow(l,2)*.55+c*.25),p},0,void 0,0,i=>1+.035*Math.sin(i.x*10)*Math.sin(i.z*9)),n.tube([0,.04,.55],[0,.12,.86],.13,.115,6,o,G(o,a,.4),0,.05,.1,0,0),n.blob([0,.14,.98],[.135,.115,.185],1,i=>G(G(o,a,.45),R(214,204,170),q(-i.y*.6+.1,0,.7)),.08),n.tube([0,.02,-.62],[0,-.02,-.9],.07,.02,5,o,ca(o),0,.1,.3,0,0);const r=(i,l,c,p,m,h,u,d)=>{const f=[i*c,-.04,l+h*.5],g=[i*c,-.05,l-h*.5],w=[i*(c+p),-.09,l+m+h*.18],k=[i*(c+p),-.1,l+m-h*.22],z=G(o,a,.3),v=G(a,s,.4);n.quad(f,g,k,w,z,z,v,v,[.1,.1,.2,.2],[u,u,d,d],0)};return r(1,.34,.44,.95,-.35,.34,.15,1),r(-1,.34,.44,.95,-.35,.34,.15,1),r(1,-.5,.3,.5,-.42,.26,.15,.85),r(-1,-.5,.3,.5,-.42,.26,.15,.85),n.toTemplate()}function ca(n){return $(n,.5)}function la(n){const t=new Ut(n*911+5),e=[],s=[],o=[],a=[],r=[],i=[],l=[],c=(m,h,u,d,f,g)=>{const w=e.length/3;return e.push(m[0],m[1],m[2]),s.push(h[0],h[1],h[2]),o.push(u[0],u[1],u[2]),a.push(d[0],d[1],d[2]),r.push(f),i.push(g),w},p=3+t.int(2);for(let m=0;m<p;m++){const h=m===0?0:t.range(-1.5,1.5),u=m===0?0:t.range(-1.5,1.5),d=m===0?0:t.range(-.9,.9),f=t.range(.3,.5),g=f*t.range(.8,1.05),w=t.range(0,X),k=t.next()<.3,z=k?R(236,176,168):R(146,202,228),v=k?[.95,.42,.62]:[.14,.85,1.35],y=5,T=10,x=e.length/3;for(let M=0;M<=y;M++){const S=M/y;for(let C=0;C<=T;C++){const D=C/T*X,L=f*Math.sin(S*Math.PI*.5)+.001,E=g*Math.cos(S*Math.PI*.5)*.95+.02,I=S*Math.PI*.5,V=Ht([Math.cos(D)*Math.cos(I),Math.sin(I),Math.sin(D)*Math.cos(I)]),W=Math.pow(S,2.5),_=G(z,[.85,.95,1],.3*(1-S)),K=[v[0]*(.25+W*1.3),v[1]*(.25+W*1.3),v[2]*(.25+W*1.3)];c([h+Math.cos(D)*L,d+E,u+Math.sin(D)*L],V,_,K,w,0)}}const b=T+1;for(let M=0;M<y;M++)for(let S=0;S<T;S++){const C=x+M*b+S,D=C+1,L=C+b,E=L+1;l.push(C,L,E,C,E,D)}const A=e.length/3;for(let M=0;M<=2;M++){const S=M/2;for(let C=0;C<=T;C++){const D=C/T*X,L=f*.92*S,E=g*.35*(1-S*S)-.02;c([h+Math.cos(D)*L,d+E,u+Math.sin(D)*L],[0,-1,0],G(z,[1,1,1],.3),[v[0]*.5,v[1]*.5,v[2]*.5],w,0)}}for(let M=0;M<2;M++)for(let S=0;S<T;S++){const C=A+M*b+S,D=C+1,L=C+b,E=L+1;l.push(C,E,L,C,D,E)}const P=9;for(let M=0;M<P;M++){const S=M/P*X+t.range(-.15,.15),C=f*t.range(.62,.98),D=t.range(1,1.9),L=h+Math.cos(S)*C,E=u+Math.sin(S)*C,I=4,V=e.length/3,W=t.range(.018,.032),_=G(z,[1,1,1],.25),K=[v[0]*.7,v[1]*.7,v[2]*.7];for(let B=0;B<=I;B++){const U=B/I,O=d-.02-U*D,j=W*(1-U*.55),it=.05*Math.sin(U*5+M)*U,Y=U;c([L-j,O,E+it],[1,0,0],_,K,w,Y),c([L+j,O,E+it],[1,0,0],_,K,w,Y)}for(let B=0;B<I;B++){const U=V+B*2;l.push(U,U+2,U+3,U,U+3,U+1)}}for(let M=0;M<4;M++){const S=M/4*X+.4,C=f*.35,D=t.range(.6,1.1),L=e.length/3,E=h+Math.cos(S)*C,I=u+Math.sin(S)*C,V=3;for(let W=0;W<=V;W++){const _=W/V,K=d-.03-_*D,B=.075*f*(1-_*.65)*2.2;c([E-B,K,I],[1,0,0],G(z,[1,1,1],.45),[v[0]*.45,v[1]*.45,v[2]*.45],w,_*.85),c([E+B,K,I],[1,0,0],G(z,[1,1,1],.45),[v[0]*.45,v[1]*.45,v[2]*.45],w,_*.85)}for(let W=0;W<V;W++){const _=L+W*2;l.push(_,_+2,_+3,_,_+3,_+1)}}}return{pos:new Float32Array(e),nor:new Float32Array(s),col:new Float32Array(o),emit:new Float32Array(a),phase:new Float32Array(r),tent:new Float32Array(i),idx:new Uint32Array(l),tris:l.length/3}}function ha(n,t,e,s,o=0){const a=new Ut(t),r=n.pos.length/3,i=n.idx.length,l=new Float32Array(r*e*3),c=new Float32Array(r*e*3),p=new Float32Array(r*e*3),m=new Float32Array(r*e),h=new Float32Array(r*e),u=new Float32Array(r*e),d=new Uint32Array(i*e);for(let g=0;g<e;g++){const[w,k,z]=a.unit(),v=Math.cbrt(a.next()),y=w*s[0]*v,T=k*s[1]*v*.8,x=z*s[2]*v,b=o+a.range(-.55,.55),A=a.range(-.12,.12),P=a.range(.82,1.18),M=a.range(0,X),S=Math.cos(b),C=Math.sin(b),D=Math.cos(A),L=Math.sin(A),E=S,I=C*L,V=C*D,W=0,_=D,K=-L,B=-C,U=S*L,O=S*D,j=g*r;for(let Y=0;Y<r;Y++){const rt=n.pos[Y*3]*P,gt=n.pos[Y*3+1]*P,bt=n.pos[Y*3+2]*P,nt=(j+Y)*3;l[nt]=E*rt+I*gt+V*bt+y,l[nt+1]=W*rt+_*gt+K*bt+T,l[nt+2]=B*rt+U*gt+O*bt+x;const Ct=n.nor[Y*3],xt=n.nor[Y*3+1],Zt=n.nor[Y*3+2];c[nt]=E*Ct+I*xt+V*Zt,c[nt+1]=W*Ct+_*xt+K*Zt,c[nt+2]=B*Ct+U*xt+O*Zt,p[nt]=n.col[Y*3],p[nt+1]=n.col[Y*3+1],p[nt+2]=n.col[Y*3+2],m[j+Y]=n.tail[Y]*(n.tail[Y]>.05||Math.abs(bt)>.05,1),h[j+Y]=n.fin[Y],u[j+Y]=M+n.phase[Y]*.2}const it=g*i;for(let Y=0;Y<i;Y++)d[it+Y]=n.idx[Y]+j}const f=new Xt;return f.setAttribute("position",new H(l,3)),f.setAttribute("normal",new H(c,3)),f.setAttribute("aColor",new H(p,3)),f.setAttribute("aTail",new H(m,1)),f.setAttribute("aFin",new H(h,1)),f.setAttribute("aPhase",new H(u,1)),f.setIndex(new H(d,1)),f.computeBoundingSphere(),f}function ze(n){const t=new Xt;return t.setAttribute("position",new H(n.pos,3)),t.setAttribute("normal",new H(n.nor,3)),t.setAttribute("aColor",new H(n.col,3)),t.setAttribute("aTail",new H(n.tail,1)),t.setAttribute("aFin",new H(n.fin,1)),t.setAttribute("aPhase",new H(n.phase,1)),t.setIndex(new H(n.idx,1)),t.computeBoundingSphere(),t}function ua(n){const t=new Xt;return t.setAttribute("position",new H(n.pos,3)),t.setAttribute("normal",new H(n.nor,3)),t.setAttribute("aColor",new H(n.col,3)),t.setAttribute("aEmit",new H(n.emit,3)),t.setAttribute("aPhase",new H(n.phase,1)),t.setAttribute("aTent",new H(n.tent,1)),t.setIndex(new H(n.idx,1)),t.computeBoundingSphere(),t}const ae={sardines:{fish:"sardine",count:62,spread:[2.6,1,3.3],look:{swimSpeed:14,swayAmp:.065,finAmp:.03,rimColor:[.36,.56,.72],specStrength:1.25,specPower:64}},anthias:{fish:"anthias",count:46,spread:[1.7,.85,1.7],look:{swimSpeed:15,swayAmp:.05,finAmp:.03,rimColor:[.72,.28,.14],specStrength:.8,specPower:42}},tang:{fish:"tang",count:14,spread:[1.5,.65,1.5],look:{swimSpeed:11,swayAmp:.055,finAmp:.05,rimColor:[.85,.64,.14],specStrength:.85,specPower:40}},parrotfish:{fish:"parrotfish",count:5,spread:[1.9,.55,1.9],look:{swimSpeed:9,swayAmp:.09,finAmp:.06,rimColor:[.2,.58,.52],specStrength:.95,specPower:36}},barracuda:{fish:"barracuda",count:14,spread:[2.9,.9,3.6],look:{swimSpeed:12,swayAmp:.075,finAmp:.04,rimColor:[.44,.6,.68],specStrength:1.2,specPower:56}}},to={manta:{swimSpeed:1.55,swayAmp:.14,finAmp:.62,rimColor:[.26,.42,.58],specStrength:.7,specPower:30},shark:{swimSpeed:2.7,swayAmp:.36,finAmp:.14,rimColor:[.36,.46,.56],specStrength:.6,specPower:28},turtle:{swimSpeed:1.85,swayAmp:.05,finAmp:.3,rimColor:[.42,.36,.2],specStrength:.4,specPower:22},whale:{swimSpeed:1.05,swayAmp:.95,finAmp:.55,rimColor:[.22,.44,.62],specStrength:.5,specPower:20},grouper:{swimSpeed:3.1,swayAmp:.16,finAmp:.18,rimColor:[.34,.28,.16],specStrength:.85,specPower:30}};class da{single=new Map;schoolMats=new Map;singleMats=new Map;jellyMat;jellyGeos;geos;constructor(t){for(const l of Object.keys(ae))this.schoolMats.set(l,qs(t,ae[l].look)),this.single.set(ae[l].fish,_e(ae[l].fish));for(const l of Object.keys(to))this.singleMats.set(l,qs(t,to[l]));this.jellyMat=fn(t),this.jellyGeos=[11,23,37,51].map(l=>ua(la(l)));const e=new Map;for(const l of Object.keys(ae)){const c=ae[l].fish;e.has(c)||e.set(c,this.single.get(c))}const s=_e("shark"),o=_e("whale"),a=ia(),r=ra(),i=_e("grouper");this.geos={shark:ze(s),whale:ze(o),manta:ze(a),turtle:ze(r),grouper:ze(i)}}makeSchool(t,e){const s=ae[t],o=this.single.get(s.fish),a=ha(o,e,s.count,s.spread),r=new At(a,this.schoolMats.get(t));return r.matrixAutoUpdate=!0,r}makeSingle(t){const e=this.geos[t],s=new At(e,this.singleMats.get(t));return s.frustumCulled=!1,s}makeJelly(t){const e=new At(this.jellyGeos[t%this.jellyGeos.length],this.jellyMat);return e.renderOrder=5,e}}function eo(n,t){return`${n},${t}`}const is=n=>n|0;function Mt(n,t,e,s,o){return fe(n^49734321,is(t)*73856093+is(s)*83492791,is(e)*19349663,o)}const pa={reef:{staghorn:11,table:6,brain:6,seafan:7,sponge:6,kelp:0,grass:8,rock:6,glow:0},kelp:{staghorn:4,table:1,brain:3,seafan:6,sponge:5,kelp:34,grass:7,rock:6,glow:0},dropoff:{staghorn:6,table:2,brain:4,seafan:13,sponge:11,kelp:4,grass:4,rock:9,glow:0},abyss:{staghorn:0,table:0,brain:0,seafan:0,sponge:12,kelp:0,grass:0,rock:10,glow:26},vents:{staghorn:0,table:0,brain:0,seafan:0,sponge:9,kelp:0,grass:0,rock:10,glow:20}},Oe={staghorn:6,staghornGlow:2,table:5,brain:4,seafan:4,seafanGlow:2,sponge:4,kelp:3,grass:2,rock:4,rockDark:3};function Cs(n,t,e,s=1){const o=Bt,a=M=>Math.max(0,Math.round(M*s)),r=n*o,i=t*o,l=r+o/2,c=i+o/2,p=jt(l,c,e),m=-at(l,c,e),h=pa[p],u=[],d=[],f=Math.abs(l)<60&&Math.abs(c)<60;let g=0;const w=(M,S,C,D,L,E,I,V,W)=>{for(let _=0;_<S;_++){g++;const K=r+(.05+.9*Mt(e,n,t,g,11))*o,B=i+(.05+.9*Mt(e,n,t,g,12))*o;if(Math.hypot(K,B)<3.2)continue;const U=at(K,B,e),O=-U;if(O<L||O>E||os(K,B,e)>D)continue;const j=Math.floor(Mt(e,n,t,g,13)*Oe[M])%Oe[M];u.push({kind:M,x:K,y:U-.05,z:B,yaw:Mt(e,n,t,g,14)*Math.PI*2,scale:I+(V-I)*Mt(e,n,t,g,15),variant:j,tint:Math.floor(Mt(e,n,t,g,16)*3)%3,species:C})}};if(w("staghorn",a(h.staghorn),"staghorn",.5,3,60,.75,1.55),w("table",a(h.table),"staghorn",.55,3,70,.7,1.45),w("brain",a(h.brain),"staghorn",.6,3,80,.75,1.6),w("seafan",a(h.seafan),"seafan",.65,5,130,.8,1.5),w("sponge",a(h.sponge),"sponge",.6,5,400,.75,1.5),w("kelp",a(h.kelp),"kelp",.55,12,78,.9,1.45),w("grass",a(h.grass),void 0,.4,4,40,.8,1.4),w("rock",a(h.rock),void 0,1,2,800,.6,1.9),h.glow>0&&(w("staghornGlow",Math.ceil(h.glow*.5*s),"staghorn",.6,60,800,.8,1.5),w("seafanGlow",Math.floor(h.glow*.5*s),"seafan",.65,60,800,.9,1.6),w("rockDark",a(4),void 0,1,60,800,.7,2)),p==="vents"&&w("rockDark",a(6),void 0,1,100,800,.7,2.4),Math.abs(l-o/2)<120&&Math.abs(c-o/2)<120){const M=new Ut(e*17+911),S=(D,L,E,I,V,W)=>{if(Math.floor(D/o)!==n||Math.floor(L/o)!==t)return;const _=at(D,L,e);-_>44||u.push({kind:E,x:D,y:_-.06,z:L,yaw:M.range(0,Math.PI*2),scale:I,variant:V,tint:M.int(3),species:W})},C=[[-5.8,4,2.1],[6.2,3.4,2.2],[-8.8,8.8,2.4],[8.8,8,2.4],[-3.8,12.4,2.2],[4.2,13.2,2.4],[-12.2,15.4,2.2],[12.2,14.2,2.2],[-1.4,20.5,2.3],[7.4,21.5,2.2],[-9.2,23,2.4],[-16.5,7.5,2.2],[16.2,8.6,2.2],[1.8,29,2.6],[-6,31,2.4],[12,29.5,2.4],[-13,-3,2],[13.5,-1.5,2],[-18,22,2.3],[19,21,2.3]];for(const[D,L,E]of C){const I=M.next()<.45;S(D,L,I?"table":"brain",I?1.55+M.next()*.5:1.4+M.next()*.6,M.int(I?5:4),"staghorn");const V=5+M.int(3),W=M.range(0,Math.PI*2);for(let _=0;_<V;_++){const K=_/V*Math.PI*2+W+M.sym()*.3,B=E*(.5+M.next()*.6),U=D+Math.cos(K)*B,O=L+Math.sin(K)*B,j=M.next();j<.34?S(U,O,"staghorn",1.15+M.next()*.8,M.int(6),"staghorn"):j<.5?S(U,O,"seafan",1.3+M.next()*.65,M.int(4),"seafan"):j<.64?S(U,O,"sponge",1.15+M.next()*.6,M.int(4),"sponge"):j<.78?S(U,O,"brain",1+M.next()*.6,M.int(4),"staghorn"):j<.9?S(U,O,"table",1.05+M.next()*.5,M.int(5),"staghorn"):S(U,O,"rock",1+M.next()*.8,M.int(4))}for(let _=0;_<3;_++){const K=M.range(0,Math.PI*2),B=E*(1.05+M.next()*.5);S(D+Math.cos(K)*B,L+Math.sin(K)*B,"grass",1.1+M.next()*.7,M.int(2))}}}const k=new Ut(e*31+(n+512)*977+(t+512)*1319+4241),z={staghorn:[3,85,.75],brain:[3,100,.85],table:[3,90,.8],seafan:[5,220,.85],sponge:[3,600,.85],kelp:[10,95,.8],grass:[3,70,.85],rock:[1,800,.95],rockDark:[1,800,.95],staghornGlow:[45,800,.85],seafanGlow:[45,800,.85]},v=(M,S,C,D,L)=>{if(S<r+1.5||S>r+o-1.5||C<i+1.5||C>i+o-1.5||Math.hypot(S,C)<3.6)return;const E=z[M]??[1,800,.9],I=at(S,C,e),V=-I;if(V<E[0]||V>E[1]||os(S,C,e)>E[2])return;const W=Oe[M];u.push({kind:M,x:S,y:I-.05,z:C,yaw:k.range(0,Math.PI*2),scale:D,variant:Math.floor(k.next()*W)%W,tint:k.int(3),species:L})},y=Math.max(.35,s),T=(M,S,C,D)=>{for(const[L,E,I,V,W]of D){const _=Math.round(E*y);for(let K=0;K<_;K++){const B=k.range(0,Math.PI*2),U=C*Math.sqrt(k.next());v(L,M+Math.cos(B)*U,S+Math.sin(B)*U,I+k.next()*(V-I),W)}}};if(p==="kelp")for(let M=0;M<4;M++){const S=r+(.12+.76*k.next())*o,C=i+(.12+.76*k.next())*o;T(S,C,5.2,[["kelp",5,1.05,1.65,"kelp"],["kelp",3,.85,1.3,"kelp"],["seafan",1,.85,1.35,"seafan"],["sponge",1,.9,1.4,"sponge"],["grass",1,.9,1.35,void 0],["staghorn",1,.8,1.2,"staghorn"]])}else if(p==="dropoff")for(let M=0;M<4;M++){const S=r+(.12+.76*k.next())*o,C=i+(.12+.76*k.next())*o;T(S,C,4.4,[["seafan",2,.9,1.45,"seafan"],["sponge",2,.9,1.4,"sponge"],["kelp",1,.9,1.4,"kelp"],["staghorn",1,.8,1.3,"staghorn"],["brain",1,.8,1.25,"staghorn"],["rock",1,.9,1.55,void 0]])}else if(p==="abyss")for(let M=0;M<6;M++){const S=r+(.12+.76*k.next())*o,C=i+(.12+.76*k.next())*o;T(S,C,5.2,[["seafanGlow",3,.9,1.45,"seafan"],["staghornGlow",3,.85,1.35,"staghorn"],["sponge",2,.9,1.45,"sponge"],["rockDark",2,1,1.65,void 0],["rock",1,1,1.6,void 0]])}else if(p==="vents")for(let M=0;M<5;M++){const S=r+(.12+.76*k.next())*o,C=i+(.12+.76*k.next())*o;T(S,C,4.8,[["rockDark",2,.95,1.65,void 0],["rock",1,.95,1.55,void 0],["sponge",2,.9,1.45,"sponge"],["seafanGlow",2,.85,1.3,"seafan"],["staghornGlow",2,.8,1.25,"staghorn"]])}for(const M of Ee){if(M.x<r||M.x>=r+o||M.z<i||M.z>=i+o)continue;const S=[[11.5,5,[["staghorn",1,.85,1.3,"staghorn"],["seafan",1,.9,1.35,"seafan"],["sponge",1,.85,1.3,"sponge"],["brain",1,.85,1.25,"staghorn"],["grass",1,.9,1.25,void 0]]],[17,6,[["table",1,.8,1.25,"staghorn"],["brain",1,.85,1.3,"staghorn"],["rock",1,.8,1.4,void 0],["grass",1,.9,1.3,void 0]]]];for(const[C,D,L]of S)for(let E=0;E<D;E++){const I=E/D*Math.PI*2+k.range(-.2,.2),V=C*k.range(.86,1.18),W=M.x+Math.sin(I)*V,_=M.z+Math.cos(I)*V;for(const[K,B,U,O,j]of L){const it=Math.round(B*y);for(let Y=0;Y<it;Y++)v(K,W+k.sym()*2,_+k.sym()*2,U+k.next()*(O-U),j)}}}f&&Mt(e,n,t,900,3)<.9&&[["seafan","seafan",.9],["sponge","sponge",.95],["staghorn","staghorn",1.1]].forEach(([S,C,D],L)=>{for(let E=0;E<4;E++){const I=r+(.15+.7*Mt(e,n,t,950+L,10+E))*o,V=i+(.15+.7*Mt(e,n,t,950+L,20+E))*o;if(Math.hypot(I,V)<7)continue;const W=at(I,V,e);if(!(-W>40||os(I,V,e)>.5)){u.push({kind:S,x:I,y:W-.05,z:V,yaw:Mt(e,n,t,960+L,31)*Math.PI*2,scale:D,variant:L%Math.max(1,Oe[S]-1),tint:L%3,species:C});break}}});const x=(M,S)=>Mt(e,n,t,500+M,S)+0,b=(M,S,C,D)=>{const L=l+(x(S,52)-.5)*o*.7,E=c+(x(S,53)-.5)*o*.7,I=at(L,E,e),V=C[0]+(C[1]-C[0])*x(S,54),W=Math.floor(x(S,55)*3)%3;d.push({kind:M,x:L,y:Math.min(-1.6,I+V),z:E,scale:D,phase:x(S,56)*Math.PI*2,variant:W})},A=(M,S)=>x(M,57)<S;p==="reef"?(A(1,.8)&&b("anthias",1,[2.2,5],1),A(7,.32)&&b("anthias",7,[1.8,4.2],1.08),A(2,.55)&&b("tang",2,[1.4,3.4],1),A(3,.45)&&b("parrotfish",3,[1.2,3],1),A(4,.42)&&b("sardines",4,[2.5,6],1),A(8,.35)&&b("grouper",8,[.7,1.9],1),A(5,.14)&&b("turtle",5,[1.5,3.2],1),A(6,.06)&&b("jelly",6,[2.2,4.5],1)):p==="kelp"?(A(1,.7)&&b("sardines",1,[2.4,6],1),A(7,.3)&&b("sardines",7,[2,5],1.1),A(2,.5)&&b("barracuda",2,[2.6,5.5],1),A(3,.2)&&b("shark",3,[4,8],1),A(4,.22)&&b("turtle",4,[1.6,3.4],1),A(8,.3)&&b("anthias",8,[2,4],1),A(9,.22)&&b("grouper",9,[.8,2],1),A(5,.14)&&b("jelly",5,[2.4,5],1)):p==="dropoff"?(A(1,.26)&&b("shark",1,[5,10],1),A(2,.2)&&b("manta",2,[5,9],1),A(3,.38)&&b("jelly",3,[3,7],1.1),A(4,.3)&&b("sardines",4,[3.5,8],1),A(6,.42)&&b("barracuda",6,[3.5,7],1),A(7,.2)&&b("grouper",7,[.9,2.2],1.05),A(5,.08)&&b("turtle",5,[2,4],1)):p==="abyss"?(A(1,.8)&&b("jelly",1,[3,9],1.5),A(4,.45)&&b("jelly",4,[2.5,7],1.25),A(2,.08)&&b("shark",2,[6,12],1.15),A(3,.08)&&b("manta",3,[6,11],1.1)):(A(1,.6)&&b("jelly",1,[3,8],1.4),A(4,.3)&&b("jelly",4,[2.5,6],1.2),A(2,.06)&&b("shark",2,[6,12],1.1));let P=null;if(Mt(e,n,t,700,7)<.035){const M=l+(Mt(e,n,t,701,8)-.5)*o*.55,S=c+(Mt(e,n,t,702,9)-.5)*o*.55,C=at(M,S,e);P={x:M,y:q(C+1.5,-760,-1.2),z:S}}return{cx:n,cz:t,biome:p,depth:m,items:u,life:d,relic:P}}const fa=14,se=fa*Bt,Ee=[{key:"hero-shrine",kind:"shrine",x:26,z:-19},{key:"hero-colonnade",kind:"colonnade",x:-15,z:45}];function ps(n,t,e){if(fe(e,n,t,901)>.62)return null;const s=fe(e,n,t,902),o=(n+.2+.6*fe(e,n,t,903))*se,a=(t+.2+.6*fe(e,n,t,904))*se,r=at(o,a,e),i=-r;let l;return i>165?l=s<.55?"vents":s<.8?"whalefall":"shrine":i>52?(l=s<.3?"whalefall":s<.6?"colonnade":s<.82?"shrine":"vents",l==="vents"&&(l="colonnade")):l=s<.55?"colonnade":"shrine",{key:`lm:${n},${t}`,gx:n,gz:t,kind:l,x:o,y:r,z:a,seed:Math.floor(fe(e,n,t,905)*1e9),hero:!1}}function Xe(n,t){return{key:n.key,gx:Math.floor(n.x/se),gz:Math.floor(n.z/se),kind:n.kind,x:n.x,y:at(n.x,n.z,t),z:n.z,seed:t*13+n.x*7+n.z*3,hero:!0}}const fs=(()=>{const n=new _o(.24,0);return n.scale(1,1.65,1),n.computeBoundingSphere(),n})(),ms=new mo({color:new mt(4.6,2.15,.5)});function ma(n,t){const e=n.toTemplate("landmark"),s=xo([e],[{tpl:0,x:0,y:0,z:0}]),o=new At(s,t);return o.frustumCulled=!0,o}function rs(n,t,e,s,o,a,r,i,l,c,p){n.blob([e,s,o],[a,r,i],2,m=>{const h=.5+.5*Math.sin(m.x*2.7+p)*Math.cos(m.z*2.3-p)+.25*Math.sin(m.y*3.6+p*2.1),u=G(l,c,Math.max(0,m.y)**1.6*.55+h*.25),d=.5+.5*Math.sin(m.x*7.3+m.y*5.1+p*1.3)*Math.cos(m.z*6.1-m.y*3.3+p);return $(u,.58+.42*h+.22*d)},void 0,void 0,m=>1+.19*Math.sin(m.x*2.5+p)*Math.cos(m.z*2.1-p*.7)+.13*Math.sin(m.y*3.3+p*1.7)+.11*Math.sin(m.z*5.4+m.x*3.9+p*.6)+.07*Math.sin(m.x*8.1+m.y*6.3+p*1.9))}function va(n,t,e,s){const o=new Ut(t),a=new $t,r=new kt;let i=null;const l=[];let c=14;if(n==="colonnade"){c=15;const h=8.4,u=9,d=new Set([o.int(u),o.int(u)]);d.size<2&&d.add((o.int(u)+3)%u);const f=[],g=[],w=[];for(let z=0;z<u;z++){const v=z/u*X+.2,y=Math.cos(v)*h,T=Math.sin(v)*h,x=s(y,T),b=d.has(z),A=b?2.2:4.5+o.range(0,1.7);Qn(a,o,[y,x+.12,T],A,b,.52),g.push(y),w.push(T),f.push(x+.12+.32+A+.5)}for(let z=0;z<u;z++){const v=(z+1)%u;if(d.has(z)||d.has(v)||o.next()>.62)continue;const y=o.range(.1,.3);a.tube([g[z],f[z]+y,w[z]],[g[v],f[v]+y+o.range(-.18,.18),w[v]],.48,.46,4,G(F.stone,F.stoneAlgae,.25),G(F.stone,F.stoneAlgae,.35))}for(let z=0;z<4;z++){const v=o.range(0,X),y=o.range(3.2,10.5),T=Math.cos(v)*y,x=Math.sin(v)*y,b=s(T,x),A=o.range(0,X),P=o.range(1.1,1.8),M=T+Math.cos(A)*P,S=x+Math.sin(A)*P;a.tube([T,b+.36,x],[M,s(M,S)+.4,S],.42,.4,10,G(F.stone,F.stoneAlgae,.55),F.stoneAlgae)}const k=s(0,0);a.tube([0,k-.6,0],[0,k+.28,0],2.3,2.15,16,$(F.stone,.6),G(F.stone,F.stoneAlgae,.4)),a.tube([0,k+.28,0],[0,k+.5,0],1.7,1.62,16,G(F.stone,F.stoneAlgae,.35),F.stone),i=new Z(0,k+2.1,0)}else if(n==="vents"){c=17;const h=6;for(let d=0;d<h;d++){const f=d/h*X+o.range(-.4,.4),g=d===0?.4:o.range(2,7.2),w=Math.cos(f)*g,k=Math.sin(f)*g;let z=s(w,k);const v=d===0?o.range(6.2,7.4):o.range(2.6,5.4),y=d===0?6:4,T=d===0?1.15:o.range(.6,.95);let x=w,b=k,A=z-.8;for(let S=0;S<y;S++){const C=S/y,D=(S+1)/y,L=T*(1-.66*C)*(1+.35*Math.sin(C*Math.PI)),E=T*(1-.66*D)*(1+.35*Math.sin(D*Math.PI)),I=(v+.8)/y,V=o.sym()*.34*(.3+D),W=o.sym()*.34*(.3+D),_=x+V,K=b+W,B=S===y-1?z+v:A+I,U=G(G(F.basalt,F.ochre,.15+.3*C),F.pale,Math.pow(C,2.2)*.5),O=G(G(F.basalt,F.ochre,.15+.3*D),F.pale,Math.pow(D,2.2)*.5);a.tube([x,A,b],[_,B,K],L,E,8,U,O),x=_,b=K,A=B}const P=T*.34*1.6;a.tube([x,A-.35,b],[x,A+.12,b],P*1.25,P*1.05,8,G(F.pale,F.ochre,.35),F.pale),a.tube([x,A+.14,b],[x,A-.55,b],P*.82,P*.45,8,[.02,.02,.02],[.02,.02,.02],0,0,[2.8,.85,.14],[.25,.05,.01]),l.push(new Z(x,A+.1,b));const M=4+o.int(5);for(let S=0;S<M;S++){const C=o.range(0,X),D=T*o.range(.9,1.9),L=w+Math.cos(C)*D,E=k+Math.sin(C)*D,I=s(L,E)-.1,V=o.range(.55,1.15),W=o.range(-.14,.14);a.tube([L,I,E],[L+W,I+V,E+o.sym()*.12],.04,.034,4,It(196,188,168),It(226,214,190)),a.tube([L+W,I+V,E+o.sym()*.03],[L+W*1.1,I+V+.16,E+o.sym()*.03],.05,.035,4,It(206,42,44),It(236,72,60),0,0,[.4,.05,.03],[.55,.06,.04])}}s(0,0);for(let d=0;d<7;d++){const f=o.range(0,X),g=o.range(2.5,9),w=Math.cos(f)*g,k=Math.sin(f)*g;rs(a,o,w,s(w,k)+.2,k,o.range(.35,.9),o.range(.25,.6),o.range(.35,.9),F.basalt,F.ochre,o.range(0,9))}const u=l[0];i=new Z(u.x+1.9,s(u.x+1.9,u.z)+1.7,u.z+.6)}else if(n==="whalefall"){c=14;for(let g=0;g<11;g++){const w=g/10,k=-5.2+w*11,z=Math.sin(w*Math.PI*1.15-.4)*1.15,v=s(k,z),y=.62-.3*w+.1*Math.sin(w*Math.PI),T=G(F.boneDark,F.bone,.35+.5*w+.15*Math.sin(g*2.3));a.blob([k,v+y*.62,z],[y*.72,y*.86,y*1.02],1,x=>$(T,.72+.36*Math.max(0,x.y)),void 0,0),a.tube([k,v+y*1.2,z],[k-.22,v+y*1.2+.6+y*.5,z+o.sym()*.1],.11,.045,5,T,F.bone)}const h=8;for(let g=0;g<h;g++){const w=g/(h-1),k=-3.9+w*7.8,z=Math.sin((k+5.2)/11*Math.PI*1.15-.4)*1.15,v=s(k,z),y=2.1+1.25*Math.sin(w*Math.PI)+o.range(-.15,.15);Qs(a,o,[k,v+.5,z],1,y,1.75+o.range(0,.35)),Qs(a,o,[k,v+.5,z],-1,y*o.range(.88,1.04),1.75+o.range(0,.35))}const u=-7,d=Math.sin((-7+5.2)/11*Math.PI*1.15-.4)*1.15,f=s(u,d);a.blob([u,f+.85,d],[1.75,.75,.72],2,g=>$(G(F.boneDark,F.bone,.55+.3*g.y),.82+.25*Math.sin(g.x*5)),void 0,0,g=>1+.1*Math.sin(g.x*3.3+g.z*2.7));for(const g of[-1,1])a.tube([u-1.3,f+.45,d+g*.5],[u+2.2,f+.28,d+g*.62],.16,.09,6,F.bone,G(F.bone,F.boneDark,.4));for(let g=0;g<3;g++){const w=-3+g*3.2+o.sym(),k=o.sym()*2.5;a.blob([w,s(w,k)+.06,k],[o.range(1.2,2.2),.12,o.range(1,1.8)],1,z=>$(It(212,206,186),.45+.25*z.y),void 0,0)}for(let g=0;g<5;g++){const w=o.range(0,X),k=o.range(3.5,8.5),z=Math.cos(w)*k,v=Math.sin(w)*k,y=o.range(0,X),T=o.range(.6,1.3);a.tube([z,s(z,v)+.14,v],[z+Math.cos(y)*T,s(z+Math.cos(y)*T,v+Math.sin(y)*T)+.16,v+Math.sin(y)*T],.1,.04,5,F.boneDark,F.bone)}i=new Z(.3,s(.3,2.3)+1.25,2.3)}else{c=13,rs(a,o,-2.05,s(-2.05,-.1)+1.4,-.1,1.75,2.25,1.6,It(96,102,114),It(142,150,166),1.7),rs(a,o,2.2,s(2.2,.2)+1.28,.2,1.65,2,1.5,It(88,94,106),It(132,140,156),4.1);const h=s(0,.4);a.blob([0,h+.15,.55],[1.45,.55,1.15],1,f=>$(It(108,112,122),.6+.3*Math.max(0,f.y)),void 0,0);const u=[.16,.8,1.16],d=[1.45,.66,.13];for(let f=0;f<22;f++){const g=o.range(0,X),w=o.range(.2,1),k=[Math.cos(g)*(1-w*.5),w+.18,Math.sin(g)*(1-w*.5)+.45],z=Math.cos(g)*o.range(.05,.85),v=h+.3+o.range(0,.9),y=.65+Math.sin(g)*o.range(.05,.55),T=f%5===0;Js(a,[z,v,y],k,o.range(.75,2.35),o.range(.08,.2),T?It(255,196,110):F.crystal,T?d:u)}for(let f=0;f<10;f++){const g=o.range(0,X),w=o.range(2.4,4.6),k=Math.cos(g)*w,z=Math.sin(g)*w;Js(a,[k,s(k,z)-.1,z],[o.sym()*.6,1,o.sym()*.6],o.range(.45,1.05),o.range(.07,.13),F.crystal,[.09,.46,.68])}i=new Z(0,h+1.85,1.05)}const p=ma(a,e);r.add(p);let m=null;return i&&(m=new At(fs,ms),m.position.copy(i),r.add(m)),{group:r,relic:m,relicLocal:i,emitters:l,radius:c}}function It(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}const so=[[1,1,1],[1.07,1,.93],[.93,1,1.08]],oo={anthias:{rx:3.4,ry:.7,rz:2.8,speed:.3,bank:.05},sardines:{rx:5,ry:.9,rz:4,speed:.27,bank:.08},tang:{rx:3.6,ry:.6,rz:3,speed:.24,bank:.05},parrotfish:{rx:3,ry:.5,rz:2.6,speed:.22,bank:.1},barracuda:{rx:5.4,ry:.8,rz:4.2,speed:.33,bank:.07}},ga={manta:{rx:[10,15],ry:1.4,rz:[7,11],speed:.25,bank:.3,radius:15},shark:{rx:[11,17],ry:2,rz:[8,13],speed:.36,bank:.22,radius:14},turtle:{rx:[3.5,6],ry:.6,rz:[3,5.5],speed:.2,bank:.14,radius:11},jelly:{rx:[1.2,2.6],ry:1.1,rz:[1.2,2.6],speed:.22,bank:0,radius:6.5},grouper:{rx:[1.6,3],ry:.25,rz:[1.2,2.4],speed:.16,bank:.05,radius:7}};class wa{scene=new po;shared;seed;life;kit;terrainMat;kitMat;cells=new Map;landmarks=new Map;heroes=[];collected=new Set;landmarkMat;chunkRadius=3;density=1;constructor(t,e,s,o=1){this.shared=t,this.seed=e,this.chunkRadius=s,this.density=o,this.kit=Jn(e),this.life=new da(t),this.terrainMat=rn(t),this.kitMat=Us(t,1),this.landmarkMat=Us(t,0),this.buildHeroes()}buildHeroes(){const t=(e,s,o,a,r,i,l,c,p,m,h,u)=>{const d=this.createEntity(e,this.seed+s.length*131,h,s,o,a,r,i,l,c,p,m,u,!0);d&&this.heroes.push(d)};t("manta","hero:manta",[-4,-4.9,20],8,1,6,.24,-1,1.15,1,0,.3),t("whale","hero:whale",[30,-8.5,92],30,1.1,20,.06,1,2.6,1,0,.06),t("turtle","hero:turtle",[7,-7.2,17],4.4,.6,5.4,.2,1,.4,1,0,.14),t("anthias","hero:anthias",[-3.5,-7.4,11],3,.6,2.5,.3,1,.5,1,0,.05),t("sardines","hero:sardines",[5.5,-5.4,30],4.6,.8,3.8,.26,-1,1.9,1,0,.08),t("tang","hero:tang",[9.5,-6.6,22],3.4,.5,2.8,.24,1,4,1,0,.05),t("parrotfish","hero:parrotfish",[2.2,-7.3,15],2.8,.4,2.4,.22,-1,2.2,1,0,.1),t("sardines","hero:sardines2",[-8,-6.6,23],4,.9,3.4,.31,1,.3,1.15,0,.08),t("anthias","hero:anthias2",[-.8,-7,16],2.4,.5,2,.35,-1,2.4,1.05,0,.05),t("barracuda","hero:barracuda",[11.5,-8.2,35],6,.8,4.6,.3,-1,.9,1,0,.07),t("grouper","hero:grouper",[6.2,-8.3,13.5],2.2,.25,1.8,.16,1,.7,1,0,.05),t("turtle","hero:turtle2",[-9,-7.4,26],5,.6,4.2,.17,-1,2,1,0,.14),t("shark","hero:shark",[24,-14,58],14,2.2,9,.34,1,1.2,1.05,0,.22),this.updateEntities(0)}createEntity(t,e,s,o,a,r,i,l,c,p,m,h,u,d){let f,g=!1;t==="sardines"||t==="anthias"||t==="tang"||t==="parrotfish"||t==="barracuda"?(f=this.life.makeSchool(t,e),g=!0):t==="jelly"?f=this.life.makeJelly(s):f=this.life.makeSingle(t),f.rotation.order="YXZ",h!==1&&f.scale.setScalar(h),f.frustumCulled=!0;const w=d&&t==="manta"?15:d&&t==="whale"?26:Ie.get(t)?.radius??8,k={kind:t,speciesId:t,id:o,mesh:f,anchor:new Z(a[0],a[1],a[2]),rx:r,ry:i,rz:l,speed:c,dir:p,phase:m,bank:u,radius:w,ownGeo:g,hero:d};return this.scene.add(f),k}setStreaming(t,e,s){const o=e!==this.density;this.chunkRadius=t,this.density=e;const a=Math.floor(s.x/Bt),r=Math.floor(s.z/Bt);for(const[i,l]of this.cells){const c=Math.max(Math.abs(l.cx-a),Math.abs(l.cz-r));(o||c>t)&&this.dropCell(i)}}update(t,e,s=2,o=!1){const a=this.chunkRadius,r=Math.floor(t.x/Bt),i=Math.floor(t.z/Bt);for(const[d,f]of this.cells)Math.max(Math.abs(f.cx-r),Math.abs(f.cz-i))>a+1&&this.dropCell(d);const l=[];for(let d=-a;d<=a;d++)for(let f=-a;f<=a;f++){const g=r+f,w=i+d;this.cells.has(eo(g,w))||l.push([g,w,f*f+d*d])}l.sort((d,f)=>d[2]-f[2]);const c=o?l.length:Math.min(s,l.length);for(let d=0;d<c;d++)this.buildCell(l[d][0],l[d][1]);const p=new Map;for(const d of Ee){const f=Xe(d,this.seed);Math.hypot(f.x-t.x,f.z-t.z)<620&&p.set(f.key,f)}const m=Math.floor(t.x/se),h=Math.floor(t.z/se);for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){const g=ps(m+d,h+f,this.seed);g&&Math.hypot(g.x-t.x,g.z-t.z)<580&&p.set(g.key,g)}for(const[d,f]of this.landmarks){const g=Math.hypot(f.site.x-t.x,f.site.z-t.z);!p.has(d)&&g>720&&this.dropLandmark(d)}let u=0;for(const[d,f]of p)if(!this.landmarks.has(d)){if(!o&&u>=1)break;this.buildLandmarkSite(f),u++}this.updateEntities(e)}updateEntities(t){const e=s=>{const o=s.mesh,a=s.phase+t*s.speed*s.dir;if(s.kind==="jelly"){o.position.set(s.anchor.x+Math.cos(a)*s.rx,s.anchor.y+Math.sin(t*.35+s.phase)*s.ry,s.anchor.z+Math.sin(a)*s.rz),o.rotation.y=t*.06+s.phase;return}const r=Math.cos(a),i=Math.sin(a);o.position.set(s.anchor.x+r*s.rx,s.anchor.y+Math.sin(t*.42+s.phase*1.3)*s.ry,s.anchor.z+i*s.rz);const l=-i*s.rx*s.dir,c=r*s.rz*s.dir;o.rotation.y=Math.atan2(l,c),o.rotation.x=Math.sin(t*.3+s.phase)*.06,o.rotation.z=Math.sin(a*2+s.phase)*s.bank*s.dir};for(const s of this.heroes)e(s);for(const s of this.cells.values())for(const o of s.entities)e(o);for(const s of this.cells.values()){const o=s.relic;o&&(o.mesh.position.y=o.baseY+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}for(const s of this.landmarks.values()){const o=s.relic;o&&s.build.relic&&s.build.relicLocal&&(o.mesh.position.y=s.build.relicLocal.y+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}}buildCell(t,e){const s=eo(t,e);if(this.cells.has(s))return;const o=t*Bt+Bt/2,a=e*Bt+Bt/2,r=Math.hypot(o,a)<330?1.45:1,i=Cs(t,e,this.seed,this.density*r),l=Kn(t,e,this.seed),c=new At(l,this.terrainMat);c.matrixAutoUpdate=!1,c.updateMatrix(),this.scene.add(c);let p=null;if(i.items.length>0){const u=i.items.map(f=>{const g=this.kit.ids[f.kind],w=g[f.variant%g.length],k=f.kind==="rock"||f.kind==="rockDark";return{tpl:w,x:f.x,y:f.y,z:f.z,yaw:f.yaw,scale:f.scale,tint:so[f.tint]??so[0],swayMul:k?0:1}}),d=xo(this.kit.templates,u);p=new At(d,this.kitMat),p.matrixAutoUpdate=!1,p.updateMatrix(),this.scene.add(p)}const m=[];i.life.forEach((u,d)=>{const f=t*73856093^e*19349663^d*83492791^this.seed;let g,w,k,z,v;if(u.kind in oo){const x=oo[u.kind];g=x.rx,w=x.ry,k=x.rz,z=x.speed,v=x.bank}else{const x=ga[u.kind];g=x.rx[0]+(x.rx[1]-x.rx[0])*((f>>>8)%100)/100,k=x.rz[0]+(x.rz[1]-x.rz[0])*((f>>>16)%100)/100,w=x.ry,z=x.speed,v=x.bank}const y=f&1?-1:1,T=this.createEntity(u.kind,f,u.variant,`cell:${s}:${d}`,[u.x,u.y,u.z],g,w,k,z,y,u.phase,u.scale,v,!1);T&&m.push(T)});let h=null;if(i.relic){const u=new At(fs,ms.clone());u.position.set(i.relic.x,i.relic.y,i.relic.z);const d=`relic:cell:${s}`;u.visible=!this.collected.has(d),this.scene.add(u),h={mesh:u,baseY:i.relic.y,x:i.relic.x,y:i.relic.y,z:i.relic.z,id:d,phase:t*1.3+e*2.1}}this.cells.set(s,{cx:t,cz:e,key:s,plan:i,terrain:c,scatter:p,entities:m,relic:h})}dropCell(t){const e=this.cells.get(t);if(e){this.scene.remove(e.terrain),e.terrain.geometry.dispose(),e.scatter&&(this.scene.remove(e.scatter),e.scatter.geometry.dispose());for(const s of e.entities)this.scene.remove(s.mesh),s.ownGeo&&s.mesh.geometry.dispose();e.relic&&(this.scene.remove(e.relic.mesh),e.relic.mesh.material.dispose()),this.cells.delete(t)}}buildLandmarkSite(t){if(this.landmarks.has(t.key))return;const e=(r,i)=>at(t.x+r,t.z+i,this.seed)-t.y,s=va(t.kind,t.seed,this.landmarkMat,e);s.group.position.set(t.x,t.y,t.z),this.scene.add(s.group);let o=null;if(s.relic&&s.relicLocal){const r=`relic:${t.key}`;s.relic.material=ms.clone(),s.relic.visible=!this.collected.has(r),o={mesh:s.relic,baseY:s.relicLocal.y,id:r,phase:t.seed%6.28}}const a=ks.get(t.kind);this.landmarks.set(t.key,{site:t,build:s,relic:o,radius:a?.radius??20})}dropLandmark(t){const e=this.landmarks.get(t);e&&(this.scene.remove(e.build.group),e.build.group.traverse(s=>{if(s.isMesh){const o=s;o.geometry!==fs&&o.geometry.dispose()}}),this.landmarks.delete(t))}ensureLandmark(t){this.buildLandmarkSite(t)}discoverablesNear(t,e,s,o=38){const a=[],r=(i,l,c,p,m,h,u)=>{const d=Math.hypot(p-t,m-e,h-s);d<=o+u&&a.push({id:i,speciesId:l,kind:c,x:p,y:m,z:h,radius:u,dist:d})};for(const i of this.heroes)r(i.id,i.speciesId,"species",i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,i.radius);for(const i of this.cells.values()){const l=new Set;for(const c of i.plan.items){if(!c.species||l.has(c.species))continue;l.add(c.species);const p=Ie.get(c.species);p&&r(`sp:${i.key}:${c.species}`,c.species,"species",c.x,c.y+.8,c.z,p.radius)}for(const c of i.entities)r(c.id,c.speciesId,"species",c.mesh.position.x,c.mesh.position.y,c.mesh.position.z,c.radius);i.relic&&!this.collected.has(i.relic.id)&&r(i.relic.id,"relic","relic",i.relic.x,i.relic.mesh.position.y,i.relic.z,3.4)}for(const i of this.landmarks.values()){r(`lm:${i.site.key}`,i.site.kind,"landmark",i.site.x,i.site.y+2.5,i.site.z,i.radius);const l=i.relic;l&&i.build.relic&&i.build.relicLocal&&!this.collected.has(l.id)&&r(l.id,"relic","relic",i.site.x+i.build.relicLocal.x,i.site.y+l.mesh.position.y,i.site.z+i.build.relicLocal.z,3.2)}return a.sort((i,l)=>i.dist-l.dist),a}collectRelic(t){this.collected.add(t);for(const e of this.cells.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1);for(const e of this.landmarks.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1)}markCollected(t){for(const e of t)this.collected.add(e)}ventEmitters(){const t=[];for(const e of this.landmarks.values())e.site.kind==="vents"&&e.build.emitters.forEach((s,o)=>{t.push({x:e.site.x+s.x,y:e.site.y+s.y,z:e.site.z+s.z,strength:o===0?1.4:1,seed:e.site.seed+o*17})});return t}findLandmark(t,e,s){let o=null,a=1/0;const r=c=>{if(!c||c.kind!==t)return;const p=Math.hypot(c.x-e,c.z-s);p<a&&(a=p,o=c)};for(const c of Ee)r(Xe(c,this.seed));const i=Math.floor(e/se),l=Math.floor(s/se);for(let c=0;c<=6;c++)for(let p=-c;p<=c;p++)for(let m=-c;m<=c;m++)Math.max(Math.abs(m),Math.abs(p))===c&&r(ps(i+m,l+p,this.seed));return o}stats(){let t=this.heroes.length,e=0;for(const s of this.cells.values())t+=s.entities.length,e+=s.plan.items.length;return{cells:this.cells.size,landmarks:this.landmarks.size,entities:t,scatterInstances:e}}}const Ue=70;class ya{surface;surfaceMat;shafts;shaftsMat;plankton;planktonMat;constructor(t,e,s,o=7){this.surfaceMat=gn(t);const a=new fo(1500,1500,1,1);if(a.rotateX(-Math.PI/2),this.surface=new At(a,this.surfaceMat),this.surface.frustumCulled=!1,this.surface.renderOrder=-2,s>0){const h=new Ut(o*53+9),u=new Oo;u.setAttribute("position",new H(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),u.setIndex([0,1,2,0,2,3]);const d=new Float32Array(s*2),f=new Float32Array(s*4);for(let g=0;g<s;g++)d[g*2]=h.range(-Ue,Ue),d[g*2+1]=h.range(-Ue,Ue),f[g*4]=h.range(2.4,5.6),f[g*4+1]=h.range(44,76),f[g*4+2]=h.range(0,1),f[g*4+3]=h.range(-.22,.22);u.setAttribute("aBase",new _s(d,2)),u.setAttribute("aParams",new _s(f,4)),u.instanceCount=s,this.shaftsMat=bn(t),this.shafts=new At(u,this.shaftsMat),this.shafts.frustumCulled=!1,this.shafts.renderOrder=3}else this.shafts=null,this.shaftsMat=null;this.planktonMat=kn(t);const r=new Xt,i=new Ut(o*191+3),l=new Float32Array(e*3),c=new Float32Array(e*3),p=new Float32Array(e),m=new Float32Array(e);for(let h=0;h<e;h++){l[h*3]=i.range(-23,23),l[h*3+1]=i.range(-23,23),l[h*3+2]=i.range(-23,23);const u=i.next()<.24;if(m[h]=u?1:0,p[h]=u?i.range(.016,.04):i.range(.012,.05),u){const d=i.next()<.25;c[h*3]=d?.42:.1,c[h*3+1]=.62,c[h*3+2]=d?.9:.78}else{const d=i.range(.55,.95);c[h*3]=.72*d,c[h*3+1]=.88*d,c[h*3+2]=1*d}}r.setAttribute("position",new H(l,3)),r.setAttribute("aColor",new H(c,3)),r.setAttribute("aSize",new H(p,1)),r.setAttribute("aKind",new H(m,1)),r.boundingSphere=new vo(new Z,1e9),this.plankton=new go(r,this.planktonMat),this.plankton.frustumCulled=!1,this.plankton.renderOrder=4}addTo(t){t.add(this.surface),this.shafts&&t.add(this.shafts),t.add(this.plankton)}update(t,e,s,o){if(this.surface.position.set(t.position.x,0,t.position.z),this.surface.updateMatrix(),this.shaftsMat){const a=Math.exp(-Math.max(0,e)*.042);this.shaftsMat.uniforms.uShaftAlpha.value=.8*a*(o?.6:1),this.shafts&&(this.shafts.visible=a>.02)}this.planktonMat.uniforms.uDiveOn.value=s}}class ba{points;max;pos;col;size;alpha;kind;vx;vy;vz;life;maxLife;grow;seed;cursor=0;rng=new Ut(90210);geo;attrPos;attrCol;attrSize;attrAlpha;active=0;constructor(t,e=520){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.kind=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.vz=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.seed=new Float32Array(e),this.geo=new Xt,this.attrPos=new H(this.pos,3),this.attrCol=new H(this.col,3),this.attrSize=new H(this.size,1),this.attrAlpha=new H(this.alpha,1),this.attrPos.setUsage(We),this.attrCol.setUsage(We),this.attrSize.setUsage(We),this.attrAlpha.setUsage(We),this.geo.setAttribute("position",this.attrPos),this.geo.setAttribute("aColor",this.attrCol),this.geo.setAttribute("aSize",this.attrSize),this.geo.setAttribute("aAlpha",this.attrAlpha),this.geo.setAttribute("aKind",new H(this.kind,1)),this.geo.boundingSphere=new vo(new Z,1e9);const s=Sn(t);this.points=new go(this.geo,s),this.points.frustumCulled=!1,this.points.renderOrder=7}spawn(t,e,s,o,a,r,i,l,c,p,m,h,u=1,d=0){const f=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[f*3]=e,this.pos[f*3+1]=s,this.pos[f*3+2]=o,this.col[f*3]=p,this.col[f*3+1]=m,this.col[f*3+2]=h,this.size[f]=l,this.alpha[f]=u,this.kind[f]=t,this.vx[f]=a,this.vy[f]=r,this.vz[f]=i,this.life[f]=c,this.maxLife[f]=c,this.grow[f]=d,this.seed[f]=this.rng.next()*100,this.active=Math.min(this.max,this.active+1)}bubble(t,e,s,o=0,a=.8,r=0,i=.2,l=5){this.spawn(0,t,e,s,o+this.rng.sym()*.15,a+this.rng.range(-.1,.25),r+this.rng.sym()*.15,i,l,.55,.82,.95,.85,.04)}bubbleBurst(t,e,s,o,a=0,r=.6,i=0,l=.7){for(let c=0;c<o;c++)this.bubble(t+this.rng.sym()*.15,e+this.rng.sym()*.12,s+this.rng.sym()*.15,a+this.rng.sym()*l,r+this.rng.range(0,.6),i+this.rng.sym()*l,this.rng.range(.1,.3),this.rng.range(2.5,5))}sparks(t,e,s,o,a=[1.4,.85,.3]){for(let r=0;r<o;r++){const[i,l,c]=this.rng.unit(),p=this.rng.range(.6,2.4);this.spawn(2,t,e,s,i*p,l*p+.5,c*p,this.rng.range(.14,.34),this.rng.range(.9,2),a[0],a[1],a[2],.95,-.04)}}smokeAcc=new Map;feedVents(t,e,s,o,a,r){for(const i of t){if(Math.hypot(i.x-e,i.y-s,i.z-o)>85)continue;let c=this.smokeAcc.get(i.seed)??0;for(c+=a*13*i.strength;c>=1;){c-=1;const p=this.rng.sym()*.22,m=this.rng.sym()*.22,h=this.rng.next()<.35,u=this.rng.range(4.5,8),d=h?.21:.05,f=h?.12:.062,g=h?.075:.082;this.spawn(1,i.x+p,i.y+.1,i.z+m,this.rng.sym()*.12+Math.sin(r*.4+i.seed)*.1,this.rng.range(1.1,2.1),this.rng.sym()*.12+Math.cos(r*.33+i.seed)*.1,this.rng.range(.62,1.12),u,d,f,g,h?.55:.46,.28),this.rng.next()<.12&&this.spawn(2,i.x+p,i.y+.2,i.z+m,this.rng.sym()*.3,this.rng.range(1,2.2),this.rng.sym()*.3,.12,1.6,2.2,.75,.2,.9,0)}this.smokeAcc.set(i.seed,c)}}update(t){if(this.active===0)return;let e=!1;for(let s=0;s<this.max;s++){if(this.life[s]<=0){this.alpha[s]!==0&&(this.alpha[s]=0);continue}e=!0,this.life[s]-=t;const o=this.kind[s],a=1-Math.max(0,this.life[s])/this.maxLife[s],r=this.seed[s];if(o===0){const i=Math.sin(this.life[s]*5.2+r)*.34;this.vx[s]*=1-1.6*t,this.vz[s]*=1-1.6*t,this.vy[s]+=(1.15-this.vy[s])*Math.min(1,t*2.2),this.pos[s*3]+=(this.vx[s]+i*.35)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(this.life[s]*4.1+r)*.2)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*12)*Math.min(1,(1-a)*6)*.8,this.pos[s*3+1]>-.05&&(this.life[s]=0)}else o===1?(this.vy[s]+=(.35- -this.vy[s])*0,this.vy[s]*=1-.22*t,this.pos[s*3]+=(this.vx[s]+Math.sin(a*5+r)*.16)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(a*4+r)*.16)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*7)*Math.pow(Math.max(0,1-a),1.3)*.55):(this.vx[s]*=1-2.2*t,this.vy[s]=this.vy[s]*(1-2*t)+.15*t,this.vz[s]*=1-2.2*t,this.pos[s*3]+=this.vx[s]*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=this.vz[s]*t,this.alpha[s]=Math.pow(Math.max(0,1-a),1.6));this.life[s]<=0&&(this.alpha[s]=0)}e||(this.active=0),this.attrPos.needsUpdate=!0,this.attrCol.needsUpdate=!0,this.attrSize.needsUpdate=!0,this.attrAlpha.needsUpdate=!0}}function Et(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}class xa{group=new kt;legL=new kt;legR=new kt;kneeL=new kt;kneeR=new kt;finL=new kt;finR=new kt;armL=new kt;armR=new kt;foreL=new kt;foreR=new kt;torso=new kt;head=new kt;handLight=new Uo;kitMat;lensMat;computerMat;lightPos=new Z;lightDir=new Z(0,0,1);disposables=[];constructor(t){this.group.rotation.order="YXZ";const e=(P,M={})=>({color:P,...M}),s={wetsuit:e(Et(25,34,47),{rimColor:[.2,.42,.58],rimStrength:.18,specStrength:.14,specPower:32}),suitPanel:e(Et(16,70,88),{rimColor:[.2,.5,.58],rimStrength:.22,specStrength:.26,specPower:36}),bcd:e(Et(44,50,58),{rimColor:[.24,.42,.52],rimStrength:.24,specStrength:.3,specPower:30}),bcdTrim:e(Et(150,108,44),{rimColor:[.4,.34,.2],rimStrength:.2,specStrength:.3,specPower:30}),skin:e(Et(192,138,102),{rimColor:[.4,.3,.22],rimStrength:.14,specStrength:.18,specPower:22}),tank:e(Et(86,94,98),{rimColor:[.3,.42,.5],rimStrength:.16,specStrength:.5,specPower:46}),metal:e(Et(164,172,180),{rimColor:[.5,.58,.66],rimStrength:.35,specStrength:.75,specPower:64}),rubber:e(Et(16,18,22),{rimColor:[.18,.28,.36],rimStrength:.26,specStrength:.26,specPower:30}),glass:e(Et(26,86,104),{rimColor:[.45,.9,1],rimStrength:.85,specStrength:1,specPower:90}),fins:e(Et(16,58,86),{rimColor:[.2,.5,.68],rimStrength:.07,specStrength:.03,specPower:90}),finsTip:e(Et(34,104,132),{rimColor:[.26,.56,.72],rimStrength:.06,specStrength:.03,specPower:90})};this.lensMat=Ys(t,{color:[.015,.022,.03],emissive:[0,0,0],rimStrength:.7}),this.computerMat=Ys(t,{color:[.01,.02,.03],emissive:[.12,1.1,1.5],rimStrength:.1}),this.kitMat=Rn(t),this.disposables.push(this.kitMat,this.lensMat,this.computerMat);const o=(P,M,S,C=0,D=0,L=0)=>{const E=!S.isMaterial,I=new At(M,E?this.kitMat:S);return E&&(I.userData.look=S),I.position.set(C,D,L),P.add(I),this.disposables.push(M),I},a=(P,M,S,C,D,L,E,I=1,V=1)=>{const W=o(P,new ts(M,S,6,14),C,D,L,E);return W.rotation.x=Math.PI/2,W.scale.set(I,1,V),W};this.group.add(this.torso),a(this.torso,.165,.34,s.wetsuit,0,0,.14,1.15,.86),a(this.torso,.178,.2,s.bcd,0,.012,.22,1.18,.95);for(const P of[-1,1])o(this.torso,new Pt(.035,.11,.24),s.suitPanel,P*.2,0,.2);for(const P of[-1,1]){o(this.torso,new Vt(.084,14,10),s.bcd,P*.19,.02,.355).scale.set(1,.8,1.06);const S=o(this.torso,new Pt(.052,.024,.3),s.rubber,P*.105,.168,.2);S.rotation.x=.06}o(this.torso,new Pt(.3,.035,.045),s.bcdTrim,0,-.158,.3),o(this.torso,new Pt(.05,.045,.055),s.metal,.04,-.17,.3),o(this.torso,new Gt(.13,.018,6,16,Math.PI*.95),s.rubber,-.16,-.06,.26).rotation.set(Math.PI/2,.25,.5);const i=o(this.torso,new Dt(.024,.024,.05,10),s.metal,-.17,-.165,.36);i.rotation.x=Math.PI/2,a(this.torso,.152,.14,s.wetsuit,0,-.005,-.16,1.14,.88),o(this.torso,new Gt(.17,.028,8,22),s.rubber,0,-.004,-.13).scale.set(1.12,.88,1),o(this.torso,new Pt(.062,.042,.06),s.metal,0,-.155,-.13);for(const P of[-1,1]){const M=o(this.torso,new ts(.036,.07,4,10),s.bcd,P*.185,-.02,-.13);M.rotation.x=Math.PI/2}o(this.torso,new Pt(.31,.026,.32),s.bcd,0,.162,.19);for(const P of[-1,1]){a(this.torso,.058,.56,s.tank,P*.074,.226,.14,1,1);for(const L of[.05,.3])o(this.torso,new Gt(.062,.01,6,16),s.metal,P*.074,.226,L).scale.set(1,1,1.4);const M=o(this.torso,new Dt(.0595,.0595,.026,14),s.rubber,P*.074,.226,-.02);M.rotation.x=Math.PI/2;const S=o(this.torso,new Dt(.022,.026,.07,10),s.metal,P*.074,.226,.498);S.rotation.x=Math.PI/2;const C=o(this.torso,new Dt(.029,.029,.018,12),s.metal,P*.074,.226,.538);C.rotation.x=Math.PI/2;const D=o(this.torso,new Dt(.013,.013,.022,8),s.rubber,P*.074,.226,.54);D.rotation.x=Math.PI/2}const c=o(this.torso,new Dt(.018,.018,.105,10),s.metal,0,.226,.5);c.rotation.z=Math.PI/2;const p=o(this.torso,new Dt(.032,.028,.082,12),s.metal,0,.276,.5);p.rotation.x=Math.PI/2,o(this.torso,new Dt(.042,.042,.03,14),s.rubber,0,.279,.496),o(this.torso,new Gt(.16,.017,6,20,Math.PI*.95),s.rubber,.12,.16,.51).rotation.set(Math.PI/2,.5,Math.PI*.42),this.head.position.set(0,.03,.575),this.torso.add(this.head),a(this.head,.056,.05,s.wetsuit,0,-.005,-.06,1.1,.95),o(this.head,new Vt(.118,20,16),s.wetsuit,0,.005,0).scale.set(.94,.98,1.08),o(this.head,new Vt(.07,14,12),s.skin,0,-.04,.06).scale.set(1,.82,.9),o(this.head,new Gt(.082,.018,8,24),s.rubber,0,.012,.1).scale.set(1.16,.84,1.15),o(this.head,new Vt(.092,20,14),s.glass,0,.012,.088).scale.set(1.1,.78,.62);const g=o(this.head,new Pt(.13,.024,.03),s.rubber,0,.085,.085);g.rotation.x=-.25,o(this.head,new Gt(.121,.015,6,20),s.rubber,0,.012,-.012).scale.set(.97,.95,1.2);const k=o(this.head,new Dt(.032,.027,.07,12),s.metal,.015,-.062,.112);k.rotation.x=Math.PI/2;const z=o(this.head,new Dt(.024,.03,.04,10),s.rubber,.015,-.062,.155);z.rotation.x=Math.PI/2,o(this.head,new Gt(.085,.014,6,14,Math.PI*.8),s.rubber,.075,-.03,.02).rotation.set(.9,.5,.9);const y=(P,M,S)=>{M.position.set(P*.21,.012,.365),this.torso.add(M),o(M,new Vt(.07,14,10),s.bcd,0,.004,0).scale.set(1.04,.88,1.05),a(M,.048,.19,s.wetsuit,0,0,.13,1,1);const D=o(M,new Pt(.022,.05,.13),s.suitPanel,P*.04,0,.13);D.rotation.z=P*.2,o(M,new Vt(.05,12,10),s.wetsuit,0,0,.26),M.add(S),S.position.set(0,0,.26),a(S,.042,.19,s.wetsuit,0,0,.115,1,1),o(S,new Gt(.045,.013,6,14),s.suitPanel,0,0,.215).scale.set(1.05,1.05,1.6),o(S,new Vt(.05,14,10),s.rubber,0,0,.275).scale.set(.92,.72,1.25),o(S,new ts(.017,.036,4,8),s.rubber,P*-.04,-.012,.262).rotation.set(.5,0,P*.9)};y(1,this.armR,this.foreR),y(-1,this.armL,this.foreL);const T=o(this.foreR,new Dt(.032,.028,.15,14),s.metal,0,-.022,.4);T.rotation.x=Math.PI/2,o(this.foreR,new Gt(.034,.01,6,14),s.rubber,0,-.022,.36).scale.set(1,1,1.8);const b=o(this.foreR,new Dt(.05,.036,.06,14),s.rubber,0,-.022,.49);b.rotation.x=Math.PI/2,o(this.foreR,new qo(.044,18),this.lensMat,0,-.022,.522),this.foreR.add(this.handLight),this.handLight.position.set(0,-.022,.54),o(this.foreL,new Pt(.072,.036,.05),this.computerMat,0,.048,.19),o(this.foreL,new Pt(.082,.018,.03),s.rubber,0,.045,.19);const A=(P,M,S,C)=>{M.position.set(P*.095,-.03,-.2),this.torso.add(M),a(M,.074,.24,s.wetsuit,0,0,-.165,1.06,1);const D=o(M,new Pt(.03,.13,.2),s.suitPanel,P*.06,.005,-.16);D.rotation.z=P*.25,M.add(S),S.position.set(0,0,-.33),o(S,new Vt(.07,12,10),s.suitPanel,0,.015,0).scale.set(.92,.78,1.08),a(S,.056,.22,s.wetsuit,0,0,-.15,1.02,.95),o(S,new Vt(.052,12,10),s.rubber,0,-.005,-.285),S.add(C),C.position.set(0,0,-.285),a(C,.055,.12,s.rubber,0,-.004,-.04,1.02,.86),o(C,new Gt(.05,.012,6,12,Math.PI),s.metal,0,-.01,.02).rotation.set(Math.PI/2,0,Math.PI*.5),o(C,Ma(),s.fins,0,0,-.09),o(C,new Pt(.1,.012,.035),s.finsTip,0,-.012,-.69)};A(1,this.legR,this.kneeR,this.finR),A(-1,this.legL,this.kneeL,this.finL),this.bakeRig(),this.armR.rotation.set(.26,.08,0),this.foreR.rotation.set(-.08,0,0),this.armL.rotation.set(.5,-.32,0),this.foreL.rotation.set(-.4,0,0)}bakeRig(){const t=[this.torso,this.head,this.armL,this.armR,this.foreL,this.foreR,this.legL,this.legR,this.kneeL,this.kneeR,this.finL,this.finR];for(const e of t){const s=e.children.filter(m=>m.isMesh&&!!m.userData.look);if(s.length===0)continue;const o=[],a=[],r=[],i=[],l=[];for(const m of s){m.updateMatrix();const h=m.userData.look,u=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();u.applyMatrix4(m.matrix);const d=u.getAttribute("position"),f=u.getAttribute("normal"),g=h.rimColor??[.25,.5,.65],w=h.rimStrength??.22,k=h.specPower??36,z=h.specStrength??.35;for(let y=0;y<d.count;y++)o.push(d.getX(y),d.getY(y),d.getZ(y)),a.push(f.getX(y),f.getY(y),f.getZ(y)),r.push(h.color[0],h.color[1],h.color[2]),i.push(g[0],g[1],g[2]),l.push(w,k,z,0);u.dispose(),e.remove(m);const v=this.disposables.indexOf(m.geometry);v>=0&&this.disposables.splice(v,1),m.geometry.dispose()}const c=new Xt;c.setAttribute("position",new pe(o,3)),c.setAttribute("normal",new pe(a,3)),c.setAttribute("aColor",new pe(r,3)),c.setAttribute("aRimCol",new pe(i,3)),c.setAttribute("aProps",new pe(l,4)),c.computeBoundingSphere();const p=new At(c,this.kitMat);p.frustumCulled=!1,e.add(p),this.disposables.push(c)}}animate(t,e,s,o){const a=s,r=Math.sin(e),i=Math.sin(e+Math.PI);this.legR.rotation.x=r*.4*a-.04,this.legL.rotation.x=i*.4*a-.04,this.kneeR.rotation.x=(.1+.3*Math.max(0,Math.sin(e-.9)))*a+.05,this.kneeL.rotation.x=(.1+.3*Math.max(0,Math.sin(e+Math.PI-.9)))*a+.05,this.finR.rotation.x=Math.sin(e-1.7)*.32*a,this.finL.rotation.x=Math.sin(e+Math.PI-1.7)*.32*a,this.torso.rotation.z=Math.sin(e*.5)*.035*a,this.torso.rotation.x=Math.sin(t*.8)*.012+o*.03,this.head.rotation.x=-.06+Math.sin(t*.5)*.03,this.armR.rotation.x=.26+Math.sin(t*.9)*.022-o*.06,this.armL.rotation.x=.5+Math.sin(t*.8+1.2)*.028-o*.05,this.armL.rotation.y=-.32+Math.sin(t*.6)*.04;const l=.85+.15*Math.sin(t*2.2);this.computerMat.uniforms.uEmissive.value.setRGB(.12*l,1.1*l,1.5*l)}sync(t,e,s,o,a){this.group.position.copy(t),this.group.rotation.set(-s,e,o),this.group.updateMatrixWorld(!0),this.handLight.getWorldPosition(this.lightPos),this.lightDir.set(0,-.075,1).normalize().applyQuaternion(this.group.quaternion);const r=.03+a*5.2;this.lensMat.uniforms.uEmissive.value.setRGB(r*1,r*.78,r*.48)}dispose(){for(const t of this.disposables)t.dispose()}}function Ma(){const e=[-1,-.5,0,.5,1],s=[],o=[];for(let r=0;r<=6;r++){const i=r/6,l=-i*.62,c=.062+.052*Math.pow(i,.75),p=.03*Math.sin(i*Math.PI)-.018*i;for(let m=0;m<5;m++){const h=m===1||m===3?-.012:m===2?.008:.011;s.push(e[m]*c,p+h,l)}}for(let r=0;r<6;r++){const i=r*5,l=i+5;for(let c=0;c<4;c++){const p=i+c,m=i+c+1,h=l+c,u=l+c+1;o.push(p,m,h,m,u,h)}}const a=new Xt;return a.setAttribute("position",new pe(s,3)),a.setIndex(o),a.computeVertexNormals(),a}class ka{camera;pos=new Z;look=new Z;roll=0;fov=58;lastYaw=0;yawRate=0;trauma=0;constructor(t){this.camera=new Yo(58,t,.08,420)}addTrauma(t){this.trauma=q(this.trauma+t,0,1)}snap(t,e,s,o){const a=$e(e,s);this.pos.copy(t).addScaledVector(a,-4.1),this.pos.y+=1.02,this.pos.y=Math.min(-.6,Math.max(at(this.pos.x,this.pos.z,o)+.72,this.pos.y)),this.look.copy(t).addScaledVector(a,2.4),this.look.y+=.25,this.roll=0,this.fov=58,this.lastYaw=e,this.apply(0)}update(t,e,s,o,a,r){const i=$e(a.yaw,a.pitch),l=4.1+.8*q(a.boost,0,1),c=Ta.copy(s).addScaledVector(i,-l);c.y+=1.02+.16*q(a.boost,0,1);const p=5.2;this.pos.x=ft(this.pos.x,c.x,p,t),this.pos.y=ft(this.pos.y,c.y,p,t),this.pos.z=ft(this.pos.z,c.z,p,t);const m=at(this.pos.x,this.pos.z,r)+.72;this.pos.y<m&&(this.pos.y=ft(this.pos.y,m,14,t)),this.pos.y>-.55&&(this.pos.y=-.55);const h=Aa.copy(s).addScaledVector(i,2.4);h.y+=.36,h.x+=o.x*.045,h.z+=o.z*.045,h.y=Math.max(h.y,at(h.x,h.z,r)+.55);const u=7.5;this.look.x=ft(this.look.x,h.x,u,t),this.look.y=ft(this.look.y,h.y,u,t),this.look.z=ft(this.look.z,h.z,u,t);let d=a.yaw-this.lastYaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;this.lastYaw=a.yaw,this.yawRate=ft(this.yawRate,t>0?d/t:0,6,t);const f=a.reducedMotion?0:q(-a.strafe*.055-this.yawRate*.028,-.09,.09);this.roll=ft(this.roll,f,4.5,t);const g=58+15*q(a.speedNorm*.95,0,1)*.65+9*q(a.boost,0,1);this.fov=ft(this.fov,g,4,t),this.trauma=Math.max(0,this.trauma-t*1.9),this.apply(e)}apply(t){this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.roll!==0&&this.camera.rotateZ(this.roll);const e=this.trauma*this.trauma;if(e>2e-4){const s=t*34;this.camera.rotateX(Math.sin(s*1.13+1.7)*e*.045),this.camera.rotateY(Math.sin(s*.91+.4)*e*.04),this.camera.rotateZ(Math.sin(s*1.31+2.9)*e*.05)}Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const Ta=new Z,Aa=new Z;function $e(n,t){const e=Math.cos(t);return new Z(Math.sin(n)*e,Math.sin(t),Math.cos(n)*e)}class Sa{keys=new Set;lookDX=0;lookDY=0;scanQueued=!1;logQueued=!1;pauseQueued=!1;enabled=!0;locked=!1;touchMode=!1;touchMoveX=0;touchMoveZ=0;touchVertical=0;touchBoost=!1;dragging=!1;lastPX=0;lastPY=0;lookPointer=null;movePointer=null;stickOriginX=0;stickOriginY=0;stickEl=null;stickKnob=null;canvas;cb;detach=[];constructor(t,e){this.canvas=t,this.cb=e,this.touchMode=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.innerWidth<1200,this.bind()}setStickElements(t,e){this.stickEl=t,this.stickKnob=e}on(t,e,s,o){t.addEventListener(e,s,o),this.detach.push(()=>t.removeEventListener(e,s,o))}bind(){const t=o=>{const a=o.target;return!!a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable)};this.on(window,"keydown",o=>{if(t(o))return;const a=o.code;["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a)&&(this.enabled||a==="Space"||a==="Tab")&&o.preventDefault(),!o.repeat&&(this.cb.onFirstGesture?.(),this.keys.add(a),a==="KeyE"&&(this.scanQueued=!0),(a==="KeyL"||a==="Tab")&&(this.logQueued=!0),(a==="Escape"||a==="KeyP")&&(this.pauseQueued=!0),this.cb.onKey?.(a))}),this.on(window,"keyup",o=>{this.keys.delete(o.code)}),this.on(window,"blur",()=>{this.keys.clear(),this.touchBoost=!1,this.touchMoveX=0,this.touchMoveZ=0,this.touchVertical=0}),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"&&(this.cb.onFirstGesture?.(),!!this.enabled)){if(!this.locked&&this.canvas.requestPointerLock){const r=this.canvas.requestPointerLock();r&&typeof r.catch=="function"&&r.catch(()=>{})}this.dragging=!0,this.lastPX=a.clientX,this.lastPY=a.clientY}}),this.on(window,"pointerup",o=>{o.pointerType!=="touch"&&(this.dragging=!1)}),this.on(window,"mousemove",o=>{const a=o;this.enabled&&(this.locked?(this.lookDX+=a.movementX,this.lookDY+=a.movementY):this.dragging&&(this.lookDX+=a.clientX-this.lastPX,this.lookDY+=a.clientY-this.lastPY,this.lastPX=a.clientX,this.lastPY=a.clientY))});const e=()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)};document.addEventListener("pointerlockchange",e),this.detach.push(()=>document.removeEventListener("pointerlockchange",e)),this.on(this.canvas,"contextmenu",o=>o.preventDefault()),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"||(this.cb.onFirstGesture?.(),this.touchMode=!0,!this.enabled))return;if(a.clientX<window.innerWidth*.42&&a.clientY>window.innerHeight*.4&&this.stickEl){this.movePointer=a.pointerId;const i=this.stickEl.getBoundingClientRect();this.stickOriginX=i.left+i.width/2,this.stickOriginY=i.top+i.height/2,this.updateStick(a.clientX,a.clientY,i.width*.42)}else(this.lookPointer===null||this.lookPointer===a.pointerId)&&this.lookPointer===null&&(this.lookPointer=a.pointerId,this.lastPX=a.clientX,this.lastPY=a.clientY)}),this.on(window,"pointermove",o=>{const a=o;if(a.pointerType==="touch"){if(a.pointerId===this.movePointer&&this.stickEl){const r=this.stickEl.getBoundingClientRect();this.updateStick(a.clientX,a.clientY,r.width*.42)}else if(a.pointerId===this.lookPointer){if(!this.enabled)return;this.lookDX+=(a.clientX-this.lastPX)*1.35,this.lookDY+=(a.clientY-this.lastPY)*1.35,this.lastPX=a.clientX,this.lastPY=a.clientY}}});const s=o=>{const a=o;a.pointerType==="touch"&&(a.pointerId===this.movePointer&&(this.movePointer=null,this.touchMoveX=0,this.touchMoveZ=0,this.stickKnob&&(this.stickKnob.style.transform="translate(-50%, -50%)")),a.pointerId===this.lookPointer&&(this.lookPointer=null))};this.on(window,"pointerup",s),this.on(window,"pointercancel",s)}updateStick(t,e,s){let o=(t-this.stickOriginX)/s,a=(e-this.stickOriginY)/s;const r=Math.hypot(o,a);r>1&&(o/=r,a/=r);const i=.14,l=c=>Math.abs(c)<i?0:(c-Math.sign(c)*i)/(1-i);this.touchMoveX=l(o),this.touchMoveZ=l(-a),this.stickKnob&&(this.stickKnob.style.transform=`translate(calc(-50% + ${o*s}px), calc(-50% + ${a*s}px))`)}pressTouch(t,e){this.cb.onFirstGesture?.(),t==="scan"&&e&&(this.scanQueued=!0),t==="log"&&e&&(this.logQueued=!0),t==="pause"&&e&&(this.pauseQueued=!0),t==="boost"&&(this.touchBoost=e)}setEnabled(t){this.enabled=t,t||(this.lookDX=0,this.lookDY=0)}requestLock(){if(!this.locked&&this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}exitLock(){this.locked&&document.exitPointerLock&&document.exitPointerLock()}frame(t){const e=this.keys;let s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),o=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),a=(e.has("Space")?1:0)-(e.has("KeyC")||e.has("ControlLeft")?1:0),r=e.has("ShiftLeft")||e.has("ShiftRight"),i=this.lookDX,l=this.lookDY,c=this.scanQueued,p=this.logQueued,m=this.pauseQueued;this.lookDX=0,this.lookDY=0,this.scanQueued=!1,this.logQueued=!1,this.pauseQueued=!1,s+=this.touchMoveX,o+=this.touchMoveZ,a+=this.touchVertical,r=r||this.touchBoost;const h=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[];for(const d of h){if(!d||!d.connected)continue;const f=w=>Math.abs(d.axes[w]??0)>.16?d.axes[w]:0;i+=f(0)*620*t,l+=f(1)*420*t,s+=f(2),o+=-f(3);const g=w=>!!d.buttons[w]?.pressed;g(7)&&(r=!0),g(0)&&(a+=1),g(1)&&(a-=1),g(2)&&(c=!0),g(3)&&(p=!0),g(9)&&(m=!0);break}s=q(s,-1,1),o=q(o,-1,1),a=q(a,-1,1);const u=Math.abs(s)+Math.abs(o)+Math.abs(a)+Math.abs(i)+Math.abs(l)>.001||r||c||p||m;return{moveX:this.enabled?s:0,moveZ:this.enabled?o:0,vertical:this.enabled?a:0,boost:r&&this.enabled,lookX:this.enabled?i:0,lookY:this.enabled?l:0,scan:c&&this.enabled,log:p&&this.enabled,pause:m,anyInput:u,pointerLocked:this.locked}}dispose(){for(const t of this.detach)t();this.detach=[]}}const cs=[[110,164.81,261.63,329.63,392],[87.31,130.81,220,329.63,349.23],[130.81,196,261.63,392,440],[98,146.83,246.94,329.63,369.99]];class za{ctx=null;master=null;sfx=null;pad=null;revIn=null;noiseBuf=null;padOsc=[];bodyGain=null;rumbleGain=null;subGain=null;shimmerGain=null;whaleTimer=20;chordTimer=0;chordIndex=0;lastKick=0;started=!1;muted=!1;paused=!1;ensure(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e;try{e=new t}catch{return}this.ctx=e,this.started=!0;const s=e.createGain();s.gain.value=this.muted?0:.85;const o=e.createDynamicsCompressor();o.threshold.value=-16,o.knee.value=18,o.ratio.value=5,o.attack.value=.01,o.release.value=.3,s.connect(o),o.connect(e.destination),this.master=s;const a=e.createConvolver();a.buffer=this.makeImpulse(e,2.6,2.6);const r=e.createGain();r.gain.value=.5,a.connect(r),r.connect(s);const i=e.createGain();i.gain.value=.55,i.connect(a),this.revIn=i;const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),c=l.getChannelData(0);let p=0;for(let b=0;b<c.length;b++){const A=Math.random()*2-1;p=(p+.02*A)/1.02,c[b]=p*3.2}this.noiseBuf=l;const m=e.createGain();m.gain.value=.9,m.connect(s);const h=(b,A,P,M)=>{const S=e.createBufferSource();S.buffer=l,S.loop=!0;const C=e.createBiquadFilter();C.type=b,C.frequency.value=A,C.Q.value=P;const D=e.createGain();return D.gain.value=M,S.connect(C),C.connect(D),D.connect(m),S.start(e.currentTime+Math.random()*.5),D};this.rumbleGain=h("lowpass",150,.6,.5),this.bodyGain=h("bandpass",420,.55,.32),this.shimmerGain=h("highpass",2600,.5,.03);const u=e.createOscillator();u.frequency.value=.08;const d=e.createGain();d.gain.value=.1,u.connect(d),d.connect(this.bodyGain.gain),u.start();const f=e.createOscillator();f.type="sine",f.frequency.value=46;const g=e.createOscillator();g.type="sine",g.frequency.value=69.3;const w=e.createGain();w.gain.value=0,f.connect(w);const k=e.createGain();k.gain.value=.25,g.connect(k),k.connect(w),w.connect(m),f.start(),g.start(),this.subGain=w;const z=e.createGain();z.gain.value=.05;const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=640,v.Q.value=.4,z.connect(v),v.connect(s),v.connect(i);const y=e.createOscillator();y.frequency.value=.06;const T=e.createGain();T.gain.value=.018,y.connect(T),T.connect(z.gain),y.start(),this.pad=z;for(let b=0;b<5;b++){const A=e.createOscillator();A.type=b<2?"sine":"triangle",A.frequency.value=cs[0][b],A.detune.value=(b-2)*4;const P=e.createGain();P.gain.value=b<2?.5:.3,A.connect(P),P.connect(z),A.start(),this.padOsc.push(A)}const x=e.createGain();x.gain.value=.9,x.connect(s),x.connect(i),this.sfx=x,this.whaleTimer=14+Math.random()*10}makeImpulse(t,e,s){const o=Math.floor(t.sampleRate*e),a=t.createBuffer(2,o,t.sampleRate);for(let r=0;r<2;r++){const i=a.getChannelData(r);for(let l=0;l<o;l++){const c=l/o;i[l]=(Math.random()*2-1)*Math.pow(1-c,s)*(1-.5*c)}}return a}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.paused?.4:.85,this.ctx.currentTime,.08)}setPaused(t){this.paused=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:t?.42:.85,this.ctx.currentTime,.12)}update(t,e,s,o){const a=this.ctx;if(!a||!this.started)return;const r=a.currentTime,i=Math.max(0,e);if(this.bodyGain&&this.bodyGain.gain.setTargetAtTime(.34*(1-.55*Math.min(1,i/160)),r,.6),this.shimmerGain&&this.shimmerGain.gain.setTargetAtTime(.034*Math.exp(-i*.028),r,.6),this.subGain&&this.subGain.gain.setTargetAtTime(.02+.22*Math.min(1,Math.max(0,(i-30)/160)),r,.8),this.rumbleGain&&this.rumbleGain.gain.setTargetAtTime(.42+.3*Math.min(1,i/240)+.1*s,r,.5),this.pad&&this.pad.gain.setTargetAtTime(.045+.02*Math.min(1,i/120),r,1),this.chordTimer+=t,this.chordTimer>15){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%cs.length;const l=cs[this.chordIndex];this.padOsc.forEach((c,p)=>c.frequency.setTargetAtTime(l[p],r+.1,1.6))}o&&(this.whaleTimer-=t,this.whaleTimer<=0&&(this.whaleTimer=24+Math.random()*24,this.whaleCall()))}kick(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuf)return;const s=e.currentTime;if(s-this.lastKick<.16)return;this.lastKick=s;const o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(230,s),a.frequency.exponentialRampToValueAtTime(110,s+.25),a.Q.value=1.1;const r=e.createGain(),i=.16*t;r.gain.setValueAtTime(1e-4,s),r.gain.exponentialRampToValueAtTime(i,s+.03),r.gain.exponentialRampToValueAtTime(1e-4,s+.32),o.connect(a),a.connect(r),r.connect(this.sfx),o.start(s,Math.random()*2),o.stop(s+.4);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(64,s),l.frequency.exponentialRampToValueAtTime(38,s+.22);const c=e.createGain();c.gain.setValueAtTime(i*.9,s),c.gain.exponentialRampToValueAtTime(1e-4,s+.26),l.connect(c),c.connect(this.sfx),l.start(s),l.stop(s+.3)}bubbles(t=3){const e=this.ctx;if(!(!e||!this.sfx))for(let s=0;s<t;s++){const o=e.currentTime+s*(.045+Math.random()*.07),a=e.createOscillator();a.type="sine";const r=460+Math.random()*520;a.frequency.setValueAtTime(r,o),a.frequency.exponentialRampToValueAtTime(r*2.1,o+.07);const i=e.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(.035,o+.012),i.gain.exponentialRampToValueAtTime(1e-4,o+.1),a.connect(i),i.connect(this.sfx),a.start(o),a.stop(o+.14)}}boost(){const t=this.ctx;if(!t||!this.sfx||!this.noiseBuf)return;const e=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(220,e),o.frequency.exponentialRampToValueAtTime(1500,e+.35),o.frequency.exponentialRampToValueAtTime(240,e+1),o.Q.value=1.2;const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.32,e+.12),a.gain.exponentialRampToValueAtTime(1e-4,e+1.1),s.connect(o),o.connect(a),a.connect(this.sfx),s.start(e,Math.random()*2),s.stop(e+1.2);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(88,e),r.frequency.exponentialRampToValueAtTime(42,e+.7);const i=t.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.8),r.connect(i),i.connect(this.sfx),r.start(e),r.stop(e+.9)}ping(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(o,a,r,i,l)=>{const c=t.createOscillator();c.type="sine",c.frequency.setValueAtTime(r,o),c.frequency.exponentialRampToValueAtTime(i,o+l*.8);const p=t.createOscillator();p.type="sine",p.frequency.setValueAtTime(r*2.01,o),p.frequency.exponentialRampToValueAtTime(i*2.01,o+l*.8);const m=t.createGain();m.gain.setValueAtTime(1e-4,o),m.gain.exponentialRampToValueAtTime(a,o+.015),m.gain.exponentialRampToValueAtTime(1e-4,o+l);const h=t.createGain();h.gain.value=.28,c.connect(m),p.connect(h),h.connect(m),m.connect(this.sfx),this.revIn&&m.connect(this.revIn),c.start(o),p.start(o),c.stop(o+l+.05),p.stop(o+l+.05)};s(e,.2,1180,880,1.2),s(e+.34,.075,1180*.985,880,1)}discover(t){const e=this.ctx;if(!e||!this.sfx)return;const s=e.currentTime;({species:[659.25,987.77,1318.51],landmark:[293.66,440,587.33,739.99],relic:[440,659.25,880,1108.73]})[t].forEach((r,i)=>{const l=s+i*(t==="landmark"?.14:.085);for(let c=0;c<2;c++){const p=e.createOscillator();p.type=c===0?"sine":"triangle",p.frequency.setValueAtTime(r*(c===0?1:2.005),l);const m=e.createGain(),h=(c===0?.16:.045)*(t==="relic"?1.15:1);m.gain.setValueAtTime(1e-4,l),m.gain.exponentialRampToValueAtTime(h,l+.02),m.gain.exponentialRampToValueAtTime(1e-4,l+1.4+i*.15),p.connect(m),m.connect(this.sfx),this.revIn&&m.connect(this.revIn),p.start(l),p.stop(l+1.8+i*.15)}})}ui(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=t.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,e),s.frequency.exponentialRampToValueAtTime(520,e+.06);const o=t.createGain();o.gain.setValueAtTime(.05,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.08),s.connect(o),o.connect(this.sfx),s.start(e),s.stop(e+.1)}whaleCall(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(a,r,i,l,c)=>{const p=t.createOscillator();p.type="sine",p.frequency.setValueAtTime(r,a),p.frequency.exponentialRampToValueAtTime(i,a+l*.55),p.frequency.exponentialRampToValueAtTime(r*1.12,a+l);const m=t.createOscillator();m.frequency.value=4.6+Math.random();const h=t.createGain();h.gain.value=3.2,m.connect(h),h.connect(p.frequency);const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=520,u.Q.value=2.5;const d=t.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(c,a+.55),d.gain.setValueAtTime(c,a+l*.55),d.gain.exponentialRampToValueAtTime(1e-4,a+l),p.connect(u),u.connect(d),d.connect(this.sfx),this.revIn&&d.connect(this.revIn),p.start(a),m.start(a),p.stop(a+l+.1),m.stop(a+l+.1)},o=150+Math.random()*70;s(e,o,o*1.42,2.6,.075),s(e+2.9,o*1.32,o*.86,2.2,.055)}}const de=5,no=1.85,Pe=new Z(0,-6.4,-2.6),Ke=.06,vs=-.055;class Ca{constructor(t,e,s){this.save=t,this.world=e,this.events=s,this.pos.y=Math.max(at(this.pos.x,this.pos.z,e.seed)+2.5,-6.4),this.scanCooldown=0}pos=Pe.clone();vel=new Z;yaw=Ke;pitch=vs;diveYaw=Ke;divePitch=vs;roll=0;boost=0;justBoosted=!1;speedNorm=0;kickPhase=0;kickAmp=.25;lightPower=0;depth=6.4;scanTime=0;scanCooldown=0;scanOrigin=new Z;scanMarkerTargets=[];distance=0;bubbleTimer=0;discoverTimer=0;saveTimer=0;lastBoostHeld=!1;kickTick=0;prevYaw=Ke;yawRate=0;nearby=[];time=0;teleport(t,e,s,o,a){this.pos.set(t,e,s),this.vel.set(0,0,0),this.yaw=o,this.pitch=a,this.diveYaw=o,this.divePitch=a,this.roll=0,this.prevYaw=o,this.boost=0,this.updateLightAndDepth()}updateLightAndDepth(){this.depth=Math.max(0,-this.pos.y),this.lightPower=yt(14,44,this.depth)}update(t,e,s,o){this.time=e,this.updateLightAndDepth(),this.yaw+=s.lookX*.0022,this.pitch-=s.lookY*.0019,this.pitch=q(this.pitch,-1.12,1.12);const a=$e(this.yaw,this.pitch),r=new Z(Math.cos(this.yaw),0,-Math.sin(this.yaw)),i=s.boost,l=i&&!this.lastBoostHeld;this.lastBoostHeld=i,this.boost=ft(this.boost,i?1:0,i?5.5:2,t);let c=s.moveZ;i&&c<.05&&(c=1);const p=de*(1+(no-1)*this.boost),m=a.x*c*p+r.x*s.moveX*p*.68,h=a.y*c*p+s.vertical*p*.62,u=a.z*c*p+r.z*s.moveX*p*.68,d=Math.abs(c)+Math.abs(s.moveX)+Math.abs(s.vertical)>.01,f=d?3.2:1.15;this.vel.x=ft(this.vel.x,m,f,t),this.vel.y=ft(this.vel.y,h,d?3.4:1.6,t),this.vel.z=ft(this.vel.z,u,f,t),this.justBoosted=l,l&&(this.vel.addScaledVector(a,1.7),this.events.onBoost()),this.pos.addScaledVector(this.vel,t);const g=at(this.pos.x,this.pos.z,this.world.seed)+.85;this.pos.y<g&&(this.pos.y=g,this.vel.y<0&&(this.vel.y=0)),this.pos.y>-.55&&(this.pos.y=-.55,this.vel.y>0&&(this.vel.y=0));const w=this.vel.length()*t;this.distance+=w,this.distance>this.save.bestDistance&&(this.save.bestDistance=this.distance),this.depth>this.save.deepest&&(this.save.deepest=this.depth),this.diveYaw,this.diveYaw=Jo(this.diveYaw,this.yaw,7.5,t),this.divePitch=ft(this.divePitch,this.pitch,7.5,t);let k=this.yaw-this.prevYaw;k>Math.PI&&(k-=Math.PI*2),k<-Math.PI&&(k+=Math.PI*2),this.prevYaw=this.yaw;const z=t>0?q(k/t,-3.5,3.5):0;this.yawRate=ft(this.yawRate,z,6,t);const v=o?0:q(-s.moveX*.3-this.yawRate*.055,-.58,.58);this.roll=ft(this.roll,v,4.5,t);const y=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.6;this.speedNorm=q(y/(de*no),0,1);const T=4.4+5.4*q(y/de,0,2);this.kickPhase+=t*T,this.kickAmp=ft(this.kickAmp,.2+.8*q(y/de,0,1.6),3.2,t);const x=Math.floor(this.kickPhase/Math.PI);if(x!==this.kickTick&&(this.kickTick=x,this.events.onKick(.32+.68*q(y/de,0,1.4)),y>.8)){const b=x%2===0?1:-1,A=this.pos.x-a.x*1.5+r.x*b*.12,P=this.pos.y+.15,M=this.pos.z-a.z*1.5+r.z*b*.12;this.events.onBubble(A,P,M,-a.x*.35,.5,-a.z*.35,.11+Math.random()*.07)}if(this.bubbleTimer-=t,this.bubbleTimer<=0){this.bubbleTimer=.42-.2*q(y/de,0,1.4);const b=this.pos.x+a.x*.62+r.x*.08,A=this.pos.y+.26,P=this.pos.z+a.z*.62+r.z*.08;this.events.onBubble(b,A,P,this.vel.x*.12,.55,this.vel.z*.12,.12+Math.random()*.12),Math.random()<.35&&this.events.onBubble(b+.07,A+.03,P,this.vel.x*.1+.1,.6,this.vel.z*.1,.08+Math.random()*.08)}this.scanCooldown=Math.max(0,this.scanCooldown-t),this.scanTime>0?(this.scanTime=Math.max(0,this.scanTime-t),this.refreshScanMarkers()):this.scanMarkerTargets.length>0&&(this.scanMarkerTargets=[]),s.scan&&this.scanCooldown<=0&&(this.scanCooldown=3.6,this.scanTime=2.8,this.scanOrigin.copy(this.pos),this.events.onScan(this.scanOrigin.clone()),this.checkDiscoveries(!0),this.refreshScanMarkers()),this.discoverTimer-=t,this.discoverTimer<=0&&(this.discoverTimer=.22,this.checkDiscoveries(!1)),this.scanTime>0&&this.refreshScanMarkers(),this.saveTimer+=t,this.saveTimer>3.5&&(this.saveTimer=0,this.events.onAutosave())}isLogged(t){return t.kind==="relic"?this.save.relics.includes(t.id):this.save.catalog.includes(t.speciesId)}checkDiscoveries(t){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,t?40:36);this.nearby=e;for(const s of e){const o=t?Math.max(s.radius*1.8,s.radius+11):s.radius;if(s.dist>o)continue;if(s.kind==="relic"){if(this.save.relics.includes(s.id))continue;this.save.relics.push(s.id),this.world.collectRelic(s.id);const r=this.save.relics.length;this.events.onNotice("relic","Amber Relic recovered",`${r} relic${r===1?"":"s"} in your Field Log`),this.events.onDiscover("relic",s.x,s.y,s.z),this.events.onAutosave();continue}if(this.save.catalog.includes(s.speciesId))continue;const a=Xo(s.speciesId);if(a){if(this.save.catalog.push(s.speciesId),s.kind==="species"){const r=Ie.get(s.speciesId);this.events.onNotice("species",`New species · ${a.name}`,r?r.latin:"")}else this.events.onNotice("landmark",`Landmark documented · ${a.name}`,"Added to your Field Log");this.events.onDiscover(s.kind,s.x,s.y,s.z),this.events.onAutosave()}}}refreshScanMarkers(){const t=[];for(const e of this.nearby)if(!this.isLogged(e)&&!(e.dist>44)){if(e.kind==="relic")t.push({id:e.id,name:"Amber Relic",kind:"relic",x:e.x,y:e.y,z:e.z,dist:e.dist});else if(e.kind==="landmark"){const s=ks.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"landmark",x:e.x,y:e.y,z:e.z,dist:e.dist})}else{const s=Ie.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"species",x:e.x,y:e.y,z:e.z,dist:e.dist})}if(t.length>=5)break}this.scanMarkerTargets=t}forceDiscoverAll(t=5){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,120);let s=0;for(const o of e)if(!this.isLogged(o)&&(o.kind==="relic"?(this.save.relics.push(o.id),this.world.collectRelic(o.id),this.events.onDiscover("relic",o.x,o.y,o.z),s++):(this.save.catalog.push(o.speciesId),this.events.onDiscover(o.kind,o.x,o.y,o.z),s++),s>=t))break;this.events.onAutosave()}speed(){return this.vel.length()}get headingDeg(){return(this.yaw*180/Math.PI%360+360)%360}get nearbyCount(){return this.nearby.length}get timeNow(){return this.time}}const Mo="hadal.save.v1",Pa=["show","balanced","light"];function ge(){return{v:1,seed:ke,deepest:0,bestDistance:0,dives:0,catalog:[],relics:[],quality:"auto",muted:!1,visitedAt:0}}const Da=n=>n==="auto"||n==="show"||n==="balanced"||n==="light";function Ra(n){const t=ge();if(!n||typeof n!="object")return t;const e=n,s=(a,r,i,l)=>typeof a=="number"&&Number.isFinite(a)?Math.min(l,Math.max(i,a)):r,o=(a,r)=>Array.isArray(a)?Array.from(new Set(a.filter(i=>typeof i=="string"&&i.length<=80))).slice(0,r):[];return{v:1,seed:Math.floor(s(e.seed,t.seed,1,2**31-1)),deepest:s(e.deepest,0,0,2e3),bestDistance:s(e.bestDistance,0,0,1e9),dives:Math.floor(s(e.dives,0,0,1e7)),catalog:o(e.catalog,64),relics:o(e.relics,256),quality:Da(e.quality)?e.quality:"auto",muted:typeof e.muted=="boolean"?e.muted:!1,visitedAt:s(e.visitedAt,0,0,4e12)}}function La(n){if(!n)return ge();try{const t=n.getItem(Mo);return t?Ra(JSON.parse(t)):ge()}catch{return ge()}}function ko(n,t){if(!n)return!1;try{return n.setItem(Mo,JSON.stringify(t)),!0}catch{return!1}}const Tt=new URLSearchParams(location.search),To=Tt.get("shot"),Ia=Tt.get("bench")==="1",Ea=Tt.get("hud")==="1",Ba=Tt.has("t")&&Number.isFinite(Number(Tt.get("t")))?Number(Tt.get("t")):null,lt=To?"shot":Ia?"bench":"play";let Ao=!1;function _t(n,t){const e=Tt.get(n);if(e===null||e==="")return t;const s=Number(e);return Number.isFinite(s)?s:t}function Na(){try{const n="__hadal_probe__";return localStorage.setItem(n,"1"),localStorage.removeItem(n),localStorage}catch{return null}}const Ps=Na(),et=lt==="play"?La(Ps):ge();if(Tt.has("seed")){const n=_t("seed",et.seed);et.seed=lt==="play"?q(Math.floor(n),1,2**31-1):Math.floor(n)||1337}const ot=et.seed,ls=Tt.get("tier");ls&&Pa.includes(ls)&&(et.quality=ls);function Fa(){if(lt!=="play")return"show";const n=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=window.innerWidth<900;return n||t||(navigator.hardwareConcurrency??8)<=4?"balanced":"show"}let ce=et.quality==="auto"?Fa():et.quality,Rt=wo[ce],we=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change",t=>{we=t.matches});lt==="play"&&(et.dives+=1,et.visitedAt=Date.now());function Ds(n,t,e,s){const o=document.getElementById("fatal");if(!o)return;o.hidden=!1,o.innerHTML="";const a=document.createElement("h2");a.textContent=n;const r=document.createElement("p");if(r.textContent=t,o.append(a,r),e&&s){const i=document.createElement("button");i.type="button",i.textContent=e,i.addEventListener("click",s),o.appendChild(i)}}const qt=document.getElementById("scene");if(!qt)throw Ds("HADAL could not start","The canvas element is missing from the page."),new Error("Missing #scene canvas");let ut;try{ut=new Ko({canvas:qt,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(n){throw Ds("WebGL 2 is not available","HADAL needs WebGL 2 with hardware acceleration. Use a recent Chrome, Edge, Firefox or Safari and turn graphics acceleration on.","Try again",()=>location.reload()),n}ut.toneMapping=Ho;ut.outputColorSpace=jo;ut.autoClear=!0;const ht=on(),ie=new Wn(ut,ht),Q=new wa(ht,ot,Rt.chunkRadius,Rt.scatter);Q.markCollected(et.relics);const oe=new ba(ht,640);Q.scene.add(oe.points);const le=new xa(ht);Q.scene.add(le.group);let wt;function So(){wt&&(Q.scene.remove(wt.surface,wt.plankton),wt.shafts&&Q.scene.remove(wt.shafts),wt.surface.geometry.dispose(),wt.plankton.geometry.dispose(),wt.shafts?.geometry.dispose(),wt.surfaceMat.dispose(),wt.planktonMat.dispose(),wt.shaftsMat?.dispose()),wt=new ya(ht,Math.round(Rt.particles),Rt.shafts,ot),wt.addTo(Q.scene)}So();const tt=new ka(window.innerWidth/Math.max(1,window.innerHeight)),zo=new mo({color:new mt(.35,1.5,1.9),wireframe:!0,transparent:!0,opacity:0,blending:xs,depthWrite:!1}),Nt=new At(new Vt(1,28,16),zo);Nt.visible=!1;Nt.frustumCulled=!1;Nt.renderOrder=6;Q.scene.add(Nt);const pt=new za;pt.setMuted(et.muted);let Lt=0,St=!1,zt=!1,gs=!1,xe=!1,Ot=1,He=lt==="play"?0:1,hs=!1,Co=0,ws=0,st,vt,N;const dt={x:Pe.x,y:Math.max(at(Pe.x,Pe.z,ot)+2.5,-6.4),z:Pe.z,yaw:Ke,pitch:vs};function Te(){lt==="play"&&(et.visitedAt=Date.now(),ko(Ps,et))}const Ga={onNotice:(n,t,e)=>st.pushNotice(n,t,e),onScan:n=>{pt.ping(),Nt.position.copy(n),tt.addTrauma(.07)},onBubble:(n,t,e,s,o,a,r)=>oe.bubble(n,t,e,s,o,a,r),onKick:n=>pt.kick(n),onBoost:()=>{pt.boost(),pt.bubbles(3),tt.addTrauma(.15);const n=$e(N.yaw,N.pitch);oe.bubbleBurst(N.pos.x+n.x*.5,N.pos.y+.1,N.pos.z+n.z*.5,14,-n.x*.9,.7,-n.z*.9,.7)},onDiscover:(n,t,e,s)=>{pt.discover(n),tt.addTrauma(n==="relic"?.14:.05),oe.sparks(t,e,s,n==="relic"?28:16,n==="landmark"?[.45,1.1,1.35]:[1.4,.85,.3]),st.refreshLog()},onAutosave:()=>Te()};N=new Ca(et,Q,Ga);function Je(){lt!=="play"||St||zt||(St=!0,st.setPaused(!0),vt.setEnabled(!1),vt.exitLock(),st.dismissIntro(),pt.setPaused(!0),pt.ui())}function Me(){lt==="play"&&(zt=!1,St=!1,st.setLogOpen(!1),st.setPaused(!1),document.activeElement?.blur?.(),vt.setEnabled(!0),pt.setPaused(!1),pt.ui(),vt.requestLock())}function Ze(n){lt!=="play"||zt||(gs=n,n||(St=!0,pt.setPaused(!0)),st.setPaused(!1),zt=!0,st.setLogOpen(!0),vt.setEnabled(!1),vt.exitLock(),st.dismissIntro(),pt.ui())}function Qe(){zt&&(zt=!1,st.setLogOpen(!1),document.activeElement?.blur?.(),gs?(gs=!1,st.setPaused(!0),pt.ui()):Me())}function Wa(){const n=ge();n.seed=et.seed,n.quality=et.quality,n.muted=et.muted,n.dives=et.dives,ko(Ps,n),location.reload()}function Po(){lt==="play"&&(N.teleport(dt.x,dt.y,dt.z,dt.yaw,dt.pitch),tt.snap(N.pos,dt.yaw,dt.pitch,ot),Q.update(N.pos,Lt,999,!0),Me())}function Do(n){if(et.quality=n,ce=n,Rt=wo[n],Q.setStreaming(Rt.chunkRadius,Rt.scatter,N.pos),lt==="play"){const t=St&&!zt;Q.update(N.pos,Lt,t?999:4,t)}So(),Ot=1,he(),st.setTier(n),Te(),pt.ui()}function Ro(n){et.muted=n,pt.setMuted(n),st.setMuted(n),Te()}function he(){const n=Math.max(2,window.innerWidth),t=Math.max(2,window.innerHeight),e=Math.min(window.devicePixelRatio||1,Rt.dprCap)*Ot,s=Math.max(2,Math.round(n*e)),o=Math.max(2,Math.round(t*e));ut.setPixelRatio(1),ut.setSize(s,o,!1);const a=ut.capabilities.maxSamples??0,r=Math.min(Rt.msaa,a);ie.setSize(s,o,{levels:Rt.bloomLevels,godrays:Rt.godrays,msaa:r}),tt.setAspect(n/t),ht.uPointScale.value=q(o/1e3,.55,2.6)}window.addEventListener("resize",()=>he());window.addEventListener("orientationchange",()=>he());const Va={onOpenLog:()=>Ze(!1),onCloseLog:()=>Qe(),onPauseButton:()=>{St?Me():Je()},onResume:()=>Me(),onPauseLog:()=>Ze(!0),onSetTier:n=>Do(n),onSetMuted:n=>Ro(n),onReset:()=>Wa(),onReturnToReef:()=>Po(),onTouch:(n,t)=>vt.pressTouch(n,t)};st=new en(et,Va);st.setTier(ce);const _a={onFirstGesture:()=>{lt==="play"&&(pt.ensure(),pt.setMuted(et.muted),st.dismissIntro())},onLockChange:n=>{if(lt==="play"){if(n){hs=!0;return}hs&&!St&&!zt&&xe&&(Co=performance.now()+280,Je()),hs=!1}}};vt=new Sa(qt,_a);vt.setStickElements(document.getElementById("stick"),document.getElementById("stick-knob"));document.body.classList.toggle("has-touch",vt.touchMode);st.setPrompt(vt.touchMode?"Drag to look · left thumb to swim":"Click to dive — sound on");const ao=new Kt(.5,.8),us=new Z,io=new Z,Oa={reef:{shallow:[1.08,1.12,1.08],deep:[1,1.02,1.05],ambient:[1,1,1],lift:[0,0,0],fog:1},kelp:{shallow:[.45,.98,.5],deep:[.66,.95,.66],ambient:[.86,1,.78],lift:[.004,.011,.002],fog:1.32},dropoff:{shallow:[.56,.82,1.22],deep:[.66,.82,1.28],ambient:[.76,.88,1.08],lift:[.001,.003,.009],fog:.92},abyss:{shallow:[.42,.4,1],deep:[.62,.48,1.2],ambient:[.7,.68,1.06],lift:[.004,.003,.013],fog:.84},vents:{shallow:[1.05,.74,.5],deep:[.92,.62,.42],ambient:[1.02,.82,.64],lift:[.018,.007,.002],fog:1.4}},me=[1,0,0,0,0],qe=[1,0,0,0,0];let re=null;function Ua(){let n=0,t=0,e=0,s=0,o=0,a=0,r=0,i=0,l=0,c=0,p=0,m=0,h=0;for(let u=0;u<5;u++){const d=me[u];if(d<=0)continue;const f=Oa[yo[u]];n+=f.shallow[0]*d,t+=f.shallow[1]*d,e+=f.shallow[2]*d,s+=f.deep[0]*d,o+=f.deep[1]*d,a+=f.deep[2]*d,r+=f.ambient[0]*d,i+=f.ambient[1]*d,l+=f.ambient[2]*d,c+=f.lift[0]*d,p+=f.lift[1]*d,m+=f.lift[2]*d,h+=f.fog*d}ht.uBiomeShallow.value.setRGB(n,t,e),ht.uBiomeDeep.value.setRGB(s,o,a),ht.uBiomeAmbient.value.setRGB(r,i,l),ht.uBiomeLift.value.setRGB(c,p,m),ht.uBiomeFog.value=h}function Lo(n,t,e,s,o){const a=jt(t,e,ot),r=yo.indexOf(a);for(let i=0;i<5;i++)qe[i]=i===r?1:0;if(s)for(let i=0;i<5;i++)me[i]=qe[i];else if(n>0){const i=1-Math.exp(-n*1.15);for(let l=0;l<5;l++)me[l]+=(qe[l]-me[l])*i;if(Math.abs(me[r]-1)<.0015)for(let l=0;l<5;l++)me[l]=qe[l]}if(Ua(),a!==re){const i=re===null;re=a,o&&!i&&lt==="play"&&st.pushNotice("landmark",`Entering the ${ye[a].name}`,ye[a].tagline)}return a}function Rs(n){const t=tt.camera;if(Ao){const u=N.pos,d=N.diveYaw,f=Math.sin(d),g=Math.cos(d),w=Math.cos(d),k=-Math.sin(d);t.position.set(u.x+f*1.95-w*.62,u.y+.2,u.z+g*1.95-k*.62),t.up.set(0,1,0),t.lookAt(u.x+f*.5,u.y+.06,u.z+g*.5)}t.updateMatrixWorld();const e=t.position;ht.uCamPos.value.copy(e),ht.uTime.value=n;const s=N.lightPower;ht.uDivePos.value.copy(le.lightPos),ht.uDiveDir.value.copy(le.lightDir),s>.004?ht.uDiveColor.value.setRGB(1*s*17,.76*s*17,.48*s*17):ht.uDiveColor.value.setRGB(0,0,0),t.getWorldDirection(io);const o=ht.uSunDir.value,a=io.dot(o);us.copy(e).addScaledVector(o,600).project(t),ao.set(us.x*.5+.5,us.y*.5+.5);const r=Math.max(0,-e.y),i=yt(14,420,r),l=Math.exp(-r*.05),c=Rt.godrays?.56*l*yt(0,.45,a):0,p=1.04+.34*i,m=.48+.08*i,h=ie.composite.material.uniforms;h.uTime.value=n,h.uTint.value.setRGB(1-.1*i,1-.02*i,1+.1*i),h.uLift.value.setRGB(0,.002+.004*i,.005+.012*i),h.uWobble.value=we?.25:1,h.uCA.value=we?.25:.7,h.uVignette.value=.44,h.uGrain.value=.03,h.uFade.value=He,ie.render(Q.scene,t,{sunUv:ao,godStrength:c,exposure:p,bloom:m,backdrop:!0})}function qa(){return{moveX:0,moveZ:.55,vertical:0,boost:!1,lookX:0,lookY:0,scan:!1,log:!1,pause:!1,anyInput:!0,pointerLocked:!1}}function ro(n,t,e){const s=Lt;e&&N.update(n,s,t,we),le.animate(s,N.kickPhase,N.kickAmp,N.speedNorm),le.sync(N.pos,N.diveYaw,N.divePitch,N.roll,N.lightPower);const o={yaw:N.yaw,pitch:N.pitch,strafe:t.moveX,boost:N.boost,speedNorm:N.speedNorm,reducedMotion:we};if(tt.update(e?n:0,s,N.pos,N.vel,o,ot),Q.update(N.pos,s,e?2:1),Lo(e?n:0,N.pos.x,N.pos.z,!1,e),oe.feedVents(Q.ventEmitters(),tt.camera.position.x,tt.camera.position.y,tt.camera.position.z,n,s),oe.update(n),wt.update(tt.camera,Math.max(0,-tt.camera.position.y),N.lightPower,we),N.scanTime>0){const a=q(1-N.scanTime/2.8,0,1),r=.8+(1-Math.pow(1-a,2.2))*23;Nt.visible=!0,Nt.position.copy(N.scanOrigin),Nt.scale.setScalar(r),zo.opacity=Math.pow(1-a,1.5)*.5,Nt.rotation.y=s*.2}else Nt.visible&&(Nt.visible=!1);if(pt.update(n,N.depth,N.speedNorm,e&&(N.speedNorm>.05||N.scanTime>0)),lt==="play"){document.body.classList.toggle("has-touch",vt.touchMode);const a=Ts(N.depth);st.update({depth:N.depth,heading:N.headingDeg,zoneName:a.name,zoneId:a.id,biomeName:re?ye[re].name:ye.reef.name,camera:tt.camera,scanMarkers:N.scanMarkerTargets,scanActive:N.scanTime>0,scanProgress:q(1-N.scanTime/2.8,0,1),logOpen:zt,paused:St})}Rs(s)}let ys=performance.now(),ds=0,Ye=0,Ce=0;const Io=q(Math.floor(_t("warm",100)),5,300),Ya=q(Math.floor(_t("frames",180)),30,1500);let co=0,Le=[];function Ka(n){if(lt!=="play")return;const t=performance.now();n.log&&(zt?Qe():Ze(St&&st.isPauseOpen())),n.pause&&(t<Co||(zt?Qe():St?Me():Je()))}function bs(n){const t=Math.max(0,(n-ys)/1e3);ys=n;const e=Math.min(t,.05);if(lt==="bench"){if(Lt+=e,ro(e,qa(),!0),co<Io)co++;else if(Le.push(t*1e3),Le.length>=Ya){Ha();return}requestAnimationFrame(bs);return}const s=vt.frame(e);Ka(s);const o=!St&&!zt;if(o?Lt+=e:Lt+=e*.55,He<1&&(He=Math.min(1,He+e/.5)),ro(e,s,o),o&&xe&&(ws++,ws>150&&(ds+=t,Ye++,Ye>=90))){const a=ds/Ye*1e3;ds=0,Ye=0,a>23&&Ot>.6?(Ot=Math.max(.6,Ot-.1),Ce=0,he()):a<11.5&&Ot<1?(Ce++,Ce>=3&&(Ce=0,Ot=Math.min(1,Ot+.07),he())):Ce=0}requestAnimationFrame(bs)}function Ha(){const n=[...Le].sort((l,c)=>l-c),t=l=>n[Math.min(n.length-1,Math.max(0,Math.floor(l*(n.length-1))))],e=Le.reduce((l,c)=>l+c,0)/Math.max(1,Le.length),s=ut.getContext();let o="unknown";try{const l=s.getExtension("WEBGL_debug_renderer_info");l&&(o=String(s.getParameter(l.UNMASKED_RENDERER_WEBGL)))}catch{}const a=l=>Math.round(l*100)/100,r=ut.info.render,i={tier:ce,mode:"auto-swim through origin reef",frames:n.length,warmup:Io,canvas:[qt.width,qt.height],css:[window.innerWidth,window.innerHeight],devicePixelRatio:window.devicePixelRatio,renderScale:Ot,avgMs:a(e),p50Ms:a(t(.5)),p95Ms:a(t(.95)),p99Ms:a(t(.99)),fpsAvg:a(1e3/Math.max(e,.001)),render:{sceneCalls:ie.sceneStats.calls,sceneTriangles:ie.sceneStats.triangles,scenePoints:ie.sceneStats.points,lastPassCalls:r.calls},memory:{geometries:ut.info.memory.geometries,textures:ut.info.memory.textures},world:Q.stats(),gpu:o,userAgent:navigator.userAgent};window.__bench=i,window.__benchDone=!0,console.log("[HADAL bench]",JSON.stringify(i))}function Be(n,t){return at(n,t,ot)}function je(n,t,e,s){let o=0;for(let a=0;a<8;a++){const r=a/8*Math.PI*2;for(const i of[s*.5,s])o=Math.max(o,Math.abs(at(n+Math.cos(r)*i,t+Math.sin(r)*i,ot)-e))}return o}function lo(n,t,e){let s=null,o=1/0;for(let a=-t;a<=t;a++)for(let r=-t;r<=t;r++){const i=ps(r,a,ot);if(!i||i.kind!==n)continue;const l=je(i.x,i.z,i.y,e),c=Math.hypot(i.x,i.z)+l*320;c<o&&(o=c,s=i)}return s}function ho(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t,l=Math.min(-2.2,Math.max(Be(r,i)+2.8,n.y+e)),c=Math.atan2(n.x-r,n.z-i);return{x:r,y:l,z:i,yaw:c,pitch:s,t:o,site:n}}function uo(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t;let l=Be(r,i)+2.6;for(let h=1;h<=6;h++){const u=h/7;l=Math.max(l,Be(r+(n.x-r)*u,i+(n.z-i)*u)+2.1)}const c=Math.max(Math.min(n.y+e,l+e),l),p=Math.atan2(n.x-r,n.z-i),m=q(Math.atan2(n.y+s-c,t),-.9,.9);return{x:r,y:c,z:i,yaw:p,pitch:m,t:o,site:n}}function ja(n){const t=Be;if(n==="diver")return{x:.3,y:Math.max(t(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:Math.PI+.06,pitch:0,t:4.2};if(n==="mobile"||n==="reef")return{x:.3,y:Math.max(t(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:.06,pitch:0,t:4.2};if(n==="surface")return{x:2.6,y:-1.7,z:5,yaw:.3,pitch:.22,t:3.4};if(n==="dropoff"){let e=null,s=-1/0;for(let o=-26;o<=26;o++)for(let a=-26;a<=26;a++){const r=a*24+7,i=o*24-3,l=Math.hypot(r,i);if(l<40||l>650)continue;const c=t(r,i),p=-c;if(p<26||p>80||jt(r,i,ot)!=="dropoff")continue;const m=je(r,i,c,6);if(!(m>2.6))for(let h=0;h<16;h++){const u=h/16*Math.PI*2,d=Math.sin(u),f=Math.cos(u),g=t(r+d*16,i+f*16)-c,w=t(r+d*24,i+f*24)-c,k=t(r+d*34,i+f*34)-c,z=-(g*.3+w*.3+k*.4);if(!(z<4||g>.6))for(const v of[-.72,.72]){const y=u+v,T=Math.sin(y),x=Math.cos(y),b=c+5.2;let A=!0;for(const M of[6,12,19,27]){const S=t(r+T*M,i+x*M);if(S>b-1||S>c+2){A=!1;break}}if(!A||t(r-T*6,i-x*6)>b-.6||t(r-T*12,i-x*12)>c+2.4)continue;const P=Math.min(z,25)*.6-m*2.2-l*.012;P<=s||(s=P,e={x:r,y:b,z:i,yaw:y,pitch:-.1,t:5})}}}if(e)return e}if(n==="kelp"){const e=new Map,s=(r,i)=>{const l=r+","+i;let c=e.get(l);if(!c){const p=Math.hypot(r*64+32,i*64+32)<330?1.45:1;c=Cs(r,i,ot,p).items,e.set(l,c)}return c};let o=null,a=-1/0;for(let r=-12;r<=12;r++)for(let i=-12;i<=12;i++){const l=i*16+3,c=r*16-5,p=Math.hypot(l,c);if(p<40||p>420)continue;const m=t(l,c),h=-m;if(h<17||h>46)continue;const u=je(l,c,m,8);if(u>3.2)continue;let d=0,f=0,g=0,w=0;const k=Math.floor(l/64),z=Math.floor(c/64);for(let T=-1;T<=1;T++)for(let x=-1;x<=1;x++)for(const b of s(k+x,z+T)){const A=b.x-l,P=b.z-c;A*A+P*P>484||(b.kind==="kelp"?(d++,g+=A,w+=P):(b.kind==="seafan"||b.kind==="sponge"||b.kind==="staghorn"||b.kind==="brain"||b.kind==="table")&&f++)}if(d<8)continue;const v=d*2+f-u*3-p*.01;if(v<=a)continue;const y=Math.hypot(g,w)>1?Math.atan2(g,w):Math.atan2(-l,-c);a=v,o={x:l,y:Math.min(-2.2,m+4.4),z:c,yaw:y,pitch:.02,t:6.2}}if(o)return o}if(n==="deep"){let e=null,s=-1/0;for(let o=-640;o<=640;o+=6)for(let a=-640;a<=640;a+=6){const r=Math.hypot(a,o);if(r>640)continue;const i=t(a,o);if(-i<190||jt(a,o,ot)!=="abyss")continue;const c=je(a,o,i,10);if(c>5)continue;const p=i+4.6;for(let m=0;m<48;m++){const h=m/48*Math.PI*2,u=Math.sin(h),d=Math.cos(h);let f=!0;for(const T of[6,12,20,30,42,56,72,90]){const x=t(a+u*T,o+d*T);if(x>p-1.2||T>=20&&x>i+1.2){f=!1;break}}if(!f||t(a-u*6,o-d*6)>p-1||t(a-u*12,o-d*12)>p-.2)continue;const g=i-(t(a+u*42,o+d*42)+t(a+u*64,o+d*64)*1.2+t(a+u*90,o+d*90)*1.4)/3.6;let w=-1/0,k=0,z=!1;for(const T of[-1,1]){let x=-1/0,b=-1/0;for(const A of[16,22,30,40,52,66,82])for(const P of[.25,.7,1.15]){const M=t(a+u*A*P-d*T*A,o+d*A*P+u*T*A)-p;A<=24?b=Math.max(b,M):A<=70&&(x=Math.max(x,M))}b>3&&(z=!0),x>6&&k++,w=Math.max(w,x)}let v=100;for(let T=10;T<=100;T+=10)for(const x of[-.9,-.6,-.3,0,.3,.6,.9])jt(a+(u-d*x)*T,o+(d+u*x)*T,ot)==="vents"&&(v=Math.min(v,T));const y=Math.min(g+6,16)*.6+Math.min(w,45)*.55+(k===2?8:0)-(z?20:0)-c*1.5-r*.008-(v<80?(80-v)*1.5:0);y<=s||(s=y,e={x:a,y:p,z:o,yaw:h,pitch:-.08,t:4.6})}}if(e)return e}if(n==="vent"){const e=lo("vents",9,17);if(e)return uo(e,17,7.5,2.6,6.4)}if(n==="whalefall"){const e=lo("whalefall",9,14);if(e)return uo(e,14,5.2,1.1,4.8)}if(n==="shrine"){const e=Ee.find(o=>o.kind==="shrine"),s=Xe(e,ot);return ho(s,9.5,2.6,.04,4.6)}if(n==="colonnade"){const e=Ee.find(o=>o.kind==="colonnade"),s=Xe(e,ot);return ho(s,12,3,.02,4.2)}return{x:.3,y:Math.max(t(.3,-2.6)+2.5,-6.9),z:-2.6,yaw:.06,pitch:-.055,t:4.2}}async function Xa(n){Ao=n==="diver"||Tt.get("view")==="front";const t=ja(n),e=_t("x",t.x),s=_t("z",t.z),o=Tt.has("y")?_t("y",t.y):Tt.has("x")||Tt.has("z")||Tt.has("alt")?Math.max(Be(e,s)+_t("alt",2.9),-700):t.y,a=_t("yaw",t.yaw),r=_t("pitch",t.pitch),i=Ba??_t("t",t.t),l=Ea||n==="mobile";if(n==="mobile"&&(vt.touchMode=!0,document.body.classList.add("has-touch")),l){document.body.classList.remove("is-loading"),st.showPlaying(),st.setTier(ce);const m=document.getElementById("intro");m&&(m.style.display="none")}else document.body.classList.add("shot-mode");t.site&&Q.ensureLandmark(t.site),N.teleport(e,o,s,a,r),t.site&&Q.ensureLandmark(t.site),Q.update(N.pos,i,999,!0),le.animate(i,2.3+i,.32,.12),le.sync(N.pos,N.yaw,N.pitch,0,N.lightPower),tt.snap(N.pos,N.yaw,N.pitch,ot),tt.update(.016,i,N.pos,N.vel,{yaw:N.yaw,pitch:N.pitch,strafe:0,boost:0,speedNorm:0,reducedMotion:!1},ot),Lt=i,ht.uTime.value=i;const c=Lo(0,e,s,!0,!1);wt.update(tt.camera,Math.max(0,-tt.camera.position.y),N.lightPower,!1);const p=Q.ventEmitters();if(p.length>0){const m=tt.camera.position.x,h=tt.camera.position.y,u=tt.camera.position.z;for(let d=0;d<90;d++)oe.feedVents(p,m,h,u,.066,i-6+d*.066),oe.update(.066)}if(l){tt.camera.updateMatrixWorld();const m=Ts(N.depth);st.update({depth:N.depth,heading:N.headingDeg,zoneName:m.name,zoneId:m.id,biomeName:ye[c].name,camera:tt.camera,scanMarkers:[],scanActive:!1,scanProgress:0,logOpen:!1,paused:!1})}he();try{await ut.compileAsync(Q.scene,tt.camera)}catch{}for(let m=0;m<3;m++)Lt=i+m*.016,Rs(Lt);xe=!0,window.__ready=!0,window.__shot={name:n,x:e,y:o,z:s,yaw:a,pitch:r,t:i,tier:ce,canvas:[qt.width,qt.height],biome:jt(e,s,ot)}}function $a(){return Lt}const Za={state:()=>{const n=Ts(N.depth);return{ready:xe,mode:lt,seed:ot,tier:ce,quality:et.quality,renderScale:Ot,paused:St,logOpen:zt,pos:[N.pos.x,N.pos.y,N.pos.z],yaw:N.yaw,pitch:N.pitch,depth:N.depth,speed:N.speed(),heading:N.headingDeg,zone:n.id,biome:re??jt(N.pos.x,N.pos.z,ot),biomeName:ye[re??jt(N.pos.x,N.pos.z,ot)].name,scanTime:N.scanTime,scanCooldown:N.scanCooldown,scanMarkers:N.scanMarkerTargets.length,catalog:[...et.catalog],relics:[...et.relics],deepest:et.deepest,distance:N.distance,bestDistance:et.bestDistance,world:Q.stats(),notices:document.getElementById("notice-stack")?.children.length??0,render:{calls:ut.info.render.calls,triangles:ut.info.render.triangles},canvas:[qt.width,qt.height]}},teleport:(n,t,e,s=0,o=0)=>{N.teleport(n,t,e,s,o),tt.snap(N.pos,s,o,ot),Q.update(N.pos,Lt,999,!0)},startPose:()=>({x:dt.x,y:dt.y,z:dt.z,yaw:dt.yaw,pitch:dt.pitch}),returnToReef:()=>Po(),setTier:n=>Do(n),setMuted:n=>Ro(n),pause:()=>Je(),resume:()=>Me(),openLog:(n=!1)=>Ze(n),closeLog:()=>Qe(),findLandmark:n=>Q.findLandmark(n,N.pos.x,N.pos.z),discoverNearby:(n=5)=>{N.forceDiscoverAll(n),st.refreshLog()},notice:(n,t,e)=>st.pushNotice(n,t,e),markers:()=>N.scanMarkerTargets,draw:()=>Rs(Lt),seabedY:(n,t)=>at(n,t,ot),biomeAt:(n,t)=>jt(n,t,ot),cellPlan:(n,t)=>Cs(n,t,ot),save:et,player:N,world:Q,camera:tt,audio:pt,input:vt,pipeline:ie,shared:ht,renderer:ut,hud:st,time:$a};window.__HADAL__=Za;qt.addEventListener("webglcontextlost",n=>{n.preventDefault(),lt==="play"&&(St=!0,vt.setEnabled(!1)),Ds("The graphics context was lost","The browser reset the graphics device. Your dive is saved. Reload to return to the water.","Reload dive",()=>location.reload())});window.addEventListener("pagehide",()=>Te());document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Te()});function Qa(){if(he(),lt==="shot"){Xa(To);return}N.teleport(dt.x,dt.y,dt.z,dt.yaw,dt.pitch),tt.snap(N.pos,dt.yaw,dt.pitch,ot);const n=Q.chunkRadius;Q.chunkRadius=1,Q.update(N.pos,0,0,!0),Q.chunkRadius=n;const t=()=>{ys=performance.now(),requestAnimationFrame(bs)};if(lt==="bench"){document.body.classList.add("shot-mode"),Q.update(N.pos,0,999,!0);const s=()=>t();ut.compileAsync?ut.compileAsync(Q.scene,tt.camera).then(s,s):s();return}st.showPlaying(),document.body.classList.remove("is-loading"),Te();const e=()=>{ws=0,t();const s=()=>{xe||(xe=!0,window.__ready=!0)};requestAnimationFrame(()=>requestAnimationFrame(s))};ut.compileAsync?ut.compileAsync(Q.scene,tt.camera).then(e,e):e()}Qa();
