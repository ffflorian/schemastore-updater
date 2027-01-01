/* eslint-disable */

export type Config = {
  /**
   * Set to true to include the output file in the project. Doesn't work in some Visual Studio project types like ASP.NET 5 applications.
   *
   * @default true
   */
  includeInProject?: boolean;
  /**
   * One or more relative file names to bundle.
   */
  inputFile: string;
  /**
   * Specify options for minification of the output file.
   */
  minify?: BaseMinify;
  /**
   * The relative path to the desired output file name.
   */
  outputFile: string;
  /**
   * DEPRECATED! Use 'options/sourceMap' instead.
   *
   * @default false
   */
  sourceMap?: boolean;
  [k: string]: unknown | undefined;
} & (
  | LessOptions
  | SassOptions
  | StylusOptions
  | CoffeeScriptOptions
  | IcedCoffeeScriptOptions
  | BabelOptions
  | HandlebarsOptions
);
/**
 * Schema for bundleconfig.json files
 */
export type Compilerconfig = Config[];

export interface BaseMinify {
  enabled?: boolean;
  /**
   * Produce a .gz file after minification.
   *
   * @default false
   */
  gzip?: boolean;
  /**
   * For the multi-line output feature, how many spaces to use when indenting a block (see outputMode).
   *
   * @default 2
   */
  indentSize?: number;
  /**
   * SingleLine minifies everything to a single line. MultipleLines breaks the minified code into multiple lines for easier reading.
   *
   * @default "singleLine"
   */
  outputMode?: 'multipleLines' | 'singleLine' | 'none';
  [k: string]: unknown | undefined;
}
export interface LessOptions {
  inputFile?: string;
  options?: Less;
  minify?: CssMinify;
  [k: string]: unknown | undefined;
}
/**
 * Specify options for the compiler.
 */
export interface Less {
  /**
   * LESS only. Support for AutoPrefixer by adding a browser string. An empty string means this feature is disabled. Example: 'last 2 versions, > 5%'. See more at https://github.com/ai/browserslist.
   *
   * @default ""
   */
  autoPrefix?: string;
  /**
   * LESS only. CSScomb helps you sort and categorize CSS properties in your code to improve maintenance of your stylesheets. You can specify a relative path to a local .json file as well.
   *
   * @default "none"
   */
  cssComb?: 'csscomb' | 'zen' | 'yandex' | 'none' | (string & {});
  /**
   * LESS only. Currently only used for the data-uri function to ensure that images aren't created that are too large for the browser to handle.
   *
   * @default true
   */
  ieCompat?: boolean;
  /**
   * LESS only. Specifies which mode Less will use to process the math in your CSS.
   *
   * @default "none"
   */
  math?: 'always' | 'parens-division' | 'parens' | 'strict' | 'strict-legacy';
  /**
   * Generates a base64 encoded source map at the bottom of the output.
   *
   * @default false
   */
  sourceMap?: boolean;
  /**
   * (DEPRECATED: Use 'math' instead) LESS only. Without this option on Less will try and process all maths in your CSS.
   *
   * @default false
   */
  strictMath?: boolean;
  /**
   * LESS only. Without this option, less attempts to guess at the output unit when it does maths.
   *
   * @default false
   */
  strictUnits?: boolean;
  /**
   * LESS only. This option allows you to re-write URL's in imported files so that the URL is always relative to the base imported file.
   *
   * @default true
   */
  relativeUrls?: boolean;
  /**
   * LESS only. Allows you to add a path to every generated import and URL in your CSS. This does not affect less import statements that are processed, just ones that are left in the output css.
   */
  rootPath?: string;
  /**
   * LESS only. Base path, will be emitted in source-map as is.
   */
  sourceMapRoot?: string;
  /**
   * Scss only. This is the opposite of the rootpath option, it specifies a path which should be removed from the output paths.
   */
  sourceMapBasePath?: string;
  [k: string]: unknown | undefined;
}
export interface CssMinify {
  /**
   * CSS only. If no color names are to be used, set this value to 'hex'. If a set of colors recognized by all major browser is okay to use (W3C-strict validation is not required), set this value to 'major'.
   *
   * @default "strict"
   */
  colorNames?: 'hex' | 'major' | 'noSwap' | 'strict';
  /**
   * CSS only. How to treat comments in the code. The default is 'none', which will strip all comments except 'important' comments. 'all' will leave all comments, and 'hacks' will only leave certain known comment-based hacks.
   *
   * @default "important"
   */
  commentMode?: 'none' | 'all' | 'hacks' | 'important';
  /**
   * Forces all rules to be terminated with semicolons if set to true.
   *
   * @default false
   */
  termSemicolons?: boolean;
  [k: string]: unknown | undefined;
}
export interface SassOptions {
  inputFile?: string;
  options?: Sass;
  minify?: CssMinify;
  [k: string]: unknown | undefined;
}
/**
 * Specify options for the compiler.
 */
