/* eslint-disable */

/**
 * A rule ID such as `MD013`, its name such as `line-length`, or `ALL` for every rule.
 */
export type RuleSelector =
  | 'ALL'
  | 'MD001'
  | 'MD003'
  | 'MD004'
  | 'MD005'
  | 'MD007'
  | 'MD009'
  | 'MD010'
  | 'MD011'
  | 'MD012'
  | 'MD013'
  | 'MD014'
  | 'MD018'
  | 'MD019'
  | 'MD020'
  | 'MD021'
  | 'MD022'
  | 'MD023'
  | 'MD024'
  | 'MD025'
  | 'MD026'
  | 'MD027'
  | 'MD028'
  | 'MD029'
  | 'MD030'
  | 'MD031'
  | 'MD032'
  | 'MD033'
  | 'MD034'
  | 'MD035'
  | 'MD036'
  | 'MD037'
  | 'MD038'
  | 'MD039'
  | 'MD040'
  | 'MD041'
  | 'MD042'
  | 'MD043'
  | 'MD044'
  | 'MD045'
  | 'MD046'
  | 'MD047'
  | 'MD048'
  | 'MD049'
  | 'MD050'
  | 'MD051'
  | 'MD052'
  | 'MD053'
  | 'MD054'
  | 'MD055'
  | 'MD056'
  | 'MD057'
  | 'MD058'
  | 'MD059'
  | 'MD060'
  | 'MD061'
  | 'MD062'
  | 'MD063'
  | 'MD064'
  | 'MD065'
  | 'MD066'
  | 'MD067'
  | 'MD068'
  | 'MD069'
  | 'MD070'
  | 'MD071'
  | 'MD072'
  | 'MD073'
  | 'MD074'
  | 'MD075'
  | 'MD076'
  | 'MD077'
  | 'MD078'
  | 'MD079'
  | 'MD080'
  | 'MD081'
  | 'MD082'
  | 'MD083'
  | 'MD084'
  | 'MD085'
  | 'MD086'
  | 'MD087'
  | 'MD088'
  | 'MD089'
  | 'MD090'
  | 'MD091'
  | 'MD092'
  | 'MD093'
  | 'MD094'
  | 'MD095'
  | 'MD096'
  | 'MD097'
  | 'MD098'
  | 'MD099'
  | 'MD100'
  | 'MD101'
  | 'MD102'
  | 'blank-line-after-frontmatter'
  | 'blanket-disable'
  | 'blanks-around-fences'
  | 'blanks-around-headings'
  | 'blanks-around-horizontal-rules'
  | 'blanks-around-lists'
  | 'blanks-around-tables'
  | 'chunk-label-spaces'
  | 'cjk-spacing'
  | 'closing-fence-indent'
  | 'code-block-style'
  | 'code-fence-style'
  | 'commands-show-output'
  | 'descriptive-link-text'
  | 'emphasis-style'
  | 'empty-footnote-definition'
  | 'existing-relative-links'
  | 'fenced-code-language'
  | 'first-line-h1'
  | 'first-line-heading'
  | 'footnote-definition-order'
  | 'footnote-validation'
  | 'forbidden-terms'
  | 'frontmatter-key-sort'
  | 'heading-anchor-collision'
  | 'heading-capitalization'
  | 'heading-increment'
  | 'heading-start-left'
  | 'heading-style'
  | 'hr-style'
  | 'invalid-encoding'
  | 'invisible-characters'
  | 'line-length'
  | 'link-boundaries'
  | 'link-confusables'
  | 'link-destination-whitespace'
  | 'link-fragments'
  | 'link-image-reference-definitions'
  | 'link-image-style'
  | 'list-continuation-indent'
  | 'list-indent'
  | 'list-item-spacing'
  | 'list-marker-space'
  | 'literal-unicode'
  | 'merge-conflict'
  | 'missing-chunk-labels'
  | 'mkdocs-nav'
  | 'mojibake'
  | 'nested-code-fence'
  | 'no-alt-text'
  | 'no-bare-urls'
  | 'no-blanks-blockquote'
  | 'no-duplicate-heading'
  | 'no-duplicate-list-markers'
  | 'no-emphasis-as-heading'
  | 'no-empty-links'
  | 'no-empty-sections'
  | 'no-excessive-emphasis'
  | 'no-formatting-in-headings'
  | 'no-formatting-in-table-headers'
  | 'no-hard-tabs'
  | 'no-hr-before-heading'
  | 'no-inline-html'
  | 'no-markdown-in-html'
  | 'no-missing-space-atx'
  | 'no-missing-space-closed-atx'
  | 'no-multiple-blanks'
  | 'no-multiple-consecutive-spaces'
  | 'no-multiple-space-atx'
  | 'no-multiple-space-blockquote'
  | 'no-multiple-space-closed-atx'
  | 'no-reversed-links'
  | 'no-space-in-code'
  | 'no-space-in-emphasis'
  | 'no-space-in-link-destination'
  | 'no-space-in-links'
  | 'no-trailing-punctuation'
  | 'no-trailing-spaces'
  | 'no-unclosed-comments'
  | 'ol-prefix'
  | 'orphaned-table-rows'
  | 'paragraph-continuation-indent'
  | 'proper-names'
  | 'quotes-dashes'
  | 'reference-links-images'
  | 'required-headings'
  | 'single-h1'
  | 'single-title'
  | 'single-trailing-newline'
  | 'strong-style'
  | 'table-cell-alignment'
  | 'table-column-count'
  | 'table-column-style'
  | 'table-format'
  | 'table-pipe-style'
  | 'table-sort'
  | 'toc-validation'
  | 'ul-indent'
  | 'ul-style'
  | 'unnecessary-escape'
  | 'unused-disable-comment'
  | (string & {});
/**
 * A line length value that can be 0 (meaning no limit) or a positive value (≥1)
 *
 * Many configuration values for line length need to support both:
 * - 0: Special value meaning "no line length limit"
 * - ≥1: Actual line length limit
 *
 * This type enforces those constraints at deserialization time.
 */
export type LineLength = number | null;
/**
 * Markdown flavor/dialect. Accepts: standard, gfm, mkdocs, mdx, pandoc, quarto, obsidian, kramdown, azure_devops, myst, hugo, mdg, gh-aw (preview). Aliases: commonmark/github map to standard, qmd/rmd/rmarkdown map to quarto, jekyll maps to kramdown, azure-devops/azure/ado map to azure_devops, mystmd maps to myst, goldmark maps to hugo, markdown_with_gherkin maps to mdg. Names match in any case. One of `standard`, `gfm`, `github`, `commonmark`, `mkdocs`, `mdx`, `pandoc`, `quarto`, `qmd`, `rmd`, `rmarkdown`, `obsidian`, `kramdown`, `jekyll`, `azure_devops`, `azure-devops`, `azure`, `ado`, `myst`, `mystmd`, `hugo`, `goldmark`, `mdg`, `markdown_with_gherkin`, `gh-aw`.
 */
export type MarkdownFlavor =
  | 'standard'
  | 'gfm'
  | 'github'
  | 'commonmark'
  | 'mkdocs'
  | 'mdx'
  | 'pandoc'
  | 'quarto'
  | 'qmd'
  | 'rmd'
  | 'rmarkdown'
  | 'obsidian'
  | 'kramdown'
  | 'jekyll'
  | 'azure_devops'
  | 'azure-devops'
  | 'azure'
  | 'ado'
  | 'myst'
  | 'mystmd'
  | 'hugo'
  | 'goldmark'
  | 'mdg'
  | 'markdown_with_gherkin'
  | 'gh-aw'
  | (string & {});
export type DollarMath = 'any-pair-of-dollar-signs' | 'pandoc' | 'arithmatex';
/**
 * Language normalization strategy.
 */
export type NormalizeLanguage =
  /**
   * Resolve language aliases using GitHub Linguist data (e.g., "py" -> "python")
   */
  | 'linguist'
  /**
   * Use the language tag exactly as written in the code block
   */
  | 'exact';
/**
 * Error handling strategy for tool execution failures.
 */
export type OnError =
  /**
   * Fail the lint/format operation (propagate error)
   */
  | 'fail'
  /**
   * Continue with the next tool without a warning
   */
  | 'skip'
  /**
   * Log a warning but continue processing
   */
  | 'warn';
/**
 * Behavior when a configured coverage or availability condition is unmet.
 */
export type OnMissing =
  /**
   * Silently skip and continue processing
   */
  | 'ignore'
  /**
   * Emit one configuration warning per condition, then continue.
   * `--deny-config-warnings` makes the warning fatal.
   */
  | 'warn'
  /**
   * Report an error and continue; invocation conditions use exit code 2.
   */
  | 'fail'
  /**
   * Stop immediately on the first occurrence, exit non-zero
   */
  | 'fail-fast';
/**
 * Preference for resolving an external executable. Explicit paths bypass this.
 */
export type BinaryPreference =
  /**
   * Prefer the project's virtual environment or node_modules, then PATH.
   */
  | 'project'
  /**
   * Prefer PATH, then project-local installations.
   */
  | 'system'
  /**
   * Require a project-local installation.
   */
  | 'only-project'
  /**
   * Preserve PATH-only lookup.
   */
  | 'only-system';
/**
 * Supported authoritative sources for external tool versions.
 */
export type ToolVersionDefinition =
  /**
   * Select the nearest metadata file, preferring resolved versions and hook pins.
   */
  | 'auto'
  /**
   * Exact resolved Python package versions in the nearest project lockfile.
   */
  | 'uv.lock'
  /**
   * Declared Python dependency and tool version constraints.
   */
  | 'pyproject.toml'
  /**
   * Version-like revisions of supported official pre-commit hook repositories.
   */
  | '.pre-commit-config.yaml'
  /**
   * Version-like revisions in the alternate pre-commit YAML filename.
   */
  | '.pre-commit-config.yml'
  /**
   * Version-like revisions of supported official prek hook repositories.
   */
  | 'prek.toml';
/**
 * How a language's `format` list is applied to a code block.
 */
export type FormatMode =
  /**
   * Try the formatters in order; the first one that succeeds supplies the
   * block, even when it changes nothing
   */
  | 'fallback'
  /**
   * Run every formatter in order, each on the output of the last one that
   * succeeded, and replace the block with the final result
   */
  | 'pipeline';
/**
 * Severity of the findings a rule reports, in any case. One of `error`, `warning`, `info`.
 */
export type Severity = 'error' | 'warning' | 'info' | (string & {});

/**
 * rumdl configuration for linting Markdown files. Rules can be configured individually using [MD###] sections with rule-specific options.
 */
