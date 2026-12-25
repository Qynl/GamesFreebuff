uniform vec3 uCamPos;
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
  vec3 skyAmb = mix(vec3(0.06, 0.10, 0.12), vec3(0.32, 0.47, 0.62), 0.5 + 0.5 * N.y);
  vec3 col = albedo * (skyAmb * 1.15 + vec3(0.03, 0.06, 0.07) + SUN * (NoL * 0.85 + wrapL * 0.45) * 1.75);

  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), uMat.y) * uMat.x;
  col += SUN * spec * (0.45 + 0.55 * NoL);

  // Backlit rim: the light wraps around the rider and board against the wave.
  float back = pow(clamp(dot(-V, L) * 0.5 + 0.5, 0.0, 1.0), 2.2);
  float rim = pow(1.0 - NoV, 2.6);
  col += (SUN * 0.85 + albedo * 0.6) * rim * uMat.z * (0.35 + 0.9 * back);

  // Darken the underside slightly so figures read against bright foam.
  col *= 0.78 + 0.22 * smoothstep(-0.6, 0.5, N.y);

  col += albedo * uEmissive;
  outColor = vec4(max(col, 0.0), 1.0);
}
