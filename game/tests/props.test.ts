import { afterEach, describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { buildProps } from '../src/game/props';
import { WorldBuilder, type BucketKey } from '../src/game/geometry';
import { generateLayout, idx, Tile, type Layout } from '../src/game/generator';
import type { TextureLibrary } from '../src/game/textures';

/**
 * Minimal canvas stub so the real props builder (wall signs, posters, labels) runs in the
 * Node test environment. Only `document.createElement('canvas')` and the 2D calls made by
 * `makeLabelTexture` are needed; no pixels are read.
 */
function stubCanvasDocument(): void {
  const makeContext = (): unknown => {
    const state: Record<string, unknown> = {};
    return new Proxy(state, {
      get(target, prop) {
        if (typeof prop !== 'string') return undefined;
        if (prop in target) return target[prop];
        if (prop === 'measureText') return (text: string) => ({ width: String(text).length * 10 });
        if (prop === 'createLinearGradient') return () => ({ addColorStop() {} });
        return () => undefined;
      },
      set(target, prop, value) {
        target[String(prop)] = value;
        return true;
      },
    });
  };
  vi.stubGlobal('document', {
    createElement: (tag: string) => {
      if (tag !== 'canvas') throw new Error(`unexpected element: ${tag}`);
      return { width: 0, height: 0, getContext: () => makeContext() };
    },
  });
}

/** Digest of every merged geometry bucket that the builder actually placed. */
function geometryDigest(builder: WorldBuilder): Record<string, { vertices: number; hash: string }> {
  const textures = new Proxy({}, { get: () => ({ map: null, bump: null }) }) as unknown as TextureLibrary;
  const built = builder.build(textures);
  const out: Record<string, { vertices: number; hash: string }> = {};
  for (const key of (Object.keys(built.geometries) as BucketKey[]).sort()) {
    const geo = built.geometries[key];
    if (!geo) continue;
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    const arr = pos.array as ArrayLike<number>;
    let hash = 2166136261 >>> 0;
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      const v = Math.round(arr[i] * 1000);
      sum = (sum + v) % 2147483647;
      hash ^= v & 0xffffffff;
      hash = Math.imul(hash, 16777619) >>> 0;
    }
    out[key] = { vertices: pos.count, hash: `${arr.length}:${hash}:${sum}` };
  }
  return out;
}

function signatureFor(room: { w: number; h: number; shape: string; ceiling: number; carved: string[] }, built: string | null): string {
  return `${room.w}x${room.h}:${room.shape}:${room.ceiling.toFixed(2)}:${room.carved.slice().sort().join(';')}:${built ?? 'none'}`;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('buildProps feature fallback record', () => {
  it('builds the substitute feature, records the fallback and matches the substitute geometry', () => {
    stubCanvasDocument();
    const source: Layout = generateLayout('BLACKWATER-01');
    // Hydro prefers flooded first, so a failed catwalk falls back to flooded.
    const target = source.rooms.find((r) => r.theme === 'hydro');
    expect(target, 'hydro room').toBeTruthy();
    const roomId = target!.id;
    // Catwalk needs ceiling - 1.42 >= 2.6 (ceiling >= 4.02); 3.20 makes the declared builder fail.
    const ceiling = 3.2;

    const fallbackLayout: Layout = structuredClone(source);
    const fallbackRoom = fallbackLayout.rooms[roomId];
    fallbackRoom.ceiling = ceiling;
    fallbackRoom.feature = 'catwalk';
    const fallbackBuilder = new WorldBuilder();
    buildProps(fallbackBuilder, fallbackLayout, fallbackLayout.seedNum, []);

    expect(fallbackRoom.feature).toBe('catwalk');
    expect(fallbackRoom.featureFallbackFrom).toBe('catwalk');
    expect(fallbackRoom.builtFeature).toBe('flooded');
    expect(fallbackRoom.builtSignature).toBe(signatureFor(fallbackRoom, 'flooded'));

    // Reference build with the substitute declared directly: same seed, same room, same ceiling.
    const referenceLayout: Layout = structuredClone(source);
    const referenceRoom = referenceLayout.rooms[roomId];
    referenceRoom.ceiling = ceiling;
    referenceRoom.feature = 'flooded';
    const referenceBuilder = new WorldBuilder();
    buildProps(referenceBuilder, referenceLayout, referenceLayout.seedNum, []);

    expect(referenceRoom.featureFallbackFrom).toBeNull();
    expect(referenceRoom.builtFeature).toBe('flooded');
    expect(referenceRoom.builtSignature).toBe(signatureFor(referenceRoom, 'flooded'));

    // Every bucket and vertex of the fallback build equals the build where flooded was declared:
    // the recorded built feature and signature describe the geometry that was really placed.
    const fallbackDigest = geometryDigest(fallbackBuilder);
    const referenceDigest = geometryDigest(referenceBuilder);
    expect(fallbackDigest).toEqual(referenceDigest);
    // The flooded water sheet (glass) is present and identical in both builds.
    expect(fallbackDigest.glass, 'flooded floor geometry').toBeTruthy();
    expect(fallbackDigest.glass.vertices).toBeGreaterThan(0);
    expect(fallbackDigest.glass).toEqual(referenceDigest.glass);
  });

  it('records a null built feature and a none signature when no feature builder can place geometry', () => {
    stubCanvasDocument();
    const layout: Layout = structuredClone(generateLayout('BLACKWATER-01'));
    const target = layout.rooms.find((r) => r.theme === 'hydro') ?? layout.rooms[0];
    // Remove every floor tile of the room so no substitute feature can claim or place geometry.
    for (let z = target.z; z < target.z + target.h; z++) {
      for (let x = target.x; x < target.x + target.w; x++) layout.grid[idx(x, z)] = Tile.Void;
    }
    target.ceiling = 3.2;
    target.feature = 'catwalk';
    const builder = new WorldBuilder();
    buildProps(builder, layout, layout.seedNum, []);

    expect(target.feature).toBe('catwalk');
    expect(target.featureFallbackFrom).toBe('catwalk');
    expect(target.builtFeature).toBeNull();
    expect(target.builtSignature).toBe(signatureFor(target, null));
    expect(target.builtSignature!.endsWith(':none')).toBe(true);
  });
});
