/* eslint-disable */

export type MinecraftDataPackLootTableType =
  | 'minecraft:empty'
  | 'empty'
  | 'minecraft:entity'
  | 'entity'
  | 'minecraft:block'
  | 'block'
  | 'minecraft:chest'
  | 'chest'
  | 'minecraft:fishing'
  | 'fishing'
  | 'minecraft:gift'
  | 'gift'
  | 'minecraft:advancement_reward'
  | 'advancement_reward'
  | 'minecraft:barter'
  | 'barter'
  | 'minecraft:command'
  | 'command'
  | 'minecraft:selector'
  | 'selector'
  | 'minecraft:advancement_entity'
  | 'advancement_entity'
  | 'minecraft:generic'
  | 'generic';
/**
 * Determines conditions for this function to be applied. If multiple conditions are specified, all must pass.
 */
export type MinecraftDataPackLootTableFunctionsConditions = {
  /**
   * A function.
   */
  [k: string]:
    | {
        /**
         * Namespaced ID of condition.
         */
        condition?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 *  Applies functions to all item stacks produced by this table. Functions are applied in order, so for example looting_enchant must be after set_count to work correctly.
 */
export type MinecraftDataPackLootTableFunctions = {
  /**
   * A function.
   */
  [k: string]:
    | {
        /**
         * Namespaced ID of the function to apply.
         */
        function?: string;
        conditions?: MinecraftDataPackLootTableFunctionsConditions;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * Determines conditions for this pool to be used. If multiple conditions are specified, all must pass.
 */
export type PoolsConditions = {
  /**
   * A condition.
   */
  [k: string]:
    | {
        /**
         * Namespaced ID of condition.
         */
        condition?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * Determines conditions for this function to be applied. If multiple conditions are specified, all must pass.
 *
 * Items: A condition.
 */
export type PoolsFunctionsConditions = {
  /**
   * Namespaced ID of condition.
   */
  condition?: string;
  [k: string]: unknown | undefined;
}[];
/**
 * Applies functions to all item stacks produced by this pool. Functions are applied in order, so for example looting_enchant must be after set_count to work correctly.
 */
export type PoolsFunctions = {
  /**
   * A function.
   */
  [k: string]:
    | {
        /**
         * Namespaced ID of the function to apply.
         */
        function?: string;
        conditions?: PoolsFunctionsConditions;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * Specifies the number of rolls on the pool.
 */
export type Rolls = (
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
 * Specifies the number of bonus rolls on the pool per point of luck. Rounded down after multiplying.
 */
export type BonusRolls = (
  | number
  | {
      [k: string]: unknown | undefined;
    }
) &
  (NumberProvider | number);
/**
 * Determines conditions for this entry to be used. If multiple conditions are specified, all must pass.
 */
export type EntriesConditions = {
  /**
   * A condition.
   */
  [k: string]:
    | {
        /**
         * Namespaced ID of condition.
         */
        condition?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * Determines conditions for this function to be applied. If multiple conditions are specified, all must pass.
 *
 * Items: A condition.
 */
export type EntriesFunctionsConditions = {
  /**
   * Namespaced ID of condition.
   */
  condition?: string;
  [k: string]: unknown | undefined;
}[];
/**
 * Applies functions to the item stack or item stacks being produced. Functions are applied in order, so for example looting_enchant must be after set_count to work correctly.
 */
export type EntriesFunctions = {
  /**
   * A function.
   */
  [k: string]:
    | {
        /**
         * Namespaced ID of the function to apply.
         */
        function?: string;
        conditions?: EntriesFunctionsConditions;
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * Namespaced ID type of entry.
 */
export type EntriesType =
  | 'minecraft:item'
  | 'minecraft:tag'
  | 'minecraft:loot_table'
  | 'minecraft:group'
  | 'minecraft:alternatives'
  | 'minecraft:sequence'
  | 'minecraft:dynamic'
  | 'minecraft:empty';
/**
 * A list of all things that can be produced by this pool. One entry is chosen per roll as a weighted random selection from all entries without failing conditions.
 *
 * Items: An entry.
 */
export type Entries = {
  conditions?: EntriesConditions;
  functions?: EntriesFunctions;
  type?: EntriesType;
  name?: string;
  children?: unknown[];
  /**
   * For type 'tag', if set to true, it chooses one item of the tag, each with the same weight and quality. If false, it generates one of each of the items in the tag.
   */
  expand?: boolean;
  /**
   * Determines how often this entry is chosen out of all the entries in the pool. Entries with higher weights are used more often (chance is this entry's weight⁄total of all considered entries' weights).
   */
  weight?: number;
  /**
   * Modifies the entry's weight based on the killing/opening/fishing player's luck attribute. Formula is floor( weight + (quality * generic.luck)).
   */
  quality?: number;
  [k: string]: unknown | undefined;
}[];
/**
 * A list of all pools for this loot table. Each pool used generates items from its list of items based on the number of rolls. Pools are applied in order.
 *
 * Items: A pool.
 */
export type Pools = {
  conditions?: PoolsConditions;
  functions?: PoolsFunctions;
  rolls?: Rolls;
  bonus_rolls?: BonusRolls;
  entries?: Entries;
  [k: string]: unknown | undefined;
}[];

/**
 * Configuration file defining a loot table for a data pack for Minecraft.
 */
export interface MinecraftDataPackLootTable {
  type?: MinecraftDataPackLootTableType;
  functions?: MinecraftDataPackLootTableFunctions;
  pools?: Pools;
  [k: string]: unknown | undefined;
}
export interface NumberProvider {
  type?: NumberProviderType;
  [k: string]: unknown | undefined;
}
