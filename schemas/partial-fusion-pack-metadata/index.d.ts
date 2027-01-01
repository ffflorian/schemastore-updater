/* eslint-disable */

/**
 * Fusion extension for Minecraft resource pack metadata
 */
export interface FusionResourcePackMetadata {
  filter?: FilterOptions;
  fusion?: FusionOptions;
  pack?: PackOptions;
}
/**
 * Filter options for the current pack
 * https://minecraft.wiki/w/Data_pack
 */
export interface FilterOptions {
  [k: string]: Pattern | undefined;
}
/**
 * A pattern for the current pack
 * https://minecraft.wiki/w/Data_pack
 */
export interface Pattern {
  /**
   * A namespace regular expression for the current pack
   * https://minecraft.wiki/w/Data_pack
   */
  namespace?: string;
  /**
   * A path regular expression for the current pack
   * https://minecraft.wiki/w/Data_pack
   */
  path?: string;
}
/**
 * Fusion options for the current pack
 * https://github.com/SuperMartijn642/Fusion/wiki
 */
export interface FusionOptions {
  /**
   * Fusion Overrides Folder
   *
   * Folder which contains files which should override regular files when Fusion is loaded
   * https://github.com/SuperMartijn642/Fusion/wiki/Optional-Fusion-Overwrites
   *
   * @default "fusion"
   */
  overrides_folder?: string;
}
/**
 * Options for the current pack
 * https://minecraft.wiki/w/Data_pack#Contents
 */
export interface PackOptions {
  /**
   * A description for the current pack
   * https://minecraft.wiki/w/Data_pack#Contents
   */
  description?: unknown;
  /**
   * A version for the current pack
   * https://minecraft.wiki/w/Data_pack#Contents
   *
   * @default 4
   */
  pack_format?: number;
}
