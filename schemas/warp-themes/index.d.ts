/* eslint-disable */

export type ColorOrGradient =
  | Color
  | {
      /**
       * A left color of the current theme
       * https://docs.warp.dev/appearance/custom-themes#background-images-and-gradients
       */
      left?: Color;
      /**
       * A right color of the current theme
       * https://docs.warp.dev/appearance/custom-themes#background-images-and-gradients
       */
      right?: Color;
      bottom?: never;
      top?: never;
    }
  | {
      /**
       * A top color of the current theme
       * https://docs.warp.dev/appearance/custom-themes#background-images-and-gradients
       */
      top?: Color;
      /**
       * A bottom color of the current theme
       * https://docs.warp.dev/appearance/custom-themes#background-images-and-gradients
       */
      bottom?: Color;
      left?: never;
      right?: never;
    };
export type Color = string;
/**
 * Whether lighter or darker colors are used in the current theme
 * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
 */
export type Details = 'lighter' | 'darker';

/**
 * A theme
 */
export interface Theme {
  /**
   * An accent color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  accent?: ColorOrGradient;
  /**
   * A background color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  background?: ColorOrGradient;
  details?: Details;
  /**
   * A foreground color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  foreground?: Color;
  terminal_colors?: TerminalColors;
  background_image?: BackgroundImage;
}
/**
 * Terminal colors of the current theme
 * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
 */
export interface TerminalColors {
  /**
   * Bright colors of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  bright?: Colors;
  /**
   * Normal colors of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  normal?: Colors;
}
export interface Colors {
  /**
   * A black color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  black?: Color;
  /**
   * A blue color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  blue?: Color;
  /**
   * A cyan color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  cyan?: Color;
  /**
   * A green color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  green?: Color;
  /**
   * A magenta color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  magenta?: Color;
  /**
   * A red color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  red?: Color;
  /**
   * A white color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  white?: Color;
  /**
   * A yellow color of the current theme
   * https://docs.warp.dev/appearance/custom-themes#create-your-own-custom-theme-manually
   */
  yellow?: Color;
}
/**
 * A background image of the current theme
 */
export interface BackgroundImage {
  /**
   * A path of the current image of the current theme
   * https://docs.warp.dev/appearance/custom-themes#background-images-and-gradients
   */
  path?: string;
  /**
   * An opacity of the current image of the current theme
   * https://docs.warp.dev/appearance/custom-themes#background-images-and-gradients
   */
  opacity?: number;
}
