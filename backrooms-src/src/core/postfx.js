import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';

// Final screen pass: lens, fear, footage, and texture of the whole image.
// Runs after OutputPass, so colours are display-referred sRGB here.
const ScreenFXShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1280, 720) },
    uFear: { value: 0 },
    uDanger: { value: 0 },
    uEyelock: { value: 0 },
    uBuzz: { value: 0 },
    uRed: { value: 0 },
    uBlackout: { value: 0 },
    uExhaust: { value: 0 },
    uDamage: { value: 0 },
    uFlash: { value: 0 },
    uFlashColor: { value: new THREE.Color(1, 0.96, 0.86) },
    uFade: { value: 0 },
    uFadeColor: { value: new THREE.Color(0, 0, 0) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uRes;
    uniform float uFear;
    uniform float uDanger;
    uniform float uEyelock;
    uniform float uBuzz;
    uniform float uRed;
    uniform float uBlackout;
    uniform float uExhaust;
    uniform float uDamage;
    uniform float uFlash;
    uniform vec3 uFlashColor;
    uniform float uFade;
    uniform vec3 uFadeColor;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float s = 0.0, a = 0.55;
      for (int i = 0; i < 4; i++) {
        s += vnoise(p) * a;
        p = p * 2.03 + vec2(13.1, 7.7);
        a *= 0.5;
      }
      return s;
    }
    vec3 sampleScene(vec2 uv) {
      return texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // Always-on gentle lens curve, then fear breathing.
      uv = 0.5 + c * (1.0 - 0.010 * r2);
      float fear = clamp(uFear, 0.0, 1.0);
      float breath = sin(uTime * 1.55) * 0.5 + 0.5;
      uv.x += sin(uv.y * 17.0 + uTime * 2.1) * 0.0024 * fear * (0.35 + 0.65 * uExhaust);
      uv.y += sin(uv.x * 12.0 + uTime * 1.7) * 0.0020 * fear * (0.4 + 0.6 * breath);
      uv += c * (0.012 * fear * (0.4 + 0.6 * breath) + 0.02 * uDanger * (0.5 + 0.5 * sin(uTime * 9.0)));

      // Light-spike tearing: rows slip sideways.
      float buzz = clamp(uBuzz, 0.0, 1.0);
      if (buzz > 0.02) {
        float frame = floor(uTime * 24.0);
        float row = floor(uv.y * 96.0);
        float tear = step(0.855, hash(vec2(row * 1.7, frame)));
        float slip = (hash(vec2(row, frame + 3.0)) - 0.5) * 0.085 * buzz * tear;
        float block = step(0.93, hash(vec2(floor(uv.x * 9.0), frame * 0.7)));
        uv.x += slip + block * (hash(vec2(frame, 9.0)) - 0.5) * 0.02 * buzz;
      }

      // Chromatic aberration grows with stress.
      float ab = 0.0007 + 0.0048 * fear + 0.0042 * uDanger + 0.0036 * buzz + 0.0045 * uEyelock + 0.0032 * uDamage;
      vec2 dir = uv - 0.5;
      vec3 col;
      col.r = sampleScene(uv + dir * ab).r;
      col.g = sampleScene(uv).g;
      col.b = sampleScene(uv - dir * ab).b;

      // Ghosting / double vision when composure is low or the Hound is close.
      float ghost = 0.16 * fear + 0.1 * uDanger + 0.2 * uExhaust * fear;
      if (ghost > 0.005) {
        vec2 gOff = vec2(0.011, 0.0045 * sin(uTime * 1.3 + 0.7));
        gOff = gOff * (0.7 + 0.6 * fear);
        vec3 g = sampleScene(uv + gOff) * 0.55 + sampleScene(uv - gOff * 0.6) * 0.45;
        col = mix(col, g, clamp(ghost, 0.0, 0.5));
      }

      // Footage-like colour grade: near-neutral cream highlights, soft olive shadows.
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = pow(max(col, 0.0), vec3(0.98, 1.0, 1.015));
      col = col * vec3(1.015, 1.01, 0.955) + vec3(0.006, 0.006, 0.003);
      col = mix(col * vec3(0.985, 1.0, 0.94), col, smoothstep(0.0, 0.42, luma));
      // Gentle S-curve, then a small saturation lift so the yellow-green palette stays rich.
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
      col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.08);

      // Composure loss drains colour toward a sickly yellow-grey.
      float desat = clamp(0.06 + 0.36 * fear + 0.16 * uDanger + 0.14 * uBlackout, 0.0, 0.72);
      vec3 sick = vec3(luma) * vec3(1.03, 1.01, 0.86);
      col = mix(col, sick, desat);

      // Red rooms push the image hot; the red channel bleeds.
      col = mix(col, col * vec3(1.18, 0.78, 0.72) + vec3(0.03, 0.0, 0.0), uRed * 0.55);

      // Blackout: crush the shadows, pull highlights slightly blue.
      col = mix(col, col * vec3(0.86, 0.93, 1.08), uBlackout * 0.5);

      // Eyelock pulse.
      float pulse = 0.55 + 0.45 * sin(uTime * 7.4);

      // Vignette.
      float r = length(c * vec2(1.06, 1.0));
      float vig = 1.0 - smoothstep(0.28, 0.98, r);
      float vigAmt = 0.3 + 0.24 * fear + 0.26 * uEyelock + 0.22 * uDanger + 0.18 * uBlackout + 0.14 * uExhaust + 0.3 * uDamage;
      col *= mix(1.0, vig, clamp(vigAmt, 0.0, 0.95));
      col += vec3(0.34, 0.025, 0.01) * uEyelock * pow(1.0 - vig, 1.8) * (0.4 + 0.6 * pulse) * 0.55;

      // Low-composure dark "ink" creeping in from the edges.
      if (fear > 0.2) {
        float n = fbm(uv * 3.2 + vec2(uTime * 0.035, -uTime * 0.022));
        float edge = smoothstep(0.46, 0.02, vig);
        col *= 1.0 - edge * smoothstep(0.42, 0.78, n) * (fear - 0.2) * 0.85;
      }

      // Grain, stronger in shadows and under stress.
      vec2 px = uv * uRes;
      float g1 = hash(px + vec2(fract(uTime) * 911.3, fract(uTime * 1.37) * 357.7));
      float g2 = hash(px * 0.5 + vec2(fract(uTime * 2.1) * 211.9, 17.3));
      float grain = (g1 - 0.5) * 0.7 + (g2 - 0.5) * 0.3;
      float grainAmt = 0.032 + 0.055 * fear + 0.03 * uDanger + 0.025 * buzz;
      col += grain * grainAmt * (1.1 - luma * 0.55);

      // Faint horizontal scan / camcorder lines.
      col *= 1.0 - 0.012 * (0.5 + 0.5 * sin(vUv.y * uRes.y * 1.05));
      if (buzz > 0.02) {
        col.r += 0.14 * buzz * step(0.985, hash(vec2(floor(vUv.y * 130.0), floor(uTime * 28.0)))) * (0.4 + 0.6 * fear);
        float bar = smoothstep(0.06, 0.0, abs(fract(vUv.y + uTime * 0.35) - 0.5));
        col += vec3(0.09, 0.085, 0.06) * bar * buzz * 0.4;
      }

      // Hit flash and fade-to-colour.
      col = mix(col, uFlashColor * (0.55 + 0.45 * vig), uFlash);
      col = mix(col, uFadeColor, clamp(uFade, 0.0, 1.0));

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

