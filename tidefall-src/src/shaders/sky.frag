uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;
uniform vec2 uRes;

out vec4 outColor;

vec3 cloudField(vec2 p) {
  vec2 w = vec2(fbm3(p * 1.4 + vec2(3.1, 7.7)), fbm3(p * 1.4 + vec2(11.3, 2.9)));
  float base = fbm4(p * 2.3 + w * 1.35);
  float detail = fbm3(p * 8.5 + w * 2.4);
  return vec3(base + (detail - 0.5) * 0.28, w);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 ndc = uv * 2.0 - 1.0;
  vec4 nearP = uInvViewProj * vec4(ndc, -1.0, 1.0);
  vec4 farP = uInvViewProj * vec4(ndc, 1.0, 1.0);
  nearP /= nearP.w;
  farP /= farP.w;
  vec3 dir = normalize(farP.xyz - nearP.xyz);
  vec3 sunDir = normalize(uSunDir);
  float sd = max(dot(dir, sunDir), 0.0);

  vec3 col = skyGradient(dir, sunDir);

  // High, thin cirrus veil.
  if (dir.y > 0.04) {
    float tHigh = (2600.0 - uCamPos.y) / dir.y;
    vec2 hp = (uCamPos.xz + dir.xz * tHigh) * 0.00019 + vec2(uTime * 0.0022, 0.0);
    float wisp = fbm4(vec2(hp.x * 1.2, hp.y * 3.4) + vec2(2.0, 7.0));
    wisp = smoothstep(0.52, 0.80, wisp) * smoothstep(0.06, 0.22, dir.y) * (1.0 - smoothstep(0.55, 0.9, dir.y));
    vec3 wispCol = mix(vec3(0.72, 0.80, 0.90), vec3(1.18, 0.92, 0.70), 0.35 + 0.65 * pow(sd, 1.6));
    col = mix(col, wispCol, wisp * 0.24);
  }

  // Low cumulus banks, built on a plane overhead.
  if (dir.y > 0.004) {
    float t = (920.0 - uCamPos.y) / dir.y;
    vec2 pp = uCamPos.xz + dir.xz * t;
    vec2 cp = pp * 0.00040 + vec2(uTime * 0.0045, uTime * 0.0008);
    vec3 cf = cloudField(cp);
    float alt = dir.y;
    float band = smoothstep(0.006, 0.055, alt) * (1.0 - smoothstep(0.24, 0.48, alt));
    float midBand = smoothstep(0.12, 0.26, alt) * (1.0 - smoothstep(0.46, 0.70, alt));
    float dens = cf.x + band * 0.11 + midBand * 0.035;
    float cover = smoothstep(0.505, 0.705, dens) * max(band, midBand * 0.6);
    // A second bank far away on the horizon to give the sky depth.
    float farBand = exp(-alt * 9.0) * smoothstep(0.0, 0.02, alt);
    vec2 fp = pp * 0.00024 + vec2(7.3, uTime * 0.0018);
    float farCloud = smoothstep(0.48, 0.68, fbm4(fp * 2.4 + vec2(fbm3(fp * 1.6) * 0.8))) * farBand;

    float thick = smoothstep(0.58, 0.86, dens);
    float core = 1.0 - thick * 0.48;
    vec3 shadeCol = mix(vec3(0.20, 0.31, 0.48), vec3(0.52, 0.62, 0.74), core);
    vec3 litCol = mix(vec3(0.88, 0.81, 0.73), vec3(1.38, 0.98, 0.68), pow(sd, 2.0));
    // Silver lining where thin cloud sits near the sun.
    float edge = smoothstep(0.50, 0.60, dens) * (1.0 - smoothstep(0.60, 0.76, dens));
    vec3 cloudCol = mix(shadeCol, litCol, clamp(0.22 + 0.52 * core + 0.35 * pow(sd, 2.5), 0.0, 1.0));
    cloudCol += vec3(1.0, 0.70, 0.40) * edge * pow(sd, 5.0) * 0.85;
    cloudCol *= 1.0 + pow(sd, 12.0) * 0.35;
    col = mix(col, cloudCol, clamp(cover * 0.80 + farCloud * 0.30, 0.0, 0.88));
  }

  // Sun disc, corona and wide warm scatter.
  vec3 sunCol = vec3(1.0, 0.72, 0.42);
  float disc = smoothstep(0.99962, 0.99986, sd);
  col += sunCol * disc * 22.0;
  col += sunCol * (pow(sd, 800.0) * 2.6 + pow(sd, 90.0) * 0.34 + pow(sd, 12.0) * 0.10);

  // Blend the lower rim into the horizon haze.
  float below = smoothstep(0.0, -0.08, dir.y);
  col = mix(col, skyGradient(vec3(dir.x, 0.01, dir.z), sunDir), below);

  outColor = vec4(max(col, 0.0), 1.0);
}
