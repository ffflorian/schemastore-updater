/* eslint-disable */

/**
 * Configuration file defining a predicate for a data pack for Minecraft.
 */
export type MinecraftDataPackPredicate = (
  | {
      conditions: 'minecraft:alternative';
      terms?: Terms;
    }
  | {
      conditions: 'minecraft:block_state_property';
      /**
       * A block ID.
       */
      block?: string;
      properties?: Properties;
    }
  | {
      conditions: 'minecraft:damage_source_properties';
      /**
       * Predicate applied to the damage source.
       */
      predicate?: TagsCommonToAllDamageTypes;
    }
  | {
      conditions: 'minecraft:entity_properties';
      entity?: Entity;
      /**
       * Predicate applied to entity.
       */
      predicate?: TagsCommonToAllEntities;
    }
  | {
      conditions: 'minecraft:entity_scores';
      entity?: Entity;
      scores?: Scores;
    }
  | {
      conditions: 'minecraft:inverted';
      term?: Term;
    }
  | {
      conditions: 'minecraft:killed_by_player';
      /**
       * If true, the condition passes if killer_player is not available.
       */
      inverse?: boolean;
    }
  | {
      conditions: 'minecraft:location_check';
      /**
       * Offsets to location.
       */
      offsetX?: number;
      /**
       * Offsets to location.
       */
      offsetY?: number;
      /**
       * Offsets to location.
       */
      offsetZ?: number;
      /**
       * Predicate applied to location.
       */
      predicate?: TagsCommonToAllLocations;
    }
  | {
      conditions: 'minecraft:match_tool';
      /**
       * Predicate applied to item.
       */
      predicate?: TagsCommonToAllItems;
    }
  | {
      conditions: 'minecraft:random_chance';
      /**
       * Success rate.
       */
      chance?: number;
    }
  | {
      conditions: 'minecraft:random_chance_with_looting';
      /**
       * Base success rate.
       */
      chance?: number;
      /**
       * Looting adjustment to the base success rate. Formula is chance + (looting_level * looting_multiplier).
       */
      looting_multiplier?: number;
    }
  | {
      conditions: 'minecraft:reference';
      /**
       * The namespaced ID of the condition (predicate) referred to. A cyclic reference causes a parsing failure.
       */
      name?: string;
    }
  | {
      conditions: 'minecraft:survives_explosion';
    }
  | {
      conditions: 'minecraft:table_bonus';
      /**
       * Id of enchantment.
       */
      enchantment?: number;
      /**
       * List of probabilities for enchantment level, indexed from 0.
       */
      chances?: unknown[];
    }
  | {
      conditions: 'minecraft:time_check';
      value?: MinecraftDataPackPredicateValue;
      /**
       * Time gets modulo-divided by this value (for example, if set to 24000, value operates on a time period of daytime ticks just like /time query daytime).
       */
      period?: number;
    }
  | {
      conditions: 'minecraft:weather_check';
      /**
       * If true, the condition evaluates to true only if it's raining or thundering.
       */
      raining?: boolean;
      /**
       * If true, the condition evaluates to true only if it's thundering.
       */
      thundering?: boolean;
    }
  | {
      conditions: 'minecraft:value_check';
      value?: MinecraftDataPackPredicateValue1;
      range?: Range;
    }
  | {
      conditions?: never;
      terms?: Terms;
      /**
       * A block ID.
       */
      block?: string;
      properties?: Properties;
      scores?: Scores;
      term?: Term;
      /**
       * If true, the condition passes if killer_player is not available.
       */
      inverse?: boolean;
      /**
       * Offsets to location.
       */
      offsetX?: number;
      /**
       * Offsets to location.
       */
      offsetY?: number;
      /**
       * Offsets to location.
       */
      offsetZ?: number;
      /**
       * Looting adjustment to the base success rate. Formula is chance + (looting_level * looting_multiplier).
       */
      looting_multiplier?: number;
      /**
       * The namespaced ID of the condition (predicate) referred to. A cyclic reference causes a parsing failure.
       */
      name?: string;
      /**
       * Id of enchantment.
       */
      enchantment?: number;
      /**
       * List of probabilities for enchantment level, indexed from 0.
       */
      chances?: unknown[];
      /**
       * Time gets modulo-divided by this value (for example, if set to 24000, value operates on a time period of daytime ticks just like /time query daytime).
       */
      period?: number;
      /**
       * If true, the condition evaluates to true only if it's raining or thundering.
       */
      raining?: boolean;
      /**
       * If true, the condition evaluates to true only if it's thundering.
       */
      thundering?: boolean;
      range?: Range;
    }
) & {
  conditions?: Conditions;
  [k: string]: unknown | undefined;
};
/**
 * The effect amplifier.
 */
export type Amplifier = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The max value.
 */
