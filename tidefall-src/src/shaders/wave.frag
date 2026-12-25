uniform vec3 uCamPos;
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
