/* eslint-disable */

/**
 * The namespaced ID of the dimension type.
 */
export type MinecraftDataPackDimensionType =
  'minecraft:overworld' | 'minecraft:overworld_caves' | 'minecraft:the_nether' | 'minecraft:the_end' | DimensionType;
/**
 * Determines the dimension effect used for this dimension.
 */
export type Effects = 'minecraft:overworld' | 'minecraft:the_nether' | 'minecraft:the_end';
/**
 * Generation settings used for that dimension.
 */
export type Generator = (
  | {
      type: 'minecraft:flat';
      settings?: SuperflatOptions;
    }
  | {
      type: 'minecraft:noise';
      /**
       * The seed used to generate the dimension. In most cases, this is exactly the same as the world seed, but can be different and the dimension generated is based upon this seed and not the world seed.
       */
      seed?: number;
      settings?: Settings;
      biome_source?: BiomeSource;
    }
  | {
      type: 'minecraft:debug';
    }
  | {
      type?: never;
      /**
       * The seed used to generate the dimension. In most cases, this is exactly the same as the world seed, but can be different and the dimension generated is based upon this seed and not the world seed.
       */
      seed?: number;
      biome_source?: BiomeSource;
    }
) & {
  type?: GeneratorType;
  [k: string]: unknown | undefined;
};
/**
 * Layer settings.
 */
export type Layers = LayerOptions[];
/**
 * The noise settings used in the terrain generator. Can be set to a string to use a preset defined in the worldgen/noise_settings folder with a list of customized options.
 */
export type Settings =
  | string
  | {
      [k: string]: unknown | undefined;
    };
/**
 * The ID of the generator.
 */
export type GeneratorType = 'minecraft:flat' | 'minecraft:noise' | 'minecraft:debug';

/**
 * Configuration file defining a dimension for a data pack for Minecraft.
 */
export interface MinecraftDataPackDimension {
  type?: MinecraftDataPackDimensionType;
  generator?: Generator;
  [k: string]: unknown | undefined;
}
/**
 * Configuration file defining a dimension type for a data pack for Minecraft.
 */
export interface DimensionType {
  /**
   * The resource location used for the dimension type.
   */
  name?: string;
  /**
   * Whether the dimensions behaves like the nether (water evaporates and sponges dry) or not. Also lets stalactites drip lava and causes lava to spread faster and thinner.
   */
  ultrawarm?: boolean;
  /**
   * When true, nether portals can spawn zombified piglins. When false, compasses spin randomly, and using a bed to set the respawn point or sleep, is disabled.
   */
  natural?: boolean;
  /**
   * The multiplier applied to coordinates when traveling to the dimension.
   */
  coordinate_scale?: number;
  /**
   * Whether the dimension has skylight access or not.
   */
  has_skylight?: boolean;
  /**
   * Whether the dimension has a bedrock ceiling or not.
   */
  has_ceiling?: boolean;
  /**
   * How much light the dimension has.
   *
   * @default 0.5
   */
  ambient_light?: number;
  /**
   * If this is set to a number, the time of the day is the specified value.
   */
  fixed_time?: boolean | number;
  /**
   * Whether piglins shake and transform to zombified piglins.
   */
  piglin_safe?: boolean;
  /**
   * Bed Words
   *
   * When false, the bed blows up when trying to sleep.
   */
  bed_works?: boolean;
  /**
   * Whether players can charge and use respawn anchors.
   */
  respawn_anchor_works?: boolean;
  /**
   * Whether players with the Bad Omen effect can cause a raid.
   */
  has_raids?: boolean;
  /**
   * The maximum height to which chorus fruits and nether portals can bring players within this dimension. This excludes portals that were already built above the limit as they still connect normally.
   */
  logical_height?: number;
  /**
   * Minimum Y
   *
   * The minimum height in which blocks can exist within this dimension.
   */
  min_y?: number;
  /**
   * The total height in which blocks can exist within this dimension.
   */
  height?: number;
  /**
   * A resource location defining what block tag to use for infiniburn.
   */
  infiniburn?: string;
  /**
   * @default "minecraft:overworld"
   */
  effects?: Effects;
  [k: string]: unknown | undefined;
}
/**
 * Superflat settings.
 */
export interface SuperflatOptions {
  layers?: Layers;
  /**
   * The single biome of the world.
   */
  biome?: string;
  /**
   * Whether or not to generate lakes. If set to true, then water and lava lakes generate often even in biomes where lakes don't normally generate. Lava lakes generate surrounded by different types of stone and ores from the overworld.
   */
  lakes?: boolean;
  /**
   * Whether or not to generate biome-specific decorations like trees, grass, flowers, cacti, etc.
   */
  features?: boolean;
  structures?: StructureOptions;
  [k: string]: unknown | undefined;
}
/**
 * A superflat layer. The first entry is the bottom layer, the last entry is the top layer.
 */
export interface LayerOptions {
  /**
   * The number of blocks in the layer.
   */
  height?: number;
  /**
   * The block the layer is made of.
   */
  block?: string;
  [k: string]: unknown | undefined;
}
/**
 * Structure settings.
 */
export interface StructureOptions {
  stronghold?: StrongholdOptions;
  structures?: Structures;
  [k: string]: unknown | undefined;
}
/**
 * Settings for how strongholds should be spawned.
 */
export interface StrongholdOptions {
  /**
   * Controls how far apart the strongholds are.
   */
  distance?: number;
  /**
   * How many strongholds to generate.
   */
  count?: number;
  spread?: number;
  [k: string]: unknown | undefined;
}
/**
 * Map of structures to use in this dimension.
 */
export interface Structures {
  [k: string]: Structure | undefined;
}
export interface Structure {
  /**
   * Average distance between two structure placement attempts of this type in chunks.
   */
  spacing?: number;
  /**
   * Minimum distance between two structures of this type in chunks; must be less than spacing.
   */
  separation?: number;
  /**
   * A number that assists in randomization.
   */
  salt?: number;
  [k: string]: unknown | undefined;
}
/**
 * Settings dictating which biomes and biome shapes.
 */
export interface BiomeSource {
  /**
   * The seed used for biome generation.
   */
  seed?: number;
  /**
   * A list of biome IDs to generate.
   */
  biomes?: unknown[];
  /**
   * The type of biome generation.
   */
  type?: string;
  [k: string]: unknown | undefined;
}
