uniform vec3 uCamPos;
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
