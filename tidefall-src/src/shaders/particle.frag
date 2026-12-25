uniform float uSoft;

in float vAlpha;
in vec3 vColor;
out vec4 outColor;

void main() {
  vec2 pc = gl_PointCoord * 2.0 - 1.0;
  float r = length(pc);
  if (r > 1.0) discard;

  if (uSoft > 0.6) {
    // Mist: a wide gaussian puff that feathers out before the sprite edge.
    float a = exp(-r * r * 3.2) * (1.0 - smoothstep(0.70, 1.0, r));
    float alpha = a * vAlpha * 0.80;
    outColor = vec4(vColor * alpha, alpha);
  } else {
    // Glint: a tiny bright spark, not a bokeh disc.
    float core = exp(-r * r * 24.0);
    float halo = pow(1.0 - r, 4.0) * 0.12;
    float a = core + halo;
    outColor = vec4(vColor * a * vAlpha * 0.85, a * vAlpha);
  }
}
