/* eslint-disable */

/**
 * A list, or a string separated by commas or newlines.
 *
 * This interface was referenced by `Isort`'s JSON-Schema definition
 * via the `patternProperty` "^known_".
 */
export type StringList = string | string[];
export type Boolean =
  | boolean
  | ('true' | 'false' | 'True' | 'False' | 'yes' | 'no' | 'y' | 'n' | 't' | 'f' | 'on' | 'off' | '1' | '0' | 1 | 0);
export type Integer = number | string;

/**
 * isort settings in pyproject.toml.
 * https://pycqa.github.io/isort/docs/configuration/options.html
 */
export interface Isort {
  py_version?: string | number;
  force_to_top?: StringList;
  skip?: StringList;
  extend_skip?: StringList;
  skip_glob?: StringList;
  extend_skip_glob?: StringList;
  skip_gitignore?: Boolean;
  line_length?: Integer;
  wrap_length?: Integer;
  line_ending?: string;
  sections?: StringList;
  no_sections?: Boolean;
  extra_standard_library?: StringList;
  multi_line_output?:
    | number
    | (
        | 'GRID'
        | 'VERTICAL'
        | 'HANGING_INDENT'
        | 'VERTICAL_HANGING_INDENT'
        | 'VERTICAL_GRID'
        | 'VERTICAL_GRID_GROUPED'
        | 'VERTICAL_GRID_GROUPED_NO_COMMA'
        | 'NOQA'
        | 'VERTICAL_HANGING_INDENT_BRACKET'
        | 'VERTICAL_PREFIX_FROM_MODULE_IMPORT'
        | 'HANGING_INDENT_WITH_PARENTHESES'
        | 'BACKSLASH_GRID'
        | '0'
        | '1'
        | '2'
        | '3'
        | '4'
        | '5'
        | '6'
        | '7'
        | '8'
        | '9'
        | '10'
        | '11'
      );
  forced_separate?: StringList;
  indent?: string | number;
  comment_prefix?: string;
  length_sort?: Boolean;
  length_sort_straight?: Boolean;
  length_sort_sections?: StringList;
  add_imports?: StringList;
  remove_imports?: StringList;
  append_only?: Boolean;
  reverse_relative?: Boolean;
  force_single_line?: Boolean;
  single_line_exclusions?: StringList;
  default_section?: string;
  balanced_wrapping?: Boolean;
  use_parentheses?: Boolean;
  order_by_type?: Boolean;
  atomic?: Boolean;
  lines_before_imports?: Integer;
  lines_after_imports?: Integer;
  lines_between_sections?: Integer;
  lines_between_types?: Integer;
  combine_as_imports?: Boolean;
  combine_star?: Boolean;
  include_trailing_comma?: Boolean;
  from_first?: Boolean;
  verbose?: Boolean;
  quiet?: Boolean;
  force_adds?: Boolean;
  force_alphabetical_sort_within_sections?: Boolean;
  force_alphabetical_sort?: Boolean;
  force_grid_wrap?: number | boolean | string;
  force_sort_within_sections?: Boolean;
  lexicographical?: Boolean;
  group_by_package?: Boolean;
  separate_packages?: StringList;
  ignore_whitespace?: Boolean;
  no_lines_before?: StringList;
  no_inline_sort?: Boolean;
  ignore_comments?: Boolean;
  case_sensitive?: Boolean;
  virtual_env?: string;
  conda_env?: string;
  ensure_newline_before_comments?: Boolean;
  directory?: string;
  profile?: string;
  honor_noqa?: Boolean;
  src_paths?: StringList;
  remove_redundant_aliases?: Boolean;
  float_to_top?: Boolean;
  filter_files?: Boolean;
  formatter?: string;
  color_output?: Boolean;
  treat_comments_as_code?: StringList;
  treat_all_comments_as_code?: Boolean;
  supported_extensions?: StringList;
  blocked_extensions?: StringList;
  constants?: StringList;
  classes?: StringList;
  variables?: StringList;
  dedup_headings?: Boolean;
  only_sections?: Boolean;
  only_modified?: Boolean;
  combine_straight_imports?: Boolean;
  auto_identify_namespace_packages?: Boolean;
  namespace_packages?: StringList;
  follow_links?: Boolean;
  indented_import_headings?: Boolean;
  honor_case_in_force_sorted_sections?: Boolean;
  sort_relative_in_force_sorted_sections?: Boolean;
  overwrite_in_place?: Boolean;
  reverse_sort?: Boolean;
  star_first?: Boolean;
  format_error?: string;
  format_success?: string;
  sort_order?: string;
  sort_reexports?: Boolean;
  split_on_trailing_comma?: Boolean;
  /**
   * This interface was referenced by `Isort`'s JSON-Schema definition
   * via the `patternProperty` "^import_(heading|footer)_".
   */
  [k: string]:
    | StringList
    | string
    | number
    | Boolean
    | Integer
    | 'GRID'
    | 'VERTICAL'
    | 'HANGING_INDENT'
    | 'VERTICAL_HANGING_INDENT'
    | 'VERTICAL_GRID'
    | 'VERTICAL_GRID_GROUPED'
    | 'VERTICAL_GRID_GROUPED_NO_COMMA'
    | 'NOQA'
    | 'VERTICAL_HANGING_INDENT_BRACKET'
    | 'VERTICAL_PREFIX_FROM_MODULE_IMPORT'
    | 'HANGING_INDENT_WITH_PARENTHESES'
    | 'BACKSLASH_GRID'
    | '0'
    | '1'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'
    | '9'
    | '10'
    | '11'
    | boolean
    | undefined;
}
