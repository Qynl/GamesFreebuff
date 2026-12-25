import { mat3, mat4, vec3 } from 'gl-matrix';

export function compileShader(gl: WebGL2RenderingContext, type: number, src: string, label: string): WebGLShader {
  const sh = gl.createShader(type);
  if (!sh) throw new Error(`Could not create shader ${label}`);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh) || 'unknown error';
    gl.deleteShader(sh);
    throw new Error(`Shader compile failed [${label}]: ${log}`);
  }
  return sh;
}

export function createProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string, label: string): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc, `${label}.vert`);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc, `${label}.frag`);
  const prog = gl.createProgram();
  if (!prog) throw new Error('Could not create program');
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(prog) || 'unknown error';
    gl.deleteProgram(prog);
    throw new Error(`Program link failed [${label}]: ${log}`);
  }
  return prog;
}

export class Shader {
  readonly program: WebGLProgram;
  private locs = new Map<string, WebGLUniformLocation | null>();

  constructor(
    private gl: WebGL2RenderingContext,
    vsSrc: string,
    fsSrc: string,
    readonly label: string,
  ) {
    this.program = createProgram(gl, vsSrc, fsSrc, label);
  }

  use(): this {
    this.gl.useProgram(this.program);
    return this;
  }

  loc(name: string): WebGLUniformLocation | null {
    if (!this.locs.has(name)) {
      this.locs.set(name, this.gl.getUniformLocation(this.program, name));
    }
    return this.locs.get(name) ?? null;
  }

  f(name: string, v: number): this {
    this.gl.uniform1f(this.loc(name), v);
    return this;
  }
  i(name: string, v: number): this {
    this.gl.uniform1i(this.loc(name), v);
    return this;
  }
  v2(name: string, x: number, y: number): this {
    this.gl.uniform2f(this.loc(name), x, y);
    return this;
  }
  v3(name: string, x: number, y: number, z: number): this {
    this.gl.uniform3f(this.loc(name), x, y, z);
    return this;
  }
  v3a(name: string, a: readonly [number, number, number]): this {
    this.gl.uniform3f(this.loc(name), a[0], a[1], a[2]);
    return this;
  }
  m3(name: string, m: mat3): this {
    this.gl.uniformMatrix3fv(this.loc(name), false, m);
    return this;
  }
  m4(name: string, m: mat4): this {
    this.gl.uniformMatrix4fv(this.loc(name), false, m);
    return this;
  }
  tex(name: string, unit: number, target: number, texture: WebGLTexture): this {
    this.gl.activeTexture(this.gl.TEXTURE0 + unit);
    this.gl.bindTexture(target, texture);
    this.gl.uniform1i(this.loc(name), unit);
    return this;
  }

  dispose(): void {
    this.gl.deleteProgram(this.program);
  }
}

export interface RenderTarget {
  fbo: WebGLFramebuffer;
  tex: WebGLTexture;
  w: number;
  h: number;
}

export function createTarget(
  gl: WebGL2RenderingContext,
  w: number,
  h: number,
  internalFormat: number,
  format: number,
  type: number,
  filter: number = gl.LINEAR,
): RenderTarget {
  const tex = gl.createTexture();
  if (!tex) throw new Error('Could not create texture');
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const fbo = gl.createFramebuffer();
  if (!fbo) throw new Error('Could not create framebuffer');
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  if (status !== gl.FRAMEBUFFER_COMPLETE) {
    throw new Error(`Framebuffer incomplete: 0x${status.toString(16)}`);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.bindTexture(gl.TEXTURE_2D, null);
  return { fbo, tex, w, h };
}

export function destroyTarget(gl: WebGL2RenderingContext, t: RenderTarget | null): void {
  if (!t) return;
  gl.deleteFramebuffer(t.fbo);
  gl.deleteTexture(t.tex);
}

export function hexToLinear(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const f = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return [f(r), f(g), f(b)];
}

export function srgbVec(hex: string): vec3 {
  const c = hexToLinear(hex);
  return vec3.fromValues(c[0], c[1], c[2]);
}

export function basisMat4(out: mat4, origin: vec3 | number[], xAxis: number[], yAxis: number[], zAxis: number[], sx = 1, sy = 1, sz = 1): mat4 {
  out[0] = xAxis[0] * sx;
  out[1] = xAxis[1] * sx;
  out[2] = xAxis[2] * sx;
  out[3] = 0;
  out[4] = yAxis[0] * sy;
  out[5] = yAxis[1] * sy;
  out[6] = yAxis[2] * sy;
  out[7] = 0;
  out[8] = zAxis[0] * sz;
  out[9] = zAxis[1] * sz;
  out[10] = zAxis[2] * sz;
  out[11] = 0;
  out[12] = origin[0];
  out[13] = origin[1];
  out[14] = origin[2];
  out[15] = 1;
  return out;
}

/** Orient a local +Y axis along dir, with local +Z as close to hintZ as possible. */
export function mat4BasisFromY(out: mat4, origin: number[], dir: number[], hintZ: number[], sx: number, sy: number, sz: number): mat4 {
  let yx = dir[0];
  let yy = dir[1];
  let yz = dir[2];
  const yl = Math.hypot(yx, yy, yz) || 1;
  yx /= yl;
  yy /= yl;
  yz /= yl;
  let zx = hintZ[0] - yx * (yx * hintZ[0] + yy * hintZ[1] + yz * hintZ[2]);
  let zy = hintZ[1] - yy * (yx * hintZ[0] + yy * hintZ[1] + yz * hintZ[2]);
  let zz = hintZ[2] - yz * (yx * hintZ[0] + yy * hintZ[1] + yz * hintZ[2]);
  let zl = Math.hypot(zx, zy, zz);
  if (zl < 1e-5) {
    zx = 0;
    zy = 0;
    zz = 1;
    zl = 1;
  }
  zx /= zl;
  zy /= zl;
  zz /= zl;
  // X = Y × Z
  const xx = yy * zz - yz * zy;
  const xy = yz * zx - yx * zz;
  const xz = yx * zy - yy * zx;
  return basisMat4(out, origin, [xx, xy, xz], [yx, yy, yz], [zx, zy, zz], sx, sy, sz);
}

export type Mat4 = mat4;
export type Mat3 = mat3;