export type Max = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (NumberProvider | number | boolean);
/**
 * The number provider type.
 */
export type NumberProviderType = 'minecraft:constant' | 'minecraft:uniform' | 'minecraft:binomial' | 'minecraft:score';
/**
 * The minimum value.
 */
export type Minimum = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (NumberProvider | number | boolean);
/**
 * The effect duration in ticks.
 */
export type Duration = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The amount of the item.
 */
export type Count = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The durability of the item.
 */
export type Durability = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The level of the enchantment.
 */
export type Levels = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
export type Enchantments = Enchantment[];
/**
 * The biome the entity is currently in.
 */
export type Biome =
  | 'badlands'
  | 'badlands_plateau'
  | 'beach'
  | 'birch_forest'
  | 'birch_forest_hills'
  | 'cold_ocean'
  | 'dark_forest'
  | 'dark_forest_hills'
  | 'deep_cold_ocean'
  | 'deep_frozen_ocean'
  | 'deep_lukewarm_ocean'
  | 'deep_ocean'
  | 'deep_warm_ocean'
  | 'desert'
  | 'desert_hills'
  | 'desert_lakes'
  | 'end_barrens'
  | 'end_highlands'
  | 'end_midlands'
  | 'eroded_badlands'
  | 'flower_forest'
  | 'forest'
  | 'frozen_ocean'
  | 'frozen_river'
  | 'giant_spruce_taiga'
  | 'giant_spruce_taiga_hills'
  | 'giant_tree_taiga'
  | 'giant_tree_taiga_hills'
  | 'gravelly_mountains'
  | 'ice_spikes'
  | 'jungle'
  | 'jungle_edge'
  | 'jungle_hills'
  | 'lukewarm_ocean'
  | 'modified_badlands_plateau'
  | 'modified_gravelly_mountains'
  | 'modified_jungle'
  | 'modified_jungle_edge'
  | 'modified_wooded_badlands_plateau'
  | 'mountain_edge'
  | 'mountains'
  | 'mushroom_field_shore'
  | 'mushroom_fields'
  | 'nether'
  | 'ocean'
  | 'plains'
  | 'river'
  | 'savanna'
  | 'savanna_plateau'
  | 'shattered_savanna'
  | 'shattered_savanna_plateau'
  | 'small_end_islands'
  | 'snowy_beach'
  | 'snowy_mountains'
  | 'snowy_taiga'
  | 'snowy_taiga_hills'
  | 'snowy_taiga_mountains'
  | 'snowy_tundra'
  | 'stone_shore'
  | 'sunflower_plains'
  | 'swamp'
  | 'swamp_hills'
  | 'taiga'
  | 'taiga_hills'
  | 'taiga_mountains'
  | 'tall_birch_forest'
  | 'tall_birch_hills'
  | 'the_end'
  | 'the_void'
  | 'warm_ocean'
  | 'wooded_badlands_plateau'
  | 'wooded_hills'
  | 'wooded_mountains';
/**
 * Block property key and value pair.
 */
export type Key = (
  | boolean
  | number
  | string
  | {
      [k: string]: unknown | undefined;
    }
) &
  (IntegerRange | boolean | number | string);
/**
 * Name of a structure.
 */
export type Feature =
  | 'buried_treasure'
  | 'desert_pyramid'
  | 'endcity'
  | 'fortress'
  | 'igloo'
  | 'jungle_pyramid'
  | 'mansion'
  | 'mineshaft'
  | 'monument'
  | 'ocean_ruin'
  | 'pillager_outpost'
  | 'shipwreck'
  | 'stronghold'
  | 'swamp_hut'
  | 'village';
/**
 * A map of fluid property names to values. Test will fail if the fluid doesn't match.
 */
export type FluidState = (
  | boolean
  | number
  | string
  | {
      [k: string]: unknown | undefined;
    }
) &
  (IntegerRange | boolean | number | string);
/**
 * The light Level of visible light. Calculated using: (max(sky-darkening,block)).
 */
export type Light1 = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The game mode of the player.
 */
export type GameMode = 'survival' | 'adventure' | 'creative' | 'spectator';
/**
 * The level of the player.
 */
export type Level = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The statistic base.
 */
export type StatsType =
  | 'minecraft:custom'
  | 'minecraft:crafted'
  | 'minecraft:used'
  | 'minecraft:broken'
  | 'minecraft:mined'
  | 'minecraft:killed'
  | 'minecraft:picked_up'
  | 'minecraft:dropped'
  | 'minecraft:killed_by';
/**
 * The value of the statistic.
 */
export type StatsValue = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * Specifies the entity to check for the condition.
 */
export type Entity = 'this' | 'killer' | 'killer_player';
/**
 * The time value in ticks.
 */
