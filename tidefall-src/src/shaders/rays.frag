uniform sampler2D uTex;
uniform vec2 uSunUV;
uniform float uStrength;

in vec2 vUv;
out vec4 outColor;

void main() {
  const int TAPS = 22;
  vec2 delta = (uSunUV - vUv) / float(TAPS) * 0.92;
  vec2 uv = vUv;
  float sum = 0.0;
  float weight = 1.0;
  float wsum = 0.0;
  for (int i = 0; i < TAPS; i++) {
    uv += delta;
    vec2 suv = clamp(uv, vec2(0.001), vec2(0.999));
    vec3 s = texture(uTex, suv).rgb;
    sum += dot(s, vec3(0.299, 0.587, 0.114)) * weight;
    wsum += weight;
    weight *= 0.955;
  }
  sum = sum / wsum * uStrength;
  outColor = vec4(vec3(sum), 1.0);
}
