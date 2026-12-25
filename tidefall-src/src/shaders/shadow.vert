#version 300 es
layout(location = 0) in vec2 aQuad;

uniform mat4 uViewProj;
uniform mat4 uModel;

out vec2 vQ;

void main() {
  vQ = aQuad;
  vec3 world = (uModel * vec4(aQuad.x, 0.0, aQuad.y, 1.0)).xyz;
  gl_Position = uViewProj * vec4(world, 1.0);
}
