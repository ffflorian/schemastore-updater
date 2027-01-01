/* eslint-disable */

export type InputSet =
  | {
      include?: _ListOfGlobs;
      exclude?: _ListOfGlobs;
    }
  | _ListOfGlobs;
export type _ListOfGlobs = string[];
/**
 * A target key has two parts, a package and a name. They are separated by a colon.
 */
export type AnIdentifierForATarget = string;
/**
 * On which packages the builder is applied by default
 */
export type AutoApply = 'none' | 'dependents' | 'all_packages' | 'root_package';
/**
 * To construct a key, you join the package name and the builder name with a colon. The legacy separator `|` is accepted too.
 */
export type AnIdentifierForABuilder = string;
export type RunsBefore = AnIdentifierForABuilder[];
/**
 * Whether the outputs should be stored in a hidden cache or in the source directory.
 */
export type BuildTo = 'cache' | 'source';

/**
 * Configuration for Dart's build system
 */
export interface BuildYamlFiles {
  targets?: {
    [k: string]: BuildTarget | undefined;
  };
  builders?: {
    [k: string]: BuilderDefinition | undefined;
  };
  post_process_builders?: {
    [k: string]: PostProcessBuilderDefinition | undefined;
  };
  global_options?: {
    [k: string]: GlobalBuilderOptions | undefined;
  };
  additional_public_assets?: _ListOfGlobs;
  /**
   * Triggers for the builders that have the option `run_only_if_triggered`. A builder runs if one of its triggers matches.
   * https://github.com/dart-lang/build/blob/master/build_config/README.md#triggers
   */
  triggers?: {
    [k: string]: string[] | undefined;
  };
}
export interface BuildTarget {
  /**
   * @default true
   */
  auto_apply_builders?: boolean;
  builders?: {
    [k: string]: TargetBuilderConfig | undefined;
  };
  dependencies?: AnIdentifierForATarget[];
  sources?: InputSet;
}
export interface TargetBuilderConfig {
  /**
   * @default true
   */
  enabled?: boolean;
  generate_for?: InputSet;
  options?: OptionsToApplyToABuilder;
  dev_options?: OptionsToApplyToABuilder;
  release_options?: OptionsToApplyToABuilder;
}
/**
 * An arbitrary Map<String, dynamic> of configuration options exposed by the individual builders. See the documentation for the builder you are configuring for guidance.
 */
export interface OptionsToApplyToABuilder {
  [k: string]: unknown | undefined;
}
export interface BuilderDefinition {
  builder_factories?: string[];
  import?: string;
  build_extensions?: {
    [k: string]: string[] | undefined;
  };
  /**
   * @default "none"
   */
  auto_apply?: AutoApply;
  required_inputs?: string[];
  runs_before?: RunsBefore;
  applies_builders?: AnIdentifierForABuilder[];
  /**
   * @default false
   */
  is_optional?: boolean;
  /**
   * @default "cache"
   */
  build_to?: BuildTo;
  /**
   * Whether this builder adds code to a library using `BuildStep.librarySourceSink`. Requires `build_to: source` and cannot be combined with `is_optional: true`.
   *
   * @default false
   */
  adds_to_library?: boolean;
  defaults?: TargetBuilderConfigDefaults;
  /**
   * The name of the dart_library target that contains the import
   * @deprecated
   */
  target?: string;
}
export interface TargetBuilderConfigDefaults {
  generate_for?: InputSet;
  options?: OptionsToApplyToABuilder;
  dev_options?: OptionsToApplyToABuilder;
  release_options?: OptionsToApplyToABuilder;
}
export interface PostProcessBuilderDefinition {
  builder_factory?: string;
  import?: string;
  input_extensions?: string[];
  defaults?: TargetBuilderConfigDefaults;
}
export interface GlobalBuilderOptions {
  options?: OptionsToApplyToABuilder;
  dev_options?: OptionsToApplyToABuilder;
  release_options?: OptionsToApplyToABuilder;
  runs_before?: RunsBefore;
}
