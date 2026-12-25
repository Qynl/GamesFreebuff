uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uBarrel;
uniform float uBreakX;

in vec3 vWorld;
in vec3 vNormal;
in vec3 vInfo;
out vec4 outColor;

const vec3 SUN = vec3(1.0, 0.70, 0.40);

vec3 foamColor(float NoL, float back, float sd, float lace) {
  vec3 base = mix(vec3(0.18, 0.34, 0.46), vec3(0.86, 0.91, 0.90), clamp(0.16 + 0.72 * NoL + 0.42 * back, 0.0, 1.0));
  base *= 0.76 + 0.32 * lace;
  base += SUN * 0.15 * pow(sd, 8.0);
  return base;
}

void main() {
  vec3 sunDir = normalize(uSunDir);
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorld);
  float dist = length(uCamPos - vWorld);

  float zone = vInfo.z;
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

  // ------------------------------------------------------------ broken water
  if (isHeap > 0.5) {
    if (!gl_FrontFacing) N = -N;
    vec2 hp = vec2(d * 0.62 + uTime * 0.82, pv * 5.8 - uTime * 0.16);
    vec3 ca = fbmD(hp + vec2(2.0, 4.0), 3);
    vec3 cb = fbmD(hp * 3.1 + vec2(-uTime * 0.55, 1.7) + ca.x * 1.2, 2);
    vec3 cc = vnoiseD(hp * 9.0 + vec2(uTime * 0.5, 0.0));
    float lace = cb.x;
    float mixN = ca.x * 0.50 + lace * 0.36 + cc.x * 0.14;
    float thick = smoothstep(0.40, 0.68, mixN);
    float holes = smoothstep(0.46, 0.30, ca.x) * smoothstep(0.2, 0.8, pv) * 0.70;

    vec3 deep = vec3(0.004, 0.060, 0.086);
    vec3 body = mix(deep, vec3(0.012, 0.145, 0.170), clamp(0.2 + 0.5 * NoL + 0.4 * back, 0.0, 1.0));
    body += vec3(0.008, 0.14, 0.13) * back * (0.25 + 0.3 * pv);
    vec3 fcol = foamColor(NoL, back, sd0, lace) * (0.80 + 0.20 * cc.x);
    vec3 col = mix(body, fcol, clamp(thick * (1.0 - holes), 0.0, 1.0));
    float spec = pow(sd0, 90.0) * 0.25 + pow(sd0, 900.0) * 1.3;
    col += SUN * spec * (1.0 - thick * 0.85) * 0.40;

    float fogH = 1.0 - exp(-dist * 0.0008);
    vec3 fogCol = skyGradient(normalize(vec3(1.0, 0.05, 0.18)), sunDir);
    col = mix(col, fogCol * 0.8, fogH * 0.28);

    outColor = vec4(max(col, 0.0), 1.0);
    return;
  }

  // ------------------------------------------------------------ clean swell
  vec3 T1 = normalize(vec3(1.0, 0.0, 0.0) - N * dot(N, vec3(1.0, 0.0, 0.0)) + vec3(1e-5, 0.0, 0.0));
  vec3 T2 = normalize(cross(N, T1));

  // Fine water grain, stretched down the face so light combs through it.
  vec2 q = vec2(d * 1.55 + uTime * 0.060, pv * 1.35 - uTime * 0.090 + isLip * 1.25);
  vec3 gd = fbmD(q, 3);
  vec2 qw = q + vec2(gd.x * 1.3, gd.x * 0.7);
  vec3 gf = vnoiseD(qw * vec2(2.3, 2.7) + vec2(5.7, 1.3) + vec2(uTime * 0.17, 0.0));
  float fade = 1.0 / (1.0 + dist * 0.022);
  vec2 grad = (gd.yz * (0.036 + 0.028 * fade) + gf.yz * (0.020 + 0.015 * fade)) * (1.0 - isLip * 0.55);
  vec3 Nd = normalize(N - (T1 * grad.x + T2 * grad.y));

  NoL = max(dot(Nd, sunDir), 0.0);
  float wrapL = clamp((dot(Nd, sunDir) + 0.32) / 1.32, 0.0, 1.0);
  // The concave side of the pitching lip (the barrel ceiling) is treated as
  // backlit translucent water rather than a mirror of the sky.
  float ceil = isLip * smoothstep(0.04, 0.42, -N.y);
  NoV = max(dot(Nd, V), 0.0);
  float F = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);
  vec3 R = reflect(-V, Nd);
  R.y = abs(R.y) + 0.012;
  R = normalize(R);
  float sd = max(dot(R, sunDir), 0.0);
  vec3 skyRefl = skyGradient(R, sunDir);
  vec3 lipDeep = vec3(0.008, 0.070, 0.080) + vec3(0.045, 0.30, 0.25) * 0.20;
  skyRefl = mix(skyRefl, lipDeep, ceil * 0.86);

  // Body colour: abyssal blue in the trough, deep teal up the wall, jade at the lip.
  float hgt = isLip > 0.5 ? 0.90 + 0.14 * pv : pv;
  vec3 cDeep = vec3(0.0008, 0.007, 0.019);
  vec3 cMid = vec3(0.0025, 0.040, 0.068);
  vec3 cTeal = vec3(0.006, 0.110, 0.150);
  vec3 cJade = vec3(0.040, 0.29, 0.25);
  vec3 body = mix(cDeep, cMid, smoothstep(0.0, 0.50, hgt));
  body = mix(body, cTeal, smoothstep(0.32, 0.95, hgt) * 0.92);
  body = mix(body, mix(cMid, cJade, 0.32) * 0.80, ceil * 0.65);

  // Broad veins of deeper water running up the face.
  float vein = fbm3(vec2(d * 0.42 + 2.0 + pv * 0.18, pv * 1.25 + uTime * 0.032) + vec2(gd.x * 0.4, 0.0));
  body *= 0.90 + 0.19 * vein;
  body += cTeal * 0.07 * smoothstep(0.58, 0.9, vein) * smoothstep(0.25, 0.9, pv);
  // The barrel ceiling darkens toward the falling tip.
  body *= mix(vec3(1.0), vec3(0.84, 0.87, 0.88), ceil * smoothstep(0.25, 0.95, pv));

  vec3 amb = mix(vec3(0.009, 0.028, 0.042), vec3(0.075, 0.16, 0.23), 0.5 + 0.5 * Nd.y);
  vec3 col = body * (0.74 + amb * 1.05 + wrapL * 0.46);
  vec3 reflCol = mix(skyRefl * 0.80, mix(skyRefl, lipDeep, 0.45) * 0.62, isLip * (1.0 - ceil));
  col = mix(col, reflCol, clamp(F * mix(0.34, 0.21, isLip) * (1.0 - 0.62 * ceil), 0.0, 0.68));

  // Backlit translucency through thin water at the crest and under the pitching lip.
  float thinMask = smoothstep(0.55, 0.97, pv) * (isLip > 0.5 ? 0.85 : 0.42) + isLip * 0.24;
  float sss = back * clamp(thinMask, 0.0, 1.2) * (0.28 + 0.72 * pow(1.0 - NoV, 1.4));
  col += (cJade * 1.25 + SUN * 0.22) * sss * 0.95 * (1.0 - 0.62 * ceil);

  // Glow through the thinner water of the barrel ceiling.
  float trans = ceil * (0.30 + 0.70 * back) * smoothstep(0.02, 0.72, pv) * (0.55 + 0.45 * vein);
  col += (vec3(0.028, 0.24, 0.17) * 0.36 + SUN * 0.03) * trans;

  // Sunlit rim along the lip's outer edge.
  col += SUN * pow(NoL, 3.0) * isLip * (0.05 + 0.42 * pv * pv) * (1.0 - ceil * 0.85);

  // Glossy sky specular, with a high tight highlight for wet glass.
  float spec = pow(sd, 320.0) * 1.8 + pow(sd, 64.0) * 0.035 + pow(sd, 10.0) * 0.004;
  vec3 microD = vnoiseD(q * vec2(8.0, 14.0) + vec2(uTime * 0.5, -uTime * 0.35) + vec2(gd.x * 2.4, 0.0));
  float sparkle = smoothstep(0.80, 0.97, microD.x * 0.55 + gf.x * 0.45) * fade;
  float gloss = 1.0 - ceil;
  col += SUN * gloss * (spec * (0.55 + 0.45 * fade) + sparkle * (pow(sd, 30.0) * 0.75 + pow(sd, 160.0) * 1.25));

  // ---------------------------------------------------------------- foam
  vec2 fpA = vec2(d * 2.3 + uTime * 0.50, pv * mix(5.4, 2.9, isLip) - uTime * 0.38);
  float f1 = fbm4(fpA);
  float f2 = fbmD(fpA * 2.7 + vec2(4.3, 8.1) + f1 * 1.05, 2).x;
  float lace = smoothstep(0.52, 0.72, f2) * (1.0 - smoothstep(0.72, 0.92, f2));
  float sheet = smoothstep(0.56, 0.76, f1 + (f2 - 0.5) * 0.4);

  // Ragged whitewater edge at the break front.
  float wwEdge = fbm3(vec2(d * 0.75 + 4.0, pv * 2.8 + uTime * 0.25));
  float ww = 1.0 - smoothstep(1.5, 5.4, d + (wwEdge - 0.5) * 3.0);
  ww *= 1.0 - isLip * 0.20;
  float whiteAmt = ww * (0.20 + 0.80 * sheet) * (0.45 + 0.55 * lace);

  // Foam fringe and tufted lace along the lip's trailing edge.
  float lipNoise = fbm3(vec2(d * 0.50 + uTime * 0.32, pv * 2.3 + 4.0) + vec2(0.0, 1.7));
  float lipAmt = isLip * smoothstep(0.82, 1.04, pv + (lipNoise - 0.5) * 0.28);
  float lipLace = smoothstep(0.50, 0.66, lipNoise) * (1.0 - smoothstep(0.70, 0.88, lipNoise));
  lipAmt *= 0.32 + 0.68 * lipLace;
  lipAmt *= 0.65 + 0.35 * smoothstep(0.2, 0.9, uBarrel + 0.45);

  // Soft lacy foam patches on the barrel ceiling.
  float ceilLaceN = fbmD(vec2(d * 0.62 + uTime * 0.20, pv * 2.3 - uTime * 0.16) + vec2(7.0, 3.0), 2).x;
  float ceilLace = ceil * smoothstep(0.56, 0.68, ceilLaceN) * (1.0 - smoothstep(0.70, 0.84, ceilLaceN));
  ceilLace *= smoothstep(0.10, 0.50, pv) * (1.0 - smoothstep(0.80, 0.98, pv)) * 0.30;

  // Fine seam where the face rolls into the lip.
  float crest = (1.0 - isLip) * smoothstep(0.93, 1.0, pv) * smoothstep(0.40, 0.78, f1);

  // Foam weeping down the upper face from under the lip, and thin wind veils below.
  float weepN = fbm3(vec2(d * 2.2 + 6.0 + uTime * 0.04, pv * 0.75 - uTime * 0.26));
  float weep = smoothstep(0.68, 0.86, weepN) * smoothstep(0.42, 0.82, pv) * (1.0 - isLip);
  float veilN = fbm3(vec2(d * 2.4 + 2.0 + uTime * 0.03, pv * 0.85 - uTime * 0.16));
  float veil = smoothstep(0.70, 0.87, veilN) * smoothstep(0.06, 0.35, pv) * (1.0 - smoothstep(0.55, 0.9, pv)) * (1.0 - isLip);

  float foamAmt = clamp(whiteAmt + lipAmt * 0.86 + ceilLace + crest * 0.30 + weep * 0.12 + veil * 0.04, 0.0, 1.0);
  vec3 fcol = foamColor(NoL, back, sd, lace) * (0.90 + 0.14 * f1);
  col = mix(col, fcol, foamAmt);

  // Aerial haze on the far shoulder.
  vec3 hdir = normalize(vec3(1.0, 0.05, 0.14));
  float hfog = smoothstep(100.0, 255.0, d) * 0.42;
  col = mix(col, skyGradient(hdir, sunDir) * 0.86, hfog);

  outColor = vec4(max(col, 0.0), 1.0);
}