export class PostFX {
  constructor(renderer, scene, camera, opts = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.quality = opts.quality || 'high';

    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(Math.max(2, size.x), Math.max(2, size.y), {
      type: THREE.HalfFloatType,
      samples: this.quality === 'low' ? 0 : 4,
    });
    rt.texture.name = 'backrooms.scene';
    this.composer = new EffectComposer(renderer, rt);
    this.composer._width = window.innerWidth;
    this.composer._height = window.innerHeight;

    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.15, 0.36, 1.05);
    this.bloomPass.enabled = true;
    this.composer.addPass(this.bloomPass);

    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    this.fxaaPass = new FXAAPass();
    this.fxaaPass.enabled = this.quality !== 'low';
    this.composer.addPass(this.fxaaPass);

    this.fxPass = new ShaderPass(ScreenFXShader);
    this.fxPass.uniforms.uFadeColor.value = new THREE.Color(0, 0, 0);
    this.fxPass.uniforms.uFlashColor.value = new THREE.Color(1, 0.96, 0.86);
    this.composer.addPass(this.fxPass);

    this.u = this.fxPass.uniforms;
    this.setSize(window.innerWidth, window.innerHeight, renderer.getPixelRatio());
  }

  setScene(scene, camera) {
    this.scene = scene;
    if (camera) this.camera = camera;
    this.renderPass.scene = scene;
    this.renderPass.camera = this.camera;
  }

  setSize(width, height, pixelRatio) {
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(width, height);
    this.u.uRes.value.set(width * pixelRatio, height * pixelRatio);
  }

  setQuality(quality) {
    this.quality = quality;
    this.fxaaPass.enabled = quality !== 'low';
    this.bloomPass.strength = quality === 'low' ? 0.11 : 0.15;
  }

  render(time, p = {}) {
    const u = this.u;
    u.uTime.value = time;
    u.uFear.value = p.fear ?? 0;
    u.uDanger.value = p.danger ?? 0;
    u.uEyelock.value = p.eyelock ?? 0;
    u.uBuzz.value = p.buzz ?? 0;
    u.uRed.value = p.red ?? 0;
    u.uBlackout.value = p.blackout ?? 0;
    u.uExhaust.value = p.exhaust ?? 0;
    u.uDamage.value = p.damage ?? 0;
    u.uFlash.value = p.flash ?? 0;
    u.uFade.value = p.fade ?? 0;
    if (p.fadeColor) u.uFadeColor.value.setRGB(p.fadeColor[0], p.fadeColor[1], p.fadeColor[2]);
    if (p.flashColor) u.uFlashColor.value.setRGB(p.flashColor[0], p.flashColor[1], p.flashColor[2]);
    this.composer.render();
  }
}
