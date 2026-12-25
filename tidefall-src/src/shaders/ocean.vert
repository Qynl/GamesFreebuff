#version 300 es
layout(location = 0) in vec2 aGrid;
uniform mat4 uViewProj;
uniform vec3 uCamPos;
out vec3 vWorld;

void main() {
  vec2 center = uCamPos.xz + vec2(600.0, 0.0);
  vec2 xz = center + aGrid * vec2(3000.0, 2200.0);
  vec3 world = vec3(xz.x, 0.02, xz.y);
  vWorld = world;
  gl_Position = uViewProj * vec4(world, 1.0);
}
