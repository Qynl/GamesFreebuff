uniform vec3 uCamPos;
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

  vec2 g = s1.yz * 0.95 + s2.yz * 0.72 + s3.yz * 0.16;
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
