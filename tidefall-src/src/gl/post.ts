import { RenderTarget, Shader, createTarget, destroyTarget } from './glutil';
import fullVert from '../shaders/full.vert?raw';
import brightFrag from '../shaders/bright.frag?raw';
import blurFrag from '../shaders/blur.frag?raw';
import raysFrag from '../shaders/rays.frag?raw';
import compositeFrag from '../shaders/composite.frag?raw';

const POST_HEADER = '#version 300 es\nprecision highp float;\nprecision highp sampler2D;\n';

export interface PostParams {
  time: number;
  exposure: number;
  barrel: number;
  speedBlur: number;
  danger: number;
  wipe: number;
  flash: number;
  sunUV: [number, number];
  rayStrength: number;
  grade: [number, number, number];
  sunColor: [number, number, number];
}

export class Post {
  private bright: Shader;
  private blur: Shader;
  private rays: Shader;
  private composite: Shader;
  private halfA: RenderTarget | null = null;
  private halfB: RenderTarget | null = null;
  private quarterA: RenderTarget | null = null;
  private quarterB: RenderTarget | null = null;
  private rayTarget: RenderTarget | null = null;
  private emptyVAO: WebGLVertexArrayObject;
  private w = 0;
  private h = 0;
  private readonly internalFormat: number;
  private readonly type: number;

  constructor(
    private gl: WebGL2RenderingContext,
    readonly hdr: boolean,
  ) {
    this.internalFormat = hdr ? gl.RGBA16F : gl.RGBA8;
    this.type = hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
    this.bright = new Shader(gl, fullVert, POST_HEADER + brightFrag, 'post-bright');
    this.blur = new Shader(gl, fullVert, POST_HEADER + blurFrag, 'post-blur');
    this.rays = new Shader(gl, fullVert, POST_HEADER + raysFrag, 'post-rays');
    this.composite = new Shader(gl, fullVert, POST_HEADER + compositeFrag, 'post-composite');
    const vao = gl.createVertexArray();
    if (!vao) throw new Error('Could not create empty VAO');
    this.emptyVAO = vao;
  }

  resize(w: number, h: number): void {
    if (w === this.w && h === this.h && this.halfA) return;
    this.w = w;
    this.h = h;
    const gl = this.gl;
    destroyTarget(gl, this.halfA);
    destroyTarget(gl, this.halfB);
    destroyTarget(gl, this.quarterA);
    destroyTarget(gl, this.quarterB);
    destroyTarget(gl, this.rayTarget);
    const hw = Math.max(1, Math.floor(w / 2));
    const hh = Math.max(1, Math.floor(h / 2));
    const qw = Math.max(1, Math.floor(w / 4));
    const qh = Math.max(1, Math.floor(h / 4));
    this.halfA = createTarget(gl, hw, hh, this.internalFormat, gl.RGBA, this.type);
    this.halfB = createTarget(gl, hw, hh, this.internalFormat, gl.RGBA, this.type);
    this.quarterA = createTarget(gl, qw, qh, this.internalFormat, gl.RGBA, this.type);
    this.quarterB = createTarget(gl, qw, qh, this.internalFormat, gl.RGBA, this.type);
    this.rayTarget = createTarget(gl, qw, qh, this.internalFormat, gl.RGBA, this.type);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  private drawInto(target: RenderTarget, shader: Shader): void {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    gl.viewport(0, 0, target.w, target.h);
    gl.bindVertexArray(this.emptyVAO);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  render(sceneTex: WebGLTexture, params: PostParams): void {
    const gl = this.gl;
    if (!this.halfA || !this.halfB || !this.quarterA || !this.quarterB || !this.rayTarget) return;
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.depthMask(false);

    // 1. Bright pass, full -> half.
    this.bright.use().tex('uTex', 0, gl.TEXTURE_2D, sceneTex).v2('uTexel', 1 / this.w, 1 / this.h).f('uThreshold', 1.18).f('uKnee', 0.5);
    this.drawInto(this.halfA, this.bright);

    // 2. Half-res separable blur.
    this.blur.use().tex('uTex', 0, gl.TEXTURE_2D, this.halfA.tex).v2('uDir', 1 / this.halfA.w, 0);
    this.drawInto(this.halfB, this.blur);
    this.blur.tex('uTex', 0, gl.TEXTURE_2D, this.halfB.tex).v2('uDir', 0, 1 / this.halfA.h);
    this.drawInto(this.halfA, this.blur);

    // 3. Quarter-res down-blur for wider glow.
    this.blur.use().tex('uTex', 0, gl.TEXTURE_2D, this.halfA.tex).v2('uDir', 0.9 / this.halfA.w, 0);
    this.drawInto(this.quarterA, this.blur);
    this.blur.tex('uTex', 0, gl.TEXTURE_2D, this.quarterA.tex).v2('uDir', 0, 0.9 / this.quarterA.h);
    this.drawInto(this.quarterB, this.blur);
    this.blur.tex('uTex', 0, gl.TEXTURE_2D, this.quarterB.tex).v2('uDir', 1 / this.quarterA.w, 0);
    this.drawInto(this.quarterA, this.blur);

    // 4. Radial sun shafts from the soft quarter buffer.
    this.rays
      .use()
      .tex('uTex', 0, gl.TEXTURE_2D, this.quarterA.tex)
      .v2('uSunUV', params.sunUV[0], params.sunUV[1])
      .f('uStrength', params.rayStrength);
    this.drawInto(this.rayTarget, this.rays);

    // 5. Composite to the canvas.
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.w, this.h);
    this.composite
      .use()
      .tex('uScene', 0, gl.TEXTURE_2D, sceneTex)
      .tex('uBloomA', 1, gl.TEXTURE_2D, this.halfA.tex)
      .tex('uBloomB', 2, gl.TEXTURE_2D, this.quarterA.tex)
      .tex('uRays', 3, gl.TEXTURE_2D, this.rayTarget.tex)
      .v2('uRes', this.w, this.h)
      .f('uTime', params.time)
      .f('uExposure', params.exposure)
      .f('uBarrel', params.barrel)
      .f('uSpeedBlur', params.speedBlur)
      .f('uDanger', params.danger)
      .f('uWipe', params.wipe)
      .f('uFlash', params.flash)
      .f('uAspect', this.w / Math.max(1, this.h))
      .v3a('uGrade', params.grade)
      .v3a('uSunColor', params.sunColor);
    gl.bindVertexArray(this.emptyVAO);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
    gl.depthMask(true);
  }

  dispose(): void {
    const gl = this.gl;
    destroyTarget(gl, this.halfA);
    destroyTarget(gl, this.halfB);
    destroyTarget(gl, this.quarterA);
    destroyTarget(gl, this.quarterB);
    destroyTarget(gl, this.rayTarget);
    this.halfA = this.halfB = this.quarterA = this.quarterB = this.rayTarget = null;
    this.bright.dispose();
    this.blur.dispose();
    this.rays.dispose();
    this.composite.dispose();
    gl.deleteVertexArray(this.emptyVAO);
  }
}
