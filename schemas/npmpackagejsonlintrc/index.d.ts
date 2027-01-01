/* eslint-disable */

export type Rule =
  /**
   * npm-package-json-lint rule
   *
   * "off" - turns the rule off
   * "warning" - turns the rule on as a warning, which doesn't affect the exit code
   * "error" - turns the rule on as an error, which when triggered generates an exit code of 2
   *
   */
  ('off' | 'warning' | 'error') | unknown[];

export interface JSONSchemaForNpmPackageJsonLintConfigurationFiles {
  /**
   * Use the extends property to inherit rules from a shared configuration file/module.
   */
  extends?: string | string[];
  /**
   * npm-package-json-lint rules are configurable. Use the rules object to specify what rules should be used and what severity level they should follow.
   */
  rules?: RequiredNode & DataType & ValidValues & Dependencies & Format & PackageJsonProperties & Deprecated;
  [k: string]: unknown | undefined;
}
export interface RequiredNode {
  /**
   * Require author property.
   */
  'require-author'?: Rule;
  /**
   * Require bin property.
   */
  'require-bin'?: Rule;
  /**
   * Require bugs property.
   */
  'require-bugs'?: Rule;
  /**
   * Require bundledDependencies property.
   */
  'require-bundledDependencies'?: Rule;
  /**
   * Require config property.
   */
  'require-config'?: Rule;
  /**
   * Require contributors property.
   */
  'require-contributors'?: Rule;
  /**
   * Require cpu property.
   */
  'require-cpu'?: Rule;
  /**
   * Require dependencies property.
   */
  'require-dependencies'?: Rule;
  /**
   * Require description property.
   */
  'require-description'?: Rule;
  /**
   * Require devDependencies property.
   */
  'require-devDependencies'?: Rule;
  /**
   * Require directories property.
   */
  'require-directories'?: Rule;
  /**
   * Require engines property.
   */
  'require-engines'?: Rule;
  /**
   * Require files property.
   */
  'require-files'?: Rule;
  /**
   * Require homepage property.
   */
  'require-homepage'?: Rule;
  /**
   * Require keywords property.
   */
  'require-keywords'?: Rule;
  /**
   * Require license property.
   */
  'require-license'?: Rule;
  /**
   * Require main property.
   */
  'require-main'?: Rule;
  /**
   * Require man property.
   */
  'require-man'?: Rule;
  /**
   * Require module property.
   */
  'require-module'?: Rule;
  /**
   * Require name property.
   */
  'require-name'?: Rule;
  /**
   * Require optionalDependencies property.
   */
  'require-optionalDependencies'?: Rule;
  /**
   * Require os property.
   */
  'require-os'?: Rule;
  /**
   * Require peerDependencies property.
   */
  'require-peerDependencies'?: Rule;
  /**
   * Require preferGlobal property.
   */
  'require-preferGlobal'?: Rule;
  /**
   * Require private property.
   */
  'require-private'?: Rule;
  /**
   * Require publishConfig property.
   */
  'require-publishConfig'?: Rule;
  /**
   * Require repository property.
   */
  'require-repository'?: Rule;
  /**
   * Require scripts property.
   */
  'require-scripts'?: Rule;
  /**
   * Require version property.
   */
  'require-version'?: Rule;
  [k: string]: unknown | undefined;
}
export interface DataType {
  /**
   * Ensure the proper data type is used for bin.
   */
  'bin-type'?: Rule;
  /**
   * Ensure the proper data type is used for bundledDependencies.
   */
  'bundledDependencies-type'?: Rule;
  /**
   * Ensure the proper data type is used for config.
   */
  'config-type'?: Rule;
  /**
   * Ensure the proper data type is used for cpu.
   */
  'cpu-type'?: Rule;
  /**
   * Ensure the proper data type is used for dependencies.
   */
  'dependencies-type'?: Rule;
  /**
   * Ensure the proper data type is used for description.
   */
  'description-type'?: Rule;
  /**
   * Ensure the proper data type is used for devDependencies.
   */
  'devDependencies-type'?: Rule;
  /**
   * Ensure the proper data type is used for directories.
   */
  'directories-type'?: Rule;
  /**
   * Ensure the proper data type is used for engines.
   */
  'engines-type'?: Rule;
  /**
   * Ensure the proper data type is used for files.
   */
  'files-type'?: Rule;
  /**
   * Ensure the proper data type is used for homepage.
   */
  'homepage-type'?: Rule;
  /**
   * Ensure the proper data type is used for keywords.
   */
  'keywords-type'?: Rule;
  /**
   * Ensure the proper data type is used for license.
   */
  'license-type'?: Rule;
  /**
   * Ensure the proper data type is used for main.
   */
  'main-type'?: Rule;
  /**
   * Ensure the proper data type is used for man.
   */
  'man-type'?: Rule;
  /**
   * Ensure the proper data type is used for name.
   */
  'name-type'?: Rule;
  /**
   * Ensure the proper data type is used for optionalDependencies.
   */
  'optionalDependencies-type'?: Rule;
  /**
   * Ensure the proper data type is used for os.
   */
  'os-type'?: Rule;
  /**
   * Ensure the proper data type is used for peerDependencies.
   */
  'peerDependencies-type'?: Rule;
  /**
   * Ensure the proper data type is used for preferGlobal.
   */
  'preferGlobal-type'?: Rule;
  /**
   * Ensure the proper data type is used for private.
   */
  'private-type'?: Rule;
  /**
   * Ensure the proper data type is used for repository.
   */
  'repository-type'?: Rule;
  /**
   * Ensure the proper data type is used for scripts.
   */
  'scripts-type'?: Rule;
  /**
   * Ensure the proper data type is used for version.
   */
  'version-type'?: Rule;
  [k: string]: unknown | undefined;
}
export interface ValidValues {
  /**
   * Requires author to equal one of the supplied values.
   */
  'valid-values-author'?: Rule;
  /**
   * Requires engines to equal one of the supplied values.
   */
  'valid-values-engines'?: Rule;
  /**
   * Requires license to equal one of the supplied values.
   */
  'valid-values-license'?: Rule;
  /**
   * Requires the scope used for the name to equal one of the supplied values.
   */
  'valid-values-name-scope'?: Rule;
  /**
   * Requires private to equal one of the supplied values.
   */
  'valid-values-private'?: Rule;
  /**
   * Requires publishConfig to equal one of the supplied values.
   */
  'valid-values-publishConfig'?: Rule;
  [k: string]: unknown | undefined;
}
export interface Dependencies {
  /**
   * Restrict dependencies from specifying an absolute version.
   */
  'no-absolute-version-dependencies'?: Rule;
  /**
   * Restrict dependencies from using caret version syntax.
   */
  'no-caret-version-dependencies'?: Rule;
  /**
   * Restrict a list of dependencies.
   */
  'no-restricted-dependencies'?: Rule;
  /**
   * Restrict listed dependencies from using pre-release versions.
   */
  'no-restricted-pre-release-dependencies'?: Rule;
  /**
   * Restrict dependencies from using tilde version syntax.
   */
  'no-tilde-version-dependencies'?: Rule;
  /**
   * Restrict dependencies from specifying version 0.x.x modules.
   */
  'prefer-no-version-zero-dependencies'?: Rule;
  /**
   * Require all dependencies to use absolute versions.
   */
  'prefer-absolute-version-dependencies'?: Rule;
  /**
   * Require all dependencies to use caret version syntax.
   */
  'prefer-caret-version-dependencies'?: Rule;
  /**
   * Require all dependencies to use tilde version syntax.
   */
  'prefer-tilde-version-dependencies'?: Rule;
  /**
   * Require dependencies to be listed in alphabetical order.
   */
  'prefer-alphabetical-dependencies'?: Rule;
  /**
   * Restrict devDependencies from specifying an absolute version.
   */
  'no-absolute-version-devDependencies'?: Rule;
  /**
   * Restrict devDependencies from using caret version syntax.
   */
  'no-caret-version-devDependencies'?: Rule;
  /**
   * Restrict a list of devDependencies.
   */
  'no-restricted-devDependencies'?: Rule;
  /**
   * Restrict listed devDependencies from using pre-release versions.
   */
  'no-restricted-pre-release-devDependencies'?: Rule;
  /**
   * Restrict devDependencies from using tilde version syntax.
   */
  'no-tilde-version-devDependencies'?: Rule;
  /**
   * Restrict devDependencies from specifying version 0.x.x modules.
   */
  'prefer-no-version-zero-devDependencies'?: Rule;
  /**
   * Require all devDependencies to use absolute versions.
   */
  'prefer-absolute-version-devDependencies'?: Rule;
  /**
   * Require all devDependencies to use caret version syntax.
   */
  'prefer-caret-version-devDependencies'?: Rule;
  /**
   * Require all devDependencies to use tilde version syntax.
   */
  'prefer-tilde-version-devDependencies'?: Rule;
  /**
   * Require devDependencies to be listed in alphabetical order.
   */
  'prefer-alphabetical-devDependencies'?: Rule;
  /**
   * Require bundledDependencies to be listed in alphabetical order.
   */
  'prefer-alphabetical-bundledDependencies'?: Rule;
  /**
   * Require optionalDependencies to be listed in alphabetical order.
   */
  'prefer-alphabetical-optionalDependencies'?: Rule;
  /**
   * Require peerDependencies to be listed in alphabetical order.
   */
  'prefer-alphabetical-peerDependencies'?: Rule;
  [k: string]: unknown | undefined;
}
export interface Format {
  /**
   * Require description formatting rules, such as: requiring the first letter be capitalized and/or ending with a period.
   */
  'description-format'?: Rule;
  /**
   * Require name to be lowercase.
   */
  'name-format'?: Rule;
  /**
   * Require version to follow semver.
   */
  'version-format'?: Rule;
  [k: string]: unknown | undefined;
}
export interface PackageJsonProperties {
  /**
   * Require all package.json properties to be in a specified order.
   */
  'prefer-property-order'?: Rule;
  [k: string]: unknown | undefined;
}
export interface Deprecated {
  /**
   * Ensure engineStrict is not present in package.json file.
   */
  'prefer-no-engineStrict'?: Rule;
  [k: string]: unknown | undefined;
}
