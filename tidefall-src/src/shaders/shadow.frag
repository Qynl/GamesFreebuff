precision highp float;

in vec2 vQ;
out vec4 outColor;

void main() {
  float r = length(vQ);
  float a = 1.0 - smoothstep(0.28, 1.0, r);
  a = a * (0.35 + 0.65 * a);
  outColor = vec4(0.004, 0.022, 0.036, a * 0.52);
}
