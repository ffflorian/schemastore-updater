/* eslint-disable */

export type SchemaForPrettierrc = (OptionsDefinition & OverridesDefinition) | string;

export interface OptionsDefinition {
  /**
   * Include parentheses around a sole arrow function parameter.
   *
   * @default "always"
   */
  arrowParens?:
    /**
     * Always include parens. Example: `(x) => x`
     */
    | 'always'
    /**
     * Omit parens when possible. Example: `x => x`
     */
    | 'avoid';
  /**
   * Put > of opening tags on the last line instead of on a new line.
   *
   * @default false
   */
  bracketSameLine?: boolean;
  /**
   * Print spaces between brackets.
   *
   * @default true
   */
  bracketSpacing?: boolean;
  /**
   * Check whether the file's first docblock comment contains '@noprettier' or '@noformat' to determine if it should be formatted.
   *
   * @default false
   */
  checkIgnorePragma?: boolean;
  /**
   * Print (to stderr) where a cursor at the given position would move to after formatting.
   *
   * @default -1
   */
  cursorOffset?: number;
  /**
   * Control how Prettier formats quoted code embedded in the file.
   *
   * @default "auto"
   */
  embeddedLanguageFormatting?:
    /**
     * Format embedded code if Prettier can automatically identify it.
     */
    | 'auto'
    /**
     * Never automatically format embedded code.
     */
    | 'off';
  /**
   * Which end of line characters to apply.
   *
   * @default "lf"
   */
  endOfLine?:
    /**
     * Line Feed only (\n), common on Linux and macOS as well as inside git repos
     */
    | 'lf'
    /**
     * Carriage Return + Line Feed characters (\r\n), common on Windows
     */
    | 'crlf'
    /**
     * Carriage Return character only (\r), used very rarely
     */
    | 'cr'
    /**
     * Maintain existing
     * (mixed values within one file are normalised by looking at what's used after the first line)
     */
    | 'auto';
  /**
   * Where to print operators when binary expressions wrap lines.
   *
   * @default "end"
   */
  experimentalOperatorPosition?:
    /**
     * Print operators at the start of new lines.
     */
    | 'start'
    /**
     * Print operators at the end of previous lines.
     */
    | 'end';
  /**
   * Use curious ternaries, with the question mark after the condition.
   *
   * @default false
   */
  experimentalTernaries?: boolean;
  /**
   * Specify the input filepath. This will be used to do parser inference.
   */
  filepath?: string;
  /**
   * How to handle whitespaces in HTML.
   *
   * @default "css"
   */
  htmlWhitespaceSensitivity?:
    /**
     * Respect the default value of CSS display property.
     */
    | 'css'
    /**
     * Whitespaces are considered sensitive.
     */
    | 'strict'
    /**
     * Whitespaces are considered insensitive.
     */
    | 'ignore';
  /**
   * Insert @format pragma into file's first docblock comment.
   *
   * @default false
   */
  insertPragma?: boolean;
  /**
   * Use single quotes in JSX.
   *
   * @default false
   */
  jsxSingleQuote?: boolean;
  /**
   * How to wrap object literals.
   *
   * @default "preserve"
   */
  objectWrap?:
    /**
     * Keep as multi-line, if there is a newline between the opening brace and first property.
     */
    | 'preserve'
    /**
     * Fit to a single line when possible.
     */
    | 'collapse';
  /**
   * Which parser to use.
   */
  parser?:
    /**
     * Flow
     */
    | 'flow'
    /**
     * JavaScript
     */
    | 'babel'
    /**
     * Flow
     */
    | 'babel-flow'
    /**
     * TypeScript
     */
    | 'babel-ts'
    /**
     * TypeScript
     */
    | 'typescript'
    /**
     * JavaScript
     */
    | 'acorn'
    /**
     * JavaScript
     */
    | 'espree'
    /**
     * JavaScript
     */
    | 'meriyah'
    /**
     * CSS
     */
    | 'css'
    /**
     * Less
     */
    | 'less'
    /**
     * SCSS
     */
    | 'scss'
    /**
     * JSON
     */
    | 'json'
    /**
     * JSON5
     */
    | 'json5'
    /**
     * JSON with Comments
     */
    | 'jsonc'
    /**
     * JSON.stringify
     */
    | 'json-stringify'
    /**
     * GraphQL
     */
    | 'graphql'
    /**
     * Markdown
     */
    | 'markdown'
    /**
     * MDX
     */
    | 'mdx'
    /**
     * Vue
     */
    | 'vue'
    /**
     * YAML
     */
    | 'yaml'
    /**
     * Ember / Handlebars
     */
    | 'glimmer'
    /**
     * HTML
     */
    | 'html'
    /**
     * Angular
     */
    | 'angular'
    /**
     * Lightning Web Components
     */
    | 'lwc'
    /**
     * MJML
     */
    | 'mjml'
    | (string & {});
  /**
   * Add a plugin. Multiple plugins can be passed as separate `--plugin`s.
   *
   * @default []
   */
  plugins?: string[];
  /**
   * The line length where Prettier will try wrap.
   *
   * @default 80
   */
  printWidth?: number;
  /**
   * How to wrap prose.
   *
   * @default "preserve"
   */
  proseWrap?:
    /**
     * Wrap prose if it exceeds the print width.
     */
    | 'always'
    /**
     * Do not wrap prose.
     */
    | 'never'
    /**
     * Wrap prose as-is.
     */
    | 'preserve';
  /**
   * Change when properties in objects are quoted.
   *
   * @default "as-needed"
   */
  quoteProps?:
    /**
     * Only add quotes around object properties where required.
     */
    | 'as-needed'
    /**
     * If at least one property in an object requires quotes, quote all properties.
     */
    | 'consistent'
    /**
     * Respect the input use of quotes in object properties.
     */
    | 'preserve';
  /**
   * Format code ending at a given character offset (exclusive).
   * The range will extend forwards to the end of the selected statement.
   *
   * @default null
   */
  rangeEnd?: number;
  /**
   * Format code starting at a given character offset.
   * The range will extend backwards to the start of the first line containing the selected statement.
   *
   * @default 0
   */
  rangeStart?: number;
  /**
   * Require either '@prettier' or '@format' to be present in the file's first docblock comment in order for it to be formatted.
   *
   * @default false
   */
  requirePragma?: boolean;
  /**
   * Print semicolons.
   *
   * @default true
   */
  semi?: boolean;
  /**
   * Enforce single attribute per line in HTML, Vue and JSX.
   *
   * @default false
   */
  singleAttributePerLine?: boolean;
  /**
   * Use single quotes instead of double quotes.
   *
   * @default false
   */
  singleQuote?: boolean;
  /**
   * Number of spaces per indentation level.
   *
   * @default 2
   */
  tabWidth?: number;
  /**
   * Print trailing commas wherever possible when multi-line.
   *
   * @default "all"
   */
  trailingComma?:
    /**
     * Trailing commas wherever possible (including function arguments).
     */
    | 'all'
    /**
     * Trailing commas where valid in ES5 (objects, arrays, etc.)
     */
    | 'es5'
    /**
     * No trailing commas.
     */
    | 'none';
  /**
   * Indent with tabs instead of spaces.
   *
   * @default false
   */
  useTabs?: boolean;
  /**
   * Indent script and style tags in Vue files.
   *
   * @default false
   */
  vueIndentScriptAndStyle?: boolean;
  [k: string]: unknown | undefined;
}
export interface OverridesDefinition {
  /**
   * Provide a list of patterns to override prettier configuration.
   */
  overrides?: {
    /**
     * Include these files in this override.
     */
    files: string | string[];
    /**
     * Exclude these files from this override.
     */
    excludeFiles?: string | string[];
    /**
     * The options to apply for this override.
     */
    options?: OptionsDefinition;
  }[];
  [k: string]: unknown | undefined;
}
