(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var oi=typeof Float32Array<`u`?Float32Array:Array;function ta(){var e=new oi(9);return oi!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[5]=0,e[6]=0,e[7]=0),e[0]=1,e[4]=1,e[8]=1,e}function ls(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(c*E-o*k-l*T)*A,e[2]=(o*O-s*E+l*w)*A,e[3]=(i*O-r*k-a*D)*A,e[4]=(n*k-i*E+a*T)*A,e[5]=(r*E-n*O-a*w)*A,e[6]=(h*C-g*S+_*x)*A,e[7]=(g*b-m*C-_*y)*A,e[8]=(m*S-h*b+_*v)*A,e):null}function r(){var e=new oi(16);return oi!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function i(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){var g=new oi(16);return g[0]=e,g[1]=t,g[2]=n,g[3]=r,g[4]=i,g[5]=a,g[6]=o,g[7]=s,g[8]=c,g[9]=l,g[10]=u,g[11]=d,g[12]=f,g[13]=p,g[14]=m,g[15]=h,g}function a(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function o(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}function s(e,t,n){var r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function c(e,t,n){var r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function l(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}function u(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}var d=function(e,t,n,r,i){var a=1/Math.tan(t/2);if(e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0){var o=1/(r-i);e[10]=(i+r)*o,e[14]=2*i*r*o}else e[10]=-1,e[14]=-2*r;return e};function f(){var e=new oi(3);return oi!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function p(e,t,n){var r=new oi(3);return r[0]=e,r[1]=t,r[2]=n,r}function m(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function h(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e}function g(e,t,n,r){var i=t[0],a=t[1],o=t[2];return e[0]=i+r*(n[0]-i),e[1]=a+r*(n[1]-a),e[2]=o+r*(n[2]-o),e}(function(){var e=f();return function(t,n,r,i,a,o){var s,c;for(n||=3,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2];return t}})(),function(){var e=function(){var e=new oi(4);return oi!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0,e[3]=0),e}();return function(t,n,r,i,a,o){var s,c;for(n||=4,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],e[3]=t[s+3],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2],t[s+3]=e[3];return t}}();function _(e,t,n,r){let i=e.createShader(t);if(!i)throw Error(`Could not create shader ${r}`);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)||`unknown error`;throw e.deleteShader(i),Error(`Shader compile failed [${r}]: ${t}`)}return i}var v=class{gl;label;program;locs=new Map;constructor(e,t,n,r){this.gl=e,this.label=r,this.program=function(e,t,n,r){let i=_(e,e.VERTEX_SHADER,t,`${r}.vert`),a=_(e,e.FRAGMENT_SHADER,n,`${r}.frag`),o=e.createProgram();if(!o)throw Error(`Could not create program`);if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.deleteShader(i),e.deleteShader(a),!e.getProgramParameter(o,e.LINK_STATUS)){let t=e.getProgramInfoLog(o)||`unknown error`;throw e.deleteProgram(o),Error(`Program link failed [${r}]: ${t}`)}return o}(e,t,n,r)}use(){return this.gl.useProgram(this.program),this}loc(e){return this.locs.has(e)||this.locs.set(e,this.gl.getUniformLocation(this.program,e)),this.locs.get(e)??null}f(e,t){return this.gl.uniform1f(this.loc(e),t),this}i(e,t){return this.gl.uniform1i(this.loc(e),t),this}v2(e,t,n){return this.gl.uniform2f(this.loc(e),t,n),this}v3(e,t,n,r){return this.gl.uniform3f(this.loc(e),t,n,r),this}v3a(e,t){return this.gl.uniform3f(this.loc(e),t[0],t[1],t[2]),this}m3(e,t){return this.gl.uniformMatrix3fv(this.loc(e),!1,t),this}m4(e,t){return this.gl.uniformMatrix4fv(this.loc(e),!1,t),this}tex(e,t,n,r){return this.gl.activeTexture(this.gl.TEXTURE0+t),this.gl.bindTexture(n,r),this.gl.uniform1i(this.loc(e),t),this}dispose(){this.gl.deleteProgram(this.program)}};function y(e,t,n,r,i,a,o=e.LINEAR){let s=e.createTexture();if(!s)throw Error(`Could not create texture`);e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,r,t,n,0,i,a,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let c=e.createFramebuffer();if(!c)throw Error(`Could not create framebuffer`);e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER);if(l!==e.FRAMEBUFFER_COMPLETE)throw Error(`Framebuffer incomplete: 0x${l.toString(16)}`);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),{fbo:c,tex:s,w:t,h:n}}function b(e,t){t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.tex))}function x(e){let t=parseInt(e.replace(`#`,``),16),n=(t>>16&255)/255,r=(t>>8&255)/255,i=(t&255)/255,a=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[a(n),a(r),a(i)]}function S(e,t,n,r,i,a=1,o=1,s=1){return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=r[0]*o,e[5]=r[1]*o,e[6]=r[2]*o,e[7]=0,e[8]=i[0]*s,e[9]=i[1]*s,e[10]=i[2]*s,e[11]=0,e[12]=t[0],e[13]=t[1],e[14]=t[2],e[15]=1,e}function C(e,t,n,r,i,a,o){let s=n[0],c=n[1],l=n[2],u=Math.hypot(s,c,l)||1;s/=u,c/=u,l/=u;let d=r[0]-s*(s*r[0]+c*r[1]+l*r[2]),f=r[1]-c*(s*r[0]+c*r[1]+l*r[2]),p=r[2]-l*(s*r[0]+c*r[1]+l*r[2]),m=Math.hypot(d,f,p);return m<1e-5&&(f=d=0,m=p=1),d/=m,f/=m,p/=m,S(e,t,[c*p-l*f,l*d-s*p,s*f-c*d],[s,c,l],[d,f,p],i,a,o)}var w=`#version 300 es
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
`,A=class{gl;hdr;bright;blur;rays;composite;halfA=null;halfB=null;quarterA=null;quarterB=null;rayTarget=null;emptyVAO;w=0;h=0;internalFormat;type;constructor(e,t){this.gl=e,this.hdr=t,this.internalFormat=t?e.RGBA16F:e.RGBA8,this.type=t?e.HALF_FLOAT:e.UNSIGNED_BYTE,this.bright=new v(e,w,k+T,`post-bright`),this.blur=new v(e,w,k+E,`post-blur`),this.rays=new v(e,w,k+D,`post-rays`),this.composite=new v(e,w,k+O,`post-composite`);let n=e.createVertexArray();if(!n)throw Error(`Could not create empty VAO`);this.emptyVAO=n}resize(e,t){if(e===this.w&&t===this.h&&this.halfA)return;this.w=e,this.h=t;let n=this.gl;b(n,this.halfA),b(n,this.halfB),b(n,this.quarterA),b(n,this.quarterB),b(n,this.rayTarget);let r=Math.max(1,Math.floor(e/2)),i=Math.max(1,Math.floor(t/2)),a=Math.max(1,Math.floor(e/4)),o=Math.max(1,Math.floor(t/4));this.halfA=y(n,r,i,this.internalFormat,n.RGBA,this.type),this.halfB=y(n,r,i,this.internalFormat,n.RGBA,this.type),this.quarterA=y(n,a,o,this.internalFormat,n.RGBA,this.type),this.quarterB=y(n,a,o,this.internalFormat,n.RGBA,this.type),this.rayTarget=y(n,a,o,this.internalFormat,n.RGBA,this.type),n.bindFramebuffer(n.FRAMEBUFFER,null)}drawInto(e,t){let n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,e.fbo),n.viewport(0,0,e.w,e.h),n.bindVertexArray(this.emptyVAO),n.drawArrays(n.TRIANGLES,0,3)}render(e,t){let n=this.gl;this.halfA&&this.halfB&&this.quarterA&&this.quarterB&&this.rayTarget&&(n.disable(n.DEPTH_TEST),n.disable(n.BLEND),n.depthMask(!1),this.bright.use().tex(`uTex`,0,n.TEXTURE_2D,e).v2(`uTexel`,1/this.w,1/this.h).f(`uThreshold`,1.18).f(`uKnee`,.5),this.drawInto(this.halfA,this.bright),this.blur.use().tex(`uTex`,0,n.TEXTURE_2D,this.halfA.tex).v2(`uDir`,1/this.halfA.w,0),this.drawInto(this.halfB,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.halfB.tex).v2(`uDir`,0,1/this.halfA.h),this.drawInto(this.halfA,this.blur),this.blur.use().tex(`uTex`,0,n.TEXTURE_2D,this.halfA.tex).v2(`uDir`,.9/this.halfA.w,0),this.drawInto(this.quarterA,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.quarterA.tex).v2(`uDir`,0,.9/this.quarterA.h),this.drawInto(this.quarterB,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.quarterB.tex).v2(`uDir`,1/this.quarterA.w,0),this.drawInto(this.quarterA,this.blur),this.rays.use().tex(`uTex`,0,n.TEXTURE_2D,this.quarterA.tex).v2(`uSunUV`,t.sunUV[0],t.sunUV[1]).f(`uStrength`,t.rayStrength),this.drawInto(this.rayTarget,this.rays),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,this.w,this.h),this.composite.use().tex(`uScene`,0,n.TEXTURE_2D,e).tex(`uBloomA`,1,n.TEXTURE_2D,this.halfA.tex).tex(`uBloomB`,2,n.TEXTURE_2D,this.quarterA.tex).tex(`uRays`,3,n.TEXTURE_2D,this.rayTarget.tex).v2(`uRes`,this.w,this.h).f(`uTime`,t.time).f(`uExposure`,t.exposure).f(`uBarrel`,t.barrel).f(`uSpeedBlur`,t.speedBlur).f(`uDanger`,t.danger).f(`uWipe`,t.wipe).f(`uFlash`,t.flash).f(`uAspect`,this.w/Math.max(1,this.h)).v3a(`uGrade`,t.grade).v3a(`uSunColor`,t.sunColor),n.bindVertexArray(this.emptyVAO),n.drawArrays(n.TRIANGLES,0,3),n.bindVertexArray(null),n.depthMask(!0))}dispose(){let e=this.gl;b(e,this.halfA),b(e,this.halfB),b(e,this.quarterA),b(e,this.quarterB),b(e,this.rayTarget),this.halfA=this.halfB=this.quarterA=this.quarterB=this.rayTarget=null,this.bright.dispose(),this.blur.dispose(),this.rays.dispose(),this.composite.dispose(),e.deleteVertexArray(this.emptyVAO)}},j=`precision highp float;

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
`,ee=`uniform mat4 uInvViewProj;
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
`,te=`#version 300 es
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
`,ne=`uniform vec3 uCamPos;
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
`,re=`#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec3 aInfo;

uniform mat4 uViewProj;
uniform float uWaveZ;

out vec3 vWorld;
out vec3 vNormal;
out vec3 vInfo;
flat out float vZone;

void main() {
  vec3 wp = aPos + vec3(0.0, 0.0, uWaveZ);
  vWorld = wp;
  vNormal = aNormal;
  vInfo = aInfo;
  // Zone must not blend across the crest: face and lip are different materials.
  vZone = aInfo.z;
  gl_Position = uViewProj * vec4(wp, 1.0);
}
`,ie=`uniform vec3 uCamPos;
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
`,ae=`#version 300 es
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
`,oe=`uniform vec3 uCamPos;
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
`,M=`#version 300 es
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
`,se=`uniform vec3 uCamPos;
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
`,ce=`#version 300 es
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
`,le=`uniform float uSoft;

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
`,ue=`#version 300 es
layout(location = 0) in vec2 aQuad;

uniform mat4 uViewProj;
uniform mat4 uModel;

out vec2 vQ;

void main() {
  vQ = aQuad;
  vec3 world = (uModel * vec4(aQuad.x, 0.0, aQuad.y, 1.0)).xyz;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,de=`precision highp float;

in vec2 vQ;
out vec4 outColor;