export interface Config {
  /**
   * Path to a base config file to inherit settings from.
   * Supports relative paths, absolute paths, `~/` for the home directory, and
   * `$VAR` / `${VAR}` environment-variable expansion (a literal `$` is written `$$`).
   * Example: `extends = "../base.rumdl.toml"` or `extends = "$GEM_PATH/base.rumdl.toml"`
   */
  extends?: string | null;
  /**
   * Global configuration options
   */
  global?: GlobalConfig;
  /**
   * Per-file rule ignores: maps file patterns to lists of rules to ignore.
   * The keyword "ALL" ignores every rule.
   * Patterns are relative to the project root; a leading `~/` expands to the
   * home directory and absolute paths are matched as written.
   *
   * ```toml
   * [per-file-ignores]
   * "README.md" = ["MD033"]
   * "docs/** /*.md" = ["MD013"]
   * ```
   *
   * @default {}
   */
  'per-file-ignores'?: {
    [k: string]: RuleSelector[] | undefined;
  };
  /**
   * Per-file flavor overrides: maps file patterns to Markdown flavors.
   * Patterns are relative to the project root; a leading `~/` expands to the
   * home directory and absolute paths are matched as written.
   * The first matching pattern wins.
   *
   * ```toml
   * [per-file-flavor]
   * "docs/** /*.md" = "mkdocs"
   * "** /*.mdx" = "mdx"
   * ```
   *
   * @default {}
   */
  'per-file-flavor'?: {
    [k: string]: MarkdownFlavor | undefined;
  };
  /**
   * Code block tools configuration for per-language linting and formatting
   * using external tools like ruff, prettier, shellcheck, etc.
   */
  'code-block-tools'?: CodeBlockToolsConfig;
  /**
   * Rules to enable exclusively. Omit this setting to use the default rules.
   * An explicitly empty list selects an empty base rule set.
   */
  enable?: RuleSelector[];
  /**
   * Disabled rules
   *
   * @default []
   */
  disable?: RuleSelector[];
  /**
   * Files to include. Glob patterns, relative to the project root; a
   * leading `~/` expands to the home directory and absolute paths are
   * matched as written.
   *
   * @default []
   */
  include?: string[];
  /**
   * Files to exclude. Glob patterns, relative to the project root; a
   * leading `~/` expands to the home directory and absolute paths are
   * matched as written.
   *
   * @default []
   */
  exclude?: string[];
  /**
   * Additional rules to enable on top of the base set (additive).
   * The keyword "ALL" enables every rule, opt-in rules included.
   *
   * @default []
   */
  'extend-enable'?: RuleSelector[];
  /**
   * Additional rules to enable on top of the base set (additive).
   * The keyword "ALL" enables every rule, opt-in rules included.
   *
   * @default []
   */
  extend_enable?: RuleSelector[];
  /**
   * How `$...$` inline math is recognized where a rule must keep a math span unbroken
   * (for example MD013 reflow): `any-pair-of-dollar-signs`, `pandoc` or `arithmatex`.
   * When unset, every flavor uses `any-pair-of-dollar-signs`, the long-standing behavior.
   */
  'dollar-math'?: DollarMath | null;
  /**
   * How `$...$` inline math is recognized where a rule must keep a math span unbroken
   * (for example MD013 reflow): `any-pair-of-dollar-signs`, `pandoc` or `arithmatex`.
   * When unset, every flavor uses `any-pair-of-dollar-signs`, the long-standing behavior.
   */
  dollar_math?: DollarMath | null;
  /**
   * Additional rules to disable on top of the base set (additive).
   * The keyword "ALL" disables every rule.
   *
   * @default []
   */
  'extend-disable'?: RuleSelector[];
  /**
   * Additional rules to disable on top of the base set (additive).
   * The keyword "ALL" disables every rule.
   *
   * @default []
   */
  extend_disable?: RuleSelector[];
  /**
   * Respect .gitignore, .ignore and git exclude files when scanning
   * directories. .markdownlintignore applies regardless, and explicitly
   * named files bypass both.
   *
   * @default true
   */
  'respect-gitignore'?: boolean;
  /**
   * Respect .gitignore, .ignore and git exclude files when scanning
   * directories. .markdownlintignore applies regardless, and explicitly
   * named files bypass both.
   *
   * @default true
   */
  respect_gitignore?: boolean;
  /**
   * \[DEPRECATED\] Whether to enforce exclude patterns for explicitly passed paths.
   * This option is deprecated as of v0.0.156 and has no effect.
   * Exclude patterns are now always respected, even for explicitly provided files.
   * This prevents duplication between rumdl config and tool configs like pre-commit.
   * @deprecated
   * @default false
   */
  'force-exclude'?: boolean;
  /**
   * \[DEPRECATED\] Whether to enforce exclude patterns for explicitly passed paths.
   * This option is deprecated as of v0.0.156 and has no effect.
   * Exclude patterns are now always respected, even for explicitly provided files.
   * This prevents duplication between rumdl config and tool configs like pre-commit.
   * @deprecated
   * @default false
   */
  force_exclude?: boolean;
  'line-length'?: LineLength | MD013;
  line_length?: LineLength | MD013;
  /**
   * Output format for linting results, in any case. One of `text`, `full`, `concise`, `grouped`, `json`, `json-lines`, `jsonlines`, `github`, `gitlab`, `pylint`, `azure`, `sarif`, `junit`.
   *
   * @default "text"
   */
  'output-format'?:
    | 'text'
    | 'full'
    | 'concise'
    | 'grouped'
    | 'json'
    | 'json-lines'
    | 'jsonlines'
    | 'github'
    | 'gitlab'
    | 'pylint'
    | 'azure'
    | 'sarif'
    | 'junit'
    | (string & {});
  /**
   * Output format for linting results, in any case. One of `text`, `full`, `concise`, `grouped`, `json`, `json-lines`, `jsonlines`, `github`, `gitlab`, `pylint`, `azure`, `sarif`, `junit`.
   *
   * @default "text"
   */
  output_format?:
    | 'text'
    | 'full'
    | 'concise'
    | 'grouped'
    | 'json'
    | 'json-lines'
    | 'jsonlines'
    | 'github'
    | 'gitlab'
    | 'pylint'
    | 'azure'
    | 'sarif'
    | 'junit'
    | (string & {});
  /**
   * Directory to store cache files (default: .rumdl_cache).
   * A leading `~/` expands to the home directory; a relative path resolves
   * against the project root. A project's configuration can only name a
   * directory inside the project; user configuration can name any.
   * Can also be set via --cache-dir CLI flag or RUMDL_CACHE_DIR environment variable
   */
  'cache-dir'?: string | null;
  /**
   * Directory to store cache files (default: .rumdl_cache).
   * A leading `~/` expands to the home directory; a relative path resolves
   * against the project root. A project's configuration can only name a
   * directory inside the project; user configuration can name any.
   * Can also be set via --cache-dir CLI flag or RUMDL_CACHE_DIR environment variable
   */
  cache_dir?: string | null;
  /**
   * Whether caching is enabled (default: true)
   * Can also be disabled via --no-cache CLI flag
   *
   * @default true
   */
  cache?: boolean;
  /**
   * Rules allowed to apply automatic fixes. An empty list allows all otherwise eligible fixes.
   * A nonempty list limits fixes to the listed rules. Other enabled rules still report violations.
   *
   * @default []
   */
  fixable?: RuleSelector[];
  /**
   * Rules whose fixes are blocked even when listed in fixable. An empty list blocks no fixes.
   * These rules still report violations when enabled.
   *
   * @default []
   */
  unfixable?: RuleSelector[];
  /**
   * Markdown flavor/dialect to use (mkdocs, gfm, commonmark, etc.)
   * When set, adjusts parsing and validation rules for that specific Markdown variant
   *
   * @default "standard"
   */
  flavor?: MarkdownFlavor;
  /**
   * Whether to read settings from `.editorconfig` files (default: false).
   * When enabled, the `.editorconfig` properties that map onto rumdl
   * settings fill in anything no rumdl config sets, resolved per file so
   * section globs and nested `.editorconfig` files apply as written.
   *
   * @default false
   */
  editorconfig?: boolean;
  MD001?: MD001;
  MD003?: MD003;
  MD004?: MD004;
  MD005?: MD005;
  MD007?: MD007;
  MD009?: MD009;
  MD010?: MD010;
  MD011?: MD011;
  MD012?: MD012;
  MD013?: MD013;
  MD014?: MD014;
  MD018?: MD018;
  MD019?: MD019;
  MD020?: MD020;
  MD021?: MD021;
  MD022?: MD022;
  MD023?: MD023;
  MD024?: MD024;
  MD025?: MD025;
  MD026?: MD026;
  MD027?: MD027;
  MD028?: MD028;
  MD029?: MD029;
  MD030?: MD030;
  MD031?: MD031;
  MD032?: MD032;
  MD033?: MD033;
  MD034?: MD034;
  MD035?: MD035;
  MD036?: MD036;
  MD037?: MD037;
  MD038?: MD038;
  MD039?: MD039;
  MD040?: MD040;
  MD041?: MD041;
  MD042?: MD042;
  MD043?: MD043;
  MD044?: MD044;
  MD045?: MD045;
  MD046?: MD046;
  MD047?: MD047;
  MD048?: MD048;
  MD049?: MD049;
  MD050?: MD050;
  MD051?: MD051;
  MD052?: MD052;
  MD053?: MD053;
  MD054?: MD054;
  MD055?: MD055;
  MD056?: MD056;
  MD057?: MD057;
  MD058?: MD058;
  MD059?: MD059;
  MD060?: MD060;
  MD061?: MD061;
  MD062?: MD062;
  MD063?: MD063;
  MD064?: MD064;
  MD065?: MD065;
  MD066?: MD066;
  MD067?: MD067;
  MD068?: MD068;
  MD069?: MD069;
  MD070?: MD070;
  MD071?: MD071;
  MD072?: MD072;
  MD073?: MD073;
  MD074?: MD074;
  MD075?: MD075;
  MD076?: MD076;
  MD077?: MD077;
  MD078?: MD078;
  MD079?: MD079;
  MD080?: MD080;
  MD081?: MD081;
  MD082?: MD082;
  MD083?: MD083;
  MD084?: MD084;
  MD085?: MD085;
  MD086?: MD086;
  MD087?: MD087;
  MD088?: MD088;
  MD089?: MD089;
  MD090?: MD090;
  MD091?: MD091;
  MD092?: MD092;
  MD093?: MD093;
  MD094?: MD094;
  MD095?: MD095;
  MD096?: MD096;
  MD097?: MD097;
  MD098?: MD098;
  MD099?: MD099;
  MD100?: MD100;
  MD101?: MD101;
  MD102?: MD102;
  'blank-line-after-frontmatter'?: MD071;
  'blanket-disable'?: MD098;
  'blanks-around-fences'?: MD031;
  'blanks-around-headings'?: MD022;
  'blanks-around-horizontal-rules'?: MD065;
  'blanks-around-lists'?: MD032;
  'blanks-around-tables'?: MD058;
  'chunk-label-spaces'?: MD079;
  'cjk-spacing'?: MD089;
  'closing-fence-indent'?: MD101;
  'code-block-style'?: MD046;
  'code-fence-style'?: MD048;
  'commands-show-output'?: MD014;
  'descriptive-link-text'?: MD059;
  'emphasis-style'?: MD049;
  'empty-footnote-definition'?: MD068;
  'existing-relative-links'?: MD057;
  'fenced-code-language'?: MD040;
  'first-line-h1'?: MD041;
  'first-line-heading'?: MD041;
  'footnote-definition-order'?: MD067;
  'footnote-validation'?: MD066;
  'forbidden-terms'?: MD061;
  'frontmatter-key-sort'?: MD072;
  'heading-anchor-collision'?: MD080;
  'heading-capitalization'?: MD063;
  'heading-increment'?: MD001;
  'heading-start-left'?: MD023;
  'heading-style'?: MD003;
  'hr-style'?: MD035;
  'invalid-encoding'?: MD094;
  'invisible-characters'?: MD084;
  'link-boundaries'?: MD102;
  'link-confusables'?: MD095;
  'link-destination-whitespace'?: MD062;
  'link-fragments'?: MD051;
  'link-image-reference-definitions'?: MD053;
  'link-image-style'?: MD054;
  'list-continuation-indent'?: MD077;
  'list-indent'?: MD005;
  'list-item-spacing'?: MD076;
  'list-marker-space'?: MD030;
  'literal-unicode'?: MD099;
  'merge-conflict'?: MD092;
  'missing-chunk-labels'?: MD078;
  'mkdocs-nav'?: MD074;
  mojibake?: MD083;
  'nested-code-fence'?: MD070;
  'no-alt-text'?: MD045;
  'no-bare-urls'?: MD034;
  'no-blanks-blockquote'?: MD028;
  'no-duplicate-heading'?: MD024;
  'no-duplicate-list-markers'?: MD069;
  'no-emphasis-as-heading'?: MD036;
  'no-empty-links'?: MD042;
  'no-empty-sections'?: MD082;
  'no-excessive-emphasis'?: MD081;
  'no-formatting-in-headings'?: MD093;
  'no-formatting-in-table-headers'?: MD097;
  'no-hard-tabs'?: MD010;
  'no-hr-before-heading'?: MD090;
  'no-inline-html'?: MD033;
  'no-markdown-in-html'?: MD091;
  'no-missing-space-atx'?: MD018;
  'no-missing-space-closed-atx'?: MD020;
  'no-multiple-blanks'?: MD012;
  'no-multiple-consecutive-spaces'?: MD064;
  'no-multiple-space-atx'?: MD019;
  'no-multiple-space-blockquote'?: MD027;
  'no-multiple-space-closed-atx'?: MD021;
  'no-reversed-links'?: MD011;
  'no-space-in-code'?: MD038;
  'no-space-in-emphasis'?: MD037;
  'no-space-in-link-destination'?: MD062;
  'no-space-in-links'?: MD039;
  'no-trailing-punctuation'?: MD026;
  'no-trailing-spaces'?: MD009;
  'no-unclosed-comments'?: MD086;
  'ol-prefix'?: MD029;
  'orphaned-table-rows'?: MD075;
  'paragraph-continuation-indent'?: MD085;
  'proper-names'?: MD044;
  'quotes-dashes'?: MD088;
  'reference-links-images'?: MD052;
  'required-headings'?: MD043;
  'single-h1'?: MD025;
  'single-title'?: MD025;
  'single-trailing-newline'?: MD047;
  'strong-style'?: MD050;
  'table-cell-alignment'?: MD060;
  'table-column-count'?: MD056;
  'table-column-style'?: MD060;
  'table-format'?: MD060;
  'table-pipe-style'?: MD055;
  'table-sort'?: MD096;
  'toc-validation'?: MD073;
  'ul-indent'?: MD007;
  'ul-style'?: MD004;
  'unnecessary-escape'?: MD100;
  'unused-disable-comment'?: MD087;
  /**
   * Rule sections under a `[rules]` heading: `[rules.MD013]` is the same as `[MD013]`.
   */
  rules?: {
    MD001?: MD001;
    MD003?: MD003;
    MD004?: MD004;
    MD005?: MD005;
    MD007?: MD007;
    MD009?: MD009;
    MD010?: MD010;
    MD011?: MD011;
    MD012?: MD012;
    MD013?: MD013;
    MD014?: MD014;
    MD018?: MD018;
    MD019?: MD019;
    MD020?: MD020;
    MD021?: MD021;
    MD022?: MD022;
    MD023?: MD023;
    MD024?: MD024;
    MD025?: MD025;
    MD026?: MD026;
    MD027?: MD027;
    MD028?: MD028;
    MD029?: MD029;
    MD030?: MD030;
    MD031?: MD031;
    MD032?: MD032;
    MD033?: MD033;
    MD034?: MD034;
    MD035?: MD035;
    MD036?: MD036;
    MD037?: MD037;
    MD038?: MD038;
    MD039?: MD039;
    MD040?: MD040;
    MD041?: MD041;
    MD042?: MD042;
    MD043?: MD043;
    MD044?: MD044;
    MD045?: MD045;
    MD046?: MD046;
    MD047?: MD047;
    MD048?: MD048;
    MD049?: MD049;
    MD050?: MD050;
    MD051?: MD051;
    MD052?: MD052;
    MD053?: MD053;
    MD054?: MD054;
    MD055?: MD055;
    MD056?: MD056;
    MD057?: MD057;
    MD058?: MD058;
    MD059?: MD059;
    MD060?: MD060;
    MD061?: MD061;
    MD062?: MD062;
    MD063?: MD063;
    MD064?: MD064;
    MD065?: MD065;
    MD066?: MD066;
    MD067?: MD067;
    MD068?: MD068;
    MD069?: MD069;
    MD070?: MD070;
    MD071?: MD071;
    MD072?: MD072;
    MD073?: MD073;
    MD074?: MD074;
    MD075?: MD075;
    MD076?: MD076;
    MD077?: MD077;
    MD078?: MD078;
    MD079?: MD079;
    MD080?: MD080;
    MD081?: MD081;
    MD082?: MD082;
    MD083?: MD083;
    MD084?: MD084;
    MD085?: MD085;
    MD086?: MD086;
    MD087?: MD087;
    MD088?: MD088;
    MD089?: MD089;
    MD090?: MD090;
    MD091?: MD091;
    MD092?: MD092;
    MD093?: MD093;
    MD094?: MD094;
    MD095?: MD095;
    MD096?: MD096;
    MD097?: MD097;
    MD098?: MD098;
    MD099?: MD099;
    MD100?: MD100;
    MD101?: MD101;
    MD102?: MD102;
    'blank-line-after-frontmatter'?: MD071;
    'blanket-disable'?: MD098;
    'blanks-around-fences'?: MD031;
    'blanks-around-headings'?: MD022;
    'blanks-around-horizontal-rules'?: MD065;
    'blanks-around-lists'?: MD032;
    'blanks-around-tables'?: MD058;
    'chunk-label-spaces'?: MD079;
    'cjk-spacing'?: MD089;
    'closing-fence-indent'?: MD101;
    'code-block-style'?: MD046;
    'code-fence-style'?: MD048;
    'commands-show-output'?: MD014;
    'descriptive-link-text'?: MD059;
    'emphasis-style'?: MD049;
    'empty-footnote-definition'?: MD068;
    'existing-relative-links'?: MD057;
    'fenced-code-language'?: MD040;
    'first-line-h1'?: MD041;
    'first-line-heading'?: MD041;
    'footnote-definition-order'?: MD067;
    'footnote-validation'?: MD066;
    'forbidden-terms'?: MD061;
    'frontmatter-key-sort'?: MD072;
    'heading-anchor-collision'?: MD080;
    'heading-capitalization'?: MD063;
    'heading-increment'?: MD001;
    'heading-start-left'?: MD023;
    'heading-style'?: MD003;
    'hr-style'?: MD035;
    'invalid-encoding'?: MD094;
    'invisible-characters'?: MD084;
    'line-length'?: MD013;
    'link-boundaries'?: MD102;
    'link-confusables'?: MD095;
    'link-destination-whitespace'?: MD062;
    'link-fragments'?: MD051;
    'link-image-reference-definitions'?: MD053;
    'link-image-style'?: MD054;
    'list-continuation-indent'?: MD077;
    'list-indent'?: MD005;
    'list-item-spacing'?: MD076;
    'list-marker-space'?: MD030;
    'literal-unicode'?: MD099;
    'merge-conflict'?: MD092;
    'missing-chunk-labels'?: MD078;
    'mkdocs-nav'?: MD074;
    mojibake?: MD083;
    'nested-code-fence'?: MD070;
    'no-alt-text'?: MD045;
    'no-bare-urls'?: MD034;
    'no-blanks-blockquote'?: MD028;
    'no-duplicate-heading'?: MD024;
    'no-duplicate-list-markers'?: MD069;
    'no-emphasis-as-heading'?: MD036;
    'no-empty-links'?: MD042;
    'no-empty-sections'?: MD082;
    'no-excessive-emphasis'?: MD081;
    'no-formatting-in-headings'?: MD093;
    'no-formatting-in-table-headers'?: MD097;
    'no-hard-tabs'?: MD010;
    'no-hr-before-heading'?: MD090;
    'no-inline-html'?: MD033;
    'no-markdown-in-html'?: MD091;
    'no-missing-space-atx'?: MD018;
    'no-missing-space-closed-atx'?: MD020;
    'no-multiple-blanks'?: MD012;
    'no-multiple-consecutive-spaces'?: MD064;
    'no-multiple-space-atx'?: MD019;
    'no-multiple-space-blockquote'?: MD027;
    'no-multiple-space-closed-atx'?: MD021;
    'no-reversed-links'?: MD011;
    'no-space-in-code'?: MD038;
    'no-space-in-emphasis'?: MD037;
    'no-space-in-link-destination'?: MD062;
    'no-space-in-links'?: MD039;
    'no-trailing-punctuation'?: MD026;
    'no-trailing-spaces'?: MD009;
    'no-unclosed-comments'?: MD086;
    'ol-prefix'?: MD029;
    'orphaned-table-rows'?: MD075;
    'paragraph-continuation-indent'?: MD085;
    'proper-names'?: MD044;
    'quotes-dashes'?: MD088;
    'reference-links-images'?: MD052;
    'required-headings'?: MD043;
    'single-h1'?: MD025;
    'single-title'?: MD025;
    'single-trailing-newline'?: MD047;
    'strong-style'?: MD050;
    'table-cell-alignment'?: MD060;
    'table-column-count'?: MD056;
    'table-column-style'?: MD060;
    'table-format'?: MD060;
    'table-pipe-style'?: MD055;
    'table-sort'?: MD096;
    'toc-validation'?: MD073;
    'ul-indent'?: MD007;
    'ul-style'?: MD004;
    'unnecessary-escape'?: MD100;
    'unused-disable-comment'?: MD087;
    [k: string]:
      | RuleConfig
      | MD001
      | MD003
      | MD004
      | MD005
      | MD007
      | MD009
      | MD010
      | MD011
      | MD012
      | MD013
      | MD014
      | MD018
      | MD019
      | MD020
      | MD021
      | MD022
      | MD023
      | MD024
      | MD025
      | MD026
      | MD027
      | MD028
      | MD029
      | MD030
      | MD031
      | MD032
      | MD033
      | MD034
      | MD035
      | MD036
      | MD037
      | MD038
      | MD039
      | MD040
      | MD041
      | MD042
      | MD043
      | MD044
      | MD045
      | MD046
      | MD047
      | MD048
      | MD049
      | MD050
      | MD051
      | MD052
      | MD053
      | MD054
      | MD055
      | MD056
      | MD057
      | MD058
      | MD059
      | MD060
      | MD061
      | MD062
      | MD063
      | MD064
      | MD065
      | MD066
      | MD067
      | MD068
      | MD069
      | MD070
      | MD071
      | MD072
      | MD073
      | MD074
      | MD075
      | MD076
      | MD077
      | MD078
      | MD079
      | MD080
      | MD081
      | MD082
      | MD083
      | MD084
      | MD085
      | MD086
      | MD087
      | MD088
      | MD089
      | MD090
      | MD091
      | MD092
      | MD093
      | MD094
      | MD095
      | MD096
      | MD097
      | MD098
      | MD099
      | MD100
      | MD101
      | MD102
      | undefined;
  };
  [k: string]:
    | RuleConfig
    | string
    | null
    | GlobalConfig
    | {
        [k: string]: RuleSelector[] | undefined;
      }
    | {
        [k: string]: MarkdownFlavor | undefined;
      }
    | CodeBlockToolsConfig
    | RuleSelector[]
    | string[]
    | DollarMath
    | boolean
    | LineLength
    | MD013
    | (
        | 'text'
        | 'full'
        | 'concise'
        | 'grouped'
        | 'json'
        | 'json-lines'
        | 'jsonlines'
        | 'github'
        | 'gitlab'
        | 'pylint'
        | 'azure'
        | 'sarif'
        | 'junit'
        | (string & {})
      )
    | MarkdownFlavor
    | MD001
    | MD003
    | MD004
    | MD005
    | MD007
    | MD009
    | MD010
    | MD011
    | MD012
    | MD014
    | MD018
    | MD019
    | MD020
    | MD021
    | MD022
    | MD023
    | MD024
    | MD025
    | MD026
    | MD027
    | MD028
    | MD029
    | MD030
    | MD031
    | MD032
    | MD033
    | MD034
    | MD035
    | MD036
    | MD037
    | MD038
    | MD039
    | MD040
    | MD041
    | MD042
    | MD043
    | MD044
    | MD045
    | MD046
    | MD047
    | MD048
    | MD049
    | MD050
    | MD051
    | MD052
    | MD053
    | MD054
    | MD055
    | MD056
    | MD057
    | MD058
    | MD059
    | MD060
    | MD061
    | MD062
    | MD063
    | MD064
    | MD065
    | MD066
    | MD067
    | MD068
    | MD069
    | MD070
    | MD071
    | MD072
    | MD073
    | MD074
    | MD075
    | MD076
    | MD077
    | MD078
    | MD079
    | MD080
    | MD081
    | MD082
    | MD083
    | MD084
    | MD085
    | MD086
    | MD087
    | MD088
    | MD089
    | MD090
    | MD091
    | MD092
    | MD093
    | MD094
    | MD095
    | MD096
    | MD097
    | MD098
    | MD099
    | MD100
    | MD101
    | MD102
    | {
        MD001?: MD001;
        MD003?: MD003;
        MD004?: MD004;
        MD005?: MD005;
        MD007?: MD007;
        MD009?: MD009;
        MD010?: MD010;
        MD011?: MD011;
        MD012?: MD012;
        MD013?: MD013;
        MD014?: MD014;
        MD018?: MD018;
        MD019?: MD019;
        MD020?: MD020;
        MD021?: MD021;
        MD022?: MD022;
        MD023?: MD023;
        MD024?: MD024;
        MD025?: MD025;
        MD026?: MD026;
        MD027?: MD027;
        MD028?: MD028;
        MD029?: MD029;
        MD030?: MD030;
        MD031?: MD031;
        MD032?: MD032;
        MD033?: MD033;
        MD034?: MD034;
        MD035?: MD035;
        MD036?: MD036;
        MD037?: MD037;
        MD038?: MD038;
        MD039?: MD039;
        MD040?: MD040;
        MD041?: MD041;
        MD042?: MD042;
        MD043?: MD043;
        MD044?: MD044;
        MD045?: MD045;
        MD046?: MD046;
        MD047?: MD047;
        MD048?: MD048;
        MD049?: MD049;
        MD050?: MD050;
        MD051?: MD051;
        MD052?: MD052;
        MD053?: MD053;
        MD054?: MD054;
        MD055?: MD055;
        MD056?: MD056;
        MD057?: MD057;
        MD058?: MD058;
        MD059?: MD059;
        MD060?: MD060;
        MD061?: MD061;
        MD062?: MD062;
        MD063?: MD063;
        MD064?: MD064;
        MD065?: MD065;
        MD066?: MD066;
        MD067?: MD067;
        MD068?: MD068;
        MD069?: MD069;
        MD070?: MD070;
        MD071?: MD071;
        MD072?: MD072;
        MD073?: MD073;
        MD074?: MD074;
        MD075?: MD075;
        MD076?: MD076;
        MD077?: MD077;
        MD078?: MD078;
        MD079?: MD079;
        MD080?: MD080;
        MD081?: MD081;
        MD082?: MD082;
        MD083?: MD083;
        MD084?: MD084;
        MD085?: MD085;
        MD086?: MD086;
        MD087?: MD087;
        MD088?: MD088;
        MD089?: MD089;
        MD090?: MD090;
        MD091?: MD091;
        MD092?: MD092;
        MD093?: MD093;
        MD094?: MD094;
        MD095?: MD095;
        MD096?: MD096;
        MD097?: MD097;
        MD098?: MD098;
        MD099?: MD099;
        MD100?: MD100;
        MD101?: MD101;
        MD102?: MD102;
        'blank-line-after-frontmatter'?: MD071;
        'blanket-disable'?: MD098;
        'blanks-around-fences'?: MD031;
        'blanks-around-headings'?: MD022;
        'blanks-around-horizontal-rules'?: MD065;
        'blanks-around-lists'?: MD032;
        'blanks-around-tables'?: MD058;
        'chunk-label-spaces'?: MD079;
        'cjk-spacing'?: MD089;
        'closing-fence-indent'?: MD101;
        'code-block-style'?: MD046;
        'code-fence-style'?: MD048;
        'commands-show-output'?: MD014;
        'descriptive-link-text'?: MD059;
        'emphasis-style'?: MD049;
        'empty-footnote-definition'?: MD068;
        'existing-relative-links'?: MD057;
        'fenced-code-language'?: MD040;
        'first-line-h1'?: MD041;
        'first-line-heading'?: MD041;
        'footnote-definition-order'?: MD067;
        'footnote-validation'?: MD066;
        'forbidden-terms'?: MD061;
        'frontmatter-key-sort'?: MD072;
        'heading-anchor-collision'?: MD080;
        'heading-capitalization'?: MD063;
        'heading-increment'?: MD001;
        'heading-start-left'?: MD023;
        'heading-style'?: MD003;
        'hr-style'?: MD035;
        'invalid-encoding'?: MD094;
        'invisible-characters'?: MD084;
        'line-length'?: MD013;
        'link-boundaries'?: MD102;
        'link-confusables'?: MD095;
        'link-destination-whitespace'?: MD062;
        'link-fragments'?: MD051;
        'link-image-reference-definitions'?: MD053;
        'link-image-style'?: MD054;
        'list-continuation-indent'?: MD077;
        'list-indent'?: MD005;
        'list-item-spacing'?: MD076;
        'list-marker-space'?: MD030;
        'literal-unicode'?: MD099;
        'merge-conflict'?: MD092;
        'missing-chunk-labels'?: MD078;
        'mkdocs-nav'?: MD074;
        mojibake?: MD083;
        'nested-code-fence'?: MD070;
        'no-alt-text'?: MD045;
        'no-bare-urls'?: MD034;
        'no-blanks-blockquote'?: MD028;
        'no-duplicate-heading'?: MD024;
        'no-duplicate-list-markers'?: MD069;
        'no-emphasis-as-heading'?: MD036;
        'no-empty-links'?: MD042;
        'no-empty-sections'?: MD082;
        'no-excessive-emphasis'?: MD081;
        'no-formatting-in-headings'?: MD093;
        'no-formatting-in-table-headers'?: MD097;
        'no-hard-tabs'?: MD010;
        'no-hr-before-heading'?: MD090;
        'no-inline-html'?: MD033;
        'no-markdown-in-html'?: MD091;
        'no-missing-space-atx'?: MD018;
        'no-missing-space-closed-atx'?: MD020;
        'no-multiple-blanks'?: MD012;
        'no-multiple-consecutive-spaces'?: MD064;
        'no-multiple-space-atx'?: MD019;
        'no-multiple-space-blockquote'?: MD027;
        'no-multiple-space-closed-atx'?: MD021;
        'no-reversed-links'?: MD011;
        'no-space-in-code'?: MD038;
        'no-space-in-emphasis'?: MD037;
        'no-space-in-link-destination'?: MD062;
        'no-space-in-links'?: MD039;
        'no-trailing-punctuation'?: MD026;
        'no-trailing-spaces'?: MD009;
        'no-unclosed-comments'?: MD086;
        'ol-prefix'?: MD029;
        'orphaned-table-rows'?: MD075;
        'paragraph-continuation-indent'?: MD085;
        'proper-names'?: MD044;
        'quotes-dashes'?: MD088;
        'reference-links-images'?: MD052;
        'required-headings'?: MD043;
        'single-h1'?: MD025;
        'single-title'?: MD025;
        'single-trailing-newline'?: MD047;
        'strong-style'?: MD050;
        'table-cell-alignment'?: MD060;
        'table-column-count'?: MD056;
        'table-column-style'?: MD060;
        'table-format'?: MD060;
        'table-pipe-style'?: MD055;
        'table-sort'?: MD096;
        'toc-validation'?: MD073;
        'ul-indent'?: MD007;
        'ul-style'?: MD004;
        'unnecessary-escape'?: MD100;
        'unused-disable-comment'?: MD087;
        [k: string]:
          | RuleConfig
          | MD001
          | MD003
          | MD004
          | MD005
          | MD007
          | MD009
          | MD010
          | MD011
          | MD012
          | MD013
          | MD014
          | MD018
          | MD019
          | MD020
          | MD021
          | MD022
          | MD023
          | MD024
          | MD025
          | MD026
          | MD027
          | MD028
          | MD029
          | MD030
          | MD031
          | MD032
          | MD033
          | MD034
          | MD035
          | MD036
          | MD037
          | MD038
          | MD039
          | MD040
          | MD041
          | MD042
          | MD043
          | MD044
          | MD045
          | MD046
          | MD047
          | MD048
          | MD049
          | MD050
          | MD051
          | MD052
          | MD053
          | MD054
          | MD055
          | MD056
          | MD057
          | MD058
          | MD059
          | MD060
          | MD061
          | MD062
          | MD063
          | MD064
          | MD065
          | MD066
          | MD067
          | MD068
          | MD069
          | MD070
          | MD071
          | MD072
          | MD073
          | MD074
          | MD075
          | MD076
          | MD077
          | MD078
          | MD079
          | MD080
          | MD081
          | MD082
          | MD083
          | MD084
          | MD085
          | MD086
          | MD087
          | MD088
          | MD089
          | MD090
          | MD091
          | MD092
          | MD093
          | MD094
          | MD095
          | MD096
          | MD097
          | MD098
          | MD099
          | MD100
          | MD101
          | MD102
          | undefined;
      }
    | undefined;
}
/**
 * Global configuration options
 */
