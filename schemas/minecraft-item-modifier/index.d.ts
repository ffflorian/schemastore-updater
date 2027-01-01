/* eslint-disable */

export type Formula = 'binomial_with_bonus_count' | 'uniform_bonus_count' | 'ore_drops';
export type Source =
  | 'block_entity'
  | 'this'
  | 'killer'
  | 'killer_player'
  | (string & {})
  | {
      type?: SourceType;
      [k: string]: unknown | undefined;
    };
/**
 * NBT provider type.
 */
export type SourceType = 'minecraft:context' | 'minecraft:storage';
/**
 * A list of copy operations.
 */
export type Operations = {
  /**
   * The NBT path to copy from.
   */
  source?: string;
  /**
   * The NBT path to copy to, starting from the item's tag tag.
   */
  target?: string;
  /**
   * Operation
   *
   * Can be replace to replace any existing contents of the target, append to append to a list, or merge to merge into a compound tag.
   */
  op?: string;
  [k: string]: unknown | undefined;
}[];
/**
 * Specifies the exact enchantment level to use.
 */
export type Levels = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
/**
 * The number provider type.
 */
export type NumberProviderType = 'minecraft:constant' | 'minecraft:uniform' | 'minecraft:binomial' | 'minecraft:score';
/**
 * Specifies the exact limit to use.
 */
