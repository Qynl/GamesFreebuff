(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ua=typeof Float32Array<`u`?Float32Array:Array;function t(){var e=new ua(9);return ua!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[5]=0,e[6]=0,e[7]=0),e[0]=1,e[4]=1,e[8]=1,e}function n(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(c*E-o*k-l*T)*A,e[2]=(o*O-s*E+l*w)*A,e[3]=(i*O-r*k-a*D)*A,e[4]=(n*k-i*E+a*T)*A,e[5]=(r*E-n*O-a*w)*A,e[6]=(h*C-g*S+_*x)*A,e[7]=(g*b-m*C-_*y)*A,e[8]=(m*S-h*b+_*v)*A,e):null}function r(){var e=new ua(16);return ua!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function i(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function a(e,t,n){var r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function o(e,t,n){var r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function s(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}function c(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}var l=function(e,t,n,r,i){var a=1/Math.tan(t/2);if(e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0){var o=1/(r-i);e[10]=(i+r)*o,e[14]=2*i*r*o}else e[10]=-1,e[14]=-2*r;return e};function u(){var e=new ua(3);return ua!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function d(e,t,n){var r=new ua(3);return r[0]=e,r[1]=t,r[2]=n,r}function f(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function p(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e}function m(e,t){var n=t[0],r=t[1],i=t[2],a=n*n+r*r+i*i;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function h(e,t,n,r){var i=t[0],a=t[1],o=t[2];return e[0]=i+r*(n[0]-i),e[1]=a+r*(n[1]-a),e[2]=o+r*(n[2]-o),e}(function(){var e=u();return function(t,n,r,i,a,o){var s,c;for(n||=3,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2];return t}})(),function(){var e=function(){var e=new ua(4);return ua!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0,e[3]=0),e}();return function(t,n,r,i,a,o){var s,c;for(n||=4,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],e[3]=t[s+3],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2],t[s+3]=e[3];return t}}();function g(e,t,n,r){let i=e.createShader(t);if(!i)throw Error(`Could not create shader ${r}`);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)||`unknown error`;throw e.deleteShader(i),Error(`Shader compile failed [${r}]: ${t}`)}return i}var _=class{gl;label;program;locs=new Map;constructor(e,t,n,r){this.gl=e,this.label=r,this.program=function(e,t,n,r){let i=g(e,e.VERTEX_SHADER,t,`${r}.vert`),a=g(e,e.FRAGMENT_SHADER,n,`${r}.frag`),o=e.createProgram();if(!o)throw Error(`Could not create program`);if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.deleteShader(i),e.deleteShader(a),!e.getProgramParameter(o,e.LINK_STATUS)){let t=e.getProgramInfoLog(o)||`unknown error`;throw e.deleteProgram(o),Error(`Program link failed [${r}]: ${t}`)}return o}(e,t,n,r)}use(){return this.gl.useProgram(this.program),this}loc(e){return this.locs.has(e)||this.locs.set(e,this.gl.getUniformLocation(this.program,e)),this.locs.get(e)??null}f(e,t){return this.gl.uniform1f(this.loc(e),t),this}i(e,t){return this.gl.uniform1i(this.loc(e),t),this}v2(e,t,n){return this.gl.uniform2f(this.loc(e),t,n),this}v3(e,t,n,r){return this.gl.uniform3f(this.loc(e),t,n,r),this}v3a(e,t){return this.gl.uniform3f(this.loc(e),t[0],t[1],t[2]),this}m3(e,t){return this.gl.uniformMatrix3fv(this.loc(e),!1,t),this}m4(e,t){return this.gl.uniformMatrix4fv(this.loc(e),!1,t),this}tex(e,t,n,r){return this.gl.activeTexture(this.gl.TEXTURE0+t),this.gl.bindTexture(n,r),this.gl.uniform1i(this.loc(e),t),this}dispose(){this.gl.deleteProgram(this.program)}};function v(e,t,n,r,i,a,o=e.LINEAR){let s=e.createTexture();if(!s)throw Error(`Could not create texture`);e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,r,t,n,0,i,a,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let c=e.createFramebuffer();if(!c)throw Error(`Could not create framebuffer`);e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER);if(l!==e.FRAMEBUFFER_COMPLETE)throw Error(`Framebuffer incomplete: 0x${l.toString(16)}`);return e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),{fbo:c,tex:s,w:t,h:n}}function y(e,t){t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.tex))}function b(e){let t=parseInt(e.replace(`#`,``),16),n=(t>>16&255)/255,r=(t>>8&255)/255,i=(t&255)/255,a=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[a(n),a(r),a(i)]}function x(e,t,n,r,i,a=1,o=1,s=1){return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=r[0]*o,e[5]=r[1]*o,e[6]=r[2]*o,e[7]=0,e[8]=i[0]*s,e[9]=i[1]*s,e[10]=i[2]*s,e[11]=0,e[12]=t[0],e[13]=t[1],e[14]=t[2],e[15]=1,e}function S(e,t,n,r,i,a,o){let s=n[0],c=n[1],l=n[2],u=Math.hypot(s,c,l)||1;s/=u,c/=u,l/=u;let d=r[0]-s*(s*r[0]+c*r[1]+l*r[2]),f=r[1]-c*(s*r[0]+c*r[1]+l*r[2]),p=r[2]-l*(s*r[0]+c*r[1]+l*r[2]),m=Math.hypot(d,f,p);return m<1e-5&&(f=d=0,m=p=1),d/=m,f/=m,p/=m,x(e,t,[c*p-l*f,l*d-s*p,s*f-c*d],[s,c,l],[d,f,p],i,a,o)}var C=`#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,w=`uniform sampler2D uTex;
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
`,T=`uniform sampler2D uTex;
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
`,E=`uniform sampler2D uTex;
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
`,D=`uniform sampler2D uScene;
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
  col += vec3(1.0, 0.72, 0.44) * rays * 0.17 * (1.0 - 0.45 * uBarrel);

  // Exposure and filmic grade.
  col *= uExposure;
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
`,O=`#version 300 es
precision highp float;
precision highp sampler2D;
`,k=class{gl;hdr;bright;blur;rays;composite;halfA=null;halfB=null;quarterA=null;quarterB=null;rayTarget=null;emptyVAO;w=0;h=0;internalFormat;type;constructor(e,t){this.gl=e,this.hdr=t,this.internalFormat=t?e.RGBA16F:e.RGBA8,this.type=t?e.HALF_FLOAT:e.UNSIGNED_BYTE,this.bright=new _(e,C,O+w,`post-bright`),this.blur=new _(e,C,O+T,`post-blur`),this.rays=new _(e,C,O+E,`post-rays`),this.composite=new _(e,C,O+D,`post-composite`);let n=e.createVertexArray();if(!n)throw Error(`Could not create empty VAO`);this.emptyVAO=n}resize(e,t){if(e===this.w&&t===this.h&&this.halfA)return;this.w=e,this.h=t;let n=this.gl;y(n,this.halfA),y(n,this.halfB),y(n,this.quarterA),y(n,this.quarterB),y(n,this.rayTarget);let r=Math.max(1,Math.floor(e/2)),i=Math.max(1,Math.floor(t/2)),a=Math.max(1,Math.floor(e/4)),o=Math.max(1,Math.floor(t/4));this.halfA=v(n,r,i,this.internalFormat,n.RGBA,this.type),this.halfB=v(n,r,i,this.internalFormat,n.RGBA,this.type),this.quarterA=v(n,a,o,this.internalFormat,n.RGBA,this.type),this.quarterB=v(n,a,o,this.internalFormat,n.RGBA,this.type),this.rayTarget=v(n,a,o,this.internalFormat,n.RGBA,this.type),n.bindFramebuffer(n.FRAMEBUFFER,null)}drawInto(e,t){let n=this.gl;n.bindFramebuffer(n.FRAMEBUFFER,e.fbo),n.viewport(0,0,e.w,e.h),n.bindVertexArray(this.emptyVAO),n.drawArrays(n.TRIANGLES,0,3)}render(e,t){let n=this.gl;this.halfA&&this.halfB&&this.quarterA&&this.quarterB&&this.rayTarget&&(n.disable(n.DEPTH_TEST),n.disable(n.BLEND),n.depthMask(!1),this.bright.use().tex(`uTex`,0,n.TEXTURE_2D,e).v2(`uTexel`,1/this.w,1/this.h).f(`uThreshold`,1.18).f(`uKnee`,.5),this.drawInto(this.halfA,this.bright),this.blur.use().tex(`uTex`,0,n.TEXTURE_2D,this.halfA.tex).v2(`uDir`,1/this.halfA.w,0),this.drawInto(this.halfB,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.halfB.tex).v2(`uDir`,0,1/this.halfA.h),this.drawInto(this.halfA,this.blur),this.blur.use().tex(`uTex`,0,n.TEXTURE_2D,this.halfA.tex).v2(`uDir`,.9/this.halfA.w,0),this.drawInto(this.quarterA,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.quarterA.tex).v2(`uDir`,0,.9/this.quarterA.h),this.drawInto(this.quarterB,this.blur),this.blur.tex(`uTex`,0,n.TEXTURE_2D,this.quarterB.tex).v2(`uDir`,1/this.quarterA.w,0),this.drawInto(this.quarterA,this.blur),this.rays.use().tex(`uTex`,0,n.TEXTURE_2D,this.quarterA.tex).v2(`uSunUV`,t.sunUV[0],t.sunUV[1]).f(`uStrength`,t.rayStrength),this.drawInto(this.rayTarget,this.rays),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,this.w,this.h),this.composite.use().tex(`uScene`,0,n.TEXTURE_2D,e).tex(`uBloomA`,1,n.TEXTURE_2D,this.halfA.tex).tex(`uBloomB`,2,n.TEXTURE_2D,this.quarterA.tex).tex(`uRays`,3,n.TEXTURE_2D,this.rayTarget.tex).v2(`uRes`,this.w,this.h).f(`uTime`,t.time).f(`uExposure`,t.exposure).f(`uBarrel`,t.barrel).f(`uSpeedBlur`,t.speedBlur).f(`uDanger`,t.danger).f(`uWipe`,t.wipe).f(`uFlash`,t.flash).f(`uAspect`,this.w/Math.max(1,this.h)),n.bindVertexArray(this.emptyVAO),n.drawArrays(n.TRIANGLES,0,3),n.bindVertexArray(null),n.depthMask(!0))}dispose(){let e=this.gl;y(e,this.halfA),y(e,this.halfB),y(e,this.quarterA),y(e,this.quarterB),y(e,this.rayTarget),this.halfA=this.halfB=this.quarterA=this.quarterB=this.rayTarget=null,this.bright.dispose(),this.blur.dispose(),this.rays.dispose(),this.composite.dispose(),e.deleteVertexArray(this.emptyVAO)}},A=`precision highp float;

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
  vec3 horizon = mix(vec3(0.26, 0.42, 0.62), vec3(0.86, 0.46, 0.20), az);
  vec3 lowHaze = mix(vec3(0.36, 0.52, 0.72), vec3(0.95, 0.58, 0.30), az);
  vec3 mid = mix(vec3(0.050, 0.21, 0.56), vec3(0.22, 0.36, 0.62), az);
  vec3 zenith = vec3(0.008, 0.055, 0.25);
  // Hold the warm horizon band for the first ~10 degrees so low sky never
  // turns lavender where warm horizon and blue mid-sky would otherwise mix.
  vec3 col = mix(horizon, mid, smoothstep(0.06, 0.34, h));
  col = mix(col, zenith, smoothstep(0.18, 0.86, h));
  col = mix(col, lowHaze, exp(-h * 18.0) * 0.34);
  col += vec3(1.0, 0.55, 0.24) * az * exp(-h * 9.0) * 0.10;
  float sd = max(dot(d, sunDir), 0.0);
  col += vec3(1.0, 0.60, 0.28) * (pow(sd, 6.0) * 0.026 + pow(sd, 34.0) * 0.060 + pow(sd, 220.0) * 0.26);
  return col;
}
`,j=`uniform mat4 uInvViewProj;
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
    vec3 wispCol = mix(vec3(0.70, 0.80, 0.92), vec3(1.20, 0.94, 0.70), 0.35 + 0.65 * pow(sd, 1.6));
    col = mix(col, wispCol, wisp * 0.28);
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
    float band = smoothstep(0.11, 0.30, alt) * (1.0 - smoothstep(0.38, 0.62, alt));
    float midBand = smoothstep(0.24, 0.41, alt) * (1.0 - smoothstep(0.58, 0.84, alt));
    float billow = (fbm3(cp * 6.5 + cf.yz * 2.4) - 0.5) * 0.34;
    float puff = (fbm3(cp * 19.0 + cf.yz * 3.1 + billow * 2.0) - 0.5) * 0.15;
    float dens = cf.x + billow + puff + band * 0.085 + midBand * 0.03;
    float cover = smoothstep(0.55, 0.68, dens) * max(band, midBand * 0.45);
    // Low cloud dissolves into the warm horizon haze instead of ending on a line.
    cover *= smoothstep(0.05, 0.25, alt);

    float thick = smoothstep(0.58, 0.84, dens);
    float core = 1.0 - thick * 0.50;
    // Directional shading: compare density toward the sun for sculpted puffs.
    float light = clamp(0.46 + (dens - cfSun) * 6.0, 0.0, 1.0);
    vec3 shadeCol = mix(vec3(0.11, 0.21, 0.41), vec3(0.36, 0.48, 0.66), core);
    vec3 litCol = mix(vec3(0.93, 0.87, 0.79), vec3(1.06, 0.90, 0.72), pow(sd, 2.0));
    // Silver lining where thin cloud sits near the sun.
    float edge = smoothstep(0.525, 0.60, dens) * (1.0 - smoothstep(0.62, 0.74, dens));
    vec3 cloudCol = mix(shadeCol, litCol, clamp(light * 0.84 + core * 0.16 + 0.10 * pow(sd, 2.0), 0.0, 1.0));
    cloudCol += vec3(1.0, 0.68, 0.38) * edge * pow(sd, 4.0) * 0.40;
    cloudCol *= 1.0 + pow(sd, 10.0) * 0.10;
    // Low clouds get a cooler shaded belly so they read as volumes, not slabs.
    cloudCol = mix(cloudCol, shadeCol * 0.82, (1.0 - smoothstep(0.12, 0.36, alt)) * 0.55);
    col = mix(col, cloudCol, clamp(cover * 0.92, 0.0, 0.93));
  }

  // Sun disc, corona and wide warm scatter — kept soft so the tube opening
  // reads as warm sky and cloud instead of a white glare card.
  vec3 sunCol = vec3(1.0, 0.70, 0.40);
  float disc = smoothstep(0.99970, 0.99990, sd);
  col += sunCol * disc * 14.0;
  col += sunCol * (pow(sd, 900.0) * 1.20 + pow(sd, 110.0) * 0.14 + pow(sd, 14.0) * 0.035);

  // Blend the lower rim into the horizon haze.
  float below = smoothstep(0.0, -0.08, dir.y);
  col = mix(col, skyGradient(vec3(dir.x, 0.01, dir.z), sunDir), below);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,ee=`#version 300 es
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
`,te=`uniform vec3 uCamPos;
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

  // Layered open-ocean swell + wind ripples.
  vec3 s1 = fbmD(p * 0.016 + vec2(uTime * 0.022, -uTime * 0.030), 3);
  vec3 s2 = fbmD(p * 0.060 + vec2(-uTime * 0.045, uTime * 0.055), 2);
  vec3 s3 = vnoiseD(p * 0.55 + vec2(uTime * 0.26, -uTime * 0.18));

  vec2 g = s1.yz * 0.95 + s2.yz * 0.58 + s3.yz * 0.10;
  float ph1 = dot(p, vec2(0.18, 0.10)) - uTime * 0.90;
  float ph2 = dot(p, vec2(0.075, 0.20)) - uTime * 0.64 + 1.3;
  float ph3 = dot(p, vec2(-0.20, 0.14)) - uTime * 1.15 + 4.0;
  g += vec2(0.18, 0.10) * cos(ph1) * 0.78;
  g += vec2(0.075, 0.20) * cos(ph2) * 0.52;
  g += vec2(-0.20, 0.14) * cos(ph3) * 0.28;

  float detailFade = 1.0 / (1.0 + dist * 0.00065);
  float strength = mix(0.30, 1.15, detailFade);
  vec3 N = normalize(vec3(-g.x * strength, 1.0, -g.y * strength));

  float NoV = max(dot(N, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.008;
  R = normalize(R);
  vec3 sky = skyGradient(R, sunDir);

  // Deep water body, richer toward the camera.
  float rich = saturate(s1.x * 0.8 + 0.25);
  vec3 deep = mix(vec3(0.0015, 0.018, 0.038), vec3(0.006, 0.070, 0.100), rich);
  deep += vec3(0.012, 0.085, 0.085) * pow(max(dot(V, -sunDir) * 0.5 + 0.5, 0.0), 2.0) * 0.18;

  vec3 col = mix(deep, sky * 0.82, clamp(F * 0.86, 0.0, 1.0));

  // Sun path and sparkle.
  float sd = max(dot(R, sunDir), 0.0);
  vec3 sunCol = vec3(1.0, 0.68, 0.38);
  col += sunCol * (pow(sd, 520.0) * 4.8 + pow(sd, 76.0) * 0.42 + pow(sd, 10.0) * 0.06);

  float sparkleN = vnoise(p * 2.1 + vec2(uTime * 0.42, -uTime * 0.25));
  float sparkleN2 = vnoise(p * 6.4 - vec2(uTime * 0.6, uTime * 0.34));
  float sparkle = smoothstep(0.80, 0.96, sparkleN * 0.55 + sparkleN2 * 0.45);
  col += sunCol * sparkle * (pow(sd, 8.0) * 0.7 + pow(sd, 34.0) * 1.5) * (0.25 + 0.75 * detailFade);

  // Sparse whitecaps in the far water.
  float capN = fbm3(p * 0.085 + vec2(uTime * 0.02, -uTime * 0.03));
  float cap = smoothstep(0.82, 0.95, capN + s2.x * 0.08) * smoothstep(320.0, 40.0, dist) * 0.26;
  vec3 capCol = vec3(0.52, 0.66, 0.72) * (0.55 + 0.5 * max(dot(N, sunDir), 0.0));
  col = mix(col, capCol, cap);

  // Aerial perspective into the horizon colour.
  vec3 viewDir = normalize(vWorld - uCamPos);
  vec3 fogCol = skyGradient(normalize(vec3(viewDir.x, 0.012, viewDir.z)), sunDir) * 0.80;
  float fog = 1.0 - exp(-dist * 0.00038);
  col = mix(col, fogCol, fog);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,ne=`#version 300 es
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
`,re=`uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uBarrel;
uniform float uBreakX;

