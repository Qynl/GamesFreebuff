import { mat3, mat4, vec3, vec4 } from 'gl-matrix';
import { RenderTarget, Shader, createTarget, destroyTarget } from './glutil';
import { Post } from './post';
import common from '../shaders/common.glsl?raw';
import skyFrag from '../shaders/sky.frag?raw';
import oceanVert from '../shaders/ocean.vert?raw';
import oceanFrag from '../shaders/ocean.frag?raw';
import waveVert from '../shaders/wave.vert?raw';
import waveFrag from '../shaders/wave.frag?raw';
import islandVert from '../shaders/island.vert?raw';
import islandFrag from '../shaders/island.frag?raw';
import meshVert from '../shaders/mesh.vert?raw';
import meshFrag from '../shaders/mesh.frag?raw';
import particleVert from '../shaders/particle.vert?raw';
import particleFrag from '../shaders/particle.frag?raw';
import shadowVert from '../shaders/shadow.vert?raw';
import shadowFrag from '../shaders/shadow.frag?raw';
import fullVert from '../shaders/full.vert?raw';
import { CameraRig } from '../game/camera';
import {
  MeshData,
  buildBoardMesh,
  buildBuoyMesh,
  buildOceanGrid,
  buildShadowQuad,
  buildUnitEllipsoid,
} from '../game/geometry';
import { SprayFX } from '../game/particles';
import { Ride } from '../game/physics';
import { computeFreeSurfer, computeSurfer, drawSurfer } from '../game/surfer';
import { WAVE, buildHeapGeometry, buildWaveGeometry, WaveGeometry } from '../game/wave';
import { LOOKS, SceneLook } from '../game/waves';
import { BOATS, BREAKS, buildBoatMesh, buildIslandMesh } from '../game/world';
import { clamp, smoothstep } from '../game/noise';

function assemble(body: string): string {
  return `#version 300 es\n${common}\n${body}`;
}

interface MeshVAO {
  vao: WebGLVertexArrayObject;
  count: number;
}

/** A wave on show at a break while the rider is exploring nearby. */
export interface AmbientWave {
  xb: number;
  time: number;
  z: number;
  crestH: number;
}

/** Open-water rider pose drawn instead of the wave rider. */
export interface FreeDrawState {
  x: number;
  y: number;
  z: number;
  heading: number;
  pitch: number;
  roll: number;
  lean: number;
  speedK: number;
}

export interface FrameExtras {
  flash: number;
  exposure: number;
  reducedMotion: boolean;
  extraBarrel?: number;
  look?: SceneLook;
  /** True while riding a break wave with the wave-rider physics. */
  rideWave?: boolean;
  /** World z of the break being ridden (shifts the wave mesh and particles). */
  waveZ?: number;
  /** Ambient wave drawn at a nearby break in free roam. */
  ambient?: AmbientWave | null;
  /** Free-roam board rider. */
  free?: FreeDrawState | null;
}

export class Renderer {
  readonly gl: WebGL2RenderingContext;
  readonly post: Post;
  readonly hdr: boolean;
  readonly samples: number;
  width = 0;
  height = 0;
  cssWidth = 0;
  cssHeight = 0;
  private dprCap = 1.6;
  private maxPixels = 3_200_000;
  private useMSAA = false;

  private sky: Shader;
  private ocean: Shader;
  private wave: Shader;
  private island: Shader;
  private mesh: Shader;
  private particle: Shader;
  private shadow: Shader;
  private emptyVAO: WebGLVertexArrayObject;

  private resolve: RenderTarget | null = null;
  private msFbo: WebGLFramebuffer | null = null;
  private msColor: WebGLRenderbuffer | null = null;
  private msDepth: WebGLRenderbuffer | null = null;
  private depthRB: WebGLRenderbuffer | null = null;

  private oceanVAO: WebGLVertexArrayObject;
  private oceanCount: number;
  private islandVAO: MeshVAO;
  private boatVAO: MeshVAO;
  private buoyVAO: MeshVAO;
  private ellipsoidVAO: MeshVAO;
  private boardVAO: MeshVAO;
  private shadowVAO: MeshVAO;

