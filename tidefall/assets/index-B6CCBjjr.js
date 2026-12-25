(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ri=typeof Float32Array<`u`?Float32Array:Array;function co(){var e=new ri(9);return ri!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[5]=0,e[6]=0,e[7]=0),e[0]=1,e[4]=1,e[8]=1,e}function n(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(c*E-o*k-l*T)*A,e[2]=(o*O-s*E+l*w)*A,e[3]=(i*O-r*k-a*D)*A,e[4]=(n*k-i*E+a*T)*A,e[5]=(r*E-n*O-a*w)*A,e[6]=(h*C-g*S+_*x)*A,e[7]=(g*b-m*C-_*y)*A,e[8]=(m*S-h*b+_*v)*A,e):null}function r(){var e=new ri(16);return ri!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function i(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function a(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}function o(e,t,n){var r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function s(e,t,n){var r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function c(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}function l(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}var u=function(e,t,n,r,i){var a=1/Math.tan(t/2);if(e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0){var o=1/(r-i);e[10]=(i+r)*o,e[14]=2*i*r*o}else e[10]=-1,e[14]=-2*r;return e};function d(){var e=new ri(3);return ri!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function f(e,t,n){var r=new ri(3);return r[0]=e,r[1]=t,r[2]=n,r}function p(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function m(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e}function h(e,t){var n=t[0],r=t[1],i=t[2],a=n*n+r*r+i*i;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function g(e,t,n,r){var i=t[0],a=t[1],o=t[2];return e[0]=i+r*(n[0]-i),e[1]=a+r*(n[1]-a),e[2]=o+r*(n[2]-o),e}(function(){var e=d();return function(t,n,r,i,a,o){var s,c;for(n||=3,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2];return t}})(),function(){var e=function(){var e=new ri(4);return ri!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0,e[3]=0),e}();return function(t,n,r,i,a,o){var s,c;for(n||=4,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],e[3]=t[s+3],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2],t[s+3]=e[3];return t}}();function _(e,t,n,r){let i=e.createShader(t);if(!i)throw Error(`Could not create shader ${r}`);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)||`unknown error`;throw e.deleteShader(i),Error(`Shader compile failed [${r}]: ${t}`)}return i}var v=class{gl;label;program;locs=new Map;constructor(e,t,n,r){this.gl=e,this.label=r,this.program=function(e,t,n,r){let i=_(e,e.VERTEX_SHADER,t,`${r}.vert`),a=_(e,e.FRAGMENT_SHADER,n,`${r}.frag`),o=e.createProgram();if(!o)throw Error(`Could not create program`);if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.deleteShader(i),e.deleteShader(a),!e.getProgramParameter(o,e.LINK_STATUS)){let t=e.getProgramInfoLog(o)||`unknown error`;throw e.deleteProgram(o),Error(`Program link failed [${r}]: ${t}`)}return o}(e,t,n,r)}use(){return this.gl.useProgram(this.program),this}loc(e){return this.locs.has(e)||this.locs.set(e,this.gl.getUniformLocation(this.program,e)),this.locs.get(e)??null}f(e,t){return this.gl.uniform1f(this.loc(e),t),this}i(e,t){return this.gl.uniform1i(this.loc(e),t),this}v2(e,t,n){return this.gl.uniform2f(this.loc(e),t,n),this}v3(e,t,n,r){return this.gl.uniform3f(this.loc(e),t,n,r),this}v3a(e,t){return this.gl.uniform3f(this.loc(e),t[0],t[1],t[2]),this}m3(e,t){return this.gl.uniformMatrix3fv(this.loc(e),!1,t),this}m4(e,t){return this.gl.uniformMatrix4fv(this.loc(e),!1,t),this}tex(e,t,n,r){return this.gl.activeTexture(this.gl.TEXTURE0+t),this.gl.bindTexture(n,r),this.gl.uniform1i(this.loc(e),t),this}dispose(){this.gl.deleteProgram(this.program)}};function y(e,t,n,r,i,a,o=e.LINEAR){let s=e.createTexture();if(!s)throw Error(`Could not create texture`);e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,r,t,n,0,i,a,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let c=e.createFramebuffer();if(!c)throw Error(`Could not create framebuffer`);e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER);if(l!==e.FRAMEBUFFER_COMPLETE)throw Error(`Framebuffer incomplete: 0x${l.toString(16)}`);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),{fbo:c,tex:s,w:t,h:n}}function b(e,t){t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.tex))}function x(e){let t=parseInt(e.replace(`#`,``),16),n=(t>>16&255)/255,r=(t>>8&255)/255,i=(t&255)/255,a=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[a(n),a(r),a(i)]}function S(e,t,n,r,i,a=1,o=1,s=1){return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=r[0]*o,e[5]=r[1]*o,e[6]=r[2]*o,e[7]=0,e[8]=i[0]*s,e[9]=i[1]*s,e[10]=i[2]*s,e[11]=0,e[12]=t[0],e[13]=t[1],e[14]=t[2],e[15]=1,e}function C(e,t,n,r,i,a,o){let s=n[0],c=n[1],l=n[2],u=Math.hypot(s,c,l)||1;s/=u,c/=u,l/=u;let d=r[0]-s*(s*r[0]+c*r[1]+l*r[2]),f=r[1]-c*(s*r[0]+c*r[1]+l*r[2]),p=r[2]-l*(s*r[0]+c*r[1]+l*r[2]),m=Math.hypot(d,f,p);return m<1e-5&&(f=d=0,m=p=1),d/=m,f/=m,p/=m,S(e,t,[c*p-l*f,l*d-s*p,s*f-c*d],[s,c,l],[d,f,p],i,a,o)}var w=`#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,T=`uniform sampler2D uTex;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;

in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 o = uTexel * 0.5;
  vec3 c = texture(uTex, vUv + vec2(-o.x, -o.y)).rgb;
  c += texture(uTex, vUv + vec2(o.x, -o.y)).rgb;
  c += texture(uTex, vUv + vec2(-o.x, o.y)).rgb;
  c += texture(uTex, vUv + vec2(o.x, o.y)).rgb;
  c *= 0.25;
  c = min(c, vec3(40.0));

  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-5);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-5);
  outColor = vec4(c * contrib, 1.0);
}
`,E=`uniform sampler2D uTex;
uniform vec2 uDir;

in vec2 vUv;
out vec4 outColor;

void main() {
  vec3 c = texture(uTex, vUv).rgb * 0.227027;
  c += texture(uTex, vUv + uDir * 1.384615).rgb * 0.316216;
  c += texture(uTex, vUv - uDir * 1.384615).rgb * 0.316216;
  c += texture(uTex, vUv + uDir * 3.230769).rgb * 0.070270;
  c += texture(uTex, vUv - uDir * 3.230769).rgb * 0.070270;
  outColor = vec4(c, 1.0);
}
`,D=`uniform sampler2D uTex;
uniform vec2 uSunUV;
uniform float uStrength;

in vec2 vUv;
out vec4 outColor;

void main() {
  const int TAPS = 22;
  vec2 delta = (uSunUV - vUv) / float(TAPS) * 0.92;
  vec2 uv = vUv;
  float sum = 0.0;
  float weight = 1.0;
  float wsum = 0.0;
  for (int i = 0; i < TAPS; i++) {
    uv += delta;
    vec2 suv = clamp(uv, vec2(0.001), vec2(0.999));
    vec3 s = texture(uTex, suv).rgb;
    sum += dot(s, vec3(0.299, 0.587, 0.114)) * weight;
    wsum += weight;
    weight *= 0.955;
  }
  sum = sum / wsum * uStrength;
  outColor = vec4(vec3(sum), 1.0);
}
`,O=`uniform sampler2D uScene;
uniform sampler2D uBloomA;
uniform sampler2D uBloomB;
uniform sampler2D uRays;
uniform vec2 uRes;
uniform float uTime;
uniform float uExposure;
uniform float uBarrel;
uniform float uSpeedBlur;
uniform float uDanger;
uniform float uWipe;
uniform float uFlash;
uniform float uAspect;
uniform vec3 uGrade;
uniform vec3 uSunColor;

in vec2 vUv;
out vec4 outColor;

vec3 ACESFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float hashG(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 toSRGB(vec3 c) {
  return mix(12.92 * c, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}

void main() {
  vec2 uv = vUv;
  vec2 cdir = uv - vec2(0.5);
  float r2 = dot(cdir, cdir);
  float r = sqrt(r2);

  float ca = (0.00036 + uBarrel * 0.0009 + uDanger * 0.0006) * (r2 * 2.4 + 0.15);
  vec3 col;

  // Speed / barrel rush: a restrained radial smear outside the centre.
  float blur = (uSpeedBlur * 0.012 + uBarrel * 0.010) * smoothstep(0.03, 0.55, r2);
  if (blur > 0.0005) {
    vec3 acc = vec3(0.0);
    float wsum = 0.0;
    for (int i = 0; i < 5; i++) {
      float t = float(i) / 4.0 - 0.5;
      vec2 suv = 0.5 + cdir * (1.0 + t * blur * 2.0);
      float w = 1.0 - abs(t) * 0.8;
      acc += texture(uScene, suv).rgb * w;
      wsum += w;
    }
    col = acc / wsum;
    col.r = texture(uScene, 0.5 + cdir * (1.0 + blur * 0.5) + cdir * ca * 2.0).r;
    col.b = texture(uScene, 0.5 + cdir * (1.0 + blur * 0.5) - cdir * ca * 2.0).b;
  } else {
    col.r = texture(uScene, uv + cdir * ca).r;
    col.g = texture(uScene, uv).g;
    col.b = texture(uScene, uv - cdir * ca).b;
  }

  vec3 bloomA = texture(uBloomA, uv).rgb;
  vec3 bloomB = texture(uBloomB, uv).rgb;
  vec3 bloom = bloomA * 0.54 + bloomB * 0.60;
  col += bloom * 0.22;

  float rays = texture(uRays, uv).r;
  col += uSunColor * rays * 0.17 * (1.0 - 0.45 * uBarrel);

  // Exposure, per-wave grade and filmic tone curve.
  col *= uExposure * uGrade;
  col += vec3(0.20, 0.32, 0.36) * uFlash;

  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  // Clean contrast: deeper water, saturated mids, warm highs, cool teal shadows.
  col = max(col, 0.0);
  col *= mix(0.94, 1.07, smoothstep(0.015, 0.55, lum));
  lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(lum), col, 1.12 + 0.08 * uBarrel - 0.10 * uDanger);
  col += vec3(-0.0015, 0.0040, 0.0085) * (1.0 - smoothstep(0.0, 0.35, lum));
  col *= mix(vec3(1.0), vec3(1.045, 1.0, 0.945), smoothstep(0.25, 1.4, lum));

  // Tube-light: deep edges and a cooler grade when the lip is overhead.
  float edge = smoothstep(0.10, 0.48, r2);
  col = mix(col, col * vec3(0.74, 0.95, 0.97) + vec3(0.0, 0.006, 0.012), uBarrel * edge);
  float vig = smoothstep(1.04, 0.26, r * 1.36);
  col *= mix(0.54, 1.0, vig);

  // Foam rush: white pressure when the break is on top of you.
  col += vec3(0.9, 0.95, 0.95) * uDanger * smoothstep(0.4, 1.0, r) * 0.08;

  col = ACESFilm(col * 1.02);
  col = toSRGB(col);

  // Fine film grain and dither so sky gradients never band.
  float grain = hashG(gl_FragCoord.xy + fract(uTime) * 311.0) - 0.5;
  col += grain * 0.016 * (1.0 - 0.45 * smoothstep(0.4, 1.0, lum));
  col += (hashG(gl_FragCoord.xy * 1.37 + 17.0) - 0.5) / 255.0;

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,k=`#version 300 es
precision highp float;
precision highp sampler2D;
`,A=class{gl;hdr;bright;blur;rays;composite;halfA=null;halfB=null;quarterA=null;quarterB=null;rayTarget=null;emptyVAO;w=0;h=0;internalFormat;type;constructor(e,t){this.gl=e,this.hdr=t,this.internalFormat=t?e.RGBA16F:e.RGBA8,this.type=t?e.HALF_FLOAT:e.UNSIGNED_BYTE,this.bright=new v(e,w,k+T,`post-bright`),this.blur=new v(e,w,k+E,`post-blur`),this.rays=new v(e,w,k+D,`post-rays`),this.composite=new v(e,w,k+O,`post-composite`);let n=e.createVertexArray();if(!n)throw Error(`Could not create empty VAO`);this.emptyVAO=n}resize(e,t){if(e===this.w&&t===this.h&&this.halfA)return;this.w=e,this.h=t;let n=this.gl;b(n,this.halfA),b(n,this.halfB),b(n,this.quarterA),b(n,this.quarterB),b(n,this.rayTarget);let r=Math.max(1,Math.floor(e/2)),i=Math.max(1,Math.floor(t/2)),a=Math.max(1,Math.floor(e/4)),o=Math.max(1,Math.floor(t/4));this.halfA=y(n,r,i,this.internalFormat,n.RGBA,this.type),this.halfB=y(n,r,i,this.internalFormat,n.RGBA,this.type),this.quarterA=y(n,a,o,this.internalFormat,n.RGBA,this.type),this.quarterB=y(n,a,o,this.internalFormat,n.RGBA,this.type),this.rayTarget=y(n,a,o,this.internalFormat,n.RGBA,this.type),n.bindFramebuffer(n.FRAMEBUFFER,null)}drawInto(e,t){let n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,e.fbo),n.viewport(0,0,e.w,e.h),n.bindVertexArray(this.emptyVAO),n.drawArrays(n.TRIANGLES,0,3)}render(e,t){let n=this.gl;this.halfA&&this.halfB&&this.quarterA&&this.quarterB&&this.rayTarget&&(n.disable(n.DEPTH_TEST),n.disable(n.BLEND),n.depthMask(!1),this.bright.use().tex(`uTex`,0,n.TEXTURE_2D,e).v2(`uTexel`,1/this.w,1/this.h).f(`uThreshold`,1.18).f(`uKnee`,.5),this.drawInto(this.halfA,this.bright),this.blur.use().tex(`uTex`,0,n.TEXTURE_2D,this.halfA.tex).v2(`uDir`,1/this.halfA.w,0),this.drawInto(this.halfB,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.halfB.tex).v2(`uDir`,0,1/this.halfA.h),this.drawInto(this.halfA,this.blur),this.blur.use().tex(`uTex`,0,n.TEXTURE_2D,this.halfA.tex).v2(`uDir`,.9/this.halfA.w,0),this.drawInto(this.quarterA,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.quarterA.tex).v2(`uDir`,0,.9/this.quarterA.h),this.drawInto(this.quarterB,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.quarterB.tex).v2(`uDir`,1/this.quarterA.w,0),this.drawInto(this.quarterA,this.blur),this.rays.use().tex(`uTex`,0,n.TEXTURE_2D,this.quarterA.tex).v2(`uSunUV`,t.sunUV[0],t.sunUV[1]).f(`uStrength`,t.rayStrength),this.drawInto(this.rayTarget,this.rays),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,this.w,this.h),this.composite.use().tex(`uScene`,0,n.TEXTURE_2D,e).tex(`uBloomA`,1,n.TEXTURE_2D,this.halfA.tex).tex(`uBloomB`,2,n.TEXTURE_2D,this.quarterA.tex).tex(`uRays`,3,n.TEXTURE_2D,this.rayTarget.tex).v2(`uRes`,this.w,this.h).f(`uTime`,t.time).f(`uExposure`,t.exposure).f(`uBarrel`,t.barrel).f(`uSpeedBlur`,t.speedBlur).f(`uDanger`,t.danger).f(`uWipe`,t.wipe).f(`uFlash`,t.flash).f(`uAspect`,this.w/Math.max(1,this.h)).v3a(`uGrade`,t.grade).v3a(`uSunColor`,t.sunColor),n.bindVertexArray(this.emptyVAO),n.drawArrays(n.TRIANGLES,0,3),n.bindVertexArray(null),n.depthMask(!0))}dispose(){let e=this.gl;b(e,this.halfA),b(e,this.halfB),b(e,this.quarterA),b(e,this.quarterB),b(e,this.rayTarget),this.halfA=this.halfB=this.quarterA=this.quarterB=this.rayTarget=null,this.bright.dispose(),this.blur.dispose(),this.rays.dispose(),this.composite.dispose(),e.deleteVertexArray(this.emptyVAO)}},ee=`precision highp float;

// Scene palette, set per wave by the renderer (linear RGB).
uniform vec3 uSunColor;
uniform vec3 uZenith;
uniform vec3 uMidCool;
uniform vec3 uMidWarm;
uniform vec3 uHorizonCool;
uniform vec3 uHorizonWarm;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

float saturate(float x) { return clamp(x, 0.0, 1.0); }

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Value noise with analytic derivatives: x = value, yz = gradient.
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k4 = a - b - c + d;
  float val = a + k1 * u.x + k2 * u.y + k4 * u.x * u.y;
  vec2 g = vec2(du.x * (k1 + k4 * u.y), du.y * (k2 + k4 * u.x));
  return vec3(val, g);
}

float fbm3(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p = m * p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s / 0.875;
}

float fbm4(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = m * p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s / 0.9375;
}

// Fractal noise with gradient: x = value, yz = gradient.
vec3 fbmD(vec2 p, int octaves) {
  vec3 sum = vec3(0.0);
  float amp = 0.5;
  float norm = 0.0;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  mat2 mt = transpose(m);
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    vec3 n = vnoiseD(p);
    sum.x += amp * n.x;
    sum.yz += amp * (mt * n.yz);
    p = m * p * 2.03 + vec2(17.1, 9.2);
    norm += amp;
    amp *= 0.5;
  }
  sum.x /= norm;
  sum.yz /= norm * 2.0;
  return sum;
}

// Linear-space analytic sky gradient shared by sky, ocean, wave and fog.
vec3 skyGradient(vec3 d, vec3 sunDir) {
  float h = max(d.y, 0.0);
  vec2 dxz = normalize(d.xz + vec2(1e-5));
  float az = pow(max(dot(dxz, normalize(sunDir.xz + vec2(1e-5))), 0.0), 2.0);
  vec3 horizon = mix(uHorizonCool, uHorizonWarm, az);
  vec3 mid = mix(uMidCool, uMidWarm, az);
  vec3 col = mix(horizon, mid, smoothstep(0.035, 0.30, h));
  col = mix(col, uZenith, smoothstep(0.16, 0.84, h));
  // Hold a clean warm band near the horizon so the tube opening stays golden
  // instead of washing out to pale grey.
  col = mix(col, horizon * 1.06 + 0.010, exp(-h * 16.0) * 0.40);
  col += uHorizonWarm * az * exp(-h * 9.0) * 0.06;
  float sd = max(dot(d, sunDir), 0.0);
  col += uSunColor * (pow(sd, 6.0) * 0.045 + pow(sd, 36.0) * 0.10 + pow(sd, 240.0) * 0.32);
  return col;
}
`,te=`uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;
uniform vec2 uRes;

out vec4 outColor;

vec3 cloudField(vec2 p) {
  vec2 w = vec2(fbm3(p * 1.4 + vec2(3.1, 7.7)), fbm3(p * 1.4 + vec2(11.3, 2.9)));
  float base = fbm4(p * 2.0 + w * 1.5);
  float detail = fbm3(p * 8.0 + w * 2.4);
  return vec3(base + (detail - 0.5) * 0.34, w);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 ndc = uv * 2.0 - 1.0;
  vec4 nearP = uInvViewProj * vec4(ndc, -1.0, 1.0);
  vec4 farP = uInvViewProj * vec4(ndc, 1.0, 1.0);
  nearP /= nearP.w;
  farP /= farP.w;
  vec3 dir = normalize(farP.xyz - nearP.xyz);
  vec3 sunDir = normalize(uSunDir);
  float sd = max(dot(dir, sunDir), 0.0);

  vec3 col = skyGradient(dir, sunDir);

  // High, thin cirrus veil.
  if (dir.y > 0.04) {
    float tHigh = (2600.0 - uCamPos.y) / dir.y;
    vec2 hp = (uCamPos.xz + dir.xz * tHigh) * 0.00019 + vec2(uTime * 0.0022, 0.0);
    float wisp = fbm4(vec2(hp.x * 1.2, hp.y * 3.4) + vec2(2.0, 7.0));
    wisp = smoothstep(0.52, 0.80, wisp) * smoothstep(0.06, 0.22, dir.y) * (1.0 - smoothstep(0.55, 0.9, dir.y));
    vec3 wispCol = mix(vec3(0.62, 0.74, 0.88), uSunColor * 1.05 + vec3(0.12), 0.30 + 0.70 * pow(sd, 1.6));
    col = mix(col, wispCol, wisp * 0.24);
  }

  // Low cumulus banks, built on a plane overhead.
  if (dir.y > 0.004) {
    float t = (900.0 - uCamPos.y) / dir.y;
    vec2 pp = uCamPos.xz + dir.xz * t;
    vec2 cp = pp * 0.00075 + vec2(uTime * 0.0040, uTime * 0.0008);
    vec3 cf = cloudField(cp);
    float cfSun = cloudField(cp + vec2(0.050, 0.020)).x;
    float alt = dir.y;
    // Keep the lowest horizon clear so the sun and islands stay legible.
    float band = smoothstep(0.10, 0.28, alt) * (1.0 - smoothstep(0.36, 0.60, alt));
    float midBand = smoothstep(0.22, 0.40, alt) * (1.0 - smoothstep(0.56, 0.84, alt));
    float billow = (fbm3(cp * 6.5 + cf.yz * 2.4) - 0.5) * 0.36;
    float puff = (fbm3(cp * 19.0 + cf.yz * 3.1 + billow * 2.0) - 0.5) * 0.18;
    float dens = cf.x + billow + puff + band * 0.085 + midBand * 0.03;
    float cover = smoothstep(0.555, 0.675, dens) * max(band, midBand * 0.42);
    cover *= smoothstep(0.05, 0.24, alt);

    float thick = smoothstep(0.58, 0.84, dens);
    float core = 1.0 - thick * 0.55;
    float light = clamp(0.46 + (dens - cfSun) * 6.5, 0.0, 1.0);
    // Cool blue-grey shadows, cream-lit tops warmed by the low sun.
    vec3 shadeCol = mix(vec3(0.10, 0.18, 0.36), vec3(0.32, 0.42, 0.60), core);
    vec3 warmLit = mix(vec3(0.98, 0.93, 0.86), uSunColor * 1.06 + vec3(0.16), 0.45 + 0.55 * pow(sd, 1.4));
    float edge = smoothstep(0.53, 0.60, dens) * (1.0 - smoothstep(0.62, 0.74, dens));
    vec3 cloudCol = mix(shadeCol, warmLit, clamp(light * 0.86 + core * 0.14 + 0.08 * pow(sd, 2.0), 0.0, 1.0));
    cloudCol += uSunColor * edge * pow(sd, 4.0) * 0.34;
    cloudCol = mix(cloudCol, shadeCol * 0.84, (1.0 - smoothstep(0.12, 0.34, alt)) * 0.50);
    col = mix(col, cloudCol, clamp(cover * 0.92, 0.0, 0.92));
  }

  // Sun disc, corona and wide warm scatter.
  float disc = smoothstep(0.99972, 0.99990, sd);
  col += uSunColor * disc * 15.0;
  col += uSunColor * (pow(sd, 900.0) * 1.05 + pow(sd, 110.0) * 0.10 + pow(sd, 14.0) * 0.03);

  // Blend the lower rim into the horizon haze.
  float below = smoothstep(0.0, -0.08, dir.y);
  col = mix(col, skyGradient(vec3(dir.x, 0.01, dir.z), sunDir), below);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,ne=`#version 300 es