export type MinecraftDataPackPredicateValue = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The value to test.
 */
export type MinecraftDataPackPredicateValue1 = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (NumberProvider | number | boolean);
/**
 * If true, the condition evaluates to true only if it's thundering.
 */
export type Range = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
) &
  (IntegerRange | number | boolean);
/**
 * The condition's ID.
 */
export type Conditions =
  | 'minecraft:alternative'
  | 'minecraft:block_state_property'
  | 'minecraft:damage_source_properties'
  | 'minecraft:entity_properties'
  | 'minecraft:entity_scores'
  | 'minecraft:inverted'
  | 'minecraft:killed_by_player'
  | 'minecraft:location_check'
  | 'minecraft:match_tool'
  | 'minecraft:random_chance'
  | 'minecraft:random_chance_with_looting'
  | 'minecraft:reference'
  | 'minecraft:survives_explosion'
  | 'minecraft:table_bonus'
  | 'minecraft:time_check'
  | 'minecraft:weather_check'
  | 'minecraft:value_check';

/**
 * A list of conditions to join using 'or'.
 */
export interface Terms {
  [k: string]: unknown | undefined;
}
/**
 * A map of block property names to values.
 */
export interface Properties {
  [k: string]: string | undefined;
}
export interface TagsCommonToAllDamageTypes {
  /**
   * Checks if the damage bypassed the armor of the player (suffocation damage predominantly).
   */
  bypasses_armor?: boolean;
  /**
   * Checks if the damage bypassed the invulnerability status of the player (void or /kill damage).
   */
  bypasses_invulnerability?: boolean;
  /**
   * Checks if the damage was caused by starvation.
   */
  bypasses_magic?: boolean;
  direct_entity?: DirectEntity;
  /**
   * Checks if the damage originated from an explosion.
   */
  is_explosion?: boolean;
  /**
   * Checks if the damage originated from fire.
   */
  is_fire?: boolean;
  /**
   * Checks if the damage originated from magic.
   */
  is_magic?: boolean;
  /**
   * Checks if the damage originated from a projectile.
   */
  is_projectile?: boolean;
  /**
   * Checks if the damage originated from lightning.
   */
  is_lightning?: boolean;
  /**
   * Checks the entity that was the source of the damage (for example: The skeleton that shot the arrow).
   */
  source_entity?: TagsCommonToAllEntities;
  [k: string]: unknown | undefined;
}
/**
 * The entity that was the direct cause of the damage.
 */
export interface DirectEntity {
  [k: string]: unknown | undefined;
}
export interface TagsCommonToAllEntities {
  distance?: Distance;
  effects?: Effects;
  equipment?: Equipment;
  flags?: Flags;
  lightning_bolt?: LightningBolt;
  location?: TagsCommonToAllLocations;
  /**
   * An NBT string.
   */
  nbt?: string;
  /**
   * The entity directly riding this entity.
   */
  passenger?: TagsCommonToAllEntities;
  player?: Player;
  /**
   * Location predicate for the block the entity is standing on.
   */
  stepping_on?: TagsCommonToAllLocations;
  /**
   * The team the entity belongs to.
   */
  team?: string;
  /**
   * An entity ID.
   */
  type?: string;
  /**
   * The entity which this entity is targeting for attacks.
   */
  targeted_entity?: TagsCommonToAllEntities;
  /**
   *  The vehicle that the entity is riding on.
   */
  vehicle?: TagsCommonToAllEntities;
  [k: string]: unknown | undefined;
}
export interface Distance {
  absolute?: NumberRange;
  horizontal?: NumberRange;
  x?: NumberRange;
  y?: NumberRange;
  z?: NumberRange;
  [k: string]: unknown | undefined;
}
export interface NumberRange {
  /**
   * The max value.
   */
  max?: number;
  /**
   * Minimum
   *
   * The minimum value.
   */
  min?: number;
  [k: string]: unknown | undefined;
}
/**
 * A map of status effects.
 */
export interface Effects {
  [k: string]: Effect | undefined;
}
/**
 * A status effect with the key name being the status effect name.
 */
