/* eslint-disable */

export interface MarkdownlintConfigurationSchema {
  /**
   * JSON Schema URI (expected by some editors)
   */
  $schema?: string;
  /**
   * Default state for all rules
   *
   * @default true
   */
  default?: boolean | 'error' | 'warning';
  /**
   * Path to configuration file to extend
   *
   * @default null
   */
  extends?: string | null;
  /**
   * MD001/heading-increment : Heading levels should only increment by one level at a time : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md001.md
   *
   * @default true
   */
  MD001?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
      };
  /**
   * MD001/heading-increment : Heading levels should only increment by one level at a time : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md001.md
   *
   * @default true
   */
  'heading-increment'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
      };
  /**
   * MD003/heading-style : Heading style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md003.md
   *
   * @default true
   */
  MD003?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Heading style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'atx' | 'atx_closed' | 'setext' | 'setext_with_atx' | 'setext_with_atx_closed';
      };
  /**
   * MD003/heading-style : Heading style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md003.md
   *
   * @default true
   */
  'heading-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Heading style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'atx' | 'atx_closed' | 'setext' | 'setext_with_atx' | 'setext_with_atx_closed';
      };
  /**
   * MD004/ul-style : Unordered list style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md004.md
   *
   * @default true
   */
  MD004?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'plus' | 'dash' | 'sublist';
      };
  /**
   * MD004/ul-style : Unordered list style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md004.md
   *
   * @default true
   */
  'ul-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'plus' | 'dash' | 'sublist';
      };
  /**
   * MD005/list-indent : Inconsistent indentation for list items at the same level : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md005.md
   *
   * @default true
   */
  MD005?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD005/list-indent : Inconsistent indentation for list items at the same level : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md005.md
   *
   * @default true
   */
  'list-indent'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD007/ul-indent : Unordered list indentation : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md007.md
   *
   * @default true
   */
  MD007?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for indent
         *
         * @default 2
         */
        indent?: number;
        /**
         * Whether to indent the first level of the list
         *
         * @default false
         */
        start_indented?: boolean;
        /**
         * Spaces for first level indent (when start_indented is set)
         *
         * @default 2
         */
        start_indent?: number;
      };
  /**
   * MD007/ul-indent : Unordered list indentation : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md007.md
   *
   * @default true
   */
  'ul-indent'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for indent
         *
         * @default 2
         */
        indent?: number;
        /**
         * Whether to indent the first level of the list
         *
         * @default false
         */
        start_indented?: boolean;
        /**
         * Spaces for first level indent (when start_indented is set)
         *
         * @default 2
         */
        start_indent?: number;
      };
  /**
   * MD009/no-trailing-spaces : Trailing spaces : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md009.md
   *
   * @default true
   */
  MD009?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for line break
         *
         * @default 2
         */
        br_spaces?: number;
        /**
         * Include code blocks
         *
         * @default false
         */
        code_blocks?: boolean;
        /**
         * Allow spaces for empty lines in list items
         *
         * @default false
         */
        list_item_empty_lines?: boolean;
        /**
         * Include unnecessary breaks
         *
         * @default false
         */
        strict?: boolean;
      };
  /**
   * MD009/no-trailing-spaces : Trailing spaces : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md009.md
   *
   * @default true
   */
  'no-trailing-spaces'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for line break
         *
         * @default 2
         */
        br_spaces?: number;
        /**
         * Include code blocks
         *
         * @default false
         */
        code_blocks?: boolean;
        /**
         * Allow spaces for empty lines in list items
         *
         * @default false
         */
        list_item_empty_lines?: boolean;
        /**
         * Include unnecessary breaks
         *
         * @default false
         */
        strict?: boolean;
      };
  /**
   * MD010/no-hard-tabs : Hard tabs : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md010.md
   *
   * @default true
   */
  MD010?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Fenced code languages to ignore
         *
         * @default []
         */
        ignore_code_languages?: string[];
        /**
         * Number of spaces for each hard tab
         *
         * @default 1
         */
        spaces_per_tab?: number;
      };
  /**
   * MD010/no-hard-tabs : Hard tabs : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md010.md
   *
   * @default true
   */
  'no-hard-tabs'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Fenced code languages to ignore
         *
         * @default []
         */
        ignore_code_languages?: string[];
        /**
         * Number of spaces for each hard tab
         *
         * @default 1
         */
        spaces_per_tab?: number;
      };
  /**
   * MD011/no-reversed-links : Reversed link syntax : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md011.md
   *
   * @default true
   */
  MD011?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD011/no-reversed-links : Reversed link syntax : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md011.md
   *
   * @default true
   */
  'no-reversed-links'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD012/no-multiple-blanks : Multiple consecutive blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md012.md
   *
   * @default true
   */
  MD012?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Consecutive blank lines
         *
         * @default 1
         */
        maximum?: number;
      };
  /**
   * MD012/no-multiple-blanks : Multiple consecutive blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md012.md
   *
   * @default true
   */
  'no-multiple-blanks'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Consecutive blank lines
         *
         * @default 1
         */
        maximum?: number;
      };
  /**
   * MD013/line-length : Line length : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md013.md
   *
   * @default true
   */
  MD013?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Number of characters
         *
         * @default 80
         */
        line_length?: number;
        /**
         * Number of characters for headings
         *
         * @default 80
         */
        heading_line_length?: number;
        /**
         * Number of characters for code blocks
         *
         * @default 80
         */
        code_block_line_length?: number;
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Include tables
         *
         * @default true
         */
        tables?: boolean;
        /**
         * Include headings
         *
         * @default true
         */
        headings?: boolean;
        /**
         * Strict length checking
         *
         * @default false
         */
        strict?: boolean;
        /**
         * Stern length checking
         *
         * @default false
         */
        stern?: boolean;
      };
  /**
   * MD013/line-length : Line length : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md013.md
   *
   * @default true
   */
  'line-length'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Number of characters
         *
         * @default 80
         */
        line_length?: number;
        /**
         * Number of characters for headings
         *
         * @default 80
         */
        heading_line_length?: number;
        /**
         * Number of characters for code blocks
         *
         * @default 80
         */
        code_block_line_length?: number;
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Include tables
         *
         * @default true
         */
        tables?: boolean;
        /**
         * Include headings
         *
         * @default true
         */
        headings?: boolean;
        /**
         * Strict length checking
         *
         * @default false
         */
        strict?: boolean;
        /**
         * Stern length checking
         *
         * @default false
         */
        stern?: boolean;
      };
  /**
   * MD014/commands-show-output : Dollar signs used before commands without showing output : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md014.md
   *
   * @default true
   */
  MD014?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD014/commands-show-output : Dollar signs used before commands without showing output : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md014.md
   *
   * @default true
   */
  'commands-show-output'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD018/no-missing-space-atx : No space after hash on atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md018.md
   *
   * @default true
   */
  MD018?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD018/no-missing-space-atx : No space after hash on atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md018.md
   *
   * @default true
   */
  'no-missing-space-atx'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD019/no-multiple-space-atx : Multiple spaces after hash on atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md019.md
   *
   * @default true
   */
  MD019?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD019/no-multiple-space-atx : Multiple spaces after hash on atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md019.md
   *
   * @default true
   */
  'no-multiple-space-atx'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD020/no-missing-space-closed-atx : No space inside hashes on closed atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md020.md
   *
   * @default true
   */
  MD020?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD020/no-missing-space-closed-atx : No space inside hashes on closed atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md020.md
   *
   * @default true
   */
  'no-missing-space-closed-atx'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD021/no-multiple-space-closed-atx : Multiple spaces inside hashes on closed atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md021.md
   *
   * @default true
   */
  MD021?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD021/no-multiple-space-closed-atx : Multiple spaces inside hashes on closed atx style heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md021.md
   *
   * @default true
   */
  'no-multiple-space-closed-atx'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD022/blanks-around-headings : Headings should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md022.md
   *
   * @default true
   */
  MD022?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include front matter content
         *
         * @default false
         */
        include_front_matter?: boolean;
        /**
         * Blank lines above heading
         *
         * @default 1
         */
        lines_above?: number | number[];
        /**
         * Blank lines below heading
         *
         * @default 1
         */
        lines_below?: number | number[];
      };
  /**
   * MD022/blanks-around-headings : Headings should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md022.md
   *
   * @default true
   */
  'blanks-around-headings'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include front matter content
         *
         * @default false
         */
        include_front_matter?: boolean;
        /**
         * Blank lines above heading
         *
         * @default 1
         */
        lines_above?: number | number[];
        /**
         * Blank lines below heading
         *
         * @default 1
         */
        lines_below?: number | number[];
      };
  /**
   * MD023/heading-start-left : Headings must start at the beginning of the line : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md023.md
   *
   * @default true
   */
  MD023?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD023/heading-start-left : Headings must start at the beginning of the line : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md023.md
   *
   * @default true
   */
  'heading-start-left'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD024/no-duplicate-heading : Multiple headings with the same content : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md024.md
   *
   * @default true
   */
  MD024?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Only check sibling headings
         *
         * @default false
         */
        siblings_only?: boolean;
      };
  /**
   * MD024/no-duplicate-heading : Multiple headings with the same content : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md024.md
   *
   * @default true
   */
  'no-duplicate-heading'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Only check sibling headings
         *
         * @default false
         */
        siblings_only?: boolean;
      };
  /**
   * MD025/single-title/single-h1 : Multiple top-level headings in the same document : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md025.md
   *
   * @default true
   */
  MD025?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      };
  /**
   * MD025/single-title/single-h1 : Multiple top-level headings in the same document : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md025.md
   *
   * @default true
   */
  'single-title'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      };
  /**
   * MD025/single-title/single-h1 : Multiple top-level headings in the same document : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md025.md
   *
   * @default true
   */
  'single-h1'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      };
  /**
   * MD026/no-trailing-punctuation : Trailing punctuation in heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md026.md
   *
   * @default true
   */
  MD026?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Punctuation characters
         *
         * @default ".,;:!。，；：！"
         */
        punctuation?: string;
      };
  /**
   * MD026/no-trailing-punctuation : Trailing punctuation in heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md026.md
   *
   * @default true
   */
  'no-trailing-punctuation'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Punctuation characters
         *
         * @default ".,;:!。，；：！"
         */
        punctuation?: string;
      };
  /**
   * MD027/no-multiple-space-blockquote : Multiple spaces after blockquote symbol : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md027.md
   *
   * @default true
   */
  MD027?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include list items
         *
         * @default true
         */
        list_items?: boolean;
      };
  /**
   * MD027/no-multiple-space-blockquote : Multiple spaces after blockquote symbol : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md027.md
   *
   * @default true
   */
  'no-multiple-space-blockquote'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include list items
         *
         * @default true
         */
        list_items?: boolean;
      };
  /**
   * MD028/no-blanks-blockquote : Blank line inside blockquote : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md028.md
   *
   * @default true
   */
  MD028?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD028/no-blanks-blockquote : Blank line inside blockquote : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md028.md
   *
   * @default true
   */
  'no-blanks-blockquote'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD029/ol-prefix : Ordered list item prefix : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md029.md
   *
   * @default true
   */
  MD029?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List style
         *
         * @default "one_or_ordered"
         */
        style?: 'one' | 'ordered' | 'one_or_ordered' | 'zero';
      };
  /**
   * MD029/ol-prefix : Ordered list item prefix : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md029.md
   *
   * @default true
   */
  'ol-prefix'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List style
         *
         * @default "one_or_ordered"
         */
        style?: 'one' | 'ordered' | 'one_or_ordered' | 'zero';
      };
  /**
   * MD030/list-marker-space : Spaces after list markers : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md030.md
   *
   * @default true
   */
  MD030?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for single-line unordered list items
         *
         * @default 1
         */
        ul_single?: number;
        /**
         * Spaces for single-line ordered list items
         *
         * @default 1
         */
        ol_single?: number;
        /**
         * Spaces for multi-line unordered list items
         *
         * @default 1
         */
        ul_multi?: number;
        /**
         * Spaces for multi-line ordered list items
         *
         * @default 1
         */
        ol_multi?: number;
      };
  /**
   * MD030/list-marker-space : Spaces after list markers : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md030.md
   *
   * @default true
   */
  'list-marker-space'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for single-line unordered list items
         *
         * @default 1
         */
        ul_single?: number;
        /**
         * Spaces for single-line ordered list items
         *
         * @default 1
         */
        ol_single?: number;
        /**
         * Spaces for multi-line unordered list items
         *
         * @default 1
         */
        ul_multi?: number;
        /**
         * Spaces for multi-line ordered list items
         *
         * @default 1
         */
        ol_multi?: number;
      };
  /**
   * MD031/blanks-around-fences : Fenced code blocks should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md031.md
   *
   * @default true
   */
  MD031?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include list items
         *
         * @default true
         */
        list_items?: boolean;
      };
  /**
   * MD031/blanks-around-fences : Fenced code blocks should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md031.md
   *
   * @default true
   */
  'blanks-around-fences'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include list items
         *
         * @default true
         */
        list_items?: boolean;
      };
  /**
   * MD032/blanks-around-lists : Lists should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md032.md
   *
   * @default true
   */
  MD032?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD032/blanks-around-lists : Lists should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md032.md
   *
   * @default true
   */
  'blanks-around-lists'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD033/no-inline-html : Inline HTML : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md033.md
   *
   * @default true
   */
  MD033?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allowed elements
         *
         * @default []
         */
        allowed_elements?: string[];
        /**
         * Allowed elements in tables
         *
         * @default []
         */
        table_allowed_elements?: string[];
      };
  /**
   * MD033/no-inline-html : Inline HTML : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md033.md
   *
   * @default true
   */
  'no-inline-html'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allowed elements
         *
         * @default []
         */
        allowed_elements?: string[];
        /**
         * Allowed elements in tables
         *
         * @default []
         */
        table_allowed_elements?: string[];
      };
  /**
   * MD034/no-bare-urls : Bare URL used : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md034.md
   *
   * @default true
   */
  MD034?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD034/no-bare-urls : Bare URL used : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md034.md
   *
   * @default true
   */
  'no-bare-urls'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD035/hr-style : Horizontal rule style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md035.md
   *
   * @default true
   */
  MD035?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Horizontal rule style
         *
         * @default "consistent"
         */
        style?: string;
      };
  /**
   * MD035/hr-style : Horizontal rule style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md035.md
   *
   * @default true
   */
  'hr-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Horizontal rule style
         *
         * @default "consistent"
         */
        style?: string;
      };
  /**
   * MD036/no-emphasis-as-heading : Emphasis used instead of a heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md036.md
   *
   * @default true
   */
  MD036?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Punctuation characters
         *
         * @default ".,;:!?。，；：！？"
         */
        punctuation?: string;
      };
  /**
   * MD036/no-emphasis-as-heading : Emphasis used instead of a heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md036.md
   *
   * @default true
   */
  'no-emphasis-as-heading'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Punctuation characters
         *
         * @default ".,;:!?。，；：！？"
         */
        punctuation?: string;
      };
  /**
   * MD037/no-space-in-emphasis : Spaces inside emphasis markers : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md037.md
   *
   * @default true
   */
  MD037?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD037/no-space-in-emphasis : Spaces inside emphasis markers : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md037.md
   *
   * @default true
   */
  'no-space-in-emphasis'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD038/no-space-in-code : Spaces inside code span elements : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md038.md
   *
   * @default true
   */
  MD038?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD038/no-space-in-code : Spaces inside code span elements : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md038.md
   *
   * @default true
   */
  'no-space-in-code'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD039/no-space-in-links : Spaces inside link text : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md039.md
   *
   * @default true
   */
  MD039?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD039/no-space-in-links : Spaces inside link text : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md039.md
   *
   * @default true
   */
  'no-space-in-links'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD040/fenced-code-language : Fenced code blocks should have a language specified : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md040.md
   *
   * @default true
   */
  MD040?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of languages
         *
         * @default []
         */
        allowed_languages?: string[];
        /**
         * Require language only
         *
         * @default false
         */
        language_only?: boolean;
      };
  /**
   * MD040/fenced-code-language : Fenced code blocks should have a language specified : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md040.md
   *
   * @default true
   */
  'fenced-code-language'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of languages
         *
         * @default []
         */
        allowed_languages?: string[];
        /**
         * Require language only
         *
         * @default false
         */
        language_only?: boolean;
      };
  /**
   * MD041/first-line-heading/first-line-h1 : First line in a file should be a top-level heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md041.md
   *
   * @default true
   */
  MD041?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allow content before first heading
         *
         * @default false
         */
        allow_preamble?: boolean;
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      };
  /**
   * MD041/first-line-heading/first-line-h1 : First line in a file should be a top-level heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md041.md
   *
   * @default true
   */
  'first-line-heading'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allow content before first heading
         *
         * @default false
         */
        allow_preamble?: boolean;
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      };
  /**
   * MD041/first-line-heading/first-line-h1 : First line in a file should be a top-level heading : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md041.md
   *
   * @default true
   */
  'first-line-h1'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allow content before first heading
         *
         * @default false
         */
        allow_preamble?: boolean;
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      };
  /**
   * MD042/no-empty-links : No empty links : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md042.md
   *
   * @default true
   */
  MD042?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD042/no-empty-links : No empty links : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md042.md
   *
   * @default true
   */
  'no-empty-links'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD043/required-headings : Required heading structure : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md043.md
   *
   * @default true
   */
  MD043?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of headings
         *
         * @default null
         */
        headings?: string[] | null;
        /**
         * Match case of headings
         *
         * @default false
         */
        match_case?: boolean;
      };
  /**
   * MD043/required-headings : Required heading structure : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md043.md
   *
   * @default true
   */
  'required-headings'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of headings
         *
         * @default null
         */
        headings?: string[] | null;
        /**
         * Match case of headings
         *
         * @default false
         */
        match_case?: boolean;
      };
  /**
   * MD044/proper-names : Proper names should have the correct capitalization : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md044.md
   *
   * @default true
   */
  MD044?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of proper names
         *
         * @default []
         */
        names?: string[];
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Include HTML elements
         *
         * @default true
         */
        html_elements?: boolean;
      };
  /**
   * MD044/proper-names : Proper names should have the correct capitalization : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md044.md
   *
   * @default true
   */
  'proper-names'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of proper names
         *
         * @default []
         */
        names?: string[];
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Include HTML elements
         *
         * @default true
         */
        html_elements?: boolean;
      };
  /**
   * MD045/no-alt-text : Images should have alternate text (alt text) : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md045.md
   *
   * @default true
   */
  MD045?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD045/no-alt-text : Images should have alternate text (alt text) : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md045.md
   *
   * @default true
   */
  'no-alt-text'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD046/code-block-style : Code block style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md046.md
   *
   * @default true
   */
  MD046?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Block style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'fenced' | 'indented';
      };
  /**
   * MD046/code-block-style : Code block style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md046.md
   *
   * @default true
   */
  'code-block-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Block style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'fenced' | 'indented';
      };
  /**
   * MD047/single-trailing-newline : Files should end with a single newline character : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md047.md
   *
   * @default true
   */
  MD047?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD047/single-trailing-newline : Files should end with a single newline character : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md047.md
   *
   * @default true
   */
  'single-trailing-newline'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD048/code-fence-style : Code fence style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md048.md
   *
   * @default true
   */
  MD048?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Code fence style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'backtick' | 'tilde';
      };
  /**
   * MD048/code-fence-style : Code fence style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md048.md
   *
   * @default true
   */
  'code-fence-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Code fence style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'backtick' | 'tilde';
      };
  /**
   * MD049/emphasis-style : Emphasis style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md049.md
   *
   * @default true
   */
  MD049?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Emphasis style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'underscore';
      };
  /**
   * MD049/emphasis-style : Emphasis style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md049.md
   *
   * @default true
   */
  'emphasis-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Emphasis style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'underscore';
      };
  /**
   * MD050/strong-style : Strong style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md050.md
   *
   * @default true
   */
  MD050?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Strong style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'underscore';
      };
  /**
   * MD050/strong-style : Strong style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md050.md
   *
   * @default true
   */
  'strong-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Strong style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'underscore';
      };
  /**
   * MD051/link-fragments : Link fragments should be valid : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md051.md
   *
   * @default true
   */
  MD051?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignore case of fragments
         *
         * @default false
         */
        ignore_case?: boolean;
        /**
         * Pattern for ignoring additional fragments
         *
         * @default ""
         */
        ignored_pattern?: string;
      };
  /**
   * MD051/link-fragments : Link fragments should be valid : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md051.md
   *
   * @default true
   */
  'link-fragments'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignore case of fragments
         *
         * @default false
         */
        ignore_case?: boolean;
        /**
         * Pattern for ignoring additional fragments
         *
         * @default ""
         */
        ignored_pattern?: string;
      };
  /**
   * MD052/reference-links-images : Reference links and images should use a label that is defined : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md052.md
   *
   * @default true
   */
  MD052?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignored link labels
         *
         * @default ["x"]
         */
        ignored_labels?: string[];
        /**
         * Include shortcut syntax
         *
         * @default false
         */
        shortcut_syntax?: boolean;
      };
  /**
   * MD052/reference-links-images : Reference links and images should use a label that is defined : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md052.md
   *
   * @default true
   */
  'reference-links-images'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignored link labels
         *
         * @default ["x"]
         */
        ignored_labels?: string[];
        /**
         * Include shortcut syntax
         *
         * @default false
         */
        shortcut_syntax?: boolean;
      };
  /**
   * MD053/link-image-reference-definitions : Link and image reference definitions should be needed : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md053.md
   *
   * @default true
   */
  MD053?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignored definitions
         *
         * @default ["//"]
         */
        ignored_definitions?: string[];
      };
  /**
   * MD053/link-image-reference-definitions : Link and image reference definitions should be needed : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md053.md
   *
   * @default true
   */
  'link-image-reference-definitions'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignored definitions
         *
         * @default ["//"]
         */
        ignored_definitions?: string[];
      };
  /**
   * MD054/link-image-style : Link and image style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md054.md
   *
   * @default true
   */
  MD054?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allow autolinks
         *
         * @default true
         */
        autolink?: boolean;
        /**
         * Allow inline links and images
         *
         * @default true
         */
        inline?: boolean;
        /**
         * Allow full reference links and images
         *
         * @default true
         */
        full?: boolean;
        /**
         * Allow collapsed reference links and images
         *
         * @default true
         */
        collapsed?: boolean;
        /**
         * Allow shortcut reference links and images
         *
         * @default true
         */
        shortcut?: boolean;
        /**
         * Allow URLs as inline links
         *
         * @default true
         */
        url_inline?: boolean;
      };
  /**
   * MD054/link-image-style : Link and image style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md054.md
   *
   * @default true
   */
  'link-image-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allow autolinks
         *
         * @default true
         */
        autolink?: boolean;
        /**
         * Allow inline links and images
         *
         * @default true
         */
        inline?: boolean;
        /**
         * Allow full reference links and images
         *
         * @default true
         */
        full?: boolean;
        /**
         * Allow collapsed reference links and images
         *
         * @default true
         */
        collapsed?: boolean;
        /**
         * Allow shortcut reference links and images
         *
         * @default true
         */
        shortcut?: boolean;
        /**
         * Allow URLs as inline links
         *
         * @default true
         */
        url_inline?: boolean;
      };
  /**
   * MD055/table-pipe-style : Table pipe style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md055.md
   *
   * @default true
   */
  MD055?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Table pipe style
         *
         * @default "consistent"
         */
        style?:
          | 'consistent'
          | 'leading_only'
          | 'trailing_only'
          | 'leading_and_trailing'
          | 'no_leading_or_trailing'
          | 'per_table';
      };
  /**
   * MD055/table-pipe-style : Table pipe style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md055.md
   *
   * @default true
   */
  'table-pipe-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Table pipe style
         *
         * @default "consistent"
         */
        style?:
          | 'consistent'
          | 'leading_only'
          | 'trailing_only'
          | 'leading_and_trailing'
          | 'no_leading_or_trailing'
          | 'per_table';
      };
  /**
   * MD056/table-column-count : Table column count : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md056.md
   *
   * @default true
   */
  MD056?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD056/table-column-count : Table column count : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md056.md
   *
   * @default true
   */
  'table-column-count'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD058/blanks-around-tables : Tables should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md058.md
   *
   * @default true
   */
  MD058?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD058/blanks-around-tables : Tables should be surrounded by blank lines : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md058.md
   *
   * @default true
   */
  'blanks-around-tables'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      };
  /**
   * MD059/descriptive-link-text : Link text should be descriptive : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md059.md
   *
   * @default true
   */
  MD059?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Prohibited link texts
         *
         * @default ["click here","here","link","more"]
         */
        prohibited_texts?: string[];
      };
  /**
   * MD059/descriptive-link-text : Link text should be descriptive : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md059.md
   *
   * @default true
   */
  'descriptive-link-text'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Prohibited link texts
         *
         * @default ["click here","here","link","more"]
         */
        prohibited_texts?: string[];
      };
  /**
   * MD060/table-column-style : Table column style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md060.md
   *
   * @default true
   */
  MD060?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Table column style
         *
         * @default "any"
         */
        style?: 'any' | 'aligned' | 'compact' | 'tight';
        /**
         * Aligned delimiter columns
         *
         * @default false
         */
        aligned_delimiter?: boolean;
      };
  /**
   * MD060/table-column-style : Table column style : https://github.com/DavidAnson/markdownlint/blob/v0.42.2/doc/md060.md
   *
   * @default true
   */
  'table-column-style'?:
    | boolean
    | 'error'
    | 'warning'
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Table column style
         *
         * @default "any"
         */
        style?: 'any' | 'aligned' | 'compact' | 'tight';
        /**
         * Aligned delimiter columns
         *
         * @default false
         */
        aligned_delimiter?: boolean;
      };
  /**
   * headings : MD001, MD003, MD018, MD019, MD020, MD021, MD022, MD023, MD024, MD025, MD026, MD036, MD041, MD043
   *
   * @default true
   */
  headings?: boolean | 'error' | 'warning';
  /**
   * bullet : MD004, MD005, MD007, MD032
   *
   * @default true
   */
  bullet?: boolean | 'error' | 'warning';
  /**
   * ul : MD004, MD005, MD007, MD030, MD032
   *
   * @default true
   */
  ul?: boolean | 'error' | 'warning';
  /**
   * indentation : MD005, MD007, MD027
   *
   * @default true
   */
  indentation?: boolean | 'error' | 'warning';
  /**
   * whitespace : MD009, MD010, MD012, MD027, MD028, MD030, MD037, MD038, MD039
   *
   * @default true
   */
  whitespace?: boolean | 'error' | 'warning';
  /**
   * hard_tab : MD010
   *
   * @default true
   */
  hard_tab?: boolean | 'error' | 'warning';
  /**
   * links : MD011, MD034, MD039, MD042, MD051, MD052, MD053, MD054, MD059
   *
   * @default true
   */
  links?: boolean | 'error' | 'warning';
  /**
   * blank_lines : MD012, MD022, MD031, MD032, MD047
   *
   * @default true
   */
  blank_lines?: boolean | 'error' | 'warning';
  /**
   * line_length : MD013
   *
   * @default true
   */
  line_length?: boolean | 'error' | 'warning';
  /**
   * code : MD014, MD031, MD038, MD040, MD046, MD048
   *
   * @default true
   */
  code?: boolean | 'error' | 'warning';
  /**
   * atx : MD018, MD019
   *
   * @default true
   */
  atx?: boolean | 'error' | 'warning';
  /**
   * spaces : MD018, MD019, MD020, MD021, MD023
   *
   * @default true
   */
  spaces?: boolean | 'error' | 'warning';
  /**
   * atx_closed : MD020, MD021
   *
   * @default true
   */
  atx_closed?: boolean | 'error' | 'warning';
  /**
   * blockquote : MD027, MD028
   *
   * @default true
   */
  blockquote?: boolean | 'error' | 'warning';
  /**
   * ol : MD029, MD030, MD032
   *
   * @default true
   */
  ol?: boolean | 'error' | 'warning';
  /**
   * html : MD033
   *
   * @default true
   */
  html?: boolean | 'error' | 'warning';
  /**
   * url : MD034
   *
   * @default true
   */
  url?: boolean | 'error' | 'warning';
  /**
   * hr : MD035
   *
   * @default true
   */
  hr?: boolean | 'error' | 'warning';
  /**
   * emphasis : MD036, MD037, MD049, MD050
   *
   * @default true
   */
  emphasis?: boolean | 'error' | 'warning';
  /**
   * language : MD040
   *
   * @default true
   */
  language?: boolean | 'error' | 'warning';
  /**
   * spelling : MD044
   *
   * @default true
   */
  spelling?: boolean | 'error' | 'warning';
  /**
   * accessibility : MD045, MD059
   *
   * @default true
   */
  accessibility?: boolean | 'error' | 'warning';
  /**
   * images : MD045, MD052, MD053, MD054
   *
   * @default true
   */
  images?: boolean | 'error' | 'warning';
  /**
   * table : MD055, MD056, MD058, MD060
   *
   * @default true
   */
  table?: boolean | 'error' | 'warning';
  [k: string]:
    | boolean
    | {
        [k: string]: unknown | undefined;
      }
    | string
    | 'error'
    | 'warning'
    | null
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Heading style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'atx' | 'atx_closed' | 'setext' | 'setext_with_atx' | 'setext_with_atx_closed';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'plus' | 'dash' | 'sublist';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for indent
         *
         * @default 2
         */
        indent?: number;
        /**
         * Whether to indent the first level of the list
         *
         * @default false
         */
        start_indented?: boolean;
        /**
         * Spaces for first level indent (when start_indented is set)
         *
         * @default 2
         */
        start_indent?: number;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for line break
         *
         * @default 2
         */
        br_spaces?: number;
        /**
         * Include code blocks
         *
         * @default false
         */
        code_blocks?: boolean;
        /**
         * Allow spaces for empty lines in list items
         *
         * @default false
         */
        list_item_empty_lines?: boolean;
        /**
         * Include unnecessary breaks
         *
         * @default false
         */
        strict?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Fenced code languages to ignore
         *
         * @default []
         */
        ignore_code_languages?: string[];
        /**
         * Number of spaces for each hard tab
         *
         * @default 1
         */
        spaces_per_tab?: number;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Consecutive blank lines
         *
         * @default 1
         */
        maximum?: number;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Number of characters
         *
         * @default 80
         */
        line_length?: number;
        /**
         * Number of characters for headings
         *
         * @default 80
         */
        heading_line_length?: number;
        /**
         * Number of characters for code blocks
         *
         * @default 80
         */
        code_block_line_length?: number;
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Include tables
         *
         * @default true
         */
        tables?: boolean;
        /**
         * Include headings
         *
         * @default true
         */
        headings?: boolean;
        /**
         * Strict length checking
         *
         * @default false
         */
        strict?: boolean;
        /**
         * Stern length checking
         *
         * @default false
         */
        stern?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include front matter content
         *
         * @default false
         */
        include_front_matter?: boolean;
        /**
         * Blank lines above heading
         *
         * @default 1
         */
        lines_above?: number | number[];
        /**
         * Blank lines below heading
         *
         * @default 1
         */
        lines_below?: number | number[];
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Only check sibling headings
         *
         * @default false
         */
        siblings_only?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      }
    | {
        /**
         * Whether to enable the rule
         */
        enabled?: boolean;
        /**
         * Rule severity
         */
        severity?: 'error' | 'warning';
        /**
         * Punctuation characters
         */
        punctuation?: string;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Include list items
         *
         * @default true
         */
        list_items?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List style
         *
         * @default "one_or_ordered"
         */
        style?: 'one' | 'ordered' | 'one_or_ordered' | 'zero';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Spaces for single-line unordered list items
         *
         * @default 1
         */
        ul_single?: number;
        /**
         * Spaces for single-line ordered list items
         *
         * @default 1
         */
        ol_single?: number;
        /**
         * Spaces for multi-line unordered list items
         *
         * @default 1
         */
        ul_multi?: number;
        /**
         * Spaces for multi-line ordered list items
         *
         * @default 1
         */
        ol_multi?: number;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allowed elements
         *
         * @default []
         */
        allowed_elements?: string[];
        /**
         * Allowed elements in tables
         *
         * @default []
         */
        table_allowed_elements?: string[];
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Horizontal rule style
         *
         * @default "consistent"
         */
        style?: string;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of languages
         *
         * @default []
         */
        allowed_languages?: string[];
        /**
         * Require language only
         *
         * @default false
         */
        language_only?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allow content before first heading
         *
         * @default false
         */
        allow_preamble?: boolean;
        /**
         * RegExp for matching title in front matter
         *
         * @default "^\\s*title\\s*[:=]"
         */
        front_matter_title?: string;
        /**
         * Heading level
         *
         * @default 1
         */
        level?: number;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of headings
         *
         * @default null
         */
        headings?: string[] | null;
        /**
         * Match case of headings
         *
         * @default false
         */
        match_case?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * List of proper names
         *
         * @default []
         */
        names?: string[];
        /**
         * Include code blocks
         *
         * @default true
         */
        code_blocks?: boolean;
        /**
         * Include HTML elements
         *
         * @default true
         */
        html_elements?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Block style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'fenced' | 'indented';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Code fence style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'backtick' | 'tilde';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Emphasis style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'underscore';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Strong style
         *
         * @default "consistent"
         */
        style?: 'consistent' | 'asterisk' | 'underscore';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignore case of fragments
         *
         * @default false
         */
        ignore_case?: boolean;
        /**
         * Pattern for ignoring additional fragments
         *
         * @default ""
         */
        ignored_pattern?: string;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignored link labels
         *
         * @default ["x"]
         */
        ignored_labels?: string[];
        /**
         * Include shortcut syntax
         *
         * @default false
         */
        shortcut_syntax?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Ignored definitions
         *
         * @default ["//"]
         */
        ignored_definitions?: string[];
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Allow autolinks
         *
         * @default true
         */
        autolink?: boolean;
        /**
         * Allow inline links and images
         *
         * @default true
         */
        inline?: boolean;
        /**
         * Allow full reference links and images
         *
         * @default true
         */
        full?: boolean;
        /**
         * Allow collapsed reference links and images
         *
         * @default true
         */
        collapsed?: boolean;
        /**
         * Allow shortcut reference links and images
         *
         * @default true
         */
        shortcut?: boolean;
        /**
         * Allow URLs as inline links
         *
         * @default true
         */
        url_inline?: boolean;
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Table pipe style
         *
         * @default "consistent"
         */
        style?:
          | 'consistent'
          | 'leading_only'
          | 'trailing_only'
          | 'leading_and_trailing'
          | 'no_leading_or_trailing'
          | 'per_table';
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Prohibited link texts
         *
         * @default ["click here","here","link","more"]
         */
        prohibited_texts?: string[];
      }
    | {
        /**
         * Whether to enable the rule
         *
         * @default true
         */
        enabled?: boolean;
        /**
         * Rule severity
         *
         * @default "error"
         */
        severity?: 'error' | 'warning';
        /**
         * Table column style
         *
         * @default "any"
         */
        style?: 'any' | 'aligned' | 'compact' | 'tight';
        /**
         * Aligned delimiter columns
         *
         * @default false
         */
        aligned_delimiter?: boolean;
      }
    | undefined;
}
