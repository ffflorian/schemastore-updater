/* eslint-disable */

export type Color = 'auto' | 'yes' | 'no';
export type DiagnosticRange = 'name' | 'function';
export type HoverScope = 'signature' | 'function' | 'never';
export type InlayHints = 'always' | 'threshold' | 'never';
export type OutputFormat = 'csv' | 'json' | 'gitlab' | 'sarif';
export type Sort = 'asc' | 'desc' | 'file_name';

/**
 * Configuration for complexipy, read from complexipy.toml, .complexipy.toml, or [tool.complexipy] in pyproject.toml.
 */
export interface Complexipy {
  /**
   * Directory for the analysis cache. Defaults to `.complexipy_cache/` in the invocation directory.
   *
   * @default null
   */
  'cache-dir'?: string | null;
  /**
   * Report module-level (script) complexity as a synthetic `<module>` entry.
   *
   * @default false
   */
  'check-script'?: boolean;
  /**
   * Use color in the output.
   *
   * @default "auto"
   */
  color?: Color;
  /**
   * Default complexity diff settings.
   */
  diff?: DiffSection | null;
  /**
   * Glob patterns of files to skip, such as `tests/**`.
   *
   * @default []
   */
  exclude?: string | string[];
  /**
   * Show only functions above the complexity threshold.
   *
   * @default false
   */
  failed?: boolean;
  /**
   * Apply `exclude` to files passed explicitly as arguments, such as the file names pre-commit passes.
   *
   * @default false
   */
  'force-exclude'?: boolean;
  /**
   * Never report these refactoring rules or rule groups, such as `C007` or `readability`. Wins over `select`.
   *
   * @default []
   */
  ignore?: string | string[];
  /**
   * Do not exit with an error when the threshold is breached.
   *
   * @default false
   */
  'ignore-complexity'?: boolean;
  lsp?: LspSection;
  /**
   * Functions strictly above this complexity are reported. A function at the limit passes.
   *
   * @default 15
   */
  'max-complexity-allowed'?: number;
  /**
   * Analyze every function, disregarding inline ignore comments.
   *
   * @default false
   */
  'no-ignore'?: boolean;
  /**
   * File or directory for machine-readable output. Use a directory when writing more than one format.
   */
  output?: string | null;
  /**
   * Machine-readable output formats to write.
   *
   * @default []
   */
  'output-format'?: OutputFormat | OutputFormat[];
  /**
   * Files or directories to analyze.
   *
   * @default []
   */
  paths?: string | string[];
  /**
   * Suppress output.
   *
   * @default false
   */
  quiet?: boolean;
  /**
   * List every file and line where an ignore comment suppresses a function.
   *
   * @default false
   */
  'report-ignored'?: boolean;
  /**
   * Report only these refactoring rules or rule groups, such as `C001` or `complexity`.
   *
   * @default []
   */
  select?: string | string[];
  /**
   * Save the current violations above the threshold into `complexipy-snapshot.json`.
   *
   * @default false
   */
  'snapshot-create'?: boolean;
  /**
   * Skip comparing against the snapshot even if it exists.
   *
   * @default false
   */
  'snapshot-ignore'?: boolean;
  /**
   * Sort order of the results.
   *
   * @default "asc"
   */
  sort?: Sort;
}
export interface DiffSection {
  /**
   * Default git reference for `--diff` and `--diff-only`. An empty string disables the diff.
   */
  branch?: string | null;
  /**
   * Compare staged changes by default, like `--staged`.
   */
  staged?: boolean | null;
}
/**
 * Settings for the `complexipy lsp` language server.
 */
export interface LspSection {
  /**
   * What the warning underlines: `name` the function name only, `function` the whole function.
   *
   * @default "name"
   */
  'diagnostic-range'?: DiagnosticRange;
  /**
   * Publish a warning for every function above `max-complexity-allowed`.
   *
   * @default true
   */
  diagnostics?: boolean;
  /**
   * Where hover answers: `signature` on the `def` lines only, `function` on any line of the function, `never` for no hover.
   *
   * @default "signature"
   */
  hover?: HoverScope;
  /**
   * When to show the per-function hint: `threshold` only above `max-complexity-allowed`, `always` for every function, `never` for no hint.
   *
   * @default "threshold"
   */
  'inlay-hints'?: InlayHints;
  /**
   * Also show the complexity added by each line, as `+2`. Lines that add nothing are skipped.
   *
   * @default false
   */
  'per-line-hints'?: boolean;
  /**
   * Also publish warnings for files that are not open, from a scan of the workspace folder.
   *
   * @default false
   */
  'workspace-diagnostics'?: boolean;
}
