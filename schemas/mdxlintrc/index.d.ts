/* eslint-disable */

export type PluginArray = (
  | string
  | {
      [k: string]: boolean | undefined;
    }
  | (
      | string
      | {
          [k: string]: boolean | undefined;
        }
      | string[]
    )[]
)[];

export interface JSONSchemaForMdxlintrc {
  /**
   * The plugins field, related to plugins in options, has either an array of plugin names (or paths) or plugin–options tuples, or an object mapping plugins to their options.
   * Plugin options can be false, which specifies that a plugin should not be used. In all other cases, they are treated as an object, and merged by the cascade. Thus, it's possible to specify part of the options from one configuration file, and overwrite or extend it from another file.
   */
  plugins?: PluginArray | PluginObject;
  settings?: {
    /**
     * Marker to use to for bullets of items in unordered lists.
     *
     * @default "*"
     */
    bullet?: '*' | '+' | '-';
    /**
     * Whether to add the same number of number signs (#) at the end of an ATX heading as the opening sequence.
     *
     * @default false
     */
    closeAtx?: boolean;
    /**
     * Marker to use to serialize emphasis.
     *
     * @default "*"
     */
    emphasis?: '*' | '_';
    /**
     * Marker to use to serialize fenced code.
     *
     * @default "`"
     */
    fence?: '`' | '~';
    /**
     * Whether to use fenced code always. The default is to fenced code if there is a language defined, if the code is empty, or if it starts or ends in empty lines
     *
     * @default false
     */
    fences?: boolean;
    /**
     * Whether to increment the value of bullets of items in ordered lists.
     *
     * @default true
     */
    incrementListMarker?: boolean;
    /**
     * Whether to indent the content of list items with the size of the bullet plus one space (when 'one') or a tab stop ('tab'), or depending on the item and its parent list ('mixed', uses 'one' if the item and list are tight and 'tab' otherwise)
     *
     * @default "tab"
     */
    listItemIndent?: 'one' | 'tab' | 'mixed';
    /**
     * Try and wrap syntax at this width. When set to a finite number (say, 80), the formatter will print attributes on separate lines when a tag doesn’t fit on one line. The normal behavior is to print attributes with spaces between them instead of line endings.
     */
    printWidth?: number;
    /**
     * Marker to use to serialize titles and attribute values.
     *
     * @default "\""
     */
    quote?: '"' | "'";
    /**
     * Use the other quote if that results in less bytes.
     *
     * @default false
     */
    quoteSmart?: boolean;
    /**
     * Whether to use resource links ([text](url)) always. The default is to use autolinks (<https://example.com>) when possible.
     *
     * @default false
     */
    resourceLink?: boolean;
    /**
     * Marker to use for thematic breaks.
     *
     * @default "*"
     */
    rule?: '*' | '-' | '_';
    /**
     * Number of markers to use for thematic breaks.
     *
     * @default 3
     */
    ruleRepetition?: number;
    /**
     * Whether to add spaces between markers in thematic breaks.
     *
     * @default false
     */
    ruleSpaces?: boolean;
    /**
     * Whether to use setext headings when possible. Setext headings are not possible for headings with a rank more than 2 or when they're empty.
     *
     * @default false
     */
    setext?: boolean;
    /**
     * Marker to use to serialize strong.
     *
     * @default "_"
     */
    strong?: '*' | '_';
    /**
     * Whether to join definitions w/o a blank line.
     *
     * @default false
     */
    tightDefinitions?: boolean;
    /**
     * do not use an extra space when closing self-closing elements: <img/> instead of <img />
     *
     * @default false
     */
    tightSelfClosing?: boolean;
  };
}
export interface PluginObject {
  [k: string]: unknown | undefined;
}
