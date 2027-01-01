/* eslint-disable */

/**
 * Package name.
 */
export type PoetryName = string;
/**
 * Version of the package. It should follow semantic versioning, but it is not enforced.
 */
export type PoetryVersion = string;
/**
 * Short package description.
 */
export type PoetryDescription = string;
/**
 * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
 * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
 *
 * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
 * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
 *
 * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
 * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
 *
 * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
 * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
 */
export type PoetryDependencyAny =
  | PoetryPep440Version
  | (PoetryLongDependency & {
      branch?: never;
      develop?: never;
      file?: never;
      git?: never;
      path?: never;
      rev?: never;
      subdirectory?: never;
      tag?: never;
      url?: never;
    })
  | (PoetryGitDependency & {
      file?: never;
      path?: never;
      source?: never;
      url?: never;
      version?: never;
    })
  | (PoetryFileDependency & {
      'allow-prereleases'?: never;
      'allows-prereleases'?: never;
      branch?: never;
      develop?: never;
      git?: never;
      path?: never;
      rev?: never;
      source?: never;
      subdirectory?: never;
      tag?: never;
      url?: never;
      version?: never;
    })
  | (PoetryPathDependency & {
      'allow-prereleases'?: never;
      'allows-prereleases'?: never;
      branch?: never;
      file?: never;
      git?: never;
      rev?: never;
      source?: never;
      subdirectory?: never;
      tag?: never;
      url?: never;
      version?: never;
    })
  | (PoetryUrlDependency & {
      'allow-prereleases'?: never;
      'allows-prereleases'?: never;
      branch?: never;
      develop?: never;
      file?: never;
      git?: never;
      path?: never;
      rev?: never;
      source?: never;
      subdirectory?: never;
      tag?: never;
      version?: never;
    })
  | PoetryMultipleConstraintsDependency;
/**
 * A version constraint. Validates against the PEP 440's version pattern.
 */