export interface Sass {
  /**
   * Scss only. Path to look for imported files
   */
  includePath?: string;
  /**
   * Scss only. Indent type for output CSS.
   *
   * @default "space"
   */
  indentType?: 'space' | 'tab';
  /**
   * Scss only. Number of spaces or tabs.
   *
   * @default 2
   */
  indentWidth?: number;
  /**
   * Scss only. Linefeed style (cr | crlf | lf | lfcr).
   *
   * @default "crlf"
   */
  lineFeed?: 'cr' | 'crlf' | 'lf' | 'lfcr';
  /**
   * Scss only. Determines the output format of the final CSS style.
   *
   * @default "nested"
   */
  outputStyle?: 'nested' | 'expanded' | 'compact' | 'compressed';
  /**
   * Scss only. Used to determine how many digits after the decimal will be allowed. For instance, if you had a decimal number of 1.23456789 and a precision of 5, the result will be 1.23457 in the final CSS.
   *
   * @default 5
   */
  precision?: number;
  /**
   * Scss only. This option allows you to re-write URL's to make them relative to the output file. This doesn't work for imported .scss files.
   *
   * @default true
   */
  relativeUrls?: boolean;
  /**
   * Generates a base64 encoded source map at the bottom of the output.
   *
   * @default false
   */
  sourceMap?: boolean;
  /**
   * Scss only. Base path, will be emitted in source-map as is.
   */
  sourceMapRoot?: string;
  [k: string]: unknown | undefined;
}
export interface StylusOptions {
  inputFile?: string;
  options?: Stylus;
  minify?: CssMinify;
  [k: string]: unknown | undefined;
}
/**
 * Specify options for the compiler.
 */
export interface Stylus {
  /**
   * Generates a base64 encoded source map at the bottom of the output.
   *
   * @default false
   */
  sourceMap?: boolean;
  [k: string]: unknown | undefined;
}
export interface CoffeeScriptOptions {
  inputFile?: string;
  options?: CoffeeScript;
  minify?: JavascriptMinify;
  [k: string]: unknown | undefined;
}
/**
 * Specify options for the compiler.
 */
export interface CoffeeScript {
  /**
   * CoffeeScript only. Compile the JavaScript without the top-level function safety wrapper.
   *
   * @default false
   */
  bare?: boolean;
  /**
   * CoffeeScript only. Specify how the Iced runtime is included in the output JavaScript file.
   *
   * @default "node"
   */
  runtimeMode?: 'node' | 'inline' | 'none' | 'window';
  /**
   * Generates a source map file.
   *
   * @default false
   */
  sourceMap?: boolean;
  [k: string]: unknown | undefined;
}
export interface JavascriptMinify {
  /**
   * JavaScript only.
   *
   * @default "ignore"
   */
  evalTreatment?: 'ignore' | 'makeAllSafe' | 'makeImmediateSafe';
  /**
   * JavaScript only.
   *
   * @default true
   */
  preserveImportantComments?: boolean;
  /**
   * JavaScript only. Controls if local variables should be shortened.
   *
   * @default true
   */
  renameLocals?: boolean;
  /**
   * Forces all rules to be terminated with semicolons if set to true.
   *
   * @default true
   */
  termSemicolons?: boolean;
  [k: string]: unknown | undefined;
}
export interface IcedCoffeeScriptOptions {
  inputFile?: string;
  options?: CoffeeScript;
  minify?: JavascriptMinify;
  [k: string]: unknown | undefined;
}
export interface BabelOptions {
  inputFile?: string;
  minify?: JavascriptMinify;
  [k: string]: unknown | undefined;
}
export interface HandlebarsOptions {
  inputFile?: string;
  options?: Handlebars;
  minify?: JavascriptMinify;
  [k: string]: unknown | undefined;
}
/**
 * Specify options for the compiler.
 */
export interface Handlebars {
  enabled?: boolean;
  /**
   * Removes the BOM (Byte Order Mark) from the beginning of the templates.
   *
   * @default false
   */
  noBOM?: boolean;
  /**
   * Template namespace
   *
   * @default ""
   */
  namespace?: string;
  /**
   * Template root. Base value that will be stripped from template names.
   *
   * @default ""
   */
  root?: string;
  /**
   * List of known helpers for a more optimized output (comma separated)
   *
   * @default ""
   */
  knownHelpers?: string;
  /**
   * Compile with known helpers only
   *
   * @default false
   */
  knownHelpersOnly?: boolean;
  /**
   * Path to the Handlebars module to export CommonJS style
   *
   * @default ""
   */
  commonjs?: string;
  /**
   * Exports amd style (require.js), this option has priority to commonjs.
   *
   * @default false
   */
  amd?: boolean;
  [k: string]: unknown | undefined;
}