in vec3 vWorld;
in vec3 vNormal;
in vec3 vInfo;
flat in float vZone;
out vec4 outColor;

const vec3 SUN = vec3(1.0, 0.70, 0.40);

// Arc length up the face, in metres (the face runs 24 m across and 21 m up).
float arcFace(float p) {
  float y = 20.9 * pow(p, 1.85);
  float z = 24.0 * p;
  return sqrt(y * y + z * z) + 0.6 * (1.0 - p);
}

// Soft caustic light net: two warped ridge fields multiplied together.
float causticNet(vec2 p, float t) {
  vec2 w = vec2(fbm3(p * 0.42 + vec2(t * 0.03, 1.3)), fbm3(p * 0.42 + vec2(4.1, -t * 0.025)));
  float a = 1.0 - abs(2.0 * vnoise(p * 0.82 + w * 1.7 + vec2(t * 0.05, 0.0)) - 1.0);
  float b = 1.0 - abs(2.0 * vnoise(p * 0.94 - w * 1.4 + vec2(3.7, t * 0.04)) - 1.0);
  return pow(max(a * b, 0.0), 3.2);
}

vec3 foamColor(float NoL, float back, float sd, float lace) {
  float lit = clamp(0.10 + 0.60 * NoL + 0.50 * back, 0.0, 1.0);
  vec3 base = mix(vec3(0.22, 0.42, 0.52), vec3(1.04, 1.00, 0.92), lit);
  base *= 0.80 + 0.28 * lace;
  base += SUN * 0.20 * pow(sd, 6.0);
  return base;
}