export interface GlobalConfig {
  /**
   * Rules to enable exclusively. Omit this setting to use the default rules.
   * An explicitly empty list selects an empty base rule set.
   */
  enable?: RuleSelector[];
  /**
   * Disabled rules
   *
   * @default []
   */
  disable?: RuleSelector[];
  /**
   * Files to exclude. Glob patterns, relative to the project root; a
   * leading `~/` expands to the home directory and absolute paths are
   * matched as written.
   *
   * @default []
   */
  exclude?: string[];
  /**
   * Files to include. Glob patterns, relative to the project root; a
   * leading `~/` expands to the home directory and absolute paths are
   * matched as written.
   *
   * @default []
   */
  include?: string[];
  /**
   * Respect .gitignore, .ignore and git exclude files when scanning
   * directories. .markdownlintignore applies regardless, and explicitly
   * named files bypass both.
   *
   * @default true
   */
  'respect-gitignore'?: boolean;
  /**
   * Global line length setting (used by MD013 and other rules if not overridden)
   *
   * @default 80
   */
  'line-length'?: LineLength;
  /**
   * Output format for linting results, in any case. One of `text`, `full`, `concise`, `grouped`, `json`, `json-lines`, `jsonlines`, `github`, `gitlab`, `pylint`, `azure`, `sarif`, `junit`.
   *
   * @default "text"
   */
  'output-format'?:
    | 'text'
    | 'full'
    | 'concise'
    | 'grouped'
    | 'json'
    | 'json-lines'
    | 'jsonlines'
    | 'github'
    | 'gitlab'
    | 'pylint'
    | 'azure'
    | 'sarif'
    | 'junit'
    | (string & {});
  /**
   * Rules allowed to apply automatic fixes. An empty list allows all otherwise eligible fixes.
   * A nonempty list limits fixes to the listed rules. Other enabled rules still report violations.
   *
   * @default []
   */
  fixable?: RuleSelector[];
  /**
   * Rules whose fixes are blocked even when listed in fixable. An empty list blocks no fixes.
   * These rules still report violations when enabled.
   *
   * @default []
   */
  unfixable?: RuleSelector[];
  /**
   * Markdown flavor/dialect to use (mkdocs, gfm, commonmark, etc.)
   * When set, adjusts parsing and validation rules for that specific Markdown variant
   *
   * @default "standard"
   */
  flavor?: MarkdownFlavor;
  /**
   * How `$...$` inline math is recognized where a rule must keep a math span unbroken
   * (for example MD013 reflow): `any-pair-of-dollar-signs`, `pandoc` or `arithmatex`.
   * When unset, every flavor uses `any-pair-of-dollar-signs`, the long-standing behavior.
   */
  'dollar-math'?: DollarMath | null;
  /**
   * \[DEPRECATED\] Whether to enforce exclude patterns for explicitly passed paths.
   * This option is deprecated as of v0.0.156 and has no effect.
   * Exclude patterns are now always respected, even for explicitly provided files.
   * This prevents duplication between rumdl config and tool configs like pre-commit.
   * @deprecated
   * @default false
   */
  'force-exclude'?: boolean;
  /**
   * Directory to store cache files (default: .rumdl_cache).
   * A leading `~/` expands to the home directory; a relative path resolves
   * against the project root. A project's configuration can only name a
   * directory inside the project; user configuration can name any.
   * Can also be set via --cache-dir CLI flag or RUMDL_CACHE_DIR environment variable
   */
  'cache-dir'?: string | null;
  /**
   * Whether caching is enabled (default: true)
   * Can also be disabled via --no-cache CLI flag
   *
   * @default true
   */
  cache?: boolean;
  /**
   * Additional rules to enable on top of the base set (additive).
   * The keyword "ALL" enables every rule, opt-in rules included.
   *
   * @default []
   */
  'extend-enable'?: RuleSelector[];
  /**
   * Additional rules to disable on top of the base set (additive).
   * The keyword "ALL" disables every rule.
   *
   * @default []
   */
  'extend-disable'?: RuleSelector[];
  /**
   * Whether to read settings from `.editorconfig` files (default: false).
   * When enabled, the `.editorconfig` properties that map onto rumdl
   * settings fill in anything no rumdl config sets, resolved per file so
   * section globs and nested `.editorconfig` files apply as written.
   *
   * @default false
   */
  editorconfig?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Master configuration for code block tools.
 *
 * This is disabled by default for safety - users must explicitly enable it.
 */
export interface CodeBlockToolsConfig {
  /**
   * Master switch (default: false)
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Language normalization strategy
   *
   * @default "linguist"
   */
  'normalize-language'?: NormalizeLanguage;
  /**
   * Global error handling strategy
   *
   * @default "fail"
   */
  'on-error'?: OnError;
  /**
   * Behavior when a recognized language has no tools configured in either mode.
   *
   * @default "ignore"
   */
  'on-missing-language-definition'?: OnMissing;
  /**
   * Behavior when a configured tool's binary is absent from the allowed lookup locations.
   * Defaults to `warn`: the tools rumdl drives are installed separately from
   * rumdl, so an absent one is common enough that silence about it is a trap.
   *
   * @default "warn"
   */
  'on-missing-tool-binary'?: OnMissing;
  /**
   * Select already-installed project/PATH executables per underlying binary.
   * A binary that is not listed uses "only-system".
   *
   * @default {}
   */
  'binary-preferences'?: {
    [k: string]: BinaryPreference | undefined;
  };
  /**
   * Optional project metadata source for external tool version verification.
   */
  'tool-version-definition'?: ToolVersionDefinition | null;
  /**
   * Policy for mismatched or unresolved external tool versions.
   * Defaults to `warn` and runs the tool; `fail` skips only that tool.
   * Inactive unless a tool-version-definition is configured.
   *
   * @default "warn"
   */
  'on-tool-version-mismatch'?: OnMissing;
  /**
   * Policy for unlabeled fenced code blocks.
   *
   * @default "ignore"
   */
  'on-missing-language-tag'?: OnMissing;
  /**
   * Policy for unknown tags. When omitted, inherits on-missing-language-definition.
   */
  'on-unknown-language-tag'?: OnMissing | null;
  /**
   * Policy for a configured language missing tools for the active mode.
   *
   * @default "ignore"
   */
  'on-missing-mode-definition'?: OnMissing;
  /**
   * Invocation-level policy when no tool or valid cached tool check was used.
   *
   * @default "ignore"
   */
  'on-no-tools-run'?: OnMissing;
  /**
   * Timeout per tool execution in milliseconds (default: 30000)
   *
   * @default 30000
   */
  timeout?: number;
  /**
   * Per-language tool configuration
   *
   * @default {}
   */
  languages?: {
    [k: string]: LanguageToolConfig | undefined;
  };
  /**
   * User-defined language aliases (override built-in resolution)
   * For example, `language-aliases = { py = "python", bash = "shell" }`.
   *
   * @default {}
   */
  'language-aliases'?: {
    [k: string]: string | undefined;
  };
  /**
   * Custom tool definitions (override built-ins)
   *
   * @default {}
   */
  tools?: {
    [k: string]: ToolDefinition | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Per-language tool configuration.
 */
export interface LanguageToolConfig {
  /**
   * Whether code block tools are enabled for this language (default: true).
   * Set to false to acknowledge a language without configuring tools.
   * This satisfies strict mode (on-missing-language-definition) checks.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * Tools to run in lint mode (rumdl check)
   *
   * @default []
   */
  lint?: string[];
  /**
   * Tools to run in format mode (rumdl check --fix / rumdl fmt)
   *
   * @default []
   */
  format?: string[];
  /**
   * How the `format` list is applied: as fallbacks (default) or as a pipeline
   *
   * @default "fallback"
   */
  'format-mode'?: FormatMode;
  /**
   * Override global on-error setting for this language
   *
   * @default null
   */
  'on-error'?: OnError | null;
  [k: string]: unknown | undefined;
}
/**
 * Definition of an external tool.
 *
 * This describes how to invoke a tool and how it communicates.
 */
export interface ToolDefinition {
  /**
   * Command to run (first element is the binary, rest are arguments)
   */
  command: [string, ...string[]];
  /**
   * Whether the tool reads from stdin (default: true)
   *
   * @default true
   */
  stdin?: boolean;
  /**
   * Whether the tool writes to stdout (default: true)
   *
   * @default true
   */
  stdout?: boolean;
  /**
   * Additional arguments for lint mode (appended to command)
   *
   * @default []
   */
  'lint-args'?: string[];
  /**
   * Additional arguments for format mode (appended to command)
   *
   * @default []
   */
  'format-args'?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Line length should not be excessive
 */
export interface MD013 {
  /**
   * Custom abbreviations for sentence-per-line mode
   * Periods are optional - both "Dr" and "Dr." work the same
   * Inherited from global config, can be overridden per-rule
   * Custom abbreviations are always added to the built-in defaults
   *
   * @default []
   */
  abbreviations?: string[];
  /**
   * Whether to hold emphasis/strong/strikethrough and code spans atomic during reflow.
   * When true (default), these spans are treated as atomic units.
   * When false, they can be wrapped word-by-word like normal text.
   *
   * @default true
   */
  'atomic-spans'?: boolean;
  /**
   * Whether to hold emphasis/strong/strikethrough and code spans atomic during reflow.
   * When true (default), these spans are treated as atomic units.
   * When false, they can be wrapped word-by-word like normal text.
   *
   * @default true
   */
  atomic_spans?: boolean;
  /**
   * Check blockquote content for line length (default: true)
   * When false, blockquote lines are not checked for line length.
   * When paragraphs = false, blockquote content is also skipped
   * since blockquote content is paragraph text.
   *
   * @default true
   */
  blockquotes?: boolean;
  /**
   * Treat standalone TeX `\[ ... \]` blocks as display math. Off by default
   * because escaped brackets are ordinary Markdown in CommonMark.
   *
   * @default false
   */
  'bracket-display-math'?: boolean;
  /**
   * Treat standalone TeX `\[ ... \]` blocks as display math. Off by default
   * because escaped brackets are ordinary Markdown in CommonMark.
   *
   * @default false
   */
  bracket_display_math?: boolean;
  /**
   * Additional semantic break words, matched case-insensitively as whole words.
   * These extend the built-in English list in semantic-line-breaks mode.
   *
   * @default []
   */
  'break-words'?: string[];
  /**
   * Additional semantic break words, matched case-insensitively as whole words.
   * These extend the built-in English list in semantic-line-breaks mode.
   *
   * @default []
   */
  break_words?: string[];
  /**
   * How reflow joins a soft line break between CJK characters (default:
   * "space").
   *
   * "space" joins every soft break with a space. "join" leaves the space
   * out when the characters on both sides of the break are Han, kana or CJK
   * punctuation, for renderers that show nothing at such a break. Korean,
   * mixed-script breaks and breaks next to markup keep the space, and spaces
   * the author wrote are never removed. One of `space`, `join`.
   *
   * @default "space"
   */
  'cjk-soft-break'?: 'space' | 'join';
  /**
   * How reflow joins a soft line break between CJK characters (default:
   * "space").
   *
   * "space" joins every soft break with a space. "join" leaves the space
   * out when the characters on both sides of the break are Han, kana or CJK
   * punctuation, for renderers that show nothing at such a break. Korean,
   * mixed-script breaks and breaks next to markup keep the space, and spaces
   * the author wrote are never removed. One of `space`, `join`.
   *
   * @default "space"
   */
  cjk_soft_break?: 'space' | 'join';
  /**
   * Per-context maximum line length for code blocks (fenced or indented).
   *
   * `None` (unset) falls back to `line_length`. `Some(0)` means "no limit
   * for code blocks". Mirrors markdownlint's `code_block_line_length`.
   */
  'code-block-line-length'?: number;
  /**
   * Per-context maximum line length for code blocks (fenced or indented).
   *
   * `None` (unset) falls back to `line_length`. `Some(0)` means "no limit
   * for code blocks". Mirrors markdownlint's `code_block_line_length`.
   */
  code_block_line_length?: number;
  /**
   * Check code blocks for line length (default: true)
   *
   * @default true
   */
  'code-blocks'?: boolean;
  /**
   * Check code blocks for line length (default: true)
   *
   * @default true
   */
  code_blocks?: boolean;
  /**
   * Check lines whose length comes from an inline code span (default: true).
   *
   * Inline code spans (`` `like this` ``) cannot be wrapped, so reflow cannot
   * shorten a line whose excess length is one of them. When `false`, a line is
   * not reported if it would fit within the limit once its inline code spans are
   * excluded - useful with `reflow` so an otherwise-clean file is not failed by
   * an unbreakable code incantation.
   *
   * @default true
   */
  'code-spans'?: boolean;
  /**
   * Check lines whose length comes from an inline code span (default: true).
   *
   * Inline code spans (`` `like this` ``) cannot be wrapped, so reflow cannot
   * shorten a line whose excess length is one of them. When `false`, a line is
   * not reported if it would fit within the limit once its inline code spans are
   * excluded - useful with `reflow` so an otherwise-clean file is not failed by
   * an unbreakable code incantation.
   *
   * @default true
   */
  code_spans?: boolean;
  /**
   * Check YAML and TOML front matter for line length (default: false).
   *
   * Front matter is not Markdown, so it is skipped unless this is set. When
   * `true`, lines in a `---` delimited YAML or `+++` delimited TOML block are
   * measured against `line-length`. With `reflow`, long single-line YAML
   * scalars, TOML basic strings and TOML arrays are also wrapped where that
   * leaves the data unchanged; anything else is only reported. JSON front
   * matter is not checked. `reflow-mode` does not apply to front matter:
   * values are always wrapped greedily to `line-length`.
   *
   * @default false
   */
  frontmatter?: boolean;
  /**
   * Per-context maximum line length for headings.
   *
   * `None` (unset) falls back to `line_length`. `Some(0)` means "no limit
   * for headings". Mirrors markdownlint's `heading_line_length`.
   */
  'heading-line-length'?: number;
  /**
   * Per-context maximum line length for headings.
   *
   * `None` (unset) falls back to `line_length`. `Some(0)` means "no limit
   * for headings". Mirrors markdownlint's `heading_line_length`.
   */
  heading_line_length?: number;
  /**
   * Check headings for line length (default: true)
   *
   * @default true
   */
  headings?: boolean;
  /**
   * Whether to ignore inline link/image URLs when measuring line length
   * (default: true).
   *
   * In non-strict mode, a line that exceeds the limit only because of the URL
   * portion of an inline `[text](url)` / `![alt](url)` is forgiven (the URL
   * cannot be shortened). Set to `false` to count those URLs toward the line
   * length so the line is flagged. Combine with `stern` to flag a link line
   * that has wrappable text around it while still exempting a line that is a
   * single unbreakable token (a bare URL or a standalone link). Has no effect
   * in `strict` mode, which already disables all forgiveness.
   *
   * Accepts the former `semantic-link-understanding` key as an alias.
   *
   * @default true
   */
  'ignore-link-urls'?: boolean;
  /**
   * Whether to ignore inline link/image URLs when measuring line length
   * (default: true).
   *
   * In non-strict mode, a line that exceeds the limit only because of the URL
   * portion of an inline `[text](url)` / `![alt](url)` is forgiven (the URL
   * cannot be shortened). Set to `false` to count those URLs toward the line
   * length so the line is flagged. Combine with `stern` to flag a link line
   * that has wrappable text around it while still exempting a line that is a
   * single unbreakable token (a bare URL or a standalone link). Has no effect
   * in `strict` mode, which already disables all forgiveness.
   *
   * Accepts the former `semantic-link-understanding` key as an alias.
   *
   * @default true
   */
  ignore_link_urls?: boolean;
  /**
   * Length calculation mode (default: "visual")
   * - "chars": Count Unicode characters (emoji = 1, CJK = 1)
   * - "visual": Count visual display width (emoji = 2, CJK = 2)
   * - "bytes": Count raw bytes (not recommended for Unicode). One of `chars`, `visual`, `bytes`.
   *
   * @default "visual"
   */
  'length-mode'?: 'chars' | 'characters' | 'display' | 'visual' | 'visual_width' | 'bytes';
  /**
   * Length calculation mode (default: "visual")
   * - "chars": Count Unicode characters (emoji = 1, CJK = 1)
   * - "visual": Count visual display width (emoji = 2, CJK = 2)
   * - "bytes": Count raw bytes (not recommended for Unicode). One of `chars`, `visual`, `bytes`.
   *
   * @default "visual"
   */
  length_mode?: 'chars' | 'characters' | 'display' | 'visual' | 'visual_width' | 'bytes';
  /**
   * Maximum line length (default: 80, 0 means no limit)
   *
   * @default 80
   */
  'line-length'?: number;
  /**
   * Maximum line length (default: 80, 0 means no limit)
   *
   * @default 80
   */
  line_length?: number;
  /**
   * Consider terminal link-label/image-alt punctuation as a sentence end. One of `ignore`, `trailing`.
   *
   * @default "ignore"
   */
  'link-text-punctuation'?: 'ignore' | 'trailing';
  /**
   * Consider terminal link-label/image-alt punctuation as a sentence end. One of `ignore`, `trailing`.
   *
   * @default "ignore"
   */
  link_text_punctuation?: 'ignore' | 'trailing';
  /**
   * Check display-math blocks for line length (default: true)
   *
   * A `$$ ... $$` block is unbreakable in the same way a code block or a table
   * row is: LaTeX cannot be wrapped without changing the equation. When
   * `false`, lines that hold nothing but display math are not reported. This
   * covers both a multi-line block and a whole line that is one complete
   * `$$...$$` span, delimiter lines included, matching how `code-blocks =
   * false` also exempts the surrounding fences.
   *
   * Inline `$...$` math is not covered, for the same reason `code-spans` is a
   * separate key from `code-blocks`.
   *
   * @default true
   */
  'math-blocks'?: boolean;
  /**
   * Check display-math blocks for line length (default: true)
   *
   * A `$$ ... $$` block is unbreakable in the same way a code block or a table
   * row is: LaTeX cannot be wrapped without changing the equation. When
   * `false`, lines that hold nothing but display math are not reported. This
   * covers both a multi-line block and a whole line that is one complete
   * `$$...$$` span, delimiter lines included, matching how `code-blocks =
   * false` also exempts the surrounding fences.
   *
   * Inline `$...$` math is not covered, for the same reason `code-spans` is a
   * separate key from `code-blocks`.
   *
   * @default true
   */
  math_blocks?: boolean;
  /**
   * Check paragraph/text line length (default: true)
   * When false, line length violations in regular text are not reported,
   * but reflow can still be used to format paragraphs.
   *
   * @default true
   */
  paragraphs?: boolean;
  /**
   * Enable text reflow to wrap long lines (default: false)
   *
   * @default false
   */
  reflow?: boolean;
  /**
   * Whether reflow may wrap inside inline code spans when `atomic-spans` is
   * `false` (default: true).
   *
   * Set to `false` to keep code spans whole while emphasis, strong and
   * strikethrough still wrap word by word. It has no effect while
   * `atomic-spans` is `true`, which holds code whole already. Code spans
   * whose whitespace cannot be rewrapped losslessly, and code spans in
   * containers or indented paragraphs, stay whole whatever this says.
   *
   * @default true
   */
  'reflow-break-code-spans'?: boolean;
  /**
   * Whether reflow may wrap inside inline code spans when `atomic-spans` is
   * `false` (default: true).
   *
   * Set to `false` to keep code spans whole while emphasis, strong and
   * strikethrough still wrap word by word. It has no effect while
   * `atomic-spans` is `true`, which holds code whole already. Code spans
   * whose whitespace cannot be rewrapped losslessly, and code spans in
   * containers or indented paragraphs, stay whole whatever this says.
   *
   * @default true
   */
  reflow_break_code_spans?: boolean;
  /**
   * Whether reflow may wrap long lines within the text of a link or image
   * (default: false).
   *
   * Off, every link and image is one atomic token: reflow moves it whole or
   * leaves the line long (a standalone link line is exempt from the check).
   * On, the bracketed text of `[text](url)` and its reference, shortcut and
   * image forms wraps at whitespace under the same rules `atomic-spans`
   * applies to emphasis spans: only when the construct alone can never fit
   * a line (or freely, when `atomic-spans` is off). The `](...)` tail is
   * never split, and a link stays whole when splitting it would leave a
   * line the check reports but reflow cannot fix (an oversized destination
   * or a title pushed past the limit).
   *
   * @default false
   */
  'reflow-break-link-text'?: boolean;
  /**
   * Whether reflow may wrap long lines within the text of a link or image
   * (default: false).
   *
   * Off, every link and image is one atomic token: reflow moves it whole or
   * leaves the line long (a standalone link line is exempt from the check).
   * On, the bracketed text of `[text](url)` and its reference, shortcut and
   * image forms wraps at whitespace under the same rules `atomic-spans`
   * applies to emphasis spans: only when the construct alone can never fit
   * a line (or freely, when `atomic-spans` is off). The `](...)` tail is
   * never split, and a link stays whole when splitting it would leave a
   * line the check reports but reflow cannot fix (an oversized destination
   * or a title pushed past the limit).
   *
   * @default false
   */
  reflow_break_link_text?: boolean;
  /**
   * Whether reflow measures a line with the same length exemptions the check
   * applies (default: false).
   *
   * Off, reflow measures the markdown as written, so a paragraph whose only
   * excess is an inline link destination is wrapped even though the check
   * forgives it. On, reflow consults `ignore_link_urls` (an inline
   * `[text](url)` costs `[text]`, `![alt](url)` costs `![alt]`) and
   * `code_spans` (a code span costs nothing), and leaves such a paragraph
   * alone. Reading the same options both sides read is what keeps the
   * formatter from producing a line the check then reports.
   *
   * @default false
   */
  'reflow-length-exemptions'?: boolean;
  /**
   * Whether reflow measures a line with the same length exemptions the check
   * applies (default: false).
   *
   * Off, reflow measures the markdown as written, so a paragraph whose only
   * excess is an inline link destination is wrapped even though the check
   * forgives it. On, reflow consults `ignore_link_urls` (an inline
   * `[text](url)` costs `[text]`, `![alt](url)` costs `![alt]`) and
   * `code_spans` (a code span costs nothing), and leaves such a paragraph
   * alone. Reading the same options both sides read is what keeps the
   * formatter from producing a line the check then reports.
   *
   * @default false
   */
  reflow_length_exemptions?: boolean;
  /**
   * Reflow mode - how to handle reflowing (default: "default"). One of `default`, `normalize`, `sentence-per-line`, `sentence-pack`, `semantic-line-breaks`.
   *
   * @default "default"
   */
  'reflow-mode'?:
    | 'default'
    | 'normalize'
    | 'sentence-per-line'
    | 'sentence_per_line'
    | 'sentence-pack'
    | 'sentence_pack'
    | 'semantic-line-breaks'
    | 'semantic_line_breaks';
  /**
   * Reflow mode - how to handle reflowing (default: "default"). One of `default`, `normalize`, `sentence-per-line`, `sentence-pack`, `semantic-line-breaks`.
   *
   * @default "default"
   */
  reflow_mode?:
    | 'default'
    | 'normalize'
    | 'sentence-per-line'
    | 'sentence_per_line'
    | 'sentence-pack'
    | 'sentence_pack'
    | 'semantic-line-breaks'
    | 'semantic_line_breaks';
  /**
   * Whether reflow keeps two spaces after the end of a sentence
   * (default: false).
   *
   * On, two or more spaces after sentence-ending punctuation, as MD064's
   * `allow-sentence-double-space` recognizes it, stay two spaces where the
   * words share a line after reflow, and a line break that ends a sentence
   * with `.`, `!` or `?` becomes two spaces where reflow joins the lines.
   * Any other run of spaces still becomes one. Off, every gap becomes one
   * space.
   *
   * @default false
   */
  'reflow-sentence-double-space'?: boolean;
  /**
   * Whether reflow keeps two spaces after the end of a sentence
   * (default: false).
   *
   * On, two or more spaces after sentence-ending punctuation, as MD064's
   * `allow-sentence-double-space` recognizes it, stay two spaces where the
   * words share a line after reflow, and a line break that ends a sentence
   * with `.`, `!` or `?` becomes two spaces where reflow joins the lines.
   * Any other run of spaces still becomes one. Off, every gap becomes one
   * space.
   *
   * @default false
   */
  reflow_sentence_double_space?: boolean;
  /**
   * Whether to require uppercase after periods for sentence detection (default: true).
   * When true, "word. Capital" and "word. 2nd" are sentence boundaries and
   * "word. lowercase" is not: a digit opens a sentence, a lowercase letter continues one.
   * When false, "word. lowercase" is also treated as a sentence boundary.
   * A bare ! or ? always ends a sentence; inside a quotation ("Is this a test?" guide)
   * it follows the same rule as a period.
   *
   * @default true
   */
  'require-sentence-capital'?: boolean;
  /**
   * Whether to require uppercase after periods for sentence detection (default: true).
   * When true, "word. Capital" and "word. 2nd" are sentence boundaries and
   * "word. lowercase" is not: a digit opens a sentence, a lowercase letter continues one.
   * When false, "word. lowercase" is also treated as a sentence boundary.
   * A bare ! or ? always ends a sentence; inside a quotation ("Is this a test?" guide)
   * it follows the same rule as a period.
   *
   * @default true
   */
  require_sentence_capital?: boolean;
  /**
   * Stern mode - like strict, but lines that consist of a single
   * non-whitespace token (optionally prefixed by heading/blockquote
   * markers) are still permitted. Mirrors markdownlint's `stern` option.
   * Default: false.
   *
   * @default false
   */
  stern?: boolean;
  /**
   * Strict mode - disables exceptions for URLs, etc. (default: false)
   *
   * @default false
   */
  strict?: boolean;
  /**
   * Check tables for line length (default: false)
   *
   * Note: markdownlint defaults to true, but rumdl defaults to false to avoid
   * conflicts with MD060 (table formatting). Tables often require specific widths
   * for alignment, which can conflict with line length limits.
   *
   * @default false
   */
  tables?: boolean;
  /**
   * Enable text reflow to wrap long lines (default: false)
   *
   * @default false
   */
  enable_reflow?: boolean;
  /**
   * Check YAML and TOML front matter for line length (default: false).
   *
   * Front matter is not Markdown, so it is skipped unless this is set. When
   * `true`, lines in a `---` delimited YAML or `+++` delimited TOML block are
   * measured against `line-length`. With `reflow`, long single-line YAML
   * scalars, TOML basic strings and TOML arrays are also wrapped where that
   * leaves the data unchanged; anything else is only reported. JSON front
   * matter is not checked. `reflow-mode` does not apply to front matter:
   * values are always wrapped greedily to `line-length`.
   *
   * @default false
   */
  'front-matter'?: boolean;
  /**
   * Check YAML and TOML front matter for line length (default: false).
   *
   * Front matter is not Markdown, so it is skipped unless this is set. When
   * `true`, lines in a `---` delimited YAML or `+++` delimited TOML block are
   * measured against `line-length`. With `reflow`, long single-line YAML
   * scalars, TOML basic strings and TOML arrays are also wrapped where that
   * leaves the data unchanged; anything else is only reported. JSON front
   * matter is not checked. `reflow-mode` does not apply to front matter:
   * values are always wrapped greedily to `line-length`.
   *
   * @default false
   */
  front_matter?: boolean;
  /**
   * Whether to ignore inline link/image URLs when measuring line length
   * (default: true).
   *
   * In non-strict mode, a line that exceeds the limit only because of the URL
   * portion of an inline `[text](url)` / `![alt](url)` is forgiven (the URL
   * cannot be shortened). Set to `false` to count those URLs toward the line
   * length so the line is flagged. Combine with `stern` to flag a link line
   * that has wrappable text around it while still exempting a line that is a
   * single unbreakable token (a bare URL or a standalone link). Has no effect
   * in `strict` mode, which already disables all forgiveness.
   *
   * Accepts the former `semantic-link-understanding` key as an alias.
   *
   * @default true
   */
  'semantic-link-understanding'?: boolean;
  /**
   * Whether to ignore inline link/image URLs when measuring line length
   * (default: true).
   *
   * In non-strict mode, a line that exceeds the limit only because of the URL
   * portion of an inline `[text](url)` / `![alt](url)` is forgiven (the URL
   * cannot be shortened). Set to `false` to count those URLs toward the line
   * length so the line is flagged. Combine with `stern` to flag a link line
   * that has wrappable text around it while still exempting a line that is a
   * single unbreakable token (a bare URL or a standalone link). Has no effect
   * in `strict` mode, which already disables all forgiveness.
   *
   * Accepts the former `semantic-link-understanding` key as an alias.
   *
   * @default true
   */
  semantic_link_understanding?: boolean;
  /**
   * Whether to require uppercase after periods for sentence detection (default: true).
   * When true, "word. Capital" and "word. 2nd" are sentence boundaries and
   * "word. lowercase" is not: a digit opens a sentence, a lowercase letter continues one.
   * When false, "word. lowercase" is also treated as a sentence boundary.
   * A bare ! or ? always ends a sentence; inside a quotation ("Is this a test?" guide)
   * it follows the same rule as a period.
   *
   * @default true
   */
  'strict-sentences'?: boolean;
  /**
   * Whether to require uppercase after periods for sentence detection (default: true).
   * When true, "word. Capital" and "word. 2nd" are sentence boundaries and
   * "word. lowercase" is not: a digit opens a sentence, a lowercase letter continues one.
   * When false, "word. lowercase" is also treated as a sentence boundary.
   * A bare ! or ? always ends a sentence; inside a quotation ("Is this a test?" guide)
   * it follows the same rule as a period.
   *
   * @default true
   */
  strict_sentences?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Heading levels should only increment by one level at a time
 */
export interface MD001 {
  /**
   * Preserve ExDoc admonition titles and tab headings.
   *
   * @default false
   */
  'exdoc-headings'?: boolean;
  /**
   * Preserve ExDoc admonition titles and tab headings.
   *
   * @default false
   */
  exdoc_headings?: boolean;
  /**
   * Whether a title field in front matter counts as an implicit level-1 heading
   *
   * @default true
   */
  'front-matter-title'?: boolean;
  /**
   * Whether a title field in front matter counts as an implicit level-1 heading
   *
   * @default true
   */
  front_matter_title?: boolean;
  /**
   * Regex matching the front matter line that holds the title. When set, it replaces
   * the default `title:` lookup, so a document keying its title differently still
   * gets the implicit level-1 heading.
   */
  'front-matter-title-pattern'?: string;
  /**
   * Regex matching the front matter line that holds the title. When set, it replaces
   * the default `title:` lookup, so a document keying its title differently still
   * gets the implicit level-1 heading.
   */
  front_matter_title_pattern?: string;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Heading style
 */
export interface MD003 {
  /**
   * The heading style to enforce (default: "consistent"). One of `atx`, `atx-closed`, `setext1`, `setext2`, `consistent`, `setext-with-atx`, `setext-with-atx-closed`, `setext`.
   *
   * @default "consistent"
   */
  style?:
    | 'atx'
    | 'atx-closed'
    | 'setext1'
    | 'setext2'
    | 'consistent'
    | 'setext-with-atx'
    | 'setext-with-atx-closed'
    | 'setext'
    | (string & {});
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Use consistent style for unordered list markers
 */
export interface MD004 {
  /**
   * The style for unordered list markers. One of `asterisk`, `plus`, `dash`, `consistent`, `sublist`.
   *
   * @default "consistent"
   */
  style?: 'asterisk' | 'plus' | 'dash' | 'consistent' | 'sublist';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * List indentation should be consistent
 */
export interface MD005 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Unordered list indentation
 */
export interface MD007 {
  /**
   * Spaces of indentation per nesting level for nested unordered lists (default: 2).
   *
   * @default 2
   */
  indent?: number;
  /**
   * Number of spaces for first level indent when start_indented is true (default: 2)
   *
   * @default 2
   */
  'start-indent'?: number;
  /**
   * Number of spaces for first level indent when start_indented is true (default: 2)
   *
   * @default 2
   */
  start_indent?: number;
  /**
   * Allow first level lists to start indented (default: false)
   *
   * @default false
   */
  'start-indented'?: boolean;
  /**
   * Allow first level lists to start indented (default: false)
   *
   * @default false
   */
  start_indented?: boolean;
  /**
   * Indentation style: text-aligned (default) or fixed (markdownlint compatible). One of `text-aligned`, `fixed`.
   *
   * @default "text-aligned"
   */
  style?: 'text-aligned' | 'text_aligned' | 'fixed';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Trailing spaces should be removed
 */
export interface MD009 {
  /**
   * Number of trailing spaces kept as a hard line break (default: 2).
   * A value below 2 turns the exception off and flags every trailing space.
   *
   * @default 2
   */
  'br-spaces'?: number;
  /**
   * Number of trailing spaces kept as a hard line break (default: 2).
   * A value below 2 turns the exception off and flags every trailing space.
   *
   * @default 2
   */
  br_spaces?: number;
  /**
   * Source spelling of hard line breaks (default: preserve). One of `preserve`, `backslash`, `consistent`.
   *
   * @default "preserve"
   */
  'hard-break-style'?: 'preserve' | 'backslash' | 'consistent';
  /**
   * Source spelling of hard line breaks (default: preserve). One of `preserve`, `backslash`, `consistent`.
   *
   * @default "preserve"
   */
  hard_break_style?: 'preserve' | 'backslash' | 'consistent';
  /**
   * Allow trailing spaces in empty list item lines (default: false)
   *
   * @default false
   */
  'list-item-empty-lines'?: boolean;
  /**
   * Allow trailing spaces in empty list item lines (default: false)
   *
   * @default false
   */
  list_item_empty_lines?: boolean;
  /**
   * Strict mode - also flag a line-break run where it renders no `<br>` (default: false)
   *
   * @default false
   */
  strict?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * No tabs
 */
export interface MD010 {
  /**
   * Check for hard tabs inside code blocks (default: false).
   * When false, tabs inside fenced and indented code blocks are skipped.
   *
   * @default false
   */
  'code-blocks'?: boolean;
  /**
   * Check for hard tabs inside code blocks (default: false).
   * When false, tabs inside fenced and indented code blocks are skipped.
   *
   * @default false
   */
  code_blocks?: boolean;
  /**
   * Fence languages whose tabs are never reported (default: empty).
   * Known GitHub Linguist names and aliases match the same language.
   * Other fence labels match by spelling, ignoring ASCII case.
   * Only has an effect when `code-blocks` is true, and an indented code block
   * has no info string, so it can never match.
   *
   * @default []
   */
  'ignore-code-languages'?: string[];
  /**
   * Fence languages whose tabs are never reported (default: empty).
   * Known GitHub Linguist names and aliases match the same language.
   * Other fence labels match by spelling, ignoring ASCII case.
   * Only has an effect when `code-blocks` is true, and an indented code block
   * has no info string, so it can never match.
   *
   * @default []
   */
  ignore_code_languages?: string[];
  /**
   * Number of spaces per tab (default: 4)
   *
   * @default 4
   */
  'spaces-per-tab'?: number;
  /**
   * Number of spaces per tab (default: 4)
   *
   * @default 4
   */
  spaces_per_tab?: number;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Reversed link syntax
 */
export interface MD011 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Multiple consecutive blank lines
 */
export interface MD012 {
  /**
   * Maximum number of consecutive blank lines allowed within the document (default: 1)
   *
   * This setting controls blank lines within the document content.
   * Blank lines at EOF are always enforced to be 0 (following POSIX/Prettier standards).
   *
   * @default 1
   */
  maximum?: number;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Commands in code blocks should show output
 */
export interface MD014 {
  /**
   * Whether commands should show output (default: true)
   *
   * @default true
   */
  'show-output'?: boolean;
  /**
   * Whether commands should show output (default: true)
   *
   * @default true
   */
  show_output?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * No space after hash in heading
 */
export interface MD018 {
  /**
   * Enable MagicLink support for issue/PR references like #123, #10
   * When true, numeric patterns like `#10` at the start of a line are
   * not flagged as malformed headings, allowing PyMdown MagicLink syntax.
   * Default: false (all patterns are flagged)
   *
   * @default false
   */
  magiclink?: boolean;
  /**
   * Recognize `#word` patterns as tags instead of malformed headings.
   * When true, single-hash patterns like `#tag`, `#project/active` and
   * `#3d_printing` are skipped. Following Obsidian, a tag must contain at
   * least one non-numerical character, so `#1984` is still flagged.
   * When null/unset, defaults to true for Obsidian flavor and false
   * otherwise.
   */
  tags?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Multiple spaces after hash in heading
 */
export interface MD019 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * No space inside hashes on closed heading
 */
export interface MD020 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Multiple spaces inside hashes on closed heading
 */
export interface MD021 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Headings should be surrounded by blank lines
 */
export interface MD022 {
  /**
   * Whether the first heading can be at the start of the document (default: true)
   *
   * @default true
   */
  'allowed-at-start'?: boolean;
  /**
   * Whether the first heading can be at the start of the document (default: true)
   *
   * @default true
   */
  allowed_at_start?: boolean;
  /**
   * Number of blank lines required above headings (default: 1 for all levels)
   * Can be a single integer (applies to all levels) or an array of 6 integers (one per level 1-6)
   * `-1` allows any number of blank lines.
   *
   * @default 1
   */
  'lines-above'?: number | [number, number, number, number, number, number];
  /**
   * Number of blank lines required above headings (default: 1 for all levels)
   * Can be a single integer (applies to all levels) or an array of 6 integers (one per level 1-6)
   * `-1` allows any number of blank lines.
   *
   * @default 1
   */
  lines_above?: number | [number, number, number, number, number, number];
  /**
   * Keep at least the configured spacing, or remove surplus blank lines above headings. One of `minimum`, `exact`.
   *
   * @default "minimum"
   */
  'lines-above-mode'?: 'minimum' | 'exact';
  /**
   * Keep at least the configured spacing, or remove surplus blank lines above headings. One of `minimum`, `exact`.
   *
   * @default "minimum"
   */
  lines_above_mode?: 'minimum' | 'exact';
  /**
   * Number of blank lines required below headings (default: 1 for all levels)
   * Can be a single integer (applies to all levels) or an array of 6 integers (one per level 1-6)
   * `-1` allows any number of blank lines.
   *
   * @default 1
   */
  'lines-below'?: number | [number, number, number, number, number, number];
  /**
   * Number of blank lines required below headings (default: 1 for all levels)
   * Can be a single integer (applies to all levels) or an array of 6 integers (one per level 1-6)
   * `-1` allows any number of blank lines.
   *
   * @default 1
   */
  lines_below?: number | [number, number, number, number, number, number];
  /**
   * Blank lines between a heading and a deeper heading that directly follows it
   * with no body in between (default: unset, which uses `lines_above` and
   * `lines_below`). Replaces both for that gap. A single integer or an array of 6
   * integers indexed by the deeper heading's level.
   */
  'nested-heading-lines-above'?: number | [number, number, number, number, number, number];
  /**
   * Blank lines between a heading and a deeper heading that directly follows it
   * with no body in between (default: unset, which uses `lines_above` and
   * `lines_below`). Replaces both for that gap. A single integer or an array of 6
   * integers indexed by the deeper heading's level.
   */
  nested_heading_lines_above?: number | [number, number, number, number, number, number];
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Headings must start at the beginning of the line
 */
export interface MD023 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Multiple headings with the same content
 */
export interface MD024 {
  /**
   * Treat headings with different custom link anchors (e.g. `{#custom-id}`) as distinct (default: true)
   *
   * When true, headings that share the same visible text but carry different `{#id}` suffixes
   * produce distinct deduplication keys and are not flagged as duplicates. This matches the
   * effective behavior of markdownlint, which compares raw heading text (retaining the suffix).
   *
   * Set to false to restore the previous behavior where `{#id}` suffixes are ignored during
   * deduplication.
   *
   * @default true
   */
  'allow-different-link-anchors'?: boolean;
  /**
   * Treat headings with different custom link anchors (e.g. `{#custom-id}`) as distinct (default: true)
   *
   * When true, headings that share the same visible text but carry different `{#id}` suffixes
   * produce distinct deduplication keys and are not flagged as duplicates. This matches the
   * effective behavior of markdownlint, which compares raw heading text (retaining the suffix).
   *
   * Set to false to restore the previous behavior where `{#id}` suffixes are ignored during
   * deduplication.
   *
   * @default true
   */
  allow_different_link_anchors?: boolean;
  /**
   * Allow duplicate headings if they're nested at different levels (default: false)
   *
   * @default false
   */
  'allow-different-nesting'?: boolean;
  /**
   * Allow duplicate headings if they're nested at different levels (default: false)
   *
   * @default false
   */
  allow_different_nesting?: boolean;
  /**
   * Only check siblings (same parent) for duplicates (default: true)
   *
   * Unlike markdownlint, rumdl defaults this to true to reduce false positives
   * in common documentation patterns like CHANGELOGs.
   *
   * Note: This may cause duplicate anchor IDs when linking. Most renderers
   * (GitHub, GitLab, etc.) handle this by adding numeric suffixes.
   *
   * @default true
   */
  'siblings-only'?: boolean;
  /**
   * Only check siblings (same parent) for duplicates (default: true)
   *
   * Unlike markdownlint, rumdl defaults this to true to reduce false positives
   * in common documentation patterns like CHANGELOGs.
   *
   * Note: This may cause duplicate anchor IDs when linking. Most renderers
   * (GitHub, GitLab, etc.) handle this by adding numeric suffixes.
   *
   * @default true
   */
  siblings_only?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Multiple top-level headings in the same document
 */
export interface MD025 {
  /**
   * Allows several sections of the document to each start a new level-1 heading.
   *
   * @default false
   */
  'allow-document-sections'?: boolean;
  /**
   * Allows several sections of the document to each start a new level-1 heading.
   *
   * @default false
   */
  allow_document_sections?: boolean;
  /**
   * Allows a second level-1 heading when the first is followed by a separator.
   *
   * @default false
   */
  'allow-with-separators'?: boolean;
  /**
   * Allows a second level-1 heading when the first is followed by a separator.
   *
   * @default false
   */
  allow_with_separators?: boolean;
  /**
   * Regex matching front matter title lines, or an exact field-name shorthand
   * such as `title`. An empty string disables front matter title detection.
   *
   * @default "title"
   */
  'front-matter-title'?: string;
  /**
   * Regex matching front matter title lines, or an exact field-name shorthand
   * such as `title`. An empty string disables front matter title detection.
   *
   * @default "title"
   */
  front_matter_title?: string;
  /**
   * Heading level that counts as the document title: `1` (default) through `6`.
   *
   * @default 1
   */
  level?: number;
  /**
   * Regex matching front matter title lines, or an exact field-name shorthand
   * such as `title`. An empty string disables front matter title detection.
   *
   * @default "title"
   */
  'front-matter-title-pattern'?: string;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Trailing punctuation in heading
 */
export interface MD026 {
  /**
   * Characters a heading may not end with, one string of punctuation.
   *
   * @default ".,;:!"
   */
  punctuation?: string;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Multiple spaces after quote marker (>)
 */
export interface MD027 {
  /**
   * When `true`, also flag blockquoted lines that introduce or continue a
   * list item. When `false` (default), such lines are skipped.
   *
   * @default false
   */
  'list-items'?: boolean;
  /**
   * When `true`, also flag blockquoted lines that introduce or continue a
   * list item. When `false` (default), such lines are skipped.
   *
   * @default false
   */
  list_items?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Blank line inside blockquote
 */
export interface MD028 {
  /**
   * Enable auto-fix to merge blockquotes separated by a blank line.
   * Defaults to false: filling the blank line with `>` merges two
   * blockquotes into one, and the detection cannot verify whether the author
   * meant a single quote with an accidental gap or two distinct quotes.
   * `check()` still warns either way; users opt into the merge with
   * `fix = true`.
   *
   * @default false
   */
  fix?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Ordered list marker value
 */
export interface MD029 {
  /**
   * Style for ordered list numbering (default: "one-or-ordered" - matches markdownlint). One of `one`, `one-one`, `ordered`, `ordered0`, `zero`, `one-or-ordered`, `consistent`.
   *
   * @default "one-or-ordered"
   */
  style?:
    | 'one'
    | 'one-one'
    | 'one_one'
    | 'ordered'
    | 'ordered0'
    | 'zero'
    | 'one-or-ordered'
    | 'one_or_ordered'
    | 'consistent';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Spaces after list markers should be consistent
 */
export interface MD030 {
  /**
   * Align ordered list text to this column, measured from the start of the
   * marker (default: 0 = off; valid values are 3-6, with 4 the usual choice).
   * Narrower markers are padded up to the column; markers too wide for it
   * overflow with one space rather than pushing the rest of the list over.
   * See docs/md030.md.
   *
   * @default 0
   */
  'ol-align-column'?: 0 | 3 | 4 | 5 | 6;
  /**
   * Align ordered list text to this column, measured from the start of the
   * marker (default: 0 = off; valid values are 3-6, with 4 the usual choice).
   * Narrower markers are padded up to the column; markers too wide for it
   * overflow with one space rather than pushing the rest of the list over.
   * See docs/md030.md.
   *
   * @default 0
   */
  ol_align_column?: 0 | 3 | 4 | 5 | 6;
  /**
   * Spaces for multi-line ordered list items (default: 1)
   *
   * @default 1
   */
  'ol-multi'?: number;
  /**
   * Spaces for multi-line ordered list items (default: 1)
   *
   * @default 1
   */
  ol_multi?: number;
  /**
   * Spaces for single-line ordered list items (default: 1)
   *
   * @default 1
   */
  'ol-single'?: number;
  /**
   * Spaces for single-line ordered list items (default: 1)
   *
   * @default 1
   */
  ol_single?: number;
  /**
   * Spaces for multi-line unordered list items (default: 1)
   *
   * @default 1
   */
  'ul-multi'?: number;
  /**
   * Spaces for multi-line unordered list items (default: 1)
   *
   * @default 1
   */
  ul_multi?: number;
  /**
   * Spaces for single-line unordered list items (default: 1)
   *
   * @default 1
   */
  'ul-single'?: number;
  /**
   * Spaces for single-line unordered list items (default: 1)
   *
   * @default 1
   */
  ul_single?: number;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Fenced code blocks should be surrounded by blank lines
 */
export interface MD031 {
  /**
   * Whether to require blank lines around code blocks in lists
   *
   * @default true
   */
  'list-items'?: boolean;
  /**
   * Whether to require blank lines around code blocks in lists
   *
   * @default true
   */
  list_items?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Lists should be surrounded by blank lines
 */
export interface MD032 {
  /**
   * Allow lazy continuation of list items (default: true)
   *
   * When true (default), text following a list item without indentation is treated
   * as lazy continuation per CommonMark spec and no warning is generated.
   *
   * When false, warns when unindented text follows a list item without a blank line.
   * This helps catch cases where text was intended to be a separate paragraph.
   *
   * Example with `allow_lazy_continuation = false`:
   * ```markdown
   * 1. List item
   * Some text.    <- Warning: should have blank line or indentation
   * ```
   *
   * @default true
   */
  'allow-lazy-continuation'?: boolean;
  /**
   * Allow lazy continuation of list items (default: true)
   *
   * When true (default), text following a list item without indentation is treated
   * as lazy continuation per CommonMark spec and no warning is generated.
   *
   * When false, warns when unindented text follows a list item without a blank line.
   * This helps catch cases where text was intended to be a separate paragraph.
   *
   * Example with `allow_lazy_continuation = false`:
   * ```markdown
   * 1. List item
   * Some text.    <- Warning: should have blank line or indentation
   * ```
   *
   * @default true
   */
  allow_lazy_continuation?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Inline HTML is not allowed
 */
export interface MD033 {
  /**
   * HTML elements allowed to stay in the document, e.g. `["details", "summary"]`.
   *
   * Anything not listed here is reported, unless it is named in `allowed-inside`
   * or filtered out by `disallowed`. Use `"no-markdown-equivalent"` to allow every
   * element Markdown has no syntax for. Also accepted as `allowed-elements`.
   *
   * @default []
   */
  'allowed-elements'?: string[];
  /**
   * HTML elements allowed to stay in the document, e.g. `["details", "summary"]`.
   *
   * Anything not listed here is reported, unless it is named in `allowed-inside`
   * or filtered out by `disallowed`. Use `"no-markdown-equivalent"` to allow every
   * element Markdown has no syntax for. Also accepted as `allowed-elements`.
   *
   * @default []
   */
  allowed_elements?: string[];
  /**
   * Elements whose contents are permitted whatever tags appear inside them.
   *
   * Everything from an element's opening tag through its matching closing tag is
   * left alone, the tags of the element itself included. An element that cannot
   * hold content (`<br>`, `<img>`, and the other void elements) holds nothing, so
   * naming one here permits nothing; name it in `allowed` instead.
   *
   * @default []
   */
  'allowed-inside'?: string[];
  /**
   * Elements whose contents are permitted whatever tags appear inside them.
   *
   * Everything from an element's opening tag through its matching closing tag is
   * left alone, the tags of the element itself included. An element that cannot
   * hold content (`<br>`, `<img>`, and the other void elements) holds nothing, so
   * naming one here permits nothing; name it in `allowed` instead.
   *
   * @default []
   */
  allowed_inside?: string[];
  /**
   * Style for converting `<br>` tags to Markdown line breaks.
   * - "trailing-spaces": Two spaces + newline (CommonMark standard, default)
   * - "backslash": Backslash + newline (Pandoc/extended markdown). One of `trailing-spaces`, `backslash`.
   *
   * @default "trailing-spaces"
   */
  'br-style'?: 'trailing-spaces' | 'backslash';
  /**
   * Style for converting `<br>` tags to Markdown line breaks.
   * - "trailing-spaces": Two spaces + newline (CommonMark standard, default)
   * - "backslash": Backslash + newline (Pandoc/extended markdown). One of `trailing-spaces`, `backslash`.
   *
   * @default "trailing-spaces"
   */
  br_style?: 'trailing-spaces' | 'backslash';
  /**
   * List of HTML tags that are explicitly disallowed.
   * When set, only these tags will trigger warnings (allowlist mode is disabled).
   * Use `"gfm"` as a special value to use GFM's security-filtered tags.
   *
   * @default []
   */
  'disallowed-elements'?: string[];
  /**
   * List of HTML tags that are explicitly disallowed.
   * When set, only these tags will trigger warnings (allowlist mode is disabled).
   * Use `"gfm"` as a special value to use GFM's security-filtered tags.
   *
   * @default []
   */
  disallowed_elements?: string[];
  /**
   * Extra attributes that may be dropped when `fix-mode = "relaxed"`.
   * These attributes are not representable in Markdown link/image syntax.
   *
   * @default ["target","rel","width","height","align","class","id","style"]
   */
  'drop-attributes'?: string[];
  /**
   * Extra attributes that may be dropped when `fix-mode = "relaxed"`.
   * These attributes are not representable in Markdown link/image syntax.
   *
   * @default ["target","rel","width","height","align","class","id","style"]
   */
  drop_attributes?: string[];
  /**
   * Enable auto-fix to convert simple HTML tags to Markdown equivalents.
   * When enabled, tags like `<em>`, `<strong>`, `<code>`, `<br>`, `<hr>` are converted.
   * Tags with attributes or complex nesting are not auto-fixed.
   * Default: false (opt-in like MD036)
   *
   * @default false
   */
  fix?: boolean;
  /**
   * Attribute handling mode for auto-fix.
   * - conservative: current safe behavior (default)
   * - relaxed: allow dropping configured attributes during conversion. One of `conservative`, `relaxed`.
   *
   * @default "conservative"
   */
  'fix-mode'?: 'conservative' | 'relaxed';
  /**
   * Attribute handling mode for auto-fix.
   * - conservative: current safe behavior (default)
   * - relaxed: allow dropping configured attributes during conversion. One of `conservative`, `relaxed`.
   *
   * @default "conservative"
   */
  fix_mode?: 'conservative' | 'relaxed';
  /**
   * Wrapper elements that may be stripped when `fix-mode = "relaxed"`.
   * Wrapper stripping is applied only when the wrapper's inner content no
   * longer contains HTML tags.
   *
   * @default ["p"]
   */
  'strip-wrapper-elements'?: string[];
  /**
   * Wrapper elements that may be stripped when `fix-mode = "relaxed"`.
   * Wrapper stripping is applied only when the wrapper's inner content no
   * longer contains HTML tags.
   *
   * @default ["p"]
   */
  strip_wrapper_elements?: string[];
  /**
   * HTML elements explicitly permitted inside GFM table cells.
   *
   * Mirrors markdownlint's `table_allowed_elements`. The semantics
   * distinguish three states:
   * - `None` (unset): in-table tags fall back to the `allowed` list.
   * - `Some(vec![])`: no tags are permitted inside table cells, even
   *   ones present in `allowed`.
   * - `Some([...])`: only the listed tags are permitted inside table
   *   cells; `allowed` is ignored for in-table contexts.
   *
   * The keyword `"no-markdown-equivalent"` permits the elements Markdown has no
   * syntax for.
   *
   * Tags outside GFM tables are never affected by this option.
   */
  'table-allowed-elements'?: string[];
  /**
   * HTML elements explicitly permitted inside GFM table cells.
   *
   * Mirrors markdownlint's `table_allowed_elements`. The semantics
   * distinguish three states:
   * - `None` (unset): in-table tags fall back to the `allowed` list.
   * - `Some(vec![])`: no tags are permitted inside table cells, even
   *   ones present in `allowed`.
   * - `Some([...])`: only the listed tags are permitted inside table
   *   cells; `allowed` is ignored for in-table contexts.
   *
   * The keyword `"no-markdown-equivalent"` permits the elements Markdown has no
   * syntax for.
   *
   * Tags outside GFM tables are never affected by this option.
   */
  table_allowed_elements?: string[];
  /**
   * HTML elements allowed to stay in the document, e.g. `["details", "summary"]`.
   *
   * Anything not listed here is reported, unless it is named in `allowed-inside`
   * or filtered out by `disallowed`. Use `"no-markdown-equivalent"` to allow every
   * element Markdown has no syntax for. Also accepted as `allowed-elements`.
   *
   * @default []
   */
  allowed?: string[];
  /**
   * List of HTML tags that are explicitly disallowed.
   * When set, only these tags will trigger warnings (allowlist mode is disabled).
   * Use `"gfm"` as a special value to use GFM's security-filtered tags.
   *
   * @default []
   */
  disallowed?: string[];
  /**
   * HTML elements explicitly permitted inside GFM table cells.
   *
   * Mirrors markdownlint's `table_allowed_elements`. The semantics
   * distinguish three states:
   * - `None` (unset): in-table tags fall back to the `allowed` list.
   * - `Some(vec![])`: no tags are permitted inside table cells, even
   *   ones present in `allowed`.
   * - `Some([...])`: only the listed tags are permitted inside table
   *   cells; `allowed` is ignored for in-table contexts.
   *
   * The keyword `"no-markdown-equivalent"` permits the elements Markdown has no
   * syntax for.
   *
   * Tags outside GFM tables are never affected by this option.
   */
  'table-allowed'?: string[];
  /**
   * HTML elements explicitly permitted inside GFM table cells.
   *
   * Mirrors markdownlint's `table_allowed_elements`. The semantics
   * distinguish three states:
   * - `None` (unset): in-table tags fall back to the `allowed` list.
   * - `Some(vec![])`: no tags are permitted inside table cells, even
   *   ones present in `allowed`.
   * - `Some([...])`: only the listed tags are permitted inside table
   *   cells; `allowed` is ignored for in-table contexts.
   *
   * The keyword `"no-markdown-equivalent"` permits the elements Markdown has no
   * syntax for.
   *
   * Tags outside GFM tables are never affected by this option.
   */
  table_allowed?: string[];
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * No bare URLs - wrap URLs in angle brackets
 */
export interface MD034 {
  /**
   * End a bare URL or XMPP URI right before full-width or CJK punctuation
   * (`、`, `。`, `）` and others) instead of running on through it. Off by
   * default: the same punctuation can be part of an internationalized URL,
   * and cutting it there would change where an existing bare link points.
   *
   * @default false
   */
  'cjk-punctuation'?: boolean;
  /**
   * End a bare URL or XMPP URI right before full-width or CJK punctuation
   * (`、`, `。`, `）` and others) instead of running on through it. Off by
   * default: the same punctuation can be part of an internationalized URL,
   * and cutting it there would change where an existing bare link points.
   *
   * @default false
   */
  cjk_punctuation?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Horizontal rule style
 */
export interface MD035 {
  /**
   * The divider to use throughout, written as it appears in the document, or
   * `consistent` (default) for the one the document already uses most.
   *
   * @default "consistent"
   */
  style?: 'consistent' | '---' | '***' | '___' | '- - -' | '* * *' | '_ _ _' | (string & {});
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Emphasis should not be used instead of a heading
 */
export interface MD036 {
  /**
   * Enable auto-fix to convert emphasis-as-heading to real headings.
   * Defaults to false: converting emphasis to a heading is a meaning change
   * the linter cannot verify (a standalone emphasized line may be a bold
   * name, filename, or label rather than a heading), so `rumdl fmt` only
   * rewrites when this is set to true. `check()` still warns either way.
   *
   * @default false
   */
  fix?: boolean;
  /**
   * Heading level (1-6) to use when auto-fixing.
   * Default: 2 (## Heading)
   * Invalid values (0 or >6) produce a config validation error.
   *
   * @default 2
   */
  'heading-level'?: number;
  /**
   * Heading level (1-6) to use when auto-fixing.
   * Default: 2 (## Heading)
   * Invalid values (0 or >6) produce a config validation error.
   *
   * @default 2
   */
  heading_level?: number;
  /**
   * Heading style to use when auto-fixing.
   * Default: "atx" (## Heading). One of `atx`.
   *
   * @default "atx"
   */
  'heading-style'?: 'atx';
  /**
   * Heading style to use when auto-fixing.
   * Default: "atx" (## Heading). One of `atx`.
   *
   * @default "atx"
   */
  heading_style?: 'atx';
  /**
   * Punctuation characters that indicate emphasis is not being used as a heading.
   * If the emphasized text ends with one of these characters, it won't be flagged.
   * Default: ".,;:!?" - common trailing punctuation indicates a phrase, not a heading
   * Set to empty string to flag all emphasis-only lines
   *
   * @default ".,;:!?"
   */
  punctuation?: string;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Spaces inside emphasis markers
 */
export interface MD037 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Spaces inside code span elements
 */
export interface MD038 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Spaces inside link text
 */
export interface MD039 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Code blocks should have a language specified
 */
export interface MD040 {
  /**
   * Only allow these languages (empty = allow all)
   * Uses Linguist canonical language names (case-insensitive)
   *
   * @default []
   */
  'allowed-languages'?: string[];
  /**
   * Only allow these languages (empty = allow all)
   * Uses Linguist canonical language names (case-insensitive)
   *
   * @default []
   */
  allowed_languages?: string[];
  /**
   * Languages Linguist does not know that this project uses anyway
   * Matched against fence labels case-insensitively
   *
   * @default []
   */
  'custom-languages'?: string[];
  /**
   * Languages Linguist does not know that this project uses anyway
   * Matched against fence labels case-insensitively
   *
   * @default []
   */
  custom_languages?: string[];
  /**
   * Block these languages (ignored if allowed_languages is non-empty)
   * Uses Linguist canonical language names (case-insensitive)
   *
   * @default []
   */
  'disallowed-languages'?: string[];
  /**
   * Block these languages (ignored if allowed_languages is non-empty)
   * Uses Linguist canonical language names (case-insensitive)
   *
   * @default []
   */
  disallowed_languages?: string[];
  /**
   * Override preferred label for specific languages
   * Keys: Linguist canonical names (case-insensitive), Values: preferred alias
   *
   * @default {}
   */
  'preferred-aliases'?: {
    [k: string]: string | undefined;
  };
  /**
   * Override preferred label for specific languages
   * Keys: Linguist canonical names (case-insensitive), Values: preferred alias
   *
   * @default {}
   */
  preferred_aliases?: {
    [k: string]: string | undefined;
  };
  /**
   * Language normalization style. One of `disabled`, `consistent`.
   *
   * @default "disabled"
   */
  style?: 'disabled' | 'consistent';
  /**
   * Action for unknown language labels not in Linguist. One of `ignore`, `warn`, `error`.
   *
   * @default "ignore"
   */
  'unknown-language-action'?: 'ignore' | 'warn' | 'error';
  /**
   * Action for unknown language labels not in Linguist. One of `ignore`, `warn`, `error`.
   *
   * @default "ignore"
   */
  unknown_language_action?: 'ignore' | 'warn' | 'error';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * First line in file should be a top level heading
 */
export interface MD041 {
  /**
   * Allow content before the first heading (default: false)
   * When enabled, the rule checks the level of the document's first top-level
   * heading instead of requiring the document to open with one. A document with
   * no top-level heading is not flagged.
   *
   * @default false
   */
  'allow-preamble'?: boolean;
  /**
   * Allow content before the first heading (default: false)
   * When enabled, the rule checks the level of the document's first top-level
   * heading instead of requiring the document to open with one. A document with
   * no top-level heading is not flagged.
   *
   * @default false
   */
  allow_preamble?: boolean;
  /**
   * Enable auto-fix for MD041 (default: false)
   * When enabled, `rumdl check --fix` will:
   * - Rewrite headings to the correct level if the first content is a heading with wrong level
   * - Move the first heading above preamble (blank lines, HTML comments) if safe
   *
   * @default false
   */
  fix?: boolean;
  /**
   * Field name or regular expression for the front matter title (default: "title").
   * An empty string disables front matter title detection.
   *
   * @default "title"
   */
  'front-matter-title'?: string;
  /**
   * Field name or regular expression for the front matter title (default: "title").
   * An empty string disables front matter title detection.
   *
   * @default "title"
   */
  front_matter_title?: string;
  /**
   * Regular expression matched against each front matter line.
   * Takes precedence over a non-empty front-matter-title setting.
   */
  'front-matter-title-pattern'?: string;
  /**
   * Regular expression matched against each front matter line.
   * Takes precedence over a non-empty front-matter-title setting.
   */
  front_matter_title_pattern?: string;
  /**
   * The required heading level (default: 1)
   *
   * @default 1
   */
  level?: number;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * No empty links
 */
export interface MD042 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Required heading structure
 */
export interface MD043 {
  /**
   * Required heading patterns
   *
   * @default []
   */
  headings?: string[];
  /**
   * Case-sensitive matching (default: false)
   *
   * @default false
   */
  'match-case'?: boolean;
  /**
   * Case-sensitive matching (default: false)
   *
   * @default false
   */
  match_case?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Proper names should have the correct capitalization
 */
export interface MD044 {
  /**
   * Check fenced and indented code blocks too. Off by default, because code
   * often contains identifiers that intentionally differ from the prose spelling.
   *
   * @default false
   */
  'code-blocks'?: boolean;
  /**
   * Check fenced and indented code blocks too. Off by default, because code
   * often contains identifiers that intentionally differ from the prose spelling.
   *
   * @default false
   */
  code_blocks?: boolean;
  /**
   * Check the text inside HTML comments.
   *
   * @default true
   */
  'html-comments'?: boolean;
  /**
   * Check the text inside HTML comments.
   *
   * @default true
   */
  html_comments?: boolean;
  /**
   * Check the text inside HTML elements.
   *
   * @default true
   */
  'html-elements'?: boolean;
  /**
   * Check the text inside HTML elements.
   *
   * @default true
   */
  html_elements?: boolean;
  /**
   * Top-level frontmatter keys whose values are not checked. Matched
   * case-insensitively. A parent key excludes its whole subtree.
   *
   * @default []
   */
  'ignore-frontmatter-fields'?: string[];
  /**
   * Top-level frontmatter keys whose values are not checked. Matched
   * case-insensitively. A parent key excludes its whole subtree.
   *
   * @default []
   */
  ignore_frontmatter_fields?: string[];
  /**
   * Names with the capitalization they should always have, e.g.
   * `["JavaScript", "GitHub", "Node.js"]`. Every other spelling of the same name
   * in the document is reported.
   *
   * @default []
   */
  names?: string[];
  /**
   * Require configured names to occupy a whole prose token. In addition to
   * Unicode letters and numbers, internal runs of `-` and `_` join the
   * surrounding identifier components unless parsed as Markdown emphasis.
   *
   * @default false
   */
  'whole-words'?: boolean;
  /**
   * Require configured names to occupy a whole prose token. In addition to
   * Unicode letters and numbers, internal runs of `-` and `_` join the
   * surrounding identifier components unless parsed as Markdown emphasis.
   *
   * @default false
   */
  whole_words?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Images should have alternate text (alt text)
 */
export interface MD045 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Code blocks should use a consistent style
 */
export interface MD046 {
  /**
   * The style for code blocks (MD046). One of `consistent`, `indented`, `fenced`.
   *
   * @default "consistent"
   */
  style?: 'consistent' | 'indented' | 'fenced' | (string & {});
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Files should end with a single newline character
 */
export interface MD047 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Code fence style should be consistent
 */
export interface MD048 {
  /**
   * The style for code fence markers (MD048). One of `consistent`, `backtick`, `tilde`.
   *
   * @default "consistent"
   */
  style?: 'consistent' | 'backtick' | 'tilde' | (string & {});
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Emphasis style should be consistent
 */
export interface MD049 {
  /**
   * The style for emphasis (MD049). One of `consistent`, `asterisk`, `underscore`.
   *
   * @default "consistent"
   */
  style?: 'consistent' | 'asterisk' | 'underscore' | (string & {});
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Strong emphasis style should be consistent
 */
export interface MD050 {
  /**
   * The style for strong emphasis (MD050). One of `consistent`, `asterisk`, `underscore`.
   *
   * @default "consistent"
   */
  style?: 'consistent' | 'asterisk' | 'underscore' | (string & {});
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Link fragments should reference valid headings
 */
export interface MD051 {
  /**
   * Anchor generation style to match the target platform. One of `github`, `forgejo`, `kramdown-gfm`, `kramdown`, `python-markdown`.
   *
   * @default "github"
   */
  'anchor-style'?:
    | 'github'
    | 'forgejo'
    | 'jekyll'
    | 'kramdown-gfm'
    | 'kramdown_gfm'
    | 'kramdown'
    | 'mkdocs'
    | 'python-markdown'
    | 'python_markdown';
  /**
   * Anchor generation style to match the target platform. One of `github`, `forgejo`, `kramdown-gfm`, `kramdown`, `python-markdown`.
   *
   * @default "github"
   */
  anchor_style?:
    | 'github'
    | 'forgejo'
    | 'jekyll'
    | 'kramdown-gfm'
    | 'kramdown_gfm'
    | 'kramdown'
    | 'mkdocs'
    | 'python-markdown'
    | 'python_markdown';
  /**
   * Also check fragments in path-shaped frontmatter values.
   *
   * Off by default, because frontmatter has no syntax marking a value as a
   * link: a path-shaped value is only a guess at one. Static-site generators
   * also resolve frontmatter paths from the site root rather than the
   * document's own directory, so checking them like body links reports
   * working paths as broken.
   *
   * Enable it for projects whose frontmatter links really are relative to
   * the document, and use `ignore-frontmatter-fields` for the keys that are
   * not.
   *
   * Example:
   * ```toml
   * [MD051]
   * check-frontmatter = true
   * ignore-frontmatter-fields = ["image", "cover"]
   * ```
   *
   * @default false
   */
  'check-frontmatter'?: boolean;
  /**
   * Also check fragments in path-shaped frontmatter values.
   *
   * Off by default, because frontmatter has no syntax marking a value as a
   * link: a path-shaped value is only a guess at one. Static-site generators
   * also resolve frontmatter paths from the site root rather than the
   * document's own directory, so checking them like body links reports
   * working paths as broken.
   *
   * Enable it for projects whose frontmatter links really are relative to
   * the document, and use `ignore-frontmatter-fields` for the keys that are
   * not.
   *
   * Example:
   * ```toml
   * [MD051]
   * check-frontmatter = true
   * ignore-frontmatter-fields = ["image", "cover"]
   * ```
   *
   * @default false
   */
  check_frontmatter?: boolean;
  /**
   * Also check the fragments of inline links written inside HTML comments.
   *
   * Off by default: a comment is not rendered, so a link in one is not a
   * link the reader can follow. A `#heading` link resolves against this
   * document's headings and a `file.md#heading` link against the other
   * file's, as a link in the text does. A heading written inside a comment
   * is never an anchor. Only inline links are read; images, autolinks,
   * reference links and linter directive comments are not, and nothing
   * inside a comment is ever rewritten.
   *
   * Example:
   * ```toml
   * [MD051]
   * html-comments = true
   * ```
   *
   * @default false
   */
  'html-comments'?: boolean;
  /**
   * Also check the fragments of inline links written inside HTML comments.
   *
   * Off by default: a comment is not rendered, so a link in one is not a
   * link the reader can follow. A `#heading` link resolves against this
   * document's headings and a `file.md#heading` link against the other
   * file's, as a link in the text does. A heading written inside a comment
   * is never an anchor. Only inline links are read; images, autolinks,
   * reference links and linter directive comments are not, and nothing
   * inside a comment is ever rewritten.
   *
   * Example:
   * ```toml
   * [MD051]
   * html-comments = true
   * ```
   *
   * @default false
   */
  html_comments?: boolean;
  /**
   * Match link fragments against headings case-insensitively.
   *
   * rumdl defaults to `true` (permissive matching), which deviates from
   * markdownlint's default of `false`. Set this to `false` for strict
   * markdownlint parity.
   *
   * @default true
   */
  'ignore-case'?: boolean;
  /**
   * Match link fragments against headings case-insensitively.
   *
   * rumdl defaults to `true` (permissive matching), which deviates from
   * markdownlint's default of `false`. Set this to `false` for strict
   * markdownlint parity.
   *
   * @default true
   */
  ignore_case?: boolean;
  /**
   * Top-level frontmatter keys whose values are not checked. Matched
   * case-insensitively. A parent key excludes its whole subtree. Applies
   * only when `check-frontmatter` is enabled.
   *
   * @default []
   */
  'ignore-frontmatter-fields'?: string[];
  /**
   * Top-level frontmatter keys whose values are not checked. Matched
   * case-insensitively. A parent key excludes its whole subtree. Applies
   * only when `check-frontmatter` is enabled.
   *
   * @default []
   */
  ignore_frontmatter_fields?: string[];
  /**
   * Optional regex applied to the fragment text (without the leading `#`).
   * Fragments that match are skipped — useful for runtime-generated anchors
   * (e.g., footnote IDs) that aren't visible to the linter.
   */
  'ignored-pattern'?: string;
  /**
   * Optional regex applied to the fragment text (without the leading `#`).
   * Fragments that match are skipped — useful for runtime-generated anchors
   * (e.g., footnote IDs) that aren't visible to the linter.
   */
  ignored_pattern?: string;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Reference links and images should use a reference that exists
 */
export interface MD052 {
  /**
   * Additional reference names to ignore when checking for undefined references.
   *
   * Default: [] (empty)
   *
   * Use this to specify project-specific type names, identifiers, or other
   * bracketed text that should not be flagged as undefined references.
   *
   * Example:
   * ```toml
   * [MD052]
   * ignore = ["Vec", "HashMap", "Option", "Result"]
   * ```
   *
   * This performs case-insensitive matching (e.g., "Vec" matches `[vec]`, `[Vec]`, `[VEC]`).
   *
   * @default []
   */
  ignore?: string[];
  /**
   * Whether to check shortcut reference syntax `[text]`.
   *
   * Default: false (matches markdownlint behavior)
   *
   * When false (default), only full (`[text][ref]`) and collapsed (`[text][]`)
   * reference syntax is checked. Shortcut syntax `[text]` is ambiguous because
   * it could be a shortcut reference link OR just text in brackets.
   *
   * When true, shortcut syntax is also checked, which may produce false positives
   * for bracketed text that is not intended to be a reference link.
   *
   * @default false
   */
  'shortcut-syntax'?: boolean;
  /**
   * Whether to check shortcut reference syntax `[text]`.
   *
   * Default: false (matches markdownlint behavior)
   *
   * When false (default), only full (`[text][ref]`) and collapsed (`[text][]`)
   * reference syntax is checked. Shortcut syntax `[text]` is ambiguous because
   * it could be a shortcut reference link OR just text in brackets.
   *
   * When true, shortcut syntax is also checked, which may produce false positives
   * for bracketed text that is not intended to be a reference link.
   *
   * @default false
   */
  shortcut_syntax?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Link and image reference definitions should be needed
 */
export interface MD053 {
  /**
   * List of reference names to keep even if unused
   *
   * @default []
   */
  'ignored-definitions'?: string[];
  /**
   * List of reference names to keep even if unused
   *
   * @default []
   */
  ignored_definitions?: string[];
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Link and image style should be consistent
 */
export interface MD054 {
  /**
   * Allows bare URLs in angle brackets: `<https://example.com>`.
   *
   * @default true
   */
  autolink?: boolean;
  /**
   * Allows collapsed references whose label matches the link text: `[text][]`.
   *
   * @default true
   */
  collapsed?: boolean;
  /**
   * Allows full references with a separate definition: `[text][label]`.
   *
   * @default true
   */
  full?: boolean;
  /**
   * Allows direct links and images: `[text](url)` and `![alt](url)`.
   *
   * @default true
   */
  inline?: boolean;
  /**
   * Ordered preference for the auto-fix target style. Accepts a scalar (one
   * style) or a list (priority order). The default `auto` selects the
   * best-fitting style for the source. See `PreferredStyles` docs for the
   * list semantics, including `auto` as a wildcard fallback entry.
   *
   * @default "auto"
   */
  'preferred-style'?:
    /**
     * One target style for the auto-fix conversion.
     *
     * `Auto` is a meta-value that expands to a source-aware default ordering. The
     * six concrete variants are the six MD054 link/image styles. One of `full`, `collapsed`, `shortcut`, `inline`, `autolink`, `url-inline`, `auto`.
     */
    | ('full' | 'collapsed' | 'shortcut' | 'inline' | 'autolink' | 'url-inline' | 'url_inline' | 'auto')
    | [
        'full' | 'collapsed' | 'shortcut' | 'inline' | 'autolink' | 'url-inline' | 'url_inline' | 'auto',
        ...('full' | 'collapsed' | 'shortcut' | 'inline' | 'autolink' | 'url-inline' | 'url_inline' | 'auto')[]
      ];
  /**
   * Ordered preference for the auto-fix target style. Accepts a scalar (one
   * style) or a list (priority order). The default `auto` selects the
   * best-fitting style for the source. See `PreferredStyles` docs for the
   * list semantics, including `auto` as a wildcard fallback entry.
   *
   * @default "auto"
   */
  preferred_style?:
    /**
     * One target style for the auto-fix conversion.
     *
     * `Auto` is a meta-value that expands to a source-aware default ordering. The
     * six concrete variants are the six MD054 link/image styles. One of `full`, `collapsed`, `shortcut`, `inline`, `autolink`, `url-inline`, `auto`.
     */
    | ('full' | 'collapsed' | 'shortcut' | 'inline' | 'autolink' | 'url-inline' | 'url_inline' | 'auto')
    | [
        'full' | 'collapsed' | 'shortcut' | 'inline' | 'autolink' | 'url-inline' | 'url_inline' | 'auto',
        ...('full' | 'collapsed' | 'shortcut' | 'inline' | 'autolink' | 'url-inline' | 'url_inline' | 'auto')[]
      ];
  /**
   * Allows shortcut references, where the text is the label: `[text]`.
   *
   * @default true
   */
  shortcut?: boolean;
  /**
   * Allows the URL as both text and destination: `[https://example.com](https://example.com)`.
   *
   * @default true
   */
  'url-inline'?: boolean;
  /**
   * Allows the URL as both text and destination: `[https://example.com](https://example.com)`.
   *
   * @default true
   */
  url_inline?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Table pipe style should be consistent
 */
export interface MD055 {
  /**
   * Pipe style every row must use: `consistent` (the most common style in each
   * table), `leading-and-trailing`, `no-leading-or-trailing`, `trailing-only` or
   * `leading-only`. One of `consistent`, `leading-and-trailing`, `no-leading-or-trailing`, `leading-only`, `trailing-only`.
   *
   * @default "consistent"
   */
  style?:
    'consistent' | 'leading-and-trailing' | 'no-leading-or-trailing' | 'leading-only' | 'trailing-only' | (string & {});
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Table column count should be consistent
 */
export interface MD056 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Relative links should point to existing files
 */
export interface MD057 {
  /**
   * How to handle absolute links (paths starting with /)
   * - "ignore" (default): Skip validation for absolute links
   * - "warn": Report a warning for absolute links
   * - "relative-to-docs" or "relative_to_docs": Resolve relative to MkDocs docs_dir and validate
   * - "relative-to-roots" or "relative_to_roots": Resolve relative to one or more configured root directories. One of `ignore`, `warn`, `relative_to_docs`, `relative_to_roots`.
   *
   * @default "ignore"
   */
  'absolute-links'?:
    'ignore' | 'warn' | 'relative-to-docs' | 'relative_to_docs' | 'relative-to-roots' | 'relative_to_roots';
  /**
   * How to handle absolute links (paths starting with /)
   * - "ignore" (default): Skip validation for absolute links
   * - "warn": Report a warning for absolute links
   * - "relative-to-docs" or "relative_to_docs": Resolve relative to MkDocs docs_dir and validate
   * - "relative-to-roots" or "relative_to_roots": Resolve relative to one or more configured root directories. One of `ignore`, `warn`, `relative_to_docs`, `relative_to_roots`.
   *
   * @default "ignore"
   */
  absolute_links?:
    'ignore' | 'warn' | 'relative-to-docs' | 'relative_to_docs' | 'relative-to-roots' | 'relative_to_roots';
  /**
   * Also check path-shaped values in the document's frontmatter.
   *
   * Off by default, because frontmatter has no syntax marking a value as a
   * link: a path-shaped value is only a guess at one. Static-site generators
   * also resolve frontmatter paths from the site root rather than the
   * document's own directory, so checking them like body links reports
   * working paths as broken.
   *
   * Enable it for projects whose frontmatter paths really are relative to
   * the document, and use `ignore-frontmatter-fields` for the keys that are
   * not.
   *
   * Example:
   * ```toml
   * [MD057]
   * check-frontmatter = true
   * ignore-frontmatter-fields = ["image", "cover"]
   * ```
   *
   * @default false
   */
  'check-frontmatter'?: boolean;
  /**
   * Also check path-shaped values in the document's frontmatter.
   *
   * Off by default, because frontmatter has no syntax marking a value as a
   * link: a path-shaped value is only a guess at one. Static-site generators
   * also resolve frontmatter paths from the site root rather than the
   * document's own directory, so checking them like body links reports
   * working paths as broken.
   *
   * Enable it for projects whose frontmatter paths really are relative to
   * the document, and use `ignore-frontmatter-fields` for the keys that are
   * not.
   *
   * Example:
   * ```toml
   * [MD057]
   * check-frontmatter = true
   * ignore-frontmatter-fields = ["image", "cover"]
   * ```
   *
   * @default false
   */
  check_frontmatter?: boolean;
  /**
   * Warn when relative links contain unnecessary path traversal.
   * When enabled, `../sub_dir/file.md` from within `sub_dir/` warns
   * and suggests the shorter equivalent `file.md`.
   *
   * @default false
   */
  'compact-paths'?: boolean;
  /**
   * Warn when relative links contain unnecessary path traversal.
   * When enabled, `../sub_dir/file.md` from within `sub_dir/` warns
   * and suggests the shorter equivalent `file.md`.
   *
   * @default false
   */
  compact_paths?: boolean;
  /**
   * Also check inline links written inside HTML comments.
   *
   * Off by default: a comment is not rendered, so a link in one is not a
   * link the reader can follow. Enable it for projects that keep links in
   * comments to bring back later or to hand to another tool, and want them
   * kept valid. Only inline links are read (`[text](path)`); images,
   * autolinks, reference links and linter directive comments are not.
   * Nothing inside a comment is ever rewritten.
   *
   * Example:
   * ```toml
   * [MD057]
   * html-comments = true
   * ```
   *
   * @default false
   */
  'html-comments'?: boolean;
  /**
   * Also check inline links written inside HTML comments.
   *
   * Off by default: a comment is not rendered, so a link in one is not a
   * link the reader can follow. Enable it for projects that keep links in
   * comments to bring back later or to hand to another tool, and want them
   * kept valid. Only inline links are read (`[text](path)`); images,
   * autolinks, reference links and linter directive comments are not.
   * Nothing inside a comment is ever rewritten.
   *
   * Example:
   * ```toml
   * [MD057]
   * html-comments = true
   * ```
   *
   * @default false
   */
  html_comments?: boolean;
  /**
   * Top-level frontmatter keys whose values are not checked. Matched
   * case-insensitively. A parent key excludes its whole subtree. Applies
   * only when `check-frontmatter` is enabled.
   *
   * @default []
   */
  'ignore-frontmatter-fields'?: string[];
  /**
   * Top-level frontmatter keys whose values are not checked. Matched
   * case-insensitively. A parent key excludes its whole subtree. Applies
   * only when `check-frontmatter` is enabled.
   *
   * @default []
   */
  ignore_frontmatter_fields?: string[];
  /**
   * Regular expressions for link destinations that are not validated.
   *
   * A destination matching any pattern is skipped: it is never reported as
   * missing, and `compact-paths` and `self-referential-links` do not read
   * it. Use it for destinations a site generator or extension resolves
   * itself, such as `$site:posts/index.html` or `$ref:second-post.md`.
   *
   * A pattern is matched anywhere in the destination (anchor it with `^`
   * and `$`), against the destination as written: after Markdown escapes
   * are resolved, but before percent-decoding, and with any `?query` and
   * `#fragment` still attached. It applies to inline links, images,
   * reference definitions, and to HTML-comment links and frontmatter
   * values when those are checked. A pattern that is not a valid regular
   * expression is reported and ignored, so it never hides a link.
   *
   * Example:
   * ```toml
   * [MD057]
   * ignore-patterns = ['^\$(site|ref):']
   * ```
   *
   * @default []
   */
  'ignore-patterns'?: string[];
  /**
   * Regular expressions for link destinations that are not validated.
   *
   * A destination matching any pattern is skipped: it is never reported as
   * missing, and `compact-paths` and `self-referential-links` do not read
   * it. Use it for destinations a site generator or extension resolves
   * itself, such as `$site:posts/index.html` or `$ref:second-post.md`.
   *
   * A pattern is matched anywhere in the destination (anchor it with `^`
   * and `$`), against the destination as written: after Markdown escapes
   * are resolved, but before percent-decoding, and with any `?query` and
   * `#fragment` still attached. It applies to inline links, images,
   * reference definitions, and to HTML-comment links and frontmatter
   * values when those are checked. A pattern that is not a valid regular
   * expression is reported and ignored, so it never hides a link.
   *
   * Example:
   * ```toml
   * [MD057]
   * ignore-patterns = ['^\$(site|ref):']
   * ```
   *
   * @default []
   */
  ignore_patterns?: string[];
  /**
   * Root directories used when `absolute-links = "relative_to_roots"`.
   *
   * Absolute links are resolved against each configured root in order, then
   * against the project root as an implicit fallback. The first root under
   * which the target file exists passes the check. A warning is emitted only
   * when no resolution finds the file.
   *
   * The implicit project-root fallback supports both link styles in the same
   * project without extra configuration: `/foo.md` (relative to a configured
   * root) and `/content/en/foo.md` (literal path from the project root).
   *
   * Paths are resolved relative to the project root when not absolute.
   * Trailing slashes are normalized automatically.
   *
   * When `roots` is empty, absolute links are validated against the project
   * root only — useful for single-root projects where every absolute link
   * resolves directly from the project root.
   *
   * Example:
   * ```toml
   * [MD057]
   * absolute-links = "relative_to_roots"
   * roots = ["content/en", "content/zh-cn"]
   * ```
   *
   * @default []
   */
  roots?: string[];
  /**
   * Additional directories to search when a relative link is not found
   * relative to the file's directory.
   *
   * Paths are resolved relative to the project root (where `.rumdl.toml` or
   * `pyproject.toml` is found), or relative to the current working directory.
   *
   * For Obsidian users: the attachment folder is auto-detected from
   * `.obsidian/app.json` when `flavor = "obsidian"` is set, so this option
   * is typically not needed. Use it for custom setups or non-Obsidian tools.
   *
   * Example:
   * ```toml
   * [MD057]
   * search-paths = ["assets", "images", "attachments"]
   * ```
   *
   * @default []
   */
  'search-paths'?: string[];
  /**
   * Additional directories to search when a relative link is not found
   * relative to the file's directory.
   *
   * Paths are resolved relative to the project root (where `.rumdl.toml` or
   * `pyproject.toml` is found), or relative to the current working directory.
   *
   * For Obsidian users: the attachment folder is auto-detected from
   * `.obsidian/app.json` when `flavor = "obsidian"` is set, so this option
   * is typically not needed. Use it for custom setups or non-Obsidian tools.
   *
   * Example:
   * ```toml
   * [MD057]
   * search-paths = ["assets", "images", "attachments"]
   * ```
   *
   * @default []
   */
  search_paths?: string[];
  /**
   * Warn when a relative link points at the file it is written in.
   *
   * Following such a link reloads the page the reader is already on. When
   * the link carries a fragment, `file.md#section` from within `file.md`
   * warns and suggests `#section`, which reaches the same heading without
   * the reload. A link to the whole file has no equivalent shorter form, so
   * it is reported without a fix.
   *
   * @default false
   */
  'self-referential-links'?: boolean;
  /**
   * Warn when a relative link points at the file it is written in.
   *
   * Following such a link reloads the page the reader is already on. When
   * the link carries a fragment, `file.md#section` from within `file.md`
   * warns and suggests `#section`, which reaches the same heading without
   * the reload. A link to the whole file has no equivalent shorter form, so
   * it is reported without a fix.
   *
   * @default false
   */
  self_referential_links?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Tables should be surrounded by blank lines
 */
export interface MD058 {
  /**
   * Whether to require blank lines around tables inside list items.
   *
   * @default true
   */
  'list-items'?: boolean;
  /**
   * Whether to require blank lines around tables inside list items.
   *
   * @default true
   */
  list_items?: boolean;
  /**
   * Minimum number of blank lines after tables
   *
   * @default 1
   */
  'minimum-after'?: number;
  /**
   * Minimum number of blank lines after tables
   *
   * @default 1
   */
  minimum_after?: number;
  /**
   * Minimum number of blank lines before tables
   *
   * @default 1
   */
  'minimum-before'?: number;
  /**
   * Minimum number of blank lines before tables
   *
   * @default 1
   */
  minimum_before?: number;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Link text should be descriptive
 */
export interface MD059 {
  /**
   * List of prohibited link text phrases (case-insensitive)
   *
   * @default ["click here","here","link","more"]
   */
  'prohibited-texts'?: string[];
  /**
   * List of prohibited link text phrases (case-insensitive)
   *
   * @default ["click here","here","link","more"]
   */
  prohibited_texts?: string[];
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Table columns should be consistently aligned
 */
export interface MD060 {
  /**
   * Pads the delimiter row's dashes to match header column widths under
   * `compact` and `tight` styles.
   *
   * - `false` (default): delimiter cells use the minimum dash count.
   * - `true`: delimiter pipe positions align with header pipe positions;
   *   body rows remain compact/tight and are not padded.
   *
   * No effect under `aligned` / `aligned-no-space` (those styles already
   * align the delimiter row by construction), except when a table exceeds
   * `max-width` and auto-compacts: the effective output style is then
   * `compact`, so the delimiter row is aligned to the header column widths.
   *
   * Mirrors markdownlint MD060's `aligned_delimiter` option; the snake_case
   * alias is accepted for cross-tool compatibility.
   *
   * @default false
   */
  'aligned-delimiter'?: boolean;
  /**
   * Pads the delimiter row's dashes to match header column widths under
   * `compact` and `tight` styles.
   *
   * - `false` (default): delimiter cells use the minimum dash count.
   * - `true`: delimiter pipe positions align with header pipe positions;
   *   body rows remain compact/tight and are not padded.
   *
   * No effect under `aligned` / `aligned-no-space` (those styles already
   * align the delimiter row by construction), except when a table exceeds
   * `max-width` and auto-compacts: the effective output style is then
   * `compact`, so the delimiter row is aligned to the header column widths.
   *
   * Mirrors markdownlint MD060's `aligned_delimiter` option; the snake_case
   * alias is accepted for cross-tool compatibility.
   *
   * @default false
   */
  aligned_delimiter?: boolean;
  /**
   * Controls how cell text is aligned within the padded column width.
   *
   * - `auto` (default): Use alignment indicators from delimiter row (`:---`, `:---:`, `---:`)
   * - `left`: Force all columns to left-align text
   * - `center`: Force all columns to center text
   * - `right`: Force all columns to right-align text
   *
   * Only applies when `style = "aligned"` or `style = "aligned-no-space"`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * column-align = "center"  # Center all cell text
   * ```
   *
   * One of `auto`, `left`, `center`, `right`.
   *
   * @default "auto"
   */
  'column-align'?: 'auto' | 'left' | 'center' | 'right' | (string & {});
  /**
   * Controls how cell text is aligned within the padded column width.
   *
   * - `auto` (default): Use alignment indicators from delimiter row (`:---`, `:---:`, `---:`)
   * - `left`: Force all columns to left-align text
   * - `center`: Force all columns to center text
   * - `right`: Force all columns to right-align text
   *
   * Only applies when `style = "aligned"` or `style = "aligned-no-space"`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * column-align = "center"  # Center all cell text
   * ```
   *
   * One of `auto`, `left`, `center`, `right`.
   *
   * @default "auto"
   */
  column_align?: 'auto' | 'left' | 'center' | 'right' | (string & {});
  /**
   * Controls alignment specifically for body rows (non-header, non-delimiter).
   *
   * When set, overrides `column-align` for body rows only.
   * If not set, falls back to `column-align`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * column-align-header = "center"  # Center header text
   * column-align-body = "left"      # Left-align body text
   * ```
   *
   * One of `auto`, `left`, `center`, `right`.
   */
  'column-align-body'?: 'auto' | 'left' | 'center' | 'right' | (string & {});
  /**
   * Controls alignment specifically for body rows (non-header, non-delimiter).
   *
   * When set, overrides `column-align` for body rows only.
   * If not set, falls back to `column-align`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * column-align-header = "center"  # Center header text
   * column-align-body = "left"      # Left-align body text
   * ```
   *
   * One of `auto`, `left`, `center`, `right`.
   */
  column_align_body?: 'auto' | 'left' | 'center' | 'right' | (string & {});
  /**
   * Controls alignment specifically for the header row.
   *
   * When set, overrides `column-align` for the header row only.
   * If not set, falls back to `column-align`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * column-align-header = "center"  # Center header text
   * column-align-body = "left"      # Left-align body text
   * ```
   *
   * One of `auto`, `left`, `center`, `right`.
   */
  'column-align-header'?: 'auto' | 'left' | 'center' | 'right' | (string & {});
  /**
   * Controls alignment specifically for the header row.
   *
   * When set, overrides `column-align` for the header row only.
   * If not set, falls back to `column-align`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * column-align-header = "center"  # Center header text
   * column-align-body = "left"      # Left-align body text
   * ```
   *
   * One of `auto`, `left`, `center`, `right`.
   */
  column_align_header?: 'auto' | 'left' | 'center' | 'right' | (string & {});
  /**
   * Empty cells in unaligned rows with one space of cell padding.
   * Use `single` for one space between pipes (mdformat), or `padded`
   * for two (Mintlify). Other padding widths use the full padding on both sides. One of `single`, `padded`.
   *
   * @default "single"
   */
  'empty-cell'?: 'single' | 'padded';
  /**
   * Empty cells in unaligned rows with one space of cell padding.
   * Use `single` for one space between pipes (mdformat), or `padded`
   * for two (Mintlify). Other padding widths use the full padding on both sides. One of `single`, `padded`.
   *
   * @default "single"
   */
  empty_cell?: 'single' | 'padded';
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  /**
   * Controls whether the last column in body rows is loosely formatted.
   *
   * - `false` (default): All columns padded to equal width across all rows.
   * - `true`: The last column width is capped at the header text width.
   *   Body cells shorter than the header are padded to the header width.
   *   Body cells longer than the header extend beyond without padding.
   *
   * Only applies when `style = "aligned"` or `style = "aligned-no-space"`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * loose-last-column = true
   * ```
   *
   * @default false
   */
  'loose-last-column'?: boolean;
  /**
   * Controls whether the last column in body rows is loosely formatted.
   *
   * - `false` (default): All columns padded to equal width across all rows.
   * - `true`: The last column width is capped at the header text width.
   *   Body cells shorter than the header are padded to the header width.
   *   Body cells longer than the header extend beyond without padding.
   *
   * Only applies when `style = "aligned"` or `style = "aligned-no-space"`.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * loose-last-column = true
   * ```
   *
   * @default false
   */
  loose_last_column?: boolean;
  /**
   * Maximum table width before switching to compact mode.
   *
   * `0` (default) inherits MD013's `line-length`; any other value is an explicit
   * threshold. Tables wider than this are formatted with minimal padding, which
   * matches Prettier's table formatting.
   *
   * @default 0
   */
  'max-width'?: number;
  /**
   * Maximum table width before switching to compact mode.
   *
   * `0` (default) inherits MD013's `line-length`; any other value is an explicit
   * threshold. Tables wider than this are formatted with minimal padding, which
   * matches Prettier's table formatting.
   *
   * @default 0
   */
  max_width?: number;
  /**
   * Spaces placed on each side of a cell's content, between the cell and the
   * dividing pipe. Configured values must be between 0 and 255.
   *
   * - Unset (default): each style keeps its own padding — one space for
   *   `aligned`, `aligned-no-space` and `compact`, none for `tight`.
   * - Set: the value applies to every style, so `pad-width = 0` gives aligned
   *   columns with pipes flush against the content, and `pad-width = 2`
   *   gives every style two spaces of padding.
   *
   * `aligned-no-space` keeps its defining trait regardless: its delimiter row
   * is never surrounded by padding, and instead carries the padding width in
   * extra dashes so the column stays the same width as the content rows.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * pad-width = 0  # |Name |Age|
   * ```
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * pad-width = 2  # |  Name  |  Age  |
   * ```
   */
  'pad-width'?: number;
  /**
   * Spaces placed on each side of a cell's content, between the cell and the
   * dividing pipe. Configured values must be between 0 and 255.
   *
   * - Unset (default): each style keeps its own padding — one space for
   *   `aligned`, `aligned-no-space` and `compact`, none for `tight`.
   * - Set: the value applies to every style, so `pad-width = 0` gives aligned
   *   columns with pipes flush against the content, and `pad-width = 2`
   *   gives every style two spaces of padding.
   *
   * `aligned-no-space` keeps its defining trait regardless: its delimiter row
   * is never surrounded by padding, and instead carries the padding width in
   * extra dashes so the column stays the same width as the content rows.
   *
   * # Examples
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * pad-width = 0  # |Name |Age|
   * ```
   *
   * ```toml
   * [MD060]
   * style = "aligned"
   * pad-width = 2  # |  Name  |  Age  |
   * ```
   */
  pad_width?: number;
  /**
   * Table formatting style to enforce: `aligned` (padded for visual alignment),
   * `aligned-no-space` (aligned, delimiter row without spaces around the dashes),
   * `compact`, `tight`, or `any` (keep whatever style the table already has). One of `aligned`, `aligned-no-space`, `compact`, `tight`, `any`.
   *
   * @default "any"
   */
  style?: 'aligned' | 'aligned-no-space' | 'compact' | 'tight' | 'any' | (string & {});
  severity?: Severity;
  [k: string]: unknown | undefined;
}
/**
 * Forbidden terms
 */
export interface MD061 {
  /**
   * Matches terms case-sensitively. Off means `Whitelist` also flags `whitelist`.
   *
   * @default true
   */
  'case-sensitive'?: boolean;
  /**
   * Matches terms case-sensitively. Off means `Whitelist` also flags `whitelist`.
   *
   * @default true
   */
  case_sensitive?: boolean;
  /**
   * Comma-separated terms or phrases that must not appear in the document.
   *
   * @default []
   */
  terms?: string[];
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Link destination should not have leading or trailing whitespace
 */
export interface MD062 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Heading capitalization
 */
export interface MD063 {
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  /**
   * Words to preserve exactly as specified (brand names like iPhone, macOS)
   *
   * @default []
   */
  'ignore-words'?: string[];
  /**
   * Words to preserve exactly as specified (brand names like iPhone, macOS)
   *
   * @default []
   */
  ignore_words?: string[];
  /**
   * Words that should always be lowercase in title case
   * (articles, prepositions, conjunctions)
   */
  'lowercase-words'?: string[];
  /**
   * Words that should always be lowercase in title case
   * (articles, prepositions, conjunctions)
   */
  lowercase_words?: string[];
  /**
   * Maximum heading level to check (1-6)
   *
   * @default 6
   */
  'max-level'?: number;
  /**
   * Maximum heading level to check (1-6)
   *
   * @default 6
   */
  max_level?: number;
  /**
   * Minimum heading level to check (1-6)
   *
   * @default 1
   */
  'min-level'?: number;
  /**
   * Minimum heading level to check (1-6)
   *
   * @default 1
   */
  min_level?: number;
  /**
   * Preserve existing mixed-case words even if not in ignore_words
   *
   * @default true
   */
  'preserve-cased-words'?: boolean;
  /**
   * Preserve existing mixed-case words even if not in ignore_words
   *
   * @default true
   */
  preserve_cased_words?: boolean;
  /**
   * Punctuation that starts a new sentence in sentence case, so the word after it
   * is capitalized like the first word of the heading. Matched against the end of a
   * word, so the boundary is only recognized where whitespace follows it.
   * Empty by default, which capitalizes only the heading's first word.
   *
   * @default []
   */
  'sentence-case-restart-after'?: string[];
  /**
   * Punctuation that starts a new sentence in sentence case, so the word after it
   * is capitalized like the first word of the heading. Matched against the end of a
   * word, so the boundary is only recognized where whitespace follows it.
   * Empty by default, which capitalizes only the heading's first word.
   *
   * @default []
   */
  sentence_case_restart_after?: string[];
  /**
   * Capitalization style to enforce. One of `title-case`, `sentence-case`, `all-caps`, `consistent`.
   *
   * @default "title-case"
   */
  style?: 'title-case' | 'sentence-case' | 'all-caps' | 'consistent' | (string & {});
  severity?: Severity;
  [k: string]: unknown | undefined;
}
/**
 * Multiple consecutive spaces
 */
export interface MD064 {
  /**
   * Allow exactly two spaces after sentence-ending punctuation (default: false)
   *
   * When enabled, allows exactly 2 spaces after sentence-ending punctuation
   * (`.`, `!`, `?`) while still flagging multiple spaces elsewhere. This
   * supports the traditional typewriter convention of two spaces after sentences.
   *
   * Sentence-ending punctuation includes:
   * - Period: `.`
   * - Exclamation mark: `!`
   * - Question mark: `?`
   *
   * Also recognizes closing punctuation after sentence endings:
   * - Quotes: `."`, `!"`, `?"`, `.'`, `!'`, `?'`
   * - Parentheses: `.)`, `!)`, `?)`
   * - Brackets: `.]`, `!]`, `?]`
   * - Ellipsis: `...`
   *
   * Example with `allow-sentence-double-space = true`:
   * ```markdown
   * First sentence.  Second sentence.    <- OK (2 spaces after period)
   * Multiple   spaces here.              <- Flagged (3 spaces, not after sentence)
   * Word  word in middle.                <- Flagged (2 spaces, not after sentence)
   * ```
   *
   * @default false
   */
  'allow-sentence-double-space'?: boolean;
  /**
   * Allow exactly two spaces after sentence-ending punctuation (default: false)
   *
   * When enabled, allows exactly 2 spaces after sentence-ending punctuation
   * (`.`, `!`, `?`) while still flagging multiple spaces elsewhere. This
   * supports the traditional typewriter convention of two spaces after sentences.
   *
   * Sentence-ending punctuation includes:
   * - Period: `.`
   * - Exclamation mark: `!`
   * - Question mark: `?`
   *
   * Also recognizes closing punctuation after sentence endings:
   * - Quotes: `."`, `!"`, `?"`, `.'`, `!'`, `?'`
   * - Parentheses: `.)`, `!)`, `?)`
   * - Brackets: `.]`, `!]`, `?]`
   * - Ellipsis: `...`
   *
   * Example with `allow-sentence-double-space = true`:
   * ```markdown
   * First sentence.  Second sentence.    <- OK (2 spaces after period)
   * Multiple   spaces here.              <- Flagged (3 spaces, not after sentence)
   * Word  word in middle.                <- Flagged (2 spaces, not after sentence)
   * ```
   *
   * @default false
   */
  allow_sentence_double_space?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Horizontal rules should be surrounded by blank lines
 */
export interface MD065 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Footnote validation
 */
export interface MD066 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Footnote definitions should appear in order of first reference
 */
export interface MD067 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Footnote definitions should not be empty
 */
export interface MD068 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Duplicate list markers
 */
export interface MD069 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Nested code fence collision - use longer fence to avoid premature closure
 */
export interface MD070 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Blank line after frontmatter
 */
export interface MD071 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Frontmatter keys should be sorted alphabetically
 */
export interface MD072 {
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  /**
   * Custom key order. Keys listed here will be sorted in this order.
   * Keys not in this list will be sorted alphabetically after the specified keys.
   * If not set, all keys are sorted alphabetically (case-insensitive).
   *
   * Example: `key_order = ["title", "date", "author", "tags"]`
   */
  'key-order'?: string[];
  /**
   * Custom key order. Keys listed here will be sorted in this order.
   * Keys not in this list will be sorted alphabetically after the specified keys.
   * If not set, all keys are sorted alphabetically (case-insensitive).
   *
   * Example: `key_order = ["title", "date", "author", "tags"]`
   */
  key_order?: string[];
  /**
   * Keys that must be present in the frontmatter. Each missing key is
   * reported, matched case-insensitively against top-level keys (like
   * `key_order`). Independent of `key_order`: you can order many keys while
   * requiring only a few. These warnings carry no fix because rumdl cannot
   * invent meaningful values for missing keys.
   *
   * Only applies to files that have frontmatter; requiring frontmatter to
   * exist at all is out of scope for this rule.
   *
   * Example: `required_keys = ["title", "date"]`
   *
   * @default []
   */
  'required-keys'?: string[];
  /**
   * Keys that must be present in the frontmatter. Each missing key is
   * reported, matched case-insensitively against top-level keys (like
   * `key_order`). Independent of `key_order`: you can order many keys while
   * requiring only a few. These warnings carry no fix because rumdl cannot
   * invent meaningful values for missing keys.
   *
   * Only applies to files that have frontmatter; requiring frontmatter to
   * exist at all is out of scope for this rule.
   *
   * Example: `required_keys = ["title", "date"]`
   *
   * @default []
   */
  required_keys?: string[];
  severity?: Severity;
  [k: string]: unknown | undefined;
}
/**
 * Table of Contents should match document headings
 */
export interface MD073 {
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  /**
   * Whether the order of the entries must match the order of the headings.
   *
   * @default true
   */
  'enforce-order'?: boolean;
  /**
   * Whether the order of the entries must match the order of the headings.
   *
   * @default true
   */
  enforce_order?: boolean;
  /**
   * Indentation per nesting level, in spaces. Without it, the rule uses the `indent`
   * of MD007, or 2.
   */
  indent?: number;
  /**
   * Maximum heading level to include in the table of contents.
   *
   * @default 4
   */
  'max-level'?: number;
  /**
   * Maximum heading level to include in the table of contents.
   *
   * @default 4
   */
  max_level?: number;
  /**
   * Minimum heading level to include in the table of contents.
   *
   * @default 2
   */
  'min-level'?: number;
  /**
   * Minimum heading level to include in the table of contents.
   *
   * @default 2
   */
  min_level?: number;
  /**
   * A file longer than this number of lines needs a table of contents that ends by this
   * line. 0 disables the requirement.
   *
   * @default 0
   */
  'required-over-lines'?: number;
  /**
   * A file longer than this number of lines needs a table of contents that ends by this
   * line. 0 disables the requirement.
   *
   * @default 0
   */
  required_over_lines?: number;
  severity?: Severity;
  [k: string]: unknown | undefined;
}
/**
 * MkDocs nav entries should point to existing files
 */
export interface MD074 {
  /**
   * How to handle absolute links in nav entries
   * - "warn": Report a warning
   * - "ignore" (default): Skip validation. One of `warn`, `ignore`.
   *
   * @default "ignore"
   */
  'absolute-links'?: 'warn' | 'ignore';
  /**
   * How to handle absolute links in nav entries
   * - "warn": Report a warning
   * - "ignore" (default): Skip validation. One of `warn`, `ignore`.
   *
   * @default "ignore"
   */
  absolute_links?: 'warn' | 'ignore';
  /**
   * How to handle nav entries pointing to non-existent files
   * - "warn" (default): Report a warning
   * - "ignore": Skip validation. One of `warn`, `ignore`.
   *
   * @default "warn"
   */
  'not-found'?: 'warn' | 'ignore';
  /**
   * How to handle nav entries pointing to non-existent files
   * - "warn" (default): Report a warning
   * - "ignore": Skip validation. One of `warn`, `ignore`.
   *
   * @default "warn"
   */
  not_found?: 'warn' | 'ignore';
  /**
   * How to handle files in docs_dir that aren't referenced in nav
   * - "warn": Report a warning
   * - "ignore" (default): Skip validation. One of `warn`, `ignore`.
   *
   * @default "ignore"
   */
  'omitted-files'?: 'warn' | 'ignore';
  /**
   * How to handle files in docs_dir that aren't referenced in nav
   * - "warn": Report a warning
   * - "ignore" (default): Skip validation. One of `warn`, `ignore`.
   *
   * @default "ignore"
   */
  omitted_files?: 'warn' | 'ignore';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Orphaned table rows or headerless pipe content
 */
export interface MD075 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * List item spacing should be consistent
 */
export interface MD076 {
  /**
   * When true, blank lines around continuation paragraphs within a list item
   * are permitted even in tight mode. This allows tight inter-item spacing
   * while using blank lines to visually separate continuation content.
   *
   * @default false
   */
  'allow-loose-continuation'?: boolean;
  /**
   * When true, blank lines around continuation paragraphs within a list item
   * are permitted even in tight mode. This allows tight inter-item spacing
   * while using blank lines to visually separate continuation content.
   *
   * @default false
   */
  allow_loose_continuation?: boolean;
  /**
   * Style the gaps between consecutive list items must follow: `consistent` keeps
   * each list on whichever style it already uses, `loose` requires a blank line
   * between items and `tight` forbids one. One of `consistent`, `loose`, `tight`.
   *
   * @default "consistent"
   */
  style?: 'consistent' | 'loose' | 'tight';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * List continuation content indentation
 */
export interface MD077 {
  /**
   * Fixed continuation indent relative to the list marker, e.g. `4` for
   * MkDocs-style documents. When set, it replaces the content-column-derived
   * requirement, except that under a flavor requiring strict list indentation
   * it may only raise the 4-space minimum, never lower it. `None` keeps the
   * default content-column behavior.
   */
  indent?: number;
  /**
   * How strictly continuation-line indentation is enforced. One of `any`, `aligned`.
   *
   * @default "any"
   */
  style?: 'any' | 'aligned';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Executable Quarto chunks should have a label
 */
export interface MD078 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Quarto chunk labels must not contain whitespace
 */
export interface MD079 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Heading anchors must be unique
 */
export interface MD080 {
  /**
   * Anchor generation style to match the target platform. One of `github`, `forgejo`, `kramdown-gfm`, `kramdown`, `python-markdown`.
   *
   * @default "github"
   */
  'anchor-style'?:
    | 'github'
    | 'forgejo'
    | 'jekyll'
    | 'kramdown-gfm'
    | 'kramdown_gfm'
    | 'kramdown'
    | 'mkdocs'
    | 'python-markdown'
    | 'python_markdown';
  /**
   * Anchor generation style to match the target platform. One of `github`, `forgejo`, `kramdown-gfm`, `kramdown`, `python-markdown`.
   *
   * @default "github"
   */
  anchor_style?:
    | 'github'
    | 'forgejo'
    | 'jekyll'
    | 'kramdown-gfm'
    | 'kramdown_gfm'
    | 'kramdown'
    | 'mkdocs'
    | 'python-markdown'
    | 'python_markdown';
  /**
   * Heading levels whose anchors must be unique. Defaults to all levels
   * (any heading can be a fragment target). Set to `[1, 2]` to check only
   * the MDXG virtual-page identifiers derived from H1/H2 titles.
   *
   * @default [1,2,3,4,5,6]
   */
  levels?: number[];
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Inline emphasis should not be excessive
 */
export interface MD081 {
  /**
   * Maximum spans selected by `targets` in a run separated only by whitespace
   * and punctuation. Omit to disable this check. Zero flags even a single span.
   */
  'max-consecutive'?: number;
  /**
   * Maximum spans selected by `targets` in a run separated only by whitespace
   * and punctuation. Omit to disable this check. Zero flags even a single span.
   */
  max_consecutive?: number;
  /**
   * Maximum spans selected by `targets` per paragraph. Omit to disable this
   * check. Zero flags every paragraph containing a selected span.
   */
  'max-per-paragraph'?: number;
  /**
   * Maximum spans selected by `targets` per paragraph. Omit to disable this
   * check. Zero flags every paragraph containing a selected span.
   */
  max_per_paragraph?: number;
  /**
   * Which emphasis spans to count. Defaults to `strong` (bold only), the
   * pattern reported as the primary readability problem. One of `strong`, `emphasis`, `all`.
   *
   * @default "strong"
   */
  targets?: 'strong' | 'emphasis' | 'all';
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Headings should have content before the next heading
 */
export interface MD082 {
  /**
   * Accept a heading whose next heading is deeper, taking the subsections as
   * the parent's content. Sibling or shallower headings with nothing between
   * them are still flagged. Default false checks every heading against the
   * `level` floor regardless of what follows it.
   *
   * @default false
   */
  'allow-parent-headings'?: boolean;
  /**
   * Accept a heading whose next heading is deeper, taking the subsections as
   * the parent's content. Sibling or shallower headings with nothing between
   * them are still flagged. Default false checks every heading against the
   * `level` floor regardless of what follows it.
   *
   * @default false
   */
  allow_parent_headings?: boolean;
  /**
   * Minimum heading level (1-6) that must be followed by content. A heading
   * whose level is at least this value is flagged when it is immediately
   * followed by another heading with no body in between. Default 1 checks
   * every heading; set to 2 to exempt H1 (so `# Title` straight into
   * `## Section` is allowed) while still requiring content under H2 and below.
   *
   * @default 1
   */
  level?: number;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Detect mojibake due to encoding issues
 */
export interface MD083 {
  /**
   * Mojibake sequences that should not trigger MD083 findings.
   *
   * @default []
   */
  ignore?: string[];
  /**
   * Whether to ignore mojibake findings inside fenced and indented code blocks.
   *
   * @default true
   */
  'ignore-code-blocks'?: boolean;
  /**
   * Whether to ignore mojibake findings inside fenced and indented code blocks.
   *
   * @default true
   */
  ignore_code_blocks?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Invisible or discouraged Unicode characters should be intentional
 */
export interface MD084 {
  /**
   * Codepoint allow-list in `U+XXXX` / `U+XXXXX` / `U+XXXXXX` format.
   *
   * Any matched invisible character with a codepoint present in this list
   * is ignored.
   *
   * @default []
   */
  allow?: string[];
  /**
   * When enabled, report any invisible character anywhere in the document.
   *
   * @default false
   */
  strict?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Paragraph continuation lines should not be indented
 */
export interface MD085 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Comments should be closed
 */
export interface MD086 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Inline disable comments should suppress something
 */
export interface MD087 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Quotes and dashes should be replaced with ASCII equivalents
 */
export interface MD088 {
  /**
   * Unicode characters to allow as-is.
   *
   * Any look-alike character with a codepoint present in this list
   * is ignored by MD088 and not auto-replaced.
   *
   * @default []
   */
  allow?: string[];
  /**
   * Reports matching characters in front matter without applying fixes.
   *
   * @default false
   */
  'check-frontmatter'?: boolean;
  /**
   * Reports matching characters in front matter without applying fixes.
   *
   * @default false
   */
  check_frontmatter?: boolean;
  /**
   * Reports matching characters in fenced and indented code blocks and
   * inline code spans without applying fixes.
   *
   * @default false
   */
  'code-blocks'?: boolean;
  /**
   * Reports matching characters in fenced and indented code blocks and
   * inline code spans without applying fixes.
   *
   * @default false
   */
  code_blocks?: boolean;
  /**
   * Enables linting and autofix for look-alike dashes.
   *
   * @default false
   */
  'normalize-dashes'?: boolean;
  /**
   * Enables linting and autofix for look-alike dashes.
   *
   * @default false
   */
  normalize_dashes?: boolean;
  /**
   * Enables linting and autofix for look-alike quotes.
   *
   * @default true
   */
  'normalize-quotes'?: boolean;
  /**
   * Enables linting and autofix for look-alike quotes.
   *
   * @default true
   */
  normalize_quotes?: boolean;
  /**
   * Enables linting and autofix for non-ASCII space characters
   * (no-break space, narrow no-break space, en/em spaces, ideographic space, ...).
   *
   * @default false
   */
  'normalize-spaces'?: boolean;
  /**
   * Enables linting and autofix for non-ASCII space characters
   * (no-break space, narrow no-break space, en/em spaces, ideographic space, ...).
   *
   * @default false
   */
  normalize_spaces?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * CJK letters and Latin letters or digits should be separated by a space
 */
export interface MD089 {
  /**
   * Symbols that lead a Latin run and take a space after a CJK letter.
   *
   * @default "-+'\"([¥$"
   */
  'symbols-after-cjk'?: string;
  /**
   * Symbols that lead a Latin run and take a space after a CJK letter.
   *
   * @default "-+'\"([¥$"
   */
  symbols_after_cjk?: string;
  /**
   * Symbols that trail a Latin run and take a space before a CJK letter.
   *
   * @default "-+;:'\"°%$)]"
   */
  'symbols-before-cjk'?: string;
  /**
   * Symbols that trail a Latin run and take a space before a CJK letter.
   *
   * @default "-+;:'\"°%$)]"
   */
  symbols_before_cjk?: string;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Horizontal rules should not precede headings
 */
export interface MD090 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Markdown inside an HTML block renders as literal text
 */
export interface MD091 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Unresolved merge conflict markers
 */
export interface MD092 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Headings should not contain inline formatting
 */
export interface MD093 {
  /**
   * Report inline code spans in headings.
   *
   * @default true
   */
  code?: boolean;
  /**
   * Report ordinary emphasis (`*`/`_`) in headings.
   *
   * @default true
   */
  emphasis?: boolean;
  /**
   * Report strong emphasis (`**`/`__`) in headings.
   *
   * @default true
   */
  strong?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * File is not valid UTF-8
 */
export interface MD094 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Link destinations should not contain confusable non-ASCII characters
 */
export interface MD095 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Table rows should be sorted by a named column
 */
export interface MD096 {
  /**
   * Header of the column to sort by. Without it, the rule changes nothing.
   */
  column?: string;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  /**
   * One of `asc`, `desc`.
   *
   * @default "asc"
   */
  order?: 'asc' | 'ASC' | 'DESC' | 'desc';
  severity?: Severity;
  [k: string]: unknown | undefined;
}
/**
 * Table headers should not contain inline formatting
 */
export interface MD097 {
  /**
   * Report inline code spans in table headers.
   *
   * @default true
   */
  code?: boolean;
  /**
   * Report ordinary emphasis (`*`/`_`) in table headers.
   *
   * @default true
   */
  emphasis?: boolean;
  /**
   * Report strong emphasis (`**`/`__`) in table headers.
   *
   * @default true
   */
  strong?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Disable comments should name explicit rules
 */
export interface MD098 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Prefer literal Unicode characters to character references
 */
export interface MD099 {
  /**
   * Character references allowed as written, including the ampersand and semicolon.
   *
   * @default []
   */
  allow?: string[];
  /**
   * Also report numeric character references.
   *
   * @default true
   */
  numeric?: boolean;
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Avoid likely unnecessary punctuation escapes in prose
 */
export interface MD100 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Closing code fence should be indented like its opening fence
 */
export interface MD101 {
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Links should not cross a configured boundary
 */
export interface MD102 {
  /**
   * The boundaries. A link gets one warning, from the first boundary in
   * this order that it crosses.
   *
   * Items: One boundary: the files in `source` must not link to the targets in `deny`.
   *
   * @default []
   */
  boundaries?: {
    /**
     * Globs for the files whose links the boundary checks, relative to the
     * project root. The same dialect as `per-file-flavor`.
     */
    source: [string, ...string[]];
    /**
     * Globs for the link targets that the source files must not link to,
     * relative to the project root. A link to a directory matches the
     * directory and the files below it.
     */
    deny: [string, ...string[]];
    /**
     * Why the boundary exists. The warning shows it.
     */
    reason?: string;
    [k: string]: unknown | undefined;
  }[];
  severity?: Severity;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Represents a rule-specific configuration
 */
export interface RuleConfig {
  /**
   * Severity override for this rule (Error, Warning, or Info)
   */
  severity?: Severity | null;
  /**
   * Enables or disables this rule.
   */
  enabled?: boolean;
  [k: string]: unknown | undefined;
}