  private waveVAO: WebGLVertexArrayObject;
  private wavePos: WebGLBuffer;
  private waveNor: WebGLBuffer;
  private waveInfo: WebGLBuffer;
  private waveIdx: WebGLBuffer;
  private waveIndexCount = 0;
  private heapVAO: WebGLVertexArrayObject;
  private heapPos: WebGLBuffer;
  private heapNor: WebGLBuffer;
  private heapInfo: WebGLBuffer;
  private heapIdx: WebGLBuffer;
  private heapIndexCount = 0;

  frames = 0;
  lastDrawCalls = 0;

  constructor(
    canvas: HTMLCanvasElement,
    options: { dprCap?: number; maxPixels?: number; samples?: number } = {},
  ) {
    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
      desynchronized: false,
    });
    if (!gl) throw new Error('WebGL2 is not available');
    this.gl = gl;
    this.dprCap = options.dprCap ?? 1.6;
    this.maxPixels = options.maxPixels ?? 3_200_000;
    this.hdr = !!gl.getExtension('EXT_color_buffer_float');
    const maxSamples = (gl.getParameter(gl.MAX_SAMPLES) as number) || 0;
    this.samples = Math.max(0, Math.min(options.samples ?? 4, maxSamples));

    this.sky = new Shader(gl, fullVert, assemble(skyFrag), 'sky');
    this.ocean = new Shader(gl, oceanVert, assemble(oceanFrag), 'ocean');
    this.wave = new Shader(gl, waveVert, assemble(waveFrag), 'wave');
    this.island = new Shader(gl, islandVert, assemble(islandFrag), 'island');
    this.mesh = new Shader(gl, meshVert, '#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n' + meshFrag, 'mesh');
    this.particle = new Shader(
      gl,
      particleVert,
      '#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n' + particleFrag,
      'particle',
    );
    this.shadow = new Shader(
      gl,
      shadowVert,
      '#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n' + shadowFrag,
      'shadow',
    );
    this.post = new Post(gl, this.hdr);
    const empty = gl.createVertexArray();
    if (!empty) throw new Error('Could not create VAO');
    this.emptyVAO = empty;

    // Ocean grid (follows the camera in the vertex shader).
    const og = buildOceanGrid(72);
    const ov = gl.createVertexArray();
    const ob = gl.createBuffer();
    const oi = gl.createBuffer();
    if (!ov || !ob || !oi) throw new Error('Could not create ocean buffers');
    gl.bindVertexArray(ov);
    gl.bindBuffer(gl.ARRAY_BUFFER, ob);
    gl.bufferData(gl.ARRAY_BUFFER, og.grid, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, oi);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, og.indices, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    this.oceanVAO = ov;
    this.oceanCount = og.indices.length;

    // Archipelago terrain.
    const isl = buildIslandMesh();
    this.islandVAO = this.makeTerrainVAO(isl.positions, isl.normals, isl.indices, isl.indexCount);

    // Boats, buoys, rider primitives, board.
    this.boatVAO = this.makeColoredVAO(buildBoatMesh());
    this.buoyVAO = this.makeColoredVAO(buildBuoyMesh());
    this.ellipsoidVAO = this.makeColoredVAO(buildUnitEllipsoid(16, 10));
    this.boardVAO = this.makeColoredVAO(buildBoardMesh());
    this.shadowVAO = this.makeShadowVAO();

    // Dynamic wave + whitewater heap.
    const wb = this.makeWaveBuffers();
    this.waveVAO = wb.vao;
    this.wavePos = wb.pos;
    this.waveNor = wb.nor;
    this.waveInfo = wb.info;
    this.waveIdx = wb.idx;
    this.heapVAO = wb.heapVao;
    this.heapPos = wb.heapPos;
    this.heapNor = wb.heapNor;
    this.heapInfo = wb.heapInfo;
    this.heapIdx = wb.heapIdx;

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
  }

  private makeColoredVAO(data: MeshData): MeshVAO {
    const gl = this.gl;
    const vao = gl.createVertexArray();
    const pb = gl.createBuffer();
    const nb = gl.createBuffer();
    const cb = gl.createBuffer();
    const ib = gl.createBuffer();
    if (!vao || !pb || !nb || !cb || !ib) throw new Error('Could not create mesh buffers');
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, data.positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, nb);
    gl.bufferData(gl.ARRAY_BUFFER, data.normals, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, cb);
    gl.bufferData(gl.ARRAY_BUFFER, data.colors, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data.indices, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: data.indices.length };
  }

  private makeShadowVAO(): MeshVAO {
    const gl = this.gl;
    const quad = buildShadowQuad();
    const vao = gl.createVertexArray();
    const vb = gl.createBuffer();
    const ib = gl.createBuffer();
    if (!vao || !vb || !ib) throw new Error('Could not create shadow buffers');
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, quad.vertices, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, quad.indices, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count: quad.indices.length };
  }

  private makeTerrainVAO(positions: Float32Array, normals: Float32Array, indices: Uint32Array, count: number): MeshVAO {
    const gl = this.gl;
    const vao = gl.createVertexArray();
    const pb = gl.createBuffer();
    const nb = gl.createBuffer();
    const ib = gl.createBuffer();
    if (!vao || !pb || !nb || !ib) throw new Error('Could not create terrain buffers');
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, pb);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, nb);
    gl.bufferData(gl.ARRAY_BUFFER, normals, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao, count };
  }

  private makeWaveBuffers() {
    const gl = this.gl;
    const seedGeo = buildWaveGeometry(0, 0);
    const seedHeap = buildHeapGeometry(0, 0);

    const makeOne = (seed: WaveGeometry) => {
      const vao = gl.createVertexArray();
      const pos = gl.createBuffer();
      const nor = gl.createBuffer();
      const info = gl.createBuffer();
      const idx = gl.createBuffer();
      if (!vao || !pos || !nor || !info || !idx) throw new Error('Could not create wave buffers');
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, pos);
      gl.bufferData(gl.ARRAY_BUFFER, seed.positions.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, nor);
      gl.bufferData(gl.ARRAY_BUFFER, seed.normals.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, info);
      gl.bufferData(gl.ARRAY_BUFFER, seed.infos.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, seed.indices, gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      return { vao, pos, nor, info, idx };
    };

    const w = makeOne(seedGeo);
    const h = makeOne(seedHeap);
    return {
      vao: w.vao,
      pos: w.pos,
      nor: w.nor,
      info: w.info,
      idx: w.idx,
      heapVao: h.vao,
      heapPos: h.pos,
      heapNor: h.nor,
      heapInfo: h.info,
      heapIdx: h.idx,
    };
  }

  /** Render-resolution multiplier adjusted at runtime to hold frame rate. */
  dynamicScale = 1;

  resize(cssW: number, cssH: number, deviceDpr: number): boolean {
    const maxPixels = this.maxPixels;
    let scale = Math.min(deviceDpr, this.dprCap) * this.dynamicScale;
    let w = Math.max(2, Math.floor(cssW * scale));
    let h = Math.max(2, Math.floor(cssH * scale));
    const px = w * h;
    if (px > maxPixels) {
      const k = Math.sqrt(maxPixels / px);
      w = Math.max(2, Math.floor(w * k));
      h = Math.max(2, Math.floor(h * k));
    }
    this.cssWidth = cssW;
    this.cssHeight = cssH;
    if (w === this.width && h === this.height && this.resolve) return false;
    this.width = w;
    this.height = h;
    const gl = this.gl;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.width = w;
    canvas.height = h;
    this.setupTargets(w, h);
    this.post.resize(w, h);
    return true;
  }

  private setupTargets(w: number, h: number): void {
    const gl = this.gl;
    if (this.resolve) destroyTarget(gl, this.resolve);
    if (this.msFbo) gl.deleteFramebuffer(this.msFbo);
    if (this.msColor) gl.deleteRenderbuffer(this.msColor);
    if (this.msDepth) gl.deleteRenderbuffer(this.msDepth);
    if (this.depthRB) gl.deleteRenderbuffer(this.depthRB);
    this.resolve = null;
    this.msFbo = null;
    this.msColor = null;
    this.msDepth = null;
    this.depthRB = null;
    this.useMSAA = false;

    const colorFmt = this.hdr ? gl.RGBA16F : gl.RGBA8;
    const colorType = this.hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
    this.resolve = createTarget(gl, w, h, colorFmt, gl.RGBA, colorType);

    const canMsaa = this.samples >= 2 && this.hdr;
    if (canMsaa) {
      const fbo = gl.createFramebuffer();
      const color = gl.createRenderbuffer();
      const depth = gl.createRenderbuffer();
      if (fbo && color && depth) {
        gl.bindRenderbuffer(gl.RENDERBUFFER, color);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, this.samples, colorFmt, w, h);
        gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, this.samples, gl.DEPTH_COMPONENT24, w, h);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, color);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
          this.msFbo = fbo;
          this.msColor = color;
          this.msDepth = depth;
          this.useMSAA = true;
        } else {
          gl.deleteFramebuffer(fbo);
          gl.deleteRenderbuffer(color);
          gl.deleteRenderbuffer(depth);
        }
      }
      gl.bindRenderbuffer(gl.RENDERBUFFER, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    if (!this.useMSAA && this.resolve) {
      const depth = gl.createRenderbuffer();
      if (depth) {
        gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
        gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.resolve.fbo);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
        this.depthRB = depth;
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
          gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, null);
        }
      }
      gl.bindRenderbuffer(gl.RENDERBUFFER, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
  }

  private uploadWave(geo: WaveGeometry): void {
    const gl = this.gl;
    gl.bindVertexArray(this.waveVAO);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.wavePos);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, geo.positions);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waveNor);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, geo.normals);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.waveInfo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, geo.infos);
    gl.bindVertexArray(null);
    this.waveIndexCount = geo.indexCount;
  }

  private uploadHeap(geo: WaveGeometry): void {
    const gl = this.gl;
    gl.bindVertexArray(this.heapVAO);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.heapPos);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, geo.positions);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.heapNor);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, geo.normals);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.heapInfo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, geo.infos);
    gl.bindVertexArray(null);
    this.heapIndexCount = geo.indexCount;
  }

  /** Uploads the per-region palette to a scene shader (declared in common.glsl). */
  private applyLook(sh: Shader, look: SceneLook): void {
    sh.v3a('uSunColor', look.sunColor)
      .v3a('uZenith', look.zenith)
      .v3a('uMidCool', look.midCool)
      .v3a('uMidWarm', look.midWarm)
      .v3a('uHorizonCool', look.horizonCool)
      .v3a('uHorizonWarm', look.horizonWarm);
  }

  render(ride: Ride, camera: CameraRig, fx: SprayFX, clock: number, extras: FrameExtras): void {
    const gl = this.gl;
    const w = this.width;
    const h = this.height;
    if (!w || !h || !this.resolve) return;
    const camPos = camera.pos;
    const look = extras.look ?? LOOKS.golden;
    const sunDir = look.sunDir;
    const rideWave = !!extras.rideWave;
    const ambient = extras.ambient ?? null;
    const free = extras.free ?? null;

    // Dynamic wave geometry: the ridden wave, or the ambient break nearby.
    if (rideWave) {
      this.uploadWave(buildWaveGeometry(ride.xb, ride.time));
      this.uploadHeap(buildHeapGeometry(ride.xb, ride.time));
    } else if (ambient) {
      this.uploadWave(buildWaveGeometry(ambient.xb, ambient.time));
      this.uploadHeap(buildHeapGeometry(ambient.xb, ambient.time));
    }

    const sceneFbo = this.useMSAA && this.msFbo ? this.msFbo : this.resolve.fbo;
    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo);
    gl.viewport(0, 0, w, h);
    gl.colorMask(true, true, true, true);
    gl.depthMask(true);
    gl.clearColor(0.008, 0.03, 0.045, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);

    // ----------------------------------------------------------------- sky
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    this.sky
      .use()
      .m4('uInvViewProj', camera.invViewProj)
      .v3('uCamPos', camPos[0], camPos[1], camPos[2])
      .v3('uSunDir', sunDir[0], sunDir[1], sunDir[2])
      .f('uTime', clock)
      .v2('uRes', w, h);
    this.applyLook(this.sky, look);
    gl.bindVertexArray(this.emptyVAO);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // --------------------------------------------------------------- ocean
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    this.ocean
      .use()
      .m4('uViewProj', camera.viewProj)
      .v3('uCamPos', camPos[0], camPos[1], camPos[2])
      .v3('uSunDir', sunDir[0], sunDir[1], sunDir[2])
      .f('uTime', clock);
    this.applyLook(this.ocean, look);
    gl.bindVertexArray(this.oceanVAO);
    gl.drawElements(gl.TRIANGLES, this.oceanCount, gl.UNSIGNED_SHORT, 0);

    // ------------------------------------------------------------- islands
    this.island
      .use()
      .m4('uViewProj', camera.viewProj)
      .v3('uCamPos', camPos[0], camPos[1], camPos[2])
      .v3('uSunDir', sunDir[0], sunDir[1], sunDir[2])
      .f('uTime', clock);
    this.applyLook(this.island, look);
    gl.bindVertexArray(this.islandVAO.vao);
    gl.drawElements(gl.TRIANGLES, this.islandVAO.count, gl.UNSIGNED_INT, 0);

    // ------------------------------------------- boats, buoys and markers
    this.mesh
      .use()
      .m4('uViewProj', camera.viewProj)
      .v3('uCamPos', camPos[0], camPos[1], camPos[2])
      .v3('uSunDir', sunDir[0], sunDir[1], sunDir[2])
      .v3a('uSunColor', look.sunColor);
    const model = mat4.create();
    const nMat = mat3.create();
    for (const boat of BOATS) {
      mat4.identity(model);
      mat4.translate(model, model, [boat.x, 0.25 + Math.sin(clock * 0.55 + boat.bob) * 0.22, boat.z]);
      mat4.rotateY(model, model, boat.yaw + Math.sin(clock * 0.11 + boat.bob) * 0.05);
      mat4.rotateZ(model, model, Math.sin(clock * 0.43 + boat.bob * 2.0) * 0.035);
      mat4.scale(model, model, [boat.scale, boat.scale, boat.scale]);
      mat3.normalFromMat4(nMat, model);
      this.mesh.m4('uModel', model).m3('uNormalMat', nMat).v3('uMat', 0.25, 24, 0.35).v3('uTint', 1, 1, 1).f('uEmissive', 0);
      gl.bindVertexArray(this.boatVAO.vao);
      gl.drawElements(gl.TRIANGLES, this.boatVAO.count, gl.UNSIGNED_INT, 0);
    }
    for (const b of BREAKS) {
      const mx = b.x + 16;
      const mz = b.z + 15;
      const bob = Math.sin(clock * 1.05 + b.x * 0.013) * 0.3;
      mat4.identity(model);
      mat4.translate(model, model, [mx, 0.32 + bob, mz]);
      mat4.rotateY(model, model, Math.sin(clock * 0.23 + b.x * 0.01) * 0.3);
      mat4.rotateZ(model, model, Math.sin(clock * 0.9 + b.x * 0.02) * 0.06);
      mat4.scale(model, model, [1.15, 1.15, 1.15]);
      mat3.normalFromMat4(nMat, model);
      this.mesh.m4('uModel', model).m3('uNormalMat', nMat).v3('uMat', 0.3, 26, 0.5).v3('uTint', 1, 1, 1).f('uEmissive', 0.04);
      gl.bindVertexArray(this.buoyVAO.vao);
      gl.drawElements(gl.TRIANGLES, this.buoyVAO.count, gl.UNSIGNED_INT, 0);
    }

    // ---------------------------------------------------------------- wave
    if (rideWave || ambient) {
      const wt = rideWave ? ride.time : ambient!.time;
      const wxb = rideWave ? ride.xb : ambient!.xb;
      const wz = rideWave ? (extras.waveZ ?? 0) : ambient!.z;
      const wH = rideWave ? WAVE.H0 : ambient!.crestH;
      const wBarrel = rideWave
        ? clamp((ride.inBarrel ? ride.barrel : 0) + (extras.extraBarrel ?? 0), 0, 1.2)
        : 0.42 + 0.22 * Math.sin(clock * 0.31);
      this.wave
        .use()
        .m4('uViewProj', camera.viewProj)
        .v3('uCamPos', camPos[0], camPos[1], camPos[2])
        .v3('uSunDir', sunDir[0], sunDir[1], sunDir[2])
        .f('uTime', wt)
        .f('uBarrel', wBarrel)
        .f('uBreakX', wxb)
        .f('uCrestH', wH)
        .f('uWaveZ', wz);
      this.applyLook(this.wave, look);
      gl.bindVertexArray(this.waveVAO);
      gl.drawElements(gl.TRIANGLES, this.waveIndexCount, gl.UNSIGNED_SHORT, 0);
      // The whitewater heap belongs to the ridden wave; in the distance the clean wave reads better alone.
      if (rideWave) {
        gl.bindVertexArray(this.heapVAO);
        gl.drawElements(gl.TRIANGLES, this.heapIndexCount, gl.UNSIGNED_SHORT, 0);
      }
    }

    // -------------------------------------------------------------- surfer
    const surfer = free
      ? computeFreeSurfer(free.x, free.y, free.z, free.heading, free.pitch, free.roll, free.lean, free.speedK, clock)
      : computeSurfer(ride, clock);
    // The wave and camera are shifted to the break's world z; shift the rider with them.
    if (!free && rideWave && (extras.waveZ ?? 0) !== 0) {
      const dz = extras.waveZ ?? 0;
      surfer.boardModel[14] += dz;
      surfer.shadowModel[14] += dz;
      for (const part of surfer.parts) part.model[14] += dz;
      surfer.root[2] += dz;
    }
    // Soft contact shadow lying on the water under the board.
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    this.shadow.use().m4('uViewProj', camera.viewProj).m4('uModel', surfer.shadowModel);
    gl.bindVertexArray(this.shadowVAO.vao);
    gl.drawElements(gl.TRIANGLES, this.shadowVAO.count, gl.UNSIGNED_SHORT, 0);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    this.mesh
      .use()
      .m4('uViewProj', camera.viewProj)
      .v3('uCamPos', camPos[0], camPos[1], camPos[2])
      .v3('uSunDir', sunDir[0], sunDir[1], sunDir[2]);
    drawSurfer(
      gl,
      this.mesh,
      this.ellipsoidVAO.vao,
      this.ellipsoidVAO.count,
      this.boardVAO.vao,
      this.boardVAO.count,
      surfer,
    );

    // ----------------------------------------------------------- particles
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    gl.bindVertexArray(null);
    const pointScale = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
    this.particle
      .use()
      .m4('uViewProj', camera.viewProj)
      .v3('uCamPos', camPos[0], camPos[1], camPos[2])
      .v3('uSunDir', sunDir[0], sunDir[1], sunDir[2])
      .f('uPointScale', pointScale);
    fx.zOffset = rideWave ? (extras.waveZ ?? 0) : 0;
    fx.fill();
    fx.mist.draw(this.particle);
    fx.glint.draw(this.particle);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.bindVertexArray(null);

    // Resolve MSAA into the HDR texture.
    if (this.useMSAA && this.msFbo) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.msFbo);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.resolve.fbo);
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    // ------------------------------------------------------------- post fx
    const p = vec4.fromValues(camPos[0] + sunDir[0] * 4000, camPos[1] + sunDir[1] * 4000, camPos[2] + sunDir[2] * 4000, 1);
    vec4.transformMat4(p, p, camera.viewProj);
    let sunUV: [number, number] = [0.5, 0.5];
    let rayStrength = 0;
    if (p[3] > 0.001) {
      const u = (p[0] / p[3]) * 0.5 + 0.5;
      const v = (p[1] / p[3]) * 0.5 + 0.5;
      if (u > -0.35 && u < 1.35 && v > -0.35 && v < 1.35) {
        sunUV = [clamp(u, 0, 1), clamp(v, 0, 1)];
        const fwd = vec3.fromValues(
          camera.target[0] - camPos[0],
          camera.target[1] - camPos[1],
          camera.target[2] - camPos[2],
        );
        vec3.normalize(fwd, fwd);
        const facing = clamp(fwd[0] * sunDir[0] + fwd[1] * sunDir[1] + fwd[2] * sunDir[2], 0, 1);
        const edgeFall = smoothstep(-0.35, 0.12, u) * (1 - smoothstep(0.88, 1.35, u)) * smoothstep(-0.35, 0.12, v) * (1 - smoothstep(0.88, 1.35, v));
        rayStrength = smoothstep(0.15, 0.75, facing) * edgeFall;
      }
    }

    let barrel = 0;
    let speedBlur = 0;
    let danger = 0;
    let wipeK = 0;
    if (rideWave) {
      barrel = ride.inBarrel ? ride.barrel : 0;
      speedBlur = clamp((ride.vx - 14) / 14, 0, 1) * 0.65 + barrel * 0.35;
      danger = smoothstep(6.2, 2.8, ride.d);
      wipeK = ride.mode === 'wipe' ? clamp(ride.wipeTimer / 1.75, 0, 1) : 0;
    } else if (free) {
      speedBlur = clamp((free.speedK - 0.55) * 1.1, 0, 0.35);
    }
    this.post.render(this.resolve.tex, {
      time: clock,
      exposure: extras.exposure,
      barrel,
      speedBlur,
      danger,
      wipe: wipeK,
      flash: extras.flash,
      sunUV,
      rayStrength,
      grade: look.grade,
      sunColor: look.sunColor,
    });
    this.frames++;
  }

  dispose(): void {
    this.post.dispose();
  }
}