export interface Effect {
  /**
   * Whether the effect is from a beacon.
   */
  ambient?: boolean;
  amplifier?: Amplifier;
  duration?: Duration;
  /**
   * Whether the effect has visible particles.
   */
  visible?: boolean;
  [k: string]: unknown | undefined;
}
export interface IntegerRange {
  max?: Max;
  min?: Minimum;
  [k: string]: unknown | undefined;
}
export interface NumberProvider {
  type?: NumberProviderType;
  [k: string]: unknown | undefined;
}
export interface Equipment {
  mainhand?: TagsCommonToAllItems;
  offhand?: TagsCommonToAllItems;
  head?: TagsCommonToAllItems;
  chest?: TagsCommonToAllItems;
  legs?: TagsCommonToAllItems;
  feet?: TagsCommonToAllItems;
  [k: string]: unknown | undefined;
}
export interface TagsCommonToAllItems {
  count?: Count;
  durability?: Durability;
  /**
   * List of enchantments.
   */
  enchantments?: Enchantments;
  /**
   * List of stored enchantments.
   */
  stored_enchantments?: Enchantments;
  /**
   * List of item IDs.
   */
  items?: unknown[];
  /**
   * An NBT string.
   */
  nbt?: string;
  /**
   * A brewed potion ID.
   */
  potion?: string;
  /**
   * An item data pack tag.
   */
  tag?: string;
  [k: string]: unknown | undefined;
}
export interface Enchantment {
  /**
   * An enchantment ID.
   */
  enchantment?: string;
  levels?: Levels;
  [k: string]: unknown | undefined;
}
/**
 * Predicate Flags to be checked.
 */
export interface Flags {
  /**
   * Test whether the entity is or is not on fire.
   */
  is_on_fire?: unknown;
  /**
   * Test whether the entity is or is not sneaking.
   */
  is_sneaking?: boolean;
  /**
   * Test whether the entity is or is not sprinting.
   */
  is_sprinting?: boolean;
  /**
   * Test whether the entity is or is not swimming.
   */
  is_swimming?: boolean;
  /**
   * Test whether the entity is or is not a baby variant.
   */
  is_baby?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Lightning bolt properties to be checked. Fails when entity is not a lightning bolt.
 */
export interface LightningBolt {
  /**
   * Number of blocks set on fire by this lightning bolt.
   */
  blocks_set_on_fire?: number;
  /**
   * Entity properties of entities struck by this lightning bolt. If present, this tag must match one or more entities.
   */
  entity_struck?: TagsCommonToAllEntities;
  [k: string]: unknown | undefined;
}
export interface TagsCommonToAllLocations {
  biome?: Biome;
  block?: Block;
  /**
   * The dimension the entity is currently in.
   */
  dimension?: string;
  feature?: Feature;
  fluid?: Fluid;
  light?: Light;
  position?: Position;
  /**
   * True if the block is closely above a campfire or soul campfire.
   */
  smokey?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The block at the location.
 */
export interface Block {
  /**
   * A list of block IDs.
   */
  blocks?: unknown[];
  /**
   * The block tag.
   */
  tag?: string;
  /**
   * The block NBT.
   */
  nbt?: string;
  state?: BlockState;
  [k: string]: unknown | undefined;
}
/**
 * A map of block property names to values. Test will fail if the block doesn't match.
 */
export interface BlockState {
  key?: Key;
  [k: string]: unknown | undefined;
}
/**
 * The fluid at the location.
 */
export interface Fluid {
  /**
   * The fluid ID.
   */
  fluid?: string;
  /**
   * The fluid tag.
   */
  tag?: string;
  state?: FluidState;
  [k: string]: unknown | undefined;
}
/**
 * The light at the location.
 */
export interface Light {
  light?: Light1;
  [k: string]: unknown | undefined;
}
export interface Position {
  /**
   * The X position.
   */
  x?: NumberRange;
  /**
   * The Y position.
   */
  y?: NumberRange;
  /**
   * The Z position.
   */
  z?: NumberRange;
  [k: string]: unknown | undefined;
}
/**
 * Player properties to be checked. Fails when entity is not a player.
 */
export interface Player {
  /**
   * The entity that the player is looking at, as long as it is visible and within a radius of 100 blocks.
   */
  looking_at?: TagsCommonToAllEntities;
  advancements?: Advancements;
  gamemode?: GameMode;
  level?: Level;
  recipes?: Recipes;
  stats?: Stats;
  [k: string]: unknown | undefined;
}
/**
 * A map of advancements to check.
 */
export interface Advancements {
  /**
   * An advancement ID.
   */
  [k: string]:
    | boolean
    | {
        [k: string]: boolean | undefined;
      }
    | undefined;
}
/**
 * A map of recipes to check.
 */
export interface Recipes {
  [k: string]: boolean | undefined;
}
/**
 * List of statistics to match.
 */
export interface Stats {
  [k: string]:
    | {
        type?: StatsType;
        /**
         * The statistic ID. Mostly mimics the criteria used for defining scoreboard objectives.
         */
        stat?: string;
        value?: StatsValue;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
/**
 * Scores to check. All specified scores must pass for the condition to pass.
 */
export interface Scores {
  [k: string]:
    | ((
        | number
        | {
            [k: string]: unknown | undefined;
          }
        | boolean
      ) &
        (IntegerRange | number | boolean))
    | undefined;
}
/**
 * The condition to be negated.
 */
export interface Term {
  [k: string]: unknown | undefined;
}
