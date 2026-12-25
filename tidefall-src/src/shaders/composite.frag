uniform sampler2D uScene;
uniform sampler2D uBloomA;
uniform sampler2D uBloomB;
uniform sampler2D uRays;
uniform vec2 uRes;
uniform float uTime;
uniform float uExposure;
uniform float uBarrel;
uniform float uSpeedBlur;
uniform float uDanger;
uniform float uWipe;
uniform float uFlash;
uniform float uAspect;

in vec2 vUv;
out vec4 outColor;

vec3 ACESFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float hashG(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 toSRGB(vec3 c) {
  return mix(12.92 * c, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}

void main() {
  vec2 uv = vUv;
  vec2 cdir = uv - vec2(0.5);
  float r2 = dot(cdir, cdir);
  float r = sqrt(r2);

  float ca = (0.00055 + uBarrel * 0.0014 + uDanger * 0.0008) * (r2 * 2.4 + 0.15);
  vec3 col;

  // Speed / barrel rush: a restrained radial smear outside the centre.
  float blur = (uSpeedBlur * 0.012 + uBarrel * 0.010) * smoothstep(0.03, 0.55, r2);
  if (blur > 0.0005) {
    vec3 acc = vec3(0.0);
    float wsum = 0.0;
    for (int i = 0; i < 5; i++) {
      float t = float(i) / 4.0 - 0.5;
      vec2 suv = 0.5 + cdir * (1.0 + t * blur * 2.0);
      float w = 1.0 - abs(t) * 0.8;
      acc += texture(uScene, suv).rgb * w;
      wsum += w;
    }
    col = acc / wsum;
    col.r = texture(uScene, 0.5 + cdir * (1.0 + blur * 0.5) + cdir * ca * 2.0).r;
    col.b = texture(uScene, 0.5 + cdir * (1.0 + blur * 0.5) - cdir * ca * 2.0).b;
  } else {
    col.r = texture(uScene, uv + cdir * ca).r;
    col.g = texture(uScene, uv).g;
    col.b = texture(uScene, uv - cdir * ca).b;
  }

  vec3 bloomA = texture(uBloomA, uv).rgb;
  vec3 bloomB = texture(uBloomB, uv).rgb;
  vec3 bloom = bloomA * 0.56 + bloomB * 0.62;
  col += bloom * 0.25;

  float rays = texture(uRays, uv).r;
  col += vec3(1.0, 0.72, 0.44) * rays * 0.24 * (1.0 - 0.45 * uBarrel);

  // Exposure and filmic grade.
  col *= uExposure;
  col += vec3(0.20, 0.32, 0.36) * uFlash;

  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  // A touch more saturation, warm highs, cool green-teal shadows.
  col = mix(vec3(lum), col, 1.08 + 0.08 * uBarrel - 0.10 * uDanger);
  col += vec3(-0.002, 0.0045, 0.008) * (1.0 - smoothstep(0.0, 0.35, lum));
  col *= mix(vec3(1.0), vec3(1.035, 1.0, 0.955), smoothstep(0.25, 1.4, lum));

  // Tube-light: deep edges and a cooler grade when the lip is overhead.
  float edge = smoothstep(0.10, 0.48, r2);
  col = mix(col, col * vec3(0.74, 0.95, 0.97) + vec3(0.0, 0.006, 0.012), uBarrel * edge);
  float vig = smoothstep(1.02, 0.28, r * 1.38);
  col *= mix(0.58, 1.0, vig);

  // Foam rush: white pressure when the break is on top of you.
  col += vec3(0.9, 0.95, 0.95) * uDanger * smoothstep(0.4, 1.0, r) * 0.08;

  col = ACESFilm(col * 1.0);
  col = toSRGB(col);

  // Filmic grain and dither so sky gradients never band.
  float grain = hashG(gl_FragCoord.xy + fract(uTime) * 311.0) - 0.5;
  col += grain * 0.026 * (1.0 - 0.45 * smoothstep(0.4, 1.0, lum));
  col += (hashG(gl_FragCoord.xy * 1.37 + 17.0) - 0.5) / 255.0;

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
