/* eslint-disable */

/**
 * Presets
 * https://github.com/ChrisTitusTech/winutil/blob/main/config/preset.json
 */
export interface Presets {
  /**
   * preset category
   *
   * A preset category
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/preset.json
   *
   * This interface was referenced by `Presets`'s JSON-Schema definition
   * via the `patternProperty` ".".
   *
   * Items: A preset
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/preset.json
   */
  [k: string]: [string, ...string[]] | undefined;
}
