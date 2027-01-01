/* eslint-disable */

export type JSONSchemaForBeautifyrc = CHJProperties &
  HJProperties &
  CProperties &
  HProperties &
  JProperties & {
    css?: CHJProperties & CProperties;
    js?: CHJProperties & HJProperties & JProperties;
    html?: CHJProperties & HJProperties & HProperties;
    [k: string]: unknown | undefined;
  };

export interface CHJProperties {
  /**
   * Indent size. [JS,CSS,HTML]
   *
   * @default 4
   */
  indent_size?: number;
  /**
   * Indentation character. [JS,CSS,HTML]
   *
   * @default " "
   */
  indent_char?: string;
  /**
   * Character(s) to use as line terminators. [JS,CSS,HTML]
   *
   * @default "\n"
   */
  eol?: string;
  /**
   * Indent with tabs, overrides 'indent_size' and 'indent_char' [JS,CSS,HTML]
   *
   * @default false
   */
  indent_with_tabs?: boolean;
  /**
   * Ensure newline at end of file. [JS,CSS,HTML]
   *
   * @default false
   */
  end_with_newline?: boolean;
  /**
   * Preserve line-breaks. [JS,CSS,HTML]
   *
   * @default true
   */
  preserve_newlines?: boolean;
  /**
   * Keep indentation on empty lines. [JS,CSS,HTML]
   *
   * @default false
   */
  indent_empty_lines?: boolean;
  /**
   * Templating languages to recognize, as a list or as a string with commas. `auto` means none in JavaScript and all in HTML. [JS,CSS,HTML]
   *
   * @default ["auto"]
   */
  templating?: ('auto' | 'none' | 'angular' | 'django' | 'erb' | 'handlebars' | 'php' | 'smarty')[] | string;
  [k: string]: unknown | undefined;
}
export interface HJProperties {
  /**
   * Number of line-breaks to be preserved in one chunk. [JS,HTML]
   *
   * @default 10
   */
  max_preserve_newlines?: number;
  /**
   * Control brace placement and optionally preserve inline blocks. [JS,HTML]
   *
   * @default "collapse"
   */
  brace_style?:
    | 'collapse'
    | 'expand'
    | 'end-expand'
    | 'none'
    | 'preserve-inline'
    | 'collapse,preserve-inline'
    | 'expand,preserve-inline'
    | 'end-expand,preserve-inline'
    | 'none,preserve-inline'
    | [
        'collapse' | 'expand' | 'end-expand' | 'none' | 'preserve-inline',
        ...('collapse' | 'expand' | 'end-expand' | 'none' | 'preserve-inline')[]
      ]
    /**
     * DEPRECATED. Use expand instead of expand-strict and collapse,preserve-inline instead of collapse-preserve-inline.
     */
    | ('expand-strict' | 'collapse-preserve-inline');
  /**
   * Wrap lines at next opportunity after N characters. [JS,HTML]
   *
   * @default 0
   */
  wrap_line_length?: number;
  [k: string]: unknown | undefined;
}
export interface CProperties {
  /**
   * Add a newline between multiple selectors. [CSS]
   *
   * @default true
   */
  selector_separator_newline?: boolean;
  /**
   * Add a newline between CSS rules. [CSS]
   *
   * @default false
   */
  newline_between_rules?: boolean;
  /**
   * (Deprecated: use space_around_combinator) [CSS]
   *
   * @default false
   */
  space_around_selector_separator?: boolean;
  /**
   * Ensure space around selector separators (>+~). [CSS]
   *
   * @default false
   */
  space_around_combinator?: boolean;
  [k: string]: unknown | undefined;
}
export interface HProperties {
  /**
   * HTLM void elements - aka self-closing tags. [HTML]
   */
  void_elements?: string[];
  /**
   * Wrap attributes to new lines. [HTML]
   *
   * @default "auto"
   */
  wrap_attributes?:
    | 'auto'
    | 'force'
    | 'force-aligned'
    | 'force-expand-multiline'
    | 'aligned-multiple'
    | 'preserve'
    | 'preserve-aligned';
  /**
   * Minimum number of attributes for the force options of 'wrap_attributes'. [HTML]
   *
   * @default 2
   */
  wrap_attributes_min_attrs?: number;
  /**
   * Indent wrapped attributes to after N characters. Defaults to 'indent_size'. [HTML]
   */
  wrap_attributes_indent_size?: number;
  /**
   * Indent <head> and <body> sections. [HTML]
   *
   * @default false
   */
  indent_inner_html?: boolean;
  /**
   * [keep|separate|normal] [HTML]
   *
   * @default "normal"
   */
  indent_scripts?: 'keep' | 'separate' | 'normal';
  /**
   * List of tags to be considered inline tags. [HTML]
   */
  inline?: string[];
  /**
   * Treat custom elements as inline tags. [HTML]
   *
   * @default true
   */
  inline_custom_elements?: boolean;
  /**
   * List of tags that should not be reformatted. [HTML]
   */
  unformatted?: string[];
  /**
   * List of tags whose content should not be reformatted. [HTML]
   *
   * @default ["pre"]
   */
  content_unformatted?: string[];
  /**
   * Keep text between two of these strings together. [HTML]
   *
   * @default ""
   */
  unformatted_content_delimiter?: string;
  /**
   * List of tags that should have an extra newline before them. [HTML]
   *
   * @default ["head","body","/html"]
   */
  extra_liners?: string[];
  /**
   * Indent elements within html <body> element. [HTML]
   *
   * @default true
   */
  indent_body_inner_html?: boolean;
  /**
   * Indent elements within html <head> element. [HTML]
   *
   * @default true
   */
  indent_head_inner_html?: boolean;
  /**
   * format and indent {{#foo}} and {{/foo}}. [HTML]
   *
   * @default false
   */
  indent_handlebars?: boolean;
  [k: string]: unknown | undefined;
}
export interface JProperties {
  /**
   * Initial indentation level. [JS]
   *
   * @default 0
   */
  indent_level?: number;
  /**
   * Add padding spaces within parentheses, ie. f( a, b ). [JS]
   *
   * @default false
   */
  space_in_paren?: boolean;
  /**
   * Leave space in empty parentheses, ie. f( ). [JS]
   *
   * @default false
   */
  space_in_empty_paren?: boolean;
  /**
   * Enable jslint-stricter mode. (Forces 'space_after_anon_function') [JS]
   *
   * @default false
   */
  jslint_happy?: boolean;
  /**
   * Add a space before an anonymous function's parens, ie. function (). [JS]
   *
   * @default false
   */
  space_after_anon_function?: boolean;
  /**
   * Add a space before a named function's parens, ie. function example (). [JS]
   *
   * @default false
   */
  space_after_named_function?: boolean;
  /**
   * Break chained method calls across subsequent lines. [JS]
   *
   * @default false
   */
  break_chained_methods?: boolean;
  /**
   * Preserve array indentation. [JS]
   *
   * @default false
   */
  keep_array_indentation?: boolean;
  /**
   * Preserve function indentation. [JS]
   *
   * @default false
   */
  keep_function_indentation?: boolean;
  /**
   * Ensure a space before conditional statement. [JS]
   *
   * @default true
   */
  space_before_conditional?: boolean;
  /**
   * Decode printable characters encoded in xNN notation. [JS]
   *
   * @default false
   */
  unescape_strings?: boolean;
  /**
   * Put commas at the beginning of new line instead of end. [JS]
   *
   * @default false
   */
  comma_first?: boolean;
  /**
   * Move operators to before or after a new line, or keep as is. [JS]
   *
   * @default "before-newline"
   */
  operator_position?: 'before-newline' | 'after-newline' | 'preserve-newline';
  /**
   * Pass E4X xml literals through untouched. [JS]
   *
   * @default false
   */
  e4x?: boolean;
  /**
   * Unindent chained methods. [JS]
   *
   * @default false
   */
  unindent_chained_methods?: boolean;
  [k: string]: unknown | undefined;
}
