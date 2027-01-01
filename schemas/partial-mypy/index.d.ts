/* eslint-disable */

export interface PartialMypy {
  /**
   * Specifies the paths to use, after trying the paths from `MYPYPATH` environment variable. Useful if you'd like to keep stubs in your repo, along with the config file. Multiple paths are always separated with a `:` or `,` regardless of the platform. User home directory and environment variables will be expanded.
   */
  mypy_path?: string | string[];
  /**
   * UNDOCUMENTED. Treat directories below these roots as packages even without __init__.py files. Provide a comma-separated string or an array of paths relative to the working directory.
   */
  package_root?: string | string[];
  /**
   * Use an experimental fast path for resolving imports when many directories share a top-level namespace.
   *
   * @default false
   */
  fast_module_lookup?: boolean;
  /**
   * A comma-separated list of paths which should be checked by mypy if none are given on the command line. Supports recursive file globbing using `glob`, where `*` (e.g. `*.py`) matches files in the current directory and `** /` (e.g. `** /*.py`) matches files in any directories below the current one. User home directory and environment variables will be expanded.
   */
  files?: string | string[];
  /**
   * A comma-separated list of packages which should be checked by mypy if none are given on the command line. Mypy WILL NOT recursively type check any submodules of the provided module.
   */
  modules?: string | string[];
  /**
   * A comma-separated list of packages which should be checked by mypy if none are given on the command line. Mypy WILL recursively type check any submodules of the provided package. This flag is identical to `modules` apart from this behavior.
   */
  packages?: string | string[];
  /**
   * A regular expression that matches file names, directory names and paths which mypy should ignore while recursively discovering files to check. Use forward slashes (`/`) as directory separators on all platforms.
   */
  exclude?: string | string[];
  /**
   * This flag will add everything that matches `.gitignore` file(s) to `exclude` (https://mypy.readthedocs.io/en/stable/config_file.html#confval-exclude). This option may only be set in the global section (`[mypy]`).
   *
   * @default false
   */
  exclude_gitignore?: boolean;
  /**
   * Enables PEP 420 style namespace packages. See the corresponding flag `--no-namespace-packages` (https://mypy.readthedocs.io/en/stable/command_line.html#cmdoption-mypy-no-namespace-packages) for more information.
   *
   * @default true
   */
  namespace_packages?: boolean;
  /**
   * This flag tells mypy that top-level packages will be based in either the current directory, or a member of the `MYPYPATH` environment variable or `mypy_path` config option. This option is only useful in the absence of `__init__.py`. See Mapping file paths to modules (https://mypy.readthedocs.io/en/stable/running_mypy.html#mapping-paths-to-modules) for details.
   *
   * @default false
   */
  explicit_package_bases?: boolean;
  /**
   * Suppresses error messages about imports that cannot be resolved.
   *
   * @default false
   */
  ignore_missing_imports?: boolean;
  /**
   * Makes mypy analyze imports from installed packages even if missing a py.typed marker or stubs.
   *
   * @default false
   */
  follow_untyped_imports?: boolean;
  /**
   * Directs what to do with imports when the imported module is found as a `.py` file and not part of the files, modules and packages provided on the command line.
   *
   * @default "normal"
   */
  follow_imports?: 'normal' | 'silent' | 'skip' | 'error';
  /**
   * Determines whether to respect the `follow_imports` setting even for stub (`.pyi`) files.
   *
   * @default false
   */
  follow_imports_for_stubs?: boolean;
  /**
   * Specifies the path to the Python executable to inspect to collect a list of available PEP 561 packages (https://mypy.readthedocs.io/en/stable/installed_packages.html#installed-packages). User home directory and environment variables will be expanded. Defaults to the executable used to run mypy.
   */
  python_executable?: string;
  /**
   * Disables using type information in installed packages (see PEP 561). This will also disable searching for a usable Python executable. This acts the same as :option:`--no-site-packages <mypy --no-site-packages>` command line flag.
   *
   * @default false
   */
  no_site_packages?: boolean;
  /**
   * Enables reporting error messages generated within installed packages (see PEP 561 for more details on distributing type information). Those error messages are suppressed by default, since you are usually not able to control errors in 3rd party code.
   *
   * @default false
   */
  no_silence_site_packages?: boolean;
  /**
   * Specifies the Python version used to parse and check the target program. The string should be in the format `MAJOR.MINOR` (for example, `2.7`). The default is the version of the Python interpreter used to run mypy.
   */
  python_version?: string;
  /**
   * Specifies the OS platform for the target program, for example `darwin` or `win32` (meaning OS X or Windows, respectively). The default is the current platform as revealed by Python's `sys.platform` variable.
   */
  platform?: string;
  /**
   * Specifies a list of variables that mypy will treat as compile-time constants that are always true.
   */
  always_true?: string | string[];
  /**
   * Specifies a list of variables that mypy will treat as compile-time constants that are always false.
   */
  always_false?: string | string[];
  /**
   * Disallows usage of types that come from unfollowed imports (anything imported from an unfollowed import is automatically given a type of `Any`).
   *
   * @default false
   */
  disallow_any_unimported?: boolean;
  /**
   * Disallows all expressions in the module that have type `Any`.
   *
   * @default false
   */
  disallow_any_expr?: boolean;
  /**
   * Disallows functions that have `Any` in their signature after decorator transformation.
   *
   * @default false
   */
  disallow_any_decorated?: boolean;
  /**
   * Disallows explicit `Any` in type positions such as type annotations and generic type parameters.
   *
   * @default false
   */
  disallow_any_explicit?: boolean;
  /**
   * Disallows usage of generic types that do not specify explicit type parameters.
   *
   * @default false
   */
  disallow_any_generics?: boolean;
  /**
   * Disallows subclassing a value of type `Any`.
   *
   * @default false
   */
  disallow_subclassing_any?: boolean;
  /**
   * Disallows calling functions without type annotations from functions with type annotations. Note that when used in per-module options, it enables/disables this check INSIDE the module(s) specified, not for functions that come from that module(s).
   *
   * @default false
   */
  disallow_untyped_calls?: boolean;
  /**
   * Reports importing or using deprecated features as notes instead of errors.
   *
   * @default false
   */
  report_deprecated_as_note?: boolean;
  /**
   * Selectively excludes functions and methods defined in specific packages, modules, and classes from the `deprecated` error code. This also applies to all submodules of packages (i.e. everything inside a given prefix). Note, this option does not support per-file configuration, the exclusions list is defined globally for all your code.
   */
  deprecated_calls_exclude?: string | string[];
  /**
   * Selectively excludes functions and methods defined in specific packages, modules, and classes from action of `disallow_untyped_calls`. This also applies to all submodules of packages (i.e. everything inside a given prefix). Note, this option does not support per-file configuration, the exclusions list is defined globally for all your code.
   */
  untyped_calls_exclude?: string | string[];
  /**
   * Disallows defining functions without type annotations or with incomplete type annotations (a superset of `disallow_incomplete_defs`).
   *
   * @default false
   */
  disallow_untyped_defs?: boolean;
  /**
   * Disallows defining functions with incomplete type annotations, while still allowing entirely unannotated definitions.
   *
   * @default false
   */
  disallow_incomplete_defs?: boolean;
  /**
   * UNDOCUMENTED. Enables experimental type checking of unreachable code.
   *
   * @default false
   */
  check_unreachable?: boolean;
  /**
   * Type-checks the interior of functions without type annotations.
   *
   * @default false
   */
  check_untyped_defs?: boolean;
  /**
   * Allow decorating typed functions with untyped decorators.
   *
   * @default false
   */
  allow_untyped_decorators?: boolean;
  /**
   * Reports an error whenever a function with type annotations is decorated with a decorator without annotations.
   *
   * @default false
   */
  disallow_untyped_decorators?: boolean;
  /**
   * Causes mypy to treat arguments with a `None` default value as having an implicit `typing.Optional` type.
   *
   * @default false
   */
  implicit_optional?: boolean;
  /**
   * Inverse of implicit_optional.
   *
   * @default true
   */
  no_implicit_optional?: boolean;
  /**
   * By default, imported values to a module are treated as exported and mypy allows other modules to import them. This flag changes the behavior to not re-export unless the item is imported using from-as or is included in `__all__`. Note this is always treated as enabled for stub files.
   *
   * @default false
   */
  no_implicit_reexport?: boolean;
  /**
   * Disable treating `bytearray` and `memoryview` as subtypes of `bytes`. This is enabled by default since mypy 2.0.
   *
   * @default true
   */
  strict_bytes?: boolean;
  /**
   * Enables or disables strict `Optional` checks. If `False`, mypy treats `None` as compatible with every type.
   *
   * @default true
   */
  strict_optional?: boolean;
  /**
   * Warns about casting an expression to its inferred type.
   *
   * @default false
   */
  warn_redundant_casts?: boolean;
  /**
   * Warns about unneeded `# type: ignore` comments.
   *
   * @default false
   */
  warn_unused_ignores?: boolean;
  /**
   * Shows errors for missing return statements on some execution paths.
   *
   * @default true
   */
  warn_no_return?: boolean;
  /**
   * Shows a warning when returning a value with type `Any` from a function declared with a non-`Any` return type.
   *
   * @default false
   */
  warn_return_any?: boolean;
  /**
   * Shows a warning when encountering any code inferred to be unreachable or redundant after performing type analysis.
   *
   * @default false
   */
  warn_unreachable?: boolean;
  /**
   * Ignores all non-fatal errors.
   *
   * @default false
   */
  ignore_errors?: boolean;
  /**
   * Causes mypy to suppress errors caused by not being able to fully infer the types of global and class variables.
   *
   * @default false
   */
  allow_untyped_globals?: boolean;
  /**
   * Deprecated alias for `allow_redefinition`.
   * @deprecated
   * @default false
   */
  allow_redefinition_new?: boolean;
  /**
   * By default, mypy won't allow a variable to be redefined with an unrelated type. This flag enables the redefinition of unannotated variables with an arbitrary type. This also requires `local_partial_types` (https://mypy.readthedocs.io/en/stable/config_file.html#confval-local_partial_types), which is enabled by default starting from mypy 2.0.
   *
   * @default false
   */
  allow_redefinition?: boolean;
  /**
   * Allows variables to be redefined with an arbitrary type, as long as the redefinition is in the same block and nesting level as the original definition. This was the behavior of `allow_redefinition` before mypy 2.0.
   *
   * @default false
   */
  allow_redefinition_old?: boolean;
  /**
   * Disallows inferring variable type for `None` from two assignments in different scopes. This is always implicitly enabled when using the mypy daemon (https://mypy.readthedocs.io/en/stable/mypy_daemon.html).
   *
   * @default true
   */
  local_partial_types?: boolean;
  /**
   * Allows disabling one or multiple error codes globally.
   */
  disable_error_code?: string | string[];
  /**
   * Allows enabling one or multiple error codes globally.
   */
  enable_error_code?: string | string[];
  /**
   * By default, imported values to a module are treated as exported and mypy allows other modules to import them. When false, mypy will not re-export unless the item is imported using from-as or is included in `__all__`. Note that mypy treats stub files as if this is always disabled.
   *
   * @default true
   */
  implicit_reexport?: boolean;
  /**
   * Make arguments prepended via `Concatenate` be truly positional-only.
   *
   * @default false
   */
  strict_concatenate?: boolean;
  /**
   * Enable additional checks that are technically correct but impractical.
   *
   * @default false
   */
  extra_checks?: boolean;
  /**
   * Prohibit equality checks, identity checks, and container checks between non-overlapping types.
   *
   * @default false
   */
  strict_equality?: boolean;
  /**
   * Include `None` in strict equality checks. Requires `strict_equality` to be activated.
   *
   * @default false
   */
  strict_equality_for_none?: boolean;
  /**
   * Enable all optional error checking flags. You can see the list of flags enabled by strict mode in the full `mypy --help` output. The exact list of flags enabled by `strict` may change over time.
   *
   * @default false
   */
  strict?: boolean;
  /**
   * Prefixes each error with the relevant context.
   *
   * @default false
   */
  show_error_context?: boolean;
  /**
   * Shows column numbers in error messages.
   *
   * @default false
   */
  show_column_numbers?: boolean;
  /**
   * Shows end line/end column numbers in error messages. This implies `show_column_numbers`.
   *
   * @default false
   */
  show_error_end?: boolean;
  /**
   * Hides error codes (https://mypy.readthedocs.io/en/stable/error_codes.html#error-codes) in error messages.
   *
   * @default false
   */
  hide_error_codes?: boolean;
  /**
   * Use visually nicer output in error messages: use soft word wrap, show source code snippets, and show error location markers.
   *
   * @default false
   */
  pretty?: boolean;
  /**
   * Shows error messages with color enabled.
   *
   * @default true
   */
  color_output?: boolean;
  /**
   * Shows a short summary line after error messages.
   *
   * @default true
   */
  error_summary?: boolean;
  /**
   * Show absolute paths to files.
   *
   * @default false
   */
  show_absolute_path?: boolean;
  /**
   * Always use `List` instead of `list` in error messages, even on Python 3.9+.
   *
   * @default false
   */
  force_uppercase_builtins?: boolean;
  /**
   * Always use `Union[]` and `Optional[]` for union types in error messages (instead of the `|` operator), even on Python 3.10+.
   *
   * @default false
   */
  force_union_syntax?: boolean;
  /**
   * Enables incremental mode (https://mypy.readthedocs.io/en/stable/command_line.html#incremental).
   *
   * @default true
   */
  incremental?: boolean;
  /**
   * Specifies the location where mypy stores incremental cache info. User home directory and environment variables will be expanded. This setting will be overridden by the `MYPY_CACHE_DIR` environment variable.
   *
   * @default ".mypy_cache"
   */
  cache_dir?: string;
  /**
   * Use an SQLite database to store the cache.
   *
   * @default true
   */
  sqlite_cache?: boolean;
  /**
   * Include fine-grained dependency information in the cache for the mypy daemon (https://mypy.readthedocs.io/en/stable/mypy_daemon.html).
   *
   * @default false
   */
  cache_fine_grained?: boolean;
  /**
   * Makes mypy use incremental cache data even if it was generated by a different version of mypy. (By default, mypy will perform a version check and regenerate the cache if it was written by older versions of mypy.)
   *
   * @default false
   */
  skip_version_check?: boolean;
  /**
   * Skip cache internal consistency checks based on mtime.
   *
   * @default false
   */
  skip_cache_mtime_checks?: boolean;
  /**
   * Use a new experimental cache format for faster incremental builds. Makes incremental builds up to twice as fast. This is experimental and currently only supported when using a compiled version of mypy.
   *
   * @default false
   */
  fixed_format_cache?: boolean;
  /**
   * A comma-separated list of mypy plugins.
   */
  plugins?: string | string[];
  /**
   * Invokes `pdb` (https://docs.python.org/3/library/pdb.html) on fatal error.
   *
   * @default false
   */
  pdb?: boolean;
  /**
   * Shows traceback on fatal error.
   *
   * @default false
   */
  show_traceback?: boolean;
  /**
   * Raise exception on fatal error.
   *
   * @default false
   */
  raise_exceptions?: boolean;
  /**
   * Specifies a custom module to use as a substitute for the `typing` module.
   */
  custom_typing_module?: string;
  /**
   * This specifies the directory where mypy looks for standard library typeshed stubs, instead of the typeshed that ships with mypy. This is primarily intended to make it easier to test typeshed changes before submitting them upstream, but also allows you to use a forked version of typeshed.
   */
  custom_typeshed_dir?: string;
  /**
   * Warns about missing type annotations in typeshed. This is only relevant in combination with `disallow_untyped_defs` or `disallow_incomplete_defs`.
   *
   * @default false
   */
  warn_incomplete_stub?: boolean;
  /**
   * Causes mypy to generate a text file report documenting how many expressions of type `Any` are present within your codebase.
   */
  any_exprs_report?: string;
  /**
   * Causes mypy to generate a Cobertura XML type checking coverage report.
   */
  cobertura_xml_report?: string;
  /**
   * Causes mypy to generate an HTML type checking coverage report. Requires the `lxml` library (the `mypy[reports]` extra).
   */
  html_report?: string;
  /**
   * Alias of `html_report`: causes mypy to generate an HTML type checking coverage report.
   */
  xslt_html_report?: string;
  /**
   * Causes mypy to generate a text file report documenting the functions and lines that are typed and untyped within your codebase.
   */
  linecount_report?: string;
  /**
   * Causes mypy to generate a JSON file that maps each source file's absolute filename to a list of line numbers that belong to typed functions in that file.
   */
  linecoverage_report?: string;
  /**
   * Causes mypy to generate a flat text file report with per-module statistics of how many lines are typechecked etc.
   */
  lineprecision_report?: string;
  /**
   * Causes mypy to generate a text file type checking coverage report. Requires the `lxml` library (the `mypy[reports]` extra).
   */
  txt_report?: string;
  /**
   * Alias of `txt_report`: causes mypy to generate a text file type checking coverage report.
   */
  xslt_txt_report?: string;
  /**
   * Causes mypy to generate an XML type checking coverage report.
   */
  xml_report?: string;
  /**
   * Causes mypy to generate a JUnit XML test result document with type checking results. This can make it easier to integrate mypy with continuous integration (CI) tools.
   */
  junit_xml?: string;
  /**
   * If `junit_xml` is set, specifies the format of the report. `global` writes a single test with all errors; `per_file` writes one test entry per file with failures.
   *
   * @default "global"
   */
  junit_format?: 'global' | 'per_file';
  /**
   * Makes script `x` become module `x` instead of `__main__`. This is useful when checking multiple scripts in a single run.
   *
   * @default false
   */
  scripts_are_modules?: boolean;
  /**
   * Warns about per-module sections in the config file that do not match any files processed when invoking mypy. (This requires turning off incremental mode using `incremental = False`.)
   *
   * @default false
   */
  warn_unused_configs?: boolean;
  /**
   * Controls how much debug output will be generated. Higher numbers are more verbose.
   *
   * @default 0
   */
  verbosity?: number;
  /**
   * Use the specified number of worker processes to type check in parallel, or `auto` to select the number based on the CPUs available to mypy (at most 8). Equivalent to the --num-workers (-n) command line flag. A value of 0 disables parallel checking. Added in mypy 2.0, no longer experimental since mypy 2.4.
   *
   * @default 0
   */
  num_workers?: number | 'auto';
  /**
   * DEPRECATED and UNDOCUMENTED: Now defaults to true, use `hide_error_codes` if you need to disable error codes instead.
   * @deprecated
   * @default true
   */
  show_error_codes?: boolean;
  /**
   * UNDOCUMENTED: show links for error codes.
   *
   * @default false
   */
  show_error_code_links?: boolean;
  /**
   * UNDOCUMENTED. Disables automatic promotion of `bytearray` to `bytes` type. Is set to `true` in strict mode.
   *
   * @default false
   */
  disable_bytearray_promotion?: boolean;
  /**
   * UNDOCUMENTED. Disables automatic promotion of `memoryview` to `bytes` type. Is set to `true` in strict mode.
   *
   * @default false
   */
  disable_memoryview_promotion?: boolean;
  /**
   * Enable a preview of incomplete features that are not yet enabled by default by the current version of mypy. Note that it is not guaranteed that all features will be ultimately enabled by default.
   */
  enable_incomplete_feature?: string | string[];
  /**
   * This enables fast Rust-based parser that parses directly to mypy AST. It is the default parser since mypy 2.4.
   *
   * @default true
   */
  native_parser?: boolean;
  overrides?: {
    module: string | [string, ...string[]];
    /**
     * Suppresses error messages about imports that cannot be resolved.
     *
     * @default false
     */
    ignore_missing_imports?: boolean;
    /**
     * Makes mypy analyze imports from installed packages even if missing a py.typed marker or stubs.
     *
     * @default false
     */
    follow_untyped_imports?: boolean;
    /**
     * Directs what to do with imports when the imported module is found as a `.py` file and not part of the files, modules and packages provided on the command line.
     *
     * @default "normal"
     */
    follow_imports?: 'normal' | 'silent' | 'skip' | 'error';
    /**
     * Determines whether to respect the `follow_imports` setting even for stub (`.pyi`) files.
     *
     * @default false
     */
    follow_imports_for_stubs?: boolean;
    /**
     * Disables using type information in installed packages (see PEP 561). This will also disable searching for a usable Python executable. This acts the same as :option:`--no-site-packages <mypy --no-site-packages>` command line flag.
     *
     * @default false
     */
    no_site_packages?: boolean;
    /**
     * Specifies a list of variables that mypy will treat as compile-time constants that are always true.
     */
    always_true?: string | string[];
    /**
     * Specifies a list of variables that mypy will treat as compile-time constants that are always false.
     */
    always_false?: string | string[];
    /**
     * Disallows usage of types that come from unfollowed imports (anything imported from an unfollowed import is automatically given a type of `Any`).
     *
     * @default false
     */
    disallow_any_unimported?: boolean;
    /**
     * Disallows all expressions in the module that have type `Any`.
     *
     * @default false
     */
    disallow_any_expr?: boolean;
    /**
     * Disallows functions that have `Any` in their signature after decorator transformation.
     *
     * @default false
     */
    disallow_any_decorated?: boolean;
    /**
     * Disallows explicit `Any` in type positions such as type annotations and generic type parameters.
     *
     * @default false
     */
    disallow_any_explicit?: boolean;
    /**
     * Disallows usage of generic types that do not specify explicit type parameters.
     *
     * @default false
     */
    disallow_any_generics?: boolean;
    /**
     * Disallows subclassing a value of type `Any`.
     *
     * @default false
     */
    disallow_subclassing_any?: boolean;
    /**
     * Disallows calling functions without type annotations from functions with type annotations. Note that when used in per-module options, it enables/disables this check INSIDE the module(s) specified, not for functions that come from that module(s).
     *
     * @default false
     */
    disallow_untyped_calls?: boolean;
    /**
     * Selectively excludes functions and methods defined in specific packages, modules, and classes from action of `disallow_untyped_calls`. This also applies to all submodules of packages (i.e. everything inside a given prefix). Note, this option does not support per-file configuration, the exclusions list is defined globally for all your code.
     */
    untyped_calls_exclude?: string | string[];
    /**
     * Disallows defining functions without type annotations or with incomplete type annotations (a superset of `disallow_incomplete_defs`).
     *
     * @default false
     */
    disallow_untyped_defs?: boolean;
    /**
     * Disallows defining functions with incomplete type annotations, while still allowing entirely unannotated definitions.
     *
     * @default false
     */
    disallow_incomplete_defs?: boolean;
    /**
     * UNDOCUMENTED. Enables experimental type checking of unreachable code.
     *
     * @default false
     */
    check_unreachable?: boolean;
    /**
     * Type-checks the interior of functions without type annotations.
     *
     * @default false
     */
    check_untyped_defs?: boolean;
    /**
     * Allow decorating typed functions with untyped decorators.
     *
     * @default false
     */
    allow_untyped_decorators?: boolean;
    /**
     * Reports an error whenever a function with type annotations is decorated with a decorator without annotations.
     *
     * @default false
     */
    disallow_untyped_decorators?: boolean;
    /**
     * Causes mypy to treat arguments with a `None` default value as having an implicit `typing.Optional` type.
     *
     * @default false
     */
    implicit_optional?: boolean;
    /**
     * Inverse of implicit_optional.
     *
     * @default true
     */
    no_implicit_optional?: boolean;
    /**
     * By default, imported values to a module are treated as exported and mypy allows other modules to import them. This flag changes the behavior to not re-export unless the item is imported using from-as or is included in `__all__`. Note this is always treated as enabled for stub files.
     *
     * @default false
     */
    no_implicit_reexport?: boolean;
    /**
     * Enables or disables strict `Optional` checks. If `False`, mypy treats `None` as compatible with every type.
     *
     * @default true
     */
    strict_optional?: boolean;
    /**
     * Warns about unneeded `# type: ignore` comments.
     *
     * @default false
     */
    warn_unused_ignores?: boolean;
    /**
     * Shows errors for missing return statements on some execution paths.
     *
     * @default true
     */
    warn_no_return?: boolean;
    /**
     * Shows a warning when returning a value with type `Any` from a function declared with a non-`Any` return type.
     *
     * @default false
     */
    warn_return_any?: boolean;
    /**
     * Shows a warning when encountering any code inferred to be unreachable or redundant after performing type analysis.
     *
     * @default false
     */
    warn_unreachable?: boolean;
    /**
     * Ignores all non-fatal errors.
     *
     * @default false
     */
    ignore_errors?: boolean;
    /**
     * Causes mypy to suppress errors caused by not being able to fully infer the types of global and class variables.
     *
     * @default false
     */
    allow_untyped_globals?: boolean;
    /**
     * Deprecated alias for `allow_redefinition`.
     * @deprecated
     * @default false
     */
    allow_redefinition_new?: boolean;
    /**
     * By default, mypy won't allow a variable to be redefined with an unrelated type. This flag enables the redefinition of unannotated variables with an arbitrary type. This also requires `local_partial_types` (https://mypy.readthedocs.io/en/stable/config_file.html#confval-local_partial_types), which is enabled by default starting from mypy 2.0.
     *
     * @default false
     */
    allow_redefinition?: boolean;
    /**
     * Allows variables to be redefined with an arbitrary type, as long as the redefinition is in the same block and nesting level as the original definition. This was the behavior of `allow_redefinition` before mypy 2.0.
     *
     * @default false
     */
    allow_redefinition_old?: boolean;
    /**
     * Disallows inferring variable type for `None` from two assignments in different scopes. This is always implicitly enabled when using the mypy daemon (https://mypy.readthedocs.io/en/stable/mypy_daemon.html).
     *
     * @default true
     */
    local_partial_types?: boolean;
    /**
     * Allows disabling one or multiple error codes globally.
     */
    disable_error_code?: string | string[];
    /**
     * Allows enabling one or multiple error codes globally.
     */
    enable_error_code?: string | string[];
    /**
     * Enable additional checks that are technically correct but impractical.
     *
     * @default false
     */
    extra_checks?: boolean;
    /**
     * By default, imported values to a module are treated as exported and mypy allows other modules to import them. When false, mypy will not re-export unless the item is imported using from-as or is included in `__all__`. Note that mypy treats stub files as if this is always disabled.
     *
     * @default true
     */
    implicit_reexport?: boolean;
    /**
     * Make arguments prepended via `Concatenate` be truly positional-only.
     *
     * @default false
     */
    strict_concatenate?: boolean;
    /**
     * Prohibit equality checks, identity checks, and container checks between non-overlapping types.
     *
     * @default false
     */
    strict_equality?: boolean;
    /**
     * Include `None` in strict equality checks. Requires `strict_equality` to be activated.
     *
     * @default false
     */
    strict_equality_for_none?: boolean;
    /**
     * Disable treating `bytearray` and `memoryview` as subtypes of `bytes`. This is enabled by default since mypy 2.0.
     *
     * @default true
     */
    strict_bytes?: boolean;
    /**
     * Enable all optional error checking flags. You can see the list of flags enabled by strict mode in the full `mypy --help` output. The exact list of flags enabled by `strict` may change over time.
     *
     * @default false
     */
    strict?: boolean;
    /**
     * Prefixes each error with the relevant context.
     *
     * @default false
     */
    show_error_context?: boolean;
    /**
     * Shows column numbers in error messages.
     *
     * @default false
     */
    show_column_numbers?: boolean;
    /**
     * UNDOCUMENTED: show links for error codes.
     *
     * @default false
     */
    show_error_code_links?: boolean;
    /**
     * Hides error codes (https://mypy.readthedocs.io/en/stable/error_codes.html#error-codes) in error messages.
     *
     * @default false
     */
    hide_error_codes?: boolean;
    /**
     * Use visually nicer output in error messages: use soft word wrap, show source code snippets, and show error location markers.
     *
     * @default false
     */
    pretty?: boolean;
    /**
     * Shows error messages with color enabled.
     *
     * @default true
     */
    color_output?: boolean;
    /**
     * Shows a short summary line after error messages.
     *
     * @default true
     */
    error_summary?: boolean;
    /**
     * Show absolute paths to files.
     *
     * @default false
     */
    show_absolute_path?: boolean;
    /**
     * Always use `List` instead of `list` in error messages, even on Python 3.9+.
     *
     * @default false
     */
    force_uppercase_builtins?: boolean;
    /**
     * Always use `Union[]` and `Optional[]` for union types in error messages (instead of the `|` operator), even on Python 3.10+.
     *
     * @default false
     */
    force_union_syntax?: boolean;
    /**
     * Enables incremental mode (https://mypy.readthedocs.io/en/stable/command_line.html#incremental).
     *
     * @default true
     */
    incremental?: boolean;
    /**
     * Specifies the location where mypy stores incremental cache info. User home directory and environment variables will be expanded. This setting will be overridden by the `MYPY_CACHE_DIR` environment variable.
     *
     * @default ".mypy_cache"
     */
    cache_dir?: string;
    /**
     * Use an SQLite database to store the cache.
     *
     * @default true
     */
    sqlite_cache?: boolean;
    /**
     * Include fine-grained dependency information in the cache for the mypy daemon (https://mypy.readthedocs.io/en/stable/mypy_daemon.html).
     *
     * @default false
     */
    cache_fine_grained?: boolean;
    /**
     * Makes mypy use incremental cache data even if it was generated by a different version of mypy. (By default, mypy will perform a version check and regenerate the cache if it was written by older versions of mypy.)
     *
     * @default false
     */
    skip_version_check?: boolean;
    /**
     * Skip cache internal consistency checks based on mtime.
     *
     * @default false
     */
    skip_cache_mtime_checks?: boolean;
    /**
     * Use a new experimental cache format for faster incremental builds. Makes incremental builds up to twice as fast. This is experimental and currently only supported when using a compiled version of mypy.
     *
     * @default false
     */
    fixed_format_cache?: boolean;
    /**
     * A comma-separated list of mypy plugins.
     */
    plugins?: string | string[];
    /**
     * Invokes `pdb` (https://docs.python.org/3/library/pdb.html) on fatal error.
     *
     * @default false
     */
    pdb?: boolean;
    /**
     * Shows traceback on fatal error.
     *
     * @default false
     */
    show_traceback?: boolean;
    /**
     * Raise exception on fatal error.
     *
     * @default false
     */
    raise_exceptions?: boolean;
    /**
     * Specifies a custom module to use as a substitute for the `typing` module.
     */
    custom_typing_module?: string;
    /**
     * This specifies the directory where mypy looks for standard library typeshed stubs, instead of the typeshed that ships with mypy. This is primarily intended to make it easier to test typeshed changes before submitting them upstream, but also allows you to use a forked version of typeshed.
     */
    custom_typeshed_dir?: string;
    /**
     * Warns about missing type annotations in typeshed. This is only relevant in combination with `disallow_untyped_defs` or `disallow_incomplete_defs`.
     *
     * @default false
     */
    warn_incomplete_stub?: boolean;
    /**
     * Causes mypy to generate a text file report documenting how many expressions of type `Any` are present within your codebase.
     */
    any_exprs_report?: string;
    /**
     * Causes mypy to generate a Cobertura XML type checking coverage report.
     */
    cobertura_xml_report?: string;
    /**
     * Causes mypy to generate a text file report documenting the functions and lines that are typed and untyped within your codebase.
     */
    linecount_report?: string;
    /**
     * Causes mypy to generate a JSON file that maps each source file's absolute filename to a list of line numbers that belong to typed functions in that file.
     */
    linecoverage_report?: string;
    /**
     * Causes mypy to generate a flat text file report with per-module statistics of how many lines are typechecked etc.
     */
    lineprecision_report?: string;
    /**
     * Causes mypy to generate an XML type checking coverage report.
     */
    xml_report?: string;
    /**
     * Causes mypy to generate a JUnit XML test result document with type checking results. This can make it easier to integrate mypy with continuous integration (CI) tools.
     */
    junit_xml?: string;
    /**
     * Makes script `x` become module `x` instead of `__main__`. This is useful when checking multiple scripts in a single run.
     *
     * @default false
     */
    scripts_are_modules?: boolean;
    /**
     * Warns about per-module sections in the config file that do not match any files processed when invoking mypy. (This requires turning off incremental mode using `incremental = False`.)
     *
     * @default false
     */
    warn_unused_configs?: boolean;
    /**
     * Controls how much debug output will be generated. Higher numbers are more verbose.
     *
     * @default 0
     */
    verbosity?: number;
  }[];
  /**
   * Install detected missing library stub packages using pip
   *
   * @default false
   */
  install_types?: boolean;
  /**
   * Install stubs without asking for confirmation and hide errors, with --install-types
   *
   * @default false
   */
  non_interactive?: boolean;
}
