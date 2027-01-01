/* eslint-disable */

export interface JSONSchemaForPDMPythonPackageManagerConfigurationHttpsPdmProjectOrgLatestReferenceConfiguration {
  /**
   * Isolate the build environment from the project environment
   * Env var: PDM_BUILD_ISOLATION
   *
   * @default true
   */
  build_isolation?: boolean;
  /**
   * Use uv for faster resolution and installation
   * Env var: PDM_USE_UV
   *
   * @default false
   */
  use_uv?: boolean;
  install?: {
    /**
     * Enable caching of wheel installations
     *
     * @default true
     */
    cache?: boolean;
    /**
     * Specify how to create links to the caches
     *
     * @default "symlink"
     */
    cache_method?: 'symlink' | 'symlink_individual' | 'hardlink' | 'pth';
    /**
     * Whether to perform installation and uninstallation in parallel
     * Env var: PDM_PARALLEL_INSTALL
     *
     * @default true
     */
    parallel?: boolean;
  };
  python?: {
    /**
     * Use the pyenv interpreter
     *
     * @default true
     */
    use_pyenv?: boolean;
    /**
     * Use virtual environments when available
     * Env var: PDM_USE_VENV
     *
     * @default true
     */
    use_venv?: boolean;
    /**
     * List of python provider names for findpython
     */
    providers?: unknown[];
  };
  pypi?: {
    /**
     * The URL of PyPI mirror
     * Env var: PDM_PYPI_URL
     *
     * @default "https://pypi.org/simple"
     */
    url?: string;
    /**
     * The username to access PyPI
     * Env var: PDM_PYPI_USERNAME
     */
    username?: string;
    /**
     * The password to access PyPI
     * Env var: PDM_PYPI_PASSWORD
     */
    password?: string;
    /**
     * Ignore the configured indexes
     * Env var: PDM_IGNORE_STORED_INDEX
     *
     * @default false
     */
    ignore_stored_index?: boolean;
    /**
     * Verify SSL certificate when query PyPI
     *
     * @default true
     */
    verify_ssl?: boolean;
    /**
     * Consult PyPI's JSON API for package metadata
     * Env var: PDM_PYPI_JSON_API
     *
     * @default false
     */
    json_api?: boolean;
    [k: string]: PypiDef | string | boolean | undefined;
  };
  strategy?: {
    /**
     * Specify how to save versions when a package is added
     *
     * @default "minimum"
     */
    save?: 'exact' | 'wildcard' | 'minimum' | 'compatible';
    /**
     * The default strategy for updating packages
     *
     * @default "reuse"
     */
    update?: 'eager' | 'reuse' | 'all' | 'reuse-installed';
    /**
     * Specify the max rounds of resolution process
     * Env var: PDM_RESOLVE_MAX_ROUNDS
     *
     * @default 10000
     */
    resolve_max_rounds?: number;
    /**
     * Inherit the groups and markers from parents for each package
     *
     * @default true
     */
    inherit_metadata?: boolean;
  };
  venv?: {
    /**
     * Default backend to create virtualenv
     * Env var: PDM_VENV_BACKEND
     *
     * @default "virtualenv"
     */
    backend?: string;
    /**
     * Formatted string to be displayed in the prompt when virtualenv is active
     * Env var: PDM_VENV_PROMPT
     *
     * @default "{project_name}-{python_version}"
     */
    prompt?: string;
    /**
     * Create virtualenv in .venv under project root
     * Env var: PDM_VENV_IN_PROJECT
     *
     * @default true
     */
    in_project?: boolean;
    /**
     * Install pip when creating a new venv
     *  Env var: PDM_VENV_WITH_PIP
     *
     * @default false
     */
    with_pip?: boolean;
  };
  repository?: {
    [k: string]: RepositoryDef | undefined;
  };
}
export interface PypiDef {
  /**
   * The URL of custom package source
   */
  url: string;
  /**
   * The username to access custom source
   */
  username?: string;
  /**
   * The password to access custom source
   */
  password?: string;
  /**
   * index or find_links
   *
   * @default "index"
   */
  type?: 'index' | 'find_links';
  /**
   * Verify SSL certificate when query custom source
   *
   * @default true
   */
  verify_ssl?: boolean;
}
export interface RepositoryDef {
  /**
   * The URL of custom package source
   *
   * @default "https://pypi.org/simple"
   */
  url?: string;
  /**
   * The username to access custom repository
   */
  username?: string;
  /**
   * The password to access custom repository
   */
  password?: string;
  /**
   * Path to a PEM-encoded CA cert bundle (used for server cert verification)
   */
  ca_certs?: string;
  /**
   * Verify SSL certificate when uploading to repository
   *
   * @default true
   */
  verify_ssl?: boolean;
}