layout(location = 0) in vec2 aGrid;
uniform mat4 uViewProj;
uniform vec3 uCamPos;
out vec3 vWorld;

void main() {
  vec2 center = uCamPos.xz + vec2(600.0, 0.0);
  vec2 xz = center + aGrid * vec2(3000.0, 2200.0);
  vec3 world = vec3(xz.x, 0.02, xz.y);
  vWorld = world;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,re=`uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;

in vec3 vWorld;
out vec4 outColor;

void main() {
  vec3 sunDir = normalize(uSunDir);
  vec3 toCam = uCamPos - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  vec2 p = vWorld.xz;

  // Long open-ocean swell plus fine wind chop (smooth, non-blotchy).
  vec3 s1 = fbmD(p * 0.013 + vec2(uTime * 0.020, -uTime * 0.028), 3);
  vec3 s2 = fbmD(p * 0.055 + vec2(-uTime * 0.040, uTime * 0.050), 2);
  vec3 s3 = vnoiseD(p * 0.50 + vec2(uTime * 0.26, -uTime * 0.18));

  vec2 g = s1.yz * 0.80 + s2.yz * 0.42 + s3.yz * 0.06;
  float ph1 = dot(p, vec2(0.18, 0.10)) - uTime * 0.90;
  float ph2 = dot(p, vec2(0.075, 0.20)) - uTime * 0.64 + 1.3;
  float ph3 = dot(p, vec2(-0.20, 0.14)) - uTime * 1.15 + 4.0;
  g += vec2(0.18, 0.10) * cos(ph1) * 0.62;
  g += vec2(0.075, 0.20) * cos(ph2) * 0.40;
  g += vec2(-0.20, 0.14) * cos(ph3) * 0.20;

  float detailFade = 1.0 / (1.0 + dist * 0.00072);
  float strength = mix(0.26, 1.05, detailFade);
  vec3 N = normalize(vec3(-g.x * strength, 1.0, -g.y * strength));

  float NoV = max(dot(N, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.010;
  R = normalize(R);
  vec3 sky = skyGradient(R, sunDir);

  // Deep blue-teal body, richer and a little lighter toward the horizon.
  float rich = saturate(s1.x * 0.8 + 0.25);
  vec3 deep = mix(vec3(0.004, 0.036, 0.080), vec3(0.010, 0.110, 0.150), rich);
  deep += vec3(0.012, 0.070, 0.075) * pow(max(dot(V, -sunDir) * 0.5 + 0.5, 0.0), 2.0) * 0.14;

  vec3 col = mix(deep, sky * 0.78, clamp(F * 0.82, 0.0, 1.0));

  // Sun path and sparkle.
  float sd = max(dot(R, sunDir), 0.0);
  vec3 sunCol = uSunColor;
  col += sunCol * (pow(sd, 420.0) * 2.6 + pow(sd, 64.0) * 0.26 + pow(sd, 9.0) * 0.04);

  float sparkleN = vnoise(p * 2.1 + vec2(uTime * 0.42, -uTime * 0.25));
  float sparkleN2 = vnoise(p * 6.4 - vec2(uTime * 0.6, uTime * 0.34));
  float sparkle = smoothstep(0.84, 0.97, sparkleN * 0.55 + sparkleN2 * 0.45);
  col += sunCol * sparkle * (pow(sd, 10.0) * 0.30 + pow(sd, 40.0) * 0.80) * (0.18 + 0.82 * detailFade);

  // Sparse whitecaps in the middle distance.
  float capN = fbm3(p * 0.075 + vec2(uTime * 0.02, -uTime * 0.03));
  float cap = smoothstep(0.84, 0.95, capN + s2.x * 0.06) * smoothstep(360.0, 60.0, dist) * 0.18;
  vec3 capCol = vec3(0.55, 0.68, 0.74) * (0.55 + 0.5 * max(dot(N, sunDir), 0.0));
  col = mix(col, capCol, cap);

  // Aerial perspective into the horizon colour.
  vec3 viewDir = normalize(vWorld - uCamPos);
  vec3 fogCol = skyGradient(normalize(vec3(viewDir.x, 0.012, viewDir.z)), sunDir) * 0.86;
  float fog = 1.0 - exp(-dist * 0.00034);
  col = mix(col, fogCol, fog);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,ie=`#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec3 aInfo;

uniform mat4 uViewProj;

out vec3 vWorld;
out vec3 vNormal;
out vec3 vInfo;
flat out float vZone;

void main() {
  vWorld = aPos;
  vNormal = aNormal;
  vInfo = aInfo;
  // Zone must not blend across the crest: face and lip are different materials.
  vZone = aInfo.z;
  gl_Position = uViewProj * vec4(aPos, 1.0);
}
`,ae=`uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uBarrel;
uniform float uBreakX;
uniform float uCrestH;

in vec3 vWorld;
in vec3 vNormal;
in vec3 vInfo;
flat in float vZone;
out vec4 outColor;

// Arc length up the face, in metres (the face runs 24 m across and uCrestH up).
float arcFace(float p) {
  float y = uCrestH * pow(p, 1.85);
  float z = 24.0 * p;
  return sqrt(y * y + z * z) + 0.6 * (1.0 - p);
}

vec3 foamColor(float NoL, float back, float sd, float lace) {
  float lit = clamp(0.16 + 0.55 * NoL + 0.40 * back, 0.0, 1.0);
  vec3 shade = vec3(0.26, 0.43, 0.56);
  vec3 bright = vec3(1.04, 1.01, 0.94) * (0.62 + 0.38 * uSunColor.g);
  vec3 base = mix(shade, bright, lit);
  base *= 0.84 + 0.24 * lace;
  base += uSunColor * 0.05 * pow(sd, 8.0);
  return base;
}

void main() {
  vec3 sunDir = normalize(uSunDir);
  vec3 SUN = uSunColor;
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorld);
  float dist = length(uCamPos - vWorld);

  float zone = vZone;
  float isHeap = step(1.5, zone);
  float isLip = step(0.5, zone) * (1.0 - isHeap);
  float d = vInfo.x;
  float pv = vInfo.y;

  float NoV = max(dot(N, V), 0.0);
  float back = pow(clamp(dot(-V, sunDir), 0.0, 1.0), 2.0);
  vec3 R0 = reflect(-V, N);
  R0.y = abs(R0.y) + 0.01;
  R0 = normalize(R0);
  float sd0 = max(dot(R0, sunDir), 0.0);
  float NoL = max(dot(N, sunDir), 0.0);

  // ------------------------------------------------------------ whitewater heap
  if (isHeap > 0.5) {
    if (!gl_FrontFacing) N = -N;
    // Dense foam billows with cool teal hollows (churning along the x axis).
    vec2 hp = vec2(d * 0.22 + uTime * 0.42, pv * 5.6 - uTime * 0.15);
    vec3 ca = fbmD(hp, 3);
    vec3 cb = fbmD(hp * 2.5 + ca.xz * 0.9 + vec2(-uTime * 0.30, 1.7), 2);
    float billow = ca.x * 0.62 + cb.x * 0.38;
    float thick = smoothstep(0.40, 0.56, billow);
    float holes = smoothstep(0.50, 0.34, ca.x) * (1.0 - smoothstep(0.55, 0.9, pv)) * 0.80;
    float topLit = clamp(0.30 + 0.70 * N.y, 0.0, 1.0);
    vec3 deep = mix(vec3(0.010, 0.070, 0.110), vec3(0.035, 0.19, 0.23), clamp(0.35 + 0.65 * NoL + 0.40 * back, 0.0, 1.0));
    vec3 fcol = foamColor(NoL, back, sd0, cb.x) * (0.70 + 0.36 * topLit) * (0.86 + 0.24 * cb.x);
    vec3 col = mix(deep, fcol, clamp(thick * (1.0 - holes), 0.0, 1.0));
    col += SUN * pow(sd0, 40.0) * 0.08 * smoothstep(0.42, 0.78, billow);
    // Spray shade near the base, sunlit crown.
    col *= 0.86 + 0.20 * smoothstep(0.2, 0.9, pv);
    vec3 vdirH = normalize(vWorld - uCamPos);
    vec3 hz = skyGradient(normalize(vec3(vdirH.x, 0.05, vdirH.z)), sunDir) * 0.86;
    float fogH = 1.0 - exp(-dist * 0.00050);
    col = mix(col, hz, fogH * 0.34);
    outColor = vec4(max(col, 0.0), 1.0);
    return;
  }

  // ------------------------------------------------------------ clean swell
  float faceLen = sqrt(uCrestH * uCrestH + 576.0);
  float sM = isLip > 0.5 ? faceLen + pv * 38.0 : arcFace(pv);
  float hgt = isLip > 0.5 ? 1.0 + 0.16 * pv : pv;
  float hC = min(hgt, 1.0);
  float ceil = isLip * smoothstep(0.02, 0.30, -N.y);
  float outerLip = isLip * (1.0 - ceil);
  float ll = isLip * smoothstep(0.0, 0.5, pv);

  vec3 T1 = normalize(vec3(1.0, 0.0, 0.0) - N * dot(N, vec3(1.0, 0.0, 0.0)) + vec3(1e-5, 0.0, 0.0));
  vec3 T2 = normalize(cross(N, T1));

  // Silky vertical water flow: noise stretched across the face (s) and slow
  // along the line (d), so the wall reads as drawn-up glass instead of blotches.
  float fade = 1.0 / (1.0 + dist * 0.016);
  float stream = 1.0 - 0.55 * ceil - 0.30 * ll;
  vec3 fl1 = fbmD(vec2(d * 0.036 + uTime * 0.020, sM * 0.105 - uTime * 0.030), 3);
  vec3 fl2 = fbmD(vec2(d * 0.140 + uTime * 0.050 + fl1.x * 0.35, sM * 0.38 - uTime * 0.085), 2);
  vec3 fl3 = vnoiseD(vec2(d * 0.85 + uTime * 0.20, sM * 1.20 - uTime * 0.24) + fl2.xz * 1.2);
  float fw = 0.30 + 0.70 * fade;
  float gd = (fl1.y * 0.042 + fl2.y * 0.066 + fl3.y * 0.140 * fw) * stream;
  float gs = (fl1.z * 0.070 + fl2.z * 0.100 + fl3.z * 0.150 * fw) * stream;
  vec3 Nd = normalize(N - (T1 * gd + T2 * gs));

  NoL = max(dot(Nd, sunDir), 0.0);
  float wrapL = clamp((dot(Nd, sunDir) + 0.40) / 1.40, 0.0, 1.0);
  NoV = max(dot(Nd, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 R = reflect(-V, Nd);
  R.y = abs(R.y) + 0.012;
  R = normalize(R);
  float sd = max(dot(R, sunDir), 0.0);
  vec3 skyRefl = skyGradient(R, sunDir);

  // Water body: deep sapphire in the trough, rich teal on the wall, luminous
  // jade at the crest and through the thin roof of the barrel.
  vec3 cDeep = vec3(0.003, 0.022, 0.062);
  vec3 cMid  = vec3(0.008, 0.085, 0.180);
  vec3 cTeal = vec3(0.012, 0.210, 0.270);
  vec3 cJade = vec3(0.075, 0.430, 0.365);
  vec3 body = mix(cDeep, cMid, smoothstep(0.0, 0.46, hC));
  body = mix(body, cTeal, smoothstep(0.32, 0.80, hC) * 0.96);
  body = mix(body, cJade, smoothstep(0.78, 1.0, hC) * 0.52);

  // Slow brightness drift plus glassy light streamers rising through the wall.
  float drift = fl1.x * 0.55 + fl2.x * 0.45;
  body *= 0.82 + 0.36 * drift;
  float vein = smoothstep(0.56, 0.82, fl1.x * 0.62 + fl2.x * 0.38);
  body += cTeal * (0.16 * smoothstep(0.54, 0.84, fl2.x) + 0.26 * vein) * smoothstep(0.08, 0.74, hC);

  vec3 amb = mix(vec3(0.012, 0.040, 0.070), vec3(0.10, 0.22, 0.30), 0.5 + 0.5 * Nd.y);
  vec3 col = body * (0.86 + amb * 0.90 + wrapL * 0.46);
  // Value structure: deep shadowed trough, luminous mid-wall and crest.
  col *= mix(0.52, 1.15, smoothstep(0.0, 0.80, hC));
  // The wall brightens toward the open shoulder where the sun rakes across it.
  col *= 0.88 + 0.24 * smoothstep(-25.0, 35.0, d);
  // Warm gold edge along the top of the crest.
  col += SUN * pow(max(dot(Nd, sunDir), 0.0), 3.0) * smoothstep(0.88, 0.995, hC) * 0.16;

  // Barrel roof: saturated teal underside with light veins and a thinner,
  // brighter crown where sunlight bleeds through the lip.
  float roofT = smoothstep(0.05, 0.95, pv);
  vec3 roofCol = mix(vec3(0.006, 0.085, 0.120), vec3(0.030, 0.260, 0.250), roofT);
  float ribs = fbm3(vec2(d * 0.05 + sM * 0.014 + uTime * 0.008, sM * 0.34 - uTime * 0.12));
  roofCol *= 0.82 + 0.36 * ribs;
  roofCol += cJade * 0.55 * smoothstep(0.55, 0.90, ribs) * (0.20 + 0.50 * roofT);
  roofCol *= 0.82 + 0.28 * back;
  col = mix(col, roofCol, ceil * 0.92);

  // Sunlit outer face of the pitching lip (richer aqua, not pale glass).
  vec3 lipCol = mix(cTeal * 0.92, cJade, smoothstep(0.0, 0.85, pv)) * (0.84 + 0.46 * wrapL);
  col = mix(col, lipCol, outerLip * 0.74);

  // Fresnel sky sheen on the glassy wall (kept low; the roof stays dark).
  vec3 reflCol = skyRefl * 0.76;
  col = mix(col, reflCol, clamp(F * 0.40 * (1.0 - 0.80 * ceil), 0.0, 0.58));

  // Warm backlit translucency near the crest and through the pitching lip.
  float sssMask = smoothstep(0.50, 0.99, hC) * (0.35 + 0.40 * ll) + outerLip * 0.12;
  float sss = back * clamp(sssMask, 0.0, 1.2) * (0.35 + 0.65 * pow(1.0 - NoV, 1.5));
  col += (cJade * 1.05 + SUN * 0.20) * sss * 0.82 * (1.0 - 0.85 * ceil);

  // Sunlit rim along the lip's outer edge.
  col += SUN * pow(NoL, 2.6) * outerLip * (0.05 + 0.30 * pv * pv);

  // Glossy sun sheen and fine golden glitter (small points, never big smears).
  float spec = pow(sd, 500.0) * 1.15 + pow(sd, 70.0) * 0.085 + pow(sd, 22.0) * 0.030 + pow(sd, 8.0) * 0.008;
  float micro = vnoiseD(vec2(d * 2.3, sM * 3.1) + vec2(uTime * 0.50, -uTime * 0.35) + fl2.xz * 0.8).x;
  float sparkle = smoothstep(0.84, 0.97, micro * 0.60 + fl3.x * 0.40) * fade;
  float gloss = 1.0 - ceil;
  col += SUN * gloss * (spec * (0.45 + 0.55 * fade) + sparkle * (pow(sd, 30.0) * 0.35 + pow(sd, 160.0) * 0.90));

  // ------------------------------------------------------------------ foam
  vec2 fp = vec2(d, sM);
  float f1 = fbm4(fp * vec2(0.13, 0.17) + vec2(uTime * 0.22, -uTime * 0.30) + vec2(2.3, 1.1));
  float f2 = fbm3(fp * vec2(0.42, 0.50) + vec2(4.3, 8.1) + vec2(f1 * 0.85 + uTime * 0.10, -uTime * 0.36));
  float lace = smoothstep(0.52, 0.68, f2) * (1.0 - smoothstep(0.70, 0.88, f2));
  float sheet = smoothstep(0.56, 0.76, f1 + (f2 - 0.5) * 0.36);

  // Ragged whitewater edge at the break front.
  float wwEdge = fbm3(vec2(d * 0.18 + 4.0, sM * 0.10 + uTime * 0.06));
  float ww = 1.0 - smoothstep(1.4, 5.4, d + (wwEdge - 0.5) * 3.0);
  ww *= 1.0 - isLip * 0.55;
  float whiteAmt = ww * (0.22 + 0.78 * sheet) * (0.42 + 0.58 * lace);

  // Churning wash along the trough line hides the seam with the open sea and
  // grounds the wave in the ocean like a real breaking swell.
  float wash = (1.0 - smoothstep(0.018, 0.155, pv + (f1 - 0.5) * 0.09 + (f2 - 0.5) * 0.05)) * (1.0 - isLip);
  wash *= (0.35 + 0.65 * smoothstep(70.0, 8.0, d)) * (0.30 + 0.70 * smoothstep(0.40, 0.62, f2 + (f1 - 0.5) * 0.4));
  whiteAmt += wash * 0.86 * (0.45 + 0.55 * lace);
  // A thin broken foam line along the waterline ties the wall into the sea.
  float tideLine = (1.0 - smoothstep(0.004, 0.034, pv + (f2 - 0.5) * 0.022)) * (1.0 - isLip);
  whiteAmt += tideLine * 0.42 * (0.45 + 0.55 * lace);

  // Feathered whitewater along the lip's trailing edge, broken into streaky bundles.
  float lipPatch = fbm3(vec2(d * 0.16 - uTime * 0.20, 0.0) + vec2(1.9, 0.0));
  float lipNoise = fbm3(vec2(d * 0.42 + uTime * 0.15, sM * 0.16 - uTime * 0.20));
  float lipAmt = isLip * smoothstep(0.86, 0.995, pv + (lipPatch - 0.5) * 0.22 + (lipNoise - 0.5) * 0.10);
  float bristle = fbm4(vec2(d * 0.60 + uTime * 0.16, sM * 0.30 - uTime * 0.28) + vec2(lipPatch * 1.1, 0.0));
  lipAmt *= 0.42 + 0.58 * smoothstep(0.40, 0.64, bristle);
  lipAmt *= 0.72 + 0.28 * smoothstep(0.2, 0.9, uBarrel + 0.45);

  // Sparse translucent curtains weeping off the lip.
  float weepN = fbm3(vec2(d * 0.34 + 6.0 + uTime * 0.02, sM * 0.085 - uTime * 0.10) + vec2(f1 * 0.5, 0.0));
  float weep = smoothstep(0.72, 0.88, weepN) * smoothstep(0.62, 0.95, pv) * (1.0 - isLip) * (0.35 + 0.65 * smoothstep(18.0, 3.0, d));

  float foamAmt = clamp(whiteAmt + lipAmt * 0.88 + weep * 0.18, 0.0, 1.0);
  vec3 fcol = foamColor(NoL, back, sd, lace) * (0.90 + 0.14 * f1);
  col = mix(col, fcol, foamAmt * 0.96);

  // Aerial perspective: the far shoulder dissolves into the horizon glow.
  vec3 vdir = normalize(vWorld - uCamPos);
  vec3 hazeCol = skyGradient(normalize(vec3(vdir.x, 0.03, vdir.z)), sunDir) * 0.92;
  float hfog = smoothstep(72.0, 232.0, d);
  hfog = hfog * hfog * (3.0 - 2.0 * hfog) * 0.88;
  col = mix(col, hazeCol, hfog);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,oe=`#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;

uniform mat4 uViewProj;

out vec3 vWorld;
out vec3 vNormal;

void main() {
  vWorld = aPos;
  vNormal = aNormal;
  gl_Position = uViewProj * vec4(aPos, 1.0);
}
`,se=`uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;

in vec3 vWorld;
in vec3 vNormal;
out vec4 outColor;

void main() {
  vec3 SUN = uSunColor;
  vec3 sunDir = normalize(uSunDir);
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float dist = length(uCamPos - vWorld);
  float height = vWorld.y;
  float slope = 1.0 - N.y;

  vec2 np = vWorld.xz * 0.028 + vec2(3.7, 1.1);
  float detail = fbm3(np * 1.6 + 2.0) * 0.60 + fbm3(np * 5.2 + 9.0) * 0.40;
  float fine = fbm3(np * 14.0 + vec2(uTime * 0.008, 0.0));

  // Lush green cover over dark volcanic basalt.
  float strata = fbm3(vec2(height * 0.085 + np.y * 0.5, np.x * 0.55 + height * 0.02));
  vec3 basalt = mix(vec3(0.010, 0.016, 0.022), vec3(0.045, 0.044, 0.042), detail);
  vec3 rock = mix(basalt, vec3(0.075, 0.062, 0.046), smoothstep(0.46, 0.84, detail + strata * 0.35) * 0.45);
  rock *= 0.78 + 0.44 * fine;

  float vegNoise = fbm3(np * 2.6 + 21.0) * 0.68 + fbm3(np * 7.5 + 5.0) * 0.32;
  float vegMask = smoothstep(1.00, 0.36, slope) * smoothstep(0.22, 0.42, vegNoise) * smoothstep(0.5, 3.0, height);
  vegMask *= 1.0 - smoothstep(95.0, 175.0, height) * 0.24;
  vec3 veg = mix(vec3(0.006, 0.042, 0.019), vec3(0.034, 0.155, 0.054), vegNoise);
  veg = mix(veg, vec3(0.075, 0.185, 0.058), smoothstep(0.55, 0.85, fine) * 0.32);
  veg *= 0.82 + 0.36 * fine;
  vec3 albedo = mix(rock, veg, vegMask);

  // A little dry grass on the warmest crests only.
  albedo = mix(albedo, vec3(0.10, 0.095, 0.050), smoothstep(0.62, 0.92, slope) * smoothstep(0.50, 0.82, strata) * 0.18);

  float NoL = max(dot(N, sunDir), 0.0);
  float wrapL = clamp((dot(N, sunDir) + 0.36) / 1.36, 0.0, 1.0);
  float NoV = max(dot(N, V), 0.0);
  vec3 skyAmb = mix(vec3(0.026, 0.052, 0.085), vec3(0.14, 0.26, 0.40), 0.5 + 0.5 * N.y);
  vec3 col = albedo * (skyAmb * 1.60 + SUN * (NoL * 0.45 + wrapL * 0.20) * 1.25);

  // Golden rim along ridge tops as the low sun backlights the island.
  float back = pow(clamp(dot(-V, sunDir) * 0.5 + 0.5, 0.0, 1.0), 3.2);
  col += SUN * back * pow(1.0 - NoV, 2.4) * 0.52 * (0.30 + albedo * 2.6);

  // Aerial perspective into the exact horizon colour behind the island.
  vec3 viewDir = normalize(vWorld - uCamPos);
  vec3 fogCol = skyGradient(normalize(vec3(viewDir.x, 0.045, viewDir.z)), sunDir) * 0.80;
  float fog = 1.0 - exp(-dist * 0.00030);
  float mist = smoothstep(30.0, 0.0, height) * (1.0 - exp(-dist * 0.0012));
  fog = clamp(fog + mist * 0.16, 0.0, 0.88);
  col = mix(col, fogCol, fog);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,ce=`#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec3 aColor;

uniform mat4 uViewProj;
uniform mat4 uModel;
uniform mat3 uNormalMat;

out vec3 vWorld;
out vec3 vNormal;
out vec3 vColor;

void main() {
  vec4 world = uModel * vec4(aPos, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(uNormalMat * aNormal);
  vColor = aColor;
  gl_Position = uViewProj * world;
}
`,le=`uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform vec3 uMat; // specular strength, shininess, rim strength
uniform float uEmissive;
uniform vec3 uTint;
uniform vec3 uSunColor;

in vec3 vWorld;
in vec3 vNormal;
in vec3 vColor;
out vec4 outColor;

void main() {
  vec3 SUN = uSunColor;
  vec3 sunDir = normalize(uSunDir);
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  vec3 L = sunDir;

  float NoL = max(dot(N, L), 0.0);
  float wrapL = clamp((dot(N, L) + 0.42) / 1.42, 0.0, 1.0);
  float NoV = max(dot(N, V), 0.0);

  vec3 albedo = vColor * uTint;
  vec3 skyAmb = mix(vec3(0.055, 0.10, 0.125), vec3(0.34, 0.50, 0.66), 0.5 + 0.5 * N.y);
  vec3 col = albedo * (skyAmb * 1.10 + vec3(0.025, 0.05, 0.06) + SUN * (NoL * 0.95 + wrapL * 0.40) * 1.85);

  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), uMat.y) * uMat.x;
  col += SUN * spec * (0.45 + 0.55 * NoL);

  // Cool sky sheen on wet neoprene and glossy deck edges.
  float sheen = pow(1.0 - NoV, 4.0) * (0.35 + 0.65 * (0.5 + 0.5 * N.y));
  col += vec3(0.20, 0.34, 0.42) * sheen * uMat.z * 0.55;

  // Backlit rim: the light wraps around the rider and board against the wave.
  float back = pow(clamp(dot(-V, L) * 0.5 + 0.5, 0.0, 1.0), 2.0);
  float rim = pow(1.0 - NoV, 2.5);
  col += (SUN * 0.95 + albedo * 0.55) * rim * uMat.z * (0.45 + 0.95 * back);

  // Darken the underside slightly so figures read against bright foam.
  col *= 0.80 + 0.20 * smoothstep(-0.6, 0.5, N.y);

  col += albedo * uEmissive;
  outColor = vec4(max(col, 0.0), 1.0);
}
`,ue=`#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in float aSize;
layout(location = 2) in float aAlpha;
layout(location = 3) in vec3 aColor;

uniform mat4 uViewProj;
uniform float uPointScale;
uniform vec3 uCamPos;
uniform vec3 uSunDir;

out float vAlpha;
out vec3 vColor;

void main() {
  vec4 clip = uViewProj * vec4(aPos, 1.0);
  gl_Position = clip;
  float dist = max(clip.w, 0.1);
  gl_PointSize = clamp(aSize * uPointScale / dist, 1.0, 104.0);

  vec3 viewDir = normalize(aPos - uCamPos);
  float back = pow(max(dot(viewDir, normalize(uSunDir)), 0.0), 3.0);
  vColor = aColor * (0.75 + 0.60 * back);
  vAlpha = aAlpha * smoothstep(0.25, 1.2, dist);
}
`,de=`uniform float uSoft;

in float vAlpha;
in vec3 vColor;
out vec4 outColor;

void main() {
  vec2 pc = gl_PointCoord * 2.0 - 1.0;
  float r = length(pc);
  if (r > 1.0) discard;

  if (uSoft > 0.6) {
    // Mist: a wide gaussian puff that feathers out before the sprite edge.
    float a = exp(-r * r * 3.2) * (1.0 - smoothstep(0.70, 1.0, r));
    float alpha = a * vAlpha * 0.80;
    outColor = vec4(vColor * alpha, alpha);
  } else {
    // Glint: a tiny bright spark, not a bokeh disc.
    float core = exp(-r * r * 24.0);
    float halo = pow(1.0 - r, 4.0) * 0.12;
    float a = core + halo;
    outColor = vec4(vColor * a * vAlpha * 0.85, a * vAlpha);
  }
}
`,et=`#version 300 es
layout(location = 0) in vec2 aQuad;

uniform mat4 uViewProj;
uniform mat4 uModel;

out vec2 vQ;

void main() {
  vQ = aQuad;
  vec3 world = (uModel * vec4(aQuad.x, 0.0, aQuad.y, 1.0)).xyz;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,tt=`precision highp float;

in vec2 vQ;
out vec4 outColor;

void main() {
  float r = length(vQ);
  float a = 1.0 - smoothstep(0.28, 1.0, r);
  a = a * (0.35 + 0.65 * a);
  outColor = vec4(0.004, 0.022, 0.036, a * 0.52);
}
`,j=(e,t,n)=>e<t?t:e>n?n:e,M=(e,t,n)=>e+(t-e)*n;function N(e,t,n){if(e===t)return n<e?0:1;let r=j((n-e)/(t-e),0,1);return r*r*(3-2*r)}function P(e,t,n,r){return M(e,t,1-Math.exp(-n*r))}function nt(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function rt(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function it(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=rt(n,r),l=rt(n+1,r),u=rt(n,r+1),d=rt(n+1,r+1);return M(M(c,l,o),M(u,d,o),s)}function at(e,t,n=4){let r=0,i=.5,a=0,o=e,s=t;for(let e=0;e<n;e++){r+=i*it(o,s),a+=i;let e=(.8*o-.6*s)*2.03+17.1,t=(.6*o+.8*s)*2.03+9.2;o=e,s=t,i*=.5}return r/a}function ot(e,t,n=4){let r=0,i=.5,a=0,o=e,s=t;for(let e=0;e<n;e++){let e=1-Math.abs(it(o,s)*2-1);r+=i*e*e,a+=i;let t=(.8*o-.6*s)*2.03+11.7,n=(.6*o+.8*s)*2.03+5.3;o=t,s=n,i*=.5}return r/a}function F(e){return x(e)}var st=class{positions=[];normals=[];colors=[];indices=[];vertex(e,t,n){let r=this.positions.length/3;return this.positions.push(e[0],e[1],e[2]),this.normals.push(t[0],t[1],t[2]),this.colors.push(n[0],n[1],n[2]),r}tri(e,t,n,r,i){let a=i??ct(e,t,n),o=this.vertex(e,a,r),s=this.vertex(t,a,r),c=this.vertex(n,a,r);this.indices.push(o,s,c)}quad(e,t,n,r,i,a){let o=a??ct(e,t,n),s=this.vertex(e,o,i),c=this.vertex(t,o,i),l=this.vertex(n,o,i),u=this.vertex(r,o,i);this.indices.push(s,c,l,s,l,u)}build(){return{positions:new Float32Array(this.positions),normals:new Float32Array(this.normals),colors:new Float32Array(this.colors),indices:new Uint32Array(this.indices),indexCount:this.indices.length}}};function ct(e,t,n){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],c=n[2]-e[2],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=Math.hypot(l,u,d)||1;return l/=f,u/=f,d/=f,[l,u,d]}function lt(e=16,t=10){let n=[],r=[],i=[],a=[],o=e+1;for(let a=0;a<=t;a++){let o=a/t*Math.PI,s=Math.cos(o),c=Math.sin(o);for(let t=0;t<=e;t++){let a=t/e*Math.PI*2,o=Math.cos(a)*c,l=Math.sin(a)*c;n.push(o,s,l),r.push(o,s,l),i.push(1,1,1)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*o+t,r=e+1,i=e+o,s=i+1;a.push(e,r,i,r,s,i)}return{positions:new Float32Array(n),normals:new Float32Array(r),colors:new Float32Array(i),indices:new Uint32Array(a),indexCount:a.length}}function ut(e=72){let t=e+1,n=new Float32Array(t*t*2);for(let r=0;r<=e;r++)for(let i=0;i<=e;i++){let a=(r*t+i)*2;n[a]=i/e*2-1,n[a+1]=r/e*2-1}let r=new Uint16Array(e*e*6),i=0;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let e=n*t+a,o=e+1,s=e+t,c=s+1;r[i++]=e,r[i++]=s,r[i++]=o,r[i++]=o,r[i++]=s,r[i++]=c}return{grid:n,indices:r}}var I={H0:21,ZC:24,FACE_P:1.85,V_FACE_END:.64,O_MAX:18.5,D_MAX:11.2,D_START:13,P_START:.54,D_WIPE:2.6,D_END:176,PEEL_BASE:8.2,PEEL_GAIN:3.6,XB0:60,D_AHEAD:8.5,CURL:1};function dt(e){return I.PEEL_BASE+I.PEEL_GAIN*(1-Math.exp(-Math.max(e,0)/55))}function en(e){let t=Math.max(e,0);return I.XB0+I.PEEL_BASE*t+I.PEEL_GAIN*(t-55*(1-Math.exp(-t/55)))}function tn(e){return I.H0*function(e){let t=N(-30,-3,e),n=.8+.2*N(95,28,e),r=1-.985*N(142,222,e),i=1+.03*Math.sin(e*.12+.6)+.016*Math.sin(e*.29+2);return t*n*r*i}(e)}function nn(e,t){let n=j(t,0,1);return tn(e)*n**+I.FACE_P+.08*(1-n)}function rn(e,t,n){let r=j(n,0,1);return[e+t,nn(t,r),-I.ZC*r]}function an(e,t){let n=j(t,.001,.999);nn(e,n);let r=(nn(e+.35,n)-nn(e-.35,n))/.7,i=(nn(e,Math.min(1,n+.004))-nn(e,Math.max(0,n-.004)))/.008,a=-r*I.ZC,o=I.ZC,s=Math.hypot(a,o,i)||1;return[a/s,o/s,i/s]}function on(e,t){if(e<0)return 1;let n=.16+.84*N(38,6.5,e),r=1+.055*Math.sin(e*.19-t*.85+1.2)*N(5,28,e);return n*=r,j(n,.12,1.06)}function sn(e,t,n){let r=tn(e);if(t<=I.V_FACE_END){let e=t/I.V_FACE_END;if(e<0){let t=j(e,-.12,0);return{y:.08+2.45*t,z:-I.ZC*t}}let n=j(e,0,1);return{y:r*n**+I.FACE_P+.08*(1-n),z:-I.ZC*n}}let i=j((t-I.V_FACE_END)/(1-I.V_FACE_END),0,1),a=on(e,n),o=j(r/Math.max(1,I.H0),.35,1.06),s=1+.06*Math.sin(e*.27+1.2)+.035*Math.sin(e*.61-n*.6),c=I.O_MAX*a*o*s,l=I.D_MAX*a*o*(1+.055*Math.sin(e*.23+n*.7+2)),u=-I.ZC,d=-I.ZC,f=r*I.FACE_P,p=Math.hypot(d,f)||1;d/=p,f/=p;let m=u+d*2.6,h=r+f*2.6,g=u+.62*c,_=r*1.014+.12*l,v=u+c,y=r+.25-l,b=1-i,x=b*b*b,S=3*b*b*i,C=3*b*i*i,w=i*i*i;return{z:x*u+S*m+C*g+w*v,y:x*r+S*h+C*_+w*y}}var cn=-30,ln=320,un=48,dn=34,er=82;function tr(e,t){let n=26643,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint16Array(ln*er*6);for(let n=0;n<321;n++){let i=cn+258*(n/ln)**1.06;for(let o=0;o<83;o++){let s=n*83+o,c,l,u;if(o<=un){let e=-.12+o/un*1.12;c=e*I.V_FACE_END,l=0,u=Math.max(0,e)}else{let e=(o-un)/dn;c=I.V_FACE_END+e*(1-I.V_FACE_END),l=1,u=e}let d=sn(i,c,t);r[s*3]=e+i,r[s*3+1]=d.y,r[s*3+2]=d.z,a[s*3]=i,a[s*3+1]=u,a[s*3+2]=l}}for(let e=0;e<321;e++){let t=Math.max(0,e-1),n=Math.min(320,e+1);for(let a=0;a<83;a++){let o=Math.max(0,a-1),s=Math.min(82,a+1),c=e*83+a,l=t*83+a,u=n*83+a,d=e*83+o,f=e*83+s,p=r[u*3]-r[l*3],m=r[u*3+1]-r[l*3+1],h=r[u*3+2]-r[l*3+2],g=r[f*3]-r[d*3],_=r[f*3+1]-r[d*3+1],v=r[f*3+2]-r[d*3+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.hypot(y,b,x)||1;i[c*3]=y/S,i[c*3+1]=b/S,i[c*3+2]=x/S}}let s=0;for(let e=0;e<ln;e++)for(let t=0;t<er;t++){let n=e*83+t,r=(e+1)*83+t,i=e*83+t+1,a=(e+1)*83+t+1;o[s++]=n,o[s++]=r,o[s++]=i,o[s++]=r,o[s++]=a,o[s++]=i}return{positions:r,normals:i,infos:a,indices:o,vertexCount:n,indexCount:s}}var nr=-90,rr=96,ir=26;function ar(e,t,n,r){let i=j(n,0,1),a=3.8-26*i,o=Math.max(0,Math.sin(i*Math.PI))**.58,s=N(nr,-48,t),c=1-N(-9.5,-3.6,t),l=.12+.88*N(-62,-35,t),u=s*c*l,d=at(t*.19+3.1+r*.42,i*3.3-r*.12+1.7,3),f=it(t*.58-r*.55,i*8.5+r*.22+4),p=it(t*1.4+r*.6+11,i*17-r*.35),m=(d-.42)*5.6+(f-.48)*2.4+(p-.5)*.9,h=.25+o*12.6+m*(.28+.72*o);return h=Math.max(.1,h)*u+.04,h+=u*o*1.1,h+=u*o*(1-N(-8.5,-4.6,t))*10,[e+t,h,a+(f-.5)*1.2*o]}function or(e,t){let n=2619,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint16Array(14976),s=e=>nr+86.4*e/rr;for(let n=0;n<97;n++){let o=s(n);for(let c=0;c<27;c++){let l=c/ir,u=n*27+c,d=ar(e,o,l,t);r[u*3]=d[0],r[u*3+1]=d[1],r[u*3+2]=d[2],a[u*3]=o,a[u*3+1]=l,a[u*3+2]=2;let f=Math.max(0,n-1),p=Math.min(96,n+1),m=Math.max(0,c-1),h=Math.min(26,c+1),g=ar(e,s(f),l,t),_=ar(e,s(p),l,t),v=ar(e,o,m/ir,t),y=ar(e,o,h/ir,t),b=_[0]-g[0],x=_[1]-g[1],S=_[2]-g[2],C=y[0]-v[0],w=y[1]-v[1],T=y[2]-v[2],E=x*T-S*w,D=S*C-b*T,O=b*w-x*C,k=Math.hypot(E,D,O)||1;i[u*3]=E/k,i[u*3+1]=D/k,i[u*3+2]=O/k}}let c=0;for(let e=0;e<rr;e++)for(let t=0;t<ir;t++){let n=e*27+t,r=(e+1)*27+t,i=e*27+t+1,a=(e+1)*27+t+1;o[c++]=n,o[c++]=r,o[c++]=i,o[c++]=r,o[c++]=a,o[c++]=i}return{positions:r,normals:i,infos:a,indices:o,vertexCount:n,indexCount:c}}var L={wetsuit:x(`#132a37`),wetsuitLight:x(`#21475a`),jersey:x(`#ff6a35`),jerseyDark:x(`#dd4722`),skin:x(`#d69c70`),hair:x(`#2a1d15`),glove:x(`#0c181f`),stripe:x(`#7fe3d4`)},sr=[.55,42,.65],cr=[.18,18,.45],lr=[.1,12,.6],ur=[.2,16,.45],R=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],dr=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],ei=(e,t,n)=>[M(e[0],t[0],n),M(e[1],t[1],n),M(e[2],t[2],n)],ti=e=>Math.hypot(e[0],e[1],e[2]);function ni(e,t,n,r,i,a){let o=ei(t,n,.5),s=dr(n,t);return C(e,o,s,a,r,Math.max(.001,ti(s))*.5+r*.55,r*i)}function z(e,t,n){return{model:e,tint:t,mat:n}}function e(e,t){let n=Math.cos(e);return[n*Math.cos(t),Math.sin(e),n*Math.sin(t)]}var ii={golden:{sunDir:e(.17,.07),sunColor:[1,.7,.41],zenith:[.006,.045,.2],midCool:[.035,.17,.5],midWarm:[.22,.34,.6],horizonCool:[.22,.4,.66],horizonWarm:[1.05,.5,.17],grade:[1.03,1,.96]},azure:{sunDir:e(.44,.12),sunColor:[1,.92,.8],zenith:[.012,.085,.36],midCool:[.05,.27,.74],midWarm:[.16,.44,.8],horizonCool:[.44,.66,.86],horizonWarm:[.95,.78,.56],grade:[.97,1,1.05]},ember:{sunDir:e(.085,.05),sunColor:[1,.5,.25],zenith:[.016,.028,.14],midCool:[.1,.12,.38],midWarm:[.5,.26,.4],horizonCool:[.42,.36,.56],horizonWarm:[1.15,.42,.13],grade:[1.05,.97,.93]},jade:{sunDir:e(.3,.16),sunColor:[1,.86,.62],zenith:[.008,.07,.26],midCool:[.04,.26,.56],midWarm:[.24,.46,.6],horizonCool:[.42,.66,.74],horizonWarm:[.98,.72,.46],grade:[.97,1.02,1]}},ai=[`golden`,`azure`,`ember`,`jade`],oi=[`Late light`,`Blue hour`,`Ember swell`,`Green room`];function si(e){let t=Math.max(1,Math.floor(e)),n=t-1,r=[17,20,23,26][Math.min(n,3)]+Math.max(0,n-3)*1.5,i=Math.min(11.6,8.3+n*.42),a=Math.min(1.24,.9+n*.07),o=Math.min(360,185+n*32),s=60+n*330,c=ii[ai[n%ai.length]];return{index:t,name:oi[n%oi.length],height:r,curl:a,peelBase:i,peelGain:3.3,section:o,startX:s,look:c}}function ci(e){{let t=e.height,n=e.curl,r=e.peelBase,i=e.peelGain;I.H0=t,I.CURL=n,I.O_MAX=18.5*n,I.D_MAX=11.2*n,I.PEEL_BASE=r,I.PEEL_GAIN=i}}var li=[{cx:500,cz:-760,rx:330,rz:210,peak:126,seed:3.1,peaks:[[-.38,-.05,.34,.58],[.08,.12,.3,.42],[.5,-.08,.26,.34]]},{cx:900,cz:238,rx:300,rz:150,peak:76,seed:7.7,peaks:[[-.3,.05,.32,.5],[.35,-.05,.3,.35]]},{cx:1120,cz:-470,rx:380,rz:230,peak:186,seed:12.4,peaks:[[-.3,0,.34,.5],[.22,-.12,.32,.45]]},{cx:2150,cz:80,rx:560,rz:310,peak:186,seed:19.3,peaks:[[-.3,.02,.32,.46],[.25,-.05,.34,.4]]},{cx:3150,cz:-260,rx:640,rz:420,peak:220,seed:23.9,peaks:[[-.28,0,.32,.44],[.3,.08,.3,.38]]}];function ui(e,t,n){let r=Math.hypot(t,n),i=Math.atan2(n,t),a=.86+(at(Math.cos(i)*1.9+e.seed,Math.sin(i)*1.9+e.seed*1.37,3)-.5)*.3,o=(at(t*2.4+e.seed*2,n*2.4+e.seed*.8,3)-.5)*.2,s=1-N(a*.58,+a,r+o);if(s<=0)return-4.5-r*2;let c=ot(t*1.65+e.seed,n*1.65+e.seed*.73,4),l=ot(t*4.2+e.seed*1.9+3.1,n*4.2-e.seed*.6,3),u=at(t*1.15+e.seed*.5,n*1.15+e.seed*1.3,3),d=e.peak*s*(.14+.46*c**1.15+.22*u);d+=e.peak*s*(l-.42)*.11*c**1.25;for(let[r,i,a,o]of e.peaks){let c=(t-r)/a,l=(n-i)/a,u=Math.exp(-(c*c+l*l)*1.55);d+=e.peak*o*u*.82*s}let f=(at(t*6.2+e.seed*3,n*6.2,4)-.5)*9*s;return d+f-1.8}var di=[{x:505,z:58,scale:.92,yaw:-.5,bob:0},{x:1040,z:172,scale:1.05,yaw:-1.15,bob:1.7},{x:1740,z:60,scale:1.1,yaw:-.85,bob:3.1}];{let e=f(.985,.155,.04);h(e,e),e[0],e[1],e[2]}function ea(e){return`#version 300 es
${ee}
${e}`}var ta=class{gl;post;hdr;samples;width=0;height=0;cssWidth=0;cssHeight=0;dprCap=1.6;maxPixels=32e5;useMSAA=!1;sky;ocean;wave;island;mesh;particle;shadow;emptyVAO;resolve=null;msFbo=null;msColor=null;msDepth=null;depthRB=null;oceanVAO;oceanCount;islandVAO;boatVAO;ellipsoidVAO;boardVAO;shadowVAO;waveVAO;wavePos;waveNor;waveInfo;waveIdx;waveIndexCount=0;heapVAO;heapPos;heapNor;heapInfo;heapIdx;heapIndexCount=0;frames=0;lastDrawCalls=0;constructor(e,t={}){let n=e.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1,desynchronized:!1});if(!n)throw Error(`WebGL2 is not available`);this.gl=n,this.dprCap=t.dprCap??1.6,this.maxPixels=t.maxPixels??32e5,this.hdr=!!n.getExtension(`EXT_color_buffer_float`);let r=n.getParameter(n.MAX_SAMPLES)||0;this.samples=Math.max(0,Math.min(t.samples??4,r)),this.sky=new v(n,w,ea(te),`sky`),this.ocean=new v(n,ne,ea(re),`ocean`),this.wave=new v(n,ie,ea(ae),`wave`),this.island=new v(n,oe,ea(se),`island`),this.mesh=new v(n,ce,`#version 300 es
precision highp float;
precision highp sampler2D;
`+le,`mesh`),this.particle=new v(n,ue,`#version 300 es
precision highp float;
precision highp sampler2D;
`+de,`particle`),this.shadow=new v(n,et,`#version 300 es
precision highp float;
precision highp sampler2D;
`+tt,`shadow`),this.post=new A(n,this.hdr);let i=n.createVertexArray();if(!i)throw Error(`Could not create VAO`);this.emptyVAO=i;let a=ut(72),o=n.createVertexArray(),s=n.createBuffer(),c=n.createBuffer();if(!o||!s||!c)throw Error(`Could not create ocean buffers`);n.bindVertexArray(o),n.bindBuffer(n.ARRAY_BUFFER,s),n.bufferData(n.ARRAY_BUFFER,a.grid,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,c),n.bufferData(n.ELEMENT_ARRAY_BUFFER,a.indices,n.STATIC_DRAW),n.bindVertexArray(null),this.oceanVAO=o,this.oceanCount=a.indices.length;let l=function(){let e=[],t=[],n=[],r=0;for(let i of li){let a=new Float32Array(8701),o=new Float32Array(113),s=new Float32Array(77),c=2*i.rx/112,l=2*i.rz/76;for(let e=0;e<=112;e++){let t=e/112*2-1;o[e]=i.cx+t*i.rx}for(let e=0;e<=76;e++){let t=e/76*2-1;s[e]=i.cz+t*i.rz;for(let n=0;n<=112;n++){let r=n/112*2-1;a[e*113+n]=ui(i,r,t)}}for(let n=0;n<=76;n++)for(let r=0;r<=112;r++){let i=n*113+r,u=a[n*113+Math.max(0,r-1)],d=a[n*113+Math.min(112,r+1)],f=a[Math.max(0,n-1)*113+r],p=a[Math.min(76,n+1)*113+r],m=(r===0||r===112?1:2)*c,h=(n===0||n===76?1:2)*l,g=-(d-u)/m,_=1,v=-(p-f)/h,y=Math.hypot(g,_,v)||1;g/=y,_/=y,v/=y,e.push(o[r],a[i],s[n]),t.push(g,_,v)}for(let e=0;e<76;e++)for(let t=0;t<112;t++){let i=r+e*113+t,a=i+1,o=i+113,s=o+1;n.push(i,o,a,a,o,s)}r+=8701}let i=n.length;return{positions:new Float32Array(e),normals:new Float32Array(t),indices:new Uint32Array(n),indexCount:i}}();this.islandVAO=this.makeTerrainVAO(l.positions,l.normals,l.indices,l.indexCount),this.boatVAO=this.makeColoredVAO(function(){let e=new st,t=F(`#4a231b`),n=F(`#dac9a8`),r=F(`#e8683c`),i=F(`#cdb48a`),a=F(`#b8a98f`),o=F(`#f5f0e2`),s=F(`#f0dfc2`),c=F(`#ff8a57`),l=[{x:-5.2,hw:1.05,top:.95,bot:-.2},{x:-3.4,hw:1.28,top:.86,bot:-.55},{x:-.8,hw:1.38,top:.8,bot:-.72},{x:1.8,hw:1.22,top:.86,bot:-.68},{x:3.9,hw:.78,top:1,bot:-.42},{x:5.8,hw:.06,top:1.32,bot:.25}],u=(r,i)=>{for(let a=0;a<l.length-1;a++){let o=l[a],s=l[a+1],c=i?o.top:o.bot+.22,u=i?s.top:s.bot+.22,d=i?o.bot+.22:o.bot,f=i?s.bot+.22:s.bot,p=i?n:t;e.quad([o.x,d,r*o.hw],[s.x,f,r*s.hw],[s.x,u,r*s.hw*.98],[o.x,c,r*o.hw*.98],p)}};u(1,!0),u(-1,!0),u(1,!1),u(-1,!1);for(let t=0;t<l.length-1;t++){let n=l[t],i=l[t+1];for(let t of[1,-1])e.quad([n.x,n.top-.02,t*(n.hw+.015)],[i.x,i.top-.02,t*(i.hw+.015)],[i.x,i.top-.16,t*(i.hw+.012)],[n.x,n.top-.16,t*(n.hw+.012)],r)}for(let t=0;t<l.length-1;t++){let n=l[t],r=l[t+1];e.quad([n.x,n.top,-n.hw*.94],[r.x,r.top,-r.hw*.94],[r.x,r.top,r.hw*.94],[n.x,n.top,n.hw*.94],i,[0,1,0])}e.quad([-5.2,-.2,-1.05],[-5.2,-.2,1.05],[-5.2,.95,1.05],[-5.2,.95,-1.05],t,[-1,0,0]),e.quad([-2.4,1.55,-.55],[.2,1.55,-.55],[.2,1.55,.55],[-2.4,1.55,.55],n,[0,1,0]),e.quad([-2.4,.82,.55],[.2,.82,.55],[.2,1.55,.55],[-2.4,1.55,.55],n,[0,0,1]),e.quad([-2.4,.82,-.55],[.2,.82,-.55],[.2,1.55,-.55],[-2.4,1.55,-.55],n,[0,0,-1]),e.quad([-.35,.8,-.11],[-.35,16.5,-.066],[-.35,16.5,.066],[-.35,.8,.11],a,[0,0,1]),e.quad([-.35,.8,-.11],[-.35,16.5,-.066],[-.35,16.5,.066],[-.35,.8,.11],a,[0,0,-1]),e.quad([-.35,3.2,-.09],[-6.4,3.55,-.05],[-6.4,3.55,.05],[-.35,3.2,.09],a,[0,0,1]);let d=[{y:1,back:9.3,belly:.35,panel:o},{y:4.4,back:7.9,belly:.8,panel:o},{y:8.6,back:5.6,belly:.68,panel:c},{y:12.1,back:3.2,belly:.42,panel:s},{y:15.2,back:.9,belly:.1,panel:o}];for(let t=0;t<d.length-1;t++){let n=d[t],r=d[t+1],i=[-.35,3.25+(n.y-1)*13.05/15.5,.06],a=[-.35,3.25+(r.y-1)*13.05/15.5,.06],o=[-.35-n.back,3.55+(n.y-1)*.78,.06+n.belly*.15],s=[-.35-r.back,3.55+(r.y-1)*.78,.06+r.belly*.15],c=[-.35-n.back*.5,(i[1]+o[1])*.5+.1,n.belly],l=[-.35-r.back*.5,(a[1]+s[1])*.5+.1,r.belly];e.quad(i,a,l,c,n.panel),e.quad(c,l,s,o,n.panel)}e.tri([-.2,15.9,.05],[-.2,3.6,.07],[5.2,2.2,.12],o),e.tri([-.2,11,.08],[-.2,3.6,.07],[3,2.75,.42],s);let f=e.build();for(let e=0;e<f.positions.length;e++)f.positions[e]*=.76;return f}()),this.ellipsoidVAO=this.makeColoredVAO(lt(16,10)),this.boardVAO=this.makeColoredVAO(function(){let e=[],t=[],n=[],r=F(`#f6efdf`),i=F(`#ff6a3d`),a=F(`#e6d8bc`),o=F(`#143a46`),s=F(`#e2d5bc`),c=e=>{let t=j(e,0,1);return .252*Math.max(0,Math.sin(Math.PI*t**.84))**.6+.016*(1-t)**5+.003},l=e=>.17*N(.55,1,e)+.05*(1-e)**3,u=e=>{let t=j(e,0,1);return .009+.058*Math.max(0,Math.sin(Math.PI*t**.9))**.36};for(let d=0;d<=34;d++){let f=d/34,p=-1.28+2.55*f,m=c(f),h=l(f),g=u(f);for(let c=0;c<=14;c++){let l=c/14*Math.PI*2,u=Math.cos(l),d=Math.sin(l),_=m*u,v=h+g*.5*d*(.72+.28*Math.abs(d));e.push(p,v,_);let y=d>=0?.82+.3*Math.abs(d):d*.95-.12,b=u*.82,x=(f-.5)*.22,S=Math.hypot(x,y,b)||1,C;t.push(x/S,y/S,b/S),C=d>.74?Math.abs(_)<.016?s:r:d>.34?i:d>.2?o:a,n.push(C[0],C[1],C[2])}}let d=[];for(let e=0;e<34;e++)for(let t=0;t<14;t++){let n=e*15+t,r=(e+1)*15+t,i=e*15+t+1,a=(e+1)*15+t+1;d.push(n,r,i,r,a,i)}let f=F(`#102a33`),p=new st,m=(e,t,n,r,i)=>{let a=[e+i*.5,-.01,t],o=[e-i*.5,-.02,t],s=[e-i*.34,-r,t+n];p.tri(a,o,s,f),p.tri(o,a,s,f)};m(-.86,0,0,.2,.22),m(-.78,.185,.085,.14,.19),m(-.78,-.185,-.085,.14,.19);let h=p.build(),g=new Float32Array(e.length+h.positions.length);g.set(e),g.set(h.positions,e.length);let _=new Float32Array(t.length+h.normals.length);_.set(t),_.set(h.normals,t.length);let v=new Float32Array(n.length+h.colors.length);v.set(n),v.set(h.colors,n.length);let y=new Uint32Array(d.length+h.indices.length);y.set(d);let b=e.length/3;for(let e=0;e<h.indices.length;e++)y[d.length+e]=h.indices[e]+b;return{positions:g,normals:_,colors:v,indices:y,indexCount:y.length}}()),this.shadowVAO=this.makeShadowVAO();let u=this.makeWaveBuffers();this.waveVAO=u.vao,this.wavePos=u.pos,this.waveNor=u.nor,this.waveInfo=u.info,this.waveIdx=u.idx,this.heapVAO=u.heapVao,this.heapPos=u.heapPos,this.heapNor=u.heapNor,this.heapInfo=u.heapInfo,this.heapIdx=u.heapIdx,n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.disable(n.CULL_FACE)}makeColoredVAO(e){let t=this.gl,n=t.createVertexArray(),r=t.createBuffer(),i=t.createBuffer(),a=t.createBuffer(),o=t.createBuffer();if(!n||!r||!i||!a||!o)throw Error(`Could not create mesh buffers`);return t.bindVertexArray(n),t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,e.positions,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,e.normals,t.STATIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,e.colors,t.STATIC_DRAW),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,o),t.bufferData(t.ELEMENT_ARRAY_BUFFER,e.indices,t.STATIC_DRAW),t.bindVertexArray(null),{vao:n,count:e.indices.length}}makeShadowVAO(){let e=this.gl,t={vertices:new Float32Array([-1,-1,1,-1,-1,1,1,1]),indices:new Uint16Array([0,1,2,2,1,3])},n=e.createVertexArray(),r=e.createBuffer(),i=e.createBuffer();if(!n||!r||!i)throw Error(`Could not create shadow buffers`);return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.vertices,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.indices,e.STATIC_DRAW),e.bindVertexArray(null),{vao:n,count:t.indices.length}}makeTerrainVAO(e,t,n,r){let i=this.gl,a=i.createVertexArray(),o=i.createBuffer(),s=i.createBuffer(),c=i.createBuffer();if(!a||!o||!s||!c)throw Error(`Could not create terrain buffers`);return i.bindVertexArray(a),i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,e,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,0,0),i.bindBuffer(i.ARRAY_BUFFER,s),i.bufferData(i.ARRAY_BUFFER,t,i.STATIC_DRAW),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,3,i.FLOAT,!1,0,0),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,c),i.bufferData(i.ELEMENT_ARRAY_BUFFER,n,i.STATIC_DRAW),i.bindVertexArray(null),{vao:a,count:r}}makeWaveBuffers(){let e=this.gl,t=tr(0,0),n=or(0,0),r=t=>{let n=e.createVertexArray(),r=e.createBuffer(),i=e.createBuffer(),a=e.createBuffer(),o=e.createBuffer();if(!n||!r||!i||!a||!o)throw Error(`Could not create wave buffers`);return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.positions.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,t.normals.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,t.infos.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,o),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.indices,e.STATIC_DRAW),e.bindVertexArray(null),{vao:n,pos:r,nor:i,info:a,idx:o}},i=r(t),a=r(n);return{vao:i.vao,pos:i.pos,nor:i.nor,info:i.info,idx:i.idx,heapVao:a.vao,heapPos:a.pos,heapNor:a.nor,heapInfo:a.info,heapIdx:a.idx}}dynamicScale=1;resize(e,t,n){let r=this.maxPixels,i=Math.min(n,this.dprCap)*this.dynamicScale,a=Math.max(2,Math.floor(e*i)),o=Math.max(2,Math.floor(t*i)),s=a*o;if(s>r){let e=Math.sqrt(r/s);a=Math.max(2,Math.floor(a*e)),o=Math.max(2,Math.floor(o*e))}if(this.cssWidth=e,this.cssHeight=t,a===this.width&&o===this.height&&this.resolve)return!1;this.width=a,this.height=o;let c=this.gl.canvas;return c.width=a,c.height=o,this.setupTargets(a,o),this.post.resize(a,o),!0}setupTargets(e,t){let n=this.gl;this.resolve&&b(n,this.resolve),this.msFbo&&n.deleteFramebuffer(this.msFbo),this.msColor&&n.deleteRenderbuffer(this.msColor),this.msDepth&&n.deleteRenderbuffer(this.msDepth),this.depthRB&&n.deleteRenderbuffer(this.depthRB),this.resolve=null,this.msFbo=null,this.msColor=null,this.msDepth=null,this.depthRB=null,this.useMSAA=!1;let r=this.hdr?n.RGBA16F:n.RGBA8,i=this.hdr?n.HALF_FLOAT:n.UNSIGNED_BYTE;if(this.resolve=y(n,e,t,r,n.RGBA,i),this.samples>=2&&this.hdr){let i=n.createFramebuffer(),a=n.createRenderbuffer(),o=n.createRenderbuffer();i&&a&&o&&(n.bindRenderbuffer(n.RENDERBUFFER,a),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,r,e,t),n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,n.DEPTH_COMPONENT24,e,t),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,a),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE?(this.msFbo=i,this.msColor=a,this.msDepth=o,this.useMSAA=!0):(n.deleteFramebuffer(i),n.deleteRenderbuffer(a),n.deleteRenderbuffer(o))),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}if(!this.useMSAA&&this.resolve){let r=n.createRenderbuffer();r&&(n.bindRenderbuffer(n.RENDERBUFFER,r),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,e,t),n.bindFramebuffer(n.FRAMEBUFFER,this.resolve.fbo),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,r),this.depthRB=r,n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE&&n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,null)),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}}uploadWave(e,t,n){let r=this.gl;r.bindVertexArray(this.waveVAO),r.bindBuffer(r.ARRAY_BUFFER,this.wavePos),r.bufferSubData(r.ARRAY_BUFFER,0,e.positions),r.bindBuffer(r.ARRAY_BUFFER,this.waveNor),r.bufferSubData(r.ARRAY_BUFFER,0,e.normals),r.bindBuffer(r.ARRAY_BUFFER,this.waveInfo),r.bufferSubData(r.ARRAY_BUFFER,0,e.infos),r.bindVertexArray(null),this.waveIndexCount=e.indexCount}uploadHeap(e){let t=this.gl;t.bindVertexArray(this.heapVAO),t.bindBuffer(t.ARRAY_BUFFER,this.heapPos),t.bufferSubData(t.ARRAY_BUFFER,0,e.positions),t.bindBuffer(t.ARRAY_BUFFER,this.heapNor),t.bufferSubData(t.ARRAY_BUFFER,0,e.normals),t.bindBuffer(t.ARRAY_BUFFER,this.heapInfo),t.bufferSubData(t.ARRAY_BUFFER,0,e.infos),t.bindVertexArray(null),this.heapIndexCount=e.indexCount}applyLook(e,t){e.v3a(`uSunColor`,t.sunColor).v3a(`uZenith`,t.zenith).v3a(`uMidCool`,t.midCool).v3a(`uMidWarm`,t.midWarm).v3a(`uHorizonCool`,t.horizonCool).v3a(`uHorizonWarm`,t.horizonWarm)}render(e,t,u,d,p){let m=this.gl,g=this.width,_=this.height;if(!g||!_||!this.resolve)return;let v=t.pos,y=p.look??ii.golden,b=y.sunDir;this.uploadWave(tr(e.xb,e.time),e.xb,e.time),this.uploadHeap(or(e.xb,e.time));let x=this.useMSAA&&this.msFbo?this.msFbo:this.resolve.fbo;m.bindFramebuffer(m.FRAMEBUFFER,x),m.viewport(0,0,g,_),m.colorMask(!0,!0,!0,!0),m.depthMask(!0),m.clearColor(.008,.03,.045,1),m.clear(m.COLOR_BUFFER_BIT|m.DEPTH_BUFFER_BIT),m.disable(m.BLEND),m.disable(m.CULL_FACE),m.disable(m.DEPTH_TEST),m.depthMask(!1),this.sky.use().m4(`uInvViewProj`,t.invViewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,b[0],b[1],b[2]).f(`uTime`,d).v2(`uRes`,g,_),this.applyLook(this.sky,y),m.bindVertexArray(this.emptyVAO),m.drawArrays(m.TRIANGLES,0,3),m.enable(m.DEPTH_TEST),m.depthMask(!0),this.ocean.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,b[0],b[1],b[2]).f(`uTime`,d),this.applyLook(this.ocean,y),m.bindVertexArray(this.oceanVAO),m.drawElements(m.TRIANGLES,this.oceanCount,m.UNSIGNED_SHORT,0),this.island.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,b[0],b[1],b[2]).f(`uTime`,d),this.applyLook(this.island,y),m.bindVertexArray(this.islandVAO.vao),m.drawElements(m.TRIANGLES,this.islandVAO.count,m.UNSIGNED_INT,0),this.mesh.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,b[0],b[1],b[2]).v3a(`uSunColor`,y.sunColor);let w=r(),T=co();for(let e of di)i(w),o(w,w,[e.x,.25+Math.sin(d*.55+e.bob)*.22,e.z]),c(w,w,e.yaw+Math.sin(d*.11+e.bob)*.05),l(w,w,Math.sin(d*.43+e.bob*2)*.035),s(w,w,[e.scale,e.scale,e.scale]),n(T,w),this.mesh.m4(`uModel`,w).m3(`uNormalMat`,T).v3(`uMat`,.25,24,.35).v3(`uTint`,1,1,1).f(`uEmissive`,0),m.bindVertexArray(this.boatVAO.vao),m.drawElements(m.TRIANGLES,this.boatVAO.count,m.UNSIGNED_INT,0);let E=j((e.inBarrel?e.barrel:0)+(p.extraBarrel??0),0,1.2);this.wave.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,b[0],b[1],b[2]).f(`uTime`,e.time).f(`uBarrel`,E).f(`uBreakX`,e.xb).f(`uCrestH`,I.H0),this.applyLook(this.wave,y),m.bindVertexArray(this.waveVAO),m.drawElements(m.TRIANGLES,this.waveIndexCount,m.UNSIGNED_SHORT,0),m.bindVertexArray(this.heapVAO),m.drawElements(m.TRIANGLES,this.heapIndexCount,m.UNSIGNED_SHORT,0);let D=function(e,t){let n=[],i=rn(e.xb,e.d,e.p),a=function(e,t){let n=an(e,t),r=1.2,i=nn(e+.6,t)-nn(e-.6,t),a=0,o=Math.hypot(r,i,a)||1;r/=o,i/=o,a/=o;let s=r*n[0]+i*n[1]+a*n[2];return r-=n[0]*s,i-=n[1]*s,a-=n[2]*s,o=Math.hypot(r,i,a)||1,[r/o,i/o,a/o]}(e.d,e.p),o=an(e.d,e.p),s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=ti(s)||1;s=((e,t)=>[e[0]*t,e[1]*t,e[2]*t])(s,1/c);let l=e.mode===`ride`?j(e.vp/.42,-1,1):0,u=e.inBarrel?e.barrel:0,d=e.mode===`air`,f=e.mode===`wipe`,p=f?1-j(e.wipeTimer/1.75,0,1):0,m=l*.42+Math.sin(t*1.3)*.015,h=-l*.06+(d?-.1+j(e.vy*.015,-.22,.18):0),g=-l*.1;u>.2&&(m+=-.08*u),d&&(g+=e.spin),f&&(g+=e.spin,m+=p*e.wipeSpin*1.4,h+=p*.9);let _=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),a=e[0]*t[0]+e[1]*t[1]+e[2]*t[2],o=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],c=t[0]*e[1]-t[1]*e[0];return[e[0]*r+o*i+t[0]*a*(1-r),e[1]*r+s*i+t[1]*a*(1-r),e[2]*r+c*i+t[2]*a*(1-r)]},v=_(a,o,g),y=_(o,o,g),b=_(s,o,g);v=_(v,b,h),y=_(y,b,h),b=_(b,v,m),y=_(y,v,m);let x=f?Math.sin(p*Math.PI)*.55:0,w=[i[0],i[1]+.05+e.airY-x,i[2]],T=r();S(T,w,v,y,b,1,1,1);let E=[i[0]+o[0]*.055,i[1]+o[1]*.055,i[2]+o[2]*.055],D=j(1-Math.max(0,e.airY)*.14,.45,1),O=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){var g=new ri(16);return g[0]=e,g[1]=t,g[2]=n,g[3]=r,g[4]=i,g[5]=a,g[6]=o,g[7]=s,g[8]=c,g[9]=l,g[10]=u,g[11]=d,g[12]=f,g[13]=p,g[14]=m,g[15]=h,g}(v[0]*1.55*D,v[1]*1.55*D,v[2]*1.55*D,0,o[0],o[1],o[2],0,b[0]*.68*D,b[1]*.68*D,b[2]*.68*D,0,E[0],E[1],E[2],1),k=(e,t,n)=>[w[0]+v[0]*e+y[0]*t+b[0]*n,w[1]+v[1]*e+y[1]*t+b[1]*n,w[2]+v[2]*e+y[2]*t+b[2]*n],A=(e,t,n)=>[v[0]*e+y[0]*t+b[0]*n,v[1]*e+y[1]*t+b[1]*n,v[2]*e+y[2]*t+b[2]*n],ee=j(.24+u*.26+(d?.16:0)+Math.abs(l)*.13-j((e.vx-16)*.012,0,.2),.14,.74),te=u*.55,ne=k(.46,.17,-.07),re=k(-.44,.17,.07),ie=k(.46,.28500000000000003,-.07),ae=k(-.44,.28500000000000003,.07),oe=1.105-ee*.3,se=k(l*.08+te*.02-.02,oe,.03-l*.1+ee*.06),ce=R(k(.35+l*.04,.575-ee*.1,.17+ee*.08),[0,-ee*.03,0]),le=R(k(-.33,.565-ee*.1,.18+ee*.08),[0,-ee*.03,0]),ue=R(se,A(.11-te*.06+l*.06,.63-ee*.07-te*.08,.05-te*.02-Math.abs(l)*.03)),de=ei(se,ue,.6);n.push(z(C(r(),se,A(.12,.86,.1),b,.146,.16,.12),L.wetsuit,sr)),n.push(z(C(r(),de,dr(ue,se),b,.17,.3,.128),L.wetsuit,sr));let et=R(ei(se,ue,.76),A(0,0,.015));n.push(z(C(r(),et,dr(ue,se),b,.186,.205,.142),L.jersey,lr));let tt=R(ue,A(0,0,0)),N=R(ue,A(.17-te*.04,.19,.02));n.push(z(C(r(),ei(tt,N,.5),dr(N,tt),b,.052,.07,.052),L.skin,cr)),n.push(z(C(r(),N,A(.08,.98,.12),b,.084,.106,.086),L.skin,cr));let P=R(N,A(-.03,.04,-.014));n.push(z(C(r(),P,A(.05,.98,.08),b,.083,.056,.083),L.hair,sr)),n.push(z(C(r(),R(ue,A(.07,-.03,-.15)),y,b,.062,.06,.06),L.jersey,lr)),n.push(z(C(r(),R(ue,A(-.03,-.03,.155)),y,b,.064,.06,.06),L.jerseyDark,lr)),n.push(z(ni(r(),se,ce,.086,.92,b),L.wetsuit,sr)),n.push(z(ni(r(),ce,ie,.066,.9,b),L.wetsuit,sr)),n.push(z(ni(r(),se,le,.088,.92,b),L.wetsuit,sr)),n.push(z(ni(r(),le,ae,.068,.9,b),L.wetsuit,sr)),n.push(z(ni(r(),ei(ce,ie,.5),ei(ce,ie,.6),.068,.9,b),L.wetsuitLight,sr)),n.push(z(ni(r(),ei(le,ae,.5),ei(le,ae,.6),.07,.9,b),L.wetsuitLight,sr)),n.push(z(C(r(),ne,A(.95,.2,-.1),y,.066,.14,.055),L.glove,ur)),n.push(z(C(r(),re,A(.95,.2,.1),y,.068,.145,.058),L.glove,ur));let nt=d?Math.sin(t*2.2)*.1:Math.sin(t*1.1)*.03,rt=R(ue,A(.07,-.03,-.155)),it=R(ue,A(-.03,-.03,.16)),at=M(1,.76,u*.75)*(d?1.22:1),ot=R(rt,A(.7*at+l*.08,.04+l*.16+nt,.22+l*.1-u*.05)),F=R(it,A(-.52*at,.14-l*.14+nt*.6+(d?-.2:0),.3*at-l*.1)),st=R(ei(rt,ot,.5),A(.02,-.12,.1)),ct=R(ei(it,F,.5),A(-.1,-.12,.1));if(n.push(z(ni(r(),rt,st,.058,.95,b),L.jersey,lr)),n.push(z(ni(r(),st,ot,.045,.95,b),L.wetsuit,sr)),n.push(z(ni(r(),it,ct,.06,.95,b),L.jerseyDark,lr)),n.push(z(ni(r(),ct,F,.047,.95,b),L.wetsuit,sr)),n.push(z(C(r(),ot,dr(ot,st),y,.05,.056,.043),L.skin,cr)),n.push(z(C(r(),F,dr(F,ct),y,.05,.056,.043),L.skin,cr)),f){let e=Math.sin(t*13+p*8)*.25;for(let t=n.length-6;t<n.length;t++){let r=n[t].model;r[12]+=e*v[0]*.4,r[13]+=e*.25,r[14]+=e*v[2]*.4}}return{boardModel:T,shadowModel:O,parts:n,root:w,scale:1.1}}(e,d);m.enable(m.BLEND),m.blendFunc(m.SRC_ALPHA,m.ONE_MINUS_SRC_ALPHA),m.depthMask(!1),this.shadow.use().m4(`uViewProj`,t.viewProj).m4(`uModel`,D.shadowModel),m.bindVertexArray(this.shadowVAO.vao),m.drawElements(m.TRIANGLES,this.shadowVAO.count,m.UNSIGNED_SHORT,0),m.disable(m.BLEND),m.depthMask(!0),this.mesh.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,b[0],b[1],b[2]),function(e,t,i,c,l,u,d){let f=co(),p=r();d.scale!==1&&(o(p,p,d.root),s(p,p,[d.scale,d.scale,d.scale]),o(p,p,[-d.root[0],-d.root[1],-d.root[2]]),a(d.boardModel,p,d.boardModel)),t.f(`uEmissive`,0).v3(`uTint`,1,1,1),t.m4(`uModel`,d.boardModel),n(f,d.boardModel),t.m3(`uNormalMat`,f),t.v3(`uMat`,.85,72,.5),e.bindVertexArray(l),e.drawElements(e.TRIANGLES,u,e.UNSIGNED_INT,0),e.bindVertexArray(i);for(let i of d.parts){let o=d.scale===1?i.model:a(r(),p,i.model);t.m4(`uModel`,o),n(f,o),t.m3(`uNormalMat`,f),t.v3(`uTint`,i.tint[0],i.tint[1],i.tint[2]),t.v3(`uMat`,i.mat[0],i.mat[1],i.mat[2]),e.drawElements(e.TRIANGLES,c,e.UNSIGNED_INT,0)}}(m,this.mesh,this.ellipsoidVAO.vao,this.ellipsoidVAO.count,this.boardVAO.vao,this.boardVAO.count,D),m.enable(m.BLEND),m.depthMask(!1),m.bindVertexArray(null);let O=_/(2*Math.tan(t.fov*Math.PI/360));this.particle.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,b[0],b[1],b[2]).f(`uPointScale`,O),u.fill(),u.mist.draw(this.particle),u.glint.draw(this.particle),m.disable(m.BLEND),m.depthMask(!0),m.bindVertexArray(null),this.useMSAA&&this.msFbo&&(m.bindFramebuffer(m.READ_FRAMEBUFFER,this.msFbo),m.bindFramebuffer(m.DRAW_FRAMEBUFFER,this.resolve.fbo),m.blitFramebuffer(0,0,g,_,0,0,g,_,m.COLOR_BUFFER_BIT,m.NEAREST),m.bindFramebuffer(m.FRAMEBUFFER,null));let k=function(e,t,n,r){var i=new ri(4);return i[0]=e,i[1]=t,i[2]=n,i[3]=r,i}(v[0]+b[0]*4e3,v[1]+b[1]*4e3,v[2]+b[2]*4e3,1);(function(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e})(k,k,t.viewProj);let A=[.5,.5],ee=0;if(k[3]>.001){let e=k[0]/k[3]*.5+.5,n=k[1]/k[3]*.5+.5;if(e>-.35&&e<1.35&&n>-.35&&n<1.35){A=[j(e,0,1),j(n,0,1)];let r=f(t.target[0]-v[0],t.target[1]-v[1],t.target[2]-v[2]);h(r,r);let i=j(r[0]*b[0]+r[1]*b[1]+r[2]*b[2],0,1),a=N(-.35,.12,e)*(1-N(.88,1.35,e))*N(-.35,.12,n)*(1-N(.88,1.35,n));ee=N(.15,.75,i)*a}}N(7.2,2.9,e.d);let te=e.inBarrel?e.barrel:0,ne=j((e.vx-14)/14,0,1)*.65+te*.35,re=e.mode===`wipe`?j(e.wipeTimer/1.75,0,1):0;this.post.render(this.resolve.tex,{time:d,exposure:p.exposure,barrel:te,speedBlur:ne,danger:function(e){return N(6.2,2.8,e.d)}(e),wipe:re,flash:p.flash,sunUV:A,rayStrength:ee,grade:y.grade,sunColor:y.sunColor}),this.frames++}dispose(){this.post.dispose()}},na=60/82,ra=na*8,ia=na/2,aa=[[50,57,61,66,69],[47,54,57,62,66],[43,50,54,59,66],[45,52,59,61,64]],oa=[[2,12,!0],[4,12,!1],[1,12,!0],[3,24,!0],[2,12,!1],[0,12,!0],[3,12,!0],[4,24,!0],[1,24,!1],[2,12,!0],[4,12,!0],[3,24,!1],[0,24,!0],[2,12,!0],[1,12,!0],[3,24,!0]],sa=e=>440*2**((e-69)/12),ca=class{ctx=null;master;comp;noiseBuffer;oceanGain;foamGain;windGain;windFilter;railGain;railFilter;barrelGain;tubeAirGain;subGain;subOsc;dangerGain;musicGain;arpBus;delay;initialized=!1;muted=!1;paused=!1;scene=`title`;nextChord=0;nextArp=0;chordIdx=0;arpStep=0;rand=nt(659918);get isInitialized(){return this.initialized}get isMuted(){return this.muted}async unlock(){if(this.ensure(),this.ctx&&this.ctx.state===`suspended`&&!this.paused)try{await this.ctx.resume()}catch{}}ensure(){if(this.initialized)return;let e=window.AudioContext??window.webkitAudioContext,t;if(!e)return;try{t=new e({latencyHint:`interactive`})}catch{try{t=new e}catch{return}}this.ctx=t,this.initialized=!0;let n=Math.floor(t.sampleRate*3),r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=nt(24301);for(let e=0;e<n;e++)i[e]=a()*2-1;this.noiseBuffer=r,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=18,this.comp.ratio.value=4,this.comp.attack.value=.006,this.comp.release.value=.24,this.comp.connect(t.destination),this.master=t.createGain(),this.master.gain.value=this.muted?0:.86,this.master.connect(this.comp);let o=this.loopNoise(),s=t.createBiquadFilter();s.type=`lowpass`,s.frequency.value=300,s.Q.value=.45,this.oceanGain=t.createGain(),this.oceanGain.gain.value=.3,o.connect(s).connect(this.oceanGain).connect(this.master);let c=t.createOscillator();c.type=`sine`,c.frequency.value=.085;let l=t.createGain();l.gain.value=.09,c.connect(l).connect(this.oceanGain.gain),c.start();let u=t.createOscillator();u.type=`sine`,u.frequency.value=.13;let d=t.createGain();d.gain.value=60,u.connect(d).connect(s.frequency),u.start();let f=this.loopNoise(),p=t.createBiquadFilter();p.type=`bandpass`,p.frequency.value=1400,p.Q.value=.55,this.foamGain=t.createGain(),this.foamGain.gain.value=.035,f.connect(p).connect(this.foamGain).connect(this.master);let m=this.loopNoise();this.windFilter=t.createBiquadFilter(),this.windFilter.type=`bandpass`,this.windFilter.frequency.value=520,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=.04,m.connect(this.windFilter).connect(this.windGain).connect(this.master);let h=this.loopNoise();this.railFilter=t.createBiquadFilter(),this.railFilter.type=`bandpass`,this.railFilter.frequency.value=1300,this.railFilter.Q.value=.95,this.railGain=t.createGain(),this.railGain.gain.value=.006,h.connect(this.railFilter).connect(this.railGain).connect(this.master);let g=this.loopNoise(),_=t.createBiquadFilter();_.type=`lowpass`,_.frequency.value=165,_.Q.value=1.8,this.barrelGain=t.createGain(),this.barrelGain.gain.value=0,g.connect(_).connect(this.barrelGain).connect(this.master);let v=this.loopNoise(),y=t.createBiquadFilter();y.type=`bandpass`,y.frequency.value=380,y.Q.value=.8,this.tubeAirGain=t.createGain(),this.tubeAirGain.gain.value=0,v.connect(y).connect(this.tubeAirGain).connect(this.master),this.subOsc=t.createOscillator(),this.subOsc.type=`sine`,this.subOsc.frequency.value=54,this.subGain=t.createGain(),this.subGain.gain.value=0,this.subOsc.connect(this.subGain).connect(this.master),this.subOsc.start();let b=this.loopNoise(),x=t.createBiquadFilter();x.type=`bandpass`,x.frequency.value=240,x.Q.value=1.5,this.dangerGain=t.createGain(),this.dangerGain.gain.value=0,b.connect(x).connect(this.dangerGain).connect(this.master),this.musicGain=t.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this.arpBus=t.createGain(),this.arpBus.gain.value=1,this.arpBus.connect(this.musicGain),this.delay=t.createDelay(1.2),this.delay.delayTime.value=na*.75;let S=t.createGain();S.gain.value=.34;let C=t.createGain();C.gain.value=.42;let w=t.createBiquadFilter();w.type=`lowpass`,w.frequency.value=1900,this.arpBus.connect(this.delay),this.delay.connect(w).connect(S).connect(this.delay),w.connect(C).connect(this.musicGain)}loopNoise(){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuffer,e.loop=!0,e.start(0,this.rand()*2),e}setScene(e,t={}){this.scene=e;let n=this.ctx;if(n&&t.restartMusic&&(e===`playing`||e===`wiping`)){let e=n.currentTime;this.nextChord=e+.3,this.nextArp=e+na,this.chordIdx=0,this.arpStep=0}}setMuted(e){if(this.muted=e,!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?0:.86,t,.04)}setPaused(e){this.paused=e;let t=this.ctx;t&&(e?t.suspend().catch(()=>void 0):t.resume().catch(()=>void 0))}update(e,t,n){let r=this.ctx;if(!r||this.paused)return;let i=r.currentTime,a=this.scene===`playing`||this.scene===`wiping`,o=t.inBarrel&&a?t.barrel:0,s=j((t.vx-8)/18,0,1),c=a?N(7.4,3,t.d):0,l=a&&t.mode===`ride`?Math.abs(n):0;this.railFilter.frequency.setTargetAtTime(950+l*1350+s*380,i,.07),this.railGain.gain.setTargetAtTime(a?.008+l*.125+s*.035:.004,i,.07),this.windFilter.frequency.setTargetAtTime(430+s*520,i,.22),this.windGain.gain.setTargetAtTime(a?.032+s*.115:.045,i,.22),this.barrelGain.gain.setTargetAtTime(a?.035+o*.52:0,i,.12),this.tubeAirGain.gain.setTargetAtTime(a?o*.2:0,i,.12),this.subGain.gain.setTargetAtTime(a?o*.15:0,i,.15),this.subOsc.frequency.setTargetAtTime(53+o*9,i,.2),this.dangerGain.gain.setTargetAtTime(a?c*.17:0,i,.16),this.foamGain.gain.setTargetAtTime(.03+s*.025+o*.075+c*.05,i,.2);let u=a?this.scene===`wiping`?.28:t.inBarrel?.6:.92:0;if(this.musicGain.gain.setTargetAtTime(u,i,.35),a){let e=0;for(;this.nextChord<i+.4&&e++<4;)this.scheduleChord(this.chordIdx,this.nextChord),this.chordIdx=(this.chordIdx+1)%aa.length,this.nextChord+=ra;for(e=0;this.nextArp<i+.16&&e++<8;)this.scheduleArp(this.arpStep,this.nextArp),this.arpStep++,this.nextArp+=ia}}scheduleChord(e,t){let n=this.ctx;if(!n)return;let r=aa[e],i=n.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(1,t+1.7),i.gain.setValueAtTime(1,t+ra),i.gain.exponentialRampToValueAtTime(1e-4,t+ra+2.2);let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(560,t),a.frequency.linearRampToValueAtTime(860,t+ra*.5),a.frequency.linearRampToValueAtTime(620,t+ra+2.2),a.Q.value=.6,a.connect(i).connect(this.musicGain);for(let e=0;e<r.length;e++){let i=sa(r[e]);for(let r of[-6,5]){let o=n.createOscillator();o.type=e<2?`triangle`:`sawtooth`,o.frequency.value=i,o.detune.value=r+(e<2?0:2);let s=n.createGain();s.gain.value=e<2?.075:.038,o.connect(s).connect(a),o.start(t),o.stop(t+ra+2.2+.15)}}let o=n.createOscillator();o.type=`sine`,o.frequency.value=sa(r[0]-12);let s=n.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.085,t+1.4),s.gain.setValueAtTime(.085,t+ra-.4),s.gain.exponentialRampToValueAtTime(1e-4,t+ra+1.2),o.connect(s).connect(this.musicGain),o.start(t),o.stop(t+ra+1.4)}scheduleArp(e,t){let n=this.ctx;if(!n)return;let[r,i,a]=oa[e%oa.length];if(!a||this.rand()<.16)return;let o=aa[Math.floor((e*ia+.05)/ra)%aa.length],s=sa(o[Math.min(r,o.length-1)]+i),c=n.createOscillator();c.type=e%5==0?`sine`:`triangle`,c.frequency.value=s;let l=n.createGain(),u=.034+(e%4==0?.012:0);l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(u,t+.014),l.gain.exponentialRampToValueAtTime(1e-4,t+.85),c.connect(l);let d=n.createStereoPanner?n.createStereoPanner():null;d?(d.pan.value=(e%2==0?-.32:.32)*(.7+this.rand()*.3),l.connect(d).connect(this.arpBus)):l.connect(this.arpBus),c.start(t),c.stop(t+1)}noiseBurst(e){let t=this.ctx;if(!t||this.paused)return;let n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer;let i=t.createBiquadFilter();i.type=e.type,i.Q.value=e.q??.8,i.frequency.setValueAtTime(e.f0,n),e.f1!==void 0&&i.frequency.exponentialRampToValueAtTime(Math.max(20,e.f1),n+e.dur);let a=t.createGain(),o=e.attack??.006;if(a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(e.gain,n+o),a.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),r.connect(i).connect(a),e.pan!==void 0&&t.createStereoPanner){let n=t.createStereoPanner();n.pan.value=e.pan,a.connect(n).connect(this.master)}else a.connect(this.master);r.start(n,this.rand()*2.2),r.stop(n+e.dur+.05)}thump(e,t,n,r){let i=this.ctx;if(!i||this.paused)return;let a=i.currentTime,o=i.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(e,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+n);let s=i.createGain();s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(r,a+.012),s.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(s).connect(this.master),o.start(a),o.stop(a+n+.05)}chime(e,t=.06){let n=this.ctx;if(!n||this.paused)return;let r=n.currentTime;e.forEach((e,i)=>{let a=n.createOscillator();a.type=`sine`,a.frequency.value=sa(e);let o=n.createGain(),s=r+i*.07;o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(t,s+.01),o.gain.exponentialRampToValueAtTime(1e-4,s+.9),a.connect(o).connect(this.musicGain),a.start(s),a.stop(s+1)})}event(e){if(this.ctx)switch(e.type){case`jump`:this.noiseBurst({dur:.36,gain:.2,type:`bandpass`,f0:520,f1:1900,q:.9}),this.thump(180,90,.18,.16);break;case`land`:this.thump(118,46,.3,.4),this.noiseBurst({dur:.65,gain:.3,type:`bandpass`,f0:1100,f1:420,q:.55}),this.noiseBurst({dur:.32,gain:.06,type:`highpass`,f0:2800,q:.5}),(e.value??0)>=100&&this.chime([74,81,86],.045);break;case`barrel-enter`:this.thump(72,42,1.25,.36),this.noiseBurst({dur:1.1,gain:.2,type:`lowpass`,f0:300,f1:130,q:1,attack:.2});break;case`barrel-exit`:this.noiseBurst({dur:.5,gain:.13,type:`bandpass`,f0:760,f1:1900,q:.8});break;case`wipe`:this.thump(100,30,1.15,.55),this.noiseBurst({dur:1.7,gain:.52,type:`lowpass`,f0:1900,f1:240,q:.6}),this.noiseBurst({dur:.9,gain:.16,type:`bandpass`,f0:2600,f1:900,q:.6});break;case`exit`:this.chime([62,66,69,74],.05)}}},la=1.35;function ua(e){return-.105*N(.55,.72,e)}var da=class{mode=`ride`;time=0;xb=en(0);waveStartX=I.XB0;section=185;startX=0;d=I.D_START;p=I.P_START;vx=12;vp=0;airY=0;vy=0;spin=0;spinVel=0;airTime=0;barrel=0;inBarrel=!1;wipeTimer=0;lipTimer=0;wipeCause=null;wipeSpin=0;finished=!1;cleanExit=!1;score=0;combo=1;bestCombo=1;comboTimer=4;topSpeed=0;barrelTime=0;currentBarrel=0;longestBarrel=0;currentAir=0;bestAir=0;distance=0;events=[];isAttract=!1;constructor(){this.reset(!0)}reset(e=!1){this.isAttract=e,this.mode=`ride`,this.time=0,this.waveStartX=I.XB0,this.section=185,this.xb=en(0),this.d=e?I.D_AHEAD:I.D_START,this.p=e?.6:I.P_START,this.vx=dt(0),this.vp=0,this.airY=0,this.vy=0,this.spin=0,this.spinVel=0,this.airTime=0,this.barrel=0,this.inBarrel=!1,this.wipeTimer=0,this.lipTimer=0,this.wipeCause=null,this.wipeSpin=0,this.finished=!1,this.cleanExit=!1,this.score=0,this.combo=1,this.bestCombo=1,this.comboTimer=4,this.topSpeed=0,this.barrelTime=0,this.currentBarrel=0,this.longestBarrel=0,this.currentAir=0,this.bestAir=0,this.distance=0,this.events.length=0,this.startX=this.xb+this.d}startWave(e,t){this.reset(!1),this.waveStartX=e,this.section=t,this.xb=e,this.startX=e+this.d}get progress(){return Math.max(0,this.xb+this.d-this.waveStartX)}syncBreak(){this.xb=this.waveStartX+(en(this.time)-I.XB0)}autoInput(e,t){let n=j((dt(this.time)+j((e-this.d)*.62,-5.5,5.5)-this.vx)*.9,-1,1);return{carve:j((t-this.p)*5.8-this.vp*.5-ua(this.p)/.42,-1,1),pace:n,jump:!1}}startWipe(e){if(this.mode===`wipe`||this.mode===`done`)return;this.mode=`wipe`,this.wipeCause=e,this.wipeTimer=la,this.inAir=!1,this.airY=0,this.inBarrel=!1,this.barrel=0,this.vy=0;let t=this.time*3.7+this.d;this.wipeSpin=(Math.sin(t*5.1)>=0?1:-1)*(1.7+1.2*Math.abs(Math.sin(t*2.3))),this.events.push({type:`wipe`,value:+(e===`foam`)})}finishClean(){this.mode!==`done`&&this.mode!==`wipe`&&(this.mode=`done`,this.cleanExit=!0,this.finished=!0,this.inAir=!1,this.airY=0,this.inBarrel=!1,this.barrel=0,this.events.push({type:`exit`}))}get inAir(){return this.mode===`air`}set inAir(e){e?this.mode=`air`:this.mode===`air`&&(this.mode=`ride`)}update(e,t){if(this.mode===`wipe`){this.wipeTimer-=e,this.time+=e*.45,this.syncBreak(),this.d=Math.max(.8,this.d-e*2.2),this.spin+=this.wipeSpin*e,this.vx=P(this.vx,4,1.6,e),this.wipeTimer<=0&&!this.finished&&(this.finished=!0);return}if(this.mode===`done`)return;this.time+=e;let n=dt(this.time);this.syncBreak();let r=j(t.carve,-1,1),i=j(t.pace,-1,1);if(this.mode===`air`){if(this.airTime+=e,this.currentAir+=e,this.vy-=17.2*e,this.airY+=this.vy*e,this.vx+=((14.8-this.vx)*.16-r*.9)*e,this.vx=j(this.vx,7,30),this.vp=P(this.vp,r*.25,5,e),this.p=j(this.p+this.vp*e,.045,.955),this.spinVel=P(this.spinVel,r*5.95,5.2,e),this.spin+=this.spinVel*e,this.d+=(this.vx-n)*e,this.barrel=0,this.inBarrel=!1,this.distance=Math.max(this.distance,this.progress),this.topSpeed=Math.max(this.topSpeed,this.vx*3.6),this.airY<=0&&this.vy<0){this.airY=0,this.vy=0;let e=Math.atan2(Math.sin(this.spin),Math.cos(this.spin));if(!(Math.abs(e)<.82)){this.mode=`ride`,this.startWipe(`landing`);return}let t=this.currentAir,n=Math.abs(this.spin)>4.2?130:0;this.bestAir=Math.max(this.bestAir,t);let r=(72+t*96+n)*this.combo;if(this.score+=r,this.combo=Math.min(9.9,this.combo+.5+t*.72),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboTimer=0,this.spin=0,this.spinVel=0,this.currentAir=0,this.airTime=0,this.mode=`ride`,this.events.push({type:`land`,value:t+(n>0?100:0)}),this.d<I.D_WIPE){this.startWipe(`foam`);return}}if(this.d<I.D_WIPE-.5){this.startWipe(`foam`);return}this.progress>=this.section&&this.finishClean();return}if(t.jump&&this.d>I.D_WIPE+1.4){this.mode=`air`,this.vy=8.9+Math.max(0,this.vx-14)*.05,this.airY=.02,this.airTime=0,this.currentAir=0,this.spin=0,this.spinVel=r*.9,this.barrel=0,this.inBarrel=!1,this.lipTimer=0,this.events.push({type:`jump`});return}let a=(n-.75-this.vx)*2.6,o=i>0?i*11.5:i*11,s=-r*4.2;if(this.vx+=(a+o+s)*e,this.vx=j(this.vx,7.2,28.5),this.vp=P(this.vp,r*.42+ua(this.p),9.5,e),this.p+=this.vp*e,this.p<.03?(this.p=.03,this.vp=Math.max(0,this.vp)):this.p>.965&&(this.p=.965,this.vp=Math.min(0,this.vp)),this.p>.955?this.lipTimer+=e:this.lipTimer=0,this.lipTimer>.45){this.startWipe(`lip`);return}if(this.d+=(this.vx-n)*e,this.distance=Math.max(this.distance,this.progress),this.topSpeed=Math.max(this.topSpeed,this.vx*3.6),this.d<I.D_WIPE){this.startWipe(`foam`);return}if(this.progress>=this.section){this.finishClean();return}let c=this.barrel;this.barrel=function(e,t){return j(N(20.5,11.5,e)*N(1.5,3.4,e)*(N(.57,.69,t)*(1-N(.9,.985,t))),0,1)}(this.d,this.p);let l=this.barrel>.24;if(l?(this.currentBarrel+=e,this.barrelTime+=e,this.longestBarrel=Math.max(this.longestBarrel,this.currentBarrel),this.combo=Math.min(9.9,this.combo+e*(.16+.24*this.barrel)),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboTimer=0,!this.inBarrel&&c<.24&&this.events.push({type:`barrel-enter`})):(this.currentBarrel=0,this.inBarrel&&this.barrel<.14&&this.events.push({type:`barrel-exit`})),this.inBarrel=l,this.comboTimer+=e,this.comboTimer>4.2&&!l&&(this.combo=Math.max(1,this.combo-e*.3)),!this.isAttract){let t=this.barrel*118*j(1-this.currentBarrel/16,.2,1),n=11+this.vx*1.08+t;this.score+=n*this.combo*e}}getResult(){return{score:Math.round(this.score),distance:Math.round(this.distance),topSpeed:Math.round(this.topSpeed),longestBarrel:this.longestBarrel,bestAir:this.bestAir,bestCombo:this.bestCombo,cleanExit:this.cleanExit,wipeCause:this.wipeCause,wipe:this.mode===`wipe`||!!this.wipeCause&&!this.cleanExit}}get worldX(){return this.xb+this.d}},eo=class{pos=f(30,16,2);target=f(50,12,-12);fov=58;roll=0;trauma=0;mode=`chase`;shakeClock=0;desiredPos=d();desiredTarget=d();desiredRoll=0;desiredFov=58;debugPos=null;debugTarget=null;debugFov=null;view=r();proj=r();viewProj=r();invViewProj=r();addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}update(e,t,n,r,o,s=!1,c=!1){this.mode=n;let d=rn(t.xb,t.d,t.p),h=d[0],_=d[1],v=d[2],y=t.mode===`wipe`,b=y?1-j(t.wipeTimer/la,0,1):0,x=I.H0/21,S=j(o/1.3,.42,1);if(n===`title`){let n=+!s,i=11.2+Math.sin(r*.11)*.45*n,a=3+1.3*x+t.p*2.5+Math.sin(r*.15+1)*.18*n,o=Math.max(v+17.8+Math.sin(r*.085+.5)*.4*n,3);if(m(this.desiredPos,Math.max(h-i,t.xb-1.2),a,o),m(this.desiredTarget,h+7.2*S*(.55+.45*S)+Math.sin(r*.07)*.35*n,2.1+_*.66+t.p*1.2+Math.sin(r*.16)*.1*n,v+7.2*S+Math.sin(r*.09)*.3*n),this.desiredFov=57,this.desiredRoll=Math.sin(r*.12)*.005*n,this.groundClamp(this.desiredPos,t,1.5),c)p(this.pos,this.desiredPos),p(this.target,this.desiredTarget),this.fov=this.desiredFov,this.roll=this.desiredRoll;else{let t=1-Math.exp(-3.2*e),n=1-Math.exp(-4.2*e);g(this.pos,this.pos,this.desiredPos,t),g(this.target,this.target,this.desiredTarget,n),this.pos[0]=this.desiredPos[0],this.target[0]=this.desiredTarget[0],this.fov=P(this.fov,this.desiredFov,2,e),this.roll=P(this.roll,this.desiredRoll,2,e)}}else{let n=t.inBarrel?t.barrel:0,r=j(t.vp/.42,-1,1),i=j((t.vx-14.5)*.05,-.45,.95),a=M(10.2,7.4,n)+i*.55,o=M(2.8+1.4*x+t.p*2.5,2.2+.5*x,n),s=Math.max(v+M(17.6,19.2,n)-r*.9,3);y&&(a+=1.8*b,o+=1.6*b,s+=1.4*b),m(this.desiredPos,Math.max(h-a,t.xb-1.2+2.2*n),o,s);let l=M(6.6,1.8,n)*(.55+.45*S)-(t.mode===`air`?.4:0),u=M(2+_*.64+t.p*1.15,_*.88+.3,n)+t.airY*.12,d=v+M(7.6,5.6,n)*S+r*.28;if(y?(d+=1.4*b,m(this.desiredTarget,h+l,u-b*.9,d)):m(this.desiredTarget,h+l,u,d),this.desiredFov=55+j((t.vx-14.5)*.5,-3.5,7)+n*5.4,this.desiredRoll=-r*.02-(y?Math.sin(b*9)*.03*(1-b):0),this.groundClamp(this.desiredPos,t,1.35),c)p(this.pos,this.desiredPos),p(this.target,this.desiredTarget),this.fov=this.desiredFov,this.roll=this.desiredRoll;else{let t=y?3.2:5.6,n=y?4.6:7.4;g(this.pos,this.pos,this.desiredPos,1-Math.exp(-t*e)),g(this.target,this.target,this.desiredTarget,1-Math.exp(-n*e)),this.pos[0]=this.desiredPos[0],this.target[0]=this.desiredTarget[0],this.fov=P(this.fov,this.desiredFov,y?2.2:3.4,e),this.roll=P(this.roll,this.desiredRoll,5,e)}}if(this.shakeClock+=e,s)this.trauma=0;else{if(this.trauma>.001){let e=this.trauma*this.trauma,t=this.shakeClock;this.pos[0]+=(Math.sin(t*41.3)+Math.sin(t*27.1+1.3)*.6)*.32*e,this.pos[1]+=(Math.sin(t*37.7+.4)+Math.sin(t*23.3+2.1)*.5)*.36*e,this.pos[2]+=Math.sin(t*31.9+1.7)*.22*e,this.roll+=(Math.sin(t*33.1+.9)+Math.sin(t*19.3)*.5)*.03*e}this.trauma=Math.max(0,this.trauma-e*1.55)}this.debugPos&&this.debugTarget&&(p(this.pos,this.debugPos),p(this.target,this.debugTarget),this.debugFov&&(this.fov=this.debugFov),this.roll=0,this.trauma=0);let C=f(0,1,0);(function(e,t,n,r){var a,o,s,c,l,u,d,f,p,m,h=t[0],g=t[1],_=t[2],v=r[0],y=r[1],b=r[2],x=n[0],S=n[1],C=n[2];return Math.abs(h-x)<1e-6&&Math.abs(g-S)<1e-6&&Math.abs(_-C)<1e-6?i(e):(d=h-x,f=g-S,p=_-C,m=1/Math.sqrt(d*d+f*f+p*p),d*=m,f*=m,p*=m,a=y*p-b*f,o=b*d-v*p,s=v*f-y*d,(m=Math.sqrt(a*a+o*o+s*s))?(m=1/m,a*=m,o*=m,s*=m):s=o=a=0,c=f*s-p*o,l=p*a-d*s,u=d*o-f*a,(m=Math.sqrt(c*c+l*l+u*u))?(m=1/m,c*=m,l*=m,u*=m):u=l=c=0,e[0]=a,e[1]=c,e[2]=d,e[3]=0,e[4]=o,e[5]=l,e[6]=f,e[7]=0,e[8]=s,e[9]=u,e[10]=p,e[11]=0,e[12]=-(a*h+o*g+s*_),e[13]=-(c*h+l*g+u*_),e[14]=-(d*h+f*g+p*_),e[15]=1,e)})(this.view,this.pos,this.target,C),Math.abs(this.roll)>1e-5&&l(this.view,this.view,this.roll);let w=this.fov;if(o<1.3){let e=Math.tan(this.fov*Math.PI/360)*(1.3/Math.max(.35,o));w=Math.min(86,Math.atan(e)*360/Math.PI)}u(this.proj,w*Math.PI/180,Math.max(o,.2),.12,5200),a(this.viewProj,this.proj,this.view),function(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}(this.invViewProj,this.viewProj)}groundClamp(e,t,n){let r=-e[2]/I.ZC;if(r>0&&r<1.02){let i=e[0]-t.xb,a=j(r,0,1),o=nn(Math.max(.5,i),a)+n;e[1]<o&&(e[1]=o)}e[1]<1.6&&(e[1]=1.6),e[0]<t.xb+5&&e[0]>t.xb-90&&e[1]<2.2&&(e[1]=2.2)}},to=new Set([`KeyA`,`KeyD`,`KeyW`,`KeyS`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`]),no=40,ro=class{els;enabled=!1;keys=new Set;jumpBuffer=0;stickX=0;stickY=0;stickPointer=null;padJumpHeld=!1;padPauseHeld=!1;padPause=!1;smoothedCarve=0;smoothedPace=0;constructor(e){this.els=e,window.addEventListener(`keydown`,this.onKeyDown,{passive:!1}),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.clear()}),this.bindStick(),this.bindAir()}onKeyDown=e=>{e.metaKey||e.ctrlKey||e.altKey||to.has(e.code)&&this.enabled&&(e.preventDefault(),e.repeat||(this.keys.add(e.code),e.code===`Space`&&this.queueJump()))};onKeyUp=e=>{this.keys.delete(e.code)};onBlur=()=>{this.clear()};clear(){this.keys.clear(),this.stickPointer=null,this.stickX=0,this.stickY=0,this.jumpBuffer=0,this.updateKnob(0,0)}queueJump(){this.enabled&&(this.jumpBuffer=.15)}consumePause(){return this.padPause?(this.padPause=!1,!0):!1}bindStick(){let e=this.els.stickZone;if(!e)return;let t=t=>{let n=e.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height*.5-14,a=(t.clientX-r)/no,o=(t.clientY-i)/no,s=Math.hypot(a,o);s>1&&(a/=s,o/=s);let c=Math.hypot(a,o);if(c<.12)this.stickX=0,this.stickY=0;else{let e=(c-.12)/.88/c;this.stickX=a*e,this.stickY=o*e}this.updateKnob(this.stickX*no,this.stickY*no)};e.addEventListener(`pointerdown`,n=>{if(this.enabled){n.preventDefault(),this.stickPointer=n.pointerId;try{e.setPointerCapture(n.pointerId)}catch{}t(n)}}),e.addEventListener(`pointermove`,e=>{this.stickPointer===e.pointerId&&(e.preventDefault(),t(e))});let n=e=>{this.stickPointer===e.pointerId&&(this.stickPointer=null,this.stickX=0,this.stickY=0,this.updateKnob(0,0))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n)}updateKnob(e,t){this.els.stickKnob&&(this.els.stickKnob.style.transform=`translate(calc(-50% + ${e.toFixed(1)}px), calc(-50% + ${t.toFixed(1)}px))`)}bindAir(){let e=this.els.airBtn;if(!e)return;let t=t=>{t.preventDefault(),this.enabled&&(e.classList.add(`is-down`),this.queueJump())},n=()=>e.classList.remove(`is-down`);e.addEventListener(`pointerdown`,t),e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`pointerleave`,n)}sample(e,t){if(this.padPause=!1,!this.enabled)return this.smoothedCarve=P(this.smoothedCarve,0,12,e),this.smoothedPace=P(this.smoothedPace,0,12,e),{carve:0,pace:0,jump:!1};let n=0,r=0;(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&(n+=1),(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&--n,(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&(r+=1),(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&--r;let i=0,a=0;try{let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e){if(!t||!t.connected)continue;let e=t.axes[0]??0,n=t.axes[1]??0,r=Math.hypot(e,n);if(r>.14){let t=Math.min(1,(r-.14)/.8)/r;i=-e*t,a=-n*t}let o=!!t.buttons[0]?.pressed;o&&!this.padJumpHeld&&this.queueJump(),this.padJumpHeld=o;let s=!!(t.buttons[9]?.pressed||t.buttons[8]?.pressed);s&&!this.padPauseHeld&&(this.padPause=!0),this.padPauseHeld=s;break}}catch{}let o=j(n-this.stickX+i,-1,1),s=j(r-this.stickY+a,-1,1);this.smoothedCarve=P(this.smoothedCarve,o,16,e),this.smoothedPace=P(this.smoothedPace,s,14,e),Math.abs(o)<.01&&Math.abs(this.smoothedCarve)<.005&&(this.smoothedCarve=0),Math.abs(s)<.01&&Math.abs(this.smoothedPace)<.005&&(this.smoothedPace=0);let c=!1;return this.jumpBuffer>0?(c=!0,this.jumpBuffer=0):this.jumpBuffer=Math.max(0,this.jumpBuffer-e),{carve:this.smoothedCarve,pace:this.smoothedPace,jump:c}}},io=class{gl;max;additive;vao;vbo;data;items=[];recycled=[];count=0;constructor(e,t,n){this.gl=e,this.max=t,this.additive=n,this.data=new Float32Array(t*8);let r=e.createVertexArray(),i=e.createBuffer();if(!r||!i)throw Error(`Could not create particle buffers`);this.vao=r,this.vbo=i,e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,32,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,32,12),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,32,16),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,32,20),e.bindVertexArray(null)}clear(){for(let e=0;e<this.items.length;e++)this.recycled.push(this.items[e]);this.items.length=0,this.count=0}spawn(e){if(this.items.length>=this.max){let t=Math.random()*this.items.length|0;this.recycled.push(this.items[t]),this.items[t]=this.recycled.pop(),this.init(this.items[t],e);return}let t=this.recycled.pop()??{};this.init(t,e),this.items.push(t)}init(e,t){e.x=t.x,e.y=t.y,e.z=t.z,e.vx=t.vx,e.vy=t.vy,e.vz=t.vz,e.age=0,e.life=t.life,e.s0=t.s0,e.s1=t.s1,e.a0=t.a0??.6;let n=t.color??[.82,.92,.95];e.r=n[0],e.g=n[1],e.b=n[2],e.drag=t.drag??.8,e.grav=t.grav??-1.4,e.fadeIn=t.fadeIn??.12,e.fadePow=t.fadePow??1}update(e){let t=0;for(let n=0;n<this.items.length;n++){let r=this.items[n];if(r.age+=e,r.age>=r.life){this.recycled.push(r);continue}let i=Math.exp(-r.drag*e);r.vx*=i,r.vy=r.vy*i+r.grav*e,r.vz*=i,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,this.items[t++]=r}this.items.length=t,this.count=t}fill(){let e=this.data,t=0;for(let n=0;n<this.items.length;n++){let r=this.items[n],i=r.age/r.life,a=i**.62,o=M(r.s0,r.s1,a),s=r.a0;this.additive?s*=(1-i)*(1-i*.3):s*=N(0,r.fadeIn,i)*(1-i**+r.fadePow),e[t++]=r.x,e[t++]=r.y,e[t++]=r.z,e[t++]=o,e[t++]=s,e[t++]=r.r,e[t++]=r.g,e[t++]=r.b}this.count=this.items.length,this.count>0&&(this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vbo),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,e,0,t))}draw(e){if(this.count<=0)return;let t=this.gl;this.additive?(t.blendFunc(t.ONE,t.ONE),e.f(`uSoft`,.35)):(t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),e.f(`uSoft`,1)),t.bindVertexArray(this.vao),t.drawArrays(t.POINTS,0,this.count)}},ao=class{mist;glint;rng=nt(29150);constructor(e){this.mist=new io(e,3200,!1),this.glint=new io(e,620,!0)}clear(){this.mist.clear(),this.glint.clear(),this.rng=nt(29150)}resetRng(){this.rng=nt(29150)}update(e){this.mist.update(e),this.glint.update(e)}fill(){this.mist.fill(),this.glint.fill()}rand(){return this.rng()}emitGlint(e,t,n,r,i,a,o,s,c=1){this.glint.spawn({x:e,y:t,z:n,vx:r,vy:i,vz:a,life:o,s0:s,s1:s*.3,a0:.62*c,color:[1.7,1.15,.66],drag:.5,grav:-3.6,fadePow:1.2})}emitCrest(e,t){let n=e.inBarrel?e.barrel:0,r=Math.round(t*(195+60*n)+this.rand());for(let t=0;t<r;t++){let t=2.5+this.rand()**1.65*28;if(on(t,e.time)<.32)continue;let n=.64+this.rand()*.34,r=sn(t,I.V_FACE_END+n*(1-I.V_FACE_END),e.time),i=(this.rand()-.5)*1.8,a=(this.rand()-.5)*1.2,o=(this.rand()-.5)*1.4,s=e.xb+t+i,c=r.y+a+.2,l=r.z+o;this.mist.spawn({x:s,y:c,z:l,vx:.4+this.rand()*3.4,vy:1.4+this.rand()*4.2,vz:1+this.rand()*3.8,life:.8+this.rand()*.7,s0:.035+this.rand()*.045,s1:.16+this.rand()*.18,a0:.1+this.rand()*.08,color:[.78+this.rand()*.12,.9,.94],drag:.75,grav:-1.15,fadePow:1.35}),this.rand()<.18&&this.emitGlint(s,c,l,.5+this.rand()*3.2,2+this.rand()*4,.8+this.rand()*3,.6+this.rand()*.9,.02+this.rand()*.018,1)}let i=Math.round(t*(280+60*n)+this.rand());for(let t=0;t<i;t++){let t=2+this.rand()**1.35*29;if(on(t,e.time)<.38)continue;let n=.94+this.rand()*.07,r=sn(t,I.V_FACE_END+n*(1-I.V_FACE_END),e.time);this.mist.spawn({x:e.xb+t+(this.rand()-.5)*2,y:r.y+.02+this.rand()*.4,z:r.z-.1+(this.rand()-.5)*.5,vx:-.4+this.rand()*2.4,vy:0+this.rand()*1,vz:-1.4-this.rand()*1.8,life:.45+this.rand()*.4,s0:.03+this.rand()*.022,s1:.1+this.rand()*.09,a0:.2+this.rand()*.12,color:[.96,.93,.86],drag:.45,grav:-1.2,fadeIn:.16,fadePow:1.25})}let a=Math.round(t*(140+40*n)+this.rand());for(let t=0;t<a;t++){let t=3.5+this.rand()**1.3*24;if(on(t,e.time)<.35)continue;let n=sn(t,1,e.time);this.mist.spawn({x:e.xb+t+(this.rand()-.5)*1.6,y:n.y+.05-this.rand()*.25,z:n.z+(this.rand()-.5)*.45,vx:.3+this.rand()*2,vy:-.5-this.rand()*1.4,vz:-.8-this.rand()*2,life:.4+this.rand()*.4,s0:.024+this.rand()*.02,s1:.06+this.rand()*.07,a0:.16+this.rand()*.1,color:[.9,.96,.94],drag:.5,grav:-2.6,fadeIn:.1,fadePow:1.2})}let o=Math.round(t*(72+32*N(30,8,e.d))+this.rand()*.6);for(let t=0;t<o;t++){let t=-3+this.rand()*6.5,n=.28+this.rand()*.62,r=rn(e.xb,Math.max(.5,t),n);this.mist.spawn({x:r[0]+(this.rand()-.5)*3,y:r[1]+1+this.rand()*2.2,z:r[2]+1.2+this.rand()*2.2,vx:1.2+this.rand()*4.8,vy:2+this.rand()*4.8,vz:1.4+this.rand()*4.2,life:1.5+this.rand()*1.4,s0:.1+this.rand()*.12,s1:.5+this.rand()*.62,a0:.16+this.rand()*.18,color:[.82,.92,.94],drag:.6,grav:-1.6,fadePow:1.3}),this.rand()<.11&&this.emitGlint(r[0],r[1]+2,r[2]+2,1.5+this.rand()*4,2.5+this.rand()*4.5,1.2+this.rand()*3.5,.7+this.rand()*.9,.022+this.rand()*.02,.8)}}emitRail(e,t,n){if(e.mode===`air`||e.mode===`wipe`)return;let r=j((e.vx-7)/18,0,1),i=e.inBarrel?e.barrel:0,a=52+r*85+Math.abs(n)*180+i*45,o=Math.round(t*a+this.rand()*.7),s=rn(e.xb,e.d,e.p),c=Math.round(t*(30+r*50)+this.rand()*.6);for(let e=0;e<c;e++){let e=-.9-this.rand()*1.4,t=(this.rand()-.5)*.5+.12;this.mist.spawn({x:s[0]+e,y:s[1]+.05+this.rand()*.1,z:s[2]+t,vx:-1-this.rand()*1.4,vy:.25+this.rand()*.5,vz:.15+this.rand()*.4,life:1.1+this.rand()*.9,s0:.06+this.rand()*.06,s1:.38+this.rand()*.42,a0:.028+this.rand()*.03,color:[.82,.93,.95],drag:1.1,grav:-.2,fadeIn:.16,fadePow:1.35})}if(!(o<=0)){o=Math.min(o,9);for(let e=0;e<o;e++){let e=-.45-this.rand()*.85,t=(n>=0?-1:1)*(.1+this.rand()*.45)+.2,i=s[0]+e+(this.rand()-.5)*.35,a=s[1]+.12+this.rand()*.25,o=s[2]+t+(this.rand()-.5)*.25,c=.55+Math.abs(n)*.9+r*.5;this.mist.spawn({x:i,y:a,z:o,vx:-2.2-this.rand()*3.4*c,vy:1+this.rand()*2.8*c,vz:1.1+this.rand()*2.6*c,life:.5+this.rand()*.65,s0:.02+this.rand()*.025,s1:.07+this.rand()*.11,a0:.12+this.rand()*.12,color:[.84,.93,.95],drag:.65,grav:-2.2,fadeIn:.08,fadePow:1.1}),this.rand()<.1+Math.abs(n)*.2&&this.emitGlint(i,a+.1,o,-1.8-this.rand()*3.2,1.6+this.rand()*3.4*c,1+this.rand()*2.6,.45+this.rand()*.55,.012+this.rand()*.012,.9)}}}burstJump(e){let t=rn(e.xb,e.d,e.p);for(let e=0;e<14;e++){let e=this.rand()*Math.PI*2,n=1.2+this.rand()*2.4;this.mist.spawn({x:t[0]+Math.cos(e)*.3,y:t[1]+.15,z:t[2]+Math.sin(e)*.3,vx:Math.cos(e)*n-1.2,vy:1.2+this.rand()*1.8,vz:Math.sin(e)*n+.8,life:.5+this.rand()*.4,s0:.08,s1:.42+this.rand()*.25,a0:.32,color:[.84,.93,.95],drag:.8,grav:-2.5})}}burstLand(e,t){let n=rn(e.xb,e.d,e.p),r=34+Math.round(t*34);for(let e=0;e<r;e++){let e=this.rand()*Math.PI*2,t=1.8+this.rand()*4.4;this.mist.spawn({x:n[0]+Math.cos(e)*.4,y:n[1]+.15+this.rand()*.3,z:n[2]+Math.sin(e)*.35,vx:Math.cos(e)*t-1.6,vy:1.4+this.rand()*3.6,vz:Math.sin(e)*t+1.3,life:.6+this.rand()*.7,s0:.1+this.rand()*.08,s1:.5+this.rand()*.5,a0:.28+this.rand()*.22,color:[.84,.93,.95],drag:.8,grav:-2.2,fadePow:1.2})}for(let e=0;e<20;e++){let e=this.rand()*Math.PI*2,t=2+this.rand()*4;this.emitGlint(n[0],n[1]+.3,n[2],Math.cos(e)*t,2+this.rand()*3.8,Math.sin(e)*t+1.2,.5+this.rand()*.7,.02+this.rand()*.018,1)}}burstWipe(e){let t=rn(e.xb,e.d,e.p),n=t[1]+.7+e.airY;for(let e=0;e<150;e++){let e=this.rand()*Math.PI*2,r=this.rand()*1.1-.12,i=2.2+this.rand()**.7*8.5;this.mist.spawn({x:t[0]+(this.rand()-.5)*1.6,y:n+(this.rand()-.5)*1.2,z:t[2]+(this.rand()-.5)*1.2,vx:Math.cos(e)*Math.cos(r)*i-2,vy:1.5+Math.abs(Math.sin(r))*i*.9,vz:Math.sin(e)*Math.cos(r)*i*.8+1.8,life:.8+this.rand()*1.5,s0:.12+this.rand()*.14,s1:.7+this.rand()*.95,a0:.26+this.rand()*.26,color:[.83,.93,.95],drag:.75,grav:-2,fadePow:1.15})}for(let e=0;e<64;e++){let e=this.rand()*Math.PI*2,r=3+this.rand()*7;this.emitGlint(t[0],n,t[2],Math.cos(e)*r-1.5,2+this.rand()*5.5,Math.sin(e)*r+1,.6+this.rand()*.9,.02+this.rand()*.022,1)}}},oo=1/120,so=`tidefall.best.v2`,t=e=>{let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t},B=t(`app`),lo=t(`gl`),V={boot:t(`boot`),bootFill:t(`boot-fill`),bootNote:t(`boot-note`),fatal:t(`fatal`),title:t(`title`),titleBest:t(`title-best`),btnDrop:t(`btn-drop`),btnHowto:t(`btn-howto`),btnSound:t(`btn-sound`),soundLabel:t(`sound-label`),btnPause:t(`btn-pause`),hud:t(`hud`),score:t(`score`),combo:t(`combo`),distance:t(`distance`),speed:t(`speed`),barrelTime:t(`barrel-time`),hudHint:t(`hud-hint`),waveNum:t(`wave-num`),waveSize:t(`wave-size`),hudLives:t(`hud-lives`),waveProgress:t(`wave-progress`),waveBanner:t(`wave-banner`),waveBannerTitle:t(`wave-banner-title`),waveBannerSub:t(`wave-banner-sub`),howto:t(`howto`),pause:t(`pause`),intermission:t(`intermission`),interKicker:t(`inter-kicker`),interTitle:t(`inter-title`),interNote:t(`inter-note`),interScore:t(`inter-score`),interTotal:t(`inter-total`),interBar:t(`inter-bar`),btnNext:t(`btn-next`),results:t(`results`),resultsKicker:t(`results-kicker`),resultsTitle:t(`results-title`),resultsNote:t(`results-note`),resultsScore:t(`results-score`),resultsBest:t(`results-best`),resultsWaves:t(`results-waves`),resultsWaveBest:t(`results-wave-best`),resultsDistance:t(`results-distance`),resultsSpeed:t(`results-speed`),resultsBarrel:t(`results-barrel`),resultsAir:t(`results-air`),resultsCombo:t(`results-combo`),btnResume:t(`btn-resume`),btnRestart:t(`btn-restart`),btnQuit:t(`btn-quit`),btnAgain:t(`btn-again`),btnLeave:t(`btn-leave`),touch:t(`touch`),stickZone:t(`stick-zone`),stickKnob:t(`stick-knob`),airBtn:t(`btn-air`)},H,U,W,G,K,q,J=`boot`,Y=0,uo=0,X=0,es=0,ts=.98,ns=0,rs=``,is=``,as=0,os=!1,ss=!1,cs=!1,ls=0,us=!0,ds=0,ec=0,tc=!1,nc={targetD:8.8,targetP:.6};function rc(){return{wave:1,lives:3,banked:0,wavesCleared:0,distance:0,topSpeed:0,longestBarrel:0,bestAir:0,bestCombo:1,bestWaveScore:0}}var Z=rc(),Q=si(1),ic=2,ac=0,oc=2.6,sc=0,cc=!1,lc=[];for(let e=0;e<3;e++){let e=document.createElement(`i`);V.hudLives.appendChild(e),lc.push(e)}function uc(){ls>0?V.titleBest.textContent=ls.toLocaleString(`en-US`):V.titleBest.textContent=`—`}function dc(e,t){e.textContent!==t&&(e.textContent=t)}function el(e){J=e,B.dataset.state=e}function tl(e,t,n){e.hidden=!t,t&&n&&window.setTimeout(()=>n.focus({preventScroll:!0}),40)}function nl(e){V.boot.classList.add(`is-done`),V.fatal.hidden=!1;let t=V.fatal.querySelector(`p`);t&&e&&(t.textContent=e)}function rl(){V.btnSound.setAttribute(`aria-pressed`,os?`false`:`true`),V.soundLabel.textContent=os?`Sound off`:`Sound on`,V.btnSound.setAttribute(`aria-label`,os?`Turn sound on`:`Turn sound off`)}async function il(){os=!os,rl(),q?.setMuted(os),q&&!os&&(await q.unlock(),q.setPaused(J===`paused`))}function al(){is=rs=``,as=0,V.hudHint.className=`hud-hint`}function ol(e,t,n,r=1){r<as&&Y<ns||(rs=e,is=t,as=r,ns=Y+n)}function sl(){V.pause.hidden=!0,V.results.hidden=!0,V.howto.hidden=!0,V.intermission.hidden=!0}function cl(e,t=!1){Q=si(e),Z.wave=e,ci(Q),U.startWave(Q.startX,Q.section),G.clear(),G.resetRng(),X=0,uo=performance.now(),W.trauma=0,W.mode=`chase`,es=Math.max(es,.2),el(`playing`),K.enabled=!0,K.clear(),V.btnPause.hidden=!1,q&&(q.setPaused(!1),q.setScene(`playing`,{restartMusic:t}),q.setMuted(os)),al(),rs=cs?`Drag to carve. Push up to race, pull back to slow. Air button to jump.`:`A/D carve · W push down the line · S ease back · Space air`,is=`intro`,as=1,ns=Y+4.8,V.waveBannerTitle.textContent=`Wave ${e}`,V.waveBannerSub.textContent=`${Q.height} m swell · ${Q.name} · ${Q.section} m to the channel`,sc=Y+2.9,document.activeElement?.blur?.(),lo.focus({preventScroll:!0});let n=H.width/Math.max(1,H.height);W.update(1/60,U,`chase`,Y,n,!0,!0)}function ll(){J!==`wiping`&&(sl(),q?.unlock(),Z=rc(),cc=!1,G.clear(),G.resetRng(),es=.35,cl(1,!0),uc())}function ul(){J===`playing`&&(el(`paused`),K.enabled=!1,K.clear(),q.setPaused(!0),tl(V.pause,!0,V.btnResume))}function dl(){J===`paused`&&(tl(V.pause,!1),V.howto.hidden===!1&&tl(V.howto,!1),q.unlock(),q.setPaused(!1),el(`playing`),K.enabled=!0,K.clear(),X=0,uo=performance.now(),lo.focus({preventScroll:!0}))}function eu(){sl(),q?.setPaused(!1),q?.setScene(`title`),Z=rc(),cc=!1,Q=si(1),ci(Q),U.reset(!0),G.clear(),G.resetRng(),X=0,W.trauma=0,el(`title`),K.enabled=!1,K.clear(),V.btnPause.hidden=!0,al(),sc=0,uc(),uu(),lo.focus({preventScroll:!0})}var tu=[`Clean line.`,`Made the channel.`,`Untouched.`],nu={foam:[`The foam took you.`,`Caught by the whitewater.`,`Washed out.`],landing:[`Bad landing.`,`Lost it on the drop.`,`Off the board.`],lip:[`The lip got you.`,`Over the falls.`,`Thrown by the lip.`]};function ru(e){if(J!==`playing`&&J!==`wiping`)return;let t=U.getResult(),n=e?function(e){return 200+60*(e.index-1)}(Q):0;if(Z.banked+=t.score+n,Z.distance+=t.distance,Z.topSpeed=Math.max(Z.topSpeed,t.topSpeed),Z.longestBarrel=Math.max(Z.longestBarrel,t.longestBarrel),Z.bestAir=Math.max(Z.bestAir,t.bestAir),Z.bestCombo=Math.max(Z.bestCombo,t.bestCombo),Z.bestWaveScore=Math.max(Z.bestWaveScore,t.score+n),e?Z.wavesCleared++:Z.lives=Math.max(0,Z.lives-1),K.enabled=!1,K.clear(),al(),V.btnPause.hidden=!0,sc=0,Z.lives<=0){(function(){if(J===`ended`)return;let e=Z.banked,t=e>ls;t&&(ls=e,function(e){try{localStorage.setItem(so,String(Math.round(e)))}catch{}}(ls)),uc(),V.resultsKicker.textContent=`Session over · ${Z.wave} ${Z.wave===1?`wave`:`waves`}`,V.resultsTitle.textContent=Z.wavesCleared>=3?`A session to remember.`:Z.wavesCleared>=1?`The ocean wins this one.`:`Washed out.`,V.resultsNote.textContent=`You rode ${Z.wave} ${Z.wave===1?`wave`:`waves`} and made the channel ${Z.wavesCleared} ${Z.wavesCleared===1?`time`:`times`}. Paddle back out — the next set comes in bigger and faster.`,V.resultsScore.textContent=e.toLocaleString(`en-US`),V.resultsBest.hidden=!(t&&e>0),V.resultsWaves.textContent=`${Z.wavesCleared} of ${Z.wave}`,V.resultsWaveBest.textContent=Z.bestWaveScore.toLocaleString(`en-US`),V.resultsDistance.textContent=`${Z.distance.toLocaleString(`en-US`)} m`,V.resultsSpeed.textContent=`${Math.round(Z.topSpeed)} km/h`,V.resultsBarrel.textContent=`${Z.longestBarrel.toFixed(1)} s`,V.resultsAir.textContent=`${Z.bestAir.toFixed(1)} s`,V.resultsCombo.textContent=`×${Z.bestCombo.toFixed(1)}`,el(`ended`),K.enabled=!1,K.clear(),V.btnPause.hidden=!0,q&&(q.setScene(`ended`),q.setMuted(os)),tl(V.results,!0,V.btnAgain),uu()})();return}ic=Z.wave+1;let r=si(ic);oc=e?2.4:2.9,ac=Y+oc;let i=e?Z.wave:Z.wave*3+Z.lives,a=nu[t.wipeCause??`foam`];V.interKicker.textContent=e?`Wave ${Q.index} cleared · +${n}`:`Wipeout · wave ${Q.index}`,V.interTitle.textContent=e?tu[i%tu.length]:a[i%a.length],V.interNote.textContent=e?`Next up: Wave ${ic} — ${r.height} m, ${r.name.toLowerCase()}. ${r.section} m to the channel.`:`${Z.lives} ${Z.lives===1?`board`:`boards`} left. Next up: Wave ${ic} — ${r.height} m, ${r.name.toLowerCase()}.`,V.interScore.textContent=e?`+${n.toLocaleString(`en-US`)} wave bonus`:`+${t.score.toLocaleString(`en-US`)} on the wave`,V.interTotal.textContent=`Total ${Z.banked.toLocaleString(`en-US`)}`,V.interBar.style.width=`0%`,el(`intermission`),tl(V.intermission,!0,V.btnNext),q&&(q.setScene(`title`),q.setMuted(os)),uu()}function iu(){J===`intermission`&&(tl(V.intermission,!1),cl(ic,!1))}function au(){sl(),ll()}function ou(e){if(q&&q.event(e),!U.isAttract)switch(e.type){case`jump`:G.burstJump(U),W.addTrauma(.12);break;case`land`:{let t=e.value??0,n=t>=100?t-100:t;G.burstLand(U,n),W.addTrauma(.24),es=Math.max(es,.3);let r=t>=100?` with a full spin`:``;ol(`Clean air ${n.toFixed(1)} s${r}`,`good`,1.8,1);break}case`barrel-enter`:W.addTrauma(.1),!cc&&Z.wave===1&&(cc=!0,ol(`In the barrel — tap A to hold your line`,`good`,2.4,1));break;case`wipe`:W.addTrauma(.95),es=.85,G.burstWipe(U),J===`playing`&&(el(`wiping`),K.enabled=!1,K.clear(),al(),q&&q.setScene(`wiping`));break;case`exit`:G.burstLand(U,.24),W.addTrauma(.08),es=Math.max(es,.18)}}function su(e,t){U.mode!==`wipe`&&U.mode!==`done`&&(G.emitCrest(U,e),G.emitRail(U,e,U.mode===`ride`?t:0))}function cu(e,t){U.events.length=0,U.update(e,t);for(let e of U.events)ou(e);su(e,t.carve),G.update(e)}function lu(e){U.isAttract=!0,cu(e,function(){let e=nc.targetP+Math.sin(Y*.33)*.045;return U.autoInput(nc.targetD,e)}()),(U.mode!==`ride`||U.finished||U.d<5.5||U.d>60)&&(U.reset(!0),U.d=nc.targetD,U.p=nc.targetP,G.clear(),G.resetRng(),X=0)}var $={score:``,combo:``,dist:``,speed:``,barrel:``,wave:``,size:``,lives:-1,banner:``,hintClass:`hud-hint`,hintText:``};function uu(){let e=J===`playing`||J===`wiping`||J===`paused`,t=(Z.banked+(e?Math.round(U.score):0)).toLocaleString(`en-US`);t!==$.score&&($.score=t,dc(V.score,t));let n=`×${U.combo.toFixed(1)}`;n!==$.combo&&($.combo=n,dc(V.combo,n),V.combo.classList.toggle(`is-hot`,U.combo>2));let r=Math.max(0,Math.ceil(Q.section-U.progress)),i=String(r);i!==$.dist&&($.dist=i,dc(V.distance,i));let a=String(Math.round(U.vx*3.6));a!==$.speed&&($.speed=a,dc(V.speed,a));let o=j(U.vx*3.6/102,0,1)*100;B.style.setProperty(`--speed`,`${o.toFixed(1)}%`);let s=(1-(U.p-.03)/.935)*100;B.style.setProperty(`--trim`,`${j(s,0,100).toFixed(1)}%`);let c=j(U.progress/Q.section,0,1)*100;V.waveProgress.style.width=`${c.toFixed(1)}%`;let l=String(Z.wave);l!==$.wave&&($.wave=l,dc(V.waveNum,l));let u=String(Q.height);if(u!==$.size&&($.size=u,dc(V.waveSize,u)),Z.lives!==$.lives){$.lives=Z.lives;for(let e=0;e<lc.length;e++)lc[e].classList.toggle(`is-lost`,e>=Z.lives)}let d=J===`playing`&&Y<sc,f=d?` is-visible`:``;if(f!==$.banner&&($.banner=f,V.waveBanner.className=`wave-banner${f}`,B.classList.toggle(`is-banner`,d)),J===`intermission`){let e=j(1-(ac-Y)/Math.max(.1,oc),0,1);V.interBar.style.width=`${(e*100).toFixed(1)}%`}let p=U.inBarrel?U.barrel:0;B.classList.toggle(`is-barrel`,U.inBarrel&&J===`playing`),B.style.setProperty(`--barrel`,j(p,0,1).toFixed(3));let m=J===`playing`||J===`wiping`?N(6.6,3,U.d):0;if(B.style.setProperty(`--danger`,j(m,0,1).toFixed(3)),U.inBarrel){let e=U.currentBarrel.toFixed(1);e!==$.barrel&&($.barrel=e,dc(V.barrelTime,e))}let h=``,g=``;J===`playing`&&(U.d<6.9?(h=cs?`Foam behind you — push up now!`:`Foam behind you — push with W`,g=U.d<4.4?`danger`:`warn`):U.d>36?(h=cs?`Racing ahead — pull back to stay in the pocket`:`Racing ahead — ease back with S to stay in the pocket`,g=`warn`):Y<ns&&rs&&(h=rs,g=is===`intro`?``:is)),Y>=ns&&(rs=``);let _=`hud-hint${h?` is-visible`:``}${g&&g!==`intro`?` is-${g}`:``}`;_!==$.hintClass&&($.hintClass=_,V.hudHint.className=_),h!==$.hintText&&($.hintText=h,V.hudHint.textContent=h)}function du(){let e=window.innerWidth,t=window.innerHeight;if(!e||!t)return;let n=e<720;n!==cs&&!tc&&(cs=n||window.matchMedia(`(pointer: coarse)`).matches||(navigator.maxTouchPoints??0)>0,B.dataset.touch=cs?`1`:`0`,us=!0);let r=window.devicePixelRatio||1;if((H.resize(e,t,r)||us)&&(us=!1,tc)){let e=H.width/Math.max(1,H.height);W.update(1/60,U,W.mode,Y,e,!1,!0)}}function ed(e){requestAnimationFrame(ed),du();let t=(e-uo)/1e3,n=t;uo=e,Number.isFinite(t)||(t=0),t=Math.min(t,.05),Y+=t,(es*=Math.exp(-t*5.5))<.002&&(es=0);let r=H.width/Math.max(1,H.height);if(!tc&&(ds+=Math.min(n,.25),ec++,ds>=1.5&&ec>=6)){let e=ec/ds,t=H.dynamicScale,n=t;e<28?n=Math.max(.62,t-.1):e>54&&(n=Math.min(1,t+.06)),Math.abs(n-t)>.001&&(H.dynamicScale=n,us=!0),ec=ds=0}if(tc){H.render(U,W,G,Y,{flash:0,exposure:ts,reducedMotion:!0,look:Q.look});return}if(J===`title`){X+=t;let e=0;for(;X>=oo&&e++<6;)lu(oo),X-=oo;X>oo*6&&(X=0),W.update(t,U,`title`,Y,r,ss,!1),q?.update(t,U,0),H.render(U,W,G,Y,{flash:es,exposure:.98,reducedMotion:ss,look:Q.look});return}if(J===`intermission`){W.update(t,U,`title`,Y,r,ss,!1),G.update(t),H.render(U,W,G,Y,{flash:0,exposure:.98,reducedMotion:ss,look:Q.look}),uu(),Y>=ac&&iu();return}if(J===`paused`||J===`ended`){W.update(t,U,`chase`,Y,r,ss,!1),H.render(U,W,G,Y,{flash:0,exposure:.98,reducedMotion:ss,look:Q.look});return}J===`playing`&&K.consumePause()&&ul();let i=J===`playing`?K.sample(t,Y):{carve:0,pace:0,jump:!1};X+=t*(J===`wiping`?.5:1);let a=0;for(;X>=oo&&a++<6&&(cu(oo,i),X-=oo,!(J===`ended`||J===`intermission`||(J===`wiping`||J===`playing`)&&U.finished)););X>oo*6&&(X=0),W.update(t,U,`chase`,Y,r,ss,!1),q?.update(t,U,J===`playing`?i.carve:0),uu(),H.render(U,W,G,Y,{flash:es,exposure:J===`wiping`?.92:.98,reducedMotion:ss,extraBarrel:J===`wiping`?.2:0,look:Q.look}),J===`wiping`&&U.finished?ru(!1):J===`playing`&&U.finished&&ru(!0)}(async function(){ss=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,cs=window.matchMedia(`(pointer: coarse)`).matches||(navigator.maxTouchPoints??0)>0||window.innerWidth<720,B.dataset.touch=cs?`1`:`0`,ls=function(){try{let e=Number(localStorage.getItem(so));return Number.isFinite(e)&&e>0?e:0}catch{return 0}}(),uc(),rl();let e=function(){let e=new URLSearchParams(window.location.search),t=e.get(`shot`);if(!t)return null;let n={title:{name:`title`,camera:`title`,targetD:8.8,targetP:.6,t:6.4,hud:!1,ui:!0},signature:{name:`signature`,camera:`title`,targetD:8.8,targetP:.6,t:6.8,hud:!1,ui:!1},face:{name:`face`,camera:`chase`,targetD:26,targetP:.52,t:5.6,hud:!1,ui:!1},barrel:{name:`barrel`,camera:`chase`,targetD:8.4,targetP:.68,t:8.6,hud:!1,ui:!1},hud:{name:`hud`,camera:`chase`,targetD:8.4,targetP:.68,t:8.6,hud:!0,ui:!1},wipeout:{name:`wipeout`,camera:`chase`,targetD:4.4,targetP:.5,t:4.2,hud:!1,ui:!1}},r={...n[t]??n.signature,name:t},i=parseFloat(e.get(`t`)??``);Number.isFinite(i)&&i>=0&&i<80&&(r.t=i);let a=e.get(`cam`);return(a===`title`||a===`chase`)&&(r.camOverride=a),e.get(`hud`)===`1`&&(r.hud=!0),e.get(`hud`)===`0`&&(r.hud=!1),e.get(`ui`)===`1`&&(r.ui=!0),e.get(`ui`)===`0`&&(r.ui=!1),r}();tc=!!e;try{H=new ta(lo,{dprCap:cs?1.3:1.6,maxPixels:cs?23e5:32e5,samples:cs?2:4})}catch(e){console.error(e),nl(`TIDEFALL needs WebGL 2. Open it in a recent browser with hardware acceleration turned on.`);return}Q=si(1),ci(Q),(U=new da).reset(!0),W=new eo,G=new ao(H.gl),K=new ro({stickZone:V.stickZone,stickKnob:V.stickKnob,airBtn:V.airBtn}),q=new ca,V.btnDrop.addEventListener(`click`,()=>ll()),V.btnHowto.addEventListener(`click`,()=>{tl(V.howto,!0,V.howto.querySelector(`.btn-primary`)??void 0)}),V.howto.querySelectorAll(`[data-close="howto"]`).forEach(e=>{e.addEventListener(`click`,()=>{tl(V.howto,!1),V.btnDrop.focus({preventScroll:!0})})}),V.btnSound.addEventListener(`click`,()=>void il()),V.btnPause.addEventListener(`click`,()=>ul()),V.btnResume.addEventListener(`click`,()=>dl()),V.btnRestart.addEventListener(`click`,()=>au()),V.btnQuit.addEventListener(`click`,()=>eu()),V.btnAgain.addEventListener(`click`,()=>au()),V.btnLeave.addEventListener(`click`,()=>eu()),V.btnNext.addEventListener(`click`,()=>iu()),V.pause.addEventListener(`click`,e=>{e.target===V.pause&&dl()}),V.intermission.addEventListener(`click`,e=>{e.target===V.intermission&&iu()}),window.addEventListener(`keydown`,e=>{if(tc){e.code===`Escape`&&(tc=!1,B.classList.remove(`is-shot`,`with-hud`,`with-ui`),V.btnSound.style.display=``,V.btnPause.hidden=!0,eu(),V.boot.classList.add(`is-done`),uo=performance.now(),X=0,requestAnimationFrame(ed));return}let t=e.target,n=!!t&&(t.tagName===`BUTTON`||t.tagName===`A`||t.tagName===`INPUT`);if(!V.howto.hidden)e.code===`Escape`&&(e.preventDefault(),tl(V.howto,!1),V.btnDrop.focus({preventScroll:!0}));else if(J===`title`)e.code!==`Enter`&&e.code!==`Space`||n||(e.preventDefault(),ll()),e.code===`KeyH`&&!n&&(e.preventDefault(),tl(V.howto,!0,V.howto.querySelector(`.btn-primary`)??void 0));else if(J===`playing`)(e.code===`KeyP`||e.code===`Escape`)&&(e.preventDefault(),ul());else if(J===`paused`){let t=e.code===`Enter`&&!n;(e.code===`KeyP`||e.code===`Escape`||t)&&(e.preventDefault(),dl())}else J===`intermission`?(e.code!==`Enter`&&e.code!==`Space`||n)&&e.code!==`KeyP`&&e.code!==`Escape`||(e.preventDefault(),iu()):J===`ended`&&(e.code===`Enter`&&!n&&(e.preventDefault(),au()),e.code===`Escape`&&(e.preventDefault(),eu()))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&J===`playing`&&!tc&&ul()}),window.addEventListener(`resize`,()=>{us=!0}),window.addEventListener(`orientationchange`,()=>{us=!0}),lo.addEventListener(`pointerdown`,()=>{J===`playing`&&lo.focus({preventScroll:!0})}),V.bootFill.style.width=`38%`,H.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1),H.post.resize(H.width,H.height),window.setTimeout(()=>{V.bootFill.style.width=`72%`},50);try{await Promise.race([Promise.all([document.fonts.load(`italic 700 96px "Bodoni Moda"`),document.fonts.load(`600 12px "Manrope"`),document.fonts.load(`800 12px "Manrope"`)]),new Promise(e=>window.setTimeout(e,1600))])}catch{}if(V.bootFill.style.width=`100%`,V.bootNote.textContent=`Dropping in`,window.__tidefall={ride:U,camera:W,renderer:H,fx:G,input:K,audio:q,startRun:ll,pauseGame:ul,resumeGame:dl,goTitle:eu,endWave:ru,advanceWave:iu,get run(){return Z},get wave(){return Q},get state(){return J},setMuted:e=>{os=e,rl(),q.setMuted(e),e||q.unlock()}},e){du(),function(e){tc=!0,e.hud,B.classList.add(`is-shot`),e.hud&&B.classList.add(`with-hud`),e.ui&&B.classList.add(`with-ui`),V.boot.classList.add(`is-done`),V.btnSound.style.display=e.hud||e.ui?``:`none`,V.btnPause.hidden=!0,Q=si(1),ci(Q),U.reset(!1),U.isAttract=!1,U.d=e.targetD,U.p=e.targetP,U.vx=dt(0)+1,U.vp=0,U.startX=U.xb+U.d,G.clear(),G.resetRng();let t=e.name===`wipeout`,n=Math.round(e.t*120);for(let r=0;r<n;r++){let n=U.autoInput(e.targetD,e.targetP);if(t&&(n.pace=-1,n.carve=j((e.targetP-U.p)*3,-1,1)),U.events.length=0,U.update(1/120,n),t&&U.mode===`wipe`&&(U.wipeTimer=Math.max(U.wipeTimer,.85)),U.events.length=0,su(1/120,n.carve),G.update(1/120),!t&&(U.mode===`wipe`||U.finished))break}Y=4.2+e.t;let r=e.camOverride??e.camera,i=H.width/Math.max(1,H.height);for(let e=0;e<90;e++)W.update(1/60,U,r,Y-(90-e)/60,i,!1,!1);W.update(1/60,U,r,Y,i,!1,!0),ts=.98,e.hud&&function(){let e=J;J=`playing`,B.dataset.state=`playing`,B.classList.add(`is-shot`,`with-hud`),uu(),J=e}()}(e),H.render(U,W,G,Y,{flash:0,exposure:ts,reducedMotion:!0,look:Q.look}),requestAnimationFrame(()=>{H.render(U,W,G,Y,{flash:0,exposure:ts,reducedMotion:!0,look:Q.look}),window.__ready=!0,requestAnimationFrame(ed)});return}du();let t=H.width/Math.max(1,H.height);for(let e=0;e<300;e++)lu(oo);W.update(1/60,U,`title`,Y+4.2,t,ss,!0),Y=4.2,H.render(U,W,G,Y,{flash:0,exposure:.98,reducedMotion:ss,look:Q.look}),el(`title`),uo=performance.now(),V.btnPause.hidden=!0,uu(),requestAnimationFrame(ed),window.setTimeout(()=>{V.boot.classList.add(`is-done`)},180),window.setTimeout(()=>{window.__ready=!0},320)})();