/* eslint-disable */

export type PackageName = string;
export type Licences = string[];
export type Requirement =
  | string
  | {
      /**
       * Version requirement in the Hex format.
       * https://hexdocs.pm/elixir/Version.html#module-requirements
       */
      version: string;
      git?: never;
      path?: never;
      ref?: never;
    }
  | {
      /**
       * Path to a package in the file system.
       * https://gleam.run/writing-gleam/gleam-toml/
       */
      path: string;
      git?: never;
      ref?: never;
      version?: never;
    }
  | {
      /**
       * URL of the git repository of the package.
       * https://gleam.run/writing-gleam/gleam-toml/
       */
      git: string;
      /**
       * Commit, branch or tag of the git repository. A commit is recommended.
       * https://gleam.run/writing-gleam/gleam-toml/
       */
      ref: string;
      /**
       * Subdirectory of the package in the repository.
       * https://gleam.run/writing-gleam/gleam-toml/
       */
      path?: string;
      version?: never;
    };

/**
 * Configuration of a Gleam package.
 * https://gleam.run/writing-gleam/gleam-toml/
 */
export interface GleamPackageConfiguration {
  /**
   * Name of the package.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  name: PackageName;
  /**
   * Version of the package.
   * https://gleam.run/writing-gleam/gleam-toml/
   *
   * @default "0.1.0"
   */
  version?: string;
  /**
   * Required version of the Gleam compiler.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  gleam?: string;
  /**
   * Licences of the package, as SPDX identifiers or custom `LicenseRef-` references. Required to publish to Hex.
   * https://gleam.run/writing-gleam/gleam-toml/
   *
   * @default []
   */
  licences?: Licences;
  /**
   * UNDOCUMENTED. Alternative spelling of `licences`.
   * https://gleam.run/writing-gleam/gleam-toml/
   *
   * @default []
   */
  licenses?: Licences;
  /**
   * Short description of the package. Required to publish to Hex.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  description?: string;
  /**
   * Generated HTML documentation.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  documentation?: Documentation;
  /**
   * UNDOCUMENTED. Alternative name of `documentation`.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  docs?: Documentation;
  /**
   * Packages this package needs.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  dependencies?: Dependencies;
  /**
   * Packages needed only during development.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  dev_dependencies?: Dependencies;
  /**
   * UNDOCUMENTED. Alternative spelling of `dev_dependencies`.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  'dev-dependencies'?: Dependencies;
  /**
   * Source code repository of the package, linked from the documentation and Hex.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  repository?:
    | {
        /**
         * Type of the repository host.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        type: 'github' | 'gitlab' | 'bitbucket' | 'codeberg' | 'sourcehut' | 'tangled';
        /**
         * Owner of the repository.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        user: string;
        /**
         * Name of the repository.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        repo: string;
        /**
         * Directory of the package in the repository.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        path?: string;
        /**
         * Prefix of the git tags of package releases.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        tag_prefix?: string;
        /**
         * UNDOCUMENTED. Alternative spelling of `tag_prefix`.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        'tag-prefix'?: string;
        [k: string]: unknown | undefined;
      }
    | {
        /**
         * Type of the repository host.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        type: 'gitea' | 'forgejo';
        /**
         * URL of the host.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        host: string;
        /**
         * Owner of the repository.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        user: string;
        /**
         * Name of the repository.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        repo: string;
        /**
         * Directory of the package in the repository.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        path?: string;
        /**
         * Prefix of the git tags of package releases.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        tag_prefix?: string;
        /**
         * UNDOCUMENTED. Alternative spelling of `tag_prefix`.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        'tag-prefix'?: string;
        [k: string]: unknown | undefined;
      }
    | {
        /**
         * Type of the repository host.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        type: 'custom';
        /**
         * URL of the repository.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        url: string;
        /**
         * UNDOCUMENTED. Prefix of the git tags of package releases.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        tag_prefix?: string;
        /**
         * UNDOCUMENTED. Alternative spelling of `tag_prefix`.
         * https://gleam.run/writing-gleam/gleam-toml/
         */
        'tag-prefix'?: string;
        [k: string]: unknown | undefined;
      };
  /**
   * Links to related websites, shown in the documentation and on Hex.
   * https://gleam.run/writing-gleam/gleam-toml/
   *
   * @default []
   */
  links?: {
    /**
     * Title of the link.
     * https://gleam.run/writing-gleam/gleam-toml/
     */
    title: string;
    /**
     * URL of the link.
     * https://gleam.run/writing-gleam/gleam-toml/
     */
    href: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Default compilation target.
   * https://gleam.run/writing-gleam/gleam-toml/
   *
   * @default "erlang"
   */
  target?: 'erlang' | 'javascript' | 'erl' | 'js';
  /**
   * Glob patterns of modules that are not part of the public API. By default `<package>/internal` and `<package>/internal/*`.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  internal_modules?: string[];
  /**
   * Options of the Erlang target.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  erlang?: {
    /**
     * Name of the OTP application module, in the Erlang format.
     * https://gleam.run/writing-gleam/gleam-toml/
     */
    application_start_module?: string;
    /**
     * UNDOCUMENTED. Argument for the start function of the application module, as an Erlang term.
     *
     * @default "[]"
     */
    application_start_argument?: string;
    /**
     * OTP applications to start in addition to those of the dependencies.
     * https://gleam.run/writing-gleam/gleam-toml/
     *
     * @default []
     */
    extra_applications?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Options of the JavaScript target.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  javascript?: {
    /**
     * Generate source maps.
     * https://gleam.run/writing-gleam/gleam-toml/
     *
     * @default false
     */
    source_maps?: boolean;
    /**
     * Generate TypeScript `.d.ts` files.
     * https://gleam.run/writing-gleam/gleam-toml/
     *
     * @default false
     */
    typescript_declarations?: boolean;
    /**
     * Runtime used by commands such as `gleam run` and `gleam test`.
     * https://gleam.run/writing-gleam/gleam-toml/
     *
     * @default "node"
     */
    runtime?: 'node' | 'deno' | 'bun' | 'nodejs';
    /**
     * Permissions of the Deno runtime.
     * https://gleam.run/writing-gleam/gleam-toml/
     */
    deno?: {
      /**
       * Allow everything.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_all?: boolean;
      /**
       * Allow access to all or the listed environment variables.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_env?: boolean | string[];
      /**
       * Allow the foreign function interface.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_ffi?: boolean;
      /**
       * Allow high-resolution time.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_hrtime?: boolean;
      /**
       * Allow network access to all or the listed hosts.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_net?: boolean | string[];
      /**
       * Allow reading all or the listed paths.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_read?: boolean | string[];
      /**
       * Allow running all or the listed programs.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_run?: boolean | string[];
      /**
       * Allow access to system information.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_sys?: boolean;
      /**
       * Allow writing to all or the listed paths.
       * https://gleam.run/writing-gleam/gleam-toml/
       *
       * @default false
       */
      allow_write?: boolean | string[];
      /**
       * UNDOCUMENTED. Enable unstable Deno features.
       *
       * @default false
       */
      unstable?: boolean;
      /**
       * UNDOCUMENTED. URL used as `location` by the program.
       */
      location?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration of external tools, by name of the tool.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  tools?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface Documentation {
  /**
   * Additional Markdown pages to include in the generated documentation.
   * https://gleam.run/writing-gleam/gleam-toml/
   */
  pages?: {
    /**
     * Title of the page.
     * https://gleam.run/writing-gleam/gleam-toml/
     */
    title: string;
    /**
     * Path of the generated page.
     * https://gleam.run/writing-gleam/gleam-toml/
     */
    path: string;
    /**
     * Path to the Markdown file.
     * https://gleam.run/writing-gleam/gleam-toml/
     */
    source: string;
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
export interface Dependencies {
  [k: string]: Requirement | undefined;
}
