/* eslint-disable */

export type LineEnding = 'lf' | 'crlf';
export type MatchType = '' | 'standard' | 'doublestar' | 'gitignore';
export type StringArray = string[];
/**
 * Formatter settings. The basic formatter is the default formatter; kyaml is an alternate formatter type.
 */
export type Formatter =
  | BasicFormatter
  | (KyamlFormatter & {
      array_indent?: never;
      disable_alias_key_correction?: never;
      disallow_anchors?: never;
      drop_merge_tag?: never;
      eof_newline?: never;
      force_array_style?: never;
      force_quote_style?: never;
      include_document_start?: never;
      indent?: never;
      indent_root_array?: never;
      indentless_arrays?: never;
      line_ending?: never;
      max_line_length?: never;
      pad_line_comments?: never;
      retain_line_breaks?: never;
      retain_line_breaks_single?: never;
      scan_folded_as_literal?: never;
      strip_directives?: never;
      trim_trailing_whitespace?: never;
    });
export type OutputFormat = '' | 'default' | 'line' | 'gitlab';

/**
 * Configuration file for yamlfmt
 */
export interface YamlfmtConfig {
  /**
   * Parse and write files with LF or CRLF line endings. An empty string selects the operating system default. This global setting overrides formatter-level line ending settings.
   */
  line_ending?: LineEnding | '';
  /**
   * Use doublestar for include and exclude paths.
   *
   * @default false
   */
  doublestar?: boolean;
  /**
   * Continue formatting and do not exit with code 1 when an invalid YAML file is found.
   *
   * @default false
   */
  continue_on_error?: boolean;
  /**
   * Controls how include and exclude paths are interpreted. An empty string leaves the choice to command-line flags and defaults.
   *
   * @default "standard"
   */
  match_type?: MatchType;
  /**
   * Paths to include for formatting. In gitignore mode these are files containing gitignore-style patterns.
   *
   * @default []
   */
  include?: StringArray;
  /**
   * Paths to exclude from formatting. This option is ignored in gitignore mode.
   *
   * @default []
   */
  exclude?: StringArray;
  /**
   * Use gitignore files for exclude paths in addition to exclude patterns.
   *
   * @default false
   */
  gitignore_excludes?: boolean;
  /**
   * Path to the gitignore file used when gitignore exclusions are enabled.
   *
   * @default ".gitignore"
   */
  gitignore_path?: string;
  /**
   * Go regular expressions matched against file contents; matching files are excluded.
   *
   * @default []
   */
  regex_exclude?: StringArray;
  /**
   * File extensions used for standard path collection. An empty list keeps the default .yaml and .yml extensions.
   *
   * @default []
   */
  extensions?: StringArray;
  /**
   * @default {"type":"basic"}
   */
  formatter?: Formatter;
  /**
   * Output format used for stdout and stderr messages. An empty string leaves the choice to command-line flags and defaults.
   *
   * @default "default"
   */
  output_format?: OutputFormat;
  [k: string]: unknown | undefined;
}
/**
 * Formatter settings for the basic formatter. The basic formatter is the default formatter.
 */
export interface BasicFormatter {
  /**
   * Formatter type. An empty string selects the default formatter.
   *
   * @default "basic"
   */
  type?: '' | 'basic';
  /**
   * Indentation level in spaces for formatted YAML.
   *
   * @default 2
   */
  indent?: number;
  /**
   * Include --- at document start.
   *
   * @default false
   */
  include_document_start?: boolean;
  /**
   * Parse and write files with LF or CRLF line endings.
   */
  line_ending?: LineEnding;
  /**
   * Retain line breaks in formatted YAML.
   *
   * @default false
   */
  retain_line_breaks?: boolean;
  /**
   * Retain line breaks but collapse runs of blank lines to a single blank line.
   *
   * @default false
   */
  retain_line_breaks_single?: boolean;
  /**
   * Reject YAML anchors and aliases found in the document.
   *
   * @default false
   */
  disallow_anchors?: boolean;
  /**
   * Maximum line length. A value of 0 means no limit.
   *
   * @default 0
   */
  max_line_length?: number;
  /**
   * Preserve newlines in folded block scalars that start with >.
   *
   * @default false
   */
  scan_folded_as_literal?: boolean;
  /**
   * Render block sequence items without an increased indent.
   *
   * @default false
   */
  indentless_arrays?: boolean;
  /**
   * Drop the !!merge tag from well-formed merge keys that use <<.
   *
   * @default false
   */
  drop_merge_tag?: boolean;
  /**
   * Number of padding spaces inserted before line comments.
   *
   * @default 1
   */
  pad_line_comments?: number;
  /**
   * Trim trailing whitespace from lines.
   *
   * @default false
   */
  trim_trailing_whitespace?: boolean;
  /**
   * Always add a newline at end of file.
   *
   * @default false
   */
  eof_newline?: boolean;
  /**
   * Attempt to strip YAML directives before formatting and put them back afterwards.
   *
   * @default false
   */
  strip_directives?: boolean;
  /**
   * Indentation level for block sequences. A value of 0 keeps the formatter default behavior.
   *
   * @default 0
   */
  array_indent?: number;
  /**
   * Indent an array that appears at the root indentation level of the document.
   *
   * @default false
   */
  indent_root_array?: boolean;
  /**
   * Disable correction for alias nodes used as mapping keys.
   *
   * @default false
   */
  disable_alias_key_correction?: boolean;
  /**
   * Force arrays to be written in flow or block style. Leave empty to preserve the original style.
   *
   * @default ""
   */
  force_array_style?: '' | 'flow' | 'block';
  /**
   * Force quoted scalars to use single or double quotes. Leave empty to preserve the original style.
   *
   * @default ""
   */
  force_quote_style?: '' | 'single' | 'double';
  [k: string]: unknown | undefined;
}
/**
 * Formatter settings for the kyaml formatter.
 */
export interface KyamlFormatter {
  /**
   * Formatter type.
   */
  type: 'kyaml';
}
