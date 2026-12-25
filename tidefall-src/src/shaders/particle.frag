uniform float uSoft;

in float vAlpha;
in vec3 vColor;
out vec4 outColor;

void main() {
  vec2 pc = gl_PointCoord * 2.0 - 1.0;
  float r = length(pc);
  if (r > 1.0) discard;

  if (uSoft > 0.6) {
    // Mist: wide, very soft puff with no hard core.
    float a = 1.0 - r;
    a = a * a * (1.15 - 0.55 * r);
    float alpha = a * vAlpha * 0.85;
    outColor = vec4(vColor * alpha, alpha);
  } else {
    // Glint: tight bright core with a faint halo.
    float core = exp(-r * r * 14.0);
    float halo = pow(1.0 - r, 3.0) * 0.22;
    float a = core + halo;
    outColor = vec4(vColor * a * vAlpha, a * vAlpha);
  }
}
