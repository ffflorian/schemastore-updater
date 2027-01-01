/* eslint-disable */

export type ConfigPlugin =
  | {
      [k: string]: unknown | undefined;
    }
  | boolean
  | string
  | null;

export interface Postcssrc {
  $schema?: string;
  /**
   * A special syntax parser (for example, SCSS).
   */
  parser?: string | false;
  /**
   * A special syntax output generator (for example, Midas).
   */
  stringifier?: string | false;
  /**
   * An object providing a syntax parser and a stringifier.
   */
  syntax?: string | false;
  /**
   * Source map options.
   */
  map?: boolean | 'absolute' | 'inline' | 'sourcesContent' | SourceMapOptions;
  /**
   * The input file name (most runners set it automatically).
   */
  from?: string;
  /**
   * The output file name (most runners set it automatically).
   */
  to?: string;
  plugins?:
    | ConfigPlugin[]
    /**
     * An object of options.
     */
    | {
        [k: string]: ConfigPlugin | undefined;
      };
}
export interface SourceMapOptions {
  /**
   * Indicates that the source map should be embedded in the output CSS as a Base64-encoded comment.
   */
  inline?: boolean;
  /**
   * Source map content from a previous processing step.
   */
  prev?:
    | string
    | boolean
    | {
        [k: string]: unknown | undefined;
      };
  /**
   * Indicates that PostCSS should set the origin content in the source map.
   */
  sourcesContent?: boolean;
  /**
   * Indicates that PostCSS should add annotation comments to the CSS.
   */
  annotation?: boolean | string;
  /**
   * Indicates that paths in the source map should be absolute URLs.
   */
  absolute?: boolean;
  /**
   * Overrides the input file name recorded in the source map.
   */
  from?: string;
  [k: string]: unknown | undefined;
}
