#version 300 es
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec3 aInfo;

uniform mat4 uViewProj;
uniform float uWaveZ;

out vec3 vWorld;
out vec3 vNormal;
out vec3 vInfo;
flat out float vZone;

void main() {
  vec3 wp = aPos + vec3(0.0, 0.0, uWaveZ);
  vWorld = wp;
  vNormal = aNormal;
  vInfo = aInfo;
  // Zone must not blend across the crest: face and lip are different materials.
  vZone = aInfo.z;
  gl_Position = uViewProj * vec4(wp, 1.0);
}