export type Limit = (
  | number
  | {
      min?: Minimum;
      max?: Max;
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
/**
 * Minimum limit to use.
 */
export type Minimum = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
/**
 * Max limit to use.
 */
export type Max = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
export type Count = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
export type Operation = 'addition' | 'multiply_base' | 'multiply_total';
/**
 * Specifies the amount of the modifier.
 */
export type Amount = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
/**
 * Slots the item must be in for the modifier to take effect.
 */
export type Slot = SlotEnum & (string | ('mainhand' | 'offhand' | 'feet' | 'legs' | 'chest' | 'head')[]);
export type SlotEnum = 'mainhand' | 'offhand' | 'feet' | 'legs' | 'chest' | 'head';
export type Modifiers = {
  [k: string]:
    | {
        /**
         * Name of the modifier.
         */
        name?: string;
        /**
         * The name of the attribute this modifier is to act upon.
         */
        attribute?: string;
        operation?: Operation;
        amount?: Amount;
        /**
         * UUID of the modifier following.
         */
        id?: string;
        slot?: Slot;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * The color for this pattern.
 */
export type Color =
  | 'white'
  | 'orange'
  | 'magenta'
  | 'light_blue'
  | 'yellow'
  | 'lime'
  | 'pink'
  | 'gray'
  | 'light_gray'
  | 'cyan'
  | 'purple'
  | 'blue'
  | 'brown'
  | 'green'
  | 'red'
  | 'black';
/**
 * List of patterns.
 */
export type Patterns = {
  [k: string]:
    | {
        /**
         * The pattern type.
         */
        pattern?: string;
        color?: Color;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * Specifies the damage fraction to set (1.0 is undamaged, 0.0 is zero durability left).
 */
export type Damage = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
/**
 * List of JSON text components. Each list entry represents one line of the lore. Advanced components are resolved only if entity successfully targets an entity.
 */
export type Lore = {
  [k: string]: unknown | undefined;
}[];
/**
 * A JSON text component name, allowing color, translations, etc. Advanced components are resolved only if entity successfully targets an entity.
 */
export type Name =
  | unknown[]
  | {
      [k: string]: unknown | undefined;
    }
  | string;
/**
 * The duration of the effect.
 */
export type Duration = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
/**
 * The effects to apply.
 */
export type Effects = {
  [k: string]:
    | {
        /**
         * The effect ID.
         */
        type?: string;
        duration?: Duration;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * Namespaced ID of the function to apply.
 */
export type Function =
  | 'minecraft:apply_bonus'
  | 'minecraft:copy_name'
  | 'minecraft:copy_nbt'
  | 'minecraft:copy_state'
  | 'minecraft:enchant_randomly'
  | 'minecraft:enchant_with_levels'
  | 'minecraft:exploration_map'
  | 'minecraft:explosion_decay'
  | 'minecraft:furnace_smelt'
  | 'minecraft:fill_player_head'
  | 'minecraft:limit_count'
  | 'minecraft:looting_enchant'
  | 'minecraft:set_attributes'
  | 'minecraft:set_banner_pattern'
  | 'minecraft:set_contents'
  | 'minecraft:set_count'
  | 'minecraft:set_damage'
  | 'minecraft:set_enchantments'
  | 'minecraft:set_loot_table'
  | 'minecraft:set_lore'
  | 'minecraft:set_name'
  | 'minecraft:set_nbt'
  | 'minecraft:set_stew_effect';
/**
 * Configuration file defining an item modifier for a data pack for Minecraft.
 */
export type MinecraftDataPackItemModifier = ((
  | {
      function: 'minecraft:apply_bonus';
      /**
       * Enchantment ID used for level calculation.
       */
      enchantment?: string;
      formula?: Formula;
      parameters?: Parameters;
    }
  | {
      function: 'minecraft:copy_name';
      /**
       * @default "block_entity"
       */
      source?: 'block_entity';
    }
  | {
      function: 'minecraft:copy_nbt';
      source?: Source;
      ops?: Operations;
    }
  | {
      function: 'minecraft:copy_state';
      /**
       * A block ID. Function fails if the block doesn't match.
       */
      block?: string;
      /**
       * A list of property names to copy.
       *
       * Items: Property
       *
       * A block state name to copy.
       */
      properties?: string[];
    }
  | {
      function: 'minecraft:enchant_randomly';
      /**
       * List of enchantment IDs to choose from.
       */
      enchantments?: unknown[];
    }
  | {
      function: 'minecraft:enchant_with_levels';
      /**
       * Determines whether treasure enchantments are allowed on this item.
       */
      treasure?: boolean;
      levels?: Levels;
    }
  | {
      function: 'minecraft:exploration_map';
      /**
       * The type of generated structure to locate. Accepts any of the StructureTypes used by the /locate command (case insensitive).
       */
      destination?: string;
      /**
       * The icon used to mark the destination on the map. Accepts any of the map icon text IDs (case insensitive).
       */
      decoration?: string;
      /**
       * The zoom level of the resulting map.
       *
       * @default 2
       */
      zoom?: number;
      /**
       * The size, in chunks, of the area to search for structures. The area checked is square, not circular.
       *
       * @default 50
       */
      search_radius?: number;
      /**
       * Don't search in chunks that have already been generated.
       *
       * @default true
       */
      skip_existing_chunks?: boolean;
    }
  | {
      function: 'minecraft:explosion_decay' | 'minecraft:furnace_smelt';
    }
  | {
      function: 'minecraft:fill_player_head';
      /**
       * Specifies an entity to be used for the player head.
       */
      entity?: string;
    }
  | {
      function: 'minecraft:limit_count';
      limit?: Limit;
    }
  | {
      function: 'minecraft:looting_enchant';
      /**
       * Specifies the number of additional items per level of looting.
       */
      count?: Count;
      /**
       * Specifies the maximum amount of items in the stack after the looting calculation. If the value is 0, no limit is applied.
       */
      limit?: number;
    }
  | {
      function: 'minecraft:set_attributes';
      modifiers?: Modifiers;
    }
  | {
      function: 'minecraft:set_banner_pattern';
      patterns?: Patterns;
      /**
       * If true, new patterns will be appended to existing ones.
       */
      append?: boolean;
    }
  | {
      function: 'minecraft:set_contents';
      /**
       * The entries to use as contents.
       */
      entries?: unknown[];
    }
  | {
      function: 'minecraft:set_count';
      /**
       * Specifies the stack size to set.
       */
      count?: Count;
      /**
       * If true, change will be relative to the current count.
       */
      add?: boolean;
    }
  | {
      function: 'minecraft:set_damage';
      damage?: Damage;
      /**
       * If true, change will be relative to current damage.
       */
      add?: boolean;
    }
  | {
      function: 'minecraft:set_enchantments';
      enchantments?: Enchantments;
      /**
       * If true, change will be relative to current level.
       */
      add?: boolean;
    }
  | {
      function: 'minecraft:set_loot_table';
      /**
       * Specifies the resource location of the loot table to be used.
       */
      name?: string;
      /**
       * Specifies the loot table seed. If absent or set to 0, a random seed will be used.
       */
      seed?: number;
    }
  | {
      function: 'minecraft:set_lore';
      lore?: Lore;
      /**
       * Specifies the entity to act as the source @s in the JSON text component.
       */
      entity?: string;
      /**
       * If true, replaces all existing lines of lore, if false appends the list.
       */
      replace?: boolean;
    }
  | {
      function: 'minecraft:set_name';
      name?: Name;
      /**
       * Specifies an entity to act as source @s in the JSON text component.
       */
      entity?: string;
    }
  | {
      function: 'minecraft:set_nbt';
      /**
       * Tag string to add, similar to those used by commands. Note that the first bracket is required and quotation marks need to be escaped using a backslash (\).
       */
      tag?: string;
    }
  | {
      function: 'minecraft:set_stew_effect';
      effects?: Effects;
    }
  | {
      function?: never;
      /**
       * Enchantment ID used for level calculation.
       */
      enchantment?: string;
      formula?: Formula;
      parameters?: Parameters;
      ops?: Operations;
      /**
       * A block ID. Function fails if the block doesn't match.
       */
      block?: string;
      /**
       * A list of property names to copy.
       *
       * Items: Property
       *
       * A block state name to copy.
       */
      properties?: string[];
      /**
       * Determines whether treasure enchantments are allowed on this item.
       */
      treasure?: boolean;
      levels?: Levels;
      /**
       * The type of generated structure to locate. Accepts any of the StructureTypes used by the /locate command (case insensitive).
       */
      destination?: string;
      /**
       * The icon used to mark the destination on the map. Accepts any of the map icon text IDs (case insensitive).
       */
      decoration?: string;
      /**
       * The zoom level of the resulting map.
       *
       * @default 2
       */
      zoom?: number;
      /**
       * The size, in chunks, of the area to search for structures. The area checked is square, not circular.
       *
       * @default 50
       */
      search_radius?: number;
      /**
       * Don't search in chunks that have already been generated.
       *
       * @default true
       */
      skip_existing_chunks?: boolean;
      modifiers?: Modifiers;
      patterns?: Patterns;
      /**
       * If true, new patterns will be appended to existing ones.
       */
      append?: boolean;
      /**
       * The entries to use as contents.
       */
      entries?: unknown[];
      damage?: Damage;
      /**
       * Specifies the loot table seed. If absent or set to 0, a random seed will be used.
       */
      seed?: number;
      lore?: Lore;
      /**
       * If true, replaces all existing lines of lore, if false appends the list.
       */
      replace?: boolean;
      /**
       * Tag string to add, similar to those used by commands. Note that the first bracket is required and quotation marks need to be escaped using a backslash (\).
       */
      tag?: string;
      effects?: Effects;
    }
) & {
  function?: Function;
  [k: string]: unknown | undefined;
})[];

/**
 * Values required for the formula.
 */
export interface Parameters {
  /**
   * For formula 'binomial_with_bonus_count', the extra value.
   */
  extra?: number;
  /**
   * For formula 'binomial_with_bonus_count', the probability.
   */
  probability?: number;
  /**
   * For formula 'uniform_bonus_count', the bonus multiplier.
   */
  bonusMultiplier?: number;
  [k: string]: unknown | undefined;
}
export interface NumberProvider {
  type?: NumberProviderType;
  [k: string]: unknown | undefined;
}
/**
 * Enchantments to add.
 */
export interface Enchantments {
  /**
   * Key name is the enchantment ID.
   */
  [k: string]:
    | ((
        | number
        | {
            [k: string]: unknown | undefined;
          }
      ) &
        (NumberProvider | number))
    | undefined;
}
