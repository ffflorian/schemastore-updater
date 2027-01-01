/* eslint-disable */

/**
 * Configuration file defining a recipe for a data pack for Minecraft.
 */
export type MinecraftDataPackRecipe = (
  | {
      type: 'minecraft:blasting' | 'minecraft:campfire_cooking' | 'minecraft:smelting' | 'minecraft:smoking';
    }
  | {
      type: 'minecraft:crafting_shaped';
      /**
       * A list of single-character keys used to describe a pattern for shaped crafting.
       */
      pattern?: [] | [string] | [string, string] | [string, string, string];
      key?: Key;
      result?: Result;
    }
  | {
      type: 'minecraft:crafting_shapeless';
      /**
       * A list of entries for this shapeless crafting recipe.
       */
      ingredients?: (
        | Ingredient
        | (
            | [Ingredient]
            | [Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient
              ]
          )
      )[];
      result?: Result;
    }
  | {
      type: 'minecraft:smithing';
      /**
       * A string identifier. Used to group multiple recipes together in the recipe book.
       */
      group?: string;
      /**
       * If a notification is shown when the recipe is unlocked.
       */
      show_notification?: boolean;
      /**
       * Ingredient specifying an item to be upgraded.
       */
      base?: Item;
      addition?: Item;
      result?: MinecraftDataPackRecipeResult;
    }
  | {
      type: 'minecraft:stonecutting';
      /**
       * A string identifier. Used to group multiple recipes together in the recipe book.
       */
      group?: string;
      /**
       * If a notification is shown when the recipe is unlocked.
       */
      show_notification?: boolean;
      /**
       * An item ID. The output item of the recipe.
       */
      result?: string;
      /**
       * The amount of the output item.
       */
      count?: number;
    }
  | {
      type?: never;
      /**
       * A list of single-character keys used to describe a pattern for shaped crafting.
       */
      pattern?: [] | [string] | [string, string] | [string, string, string];
      key?: Key;
      /**
       * A list of entries for this shapeless crafting recipe.
       */
      ingredients?: (
        | Ingredient
        | (
            | [Ingredient]
            | [Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient, Ingredient]
            | [
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient,
                Ingredient
              ]
          )
      )[];
      /**
       * A string identifier. Used to group multiple recipes together in the recipe book.
       */
      group?: string;
      /**
       * If a notification is shown when the recipe is unlocked.
       */
      show_notification?: boolean;
      /**
       * Ingredient specifying an item to be upgraded.
       */
      base?: Item;
      addition?: Item;
      /**
       * The amount of the output item.
       */
      count?: number;
    }
) & {
  /**
   * The type of recipe.
   */
  type?:
    | 'minecraft:blasting'
    | 'minecraft:campfire_cooking'
    | 'minecraft:crafting_shaped'
    | 'minecraft:crafting_shapeless'
    | 'minecraft:smelting'
    | 'minecraft:smithing'
    | 'minecraft:smoking'
    | 'minecraft:stonecutting';
  [k: string]: unknown | undefined;
};

/**
 * All keys used for this shaped crafting recipe.
 */
export interface Key {
  /**
   * The ingredient corresponding to this key.
   */
  [k: string]:
    | {
        /**
         * An item ID.
         */
        item?: string;
        /**
         * An item tag.
         */
        tag?: string;
        [k: string]: unknown | undefined;
      }
    | {
        /**
         * An item ID.
         */
        item?: string;
        /**
         * An item tag.
         */
        tag?: string;
        [k: string]: unknown | undefined;
      }[]
    | undefined;
}
/**
 * The output item of the recipe.
 */
export interface Result {
  /**
   * The amount of the item.
   *
   * @default 1
   */
  count?: number;
  /**
   * An item ID.
   */
  item?: string;
  [k: string]: unknown | undefined;
}
/**
 * An acceptable ingredient.
 *
 * An entry made of a single ingredient.
 */
export interface Ingredient {
  /**
   * An item ID.
   */
  item?: string;
  /**
   * An item tag.
   */
  tag?: string;
  [k: string]: unknown | undefined;
}
export interface Item {
  /**
   * An item ID.
   */
  item?: string;
  /**
   * An item tag.
   */
  tag?: string;
  [k: string]: unknown | undefined;
}
export interface MinecraftDataPackRecipeResult {
  [k: string]: unknown | undefined;
}
