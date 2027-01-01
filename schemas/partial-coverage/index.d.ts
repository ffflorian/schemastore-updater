/* eslint-disable */

export type Boolean = boolean | 'true' | 'false' | (EnvironmentValue & {});
/**
 * Coverage.py expands environment variables in quoted values before converting them.
 */
export type EnvironmentValue = string;
export type StringList = string[];
export type Integer = number | string | EnvironmentValue;

/**
 * Coverage.py settings in pyproject.toml.
 * https://coverage.readthedocs.io/en/latest/config.html
 */
export interface CoveragePy {
  /**
   * Control which code to measure and how to collect coverage data.
   */
  run?: {
    branch?: Boolean;
    command_line?: string;
    concurrency?: StringList;
    context?: string;
    core?: string;
    cover_pylib?: Boolean;
    data_file?: string;
    debug?: StringList;
    debug_file?: string;
    disable_warnings?: StringList;
    dynamic_context?: string;
    include?: StringList;
    omit?: StringList;
    parallel?: Boolean;
    patch?: StringList;
    plugins?: StringList;
    relative_files?: Boolean;
    sigterm?: Boolean;
    source?: StringList;
    source_dirs?: StringList;
    source_pkgs?: StringList;
    timid?: Boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Group equivalent source directories when combining data from different machines.
   */
  paths?: {
    [k: string]: StringList | undefined;
  };
  /**
   * Select files and lines to include in coverage reports.
   */
  report?: {
    /**
     * UNDOCUMENTED. Only report data from contexts that match one of these regular expressions.
     */
    contexts?: StringList;
    exclude_also?: StringList;
    exclude_lines?: StringList;
    /**
     * Fail if total coverage falls below this percentage.
     */
    fail_under?: number | string | EnvironmentValue;
    format?: string;
    ignore_errors?: Boolean;
    include?: StringList;
    include_namespace_packages?: Boolean;
    omit?: StringList;
    partial_also?: StringList;
    partial_branches?: StringList;
    /**
     * UNDOCUMENTED. Regular expressions for structurally partial branches, independent of partial_branches.
     */
    partial_branches_always?: StringList;
    precision?: Integer;
    show_missing?: Boolean;
    skip_covered?: Boolean;
    skip_empty?: Boolean;
    sort?: string;
    [k: string]: unknown | undefined;
  };
  html?: {
    directory?: string;
    extra_css?: string;
    show_contexts?: Boolean;
    skip_covered?: Boolean;
    skip_empty?: Boolean;
    title?: string;
    [k: string]: unknown | undefined;
  };
  xml?: {
    output?: string;
    package_depth?: Integer;
    [k: string]: unknown | undefined;
  };
  json?: {
    output?: string;
    pretty_print?: Boolean;
    show_contexts?: Boolean;
    [k: string]: unknown | undefined;
  };
  lcov?: {
    line_checksums?: Boolean;
    output?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | {
        branch?: Boolean;
        command_line?: string;
        concurrency?: StringList;
        context?: string;
        core?: string;
        cover_pylib?: Boolean;
        data_file?: string;
        debug?: StringList;
        debug_file?: string;
        disable_warnings?: StringList;
        dynamic_context?: string;
        include?: StringList;
        omit?: StringList;
        parallel?: Boolean;
        patch?: StringList;
        plugins?: StringList;
        relative_files?: Boolean;
        sigterm?: Boolean;
        source?: StringList;
        source_dirs?: StringList;
        source_pkgs?: StringList;
        timid?: Boolean;
        [k: string]: unknown | undefined;
      }
    | {
        [k: string]: StringList | undefined;
      }
    | {
        /**
         * UNDOCUMENTED. Only report data from contexts that match one of these regular expressions.
         */
        contexts?: StringList;
        exclude_also?: StringList;
        exclude_lines?: StringList;
        /**
         * Fail if total coverage falls below this percentage.
         */
        fail_under?: number | string | EnvironmentValue;
        format?: string;
        ignore_errors?: Boolean;
        include?: StringList;
        include_namespace_packages?: Boolean;
        omit?: StringList;
        partial_also?: StringList;
        partial_branches?: StringList;
        /**
         * UNDOCUMENTED. Regular expressions for structurally partial branches, independent of partial_branches.
         */
        partial_branches_always?: StringList;
        precision?: Integer;
        show_missing?: Boolean;
        skip_covered?: Boolean;
        skip_empty?: Boolean;
        sort?: string;
        [k: string]: unknown | undefined;
      }
    | {
        directory?: string;
        extra_css?: string;
        show_contexts?: Boolean;
        skip_covered?: Boolean;
        skip_empty?: Boolean;
        title?: string;
        [k: string]: unknown | undefined;
      }
    | {
        output?: string;
        package_depth?: Integer;
        [k: string]: unknown | undefined;
      }
    | {
        output?: string;
        pretty_print?: Boolean;
        show_contexts?: Boolean;
        [k: string]: unknown | undefined;
      }
    | {
        line_checksums?: Boolean;
        output?: string;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
