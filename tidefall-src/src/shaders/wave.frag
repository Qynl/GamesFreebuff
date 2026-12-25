uniform vec3 uCamPos;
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
