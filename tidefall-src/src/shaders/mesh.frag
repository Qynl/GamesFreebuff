uniform vec3 uCamPos;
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
