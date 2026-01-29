import * as THREE from 'three';
import { rng } from '../../util/rng';
import { NoiseGenerator } from './noise';
import { TerrainOptions } from './terrain-options';

export function generateBushesForChunk(
  options: TerrainOptions & {
    baseBushes: THREE.LOD[];
    centerX: number;
    centerZ: number;
    chunkPlaneWidth: number;
    chunkPlaneDepth: number;
    sampleFromHeightData: (x: number, z: number) => number;
    noiseGenerator: NoiseGenerator;
  },
) {
  const objects: THREE.Object3D[] = [];
  if (options.baseBushes.length === 0) return objects;

  const tx = options.centerX / options.cellSize;
  const tz = options.centerZ / options.cellSize;
  const bushNoiseOptions = {
    lacunarity: options.lacunarity,
    octaves: options.treeNoiseOctaves,
    persistence: options.treeNoisePersistence,
    scale: options.treeNoiseScale,
  } as const;

  const bRaw = options.noiseGenerator.sampleOctaves(tx, tz, {
    ...bushNoiseOptions,
    offsetZ: options.seed + 6000,
  });

  let amp = 1;
  let ampSum = 0;
  for (let index = 0; index < options.treeNoiseOctaves; index += 1) {
    ampSum += amp;
    amp *= options.treeNoisePersistence;
  }
  const densityNormalized = Math.max(
    0,
    Math.min(1, (bRaw / (ampSum || 1) + 1) * 0.5),
  );

  let bushCount = 0;
  const bushThreshold = 0.35;
  if (densityNormalized > bushThreshold)
    bushCount = Math.floor(options.maxTreesPerChunk * 0.6);

  const margin = options.cellSize;
  for (let bi = 0; bi < bushCount; bi += 1) {
    const rx = rng.float(
      -(options.chunkPlaneWidth / 2 - margin),
      options.chunkPlaneWidth / 2 - margin,
    );
    const rz = rng.float(
      -(options.chunkPlaneDepth / 2 - margin),
      options.chunkPlaneDepth / 2 - margin,
    );
    const worldX = options.centerX + rx;
    const worldZ = options.centerZ + rz;
    const y = options.sampleFromHeightData(worldX, worldZ);
    if (y <= options.waterLevel + 12) continue;
    if (y >= 240) continue;

    const pickIndex =
      rng.int(options.baseBushes.length) % options.baseBushes.length;
    const prototype = options.baseBushes[pickIndex];
    const bushClone = prototype.clone(true);
    const scaleFactor = 0.4 + rng.random() * 0.8;
    bushClone.scale.set(scaleFactor, scaleFactor, scaleFactor);
    bushClone.position.set(worldX, y - 1, worldZ);
    objects.push(bushClone);
  }
  return objects;
}