void main() {
  vec3 sunDir = normalize(uSunDir);
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorld);
  float dist = length(uCamPos - vWorld);

  float zone = vZone;
  float isHeap = step(1.5, zone);
  float isLip = step(0.5, zone) * (1.0 - isHeap);
  float d = vInfo.x;
  float pv = vInfo.y;

  float NoV = max(dot(N, V), 0.0);
  float back = pow(clamp(dot(-V, sunDir), 0.0, 1.0), 2.2);
  vec3 R0 = reflect(-V, N);
  R0.y = abs(R0.y) + 0.01;
  R0 = normalize(R0);
  float sd0 = max(dot(R0, sunDir), 0.0);
  float NoL = max(dot(N, sunDir), 0.0);

  // ------------------------------------------------------------ whitewater heap
  if (isHeap > 0.5) {
    if (!gl_FrontFacing) N = -N;
    vec2 hp = vec2(d * 0.30 + uTime * 0.30, pv * 5.2 - uTime * 0.10);
    vec3 ca = fbmD(hp + vec2(1.0, 3.0), 3);
    vec3 cb = fbmD(hp * 2.6 + vec2(-uTime * 0.22, 2.4) + ca.x * 1.1, 2);
    float lace = cb.x;
    float billow = ca.x * 0.58 + cb.x * 0.42;
    float thick = smoothstep(0.36, 0.60, billow);
    float holes = smoothstep(0.44, 0.28, ca.x) * smoothstep(0.15, 0.75, pv) * 0.62;

    vec3 deep = vec3(0.004, 0.055, 0.080);
    vec3 body = mix(deep, vec3(0.010, 0.125, 0.155), clamp(0.25 + 0.45 * NoL + 0.40 * back, 0.0, 1.0));
    vec3 fcol = foamColor(NoL, back, sd0, lace) * (0.86 + 0.16 * cb.x);
    vec3 col = mix(body, fcol, clamp(thick * (1.0 - holes), 0.0, 1.0));
    float spec = pow(sd0, 80.0) * 0.22 + pow(sd0, 700.0) * 1.10;
    col += SUN * spec * (1.0 - thick * 0.86) * 0.36;

    float fogH = 1.0 - exp(-dist * 0.0007);
    col = mix(col, vec3(0.30, 0.42, 0.46), fogH * 0.22);

    outColor = vec4(max(col, 0.0), 1.0);
    return;
  }

  // ------------------------------------------------------------ clean swell
  // Arc-length parameter in metres, continuous from the trough up the face and
  // over the pitching lip, so every pattern has a true world scale.
  float sM = isLip > 0.5 ? 31.6 + pv * 27.0 : arcFace(pv);
  // Height parameter is continuous across the crest so the seam never jumps.
  float hgt = isLip > 0.5 ? 1.0 + 0.10 * pv : pv;
  float ceilBase = isLip * smoothstep(0.02, 0.30, -N.y);
  float ll = isLip * smoothstep(0.0, 0.5, pv);

  vec3 T1 = normalize(vec3(1.0, 0.0, 0.0) - N * dot(N, vec3(1.0, 0.0, 0.0)) + vec3(1e-5, 0.0, 0.0));
  vec3 T2 = normalize(cross(N, T1));

  // Organic, rounded water texture: broad swells, medium ripples, fine grain.
  vec2 q1 = vec2(d, sM) * 0.085 + vec2(uTime * 0.020, -uTime * 0.030);
  vec3 b1 = fbmD(q1, 3);
  vec2 q2 = vec2(d, sM) * 0.235 + vec2(b1.x * 0.55 - uTime * 0.030, -b1.x * 0.35 - uTime * 0.055) + vec2(4.2, 1.7);
  vec3 b2 = fbmD(q2, 2);
  vec2 q3 = vec2(d, sM) * 0.95 + vec2(b2.x * 0.70 + uTime * 0.05, -uTime * 0.10) + vec2(9.1, 5.3);
  vec3 b3 = vnoiseD(q3);

  float fade = 1.0 / (1.0 + dist * 0.020);
  float lipSoft = (1.0 - ll * 0.45 - ceilBase * 0.35) * (1.0 - isLip * 0.55 * (1.0 - smoothstep(0.0, 0.30, pv)));
  float fineW = 0.14 * (0.35 + 0.65 * fade);
  float gd = (b1.y * 0.085 * 0.50 + b2.y * 0.235 * 0.34 + b3.y * 0.95 * fineW) * lipSoft;
  float gs = (b1.z * 0.085 * 0.68 + b2.z * 0.235 * 0.46 + b3.z * 0.95 * fineW) * lipSoft;
  vec3 Nd = normalize(N - (T1 * gd + T2 * gs));

  NoL = max(dot(Nd, sunDir), 0.0);
  float wrapL = clamp((dot(Nd, sunDir) + 0.34) / 1.34, 0.0, 1.0);
  float ceil = isLip * smoothstep(0.02, 0.30, -N.y);
  NoV = max(dot(Nd, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 R = reflect(-V, Nd);
  R.y = abs(R.y) + 0.012;
  R = normalize(R);
  float sd = max(dot(R, sunDir), 0.0);
  vec3 skyRefl = skyGradient(R, sunDir);
  vec3 lipDeep = vec3(0.010, 0.085, 0.090);
  skyRefl = mix(skyRefl, lipDeep, ceil * 0.82);

  // Body colour: abyssal indigo in the trough, rich teal on the wall, luminous
  // jade in the crest and through the thin roof of the barrel.
  vec3 cDeep = vec3(0.0004, 0.004, 0.016);
  vec3 cMid  = vec3(0.0022, 0.032, 0.065);
  vec3 cTeal = vec3(0.0065, 0.110, 0.150);
  vec3 cJade = vec3(0.045, 0.34, 0.27);
  float hgtC = min(hgt, 1.0);
  vec3 body = mix(cDeep, cMid, smoothstep(0.0, 0.42, hgtC));
  body = mix(body, cTeal, smoothstep(0.28, 0.92, hgtC) * 0.96);

  // Slow drift of warmer and cooler water, plus thin bright veils inside the face.
  float drift = b1.x * 0.62 + b2.x * 0.38;
  body *= 0.86 + 0.30 * drift;
  body += cTeal * 0.15 * smoothstep(0.55, 0.86, b2.x) * smoothstep(0.18, 0.85, hgtC);

  vec3 amb = mix(vec3(0.008, 0.026, 0.042), vec3(0.070, 0.155, 0.235), 0.5 + 0.5 * Nd.y);
  vec3 col = body * (0.80 + amb * 1.05 + wrapL * 0.42);
  // Value structure: deep blue in the trough, luminous jade toward the crest.
  float depthGrad = smoothstep(0.02, 0.88, hgtC);
  col *= mix(0.56, 1.15, depthGrad);

  // Barrel roof: a smooth jade gradient that brightens where the lip thins,
  // with fine tension ribs running around the tube instead of blotchy lace.
  float roofT = smoothstep(0.04, 0.92, pv);
  vec3 roofCol = mix(vec3(0.010, 0.115, 0.135), vec3(0.070, 0.43, 0.35), roofT);
  float ribs = fbm3(vec2(d * 0.045 + sM * 0.015 + uTime * 0.008, sM * 0.36 - uTime * 0.12));
  roofCol *= 0.84 + 0.32 * ribs;
  roofCol += (cJade * 0.85 + SUN * 0.05) * smoothstep(0.52, 0.88, ribs) * (0.22 + 0.34 * roofT);
  roofCol *= 0.84 + 0.26 * back;
  col = mix(col, roofCol, ceil * 0.90);

  vec3 reflCol = mix(skyRefl * 0.80, mix(skyRefl, lipDeep, 0.45) * 0.62, ll * (1.0 - ceil));
  col = mix(col, reflCol, clamp(F * 0.30 * (1.0 - 0.72 * ceil), 0.0, 0.62));

  // Warm backlit translucency near the crest and through the pitching lip.
  float sssMask = smoothstep(0.52, 0.98, hgtC) * (0.40 + 0.42 * ll) + ll * 0.20;
  float sss = back * clamp(sssMask, 0.0, 1.2) * (0.30 + 0.70 * pow(1.0 - NoV, 1.4));
  col += (cJade * 1.15 + SUN * 0.24) * sss * 0.95 * (1.0 - 0.80 * ceil);

  // Soft caustic light net on the upper wall, fading near the lens.
  float caN = causticNet(vec2(d, sM), uTime);
  float caMask = smoothstep(0.42, 0.96, hgtC) * (1.0 - 0.55 * ceil) * smoothstep(7.0, 20.0, dist);
  col += (cJade * 1.05 + SUN * 0.08) * caN * caMask * 0.11;

  // Sunlit rim along the lip's outer edge.
  col += SUN * pow(NoL, 3.0) * ll * (0.04 + 0.26 * pv * pv) * (1.0 - ceil * 0.9);

  // Glossy sky specular and fine golden glitter combed through the ripples.
  float spec = pow(sd, 300.0) * 2.10 + pow(sd, 52.0) * 0.045 + pow(sd, 8.0) * 0.004;
  vec3 microD = vnoiseD(vec2(d, sM) * vec2(1.9, 2.6) + vec2(uTime * 0.35, -uTime * 0.28) + b2.xz * 1.2);
  float sparkle = smoothstep(0.82, 0.97, microD.x * 0.60 + b3.x * 0.40) * fade;
  float gloss = 1.0 - ceil;
  col += SUN * gloss * (spec * (0.55 + 0.45 * fade) + sparkle * (pow(sd, 22.0) * 0.70 + pow(sd, 120.0) * 1.25));

  // ------------------------------------------------------------------ foam
  vec2 fp = vec2(d, sM);
  float f1 = fbm4(fp * 0.135 + vec2(uTime * 0.22, -uTime * 0.30) + vec2(2.3, 1.1));
  float f2 = fbmD(fp * 0.42 + vec2(4.3, 8.1) + vec2(f1 * 0.85 + uTime * 0.10, -uTime * 0.36), 2).x;
  float lace = smoothstep(0.53, 0.70, f2) * (1.0 - smoothstep(0.72, 0.90, f2));
  float sheet = smoothstep(0.57, 0.77, f1 + (f2 - 0.5) * 0.36);

  // Ragged whitewater edge at the break front.
  float wwEdge = fbm3(vec2(d * 0.18 + 4.0, sM * 0.10 + uTime * 0.06));
  float ww = 1.0 - smoothstep(1.8, 5.6, d + (wwEdge - 0.5) * 3.4);
  ww *= 1.0 - isLip * 0.20;
  float whiteAmt = ww * (0.25 + 0.75 * sheet) * (0.45 + 0.55 * lace);

  // Feathered whitewater along the lip's trailing edge, broken into streaky bundles.
  float lipPatch = fbm3(vec2(d * 0.16 - uTime * 0.20, 0.0) + vec2(1.9, 0.0));
  float lipNoise = fbm3(vec2(d * 0.42 + uTime * 0.15, sM * 0.16 - uTime * 0.20));
  float lipAmt = isLip * smoothstep(0.88, 0.995, pv + (lipPatch - 0.5) * 0.20 + (lipNoise - 0.5) * 0.10);
  float bristle = fbm4(vec2(d * 0.60 + uTime * 0.16, sM * 0.30 - uTime * 0.28) + vec2(lipPatch * 1.1, 0.0));
  lipAmt *= 0.45 + 0.55 * smoothstep(0.40, 0.64, bristle);
  lipAmt *= 0.74 + 0.26 * smoothstep(0.2, 0.9, uBarrel + 0.45);

  // Soft lace on the underside of the barrel, stretched into flow lines along the tube.
  float ceilLaceN = fbmD(vec2(d * 0.105 + uTime * 0.035, sM * 0.26 - uTime * 0.10) + vec2(7.0, 3.0) + vec2(b1.x * 0.5, 0.0), 2).x;
  float ceilLace = ceil * smoothstep(0.58, 0.66, ceilLaceN) * (1.0 - smoothstep(0.70, 0.80, ceilLaceN));
  ceilLace *= smoothstep(0.08, 0.42, pv) * (1.0 - smoothstep(0.84, 0.99, pv)) * 0.08;

  // Sparse translucent curtains weeping off the lip.
  float weepN = fbm3(vec2(d * 0.34 + 6.0 + uTime * 0.02, sM * 0.085 - uTime * 0.10) + vec2(b1.x * 0.5, 0.0));
  float weep = smoothstep(0.70, 0.86, weepN) * smoothstep(0.66, 0.96, pv) * (1.0 - isLip) * (0.4 + 0.6 * smoothstep(18.0, 3.0, d));

  float foamAmt = clamp(whiteAmt + lipAmt * 0.86 + ceilLace + weep * 0.16, 0.0, 1.0);
  vec3 fcol = foamColor(NoL, back, sd, lace) * (0.92 + 0.12 * f1);
  col = mix(col, fcol, foamAmt * 0.96);

  // Aerial perspective: the far shoulder dissolves into the horizon glow so
  // it never reads as a pale slab behind the tube.
  vec3 vdir = normalize(vWorld - uCamPos);
  vec3 hdir = normalize(vec3(vdir.x, 0.03, vdir.z));
  vec3 hazeCol = skyGradient(hdir, sunDir) * 0.92;
  float hfog = smoothstep(72.0, 232.0, d);
  hfog = hfog * hfog * (3.0 - 2.0 * hfog) * 0.88;
  col = mix(col, hazeCol, hfog);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,ie=`#version 300 es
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
`,ae=`uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;

in vec3 vWorld;
in vec3 vNormal;
out vec4 outColor;

const vec3 SUN = vec3(1.0, 0.68, 0.38);

void main() {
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

  // Cool blue-teal aerial perspective, warmed only toward the sun's azimuth.
  vec3 viewDir = normalize(vWorld - uCamPos);
  float az = pow(max(dot(normalize(viewDir.xz + 1e-5), normalize(sunDir.xz + 1e-5)), 0.0), 2.0);
  vec3 coolHaze = vec3(0.17, 0.34, 0.47);
  vec3 warmHaze = vec3(0.72, 0.55, 0.40);
  vec3 fogCol = mix(coolHaze, warmHaze, az * 0.45) * 0.56;
  float fog = 1.0 - exp(-dist * 0.00024);
  float mist = smoothstep(26.0, 0.0, height) * (1.0 - exp(-dist * 0.0011));
  fog = clamp(fog + mist * 0.18, 0.0, 0.86);
  col = mix(col, fogCol, fog);

  outColor = vec4(max(col, 0.0), 1.0);
}
`,oe=`#version 300 es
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

in vec3 vWorld;
in vec3 vNormal;
in vec3 vColor;
out vec4 outColor;

const vec3 SUN = vec3(1.0, 0.72, 0.42);

void main() {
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
`,M=(e,t,n)=>e<t?t:e>n?n:e,N=(e,t,n)=>e+(t-e)*n;function P(e,t,n){if(e===t)return n<e?0:1;let r=M((n-e)/(t-e),0,1);return r*r*(3-2*r)}function F(e,t,n,r){return N(e,t,1-Math.exp(-n*r))}function et(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function tt(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function nt(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*i*(i*(i*6-15)+10),s=a*a*a*(a*(a*6-15)+10),c=tt(n,r),l=tt(n+1,r),u=tt(n,r+1),d=tt(n+1,r+1);return N(N(c,l,o),N(u,d,o),s)}function rt(e,t,n=4){let r=0,i=.5,a=0,o=e,s=t;for(let e=0;e<n;e++){r+=i*nt(o,s),a+=i;let e=(.8*o-.6*s)*2.03+17.1,t=(.6*o+.8*s)*2.03+9.2;o=e,s=t,i*=.5}return r/a}function it(e,t,n=4){let r=0,i=.5,a=0,o=e,s=t;for(let e=0;e<n;e++){let e=1-Math.abs(nt(o,s)*2-1);r+=i*e*e,a+=i;let t=(.8*o-.6*s)*2.03+11.7,n=(.6*o+.8*s)*2.03+5.3;o=t,s=n,i*=.5}return r/a}function I(e){return b(e)}var at=class{positions=[];normals=[];colors=[];indices=[];vertex(e,t,n){let r=this.positions.length/3;return this.positions.push(e[0],e[1],e[2]),this.normals.push(t[0],t[1],t[2]),this.colors.push(n[0],n[1],n[2]),r}tri(e,t,n,r,i){let a=i??ot(e,t,n),o=this.vertex(e,a,r),s=this.vertex(t,a,r),c=this.vertex(n,a,r);this.indices.push(o,s,c)}quad(e,t,n,r,i,a){let o=a??ot(e,t,n),s=this.vertex(e,o,i),c=this.vertex(t,o,i),l=this.vertex(n,o,i),u=this.vertex(r,o,i);this.indices.push(s,c,l,s,l,u)}build(){return{positions:new Float32Array(this.positions),normals:new Float32Array(this.normals),colors:new Float32Array(this.colors),indices:new Uint32Array(this.indices),indexCount:this.indices.length}}};function ot(e,t,n){let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],c=n[2]-e[2],l=i*c-a*s,u=a*o-r*c,d=r*s-i*o,f=Math.hypot(l,u,d)||1;return l/=f,u/=f,d/=f,[l,u,d]}function st(e=16,t=10){let n=[],r=[],i=[],a=[],o=e+1;for(let a=0;a<=t;a++){let o=a/t*Math.PI,s=Math.cos(o),c=Math.sin(o);for(let t=0;t<=e;t++){let a=t/e*Math.PI*2,o=Math.cos(a)*c,l=Math.sin(a)*c;n.push(o,s,l),r.push(o,s,l),i.push(1,1,1)}}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let e=n*o+t,r=e+1,i=e+o,s=i+1;a.push(e,r,i,r,s,i)}return{positions:new Float32Array(n),normals:new Float32Array(r),colors:new Float32Array(i),indices:new Uint32Array(a),indexCount:a.length}}function ct(e=72){let t=e+1,n=new Float32Array(t*t*2);for(let r=0;r<=e;r++)for(let i=0;i<=e;i++){let a=(r*t+i)*2;n[a]=i/e*2-1,n[a+1]=r/e*2-1}let r=new Uint16Array(e*e*6),i=0;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let e=n*t+a,o=e+1,s=e+t,c=s+1;r[i++]=e,r[i++]=s,r[i++]=o,r[i++]=o,r[i++]=s,r[i++]=c}return{grid:n,indices:r}}var L={H0:21,ZC:24,FACE_P:1.85,V_FACE_END:.64,O_MAX:18.5,D_MAX:11.2,D_START:13,P_START:.54,D_WIPE:2.6,D_END:176,PEEL_BASE:8.2,PEEL_GAIN:3.6,XB0:60,D_AHEAD:8.5};function lt(e){return L.PEEL_BASE+L.PEEL_GAIN*(1-Math.exp(-Math.max(e,0)/55))}function ut(e){let t=Math.max(e,0);return L.XB0+L.PEEL_BASE*t+L.PEEL_GAIN*(t-55*(1-Math.exp(-t/55)))}function dt(e){return L.H0*function(e){let t=P(-30,-3,e),n=.8+.2*P(95,28,e),r=1-.985*P(142,222,e),i=1+.03*Math.sin(e*.12+.6)+.016*Math.sin(e*.29+2);return t*n*r*i}(e)}function en(e,t){let n=M(t,0,1);return dt(e)*n**+L.FACE_P+.08*(1-n)}function tn(e,t,n){let r=M(n,0,1);return[e+t,en(t,r),-L.ZC*r]}function nn(e,t){let n=M(t,.001,.999);en(e,n);let r=(en(e+.35,n)-en(e-.35,n))/.7,i=(en(e,Math.min(1,n+.004))-en(e,Math.max(0,n-.004)))/.008,a=-r*L.ZC,o=L.ZC,s=Math.hypot(a,o,i)||1;return[a/s,o/s,i/s]}function rn(e,t){if(e<0)return 1;let n=.16+.84*P(38,6.5,e),r=1+.055*Math.sin(e*.19-t*.85+1.2)*P(5,28,e);return n*=r,M(n,.12,1.06)}function an(e,t,n){let r=dt(e);if(t<=L.V_FACE_END){let e=M(t/L.V_FACE_END,0,1);return{y:r*e**+L.FACE_P+.08*(1-e),z:-L.ZC*e}}let i=M((t-L.V_FACE_END)/(1-L.V_FACE_END),0,1),a=rn(e,n),o=M(r/L.H0,.35,1.06),s=1+.06*Math.sin(e*.27+1.2)+.035*Math.sin(e*.61-n*.6),c=L.O_MAX*a*o*s,l=L.D_MAX*a*o*(1+.055*Math.sin(e*.23+n*.7+2)),u=-L.ZC,d=-L.ZC,f=r*L.FACE_P,p=Math.hypot(d,f)||1;d/=p,f/=p;let m=u+d*2.6,h=r+f*2.6,g=u+.62*c,_=r*1.014+.12*l,v=u+c,y=r+.25-l,b=1-i,x=b*b*b,S=3*b*b*i,C=3*b*i*i,w=i*i*i;return{z:x*u+S*m+C*g+w*v,y:x*r+S*h+C*_+w*y}}var on=-30,sn=320,cn=48,ln=34,un=82;function dn(e,t){let n=26643,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint16Array(sn*un*6);for(let n=0;n<321;n++){let i=on+258*(n/sn)**1.06;for(let o=0;o<83;o++){let s=n*83+o,c,l,u;if(o<=cn){let e=o/cn;c=e*L.V_FACE_END,l=0,u=e}else{let e=(o-cn)/ln;c=L.V_FACE_END+e*(1-L.V_FACE_END),l=1,u=e}let d=an(i,c,t);r[s*3]=e+i,r[s*3+1]=d.y,r[s*3+2]=d.z,a[s*3]=i,a[s*3+1]=u,a[s*3+2]=l}}for(let e=0;e<321;e++){let t=Math.max(0,e-1),n=Math.min(320,e+1);for(let a=0;a<83;a++){let o=Math.max(0,a-1),s=Math.min(82,a+1),c=e*83+a,l=t*83+a,u=n*83+a,d=e*83+o,f=e*83+s,p=r[u*3]-r[l*3],m=r[u*3+1]-r[l*3+1],h=r[u*3+2]-r[l*3+2],g=r[f*3]-r[d*3],_=r[f*3+1]-r[d*3+1],v=r[f*3+2]-r[d*3+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.hypot(y,b,x)||1;i[c*3]=y/S,i[c*3+1]=b/S,i[c*3+2]=x/S}}let s=0;for(let e=0;e<sn;e++)for(let t=0;t<un;t++){let n=e*83+t,r=(e+1)*83+t,i=e*83+t+1,a=(e+1)*83+t+1;o[s++]=n,o[s++]=r,o[s++]=i,o[s++]=r,o[s++]=a,o[s++]=i}return{positions:r,normals:i,infos:a,indices:o,vertexCount:n,indexCount:s}}var er=-86,tr=96,nr=26;function rr(e,t,n,r){let i=M(n,0,1),a=6-29*i,o=Math.max(0,Math.sin(i*Math.PI))**.58,s=P(er,-44,t),c=1-P(.8,4.6,t),l=.12+.88*P(-58,-31,t),u=s*c*l,d=rt(t*.19+3.1+r*.42,i*3.3-r*.12+1.7,3),f=nt(t*.58-r*.55,i*8.5+r*.22+4),p=nt(t*1.4+r*.6+11,i*17-r*.35),m=(d-.42)*5.6+(f-.48)*2.4+(p-.5)*.9,h=.25+o*12.6+m*(.28+.72*o);return h=Math.max(.1,h)*u+.04,h+=u*o*1.1,h+=u*o*(1-P(-1.5,1.4,t))*10,[e+t,h,a+(f-.5)*1.6*o]}function ir(e,t){let n=2619,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=new Uint16Array(14976),s=e=>er+90.6*e/tr;for(let n=0;n<97;n++){let o=s(n);for(let c=0;c<27;c++){let l=c/nr,u=n*27+c,d=rr(e,o,l,t);r[u*3]=d[0],r[u*3+1]=d[1],r[u*3+2]=d[2],a[u*3]=o,a[u*3+1]=l,a[u*3+2]=2;let f=Math.max(0,n-1),p=Math.min(96,n+1),m=Math.max(0,c-1),h=Math.min(26,c+1),g=rr(e,s(f),l,t),_=rr(e,s(p),l,t),v=rr(e,o,m/nr,t),y=rr(e,o,h/nr,t),b=_[0]-g[0],x=_[1]-g[1],S=_[2]-g[2],C=y[0]-v[0],w=y[1]-v[1],T=y[2]-v[2],E=x*T-S*w,D=S*C-b*T,O=b*w-x*C,k=Math.hypot(E,D,O)||1;i[u*3]=E/k,i[u*3+1]=D/k,i[u*3+2]=O/k}}let c=0;for(let e=0;e<tr;e++)for(let t=0;t<nr;t++){let n=e*27+t,r=(e+1)*27+t,i=e*27+t+1,a=(e+1)*27+t+1;o[c++]=n,o[c++]=r,o[c++]=i,o[c++]=r,o[c++]=a,o[c++]=i}return{positions:r,normals:i,infos:a,indices:o,vertexCount:n,indexCount:c}}var R={wetsuit:b(`#0f202b`),wetsuitLight:b(`#1a3442`),jersey:b(`#ff5a2c`),jerseyDark:b(`#d9421f`),skin:b(`#cf956c`),hair:b(`#221812`),glove:b(`#0a141a`),stripe:b(`#7fe3d4`)},z=[.55,42,.65],ar=[.18,18,.45],or=[.1,12,.6],sr=[.2,16,.45],B=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],cr=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],lr=(e,t,n)=>[N(e[0],t[0],n),N(e[1],t[1],n),N(e[2],t[2],n)],ur=e=>Math.hypot(e[0],e[1],e[2]);function dr(e,t,n,r,i,a){let o=lr(t,n,.5),s=cr(n,t);return S(e,o,s,a,r,Math.max(.001,ur(s))*.5+r*.55,r*i)}function V(e,t,n){return{model:e,tint:t,mat:n}}var ei=[{cx:400,cz:-170,rx:250,rz:175,peak:134,seed:3.1,peaks:[[-.38,-.05,.34,.58],[.08,.12,.3,.42],[.5,-.08,.26,.34]]},{cx:900,cz:238,rx:300,rz:150,peak:76,seed:7.7,peaks:[[-.3,.05,.32,.5],[.35,-.05,.3,.35]]},{cx:1120,cz:-470,rx:380,rz:230,peak:186,seed:12.4,peaks:[[-.3,0,.34,.5],[.22,-.12,.32,.45]]},{cx:2150,cz:80,rx:560,rz:310,peak:186,seed:19.3,peaks:[[-.3,.02,.32,.46],[.25,-.05,.34,.4]]},{cx:3150,cz:-260,rx:640,rz:420,peak:220,seed:23.9,peaks:[[-.28,0,.32,.44],[.3,.08,.3,.38]]}];function ti(e,t,n){let r=Math.hypot(t,n),i=Math.atan2(n,t),a=.86+(rt(Math.cos(i)*1.9+e.seed,Math.sin(i)*1.9+e.seed*1.37,3)-.5)*.3,o=(rt(t*2.4+e.seed*2,n*2.4+e.seed*.8,3)-.5)*.2,s=1-P(a*.58,+a,r+o);if(s<=0)return-4.5-r*2;let c=it(t*1.65+e.seed,n*1.65+e.seed*.73,4),l=it(t*4.2+e.seed*1.9+3.1,n*4.2-e.seed*.6,3),u=rt(t*1.15+e.seed*.5,n*1.15+e.seed*1.3,3),d=e.peak*s*(.14+.46*c**1.15+.22*u);d+=e.peak*s*(l-.42)*.11*c**1.25;for(let[r,i,a,o]of e.peaks){let c=(t-r)/a,l=(n-i)/a,u=Math.exp(-(c*c+l*l)*1.55);d+=e.peak*o*u*.82*s}let f=(rt(t*6.2+e.seed*3,n*6.2,4)-.5)*9*s;return d+f-1.8}var ni=[{x:505,z:58,scale:.92,yaw:-.5,bob:0},{x:1040,z:172,scale:1.05,yaw:-1.15,bob:1.7},{x:1740,z:60,scale:1.1,yaw:-.85,bob:3.1}],ri=(()=>{let e=d(.985,.155,.04);return m(e,e),[e[0],e[1],e[2]]})();function ii(e){return`#version 300 es
${A}
${e}`}var ai=class{gl;post;hdr;samples;width=0;height=0;cssWidth=0;cssHeight=0;dprCap=1.6;maxPixels=32e5;useMSAA=!1;sky;ocean;wave;island;mesh;particle;shadow;emptyVAO;resolve=null;msFbo=null;msColor=null;msDepth=null;depthRB=null;oceanVAO;oceanCount;islandVAO;boatVAO;ellipsoidVAO;boardVAO;shadowVAO;waveVAO;wavePos;waveNor;waveInfo;waveIdx;waveIndexCount=0;heapVAO;heapPos;heapNor;heapInfo;heapIdx;heapIndexCount=0;frames=0;lastDrawCalls=0;constructor(e,t={}){let n=e.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1,desynchronized:!1});if(!n)throw Error(`WebGL2 is not available`);this.gl=n,this.dprCap=t.dprCap??1.6,this.maxPixels=t.maxPixels??32e5,this.hdr=!!n.getExtension(`EXT_color_buffer_float`);let r=n.getParameter(n.MAX_SAMPLES)||0;this.samples=Math.max(0,Math.min(t.samples??4,r)),this.sky=new _(n,C,ii(j),`sky`),this.ocean=new _(n,ee,ii(te),`ocean`),this.wave=new _(n,ne,ii(re),`wave`),this.island=new _(n,ie,ii(ae),`island`),this.mesh=new _(n,oe,`#version 300 es
precision highp float;
precision highp sampler2D;
`+se,`mesh`),this.particle=new _(n,ce,`#version 300 es
precision highp float;
precision highp sampler2D;
`+le,`particle`),this.shadow=new _(n,ue,`#version 300 es
precision highp float;
precision highp sampler2D;
`+de,`shadow`),this.post=new k(n,this.hdr);let i=n.createVertexArray();if(!i)throw Error(`Could not create VAO`);this.emptyVAO=i;let a=ct(72),o=n.createVertexArray(),s=n.createBuffer(),c=n.createBuffer();if(!o||!s||!c)throw Error(`Could not create ocean buffers`);n.bindVertexArray(o),n.bindBuffer(n.ARRAY_BUFFER,s),n.bufferData(n.ARRAY_BUFFER,a.grid,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,c),n.bufferData(n.ELEMENT_ARRAY_BUFFER,a.indices,n.STATIC_DRAW),n.bindVertexArray(null),this.oceanVAO=o,this.oceanCount=a.indices.length;let l=function(){let e=[],t=[],n=[],r=0;for(let i of ei){let a=new Float32Array(8701),o=new Float32Array(113),s=new Float32Array(77),c=2*i.rx/112,l=2*i.rz/76;for(let e=0;e<=112;e++){let t=e/112*2-1;o[e]=i.cx+t*i.rx}for(let e=0;e<=76;e++){let t=e/76*2-1;s[e]=i.cz+t*i.rz;for(let n=0;n<=112;n++){let r=n/112*2-1;a[e*113+n]=ti(i,r,t)}}for(let n=0;n<=76;n++)for(let r=0;r<=112;r++){let i=n*113+r,u=a[n*113+Math.max(0,r-1)],d=a[n*113+Math.min(112,r+1)],f=a[Math.max(0,n-1)*113+r],p=a[Math.min(76,n+1)*113+r],m=(r===0||r===112?1:2)*c,h=(n===0||n===76?1:2)*l,g=-(d-u)/m,_=1,v=-(p-f)/h,y=Math.hypot(g,_,v)||1;g/=y,_/=y,v/=y,e.push(o[r],a[i],s[n]),t.push(g,_,v)}for(let e=0;e<76;e++)for(let t=0;t<112;t++){let i=r+e*113+t,a=i+1,o=i+113,s=o+1;n.push(i,o,a,a,o,s)}r+=8701}let i=n.length;return{positions:new Float32Array(e),normals:new Float32Array(t),indices:new Uint32Array(n),indexCount:i}}();this.islandVAO=this.makeTerrainVAO(l.positions,l.normals,l.indices,l.indexCount),this.boatVAO=this.makeColoredVAO(function(){let e=new at,t=I(`#4a231b`),n=I(`#dac9a8`),r=I(`#e8683c`),i=I(`#cdb48a`),a=I(`#b8a98f`),o=I(`#f5f0e2`),s=I(`#f0dfc2`),c=I(`#ff8a57`),l=[{x:-5.2,hw:1.05,top:.95,bot:-.2},{x:-3.4,hw:1.28,top:.86,bot:-.55},{x:-.8,hw:1.38,top:.8,bot:-.72},{x:1.8,hw:1.22,top:.86,bot:-.68},{x:3.9,hw:.78,top:1,bot:-.42},{x:5.8,hw:.06,top:1.32,bot:.25}],u=(r,i)=>{for(let a=0;a<l.length-1;a++){let o=l[a],s=l[a+1],c=i?o.top:o.bot+.22,u=i?s.top:s.bot+.22,d=i?o.bot+.22:o.bot,f=i?s.bot+.22:s.bot,p=i?n:t;e.quad([o.x,d,r*o.hw],[s.x,f,r*s.hw],[s.x,u,r*s.hw*.98],[o.x,c,r*o.hw*.98],p)}};u(1,!0),u(-1,!0),u(1,!1),u(-1,!1);for(let t=0;t<l.length-1;t++){let n=l[t],i=l[t+1];for(let t of[1,-1])e.quad([n.x,n.top-.02,t*(n.hw+.015)],[i.x,i.top-.02,t*(i.hw+.015)],[i.x,i.top-.16,t*(i.hw+.012)],[n.x,n.top-.16,t*(n.hw+.012)],r)}for(let t=0;t<l.length-1;t++){let n=l[t],r=l[t+1];e.quad([n.x,n.top,-n.hw*.94],[r.x,r.top,-r.hw*.94],[r.x,r.top,r.hw*.94],[n.x,n.top,n.hw*.94],i,[0,1,0])}e.quad([-5.2,-.2,-1.05],[-5.2,-.2,1.05],[-5.2,.95,1.05],[-5.2,.95,-1.05],t,[-1,0,0]),e.quad([-2.4,1.55,-.55],[.2,1.55,-.55],[.2,1.55,.55],[-2.4,1.55,.55],n,[0,1,0]),e.quad([-2.4,.82,.55],[.2,.82,.55],[.2,1.55,.55],[-2.4,1.55,.55],n,[0,0,1]),e.quad([-2.4,.82,-.55],[.2,.82,-.55],[.2,1.55,-.55],[-2.4,1.55,-.55],n,[0,0,-1]),e.quad([-.35,.8,-.11],[-.35,16.5,-.066],[-.35,16.5,.066],[-.35,.8,.11],a,[0,0,1]),e.quad([-.35,.8,-.11],[-.35,16.5,-.066],[-.35,16.5,.066],[-.35,.8,.11],a,[0,0,-1]),e.quad([-.35,3.2,-.09],[-6.4,3.55,-.05],[-6.4,3.55,.05],[-.35,3.2,.09],a,[0,0,1]);let d=[{y:1,back:9.3,belly:.35,panel:o},{y:4.4,back:7.9,belly:.8,panel:o},{y:8.6,back:5.6,belly:.68,panel:c},{y:12.1,back:3.2,belly:.42,panel:s},{y:15.2,back:.9,belly:.1,panel:o}];for(let t=0;t<d.length-1;t++){let n=d[t],r=d[t+1],i=[-.35,3.25+(n.y-1)*13.05/15.5,.06],a=[-.35,3.25+(r.y-1)*13.05/15.5,.06],o=[-.35-n.back,3.55+(n.y-1)*.78,.06+n.belly*.15],s=[-.35-r.back,3.55+(r.y-1)*.78,.06+r.belly*.15],c=[-.35-n.back*.5,(i[1]+o[1])*.5+.1,n.belly],l=[-.35-r.back*.5,(a[1]+s[1])*.5+.1,r.belly];e.quad(i,a,l,c,n.panel),e.quad(c,l,s,o,n.panel)}e.tri([-.2,15.9,.05],[-.2,3.6,.07],[5.2,2.2,.12],o),e.tri([-.2,11,.08],[-.2,3.6,.07],[3,2.75,.42],s);let f=e.build();for(let e=0;e<f.positions.length;e++)f.positions[e]*=.76;return f}()),this.ellipsoidVAO=this.makeColoredVAO(st(16,10)),this.boardVAO=this.makeColoredVAO(function(){let e=[],t=[],n=[],r=I(`#f6efdf`),i=I(`#ff6a3d`),a=I(`#e6d8bc`),o=I(`#143a46`),s=I(`#e2d5bc`),c=e=>{let t=M(e,0,1);return .252*Math.max(0,Math.sin(Math.PI*t**.84))**.6+.016*(1-t)**5+.003},l=e=>.17*P(.55,1,e)+.05*(1-e)**3,u=e=>{let t=M(e,0,1);return .009+.058*Math.max(0,Math.sin(Math.PI*t**.9))**.36};for(let d=0;d<=34;d++){let f=d/34,p=-1.28+2.55*f,m=c(f),h=l(f),g=u(f);for(let c=0;c<=14;c++){let l=c/14*Math.PI*2,u=Math.cos(l),d=Math.sin(l),_=m*u,v=h+g*.5*d*(.72+.28*Math.abs(d));e.push(p,v,_);let y=d>=0?.82+.3*Math.abs(d):d*.95-.12,b=u*.82,x=(f-.5)*.22,S=Math.hypot(x,y,b)||1,C;t.push(x/S,y/S,b/S),C=d>.74?Math.abs(_)<.016?s:r:d>.34?i:d>.2?o:a,n.push(C[0],C[1],C[2])}}let d=[];for(let e=0;e<34;e++)for(let t=0;t<14;t++){let n=e*15+t,r=(e+1)*15+t,i=e*15+t+1,a=(e+1)*15+t+1;d.push(n,r,i,r,a,i)}let f=I(`#102a33`),p=new at,m=(e,t,n,r,i)=>{let a=[e+i*.5,-.01,t],o=[e-i*.5,-.02,t],s=[e-i*.34,-r,t+n];p.tri(a,o,s,f),p.tri(o,a,s,f)};m(-.86,0,0,.2,.22),m(-.78,.185,.085,.14,.19),m(-.78,-.185,-.085,.14,.19);let h=p.build(),g=new Float32Array(e.length+h.positions.length);g.set(e),g.set(h.positions,e.length);let _=new Float32Array(t.length+h.normals.length);_.set(t),_.set(h.normals,t.length);let v=new Float32Array(n.length+h.colors.length);v.set(n),v.set(h.colors,n.length);let y=new Uint32Array(d.length+h.indices.length);y.set(d);let b=e.length/3;for(let e=0;e<h.indices.length;e++)y[d.length+e]=h.indices[e]+b;return{positions:g,normals:_,colors:v,indices:y,indexCount:y.length}}()),this.shadowVAO=this.makeShadowVAO();let u=this.makeWaveBuffers();this.waveVAO=u.vao,this.wavePos=u.pos,this.waveNor=u.nor,this.waveInfo=u.info,this.waveIdx=u.idx,this.heapVAO=u.heapVao,this.heapPos=u.heapPos,this.heapNor=u.heapNor,this.heapInfo=u.heapInfo,this.heapIdx=u.heapIdx,n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.disable(n.CULL_FACE)}makeColoredVAO(e){let t=this.gl,n=t.createVertexArray(),r=t.createBuffer(),i=t.createBuffer(),a=t.createBuffer(),o=t.createBuffer();if(!n||!r||!i||!a||!o)throw Error(`Could not create mesh buffers`);return t.bindVertexArray(n),t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,e.positions,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,e.normals,t.STATIC_DRAW),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,e.colors,t.STATIC_DRAW),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,3,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,o),t.bufferData(t.ELEMENT_ARRAY_BUFFER,e.indices,t.STATIC_DRAW),t.bindVertexArray(null),{vao:n,count:e.indices.length}}makeShadowVAO(){let e=this.gl,t={vertices:new Float32Array([-1,-1,1,-1,-1,1,1,1]),indices:new Uint16Array([0,1,2,2,1,3])},n=e.createVertexArray(),r=e.createBuffer(),i=e.createBuffer();if(!n||!r||!i)throw Error(`Could not create shadow buffers`);return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.vertices,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.indices,e.STATIC_DRAW),e.bindVertexArray(null),{vao:n,count:t.indices.length}}makeTerrainVAO(e,t,n,r){let i=this.gl,a=i.createVertexArray(),o=i.createBuffer(),s=i.createBuffer(),c=i.createBuffer();if(!a||!o||!s||!c)throw Error(`Could not create terrain buffers`);return i.bindVertexArray(a),i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,e,i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,0,0),i.bindBuffer(i.ARRAY_BUFFER,s),i.bufferData(i.ARRAY_BUFFER,t,i.STATIC_DRAW),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,3,i.FLOAT,!1,0,0),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,c),i.bufferData(i.ELEMENT_ARRAY_BUFFER,n,i.STATIC_DRAW),i.bindVertexArray(null),{vao:a,count:r}}makeWaveBuffers(){let e=this.gl,t=dn(0,0),n=ir(0,0),r=t=>{let n=e.createVertexArray(),r=e.createBuffer(),i=e.createBuffer(),a=e.createBuffer(),o=e.createBuffer();if(!n||!r||!i||!a||!o)throw Error(`Could not create wave buffers`);return e.bindVertexArray(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.positions.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,t.normals.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,t.infos.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,o),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.indices,e.STATIC_DRAW),e.bindVertexArray(null),{vao:n,pos:r,nor:i,info:a,idx:o}},i=r(t),a=r(n);return{vao:i.vao,pos:i.pos,nor:i.nor,info:i.info,idx:i.idx,heapVao:a.vao,heapPos:a.pos,heapNor:a.nor,heapInfo:a.info,heapIdx:a.idx}}dynamicScale=1;resize(e,t,n){let r=this.maxPixels,i=Math.min(n,this.dprCap)*this.dynamicScale,a=Math.max(2,Math.floor(e*i)),o=Math.max(2,Math.floor(t*i)),s=a*o;if(s>r){let e=Math.sqrt(r/s);a=Math.max(2,Math.floor(a*e)),o=Math.max(2,Math.floor(o*e))}if(this.cssWidth=e,this.cssHeight=t,a===this.width&&o===this.height&&this.resolve)return!1;this.width=a,this.height=o;let c=this.gl.canvas;return c.width=a,c.height=o,this.setupTargets(a,o),this.post.resize(a,o),!0}setupTargets(e,t){let n=this.gl;this.resolve&&y(n,this.resolve),this.msFbo&&n.deleteFramebuffer(this.msFbo),this.msColor&&n.deleteRenderbuffer(this.msColor),this.msDepth&&n.deleteRenderbuffer(this.msDepth),this.depthRB&&n.deleteRenderbuffer(this.depthRB),this.resolve=null,this.msFbo=null,this.msColor=null,this.msDepth=null,this.depthRB=null,this.useMSAA=!1;let r=this.hdr?n.RGBA16F:n.RGBA8,i=this.hdr?n.HALF_FLOAT:n.UNSIGNED_BYTE;if(this.resolve=v(n,e,t,r,n.RGBA,i),this.samples>=2&&this.hdr){let i=n.createFramebuffer(),a=n.createRenderbuffer(),o=n.createRenderbuffer();i&&a&&o&&(n.bindRenderbuffer(n.RENDERBUFFER,a),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,r,e,t),n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,this.samples,n.DEPTH_COMPONENT24,e,t),n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,a),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE?(this.msFbo=i,this.msColor=a,this.msDepth=o,this.useMSAA=!0):(n.deleteFramebuffer(i),n.deleteRenderbuffer(a),n.deleteRenderbuffer(o))),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}if(!this.useMSAA&&this.resolve){let r=n.createRenderbuffer();r&&(n.bindRenderbuffer(n.RENDERBUFFER,r),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,e,t),n.bindFramebuffer(n.FRAMEBUFFER,this.resolve.fbo),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,r),this.depthRB=r,n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE&&n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,null)),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null)}}uploadWave(e,t,n){let r=this.gl;r.bindVertexArray(this.waveVAO),r.bindBuffer(r.ARRAY_BUFFER,this.wavePos),r.bufferSubData(r.ARRAY_BUFFER,0,e.positions),r.bindBuffer(r.ARRAY_BUFFER,this.waveNor),r.bufferSubData(r.ARRAY_BUFFER,0,e.normals),r.bindBuffer(r.ARRAY_BUFFER,this.waveInfo),r.bufferSubData(r.ARRAY_BUFFER,0,e.infos),r.bindVertexArray(null),this.waveIndexCount=e.indexCount}uploadHeap(e){let t=this.gl;t.bindVertexArray(this.heapVAO),t.bindBuffer(t.ARRAY_BUFFER,this.heapPos),t.bufferSubData(t.ARRAY_BUFFER,0,e.positions),t.bindBuffer(t.ARRAY_BUFFER,this.heapNor),t.bufferSubData(t.ARRAY_BUFFER,0,e.normals),t.bindBuffer(t.ARRAY_BUFFER,this.heapInfo),t.bufferSubData(t.ARRAY_BUFFER,0,e.infos),t.bindVertexArray(null),this.heapIndexCount=e.indexCount}render(e,l,u,f,p){let h=this.gl,g=this.width,_=this.height;if(!g||!_||!this.resolve)return;let v=l.pos,y=ri;this.uploadWave(dn(e.xb,e.time),e.xb,e.time),this.uploadHeap(ir(e.xb,e.time));let b=this.useMSAA&&this.msFbo?this.msFbo:this.resolve.fbo;h.bindFramebuffer(h.FRAMEBUFFER,b),h.viewport(0,0,g,_),h.colorMask(!0,!0,!0,!0),h.depthMask(!0),h.clearColor(.008,.03,.045,1),h.clear(h.COLOR_BUFFER_BIT|h.DEPTH_BUFFER_BIT),h.disable(h.BLEND),h.disable(h.CULL_FACE),h.disable(h.DEPTH_TEST),h.depthMask(!1),this.sky.use().m4(`uInvViewProj`,l.invViewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,f).v2(`uRes`,g,_),h.bindVertexArray(this.emptyVAO),h.drawArrays(h.TRIANGLES,0,3),h.enable(h.DEPTH_TEST),h.depthMask(!0),this.ocean.use().m4(`uViewProj`,l.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,f),h.bindVertexArray(this.oceanVAO),h.drawElements(h.TRIANGLES,this.oceanCount,h.UNSIGNED_SHORT,0),this.island.use().m4(`uViewProj`,l.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,f),h.bindVertexArray(this.islandVAO.vao),h.drawElements(h.TRIANGLES,this.islandVAO.count,h.UNSIGNED_INT,0),this.mesh.use().m4(`uViewProj`,l.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,y[0],y[1],y[2]);let C=r(),w=t();for(let e of ni)i(C),a(C,C,[e.x,.25+Math.sin(f*.55+e.bob)*.22,e.z]),s(C,C,e.yaw+Math.sin(f*.11+e.bob)*.05),c(C,C,Math.sin(f*.43+e.bob*2)*.035),o(C,C,[e.scale,e.scale,e.scale]),n(w,C),this.mesh.m4(`uModel`,C).m3(`uNormalMat`,w).v3(`uMat`,.25,24,.35).v3(`uTint`,1,1,1).f(`uEmissive`,0),h.bindVertexArray(this.boatVAO.vao),h.drawElements(h.TRIANGLES,this.boatVAO.count,h.UNSIGNED_INT,0);let T=M((e.inBarrel?e.barrel:0)+(p.extraBarrel??0),0,1.2);this.wave.use().m4(`uViewProj`,l.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uTime`,e.time).f(`uBarrel`,T).f(`uBreakX`,e.xb),h.bindVertexArray(this.waveVAO),h.drawElements(h.TRIANGLES,this.waveIndexCount,h.UNSIGNED_SHORT,0),h.bindVertexArray(this.heapVAO),h.drawElements(h.TRIANGLES,this.heapIndexCount,h.UNSIGNED_SHORT,0);let E=function(e,t){let n=[],i=tn(e.xb,e.d,e.p),a=function(e,t){let n=nn(e,t),r=1.2,i=en(e+.6,t)-en(e-.6,t),a=0,o=Math.hypot(r,i,a)||1;r/=o,i/=o,a/=o;let s=r*n[0]+i*n[1]+a*n[2];return r-=n[0]*s,i-=n[1]*s,a-=n[2]*s,o=Math.hypot(r,i,a)||1,[r/o,i/o,a/o]}(e.d,e.p),o=nn(e.d,e.p),s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=ur(s)||1;s=((e,t)=>[e[0]*t,e[1]*t,e[2]*t])(s,1/c);let l=e.mode===`ride`?M(e.vp/.42,-1,1):0,u=e.inBarrel?e.barrel:0,d=e.mode===`air`,f=e.mode===`wipe`,p=f?1-M(e.wipeTimer/1.75,0,1):0,m=l*.42+Math.sin(t*1.3)*.015,h=-l*.06+(d?-.1+M(e.vy*.015,-.22,.18):0),g=-l*.1;u>.2&&(m+=-.08*u),d&&(g+=e.spin),f&&(g+=e.spin,m+=p*e.wipeSpin*1.4,h+=p*.9);let _=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),a=e[0]*t[0]+e[1]*t[1]+e[2]*t[2],o=t[1]*e[2]-t[2]*e[1],s=t[2]*e[0]-t[0]*e[2],c=t[0]*e[1]-t[1]*e[0];return[e[0]*r+o*i+t[0]*a*(1-r),e[1]*r+s*i+t[1]*a*(1-r),e[2]*r+c*i+t[2]*a*(1-r)]},v=_(a,o,g),y=_(o,o,g),b=_(s,o,g);v=_(v,b,h),y=_(y,b,h),b=_(b,v,m),y=_(y,v,m);let C=f?Math.sin(p*Math.PI)*.55:0,w=[i[0],i[1]+.05+e.airY-C,i[2]],T=r();x(T,w,v,y,b,1,1,1);let E=[i[0]+o[0]*.055,i[1]+o[1]*.055,i[2]+o[2]*.055],D=M(1-Math.max(0,e.airY)*.14,.45,1),O=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){var g=new ua(16);return g[0]=e,g[1]=t,g[2]=n,g[3]=r,g[4]=i,g[5]=a,g[6]=o,g[7]=s,g[8]=c,g[9]=l,g[10]=u,g[11]=d,g[12]=f,g[13]=p,g[14]=m,g[15]=h,g}(v[0]*1.55*D,v[1]*1.55*D,v[2]*1.55*D,0,o[0],o[1],o[2],0,b[0]*.68*D,b[1]*.68*D,b[2]*.68*D,0,E[0],E[1],E[2],1),k=(e,t,n)=>[w[0]+v[0]*e+y[0]*t+b[0]*n,w[1]+v[1]*e+y[1]*t+b[1]*n,w[2]+v[2]*e+y[2]*t+b[2]*n],A=(e,t,n)=>[v[0]*e+y[0]*t+b[0]*n,v[1]*e+y[1]*t+b[1]*n,v[2]*e+y[2]*t+b[2]*n],j=M(.3+u*.26+(d?.16:0)+Math.abs(l)*.14-M((e.vx-16)*.012,0,.2),.16,.78),ee=u*.55,te=k(.46,.17,-.07),ne=k(-.44,.17,.07),re=k(.46,.28500000000000003,-.07),ie=k(-.44,.28500000000000003,.07),ae=1.065-j*.3,oe=k(l*.08+ee*.02-.02,ae,.03-l*.1+j*.06),se=B(k(.35+l*.04,.575-j*.1,.17+j*.08),[0,-j*.03,0]),ce=B(k(-.33,.565-j*.1,.18+j*.08),[0,-j*.03,0]),le=B(oe,A(.15-ee*.06+l*.06,.6-j*.07-ee*.08,.05-ee*.02-Math.abs(l)*.03)),ue=lr(oe,le,.6);n.push(V(S(r(),oe,A(.12,.86,.1),b,.146,.16,.12),R.wetsuit,z)),n.push(V(S(r(),ue,cr(le,oe),b,.17,.3,.128),R.wetsuit,z));let de=B(lr(oe,le,.76),A(0,0,.015));n.push(V(S(r(),de,cr(le,oe),b,.186,.205,.142),R.jersey,or));let P=B(le,A(0,0,0)),F=B(le,A(.17-ee*.04,.19,.02));n.push(V(S(r(),lr(P,F,.5),cr(F,P),b,.052,.07,.052),R.skin,ar)),n.push(V(S(r(),F,A(.08,.98,.12),b,.084,.106,.086),R.skin,ar));let et=B(F,A(-.03,.04,-.014));n.push(V(S(r(),et,A(.05,.98,.08),b,.083,.056,.083),R.hair,z)),n.push(V(S(r(),B(le,A(.07,-.03,-.15)),y,b,.062,.06,.06),R.jersey,or)),n.push(V(S(r(),B(le,A(-.03,-.03,.155)),y,b,.064,.06,.06),R.jerseyDark,or)),n.push(V(dr(r(),oe,se,.086,.92,b),R.wetsuit,z)),n.push(V(dr(r(),se,re,.066,.9,b),R.wetsuit,z)),n.push(V(dr(r(),oe,ce,.088,.92,b),R.wetsuit,z)),n.push(V(dr(r(),ce,ie,.068,.9,b),R.wetsuit,z)),n.push(V(dr(r(),lr(se,re,.5),lr(se,re,.6),.068,.9,b),R.wetsuitLight,z)),n.push(V(dr(r(),lr(ce,ie,.5),lr(ce,ie,.6),.07,.9,b),R.wetsuitLight,z)),n.push(V(S(r(),te,A(.95,.2,-.1),y,.066,.14,.055),R.glove,sr)),n.push(V(S(r(),ne,A(.95,.2,.1),y,.068,.145,.058),R.glove,sr));let tt=d?Math.sin(t*2.2)*.1:Math.sin(t*1.1)*.03,nt=B(le,A(.07,-.03,-.155)),rt=B(le,A(-.03,-.03,.16)),it=N(1,.76,u*.75)*(d?1.22:1),I=B(nt,A(.7*it+l*.08,.04+l*.16+tt,.22+l*.1-u*.05)),at=B(rt,A(-.52*it,.14-l*.14+tt*.6+(d?-.2:0),.3*it-l*.1)),ot=B(lr(nt,I,.5),A(.02,-.12,.1)),st=B(lr(rt,at,.5),A(-.1,-.12,.1));if(n.push(V(dr(r(),nt,ot,.058,.95,b),R.jersey,or)),n.push(V(dr(r(),ot,I,.045,.95,b),R.wetsuit,z)),n.push(V(dr(r(),rt,st,.06,.95,b),R.jerseyDark,or)),n.push(V(dr(r(),st,at,.047,.95,b),R.wetsuit,z)),n.push(V(S(r(),I,cr(I,ot),y,.05,.056,.043),R.skin,ar)),n.push(V(S(r(),at,cr(at,st),y,.05,.056,.043),R.skin,ar)),f){let e=Math.sin(t*13+p*8)*.25;for(let t=n.length-6;t<n.length;t++){let r=n[t].model;r[12]+=e*v[0]*.4,r[13]+=e*.25,r[14]+=e*v[2]*.4}}return{boardModel:T,shadowModel:O,parts:n}}(e,f);h.enable(h.BLEND),h.blendFunc(h.SRC_ALPHA,h.ONE_MINUS_SRC_ALPHA),h.depthMask(!1),this.shadow.use().m4(`uViewProj`,l.viewProj).m4(`uModel`,E.shadowModel),h.bindVertexArray(this.shadowVAO.vao),h.drawElements(h.TRIANGLES,this.shadowVAO.count,h.UNSIGNED_SHORT,0),h.disable(h.BLEND),h.depthMask(!0),this.mesh.use().m4(`uViewProj`,l.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,y[0],y[1],y[2]),function(e,r,i,a,o,s,c){let l=t();r.f(`uEmissive`,0).v3(`uTint`,1,1,1),r.m4(`uModel`,c.boardModel),n(l,c.boardModel),r.m3(`uNormalMat`,l),r.v3(`uMat`,.85,72,.5),e.bindVertexArray(o),e.drawElements(e.TRIANGLES,s,e.UNSIGNED_INT,0),e.bindVertexArray(i);for(let t of c.parts)r.m4(`uModel`,t.model),n(l,t.model),r.m3(`uNormalMat`,l),r.v3(`uTint`,t.tint[0],t.tint[1],t.tint[2]),r.v3(`uMat`,t.mat[0],t.mat[1],t.mat[2]),e.drawElements(e.TRIANGLES,a,e.UNSIGNED_INT,0)}(h,this.mesh,this.ellipsoidVAO.vao,this.ellipsoidVAO.count,this.boardVAO.vao,this.boardVAO.count,E),h.enable(h.BLEND),h.depthMask(!1),h.bindVertexArray(null);let D=_/(2*Math.tan(l.fov*Math.PI/360));this.particle.use().m4(`uViewProj`,l.viewProj).v3(`uCamPos`,v[0],v[1],v[2]).v3(`uSunDir`,y[0],y[1],y[2]).f(`uPointScale`,D),u.fill(),u.mist.draw(this.particle),u.glint.draw(this.particle),h.disable(h.BLEND),h.depthMask(!0),h.bindVertexArray(null),this.useMSAA&&this.msFbo&&(h.bindFramebuffer(h.READ_FRAMEBUFFER,this.msFbo),h.bindFramebuffer(h.DRAW_FRAMEBUFFER,this.resolve.fbo),h.blitFramebuffer(0,0,g,_,0,0,g,_,h.COLOR_BUFFER_BIT,h.NEAREST),h.bindFramebuffer(h.FRAMEBUFFER,null));let O=function(e,t,n,r){var i=new ua(4);return i[0]=e,i[1]=t,i[2]=n,i[3]=r,i}(v[0]+y[0]*4e3,v[1]+y[1]*4e3,v[2]+y[2]*4e3,1);(function(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e})(O,O,l.viewProj);let k=[.5,.5],A=0;if(O[3]>.001){let e=O[0]/O[3]*.5+.5,t=O[1]/O[3]*.5+.5;if(e>-.35&&e<1.35&&t>-.35&&t<1.35){k=[M(e,0,1),M(t,0,1)];let n=d(l.target[0]-v[0],l.target[1]-v[1],l.target[2]-v[2]);m(n,n);let r=M(n[0]*y[0]+n[1]*y[1]+n[2]*y[2],0,1),i=P(-.35,.12,e)*(1-P(.88,1.35,e))*P(-.35,.12,t)*(1-P(.88,1.35,t));A=P(.15,.75,r)*i}}P(7.2,2.9,e.d);let j=e.inBarrel?e.barrel:0,ee=M((e.vx-14)/14,0,1)*.65+j*.35,te=e.mode===`wipe`?M(e.wipeTimer/1.75,0,1):0;this.post.render(this.resolve.tex,{time:f,exposure:p.exposure,barrel:j,speedBlur:ee,danger:function(e){return P(6.2,2.8,e.d)}(e),wipe:te,flash:p.flash,sunUV:k,rayStrength:A}),this.frames++}dispose(){this.post.dispose()}},oi=60/82,si=oi*8,ci=oi/2,li=[[50,57,61,66,69],[47,54,57,62,66],[43,50,54,59,66],[45,52,59,61,64]],ui=[[2,12,!0],[4,12,!1],[1,12,!0],[3,24,!0],[2,12,!1],[0,12,!0],[3,12,!0],[4,24,!0],[1,24,!1],[2,12,!0],[4,12,!0],[3,24,!1],[0,24,!0],[2,12,!0],[1,12,!0],[3,24,!0]],di=e=>440*2**((e-69)/12),ea=class{ctx=null;master;comp;noiseBuffer;oceanGain;foamGain;windGain;windFilter;railGain;railFilter;barrelGain;tubeAirGain;subGain;subOsc;dangerGain;musicGain;arpBus;delay;initialized=!1;muted=!1;paused=!1;scene=`title`;nextChord=0;nextArp=0;chordIdx=0;arpStep=0;rand=et(659918);get isInitialized(){return this.initialized}get isMuted(){return this.muted}async unlock(){if(this.ensure(),this.ctx&&this.ctx.state===`suspended`&&!this.paused)try{await this.ctx.resume()}catch{}}ensure(){if(this.initialized)return;let e=window.AudioContext??window.webkitAudioContext,t;if(!e)return;try{t=new e({latencyHint:`interactive`})}catch{try{t=new e}catch{return}}this.ctx=t,this.initialized=!0;let n=Math.floor(t.sampleRate*3),r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0),a=et(24301);for(let e=0;e<n;e++)i[e]=a()*2-1;this.noiseBuffer=r,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=18,this.comp.ratio.value=4,this.comp.attack.value=.006,this.comp.release.value=.24,this.comp.connect(t.destination),this.master=t.createGain(),this.master.gain.value=this.muted?0:.86,this.master.connect(this.comp);let o=this.loopNoise(),s=t.createBiquadFilter();s.type=`lowpass`,s.frequency.value=300,s.Q.value=.45,this.oceanGain=t.createGain(),this.oceanGain.gain.value=.3,o.connect(s).connect(this.oceanGain).connect(this.master);let c=t.createOscillator();c.type=`sine`,c.frequency.value=.085;let l=t.createGain();l.gain.value=.09,c.connect(l).connect(this.oceanGain.gain),c.start();let u=t.createOscillator();u.type=`sine`,u.frequency.value=.13;let d=t.createGain();d.gain.value=60,u.connect(d).connect(s.frequency),u.start();let f=this.loopNoise(),p=t.createBiquadFilter();p.type=`bandpass`,p.frequency.value=1400,p.Q.value=.55,this.foamGain=t.createGain(),this.foamGain.gain.value=.035,f.connect(p).connect(this.foamGain).connect(this.master);let m=this.loopNoise();this.windFilter=t.createBiquadFilter(),this.windFilter.type=`bandpass`,this.windFilter.frequency.value=520,this.windFilter.Q.value=.7,this.windGain=t.createGain(),this.windGain.gain.value=.04,m.connect(this.windFilter).connect(this.windGain).connect(this.master);let h=this.loopNoise();this.railFilter=t.createBiquadFilter(),this.railFilter.type=`bandpass`,this.railFilter.frequency.value=1300,this.railFilter.Q.value=.95,this.railGain=t.createGain(),this.railGain.gain.value=.006,h.connect(this.railFilter).connect(this.railGain).connect(this.master);let g=this.loopNoise(),_=t.createBiquadFilter();_.type=`lowpass`,_.frequency.value=165,_.Q.value=1.8,this.barrelGain=t.createGain(),this.barrelGain.gain.value=0,g.connect(_).connect(this.barrelGain).connect(this.master);let v=this.loopNoise(),y=t.createBiquadFilter();y.type=`bandpass`,y.frequency.value=380,y.Q.value=.8,this.tubeAirGain=t.createGain(),this.tubeAirGain.gain.value=0,v.connect(y).connect(this.tubeAirGain).connect(this.master),this.subOsc=t.createOscillator(),this.subOsc.type=`sine`,this.subOsc.frequency.value=54,this.subGain=t.createGain(),this.subGain.gain.value=0,this.subOsc.connect(this.subGain).connect(this.master),this.subOsc.start();let b=this.loopNoise(),x=t.createBiquadFilter();x.type=`bandpass`,x.frequency.value=240,x.Q.value=1.5,this.dangerGain=t.createGain(),this.dangerGain.gain.value=0,b.connect(x).connect(this.dangerGain).connect(this.master),this.musicGain=t.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this.arpBus=t.createGain(),this.arpBus.gain.value=1,this.arpBus.connect(this.musicGain),this.delay=t.createDelay(1.2),this.delay.delayTime.value=oi*.75;let S=t.createGain();S.gain.value=.34;let C=t.createGain();C.gain.value=.42;let w=t.createBiquadFilter();w.type=`lowpass`,w.frequency.value=1900,this.arpBus.connect(this.delay),this.delay.connect(w).connect(S).connect(this.delay),w.connect(C).connect(this.musicGain)}loopNoise(){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuffer,e.loop=!0,e.start(0,this.rand()*2),e}setScene(e,t={}){this.scene=e;let n=this.ctx;if(n&&t.restartMusic&&(e===`playing`||e===`wiping`)){let e=n.currentTime;this.nextChord=e+.3,this.nextArp=e+oi,this.chordIdx=0,this.arpStep=0}}setMuted(e){if(this.muted=e,!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(e?0:.86,t,.04)}setPaused(e){this.paused=e;let t=this.ctx;t&&(e?t.suspend().catch(()=>void 0):t.resume().catch(()=>void 0))}update(e,t,n){let r=this.ctx;if(!r||this.paused)return;let i=r.currentTime,a=this.scene===`playing`||this.scene===`wiping`,o=t.inBarrel&&a?t.barrel:0,s=M((t.vx-8)/18,0,1),c=a?P(7.4,3,t.d):0,l=a&&t.mode===`ride`?Math.abs(n):0;this.railFilter.frequency.setTargetAtTime(950+l*1350+s*380,i,.07),this.railGain.gain.setTargetAtTime(a?.008+l*.125+s*.035:.004,i,.07),this.windFilter.frequency.setTargetAtTime(430+s*520,i,.22),this.windGain.gain.setTargetAtTime(a?.032+s*.115:.045,i,.22),this.barrelGain.gain.setTargetAtTime(a?.035+o*.52:0,i,.12),this.tubeAirGain.gain.setTargetAtTime(a?o*.2:0,i,.12),this.subGain.gain.setTargetAtTime(a?o*.15:0,i,.15),this.subOsc.frequency.setTargetAtTime(53+o*9,i,.2),this.dangerGain.gain.setTargetAtTime(a?c*.17:0,i,.16),this.foamGain.gain.setTargetAtTime(.03+s*.025+o*.075+c*.05,i,.2);let u=a?this.scene===`wiping`?.28:t.inBarrel?.6:.92:0;if(this.musicGain.gain.setTargetAtTime(u,i,.35),a){let e=0;for(;this.nextChord<i+.4&&e++<4;)this.scheduleChord(this.chordIdx,this.nextChord),this.chordIdx=(this.chordIdx+1)%li.length,this.nextChord+=si;for(e=0;this.nextArp<i+.16&&e++<8;)this.scheduleArp(this.arpStep,this.nextArp),this.arpStep++,this.nextArp+=ci}}scheduleChord(e,t){let n=this.ctx;if(!n)return;let r=li[e],i=n.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(1,t+1.7),i.gain.setValueAtTime(1,t+si),i.gain.exponentialRampToValueAtTime(1e-4,t+si+2.2);let a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(560,t),a.frequency.linearRampToValueAtTime(860,t+si*.5),a.frequency.linearRampToValueAtTime(620,t+si+2.2),a.Q.value=.6,a.connect(i).connect(this.musicGain);for(let e=0;e<r.length;e++){let i=di(r[e]);for(let r of[-6,5]){let o=n.createOscillator();o.type=e<2?`triangle`:`sawtooth`,o.frequency.value=i,o.detune.value=r+(e<2?0:2);let s=n.createGain();s.gain.value=e<2?.075:.038,o.connect(s).connect(a),o.start(t),o.stop(t+si+2.2+.15)}}let o=n.createOscillator();o.type=`sine`,o.frequency.value=di(r[0]-12);let s=n.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.085,t+1.4),s.gain.setValueAtTime(.085,t+si-.4),s.gain.exponentialRampToValueAtTime(1e-4,t+si+1.2),o.connect(s).connect(this.musicGain),o.start(t),o.stop(t+si+1.4)}scheduleArp(e,t){let n=this.ctx;if(!n)return;let[r,i,a]=ui[e%ui.length];if(!a||this.rand()<.16)return;let o=li[Math.floor((e*ci+.05)/si)%li.length],s=di(o[Math.min(r,o.length-1)]+i),c=n.createOscillator();c.type=e%5==0?`sine`:`triangle`,c.frequency.value=s;let l=n.createGain(),u=.034+(e%4==0?.012:0);l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(u,t+.014),l.gain.exponentialRampToValueAtTime(1e-4,t+.85),c.connect(l);let d=n.createStereoPanner?n.createStereoPanner():null;d?(d.pan.value=(e%2==0?-.32:.32)*(.7+this.rand()*.3),l.connect(d).connect(this.arpBus)):l.connect(this.arpBus),c.start(t),c.stop(t+1)}noiseBurst(e){let t=this.ctx;if(!t||this.paused)return;let n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer;let i=t.createBiquadFilter();i.type=e.type,i.Q.value=e.q??.8,i.frequency.setValueAtTime(e.f0,n),e.f1!==void 0&&i.frequency.exponentialRampToValueAtTime(Math.max(20,e.f1),n+e.dur);let a=t.createGain(),o=e.attack??.006;if(a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(e.gain,n+o),a.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),r.connect(i).connect(a),e.pan!==void 0&&t.createStereoPanner){let n=t.createStereoPanner();n.pan.value=e.pan,a.connect(n).connect(this.master)}else a.connect(this.master);r.start(n,this.rand()*2.2),r.stop(n+e.dur+.05)}thump(e,t,n,r){let i=this.ctx;if(!i||this.paused)return;let a=i.currentTime,o=i.createOscillator();o.type=`sine`,o.frequency.setValueAtTime(e,a),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+n);let s=i.createGain();s.gain.setValueAtTime(1e-4,a),s.gain.linearRampToValueAtTime(r,a+.012),s.gain.exponentialRampToValueAtTime(1e-4,a+n),o.connect(s).connect(this.master),o.start(a),o.stop(a+n+.05)}chime(e,t=.06){let n=this.ctx;if(!n||this.paused)return;let r=n.currentTime;e.forEach((e,i)=>{let a=n.createOscillator();a.type=`sine`,a.frequency.value=di(e);let o=n.createGain(),s=r+i*.07;o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(t,s+.01),o.gain.exponentialRampToValueAtTime(1e-4,s+.9),a.connect(o).connect(this.musicGain),a.start(s),a.stop(s+1)})}event(e){if(this.ctx)switch(e.type){case`jump`:this.noiseBurst({dur:.36,gain:.2,type:`bandpass`,f0:520,f1:1900,q:.9}),this.thump(180,90,.18,.16);break;case`land`:this.thump(118,46,.3,.4),this.noiseBurst({dur:.65,gain:.3,type:`bandpass`,f0:1100,f1:420,q:.55}),this.noiseBurst({dur:.32,gain:.06,type:`highpass`,f0:2800,q:.5}),(e.value??0)>=100&&this.chime([74,81,86],.045);break;case`barrel-enter`:this.thump(72,42,1.25,.36),this.noiseBurst({dur:1.1,gain:.2,type:`lowpass`,f0:300,f1:130,q:1,attack:.2});break;case`barrel-exit`:this.noiseBurst({dur:.5,gain:.13,type:`bandpass`,f0:760,f1:1900,q:.8});break;case`wipe`:this.thump(100,30,1.15,.55),this.noiseBurst({dur:1.7,gain:.52,type:`lowpass`,f0:1900,f1:240,q:.6}),this.noiseBurst({dur:.9,gain:.16,type:`bandpass`,f0:2600,f1:900,q:.6});break;case`exit`:this.chime([62,66,69,74],.05)}}},ta=class{pos=d(30,16,2);target=d(50,12,-12);fov=58;roll=0;trauma=0;mode=`chase`;shakeClock=0;desiredPos=u();desiredTarget=u();desiredRoll=0;desiredFov=58;debugPos=null;debugTarget=null;debugFov=null;view=r();proj=r();viewProj=r();invViewProj=r();addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}update(e,t,n,r,a,o=!1,s=!1){this.mode=n;let u=tn(t.xb,t.d,t.p),m=u[0],g=u[1]+t.airY,_=u[2],v=t.mode===`wipe`,y=v?1-M(t.wipeTimer/1.75,0,1):0;if(n===`title`){let n=+!o,i=6.3+Math.sin(r*.12)*.35*n,a=4.4+Math.sin(r*.09+.5)*.3*n,c=2.35+t.p*1.1+Math.sin(r*.17+1)*.2*n;if(p(this.desiredPos,m-i,g+c,_+a),this.desiredPos[0]=Math.max(this.desiredPos[0],t.xb+3.9),p(this.desiredTarget,m+4.2+Math.sin(r*.085)*.3*n,g+2+t.p*1+Math.sin(r*.16)*.15*n,_-6.4+Math.sin(r*.11)*.25*n),this.desiredFov=64,this.desiredRoll=Math.sin(r*.12)*.006*n,this.groundClamp(this.desiredPos,t,1.5),s)f(this.pos,this.desiredPos),f(this.target,this.desiredTarget),this.fov=this.desiredFov,this.roll=this.desiredRoll;else{let t=1-Math.exp(-3.2*e),n=1-Math.exp(-4.2*e);h(this.pos,this.pos,this.desiredPos,t),h(this.target,this.target,this.desiredTarget,n),this.pos[0]=this.desiredPos[0],this.target[0]=this.desiredTarget[0],this.fov=F(this.fov,this.desiredFov,2,e),this.roll=F(this.roll,this.desiredRoll,2,e)}}else{let n=t.inBarrel?t.barrel:0,r=M(t.vp/.42,-1,1),i=M((t.vx-14.5)*.05,-.45,.95),a=t.mode===`air`?.62:1,o=N(6.25,5.25,n)+i*.25,c=N(4.05,2.95,n)-r*.28,l=N(2.45,1.55,n)+t.p*N(1.25,1.05,n);v&&(o+=1.1*y,c+=1.6*y,l+=1.25*y),p(this.desiredPos,m-o,u[1]+t.airY*a+l,_+c);let d=N(4.85,5.65,n)+i*1.25-(t.mode===`air`?.2:0),g=u[1]+t.airY*.46+N(1.5,1.35,n)+t.p*.42,b=_-N(1.5,.72,n)+r*.3;if(v&&(g=u[1]+.8-y*.5,b=_+.5*y),p(this.desiredTarget,m+d,g,b),this.desiredFov=58+M((t.vx-14.5)*.55,-4,9.5)+n*7.2,this.desiredRoll=-r*.036-(v?Math.sin(y*9)*.04*(1-y):0),this.groundClamp(this.desiredPos,t,1.35),s)f(this.pos,this.desiredPos),f(this.target,this.desiredTarget),this.fov=this.desiredFov,this.roll=this.desiredRoll;else{let t=v?3.2:6.4,n=v?4.6:8.2;h(this.pos,this.pos,this.desiredPos,1-Math.exp(-t*e)),h(this.target,this.target,this.desiredTarget,1-Math.exp(-n*e)),this.fov=F(this.fov,this.desiredFov,v?2.2:3.6,e),this.roll=F(this.roll,this.desiredRoll,5.5,e)}}if(this.shakeClock+=e,o)this.trauma=0;else{if(this.trauma>.001){let e=this.trauma*this.trauma,t=this.shakeClock;this.pos[0]+=(Math.sin(t*41.3)+Math.sin(t*27.1+1.3)*.6)*.32*e,this.pos[1]+=(Math.sin(t*37.7+.4)+Math.sin(t*23.3+2.1)*.5)*.36*e,this.pos[2]+=Math.sin(t*31.9+1.7)*.22*e,this.roll+=(Math.sin(t*33.1+.9)+Math.sin(t*19.3)*.5)*.03*e}this.trauma=Math.max(0,this.trauma-e*1.55)}this.debugPos&&this.debugTarget&&(f(this.pos,this.debugPos),f(this.target,this.debugTarget),this.debugFov&&(this.fov=this.debugFov),this.roll=0,this.trauma=0);let b=d(0,1,0);(function(e,t,n,r){var a,o,s,c,l,u,d,f,p,m,h=t[0],g=t[1],_=t[2],v=r[0],y=r[1],b=r[2],x=n[0],S=n[1],C=n[2];return Math.abs(h-x)<1e-6&&Math.abs(g-S)<1e-6&&Math.abs(_-C)<1e-6?i(e):(d=h-x,f=g-S,p=_-C,m=1/Math.sqrt(d*d+f*f+p*p),d*=m,f*=m,p*=m,a=y*p-b*f,o=b*d-v*p,s=v*f-y*d,(m=Math.sqrt(a*a+o*o+s*s))?(m=1/m,a*=m,o*=m,s*=m):s=o=a=0,c=f*s-p*o,l=p*a-d*s,u=d*o-f*a,(m=Math.sqrt(c*c+l*l+u*u))?(m=1/m,c*=m,l*=m,u*=m):u=l=c=0,e[0]=a,e[1]=c,e[2]=d,e[3]=0,e[4]=o,e[5]=l,e[6]=f,e[7]=0,e[8]=s,e[9]=u,e[10]=p,e[11]=0,e[12]=-(a*h+o*g+s*_),e[13]=-(c*h+l*g+u*_),e[14]=-(d*h+f*g+p*_),e[15]=1,e)})(this.view,this.pos,this.target,b),Math.abs(this.roll)>1e-5&&c(this.view,this.view,this.roll),l(this.proj,this.fov*Math.PI/180,Math.max(a,.2),.12,5200),function(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}(this.viewProj,this.proj,this.view),function(e,t){var n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}(this.invViewProj,this.viewProj)}groundClamp(e,t,n){let r=-e[2]/L.ZC;if(r>-.08&&r<1.25){let i=e[0]-t.xb,a=M(r,0,1),o=en(Math.max(.5,i),a)+n;e[1]<o&&(e[1]=o)}e[1]<1.2&&(e[1]=1.2)}},na=new Set([`KeyA`,`KeyD`,`KeyW`,`KeyS`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Space`]),ra=40,ia=class{els;enabled=!1;keys=new Set;jumpBuffer=0;stickX=0;stickY=0;stickPointer=null;padJumpHeld=!1;padPauseHeld=!1;padPause=!1;smoothedCarve=0;smoothedPace=0;constructor(e){this.els=e,window.addEventListener(`keydown`,this.onKeyDown,{passive:!1}),window.addEventListener(`keyup`,this.onKeyUp),window.addEventListener(`blur`,this.onBlur),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.clear()}),this.bindStick(),this.bindAir()}onKeyDown=e=>{e.metaKey||e.ctrlKey||e.altKey||na.has(e.code)&&this.enabled&&(e.preventDefault(),e.repeat||(this.keys.add(e.code),e.code===`Space`&&this.queueJump()))};onKeyUp=e=>{this.keys.delete(e.code)};onBlur=()=>{this.clear()};clear(){this.keys.clear(),this.stickPointer=null,this.stickX=0,this.stickY=0,this.jumpBuffer=0,this.updateKnob(0,0)}queueJump(){this.enabled&&(this.jumpBuffer=.15)}consumePause(){return this.padPause?(this.padPause=!1,!0):!1}bindStick(){let e=this.els.stickZone;if(!e)return;let t=t=>{let n=e.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height*.5-14,a=(t.clientX-r)/ra,o=(t.clientY-i)/ra,s=Math.hypot(a,o);s>1&&(a/=s,o/=s);let c=Math.hypot(a,o);if(c<.12)this.stickX=0,this.stickY=0;else{let e=(c-.12)/.88/c;this.stickX=a*e,this.stickY=o*e}this.updateKnob(this.stickX*ra,this.stickY*ra)};e.addEventListener(`pointerdown`,n=>{if(this.enabled){n.preventDefault(),this.stickPointer=n.pointerId;try{e.setPointerCapture(n.pointerId)}catch{}t(n)}}),e.addEventListener(`pointermove`,e=>{this.stickPointer===e.pointerId&&(e.preventDefault(),t(e))});let n=e=>{this.stickPointer===e.pointerId&&(this.stickPointer=null,this.stickX=0,this.stickY=0,this.updateKnob(0,0))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n)}updateKnob(e,t){this.els.stickKnob&&(this.els.stickKnob.style.transform=`translate(calc(-50% + ${e.toFixed(1)}px), calc(-50% + ${t.toFixed(1)}px))`)}bindAir(){let e=this.els.airBtn;if(!e)return;let t=t=>{t.preventDefault(),this.enabled&&(e.classList.add(`is-down`),this.queueJump())},n=()=>e.classList.remove(`is-down`);e.addEventListener(`pointerdown`,t),e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`pointerleave`,n)}sample(e,t){if(this.padPause=!1,!this.enabled)return this.smoothedCarve=F(this.smoothedCarve,0,12,e),this.smoothedPace=F(this.smoothedPace,0,12,e),{carve:0,pace:0,jump:!1};let n=0,r=0;(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&(n+=1),(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&--n,(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&(r+=1),(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&--r;let i=0,a=0;try{let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e){if(!t||!t.connected)continue;let e=t.axes[0]??0,n=t.axes[1]??0,r=Math.hypot(e,n);if(r>.14){let t=Math.min(1,(r-.14)/.8)/r;i=-e*t,a=-n*t}let o=!!t.buttons[0]?.pressed;o&&!this.padJumpHeld&&this.queueJump(),this.padJumpHeld=o;let s=!!(t.buttons[9]?.pressed||t.buttons[8]?.pressed);s&&!this.padPauseHeld&&(this.padPause=!0),this.padPauseHeld=s;break}}catch{}let o=M(n-this.stickX+i,-1,1),s=M(r-this.stickY+a,-1,1);this.smoothedCarve=F(this.smoothedCarve,o,16,e),this.smoothedPace=F(this.smoothedPace,s,14,e),Math.abs(o)<.01&&Math.abs(this.smoothedCarve)<.005&&(this.smoothedCarve=0),Math.abs(s)<.01&&Math.abs(this.smoothedPace)<.005&&(this.smoothedPace=0);let c=!1;return this.jumpBuffer>0?(c=!0,this.jumpBuffer=0):this.jumpBuffer=Math.max(0,this.jumpBuffer-e),{carve:this.smoothedCarve,pace:this.smoothedPace,jump:c}}},aa=class{gl;max;additive;vao;vbo;data;items=[];recycled=[];count=0;constructor(e,t,n){this.gl=e,this.max=t,this.additive=n,this.data=new Float32Array(t*8);let r=e.createVertexArray(),i=e.createBuffer();if(!r||!i)throw Error(`Could not create particle buffers`);this.vao=r,this.vbo=i,e.bindVertexArray(r),e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,this.data.byteLength,e.DYNAMIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,32,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,32,12),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,1,e.FLOAT,!1,32,16),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,3,e.FLOAT,!1,32,20),e.bindVertexArray(null)}clear(){for(let e=0;e<this.items.length;e++)this.recycled.push(this.items[e]);this.items.length=0,this.count=0}spawn(e){if(this.items.length>=this.max){let t=Math.random()*this.items.length|0;this.recycled.push(this.items[t]),this.items[t]=this.recycled.pop(),this.init(this.items[t],e);return}let t=this.recycled.pop()??{};this.init(t,e),this.items.push(t)}init(e,t){e.x=t.x,e.y=t.y,e.z=t.z,e.vx=t.vx,e.vy=t.vy,e.vz=t.vz,e.age=0,e.life=t.life,e.s0=t.s0,e.s1=t.s1,e.a0=t.a0??.6;let n=t.color??[.82,.92,.95];e.r=n[0],e.g=n[1],e.b=n[2],e.drag=t.drag??.8,e.grav=t.grav??-1.4,e.fadeIn=t.fadeIn??.12,e.fadePow=t.fadePow??1}update(e){let t=0;for(let n=0;n<this.items.length;n++){let r=this.items[n];if(r.age+=e,r.age>=r.life){this.recycled.push(r);continue}let i=Math.exp(-r.drag*e);r.vx*=i,r.vy=r.vy*i+r.grav*e,r.vz*=i,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,this.items[t++]=r}this.items.length=t,this.count=t}fill(){let e=this.data,t=0;for(let n=0;n<this.items.length;n++){let r=this.items[n],i=r.age/r.life,a=i**.62,o=N(r.s0,r.s1,a),s=r.a0;this.additive?s*=(1-i)*(1-i*.3):s*=P(0,r.fadeIn,i)*(1-i**+r.fadePow),e[t++]=r.x,e[t++]=r.y,e[t++]=r.z,e[t++]=o,e[t++]=s,e[t++]=r.r,e[t++]=r.g,e[t++]=r.b}this.count=this.items.length,this.count>0&&(this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vbo),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,e,0,t))}draw(e){if(this.count<=0)return;let t=this.gl;this.additive?(t.blendFunc(t.ONE,t.ONE),e.f(`uSoft`,.35)):(t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),e.f(`uSoft`,1)),t.bindVertexArray(this.vao),t.drawArrays(t.POINTS,0,this.count)}},oa=class{mist;glint;rng=et(29150);constructor(e){this.mist=new aa(e,3200,!1),this.glint=new aa(e,620,!0)}clear(){this.mist.clear(),this.glint.clear(),this.rng=et(29150)}resetRng(){this.rng=et(29150)}update(e){this.mist.update(e),this.glint.update(e)}fill(){this.mist.fill(),this.glint.fill()}rand(){return this.rng()}emitGlint(e,t,n,r,i,a,o,s,c=1){this.glint.spawn({x:e,y:t,z:n,vx:r,vy:i,vz:a,life:o,s0:s,s1:s*.3,a0:.62*c,color:[1.7,1.15,.66],drag:.5,grav:-3.6,fadePow:1.2})}emitCrest(e,t){let n=e.inBarrel?e.barrel:0,r=Math.round(t*(195+60*n)+this.rand());for(let t=0;t<r;t++){let t=2.5+this.rand()**1.65*28;if(rn(t,e.time)<.32)continue;let n=.64+this.rand()*.34,r=an(t,L.V_FACE_END+n*(1-L.V_FACE_END),e.time),i=(this.rand()-.5)*1.8,a=(this.rand()-.5)*1.2,o=(this.rand()-.5)*1.4,s=e.xb+t+i,c=r.y+a+.2,l=r.z+o;this.mist.spawn({x:s,y:c,z:l,vx:.4+this.rand()*3.4,vy:1.4+this.rand()*4.2,vz:1+this.rand()*3.8,life:.8+this.rand()*.7,s0:.035+this.rand()*.045,s1:.16+this.rand()*.18,a0:.1+this.rand()*.08,color:[.78+this.rand()*.12,.9,.94],drag:.75,grav:-1.15,fadePow:1.35}),this.rand()<.18&&this.emitGlint(s,c,l,.5+this.rand()*3.2,2+this.rand()*4,.8+this.rand()*3,.6+this.rand()*.9,.02+this.rand()*.018,1)}let i=Math.round(t*(280+60*n)+this.rand());for(let t=0;t<i;t++){let t=2+this.rand()**1.35*29;if(rn(t,e.time)<.38)continue;let n=.94+this.rand()*.07,r=an(t,L.V_FACE_END+n*(1-L.V_FACE_END),e.time);this.mist.spawn({x:e.xb+t+(this.rand()-.5)*2,y:r.y+.02+this.rand()*.4,z:r.z-.1+(this.rand()-.5)*.5,vx:-.4+this.rand()*2.4,vy:0+this.rand()*1,vz:-1.4-this.rand()*1.8,life:.45+this.rand()*.4,s0:.03+this.rand()*.022,s1:.1+this.rand()*.09,a0:.2+this.rand()*.12,color:[.96,.93,.86],drag:.45,grav:-1.2,fadeIn:.16,fadePow:1.25})}let a=Math.round(t*(140+40*n)+this.rand());for(let t=0;t<a;t++){let t=3.5+this.rand()**1.3*24;if(rn(t,e.time)<.35)continue;let n=an(t,1,e.time);this.mist.spawn({x:e.xb+t+(this.rand()-.5)*1.6,y:n.y+.05-this.rand()*.25,z:n.z+(this.rand()-.5)*.45,vx:.3+this.rand()*2,vy:-.5-this.rand()*1.4,vz:-.8-this.rand()*2,life:.4+this.rand()*.4,s0:.024+this.rand()*.02,s1:.06+this.rand()*.07,a0:.16+this.rand()*.1,color:[.9,.96,.94],drag:.5,grav:-2.6,fadeIn:.1,fadePow:1.2})}let o=Math.round(t*(72+32*P(30,8,e.d))+this.rand()*.6);for(let t=0;t<o;t++){let t=-3+this.rand()*6.5,n=.28+this.rand()*.62,r=tn(e.xb,Math.max(.5,t),n);this.mist.spawn({x:r[0]+(this.rand()-.5)*3,y:r[1]+1+this.rand()*2.2,z:r[2]+1.2+this.rand()*2.2,vx:1.2+this.rand()*4.8,vy:2+this.rand()*4.8,vz:1.4+this.rand()*4.2,life:1.5+this.rand()*1.4,s0:.1+this.rand()*.12,s1:.5+this.rand()*.62,a0:.16+this.rand()*.18,color:[.82,.92,.94],drag:.6,grav:-1.6,fadePow:1.3}),this.rand()<.11&&this.emitGlint(r[0],r[1]+2,r[2]+2,1.5+this.rand()*4,2.5+this.rand()*4.5,1.2+this.rand()*3.5,.7+this.rand()*.9,.022+this.rand()*.02,.8)}}emitRail(e,t,n){if(e.mode===`air`||e.mode===`wipe`)return;let r=M((e.vx-7)/18,0,1),i=e.inBarrel?e.barrel:0,a=52+r*85+Math.abs(n)*180+i*45,o=Math.round(t*a+this.rand()*.7),s=tn(e.xb,e.d,e.p),c=Math.round(t*(30+r*50)+this.rand()*.6);for(let e=0;e<c;e++){let e=-.9-this.rand()*1.4,t=(this.rand()-.5)*.5+.12;this.mist.spawn({x:s[0]+e,y:s[1]+.05+this.rand()*.1,z:s[2]+t,vx:-1-this.rand()*1.4,vy:.25+this.rand()*.5,vz:.15+this.rand()*.4,life:1.1+this.rand()*.9,s0:.06+this.rand()*.06,s1:.38+this.rand()*.42,a0:.028+this.rand()*.03,color:[.82,.93,.95],drag:1.1,grav:-.2,fadeIn:.16,fadePow:1.35})}if(!(o<=0)){o=Math.min(o,9);for(let e=0;e<o;e++){let e=-.45-this.rand()*.85,t=(n>=0?-1:1)*(.1+this.rand()*.45)+.2,i=s[0]+e+(this.rand()-.5)*.35,a=s[1]+.12+this.rand()*.25,o=s[2]+t+(this.rand()-.5)*.25,c=.55+Math.abs(n)*.9+r*.5;this.mist.spawn({x:i,y:a,z:o,vx:-2.2-this.rand()*3.4*c,vy:1+this.rand()*2.8*c,vz:1.1+this.rand()*2.6*c,life:.5+this.rand()*.65,s0:.02+this.rand()*.025,s1:.07+this.rand()*.11,a0:.12+this.rand()*.12,color:[.84,.93,.95],drag:.65,grav:-2.2,fadeIn:.08,fadePow:1.1}),this.rand()<.1+Math.abs(n)*.2&&this.emitGlint(i,a+.1,o,-1.8-this.rand()*3.2,1.6+this.rand()*3.4*c,1+this.rand()*2.6,.45+this.rand()*.55,.012+this.rand()*.012,.9)}}}burstJump(e){let t=tn(e.xb,e.d,e.p);for(let e=0;e<14;e++){let e=this.rand()*Math.PI*2,n=1.2+this.rand()*2.4;this.mist.spawn({x:t[0]+Math.cos(e)*.3,y:t[1]+.15,z:t[2]+Math.sin(e)*.3,vx:Math.cos(e)*n-1.2,vy:1.2+this.rand()*1.8,vz:Math.sin(e)*n+.8,life:.5+this.rand()*.4,s0:.08,s1:.42+this.rand()*.25,a0:.32,color:[.84,.93,.95],drag:.8,grav:-2.5})}}burstLand(e,t){let n=tn(e.xb,e.d,e.p),r=34+Math.round(t*34);for(let e=0;e<r;e++){let e=this.rand()*Math.PI*2,t=1.8+this.rand()*4.4;this.mist.spawn({x:n[0]+Math.cos(e)*.4,y:n[1]+.15+this.rand()*.3,z:n[2]+Math.sin(e)*.35,vx:Math.cos(e)*t-1.6,vy:1.4+this.rand()*3.6,vz:Math.sin(e)*t+1.3,life:.6+this.rand()*.7,s0:.1+this.rand()*.08,s1:.5+this.rand()*.5,a0:.28+this.rand()*.22,color:[.84,.93,.95],drag:.8,grav:-2.2,fadePow:1.2})}for(let e=0;e<20;e++){let e=this.rand()*Math.PI*2,t=2+this.rand()*4;this.emitGlint(n[0],n[1]+.3,n[2],Math.cos(e)*t,2+this.rand()*3.8,Math.sin(e)*t+1.2,.5+this.rand()*.7,.02+this.rand()*.018,1)}}burstWipe(e){let t=tn(e.xb,e.d,e.p),n=t[1]+.7+e.airY;for(let e=0;e<150;e++){let e=this.rand()*Math.PI*2,r=this.rand()*1.1-.12,i=2.2+this.rand()**.7*8.5;this.mist.spawn({x:t[0]+(this.rand()-.5)*1.6,y:n+(this.rand()-.5)*1.2,z:t[2]+(this.rand()-.5)*1.2,vx:Math.cos(e)*Math.cos(r)*i-2,vy:1.5+Math.abs(Math.sin(r))*i*.9,vz:Math.sin(e)*Math.cos(r)*i*.8+1.8,life:.8+this.rand()*1.5,s0:.12+this.rand()*.14,s1:.7+this.rand()*.95,a0:.26+this.rand()*.26,color:[.83,.93,.95],drag:.75,grav:-2,fadePow:1.15})}for(let e=0;e<64;e++){let e=this.rand()*Math.PI*2,r=3+this.rand()*7;this.emitGlint(t[0],n,t[2],Math.cos(e)*r-1.5,2+this.rand()*5.5,Math.sin(e)*r+1,.6+this.rand()*.9,.02+this.rand()*.022,1)}}},sa=class{mode=`ride`;time=0;xb=ut(0);startX=0;d=L.D_START;p=L.P_START;vx=15.6;vp=0;airY=0;vy=0;spin=0;spinVel=0;airTime=0;barrel=0;inBarrel=!1;wipeTimer=0;wipeCause=null;wipeSpin=0;finished=!1;cleanExit=!1;score=0;combo=1;bestCombo=1;comboTimer=4;topSpeed=0;barrelTime=0;currentBarrel=0;longestBarrel=0;currentAir=0;bestAir=0;distance=0;events=[];isAttract=!1;constructor(){this.reset(!0)}reset(e=!1){this.isAttract=e,this.mode=`ride`,this.time=0,this.xb=ut(0),this.d=e?L.D_AHEAD:L.D_START,this.p=e?.6:L.P_START,this.vx=15.8,this.vp=0,this.airY=0,this.vy=0,this.spin=0,this.spinVel=0,this.airTime=0,this.barrel=0,this.inBarrel=!1,this.wipeTimer=0,this.wipeCause=null,this.wipeSpin=0,this.finished=!1,this.cleanExit=!1,this.score=0,this.combo=1,this.bestCombo=1,this.comboTimer=4,this.topSpeed=0,this.barrelTime=0,this.currentBarrel=0,this.longestBarrel=0,this.currentAir=0,this.bestAir=0,this.distance=0,this.events.length=0,this.xb=ut(0),this.startX=this.xb+this.d}autoInput(e,t){let n=M((lt(this.time)+M((e-this.d)*.62,-5.5,6.5)-this.vx)*.8,-1,1);return{carve:M((t-this.p)*5.8-this.vp*.5,-1,1),pace:n,jump:!1}}startWipe(e){if(this.mode===`wipe`||this.mode===`done`)return;this.mode=`wipe`,this.wipeCause=e,this.wipeTimer=1.75,this.inAir=!1,this.airY=0,this.inBarrel=!1,this.barrel=0,this.vy=0;let t=this.time*3.7+this.d;this.wipeSpin=(Math.sin(t*5.1)>=0?1:-1)*(1.7+1.2*Math.abs(Math.sin(t*2.3))),this.events.push({type:`wipe`,value:+(e===`foam`)})}finishClean(){this.mode!==`done`&&this.mode!==`wipe`&&(this.mode=`done`,this.cleanExit=!0,this.finished=!0,this.score+=300,this.inAir=!1,this.airY=0,this.events.push({type:`exit`}))}prefer(e){this.finished=e}get inAir(){return this.mode===`air`}set inAir(e){e?this.mode=`air`:this.mode===`air`&&(this.mode=`ride`)}update(e,t){if(this.mode===`wipe`){this.wipeTimer-=e,this.time+=e*.45,this.xb=ut(this.time),this.d=Math.max(.8,this.d-e*2.2),this.spin+=this.wipeSpin*e,this.vx=F(this.vx,4,1.6,e),this.wipeTimer<=0&&!this.finished&&(this.finished=!0,this.prefer(!0));return}if(this.mode===`done`)return;this.time+=e;let n=lt(this.time);this.xb=ut(this.time);let r=M(t.carve,-1,1),i=M(t.pace,-1,1);if(this.mode===`air`){if(this.airTime+=e,this.currentAir+=e,this.vy-=17.2*e,this.airY+=this.vy*e,this.vx+=((14.8-this.vx)*.16-r*.9)*e,this.vx=M(this.vx,7,30),this.vp=F(this.vp,r*.25,5,e),this.p=M(this.p+this.vp*e,.045,.955),this.spinVel=F(this.spinVel,r*5.95,5.2,e),this.spin+=this.spinVel*e,this.d+=(this.vx-n)*e,this.barrel=0,this.inBarrel=!1,this.distance=Math.max(this.distance,this.xb+this.d-this.startX),this.topSpeed=Math.max(this.topSpeed,this.vx*3.6),this.airY<=0&&this.vy<0){this.airY=0,this.vy=0;let e=Math.atan2(Math.sin(this.spin),Math.cos(this.spin));if(!(Math.abs(e)<.82)){this.mode=`ride`,this.startWipe(`landing`);return}let t=this.currentAir,n=Math.abs(this.spin)>4.2?130:0;this.bestAir=Math.max(this.bestAir,t);let r=(72+t*96+n)*this.combo;if(this.score+=r,this.combo=Math.min(9.9,this.combo+.5+t*.72),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboTimer=0,this.spin=0,this.spinVel=0,this.currentAir=0,this.airTime=0,this.mode=`ride`,this.events.push({type:`land`,value:t+(n>0?100:0)}),this.d<L.D_WIPE){this.startWipe(`foam`);return}}if(this.d<L.D_WIPE-.5){this.startWipe(`foam`);return}this.d>L.D_END&&this.finishClean();return}if(t.jump&&this.d>L.D_WIPE+1.2){this.mode=`air`,this.vy=8.9+Math.max(0,this.vx-14)*.05,this.airY=.02,this.airTime=0,this.currentAir=0,this.spin=0,this.spinVel=r*.9,this.barrel=0,this.inBarrel=!1,this.events.push({type:`jump`});return}let a=(14.6-this.vx)*.62,o=i>0?i*8:i*11.5,s=-r*3.35,c=-.25*Math.abs(r);if(this.vx+=(a+o+s+c)*e,this.vx=M(this.vx,7.2,28.5),this.vp=F(this.vp,r*.42,9.5,e),this.p+=this.vp*e,this.p<.03?(this.p=.03,this.vp=Math.max(0,this.vp)):this.p>.965&&(this.p=.965,this.vp=Math.min(0,this.vp)),this.d+=(this.vx-n)*e,this.distance=Math.max(this.distance,this.xb+this.d-this.startX),this.topSpeed=Math.max(this.topSpeed,this.vx*3.6),this.d<L.D_WIPE){this.startWipe(`foam`);return}if(this.d>L.D_END){this.finishClean();return}let l=this.barrel;this.barrel=function(e,t){return M(P(22.5,13.5,e)*P(1.9,4.2,e)*(P(.36,.52,t)*(1-P(.92,.995,t))),0,1)}(this.d,this.p);let u=this.barrel>.24;if(u?(this.currentBarrel+=e,this.barrelTime+=e,this.longestBarrel=Math.max(this.longestBarrel,this.currentBarrel),this.combo=Math.min(9.9,this.combo+e*(.45+.55*this.barrel)),this.bestCombo=Math.max(this.bestCombo,this.combo),this.comboTimer=0,!this.inBarrel&&l<.24&&this.events.push({type:`barrel-enter`})):(this.currentBarrel=0,this.inBarrel&&this.barrel<.14&&this.events.push({type:`barrel-exit`})),this.inBarrel=u,this.comboTimer+=e,this.comboTimer>4.2&&!u&&(this.combo=Math.max(1,this.combo-e*.3)),!this.isAttract){let t=11+this.vx*1.08+this.barrel*122;this.score+=t*this.combo*e}}getResult(){return{score:Math.round(this.score),distance:Math.round(this.distance),topSpeed:Math.round(this.topSpeed),longestBarrel:this.longestBarrel,bestAir:this.bestAir,bestCombo:this.bestCombo,cleanExit:this.cleanExit,wipeCause:this.wipeCause,wipe:this.mode===`wipe`||!!this.wipeCause&&!this.cleanExit}}get worldX(){return this.xb+this.d}},ca=1/120,la=`tidefall.best.v1`,e=e=>{let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t},H=e(`app`),da=e(`gl`),U={boot:e(`boot`),bootFill:e(`boot-fill`),bootNote:e(`boot-note`),fatal:e(`fatal`),title:e(`title`),titleBest:e(`title-best`),btnDrop:e(`btn-drop`),btnHowto:e(`btn-howto`),btnSound:e(`btn-sound`),soundLabel:e(`sound-label`),btnPause:e(`btn-pause`),hud:e(`hud`),score:e(`score`),combo:e(`combo`),distance:e(`distance`),speed:e(`speed`),barrelTime:e(`barrel-time`),hudHint:e(`hud-hint`),howto:e(`howto`),pause:e(`pause`),results:e(`results`),resultsKicker:e(`results-kicker`),resultsTitle:e(`results-title`),resultsNote:e(`results-note`),resultsScore:e(`results-score`),resultsBest:e(`results-best`),resultsDistance:e(`results-distance`),resultsSpeed:e(`results-speed`),resultsBarrel:e(`results-barrel`),resultsAir:e(`results-air`),resultsCombo:e(`results-combo`),btnResume:e(`btn-resume`),btnRestart:e(`btn-restart`),btnQuit:e(`btn-quit`),btnAgain:e(`btn-again`),btnLeave:e(`btn-leave`),touch:e(`touch`),stickZone:e(`stick-zone`),stickKnob:e(`stick-knob`),airBtn:e(`btn-air`)},W,G,K,q,J,Y,X=`boot`,Z=0,eo=0,Q=0,to=0,no=.98,ro=0,io=``,ao=``,oo=0,so=0,co=!1,lo=!1,uo=!1,es=0,ts=!0,ns=0,rs=0,is=!1,as={targetD:8.8,targetP:.6};function os(){es>0?U.titleBest.textContent=es.toLocaleString(`en-US`):U.titleBest.textContent=`—`}function ss(e,t){e.textContent!==t&&(e.textContent=t)}function cs(e){X=e,H.dataset.state=e}function ls(e,t,n){e.hidden=!t,t&&n&&window.setTimeout(()=>n.focus({preventScroll:!0}),40)}function us(e){U.boot.classList.add(`is-done`),U.fatal.hidden=!1;let t=U.fatal.querySelector(`p`);t&&e&&(t.textContent=e)}function ds(){U.btnSound.setAttribute(`aria-pressed`,co?`false`:`true`),U.soundLabel.textContent=co?`Sound off`:`Sound on`,U.btnSound.setAttribute(`aria-label`,co?`Turn sound on`:`Turn sound off`)}async function ec(){co=!co,ds(),Y&&(await Y.unlock(),Y.setMuted(co))}function tc(){ao=io=``,oo=0,U.hudHint.className=`hud-hint`}function nc(e,t,n,r=1){r<oo&&Z<ro||(io=e,ao=t,oo=r,ro=Z+n)}function rc(){X!==`wiping`&&(sc(),Y?.unlock(),Y&&(Y.setPaused(!1),Y.setScene(`playing`,{restartMusic:!0}),Y.setMuted(co)),G.reset(!1),q.clear(),q.resetRng(),Q=0,to=.35,K.trauma=0,K.mode=`chase`,cs(`playing`),J.enabled=!0,J.clear(),U.btnPause.hidden=!1,tc(),so=Z+5.2,io=uo?`Hold the pocket with the stick. The foam is always behind you.`:`Hold the pocket with W and S. The foam is always behind you.`,ao=`intro`,oo=1,ro=so,document.activeElement?.blur?.(),da.focus({preventScroll:!0}))}function ic(){X===`playing`&&(cs(`paused`),J.enabled=!1,J.clear(),Y.setPaused(!0),ls(U.pause,!0,U.btnResume))}function ac(){X===`paused`&&(ls(U.pause,!1),U.howto.hidden===!1&&ls(U.howto,!1),Y.unlock(),Y.setPaused(!1),cs(`playing`),J.enabled=!0,J.clear(),Q=0,eo=performance.now(),da.focus({preventScroll:!0}))}function oc(){sc(),Y?.setPaused(!1),Y?.setScene(`title`),G.reset(!0),q.clear(),q.resetRng(),Q=0,K.trauma=0,cs(`title`),J.enabled=!1,J.clear(),U.btnPause.hidden=!0,tc(),os(),da.focus({preventScroll:!0})}function sc(){U.pause.hidden=!0,U.results.hidden=!0,U.howto.hidden=!0}function cc(){sc(),rc()}function lc(e){if(Y&&(Y.event(e),!G.isAttract))switch(e.type){case`jump`:q.burstJump(G),K.addTrauma(.12);break;case`land`:{let t=e.value??0,n=t>=100?t-100:t;q.burstLand(G,n),K.addTrauma(.24),to=Math.max(to,.3);let r=t>=100?` with a full spin`:``;nc(`Clean air ${n.toFixed(1)} s${r}`,`good`,1.8,1);break}case`barrel-enter`:K.addTrauma(.1);break;case`wipe`:K.addTrauma(.95),to=.85,q.burstWipe(G),X===`playing`&&(cs(`wiping`),J.enabled=!1,J.clear(),tc(),Y&&Y.setScene(`wiping`));break;case`exit`:q.burstLand(G,.2)}}function uc(e,t){G.mode!==`wipe`&&G.mode!==`done`&&(q.emitCrest(G,e),q.emitRail(G,e,G.mode===`ride`?t:0))}function dc(e,t){G.events.length=0,G.update(e,t);for(let e of G.events)lc(e);uc(e,t.carve),q.update(e)}function el(e){G.isAttract=!0,dc(e,function(){let e=as.targetP+Math.sin(Z*.33)*.045;return G.autoInput(as.targetD,e)}()),(G.mode!==`ride`||G.finished||G.d<5.5||G.d>60)&&(G.reset(!0),G.d=as.targetD,G.p=as.targetP,q.clear(),q.resetRng(),Q=0)}var $={score:``,combo:``,dist:``,speed:``,barrel:``,hintClass:`hud-hint`,hintText:``};function tl(){let e=Math.round(G.score).toLocaleString(`en-US`);e!==$.score&&($.score=e,ss(U.score,e));let t=`×${G.combo.toFixed(1)}`;t!==$.combo&&($.combo=t,ss(U.combo,t),U.combo.classList.toggle(`is-hot`,G.combo>2));let n=String(Math.round(G.distance));n!==$.dist&&($.dist=n,ss(U.distance,n));let r=String(Math.round(G.vx*3.6));r!==$.speed&&($.speed=r,ss(U.speed,r));let i=M(G.vx*3.6/102,0,1)*100;H.style.setProperty(`--speed`,`${i.toFixed(1)}%`);let a=(1-(G.p-.03)/.935)*100;H.style.setProperty(`--trim`,`${M(a,0,100).toFixed(1)}%`);let o=G.inBarrel?G.barrel:0;H.classList.toggle(`is-barrel`,G.inBarrel&&X===`playing`),H.style.setProperty(`--barrel`,M(o,0,1).toFixed(3));let s=X===`playing`||X===`wiping`?P(6.6,3,G.d):0;if(H.style.setProperty(`--danger`,M(s,0,1).toFixed(3)),G.inBarrel){let e=G.currentBarrel.toFixed(1);e!==$.barrel&&($.barrel=e,ss(U.barrelTime,e))}let c=``,l=``;X===`playing`&&(G.d<6.9?(c=uo?`Ease back — the foam is closing in`:`Ease back with S — the foam is closing in`,l=G.d<4.4?`danger`:`warn`):G.d>38?(c=uo?`You are racing ahead — ease back for the barrel`:`You are racing ahead — ease back with S for the barrel`,l=`warn`):Z<ro&&io&&(c=io,l=ao===`intro`?``:ao)),Z>=ro&&(io=``);let u=`hud-hint${c?` is-visible`:``}${l&&l!==`intro`?` is-${l}`:``}`;u!==$.hintClass&&($.hintClass=u,U.hudHint.className=u),c!==$.hintText&&($.hintText=c,U.hudHint.textContent=c)}function nl(){let e=window.innerWidth,t=window.innerHeight;if(!e||!t)return;let n=window.devicePixelRatio||1;if((W.resize(e,t,n)||ts)&&(ts=!1,is)){let e=W.width/Math.max(1,W.height);K.update(1/60,G,K.mode,Z,e,!1,!0)}}function rl(e){requestAnimationFrame(rl),nl();let t=(e-eo)/1e3,n=t;eo=e,Number.isFinite(t)||(t=0),t=Math.min(t,.05),Z+=t,(to*=Math.exp(-t*5.5))<.002&&(to=0);let r=W.width/Math.max(1,W.height);if(!is&&(ns+=Math.min(n,.25),rs++,ns>=1.5&&rs>=6)){let e=rs/ns,t=W.dynamicScale,n=t;e<28?n=Math.max(.68,t-.1):e>54&&(n=Math.min(1,t+.06)),Math.abs(n-t)>.001&&(W.dynamicScale=n,ts=!0),rs=ns=0}if(is){W.render(G,K,q,Z,{flash:0,exposure:no,reducedMotion:!0});return}if(X===`title`){Q+=t;let e=0;for(;Q>=ca&&e++<6;)el(ca),Q-=ca;Q>ca*6&&(Q=0),K.update(t,G,`title`,Z,r,lo,!1),Y?.update(t,G,0),W.render(G,K,q,Z,{flash:to,exposure:.98,reducedMotion:lo});return}if(X===`paused`||X===`ended`){K.update(t,G,`chase`,Z,r,lo,!1),W.render(G,K,q,Z,{flash:0,exposure:.98,reducedMotion:lo});return}X===`playing`&&J.consumePause()&&ic();let i=X===`playing`?J.sample(t,Z):{carve:0,pace:0,jump:!1};Q+=t*(X===`wiping`?.5:1);let a=0;for(;Q>=ca&&a++<6&&(dc(ca,i),Q-=ca,!(X===`wiping`&&G.finished||X===`ended`)););Q>ca*6&&(Q=0),K.update(t,G,`chase`,Z,r,lo,!1),Y?.update(t,G,X===`playing`?i.carve:0),tl(),W.render(G,K,q,Z,{flash:to,exposure:X===`wiping`?.92:.98,reducedMotion:lo,extraBarrel:X===`wiping`?.2:0}),X===`wiping`&&G.finished&&function(){if(X===`ended`)return;let e=G.getResult(),t=e.score>es;t&&(es=e.score,function(e){try{localStorage.setItem(la,String(Math.round(e)))}catch{}}(es)),os(),e.cleanExit?(U.resultsKicker.textContent=`Clean exit · +300`,U.resultsTitle.textContent=`You outran the swell.`,U.resultsNote.textContent=`The shoulder ran out of face before the foam could catch you. Paddle back out and stay in the pocket for a longer line.`):e.wipeCause===`landing`?(U.resultsKicker.textContent=`Wipeout`,U.resultsTitle.textContent=`Lost it on the landing.`,U.resultsNote.textContent=`Hold A or D through the air to finish the spin, then let go before touchdown so the board lands level.`):(U.resultsKicker.textContent=`Wipeout`,U.resultsTitle.textContent=`The wave took you.`,U.resultsNote.textContent=`The foam caught up. Next time, ease back with S before the curl closes, then climb with A to pull into the barrel.`),U.resultsScore.textContent=e.score.toLocaleString(`en-US`),U.resultsBest.hidden=!(t&&e.score>0),U.resultsDistance.textContent=`${e.distance.toLocaleString(`en-US`)} m`,U.resultsSpeed.textContent=`${e.topSpeed} km/h`,U.resultsBarrel.textContent=`${e.longestBarrel.toFixed(1)} s`,U.resultsAir.textContent=`${e.bestAir.toFixed(1)} s`,U.resultsCombo.textContent=`×${e.bestCombo.toFixed(1)}`,cs(`ended`),J.enabled=!1,J.clear(),Y&&(Y.setScene(`ended`),Y.setMuted(co)),ls(U.results,!0,U.btnAgain)}()}(async function(){lo=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,uo=window.matchMedia(`(pointer: coarse)`).matches||(navigator.maxTouchPoints??0)>0,H.dataset.touch=uo?`1`:`0`,es=function(){try{let e=Number(localStorage.getItem(la));return Number.isFinite(e)&&e>0?e:0}catch{return 0}}(),os(),ds();let e=function(){let e=new URLSearchParams(window.location.search),t=e.get(`shot`);if(!t)return null;let n={title:{name:`title`,camera:`title`,targetD:8.8,targetP:.6,t:6.4,hud:!1,ui:!0},signature:{name:`signature`,camera:`title`,targetD:8.8,targetP:.6,t:6.8,hud:!1,ui:!1},face:{name:`face`,camera:`chase`,targetD:27,targetP:.44,t:5.6,hud:!1,ui:!1},barrel:{name:`barrel`,camera:`chase`,targetD:7.9,targetP:.665,t:8.6,hud:!1,ui:!1},hud:{name:`hud`,camera:`chase`,targetD:7.9,targetP:.665,t:8.6,hud:!0,ui:!1},wipeout:{name:`wipeout`,camera:`chase`,targetD:3.2,targetP:.52,t:4.2,hud:!1,ui:!1}},r={...n[t]??n.signature,name:t},i=parseFloat(e.get(`t`)??``);Number.isFinite(i)&&i>=0&&i<80&&(r.t=i);let a=e.get(`cam`);return(a===`title`||a===`chase`)&&(r.camOverride=a),e.get(`hud`)===`1`&&(r.hud=!0),e.get(`hud`)===`0`&&(r.hud=!1),e.get(`ui`)===`1`&&(r.ui=!0),e.get(`ui`)===`0`&&(r.ui=!1),r}();is=!!e;try{W=new ai(da,{dprCap:uo?1.3:1.6,maxPixels:uo?23e5:32e5,samples:uo?2:4})}catch(e){console.error(e),us(`TIDEFALL needs WebGL 2. Open it in a recent browser with hardware acceleration turned on.`);return}(G=new sa).reset(!0),K=new ta,q=new oa(W.gl),J=new ia({stickZone:U.stickZone,stickKnob:U.stickKnob,airBtn:U.airBtn}),Y=new ea,U.btnDrop.addEventListener(`click`,()=>rc()),U.btnHowto.addEventListener(`click`,()=>{ls(U.howto,!0,U.howto.querySelector(`.btn-primary`)??void 0)}),U.howto.querySelectorAll(`[data-close="howto"]`).forEach(e=>{e.addEventListener(`click`,()=>{ls(U.howto,!1),U.btnDrop.focus({preventScroll:!0})})}),U.btnSound.addEventListener(`click`,()=>void ec()),U.btnPause.addEventListener(`click`,()=>ic()),U.btnResume.addEventListener(`click`,()=>ac()),U.btnRestart.addEventListener(`click`,()=>cc()),U.btnQuit.addEventListener(`click`,()=>oc()),U.btnAgain.addEventListener(`click`,()=>cc()),U.btnLeave.addEventListener(`click`,()=>oc()),U.pause.addEventListener(`click`,e=>{e.target===U.pause&&ac()}),window.addEventListener(`keydown`,e=>{if(is){e.code===`Escape`&&(is=!1,H.classList.remove(`is-shot`,`with-hud`,`with-ui`),U.btnSound.style.display=``,U.btnPause.hidden=!0,oc(),U.boot.classList.add(`is-done`),eo=performance.now(),Q=0,requestAnimationFrame(rl));return}let t=e.target,n=!!t&&(t.tagName===`BUTTON`||t.tagName===`A`||t.tagName===`INPUT`);U.howto.hidden?X===`title`?(e.code!==`Enter`&&e.code!==`Space`||n||(e.preventDefault(),rc()),e.code===`KeyH`&&!n&&(e.preventDefault(),ls(U.howto,!0,U.howto.querySelector(`.btn-primary`)??void 0))):X===`playing`?(e.code===`KeyP`||e.code===`Escape`)&&(e.preventDefault(),ic()):X===`paused`?e.code!==`KeyP`&&e.code!==`Escape`&&e.code!==`Enter`||n||(e.preventDefault(),ac()):X===`ended`&&(e.code===`Enter`&&!n&&(e.preventDefault(),cc()),e.code===`Escape`&&!n&&(e.preventDefault(),oc())):e.code===`Escape`&&(e.preventDefault(),ls(U.howto,!1),U.btnDrop.focus({preventScroll:!0}))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&X===`playing`&&!is&&ic()}),window.addEventListener(`resize`,()=>{ts=!0}),window.addEventListener(`orientationchange`,()=>{ts=!0}),da.addEventListener(`pointerdown`,()=>{X===`playing`&&da.focus({preventScroll:!0})}),U.bootFill.style.width=`38%`,W.resize(window.innerWidth,window.innerHeight,window.devicePixelRatio||1),W.post.resize(W.width,W.height),window.setTimeout(()=>{U.bootFill.style.width=`72%`},50);try{await Promise.race([Promise.all([document.fonts.load(`italic 700 96px "Bodoni Moda"`),document.fonts.load(`600 12px "Manrope"`),document.fonts.load(`800 12px "Manrope"`)]),new Promise(e=>window.setTimeout(e,1600))])}catch{}if(U.bootFill.style.width=`100%`,U.bootNote.textContent=`Dropping in`,window.__tidefall={ride:G,camera:K,renderer:W,fx:q,input:J,audio:Y,startRun:rc,pauseGame:ic,resumeGame:ac,goTitle:oc,get state(){return X},setMuted:e=>{co=e,ds(),Y.setMuted(e),e||Y.unlock()}},e){nl(),function(e){is=!0,e.hud,H.classList.add(`is-shot`),e.hud&&H.classList.add(`with-hud`),e.ui&&H.classList.add(`with-ui`),U.boot.classList.add(`is-done`),U.btnSound.style.display=e.hud||e.ui?``:`none`,U.btnPause.hidden=!0,G.reset(!1),G.isAttract=!1,G.d=e.targetD,G.p=e.targetP,G.vx=lt(0)+2,G.vp=0,G.startX=G.xb+G.d,q.clear(),q.resetRng();let t=e.name===`wipeout`,n=Math.round(e.t*120);for(let r=0;r<n;r++){let n=G.autoInput(e.targetD,e.targetP);if(t&&(n.pace=-1,n.carve=M((e.targetP-G.p)*3,-1,1)),G.events.length=0,G.update(1/120,n),t&&G.mode===`wipe`&&(G.wipeTimer=Math.max(G.wipeTimer,.95)),G.events.length=0,uc(1/120,n.carve),q.update(1/120),!t&&(G.mode===`wipe`||G.finished))break}Z=4.2+e.t;let r=e.camOverride??e.camera,i=W.width/Math.max(1,W.height);for(let e=0;e<90;e++)K.update(1/60,G,r,Z-(90-e)/60,i,!1,!1);K.update(1/60,G,r,Z,i,!1,!0),no=.98,e.hud&&function(){let e=X;X=`playing`,H.dataset.state=`playing`,H.classList.add(`is-shot`,`with-hud`),tl(),X=e}()}(e),W.render(G,K,q,Z,{flash:0,exposure:no,reducedMotion:!0}),requestAnimationFrame(()=>{W.render(G,K,q,Z,{flash:0,exposure:no,reducedMotion:!0}),window.__ready=!0,requestAnimationFrame(rl)});return}nl();let t=W.width/Math.max(1,W.height);for(let e=0;e<300;e++)el(ca);K.update(1/60,G,`title`,Z+4.2,t,lo,!0),Z=4.2,W.render(G,K,q,Z,{flash:0,exposure:.98,reducedMotion:lo}),cs(`title`),so=0,eo=performance.now(),U.btnPause.hidden=!0,requestAnimationFrame(rl),window.setTimeout(()=>{U.boot.classList.add(`is-done`)},180),window.setTimeout(()=>{window.__ready=!0},320)})();