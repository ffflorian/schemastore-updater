/* eslint-disable */

export type StringList = string | string[];
export type Integer = number | string;
export type Boolean = boolean | 0 | 1 | string;

/**
 * Flake8 options loaded from pyproject.toml by plugins such as Flake8-pyproject.
 * https://pypi.org/project/Flake8-pyproject/
 * https://flake8.pycqa.org/en/latest/user/options.html
 */
export interface Flake8 {
  /**
   * Report only these error codes or prefixes.
   */
  select?: StringList;
  /**
   * Add codes or prefixes to the current selection.
   */
  'extend-select'?: StringList;
  /**
   * Add codes or prefixes to the current selection.
   */
  extend_select?: StringList;
  /**
   * Replace the default list of ignored error codes or prefixes.
   */
  ignore?: StringList;
  /**
   * Ignore additional error codes or prefixes.
   */
  'extend-ignore'?: StringList;
  /**
   * Ignore additional error codes or prefixes.
   */
  extend_ignore?: StringList;
  /**
   * Ignore specific codes for matching files, for example __init__.py:F401.
   */
  'per-file-ignores'?: StringList;
  /**
   * Ignore specific codes for matching files, for example __init__.py:F401.
   */
  per_file_ignores?: StringList;
  /**
   * Replace the default list of files and directories to skip.
   */
  exclude?: StringList;
  /**
   * Skip additional files and directories.
   */
  'extend-exclude'?: StringList;
  /**
   * Skip additional files and directories.
   */
  extend_exclude?: StringList;
  /**
   * Check files matching these patterns.
   */
  filename?: StringList;
  /**
   * Maximum line length for E501.
   */
  'max-line-length'?: Integer;
  /**
   * Maximum line length for E501.
   */
  max_line_length?: Integer;
  /**
   * Maximum length of documentation lines for W505.
   */
  'max-doc-length'?: Integer;
  /**
   * Maximum length of documentation lines for W505.
   */
  max_doc_length?: Integer;
  /**
   * Number of spaces per indentation level.
   */
  'indent-size'?: Integer;
  /**
   * Number of spaces per indentation level.
   */
  indent_size?: Integer;
  /**
   * Maximum McCabe complexity for C901.
   */
  'max-complexity'?: Integer;
  /**
   * Maximum McCabe complexity for C901.
   */
  max_complexity?: Integer;
  /**
   * Indent closing brackets to match the hanging indent.
   */
  'hang-closing'?: Boolean;
  /**
   * Indent closing brackets to match the hanging indent.
   */
  hang_closing?: Boolean;
  /**
   * Report violations even when suppressed by a noqa comment.
   */
  'disable-noqa'?: Boolean;
  /**
   * Report violations even when suppressed by a noqa comment.
   */
  disable_noqa?: Boolean;
  /**
   * Show the source line for each violation.
   */
  'show-source'?: Boolean;
  /**
   * Show the source line for each violation.
   */
  show_source?: Boolean;
  /**
   * Print the total number of violations.
   */
  count?: Boolean;
  /**
   * Count violations by error code.
   */
  statistics?: Boolean;
  /**
   * Also write output to the terminal when using an output file.
   */
  tee?: Boolean;
  /**
   * Use 1 to report only filenames or 2 to suppress individual violations.
   */
  quiet?: Integer;
  /**
   * Number of parallel workers, or auto to detect the processor count.
   */
  jobs?: number | string;
  /**
   * Output formatter name or custom format string.
   */
  format?: string;
  [k: string]: unknown | undefined;
}
