/* eslint-disable */

export type StringOrRegion =
  | Rule
  | {
      /**
       * A region start
       * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
       */
      start: string;
      /**
       * A region end
       * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
       */
      end: string;
      /**
       * A highlight group for the start and the end of the region
       * https://github.com/micro-editor/micro/blob/master/pkg/highlight/parser.go
       */
      'limit-group'?: string;
      /**
       * Ignored region sequences
       * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
       */
      skip?: string;
      rules?: Rules;
    };
export type Rule = string;
/**
 * Rules
 * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
 *
 * Items: A rule
 * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
 */
export type Rules = {
  /**
   * A comment rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  comment?: StringOrRegion;
  /**
   * A line comment rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'comment.line'?: StringOrRegion;
  /**
   * A block comment rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'comment.block'?: StringOrRegion;
  /**
   * An identifier rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  identifier?: StringOrRegion;
  /**
   * A builtin identifier rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.builtin'?: StringOrRegion;
  /**
   * A type rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.type'?: StringOrRegion;
  /**
   * A builtin type rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.type.builtin'?: StringOrRegion;
  /**
   * A callable identifier rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.callable'?: StringOrRegion;
  /**
   * A builtin callable identifier rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.callable.builtin'?: StringOrRegion;
  /**
   * A macro rule
   * Also used for functions
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.macro'?: StringOrRegion;
  /**
   * A builtin macro rule
   * Also used for functions
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.macro.builtin'?: StringOrRegion;
  /**
   * A variable identifier rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.var'?: StringOrRegion;
  /**
   * A builtin variable identifier rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.var.builtin'?: StringOrRegion;
  /**
   * A constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  constant?: StringOrRegion;
  /**
   * A null rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'identifier.null'?: StringOrRegion;
  /**
   * A bool constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.bool'?: StringOrRegion;
  /**
   * A true bool constant rule
   * `.builtin` suffix is not used
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.bool.true'?: StringOrRegion;
  /**
   * A false bool constant rule
   * `.builtin` suffix is not used
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.bool.false'?: StringOrRegion;
  /**
   * A number constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.number'?: StringOrRegion;
  /**
   * A integer number constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.number.integer'?: StringOrRegion;
  /**
   * A float number constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.number.float'?: StringOrRegion;
  /**
   * A complex number constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.number.complex'?: StringOrRegion;
  /**
   * A string constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.string'?: StringOrRegion;
  /**
   * A builtin string constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.string.builtin'?: StringOrRegion;
  /**
   * A url string constant rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.string.url'?: StringOrRegion;
  /**
   * A escape string constant rule
   * `.builtin` suffix is not used
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.string.escape'?: StringOrRegion;
  /**
   * A string format specifier constant rule
   * `.builtin` suffix is not used
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'constant.string.format'?: StringOrRegion;
  /**
   * A statement rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  statement?: StringOrRegion;
  /**
   * A symbol rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  symbol?: StringOrRegion;
  /**
   * A bracket symbol rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'symbol.brackets'?: StringOrRegion;
  /**
   * An operator symbol rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'symbol.operator'?: StringOrRegion;
  /**
   * A tag symbol rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'symbol.tag'?: StringOrRegion;
  /**
   * A preprocessor rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  preproc?: StringOrRegion;
  /**
   * A shebang preprocessor rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'preproc.shebang'?: StringOrRegion;
  /**
   * A type rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  type?: StringOrRegion;
  /**
   * A builtin type rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'type.builtin'?: StringOrRegion;
  /**
   * A keyword type rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  'type.keyword'?: StringOrRegion;
  /**
   * A todo rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  todo?: StringOrRegion;
  /**
   * An include
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  include?: string;
  /**
   * A rule
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-rules
   */
  [k: string]: StringOrRegion | string | undefined;
}[];

/**
 * A syntax
 * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#syntax-files
 */
export interface Syntax {
  /**
   * A file type
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#filetype-definition
   */
  filetype: string;
  detect?: DetectionOptions;
  rules?: Rules;
}
/**
 * Detection options
 * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#detect-definition
 */
export interface DetectionOptions {
  /**
   * A file name
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#detect-definition
   */
  filename?: string;
  /**
   * A file header
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#detect-definition
   */
  header?: string;
  /**
   * A pattern to look for in the first lines of a file if several syntax files match it
   * https://github.com/zyedidia/micro/blob/master/runtime/help/colors.md#detect-definition
   */
  signature?: string;
}
