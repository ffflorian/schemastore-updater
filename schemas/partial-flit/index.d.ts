/* eslint-disable */

export type SdistPattern = string;

/**
 * Schema for the [tool.flit] section in pyproject.toml
 */
export interface FlitConfigurationInPyprojectToml {
  module?: Module;
  sdist?: Sdist;
  'external-data'?: ExternalData;
  /**
   * @deprecated
   * Old-style metadata table, removed in flit_core 4. Use the standard `[project]` table instead.
   */
  metadata?: {
    [k: string]: unknown | undefined;
  };
  /**
   * @deprecated
   * Old-style scripts table, removed in flit_core 4. Use `[project.scripts]` instead.
   */
  scripts?: {
    [k: string]: unknown | undefined;
  };
  /**
   * @deprecated
   * Old-style entry points table, removed in flit_core 4. Use `[project.entry-points]` instead.
   */
  entrypoints?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Flit ignores tables whose names start with `x-`
   *
   * This interface was referenced by `FlitConfigurationInPyprojectToml`'s JSON-Schema definition
   * via the `patternProperty` "^[xX]-".
   */
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | Module
    | Sdist
    | ExternalData
    | undefined;
}
/**
 * Settings for the importable module or package
 */
export interface Module {
  /**
   * Import name of the module or package, when it differs from the `name` in the `[project]` table. A dotted name such as `a.b` builds a namespace package.
   */
  name?: string;
  [k: string]: unknown | undefined;
}
/**
 * Extra files to include in or exclude from the sdist. Paths use `/` as the separator, are relative to the directory containing `pyproject.toml`, may use glob patterns including `**`, and cannot go outside that directory. Exclusions have priority over inclusions.
 */
export interface Sdist {
  /**
   * Paths or glob patterns to include in the sdist
   */
  include?: SdistPattern[];
  /**
   * Paths or glob patterns to exclude from the sdist
   */
  exclude?: SdistPattern[];
}
/**
 * Package files from a directory next to `pyproject.toml` for installation under the environment prefix, such as man pages or Jupyter extension files
 */
export interface ExternalData {
  /**
   * Relative path of the data directory. It cannot be absolute, point outside the directory containing `pyproject.toml`, or be that directory itself.
   */
  directory?: string;
  [k: string]: unknown | undefined;
}
