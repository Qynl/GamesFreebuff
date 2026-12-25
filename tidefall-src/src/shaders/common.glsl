precision highp float;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

float saturate(float x) { return clamp(x, 0.0, 1.0); }

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Value noise with analytic derivatives: x = value, yz = gradient.
vec3 vnoiseD(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  float k1 = b - a;
  float k2 = c - a;
  float k4 = a - b - c + d;
  float val = a + k1 * u.x + k2 * u.y + k4 * u.x * u.y;
  vec2 g = vec2(du.x * (k1 + k4 * u.y), du.y * (k2 + k4 * u.x));
  return vec3(val, g);
}

float fbm3(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p = m * p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s / 0.875;
}

float fbm4(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = m * p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s / 0.9375;
}

// Fractal noise with gradient: x = value, yz = gradient.
vec3 fbmD(vec2 p, int octaves) {
  vec3 sum = vec3(0.0);
  float amp = 0.5;
  float norm = 0.0;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  mat2 mt = transpose(m);
  for (int i = 0; i < 5; i++) {
    if (i >= octaves) break;
    vec3 n = vnoiseD(p);
    sum.x += amp * n.x;
    sum.yz += amp * (mt * n.yz);
    p = m * p * 2.03 + vec2(17.1, 9.2);
    norm += amp;
    amp *= 0.5;
  }
  sum.x /= norm;
  sum.yz /= norm * 2.0;
  return sum;
}

// Linear-space analytic sky gradient shared by sky, ocean, wave and fog.
vec3 skyGradient(vec3 d, vec3 sunDir) {
  float h = max(d.y, 0.0);
  vec2 dxz = normalize(d.xz + vec2(1e-5));
  float az = pow(max(dot(dxz, normalize(sunDir.xz + vec2(1e-5))), 0.0), 2.0);
  vec3 horizon = mix(vec3(0.26, 0.42, 0.62), vec3(0.86, 0.46, 0.20), az);
  vec3 lowHaze = mix(vec3(0.36, 0.52, 0.72), vec3(0.95, 0.58, 0.30), az);
  vec3 mid = mix(vec3(0.050, 0.21, 0.56), vec3(0.22, 0.36, 0.62), az);
  vec3 zenith = vec3(0.008, 0.055, 0.25);
  // Hold the warm horizon band for the first ~10 degrees so low sky never
  // turns lavender where warm horizon and blue mid-sky would otherwise mix.
  vec3 col = mix(horizon, mid, smoothstep(0.06, 0.34, h));
  col = mix(col, zenith, smoothstep(0.18, 0.86, h));
  col = mix(col, lowHaze, exp(-h * 18.0) * 0.34);
  col += vec3(1.0, 0.55, 0.24) * az * exp(-h * 9.0) * 0.10;
  float sd = max(dot(d, sunDir), 0.0);
  col += vec3(1.0, 0.60, 0.28) * (pow(sd, 6.0) * 0.026 + pow(sd, 34.0) * 0.060 + pow(sd, 220.0) * 0.26);
  return col;
}
