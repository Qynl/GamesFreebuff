#version 300 es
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
  vColor = aColor * (0.78 + 0.95 * back);
  vAlpha = aAlpha * smoothstep(0.25, 1.2, dist);
}
