uniform mat4 uInvViewProj;
uniform vec3 uCamPos;
uniform vec3 uSunDir;
uniform float uTime;
uniform vec2 uRes;

out vec4 outColor;

vec3 cloudField(vec2 p) {
  vec2 w = vec2(fbm3(p * 1.4 + vec2(3.1, 7.7)), fbm3(p * 1.4 + vec2(11.3, 2.9)));
  float base = fbm4(p * 2.0 + w * 1.5);
  float detail = fbm3(p * 8.0 + w * 2.4);
  return vec3(base + (detail - 0.5) * 0.34, w);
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
    vec3 wispCol = mix(vec3(0.62, 0.74, 0.88), uSunColor * 1.05 + vec3(0.12), 0.30 + 0.70 * pow(sd, 1.6));
    col = mix(col, wispCol, wisp * 0.24);
  }

  // Low cumulus banks, built on a plane overhead.
  if (dir.y > 0.004) {
    float t = (900.0 - uCamPos.y) / dir.y;
    vec2 pp = uCamPos.xz + dir.xz * t;
    vec2 cp = pp * 0.00075 + vec2(uTime * 0.0040, uTime * 0.0008);
    vec3 cf = cloudField(cp);
    float cfSun = cloudField(cp + vec2(0.050, 0.020)).x;
    float alt = dir.y;
    // Keep the lowest horizon clear so the sun and islands stay legible.
    float band = smoothstep(0.10, 0.28, alt) * (1.0 - smoothstep(0.36, 0.60, alt));
    float midBand = smoothstep(0.22, 0.40, alt) * (1.0 - smoothstep(0.56, 0.84, alt));
    float billow = (fbm3(cp * 6.5 + cf.yz * 2.4) - 0.5) * 0.36;
    float puff = (fbm3(cp * 19.0 + cf.yz * 3.1 + billow * 2.0) - 0.5) * 0.18;
    float dens = cf.x + billow + puff + band * 0.085 + midBand * 0.03;
    float cover = smoothstep(0.555, 0.675, dens) * max(band, midBand * 0.42);
    cover *= smoothstep(0.05, 0.24, alt);

    float thick = smoothstep(0.58, 0.84, dens);
    float core = 1.0 - thick * 0.55;
    float light = clamp(0.46 + (dens - cfSun) * 6.5, 0.0, 1.0);
    // Cool blue-grey shadows, cream-lit tops warmed by the low sun.
    vec3 shadeCol = mix(vec3(0.10, 0.18, 0.36), vec3(0.32, 0.42, 0.60), core);
    vec3 warmLit = mix(vec3(0.98, 0.93, 0.86), uSunColor * 1.06 + vec3(0.16), 0.45 + 0.55 * pow(sd, 1.4));
    float edge = smoothstep(0.53, 0.60, dens) * (1.0 - smoothstep(0.62, 0.74, dens));
    vec3 cloudCol = mix(shadeCol, warmLit, clamp(light * 0.86 + core * 0.14 + 0.08 * pow(sd, 2.0), 0.0, 1.0));
    cloudCol += uSunColor * edge * pow(sd, 4.0) * 0.34;
    cloudCol = mix(cloudCol, shadeCol * 0.84, (1.0 - smoothstep(0.12, 0.34, alt)) * 0.50);
    col = mix(col, cloudCol, clamp(cover * 0.92, 0.0, 0.92));
  }

  // Sun disc, corona and wide warm scatter.
  float disc = smoothstep(0.99972, 0.99990, sd);
  col += uSunColor * disc * 15.0;
  col += uSunColor * (pow(sd, 900.0) * 1.05 + pow(sd, 110.0) * 0.10 + pow(sd, 14.0) * 0.03);

  // Blend the lower rim into the horizon haze.
  float below = smoothstep(0.0, -0.08, dir.y);
  col = mix(col, skyGradient(vec3(dir.x, 0.01, dir.z), sunDir), below);

  outColor = vec4(max(col, 0.0), 1.0);
}
