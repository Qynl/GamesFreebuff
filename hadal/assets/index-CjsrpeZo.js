import{V as Z,a as Ht,C as At,S as Bt,D as ce,N as Lo,A as vs,b as co,O as Ro,H as Es,U as Io,P as lo,M as Tt,W as Fs,L as Ie,R as Ns,c as Eo,B as Xt,d as K,I as gs,e as Fo,f as ho,G as Mt,g as No,h as Bs,i as uo,j as po,k as Ee,l as Bo,m as Pt,n as _t,T as Gt,o as Dt,p as Xe,q as Go,F as ue,r as Wo,s as _o,t as Vo,u as Oo}from"./three-DmTlWBlX.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();const Ae=[{id:"manta",name:"Reef Manta Ray",latin:"Mobula alfredi",radius:15,note:"Wingspan up to five metres. It circles where the reef meets open water."},{id:"turtle",name:"Green Sea Turtle",latin:"Chelonia mydas",radius:11,note:"A grazing resident of the shallows. It surfaces for air between mouthfuls of seagrass."},{id:"shark",name:"Grey Reef Shark",latin:"Carcharhinus amblyrhynchos",radius:14,note:"Patrols the drop-off. Curious, quick, and gone before most divers look twice."},{id:"whale",name:"Humpback Whale",latin:"Megaptera novaeangliae",radius:26,note:"Its song carries for miles. In the sunlit layer it passes like a slow island."},{id:"jelly",name:"Moon Jelly",latin:"Aurelia aurita",radius:6.5,note:"A drifting lamp of the twilight zone. It pulses without hurry and glows when near."},{id:"staghorn",name:"Staghorn Coral",latin:"Acropora cervicornis",radius:4.5,note:"Fast-growing branching coral. Dense thickets shelter small fish across the shelf."},{id:"seafan",name:"Gorgonian Sea Fan",latin:"Gorgonia ventalina",radius:4.5,note:"A living lattice that turns into the current to filter food from the water."},{id:"kelp",name:"Giant Kelp",latin:"Macrocystis pyrifera",radius:5,note:"Forests of kelp rise toward the light, swaying with every swell."},{id:"anthias",name:"Anthias School",latin:"Pseudanthias squamipinnis",radius:8,note:"Orange clouds of small fish that hover around coral heads and snap back when startled."},{id:"sardines",name:"Sardine School",latin:"Sardinops sagax",radius:9,note:"Hundreds move as one silver body, flashing when they turn."},{id:"tang",name:"Yellow Tang",latin:"Zebrasoma flavescens",radius:5,note:"A bright disc of yellow that grazes algae from the coral gardens."},{id:"parrotfish",name:"Parrotfish",latin:"Scarus ghobban",radius:5.5,note:"Its beak scrapes algae from coral, and the sand it leaves behind builds beaches."},{id:"sponge",name:"Tube Sponge",latin:"Aplysina archeri",radius:4.5,note:"Long hollow tubes filter the current. Warm water and the right light wake their colours."}],Se=[{id:"colonnade",name:"Sunken Colonnade",radius:22,note:"A ring of columns from a harbour that drowned. Algae keeps the stone alive."},{id:"vents",name:"Thermal Vent Field",radius:22,note:"Mineral chimneys breathe warm smoke into the cold. Life here runs on chemistry, not sunlight."},{id:"whalefall",name:"Whale Fall",radius:20,note:"A whale that sank to the seabed and became a feast for a whole ecosystem."},{id:"shrine",name:"Geode Shrine",radius:20,note:"A split boulder around a crystal heart. Something amber waits inside."}],ze=new Map(Ae.map(n=>[n.id,n])),ys=new Map(Se.map(n=>[n.id,n]));function Uo(n){const t=ze.get(n);if(t)return{kind:"species",name:t.name,note:t.note,latin:t.latin};const e=ys.get(n);return e?{kind:"landmark",name:e.name,note:e.note}:null}const qo=Ae.length+Se.length,j=Math.PI*2;function q(n,t,e){return n<t?t:n>e?e:n}function Yo(n){return n<0?0:n>1?1:n}function Qt(n,t,e){return n+(t-n)*e}function gt(n,t,e){if(n===t)return e<n?0:1;const s=Yo((e-n)/(t-n));return s*s*(3-2*s)}function pt(n,t,e,s){return Qt(n,t,1-Math.exp(-e*s))}function Ho(n,t){let e=(t-n)%j;return e>Math.PI&&(e-=j),e<-Math.PI&&(e+=j),e}function Ko(n,t,e,s){return n+Ho(n,t)*(1-Math.exp(-7.5*s))}function Xo(n){return n>=1e3?`${(n/1e3).toFixed(2)} km`:`${n.toFixed(0)} m`}function Gs(n){return n<100?n.toFixed(1):n.toFixed(0)}const J=n=>{const t=document.getElementById(n);if(!t)throw new Error(`Missing #${n}`);return t};class jo{cb;save;compassStrip;compassDeg;compassWindow;depthNum;depthZone;zoneLabel;depthTicks;depthRail;markerPool=[];scanLayer;noticeStack;intro;logPanel;pausePanel;logBody;logStats;logCount;lastZone="";lastTickDepth=-999;lastHeadingTxt="";lastDepthTxt="";resetArmed=!1;resetTimer=0;introTitleTimer=0;introDismissed=!1;proj=new Z;constructor(t,e){this.save=t,this.cb=e,this.compassStrip=J("compass-strip"),this.compassDeg=J("compass-deg"),this.compassWindow=document.querySelector(".compass-window"),this.depthNum=J("depth-num"),this.depthZone=J("depth-zone"),this.zoneLabel=J("zone-label"),this.depthTicks=J("depth-ticks"),this.depthRail=document.querySelector(".depth-rail"),this.scanLayer=J("scan-layer"),this.noticeStack=J("notice-stack"),this.intro=J("intro"),this.logPanel=J("log-panel"),this.pausePanel=J("pause-panel"),this.logBody=J("log-body"),this.logStats=J("log-stats"),this.logCount=J("log-count"),this.buildCompass();for(let s=0;s<5;s++){const o=document.createElement("div");o.className="marker",o.style.opacity="0";const a=document.createElement("i"),r=document.createElement("span"),i=document.createElement("b");o.append(a,r,i),this.scanLayer.appendChild(o),this.markerPool.push(o)}this.bind(),this.setTier("auto"),this.setMuted(t.muted),this.refreshLog(),this.introTitleTimer=window.setTimeout(()=>{this.introDismissed||this.intro.classList.add("is-title-gone")},4800)}bind(){J("btn-log").addEventListener("click",()=>{this.click(),this.cb.onOpenLog()}),J("btn-pause").addEventListener("click",()=>{this.click(),this.cb.onPauseButton()}),J("log-close").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),J("log-resume").addEventListener("click",()=>{this.click(),this.cb.onCloseLog()}),J("pause-close").addEventListener("click",()=>{this.click(),this.cb.onResume()}),J("pause-resume").addEventListener("click",()=>{this.click(),this.cb.onResume()}),J("pause-log").addEventListener("click",()=>{this.click(),this.cb.onPauseLog()}),J("pause-return").addEventListener("click",()=>{this.click(),this.cb.onReturnToReef()}),J("reset-log").addEventListener("click",()=>{this.click(),this.resetArmed?(this.resetArmed=!1,window.clearTimeout(this.resetTimer),J("reset-log").textContent="Clear Field Log",this.cb.onReset()):(this.resetArmed=!0,J("reset-log").textContent="Press again to clear the log",window.clearTimeout(this.resetTimer),this.resetTimer=window.setTimeout(()=>{this.resetArmed=!1,J("reset-log").textContent="Clear Field Log"},3200))}),document.querySelectorAll("[data-tier]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetTier(t.dataset.tier)})}),document.querySelectorAll("[data-sound]").forEach(t=>{t.addEventListener("click",()=>{this.click(),this.cb.onSetMuted(t.dataset.sound==="off")})}),document.querySelectorAll("[data-touch]").forEach(t=>{const e=t.dataset.touch,s=a=>{a.preventDefault(),t.classList.add("is-held"),this.cb.onTouch(e,!0)},o=a=>{a.preventDefault(),t.classList.remove("is-held"),this.cb.onTouch(e,!1)};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("pointerleave",o)})}click(){}buildCompass(){const t=document.createDocumentFragment(),e={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let s=-180;s<=540;s+=15){const o=(s%360+360)%360,a=document.createElement("span");a.className="ctick";const r=o%45===0;r&&a.classList.add("is-major");let i="";r?i=e[o]??"":o%30===0&&(i=String(o)),a.textContent=i,a.style.left=`${(s+180)/15*40+20}px`,t.appendChild(a)}this.compassStrip.appendChild(t)}showPlaying(){document.body.classList.add("is-playing"),J("hud").setAttribute("aria-hidden","false")}dismissIntro(){this.introDismissed||(this.introDismissed=!0,window.clearTimeout(this.introTitleTimer),this.intro.classList.add("is-done"),document.body.classList.add("is-exploring"),window.setTimeout(()=>{this.intro.style.display="none"},1600))}setPrompt(t){const e=J("prompt-text");e&&(e.textContent=t)}pushNotice(t,e,s){for(;this.noticeStack.children.length>=3;)this.noticeStack.firstElementChild?.remove();const o=document.createElement("div");o.className="notice",o.dataset.kind=t;const a=document.createElement("span");a.className="notice-sigil",a.textContent=t==="relic"?"◆":t==="landmark"?"◇":"✦";const r=document.createElement("div");r.className="notice-copy";const i=document.createElement("span");i.className="notice-title",i.textContent=e;const l=document.createElement("span");l.className="notice-sub",l.textContent=s,r.append(i,l),o.append(a,r),this.noticeStack.appendChild(o),window.setTimeout(()=>{o.classList.add("is-out"),window.setTimeout(()=>o.remove(),700)},4600)}update(t){const e=(t.heading%360+360)%360,s=this.compassWindow.clientWidth||330,o=(e+180)/15*40+20;this.compassStrip.style.transform=`translate3d(${(-(o-s/2)).toFixed(1)}px, 0, 0)`;const a=`${String(Math.round(e)%360).padStart(3,"0")}°`;a!==this.lastHeadingTxt&&(this.lastHeadingTxt=a,this.compassDeg.textContent=a);const r=Gs(t.depth);r!==this.lastDepthTxt&&(this.lastDepthTxt=r,this.depthNum.textContent=r),t.zoneName!==this.lastZone&&(this.lastZone=t.zoneName,this.zoneLabel.textContent=t.zoneName.toUpperCase(),this.depthZone.textContent=t.zoneName.toUpperCase()),Math.abs(t.depth-this.lastTickDepth)>.45&&(this.lastTickDepth=t.depth,this.renderDepthTicks(t.depth));const i=t.scanActive&&t.scanMarkers.length>0,l=t.scanActive?Math.min(1,t.scanProgress/.08)*Math.min(1,(1-t.scanProgress)/.18):0;for(let c=0;c<this.markerPool.length;c++){const d=this.markerPool[c],m=t.scanMarkers[c];if(!i||!m){d.style.opacity!=="0"&&(d.style.opacity="0");continue}this.proj.set(m.x,m.y,m.z).project(t.camera);const h=this.proj.z>1||this.proj.z<-1,u=(this.proj.x*.5+.5)*window.innerWidth,p=(-this.proj.y*.5+.5)*window.innerHeight;if(!(!h&&u>30&&u<window.innerWidth-90&&p>46&&p<window.innerHeight-70)){d.style.opacity="0";continue}d.dataset.kind=m.kind,d.style.left=`${u.toFixed(1)}px`,d.style.top=`${p.toFixed(1)}px`,d.style.opacity=l.toFixed(3);const v=d.children[1],y=d.children[2],M=`${m.name.toUpperCase()}`;v.textContent!==M&&(v.textContent=M);const S=`${Math.round(m.dist)}m`;y.textContent!==S&&(y.textContent=S)}}renderDepthTicks(t){const e=this.depthRail.clientHeight||190,s=Math.round(t/10)*10,o=e/64;let a="";for(let r=-3;r<=3;r++){const i=s+r*10,l=e/2+(i-t)*o;if(l<6||l>e-6)continue;const c=Math.round(i/10)%2===0;a+=`<span class="depth-tick${c?" is-ten":""}" style="top:${l.toFixed(1)}px">${i}</span>`}this.depthTicks.innerHTML=a}setLogOpen(t){this.logPanel.hidden=!t,t&&(this.refreshLog(),this.logPanel.querySelector(".panel-card")?.focus?.())}setPaused(t){this.pausePanel.hidden=!t}isPauseOpen(){return!this.pausePanel.hidden}isLogOpen(){return!this.logPanel.hidden}setTier(t){document.querySelectorAll("[data-tier]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.tier===t))})}setMuted(t){document.querySelectorAll("[data-sound]").forEach(e=>{e.setAttribute("aria-pressed",String(e.dataset.sound==="off"===t))})}refreshLog(){const t=this.save,e=Ae.filter(f=>t.catalog.includes(f.id)).length,s=Se.filter(f=>t.catalog.includes(f.id)).length;this.logCount.textContent=`${String(e+s).padStart(2,"0")}/${qo}`,this.logStats.innerHTML="";const o=[["Deepest point",`${Gs(t.deepest)} m`,!1],["Furthest glide",Xo(t.bestDistance),!1],["Relics recovered",String(t.relics.length),t.relics.length>0]];for(const[f,v,y]of o){const M=document.createElement("div");M.className=`stat${y?" is-accent":""}`;const S=document.createElement("b");S.textContent=v;const g=document.createElement("span");g.textContent=f.toUpperCase(),M.append(S,g),this.logStats.appendChild(M)}this.logBody.innerHTML="";const a=(f,v)=>{const y=document.createElement("div");y.className="log-section";const M=document.createElement("h3");M.textContent=f;const S=document.createElement("span");S.textContent=v,M.appendChild(S);const g=document.createElement("div");return g.className="log-grid",y.append(M,g),this.logBody.appendChild(y),g},r=a("Species",`${e} / ${Ae.length} logged`);for(const f of Ae){const v=t.catalog.includes(f.id),y=document.createElement("div");y.className=`log-entry${v?"":" is-locked"}`;const M=document.createElement("span");M.className="log-entry-dot";const S=document.createElement("div");S.className="log-entry-copy";const g=document.createElement("span");if(g.className="log-entry-name",g.textContent=v?f.name:"· · ·",S.appendChild(g),v){const w=document.createElement("span");w.className="log-entry-latin",w.textContent=f.latin;const T=document.createElement("span");T.className="log-entry-note",T.textContent=f.note,S.append(w,T)}else{const w=document.createElement("span");w.className="log-entry-note",w.textContent="Not yet seen. Swim close or pulse scan nearby life.",S.appendChild(w)}y.append(M,S),r.appendChild(y)}const i=a("Landmarks",`${s} / ${Se.length} documented`);for(const f of Se){const v=t.catalog.includes(f.id),y=document.createElement("div");y.className=`log-entry${v?"":" is-locked"}`;const M=document.createElement("span");M.className="log-entry-dot";const S=document.createElement("div");S.className="log-entry-copy";const g=document.createElement("span");g.className="log-entry-name",g.textContent=v?f.name:"· · ·";const w=document.createElement("span");w.className="log-entry-note",w.textContent=v?f.note:"A structure waits somewhere in the deep. Pulse scan wide and follow the amber light.",S.append(g,w),y.append(M,S),i.appendChild(y)}const l=a("Amber relics",`${t.relics.length} recovered`),c=document.createElement("div");c.className="log-entry";const d=document.createElement("span");d.className="log-entry-dot";const m=document.createElement("div");m.className="log-entry-copy";const h=document.createElement("span");h.className="log-entry-name",h.textContent=t.relics.length>0?`${t.relics.length} relic${t.relics.length===1?"":"s"} in your hold`:"None recovered yet";const u=document.createElement("span");u.className="log-entry-note",u.textContent="Amber relics float in shrine hearts, among ruins and beside the fall. Swim through their glow to collect them.",m.append(h,u),c.append(d,m),l.appendChild(c);const p=J("log-note");p&&(p.textContent=`Seed ${t.seed} · saved in this browser · ${t.dives} dive${t.dives===1?"":"s"}`)}showFatal(t,e,s,o){const a=J("fatal");a.hidden=!1,a.innerHTML="";const r=document.createElement("h2");r.textContent=t;const i=document.createElement("p");if(i.textContent=e,a.append(r,i),s&&o){const l=document.createElement("button");l.type="button",l.textContent=s,l.addEventListener("click",o),a.appendChild(l)}}dispose(){window.clearTimeout(this.introTitleTimer),window.clearTimeout(this.resetTimer)}}const $o=new Z(.3,.86,.42).normalize();function Zo(){return{uTime:{value:0},uCamPos:{value:new Z},uSunDir:{value:$o.clone()},uSunColor:{value:new At(1,.8,.56).multiplyScalar(3.6)},uWaterDeep:{value:new At(6e-4,.0022,.0062)},uWaterShallow:{value:new At(.01,.088,.15)},uAbsorb:{value:new Z(.028,.011,.0052)},uFogDensity:{value:.014},uDivePos:{value:new Z},uDiveDir:{value:new Z(0,0,1)},uDiveColor:{value:new At(0,0,0)},uDiveCone:{value:new Ht(.7,.9)},uDiveRange:{value:44},uPointScale:{value:1}}}const se=`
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
`,Qo=`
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
`,Jo=`
${se}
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

  // Dive light.
  vec3 ds;
  vec3 dl = diveLighting(vWorld, N, V, 44.0, ds);
  col += albedo * dl * 1.85 + ds * 0.62;

  col = applyFog(col, vWorld);
  gl_FragColor = vec4(col, 1.0);
}
`;function tn(n){return new Bt({uniforms:{...n,uCausticStrength:{value:1}},vertexShader:Qo,fragmentShader:Jo})}const en=`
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
`,sn=`
${se}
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
`;function Ws(n,t=1){return new Bt({uniforms:{...n,uSwayStrength:{value:t}},vertexShader:en,fragmentShader:sn,side:ce})}const on=`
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
`,nn=`
${se}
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
`;function _s(n,t){return new Bt({uniforms:{...n,uSwimSpeed:{value:t.swimSpeed},uSwayAmp:{value:t.swayAmp},uFinAmp:{value:t.finAmp},uRimColor:{value:new At(...t.rimColor)},uEmissiveColor:{value:new At(...t.emissive??[0,0,0])},uSpecStrength:{value:t.specStrength??.75},uSpecPower:{value:t.specPower??38},uEmitPulse:{value:t.emitPulse??1}},vertexShader:on,fragmentShader:nn,side:ce})}const an=`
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
`,rn=`
${se}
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
`;function cn(n){return new Bt({uniforms:{...n,uSwimSpeed:{value:1.6}},vertexShader:an,fragmentShader:rn,transparent:!0,depthWrite:!1,side:ce})}const ln=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,hn=`
${se}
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
  under += ceilTint * (0.14 * crest3 + 0.95 * cz1 * (0.16 + 0.84 * crest2) + 0.30 * cz2 * (0.4 + 0.6 * crest)) * sunTransmit(uCamPos.y + 5.0) * (0.25 + 0.75 * elev);
  under += vec3(0.10, 0.24, 0.30) * crest3 * crest3 * 0.42 * (0.25 + 0.75 * elev) * sunTransmit(uCamPos.y + 3.0);
  under += vec3(0.008, 0.034, 0.05) * (0.2 + 0.8 * crest2) * elev * sunTransmit(uCamPos.y + 10.0);
  // Ripple highlights across the field, stronger near grazing where the wave
  // lines compress toward the horizon and the ceiling melts into open water.
  under += vec3(0.045, 0.115, 0.16) * crest3 * (0.55 + 0.45 * (1.0 - elev)) * sunTransmit(uCamPos.y + 4.0);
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
`;function un(n){return new Bt({uniforms:{...n},vertexShader:ln,fragmentShader:hn,side:ce})}const dn=`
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
`,pn=`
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
`;function fn(n){return new Bt({uniforms:{...n,uShaftAlpha:{value:.5},uWrapBox:{value:new Ht(95,95)}},vertexShader:dn,fragmentShader:pn,transparent:!0,depthWrite:!1,blending:vs,side:ce})}const mn=`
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
`,vn=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  float a = smoothstep(1.0, 0.0, r);
  a *= a;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;function gn(n){return new Bt({uniforms:{...n,uBox:{value:46},uDiveOn:{value:0}},vertexShader:mn,fragmentShader:vn,transparent:!0,depthWrite:!1,blending:vs})}const yn=`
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
`,wn=`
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
`;function bn(n){return new Bt({uniforms:{...n},vertexShader:yn,fragmentShader:wn,transparent:!0,depthWrite:!1,blending:Lo})}const xn=`
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Mn=`
${se}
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
`;function Vs(n,t){return new Bt({uniforms:{...n,uColor:{value:new At(...t.color)},uEmissive:{value:new At(...t.emissive??[0,0,0])},uRimColor:{value:new At(...t.rimColor??[.25,.5,.65])},uSpecPower:{value:t.specPower??36},uSpecStrength:{value:t.specStrength??.35},uRimStrength:{value:t.rimStrength??.22}},vertexShader:xn,fragmentShader:Mn,side:ce})}const kn=`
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
`,Tn=`
${se}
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
`;function An(n){return new Bt({uniforms:{...n},vertexShader:kn,fragmentShader:Tn,side:ce})}const fo={show:{id:"show",label:"Show",dprCap:1.75,msaa:4,chunkRadius:3,particles:4200,godrays:!0,bloomLevels:5,shafts:14,fxScale:1,scatter:1},balanced:{id:"balanced",label:"Balanced",dprCap:1.4,msaa:2,chunkRadius:3,particles:3200,godrays:!0,bloomLevels:5,shafts:10,fxScale:.85,scatter:.8},light:{id:"light",label:"Light",dprCap:1,msaa:0,chunkRadius:2,particles:1900,godrays:!1,bloomLevels:4,shafts:5,fxScale:.65,scatter:.55}},Sn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Cn=`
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
`,zn=`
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
`,Pn=`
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
`,Dn=`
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
`,Ln=`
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
`,Rn=`
${se}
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
`,Os=new Z,Us=new Z,qs=new Z;class In{renderer;hdr;bloomDown=[];bloomUp=[];bloomResult;raysA;raysB;quadScene=new co;quadCam=new Ro(-1,1,1,-1,0,1);quad;brightPass;downPass;upPass;godPass;backdrop;composite;sceneStats={calls:0,triangles:0,points:0};width=1;height=1;levels=5;godrays=!0;msaa=4;hdrType=Es;constructor(t,e){this.renderer=t;const s=t.extensions,o=s.has("EXT_color_buffer_float")||s.has("EXT_color_buffer_half_float");this.hdrType=o?Es:Io;const a=new lo(2,2),r=(i,l)=>({material:new Bt({uniforms:l,vertexShader:Sn,fragmentShader:i,depthTest:!1,depthWrite:!1})});this.brightPass=r(Cn,{tInput:{value:null},uTexel:{value:new Ht},uThreshold:{value:1},uKnee:{value:.4}}),this.downPass=r(zn,{tInput:{value:null},uTexel:{value:new Ht}}),this.upPass=r(Pn,{tInput:{value:null},tBase:{value:null},uTexel:{value:new Ht},uWeight:{value:1}}),this.godPass=r(Dn,{tInput:{value:null},uSun:{value:new Ht(.5,.8)}}),this.composite=r(Ln,{tScene:{value:null},tBloom:{value:null},tGod:{value:null},uTime:{value:0},uExposure:{value:1.08},uBloomStrength:{value:.62},uGodStrength:{value:0},uWobble:{value:1},uCA:{value:1},uVignette:{value:.42},uGrain:{value:.032},uFade:{value:1},uTint:{value:new At(1,1,1)},uLift:{value:new At(0,0,0)},uResolution:{value:new Ht(1,1)}}),this.backdrop=r(Rn,{...e,uFwd:{value:new Z(0,0,1)},uRight:{value:new Z(1,0,0)},uUp:{value:new Z(0,1,0)},uTanHalf:{value:.5},uAspect:{value:1}}),this.quad=new Tt(a,this.brightPass.material),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(t,e,s){const o=Math.max(2,Math.floor(t)),a=Math.max(2,Math.floor(e));if(o===this.width&&a===this.height&&s.levels===this.levels&&s.godrays===this.godrays&&s.msaa===this.msaa&&this.hdr)return;this.width=o,this.height=a,this.levels=s.levels,this.godrays=s.godrays,this.msaa=s.msaa,this.disposeTargets();const r={type:this.hdrType,format:Ns,minFilter:Ie,magFilter:Ie,depthBuffer:!0,stencilBuffer:!1};this.hdr=new Fs(o,a,{...r,samples:s.msaa}),this.hdr.texture.name="hdr";const i=(h,u,p)=>{const f=new Fs(Math.max(2,h),Math.max(2,u),{type:this.hdrType,format:Ns,minFilter:Ie,magFilter:Ie,depthBuffer:!1,stencilBuffer:!1});return f.texture.name=p,f};let l=Math.max(2,Math.floor(o/2)),c=Math.max(2,Math.floor(a/2));for(let h=0;h<this.levels;h++)this.bloomDown.push(i(l,c,`bloomDown${h}`)),this.bloomUp.push(i(l,c,`bloomUp${h}`)),l=Math.max(2,Math.floor(l/2)),c=Math.max(2,Math.floor(c/2));this.bloomResult=i(Math.max(2,Math.floor(o/2)),Math.max(2,Math.floor(a/2)),"bloomResult");const d=Math.max(2,Math.floor(o/4)),m=Math.max(2,Math.floor(a/4));this.raysA=i(d,m,"raysA"),this.raysB=i(d,m,"raysB"),this.composite.material.uniforms.uResolution.value.set(o,a)}get pixelWidth(){return this.width}get pixelHeight(){return this.height}disposeTargets(){this.hdr?.dispose();for(const t of this.bloomDown)t.dispose();for(const t of this.bloomUp)t.dispose();this.bloomDown=[],this.bloomUp=[],this.bloomResult?.dispose(),this.raysA?.dispose(),this.raysB?.dispose()}run(t,e){this.quad.material=t.material,this.renderer.setRenderTarget(e),this.renderer.render(this.quadScene,this.quadCam)}render(t,e,s){const o=this.renderer,a=o.autoClear;if(o.setRenderTarget(this.hdr),o.setClearColor(0,1),o.autoClear=!1,o.clear(!0,!0,!0),s.backdrop&&e.isPerspectiveCamera){const h=e;h.updateMatrixWorld(),h.getWorldDirection(Os),Us.setFromMatrixColumn(h.matrixWorld,0).normalize(),qs.setFromMatrixColumn(h.matrixWorld,1).normalize();const u=this.backdrop.material.uniforms;u.uFwd.value.copy(Os),u.uRight.value.copy(Us),u.uUp.value.copy(qs),u.uTanHalf.value=Math.tan(Eo.degToRad(h.fov*.5)),u.uAspect.value=h.aspect,this.quad.material=this.backdrop.material,o.render(this.quadScene,this.quadCam),o.clearDepth()}o.render(t,e),this.sceneStats.calls=o.info.render.calls,this.sceneStats.triangles=o.info.render.triangles,this.sceneStats.points=o.info.render.points,o.autoClear=!1;const r=new Ht(1/this.width,1/this.height),i=this.brightPass.material.uniforms;i.tInput.value=this.hdr.texture,i.uTexel.value.copy(r),this.run(this.brightPass,this.bloomDown[0]);for(let h=1;h<this.levels;h++){const u=this.bloomDown[h-1],p=this.downPass.material.uniforms;p.tInput.value=u.texture,p.uTexel.value.set(1/u.width,1/u.height),this.run(this.downPass,this.bloomDown[h])}let l=this.bloomDown[this.levels-1];for(let h=this.levels-2;h>=0;h--){const u=this.bloomDown[h],p=this.upPass.material.uniforms;p.tInput.value=l.texture,p.tBase.value=u.texture,p.uTexel.value.set(1/l.width,1/l.height),p.uWeight.value=1,this.run(this.upPass,this.bloomUp[h]),l=this.bloomUp[h]}const c=this.levels>1?this.bloomUp[0].texture:this.bloomDown[0].texture;let d=this.raysA.texture;if(this.godrays&&s.godStrength>.002){const h=this.godPass.material.uniforms;h.tInput.value=this.bloomDown[Math.min(1,this.levels-1)].texture,h.uSun.value.copy(s.sunUv),this.run(this.godPass,this.raysB),h.tInput.value=this.raysB.texture,this.run(this.godPass,this.raysA),d=this.raysA.texture}const m=this.composite.material.uniforms;m.tScene.value=this.hdr.texture,m.tBloom.value=c,m.tGod.value=d,m.uGodStrength.value=this.godrays?s.godStrength:0,m.uExposure.value=s.exposure,m.uBloomStrength.value=s.bloom,this.run(this.composite,null),o.autoClear=a,o.setRenderTarget(null)}dispose(){this.disposeTargets(),this.quad.geometry.dispose(),this.brightPass.material.dispose(),this.downPass.material.dispose(),this.upPass.material.dispose(),this.godPass.material.dispose(),this.backdrop.material.dispose(),this.composite.material.dispose()}}function Ys(n,t,e=0){let s=Math.imul(n|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761);return s^=s>>>15,s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,s>>>0}function de(n,t,e,s=0){return Ys(n^Ys(t,e,s),1374496523,625341585)/4294967296}class Ut{s;constructor(t){this.s=t>>>0}next(){this.s=this.s+1831565813>>>0;let t=this.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t){return Math.floor(this.next()*t)}sign(){return this.next()<.5?-1:1}pick(t){return t[Math.min(t.length-1,Math.floor(this.next()*t.length))]}sym(){return this.next()+this.next()-1}unit(){const t=this.range(-1,1),e=this.range(0,Math.PI*2),s=Math.sqrt(Math.max(0,1-t*t));return[s*Math.cos(e),t,s*Math.sin(e)]}}const En=.5*(Math.sqrt(3)-1),Me=(3-Math.sqrt(3))/6,je=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[.7071,.7071],[-.7071,.7071],[.7071,-.7071],[-.7071,-.7071]];class Wt{perm;permMod12;constructor(t){const e=new Ut(t),s=new Uint8Array(256);for(let o=0;o<256;o++)s[o]=o;for(let o=255;o>0;o--){const a=Math.floor(e.next()*(o+1)),r=s[o];s[o]=s[a],s[a]=r}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let o=0;o<512;o++)this.perm[o]=s[o&255],this.permMod12[o]=this.perm[o]%12}noise(t,e){const s=this.perm,o=this.permMod12,a=(t+e)*En,r=Math.floor(t+a),i=Math.floor(e+a),l=(r+i)*Me,c=r-l,d=i-l,m=t-c,h=e-d;let u,p;m>h?(u=1,p=0):(u=0,p=1);const f=m-u+Me,v=h-p+Me,y=m-1+2*Me,M=h-1+2*Me,S=r&255,g=i&255;let w=0,T=.5-m*m-h*h;if(T>0){const x=je[o[S+s[g]]];T*=T,w=T*T*(x[0]*m+x[1]*h)}let k=0,b=.5-f*f-v*v;if(b>0){const x=je[o[S+u+s[g+p]]];b*=b,k=b*b*(x[0]*f+x[1]*v)}let z=0,P=.5-y*y-M*M;if(P>0){const x=je[o[S+1+s[g+1]]];P*=P,z=P*P*(x[0]*y+x[1]*M)}return 70*(w+k+z)}fbm(t,e,s,o=2,a=.5){let r=1,i=1,l=0,c=0;for(let d=0;d<s;d++)l+=r*this.noise(t*i+d*19.37,e*i-d*7.13),c+=r,r*=a,i*=o;return l/c}ridged(t,e,s){let o=1,a=1,r=0,i=0;for(let l=0;l<s;l++){const c=1-Math.abs(this.noise(t*a+l*11.71,e*a+l*5.37));r+=o*c*c,i+=o,o*=.5,a*=2.05}return r/i}}const we=1337,Ft=64,Fn=40,Nn=-760,Bn=-4.6,Gn={reef:0,kelp:1,dropoff:2,abyss:3,vents:4},$e=[{id:"sunlit",name:"Sunlit Reef",band:"0–40 m",min:0,max:40,tint:"#7fe9f5"},{id:"twilight",name:"Twilight",band:"40–120 m",min:40,max:120,tint:"#58b6e8"},{id:"midnight",name:"Midnight",band:"120–300 m",min:120,max:300,tint:"#6f8dff"},{id:"abyssal",name:"Abyssal",band:"300–600 m",min:300,max:600,tint:"#9a8cff"},{id:"hadal",name:"Hadal",band:"600 m +",min:600,max:1/0,tint:"#ffb454"}];function ws(n){const t=Math.max(0,n);for(const e of $e)if(t<e.max)return e;return $e[$e.length-1]}const Hs=new Map;function bs(n){let t=Hs.get(n);return t||(t={big:new Wt(n*31+11),biome:new Wt(n*31+23),mid:new Wt(n*31+37),detail:new Wt(n*31+41),warp:new Wt(n*31+53),ridge:new Wt(n*31+67),trench:new Wt(n*31+71),curated:new Wt(n*31+83),vent:new Wt(n*31+97),kelp:new Wt(n*31+101)},Hs.set(n,t)),t}const Fe=n=>n*.5+.5;function xs(n,t,e){const s=bs(e),o=Math.hypot(n,t);return s.biome.fbm(n*.0021-19.4,t*.0021+6.2,3)-.6*Math.exp(-(o*o)/(360*360))}function nt(n,t,e=we){const s=bs(e),o=s.big.fbm(n*.0026+3.1,t*.0026-7.7,4),a=xs(n,t,e),r=s.mid.fbm(n*.02+11,t*.02-4,3),i=s.detail.fbm(n*.035+1.3,t*.035+8.8,3),l=-9.5-4.5*Fe(i)-2*o,c=-23-14*Fe(i)-5*o,d=-64-60*Fe(i)-18*o,m=-195-70*Fe(o*.95+r*.12+i*.04)+8*o;let h=l;h=Qt(h,c,gt(-.34,-.04,a)),h=Qt(h,d,gt(.03,.3,a)),h=Qt(h,m,gt(.12,.38,a));const u=n+26*s.warp.fbm(n*.004+5,t*.004+2,2),p=t+26*s.warp.fbm(n*.004-9,t*.004+12,2),f=s.ridge.ridged(u*.013,p*.013,3),v=gt(0,.5,a),y=gt(.36,.62,a),M=5+20*v-22*y;h-=(f-.35)*M,h+=r*(.9+1.2*v-1.35*y);const S=s.trench.fbm(n*.0019+31,t*.0019-17,2),g=gt(0,.36,S)*gt(.1,.4,a),w=g*(.74+.26*gt(.3,.72,g));h-=w*(45+60*v);const T=Math.hypot(n,t),k=1-gt(115,195,T);if(k>.001){const b=t*.74+n*.52,z=s.curated.fbm(n*.035+7,t*.035+3,3),P=s.curated.fbm(n*.11+2,t*.11+9,2),x=-11.2-2*z-.55*P+2.6*gt(-34,16,b),A=gt(18,108,b),C=x-A*54-A*A*44;h=Qt(h,C,k)}return q(h,Nn,Bn)}function Wn(n,t,e=we){const o=nt(n-.6,t,e),a=nt(n+.6,t,e),r=nt(n,t-.6,e),i=nt(n,t+.6,e),l=(o-a)/(2*.6),c=(r-i)/(2*.6),d=1/Math.hypot(l,1,c);return[l*d,d,c*d]}function Ze(n,t,e=we){const[,s]=Wn(n,t,e);return q(1-s,0,1)}function mo(n,t,e,s,o=we){const a=bs(o);if(n>.36)return t>195&&a.vent.fbm(e*.011+41,s*.011-23,2)>.16?"vents":"abyss";if(n>.05)return"dropoff";const r=Math.hypot(e,s),i=a.kelp.fbm(e*.008-7,s*.008+14,2);return n>-.34||r>150&&i>-.05?t>13&&t<85?"kelp":t>=85?"dropoff":"reef":"reef"}function Ms(n,t,e=we){const s=-nt(n,t,e);return mo(xs(n,t,e),s,n,t,e)}function _n(n,t,e){const s=Ft,o=Fn,a=s/o,r=o+3,i=new Float32Array(r*r),l=n*s,c=t*s;for(let g=0;g<r;g++){const w=c+(g-1)*a;for(let T=0;T<r;T++){const k=l+(T-1)*a;i[g*r+T]=nt(k,w,e)}}const d=o+1,m=d*d,h=new Float32Array(m*3),u=new Float32Array(m*3),p=new Float32Array(m),f=new Float32Array(m),v=new Uint32Array(o*o*6);let y=0;for(let g=0;g<=o;g++){const w=c+g*a;for(let T=0;T<=o;T++,y++){const k=l+T*a,b=T+1,z=g+1,P=i[z*r+b],x=i[z*r+b-1],A=i[z*r+b+1],C=i[(z-1)*r+b],D=i[(z+1)*r+b],R=(x-A)/(2*a),E=(C-D)/(2*a),I=1/Math.hypot(R,1,E);h[y*3]=k,h[y*3+1]=P,h[y*3+2]=w,u[y*3]=R*I,u[y*3+1]=I,u[y*3+2]=E*I;const _=xs(k,w,e),W=mo(_,-P,k,w,e);p[y]=Gn[W];const V=(x+A+C+D)*.25,H=P-V,F=1-I,U=q(.88+H*.34,.48,1.04)*(1-.22*gt(.25,.7,F));f[y]=U}}let M=0;for(let g=0;g<o;g++)for(let w=0;w<o;w++){const T=g*d+w,k=T+1,b=T+d,z=b+1;v[M++]=T,v[M++]=b,v[M++]=k,v[M++]=k,v[M++]=b,v[M++]=z}const S=new Xt;return S.setAttribute("position",new K(h,3)),S.setAttribute("normal",new K(u,3)),S.setAttribute("aBiome",new K(p,1)),S.setAttribute("aAO",new K(f,1)),S.setIndex(new K(v,1)),S.computeBoundingSphere(),S}function L(n,t,e,s=1){const o=a=>Math.pow(Math.max(0,a)/255,2.2)*s;return[o(n),o(t),o(e)]}function G(n,t,e){return[Qt(n[0],t[0],e),Qt(n[1],t[1],e),Qt(n[2],t[2],e)]}function $(n,t){return[n[0]*t,n[1]*t,n[2]*t]}function rt(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function ve(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class jt{pos=[];nor=[];col=[];emit=[];sway=[];idx=[];vert(t,e,s,o,a){const r=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.emit.push(o[0],o[1],o[2]),this.sway.push(a),r}tube(t,e,s,o,a,r,i,l=0,c=0,d=[0,0,0],m=[0,0,0],h){const u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],p=Math.hypot(u[0],u[1],u[2]);if(p<1e-5)return;const f=[u[0]/p,u[1]/p,u[2]/p],v=Math.abs(f[1])<.92?[0,1,0]:[1,0,0],y=rt(ve(f,v)),M=ve(f,y),S=this.pos.length/3;for(let g=0;g<2;g++){const w=g===0?t:e,T=g===0?s:o,k=g===0?r:i,b=g===0?l:c,z=g===0?d:m;for(let P=0;P<a;P++){const x=P/a*j,A=Math.cos(x),C=Math.sin(x),D=[y[0]*A+M[0]*C,y[1]*A+M[1]*C,y[2]*A+M[2]*C];let R=T,E=k,I=D,_=0;if(h){const W=g===0?h.phase:h.phaseB??h.phase+1.1,V=x*h.lobes+W,H=Math.cos(V);R=T*(1+h.amp*H),E=$(k,.68+.52*H);const F=h.amp*h.lobes*Math.sin(V)*1;I=rt([D[0]+(-y[0]*C+M[0]*A)*F,D[1]+(-y[1]*C+M[1]*A)*F,D[2]+(-y[2]*C+M[2]*A)*F]),_=T*h.amp*.95*H}this.vert([w[0]+D[0]*R+f[0]*_,w[1]+D[1]*R+f[1]*_,w[2]+D[2]*R+f[2]*_],I,E,z,b)}}for(let g=0;g<a;g++){const w=(g+1)%a,T=S+g,k=S+w,b=S+a+g,z=S+a+w;this.idx.push(T,b,z,T,z,k)}}blob(t,e,s,o,a,r=0,i){const l=new gs(1,s),c=l.getAttribute("position"),d=l.getAttribute("normal"),m=this.pos.length/3;for(let u=0;u<c.count;u++){const p=rt([c.getX(u),c.getY(u),c.getZ(u)]),f={x:p[0],y:p[1],z:p[2]},v=i?i(f):1,y=[t[0]+p[0]*e[0]*v,t[1]+p[1]*e[1]*v,t[2]+p[2]*e[2]*v],M={x:y[0],y:y[1],z:y[2]},S=rt([d.getX(u),d.getY(u),d.getZ(u)]);this.vert(y,S,o(f,M),a?a(f):[0,0,0],r)}const h=l.getIndex();if(h)for(let u=0;u<h.count;u++)this.idx.push(m+h.getX(u));else for(let u=0;u<c.count;u++)this.idx.push(m+u);l.dispose()}toTemplate(t){return{id:t,pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),emit:new Float32Array(this.emit),sway:new Float32Array(this.sway),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}const N={roseBase:L(126,42,46),roseTip:L(198,110,88),amberBase:L(148,82,38),amberTip:L(210,150,84),violetBase:L(72,54,102),violetTip:L(140,116,184),tealBase:L(28,88,86),tealTip:L(96,162,146),creamBase:L(126,96,62),creamTip:L(192,144,92),fanRed:L(144,48,50),fanGold:L(186,122,56),fanViolet:L(106,84,158),spongeOrange:L(184,104,54),spongeViolet:L(110,88,154),spongeYellow:L(188,154,84),kelpDark:L(44,78,32),kelpMid:L(108,134,48),kelpGold:L(160,140,58),grass:L(52,108,44),rock:L(158,142,118),rockDark:L(102,92,80),stone:L(152,140,114),stoneAlgae:L(66,92,70),basalt:L(46,42,40),ochre:L(178,112,52),pale:L(214,198,168),bone:L(214,204,178),boneDark:L(128,118,98),crystal:L(150,232,255),glowCyan:L(40,210,220),glowViolet:L(150,110,255)};function Zt(n,t,e,s=2,o){const a=new jt,r=(i,l,c,d,m,h)=>{const u=h+.16,p=[i[0]+l[0]*c*.55+n.sym()*c*.07,i[1]+l[1]*c*.55+n.sym()*c*.04,i[2]+l[2]*c*.55+n.sym()*c*.07],f=rt([l[0]+n.sym()*.22,l[1]+.12+n.sym()*.1,l[2]+n.sym()*.22]),v=[p[0]+f[0]*c*.5,p[1]+f[1]*c*.5,p[2]+f[2]*c*.5],y=m/(s+1),M=G(t,e,y*.45+.04),S=G(t,e,y*.45+.22),g=G(t,e,Math.min(1,y*.8+.3)),w=m>=s,T=w&&o?o:[0,0,0],k=i[0]*2.7+i[2]*1.9+m*1.3;if(a.tube(i,p,d,d*.9,6,M,S,h,h+.14,[0,0,0],[0,0,0],{lobes:3,amp:.27,phase:k,phaseB:k+1.5}),a.tube(p,v,d*.9,d*.76,6,S,g,h+.14,u,[0,0,0],T,{lobes:3,amp:.27,phase:k+.8,phaseB:k+2.4}),w){const z=[v[0]+f[0]*d*1.6,v[1]+f[1]*d*1.6,v[2]+f[2]*d*1.6];a.tube(v,z,d*.76,.012,5,g,G(e,[1,.95,.85],.16),u,u+.06,T,T);return}const b=2+(n.next()<.45?1:0);for(let z=0;z<b;z++){const P=rt([f[0]+n.sym()*.95,f[1]+.34+n.sym()*.28,f[2]+n.sym()*.95]);r(v,P,c*n.range(.6,.8),d*n.range(.68,.78),m+1,u)}};return r([0,-.2,0],rt([n.sym()*.16,1,n.sym()*.16]),n.range(.85,1.15),.105,0,0),a.toTemplate("staghorn")}function Vn(n,t,e,s){const o=new jt,a=n.range(.55,.95),r=n.range(.55,.88),i=n.range(0,j),l=4,c=14,d=$(t,.5),m=(g,w,T)=>{const k=q((T-g)/(w-g),0,1);return k*k*(3-2*k)};o.tube([0,-.3,0],[0,a*.45,0],.24,.16,7,$(d,.82),d,0,.02),o.tube([0,a*.45,0],[0,a-.04,0],.16,.14,7,d,G(d,e,.12),.02,.05);const h=(g,w)=>1+(.28*Math.sin(g*3+i)+.13*Math.sin(g*5-i*1.7))*w,u=(g,w)=>a+.12*Math.sin(g*Math.PI)-.1*g*g+.06*Math.sin(w*4+i)*g+.045*Math.sin(g*16+w*2)*(.25+.75*g),p=g=>.05+.11*m(.25,.95,g),f=o.pos.length/3;for(let g=0;g<=l;g++){const w=g/l,T=r*Math.pow(w,.82)+.015;for(let k=0;k<c;k++){const b=k/c*j,z=1+.05*w,P=T*h(b,w)*z,x=Math.cos(b)*P,A=Math.sin(b)*P,C=u(w,b),D=G(G(t,e,Math.pow(w,1.8)*.85),$(t,.7),.25*(.5+.5*Math.sin(b*7+w*9))*w),R=rt([Math.cos(b)*w*.4,1,Math.sin(b)*w*.4]);o.vert([x,C,A],R,$(D,.9+.18*w),[0,0,0],w)}}for(let g=0;g<l;g++)for(let w=0;w<c;w++){const T=(w+1)%c,k=f+g*c+w,b=f+g*c+T,z=f+(g+1)*c+w,P=f+(g+1)*c+T;o.idx.push(k,P,z,k,b,P)}const v=o.pos.length/3;for(let g=1;g<=l;g++){const w=g/l,T=r*Math.pow(w,.82)+.015;for(let k=0;k<c;k++){const b=k/c*j,z=1-.08*w*w,P=T*h(b,w)*(1+.03*w)*z,x=Math.cos(b)*P,A=Math.sin(b)*P,C=p(w)+.03*w*Math.sin(b*3+i+1.2),D=u(w,b)-C,R=g===l?G(s,e,.22):s;o.vert([x,D,A],rt([Math.cos(b)*.25,-1,Math.sin(b)*.25]),R,[0,0,0],w*.8)}}const y=l;for(let g=0;g<y-1;g++)for(let w=0;w<c;w++){const T=(w+1)%c,k=v+g*c+w,b=v+g*c+T,z=v+(g+1)*c+w,P=v+(g+1)*c+T;o.idx.push(k,P,z,k,b,P)}const M=f+l*c,S=v+(y-1)*c;for(let g=0;g<c;g++){const w=(g+1)%c,T=M+g,k=M+w,b=S+g,z=S+w;o.idx.push(T,b,z,T,z,k)}return o.toTemplate("table")}function On(n,t,e){const s=new jt,o=n.range(.44,.74),a=n.range(.36,.6),r=o*n.range(.85,1.1),i=n.range(0,j),l=9+n.int(4),c=(k,b)=>.62*Math.sin(b*.9+i)+.34*Math.sin(k*2-b*.7+i*1.7),d=.2,m=7,h=28,u=(k,b,z,P)=>{const x=Math.max(0,Math.cos(b)),A=1-b/1.5708,C=Math.pow(x,.68)+.12*A,D=.5+.5*Math.sin(k*2+i*1.3)*Math.cos(b*2.6-i),R=1+d*1.35*z-P*d*1.5+.05*D,E=-.14*a+a*.86*Math.pow(Math.sin(Math.min(b,1.5708)),.92)*(1+.075*(z-.45))+a*.05*A;return[Math.cos(k)*o*C*R,E,Math.sin(k)*r*C*R]},p=(k,b,z,P)=>{if(b>1.5)return[0,1,0];const x=.02,A=Math.max(.001,b),C=u(k-x,A,z,P),D=u(k+x,A,z,P),R=u(k,Math.max(.001,A-x),z,P),E=u(k,A+x,z,P),I=[D[0]-C[0],D[1]-C[1],D[2]-C[2]],_=[E[0]-R[0],E[1]-R[1],E[2]-R[2]],W=rt(ve(_,I)),V=u(k,A,z,P),H=V[0],F=V[1]+.3*a,U=V[2];return W[0]*H+W[1]*F+W[2]*U<0?[-W[0],-W[1],-W[2]]:W},f=[],v=[],y=[];for(let k=0;k<=m;k++){const b=k/m,z=k%2===1&&k<m;f.push(b*1.5),v.push(z?1:0),y.push(z?0:k===m?.2:1)}const M=$(t,.16),S=G(e,[1,1,1],.1),g=(k,b)=>.5+.5*Math.cos(l*k*.5+c(k,b));for(let k=0;k<=m;k++){const b=f[k];for(let z=0;z<h;z++){const P=z/h*j,x=g(P,k),A=v[k]===1,C=A?x:0,D=y[k]*(.45+.55*(1-x)),R=u(P,b,C,D),E=p(P,b,C,D),I=.72+.34*q(Math.sin(b),0,1),_=A?$(G(M,S,.55+.45*x),I):$(M,.9+.2*x);s.vert(R,E,_,[0,0,0],0)}}for(let k=0;k<m;k++)for(let b=0;b<h;b++){const z=(b+1)%h,P=k*h+b,x=k*h+z,A=(k+1)*h+b,C=(k+1)*h+z;s.idx.push(P,A,C,P,C,x)}const w=s.pos.length/3;s.vert([0,a*.9,0],[0,1,0],$(M,.8),[0,0,0],0);const T=m*h;for(let k=0;k<h;k++)s.idx.push(T+k,w,T+(k+1)%h);return s.toTemplate("brain")}function Qe(n,t,e,s){const o=new jt,a=4,r=n.range(.75,1.1),i=(l,c,d,m,h)=>{const u=[l[0]+c[0]*d+n.sym()*.03,l[1]+c[1]*d,l[2]+c[2]*d+n.sym()*.015],p=h/(a+1),f=G(t,e,p*.7+.1),v=G(t,e,p*.7+.45),y=h===a-1&&s?s:[0,0,0];if(o.tube(l,u,m,m*.72,3,f,v,p*1.2,p*1.2+.25,[0,0,0],y),h>=a)return;const M=2+(n.next()<.5?1:0);for(let S=0;S<M;S++){const g=.55-h*.06,w=rt([c[0]+n.sym()*g+c[0]*.1,c[1]+n.sym()*.12+.22,c[2]+n.sym()*g*.22]);i(u,w,d*n.range(.7,.84),m*.8,h+1)}};return i([0,-.1,0],rt([0,1,0]),r*.36,.04,0),o.toTemplate("seafan")}function Un(n,t,e){const s=new jt,o=(i,l,c,d,m)=>{const h=n.range(-.9,.9),u=n.range(.14,.3),p=n.range(0,j),f=Math.sin(h)*u,v=Math.cos(h)*u*.55,y=[{t:0,rf:.52,cf:1,inside:!1},{t:.3,rf:.98,cf:1,inside:!1},{t:.58,rf:.94,cf:1,inside:!1},{t:.8,rf:.84,cf:1,inside:!1},{t:1,rf:1,cf:1,inside:!1},{t:.9,rf:.78,cf:.16,inside:!0},{t:.62,rf:.58,cf:.045,inside:!0}],M=y.length,S=y.map(C=>C.t*c-.12),g=$(t,.55),w=G(t,e,.85),T=[],k=[],b=[];for(let C=0;C<M;C++){const{t:D,rf:R,cf:E,inside:I}=y[C],_=S[C],W=i+f*_+Math.sin(D*Math.PI)*.05*Math.cos(p),V=l+v*_+Math.sin(D*Math.PI)*.05*Math.sin(p),H=y[Math.max(0,C-1)],F=y[Math.min(M-1,C+1)],U=S[Math.max(0,C-1)],O=S[Math.min(M-1,C+1)],X=(d*F.rf-d*H.rf)/Math.max(1e-4,O-U),at=I?1:-X,Y=[],it=[],mt=[];for(let wt=0;wt<m;wt++){const ot=wt/m*j,zt=ot*3+p+D*2.2,bt=ot*2-p*1.1+D*1.9,$t=.5+.5*Math.sin(zt),zo=I?.3:1,zs=q((D-.72)*4,0,1),Po=1+zo*(1-.5*zs)*(.26*($t-.5)+.11*Math.sin(bt)),Ps=d*R*Po;Y.push([W+Math.cos(ot)*Ps,_,V+Math.sin(ot)*Ps]);const Ds=Math.cos(ot),Ls=Math.sin(ot),Rs=I?0:(1-.5*zs)*(.26*1.5*Math.cos(zt)+.11*2*Math.cos(bt));let Le=Ds+Ls*Rs*.42,Re=Ls-Ds*Rs*.42;const Is=Math.hypot(Le,Re)||1;Le/=Is,Re/=Is;const Do=rt(I?[-Le,.75,-Re]:[Le,at,Re]);it.push(Do);let xe=G(g,t,q(D*1.8,0,1));xe=G(xe,w,q((D-.78)*5,0,1)),xe=$(xe,E*(.84+.24*$t+.05*Math.sin(bt))),mt.push(xe)}T.push(Y),k.push(it),b.push(mt)}const z=s.pos.length/3;for(let C=0;C<M;C++)for(let D=0;D<m;D++)s.vert(T[C][D],k[C][D],b[C][D],[0,0,0],.04+y[C].t*.5);for(let C=0;C<M-1;C++)for(let D=0;D<m;D++){const R=(D+1)%m,E=z+C*m+D,I=z+C*m+R,_=z+(C+1)*m+D,W=z+(C+1)*m+R;s.idx.push(E,_,W,E,W,I)}const P=M-1,x=S[P]-.05,A=s.vert([i+f*x,x,l+v*x],[0,1,0],[.012,.012,.014],[0,0,0],.42);for(let C=0;C<m;C++){const D=(C+1)%m;s.idx.push(z+P*m+C,A,z+P*m+D)}};o(0,0,n.range(1.05,1.55),n.range(.27,.35),22);const a=n.range(0,j),r=n.range(.24,.4);return o(Math.cos(a)*r,Math.sin(a)*r,n.range(.5,.9),n.range(.17,.24),16),s.toTemplate("sponge")}function qn(n,t=5){const e=new jt,s=6;e.tube([0,-.28,0],[0,.16,0],.3,.13,7,$(N.kelpDark,.42),$(N.kelpDark,.72),0,0,[0,0,0],[0,0,0],{lobes:3,amp:.24,phase:n.range(0,j)});for(let o=0;o<t;o++){const a=n.range(0,j),r=Math.cos(a)*n.range(.04,.36),i=Math.sin(a)*n.range(.04,.36),l=n.range(3.4,6.4)*(o===0?1.12:1),c=n.range(.055,.095),d=n.range(-1.1,1.1),m=n.range(0,j),h=n.range(.1,.28),u=n.range(0,j),p=n.range(0,j),f=e.pos.length/3,v=[],y=[],M=[],S=[];for(let g=0;g<=s;g++){const w=g/s,T=w*l-.2,k=Math.sin(w*6+u)*.055*l*w,b=r+Math.cos(m)*h*l*w*w+Math.cos(m+1.6)*k,z=i+Math.sin(m)*h*l*w*w+Math.sin(m+1.6)*k,P=c*(.26+.95*Math.sin(Math.min(1,w*1.1)*Math.PI)+.22*w),x=d*w*2.6+n.sym()*.08,C=(Math.sin(w*5.5+p)*.75+Math.sin(w*9+p*1.6)*.25)*P*.55,D=Math.cos(x)*P,R=Math.sin(x)*P,E=-Math.sin(x),I=Math.cos(x),_=-C*.75;v.push([[b-D+E*C,T-Math.abs(C)*.1,z-R+I*C],[b+E*_,T+.04*P,z+I*_],[b+D+E*C*.8,T-Math.abs(C)*.08,z+R+I*C*.8]]),M.push(rt([E,.25,I]));const W=G(N.kelpDark,N.kelpMid,q(w*1.4,0,1)),V=G(W,N.kelpGold,q((w-.55)*2,0,1)),H=$(V,.76+.22*Math.sin(w*5.5+p));y.push([H,V,$(H,.9)]),S.push(Math.pow(w,1.35)*1.55)}for(let g=0;g<=s;g++){const w=Math.max(0,g-1),T=Math.min(s,g+1),k=[v[T][1][0]-v[w][1][0],v[T][1][1]-v[w][1][1],v[T][1][2]-v[w][1][2]];for(let b=0;b<3;b++){const z=b===2?1:0,P=b===0?1:2,x=[v[g][P][0]-v[g][z][0],v[g][P][1]-v[g][z][1],v[g][P][2]-v[g][z][2]];let A=rt(ve(x,k));const C=M[g];A[0]*C[0]+A[1]*C[1]+A[2]*C[2]<0&&(A=[-A[0],-A[1],-A[2]]),e.vert(v[g][b],A,y[g][b],[0,0,0],S[g])}}for(let g=0;g<s;g++){const w=f+g*3,T=w+3;e.idx.push(w,T,T+1,w,T+1,w+1,w+1,T+1,T+2,w+1,T+2,w+2)}}return e.toTemplate("kelp")}function Yn(n,t=7){const e=new jt,s=3;for(let o=0;o<t;o++){const a=n.range(0,j),r=Math.cos(a)*n.range(.02,.3),i=Math.sin(a)*n.range(.02,.3),l=n.range(.5,1.15),c=n.range(.035,.06),d=n.range(0,j),m=e.pos.length/3;for(let h=0;h<=s;h++){const u=h/s,p=u*l-.05,f=r+Math.sin(d)*.25*l*u*u,v=i+Math.cos(d)*.25*l*u*u,y=c*(1-.7*u),M=rt([-Math.sin(d),.2,Math.cos(d)]),S=G(N.kelpDark,N.grass,.35+.6*u);e.vert([f-y,p,v],M,S,[0,0,0],Math.pow(u,1.3)*.9),e.vert([f+y,p,v],M,S,[0,0,0],Math.pow(u,1.3)*.9)}for(let h=0;h<s;h++){const u=m+h*2;e.idx.push(u,u+2,u+3,u,u+3,u+1)}}return e.toTemplate("grass")}function Ks(n,t=N.rock){const e=new jt,s=n.range(.5,1.1),o=n.range(.35,.7),a=n.range(.5,1.05),r=n.range(0,j),i=$(t,.5),l=[0,o*.3,0],c=(f,v,y)=>{const M=.17*Math.sin(f*2.3+r)+.12*Math.sin(y*3.7+r*1.7)+.09*Math.sin(v*4.3+f*2.9+r*.6),S=.12*Math.sin(v*7.1+.7*Math.sin(f*3.1+y*2.4+r))+.07*Math.sin(f*7.9+y*2.2+r*.4),g=Math.pow(Math.abs(Math.sin(f*2.7+y*1.9+r*.8)),.5),w=Math.pow(Math.abs(Math.sin(y*4.1-v*2.4+r*1.9)),.45),T=(R,E,I,_,W)=>{const V=q((f*R+v*E+y*I-_)/W,0,1);return V*V*(3-2*V)},k=Math.cos(r),b=Math.sin(r),z=(R,E,I,_,W)=>T(R*k-I*b,E,R*b+I*k,_,W),P=z(.72,.34+.22*Math.sin(r),.56,.34,.14),x=z(-.6,.32,.72,.38,.13),A=z(.28,-.86,.32,.3,.18),C=z(-.3,.55,-.78,.42,.14),D=z(.85,-.1,-.5,.42,.14);return 1+M+S-.16*(1-g)-.1*(1-w)-.34*P-.3*x-.22*A-.24*C-.2*D},d=new gs(1,2),m=d.getAttribute("position"),h=e.pos.length/3,u=.075;for(let f=0;f<m.count;f++){const v=rt([m.getX(f),m.getY(f),m.getZ(f)]),[y,M,S]=v,g=c(y,M,S),w=Math.abs(M)<.9?[0,1,0]:[1,0,0],T=rt(ve(v,w)),k=ve(v,T),b=(U,O)=>c(y+T[0]*U+k[0]*O,M+T[1]*U+k[1]*O,S+T[2]*U+k[2]*O),z=b(u,0),P=b(-u,0),x=b(0,u),A=b(0,-u),C=(z-P)/(2*u),D=(x-A)/(2*u),R=rt([y-(T[0]*C+k[0]*D)*.7,M-(T[1]*C+k[1]*D)*.7,S-(T[2]*C+k[2]*D)*.7]),E=[l[0]+y*s*g,l[1]+M*o*g,l[2]+S*a*g],I=(z+P+x+A)*.25,_=q((I-g)*11,-1,1),W=q(1+.55*_+.3*(g-1),.42,1.3),V=q(.5+.5*Math.sin(y*6.3+S*4.1+r*3),0,1),H=q(.5+.5*Math.sin(y*2.1-S*3.3+r*1.7+M*2.6),0,1);let F=G(i,t,q(.32+.46*M+.28*(g-1),0,1));F=G(F,N.stoneAlgae,V*.24+H*.16),F=G(F,$(N.stoneAlgae,.36),q(_,0,1)*.62),F=$(F,W*(.84+.22*q(M*.5+.5,0,1))),e.vert(E,R,F,[0,0,0],0)}const p=d.getIndex();if(p)for(let f=0;f<p.count;f++)e.idx.push(h+p.getX(f));else for(let f=0;f<m.count;f++)e.idx.push(h+f);return d.dispose(),e.toTemplate("rock")}function Hn(n,t,e,s,o,a=.5){const r=N.stone,i=N.stoneAlgae,l=s;n.tube([e[0],e[1]-.7,e[2]],[e[0],e[1]+.32,e[2]],a*1.34,a*1.26,8,$(r,.55),G(r,i,.35),0,0,[0,0,0]);const c=e[1]+.32;if(o){const h=Math.max(.9,l*t.range(.35,.72)),u=3;for(let p=0;p<u;p++){const f=p/u,v=(p+1)/u,y=a*(1-.08*f),M=a*(1-.08*v);n.tube([e[0]+t.sym()*.02,c+h*f,e[2]+t.sym()*.02],[e[0]+t.sym()*.1*v,c+h*v,e[2]+t.sym()*.1*v],y,M*(p===u-1?.82:1),10,G(r,i,q(.55-f*.9,0,.6)),G(r,i,q(.45-v*.9,0,.5)),0,0)}return}const d=4;for(let h=0;h<d;h++){const u=h/d,p=(h+1)/d,f=a*(1-.1*u)+.03*Math.sin(u*Math.PI),v=a*(1-.1*p)+.03*Math.sin(p*Math.PI);n.tube([e[0],c+l*u,e[2]],[e[0],c+l*p,e[2]],f,v,12,G(r,i,q(.5-u*1.4,0,.55)),G(r,i,q(.45-p*1.4,0,.5)),0,0),n.tube([e[0],c+l*p-.02,e[2]],[e[0],c+l*p+.03,e[2]],v*1.045,v*1.045,12,$(r,.72),$(r,.8),0,0)}const m=c+l;n.tube([e[0],m,e[2]],[e[0],m+.28,e[2]],a*.95,a*1.4,12,r,G(r,i,.18),0,0),n.tube([e[0],m+.28,e[2]],[e[0],m+.5,e[2]],a*1.52,a*1.52,4,$(r,.92),G(r,[1,1,1],.1),0,0)}function Xs(n,t,e,s,o,a){const r=N.bone,i=7;let l=[e[0],e[1],e[2]];for(let c=1;c<=i;c++){const d=c/i,m=d*a,h=e[0]+s*Math.sin(m)*o*(.55+.25*d),u=e[1]+d*o*(1-.32*d)-.35*d*d,p=e[2]+t.sym()*.12*d+d*d*o*.22,f=[h,u,p],v=.15*(1-d*.72)+.035,y=.15*(1-(c+1)/i*.72)+.03,M=G(N.boneDark,r,q(.45+d*.6,0,1)),S=G(N.boneDark,r,q(.45+(d+.1)*.6,0,1));n.tube(l,f,v,y,6,M,S,0,0),l=f}}function js(n,t,e,s,o,a,r){const i=rt(e),l=[t[0]+i[0]*s,t[1]+i[1]*s,t[2]+i[2]*s],c=[t[0]+i[0]*s*.72,t[1]+i[1]*s*.72,t[2]+i[2]*s*.72];n.tube(t,c,o,o*.94,6,G(a,[1,1,1],.15),a,0,0,r,r),n.tube(c,l,o*.94,.008,6,a,G(a,[1,1,1],.4),0,0,r,$(r,.6))}function vo(n,t){let e=0,s=0;for(const u of t){const p=n[u.tpl];e+=p.pos.length/3,s+=p.idx.length}const o=new Float32Array(e*3),a=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e*3),l=new Float32Array(e),c=new Uint32Array(s);let d=0,m=0;for(const u of t){const p=n[u.tpl],f=u.scale??1,v=u.yaw??0,y=u.tiltX??0,M=u.tiltZ??0,S=Math.cos(v),g=Math.sin(v),w=Math.cos(y),T=Math.sin(y),k=Math.cos(M),b=Math.sin(M),z=S*k+g*T*b,P=-S*b+g*T*k,x=g*w,A=w*b,C=w*k,D=-T,R=-g*k+S*T*b,E=g*b+S*T*k,I=S*w,_=u.tint?u.tint[0]:1,W=u.tint?u.tint[1]:1,V=u.tint?u.tint[2]:1,H=u.swayMul??1,F=u.emitMul??1,U=p.pos.length/3;for(let O=0;O<U;O++){const X=p.pos[O*3]*f,at=p.pos[O*3+1]*f,Y=p.pos[O*3+2]*f,it=(d+O)*3;o[it]=z*X+P*at+x*Y+u.x,o[it+1]=A*X+C*at+D*Y+u.y,o[it+2]=R*X+E*at+I*Y+u.z;const mt=p.nor[O*3],wt=p.nor[O*3+1],ot=p.nor[O*3+2];a[it]=z*mt+P*wt+x*ot,a[it+1]=A*mt+C*wt+D*ot,a[it+2]=R*mt+E*wt+I*ot;const zt=.74+.26*Math.min(1,Math.max(0,at*f/1.1+.1));r[it]=p.col[O*3]*_*zt,r[it+1]=p.col[O*3+1]*W*zt,r[it+2]=p.col[O*3+2]*V*zt,i[it]=p.emit[O*3]*F,i[it+1]=p.emit[O*3+1]*F,i[it+2]=p.emit[O*3+2]*F,l[d+O]=p.sway[O]*H}for(let O=0;O<p.idx.length;O++)c[m+O]=p.idx[O]+d;d+=U,m+=p.idx.length}const h=new Xt;return h.setAttribute("position",new K(o,3)),h.setAttribute("normal",new K(a,3)),h.setAttribute("aColor",new K(r,3)),h.setAttribute("aEmit",new K(i,3)),h.setAttribute("aSway",new K(l,1)),h.setIndex(new K(c,1)),h.computeBoundingSphere(),h}function Kn(n){const t=c=>new Ut(n*7919+c*104729+17),e=[],s=c=>(e.push(c),e.length-1),o={staghorn:[],table:[],brain:[],seafan:[],seafanGlow:[],sponge:[],kelp:[],grass:[],rock:[],rockDark:[],staghornGlow:[]};o.staghorn.push(s(Zt(t(1),N.roseBase,N.roseTip,2))),o.staghorn.push(s(Zt(t(2),N.amberBase,N.amberTip,2))),o.staghorn.push(s(Zt(t(3),N.tealBase,N.tealTip,2))),o.staghorn.push(s(Zt(t(4),N.violetBase,N.violetTip,3))),o.staghorn.push(s(Zt(t(5),N.creamBase,N.creamTip,2))),o.staghorn.push(s(Zt(t(6),N.roseBase,N.creamTip,3))),o.staghornGlow.push(s(Zt(t(7),N.tealBase,N.tealTip,2,[.08,1.25,1.8]))),o.staghornGlow.push(s(Zt(t(8),N.violetBase,N.violetTip,2,[.65,.45,1.9]))),[[L(112,96,78),L(166,150,128),L(62,50,40)],[L(74,90,86),L(114,136,130),L(36,48,46)],[L(86,82,96),L(130,124,142),L(44,42,52)],[L(112,84,78),L(160,134,122),L(56,40,38)],[L(120,112,98),L(174,166,150),L(60,54,46)]].forEach((c,d)=>o.table.push(s(Vn(t(20+d),c[0],c[1],c[2])))),[[L(108,112,72),L(172,172,116)],[L(134,94,70),L(198,152,118)],[L(94,104,112),L(156,170,176)],[L(116,84,100),L(180,144,164)]].forEach((c,d)=>o.brain.push(s(On(t(40+d),c[0],c[1])))),[[$(N.fanRed,.45),N.fanRed],[$(N.fanGold,.45),N.fanGold],[$(N.fanViolet,.45),N.fanViolet],[$(N.roseBase,.45),N.roseTip]].forEach((c,d)=>o.seafan.push(s(Qe(t(60+d),c[0],c[1])))),o.seafanGlow.push(s(Qe(t(70),$(N.tealBase,.45),N.glowCyan,[.06,1.3,1.9]))),o.seafanGlow.push(s(Qe(t(71),$(N.violetBase,.45),N.glowViolet,[.75,.45,2]))),[[N.spongeOrange,N.spongeYellow],[N.spongeViolet,L(204,186,216)],[N.spongeYellow,L(224,212,176)],[N.spongeOrange,L(222,184,140)]].forEach((c,d)=>o.sponge.push(s(Un(t(80+d),c[0],c[1]))));for(let c=0;c<3;c++)o.kelp.push(s(qn(t(90+c),5+c*2)));for(let c=0;c<2;c++)o.grass.push(s(Yn(t(95+c),6+c*2)));for(let c=0;c<4;c++)o.rock.push(s(Ks(t(100+c),N.rock)));for(let c=0;c<3;c++)o.rockDark.push(s(Ks(t(110+c),N.rockDark)));return{templates:e,ids:o}}function Kt(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function Jt(n,t){return[n[0]-t[0],n[1]-t[1],n[2]-t[2]]}function pe(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}class ks{pos=[];nor=[];col=[];tail=[];fin=[];phase=[];idx=[];vert(t,e,s,o=0,a=0,r=0){const i=this.pos.length/3;return this.pos.push(t[0],t[1],t[2]),this.nor.push(e[0],e[1],e[2]),this.col.push(s[0],s[1],s[2]),this.tail.push(o),this.fin.push(a),this.phase.push(r),i}tri(t,e,s,o,a,r,i,l,c,d){const m=d??Kt(pe(Jt(e,t),Jt(s,t))),h=this.pos.length/3;this.vert(t,m,o,i[0],l[0],c),this.vert(e,m,a,i[1],l[1],c),this.vert(s,m,r,i[2],l[2],c),this.idx.push(h,h+1,h+2)}quad(t,e,s,o,a,r,i,l,c,d,m){const h=Kt(pe(Jt(e,t),Jt(o,t))),u=this.pos.length/3;this.vert(t,h,a,c[0],d[0],m),this.vert(e,h,r,c[1],d[1],m),this.vert(s,h,i,c[2],d[2],m),this.vert(o,h,l,c[3],d[3],m),this.idx.push(u,u+1,u+2,u,u+2,u+3)}tube(t,e,s,o,a,r,i,l=0,c=0,d=0,m=0,h=0){const u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],p=Math.hypot(u[0],u[1],u[2]);if(p<1e-5)return;const f=[u[0]/p,u[1]/p,u[2]/p],v=Math.abs(f[1])<.92?[0,1,0]:[1,0,0],y=Kt(pe(f,v)),M=pe(f,y),S=this.pos.length/3;for(let g=0;g<2;g++){const w=g===0?t:e,T=g===0?s:o,k=g===0?r:i,b=g===0?c:d,z=g===0?m:h;for(let P=0;P<a;P++){const x=P/a*j,A=Math.cos(x),C=Math.sin(x),D=[y[0]*A+M[0]*C,y[1]*A+M[1]*C,y[2]*A+M[2]*C];this.vert([w[0]+D[0]*T,w[1]+D[1]*T,w[2]+D[2]*T],D,k,b,z,l)}}for(let g=0;g<a;g++){const w=(g+1)%a,T=S+g,k=S+w,b=S+a+g,z=S+a+w;this.idx.push(T,b,z,T,z,k)}}blob(t,e,s,o,a=0,r,i=0,l){const c=new gs(1,s),d=c.getAttribute("position"),m=c.getAttribute("normal"),h=this.pos.length/3;for(let p=0;p<d.count;p++){const f=Kt([d.getX(p),d.getY(p),d.getZ(p)]),v={x:f[0],y:f[1],z:f[2]},y=l?l(v):1,M=[t[0]+f[0]*e[0]*y,t[1]+f[1]*e[1]*y,t[2]+f[2]*e[2]*y],S={x:M[0],y:M[1],z:M[2]},g=Kt([m.getX(p),m.getY(p),m.getZ(p)]);this.vert(M,g,o(v,S),a,r?r(v):0,i)}const u=c.getIndex();if(u)for(let p=0;p<u.count;p++)this.idx.push(h+u.getX(p));else for(let p=0;p<d.count;p++)this.idx.push(h+p);c.dispose()}toTemplate(){return{pos:new Float32Array(this.pos),nor:new Float32Array(this.nor),col:new Float32Array(this.col),tail:new Float32Array(this.tail),fin:new Float32Array(this.fin),phase:new Float32Array(this.phase),idx:new Uint32Array(this.idx),tris:this.idx.length/3}}}function le(n,t){const{L:e,W:s,H:o,back:a,side:r,belly:i,fin:l}=t,c=t.phase??0,d=t.finScale??1,m=7,h=10,u=F=>-e*.5+F*e,p=F=>(s*(.2+.8*Math.sin(Math.PI*q(F,0,1)))*(1-.52*F*F*F)+.012*s)*1,f=F=>o*(.22+.78*Math.sin(Math.PI*q(F,0,1)))*(1-.34*F*F*F)+.012*o,v=F=>o*(.18+.62*Math.sin(Math.PI*q(F,0,1)))*(1-.3*F*F*F)+.012*o,y=(F,U)=>{const O=Math.sin(U),X=O>=0?f(F)*O:v(F)*O;return[p(F)*Math.cos(U),X,u(F)]},M=(F,U)=>{const O=Math.sin(U),X=a,at=r??G(a,i,.55);let Y;O>0?Y=G(G(a,at,.35),X,q(O*1.1,0,1)):Y=G(G(a,at,.55),i,q(-O*1.25-.05,0,1));const it=Math.exp(-Math.pow((O+.1)/.28,2));if(Y=G(Y,G(r,i,.35),it*.35),t.pattern){const mt=t.pattern(F,U);mt&&(Y=mt)}return Y},S=n.pos.length/3,g=.01;for(let F=0;F<=h;F++){const U=F/h;for(let O=0;O<=m;O++){const X=O/m*j,at=y(U,X),Y=y(U,X+.04),it=y(U,X-.04),mt=y(q(U+g,0,1),X),wt=y(q(U-g,0,1),X),ot=Jt(Y,it),zt=Jt(mt,wt);let bt=Kt(pe(ot,zt));ot[0]===0&&ot[1]===0&&ot[2]===0&&(bt=[Math.cos(X),Math.sin(X),0]),(bt[2]>.96||U>.999)&&(bt=Kt([bt[0]*.4,bt[1]*.4,1]));const $t=Math.pow(1-U,1.7)*.92;n.vert(at,bt,M(U,X),$t,0,c)}}const w=m+1;for(let F=0;F<h;F++)for(let U=0;U<m;U++){const O=S+F*w+U,X=O+1,at=O+w,Y=at+1;n.idx.push(O,at,Y,O,Y,X)}const T=S+h*w,k=[0,0,u(1)+e*.035],b=n.vert(k,[0,0,1],M(1,1.5),0,0,c);for(let F=0;F<m;F++)n.idx.push(T+F,b,T+F+1);const z=(t.tailLen??.3)*e,P=o*2.25+.06*e,x=u(0)+.02*e,A=[0,f(0)*.9,x],C=[0,-v(0)*.9,x],D=[0,P*.62,x-z],R=[0,.02,x-z*.58],E=[0,-P*.56,x-z*.92],I=G(l,r,.25),_=G(l,i,.3),W=[1,0,0];n.tri(A,D,R,I,_,I,[.55,1.2,.95],[0,0,0],c,W),n.tri(A,R,C,I,I,I,[.55,.95,.55],[0,0,0],c,W),n.tri(C,E,R,I,_,I,[.55,1.2,.95],[0,0,0],c,W);const V=.56,H=[0,f(V)+o*.62*d,u(V)-e*.16];n.tri([0,f(V)-.01,u(V)+e*.08],H,[0,f(V-.16)-.01,u(V-.16)],I,_,I,[.35,.5,.55],[0,.25,0],c,W);for(const F of[-1,1]){const O=[F*p(.62)*.9,-o*.1,u(.62)],X=[F*p(.62-.12)*.9,-o*.18,u(.62-.14)],at=[F*(p(.62)+s*2.6*d+.03*e),-o*.3,u(.62-.24)];n.tri(O,at,X,G(r,l,.4),_,I,[.4,.75,.45],[0,.95,.1],c)}o>s*1.6&&n.tri([0,-v(.42)+.01,u(.42)],[0,-v(.42)-o*.5,u(.42)-e*.1],[0,-v(.3)+.01,u(.3)],I,_,I,[.45,.55,.6],[0,.2,0],c,W)}const Je={back:L(30,78,116),side:L(160,192,208),belly:L(240,246,246),fin:L(110,146,170)},Xn={back:L(230,74,44),side:L(255,128,88),belly:L(255,184,150),fin:L(255,96,140)},jn={back:L(238,178,22),side:L(252,212,54),belly:L(255,232,118),fin:L(250,206,48)},$n={back:L(26,132,128),side:L(72,188,162),belly:L(232,126,132),fin:L(90,208,184)},Zn={back:L(82,92,100),side:L(140,148,152),belly:L(232,234,230),fin:L(96,104,110)},Yt={back:L(26,40,58),side:L(58,76,96),belly:L(202,212,218),fin:L(214,222,224)};function ts(n){const t=new ks;if(n==="sardine")le(t,{L:.34,W:.05,H:.07,...Je,tailLen:.34,finScale:.8,pattern:e=>Math.sin(e*3)>.86?G(Je.back,Je.side,.3):null});else if(n==="anthias")le(t,{L:.24,W:.05,H:.082,...Xn,tailLen:.36,finScale:1});else if(n==="tang")le(t,{L:.27,W:.036,H:.15,...jn,tailLen:.3,finScale:1.25,pattern:(e,s)=>Math.sin(s)>.25&&e>.55&&Math.sin(e*42)>.7?L(60,46,12):null});else if(n==="parrotfish")le(t,{L:.62,W:.115,H:.17,...$n,tailLen:.3,finScale:1.1,pattern:(e,s)=>e>.86?L(232,216,196):Math.sin(s)>.15&&Math.sin(e*9+s*2)>.72?L(230,108,128):null});else if(n==="shark")le(t,{L:2.7,W:.24,H:.3,...Zn,tailLen:.36,finScale:1.5,pattern:(e,s)=>{const o=Math.sin(s);return e>.02&&e<.2&&o<-.1?L(34,38,42):e>.52&&e<.79&&o>-.05&&o<.55&&Math.sin(e*150)>.3?L(38,44,50):null}});else{const e={L:12.5,W:1.75,H:1.85,...Yt,tailLen:.01,finScale:.1};le(t,{...e,finScale:.25,pattern:(r,i)=>{const l=Math.sin(i);if(l<-.25){const c=.5+.5*Math.sin(i*46);return G(Yt.belly,L(150,166,176),c*.22*(1-r*.4))}return r>.82&&l>.15?G(Yt.back,L(140,152,164),.35):r>.7&&Math.sin(r*190+i*8)>.86?L(196,202,200):null}});const s=-6.25,o=G(Yt.fin,Yt.back,.25),a=G(Yt.fin,Yt.belly,.2);for(const r of[-1,1]){const i=[0,0,s+.3],l=[r*.45,0,s-.2],c=[r*2.6,.04,s-.95],d=[.02*r,0,s-.52],m=[0,1,0];t.tri(i,l,c,o,a,a,[1.35,1.25,1.45],[0,0,0],0,m),t.tri(i,c,d,o,a,o,[1.35,1.45,1.2],[0,0,0],0,m)}for(const r of[-1,1]){const i=[r*1.55,-.45,1.6],l=[r*1.6,-.5,.7],c=[r*3.1,-.85,.4],d=[r*4.6,-1.05,.25],m=G(Yt.fin,Yt.belly,.3),h=L(226,232,232);t.tri(i,l,c,m,m,h,[.25,.25,.2],[0,0,.55],0),t.tri(l,d,c,m,h,h,[.25,.15,.2],[0,1,.55],0)}}return t.toTemplate()}function Qn(){const n=new ks,t=2.35,e=12,s=6,o=L(18,26,40),a=L(64,82,104),r=L(212,220,224),i=L(36,48,66),l=y=>-.25-1.15*y*y,c=y=>1.85*Math.sqrt(Math.max(.04,1-.94*y*y)),d=(y,M,S)=>{const g=c(y),w=l(y)+(M-.5)*2*g,T=Math.abs(y),k=Math.sin(Math.PI*M),b=(S?.2:-.15)*(.35+.65*Math.sqrt(Math.max(0,1-y*y*.96)))*(.4+.6*k),z=.1*(M-.5)*T;return[y*t,b+z,w]},m=(y,M)=>{const S=Math.abs(y),g=Math.exp(-Math.pow((S-(.18+.25*(1-M)))/.07,2))*(M>.42?1:0),w=.5+.5*Math.sin(y*13+M*9)*Math.sin(y*7-M*11);let T=G(o,a,.12+.28*w);return T=G(T,L(150,168,184),g*.55),T=G(T,i,Math.pow(S,3)*.4),T},h=(y,M)=>{const S=Math.abs(y),g=Math.exp(-Math.pow((S-.62)/.09,2))*Math.exp(-Math.pow((M-.5)/.2,2));return G(r,L(96,110,124),g*.5+Math.pow(S,4)*.35)},u=y=>{const M=n.pos.length/3,S=y?m:h;for(let w=0;w<=e;w++){const T=-1+2*w/e;for(let k=0;k<=s;k++){const b=k/s,z=d(T,b,y),P=d(q(T+.01,-1,1),b,y),x=d(q(T-.01,-1,1),b,y),A=d(T,q(b+.02,0,1),y),C=d(T,q(b-.02,0,1),y);let D=Kt(pe(Jt(P,x),Jt(A,C)));y||(D=[-D[0],-D[1],-D[2]]),D[1]*(y?1:-1)<0&&(D=[-D[0],-D[1],-D[2]]);const R=Math.pow(Math.abs(T),1.25),E=.12*Math.pow(Math.abs(T),1.6);n.vert(z,D,S(Math.abs(T)*Math.sign(T),b),E,R,0)}}const g=s+1;for(let w=0;w<e;w++)for(let T=0;T<s;T++){const k=M+w*g+T,b=k+g,z=k+1,P=b+1;y?n.idx.push(k,b,P,k,P,z):n.idx.push(k,P,b,k,z,P)}};u(!0),u(!1);for(const y of[-1,1]){const M=[y*.34,0,1.15],S=[y*.42,-.06,1.9];n.tube(M,S,.11,.035,5,G(o,a,.3),i,0,.05,.15,.1,.4)}const p=[0,.02,-1.35],f=[0,.05,-2.5],v=[.05,-.02,-3.9];return n.tube(p,f,.055,.03,5,o,i,0,.2,.55,0,0),n.tube(f,v,.03,.008,5,i,i,0,.55,1,0,0),n.toTemplate()}function Jn(){const n=new ks,t=L(104,86,48),e=L(58,48,28),s=L(164,142,82),o=L(116,108,70),a=L(168,156,108);n.blob([0,.08,0],[.52,.26,.68],2,i=>{if(i.y<-.2)return G(L(204,194,158),L(140,132,102),.4);const l=.5+.5*Math.sin(i.x*9.5)*Math.sin(i.z*8.5+i.x*3),c=Math.pow(q(Math.abs(i.z),0,1),2.2);let d=G(e,t,q(i.y*.8+.3+l*.4,0,1));return d=G(d,s,Math.pow(l,2)*.55+c*.25),d},0,void 0,0,i=>1+.035*Math.sin(i.x*10)*Math.sin(i.z*9)),n.tube([0,.04,.55],[0,.12,.86],.13,.115,6,o,G(o,a,.4),0,.05,.1,0,0),n.blob([0,.14,.98],[.135,.115,.185],1,i=>G(G(o,a,.45),L(214,204,170),q(-i.y*.6+.1,0,.7)),.08),n.tube([0,.02,-.62],[0,-.02,-.9],.07,.02,5,o,ta(o),0,.1,.3,0,0);const r=(i,l,c,d,m,h,u,p)=>{const f=[i*c,-.04,l+h*.5],v=[i*c,-.05,l-h*.5],y=[i*(c+d),-.09,l+m+h*.18],M=[i*(c+d),-.1,l+m-h*.22],S=G(o,a,.3),g=G(a,s,.4);n.quad(f,v,M,y,S,S,g,g,[.1,.1,.2,.2],[u,u,p,p],0)};return r(1,.34,.44,.95,-.35,.34,.15,1),r(-1,.34,.44,.95,-.35,.34,.15,1),r(1,-.5,.3,.5,-.42,.26,.15,.85),r(-1,-.5,.3,.5,-.42,.26,.15,.85),n.toTemplate()}function ta(n){return $(n,.5)}function ea(n){const t=new Ut(n*911+5),e=[],s=[],o=[],a=[],r=[],i=[],l=[],c=(m,h,u,p,f,v)=>{const y=e.length/3;return e.push(m[0],m[1],m[2]),s.push(h[0],h[1],h[2]),o.push(u[0],u[1],u[2]),a.push(p[0],p[1],p[2]),r.push(f),i.push(v),y},d=3+t.int(2);for(let m=0;m<d;m++){const h=m===0?0:t.range(-1.5,1.5),u=m===0?0:t.range(-1.5,1.5),p=m===0?0:t.range(-.9,.9),f=t.range(.3,.5),v=f*t.range(.8,1.05),y=t.range(0,j),M=t.next()<.3,S=M?L(236,176,168):L(146,202,228),g=M?[.95,.42,.62]:[.14,.85,1.35],w=5,T=10,k=e.length/3;for(let x=0;x<=w;x++){const A=x/w;for(let C=0;C<=T;C++){const D=C/T*j,R=f*Math.sin(A*Math.PI*.5)+.001,E=v*Math.cos(A*Math.PI*.5)*.95+.02,I=A*Math.PI*.5,_=Kt([Math.cos(D)*Math.cos(I),Math.sin(I),Math.sin(D)*Math.cos(I)]),W=Math.pow(A,2.5),V=G(S,[.85,.95,1],.3*(1-A)),H=[g[0]*(.25+W*1.3),g[1]*(.25+W*1.3),g[2]*(.25+W*1.3)];c([h+Math.cos(D)*R,p+E,u+Math.sin(D)*R],_,V,H,y,0)}}const b=T+1;for(let x=0;x<w;x++)for(let A=0;A<T;A++){const C=k+x*b+A,D=C+1,R=C+b,E=R+1;l.push(C,R,E,C,E,D)}const z=e.length/3;for(let x=0;x<=2;x++){const A=x/2;for(let C=0;C<=T;C++){const D=C/T*j,R=f*.92*A,E=v*.35*(1-A*A)-.02;c([h+Math.cos(D)*R,p+E,u+Math.sin(D)*R],[0,-1,0],G(S,[1,1,1],.3),[g[0]*.5,g[1]*.5,g[2]*.5],y,0)}}for(let x=0;x<2;x++)for(let A=0;A<T;A++){const C=z+x*b+A,D=C+1,R=C+b,E=R+1;l.push(C,E,R,C,D,E)}const P=9;for(let x=0;x<P;x++){const A=x/P*j+t.range(-.15,.15),C=f*t.range(.62,.98),D=t.range(1,1.9),R=h+Math.cos(A)*C,E=u+Math.sin(A)*C,I=4,_=e.length/3,W=t.range(.018,.032),V=G(S,[1,1,1],.25),H=[g[0]*.7,g[1]*.7,g[2]*.7];for(let F=0;F<=I;F++){const U=F/I,O=p-.02-U*D,X=W*(1-U*.55),at=.05*Math.sin(U*5+x)*U,Y=U;c([R-X,O,E+at],[1,0,0],V,H,y,Y),c([R+X,O,E+at],[1,0,0],V,H,y,Y)}for(let F=0;F<I;F++){const U=_+F*2;l.push(U,U+2,U+3,U,U+3,U+1)}}for(let x=0;x<4;x++){const A=x/4*j+.4,C=f*.35,D=t.range(.6,1.1),R=e.length/3,E=h+Math.cos(A)*C,I=u+Math.sin(A)*C,_=3;for(let W=0;W<=_;W++){const V=W/_,H=p-.03-V*D,F=.075*f*(1-V*.65)*2.2;c([E-F,H,I],[1,0,0],G(S,[1,1,1],.45),[g[0]*.45,g[1]*.45,g[2]*.45],y,V*.85),c([E+F,H,I],[1,0,0],G(S,[1,1,1],.45),[g[0]*.45,g[1]*.45,g[2]*.45],y,V*.85)}for(let W=0;W<_;W++){const V=R+W*2;l.push(V,V+2,V+3,V,V+3,V+1)}}}return{pos:new Float32Array(e),nor:new Float32Array(s),col:new Float32Array(o),emit:new Float32Array(a),phase:new Float32Array(r),tent:new Float32Array(i),idx:new Uint32Array(l),tris:l.length/3}}function sa(n,t,e,s,o=0){const a=new Ut(t),r=n.pos.length/3,i=n.idx.length,l=new Float32Array(r*e*3),c=new Float32Array(r*e*3),d=new Float32Array(r*e*3),m=new Float32Array(r*e),h=new Float32Array(r*e),u=new Float32Array(r*e),p=new Uint32Array(i*e);for(let v=0;v<e;v++){const[y,M,S]=a.unit(),g=Math.cbrt(a.next()),w=y*s[0]*g,T=M*s[1]*g*.8,k=S*s[2]*g,b=o+a.range(-.55,.55),z=a.range(-.12,.12),P=a.range(.82,1.18),x=a.range(0,j),A=Math.cos(b),C=Math.sin(b),D=Math.cos(z),R=Math.sin(z),E=A,I=C*R,_=C*D,W=0,V=D,H=-R,F=-C,U=A*R,O=A*D,X=v*r;for(let Y=0;Y<r;Y++){const it=n.pos[Y*3]*P,mt=n.pos[Y*3+1]*P,wt=n.pos[Y*3+2]*P,ot=(X+Y)*3;l[ot]=E*it+I*mt+_*wt+w,l[ot+1]=W*it+V*mt+H*wt+T,l[ot+2]=F*it+U*mt+O*wt+k;const zt=n.nor[Y*3],bt=n.nor[Y*3+1],$t=n.nor[Y*3+2];c[ot]=E*zt+I*bt+_*$t,c[ot+1]=W*zt+V*bt+H*$t,c[ot+2]=F*zt+U*bt+O*$t,d[ot]=n.col[Y*3],d[ot+1]=n.col[Y*3+1],d[ot+2]=n.col[Y*3+2],m[X+Y]=n.tail[Y]*(n.tail[Y]>.05||Math.abs(wt)>.05,1),h[X+Y]=n.fin[Y],u[X+Y]=x+n.phase[Y]*.2}const at=v*i;for(let Y=0;Y<i;Y++)p[at+Y]=n.idx[Y]+X}const f=new Xt;return f.setAttribute("position",new K(l,3)),f.setAttribute("normal",new K(c,3)),f.setAttribute("aColor",new K(d,3)),f.setAttribute("aTail",new K(m,1)),f.setAttribute("aFin",new K(h,1)),f.setAttribute("aPhase",new K(u,1)),f.setIndex(new K(p,1)),f.computeBoundingSphere(),f}function Ne(n){const t=new Xt;return t.setAttribute("position",new K(n.pos,3)),t.setAttribute("normal",new K(n.nor,3)),t.setAttribute("aColor",new K(n.col,3)),t.setAttribute("aTail",new K(n.tail,1)),t.setAttribute("aFin",new K(n.fin,1)),t.setAttribute("aPhase",new K(n.phase,1)),t.setIndex(new K(n.idx,1)),t.computeBoundingSphere(),t}function oa(n){const t=new Xt;return t.setAttribute("position",new K(n.pos,3)),t.setAttribute("normal",new K(n.nor,3)),t.setAttribute("aColor",new K(n.col,3)),t.setAttribute("aEmit",new K(n.emit,3)),t.setAttribute("aPhase",new K(n.phase,1)),t.setAttribute("aTent",new K(n.tent,1)),t.setIndex(new K(n.idx,1)),t.computeBoundingSphere(),t}const oe={sardines:{fish:"sardine",count:78,spread:[2.6,1,3.3],look:{swimSpeed:14,swayAmp:.065,finAmp:.03,rimColor:[.36,.56,.72],specStrength:1.25,specPower:64}},anthias:{fish:"anthias",count:58,spread:[1.7,.85,1.7],look:{swimSpeed:15,swayAmp:.05,finAmp:.03,rimColor:[.72,.28,.14],specStrength:.8,specPower:42}},tang:{fish:"tang",count:12,spread:[1.5,.65,1.5],look:{swimSpeed:11,swayAmp:.055,finAmp:.05,rimColor:[.85,.64,.14],specStrength:.85,specPower:40}},parrotfish:{fish:"parrotfish",count:5,spread:[1.9,.55,1.9],look:{swimSpeed:9,swayAmp:.09,finAmp:.06,rimColor:[.2,.58,.52],specStrength:.95,specPower:36}}},$s={manta:{swimSpeed:1.55,swayAmp:.14,finAmp:.62,rimColor:[.26,.42,.58],specStrength:.7,specPower:30},shark:{swimSpeed:2.7,swayAmp:.36,finAmp:.14,rimColor:[.36,.46,.56],specStrength:.6,specPower:28},turtle:{swimSpeed:1.85,swayAmp:.05,finAmp:.3,rimColor:[.42,.36,.2],specStrength:.4,specPower:22},whale:{swimSpeed:1.05,swayAmp:.95,finAmp:.55,rimColor:[.22,.44,.62],specStrength:.5,specPower:20}};class na{single=new Map;schoolMats=new Map;singleMats=new Map;jellyMat;jellyGeos;geos;constructor(t){for(const i of Object.keys(oe))this.schoolMats.set(i,_s(t,oe[i].look)),this.single.set(oe[i].fish,ts(oe[i].fish));for(const i of Object.keys($s))this.singleMats.set(i,_s(t,$s[i]));this.jellyMat=cn(t),this.jellyGeos=[11,23,37,51].map(i=>oa(ea(i)));const e=new Map;for(const i of Object.keys(oe)){const l=oe[i].fish;e.has(l)||e.set(l,this.single.get(l))}const s=ts("shark"),o=ts("whale"),a=Qn(),r=Jn();this.geos={shark:Ne(s),whale:Ne(o),manta:Ne(a),turtle:Ne(r)}}makeSchool(t,e){const s=oe[t],o=this.single.get(s.fish),a=sa(o,e,s.count,s.spread),r=new Tt(a,this.schoolMats.get(t));return r.matrixAutoUpdate=!0,r}makeSingle(t){const e=this.geos[t],s=new Tt(e,this.singleMats.get(t));return s.frustumCulled=!1,s}makeJelly(t){const e=new Tt(this.jellyGeos[t%this.jellyGeos.length],this.jellyMat);return e.renderOrder=5,e}}function Zs(n,t){return`${n},${t}`}const es=n=>n|0;function xt(n,t,e,s,o){return de(n^49734321,es(t)*73856093+es(s)*83492791,es(e)*19349663,o)}const aa={reef:{staghorn:11,table:6,brain:6,seafan:7,sponge:6,kelp:0,grass:8,rock:6,glow:0},kelp:{staghorn:4,table:1,brain:3,seafan:6,sponge:5,kelp:28,grass:7,rock:6,glow:0},dropoff:{staghorn:6,table:2,brain:4,seafan:13,sponge:11,kelp:4,grass:4,rock:9,glow:0},abyss:{staghorn:0,table:0,brain:0,seafan:0,sponge:12,kelp:0,grass:0,rock:10,glow:22},vents:{staghorn:0,table:0,brain:0,seafan:0,sponge:9,kelp:0,grass:0,rock:10,glow:16}},Be={staghorn:6,staghornGlow:2,table:5,brain:4,seafan:4,seafanGlow:2,sponge:4,kelp:3,grass:2,rock:4,rockDark:3};function Ts(n,t,e,s=1){const o=Ft,a=x=>Math.max(0,Math.round(x*s)),r=n*o,i=t*o,l=r+o/2,c=i+o/2,d=Ms(l,c,e),m=-nt(l,c,e),h=aa[d],u=[],p=[],f=Math.abs(l)<60&&Math.abs(c)<60;let v=0;const y=(x,A,C,D,R,E,I,_,W)=>{for(let V=0;V<A;V++){v++;const H=r+(.05+.9*xt(e,n,t,v,11))*o,F=i+(.05+.9*xt(e,n,t,v,12))*o;if(Math.hypot(H,F)<3.2)continue;const U=nt(H,F,e),O=-U;if(O<R||O>E||Ze(H,F,e)>D)continue;const X=Math.floor(xt(e,n,t,v,13)*Be[x])%Be[x];u.push({kind:x,x:H,y:U-.05,z:F,yaw:xt(e,n,t,v,14)*Math.PI*2,scale:I+(_-I)*xt(e,n,t,v,15),variant:X,tint:Math.floor(xt(e,n,t,v,16)*3)%3,species:C})}};if(y("staghorn",a(h.staghorn),"staghorn",.5,3,60,.75,1.55),y("table",a(h.table),"staghorn",.55,3,70,.7,1.45),y("brain",a(h.brain),"staghorn",.6,3,80,.75,1.6),y("seafan",a(h.seafan),"seafan",.65,5,130,.8,1.5),y("sponge",a(h.sponge),"sponge",.6,5,400,.75,1.5),y("kelp",a(h.kelp),"kelp",.55,12,78,.9,1.45),y("grass",a(h.grass),void 0,.4,4,40,.8,1.4),y("rock",a(h.rock),void 0,1,2,800,.6,1.9),h.glow>0&&(y("staghornGlow",Math.ceil(h.glow*.5*s),"staghorn",.6,60,800,.8,1.5),y("seafanGlow",Math.floor(h.glow*.5*s),"seafan",.65,60,800,.9,1.6),y("rockDark",a(2),void 0,1,60,800,.7,2)),d==="vents"&&y("rockDark",a(3),void 0,1,100,800,.7,2.2),Math.abs(l-o/2)<120&&Math.abs(c-o/2)<120){const x=new Ut(e*17+911),A=(D,R,E,I,_,W)=>{if(Math.floor(D/o)!==n||Math.floor(R/o)!==t)return;const V=nt(D,R,e);-V>44||u.push({kind:E,x:D,y:V-.06,z:R,yaw:x.range(0,Math.PI*2),scale:I,variant:_,tint:x.int(3),species:W})},C=[[-5.8,4,2.1],[6.2,3.4,2.2],[-8.8,8.8,2.4],[8.8,8,2.4],[-3.8,12.4,2.2],[4.2,13.2,2.4],[-12.2,15.4,2.2],[12.2,14.2,2.2],[-1.4,20.5,2.3],[7.4,21.5,2.2],[-9.2,23,2.4],[-16.5,7.5,2.2],[16.2,8.6,2.2],[1.8,29,2.6],[-6,31,2.4],[12,29.5,2.4],[-13,-3,2],[13.5,-1.5,2],[-18,22,2.3],[19,21,2.3]];for(const[D,R,E]of C){const I=x.next()<.45;A(D,R,I?"table":"brain",I?1.55+x.next()*.5:1.4+x.next()*.6,x.int(I?5:4),"staghorn");const _=5+x.int(3),W=x.range(0,Math.PI*2);for(let V=0;V<_;V++){const H=V/_*Math.PI*2+W+x.sym()*.3,F=E*(.5+x.next()*.6),U=D+Math.cos(H)*F,O=R+Math.sin(H)*F,X=x.next();X<.34?A(U,O,"staghorn",1.15+x.next()*.8,x.int(6),"staghorn"):X<.5?A(U,O,"seafan",1.3+x.next()*.65,x.int(4),"seafan"):X<.64?A(U,O,"sponge",1.15+x.next()*.6,x.int(4),"sponge"):X<.78?A(U,O,"brain",1+x.next()*.6,x.int(4),"staghorn"):X<.9?A(U,O,"table",1.05+x.next()*.5,x.int(5),"staghorn"):A(U,O,"rock",1+x.next()*.8,x.int(4))}for(let V=0;V<3;V++){const H=x.range(0,Math.PI*2),F=E*(1.05+x.next()*.5);A(D+Math.cos(H)*F,R+Math.sin(H)*F,"grass",1.1+x.next()*.7,x.int(2))}}}const M=new Ut(e*31+(n+512)*977+(t+512)*1319+4241),S={staghorn:[3,85,.75],brain:[3,100,.85],table:[3,90,.8],seafan:[5,220,.85],sponge:[3,600,.85],kelp:[10,95,.8],grass:[3,70,.85],rock:[1,800,.95],rockDark:[1,800,.95],staghornGlow:[45,800,.85],seafanGlow:[45,800,.85]},g=(x,A,C,D,R)=>{if(A<r+1.5||A>r+o-1.5||C<i+1.5||C>i+o-1.5||Math.hypot(A,C)<3.6)return;const E=S[x]??[1,800,.9],I=nt(A,C,e),_=-I;if(_<E[0]||_>E[1]||Ze(A,C,e)>E[2])return;const W=Be[x];u.push({kind:x,x:A,y:I-.05,z:C,yaw:M.range(0,Math.PI*2),scale:D,variant:Math.floor(M.next()*W)%W,tint:M.int(3),species:R})},w=Math.max(.35,s),T=(x,A,C,D)=>{for(const[R,E,I,_,W]of D){const V=Math.round(E*w);for(let H=0;H<V;H++){const F=M.range(0,Math.PI*2),U=C*Math.sqrt(M.next());g(R,x+Math.cos(F)*U,A+Math.sin(F)*U,I+M.next()*(_-I),W)}}};if(d==="kelp")for(let x=0;x<4;x++){const A=r+(.12+.76*M.next())*o,C=i+(.12+.76*M.next())*o;T(A,C,5,[["kelp",4,1,1.5,"kelp"],["kelp",2,.8,1.25,"kelp"],["seafan",1,.85,1.35,"seafan"],["sponge",1,.9,1.4,"sponge"],["grass",1,.9,1.35,void 0]])}else if(d==="dropoff")for(let x=0;x<4;x++){const A=r+(.12+.76*M.next())*o,C=i+(.12+.76*M.next())*o;T(A,C,4.4,[["seafan",2,.9,1.45,"seafan"],["sponge",2,.9,1.4,"sponge"],["kelp",1,.9,1.4,"kelp"],["staghorn",1,.8,1.3,"staghorn"],["brain",1,.8,1.25,"staghorn"],["rock",1,.9,1.55,void 0]])}else if(d==="abyss")for(let x=0;x<6;x++){const A=r+(.12+.76*M.next())*o,C=i+(.12+.76*M.next())*o;T(A,C,5.2,[["seafanGlow",3,.9,1.45,"seafan"],["staghornGlow",3,.85,1.35,"staghorn"],["sponge",2,.9,1.45,"sponge"],["rockDark",2,1,1.65,void 0],["rock",1,1,1.6,void 0]])}else if(d==="vents")for(let x=0;x<5;x++){const A=r+(.12+.76*M.next())*o,C=i+(.12+.76*M.next())*o;T(A,C,4.8,[["rockDark",2,.95,1.65,void 0],["rock",1,.95,1.55,void 0],["sponge",2,.9,1.45,"sponge"],["seafanGlow",2,.85,1.3,"seafan"],["staghornGlow",2,.8,1.25,"staghorn"]])}for(const x of Pe){if(x.x<r||x.x>=r+o||x.z<i||x.z>=i+o)continue;const A=[[11.5,5,[["staghorn",1,.85,1.3,"staghorn"],["seafan",1,.9,1.35,"seafan"],["sponge",1,.85,1.3,"sponge"],["brain",1,.85,1.25,"staghorn"],["grass",1,.9,1.25,void 0]]],[17,6,[["table",1,.8,1.25,"staghorn"],["brain",1,.85,1.3,"staghorn"],["rock",1,.8,1.4,void 0],["grass",1,.9,1.3,void 0]]]];for(const[C,D,R]of A)for(let E=0;E<D;E++){const I=E/D*Math.PI*2+M.range(-.2,.2),_=C*M.range(.86,1.18),W=x.x+Math.sin(I)*_,V=x.z+Math.cos(I)*_;for(const[H,F,U,O,X]of R){const at=Math.round(F*w);for(let Y=0;Y<at;Y++)g(H,W+M.sym()*2,V+M.sym()*2,U+M.next()*(O-U),X)}}}f&&xt(e,n,t,900,3)<.9&&[["seafan","seafan",.9],["sponge","sponge",.95],["staghorn","staghorn",1.1]].forEach(([A,C,D],R)=>{for(let E=0;E<4;E++){const I=r+(.15+.7*xt(e,n,t,950+R,10+E))*o,_=i+(.15+.7*xt(e,n,t,950+R,20+E))*o;if(Math.hypot(I,_)<7)continue;const W=nt(I,_,e);if(!(-W>40||Ze(I,_,e)>.5)){u.push({kind:A,x:I,y:W-.05,z:_,yaw:xt(e,n,t,960+R,31)*Math.PI*2,scale:D,variant:R%Math.max(1,Be[A]-1),tint:R%3,species:C});break}}});const k=(x,A)=>xt(e,n,t,500+x,A)+0,b=(x,A,C,D)=>{const R=l+(k(A,52)-.5)*o*.7,E=c+(k(A,53)-.5)*o*.7,I=nt(R,E,e),_=C[0]+(C[1]-C[0])*k(A,54),W=Math.floor(k(A,55)*3)%3;p.push({kind:x,x:R,y:Math.min(-1.6,I+_),z:E,scale:D,phase:k(A,56)*Math.PI*2,variant:W})},z=(x,A)=>k(x,57)<A;d==="reef"?(z(1,.52)&&b("anthias",1,[2.2,5],1),z(2,.32)&&b("tang",2,[1.4,3.4],1),z(3,.26)&&b("parrotfish",3,[1.2,3],1),z(4,.22)&&b("sardines",4,[2.5,6],1),z(5,.13)&&b("turtle",5,[1.5,3.2],1),z(6,.07)&&b("jelly",6,[2.2,4.5],1)):d==="kelp"?(z(1,.5)&&b("sardines",1,[2.4,6],1),z(2,.16)&&b("shark",2,[4,8],1),z(3,.16)&&b("turtle",3,[1.6,3.4],1),z(4,.16)&&b("anthias",4,[2,4],1),z(5,.13)&&b("jelly",5,[2.4,5],1)):d==="dropoff"?(z(1,.2)&&b("shark",1,[5,10],1),z(2,.15)&&b("manta",2,[5,9],1),z(3,.24)&&b("jelly",3,[3,7],1),z(4,.16)&&b("sardines",4,[3.5,8],1),z(5,.05)&&b("turtle",5,[2,4],1)):d==="abyss"?(z(1,.62)&&b("jelly",1,[3,9],1.5),z(2,.07)&&b("shark",2,[6,12],1.15),z(3,.06)&&b("manta",3,[6,11],1.1)):(z(1,.4)&&b("jelly",1,[3,8],1.4),z(2,.06)&&b("shark",2,[6,12],1.1));let P=null;if(xt(e,n,t,700,7)<.035){const x=l+(xt(e,n,t,701,8)-.5)*o*.55,A=c+(xt(e,n,t,702,9)-.5)*o*.55,C=nt(x,A,e);P={x,y:q(C+1.5,-760,-1.2),z:A}}return{cx:n,cz:t,biome:d,depth:m,items:u,life:p,relic:P}}const ia=14,te=ia*Ft,Pe=[{key:"hero-shrine",kind:"shrine",x:26,z:-19},{key:"hero-colonnade",kind:"colonnade",x:-15,z:45}];function cs(n,t,e){if(de(e,n,t,901)>.62)return null;const s=de(e,n,t,902),o=(n+.2+.6*de(e,n,t,903))*te,a=(t+.2+.6*de(e,n,t,904))*te,r=nt(o,a,e),i=-r;let l;return i>165?l=s<.55?"vents":s<.8?"whalefall":"shrine":i>52?(l=s<.3?"whalefall":s<.6?"colonnade":s<.82?"shrine":"vents",l==="vents"&&(l="colonnade")):l=s<.55?"colonnade":"shrine",{key:`lm:${n},${t}`,gx:n,gz:t,kind:l,x:o,y:r,z:a,seed:Math.floor(de(e,n,t,905)*1e9),hero:!1}}function Ue(n,t){return{key:n.key,gx:Math.floor(n.x/te),gz:Math.floor(n.z/te),kind:n.kind,x:n.x,y:nt(n.x,n.z,t),z:n.z,seed:t*13+n.x*7+n.z*3,hero:!0}}const ls=(()=>{const n=new Fo(.24,0);return n.scale(1,1.65,1),n.computeBoundingSphere(),n})(),hs=new ho({color:new At(4.6,2.15,.5)});function ra(n,t){const e=n.toTemplate("landmark"),s=vo([e],[{tpl:0,x:0,y:0,z:0}]),o=new Tt(s,t);return o.frustumCulled=!0,o}function ss(n,t,e,s,o,a,r,i,l,c,d){n.blob([e,s,o],[a,r,i],2,m=>{const h=.5+.5*Math.sin(m.x*2.7+d)*Math.cos(m.z*2.3-d)+.25*Math.sin(m.y*3.6+d*2.1),u=G(l,c,Math.max(0,m.y)**1.6*.55+h*.25),p=.5+.5*Math.sin(m.x*7.3+m.y*5.1+d*1.3)*Math.cos(m.z*6.1-m.y*3.3+d);return $(u,.58+.42*h+.22*p)},void 0,void 0,m=>1+.19*Math.sin(m.x*2.5+d)*Math.cos(m.z*2.1-d*.7)+.13*Math.sin(m.y*3.3+d*1.7)+.11*Math.sin(m.z*5.4+m.x*3.9+d*.6)+.07*Math.sin(m.x*8.1+m.y*6.3+d*1.9))}function ca(n,t,e,s){const o=new Ut(t),a=new jt,r=new Mt;let i=null;const l=[];let c=14;if(n==="colonnade"){c=15;const h=8.4,u=9,p=new Set([o.int(u),o.int(u)]);p.size<2&&p.add((o.int(u)+3)%u);const f=[],v=[],y=[];for(let S=0;S<u;S++){const g=S/u*j+.2,w=Math.cos(g)*h,T=Math.sin(g)*h,k=s(w,T),b=p.has(S),z=b?2.2:4.5+o.range(0,1.7);Hn(a,o,[w,k+.12,T],z,b,.52),v.push(w),y.push(T),f.push(k+.12+.32+z+.5)}for(let S=0;S<u;S++){const g=(S+1)%u;if(p.has(S)||p.has(g)||o.next()>.62)continue;const w=o.range(.1,.3);a.tube([v[S],f[S]+w,y[S]],[v[g],f[g]+w+o.range(-.18,.18),y[g]],.48,.46,4,G(N.stone,N.stoneAlgae,.25),G(N.stone,N.stoneAlgae,.35))}for(let S=0;S<4;S++){const g=o.range(0,j),w=o.range(3.2,10.5),T=Math.cos(g)*w,k=Math.sin(g)*w,b=s(T,k),z=o.range(0,j),P=o.range(1.1,1.8),x=T+Math.cos(z)*P,A=k+Math.sin(z)*P;a.tube([T,b+.36,k],[x,s(x,A)+.4,A],.42,.4,10,G(N.stone,N.stoneAlgae,.55),N.stoneAlgae)}const M=s(0,0);a.tube([0,M-.6,0],[0,M+.28,0],2.3,2.15,16,$(N.stone,.6),G(N.stone,N.stoneAlgae,.4)),a.tube([0,M+.28,0],[0,M+.5,0],1.7,1.62,16,G(N.stone,N.stoneAlgae,.35),N.stone),i=new Z(0,M+2.1,0)}else if(n==="vents"){c=17;const h=6;for(let p=0;p<h;p++){const f=p/h*j+o.range(-.4,.4),v=p===0?.4:o.range(2,7.2),y=Math.cos(f)*v,M=Math.sin(f)*v;let S=s(y,M);const g=p===0?o.range(6.2,7.4):o.range(2.6,5.4),w=p===0?6:4,T=p===0?1.15:o.range(.6,.95);let k=y,b=M,z=S-.8;for(let A=0;A<w;A++){const C=A/w,D=(A+1)/w,R=T*(1-.66*C)*(1+.35*Math.sin(C*Math.PI)),E=T*(1-.66*D)*(1+.35*Math.sin(D*Math.PI)),I=(g+.8)/w,_=o.sym()*.34*(.3+D),W=o.sym()*.34*(.3+D),V=k+_,H=b+W,F=A===w-1?S+g:z+I,U=G(G(N.basalt,N.ochre,.15+.3*C),N.pale,Math.pow(C,2.2)*.5),O=G(G(N.basalt,N.ochre,.15+.3*D),N.pale,Math.pow(D,2.2)*.5);a.tube([k,z,b],[V,F,H],R,E,8,U,O),k=V,b=H,z=F}const P=T*.34*1.6;a.tube([k,z-.35,b],[k,z+.12,b],P*1.25,P*1.05,8,G(N.pale,N.ochre,.35),N.pale),a.tube([k,z+.14,b],[k,z-.55,b],P*.82,P*.45,8,[.02,.02,.02],[.02,.02,.02],0,0,[2.8,.85,.14],[.25,.05,.01]),l.push(new Z(k,z+.1,b));const x=4+o.int(5);for(let A=0;A<x;A++){const C=o.range(0,j),D=T*o.range(.9,1.9),R=y+Math.cos(C)*D,E=M+Math.sin(C)*D,I=s(R,E)-.1,_=o.range(.55,1.15),W=o.range(-.14,.14);a.tube([R,I,E],[R+W,I+_,E+o.sym()*.12],.04,.034,4,It(196,188,168),It(226,214,190)),a.tube([R+W,I+_,E+o.sym()*.03],[R+W*1.1,I+_+.16,E+o.sym()*.03],.05,.035,4,It(206,42,44),It(236,72,60),0,0,[.4,.05,.03],[.55,.06,.04])}}s(0,0);for(let p=0;p<7;p++){const f=o.range(0,j),v=o.range(2.5,9),y=Math.cos(f)*v,M=Math.sin(f)*v;ss(a,o,y,s(y,M)+.2,M,o.range(.35,.9),o.range(.25,.6),o.range(.35,.9),N.basalt,N.ochre,o.range(0,9))}const u=l[0];i=new Z(u.x+1.9,s(u.x+1.9,u.z)+1.7,u.z+.6)}else if(n==="whalefall"){c=14;for(let v=0;v<11;v++){const y=v/10,M=-5.2+y*11,S=Math.sin(y*Math.PI*1.15-.4)*1.15,g=s(M,S),w=.62-.3*y+.1*Math.sin(y*Math.PI),T=G(N.boneDark,N.bone,.35+.5*y+.15*Math.sin(v*2.3));a.blob([M,g+w*.62,S],[w*.72,w*.86,w*1.02],1,k=>$(T,.72+.36*Math.max(0,k.y)),void 0,0),a.tube([M,g+w*1.2,S],[M-.22,g+w*1.2+.6+w*.5,S+o.sym()*.1],.11,.045,5,T,N.bone)}const h=8;for(let v=0;v<h;v++){const y=v/(h-1),M=-3.9+y*7.8,S=Math.sin((M+5.2)/11*Math.PI*1.15-.4)*1.15,g=s(M,S),w=2.1+1.25*Math.sin(y*Math.PI)+o.range(-.15,.15);Xs(a,o,[M,g+.5,S],1,w,1.75+o.range(0,.35)),Xs(a,o,[M,g+.5,S],-1,w*o.range(.88,1.04),1.75+o.range(0,.35))}const u=-7,p=Math.sin((-7+5.2)/11*Math.PI*1.15-.4)*1.15,f=s(u,p);a.blob([u,f+.85,p],[1.75,.75,.72],2,v=>$(G(N.boneDark,N.bone,.55+.3*v.y),.82+.25*Math.sin(v.x*5)),void 0,0,v=>1+.1*Math.sin(v.x*3.3+v.z*2.7));for(const v of[-1,1])a.tube([u-1.3,f+.45,p+v*.5],[u+2.2,f+.28,p+v*.62],.16,.09,6,N.bone,G(N.bone,N.boneDark,.4));for(let v=0;v<3;v++){const y=-3+v*3.2+o.sym(),M=o.sym()*2.5;a.blob([y,s(y,M)+.06,M],[o.range(1.2,2.2),.12,o.range(1,1.8)],1,S=>$(It(212,206,186),.45+.25*S.y),void 0,0)}for(let v=0;v<5;v++){const y=o.range(0,j),M=o.range(3.5,8.5),S=Math.cos(y)*M,g=Math.sin(y)*M,w=o.range(0,j),T=o.range(.6,1.3);a.tube([S,s(S,g)+.14,g],[S+Math.cos(w)*T,s(S+Math.cos(w)*T,g+Math.sin(w)*T)+.16,g+Math.sin(w)*T],.1,.04,5,N.boneDark,N.bone)}i=new Z(.3,s(.3,2.3)+1.25,2.3)}else{c=13,ss(a,o,-2.05,s(-2.05,-.1)+1.4,-.1,1.75,2.25,1.6,It(96,102,114),It(142,150,166),1.7),ss(a,o,2.2,s(2.2,.2)+1.28,.2,1.65,2,1.5,It(88,94,106),It(132,140,156),4.1);const h=s(0,.4);a.blob([0,h+.15,.55],[1.45,.55,1.15],1,f=>$(It(108,112,122),.6+.3*Math.max(0,f.y)),void 0,0);const u=[.16,.8,1.16],p=[1.45,.66,.13];for(let f=0;f<22;f++){const v=o.range(0,j),y=o.range(.2,1),M=[Math.cos(v)*(1-y*.5),y+.18,Math.sin(v)*(1-y*.5)+.45],S=Math.cos(v)*o.range(.05,.85),g=h+.3+o.range(0,.9),w=.65+Math.sin(v)*o.range(.05,.55),T=f%5===0;js(a,[S,g,w],M,o.range(.75,2.35),o.range(.08,.2),T?It(255,196,110):N.crystal,T?p:u)}for(let f=0;f<10;f++){const v=o.range(0,j),y=o.range(2.4,4.6),M=Math.cos(v)*y,S=Math.sin(v)*y;js(a,[M,s(M,S)-.1,S],[o.sym()*.6,1,o.sym()*.6],o.range(.45,1.05),o.range(.07,.13),N.crystal,[.09,.46,.68])}i=new Z(0,h+1.85,1.05)}const d=ra(a,e);r.add(d);let m=null;return i&&(m=new Tt(ls,hs),m.position.copy(i),r.add(m)),{group:r,relic:m,relicLocal:i,emitters:l,radius:c}}function It(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}const Qs=[[1,1,1],[1.07,1,.93],[.93,1,1.08]],Js={anthias:{rx:3.4,ry:.7,rz:2.8,speed:.3,bank:.05},sardines:{rx:5,ry:.9,rz:4,speed:.27,bank:.08},tang:{rx:3.6,ry:.6,rz:3,speed:.24,bank:.05},parrotfish:{rx:3,ry:.5,rz:2.6,speed:.22,bank:.1}},la={manta:{rx:[10,15],ry:1.4,rz:[7,11],speed:.25,bank:.3,radius:15},shark:{rx:[11,17],ry:2,rz:[8,13],speed:.36,bank:.22,radius:14},turtle:{rx:[3.5,6],ry:.6,rz:[3,5.5],speed:.2,bank:.14,radius:11},jelly:{rx:[1.2,2.6],ry:1.1,rz:[1.2,2.6],speed:.22,bank:0,radius:6.5}};class ha{scene=new co;shared;seed;life;kit;terrainMat;kitMat;cells=new Map;landmarks=new Map;heroes=[];collected=new Set;landmarkMat;chunkRadius=3;density=1;constructor(t,e,s,o=1){this.shared=t,this.seed=e,this.chunkRadius=s,this.density=o,this.kit=Kn(e),this.life=new na(t),this.terrainMat=tn(t),this.kitMat=Ws(t,1),this.landmarkMat=Ws(t,0),this.buildHeroes()}buildHeroes(){const t=(e,s,o,a,r,i,l,c,d,m,h,u)=>{const p=this.createEntity(e,this.seed+s.length*131,h,s,o,a,r,i,l,c,d,m,u,!0);p&&this.heroes.push(p)};t("manta","hero:manta",[-4,-4.9,20],8,1,6,.24,-1,1.15,1,0,.3),t("whale","hero:whale",[30,-8.5,92],30,1.1,20,.06,1,2.6,1,0,.06),t("turtle","hero:turtle",[7,-7.2,17],4.4,.6,5.4,.2,1,.4,1,0,.14),t("anthias","hero:anthias",[-3.5,-7.4,11],3,.6,2.5,.3,1,.5,1,0,.05),t("sardines","hero:sardines",[5.5,-5.4,30],4.6,.8,3.8,.26,-1,1.9,1,0,.08),t("tang","hero:tang",[9.5,-6.6,22],3.4,.5,2.8,.24,1,4,1,0,.05),t("parrotfish","hero:parrotfish",[2.2,-7.3,15],2.8,.4,2.4,.22,-1,2.2,1,0,.1),this.updateEntities(0)}createEntity(t,e,s,o,a,r,i,l,c,d,m,h,u,p){let f,v=!1;t==="sardines"||t==="anthias"||t==="tang"||t==="parrotfish"?(f=this.life.makeSchool(t,e),v=!0):t==="jelly"?f=this.life.makeJelly(s):f=this.life.makeSingle(t),f.rotation.order="YXZ",h!==1&&f.scale.setScalar(h),f.frustumCulled=t==="jelly"||v;const y=p&&t==="manta"?15:p&&t==="whale"?26:ze.get(t)?.radius??8,M={kind:t,speciesId:t,id:o,mesh:f,anchor:new Z(a[0],a[1],a[2]),rx:r,ry:i,rz:l,speed:c,dir:d,phase:m,bank:u,radius:y,ownGeo:v,hero:p};return this.scene.add(f),M}setStreaming(t,e,s){const o=e!==this.density;this.chunkRadius=t,this.density=e;const a=Math.floor(s.x/Ft),r=Math.floor(s.z/Ft);for(const[i,l]of this.cells){const c=Math.max(Math.abs(l.cx-a),Math.abs(l.cz-r));(o||c>t)&&this.dropCell(i)}}update(t,e,s=2,o=!1){const a=this.chunkRadius,r=Math.floor(t.x/Ft),i=Math.floor(t.z/Ft);for(const[p,f]of this.cells)Math.max(Math.abs(f.cx-r),Math.abs(f.cz-i))>a+1&&this.dropCell(p);const l=[];for(let p=-a;p<=a;p++)for(let f=-a;f<=a;f++){const v=r+f,y=i+p;this.cells.has(Zs(v,y))||l.push([v,y,f*f+p*p])}l.sort((p,f)=>p[2]-f[2]);const c=o?l.length:Math.min(s,l.length);for(let p=0;p<c;p++)this.buildCell(l[p][0],l[p][1]);const d=new Map;for(const p of Pe){const f=Ue(p,this.seed);Math.hypot(f.x-t.x,f.z-t.z)<620&&d.set(f.key,f)}const m=Math.floor(t.x/te),h=Math.floor(t.z/te);for(let p=-1;p<=1;p++)for(let f=-1;f<=1;f++){const v=cs(m+p,h+f,this.seed);v&&Math.hypot(v.x-t.x,v.z-t.z)<580&&d.set(v.key,v)}for(const[p,f]of this.landmarks){const v=Math.hypot(f.site.x-t.x,f.site.z-t.z);!d.has(p)&&v>720&&this.dropLandmark(p)}let u=0;for(const[p,f]of d)if(!this.landmarks.has(p)){if(!o&&u>=1)break;this.buildLandmarkSite(f),u++}this.updateEntities(e)}updateEntities(t){const e=s=>{const o=s.mesh,a=s.phase+t*s.speed*s.dir;if(s.kind==="jelly"){o.position.set(s.anchor.x+Math.cos(a)*s.rx,s.anchor.y+Math.sin(t*.35+s.phase)*s.ry,s.anchor.z+Math.sin(a)*s.rz),o.rotation.y=t*.06+s.phase;return}const r=Math.cos(a),i=Math.sin(a);o.position.set(s.anchor.x+r*s.rx,s.anchor.y+Math.sin(t*.42+s.phase*1.3)*s.ry,s.anchor.z+i*s.rz);const l=-i*s.rx*s.dir,c=r*s.rz*s.dir;o.rotation.y=Math.atan2(l,c),o.rotation.x=Math.sin(t*.3+s.phase)*.06,o.rotation.z=Math.sin(a*2+s.phase)*s.bank*s.dir};for(const s of this.heroes)e(s);for(const s of this.cells.values())for(const o of s.entities)e(o);for(const s of this.cells.values()){const o=s.relic;o&&(o.mesh.position.y=o.baseY+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}for(const s of this.landmarks.values()){const o=s.relic;o&&s.build.relic&&s.build.relicLocal&&(o.mesh.position.y=s.build.relicLocal.y+Math.sin(t*1.4+o.phase)*.13,o.mesh.rotation.y=t*.9+o.phase)}}buildCell(t,e){const s=Zs(t,e);if(this.cells.has(s))return;const o=t*Ft+Ft/2,a=e*Ft+Ft/2,r=Math.hypot(o,a)<330?1.45:1,i=Ts(t,e,this.seed,this.density*r),l=_n(t,e,this.seed),c=new Tt(l,this.terrainMat);c.matrixAutoUpdate=!1,c.updateMatrix(),this.scene.add(c);let d=null;if(i.items.length>0){const u=i.items.map(f=>{const v=this.kit.ids[f.kind],y=v[f.variant%v.length],M=f.kind==="rock"||f.kind==="rockDark";return{tpl:y,x:f.x,y:f.y,z:f.z,yaw:f.yaw,scale:f.scale,tint:Qs[f.tint]??Qs[0],swayMul:M?0:1}}),p=vo(this.kit.templates,u);d=new Tt(p,this.kitMat),d.matrixAutoUpdate=!1,d.updateMatrix(),this.scene.add(d)}const m=[];i.life.forEach((u,p)=>{const f=t*73856093^e*19349663^p*83492791^this.seed;let v,y,M,S,g;if(u.kind in Js){const k=Js[u.kind];v=k.rx,y=k.ry,M=k.rz,S=k.speed,g=k.bank}else{const k=la[u.kind];v=k.rx[0]+(k.rx[1]-k.rx[0])*((f>>>8)%100)/100,M=k.rz[0]+(k.rz[1]-k.rz[0])*((f>>>16)%100)/100,y=k.ry,S=k.speed,g=k.bank}const w=f&1?-1:1,T=this.createEntity(u.kind,f,u.variant,`cell:${s}:${p}`,[u.x,u.y,u.z],v,y,M,S,w,u.phase,u.scale,g,!1);T&&m.push(T)});let h=null;if(i.relic){const u=new Tt(ls,hs.clone());u.position.set(i.relic.x,i.relic.y,i.relic.z);const p=`relic:cell:${s}`;u.visible=!this.collected.has(p),this.scene.add(u),h={mesh:u,baseY:i.relic.y,x:i.relic.x,y:i.relic.y,z:i.relic.z,id:p,phase:t*1.3+e*2.1}}this.cells.set(s,{cx:t,cz:e,key:s,plan:i,terrain:c,scatter:d,entities:m,relic:h})}dropCell(t){const e=this.cells.get(t);if(e){this.scene.remove(e.terrain),e.terrain.geometry.dispose(),e.scatter&&(this.scene.remove(e.scatter),e.scatter.geometry.dispose());for(const s of e.entities)this.scene.remove(s.mesh),s.ownGeo&&s.mesh.geometry.dispose();e.relic&&(this.scene.remove(e.relic.mesh),e.relic.mesh.material.dispose()),this.cells.delete(t)}}buildLandmarkSite(t){if(this.landmarks.has(t.key))return;const e=(r,i)=>nt(t.x+r,t.z+i,this.seed)-t.y,s=ca(t.kind,t.seed,this.landmarkMat,e);s.group.position.set(t.x,t.y,t.z),this.scene.add(s.group);let o=null;if(s.relic&&s.relicLocal){const r=`relic:${t.key}`;s.relic.material=hs.clone(),s.relic.visible=!this.collected.has(r),o={mesh:s.relic,baseY:s.relicLocal.y,id:r,phase:t.seed%6.28}}const a=ys.get(t.kind);this.landmarks.set(t.key,{site:t,build:s,relic:o,radius:a?.radius??20})}dropLandmark(t){const e=this.landmarks.get(t);e&&(this.scene.remove(e.build.group),e.build.group.traverse(s=>{if(s.isMesh){const o=s;o.geometry!==ls&&o.geometry.dispose()}}),this.landmarks.delete(t))}ensureLandmark(t){this.buildLandmarkSite(t)}discoverablesNear(t,e,s,o=38){const a=[],r=(i,l,c,d,m,h,u)=>{const p=Math.hypot(d-t,m-e,h-s);p<=o+u&&a.push({id:i,speciesId:l,kind:c,x:d,y:m,z:h,radius:u,dist:p})};for(const i of this.heroes)r(i.id,i.speciesId,"species",i.mesh.position.x,i.mesh.position.y,i.mesh.position.z,i.radius);for(const i of this.cells.values()){const l=new Set;for(const c of i.plan.items){if(!c.species||l.has(c.species))continue;l.add(c.species);const d=ze.get(c.species);d&&r(`sp:${i.key}:${c.species}`,c.species,"species",c.x,c.y+.8,c.z,d.radius)}for(const c of i.entities)r(c.id,c.speciesId,"species",c.mesh.position.x,c.mesh.position.y,c.mesh.position.z,c.radius);i.relic&&!this.collected.has(i.relic.id)&&r(i.relic.id,"relic","relic",i.relic.x,i.relic.mesh.position.y,i.relic.z,3.4)}for(const i of this.landmarks.values()){r(`lm:${i.site.key}`,i.site.kind,"landmark",i.site.x,i.site.y+2.5,i.site.z,i.radius);const l=i.relic;l&&i.build.relic&&i.build.relicLocal&&!this.collected.has(l.id)&&r(l.id,"relic","relic",i.site.x+i.build.relicLocal.x,i.site.y+l.mesh.position.y,i.site.z+i.build.relicLocal.z,3.2)}return a.sort((i,l)=>i.dist-l.dist),a}collectRelic(t){this.collected.add(t);for(const e of this.cells.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1);for(const e of this.landmarks.values())e.relic&&e.relic.id===t&&(e.relic.mesh.visible=!1)}markCollected(t){for(const e of t)this.collected.add(e)}ventEmitters(){const t=[];for(const e of this.landmarks.values())e.site.kind==="vents"&&e.build.emitters.forEach((s,o)=>{t.push({x:e.site.x+s.x,y:e.site.y+s.y,z:e.site.z+s.z,strength:o===0?1.4:1,seed:e.site.seed+o*17})});return t}findLandmark(t,e,s){let o=null,a=1/0;const r=c=>{if(!c||c.kind!==t)return;const d=Math.hypot(c.x-e,c.z-s);d<a&&(a=d,o=c)};for(const c of Pe)r(Ue(c,this.seed));const i=Math.floor(e/te),l=Math.floor(s/te);for(let c=0;c<=6;c++)for(let d=-c;d<=c;d++)for(let m=-c;m<=c;m++)Math.max(Math.abs(m),Math.abs(d))===c&&r(cs(i+m,l+d,this.seed));return o}stats(){let t=this.heroes.length,e=0;for(const s of this.cells.values())t+=s.entities.length,e+=s.plan.items.length;return{cells:this.cells.size,landmarks:this.landmarks.size,entities:t,scatterInstances:e}}}const Ge=95;class ua{surface;surfaceMat;shafts;shaftsMat;plankton;planktonMat;constructor(t,e,s,o=7){this.surfaceMat=un(t);const a=new lo(1500,1500,1,1);if(a.rotateX(-Math.PI/2),this.surface=new Tt(a,this.surfaceMat),this.surface.frustumCulled=!1,this.surface.renderOrder=-2,s>0){const h=new Ut(o*53+9),u=new No;u.setAttribute("position",new K(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),u.setIndex([0,1,2,0,2,3]);const p=new Float32Array(s*2),f=new Float32Array(s*4);for(let v=0;v<s;v++)p[v*2]=h.range(-Ge,Ge),p[v*2+1]=h.range(-Ge,Ge),f[v*4]=h.range(2.4,5.6),f[v*4+1]=h.range(44,76),f[v*4+2]=h.range(0,1),f[v*4+3]=h.range(-.22,.22);u.setAttribute("aBase",new Bs(p,2)),u.setAttribute("aParams",new Bs(f,4)),u.instanceCount=s,this.shaftsMat=fn(t),this.shafts=new Tt(u,this.shaftsMat),this.shafts.frustumCulled=!1,this.shafts.renderOrder=3}else this.shafts=null,this.shaftsMat=null;this.planktonMat=gn(t);const r=new Xt,i=new Ut(o*191+3),l=new Float32Array(e*3),c=new Float32Array(e*3),d=new Float32Array(e),m=new Float32Array(e);for(let h=0;h<e;h++){l[h*3]=i.range(-23,23),l[h*3+1]=i.range(-23,23),l[h*3+2]=i.range(-23,23);const u=i.next()<.16;if(m[h]=u?1:0,d[h]=u?i.range(.016,.04):i.range(.012,.05),u){const p=i.next()<.25;c[h*3]=p?.42:.1,c[h*3+1]=.62,c[h*3+2]=p?.9:.78}else{const p=i.range(.55,.95);c[h*3]=.72*p,c[h*3+1]=.88*p,c[h*3+2]=1*p}}r.setAttribute("position",new K(l,3)),r.setAttribute("aColor",new K(c,3)),r.setAttribute("aSize",new K(d,1)),r.setAttribute("aKind",new K(m,1)),r.boundingSphere=new uo(new Z,1e9),this.plankton=new po(r,this.planktonMat),this.plankton.frustumCulled=!1,this.plankton.renderOrder=4}addTo(t){t.add(this.surface),this.shafts&&t.add(this.shafts),t.add(this.plankton)}update(t,e,s,o){if(this.surface.position.set(t.position.x,0,t.position.z),this.surface.updateMatrix(),this.shaftsMat){const a=Math.exp(-Math.max(0,e)*.042);this.shaftsMat.uniforms.uShaftAlpha.value=.62*a*(o?.6:1),this.shafts&&(this.shafts.visible=a>.02)}this.planktonMat.uniforms.uDiveOn.value=s}}class da{points;max;pos;col;size;alpha;kind;vx;vy;vz;life;maxLife;grow;seed;cursor=0;rng=new Ut(90210);geo;attrPos;attrCol;attrSize;attrAlpha;active=0;constructor(t,e=520){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.kind=new Float32Array(e),this.vx=new Float32Array(e),this.vy=new Float32Array(e),this.vz=new Float32Array(e),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.seed=new Float32Array(e),this.geo=new Xt,this.attrPos=new K(this.pos,3),this.attrCol=new K(this.col,3),this.attrSize=new K(this.size,1),this.attrAlpha=new K(this.alpha,1),this.attrPos.setUsage(Ee),this.attrCol.setUsage(Ee),this.attrSize.setUsage(Ee),this.attrAlpha.setUsage(Ee),this.geo.setAttribute("position",this.attrPos),this.geo.setAttribute("aColor",this.attrCol),this.geo.setAttribute("aSize",this.attrSize),this.geo.setAttribute("aAlpha",this.attrAlpha),this.geo.setAttribute("aKind",new K(this.kind,1)),this.geo.boundingSphere=new uo(new Z,1e9);const s=bn(t);this.points=new po(this.geo,s),this.points.frustumCulled=!1,this.points.renderOrder=7}spawn(t,e,s,o,a,r,i,l,c,d,m,h,u=1,p=0){const f=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos[f*3]=e,this.pos[f*3+1]=s,this.pos[f*3+2]=o,this.col[f*3]=d,this.col[f*3+1]=m,this.col[f*3+2]=h,this.size[f]=l,this.alpha[f]=u,this.kind[f]=t,this.vx[f]=a,this.vy[f]=r,this.vz[f]=i,this.life[f]=c,this.maxLife[f]=c,this.grow[f]=p,this.seed[f]=this.rng.next()*100,this.active=Math.min(this.max,this.active+1)}bubble(t,e,s,o=0,a=.8,r=0,i=.2,l=5){this.spawn(0,t,e,s,o+this.rng.sym()*.15,a+this.rng.range(-.1,.25),r+this.rng.sym()*.15,i,l,.55,.82,.95,.85,.04)}bubbleBurst(t,e,s,o,a=0,r=.6,i=0,l=.7){for(let c=0;c<o;c++)this.bubble(t+this.rng.sym()*.15,e+this.rng.sym()*.12,s+this.rng.sym()*.15,a+this.rng.sym()*l,r+this.rng.range(0,.6),i+this.rng.sym()*l,this.rng.range(.1,.3),this.rng.range(2.5,5))}sparks(t,e,s,o,a=[1.4,.85,.3]){for(let r=0;r<o;r++){const[i,l,c]=this.rng.unit(),d=this.rng.range(.6,2.4);this.spawn(2,t,e,s,i*d,l*d+.5,c*d,this.rng.range(.14,.34),this.rng.range(.9,2),a[0],a[1],a[2],.95,-.04)}}smokeAcc=new Map;feedVents(t,e,s,o,a,r){for(const i of t){if(Math.hypot(i.x-e,i.y-s,i.z-o)>85)continue;let c=this.smokeAcc.get(i.seed)??0;for(c+=a*13*i.strength;c>=1;){c-=1;const d=this.rng.sym()*.22,m=this.rng.sym()*.22,h=this.rng.next()<.35,u=this.rng.range(4.5,8),p=h?.21:.05,f=h?.12:.062,v=h?.075:.082;this.spawn(1,i.x+d,i.y+.1,i.z+m,this.rng.sym()*.12+Math.sin(r*.4+i.seed)*.1,this.rng.range(1.1,2.1),this.rng.sym()*.12+Math.cos(r*.33+i.seed)*.1,this.rng.range(.62,1.12),u,p,f,v,h?.55:.46,.28),this.rng.next()<.12&&this.spawn(2,i.x+d,i.y+.2,i.z+m,this.rng.sym()*.3,this.rng.range(1,2.2),this.rng.sym()*.3,.12,1.6,2.2,.75,.2,.9,0)}this.smokeAcc.set(i.seed,c)}}update(t){if(this.active===0)return;let e=!1;for(let s=0;s<this.max;s++){if(this.life[s]<=0){this.alpha[s]!==0&&(this.alpha[s]=0);continue}e=!0,this.life[s]-=t;const o=this.kind[s],a=1-Math.max(0,this.life[s])/this.maxLife[s],r=this.seed[s];if(o===0){const i=Math.sin(this.life[s]*5.2+r)*.34;this.vx[s]*=1-1.6*t,this.vz[s]*=1-1.6*t,this.vy[s]+=(1.15-this.vy[s])*Math.min(1,t*2.2),this.pos[s*3]+=(this.vx[s]+i*.35)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(this.life[s]*4.1+r)*.2)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*12)*Math.min(1,(1-a)*6)*.8,this.pos[s*3+1]>-.05&&(this.life[s]=0)}else o===1?(this.vy[s]+=(.35- -this.vy[s])*0,this.vy[s]*=1-.22*t,this.pos[s*3]+=(this.vx[s]+Math.sin(a*5+r)*.16)*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=(this.vz[s]+Math.cos(a*4+r)*.16)*t,this.size[s]+=this.grow[s]*t,this.alpha[s]=Math.min(1,a*7)*Math.pow(Math.max(0,1-a),1.3)*.55):(this.vx[s]*=1-2.2*t,this.vy[s]=this.vy[s]*(1-2*t)+.15*t,this.vz[s]*=1-2.2*t,this.pos[s*3]+=this.vx[s]*t,this.pos[s*3+1]+=this.vy[s]*t,this.pos[s*3+2]+=this.vz[s]*t,this.alpha[s]=Math.pow(Math.max(0,1-a),1.6));this.life[s]<=0&&(this.alpha[s]=0)}e||(this.active=0),this.attrPos.needsUpdate=!0,this.attrCol.needsUpdate=!0,this.attrSize.needsUpdate=!0,this.attrAlpha.needsUpdate=!0}}function Et(n,t,e){const s=o=>Math.pow(o/255,2.2);return[s(n),s(t),s(e)]}class pa{group=new Mt;legL=new Mt;legR=new Mt;kneeL=new Mt;kneeR=new Mt;finL=new Mt;finR=new Mt;armL=new Mt;armR=new Mt;foreL=new Mt;foreR=new Mt;torso=new Mt;head=new Mt;handLight=new Bo;kitMat;lensMat;computerMat;lightPos=new Z;lightDir=new Z(0,0,1);disposables=[];constructor(t){this.group.rotation.order="YXZ";const e=(P,x={})=>({color:P,...x}),s={wetsuit:e(Et(25,34,47),{rimColor:[.2,.42,.58],rimStrength:.18,specStrength:.14,specPower:32}),suitPanel:e(Et(16,70,88),{rimColor:[.2,.5,.58],rimStrength:.22,specStrength:.26,specPower:36}),bcd:e(Et(44,50,58),{rimColor:[.24,.42,.52],rimStrength:.24,specStrength:.3,specPower:30}),bcdTrim:e(Et(150,108,44),{rimColor:[.4,.34,.2],rimStrength:.2,specStrength:.3,specPower:30}),skin:e(Et(192,138,102),{rimColor:[.4,.3,.22],rimStrength:.14,specStrength:.18,specPower:22}),tank:e(Et(86,94,98),{rimColor:[.3,.42,.5],rimStrength:.16,specStrength:.5,specPower:46}),metal:e(Et(164,172,180),{rimColor:[.5,.58,.66],rimStrength:.35,specStrength:.75,specPower:64}),rubber:e(Et(16,18,22),{rimColor:[.18,.28,.36],rimStrength:.26,specStrength:.26,specPower:30}),glass:e(Et(26,86,104),{rimColor:[.45,.9,1],rimStrength:.85,specStrength:1,specPower:90}),fins:e(Et(16,58,86),{rimColor:[.2,.5,.68],rimStrength:.07,specStrength:.03,specPower:90}),finsTip:e(Et(34,104,132),{rimColor:[.26,.56,.72],rimStrength:.06,specStrength:.03,specPower:90})};this.lensMat=Vs(t,{color:[.015,.022,.03],emissive:[0,0,0],rimStrength:.7}),this.computerMat=Vs(t,{color:[.01,.02,.03],emissive:[.12,1.1,1.5],rimStrength:.1}),this.kitMat=An(t),this.disposables.push(this.kitMat,this.lensMat,this.computerMat);const o=(P,x,A,C=0,D=0,R=0)=>{const E=!A.isMaterial,I=new Tt(x,E?this.kitMat:A);return E&&(I.userData.look=A),I.position.set(C,D,R),P.add(I),this.disposables.push(x),I},a=(P,x,A,C,D,R,E,I=1,_=1)=>{const W=o(P,new Xe(x,A,6,14),C,D,R,E);return W.rotation.x=Math.PI/2,W.scale.set(I,1,_),W};this.group.add(this.torso),a(this.torso,.165,.34,s.wetsuit,0,0,.14,1.15,.86),a(this.torso,.178,.2,s.bcd,0,.012,.22,1.18,.95);for(const P of[-1,1])o(this.torso,new Pt(.035,.11,.24),s.suitPanel,P*.2,0,.2);for(const P of[-1,1]){o(this.torso,new _t(.084,14,10),s.bcd,P*.19,.02,.355).scale.set(1,.8,1.06);const A=o(this.torso,new Pt(.052,.024,.3),s.rubber,P*.105,.168,.2);A.rotation.x=.06}o(this.torso,new Pt(.3,.035,.045),s.bcdTrim,0,-.158,.3),o(this.torso,new Pt(.05,.045,.055),s.metal,.04,-.17,.3),o(this.torso,new Gt(.13,.018,6,16,Math.PI*.95),s.rubber,-.16,-.06,.26).rotation.set(Math.PI/2,.25,.5);const i=o(this.torso,new Dt(.024,.024,.05,10),s.metal,-.17,-.165,.36);i.rotation.x=Math.PI/2,a(this.torso,.152,.14,s.wetsuit,0,-.005,-.16,1.14,.88),o(this.torso,new Gt(.17,.028,8,22),s.rubber,0,-.004,-.13).scale.set(1.12,.88,1),o(this.torso,new Pt(.062,.042,.06),s.metal,0,-.155,-.13);for(const P of[-1,1]){const x=o(this.torso,new Xe(.036,.07,4,10),s.bcd,P*.185,-.02,-.13);x.rotation.x=Math.PI/2}o(this.torso,new Pt(.31,.026,.32),s.bcd,0,.162,.19);for(const P of[-1,1]){a(this.torso,.058,.56,s.tank,P*.074,.226,.14,1,1);for(const R of[.05,.3])o(this.torso,new Gt(.062,.01,6,16),s.metal,P*.074,.226,R).scale.set(1,1,1.4);const x=o(this.torso,new Dt(.0595,.0595,.026,14),s.rubber,P*.074,.226,-.02);x.rotation.x=Math.PI/2;const A=o(this.torso,new Dt(.022,.026,.07,10),s.metal,P*.074,.226,.498);A.rotation.x=Math.PI/2;const C=o(this.torso,new Dt(.029,.029,.018,12),s.metal,P*.074,.226,.538);C.rotation.x=Math.PI/2;const D=o(this.torso,new Dt(.013,.013,.022,8),s.rubber,P*.074,.226,.54);D.rotation.x=Math.PI/2}const c=o(this.torso,new Dt(.018,.018,.105,10),s.metal,0,.226,.5);c.rotation.z=Math.PI/2;const d=o(this.torso,new Dt(.032,.028,.082,12),s.metal,0,.276,.5);d.rotation.x=Math.PI/2,o(this.torso,new Dt(.042,.042,.03,14),s.rubber,0,.279,.496),o(this.torso,new Gt(.16,.017,6,20,Math.PI*.95),s.rubber,.12,.16,.51).rotation.set(Math.PI/2,.5,Math.PI*.42),this.head.position.set(0,.03,.575),this.torso.add(this.head),a(this.head,.056,.05,s.wetsuit,0,-.005,-.06,1.1,.95),o(this.head,new _t(.118,20,16),s.wetsuit,0,.005,0).scale.set(.94,.98,1.08),o(this.head,new _t(.07,14,12),s.skin,0,-.04,.06).scale.set(1,.82,.9),o(this.head,new Gt(.082,.018,8,24),s.rubber,0,.012,.1).scale.set(1.16,.84,1.15),o(this.head,new _t(.092,20,14),s.glass,0,.012,.088).scale.set(1.1,.78,.62);const v=o(this.head,new Pt(.13,.024,.03),s.rubber,0,.085,.085);v.rotation.x=-.25,o(this.head,new Gt(.121,.015,6,20),s.rubber,0,.012,-.012).scale.set(.97,.95,1.2);const M=o(this.head,new Dt(.032,.027,.07,12),s.metal,.015,-.062,.112);M.rotation.x=Math.PI/2;const S=o(this.head,new Dt(.024,.03,.04,10),s.rubber,.015,-.062,.155);S.rotation.x=Math.PI/2,o(this.head,new Gt(.085,.014,6,14,Math.PI*.8),s.rubber,.075,-.03,.02).rotation.set(.9,.5,.9);const w=(P,x,A)=>{x.position.set(P*.21,.012,.365),this.torso.add(x),o(x,new _t(.07,14,10),s.bcd,0,.004,0).scale.set(1.04,.88,1.05),a(x,.048,.19,s.wetsuit,0,0,.13,1,1);const D=o(x,new Pt(.022,.05,.13),s.suitPanel,P*.04,0,.13);D.rotation.z=P*.2,o(x,new _t(.05,12,10),s.wetsuit,0,0,.26),x.add(A),A.position.set(0,0,.26),a(A,.042,.19,s.wetsuit,0,0,.115,1,1),o(A,new Gt(.045,.013,6,14),s.suitPanel,0,0,.215).scale.set(1.05,1.05,1.6),o(A,new _t(.05,14,10),s.rubber,0,0,.275).scale.set(.92,.72,1.25),o(A,new Xe(.017,.036,4,8),s.rubber,P*-.04,-.012,.262).rotation.set(.5,0,P*.9)};w(1,this.armR,this.foreR),w(-1,this.armL,this.foreL);const T=o(this.foreR,new Dt(.032,.028,.15,14),s.metal,0,-.022,.4);T.rotation.x=Math.PI/2,o(this.foreR,new Gt(.034,.01,6,14),s.rubber,0,-.022,.36).scale.set(1,1,1.8);const b=o(this.foreR,new Dt(.05,.036,.06,14),s.rubber,0,-.022,.49);b.rotation.x=Math.PI/2,o(this.foreR,new Go(.044,18),this.lensMat,0,-.022,.522),this.foreR.add(this.handLight),this.handLight.position.set(0,-.022,.54),o(this.foreL,new Pt(.072,.036,.05),this.computerMat,0,.048,.19),o(this.foreL,new Pt(.082,.018,.03),s.rubber,0,.045,.19);const z=(P,x,A,C)=>{x.position.set(P*.095,-.03,-.2),this.torso.add(x),a(x,.074,.24,s.wetsuit,0,0,-.165,1.06,1);const D=o(x,new Pt(.03,.13,.2),s.suitPanel,P*.06,.005,-.16);D.rotation.z=P*.25,x.add(A),A.position.set(0,0,-.33),o(A,new _t(.07,12,10),s.suitPanel,0,.015,0).scale.set(.92,.78,1.08),a(A,.056,.22,s.wetsuit,0,0,-.15,1.02,.95),o(A,new _t(.052,12,10),s.rubber,0,-.005,-.285),A.add(C),C.position.set(0,0,-.285),a(C,.055,.12,s.rubber,0,-.004,-.04,1.02,.86),o(C,new Gt(.05,.012,6,12,Math.PI),s.metal,0,-.01,.02).rotation.set(Math.PI/2,0,Math.PI*.5),o(C,fa(),s.fins,0,0,-.09),o(C,new Pt(.1,.012,.035),s.finsTip,0,-.012,-.69)};z(1,this.legR,this.kneeR,this.finR),z(-1,this.legL,this.kneeL,this.finL),this.bakeRig(),this.armR.rotation.set(.26,.08,0),this.foreR.rotation.set(-.08,0,0),this.armL.rotation.set(.5,-.32,0),this.foreL.rotation.set(-.4,0,0)}bakeRig(){const t=[this.torso,this.head,this.armL,this.armR,this.foreL,this.foreR,this.legL,this.legR,this.kneeL,this.kneeR,this.finL,this.finR];for(const e of t){const s=e.children.filter(m=>m.isMesh&&!!m.userData.look);if(s.length===0)continue;const o=[],a=[],r=[],i=[],l=[];for(const m of s){m.updateMatrix();const h=m.userData.look,u=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();u.applyMatrix4(m.matrix);const p=u.getAttribute("position"),f=u.getAttribute("normal"),v=h.rimColor??[.25,.5,.65],y=h.rimStrength??.22,M=h.specPower??36,S=h.specStrength??.35;for(let w=0;w<p.count;w++)o.push(p.getX(w),p.getY(w),p.getZ(w)),a.push(f.getX(w),f.getY(w),f.getZ(w)),r.push(h.color[0],h.color[1],h.color[2]),i.push(v[0],v[1],v[2]),l.push(y,M,S,0);u.dispose(),e.remove(m);const g=this.disposables.indexOf(m.geometry);g>=0&&this.disposables.splice(g,1),m.geometry.dispose()}const c=new Xt;c.setAttribute("position",new ue(o,3)),c.setAttribute("normal",new ue(a,3)),c.setAttribute("aColor",new ue(r,3)),c.setAttribute("aRimCol",new ue(i,3)),c.setAttribute("aProps",new ue(l,4)),c.computeBoundingSphere();const d=new Tt(c,this.kitMat);d.frustumCulled=!1,e.add(d),this.disposables.push(c)}}animate(t,e,s,o){const a=s,r=Math.sin(e),i=Math.sin(e+Math.PI);this.legR.rotation.x=r*.4*a-.04,this.legL.rotation.x=i*.4*a-.04,this.kneeR.rotation.x=(.1+.3*Math.max(0,Math.sin(e-.9)))*a+.05,this.kneeL.rotation.x=(.1+.3*Math.max(0,Math.sin(e+Math.PI-.9)))*a+.05,this.finR.rotation.x=Math.sin(e-1.7)*.32*a,this.finL.rotation.x=Math.sin(e+Math.PI-1.7)*.32*a,this.torso.rotation.z=Math.sin(e*.5)*.035*a,this.torso.rotation.x=Math.sin(t*.8)*.012+o*.03,this.head.rotation.x=-.06+Math.sin(t*.5)*.03,this.armR.rotation.x=.26+Math.sin(t*.9)*.022-o*.06,this.armL.rotation.x=.5+Math.sin(t*.8+1.2)*.028-o*.05,this.armL.rotation.y=-.32+Math.sin(t*.6)*.04;const l=.85+.15*Math.sin(t*2.2);this.computerMat.uniforms.uEmissive.value.setRGB(.12*l,1.1*l,1.5*l)}sync(t,e,s,o,a){this.group.position.copy(t),this.group.rotation.set(-s,e,o),this.group.updateMatrixWorld(!0),this.handLight.getWorldPosition(this.lightPos),this.lightDir.set(0,-.075,1).normalize().applyQuaternion(this.group.quaternion);const r=.03+a*5.2;this.lensMat.uniforms.uEmissive.value.setRGB(r*1,r*.78,r*.48)}dispose(){for(const t of this.disposables)t.dispose()}}function fa(){const e=[-1,-.5,0,.5,1],s=[],o=[];for(let r=0;r<=6;r++){const i=r/6,l=-i*.62,c=.062+.052*Math.pow(i,.75),d=.03*Math.sin(i*Math.PI)-.018*i;for(let m=0;m<5;m++){const h=m===1||m===3?-.012:m===2?.008:.011;s.push(e[m]*c,d+h,l)}}for(let r=0;r<6;r++){const i=r*5,l=i+5;for(let c=0;c<4;c++){const d=i+c,m=i+c+1,h=l+c,u=l+c+1;o.push(d,m,h,m,u,h)}}const a=new Xt;return a.setAttribute("position",new ue(s,3)),a.setIndex(o),a.computeVertexNormals(),a}class ma{camera;pos=new Z;look=new Z;roll=0;fov=58;lastYaw=0;yawRate=0;trauma=0;constructor(t){this.camera=new Wo(58,t,.08,420)}addTrauma(t){this.trauma=q(this.trauma+t,0,1)}snap(t,e,s,o){const a=qe(e,s);this.pos.copy(t).addScaledVector(a,-4.1),this.pos.y+=1.02,this.pos.y=Math.min(-.6,Math.max(nt(this.pos.x,this.pos.z,o)+.72,this.pos.y)),this.look.copy(t).addScaledVector(a,2.4),this.look.y+=.25,this.roll=0,this.fov=58,this.lastYaw=e,this.apply(0)}update(t,e,s,o,a,r){const i=qe(a.yaw,a.pitch),l=4.1+.8*q(a.boost,0,1),c=va.copy(s).addScaledVector(i,-l);c.y+=1.02+.16*q(a.boost,0,1);const d=5.2;this.pos.x=pt(this.pos.x,c.x,d,t),this.pos.y=pt(this.pos.y,c.y,d,t),this.pos.z=pt(this.pos.z,c.z,d,t);const m=nt(this.pos.x,this.pos.z,r)+.72;this.pos.y<m&&(this.pos.y=pt(this.pos.y,m,14,t)),this.pos.y>-.55&&(this.pos.y=-.55);const h=ga.copy(s).addScaledVector(i,2.4);h.y+=.36,h.x+=o.x*.045,h.z+=o.z*.045,h.y=Math.max(h.y,nt(h.x,h.z,r)+.55);const u=7.5;this.look.x=pt(this.look.x,h.x,u,t),this.look.y=pt(this.look.y,h.y,u,t),this.look.z=pt(this.look.z,h.z,u,t);let p=a.yaw-this.lastYaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.lastYaw=a.yaw,this.yawRate=pt(this.yawRate,t>0?p/t:0,6,t);const f=a.reducedMotion?0:q(-a.strafe*.055-this.yawRate*.028,-.09,.09);this.roll=pt(this.roll,f,4.5,t);const v=58+15*q(a.speedNorm*.95,0,1)*.65+9*q(a.boost,0,1);this.fov=pt(this.fov,v,4,t),this.trauma=Math.max(0,this.trauma-t*1.9),this.apply(e)}apply(t){this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.roll!==0&&this.camera.rotateZ(this.roll);const e=this.trauma*this.trauma;if(e>2e-4){const s=t*34;this.camera.rotateX(Math.sin(s*1.13+1.7)*e*.045),this.camera.rotateY(Math.sin(s*.91+.4)*e*.04),this.camera.rotateZ(Math.sin(s*1.31+2.9)*e*.05)}Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix())}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}}const va=new Z,ga=new Z;function qe(n,t){const e=Math.cos(t);return new Z(Math.sin(n)*e,Math.sin(t),Math.cos(n)*e)}class ya{keys=new Set;lookDX=0;lookDY=0;scanQueued=!1;logQueued=!1;pauseQueued=!1;enabled=!0;locked=!1;touchMode=!1;touchMoveX=0;touchMoveZ=0;touchVertical=0;touchBoost=!1;dragging=!1;lastPX=0;lastPY=0;lookPointer=null;movePointer=null;stickOriginX=0;stickOriginY=0;stickEl=null;stickKnob=null;canvas;cb;detach=[];constructor(t,e){this.canvas=t,this.cb=e,this.touchMode=typeof window<"u"&&("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.innerWidth<1200,this.bind()}setStickElements(t,e){this.stickEl=t,this.stickKnob=e}on(t,e,s,o){t.addEventListener(e,s,o),this.detach.push(()=>t.removeEventListener(e,s,o))}bind(){const t=o=>{const a=o.target;return!!a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable)};this.on(window,"keydown",o=>{if(t(o))return;const a=o.code;["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a)&&(this.enabled||a==="Space"||a==="Tab")&&o.preventDefault(),!o.repeat&&(this.cb.onFirstGesture?.(),this.keys.add(a),a==="KeyE"&&(this.scanQueued=!0),(a==="KeyL"||a==="Tab")&&(this.logQueued=!0),(a==="Escape"||a==="KeyP")&&(this.pauseQueued=!0),this.cb.onKey?.(a))}),this.on(window,"keyup",o=>{this.keys.delete(o.code)}),this.on(window,"blur",()=>{this.keys.clear(),this.touchBoost=!1,this.touchMoveX=0,this.touchMoveZ=0,this.touchVertical=0}),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"&&(this.cb.onFirstGesture?.(),!!this.enabled)){if(!this.locked&&this.canvas.requestPointerLock){const r=this.canvas.requestPointerLock();r&&typeof r.catch=="function"&&r.catch(()=>{})}this.dragging=!0,this.lastPX=a.clientX,this.lastPY=a.clientY}}),this.on(window,"pointerup",o=>{o.pointerType!=="touch"&&(this.dragging=!1)}),this.on(window,"mousemove",o=>{const a=o;this.enabled&&(this.locked?(this.lookDX+=a.movementX,this.lookDY+=a.movementY):this.dragging&&(this.lookDX+=a.clientX-this.lastPX,this.lookDY+=a.clientY-this.lastPY,this.lastPX=a.clientX,this.lastPY=a.clientY))});const e=()=>{this.locked=document.pointerLockElement===this.canvas,this.cb.onLockChange?.(this.locked)};document.addEventListener("pointerlockchange",e),this.detach.push(()=>document.removeEventListener("pointerlockchange",e)),this.on(this.canvas,"contextmenu",o=>o.preventDefault()),this.on(this.canvas,"pointerdown",o=>{const a=o;if(a.pointerType!=="touch"||(this.cb.onFirstGesture?.(),this.touchMode=!0,!this.enabled))return;if(a.clientX<window.innerWidth*.42&&a.clientY>window.innerHeight*.4&&this.stickEl){this.movePointer=a.pointerId;const i=this.stickEl.getBoundingClientRect();this.stickOriginX=i.left+i.width/2,this.stickOriginY=i.top+i.height/2,this.updateStick(a.clientX,a.clientY,i.width*.42)}else(this.lookPointer===null||this.lookPointer===a.pointerId)&&this.lookPointer===null&&(this.lookPointer=a.pointerId,this.lastPX=a.clientX,this.lastPY=a.clientY)}),this.on(window,"pointermove",o=>{const a=o;if(a.pointerType==="touch"){if(a.pointerId===this.movePointer&&this.stickEl){const r=this.stickEl.getBoundingClientRect();this.updateStick(a.clientX,a.clientY,r.width*.42)}else if(a.pointerId===this.lookPointer){if(!this.enabled)return;this.lookDX+=(a.clientX-this.lastPX)*1.35,this.lookDY+=(a.clientY-this.lastPY)*1.35,this.lastPX=a.clientX,this.lastPY=a.clientY}}});const s=o=>{const a=o;a.pointerType==="touch"&&(a.pointerId===this.movePointer&&(this.movePointer=null,this.touchMoveX=0,this.touchMoveZ=0,this.stickKnob&&(this.stickKnob.style.transform="translate(-50%, -50%)")),a.pointerId===this.lookPointer&&(this.lookPointer=null))};this.on(window,"pointerup",s),this.on(window,"pointercancel",s)}updateStick(t,e,s){let o=(t-this.stickOriginX)/s,a=(e-this.stickOriginY)/s;const r=Math.hypot(o,a);r>1&&(o/=r,a/=r);const i=.14,l=c=>Math.abs(c)<i?0:(c-Math.sign(c)*i)/(1-i);this.touchMoveX=l(o),this.touchMoveZ=l(-a),this.stickKnob&&(this.stickKnob.style.transform=`translate(calc(-50% + ${o*s}px), calc(-50% + ${a*s}px))`)}pressTouch(t,e){this.cb.onFirstGesture?.(),t==="scan"&&e&&(this.scanQueued=!0),t==="log"&&e&&(this.logQueued=!0),t==="pause"&&e&&(this.pauseQueued=!0),t==="boost"&&(this.touchBoost=e)}setEnabled(t){this.enabled=t,t||(this.lookDX=0,this.lookDY=0)}requestLock(){if(!this.locked&&this.canvas.requestPointerLock){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}exitLock(){this.locked&&document.exitPointerLock&&document.exitPointerLock()}frame(t){const e=this.keys;let s=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),o=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0),a=(e.has("Space")?1:0)-(e.has("KeyC")||e.has("ControlLeft")?1:0),r=e.has("ShiftLeft")||e.has("ShiftRight"),i=this.lookDX,l=this.lookDY,c=this.scanQueued,d=this.logQueued,m=this.pauseQueued;this.lookDX=0,this.lookDY=0,this.scanQueued=!1,this.logQueued=!1,this.pauseQueued=!1,s+=this.touchMoveX,o+=this.touchMoveZ,a+=this.touchVertical,r=r||this.touchBoost;const h=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[];for(const p of h){if(!p||!p.connected)continue;const f=y=>Math.abs(p.axes[y]??0)>.16?p.axes[y]:0;i+=f(0)*620*t,l+=f(1)*420*t,s+=f(2),o+=-f(3);const v=y=>!!p.buttons[y]?.pressed;v(7)&&(r=!0),v(0)&&(a+=1),v(1)&&(a-=1),v(2)&&(c=!0),v(3)&&(d=!0),v(9)&&(m=!0);break}s=q(s,-1,1),o=q(o,-1,1),a=q(a,-1,1);const u=Math.abs(s)+Math.abs(o)+Math.abs(a)+Math.abs(i)+Math.abs(l)>.001||r||c||d||m;return{moveX:this.enabled?s:0,moveZ:this.enabled?o:0,vertical:this.enabled?a:0,boost:r&&this.enabled,lookX:this.enabled?i:0,lookY:this.enabled?l:0,scan:c&&this.enabled,log:d&&this.enabled,pause:m,anyInput:u,pointerLocked:this.locked}}dispose(){for(const t of this.detach)t();this.detach=[]}}const os=[[110,164.81,261.63,329.63,392],[87.31,130.81,220,329.63,349.23],[130.81,196,261.63,392,440],[98,146.83,246.94,329.63,369.99]];class wa{ctx=null;master=null;sfx=null;pad=null;revIn=null;noiseBuf=null;padOsc=[];bodyGain=null;rumbleGain=null;subGain=null;shimmerGain=null;whaleTimer=20;chordTimer=0;chordIndex=0;lastKick=0;started=!1;muted=!1;paused=!1;ensure(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e;try{e=new t}catch{return}this.ctx=e,this.started=!0;const s=e.createGain();s.gain.value=this.muted?0:.85;const o=e.createDynamicsCompressor();o.threshold.value=-16,o.knee.value=18,o.ratio.value=5,o.attack.value=.01,o.release.value=.3,s.connect(o),o.connect(e.destination),this.master=s;const a=e.createConvolver();a.buffer=this.makeImpulse(e,2.6,2.6);const r=e.createGain();r.gain.value=.5,a.connect(r),r.connect(s);const i=e.createGain();i.gain.value=.55,i.connect(a),this.revIn=i;const l=e.createBuffer(1,e.sampleRate*4,e.sampleRate),c=l.getChannelData(0);let d=0;for(let b=0;b<c.length;b++){const z=Math.random()*2-1;d=(d+.02*z)/1.02,c[b]=d*3.2}this.noiseBuf=l;const m=e.createGain();m.gain.value=.9,m.connect(s);const h=(b,z,P,x)=>{const A=e.createBufferSource();A.buffer=l,A.loop=!0;const C=e.createBiquadFilter();C.type=b,C.frequency.value=z,C.Q.value=P;const D=e.createGain();return D.gain.value=x,A.connect(C),C.connect(D),D.connect(m),A.start(e.currentTime+Math.random()*.5),D};this.rumbleGain=h("lowpass",150,.6,.5),this.bodyGain=h("bandpass",420,.55,.32),this.shimmerGain=h("highpass",2600,.5,.03);const u=e.createOscillator();u.frequency.value=.08;const p=e.createGain();p.gain.value=.1,u.connect(p),p.connect(this.bodyGain.gain),u.start();const f=e.createOscillator();f.type="sine",f.frequency.value=46;const v=e.createOscillator();v.type="sine",v.frequency.value=69.3;const y=e.createGain();y.gain.value=0,f.connect(y);const M=e.createGain();M.gain.value=.25,v.connect(M),M.connect(y),y.connect(m),f.start(),v.start(),this.subGain=y;const S=e.createGain();S.gain.value=.05;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=640,g.Q.value=.4,S.connect(g),g.connect(s),g.connect(i);const w=e.createOscillator();w.frequency.value=.06;const T=e.createGain();T.gain.value=.018,w.connect(T),T.connect(S.gain),w.start(),this.pad=S;for(let b=0;b<5;b++){const z=e.createOscillator();z.type=b<2?"sine":"triangle",z.frequency.value=os[0][b],z.detune.value=(b-2)*4;const P=e.createGain();P.gain.value=b<2?.5:.3,z.connect(P),P.connect(S),z.start(),this.padOsc.push(z)}const k=e.createGain();k.gain.value=.9,k.connect(s),k.connect(i),this.sfx=k,this.whaleTimer=14+Math.random()*10}makeImpulse(t,e,s){const o=Math.floor(t.sampleRate*e),a=t.createBuffer(2,o,t.sampleRate);for(let r=0;r<2;r++){const i=a.getChannelData(r);for(let l=0;l<o;l++){const c=l/o;i[l]=(Math.random()*2-1)*Math.pow(1-c,s)*(1-.5*c)}}return a}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.paused?.4:.85,this.ctx.currentTime,.08)}setPaused(t){this.paused=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:t?.42:.85,this.ctx.currentTime,.12)}update(t,e,s,o){const a=this.ctx;if(!a||!this.started)return;const r=a.currentTime,i=Math.max(0,e);if(this.bodyGain&&this.bodyGain.gain.setTargetAtTime(.34*(1-.55*Math.min(1,i/160)),r,.6),this.shimmerGain&&this.shimmerGain.gain.setTargetAtTime(.034*Math.exp(-i*.028),r,.6),this.subGain&&this.subGain.gain.setTargetAtTime(.02+.22*Math.min(1,Math.max(0,(i-30)/160)),r,.8),this.rumbleGain&&this.rumbleGain.gain.setTargetAtTime(.42+.3*Math.min(1,i/240)+.1*s,r,.5),this.pad&&this.pad.gain.setTargetAtTime(.045+.02*Math.min(1,i/120),r,1),this.chordTimer+=t,this.chordTimer>15){this.chordTimer=0,this.chordIndex=(this.chordIndex+1)%os.length;const l=os[this.chordIndex];this.padOsc.forEach((c,d)=>c.frequency.setTargetAtTime(l[d],r+.1,1.6))}o&&(this.whaleTimer-=t,this.whaleTimer<=0&&(this.whaleTimer=24+Math.random()*24,this.whaleCall()))}kick(t){const e=this.ctx;if(!e||!this.sfx||!this.noiseBuf)return;const s=e.currentTime;if(s-this.lastKick<.16)return;this.lastKick=s;const o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(230,s),a.frequency.exponentialRampToValueAtTime(110,s+.25),a.Q.value=1.1;const r=e.createGain(),i=.16*t;r.gain.setValueAtTime(1e-4,s),r.gain.exponentialRampToValueAtTime(i,s+.03),r.gain.exponentialRampToValueAtTime(1e-4,s+.32),o.connect(a),a.connect(r),r.connect(this.sfx),o.start(s,Math.random()*2),o.stop(s+.4);const l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(64,s),l.frequency.exponentialRampToValueAtTime(38,s+.22);const c=e.createGain();c.gain.setValueAtTime(i*.9,s),c.gain.exponentialRampToValueAtTime(1e-4,s+.26),l.connect(c),c.connect(this.sfx),l.start(s),l.stop(s+.3)}bubbles(t=3){const e=this.ctx;if(!(!e||!this.sfx))for(let s=0;s<t;s++){const o=e.currentTime+s*(.045+Math.random()*.07),a=e.createOscillator();a.type="sine";const r=460+Math.random()*520;a.frequency.setValueAtTime(r,o),a.frequency.exponentialRampToValueAtTime(r*2.1,o+.07);const i=e.createGain();i.gain.setValueAtTime(1e-4,o),i.gain.exponentialRampToValueAtTime(.035,o+.012),i.gain.exponentialRampToValueAtTime(1e-4,o+.1),a.connect(i),i.connect(this.sfx),a.start(o),a.stop(o+.14)}}boost(){const t=this.ctx;if(!t||!this.sfx||!this.noiseBuf)return;const e=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuf,s.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(220,e),o.frequency.exponentialRampToValueAtTime(1500,e+.35),o.frequency.exponentialRampToValueAtTime(240,e+1),o.Q.value=1.2;const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.32,e+.12),a.gain.exponentialRampToValueAtTime(1e-4,e+1.1),s.connect(o),o.connect(a),a.connect(this.sfx),s.start(e,Math.random()*2),s.stop(e+1.2);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(88,e),r.frequency.exponentialRampToValueAtTime(42,e+.7);const i=t.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.8),r.connect(i),i.connect(this.sfx),r.start(e),r.stop(e+.9)}ping(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(o,a,r,i,l)=>{const c=t.createOscillator();c.type="sine",c.frequency.setValueAtTime(r,o),c.frequency.exponentialRampToValueAtTime(i,o+l*.8);const d=t.createOscillator();d.type="sine",d.frequency.setValueAtTime(r*2.01,o),d.frequency.exponentialRampToValueAtTime(i*2.01,o+l*.8);const m=t.createGain();m.gain.setValueAtTime(1e-4,o),m.gain.exponentialRampToValueAtTime(a,o+.015),m.gain.exponentialRampToValueAtTime(1e-4,o+l);const h=t.createGain();h.gain.value=.28,c.connect(m),d.connect(h),h.connect(m),m.connect(this.sfx),this.revIn&&m.connect(this.revIn),c.start(o),d.start(o),c.stop(o+l+.05),d.stop(o+l+.05)};s(e,.2,1180,880,1.2),s(e+.34,.075,1180*.985,880,1)}discover(t){const e=this.ctx;if(!e||!this.sfx)return;const s=e.currentTime;({species:[659.25,987.77,1318.51],landmark:[293.66,440,587.33,739.99],relic:[440,659.25,880,1108.73]})[t].forEach((r,i)=>{const l=s+i*(t==="landmark"?.14:.085);for(let c=0;c<2;c++){const d=e.createOscillator();d.type=c===0?"sine":"triangle",d.frequency.setValueAtTime(r*(c===0?1:2.005),l);const m=e.createGain(),h=(c===0?.16:.045)*(t==="relic"?1.15:1);m.gain.setValueAtTime(1e-4,l),m.gain.exponentialRampToValueAtTime(h,l+.02),m.gain.exponentialRampToValueAtTime(1e-4,l+1.4+i*.15),d.connect(m),m.connect(this.sfx),this.revIn&&m.connect(this.revIn),d.start(l),d.stop(l+1.8+i*.15)}})}ui(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=t.createOscillator();s.type="sine",s.frequency.setValueAtTime(760,e),s.frequency.exponentialRampToValueAtTime(520,e+.06);const o=t.createGain();o.gain.setValueAtTime(.05,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.08),s.connect(o),o.connect(this.sfx),s.start(e),s.stop(e+.1)}whaleCall(){const t=this.ctx;if(!t||!this.sfx)return;const e=t.currentTime,s=(a,r,i,l,c)=>{const d=t.createOscillator();d.type="sine",d.frequency.setValueAtTime(r,a),d.frequency.exponentialRampToValueAtTime(i,a+l*.55),d.frequency.exponentialRampToValueAtTime(r*1.12,a+l);const m=t.createOscillator();m.frequency.value=4.6+Math.random();const h=t.createGain();h.gain.value=3.2,m.connect(h),h.connect(d.frequency);const u=t.createBiquadFilter();u.type="lowpass",u.frequency.value=520,u.Q.value=2.5;const p=t.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.exponentialRampToValueAtTime(c,a+.55),p.gain.setValueAtTime(c,a+l*.55),p.gain.exponentialRampToValueAtTime(1e-4,a+l),d.connect(u),u.connect(p),p.connect(this.sfx),this.revIn&&p.connect(this.revIn),d.start(a),m.start(a),d.stop(a+l+.1),m.stop(a+l+.1)},o=150+Math.random()*70;s(e,o,o*1.42,2.6,.075),s(e+2.9,o*1.32,o*.86,2.2,.055)}}const he=5,to=1.85,Te=new Z(0,-6.4,-2.6),_e=.06,us=-.055;class ba{constructor(t,e,s){this.save=t,this.world=e,this.events=s,this.pos.y=Math.max(nt(this.pos.x,this.pos.z,e.seed)+2.5,-6.4),this.scanCooldown=0}pos=Te.clone();vel=new Z;yaw=_e;pitch=us;diveYaw=_e;divePitch=us;roll=0;boost=0;justBoosted=!1;speedNorm=0;kickPhase=0;kickAmp=.25;lightPower=0;depth=6.4;scanTime=0;scanCooldown=0;scanOrigin=new Z;scanMarkerTargets=[];distance=0;bubbleTimer=0;discoverTimer=0;saveTimer=0;lastBoostHeld=!1;kickTick=0;prevYaw=_e;yawRate=0;nearby=[];time=0;teleport(t,e,s,o,a){this.pos.set(t,e,s),this.vel.set(0,0,0),this.yaw=o,this.pitch=a,this.diveYaw=o,this.divePitch=a,this.roll=0,this.prevYaw=o,this.boost=0,this.updateLightAndDepth()}updateLightAndDepth(){this.depth=Math.max(0,-this.pos.y),this.lightPower=gt(14,44,this.depth)}update(t,e,s,o){this.time=e,this.updateLightAndDepth(),this.yaw+=s.lookX*.0022,this.pitch-=s.lookY*.0019,this.pitch=q(this.pitch,-1.12,1.12);const a=qe(this.yaw,this.pitch),r=new Z(Math.cos(this.yaw),0,-Math.sin(this.yaw)),i=s.boost,l=i&&!this.lastBoostHeld;this.lastBoostHeld=i,this.boost=pt(this.boost,i?1:0,i?5.5:2,t);let c=s.moveZ;i&&c<.05&&(c=1);const d=he*(1+(to-1)*this.boost),m=a.x*c*d+r.x*s.moveX*d*.68,h=a.y*c*d+s.vertical*d*.62,u=a.z*c*d+r.z*s.moveX*d*.68,p=Math.abs(c)+Math.abs(s.moveX)+Math.abs(s.vertical)>.01,f=p?3.2:1.15;this.vel.x=pt(this.vel.x,m,f,t),this.vel.y=pt(this.vel.y,h,p?3.4:1.6,t),this.vel.z=pt(this.vel.z,u,f,t),this.justBoosted=l,l&&(this.vel.addScaledVector(a,1.7),this.events.onBoost()),this.pos.addScaledVector(this.vel,t);const v=nt(this.pos.x,this.pos.z,this.world.seed)+.85;this.pos.y<v&&(this.pos.y=v,this.vel.y<0&&(this.vel.y=0)),this.pos.y>-.55&&(this.pos.y=-.55,this.vel.y>0&&(this.vel.y=0));const y=this.vel.length()*t;this.distance+=y,this.distance>this.save.bestDistance&&(this.save.bestDistance=this.distance),this.depth>this.save.deepest&&(this.save.deepest=this.depth),this.diveYaw,this.diveYaw=Ko(this.diveYaw,this.yaw,7.5,t),this.divePitch=pt(this.divePitch,this.pitch,7.5,t);let M=this.yaw-this.prevYaw;M>Math.PI&&(M-=Math.PI*2),M<-Math.PI&&(M+=Math.PI*2),this.prevYaw=this.yaw;const S=t>0?q(M/t,-3.5,3.5):0;this.yawRate=pt(this.yawRate,S,6,t);const g=o?0:q(-s.moveX*.3-this.yawRate*.055,-.58,.58);this.roll=pt(this.roll,g,4.5,t);const w=Math.hypot(this.vel.x,this.vel.z)+Math.abs(this.vel.y)*.6;this.speedNorm=q(w/(he*to),0,1);const T=4.4+5.4*q(w/he,0,2);this.kickPhase+=t*T,this.kickAmp=pt(this.kickAmp,.2+.8*q(w/he,0,1.6),3.2,t);const k=Math.floor(this.kickPhase/Math.PI);if(k!==this.kickTick&&(this.kickTick=k,this.events.onKick(.32+.68*q(w/he,0,1.4)),w>.8)){const b=k%2===0?1:-1,z=this.pos.x-a.x*1.5+r.x*b*.12,P=this.pos.y+.15,x=this.pos.z-a.z*1.5+r.z*b*.12;this.events.onBubble(z,P,x,-a.x*.35,.5,-a.z*.35,.11+Math.random()*.07)}if(this.bubbleTimer-=t,this.bubbleTimer<=0){this.bubbleTimer=.42-.2*q(w/he,0,1.4);const b=this.pos.x+a.x*.62+r.x*.08,z=this.pos.y+.26,P=this.pos.z+a.z*.62+r.z*.08;this.events.onBubble(b,z,P,this.vel.x*.12,.55,this.vel.z*.12,.12+Math.random()*.12),Math.random()<.35&&this.events.onBubble(b+.07,z+.03,P,this.vel.x*.1+.1,.6,this.vel.z*.1,.08+Math.random()*.08)}this.scanCooldown=Math.max(0,this.scanCooldown-t),this.scanTime>0?(this.scanTime=Math.max(0,this.scanTime-t),this.refreshScanMarkers()):this.scanMarkerTargets.length>0&&(this.scanMarkerTargets=[]),s.scan&&this.scanCooldown<=0&&(this.scanCooldown=3.6,this.scanTime=2.8,this.scanOrigin.copy(this.pos),this.events.onScan(this.scanOrigin.clone()),this.checkDiscoveries(!0),this.refreshScanMarkers()),this.discoverTimer-=t,this.discoverTimer<=0&&(this.discoverTimer=.22,this.checkDiscoveries(!1)),this.scanTime>0&&this.refreshScanMarkers(),this.saveTimer+=t,this.saveTimer>3.5&&(this.saveTimer=0,this.events.onAutosave())}isLogged(t){return t.kind==="relic"?this.save.relics.includes(t.id):this.save.catalog.includes(t.speciesId)}checkDiscoveries(t){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,t?40:36);this.nearby=e;for(const s of e){const o=t?Math.max(s.radius*1.8,s.radius+11):s.radius;if(s.dist>o)continue;if(s.kind==="relic"){if(this.save.relics.includes(s.id))continue;this.save.relics.push(s.id),this.world.collectRelic(s.id);const r=this.save.relics.length;this.events.onNotice("relic","Amber Relic recovered",`${r} relic${r===1?"":"s"} in your Field Log`),this.events.onDiscover("relic",s.x,s.y,s.z),this.events.onAutosave();continue}if(this.save.catalog.includes(s.speciesId))continue;const a=Uo(s.speciesId);if(a){if(this.save.catalog.push(s.speciesId),s.kind==="species"){const r=ze.get(s.speciesId);this.events.onNotice("species",`New species · ${a.name}`,r?r.latin:"")}else this.events.onNotice("landmark",`Landmark documented · ${a.name}`,"Added to your Field Log");this.events.onDiscover(s.kind,s.x,s.y,s.z),this.events.onAutosave()}}}refreshScanMarkers(){const t=[];for(const e of this.nearby)if(!this.isLogged(e)&&!(e.dist>44)){if(e.kind==="relic")t.push({id:e.id,name:"Amber Relic",kind:"relic",x:e.x,y:e.y,z:e.z,dist:e.dist});else if(e.kind==="landmark"){const s=ys.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"landmark",x:e.x,y:e.y,z:e.z,dist:e.dist})}else{const s=ze.get(e.speciesId);s&&t.push({id:e.id,name:s.name,kind:"species",x:e.x,y:e.y,z:e.z,dist:e.dist})}if(t.length>=5)break}this.scanMarkerTargets=t}forceDiscoverAll(t=5){const e=this.world.discoverablesNear(this.pos.x,this.pos.y,this.pos.z,120);let s=0;for(const o of e)if(!this.isLogged(o)&&(o.kind==="relic"?(this.save.relics.push(o.id),this.world.collectRelic(o.id),this.events.onDiscover("relic",o.x,o.y,o.z),s++):(this.save.catalog.push(o.speciesId),this.events.onDiscover(o.kind,o.x,o.y,o.z),s++),s>=t))break;this.events.onAutosave()}speed(){return this.vel.length()}get headingDeg(){return(this.yaw*180/Math.PI%360+360)%360}get nearbyCount(){return this.nearby.length}get timeNow(){return this.time}}const go="hadal.save.v1",xa=["show","balanced","light"];function fe(){return{v:1,seed:we,deepest:0,bestDistance:0,dives:0,catalog:[],relics:[],quality:"auto",muted:!1,visitedAt:0}}const Ma=n=>n==="auto"||n==="show"||n==="balanced"||n==="light";function ka(n){const t=fe();if(!n||typeof n!="object")return t;const e=n,s=(a,r,i,l)=>typeof a=="number"&&Number.isFinite(a)?Math.min(l,Math.max(i,a)):r,o=(a,r)=>Array.isArray(a)?Array.from(new Set(a.filter(i=>typeof i=="string"&&i.length<=80))).slice(0,r):[];return{v:1,seed:Math.floor(s(e.seed,t.seed,1,2**31-1)),deepest:s(e.deepest,0,0,2e3),bestDistance:s(e.bestDistance,0,0,1e9),dives:Math.floor(s(e.dives,0,0,1e7)),catalog:o(e.catalog,64),relics:o(e.relics,256),quality:Ma(e.quality)?e.quality:"auto",muted:typeof e.muted=="boolean"?e.muted:!1,visitedAt:s(e.visitedAt,0,0,4e12)}}function Ta(n){if(!n)return fe();try{const t=n.getItem(go);return t?ka(JSON.parse(t)):fe()}catch{return fe()}}function yo(n,t){if(!n)return!1;try{return n.setItem(go,JSON.stringify(t)),!0}catch{return!1}}const kt=new URLSearchParams(location.search),wo=kt.get("shot"),Aa=kt.get("bench")==="1",Sa=kt.get("hud")==="1",Ca=kt.has("t")&&Number.isFinite(Number(kt.get("t")))?Number(kt.get("t")):null,ht=wo?"shot":Aa?"bench":"play";let bo=!1;function Vt(n,t){const e=kt.get(n);if(e===null||e==="")return t;const s=Number(e);return Number.isFinite(s)?s:t}function za(){try{const n="__hadal_probe__";return localStorage.setItem(n,"1"),localStorage.removeItem(n),localStorage}catch{return null}}const As=za(),et=ht==="play"?Ta(As):fe();if(kt.has("seed")){const n=Vt("seed",et.seed);et.seed=ht==="play"?q(Math.floor(n),1,2**31-1):Math.floor(n)||1337}const ct=et.seed,ns=kt.get("tier");ns&&xa.includes(ns)&&(et.quality=ns);function Pa(){if(ht!=="play")return"show";const n=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=window.innerWidth<900;return n||t||(navigator.hardwareConcurrency??8)<=4?"balanced":"show"}let ae=et.quality==="auto"?Pa():et.quality,Lt=fo[ae],me=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change",t=>{me=t.matches});ht==="play"&&(et.dives+=1,et.visitedAt=Date.now());function Ss(n,t,e,s){const o=document.getElementById("fatal");if(!o)return;o.hidden=!1,o.innerHTML="";const a=document.createElement("h2");a.textContent=n;const r=document.createElement("p");if(r.textContent=t,o.append(a,r),e&&s){const i=document.createElement("button");i.type="button",i.textContent=e,i.addEventListener("click",s),o.appendChild(i)}}const qt=document.getElementById("scene");if(!qt)throw Ss("HADAL could not start","The canvas element is missing from the page."),new Error("Missing #scene canvas");let lt;try{lt=new _o({canvas:qt,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"})}catch(n){throw Ss("WebGL 2 is not available","HADAL needs WebGL 2 with hardware acceleration. Use a recent Chrome, Edge, Firefox or Safari and turn graphics acceleration on.","Try again",()=>location.reload()),n}lt.toneMapping=Vo;lt.outputColorSpace=Oo;lt.autoClear=!0;const yt=Zo(),ne=new In(lt,yt),Q=new ha(yt,ct,Lt.chunkRadius,Lt.scatter);Q.markCollected(et.relics);const ee=new da(yt,640);Q.scene.add(ee.points);const ie=new pa(yt);Q.scene.add(ie.group);let vt;function xo(){vt&&(Q.scene.remove(vt.surface,vt.plankton),vt.shafts&&Q.scene.remove(vt.shafts),vt.surface.geometry.dispose(),vt.plankton.geometry.dispose(),vt.shafts?.geometry.dispose(),vt.surfaceMat.dispose(),vt.planktonMat.dispose(),vt.shaftsMat?.dispose()),vt=new ua(yt,Math.round(Lt.particles),Lt.shafts,ct),vt.addTo(Q.scene)}xo();const tt=new ma(window.innerWidth/Math.max(1,window.innerHeight)),Mo=new ho({color:new At(.35,1.5,1.9),wireframe:!0,transparent:!0,opacity:0,blending:vs,depthWrite:!1}),Nt=new Tt(new _t(1,28,16),Mo);Nt.visible=!1;Nt.frustumCulled=!1;Nt.renderOrder=6;Q.scene.add(Nt);const dt=new wa;dt.setMuted(et.muted);let Rt=0,St=!1,Ct=!1,ds=!1,ge=!1,Ot=1,Ve=ht==="play"?0:1,as=!1,ko=0,ps=0,st,ft,B;const ut={x:Te.x,y:Math.max(nt(Te.x,Te.z,ct)+2.5,-6.4),z:Te.z,yaw:_e,pitch:us};function be(){ht==="play"&&(et.visitedAt=Date.now(),yo(As,et))}const Da={onNotice:(n,t,e)=>st.pushNotice(n,t,e),onScan:n=>{dt.ping(),Nt.position.copy(n),tt.addTrauma(.07)},onBubble:(n,t,e,s,o,a,r)=>ee.bubble(n,t,e,s,o,a,r),onKick:n=>dt.kick(n),onBoost:()=>{dt.boost(),dt.bubbles(3),tt.addTrauma(.15);const n=qe(B.yaw,B.pitch);ee.bubbleBurst(B.pos.x+n.x*.5,B.pos.y+.1,B.pos.z+n.z*.5,14,-n.x*.9,.7,-n.z*.9,.7)},onDiscover:(n,t,e,s)=>{dt.discover(n),tt.addTrauma(n==="relic"?.14:.05),ee.sparks(t,e,s,n==="relic"?28:16,n==="landmark"?[.45,1.1,1.35]:[1.4,.85,.3]),st.refreshLog()},onAutosave:()=>be()};B=new ba(et,Q,Da);function Ke(){ht!=="play"||St||Ct||(St=!0,st.setPaused(!0),ft.setEnabled(!1),ft.exitLock(),st.dismissIntro(),dt.setPaused(!0),dt.ui())}function ye(){ht==="play"&&(Ct=!1,St=!1,st.setLogOpen(!1),st.setPaused(!1),document.activeElement?.blur?.(),ft.setEnabled(!0),dt.setPaused(!1),dt.ui(),ft.requestLock())}function Ye(n){ht!=="play"||Ct||(ds=n,n||(St=!0,dt.setPaused(!0)),st.setPaused(!1),Ct=!0,st.setLogOpen(!0),ft.setEnabled(!1),ft.exitLock(),st.dismissIntro(),dt.ui())}function He(){Ct&&(Ct=!1,st.setLogOpen(!1),document.activeElement?.blur?.(),ds?(ds=!1,st.setPaused(!0),dt.ui()):ye())}function La(){const n=fe();n.seed=et.seed,n.quality=et.quality,n.muted=et.muted,n.dives=et.dives,yo(As,n),location.reload()}function To(){ht==="play"&&(B.teleport(ut.x,ut.y,ut.z,ut.yaw,ut.pitch),tt.snap(B.pos,ut.yaw,ut.pitch,ct),Q.update(B.pos,Rt,999,!0),ye())}function Ao(n){if(et.quality=n,ae=n,Lt=fo[n],Q.setStreaming(Lt.chunkRadius,Lt.scatter,B.pos),ht==="play"){const t=St&&!Ct;Q.update(B.pos,Rt,t?999:4,t)}xo(),Ot=1,re(),st.setTier(n),be(),dt.ui()}function So(n){et.muted=n,dt.setMuted(n),st.setMuted(n),be()}function re(){const n=Math.max(2,window.innerWidth),t=Math.max(2,window.innerHeight),e=Math.min(window.devicePixelRatio||1,Lt.dprCap)*Ot,s=Math.max(2,Math.round(n*e)),o=Math.max(2,Math.round(t*e));lt.setPixelRatio(1),lt.setSize(s,o,!1);const a=lt.capabilities.maxSamples??0,r=Math.min(Lt.msaa,a);ne.setSize(s,o,{levels:Lt.bloomLevels,godrays:Lt.godrays,msaa:r}),tt.setAspect(n/t),yt.uPointScale.value=q(o/1e3,.55,2.6)}window.addEventListener("resize",()=>re());window.addEventListener("orientationchange",()=>re());const Ra={onOpenLog:()=>Ye(!1),onCloseLog:()=>He(),onPauseButton:()=>{St?ye():Ke()},onResume:()=>ye(),onPauseLog:()=>Ye(!0),onSetTier:n=>Ao(n),onSetMuted:n=>So(n),onReset:()=>La(),onReturnToReef:()=>To(),onTouch:(n,t)=>ft.pressTouch(n,t)};st=new jo(et,Ra);st.setTier(ae);const Ia={onFirstGesture:()=>{ht==="play"&&(dt.ensure(),dt.setMuted(et.muted),st.dismissIntro())},onLockChange:n=>{if(ht==="play"){if(n){as=!0;return}as&&!St&&!Ct&&ge&&(ko=performance.now()+280,Ke()),as=!1}}};ft=new ya(qt,Ia);ft.setStickElements(document.getElementById("stick"),document.getElementById("stick-knob"));document.body.classList.toggle("has-touch",ft.touchMode);st.setPrompt(ft.touchMode?"Drag to look · left thumb to swim":"Click to dive — sound on");const eo=new Ht(.5,.8),is=new Z,so=new Z;function Cs(n){const t=tt.camera;if(bo){const u=B.pos,p=B.diveYaw,f=Math.sin(p),v=Math.cos(p),y=Math.cos(p),M=-Math.sin(p);t.position.set(u.x+f*1.95-y*.62,u.y+.2,u.z+v*1.95-M*.62),t.up.set(0,1,0),t.lookAt(u.x+f*.5,u.y+.06,u.z+v*.5)}t.updateMatrixWorld();const e=t.position;yt.uCamPos.value.copy(e),yt.uTime.value=n;const s=B.lightPower;yt.uDivePos.value.copy(ie.lightPos),yt.uDiveDir.value.copy(ie.lightDir),s>.004?yt.uDiveColor.value.setRGB(1*s*17,.76*s*17,.48*s*17):yt.uDiveColor.value.setRGB(0,0,0),t.getWorldDirection(so);const o=yt.uSunDir.value,a=so.dot(o);is.copy(e).addScaledVector(o,600).project(t),eo.set(is.x*.5+.5,is.y*.5+.5);const r=Math.max(0,-e.y),i=gt(14,420,r),l=Math.exp(-r*.05),c=Lt.godrays?.5*l*gt(0,.45,a):0,d=.98+.34*i,m=.42+.08*i,h=ne.composite.material.uniforms;h.uTime.value=n,h.uTint.value.setRGB(1-.1*i,1-.02*i,1+.1*i),h.uLift.value.setRGB(0,.002+.004*i,.005+.012*i),h.uWobble.value=me?.25:1,h.uCA.value=me?.25:.7,h.uVignette.value=.44,h.uGrain.value=.03,h.uFade.value=Ve,ne.render(Q.scene,t,{sunUv:eo,godStrength:c,exposure:d,bloom:m,backdrop:!0})}function Ea(){return{moveX:0,moveZ:.55,vertical:0,boost:!1,lookX:0,lookY:0,scan:!1,log:!1,pause:!1,anyInput:!0,pointerLocked:!1}}function oo(n,t,e){const s=Rt;e&&B.update(n,s,t,me),ie.animate(s,B.kickPhase,B.kickAmp,B.speedNorm),ie.sync(B.pos,B.diveYaw,B.divePitch,B.roll,B.lightPower);const o={yaw:B.yaw,pitch:B.pitch,strafe:t.moveX,boost:B.boost,speedNorm:B.speedNorm,reducedMotion:me};if(tt.update(e?n:0,s,B.pos,B.vel,o,ct),Q.update(B.pos,s,e?2:1),ee.feedVents(Q.ventEmitters(),tt.camera.position.x,tt.camera.position.y,tt.camera.position.z,n,s),ee.update(n),vt.update(tt.camera,Math.max(0,-tt.camera.position.y),B.lightPower,me),B.scanTime>0){const a=q(1-B.scanTime/2.8,0,1),r=.8+(1-Math.pow(1-a,2.2))*23;Nt.visible=!0,Nt.position.copy(B.scanOrigin),Nt.scale.setScalar(r),Mo.opacity=Math.pow(1-a,1.5)*.5,Nt.rotation.y=s*.2}else Nt.visible&&(Nt.visible=!1);if(dt.update(n,B.depth,B.speedNorm,e&&(B.speedNorm>.05||B.scanTime>0)),ht==="play"){document.body.classList.toggle("has-touch",ft.touchMode);const a=ws(B.depth);st.update({depth:B.depth,heading:B.headingDeg,zoneName:a.name,zoneId:a.id,camera:tt.camera,scanMarkers:B.scanMarkerTargets,scanActive:B.scanTime>0,scanProgress:q(1-B.scanTime/2.8,0,1),logOpen:Ct,paused:St})}Cs(s)}let fs=performance.now(),rs=0,We=0,ke=0;const Co=q(Math.floor(Vt("warm",100)),5,300),Fa=q(Math.floor(Vt("frames",180)),30,1500);let no=0,Ce=[];function Na(n){if(ht!=="play")return;const t=performance.now();n.log&&(Ct?He():Ye(St&&st.isPauseOpen())),n.pause&&(t<ko||(Ct?He():St?ye():Ke()))}function ms(n){const t=Math.max(0,(n-fs)/1e3);fs=n;const e=Math.min(t,.05);if(ht==="bench"){if(Rt+=e,oo(e,Ea(),!0),no<Co)no++;else if(Ce.push(t*1e3),Ce.length>=Fa){Ba();return}requestAnimationFrame(ms);return}const s=ft.frame(e);Na(s);const o=!St&&!Ct;if(o?Rt+=e:Rt+=e*.55,Ve<1&&(Ve=Math.min(1,Ve+e/.5)),oo(e,s,o),o&&ge&&(ps++,ps>150&&(rs+=t,We++,We>=90))){const a=rs/We*1e3;rs=0,We=0,a>23&&Ot>.6?(Ot=Math.max(.6,Ot-.1),ke=0,re()):a<11.5&&Ot<1?(ke++,ke>=3&&(ke=0,Ot=Math.min(1,Ot+.07),re())):ke=0}requestAnimationFrame(ms)}function Ba(){const n=[...Ce].sort((l,c)=>l-c),t=l=>n[Math.min(n.length-1,Math.max(0,Math.floor(l*(n.length-1))))],e=Ce.reduce((l,c)=>l+c,0)/Math.max(1,Ce.length),s=lt.getContext();let o="unknown";try{const l=s.getExtension("WEBGL_debug_renderer_info");l&&(o=String(s.getParameter(l.UNMASKED_RENDERER_WEBGL)))}catch{}const a=l=>Math.round(l*100)/100,r=lt.info.render,i={tier:ae,mode:"auto-swim through origin reef",frames:n.length,warmup:Co,canvas:[qt.width,qt.height],css:[window.innerWidth,window.innerHeight],devicePixelRatio:window.devicePixelRatio,renderScale:Ot,avgMs:a(e),p50Ms:a(t(.5)),p95Ms:a(t(.95)),p99Ms:a(t(.99)),fpsAvg:a(1e3/Math.max(e,.001)),render:{sceneCalls:ne.sceneStats.calls,sceneTriangles:ne.sceneStats.triangles,scenePoints:ne.sceneStats.points,lastPassCalls:r.calls},memory:{geometries:lt.info.memory.geometries,textures:lt.info.memory.textures},world:Q.stats(),gpu:o,userAgent:navigator.userAgent};window.__bench=i,window.__benchDone=!0,console.log("[HADAL bench]",JSON.stringify(i))}function De(n,t){return nt(n,t,ct)}function Oe(n,t,e,s){let o=0;for(let a=0;a<8;a++){const r=a/8*Math.PI*2;for(const i of[s*.5,s])o=Math.max(o,Math.abs(nt(n+Math.cos(r)*i,t+Math.sin(r)*i,ct)-e))}return o}function ao(n,t,e){let s=null,o=1/0;for(let a=-t;a<=t;a++)for(let r=-t;r<=t;r++){const i=cs(r,a,ct);if(!i||i.kind!==n)continue;const l=Oe(i.x,i.z,i.y,e),c=Math.hypot(i.x,i.z)+l*320;c<o&&(o=c,s=i)}return s}function io(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t,l=Math.min(-2.2,Math.max(De(r,i)+2.8,n.y+e)),c=Math.atan2(n.x-r,n.z-i);return{x:r,y:l,z:i,yaw:c,pitch:s,t:o,site:n}}function ro(n,t,e,s,o){const a=Math.atan2(-n.x,-n.z),r=n.x+Math.sin(a)*t,i=n.z+Math.cos(a)*t;let l=De(r,i)+2.6;for(let h=1;h<=6;h++){const u=h/7;l=Math.max(l,De(r+(n.x-r)*u,i+(n.z-i)*u)+2.1)}const c=Math.max(Math.min(n.y+e,l+e),l),d=Math.atan2(n.x-r,n.z-i),m=q(Math.atan2(n.y+s-c,t),-.9,.9);return{x:r,y:c,z:i,yaw:d,pitch:m,t:o,site:n}}function Ga(n){const t=De;if(n==="diver")return{x:.3,y:Math.max(t(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:Math.PI+.06,pitch:0,t:4.2};if(n==="mobile"||n==="reef")return{x:.3,y:Math.max(t(.3,-2.6)+3.1,-7.5),z:-2.6,yaw:.06,pitch:0,t:4.2};if(n==="surface")return{x:2.6,y:-1.7,z:5,yaw:.3,pitch:.22,t:3.4};if(n==="dropoff"){let e=null,s=-1/0;for(let o=-26;o<=26;o++)for(let a=-26;a<=26;a++){const r=a*24+7,i=o*24-3,l=Math.hypot(r,i);if(l<40||l>650)continue;const c=t(r,i),d=-c;if(d<26||d>80||Ms(r,i,ct)!=="dropoff")continue;const m=Oe(r,i,c,6);if(!(m>2.6))for(let h=0;h<16;h++){const u=h/16*Math.PI*2,p=Math.sin(u),f=Math.cos(u),v=t(r+p*16,i+f*16)-c,y=t(r+p*24,i+f*24)-c,M=t(r+p*34,i+f*34)-c,S=-(v*.3+y*.3+M*.4);if(!(S<4||v>.6))for(const g of[-.72,.72]){const w=u+g,T=Math.sin(w),k=Math.cos(w),b=c+5.2;let z=!0;for(const x of[6,12,19,27]){const A=t(r+T*x,i+k*x);if(A>b-1||A>c+2){z=!1;break}}if(!z||t(r-T*6,i-k*6)>b-.6||t(r-T*12,i-k*12)>c+2.4)continue;const P=Math.min(S,25)*.6-m*2.2-l*.012;P<=s||(s=P,e={x:r,y:b,z:i,yaw:w,pitch:-.1,t:5})}}}if(e)return e}if(n==="kelp"){const e=new Map,s=(r,i)=>{const l=r+","+i;let c=e.get(l);if(!c){const d=Math.hypot(r*64+32,i*64+32)<330?1.45:1;c=Ts(r,i,ct,d).items,e.set(l,c)}return c};let o=null,a=-1/0;for(let r=-12;r<=12;r++)for(let i=-12;i<=12;i++){const l=i*16+3,c=r*16-5,d=Math.hypot(l,c);if(d<40||d>420)continue;const m=t(l,c),h=-m;if(h<17||h>46)continue;const u=Oe(l,c,m,8);if(u>3.2)continue;let p=0,f=0,v=0,y=0;const M=Math.floor(l/64),S=Math.floor(c/64);for(let T=-1;T<=1;T++)for(let k=-1;k<=1;k++)for(const b of s(M+k,S+T)){const z=b.x-l,P=b.z-c;z*z+P*P>484||(b.kind==="kelp"?(p++,v+=z,y+=P):(b.kind==="seafan"||b.kind==="sponge"||b.kind==="staghorn"||b.kind==="brain"||b.kind==="table")&&f++)}if(p<8)continue;const g=p*2+f-u*3-d*.01;if(g<=a)continue;const w=Math.hypot(v,y)>1?Math.atan2(v,y):Math.atan2(-l,-c);a=g,o={x:l,y:Math.min(-2.2,m+4.4),z:c,yaw:w,pitch:.02,t:6.2}}if(o)return o}if(n==="deep"){let e=null,s=-1/0;for(let o=-24;o<=24;o++)for(let a=-24;a<=24;a++){const r=a*24+5,i=o*24-3,l=Math.hypot(r,i);if(l>640)continue;const c=t(r,i);if(-c<190)continue;const m=Oe(r,i,c,10);if(m>5)continue;const h=c+4.6;for(let u=0;u<24;u++){const p=u/24*Math.PI*2,f=Math.sin(p),v=Math.cos(p);let y=!0;for(const k of[6,12,20,30,42,56,72,90]){const b=t(r+f*k,i+v*k);if(b>h-1.2||k>=20&&b>c+1.2){y=!1;break}}if(!y||t(r-f*6,i-v*6)>h-1||t(r-f*12,i-v*12)>h-.2)continue;const M=c-(t(r+f*42,i+v*42)+t(r+f*64,i+v*64)*1.2+t(r+f*90,i+v*90)*1.4)/3.6;let S=-1/0,g=0,w=!1;for(const k of[-1,1]){let b=-1/0,z=-1/0;for(const P of[16,22,30,40,52,66,82])for(const x of[.25,.7,1.15]){const A=t(r+f*P*x-v*k*P,i+v*P*x+f*k*P)-h;P<=24?z=Math.max(z,A):P<=70&&(b=Math.max(b,A))}z>3&&(w=!0),b>6&&g++,S=Math.max(S,b)}const T=Math.min(M+6,16)*.6+Math.min(S,45)*.55+(g===2?8:0)-(w?20:0)-m*1.5-l*.008;T<=s||(s=T,e={x:r,y:h,z:i,yaw:p,pitch:-.08,t:4.6})}}if(e)return e}if(n==="vent"){const e=ao("vents",9,17);if(e)return ro(e,17,7.5,2.6,6.4)}if(n==="whalefall"){const e=ao("whalefall",9,14);if(e)return ro(e,14,5.2,1.1,4.8)}if(n==="shrine"){const e=Pe.find(o=>o.kind==="shrine"),s=Ue(e,ct);return io(s,9.5,2.6,.04,4.6)}if(n==="colonnade"){const e=Pe.find(o=>o.kind==="colonnade"),s=Ue(e,ct);return io(s,12,3,.02,4.2)}return{x:.3,y:Math.max(t(.3,-2.6)+2.5,-6.9),z:-2.6,yaw:.06,pitch:-.055,t:4.2}}async function Wa(n){bo=n==="diver"||kt.get("view")==="front";const t=Ga(n),e=Vt("x",t.x),s=Vt("z",t.z),o=kt.has("y")?Vt("y",t.y):kt.has("x")||kt.has("z")||kt.has("alt")?Math.max(De(e,s)+Vt("alt",2.9),-700):t.y,a=Vt("yaw",t.yaw),r=Vt("pitch",t.pitch),i=Ca??Vt("t",t.t),l=Sa||n==="mobile";if(n==="mobile"&&(ft.touchMode=!0,document.body.classList.add("has-touch")),l){document.body.classList.remove("is-loading"),st.showPlaying(),st.setTier(ae);const d=document.getElementById("intro");d&&(d.style.display="none")}else document.body.classList.add("shot-mode");t.site&&Q.ensureLandmark(t.site),B.teleport(e,o,s,a,r),t.site&&Q.ensureLandmark(t.site),Q.update(B.pos,i,999,!0),ie.animate(i,2.3+i,.32,.12),ie.sync(B.pos,B.yaw,B.pitch,0,B.lightPower),tt.snap(B.pos,B.yaw,B.pitch,ct),tt.update(.016,i,B.pos,B.vel,{yaw:B.yaw,pitch:B.pitch,strafe:0,boost:0,speedNorm:0,reducedMotion:!1},ct),Rt=i,yt.uTime.value=i,vt.update(tt.camera,Math.max(0,-tt.camera.position.y),B.lightPower,!1);const c=Q.ventEmitters();if(c.length>0){const d=tt.camera.position.x,m=tt.camera.position.y,h=tt.camera.position.z;for(let u=0;u<90;u++)ee.feedVents(c,d,m,h,.066,i-6+u*.066),ee.update(.066)}if(l){tt.camera.updateMatrixWorld();const d=ws(B.depth);st.update({depth:B.depth,heading:B.headingDeg,zoneName:d.name,zoneId:d.id,camera:tt.camera,scanMarkers:[],scanActive:!1,scanProgress:0,logOpen:!1,paused:!1})}re();try{await lt.compileAsync(Q.scene,tt.camera)}catch{}for(let d=0;d<3;d++)Rt=i+d*.016,Cs(Rt);ge=!0,window.__ready=!0,window.__shot={name:n,x:e,y:o,z:s,yaw:a,pitch:r,t:i,tier:ae,canvas:[qt.width,qt.height]}}function _a(){return Rt}const Va={state:()=>{const n=ws(B.depth);return{ready:ge,mode:ht,seed:ct,tier:ae,quality:et.quality,renderScale:Ot,paused:St,logOpen:Ct,pos:[B.pos.x,B.pos.y,B.pos.z],yaw:B.yaw,pitch:B.pitch,depth:B.depth,speed:B.speed(),heading:B.headingDeg,zone:n.id,scanTime:B.scanTime,scanCooldown:B.scanCooldown,scanMarkers:B.scanMarkerTargets.length,catalog:[...et.catalog],relics:[...et.relics],deepest:et.deepest,distance:B.distance,bestDistance:et.bestDistance,world:Q.stats(),notices:document.getElementById("notice-stack")?.children.length??0,render:{calls:lt.info.render.calls,triangles:lt.info.render.triangles},canvas:[qt.width,qt.height]}},teleport:(n,t,e,s=0,o=0)=>{B.teleport(n,t,e,s,o),tt.snap(B.pos,s,o,ct),Q.update(B.pos,Rt,999,!0)},startPose:()=>({x:ut.x,y:ut.y,z:ut.z,yaw:ut.yaw,pitch:ut.pitch}),returnToReef:()=>To(),setTier:n=>Ao(n),setMuted:n=>So(n),pause:()=>Ke(),resume:()=>ye(),openLog:(n=!1)=>Ye(n),closeLog:()=>He(),findLandmark:n=>Q.findLandmark(n,B.pos.x,B.pos.z),discoverNearby:(n=5)=>{B.forceDiscoverAll(n),st.refreshLog()},notice:(n,t,e)=>st.pushNotice(n,t,e),markers:()=>B.scanMarkerTargets,draw:()=>Cs(Rt),seabedY:(n,t)=>nt(n,t,ct),biomeAt:(n,t)=>Ms(n,t,ct),cellPlan:(n,t)=>Ts(n,t,ct),save:et,player:B,world:Q,camera:tt,audio:dt,input:ft,pipeline:ne,shared:yt,renderer:lt,hud:st,time:_a};window.__HADAL__=Va;qt.addEventListener("webglcontextlost",n=>{n.preventDefault(),ht==="play"&&(St=!0,ft.setEnabled(!1)),Ss("The graphics context was lost","The browser reset the graphics device. Your dive is saved. Reload to return to the water.","Reload dive",()=>location.reload())});window.addEventListener("pagehide",()=>be());document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&be()});function Oa(){if(re(),ht==="shot"){Wa(wo);return}B.teleport(ut.x,ut.y,ut.z,ut.yaw,ut.pitch),tt.snap(B.pos,ut.yaw,ut.pitch,ct);const n=Q.chunkRadius;Q.chunkRadius=1,Q.update(B.pos,0,0,!0),Q.chunkRadius=n;const t=()=>{fs=performance.now(),requestAnimationFrame(ms)};if(ht==="bench"){document.body.classList.add("shot-mode"),Q.update(B.pos,0,999,!0);const s=()=>t();lt.compileAsync?lt.compileAsync(Q.scene,tt.camera).then(s,s):s();return}st.showPlaying(),document.body.classList.remove("is-loading"),be();const e=()=>{ps=0,t();const s=()=>{ge||(ge=!0,window.__ready=!0)};requestAnimationFrame(()=>requestAnimationFrame(s))};lt.compileAsync?lt.compileAsync(Q.scene,tt.camera).then(e,e):e()}Oa();
