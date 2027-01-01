/* eslint-disable */

export interface JSONSchemaForCreatomicConfigurationFile {
  /**
   * Control whether tslint is enabled for TypeScript files or not.
   *
   * @default true
   */
  'tslint.enable'?: boolean;
  /**
   * Control whether tslint is enabled for JavaScript files or not.
   *
   * @default false
   */
  'tslint.jsEnable'?: boolean;
  /**
   * An additional rules directory
   *
   * @default ""
   */
  'tslint.rulesDirectory'?: string | string[];
  /**
   * Validate a file when there is only a default tslint configuration is found
   *
   * @default false
   */
  'tslint.validateWithDefaultConfig'?: boolean;
  /**
   * The path to the rules configuration file
   *
   * @default ""
   */
  'tslint.configFile'?: string;
  /**
   * Control if TypeScript definition files should be ignored
   *
   * @default true
   */
  'tslint.ignoreDefinitionFiles'?: boolean;
  /**
   * Configure glob patterns of file paths to exclude from linting
   */
  'tslint.exclude'?: string | string[];
  /**
   * Run the linter on save (onSave) or on type (onType)
   *
   * @default "onType"
   */
  'tslint.run'?: 'onSave' | 'onType';
  /**
   * A path added to NODE_PATH when resolving the tslint module.
   *
   * @default ""
   */
  'tslint.nodePath'?: string;
  /**
   * Turns auto fix on save on or off, or defines which rules (e.g. `no-var-keyword`) to auto fix on save.
   *
   * @default false
   */
  'tslint.autoFixOnSave'?: boolean | string[];
  /**
   * Always show rule failures as warnings, independent of the tslint configuration.
   *
   * @default false
   */
  'tslint.alwaysShowRuleFailuresAsWarnings'?: boolean;
  [k: string]: unknown | undefined;
}
