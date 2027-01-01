/* eslint-disable */

export type ColorValue =
  | string
  | {
      [k: string]: ColorValue | undefined;
    };
/**
 * Typography definition supporting both traditional array format and compact object format
 */
export type Typographies =
  | (Typography | null)[]
  /**
   * Compact object format: each property can be a single value or array of values per breakpoint
   */
  | {
      fontFamily?: string | (string | null)[] | null;
      fontSize?: string | (string | null)[] | null;
      fontStyle?: string | (string | null)[] | null;
      fontWeight?: string | number | (string | number | null)[] | null;
      letterSpacing?: string | (string | null)[] | null;
      lineHeight?: string | number | (string | number | null)[] | null;
    };

/**
 * Root devup.json configuration
 */
export interface DevupJson {
  /**
   * Theme configuration including colors, typography, and breakpoints
   *
   * @default null
   */
  theme?: Theme | null;
  [k: string]: unknown | undefined;
}
export interface Theme {
  /**
   * Breakpoints in pixels for responsive typography (default: [0, 480, 768, 992, 1280, 1600])
   *
   * @default [0,480,768,992,1280,1600]
   */
  breakpoints?: number[];
  /**
   * Color themes by mode name (e.g., "light", "dark")
   *
   * @default {}
   */
  colors?: {
    [k: string]: ColorTheme | undefined;
  };
  /**
   * Typography definitions by name (e.g., "h1", "body", "caption")
   *
   * @default {}
   */
  typography?: {
    [k: string]: Typographies | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Color theme with color name to value mappings. Supports nested objects for color scales.
 */
export interface ColorTheme {
  [k: string]:
    | string
    | {
        [k: string]: ColorValue | undefined;
      }
    | undefined;
}
export interface Typography {
  fontFamily?: string | null;
  fontSize?: string | null;
  /**
   * @default null
   */
  fontWeight?: string | number | null;
  letterSpacing?: string | null;
  /**
   * @default null
   */
  lineHeight?: string | number | null;
  [k: string]: unknown | undefined;
}
