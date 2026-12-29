/* eslint-disable */

/**
 * Configuration file for Periphery, a tool that finds unused code in Swift projects.
 * https://periphery.pro/docs/configuration/
 */
export interface PeripheryConfiguration {
  /**
   * Hide all baselined results, including prerequisites for removing new findings.
   * https://periphery.pro/docs/configuration/
   */
  always_exclude_baseline_results?: boolean;
  /**
   * Path to the baseline file used to filter results.
   * https://periphery.pro/docs/configuration/
   */
  baseline?: string;
  /**
   * DEPRECATED. Enable Bazel project mode. Migrate to the `rules_periphery` Bazel module.
   */
  bazel?: boolean;
  /**
   * DEPRECATED. Enable Bazel visibility checking. Migrate to the `rules_periphery` Bazel module.
   */
  bazel_check_visibility?: boolean;
  /**
   * DEPRECATED. Filter pattern applied to the Bazel top-level targets query. Migrate to the `rules_periphery` Bazel module.
   */
  bazel_filter?: string;
  /**
   * DEPRECATED. Path to a global index store populated by Bazel. Used instead of individual module stores. Migrate to the `rules_periphery` Bazel module.
   */
  bazel_index_store?: string;
  /**
   * DEPRECATED. Query expression used for the Bazel top-level targets query. Overrides the default query and bypasses `bazel_filter`. Migrate to the `rules_periphery` Bazel module.
   */
  bazel_query?: string;
  /**
   * Arguments passed to the underlying build tool, which is either `swift build` or `xcodebuild` depending on the project. Values containing whitespace or shell metacharacters must be quoted.
   * https://periphery.pro/docs/configuration/
   */
  build_arguments?: string[];
  /**
   * Clean existing build artifacts before building.
   * https://periphery.pro/docs/configuration/
   */
  clean_build?: boolean;
  /**
   * Colored output mode.
   * https://periphery.pro/docs/configuration/
   */
  color?: 'auto' | 'always' | 'never';
  /**
   * Disable suggestions to class-constrain protocols implemented only by reference types.
   * https://periphery.pro/docs/configuration/
   */
  disable_class_only_protocol_analysis?: boolean;
  /**
   * Disable identification of redundant open accessibility.
   * https://periphery.pro/docs/configuration/
   */
  disable_redundant_open_analysis?: boolean;
  /**
   * Disable identification of redundant public accessibility.
   * https://periphery.pro/docs/configuration/
   */
  disable_redundant_public_analysis?: boolean;
  /**
   * Disable identification of unused enum associated values.
   * https://periphery.pro/docs/configuration/
   */
  disable_unused_associated_value_analysis?: boolean;
  /**
   * Disable identification of unused imports.
   * https://periphery.pro/docs/configuration/
   */
  disable_unused_import_analysis?: boolean;
  /**
   * Disable checking for updates.
   * https://periphery.pro/docs/configuration/
   */
  disable_update_check?: boolean;
  /**
   * Targets to exclude from indexing.
   * https://periphery.pro/docs/configuration/
   */
  exclude_targets?: string[];
  /**
   * Exclude test targets from indexing.
   * https://periphery.pro/docs/configuration/
   */
  exclude_tests?: boolean;
  /**
   * Names of external protocols that inherit Codable. Properties and CodingKey enums of types conforming to these protocols will be retained.
   * https://periphery.pro/docs/configuration/
   */
  external_codable_protocols?: string[];
  /**
   * Names of external protocols that inherit Encodable. Properties and CodingKey enums of types conforming to these protocols will be retained.
   * https://periphery.pro/docs/configuration/
   */
  external_encodable_protocols?: string[];
  /**
   * Names of XCTestCase subclasses that reside in external targets.
   * https://periphery.pro/docs/configuration/
   */
  external_test_case_classes?: string[];
  /**
   * Output format.
   * https://periphery.pro/docs/configuration/
   */
  format?:
    | 'xcode'
    | 'github-actions'
    | 'github-markdown'
    | 'gitlab-codequality'
    | 'checkstyle'
    | 'codeclimate'
    | 'csv'
    | 'json'
    | 'agent-prompt'
    | string;
  /**
   * Project configuration for non-Apple build systems.
   * https://periphery.pro/docs/configuration/
   */
  generic_project_config?: string;
  /**
   * Source file globs to exclude from indexing.
   * https://periphery.pro/docs/configuration/
   */
  index_exclude?: string[];
  /**
   * Index store paths. Implies `skip_build`.
   * https://periphery.pro/docs/configuration/
   */
  index_store_path?: string | string[];
  /**
   * JSON package manifest path (obtained using swift package describe --type json or manually).
   * https://periphery.pro/docs/configuration/
   */
  json_package_manifest_path?: string;
  /**
   * Format of the metrics file. Used with `write_metrics`.
   * https://periphery.pro/docs/configuration/
   */
  metrics_format?: ('prometheus' | 'openmetrics') | string;
  /**
   * Public SPIs (System Programming Interfaces) to check for unused code even when `retain_public` is enabled.
   * https://periphery.pro/docs/configuration/
   */
  no_retain_spi?: string[];
  /**
   * Path to your project's .xcodeproj or .xcworkspace.
   * https://periphery.pro/docs/configuration/
   */
  project?: string;
  /**
   * Only output results.
   * https://periphery.pro/docs/configuration/
   */
  quiet?: boolean;
  /**
   * Output result paths relative to the current directory.
   * https://periphery.pro/docs/configuration/
   */
  relative_results?: boolean;
  /**
   * Source file globs to exclude from the results. Note that this option is purely cosmetic, these files will still be indexed.
   * https://periphery.pro/docs/configuration/
   */
  report_exclude?: string[];
  /**
   * Source file globs to include in the results. This option supersedes `report_exclude`. Note that this option is purely cosmetic, these files will still be indexed.
   * https://periphery.pro/docs/configuration/
   */
  report_include?: string[];
  /**
   * Retain properties that are assigned, but never used.
   * https://periphery.pro/docs/configuration/
   */
  retain_assign_only_properties?: boolean;
  /**
   * Property types to retain if the property is assigned, but never read.
   * https://periphery.pro/docs/configuration/
   */
  retain_assign_only_property_types?: string[];
  /**
   * Retain properties on Codable types (including Encodable and Decodable).
   * https://periphery.pro/docs/configuration/
   */
  retain_codable_properties?: boolean;
  /**
   * Retain properties on Encodable types only.
   * https://periphery.pro/docs/configuration/
   */
  retain_encodable_properties?: boolean;
  /**
   * Retain properties on Equatable types, including Hashable types.
   * https://periphery.pro/docs/configuration/
   */
  retain_equatable_properties?: boolean;
  /**
   * Source file globs for which all containing declarations will be retained.
   * https://periphery.pro/docs/configuration/
   */
  retain_files?: string[];
  /**
   * Retain properties on Hashable types.
   * https://periphery.pro/docs/configuration/
   */
  retain_hashable_properties?: boolean;
  /**
   * Retain declarations that are exposed to Objective-C implicitly by inheriting NSObject classes, or explicitly with the @objc and @objcMembers attributes.
   * https://periphery.pro/docs/configuration/
   */
  retain_objc_accessible?: boolean;
  /**
   * Retain declarations that are exposed to Objective-C explicitly with the @objc and @objcMembers attributes.
   * https://periphery.pro/docs/configuration/
   */
  retain_objc_annotated?: boolean;
  /**
   * Retain all public declarations, recommended for framework/library projects.
   * https://periphery.pro/docs/configuration/
   */
  retain_public?: boolean;
  /**
   * Retain SwiftUI previews.
   * https://periphery.pro/docs/configuration/
   */
  retain_swift_ui_previews?: boolean;
  /**
   * Names of unused imported modules to retain.
   * https://periphery.pro/docs/configuration/
   */
  retain_unused_imported_modules?: string[];
  /**
   * Retain unused protocol function parameters, even if the parameter is unused in all conforming functions.
   * https://periphery.pro/docs/configuration/
   */
  retain_unused_protocol_func_params?: boolean;
  /**
   * Schemes to build. All targets built by these schemes will be scanned.
   * https://periphery.pro/docs/configuration/
   */
  schemes?: string[];
  /**
   * Skip the project build step.
   * https://periphery.pro/docs/configuration/
   */
  skip_build?: boolean;
  /**
   * DEPRECATED. Skip schemes validation. Removed in Periphery 1.0.0.beta.4.
   */
  skip_schemes_validation?: boolean;
  /**
   * Exit with non-zero status if any unused code is found.
   * https://periphery.pro/docs/configuration/
   */
  strict?: boolean;
  /**
   * Report superfluous ignore comments.
   * https://periphery.pro/docs/configuration/
   */
  superfluous_ignore_comments?: boolean;
  /**
   * Enable verbose logging.
   * https://periphery.pro/docs/configuration/
   */
  verbose?: boolean;
  /**
   * Path to the file where the baseline is written. Set `baseline` to the same path in later scans to exclude the recorded results.
   * https://periphery.pro/docs/configuration/
   */
  write_baseline?: string;
  /**
   * File path where scan metrics are written, independently of the results format.
   * https://periphery.pro/docs/configuration/
   */
  write_metrics?: string;
  /**
   * File path where formatted results are written.
   * https://periphery.pro/docs/configuration/
   */
  write_results?: string;
  /**
   * DEPRECATED. Arguments passed to `xcodebuild -list`. Removed in Periphery 1.0.0.beta.4.
   */
  xcode_list_arguments?: string[];
  [k: string]: unknown | undefined;
}