void main() {
  float r = length(vQ);
  float a = 1.0 - smoothstep(0.28, 1.0, r);
  a = a * (0.35 + 0.65 * a);
  outColor = vec4(0.004, 0.022, 0.036, a * 0.52);
}
`,N=(e,t,n)=>e<t?t:e>n?n:e,P=(e,t,n)=>e+(t-e)*n;function F(e,t,n){if(e===t)return n<e?0:1;let r=N((n-e)/(t-e),0,1);return r*r*(3-2*r)}function I(e,t,n,r){return P(e,t,1-Math.exp(-n*r))}function et(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function tt(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function nt(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=tt(n,r),l=tt(n+1,r),u=tt(n,r+1),d=tt(n+1,r+1);return P(P(c,l,o),P(u,d,o),s)}function rt(e,t,n=4){let r=0,i=.5,a=0,o=e,s=t;for(let e=0;e<n;e++){r+=i*nt(o,s),a+=i;let e=(.8*o-.6*s)*2.03+17.1,t=(.6*o+.8*s)*2.03+9.2;o=e,s=t,i*=.5}return r/a}function it(e,t,n=4){let r=0,i=.5,a=0,o=e,s=t;for(let e=0;e<n;e++){let e=1-Math.abs(nt(o,s)*2-1);r+=i*e*e,a+=i;let t=(.8*o-.6*s)*2.03+11.7,n=(.6*o+.8*s)*2.03+5.3;o=t,s=n,i*=.5}return r/a}function L(e){return x(e)}var at=class{positions=[];normals=[];colors=[];indices=[];vertex(e,t,n){let r=this.positions.length/3;return this.positions.push(e[0],e[1],e[2]),this.normals.push(t[0],t[1],t[2]),this.colors.push(n[0],n[1],n[2]),r}tri(e,t,n,r,i){let a=i??ot(e,t,n),o=this.vertex(e,a,r),s=this.vertex(t,a,r),c=this.vertex(n,a,r);this.indices.push(o,s,c)}quad(e,t,n,r,i,a){let o=a??ot(e,t,n),s=this.vertex(e,o,i),c=this.vertex(t,o,i),l=this.vertex(n,o,i),u=this.vertex(r,o,i);this.indices.push(s,c,l,s,l,u)}build(){return{positions:new Float32Array(this.positions),normals:new Float32Array(this.normals),colors:new Float32Array(this.colors),indices:new Uint32Array(this.indices),indexCount:this.indices.length}}};function ot(e,t,n){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],c=n[2]-e[2],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=Math.hypot(l,u,d)||1;return l/=f,u/=f,d/=f,[l,u,d]}function st(e=16,t=10){let n=[],r=[],i=[],a=[],o=e+1;for(let a=0;a<=t;a++){let o=a/t*Math.PI,s=Math.cos(o),c=Math.sin(o);for(let t=0;t<=e;t++){let a=t/e*Math.PI*2,o=Math.cos(a)*c,l=Math.sin(a)*c;n.push(o,s,l),r.push(o,s,l),i.push(1,1,1)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*o+t,r=e+1,i=e+o,s=i+1;a.push(e,r,i,r,s,i)}return{positions:new Float32Array(n),normals:new Float32Array(r),colors:new Float32Array(i),indices:new Uint32Array(a),indexCount:a.length}}function ct(e=72){let t=e+1,n=new Float32Array(t*t*2);for(let r=0;r<=e;r++)for(let i=0;i<=e;i++){let a=(r*t+i)*2;n[a]=i/e*2-1,n[a+1]=r/e*2-1}let r=new Uint16Array(e*e*6),i=0;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let e=n*t+a,o=e+1,s=e+t,c=s+1;r[i++]=e,r[i++]=s,r[i++]=o,r[i++]=o,r[i++]=s,r[i++]=c}return{grid:n,indices:r}}var R={H0:21,ZC:24,FACE_P:1.85,V_FACE_END:.64,O_MAX:18.5,D_MAX:11.2,D_START:13,P_START:.54,D_WIPE:2.6,D_END:176,PEEL_BASE:8.2,PEEL_GAIN:3.6,XB0:60,D_AHEAD:8.5,CURL:1};function lt(e){return R.PEEL_BASE+R.PEEL_GAIN*(1-Math.exp(-Math.max(e,0)/55))}function ut(e){let t=Math.max(e,0);return R.XB0+R.PEEL_BASE*t+R.PEEL_GAIN*(t-55*(1-Math.exp(-t/55)))}function dt(e){return R.H0*function(e){let t=F(-30,-3,e),n=.8+.2*F(95,28,e),r=1-.985*F(142,222,e),i=1+.03*Math.sin(e*.12+.6)+.016*Math.sin(e*.29+2);return t*n*r*i}(e)}function en(e,t){let n=N(t,0,1);return dt(e)*n**+R.FACE_P+.08*(1-n)}function tn(e,t,n){let r=N(n,0,1);return[e+t,en(t,r),-R.ZC*r]}function nn(e,t){let n=N(t,.001,.999);en(e,n);let r=(en(e+.35,n)-en(e-.35,n))/.7,i=(en(e,Math.min(1,n+.004))-en(e,Math.max(0,n-.004)))/.008,a=-r*R.ZC,o=R.ZC,s=Math.hypot(a,o,i)||1;return[a/s,o/s,i/s]}function rn(e,t){if(e<0)return 1;let n=.16+.84*F(38,6.5,e),r=1+.055*Math.sin(e*.19-t*.85+1.2)*F(5,28,e);return n*=r,N(n,.12,1.06)}function an(e,t,n){let r=dt(e);if(t<=R.V_FACE_END){let e=t/R.V_FACE_END;if(e<0){let t=N(e,-.12,0);return{y:.08+2.45*t,z:-R.ZC*t}}let n=N(e,0,1);return{y:r*n**+R.FACE_P+.08*(1-n),z:-R.ZC*n}}let i=N((t-R.V_FACE_END)/(1-R.V_FACE_END),0,1),a=rn(e,n),o=N(r/Math.max(1,R.H0),.35,1.06),s=1+.06*Math.sin(e*.27+1.2)+.035*Math.sin(e*.61-n*.6),c=R.O_MAX*a*o*s,l=R.D_MAX*a*o*(1+.055*Math.sin(e*.23+n*.7+2)),u=-R.ZC,d=-R.ZC,f=r*R.FACE_P,p=Math.hypot(d,f)||1;d/=p,f/=p;let m=u+d*2.6,h=r+f*2.6,g=u+.62*c,_=r*1.014+.12*l,v=u+c,y=r+.25-l,b=1-i,x=b*b*b,S=3*b*b*i,C=3*b*i*i,w=i*i*i;return{z:x*u+S*m+C*g+w*v,y:x*r+S*h+C*_+w*y}}var on=-30,sn=320,cn=48,ln=34,un=82;function dn(e,t){let n=26643,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint16Array(sn*un*6);for(let n=0;n<321;n++){let i=on+258*(n/sn)**1.06;for(let o=0;o<83;o++){let s=n*83+o,c,l,u;if(o<=cn){let e=-.12+o/cn*1.12;c=e*R.V_FACE_END,l=0,u=Math.max(0,e)}else{let e=(o-cn)/ln;c=R.V_FACE_END+e*(1-R.V_FACE_END),l=1,u=e}let d=an(i,c,t);r[s*3]=e+i,r[s*3+1]=d.y,r[s*3+2]=d.z,a[s*3]=i,a[s*3+1]=u,a[s*3+2]=l}}for(let e=0;e<321;e++){let t=Math.max(0,e-1),n=Math.min(320,e+1);for(let a=0;a<83;a++){let o=Math.max(0,a-1),s=Math.min(82,a+1),c=e*83+a,l=t*83+a,u=n*83+a,d=e*83+o,f=e*83+s,p=r[u*3]-r[l*3],m=r[u*3+1]-r[l*3+1],h=r[u*3+2]-r[l*3+2],g=r[f*3]-r[d*3],_=r[f*3+1]-r[d*3+1],v=r[f*3+2]-r[d*3+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.hypot(y,b,x)||1;i[c*3]=y/S,i[c*3+1]=b/S,i[c*3+2]=x/S}}let s=0;for(let e=0;e<sn;e++)for(let t=0;t<un;t++){let n=e*83+t,r=(e+1)*83+t,i=e*83+t+1,a=(e+1)*83+t+1;o[s++]=n,o[s++]=r,o[s++]=i,o[s++]=r,o[s++]=a,o[s++]=i}return{positions:r,normals:i,infos:a,indices:o,vertexCount:n,indexCount:s}}var er=-90,tr=96,nr=26;function rr(e,t,n,r){let i=N(n,0,1),a=3.8-26*i,o=Math.max(0,Math.sin(i*Math.PI))**.58,s=F(er,-48,t),c=1-F(-9.5,-3.6,t),l=.12+.88*F(-62,-35,t),u=s*c*l,d=rt(t*.19+3.1+r*.42,i*3.3-r*.12+1.7,3),f=nt(t*.58-r*.55,i*8.5+r*.22+4),p=nt(t*1.4+r*.6+11,i*17-r*.35),m=(d-.42)*5.6+(f-.48)*2.4+(p-.5)*.9,h=.25+o*12.6+m*(.28+.72*o);return h=Math.max(.1,h)*u+.04,h+=u*o*1.1,h+=u*o*(1-F(-8.5,-4.6,t))*10,[e+t,h,a+(f-.5)*1.2*o]}function ir(e,t){let n=2619,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint16Array(14976),s=e=>er+86.4*e/tr;for(let n=0;n<97;n++){let o=s(n);for(let c=0;c<27;c++){let l=c/nr,u=n*27+c,d=rr(e,o,l,t);r[u*3]=d[0],r[u*3+1]=d[1],r[u*3+2]=d[2],a[u*3]=o,a[u*3+1]=l,a[u*3+2]=2;let f=Math.max(0,n-1),p=Math.min(96,n+1),m=Math.max(0,c-1),h=Math.min(26,c+1),g=rr(e,s(f),l,t),_=rr(e,s(p),l,t),v=rr(e,o,m/nr,t),y=rr(e,o,h/nr,t),b=_[0]-g[0],x=_[1]-g[1],S=_[2]-g[2],C=y[0]-v[0],w=y[1]-v[1],T=y[2]-v[2],E=x*T-S*w,D=S*C-b*T,O=b*w-x*C,k=Math.hypot(E,D,O)||1;i[u*3]=E/k,i[u*3+1]=D/k,i[u*3+2]=O/k}}let c=0;for(let e=0;e<tr;e++)for(let t=0;t<nr;t++){let n=e*27+t,r=(e+1)*27+t,i=e*27+t+1,a=(e+1)*27+t+1;o[c++]=n,o[c++]=r,o[c++]=i,o[c++]=r,o[c++]=a,o[c++]=i}return{positions:r,normals:i,infos:a,indices:o,vertexCount:n,indexCount:c}}var ar=1.35,or=.9,sr=.03,cr=.52,lr=1.1,ur=.045;function dr(e){return-.105*F(.55,.72,e)}var ei=class{mode=`ride`;time=0;xb=ut(0);waveStartX=R.XB0;section=185;startX=0;d=R.D_START;p=R.P_START;vx=12;vp=0;airY=0;vy=0;spin=0;spinVel=0;airTime=0;barrel=0;inBarrel=!1;wipeTimer=0;lipTimer=0;wipeCause=null;wipeSpin=0;finished=!1;cleanExit=!1;takeoff=0;takeoffFrom=0;kickout=0;score=0;combo=1;bestCombo=1;comboTimer=4;topSpeed=0;barrelTime=0;currentBarrel=0;longestBarrel=0;currentAir=0;bestAir=0;distance=0;events=[];isAttract=!1;constructor(){this.reset(!0)}reset(e=!1){this.isAttract=e,this.mode=`ride`,this.time=0,this.waveStartX=R.XB0,this.section=185,this.xb=ut(0),this.d=e?R.D_AHEAD:R.D_START,this.p=e?.6:R.P_START,this.vx=lt(0),this.vp=0,this.airY=0,this.vy=0,this.spin=0,this.spinVel=0,this.airTime=0,this.barrel=0,this.inBarrel=!1,this.wipeTimer=0,this.lipTimer=0,this.wipeCause=null,this.wipeSpin=0,this.finished=!1,this.cleanExit=!1,this.score=0,this.combo=1,this.bestCombo=1,this.comboTimer=4,this.topSpeed=0,this.barrelTime=0,this.currentBarrel=0,this.longestBarrel=0,this.currentAir=0,this.bestAir=0,this.distance=0,this.events.length=0,this.startX=this.xb+this.d,this.takeoff=0,this.takeoffFrom=0,this.kickout=0}startWave(e,t){this.reset(!1),this.waveStartX=e,this.section=t,this.xb=e,this.startX=e+this.d}catchWave(e,t,n,r){this.reset(!1),this.waveStartX=e,this.section=t,this.xb=e,this.d=n,this.p=sr,this.vx=N(r,lt(0)*.85,28.5),this.vp=0,this.startX=e+n,this.takeoff=or,this.takeoffFrom=sr}get progress(){return Math.max(0,this.xb+this.d-this.waveStartX)}syncBreak(){this.xb=this.waveStartX+(ut(this.time)-R.XB0)}autoInput(e,t){let n=N((lt(this.time)+N((e-this.d)*.62,-5.5,5.5)-this.vx)*.9,-1,1);return{carve:N((t-this.p)*5.8-this.vp*.5-dr(this.p)/.42,-1,1),pace:n,jump:!1}}startWipe(e){if(this.mode===`wipe`||this.mode===`done`)return;this.mode=`wipe`,this.wipeCause=e,this.wipeTimer=ar,this.inAir=!1,this.airY=0,this.inBarrel=!1,this.barrel=0,this.vy=0;let t=this.time*3.7+this.d;this.wipeSpin=(Math.sin(t*5.1)>=0?1:-1)*(1.7+1.2*Math.abs(Math.sin(t*2.3))),this.events.push({type:`wipe`,value:+(e===`foam`)})}finishClean(){this.mode!==`done`&&this.mode!==`wipe`&&(this.mode=`done`,this.cleanExit=!0,this.finished=!0,this.inAir=!1,this.airY=0,this.inBarrel=!1,this.barrel=0,this.events.push({type:`exit`}))}get inAir(){return this.mode===`air`}set inAir(e){e?this.mode=`air`:this.mode===`air`&&(this.mode=`ride`)}update(e,t){if(this.mode===`wipe`){this.wipeTimer-=e,this.time+=e*.45,this.syncBreak(),this.d=Math.max(.8,this.d-e*2.2),this.p=I(this.p,ur*.6,2.6,e),this.spin+=this.wipeSpin*e,this.vx=I(this.vx,4,1.6,e),this.wipeTimer<=0&&!this.finished&&(this.finished=!0);return}if(this.mode===`done`)return;this.time+=e;let n=lt(this.time);this.syncBreak();let r=N(t.carve,-1,1),i=N(t.pace,-1,1);if(this.mode===`air`){if(this.airTime+=e,this.currentAir+=e,this.vy-=17.2*e,this.airY+=this.vy*e,this.vx+=((14.8-this.vx)*.16-r*.9)*e,this.vx=N(this.vx,7,30),this.vp=I(this.vp,r*.25,5,e),this.p=N(this.p+this.vp*e,.045,.955),this.spinVel=I(this.spinVel,r*5.95,5.2,e),this.spin+=this.spinVel*e,this.d+=(this.vx-n)*e,this.barrel=0,this.inBarrel=!1,this.distance=Math.max(this.distance,this.progress),this.topSpeed=Math.max(this.topSpeed,this.vx*3.6),this.airY<=0&&this.vy<0){this.airY=0,this.vy=0;let e=Math.atan2(Math.sin(this.spin),Math.cos(this.spin));if(!(Math.abs(e)<.82)){this.mode=`ride`,this.startWipe(`landing`);return}let t=this.currentAir,n=Math.abs(this.spin)>4.2?130:0;this.bestAir=Math.max(this.bestAir,t);let r=(72+t*96+n)*this.combo;if(this.score+=r,this.combo=Math.min(9.9,this.combo+.5+t*.72),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboTimer=0,this.spin=0,this.spinVel=0,this.currentAir=0,this.airTime=0,this.mode=`ride`,this.events.push({type:`land`,value:t+(n>0?100:0)}),this.d<R.D_WIPE){this.startWipe(`foam`);return}}this.d<R.D_WIPE-.5&&this.startWipe(`foam`);return}if(this.kickout>0&&(r=-1,i=-.55),t.jump&&this.kickout<=0&&this.d>R.D_WIPE+1.4){this.mode=`air`,this.vy=8.9+Math.max(0,this.vx-14)*.05,this.airY=.02,this.airTime=0,this.currentAir=0,this.spin=0,this.spinVel=r*.9,this.barrel=0,this.inBarrel=!1,this.lipTimer=0,this.events.push({type:`jump`});return}let a=(n-.75-this.vx)*2.6,o=i>0?i*11.5:i*11,s=-r*4.2;this.vx+=(a+o+s)*e,this.vx=N(this.vx,7.2,28.5);let c=0;if(this.takeoff>0){this.takeoff=Math.max(0,this.takeoff-e);let t=1-this.takeoff/or;c=(cr-this.takeoffFrom)*2*(1-t)/or}let l=this.kickout>0?-.55:0;if(this.vp=I(this.vp,r*.42+dr(this.p)+c+l,9.5,e),this.p+=this.vp*e,this.p<.03?(this.p=.03,this.vp=Math.max(0,this.vp)):this.p>.965&&(this.p=.965,this.vp=Math.min(0,this.vp)),this.p>.955?this.lipTimer+=e:this.lipTimer=0,this.lipTimer>.45){this.startWipe(`lip`);return}if(this.d+=(this.vx-n)*e,this.distance=Math.max(this.distance,this.progress),this.topSpeed=Math.max(this.topSpeed,this.vx*3.6),this.d<R.D_WIPE&&this.kickout<=0){this.startWipe(`foam`);return}if(this.kickout>0){if(this.kickout=Math.max(0,this.kickout-e),this.p<=ur||this.kickout<=0){this.finishClean();return}}else this.progress>=this.section&&(this.kickout=lr);let u=this.barrel;this.barrel=function(e,t){return N(F(20.5,11.5,e)*F(1.5,3.4,e)*(F(.57,.69,t)*(1-F(.9,.985,t))),0,1)}(this.d,this.p);let d=this.barrel>.24;if(d?(this.currentBarrel+=e,this.barrelTime+=e,this.longestBarrel=Math.max(this.longestBarrel,this.currentBarrel),this.combo=Math.min(9.9,this.combo+e*(.16+.24*this.barrel)),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboTimer=0,!this.inBarrel&&u<.24&&this.events.push({type:`barrel-enter`})):(this.currentBarrel=0,this.inBarrel&&this.barrel<.14&&this.events.push({type:`barrel-exit`})),this.inBarrel=d,this.comboTimer+=e,this.comboTimer>4.2&&!d&&(this.combo=Math.max(1,this.combo-e*.3)),!this.isAttract){let t=this.barrel*118*N(1-this.currentBarrel/16,.2,1),n=11+this.vx*1.08+t;this.score+=n*this.combo*e}}getResult(){return{score:Math.round(this.score),distance:Math.round(this.distance),topSpeed:Math.round(this.topSpeed),longestBarrel:this.longestBarrel,bestAir:this.bestAir,bestCombo:this.bestCombo,cleanExit:this.cleanExit,wipeCause:this.wipeCause,wipe:this.mode===`wipe`||!!this.wipeCause&&!this.cleanExit}}get worldX(){return this.xb+this.d}},z={wetsuit:x(`#132a37`),wetsuitLight:x(`#21475a`),jersey:x(`#ff6a35`),jerseyDark:x(`#dd4722`),skin:x(`#d69c70`),hair:x(`#2a1d15`),glove:x(`#0c181f`),stripe:x(`#7fe3d4`)},B=[.55,42,.65],ti=[.18,18,.45],ni=[.1,12,.6],ri=[.2,16,.45],V=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ii=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],H=(e,t,n)=>[P(e[0],t[0],n),P(e[1],t[1],n),P(e[2],t[2],n)],ai=e=>Math.hypot(e[0],e[1],e[2]);function U(e,t,n,r,i,a){let o=H(t,n,.5),s=ii(n,t);return C(e,o,s,a,r,Math.max(.001,ai(s))*.5+r*.55,r*i)}function W(e,t,n){return{model:e,tint:t,mat:n}}function e(e,t){let n=Math.cos(e);return[n*Math.cos(t),Math.sin(e),n*Math.sin(t)]}var si={golden:{sunDir:e(.17,.07),sunColor:[1,.7,.41],zenith:[.006,.045,.2],midCool:[.035,.17,.5],midWarm:[.22,.34,.6],horizonCool:[.22,.4,.66],horizonWarm:[1.05,.5,.17],grade:[1.03,1,.96]},azure:{sunDir:e(.44,.12),sunColor:[1,.92,.8],zenith:[.012,.085,.36],midCool:[.05,.27,.74],midWarm:[.16,.44,.8],horizonCool:[.44,.66,.86],horizonWarm:[.95,.78,.56],grade:[.97,1,1.05]},ember:{sunDir:e(.1,.05),sunColor:[1,.46,.22],zenith:[.01,.018,.095],midCool:[.045,.055,.22],midWarm:[.3,.14,.22],horizonCool:[.16,.13,.3],horizonWarm:[.88,.32,.12],grade:[1.04,.97,.94]},jade:{sunDir:e(.3,.16),sunColor:[1,.86,.62],zenith:[.008,.07,.26],midCool:[.04,.26,.56],midWarm:[.24,.46,.6],horizonCool:[.42,.66,.74],horizonWarm:[.98,.72,.46],grade:[.97,1.02,1]},titan:{sunDir:e(.1,.035),sunColor:[1,.5,.32],zenith:[.012,.014,.07],midCool:[.042,.04,.19],midWarm:[.27,.12,.24],horizonCool:[.15,.11,.29],horizonWarm:[.86,.31,.19],grade:[1.04,.98,1]}};function ci(e){return{sunDir:[e.sunDir[0],e.sunDir[1],e.sunDir[2]],sunColor:[e.sunColor[0],e.sunColor[1],e.sunColor[2]],zenith:[e.zenith[0],e.zenith[1],e.zenith[2]],midCool:[e.midCool[0],e.midCool[1],e.midCool[2]],midWarm:[e.midWarm[0],e.midWarm[1],e.midWarm[2]],horizonCool:[e.horizonCool[0],e.horizonCool[1],e.horizonCool[2]],horizonWarm:[e.horizonWarm[0],e.horizonWarm[1],e.horizonWarm[2]],grade:[e.grade[0],e.grade[1],e.grade[2]]}}function li(e,t,n){let r=Math.max(0,Math.min(1,n)),i=(e,t)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r],a=i(e.sunDir,t.sunDir),o=Math.hypot(a[0],a[1],a[2])||1;return a[0]/=o,a[1]/=o,a[2]/=o,{sunDir:a,sunColor:i(e.sunColor,t.sunColor),zenith:i(e.zenith,t.zenith),midCool:i(e.midCool,t.midCool),midWarm:i(e.midWarm,t.midWarm),horizonCool:i(e.horizonCool,t.horizonCool),horizonWarm:i(e.horizonWarm,t.horizonWarm),grade:i(e.grade,t.grade)}}function ui(e){{let t=e.height,n=e.curl,r=e.peelBase,i=e.peelGain;R.H0=t,R.CURL=n,R.O_MAX=18.5*n,R.D_MAX=11.2*n,R.PEEL_BASE=r,R.PEEL_GAIN=i}}var di=[{name:`Blackreach Head`,cx:430,cz:-400,rx:310,rz:195,peak:136,seed:3.1,peaks:[[-.38,-.05,.34,.58],[.08,.12,.3,.42],[.5,-.08,.26,.34]]},{name:`Cauldron Isle`,cx:1060,cz:-600,rx:300,rz:205,peak:176,seed:7.7,peaks:[[-.3,.05,.32,.5],[.35,-.05,.3,.35]]},{name:`Ember Isle`,cx:1690,cz:-370,rx:280,rz:180,peak:124,seed:12.4,peaks:[[-.3,0,.34,.5],[.22,-.12,.32,.45]]},{name:`Crown Head`,cx:2180,cz:-650,rx:430,rz:270,peak:218,seed:19.3,peaks:[[-.3,.02,.32,.46],[.25,-.05,.34,.4]]},{name:`Green Room Cay`,cx:690,cz:800,rx:340,rz:215,peak:140,seed:23.9,peaks:[[-.28,0,.32,.44],[.3,.08,.3,.38]]},{name:`Crown Cay`,cx:1430,cz:870,rx:370,rz:235,peak:156,seed:31.6,peaks:[[-.34,.04,.34,.5],[.24,-.06,.3,.36]]},{name:`Sunward Isle`,cx:2390,cz:270,rx:350,rz:245,peak:166,seed:37.2,peaks:[[-.3,.02,.32,.48],[.26,-.08,.3,.4]]},{name:`West Watch`,cx:-150,cz:-280,rx:300,rz:220,peak:126,seed:41.8,peaks:[[-.3,0,.34,.52],[.28,.06,.28,.36]]},{name:`Salt Cay`,cx:-230,cz:560,rx:270,rz:200,peak:112,seed:47.3,peaks:[[-.26,.02,.32,.46],[.3,-.04,.28,.34]]},{name:`Far Cauldron`,cx:820,cz:-1120,rx:420,rz:260,peak:205,seed:53.7,peaks:[[-.3,.02,.34,.46],[.28,-.04,.3,.38]]},{name:`Far Ember`,cx:2050,cz:-1160,rx:460,rz:280,peak:228,seed:59.2,peaks:[[-.3,0,.32,.44],[.3,.05,.32,.4]]}];function ea(e,t,n){let r=Math.hypot(t,n),i=Math.atan2(n,t),a=.86+(rt(Math.cos(i)*1.9+e.seed,Math.sin(i)*1.9+e.seed*1.37,3)-.5)*.3,o=(rt(t*2.4+e.seed*2,n*2.4+e.seed*.8,3)-.5)*.2,s=1-F(a*.58,+a,r+o);if(s<=0)return-4.5-r*2;let c=it(t*1.65+e.seed,n*1.65+e.seed*.73,4),l=it(t*4.2+e.seed*1.9+3.1,n*4.2-e.seed*.6,3),u=rt(t*1.15+e.seed*.5,n*1.15+e.seed*1.3,3),d=e.peak*s*(.14+.46*c**1.15+.22*u);d+=e.peak*s*(l-.42)*.11*c**1.25;for(let[r,i,a,o]of e.peaks){let c=(t-r)/a,l=(n-i)/a,u=Math.exp(-(c*c+l*l)*1.55);d+=e.peak*o*u*.82*s}let f=(rt(t*6.2+e.seed*3,n*6.2,4)-.5)*9*s;return d+f-1.8}function t(e){return{...e,zoneX:e.x+18,zoneZ:e.z+6,zoneR:46}}var na=[t({id:`blackreach`,name:`Blackreach Point`,kind:`Point break · 18 m`,blurb:`A long glassy wall that peels past the old light. The classic first wave of the archipelago.`,x:380,z:60,height:18,curl:.96,peelBase:8.4,peelGain:3,section:190,lookName:`golden`,accent:`#ffbe6b`,stars:3}),t({id:`cauldron`,name:`The Cauldron`,kind:`Reef barrel · 22 m`,blurb:`Deep water slams into a hidden reef and throws a thick, round tube. Get low and stay inside.`,x:1030,z:20,height:22,curl:1.08,peelBase:8.9,peelGain:3,section:206,lookName:`azure`,accent:`#72cfff`,stars:4}),t({id:`ember`,name:`Ember Shelf`,kind:`Reef shelf · 16 m`,blurb:`Short, fast and steep under a burning sunset sky. The shelf ends in a deep channel.`,x:1620,z:90,height:16,curl:.92,peelBase:8.2,peelGain:2.9,section:172,lookName:`ember`,accent:`#ff8a63`,stars:3}),t({id:`greenroom`,name:`The Green Room`,kind:`Beach break · 14 m`,blurb:`A friendly turquoise wall in the fresh morning light. Easy to read, easy to love.`,x:700,z:480,height:14,curl:.88,peelBase:7.8,peelGain:2.8,section:164,lookName:`jade`,accent:`#86e8b8`,stars:2}),t({id:`crown`,name:`The Crown`,kind:`Big-wave reef · 25 m`,blurb:`The biggest wave in Blackreach. Steep drop, long tunnel, and a violet dusk that watches every turn.`,x:1380,z:450,height:25,curl:1.12,peelBase:9.2,peelGain:3.2,section:222,lookName:`titan`,accent:`#d9a2ff`,stars:5})],ra={x:210,z:150,heading:Math.atan2(-90,170)},ia={cx:1100,cz:200,rx:1560,rz:720};ci(si.golden);function aa(e,t){let n=ci(si.golden),r=.06;sa(n,.06);for(let i of na){let a=e-i.x,o=t-i.z,s=1/((a*a+o*o)/19600+1);oa(n,si[i.lookName],s),r+=s}sa(n,1/r);let i=Math.hypot(n.sunDir[0],n.sunDir[1],n.sunDir[2])||1;return n.sunDir[0]/=i,n.sunDir[1]/=i,n.sunDir[2]/=i,n}function oa(e,t,n){for(let r=0;r<3;r++)e.sunDir[r]+=t.sunDir[r]*n,e.sunColor[r]+=t.sunColor[r]*n,e.zenith[r]+=t.zenith[r]*n,e.midCool[r]+=t.midCool[r]*n,e.midWarm[r]+=t.midWarm[r]*n,e.horizonCool[r]+=t.horizonCool[r]*n,e.horizonWarm[r]+=t.horizonWarm[r]*n,e.grade[r]+=t.grade[r]*n}function sa(e,t){for(let n=0;n<3;n++)e.sunDir[n]*=t,e.sunColor[n]*=t,e.zenith[n]*=t,e.midCool[n]*=t,e.midWarm[n]*=t,e.horizonCool[n]*=t,e.horizonWarm[n]*=t,e.grade[n]*=t}function ca(e,t){let n=na[0],r=1/0;for(let i of na){let a=e-i.x,o=t-i.z,s=a*a+o*o;s<r&&(r=s,n=i)}return n}function la(e){return na.find(t=>t.id===e)}function ua(e){return{x0:e.x-26,x1:e.x+216,zFront:e.z+.6,zBack:e.z-24,doorFrom:e.x+8,doorTo:e.x+e.section-30}}function da(e,t,n,r,i,a=!0){let{x0:o,x1:s,zFront:c,zBack:l,doorFrom:u,doorTo:d}=ua(e);if(t<=o||t>=s||n>=c||n<=l)return{x:t,z:n,hit:!1,catch:!1};if(i>=c)return a&&t>=u&&t<=d?{x:t,z:n,hit:!1,catch:!0}:{x:t,z:c,hit:!0,catch:!1};if(i<=l)return{x:t,z:l,hit:!0,catch:!1};if(r<=o)return{x:o,z:n,hit:!0,catch:!1};if(r>=s)return{x:s,z:n,hit:!0,catch:!1};let f=t-o,p=s-t,m=c-n,h=n-l,g=Math.min(f,p,m,h);return g===m?n=c:g===h?n=l:t=g===f?o:s,{x:t,z:n,hit:!0,catch:!1}}var eo=[{x:452,z:126,scale:.9,yaw:-.5,bob:0},{x:1096,z:78,scale:1.02,yaw:-1.15,bob:1.7},{x:1700,z:148,scale:.96,yaw:-.85,bob:3.1},{x:776,z:548,scale:1,yaw:-.4,bob:4.6},{x:1472,z:522,scale:1.06,yaw:-1,bob:5.8},{x:890,z:300,scale:.92,yaw:.35,bob:2.4},{x:1960,z:250,scale:1,yaw:2.3,bob:6.4}];function to(e){return`#version 300 es
${j}
${e}`}var no=class{gl;post;hdr;samples;width=0;height=0;cssWidth=0;cssHeight=0;dprCap=1.6;maxPixels=32e5;useMSAA=!1;sky;ocean;wave;island;mesh;particle;shadow;emptyVAO;resolve=null;msFbo=null;msColor=null;msDepth=null;depthRB=null;oceanVAO;oceanCount;islandVAO;boatVAO;buoyVAO;ellipsoidVAO;boardVAO;shadowVAO;waveVAO;wavePos;waveNor;waveInfo;waveIdx;waveIndexCount=0;heapVAO;heapPos;heapNor;heapInfo;heapIdx;heapIndexCount=0;frames=0;lastDrawCalls=0;constructor(e,t={}){let n=e.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1,desynchronized:!1});if(!n)throw Error(`WebGL2 is not available`);this.gl=n,this.dprCap=t.dprCap??1.6,this.maxPixels=t.maxPixels??32e5,this.hdr=!!n.getExtension(`EXT_color_buffer_float`);let r=n.getParameter(n.MAX_SAMPLES)||0;this.samples=Math.max(0,Math.min(t.samples??4,r)),this.sky=new v(n,w,to(ee),`sky`),this.ocean=new v(n,te,to(ne),`ocean`),this.wave=new v(n,re,to(ie),`wave`),this.island=new v(n,ae,to(oe),`island`),this.mesh=new v(n,M,`#version 300 es
precision highp float;
precision highp sampler2D;
`+se,`mesh`),this.particle=new v(n,ce,`#version 300 es
precision highp float;
precision highp sampler2D;
`+le,`particle`),this.shadow=new v(n,ue,`#version 300 es
precision highp float;
precision highp sampler2D;
`+de,`shadow`),this.post=new A(n,this.hdr);let i=n.createVertexArray();if(!i)throw Error(`Could not create VAO`);this.emptyVAO=i;let a=ct(72),o=n.createVertexArray(),s=n.createBuffer(),c=n.createBuffer();if(!o||!s||!c)throw Error(`Could not create ocean buffers`);n.bindVertexArray(o),n.bindBuffer(n.ARRAY_BUFFER,s),n.bufferData(n.ARRAY_BUFFER,a.grid,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,c),n.bufferData(n.ELEMENT_ARRAY_BUFFER,a.indices,n.STATIC_DRAW),n.bindVertexArray(null),this.oceanVAO=o,this.oceanCount=a.indices.length;let l=function(){let e=[],t=[],n=[],r=0;for(let i of di){let a=i.cx>600&&i.cz<-900?73:104,o=i.cx>600&&i.cz<-900?49:70,s=a+1,c=new Float32Array(s*(o+1)),l=new Float32Array(s),u=new Float32Array(o+1),d=2*i.rx/a,f=2*i.rz/o;for(let e=0;e<=a;e++){let t=e/a*2-1;l[e]=i.cx+t*i.rx}for(let e=0;e<=o;e++){let t=e/o*2-1;u[e]=i.cz+t*i.rz;for(let n=0;n<=a;n++){let r=n/a*2-1;c[e*s+n]=ea(i,r,t)}}for(let n=0;n<=o;n++)for(let r=0;r<=a;r++){let i=n*s+r,p=c[n*s+Math.max(0,r-1)],m=c[n*s+Math.min(a,r+1)],h=c[Math.max(0,n-1)*s+r],g=c[Math.min(o,n+1)*s+r],_=(r===0||r===a?1:2)*d,v=(n===0||n===o?1:2)*f,y=-(m-p)/_,b=1,x=-(g-h)/v,S=Math.hypot(y,b,x)||1;y/=S,b/=S,x/=S,e.push(l[r],c[i],u[n]),t.push(y,b,x)}for(let e=0;e<o;e++)for(let t=0;t<a;t++){let i=r+e*s+t,a=i+1,o=i+s,c=o+1;n.push(i,o,a,a,o,c)}r+=s*(o+1)}return{positions:new Float32Array(e),normals:new Float32Array(t),indices:new Uint32Array(n),indexCount:n.length}}();this.islandVAO=this.makeTerrainVAO(l.positions,l.normals,l.indices,l.indexCount),this.boatVAO=this.makeColoredVAO(function(){let e=new at,t=L(`#4a231b`),n=L(`#dac9a8`),r=L(`#e8683c`),i=L(`#cdb48a`),a=L(`#b8a98f`),o=L(`#f5f0e2`),s=L(`#f0dfc2`),c=L(`#ff8a57`),l=[{x:-5.2,hw:1.05,top:.95,bot:-.2},{x:-3.4,hw:1.28,top:.86,bot:-.55},{x:-.8,hw:1.38,top:.8,bot:-.72},{x:1.8,hw:1.22,top:.86,bot:-.68},{x:3.9,hw:.78,top:1,bot:-.42},{x:5.8,hw:.06,top:1.32,bot:.25}],u=(r,i)=>{for(let a=0;a<l.length-1;a++){let o=l[a],s=l[a+1],c=i?o.top:o.bot+.22,u=i?s.top:s.bot+.22,d=i?o.bot+.22:o.bot,f=i?s.bot+.22:s.bot,p=i?n:t;e.quad([o.x,d,r*o.hw],[s.x,f,r*s.hw],[s.x,u,r*s.hw*.98],[o.x,c,r*o.hw*.98],p)}};u(1,!0),u(-1,!0),u(1,!1),u(-1,!1);for(let t=0;t<l.length-1;t++){let n=l[t],i=l[t+1];for(let t of[1,-1])e.quad([n.x,n.top-.02,t*(n.hw+.015)],[i.x,i.top-.02,t*(i.hw+.015)],[i.x,i.top-.16,t*(i.hw+.012)],[n.x,n.top-.16,t*(n.hw+.012)],r)}for(let t=0;t<l.length-1;t++){let n=l[t],r=l[t+1];e.quad([n.x,n.top,-n.hw*.94],[r.x,r.top,-r.hw*.94],[r.x,r.top,r.hw*.94],[n.x,n.top,n.hw*.94],i,[0,1,0])}e.quad([-5.2,-.2,-1.05],[-5.2,-.2,1.05],[-5.2,.95,1.05],[-5.2,.95,-1.05],t,[-1,0,0]),e.quad([-2.4,1.55,-.55],[.2,1.55,-.55],[.2,1.55,.55],[-2.4,1.55,.55],n,[0,1,0]),e.quad([-2.4,.82,.55],[.2,.82,.55],[.2,1.55,.55],[-2.4,1.55,.55],n,[0,0,1]),e.quad([-2.4,.82,-.55],[.2,.82,-.55],[.2,1.55,-.55],[-2.4,1.55,-.55],n,[0,0,-1]),e.quad([-.35,.8,-.11],[-.35,16.5,-.066],[-.35,16.5,.066],[-.35,.8,.11],a,[0,0,1]),e.quad([-.35,.8,-.11],[-.35,16.5,-.066],[-.35,16.5,.066],[-.35,.8,.11],a,[0,0,-1]),e.quad([-.35,3.2,-.09],[-6.4,3.55,-.05],[-6.4,3.55,.05],[-.35,3.2,.09],a,[0,0,1]);let d=[{y:1,back:9.3,belly:.35,panel:o},{y:4.4,back:7.9,belly:.8,panel:o},{y:8.6,back:5.6,belly:.68,panel:c},{y:12.1,back:3.2,belly:.42,panel:s},{y:15.2,back:.9,belly:.1,panel:o}];for(let t=0;t<d.length-1;t++){let n=d[t],r=d[t+1],i=[-.35,3.25+(n.y-1)*13.05/15.5,.06],a=[-.35,3.25+(r.y-1)*13.05/15.5,.06],o=[-.35-n.back,3.55+(n.y-1)*.78,.06+n.belly*.15],s=[-.35-r.back,3.55+(r.y-1)*.78,.06+r.belly*.15],c=[-.35-n.back*.5,(i[1]+o[1])*.5+.1,n.belly],l=[-.35-r.back*.5,(a[1]+s[1])*.5+.1,r.belly];e.quad(i,a,l,c,n.panel),e.quad(c,l,s,o,n.panel)}e.tri([-.2,15.9,.05],[-.2,3.6,.07],[5.2,2.2,.12],o),e.tri([-.2,11,.08],[-.2,3.6,.07],[3,2.75,.42],s);let f=e.build();for(let e=0;e<f.positions.length;e++)f.positions[e]*=.76;return f}()),this.buoyVAO=this.makeColoredVAO(function(){let e=new at,t=L(`#ff5a36`),n=L(`#c63a22`),r=L(`#f4ead4`),i=L(`#26343c`),a=(t,n,r,i,a,o,s)=>{let c=(e,a)=>[t+i*Math.sin(e)*Math.cos(a),n+i*Math.cos(e),r+i*Math.sin(e)*Math.sin(a)];for(let t=0;t<o;t++){let n=Math.PI*t/o,r=Math.PI*(t+1)/o;for(let t=0;t<a;t++){let i=2*Math.PI*t/a,o=2*Math.PI*(t+1)/a,l=c(n,i),u=c(n,o),d=c(r,i),f=c(r,o);e.tri(l,u,d,s),e.tri(u,f,d,s)}}};a(0,0,0,.95,12,8,t),a(0,-.45,0,.72,10,5,n);let o=.985;for(let t=0;t<14;t++){let n=2*Math.PI*t/14,i=2*Math.PI*(t+1)/14,a=[Math.cos(n)*o,-.13,Math.sin(n)*o],s=[Math.cos(i)*o,-.13,Math.sin(i)*o],c=[Math.cos(i)*o,.13,Math.sin(i)*o],l=[Math.cos(n)*o,.13,Math.sin(n)*o];e.quad(a,s,c,l,r,[Math.cos((n+i)/2),.15,Math.sin((n+i)/2)])}let s=.085;e.quad([-.085,.6,s],[-.085,5.4,s*.7],[s,5.4,s*.7],[s,.6,s],i,[0,0,1]),e.quad([-.085,.6,-.085],[-.085,5.4,-.0595],[s,5.4,-.0595],[s,.6,-.085],i,[0,0,-1]),e.quad([-.085,.6,-.085],[-.085,5.4,-.0595],[-.085,5.4,s*.7],[-.085,.6,s],i,[-1,0,0]),e.quad([s,.6,-.085],[s,5.4,-.0595],[s,5.4,s*.7],[s,.6,s],i,[1,0,0]),a(0,5.5600000000000005,0,.22,8,6,r);let c=[-.03,5.15,.03],l=[-.03,4.3500000000000005,.03],u=[-1.55,4.74,.16];return e.tri(c,l,u,t),e.tri(l,c,u,t),e.build()}()),this.ellipsoidVAO=this.makeColoredVAO(st(16,10)),this.boardVAO=this.makeColoredVAO(function(){let e=[],t=[],n=[],r=L(`#f6efdf`),i=L(`#ff6a3d`),a=L(`#e6d8bc`),o=L(`#143a46`),s=L(`#e2d5bc`),c=e=>{let t=N(e,0,1);return .252*Math.max(0,Math.sin(Math.PI*t**.84))**.6+.016*(1-t)**5+.003},l=e=>.17*F(.55,1,e)+.05*(1-e)**3,u=e=>{let t=N(e,0,1);return .009+.058*Math.max(0,Math.sin(Math.PI*t**.9))**.36};for(let d=0;d<=34;d++){let f=d/34,p=-1.28+2.55*f,m=c(f),h=l(f),g=u(f);for(let c=0;c<=14;c++){let l=c/14*Math.PI*2,u=Math.cos(l),d=Math.sin(l),_=m*u,v=h+g*.5*d*(.72+.28*Math.abs(d));e.push(p,v,_);let y=d>=0?.82+.3*Math.abs(d):d*.95-.12,b=u*.82,x=(f-.5)*.22,S=Math.hypot(x,y,b)||1,C;t.push(x/S,y/S,b/S),C=d>.74?Math.abs(_)<.016?s:r:d>.34?i:d>.2?o:a,n.push(C[0],C[1],C[2])}}let d=[];for(let e=0;e<34;e++)for(let t=0;t<14;t++){let n=e*15+t,r=(e+1)*15+t,i=e*15+t+1,a=(e+1)*15+t+1;d.push(n,r,i,r,a,i)}let f=L(`#102a33`),p=new at,m=(e,t,n,r,i)=>{let a=[e+i*.5,-.01,t],o=[e-i*.5,-.02,t],s=[e-i*.34,-r,t+n];p.tri(a,o,s,f),p.tri(o,a,s,f)};m(-.86,0,0,.2,.22),m(-.78,.185,.085,.14,.19),m(-.78,-.185,-.085,.14,.19);let h=p.build(),g=new Float32Array(e.length+h.positions.length);g.set(e),g.set(h.positions,e.length);let _=new Float32Array(t.length+h.normals.length);_.set(t),_.set(h.normals,t.length);let v=new Float32Array(n.length+h.colors.length);v.set(n),v.set(h.colors,n.length);let y=new Uint32Array(d.length+h.indices.length);y.set(d);let b=e.length/3;for(let e=0;e<h.indices.length;e++)y[d.length+e]=h.indices[e]+b;return{positions:g,normals:_,colors:v,indices:y,indexCount:y.length}}()),this.shadowVAO=this.makeShadowVAO();let u=this.makeWaveBuffers();this.waveVAO=u.vao,this.wavePos=u.pos,this.waveNor=u.nor,this.waveInfo=u.info,this.waveIdx=u.idx,this.heapVAO=u.heapVao,this.heapPos=u.heapPos,this.heapNor=u.heapNor,this.heapInfo=u.heapInfo,this.heapIdx=u.heapIdx,n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.disable(n.CULL_FACE)}makeColoredVAO(e){let t=this.gl,n=t.createVertexArray(),r=t.createBuffer(),i=t.createBuffer(),a=t.createBuffer(),o=t.createBuffer();if(!n||!r||!i||!a||!o)throw Error(`Could not create mesh buffers`);return t.bindVertexArray(n),t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,e.positions,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,e.normals,t.STATIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,e.colors,t.STATIC_DRAW),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,o),t.bufferData(t.ELEMENT_ARRAY_BUFFER,e.indices,t.STATIC_DRAW),t.bindVertexArray(null),{vao:n,count:e.indices.length}}makeShadowVAO(){let e=this.gl,t={vertices:new Float32Array([-1,-1,1,-1,-1,1,1,1]),indices:new Uint16Array([0,1,2,2,1,3])},n=e.createVertexArray(),r=e.createBuffer(),i=e.createBuffer();if(!n||!r||!i)throw Error(`Could not create shadow buffers`);return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.vertices,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.indices,e.STATIC_DRAW),e.bindVertexArray(null),{vao:n,count:t.indices.length}}makeTerrainVAO(e,t,n,r){let i=this.gl,a=i.createVertexArray(),o=i.createBuffer(),s=i.createBuffer(),c=i.createBuffer();if(!a||!o||!s||!c)throw Error(`Could not create terrain buffers`);return i.bindVertexArray(a),i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,e,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,0,0),i.bindBuffer(i.ARRAY_BUFFER,s),i.bufferData(i.ARRAY_BUFFER,t,i.STATIC_DRAW),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,3,i.FLOAT,!1,0,0),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,c),i.bufferData(i.ELEMENT_ARRAY_BUFFER,n,i.STATIC_DRAW),i.bindVertexArray(null),{vao:a,count:r}}makeWaveBuffers(){let e=this.gl,t=dn(0,0),n=ir(0,0),r=t=>{let n=e.createVertexArray(),r=e.createBuffer(),i=e.createBuffer(),a=e.createBuffer(),o=e.createBuffer();if(!n||!r||!i||!a||!o)throw Error(`Could not create wave buffers`);return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.positions.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,t.normals.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,t.infos.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,o),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.indices,e.STATIC_DRAW),e.bindVertexArray(null),{vao:n,pos:r,nor:i,info:a,idx:o}},i=r(t),a=r(n);return{vao:i.vao,pos:i.pos,nor:i.nor,info:i.info,idx:i.idx,heapVao:a.vao,heapPos:a.pos,heapNor:a.nor,heapInfo:a.info,heapIdx:a.idx}}dynamicScale=1;resize(e,t,n){let r=this.maxPixels,i=Math.min(n,this.dprCap)*this.dynamicScale,a=Math.max(2,Math.floor(e*i)),o=Math.max(2,Math.floor(t*i)),s=a*o;if(s>r){let e=Math.sqrt(r/s);a=Math.max(2,Math.floor(a*e)),o=Math.max(2,Math.floor(o*e))}if(this.cssWidth=e,this.cssHeight=t,a===this.width&&o===this.height&&this.resolve)return!1;this.width=a,this.height=o;let c=this.gl.canvas;return c.width=a,c.height=o,this.setupTargets(a,o),this.post.resize(a,o),!0}setupTargets(e,t){let n=this.gl;this.resolve&&b(n,this.resolve),this.msFbo&&n.deleteFramebuffer(this.msFbo),this.msColor&&n.deleteRenderbuffer(this.msColor),this.msDepth&&n.deleteRenderbuffer(this.msDepth),this.depthRB&&n.deleteRenderbuffer(this.depthRB),this.resolve=null,this.msFbo=null,this.msColor=null,this.msDepth=null,this.depthRB=null,this.useMSAA=!1;let r=this.hdr?n.RGBA16F:n.RGBA8,i=this.hdr?n.HALF_FLOAT:n.UNSIGNED_BYTE;if(this.resolve=y(n,e,t,r,n.RGBA,i),this.samples>=2&&this.hdr){let i=n.createFramebuffer(),a=n.createRenderbuffer(),o=n.createRenderbuffer();i&&a&&o&&(n.bindRenderbuffer(n.RENDERBUFFER,a),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,r,e,t),n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,n.DEPTH_COMPONENT24,e,t),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,a),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE?(this.msFbo=i,this.msColor=a,this.msDepth=o,this.useMSAA=!0):(n.deleteFramebuffer(i),n.deleteRenderbuffer(a),n.deleteRenderbuffer(o))),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}if(!this.useMSAA&&this.resolve){let r=n.createRenderbuffer();r&&(n.bindRenderbuffer(n.RENDERBUFFER,r),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,e,t),n.bindFramebuffer(n.FRAMEBUFFER,this.resolve.fbo),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,r),this.depthRB=r,n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE&&n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,null)),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}}uploadWave(e){let t=this.gl;t.bindVertexArray(this.waveVAO),t.bindBuffer(t.ARRAY_BUFFER,this.wavePos),t.bufferSubData(t.ARRAY_BUFFER,0,e.positions),t.bindBuffer(t.ARRAY_BUFFER,this.waveNor),t.bufferSubData(t.ARRAY_BUFFER,0,e.normals),t.bindBuffer(t.ARRAY_BUFFER,this.waveInfo),t.bufferSubData(t.ARRAY_BUFFER,0,e.infos),t.bindVertexArray(null),this.waveIndexCount=e.indexCount}uploadHeap(e){let t=this.gl;t.bindVertexArray(this.heapVAO),t.bindBuffer(t.ARRAY_BUFFER,this.heapPos),t.bufferSubData(t.ARRAY_BUFFER,0,e.positions),t.bindBuffer(t.ARRAY_BUFFER,this.heapNor),t.bufferSubData(t.ARRAY_BUFFER,0,e.normals),t.bindBuffer(t.ARRAY_BUFFER,this.heapInfo),t.bufferSubData(t.ARRAY_BUFFER,0,e.infos),t.bindVertexArray(null),this.heapIndexCount=e.indexCount}applyLook(e,t){e.v3a(`uSunColor`,t.sunColor).v3a(`uZenith`,t.zenith).v3a(`uMidCool`,t.midCool).v3a(`uMidWarm`,t.midWarm).v3a(`uHorizonCool`,t.horizonCool).v3a(`uHorizonWarm`,t.horizonWarm)}render(e,t,n,d,f){let m=this.gl,h=this.width,g=this.height;if(!h||!g||!this.resolve)return;let _=t.pos,v=f.look??si.golden,y=v.sunDir,b=!!f.rideWave,x=f.ambient??null,w=f.free??null;b?(this.uploadWave(dn(e.xb,e.time)),this.uploadHeap(ir(e.xb,e.time))):x&&this.uploadWave(dn(x.xb,x.time));let T=this.useMSAA&&this.msFbo?this.msFbo:this.resolve.fbo;m.bindFramebuffer(m.FRAMEBUFFER,T),m.viewport(0,0,h,g),m.colorMask(!0,!0,!0,!0),m.depthMask(!0),m.clearColor(.008,.03,.045,1),m.clear(m.COLOR_BUFFER_BIT|m.DEPTH_BUFFER_BIT),m.disable(m.BLEND),m.disable(m.CULL_FACE),m.disable(m.DEPTH_TEST),m.depthMask(!1),this.sky.use().m4(`uInvViewProj`,t.invViewProj).v3(`uCamPos`,_[0],_[1],_[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,d).v2(`uRes`,h,g),this.applyLook(this.sky,v),m.bindVertexArray(this.emptyVAO),m.drawArrays(m.TRIANGLES,0,3),m.enable(m.DEPTH_TEST),m.depthMask(!0),this.ocean.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,_[0],_[1],_[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,d),this.applyLook(this.ocean,v),m.bindVertexArray(this.oceanVAO),m.drawElements(m.TRIANGLES,this.oceanCount,m.UNSIGNED_SHORT,0),this.island.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,_[0],_[1],_[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,d),this.applyLook(this.island,v),m.bindVertexArray(this.islandVAO.vao),m.drawElements(m.TRIANGLES,this.islandVAO.count,m.UNSIGNED_INT,0),this.mesh.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,_[0],_[1],_[2]).v3(`uSunDir`,y[0],y[1],y[2]).v3a(`uSunColor`,v.sunColor);let E=r(),D=ta();for(let e of eo)a(E),s(E,E,[e.x,.25+Math.sin(d*.55+e.bob)*.22,e.z]),l(E,E,e.yaw+Math.sin(d*.11+e.bob)*.05),u(E,E,Math.sin(d*.43+e.bob*2)*.035),c(E,E,[e.scale,e.scale,e.scale]),ls(D,E),this.mesh.m4(`uModel`,E).m3(`uNormalMat`,D).v3(`uMat`,.25,24,.35).v3(`uTint`,1,1,1).f(`uEmissive`,0),m.bindVertexArray(this.boatVAO.vao),m.drawElements(m.TRIANGLES,this.boatVAO.count,m.UNSIGNED_INT,0);for(let e of na){let t=e.x+16,n=e.z+15,r=Math.sin(d*1.05+e.x*.013)*.3;a(E),s(E,E,[t,.32+r,n]),l(E,E,Math.sin(d*.23+e.x*.01)*.3),u(E,E,Math.sin(d*.9+e.x*.02)*.06),c(E,E,[1.15,1.15,1.15]),ls(D,E),this.mesh.m4(`uModel`,E).m3(`uNormalMat`,D).v3(`uMat`,.3,26,.5).v3(`uTint`,1,1,1).f(`uEmissive`,.04),m.bindVertexArray(this.buoyVAO.vao),m.drawElements(m.TRIANGLES,this.buoyVAO.count,m.UNSIGNED_INT,0)}if(b||x){let n=b?e.time:x.time,r=b?e.xb:x.xb,i=b?f.waveZ??0:x.z,a=b?R.H0:x.crestH,o=b?N((e.inBarrel?e.barrel:0)+(f.extraBarrel??0),0,1.2):0;this.wave.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,_[0],_[1],_[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,n).f(`uBarrel`,o).f(`uBreakX`,r).f(`uCrestH`,a).f(`uWaveZ`,i),this.applyLook(this.wave,v),m.bindVertexArray(this.waveVAO),m.drawElements(m.TRIANGLES,this.waveIndexCount,m.UNSIGNED_SHORT,0),b&&(m.bindVertexArray(this.heapVAO),m.drawElements(m.TRIANGLES,this.heapIndexCount,m.UNSIGNED_SHORT,0))}let O=w?function(e,t,n,a,o,s,c,l,u){let d=[],f=Math.cos(o),p=[Math.cos(a)*f,Math.sin(o),Math.sin(a)*f],m=[-p[2],0,p[0]],h=Math.hypot(m[0],m[1],m[2])||1;m[0]/=h,m[1]/=h,m[2]/=h;let g=[m[1]*p[2]-m[2]*p[1],m[2]*p[0]-m[0]*p[2],m[0]*p[1]-m[1]*p[0]],_=Math.cos(s),v=Math.sin(s),y=[g[0]*_+m[0]*v,g[1]*_+m[1]*v,g[2]*_+m[2]*v],b=[m[0]*_-g[0]*v,m[1]*_-g[1]*v,m[2]*_-g[2]*v],x=[e,t+.06,n],w=r();S(w,x,p,y,b,1,1,1);let T=[e,t+.075,n],E=i(p[0]*1.55,0,p[2]*1.55,0,0,1,0,0,m[0]*.68,0,m[2]*.68,0,T[0],T[1],T[2],1),D=(e,t,n)=>[x[0]+p[0]*e+y[0]*t+b[0]*n,x[1]+p[1]*e+y[1]*t+b[1]*n,x[2]+p[2]*e+y[2]*t+b[2]*n],O=(e,t,n)=>[p[0]*e+y[0]*t+b[0]*n,p[1]*e+y[1]*t+b[1]*n,p[2]*e+y[2]*t+b[2]*n],k=N(c,-1,1),A=N(.3+l*.14+Math.abs(k)*.1,.2,.56),j=D(.46,.17,-.07),ee=D(-.44,.17,.07),te=D(.46,.28500000000000003,-.07),ne=D(-.44,.28500000000000003,.07),re=1.085-A*.3,ie=D(-.02+k*.08,re,.06-k*.12+A*.04),ae=V(D(.34+k*.04,.565-A*.1,.19+A*.08),[0,-A*.03,0]),oe=V(D(-.33,.5549999999999999-A*.1,.19+A*.08),[0,-A*.03,0]),M=V(ie,O(.12+k*.08,.62-A*.07,.06-Math.abs(k)*.03)),se=H(ie,M,.6);d.push(W(C(r(),ie,O(.12,.86,.1),b,.146,.16,.12),z.wetsuit,B)),d.push(W(C(r(),se,ii(M,ie),b,.17,.3,.128),z.wetsuit,B));let ce=V(H(ie,M,.76),O(0,0,.015));d.push(W(C(r(),ce,ii(M,ie),b,.186,.205,.142),z.jersey,ni));let le=V(M,O(.16,.19,.02));d.push(W(C(r(),H(M,le,.5),ii(le,M),b,.052,.07,.052),z.skin,ti)),d.push(W(C(r(),le,O(.08,.98,.12),b,.084,.106,.086),z.skin,ti));let ue=V(le,O(-.03,.04,-.014));d.push(W(C(r(),ue,O(.05,.98,.08),b,.083,.056,.083),z.hair,B)),d.push(W(C(r(),V(M,O(.07,-.03,-.15)),y,b,.062,.06,.06),z.jersey,ni)),d.push(W(C(r(),V(M,O(-.03,-.03,.155)),y,b,.064,.06,.06),z.jerseyDark,ni)),d.push(W(U(r(),ie,ae,.086,.92,b),z.wetsuit,B)),d.push(W(U(r(),ae,te,.066,.9,b),z.wetsuit,B)),d.push(W(U(r(),ie,oe,.088,.92,b),z.wetsuit,B)),d.push(W(U(r(),oe,ne,.068,.9,b),z.wetsuit,B)),d.push(W(U(r(),H(ae,te,.5),H(ae,te,.6),.068,.9,b),z.wetsuitLight,B)),d.push(W(U(r(),H(oe,ne,.5),H(oe,ne,.6),.07,.9,b),z.wetsuitLight,B)),d.push(W(C(r(),j,O(.95,.2,-.1),y,.066,.14,.055),z.glove,ri)),d.push(W(C(r(),ee,O(.95,.2,.1),y,.068,.145,.058),z.glove,ri));let de=Math.sin(u*1.4)*.04+Math.sin(u*.6+1)*.03,P=V(M,O(.07,-.03,-.155)),F=V(M,O(-.03,-.03,.16)),I=V(P,O(.58+k*.1,.02+de,.26+k*.12)),et=V(F,O(-.44,.1+de*.6,.32-k*.1)),tt=V(H(P,I,.5),O(.02,-.12,.1)),nt=V(H(F,et,.5),O(-.1,-.12,.1));return d.push(W(U(r(),P,tt,.058,.95,b),z.jersey,ni)),d.push(W(U(r(),tt,I,.045,.95,b),z.wetsuit,B)),d.push(W(U(r(),F,nt,.06,.95,b),z.jerseyDark,ni)),d.push(W(U(r(),nt,et,.047,.95,b),z.wetsuit,B)),d.push(W(C(r(),I,ii(I,tt),y,.05,.056,.043),z.skin,ti)),d.push(W(C(r(),et,ii(et,nt),y,.05,.056,.043),z.skin,ti)),{boardModel:w,shadowModel:E,parts:d,root:x,scale:1.15}}(w.x,w.y,w.z,w.heading,w.pitch,w.roll,w.lean,w.speedK,d):function(e,t){let n=[],a=tn(e.xb,e.d,e.p),o=function(e,t){let n=nn(e,t),r=1.2,i=en(e+.6,t)-en(e-.6,t),a=0,o=Math.hypot(r,i,a)||1;r/=o,i/=o,a/=o;let s=r*n[0]+i*n[1]+a*n[2];return r-=n[0]*s,i-=n[1]*s,a-=n[2]*s,o=Math.hypot(r,i,a)||1,[r/o,i/o,a/o]}(e.d,e.p),s=nn(e.d,e.p),c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=ai(c)||1;c=((e,t)=>[e[0]*t,e[1]*t,e[2]*t])(c,1/l);let u=e.mode===`ride`?N(e.vp/.42,-1,1):0,d=e.inBarrel?e.barrel:0,f=e.mode===`air`,p=e.mode===`wipe`,m=p?1-N(e.wipeTimer/ar,0,1):0,h=u*.42+Math.sin(t*1.3)*.015,g=-u*.06+(f?-.1+N(e.vy*.015,-.22,.18):0),_=-u*.1;d>.2&&(h+=-.08*d),f&&(_+=e.spin),p&&(_+=e.spin,h+=m*e.wipeSpin*1.4,g+=m*.9);let v=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),a=e[0]*t[0]+e[1]*t[1]+e[2]*t[2],o=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],c=t[0]*e[1]-t[1]*e[0];return[e[0]*r+o*i+t[0]*a*(1-r),e[1]*r+s*i+t[1]*a*(1-r),e[2]*r+c*i+t[2]*a*(1-r)]},y=v(o,s,_),b=v(s,s,_),x=v(c,s,_);y=v(y,x,g),b=v(b,x,g),x=v(x,y,h),b=v(b,y,h);let w=p?Math.sin(m*Math.PI)*.55:0,T=[a[0],a[1]+.05+e.airY-w,a[2]],E=r();S(E,T,y,b,x,1,1,1);let D=[a[0]+s[0]*.055,a[1]+s[1]*.055,a[2]+s[2]*.055],O=N(1-Math.max(0,e.airY)*.14,.45,1),k=i(y[0]*1.55*O,y[1]*1.55*O,y[2]*1.55*O,0,s[0],s[1],s[2],0,x[0]*.68*O,x[1]*.68*O,x[2]*.68*O,0,D[0],D[1],D[2],1),A=(e,t,n)=>[T[0]+y[0]*e+b[0]*t+x[0]*n,T[1]+y[1]*e+b[1]*t+x[1]*n,T[2]+y[2]*e+b[2]*t+x[2]*n],j=(e,t,n)=>[y[0]*e+b[0]*t+x[0]*n,y[1]*e+b[1]*t+x[1]*n,y[2]*e+b[2]*t+x[2]*n],ee=N(.24+d*.26+(f?.16:0)+Math.abs(u)*.13-N((e.vx-16)*.012,0,.2),.14,.74),te=d*.55,ne=A(.46,.17,-.07),re=A(-.44,.17,.07),ie=A(.46,.28500000000000003,-.07),ae=A(-.44,.28500000000000003,.07),oe=1.105-ee*.3,M=A(u*.08+te*.02-.02,oe,.03-u*.1+ee*.06),se=V(A(.35+u*.04,.575-ee*.1,.17+ee*.08),[0,-ee*.03,0]),ce=V(A(-.33,.565-ee*.1,.18+ee*.08),[0,-ee*.03,0]),le=V(M,j(.11-te*.06+u*.06,.63-ee*.07-te*.08,.05-te*.02-Math.abs(u)*.03)),ue=H(M,le,.6);n.push(W(C(r(),M,j(.12,.86,.1),x,.146,.16,.12),z.wetsuit,B)),n.push(W(C(r(),ue,ii(le,M),x,.17,.3,.128),z.wetsuit,B));let de=V(H(M,le,.76),j(0,0,.015));n.push(W(C(r(),de,ii(le,M),x,.186,.205,.142),z.jersey,ni));let F=V(le,j(0,0,0)),I=V(le,j(.17-te*.04,.19,.02));n.push(W(C(r(),H(F,I,.5),ii(I,F),x,.052,.07,.052),z.skin,ti)),n.push(W(C(r(),I,j(.08,.98,.12),x,.084,.106,.086),z.skin,ti));let et=V(I,j(-.03,.04,-.014));n.push(W(C(r(),et,j(.05,.98,.08),x,.083,.056,.083),z.hair,B)),n.push(W(C(r(),V(le,j(.07,-.03,-.15)),b,x,.062,.06,.06),z.jersey,ni)),n.push(W(C(r(),V(le,j(-.03,-.03,.155)),b,x,.064,.06,.06),z.jerseyDark,ni)),n.push(W(U(r(),M,se,.086,.92,x),z.wetsuit,B)),n.push(W(U(r(),se,ie,.066,.9,x),z.wetsuit,B)),n.push(W(U(r(),M,ce,.088,.92,x),z.wetsuit,B)),n.push(W(U(r(),ce,ae,.068,.9,x),z.wetsuit,B)),n.push(W(U(r(),H(se,ie,.5),H(se,ie,.6),.068,.9,x),z.wetsuitLight,B)),n.push(W(U(r(),H(ce,ae,.5),H(ce,ae,.6),.07,.9,x),z.wetsuitLight,B)),n.push(W(C(r(),ne,j(.95,.2,-.1),b,.066,.14,.055),z.glove,ri)),n.push(W(C(r(),re,j(.95,.2,.1),b,.068,.145,.058),z.glove,ri));let tt=f?Math.sin(t*2.2)*.1:Math.sin(t*1.1)*.03,nt=V(le,j(.07,-.03,-.155)),rt=V(le,j(-.03,-.03,.16)),it=P(1,.76,d*.75)*(f?1.22:1),L=V(nt,j(.7*it+u*.08,.04+u*.16+tt,.22+u*.1-d*.05)),at=V(rt,j(-.52*it,.14-u*.14+tt*.6+(f?-.2:0),.3*it-u*.1)),ot=V(H(nt,L,.5),j(.02,-.12,.1)),st=V(H(rt,at,.5),j(-.1,-.12,.1));if(n.push(W(U(r(),nt,ot,.058,.95,x),z.jersey,ni)),n.push(W(U(r(),ot,L,.045,.95,x),z.wetsuit,B)),n.push(W(U(r(),rt,st,.06,.95,x),z.jerseyDark,ni)),n.push(W(U(r(),st,at,.047,.95,x),z.wetsuit,B)),n.push(W(C(r(),L,ii(L,ot),b,.05,.056,.043),z.skin,ti)),n.push(W(C(r(),at,ii(at,st),b,.05,.056,.043),z.skin,ti)),p){let e=Math.sin(t*13+m*8)*.25;for(let t=n.length-6;t<n.length;t++){let r=n[t].model;r[12]+=e*y[0]*.4,r[13]+=e*.25,r[14]+=e*y[2]*.4}}return{boardModel:E,shadowModel:k,parts:n,root:T,scale:1.1}}(e,d);if(!w&&b&&(f.waveZ??0)!==0){let e=f.waveZ??0;O.boardModel[14]+=e,O.shadowModel[14]+=e;for(let t of O.parts)t.model[14]+=e;O.root[2]+=e}m.enable(m.BLEND),m.blendFunc(m.SRC_ALPHA,m.ONE_MINUS_SRC_ALPHA),m.depthMask(!1),this.shadow.use().m4(`uViewProj`,t.viewProj).m4(`uModel`,O.shadowModel),m.bindVertexArray(this.shadowVAO.vao),m.drawElements(m.TRIANGLES,this.shadowVAO.count,m.UNSIGNED_SHORT,0),m.disable(m.BLEND),m.depthMask(!0),this.mesh.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,_[0],_[1],_[2]).v3(`uSunDir`,y[0],y[1],y[2]),function(e,t,n,i,a,l,u){let d=ta(),f=r();u.scale!==1&&(s(f,f,u.root),c(f,f,[u.scale,u.scale,u.scale]),s(f,f,[-u.root[0],-u.root[1],-u.root[2]]),o(u.boardModel,f,u.boardModel)),t.f(`uEmissive`,0).v3(`uTint`,1,1,1),t.m4(`uModel`,u.boardModel),ls(d,u.boardModel),t.m3(`uNormalMat`,d),t.v3(`uMat`,.85,72,.5),e.bindVertexArray(a),e.drawElements(e.TRIANGLES,l,e.UNSIGNED_INT,0),e.bindVertexArray(n);for(let n of u.parts){let a=u.scale===1?n.model:o(r(),f,n.model);t.m4(`uModel`,a),ls(d,a),t.m3(`uNormalMat`,d),t.v3(`uTint`,n.tint[0],n.tint[1],n.tint[2]),t.v3(`uMat`,n.mat[0],n.mat[1],n.mat[2]),e.drawElements(e.TRIANGLES,i,e.UNSIGNED_INT,0)}}(m,this.mesh,this.ellipsoidVAO.vao,this.ellipsoidVAO.count,this.boardVAO.vao,this.boardVAO.count,O),m.enable(m.BLEND),m.depthMask(!1),m.bindVertexArray(null);let k=g/(2*Math.tan(t.fov*Math.PI/360));this.particle.use().m4(`uViewProj`,t.viewProj).v3(`uCamPos`,_[0],_[1],_[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uPointScale`,k),n.zOffset=b?f.waveZ??0:0,n.fill(),n.mist.draw(this.particle),n.glint.draw(this.particle),m.disable(m.BLEND),m.depthMask(!0),m.bindVertexArray(null),this.useMSAA&&this.msFbo&&(m.bindFramebuffer(m.READ_FRAMEBUFFER,this.msFbo),m.bindFramebuffer(m.DRAW_FRAMEBUFFER,this.resolve.fbo),m.blitFramebuffer(0,0,h,g,0,0,h,g,m.COLOR_BUFFER_BIT,m.NEAREST),m.bindFramebuffer(m.FRAMEBUFFER,null));let A=function(e,t,n,r){var i=new oi(4);return i[0]=e,i[1]=t,i[2]=n,i[3]=r,i}(_[0]+y[0]*4e3,_[1]+y[1]*4e3,_[2]+y[2]*4e3,1);(function(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e})(A,A,t.viewProj);let j=[.5,.5],ee=0;if(A[3]>.001){let e=A[0]/A[3]*.5+.5,n=A[1]/A[3]*.5+.5;if(e>-.35&&e<1.35&&n>-.35&&n<1.35){j=[N(e,0,1),N(n,0,1)];let r=p(t.target[0]-_[0],t.target[1]-_[1],t.target[2]-_[2]);(function(e,t){var n=t[0],r=t[1],i=t[2],a=n*n+r*r+i*i;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e})(r,r);let i=N(r[0]*y[0]+r[1]*y[1]+r[2]*y[2],0,1),a=F(-.35,.12,e)*(1-F(.88,1.35,e))*F(-.35,.12,n)*(1-F(.88,1.35,n));ee=F(.15,.75,i)*a}}let te=0,ne=0,re=0,ie=0;b?(te=e.inBarrel?e.barrel:0,ne=N((e.vx-14)/14,0,1)*.65+te*.35,re=F(6.2,2.8,e.d),ie=e.mode===`wipe`?N(e.wipeTimer/1.75,0,1):0):w&&(ne=N((w.speedK-.55)*1.1,0,.35)),this.post.render(this.resolve.tex,{time:d,exposure:f.exposure,barrel:te,speedBlur:ne,danger:re,wipe:ie,flash:f.flash,sunUV:j,rayStrength:ee,grade:v.grade,sunColor:v.sunColor}),this.frames++}dispose(){this.post.dispose()}},ro=60/82,io=ro*8,ao=ro/2,oo=[[50,57,61,66,69],[47,54,57,62,66],[43,50,54,59,66],[45,52,59,61,64]],so=[[2,12,!0],[4,12,!1],[1,12,!0],[3,24,!0],[2,12,!1],[0,12,!0],[3,12,!0],[4,24,!0],[1,24,!1],[2,12,!0],[4,12,!0],[3,24,!1],[0,24,!0],[2,12,!0],[1,12,!0],[3,24,!0]],co=e=>440*2**((e-69)/12),lo=class{ctx=null;master;comp;noiseBuffer;oceanGain;foamGain;windGain;windFilter;railGain;railFilter;barrelGain;tubeAirGain;subGain;subOsc;dangerGain;musicGain;arpBus;delay;initialized=!1;muted=!1;paused=!1;scene=`title`;nextChord=0;nextArp=0;chordIdx=0;arpStep=0;rand=et(659918);get isInitialized(){return this.initialized}get isMuted(){return this.muted}async unlock(){if(this.ensure(),this.ctx&&this.ctx.state===`suspended`&&!this.paused)try{await this.ctx.resume()}catch{}}ensure(){if(this.initialized)return;let e=window.AudioContext??window.webkitAudioContext,t;if(!e)return;try{t=new e({latencyHint:`interactive`})}catch{try{t=new e}catch{return}}this.ctx=t,this.initialized=!0;let n=Math.floor(t.sampleRate*3),r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=et(24301);for(let e=0;e<n;e++)i[e]=a()*2-1;this.noiseBuffer=r,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=18,this.comp.ratio.value=4,this.comp.attack.value=.006,this.comp.release.value=.24,this.comp.connect(t.destination),this.master=t.createGain(),this.master.gain.value=this.muted?0:.86,this.master.connect(this.comp);let o=this.loopNoise(),s=t.createBiquadFilter();s.type=`lowpass`,s.frequency.value=300,s.Q.value=.45,this.oceanGain=t.createGain(),this.oceanGain.gain.value=.3,o.connect(s).connect(this.oceanGain).connect(this.master);let c=t.createOscillator();c.type=`sine`,c.frequency.value=.085;let l=t.createGain();l.gain.value=.09,c.connect(l).connect(this.oceanGain.gain),c.start();let u=t.createOscillator();u.type=`sine`,u.frequency.value=.13;let d=t.createGain();d.gain.value=60,u.connect(d).connect(s.frequency),u.start();let f=this.loopNoise(),p=t.createBiquadFilter();p.type=`bandpass`,p.frequency.value=1400,p.Q.value=.55,this.foamGain=t.createGain(),this.foamGain.gain.value=.035,f.connect(p).connect(this.foamGain).connect(this.master);let m=this.loopNoise();this.windFilter=t.createBiquadFilter(),this.windFilter.type=`bandpass`,this.windFilter.frequency.value=520,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=.04,m.connect(this.windFilter).connect(this.windGain).connect(this.master);let h=this.loopNoise();this.railFilter=t.createBiquadFilter(),this.railFilter.type=`bandpass`,this.railFilter.frequency.value=1300,this.railFilter.Q.value=.95,this.railGain=t.createGain(),this.railGain.gain.value=.006,h.connect(this.railFilter).connect(this.railGain).connect(this.master);let g=this.loopNoise(),_=t.createBiquadFilter();_.type=`lowpass`,_.frequency.value=165,_.Q.value=1.8,this.barrelGain=t.createGain(),this.barrelGain.gain.value=0,g.connect(_).connect(this.barrelGain).connect(this.master);let v=this.loopNoise(),y=t.createBiquadFilter();y.type=`bandpass`,y.frequency.value=380,y.Q.value=.8,this.tubeAirGain=t.createGain(),this.tubeAirGain.gain.value=0,v.connect(y).connect(this.tubeAirGain).connect(this.master),this.subOsc=t.createOscillator(),this.subOsc.type=`sine`,this.subOsc.frequency.value=54,this.subGain=t.createGain(),this.subGain.gain.value=0,this.subOsc.connect(this.subGain).connect(this.master),this.subOsc.start();let b=this.loopNoise(),x=t.createBiquadFilter();x.type=`bandpass`,x.frequency.value=240,x.Q.value=1.5,this.dangerGain=t.createGain(),this.dangerGain.gain.value=0,b.connect(x).connect(this.dangerGain).connect(this.master),this.musicGain=t.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this.arpBus=t.createGain(),this.arpBus.gain.value=1,this.arpBus.connect(this.musicGain),this.delay=t.createDelay(1.2),this.delay.delayTime.value=ro*.75;let S=t.createGain();S.gain.value=.34;let C=t.createGain();C.gain.value=.42;let w=t.createBiquadFilter();w.type=`lowpass`,w.frequency.value=1900,this.arpBus.connect(this.delay),this.delay.connect(w).connect(S).connect(this.delay),w.connect(C).connect(this.musicGain)}loopNoise(){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuffer,e.loop=!0,e.start(0,this.rand()*2),e}setScene(e,t={}){this.scene=e;let n=this.ctx;if(n&&t.restartMusic&&(e===`playing`||e===`wiping`)){let e=n.currentTime;this.nextChord=e+.3,this.nextArp=e+ro,this.chordIdx=0,this.arpStep=0}}setMuted(e){if(this.muted=e,!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?0:.86,t,.04)}setPaused(e){this.paused=e;let t=this.ctx;t&&(e?t.suspend().catch(()=>void 0):t.resume().catch(()=>void 0))}update(e,t,n){let r=this.ctx;if(!r||this.paused)return;let i=r.currentTime,a=this.scene===`playing`||this.scene===`wiping`,o=t.inBarrel&&a?t.barrel:0,s=N((t.vx-8)/18,0,1),c=a?F(7.4,3,t.d):0,l=a&&t.mode===`ride`?Math.abs(n):0;this.railFilter.frequency.setTargetAtTime(950+l*1350+s*380,i,.07),this.railGain.gain.setTargetAtTime(a?.008+l*.125+s*.035:.004,i,.07),this.windFilter.frequency.setTargetAtTime(430+s*520,i,.22),this.windGain.gain.setTargetAtTime(a?.032+s*.115:.045,i,.22),this.barrelGain.gain.setTargetAtTime(a?.035+o*.52:0,i,.12),this.tubeAirGain.gain.setTargetAtTime(a?o*.2:0,i,.12),this.subGain.gain.setTargetAtTime(a?o*.15:0,i,.15),this.subOsc.frequency.setTargetAtTime(53+o*9,i,.2),this.dangerGain.gain.setTargetAtTime(a?c*.17:0,i,.16),this.foamGain.gain.setTargetAtTime(.03+s*.025+o*.075+c*.05,i,.2);let u=a?this.scene===`wiping`?.28:t.inBarrel?.6:.92:0;if(this.musicGain.gain.setTargetAtTime(u,i,.35),a){let e=0;for(;this.nextChord<i+.4&&e++<4;)this.scheduleChord(this.chordIdx,this.nextChord),this.chordIdx=(this.chordIdx+1)%oo.length,this.nextChord+=io;for(e=0;this.nextArp<i+.16&&e++<8;)this.scheduleArp(this.arpStep,this.nextArp),this.arpStep++,this.nextArp+=ao}}scheduleChord(e,t){let n=this.ctx;if(!n)return;let r=oo[e],i=n.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(1,t+1.7),i.gain.setValueAtTime(1,t+io),i.gain.exponentialRampToValueAtTime(1e-4,t+io+2.2);let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(560,t),a.frequency.linearRampToValueAtTime(860,t+io*.5),a.frequency.linearRampToValueAtTime(620,t+io+2.2),a.Q.value=.6,a.connect(i).connect(this.musicGain);for(let e=0;e<r.length;e++){let i=co(r[e]);for(let r of[-6,5]){let o=n.createOscillator();o.type=e<2?`triangle`:`sawtooth`,o.frequency.value=i,o.detune.value=r+(e<2?0:2);let s=n.createGain();s.gain.value=e<2?.075:.038,o.connect(s).connect(a),o.start(t),o.stop(t+io+2.2+.15)}}let o=n.createOscillator();o.type=`sine`,o.frequency.value=co(r[0]-12);let s=n.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.085,t+1.4),s.gain.setValueAtTime(.085,t+io-.4),s.gain.exponentialRampToValueAtTime(1e-4,t+io+1.2),o.connect(s).connect(this.musicGain),o.start(t),o.stop(t+io+1.4)}scheduleArp(e,t){let n=this.ctx;if(!n)return;let[r,i,a]=so[e%so.length];if(!a||this.rand()<.16)return;let o=oo[Math.floor((e*ao+.05)/io)%oo.length],s=co(o[Math.min(r,o.length-1)]+i),c=n.createOscillator();c.type=e%5==0?`sine`:`triangle`,c.frequency.value=s;let l=n.createGain(),u=.034+(e%4==0?.012:0);l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(u,t+.014),l.gain.exponentialRampToValueAtTime(1e-4,t+.85),c.connect(l);let d=n.createStereoPanner?n.createStereoPanner():null;d?(d.pan.value=(e%2==0?-.32:.32)*(.7+this.rand()*.3),l.connect(d).connect(this.arpBus)):l.connect(this.arpBus),c.start(t),c.stop(t+1)}noiseBurst(e){let t=this.ctx;if(!t||this.paused)return;let n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer;let i=t.createBiquadFilter();i.type=e.type,i.Q.value=e.q??.8,i.frequency.setValueAtTime(e.f0,n),e.f1!==void 0&&i.frequency.exponentialRampToValueAtTime(Math.max(20,e.f1),n+e.dur);let a=t.createGain(),o=e.attack??.006;if(a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(e.gain,n+o),a.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),r.connect(i).connect(a),e.pan!==void 0&&t.createStereoPanner){let n=t.createStereoPanner();n.pan.value=e.pan,a.connect(n).connect(this.master)}else a.connect(this.master);r.start(n,this.rand()*2.2),r.stop(n+e.dur+.05)}thump(e,t,n,r){let i=this.ctx;if(!i||this.paused)return;let a=i.currentTime,o=i.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(e,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+n);let s=i.createGain();s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(r,a+.012),s.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(s).connect(this.master),o.start(a),o.stop(a+n+.05)}chime(e,t=.06){let n=this.ctx;if(!n||this.paused)return;let r=n.currentTime;e.forEach((e,i)=>{let a=n.createOscillator();a.type=`sine`,a.frequency.value=co(e);let o=n.createGain(),s=r+i*.07;o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(t,s+.01),o.gain.exponentialRampToValueAtTime(1e-4,s+.9),a.connect(o).connect(this.musicGain),a.start(s),a.stop(s+1)})}event(e){if(this.ctx)switch(e.type){case`jump`:this.noiseBurst({dur:.36,gain:.2,type:`bandpass`,f0:520,f1:1900,q:.9}),this.thump(180,90,.18,.16);break;case`land`:this.thump(118,46,.3,.4),this.noiseBurst({dur:.65,gain:.3,type:`bandpass`,f0:1100,f1:420,q:.55}),this.noiseBurst({dur:.32,gain:.06,type:`highpass`,f0:2800,q:.5}),(e.value??0)>=100&&this.chime([74,81,86],.045);break;case`barrel-enter`:this.thump(72,42,1.25,.36),this.noiseBurst({dur:1.1,gain:.2,type:`lowpass`,f0:300,f1:130,q:1,attack:.2});break;case`barrel-exit`:this.noiseBurst({dur:.5,gain:.13,type:`bandpass`,f0:760,f1:1900,q:.8});break;case`wipe`:this.thump(100,30,1.15,.55),this.noiseBurst({dur:1.7,gain:.52,type:`lowpass`,f0:1900,f1:240,q:.6}),this.noiseBurst({dur:.9,gain:.16,type:`bandpass`,f0:2600,f1:900,q:.6});break;case`exit`:this.chime([62,66,69,74],.05)}}},uo=class{pos=p(30,16,2);target=p(50,12,-12);fov=58;roll=0;trauma=0;mode=`explore`;shakeClock=0;desiredPos=f();desiredTarget=f();desiredRoll=0;desiredFov=58;rollM=r();tubePos=f();tubeTarget=f();debugPos=null;debugTarget=null;debugFov=null;view=r();proj=r();viewProj=r();invViewProj=r();addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}update(e,t,n,r,i,s=!1,c=!1,l=0,u){this.mode=n;let f=N(i/1.3,.42,1);if((n===`explore`||n===`title`)&&u){let i=Math.cos(u.heading),a=Math.sin(u.heading);if(n===`explore`){let n=N(u.speed/30,0,1),r=P(15,19,n)*(.6+.4*f),o=(10.6+n*3+u.boostK*1.6)*(.86+.14*f),s=4.5+n*.7+u.boostK*.4+(1-f)*1.8;h(this.desiredPos,u.x-i*o,u.y+s,u.z-a*o),h(this.desiredTarget,u.x+i*r,u.y+1.5+(1-f)*2.2,u.z+a*r),this.desiredFov=56+n*7+u.boostK*7,this.desiredRoll=-u.steer*.045,u.minX!==void 0&&this.desiredPos[0]<u.minX&&(this.desiredPos[0]=u.minX);let d=u.tube??0;if(d>.001){let e=tn(t.xb,t.d,t.p),n=e[0],r=e[1],i=e[2],a=R.H0/21,o=t.barrel,s=N(t.vp/.42,-1,1),c=N((t.vx-14.5)*.05,-.45,.95),p=P(10.2,7.4,o)+c*.55,m=P(2.8+1.4*a+t.p*2.5,2.2+.5*a,o),_=Math.max(i+P(17.6,19.2,o)-s*.9,3);h(this.tubePos,Math.max(n-p,t.xb-1.2+2.2*o),m,_);let v=P(6.6,1.8,o)*(.55+.45*f),y=P(2+r*.64+t.p*1.15,r*.88+.3,o)+t.airY*.12,b=i+P(7.6,5.6,o)*f+s*.28;h(this.tubeTarget,n+v,y,b),this.groundClamp(this.tubePos,t,1.35),this.tubePos[2]+=l,this.tubeTarget[2]+=l,u.minX!==void 0&&this.tubePos[0]<u.minX&&(this.tubePos[0]=u.minX);let x=55+N((t.vx-14.5)*.5,-3.5,7)+o*5.4;g(this.desiredPos,this.desiredPos,this.tubePos,d),g(this.desiredTarget,this.desiredTarget,this.tubeTarget,d),this.desiredFov=P(this.desiredFov,x,d),this.desiredRoll=P(this.desiredRoll,-s*.02,d)}c?(m(this.pos,this.desiredPos),m(this.target,this.desiredTarget),this.fov=this.desiredFov,this.roll=this.desiredRoll):(g(this.pos,this.pos,this.desiredPos,1-Math.exp(-4.6*e)),g(this.target,this.target,this.desiredTarget,1-Math.exp(-6.5*e)),this.fov=I(this.fov,this.desiredFov,3,e),this.roll=I(this.roll,this.desiredRoll,4,e),u.minX!==void 0&&this.pos[0]<u.minX&&(this.pos[0]=u.minX))}else{let t=+!s,n=-a,o=-4.8+Math.sin(r*.07)*1.6*t,l=8.4+Math.sin(r*.09+1.1)*.9*t,d=u.y+2.45+Math.sin(r*.12+.4)*.3*t+(1-f)*1.4;h(this.desiredPos,u.x-i*l+n*o,d,u.z-a*l+i*o);let p=15*(.55+.45*f);h(this.desiredTarget,u.x+i*p+n*1.4,u.y+2.9,u.z+a*p+i*1.4),this.desiredFov=51,this.desiredRoll=Math.sin(r*.1)*.006*t,c?(m(this.pos,this.desiredPos),m(this.target,this.desiredTarget),this.fov=this.desiredFov,this.roll=this.desiredRoll):(g(this.pos,this.pos,this.desiredPos,1-Math.exp(-2.4*e)),g(this.target,this.target,this.desiredTarget,1-Math.exp(-3.2*e)),this.fov=I(this.fov,this.desiredFov,1.8,e),this.roll=I(this.roll,this.desiredRoll,2,e))}}if(this.shakeClock+=e,s)this.trauma=0;else{if(this.trauma>.001){let e=this.trauma*this.trauma,t=this.shakeClock;this.pos[0]+=(Math.sin(t*41.3)+Math.sin(t*27.1+1.3)*.6)*.32*e,this.pos[1]+=(Math.sin(t*37.7+.4)+Math.sin(t*23.3+2.1)*.5)*.36*e,this.pos[2]+=Math.sin(t*31.9+1.7)*.22*e,this.roll+=(Math.sin(t*33.1+.9)+Math.sin(t*19.3)*.5)*.03*e}this.trauma=Math.max(0,this.trauma-e*1.55)}this.debugPos&&this.debugTarget&&(m(this.pos,this.debugPos),m(this.target,this.debugTarget),this.debugFov&&(this.fov=this.debugFov),this.roll=0,this.trauma=0);let _=p(0,1,0);(function(e,t,n,r){var i,o,s,c,l,u,d,f,p,m,h=t[0],g=t[1],_=t[2],v=r[0],y=r[1],b=r[2],x=n[0],S=n[1],C=n[2];return Math.abs(h-x)<1e-6&&Math.abs(g-S)<1e-6&&Math.abs(_-C)<1e-6?a(e):(d=h-x,f=g-S,p=_-C,m=1/Math.sqrt(d*d+f*f+p*p),d*=m,f*=m,p*=m,i=y*p-b*f,o=b*d-v*p,s=v*f-y*d,(m=Math.sqrt(i*i+o*o+s*s))?(m=1/m,i*=m,o*=m,s*=m):s=o=i=0,c=f*s-p*o,l=p*i-d*s,u=d*o-f*i,(m=Math.sqrt(c*c+l*l+u*u))?(m=1/m,c*=m,l*=m,u*=m):u=l=c=0,e[0]=i,e[1]=c,e[2]=d,e[3]=0,e[4]=o,e[5]=l,e[6]=f,e[7]=0,e[8]=s,e[9]=u,e[10]=p,e[11]=0,e[12]=-(i*h+o*g+s*_),e[13]=-(c*h+l*g+u*_),e[14]=-(d*h+f*g+p*_),e[15]=1,e)})(this.view,this.pos,this.target,_),Math.abs(this.roll)>1e-5&&(function(e,t){var n=Math.sin(t),r=Math.cos(t);return e[0]=r,e[1]=n,e[2]=0,e[3]=0,e[4]=-n,e[5]=r,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}(this.rollM,this.roll),o(this.view,this.rollM,this.view));let v=this.fov;if(i<1.3){let e=Math.tan(this.fov*Math.PI/360)*(1.3/Math.max(.35,i));v=Math.min(86,Math.atan(e)*360/Math.PI)}d(this.proj,v*Math.PI/180,Math.max(i,.2),.12,5200),o(this.viewProj,this.proj,this.view),function(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}(this.invViewProj,this.viewProj)}groundClamp(e,t,n){let r=-e[2]/R.ZC;if(r>0&&r<1.02){let i=e[0]-t.xb,a=N(r,0,1),o=en(Math.max(.5,i),a)+n;e[1]<o&&(e[1]=o)}e[1]<1.6&&(e[1]=1.6),e[0]<t.xb+5&&e[0]>t.xb-90&&e[1]<2.2&&(e[1]=2.2)}},es=new Set([`KeyA`,`KeyD`,`KeyW`,`KeyS`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`]),ts=40,ns=class{els;enabled=!1;keys=new Set;jumpBuffer=0;stickX=0;stickY=0;stickPointer=null;padJumpHeld=!1;padPauseHeld=!1;padPause=!1;smoothedCarve=0;smoothedPace=0;constructor(e){this.els=e,window.addEventListener(`keydown`,this.onKeyDown,{passive:!1}),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.clear()}),this.bindStick(),this.bindAir()}onKeyDown=e=>{e.metaKey||e.ctrlKey||e.altKey||es.has(e.code)&&this.enabled&&(e.preventDefault(),e.repeat||(this.keys.add(e.code),e.code===`Space`&&this.queueJump()))};onKeyUp=e=>{this.keys.delete(e.code)};onBlur=()=>{this.clear()};clear(){this.keys.clear(),this.stickPointer=null,this.stickX=0,this.stickY=0,this.jumpBuffer=0,this.updateKnob(0,0)}clearJump(){this.jumpBuffer=0}queueJump(){this.enabled&&(this.jumpBuffer=.15)}consumePause(){return this.padPause?(this.padPause=!1,!0):!1}bindStick(){let e=this.els.stickZone;if(!e)return;let t=t=>{let n=e.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height*.5-14,a=(t.clientX-r)/ts,o=(t.clientY-i)/ts,s=Math.hypot(a,o);s>1&&(a/=s,o/=s);let c=Math.hypot(a,o);if(c<.12)this.stickX=0,this.stickY=0;else{let e=(c-.12)/.88/c;this.stickX=a*e,this.stickY=o*e}this.updateKnob(this.stickX*ts,this.stickY*ts)};e.addEventListener(`pointerdown`,n=>{if(this.enabled){n.preventDefault(),this.stickPointer=n.pointerId;try{e.setPointerCapture(n.pointerId)}catch{}t(n)}}),e.addEventListener(`pointermove`,e=>{this.stickPointer===e.pointerId&&(e.preventDefault(),t(e))});let n=e=>{this.stickPointer===e.pointerId&&(this.stickPointer=null,this.stickX=0,this.stickY=0,this.updateKnob(0,0))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n)}updateKnob(e,t){this.els.stickKnob&&(this.els.stickKnob.style.transform=`translate(calc(-50% + ${e.toFixed(1)}px), calc(-50% + ${t.toFixed(1)}px))`)}bindAir(){let e=this.els.airBtn;if(!e)return;let t=t=>{t.preventDefault(),this.enabled&&(e.classList.add(`is-down`),this.queueJump())},n=()=>e.classList.remove(`is-down`);e.addEventListener(`pointerdown`,t),e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`pointerleave`,n)}sample(e,t){if(this.padPause=!1,!this.enabled)return this.smoothedCarve=I(this.smoothedCarve,0,12,e),this.smoothedPace=I(this.smoothedPace,0,12,e),{carve:0,pace:0,jump:!1};let n=0,r=0;(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&(n+=1),(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&--n,(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&(r+=1),(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&--r;let i=0,a=0;try{let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e){if(!t||!t.connected)continue;let e=t.axes[0]??0,n=t.axes[1]??0,r=Math.hypot(e,n);if(r>.14){let t=Math.min(1,(r-.14)/.8)/r;i=-e*t,a=-n*t}let o=!!t.buttons[0]?.pressed;o&&!this.padJumpHeld&&this.queueJump(),this.padJumpHeld=o;let s=!!(t.buttons[9]?.pressed||t.buttons[8]?.pressed);s&&!this.padPauseHeld&&(this.padPause=!0),this.padPauseHeld=s;break}}catch{}let o=N(n-this.stickX+i,-1,1),s=N(r-this.stickY+a,-1,1);this.smoothedCarve=I(this.smoothedCarve,o,16,e),this.smoothedPace=I(this.smoothedPace,s,14,e),Math.abs(o)<.01&&Math.abs(this.smoothedCarve)<.005&&(this.smoothedCarve=0),Math.abs(s)<.01&&Math.abs(this.smoothedPace)<.005&&(this.smoothedPace=0);let c=!1;return this.jumpBuffer>0?(c=!0,this.jumpBuffer=0):this.jumpBuffer=Math.max(0,this.jumpBuffer-e),{carve:this.smoothedCarve,pace:this.smoothedPace,jump:c}}},rs=class{gl;max;additive;vao;vbo;data;items=[];recycled=[];count=0;constructor(e,t,n){this.gl=e,this.max=t,this.additive=n,this.data=new Float32Array(t*8);let r=e.createVertexArray(),i=e.createBuffer();if(!r||!i)throw Error(`Could not create particle buffers`);this.vao=r,this.vbo=i,e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,32,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,32,12),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,32,16),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,32,20),e.bindVertexArray(null)}clear(){for(let e=0;e<this.items.length;e++)this.recycled.push(this.items[e]);this.items.length=0,this.count=0}spawn(e){if(this.items.length>=this.max){let t=Math.random()*this.items.length|0;this.recycled.push(this.items[t]),this.items[t]=this.recycled.pop(),this.init(this.items[t],e);return}let t=this.recycled.pop()??{};this.init(t,e),this.items.push(t)}init(e,t){e.x=t.x,e.y=t.y,e.z=t.z,e.vx=t.vx,e.vy=t.vy,e.vz=t.vz,e.age=0,e.life=t.life,e.s0=t.s0,e.s1=t.s1,e.a0=t.a0??.6;let n=t.color??[.82,.92,.95];e.r=n[0],e.g=n[1],e.b=n[2],e.drag=t.drag??.8,e.grav=t.grav??-1.4,e.fadeIn=t.fadeIn??.12,e.fadePow=t.fadePow??1}rebaseZ(e){for(let t=0;t<this.items.length;t++)this.items[t].z+=e}update(e){let t=0;for(let n=0;n<this.items.length;n++){let r=this.items[n];if(r.age+=e,r.age>=r.life){this.recycled.push(r);continue}let i=Math.exp(-r.drag*e);r.vx*=i,r.vy=r.vy*i+r.grav*e,r.vz*=i,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,this.items[t++]=r}this.items.length=t,this.count=t}fill(e=0){let t=this.data,n=0;for(let r=0;r<this.items.length;r++){let i=this.items[r],a=i.age/i.life,o=a**.62,s=P(i.s0,i.s1,o),c=i.a0;this.additive?c*=(1-a)*(1-a*.3):c*=F(0,i.fadeIn,a)*(1-a**+i.fadePow),t[n++]=i.x,t[n++]=i.y,t[n++]=i.z+e,t[n++]=s,t[n++]=c,t[n++]=i.r,t[n++]=i.g,t[n++]=i.b}this.count=this.items.length,this.count>0&&(this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vbo),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,t,0,n))}draw(e){if(this.count<=0)return;let t=this.gl;this.additive?(t.blendFunc(t.ONE,t.ONE),e.f(`uSoft`,.35)):(t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),e.f(`uSoft`,1)),t.bindVertexArray(this.vao),t.drawArrays(t.POINTS,0,this.count)}},is=class{mist;glint;zOffset=0;rng=et(29150);constructor(e){this.mist=new rs(e,3200,!1),this.glint=new rs(e,620,!0)}clear(){this.mist.clear(),this.glint.clear(),this.rng=et(29150)}resetRng(){this.rng=et(29150)}update(e){this.mist.update(e),this.glint.update(e)}fill(){this.mist.fill(this.zOffset),this.glint.fill(this.zOffset)}rebaseZ(e){this.mist.rebaseZ(e),this.glint.rebaseZ(e)}rand(){return this.rng()}emitGlint(e,t,n,r,i,a,o,s,c=1){this.glint.spawn({x:e,y:t,z:n,vx:r,vy:i,vz:a,life:o,s0:s,s1:s*.3,a0:.62*c,color:[1.7,1.15,.66],drag:.5,grav:-3.6,fadePow:1.2})}emitCrest(e,t){let n=e.inBarrel?e.barrel:0,r=Math.round(t*(195+60*n)+this.rand());for(let t=0;t<r;t++){let t=2.5+this.rand()**1.65*28;if(rn(t,e.time)<.32)continue;let n=.64+this.rand()*.34,r=an(t,R.V_FACE_END+n*(1-R.V_FACE_END),e.time),i=(this.rand()-.5)*1.8,a=(this.rand()-.5)*1.2,o=(this.rand()-.5)*1.4,s=e.xb+t+i,c=r.y+a+.2,l=r.z+o;this.mist.spawn({x:s,y:c,z:l,vx:.4+this.rand()*3.4,vy:1.4+this.rand()*4.2,vz:1+this.rand()*3.8,life:.8+this.rand()*.7,s0:.035+this.rand()*.045,s1:.16+this.rand()*.18,a0:.1+this.rand()*.08,color:[.78+this.rand()*.12,.9,.94],drag:.75,grav:-1.15,fadePow:1.35}),this.rand()<.18&&this.emitGlint(s,c,l,.5+this.rand()*3.2,2+this.rand()*4,.8+this.rand()*3,.6+this.rand()*.9,.02+this.rand()*.018,1)}let i=Math.round(t*(280+60*n)+this.rand());for(let t=0;t<i;t++){let t=2+this.rand()**1.35*29;if(rn(t,e.time)<.38)continue;let n=.94+this.rand()*.07,r=an(t,R.V_FACE_END+n*(1-R.V_FACE_END),e.time);this.mist.spawn({x:e.xb+t+(this.rand()-.5)*2,y:r.y+.02+this.rand()*.4,z:r.z-.1+(this.rand()-.5)*.5,vx:-.4+this.rand()*2.4,vy:0+this.rand()*1,vz:-1.4-this.rand()*1.8,life:.45+this.rand()*.4,s0:.03+this.rand()*.022,s1:.1+this.rand()*.09,a0:.2+this.rand()*.12,color:[.96,.93,.86],drag:.45,grav:-1.2,fadeIn:.16,fadePow:1.25})}let a=Math.round(t*(140+40*n)+this.rand());for(let t=0;t<a;t++){let t=3.5+this.rand()**1.3*24;if(rn(t,e.time)<.35)continue;let n=an(t,1,e.time);this.mist.spawn({x:e.xb+t+(this.rand()-.5)*1.6,y:n.y+.05-this.rand()*.25,z:n.z+(this.rand()-.5)*.45,vx:.3+this.rand()*2,vy:-.5-this.rand()*1.4,vz:-.8-this.rand()*2,life:.4+this.rand()*.4,s0:.024+this.rand()*.02,s1:.06+this.rand()*.07,a0:.16+this.rand()*.1,color:[.9,.96,.94],drag:.5,grav:-2.6,fadeIn:.1,fadePow:1.2})}let o=Math.round(t*(72+32*F(30,8,e.d))+this.rand()*.6);for(let t=0;t<o;t++){let t=-3+this.rand()*6.5,n=.28+this.rand()*.62,r=tn(e.xb,Math.max(.5,t),n);this.mist.spawn({x:r[0]+(this.rand()-.5)*3,y:r[1]+1+this.rand()*2.2,z:r[2]+1.2+this.rand()*2.2,vx:1.2+this.rand()*4.8,vy:2+this.rand()*4.8,vz:1.4+this.rand()*4.2,life:1.5+this.rand()*1.4,s0:.1+this.rand()*.12,s1:.5+this.rand()*.62,a0:.16+this.rand()*.18,color:[.82,.92,.94],drag:.6,grav:-1.6,fadePow:1.3}),this.rand()<.11&&this.emitGlint(r[0],r[1]+2,r[2]+2,1.5+this.rand()*4,2.5+this.rand()*4.5,1.2+this.rand()*3.5,.7+this.rand()*.9,.022+this.rand()*.02,.8)}}emitRail(e,t,n){if(e.mode===`air`||e.mode===`wipe`)return;let r=N((e.vx-7)/18,0,1),i=e.inBarrel?e.barrel:0,a=52+r*85+Math.abs(n)*180+i*45,o=Math.round(t*a+this.rand()*.7),s=tn(e.xb,e.d,e.p),c=Math.round(t*(30+r*50)+this.rand()*.6);for(let e=0;e<c;e++){let e=-.9-this.rand()*1.4,t=(this.rand()-.5)*.5+.12;this.mist.spawn({x:s[0]+e,y:s[1]+.05+this.rand()*.1,z:s[2]+t,vx:-1-this.rand()*1.4,vy:.25+this.rand()*.5,vz:.15+this.rand()*.4,life:1.1+this.rand()*.9,s0:.06+this.rand()*.06,s1:.38+this.rand()*.42,a0:.028+this.rand()*.03,color:[.82,.93,.95],drag:1.1,grav:-.2,fadeIn:.16,fadePow:1.35})}if(!(o<=0)){o=Math.min(o,9);for(let e=0;e<o;e++){let e=-.45-this.rand()*.85,t=(n>=0?-1:1)*(.1+this.rand()*.45)+.2,i=s[0]+e+(this.rand()-.5)*.35,a=s[1]+.12+this.rand()*.25,o=s[2]+t+(this.rand()-.5)*.25,c=.55+Math.abs(n)*.9+r*.5;this.mist.spawn({x:i,y:a,z:o,vx:-2.2-this.rand()*3.4*c,vy:1+this.rand()*2.8*c,vz:1.1+this.rand()*2.6*c,life:.5+this.rand()*.65,s0:.02+this.rand()*.025,s1:.07+this.rand()*.11,a0:.12+this.rand()*.12,color:[.84,.93,.95],drag:.65,grav:-2.2,fadeIn:.08,fadePow:1.1}),this.rand()<.1+Math.abs(n)*.2&&this.emitGlint(i,a+.1,o,-1.8-this.rand()*3.2,1.6+this.rand()*3.4*c,1+this.rand()*2.6,.45+this.rand()*.55,.012+this.rand()*.012,.9)}}}emitWake(e,t,n,r,i,a,o,s){let c=N(a/32,0,1),l=36+c*150+s*110,u=Math.round(o*l+this.rand()*.6);if(u<=0)return;u=Math.min(u,9);let d=-i;for(let a=0;a<u;a++){let a=1+this.rand()*.7,o=(this.rand()-.5)*(.5+c*1.3),l=e-r*a+d*o,u=n-i*a+r*o;this.mist.spawn({x:l,y:t+.06+this.rand()*.14,z:u,vx:-r*(.6+this.rand()*1.6+c)+d*o*1.5,vy:.25+this.rand()*(.7+c*.9),vz:-i*(.6+this.rand()*1.6+c)+r*o*1.5,life:.45+this.rand()*.7,s0:.04+this.rand()*.05,s1:.09+this.rand()*.14+s*.11,a0:.13+this.rand()*.13+s*.07,color:[.9,.97,.98],drag:1.3,grav:-.15,fadeIn:.14,fadePow:1.4}),this.rand()<.08+s*.22&&this.emitGlint(l,t+.14,u,-r*1.2+(this.rand()-.5)*1.8,.9+this.rand()*1.9,-i*1.2+(this.rand()-.5)*1.8,.35+this.rand()*.45,.014+this.rand()*.012,.9)}}burstJump(e){let t=tn(e.xb,e.d,e.p);for(let e=0;e<14;e++){let e=this.rand()*Math.PI*2,n=1.2+this.rand()*2.4;this.mist.spawn({x:t[0]+Math.cos(e)*.3,y:t[1]+.15,z:t[2]+Math.sin(e)*.3,vx:Math.cos(e)*n-1.2,vy:1.2+this.rand()*1.8,vz:Math.sin(e)*n+.8,life:.5+this.rand()*.4,s0:.08,s1:.42+this.rand()*.25,a0:.32,color:[.84,.93,.95],drag:.8,grav:-2.5})}}burstLand(e,t){let n=tn(e.xb,e.d,e.p),r=34+Math.round(t*34);for(let e=0;e<r;e++){let e=this.rand()*Math.PI*2,t=1.8+this.rand()*4.4;this.mist.spawn({x:n[0]+Math.cos(e)*.4,y:n[1]+.15+this.rand()*.3,z:n[2]+Math.sin(e)*.35,vx:Math.cos(e)*t-1.6,vy:1.4+this.rand()*3.6,vz:Math.sin(e)*t+1.3,life:.6+this.rand()*.7,s0:.1+this.rand()*.08,s1:.5+this.rand()*.5,a0:.28+this.rand()*.22,color:[.84,.93,.95],drag:.8,grav:-2.2,fadePow:1.2})}for(let e=0;e<20;e++){let e=this.rand()*Math.PI*2,t=2+this.rand()*4;this.emitGlint(n[0],n[1]+.3,n[2],Math.cos(e)*t,2+this.rand()*3.8,Math.sin(e)*t+1.2,.5+this.rand()*.7,.02+this.rand()*.018,1)}}burstWipe(e){let t=tn(e.xb,e.d,e.p),n=t[1]+.7+e.airY;for(let e=0;e<150;e++){let e=this.rand()*Math.PI*2,r=this.rand()*1.1-.12,i=2.2+this.rand()**.7*8.5;this.mist.spawn({x:t[0]+(this.rand()-.5)*1.6,y:n+(this.rand()-.5)*1.2,z:t[2]+(this.rand()-.5)*1.2,vx:Math.cos(e)*Math.cos(r)*i-2,vy:1.5+Math.abs(Math.sin(r))*i*.9,vz:Math.sin(e)*Math.cos(r)*i*.8+1.8,life:.8+this.rand()*1.5,s0:.12+this.rand()*.14,s1:.7+this.rand()*.95,a0:.26+this.rand()*.26,color:[.83,.93,.95],drag:.75,grav:-2,fadePow:1.15})}for(let e=0;e<64;e++){let e=this.rand()*Math.PI*2,r=3+this.rand()*7;this.emitGlint(t[0],n,t[2],Math.cos(e)*r-1.5,2+this.rand()*5.5,Math.sin(e)*r+1,.6+this.rand()*.9,.02+this.rand()*.022,1)}}},as=class{x=ra.x;z=ra.z;heading=ra.heading;speed=8;steer=0;y=.5;pitch=0;roll=0;boost=1;boostTime=0;boostK=0;boostTick=0;distance=0;topSpeed=0;reset(e=!0){e&&(this.x=ra.x,this.z=ra.z,this.heading=ra.heading),this.speed=8,this.steer=0,this.y=.5,this.pitch=0,this.roll=0,this.boost=1,this.boostTime=0,this.boostK=0,this.distance=0,this.topSpeed=0}triggerBoost(){return this.boost<.25||this.boostTime>0?!1:(this.boostTime=.9,this.boost-=.34,this.boostTick=0,!0)}get speedK(){return N(this.speed/30,0,1)}update(e,t,n){let r=N(t.pace,-1,1);this.steer=I(this.steer,N(t.carve,-1,1),7,e),this.boostTime>0?this.boostTime=Math.max(0,this.boostTime-e):this.boost=Math.min(1,this.boost+e*.085),this.boostK=I(this.boostK,+(this.boostTime>0),6.5,e);let i=27+15*this.boostK,a;a=r>.02?i*(.36+.64*r):r<-.02?-6.5*Math.abs(r):4,this.boostTime>0&&r>-.05&&(a=Math.max(a,i*.96)),this.speed=this.speed<a?Math.min(a,this.speed+(this.boostTime>0?22:8.6)*e):Math.max(a,this.speed-(r<-.02?15:5.2)*e);let o=Math.abs(this.speed),s=1.32*(.3+.7*N(o/13,0,1))*(1-.34*N(o/40,0,1)),c=this.speed>=-.3?1:-1;this.heading-=this.steer*s*c*e;let l=Math.cos(this.heading),u=Math.sin(this.heading),d=function(e,t){let n=!1;for(let r of di){let i=r.rx*.9,a=r.rz*.9,o=(e-r.cx)/i,s=(t-r.cz)/a,c=Math.hypot(o,s);if(c<1){let l=1/Math.max(c,1e-4);o*=l,s*=l,e=r.cx+o*i,t=r.cz+s*a,n=!0}}let r=(e-ia.cx)/ia.rx,i=(t-ia.cz)/ia.rz,a=Math.hypot(r,i);return a>1&&(r/=a,i/=a,e=ia.cx+r*ia.rx,t=ia.cz+i*ia.rz,n=!0),{x:e,z:t,hit:n}}(this.x+l*this.speed*e,this.z+u*this.speed*e);d.hit&&(this.speed*=.55,this.boostTime=0),this.x=d.x,this.z=d.z,this.distance+=o*e,this.topSpeed=Math.max(this.topSpeed,o);let f=os(this.x,this.z,n);this.y=f.y,this.pitch=I(this.pitch,f.pitch,5,e),this.roll=I(this.roll,f.roll-this.steer*.26*N(o/18,.25,1),5.5,e)}};function os(e,t,n){let r=e*.18+t*.1-n*.9,i=e*.075+t*.2-n*.64+1.3,a=-e*.2+t*.14-n*1.15+4,o=.5+.42*Math.sin(r)+.26*Math.sin(i)+.12*Math.sin(a),s=.0756*Math.cos(r)+.0195*Math.cos(i)-.024*Math.cos(a),c=.042*Math.cos(r)+.26*.2*Math.cos(i)+.12*.14*Math.cos(a);return{y:o,pitch:Math.atan(s)*1.35,roll:-Math.atan(c)*1.35}}var ss=1/120,cs=`tidefall.world.v1`,n=e=>{let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t},G=n(`app`),us=n(`gl`),K={boot:n(`boot`),bootFill:n(`boot-fill`),bootNote:n(`boot-note`),fatal:n(`fatal`),title:n(`title`),titleBest:n(`title-best`),titleFound:n(`title-found`),btnStart:n(`btn-start`),btnHowto:n(`btn-howto`),btnSound:n(`btn-sound`),soundLabel:n(`sound-label`),btnPause:n(`btn-pause`),hud:n(`hud`),hudPlace:n(`hud-place`),scoreLabel:n(`score-label`),hudScore:n(`hud-score`),hudSub:n(`hud-sub`),compass:n(`compass`),compassTrack:n(`compass-track`),compassNorth:n(`compass-north`),compassName:n(`compass-name`),compassDist:n(`compass-dist`),compassState:n(`compass-state`),hudBarrel:n(`hud-barrel`),barrelTime:n(`barrel-time`),runToast:n(`run-toast`),toastTitle:n(`toast-title`),toastSub:n(`toast-sub`),speedVal:n(`speed-val`),speedFill:n(`speed-fill`),boostFill:n(`boost-fill`),hudHint:n(`hud-hint`),touch:n(`touch`),stickZone:n(`stick-zone`),stickKnob:n(`stick-knob`),btnAir:n(`btn-air`),airKey:n(`air-key`),howto:n(`howto`),pause:n(`pause`),btnResume:n(`btn-resume`),btnQuit:n(`btn-quit`)},ds,q,J,ec,Y=null,X,Z,tc=[],nc=null,Q=`boot`,rc=`title`,$=0,ic=0,ac=0,oc=!1,sc=!1,cc=!1,lc=!1,uc=!1,dc=1,el=0,tl=0,nl=!0,rl=0,il=0,al=0,ol=0,sl=0,cl=ci(si.golden),ll=!1,ul=null,dl=0;function eu(e){return e.waveStartX+(ut(e.time)-R.XB0)}var tu={total:0,bestWave:0,wavesCleared:0,rides:0},nu=new Set,ru={},iu=0,au=!1,ou=0,su=``,cu=``,lu=0,uu=new Map,du=new Map;function ed(e,t,n){uu.get(e)!==n&&(uu.set(e,n),t.textContent=n)}function td(e,t,n,r){let i=`${e}:${n}`;uu.get(i)!==r&&(uu.set(i,r),t.style.setProperty(n,r))}function nd(e){K.fatal.hidden=!1,K.fatal.textContent=e,K.boot.classList.add(`is-done`)}function rd(){try{localStorage.setItem(cs,JSON.stringify({bestWave:tu.bestWave,found:[...nu],spotBest:ru,muted:lc}))}catch{}}function id(){K.btnSound.setAttribute(`aria-pressed`,lc?`false`:`true`),K.soundLabel.textContent=lc?`Sound off`:`Sound on`,K.btnSound.classList.toggle(`is-muted`,lc)}function ad(){K.titleBest.textContent=tu.bestWave>0?tu.bestWave.toLocaleString(`en-US`):`—`,K.titleFound.textContent=String(nu.size)}function od(e,t,n){if(e.hidden=!t,t&&n)window.setTimeout(()=>{try{n.focus({preventScroll:!0})}catch{}},40);else if(!t){let t=document.activeElement;t&&e.contains(t)&&t.blur()}}function sd(){K.howto.hidden=!0,K.pause.hidden=!0}function cd(){cu=su=``,ou=lu=0,uu.set(`hintCls`,`hud-hint`),uu.set(`hintText`,``),K.hudHint.className=`hud-hint`,K.hudHint.textContent=``}function ld(e,t,n,r=1){r<lu&&$<ou||(su=e,cu=t,lu=r,ou=$+n)}function ud(e,t,n=3.8){K.toastTitle.textContent=e,K.toastSub.textContent=t,K.runToast.classList.add(`is-visible`),au=!0,iu=$+n}function dd(){au=!1,iu=0,K.runToast.classList.remove(`is-visible`)}function ef(){return{x:Z.x,y:Z.y,z:Z.z,heading:Z.heading,speed:Math.abs(Z.speed),boostK:Z.boostK,steer:Z.steer}}function tf(){let e=tn(X.xb,X.d,X.p),t=nc?nc.def.z:0,n=N((X.barrel-.22)/.58,0,1);return{x:e[0],y:e[1]+X.airY,z:t+e[2],heading:dl,speed:X.vx,boostK:0,steer:N(X.vp/.42,-1,1),tube:n*n*(3-2*n),minX:X.xb-3}}function nf(){return{x:Z.x,y:Z.y,z:Z.z,heading:Z.heading,pitch:Z.pitch,roll:Z.roll,lean:Z.steer,speedK:N(Math.abs(Z.speed)/32,0,1)}}function rf(){sd(),rc=Q=`title`,G.dataset.state=`title`,ec.enabled=!1,ec.clear(),ul=nc=null,dl=0,ll=!1,cd(),dd(),Z.reset(!1),Z.x=165,Z.z=182,Z.heading=ra.heading,Z.speed=8.5,Z.steer=0,Z.boost=1,Z.boostTime=0,Z.boostK=0,Z.y=os(Z.x,Z.z,$).y,Z.pitch=0,Z.roll=0,ic=0,J.clear(),J.resetRng(),J.zOffset=0,G.classList.remove(`is-barrel`),uu.set(`barrelOn`,`false`),td(`lensBarrel`,G,`--barrel`,`0.00`),td(`lensDanger`,G,`--danger`,`0.00`),cl=aa(Z.x,Z.z),Y&&(Y.setPaused(!1),Y.setScene(`title`),Y.setMuted(lc)),K.btnPause.hidden=!0,ad(),q.update(1/60,X,`title`,$,dc,oc,!0,0,ef())}function af(){sd(),tu.total=0,tu.wavesCleared=0,tu.rides=0,rc=Q=`explore`,G.dataset.state=`explore`,Z.reset(!0),dl=0,Z.y=os(Z.x,Z.z,$).y;for(let e of tc)e.armed=!0,e.restUntil=0;ul=nc=null,cd(),dd(),J.clear(),J.resetRng(),J.zOffset=0,cl=aa(Z.x,Z.z),ec.enabled=!0,ec.clear(),K.btnPause.hidden=!1,Y&&(Y.unlock().catch(()=>void 0),Y.setPaused(!1),Y.setScene(`playing`,{restartMusic:!0}),Y.setMuted(lc)),ld(sc?`Push up to ride · drag to steer · Boost to fly`:`W to ride · A/D steer · Space boost`,``,5,1),ip(),q.update(1/60,X,`explore`,$,dc,oc,!0,0,ef()),us.focus({preventScroll:!0})}function of(){(Q===`explore`||Q===`riding`||Q===`wiping`)&&(rc=Q,Q=`paused`,G.dataset.state=`paused`,ec.enabled=!1,ec.clear(),Y&&Y.setPaused(!0),od(K.pause,!0,K.btnResume))}function sf(){Q===`paused`&&(od(K.pause,!1),Q=rc,G.dataset.state=Q,ec.enabled=!0,ec.clear(),Y&&Y.setPaused(!1),el=performance.now(),tl=0,us.focus({preventScroll:!0}))}function cf(e){nu.has(e.def.id)||(nu.add(e.def.id),rd(),ad(),ud(`New break found`,`${e.def.name} · ${e.def.kind}`),Y&&Y.event({type:`exit`}))}function lf(e,t){let n=e.def;nu.has(n.id)||cf(e),nc=e,ui(n);let r=ua(n),i=N(t-n.x,r.doorFrom-n.x,r.doorTo-n.x);X.catchWave(n.x,n.section,i,Math.abs(Z.speed)),dl=Math.atan2(Math.sin(Z.heading),Math.cos(Z.heading)),J.rebaseZ(-n.z),ul=null,e.armed=!1,e.restUntil=$+7,rc=Q=`riding`,G.dataset.state=`riding`,ll=!1,tu.rides++,ec.enabled=!0,K.btnPause.hidden=!1,ip()}function uf(e){let t=nc;if(!t)return;let n=t.def,r=X.getResult(),i=e?150+Math.round(n.section*.8):0,a=r.score+i;tu.total+=a,e&&tu.wavesCleared++;let o=e&&a>tu.bestWave;o&&(tu.bestWave=a),e&&(ru[n.id]=Math.max(ru[n.id]??0,a)),rd(),ad();let s=r.wipeCause===`lip`?`Over the falls.`:r.wipeCause===`landing`?`Bad landing.`:`The foam took you.`;o&&a>0?ud(`New best wave`,`+${a.toLocaleString(`en-US`)} pts at ${n.name}`):e?ud(`Clean exit`,`${n.name} · +${i} channel bonus · ${a.toLocaleString(`en-US`)} pts`):ud(`Wipeout`,`${s} ${n.name} · ${a.toLocaleString(`en-US`)} pts`);let c=ua(n),l=tn(X.xb,X.d,X.p);nc=null,Z.x=l[0],Z.z=n.z+Math.max(l[2],c.zFront-n.z+.3),Z.heading=0,Z.speed=e?N(X.vx*.8,8,20):5,Z.steer=0,Z.boost=Math.max(Z.boost,.7),Z.boostTime=0,Z.boostK=0,Z.y=os(Z.x,Z.z,$).y,Z.pitch=0,Z.roll=0,J.rebaseZ(n.z),J.emitWake(Z.x,Z.y,Z.z,1,0,12,.06,0),ul={breakId:n.id,waveStartX:X.waveStartX,time:X.time},dl=0,t.armed=!1,t.restUntil=$+7,rc=Q=`explore`,G.dataset.state=`explore`,ec.enabled=!0,Y&&(Y.setScene(`playing`),Y.setMuted(lc)),ip()}function df(e,t){ic+=e;let n=Math.sin(ic*.33)*.42+Math.sin(ic*.11)*.2,r=ra.x+10-Z.x,i=ra.z+22-Z.z;if(Math.hypot(r,i)>85){let e=Math.atan2(i,r)-Z.heading;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;n=N(-e*1.8,-1,1)+Math.sin(ic*.5)*.18}let a={carve:n,pace:.26,jump:!1};Z.update(e,a,t);let o=Math.cos(Z.heading),s=Math.sin(Z.heading);J.emitWake(Z.x,Z.y,Z.z,o,s,Math.abs(Z.speed),e,Z.boostK),J.update(e)}function ep(e,t){let n=Z.x,r=Z.z;Z.update(e,t,$);for(let t of tc){if(!t.armed)continue;let i=da(t.def,Z.x,Z.z,n,r);if(i.catch){let n=Math.cos(Z.heading),r=Math.sin(Z.heading);J.emitWake(Z.x,Z.y,Z.z,n,r,Math.abs(Z.speed),e,Z.boostK),J.update(e),lf(t,i.x);return}i.hit&&(Z.x=i.x,Z.z=i.z,Z.speed*=.55,Z.boostTime=0,Z.y=os(Z.x,Z.z,$).y)}if(ul){let e=la(ul.breakId);if(e){let t=da({x:eu(ul),z:e.z,section:0},Z.x,Z.z,n,r,!1);t.hit&&(Z.x=t.x,Z.z=t.z,Z.speed*=.55,Z.boostTime=0,Z.y=os(Z.x,Z.z,$).y)}}let i=Math.cos(Z.heading),a=Math.sin(Z.heading);J.emitWake(Z.x,Z.y,Z.z,i,a,Math.abs(Z.speed),e,Z.boostK),J.update(e);for(let e of tc){let t=e.def,n=Math.hypot(Z.x-t.x,Z.z-t.z);if(!nu.has(t.id)&&n<t.zoneR+75&&cf(e),!e.armed&&$>=e.restUntil){let n=ua(t),r=Z.x-t.zoneX,i=Z.z-t.zoneZ;!(Z.x>n.x0-4&&Z.x<n.x1+4&&Z.z>n.zBack-4&&Z.z<n.zFront+3.4)&&Math.hypot(r,i)>t.zoneR+24&&(e.armed=!0)}}}function tp(e){switch(Y&&Y.event(e),e.type){case`jump`:J.burstJump(X),q.addTrauma(.12);break;case`land`:{let t=e.value??0,n=t>=100?t-100:t;J.burstLand(X,n),q.addTrauma(.24),ac=Math.max(ac,.3);let r=t>=100?` with a full spin`:``;ld(`Clean air ${n.toFixed(1)} s${r}`,`good`,1.8,1);break}case`barrel-enter`:q.addTrauma(.1),ll||(ll=!0,ld(`In the barrel — tap A to hold your line`,`good`,2.6,1));break;case`wipe`:q.addTrauma(.95),ac=Math.max(ac,.85),J.burstWipe(X),Q===`riding`&&(rc=Q=`wiping`,G.dataset.state=`wiping`,cd(),Y&&Y.setScene(`wiping`));break;case`exit`:J.burstLand(X,.24),q.addTrauma(.08),ac=Math.max(ac,.18)}}function np(e,t){X.mode!==`wipe`&&X.mode!==`done`&&(J.emitCrest(X,e),J.emitRail(X,e,X.mode===`ride`?t:0))}function rp(e,t){X.events.length=0,X.update(e,t);for(let e of X.events)tp(e);np(e,t.carve),J.update(e)}function ip(){if(Q===`title`||Q===`boot`)return;let e=!!nc;ed(`label`,K.scoreLabel,`Session`),ed(`score`,K.hudScore,(tu.total+(e?Math.round(X.score):0)).toLocaleString(`en-US`)),ed(`sub`,K.hudSub,tu.bestWave>0?`Best wave ${tu.bestWave.toLocaleString(`en-US`)}`:`No waves ridden yet`),ed(`place`,K.hudPlace,`Blackreach Archipelago`);let t=Math.round(e?X.vx*3.6:Math.abs(Z.speed)*3.6);ed(`speed`,K.speedVal,String(t));let n=N((e?X.vx:Math.abs(Z.speed))/42,0,1);if(td(`speedFill`,K.speedFill,`width`,`${(n*100).toFixed(1)}%`),!e){td(`boostFill`,K.boostFill,`width`,`${Math.round(N(Z.boost,0,1)*100)}%`);let e=String(Math.round(N(Z.boost,0,1)*40)/40);td(`charge`,K.btnAir,`--charge`,e)}let r=e&&X.inBarrel&&Q===`riding`;uu.get(`barrelOn`)!==String(r)&&(uu.set(`barrelOn`,String(r)),G.classList.toggle(`is-barrel`,r)),r&&ed(`barrelTime`,K.barrelTime,X.currentBarrel.toFixed(1)),td(`lensBarrel`,G,`--barrel`,(r?N(.55+X.barrel*.45,0,1):0).toFixed(2)),td(`lensDanger`,G,`--danger`,(e?N((7.4-X.d)/4.4,0,1):0).toFixed(2)),au&&$>=iu&&(au=!1,K.runToast.classList.remove(`is-visible`)),function(){let e=function(){if(nc&&(Q===`riding`||Q===`wiping`||Q===`paused`)){let e=tn(X.xb,X.d,X.p);return{x:e[0],z:nc.def.z+e[2],heading:0}}return{x:Z.x,z:Z.z,heading:Z.heading}}(),t=e.heading*180/Math.PI,n=(e,t)=>{e.style.left=`${(50+t/78*50).toFixed(1)}%`,e.style.opacity=Math.abs(t)>82?`0`:`1`},r=e=>{let n=e-t;for(;n>180;)n-=360;for(;n<-180;)n+=360;return n};n(K.compassNorth,r(-90));let i=tc[0],a=1/0;for(let t of tc){let o=t.def,s=o.zoneX-e.x,c=o.zoneZ-e.z,l=Math.hypot(s,c);l<a&&(a=l,i=t);let u=du.get(o.id);u&&(n(u,r(Math.atan2(c,s)*180/Math.PI)),u.classList.toggle(`is-near`,t===i),u.classList.toggle(`is-resting`,!t.armed))}let o=i.def,s=Math.hypot(o.x-e.x,o.z-e.z),c=s>=1e3?`${(s/1e3).toFixed(1)} km`:`${Math.max(0,Math.round(s/10)*10)} m`,l=i.armed?a<o.zoneR+30?`Drop in`:`Ready`:$<i.restUntil?`Reforming`:`Resting`;ed(`cmpName`,K.compassName,o.name),ed(`cmpDist`,K.compassDist,c),ed(`cmpState`,K.compassState,l),td(`cmpStateColor`,K.compassState,`color`,i.armed?o.accent:`rgba(243,240,228,0.55)`)}();let i=``,a=``;if(Q===`explore`){let e=!1;for(let t of tc)Math.hypot(Z.x-t.def.zoneX,Z.z-t.def.zoneZ)<t.def.zoneR+55&&!t.armed&&(e=!0);$<ou&&su?(i=su,a=cu):e&&(i=`Next set is forming — swing wide and come back`,a=``)}else e&&Q===`riding`&&(X.kickout>0||X.takeoff>0&&X.d>=6.9||(X.d<6.9?(i=sc?`Foam behind you — push up now!`:`Foam behind you — push with W`,a=X.d<4.4?`danger`:`warn`):X.d>36?(i=sc?`Racing ahead — pull back to stay in the pocket`:`Racing ahead — ease back with S to stay in the pocket`,a=`warn`):$<ou&&su&&(i=su,a=cu)));$>=ou&&(su=``);let o=`hud-hint${i?` is-visible`:``}${a?` is-${a}`:``}`;uu.get(`hintCls`)!==o&&(uu.set(`hintCls`,o),K.hudHint.className=o),ed(`hintText`,K.hudHint,i)}function ap(e){let t=Q===`paused`?rc:Q;if((t===`riding`||t===`wiping`)&&nc){let n=nc.def;ds.render(X,q,J,$,{flash:e,exposure:t===`wiping`?.92:.98,reducedMotion:oc,extraBarrel:t===`wiping`?.2:0,look:cl,rideWave:!0,waveZ:n.z,ambient:null,free:null});return}let n=ca(Z.x,Z.z);ui(n);let r=Math.hypot(q.pos[0]-n.x,q.pos[2]-n.z),i=null;if(ul&&ul.breakId===n.id&&r<1500&&(i={xb:eu(ul),time:ul.time,z:n.z,crestH:n.height}),!i&&!ul&&r<1500){let e=tc.find(e=>e.def.id===n.id);e&&e.armed&&(i={xb:n.x,time:$,z:n.z,crestH:n.height})}ds.render(X,q,J,$,{flash:e,exposure:.98,reducedMotion:oc,look:cl,rideWave:!1,ambient:i,free:nf()})}function op(){let e=window.innerWidth,t=window.innerHeight;if(!e||!t)return;let n=e<720;(n&&!sc||!n&&sc&&!cc)&&(uc||(sc=n||cc,G.dataset.touch=sc?`1`:`0`,nl=!0));let r=window.devicePixelRatio||1;(nl||e!==rl||t!==il||r!==al)&&(rl=e,il=t,al=r,nl=!1,ds.resize(e,t,r),ds.post.resize(ds.width,ds.height),dc=ds.width/Math.max(1,ds.height))}function sp(e,t){let n=tn(X.xb,X.d,X.p),r=nc?nc.def.z:0;cl=li(cl,aa(n[0],r+n[2]),1-Math.exp(-.8*e)),q.update(e,X,`explore`,$,dc,oc,!1,r,tf()),Y&&Y.update(e,X,Q===`riding`?t.carve:0),ip(),ap(0)}function cp(e){requestAnimationFrame(cp);let t=Math.min(.1,Math.max(.001,(e-el)/1e3));if(el=e,$+=t,ac=Math.max(0,ac-t*2.4),uc){ap(0);return}if(op(),Q!==`title`&&Q!==`paused`&&(ol+=Math.min(t,.25),sl++,ol>=1.5&&sl>=6)){let e=sl/ol,t=ds.dynamicScale,n=t;e<28?n=Math.max(.62,t-.1):e>54&&(n=Math.min(1,t+.06)),Math.abs(n-t)>.001&&(ds.dynamicScale=n,nl=!0),sl=ol=0}if(Q===`title`){tl+=t;let e=0;for(;tl>=ss&&e++<6;)df(ss,$),tl-=ss;tl>ss*6&&(tl=0),cl=li(cl,aa(Z.x,Z.z),1-Math.exp(-.9*t)),q.update(t,X,`title`,$,dc,oc,!1,0,ef()),X.vx=8+Math.abs(Z.speed)*.5,Y&&Y.update(t,X,0),ap(0);return}if(Q===`paused`){ap(0);return}if(Q===`explore`){let e=ec.sample(t,$);if(ec.consumePause()){of(),ap(0);return}e.jump&&Z.triggerBoost()&&(q.addTrauma(.16),Y&&Y.event({type:`jump`})),tl+=t;let n=0;for(;tl>=ss&&n++<8&&(ep(ss,e),tl-=ss,Q===`explore`););if(tl>ss*8&&(tl=0),function(e){ul&&(ul.time+=e,eu(ul)-30>Z.x+150||ca(Z.x,Z.z).id!==ul.breakId)&&(ul=null)}(t),cl=li(cl,aa(Z.x,Z.z),1-Math.exp(-.8*t)),Q===`explore`){q.update(t,X,`explore`,$,dc,oc,!1,0,ef()),X.vx=8+Math.abs(Z.speed)*.5,Y&&Y.update(t,X,N(Z.steer*.28,-.3,.3)),ip(),ap(0);return}sp(t,ec.sample(t,$));return}let n=Q===`riding`?ec.sample(t,$):{carve:0,pace:0,jump:!1};if(Q===`riding`&&ec.consumePause()){of(),ap(0);return}tl+=t*(Q===`wiping`?.5:1);let r=0;for(;tl>=ss&&r++<8&&(rp(ss,n),tl-=ss,Q!==`riding`&&Q!==`wiping`||!X.finished););tl>ss*8&&(tl=0),(Q===`riding`||Q===`wiping`)&&X.finished?(uf(Q===`riding`),tl=0,q.update(t,X,`explore`,$,dc,oc,!1,0,ef()),Y&&Y.update(t,X,0),ip(),ap(0)):sp(t,n)}(async function(){oc=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,cc=window.matchMedia(`(pointer: coarse)`).matches||(navigator.maxTouchPoints??0)>0,sc=cc||window.innerWidth<720,G.dataset.touch=sc?`1`:`0`,function(){try{let e=localStorage.getItem(cs);if(!e)return;let t=JSON.parse(e);tu.bestWave=typeof t.bestWave==`number`&&t.bestWave>0?t.bestWave:0,nu=new Set(Array.isArray(t.found)?t.found.filter(e=>!!la(e)):[]),ru=t.spotBest&&typeof t.spotBest==`object`?t.spotBest:{},lc=!!t.muted}catch{}}(),id();let e=function(){let e=new URLSearchParams(window.location.search),t=e.get(`shot`);if(!t)return null;let n={title:{t:0,targetD:13,targetP:.54,hud:!1,ui:!0,wipe:!1},hero:{t:0,targetD:13,targetP:.54,hud:!1,ui:!1,wipe:!1},explore:{t:0,targetD:13,targetP:.54,hud:!0,ui:!1,wipe:!1},spot:{t:0,targetD:13,targetP:.54,hud:!0,ui:!1,wipe:!1},ride:{t:5.2,targetD:14,targetP:.58,hud:!0,ui:!1,wipe:!1},hud:{t:8.6,targetD:8.4,targetP:.68,hud:!0,ui:!1,wipe:!1},barrel:{t:8.6,targetD:8.4,targetP:.68,hud:!1,ui:!1,wipe:!1},face:{t:5.6,targetD:26,targetP:.52,hud:!1,ui:!1,wipe:!1},wipeout:{t:4.2,targetD:4.4,targetP:.5,hud:!1,ui:!1,wipe:!0}},r={...n[t]??n.title,name:t,spotId:e.get(`at`)??`blackreach`},i=parseFloat(e.get(`t`)??``);Number.isFinite(i)&&i>=0&&i<80&&(r.t=i);let a=parseFloat(e.get(`d`)??``);Number.isFinite(a)&&a>2&&a<60&&(r.targetD=a);let o=parseFloat(e.get(`p`)??``);return Number.isFinite(o)&&o>.05&&o<.95&&(r.targetP=o),e.get(`hud`)===`1`&&(r.hud=!0),e.get(`hud`)===`0`&&(r.hud=!1),e.get(`ui`)===`1`&&(r.ui=!0),e.get(`ui`)===`0`&&(r.ui=!1),r}();uc=!!e;try{ds=new no(us,{dprCap:sc?1.3:1.6,maxPixels:sc?23e5:32e5,samples:sc?2:4})}catch(e){console.error(e),nd(`TIDEFALL needs WebGL 2. Open it in a recent browser with hardware acceleration turned on.`);return}tc=na.map(e=>({def:e,armed:!0,restUntil:0})),(X=new ei).reset(!0),Z=new as,q=new uo,J=new is(ds.gl),ec=new ns({stickZone:K.stickZone,stickKnob:K.stickKnob,airBtn:K.btnAir}),Y=new lo,function(){for(let e of na){let t=document.createElement(`i`);t.className=`compass-pip`,t.style.backgroundColor=e.accent,t.style.boxShadow=`0 0 12px ${e.accent}`,t.dataset.id=e.id,K.compassTrack.appendChild(t),du.set(e.id,t)}}(),K.btnStart.addEventListener(`click`,()=>af()),K.btnHowto.addEventListener(`click`,()=>{od(K.howto,!0,K.howto.querySelector(`.btn-primary`)??void 0)}),K.howto.querySelectorAll(`[data-close="howto"]`).forEach(e=>{e.addEventListener(`click`,()=>{od(K.howto,!1),Q===`title`&&K.btnStart.focus({preventScroll:!0})})}),K.btnSound.addEventListener(`click`,()=>{lc=!lc,id(),rd(),Y&&(Y.setMuted(lc),lc||Y.unlock().catch(()=>void 0))}),K.btnPause.addEventListener(`click`,()=>of()),K.btnResume.addEventListener(`click`,()=>sf()),K.btnQuit.addEventListener(`click`,()=>rf()),K.pause.addEventListener(`click`,e=>{e.target===K.pause&&sf()}),window.addEventListener(`keydown`,e=>{if(uc){e.code===`Escape`&&(uc=!1,G.classList.remove(`is-shot`,`with-hud`,`with-ui`),K.btnSound.style.display=``,K.btnPause.hidden=!0,rf(),K.boot.classList.add(`is-done`),el=performance.now(),tl=0);return}let t=e.target,n=!!t&&(t.tagName===`BUTTON`||t.tagName===`A`||t.tagName===`INPUT`);if(!K.howto.hidden)e.code===`Escape`&&(e.preventDefault(),od(K.howto,!1),Q===`title`&&K.btnStart.focus({preventScroll:!0}));else if(Q===`title`)e.code!==`Enter`&&e.code!==`Space`||n||(e.preventDefault(),af()),e.code===`KeyH`&&!n&&(e.preventDefault(),od(K.howto,!0,K.howto.querySelector(`.btn-primary`)??void 0));else if(Q===`explore`||Q===`riding`||Q===`wiping`)(e.code===`KeyP`||e.code===`Escape`)&&(e.preventDefault(),of());else if(Q===`paused`){let t=e.code===`Enter`&&!n;(e.code===`KeyP`||e.code===`Escape`||t)&&(e.preventDefault(),sf())}}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&!uc&&(Q===`explore`||Q===`riding`||Q===`wiping`)&&of()}),window.addEventListener(`resize`,()=>{nl=!0}),window.addEventListener(`orientationchange`,()=>{nl=!0}),us.addEventListener(`pointerdown`,()=>{Q!==`title`&&Q!==`paused`&&us.focus({preventScroll:!0})}),K.bootFill.style.width=`38%`,ds.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1),ds.post.resize(ds.width,ds.height),K.bootFill.style.width=`66%`,K.bootNote.textContent=`Charting the islands`;try{await Promise.race([Promise.all([document.fonts.load(`italic 700 96px "Bodoni Moda"`),document.fonts.load(`600 12px "Manrope"`),document.fonts.load(`800 12px "Manrope"`)]),new Promise(e=>window.setTimeout(e,1600))])}catch{}if(K.bootFill.style.width=`100%`,K.bootNote.textContent=`Paddling out`,window.__tidefall={explore:Z,ride:X,camera:q,renderer:ds,fx:J,input:ec,audio:Y,spots:tc,spot:e=>tc.find(t=>t.def.id===e),startGame:af,goTitle:rf,pauseGame:of,resumeGame:sf,catchWave:(e,t)=>{let n=tc.find(t=>t.def.id===e);n&&lf(n,t??n.def.x+24)},endSpotWave:uf,get ghost(){return ul},boost:()=>Z.triggerBoost(),setMuted:e=>{lc=e,id(),Y&&(Y.setMuted(e),e||Y.unlock().catch(()=>void 0))},get state(){return Q},get pausedFrom(){return rc},get session(){return tu},get activeSpot(){return nc},get found(){return[...nu]},get clock(){return $}},e){op(),function(e){uc=!0,G.classList.add(`is-shot`),e.hud&&G.classList.add(`with-hud`),e.ui&&G.classList.add(`with-ui`),K.boot.classList.add(`is-done`),K.btnSound.style.display=e.hud||e.ui?``:`none`,K.btnPause.hidden=!0,J.clear(),J.resetRng(),J.zOffset=0,ec.enabled=!1;let t=la(e.spotId)??na[0];if(e.name===`title`||e.name===`hero`){Q=`title`,G.dataset.state=`title`,Z.reset(!1),Z.x=165,Z.z=182,Z.heading=ra.heading,Z.speed=9,Z.steer=.1,ic=0;let e=$;for(let t=0;t<270;t++)df(1/60,e+t/60);$=e+4.5,cl=aa(Z.x,Z.z);for(let e=0;e<120;e++)q.update(1/60,X,`title`,$-2+e/60,dc,!1,!1,0,ef());q.update(1/60,X,`title`,$,dc,!1,!0,0,ef()),ap(0);return}if(e.name===`explore`||e.name===`spot`){rc=Q=`explore`,G.dataset.state=`explore`,Z.reset(),e.name===`spot`&&(Z.x=t.x-82,Z.z=t.z+134,Z.heading=Math.atan2(t.z+18-Z.z,t.x+34-Z.x),Z.speed=11,Z.steer=-.2);let n=Math.round((e.name===`spot`?1.2:2)*120);for(let t=0;t<n;t++)Z.update(1/120,{carve:e.name===`spot`?-.12:.1,pace:1,jump:!1},$+t/120);Z.y=os(Z.x,Z.z,$).y;let r=Math.cos(Z.heading),i=Math.sin(Z.heading);for(let e=0;e<36;e++){let t=1-e/36;J.emitWake(Z.x-r*Z.speed*t*.9,Z.y,Z.z-i*Z.speed*t*.9,r,i,Math.abs(Z.speed),1/36,Z.boostK),J.update(1/36)}cl=aa(Z.x,Z.z),q.update(1/60,X,`explore`,$,dc,!1,!1,0,ef());for(let e=0;e<100;e++)q.update(1/60,X,`explore`,$+e/60,dc,!1,!1,0,ef());q.update(1/60,X,`explore`,$+2,dc,!1,!0,0,ef()),ip(),ap(0);return}rc=Q=`riding`,G.dataset.state=`riding`,nc=tc.find(e=>e.def.id===t.id)??tc[0],ui(t),X.startWave(t.x,t.section),dl=0,X.d=e.targetD,X.p=e.targetP,X.vx=lt(0)+1,X.vp=0,X.startX=X.xb+X.d,$=4.2+e.t;let n=Math.round(e.t*120);for(let t=0;t<n;t++){let t=X.autoInput(e.targetD,e.targetP);if(e.wipe&&(t.pace=-1,t.carve=N((e.targetP-X.p)*3,-1,1)),X.events.length=0,X.update(1/120,t),e.wipe&&X.mode===`wipe`&&(X.wipeTimer=Math.max(X.wipeTimer,.85)),X.events.length=0,np(1/120,t.carve),J.update(1/120),!e.wipe&&(X.mode===`wipe`||X.finished))break}let r=tf();cl=aa(r.x,r.z),ip();for(let e=0;e<90;e++)q.update(1/60,X,`explore`,$-(90-e)/60,dc,!1,!1,t.z,r);q.update(1/60,X,`explore`,$,dc,!1,!0,t.z,r),ap(0)}(e);let t=ca(Z.x,Z.z),n=tc.find(e=>e.def.id===t.id);ds.render(X,q,J,$,{flash:0,exposure:.98,reducedMotion:!0,look:cl,rideWave:Q===`riding`,waveZ:nc?nc.def.z:0,ambient:Q===`riding`||!n||!n.armed?null:{xb:t.x,time:$,z:t.z,crestH:t.height},free:Q===`riding`?null:nf()}),requestAnimationFrame(()=>{ap(0),window.__ready=!0,requestAnimationFrame(cp)})}else op(),rf(),ap(0),el=performance.now(),requestAnimationFrame(cp),window.setTimeout(()=>{K.boot.classList.add(`is-done`)},180),window.setTimeout(()=>{window.__ready=!0},320)})();