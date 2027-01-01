/* eslint-disable */

/**
 * Determines the dimension effect used for this dimension.
 */
export type Effects = 'minecraft:overworld' | 'minecraft:the_nether' | 'minecraft:the_end';

/**
 * Configuration file defining a dimension type for a data pack for Minecraft.
 */
export interface MinecraftDataPackDimensionType {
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