export type PoetryPep440Version = string;
export type PoetryMultipleConstraintsDependency = [
  (
    | PoetryPep440Version
    | (PoetryLongDependency & {
        branch?: never;
        develop?: never;
        file?: never;
        git?: never;
        path?: never;
        rev?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
      })
    | (PoetryGitDependency & {
        file?: never;
        path?: never;
        source?: never;
        url?: never;
        version?: never;
      })
    | (PoetryFileDependency & {
        'allow-prereleases'?: never;
        'allows-prereleases'?: never;
        branch?: never;
        develop?: never;
        git?: never;
        path?: never;
        rev?: never;
        source?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PoetryPathDependency & {
        'allow-prereleases'?: never;
        'allows-prereleases'?: never;
        branch?: never;
        file?: never;
        git?: never;
        rev?: never;
        source?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PoetryUrlDependency & {
        'allow-prereleases'?: never;
        'allows-prereleases'?: never;
        branch?: never;
        develop?: never;
        file?: never;
        git?: never;
        path?: never;
        rev?: never;
        source?: never;
        subdirectory?: never;
        tag?: never;
        version?: never;
      })
  ),
  ...(
    | PoetryPep440Version
    | (PoetryLongDependency & {
        branch?: never;
        develop?: never;
        file?: never;
        git?: never;
        path?: never;
        rev?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
      })
    | (PoetryGitDependency & {
        file?: never;
        path?: never;
        source?: never;
        url?: never;
        version?: never;
      })
    | (PoetryFileDependency & {
        'allow-prereleases'?: never;
        'allows-prereleases'?: never;
        branch?: never;
        develop?: never;
        git?: never;
        path?: never;
        rev?: never;
        source?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PoetryPathDependency & {
        'allow-prereleases'?: never;
        'allows-prereleases'?: never;
        branch?: never;
        file?: never;
        git?: never;
        rev?: never;
        source?: never;
        subdirectory?: never;
        tag?: never;
        url?: never;
        version?: never;
      })
    | (PoetryUrlDependency & {
        'allow-prereleases'?: never;
        'allows-prereleases'?: never;
        branch?: never;
        develop?: never;
        file?: never;
        git?: never;
        path?: never;
        rev?: never;
        source?: never;
        subdirectory?: never;
        tag?: never;
        version?: never;
      })
  )[]
];
/**
 * Pattern that matches `Name <email>` like 'King Arthur' or 'Miss Islington &lt;miss-islington@python.org&gt;'.
 */
export type PoetryAuthorPattern = string;
/**
 * List of authors that contributed to the package. This is typically the main maintainers, not the full list.
 */
export type PoetryAuthors = PoetryAuthorPattern[];
/**
 * List of maintainers, other than the original author(s), that upkeep the package.
 */
export type PoetryMaintainers = PoetryAuthorPattern[];
/**
 * Path to file or directory to include.
 */
export type PoetryIncludePath = string;
/**
 * The format(s) for which the package must be included.
 */
export type PoetryPackageFormats = PoetryPackageFormat | PoetryPackageFormat[];
/**
 * A Python packaging format.
 */
export type PoetryPackageFormat = 'sdist' | 'wheel';
export type PoetryBuildSection = PoetryBuildScript | PoetryBuildConfig;
/**
 * The python script file used to build extensions.
 */
export type PoetryBuildScript = string;
/**
 * A simple script pointing to a callable object.
 */
export type PoetryScriptLegacy = string;
export type PoetryScriptTable =
  | (PoetryExtraScriptLegacy & {
      reference?: never;
      type?: never;
    })
  | (PoetryExtraScripts & {
      callable?: never;
    });
export type PoetryPriority = 'default' | 'primary' | 'secondary' | 'supplemental' | 'explicit';

export interface PartialPoetry {
  /**
   * Whether Poetry operates in package mode or not.
   *
   * @default true
   */
  'package-mode'?: boolean;
  name?: PoetryName;
  version?: PoetryVersion;
  description?: PoetryDescription;
  /**
   * Items: A tag/keyword that this package relates to.
   */
  keywords?: string[];
  /**
   * Homepage URL for the project.
   */
  homepage?: string;
  /**
   * Repository URL for the project.
   */
  repository?: string;
  /**
   * Poetry plugins that are required for this project. Poetry installs missing plugins into a project-specific location when it runs.
   */
  'requires-plugins'?: {
    [k: string]: PoetryDependencyAny | undefined;
  };
  /**
   * The version constraint for Poetry itself. Poetry fails if the running version doesn't satisfy it.
   */
  'requires-poetry'?: string;
  /**
   * Documentation URL for the project.
   */
  documentation?: string;
  /**
   * License name.
   */
  license?: string;
  authors?: PoetryAuthors;
  maintainers?: PoetryMaintainers;
  readme?: string | string[];
  /**
   * A list of trove classifiers.
   */
  classifiers?: string[];
  /**
   * A list of packages to include in the final distribution.
   *
   * Items: Information about where the package resides.
   */
  packages?: {
    include: PoetryIncludePath;
    /**
     * Where the source directory of the package resides.
     */
    from?: string;
    format?: PoetryPackageFormats;
    /**
     * Where the package should be installed in the final distribution.
     */
    to?: string;
  }[];
  /**
   * A list of files and folders to include.
   */
  include?: (
    | PoetryIncludePath
    | {
        path: PoetryIncludePath;
        format?: PoetryPackageFormats;
      }
  )[];
  /**
   * A list of files and folders to exclude.
   */
  exclude?: string[];
  /**
   * This is a hash of package name (keys) and version constraints (values) that are required to run this package.
   */
  dependencies?: {
    /**
     * The Python versions the package is compatible with.
     */
    python?: PoetryPep440Version;
    [k: string]: PoetryDependencyAny | PoetryPep440Version | undefined;
  };
  /**
   * This is a hash of package name (keys) and version constraints (values) that this package requires for developing it (testing tools and such).
   */
  'dev-dependencies'?: {
    [k: string]: PoetryDependencyAny | undefined;
  };
  extras?: {
    /**
     * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
     * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
     */
    [k: string]: string[] | undefined;
  };
  /**
   * This represents groups of dependencies
   */
  group?: {
    /**
     * This represents a single dependency group
     *
     * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
     * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
     */
    [k: string]:
      | {
          /**
           * Whether the dependency group is optional or not
           */
          optional?: boolean;
          /**
           * The dependencies of this dependency group
           */
          dependencies?: {
            [k: string]: PoetryDependencyAny | undefined;
          };
          /**
           * List of dependency group names included in this group.
           */
          'include-groups'?: string[];
        }
      | undefined;
  };
  build?: PoetryBuildSection;
  /**
   * Package names (keys) and version constraints (values) that restrict the build requirements of a package.
   */
  'build-constraints'?: {
    /**
     * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
     * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
     */
    [k: string]:
      | {
          [k: string]: PoetryDependencyAny | undefined;
        }
      | undefined;
  };
  /**
   * A hash of scripts to be installed.
   */
  scripts?: {
    /**
     * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
     * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
     */
    [k: string]: PoetryScriptLegacy | PoetryScriptTable | undefined;
  };
  /**
   * A hash of hashes representing plugins
   */
  plugins?: {
    /**
     * Configuration for the poetry-plugin-dotenv
     */
    dotenv?: {
      /**
       * Flag that prevents the plugin from loading the dotenv file.
       */
      ignore?: string;
      /**
       * Path to the dotenv file. It can be both absolute or relative.
       */
      location?: string;
    };
    /**
     * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
     * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
     */
    [k: string]:
      | {
          /**
           * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
           * via the `patternProperty` "^[a-zA-Z-_.0-9]+$".
           */
          [k: string]: string | undefined;
        }
      | {
          /**
           * Flag that prevents the plugin from loading the dotenv file.
           */
          ignore?: string;
          /**
           * Path to the dotenv file. It can be both absolute or relative.
           */
          location?: string;
        }
      | undefined;
  };
  urls?: {
    /**
     * The full url of the custom url.
     *
     * This interface was referenced by `PartialPoetry`'s JSON-Schema definition
     * via the `patternProperty` "^.+$".
     */
    [k: string]: string | undefined;
  };
  source?: (
    | {
        /**
         * The name of the source.
         */
        name: 'pypi';
        /**
         * The priority of the source.
         */
        priority?: PoetryPriority;
        indexed?: never;
        links?: never;
        url?: never;
      }
    | {
        /**
         * The name of the source.
         */
        name: string;
        /**
         * The url of the source.
         */
        url: string;
        /**
         * The priority of the source.
         */
        priority?: PoetryPriority;
        /**
         * Declare this as a link source. Links at the url can point to sdist or bdist archives.
         */
        links?: boolean;
        /**
         * For PEP 503 simple API repositories, pre-fetch and index the available packages (experimental).
         */
        indexed?: boolean;
      }
  )[];
  [k: string]: unknown | undefined;
}
export interface PoetryLongDependency {
  version?: PoetryPep440Version;
  /**
   * The python versions for which the dependency should be installed.
   */
  python?: string;
  /**
   * The platform(s) for which the dependency should be installed.
   */
  platform?: string;
  /**
   * The PEP 508 compliant environment markers for which the dependency should be installed.
   */
  markers?: string;
  /**
   * Whether the dependency allows prereleases or not.
   */
  'allow-prereleases'?: boolean;
  /**
   * Whether the dependency allows prereleases or not.
   */
  'allows-prereleases'?: boolean;
  /**
   * Whether the dependency is optional or not.
   */
  optional?: boolean;
  /**
   * The required extras for this dependency.
   */
  extras?: string[];
  /**
   * The exclusive source used to search for this dependency.
   */
  source?: string;
}
export interface PoetryGitDependency {
  /**
   * The url of the git repository.
   */
  git: string;
  /**
   * The branch to checkout.
   */
  branch?: string;
  /**
   * The tag to checkout.
   */
  tag?: string;
  /**
   * The revision to checkout.
   */
  rev?: string;
  /**
   * The relative path to the directory where the package is located.
   */
  subdirectory?: string;
  /**
   * The python versions for which the dependency should be installed.
   */
  python?: string;
  /**
   * The platform(s) for which the dependency should be installed.
   */
  platform?: string;
  /**
   * The PEP 508 compliant environment markers for which the dependency should be installed.
   */
  markers?: string;
  /**
   * Whether the dependency allows prereleases or not.
   */
  'allow-prereleases'?: boolean;
  /**
   * Whether the dependency allows prereleases or not.
   */
  'allows-prereleases'?: boolean;
  /**
   * Whether the dependency is optional or not.
   */
  optional?: boolean;
  /**
   * The required extras for this dependency.
   */
  extras?: string[];
  /**
   * Whether to install the dependency in development mode.
   */
  develop?: boolean;
}
export interface PoetryFileDependency {
  /**
   * The path to the file.
   */
  file: string;
  /**
   * The python versions for which the dependency should be installed.
   */
  python?: string;
  /**
   * The platform(s) for which the dependency should be installed.
   */
  platform?: string;
  /**
   * The PEP 508 compliant environment markers for which the dependency should be installed.
   */
  markers?: string;
  /**
   * Whether the dependency is optional or not.
   */
  optional?: boolean;
  /**
   * The required extras for this dependency.
   */
  extras?: string[];
}
export interface PoetryPathDependency {
  /**
   * The path to the dependency.
   */
  path: string;
  /**
   * The python versions for which the dependency should be installed.
   */
  python?: string;
  /**
   * The platform(s) for which the dependency should be installed.
   */
  platform?: string;
  /**
   * The PEP 508 compliant environment markers for which the dependency should be installed.
   */
  markers?: string;
  /**
   * Whether the dependency is optional or not.
   */
  optional?: boolean;
  /**
   * The required extras for this dependency.
   */
  extras?: string[];
  /**
   * Whether to install the dependency in development mode.
   */
  develop?: boolean;
}
export interface PoetryUrlDependency {
  /**
   * The url to the file.
   */
  url: string;
  /**
   * The python versions for which the dependency should be installed.
   */
  python?: string;
  /**
   * The platform(s) for which the dependency should be installed.
   */
  platform?: string;
  /**
   * The PEP 508 compliant environment markers for which the dependency should be installed.
   */
  markers?: string;
  /**
   * Whether the dependency is optional or not.
   */
  optional?: boolean;
  /**
   * The required extras for this dependency.
   */
  extras?: string[];
}
/**
 * Build specific configurations.
 */
export interface PoetryBuildConfig {
  /**
   * Generate and include a setup.py file in sdist.
   *
   * @default true
   */
  'generate-setup-file'?: boolean;
  script?: PoetryBuildScript;
}
/**
 * A script that should be installed only if extras are activated.
 */
export interface PoetryExtraScriptLegacy {
  /**
   * The entry point of the script. Deprecated in favour of reference.
   */
  callable?: PoetryScriptLegacy;
  /**
   * The required extras for this script.
   */
  extras?: string[];
}
/**
 * Either a console entry point or a script file that'll be included in the distribution package.
 */
export interface PoetryExtraScripts {
  /**
   * If type is file this is the relative path of the script file, if console it is the module name.
   */
  reference: string;
  /**
   * Value can be either file or console.
   */
  type: 'file' | 'console';
  /**
   * The required extras for this script. Only applicable if type is console.
   */
  extras?: string[];
}
