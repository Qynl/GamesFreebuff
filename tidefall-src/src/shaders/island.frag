uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;

in vec3 vWorld;
in vec3 vNormal;
out vec4 outColor;

const vec3 SUN = vec3(1.0, 0.66, 0.36);

void main() {
  vec3 sunDir = normalize(uSunDir);
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(uCamPos - vWorld);
  float dist = length(uCamPos - vWorld);
  float height = vWorld.y;
  float slope = 1.0 - N.y;

  vec2 np = vWorld.xz * 0.032 + vec2(3.7, 1.1);
  float detail = fbm3(np * 1.3) * 0.65 + fbm3(np * 4.4 + 9.0) * 0.35;
  float fine = fbm3(np * 11.0 + vec2(uTime * 0.01, 0.0));

  // Layered volcanic rock: dark basalt with cooler ochre strata.
  float strata = fbm3(vec2(height * 0.095 + np.y * 0.6, np.x * 0.60 + height * 0.025));
  vec3 basalt = mix(vec3(0.016, 0.020, 0.028), vec3(0.070, 0.062, 0.056), detail);
  vec3 rock = mix(basalt, vec3(0.16, 0.115, 0.075), smoothstep(0.40, 0.82, detail + strata * 0.40) * 0.62);
  rock *= 0.78 + 0.44 * fine;

  // Deep green forest on gentler ground, thinning toward the ridge.
  float vegNoise = fbm3(np * 2.2 + 21.0) * 0.7 + fbm3(np * 6.0 + 5.0) * 0.3;
  float vegMask = smoothstep(0.80, 0.24, slope) * smoothstep(0.24, 0.50, vegNoise) * smoothstep(1.8, 6.0, height);
  vegMask *= 1.0 - smoothstep(92.0, 155.0, height) * 0.36;
  vec3 veg = mix(vec3(0.012, 0.055, 0.024), vec3(0.085, 0.170, 0.060), vegNoise);
  vec3 albedo = mix(rock, veg, vegMask);

  // Dry grass and warm cliff faces catching the low sun.
  albedo = mix(albedo, vec3(0.21, 0.165, 0.085), smoothstep(0.50, 0.86, slope) * smoothstep(0.40, 0.78, strata) * 0.36);

  // Thin white surf ring at the shoreline.
  float shore = smoothstep(4.2, 0.9, height + (fine - 0.5) * 1.8);
  albedo = mix(albedo, vec3(0.60, 0.68, 0.70), shore * 0.55);

  float NoL = max(dot(N, sunDir), 0.0);
  float wrapL = clamp((dot(N, sunDir) + 0.34) / 1.34, 0.0, 1.0);
  float NoV = max(dot(N, V), 0.0);
  vec3 skyAmb = mix(vec3(0.035, 0.065, 0.10), vec3(0.17, 0.29, 0.44), 0.5 + 0.5 * N.y);
  vec3 col = albedo * (skyAmb * 1.45 + SUN * (NoL * 0.95 + wrapL * 0.34) * 2.35);

  // Warm rim light along ridge tops.
  float back = pow(clamp(dot(-V, sunDir) * 0.5 + 0.5, 0.0, 1.0), 3.5);
  col += SUN * back * pow(1.0 - NoV, 2.6) * 0.46 * (0.28 + albedo * 2.4);

  // Cool blue-teal aerial perspective plus low mist at the waterline.
  vec3 viewDir = normalize(vWorld - uCamPos);
  vec3 fogCol = skyGradient(normalize(vec3(viewDir.x, 0.045, viewDir.z)), sunDir) * 0.56;
  float fog = 1.0 - exp(-dist * 0.00040);
  float mist = smoothstep(22.0, 0.0, height) * (1.0 - exp(-dist * 0.0013));
  fog = clamp(fog + mist * 0.22, 0.0, 0.90);
  col = mix(col, fogCol, fog);

  outColor = vec4(max(col, 0.0), 1.0);
}
