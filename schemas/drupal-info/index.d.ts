/* eslint-disable */

export type JSONSchemaForDrupalExtensionInfoFile = (
  | {
      type: 'module';
      /**
       * A route name of the configuration form
       */
      configure?: string;
      dependencies?: ExtensionDependency[];
      test_dependencies?: DependenciesThatAreNeededToRunCertainAutomatedTestsForThisExtension;
    }
  | {
      type: 'theme';
      /**
       * @default "classy"
       */
      'base theme'?: string | boolean;
      /**
       * A list of libraries to add to all pages where the theme is active
       */
      libraries?: string[];
      'libraries-override'?: ACollectionOfLibrariesAndAssetsToOverride;
      'libraries-extend'?: ACollectionOfLibrariesAndAssetsToAddWheneverALibraryIsAttached;
      /**
       * The theme engine
       *
       * @default "twig"
       */
      engine?: string;
      /**
       * The path to logo relative to the theme's .info.yml
       */
      logo?: string;
      /**
       * The path to screenshot relative to the theme's .info.yml file
       */
      screenshot?: string;
      regions?: AListOfThemeRegions;
      /**
       * A list of inherited regions to remove
       */
      regions_hidden?: unknown[];
      /**
       * A list of features to expose on the theme 'Settings' page
       */
      features?: string[];
      /**
       * A list of stylesheets from other modules or themes to remove from all pages where the theme is active
       */
      'stylesheets-remove'?: string[];
      /**
       * A list of stylesheets to add to the CKEditor frame
       */
      ckeditor_stylesheets?: string[];
    }
  | {
      type: 'profile';
      distribution?: DeclareTheInstallationProfileAsADistribution;
      dependencies?: RequiredModules;
      install?: ModulesToInstallToSupportTheProfile;
      themes?: ListAnyThemesThatShouldBeInstalledAsPartOfTheProfileInstallation;
    }
  | {
      type: 'theme_engine';
    }
) & {
  /**
   * The human-readable name
   */
  name: string;
  type: 'module' | 'theme' | 'profile' | 'theme_engine';
  core?: string;
  /**
   * Semantic core version requirement
   */
  core_version_requirement: string;
  /**
   * Extension description
   */
  description?: string;
  /**
   * A key that allows to group extension together an administrative pages
   */
  package?: string;
  /**
   * The version of the extension
   */
  version?: string;
  /**
   * The machine name of extension project on drupal.org
   */
  project?: string;
  /**
   * The date and time when the extension was packaged
   */
  datestamp?: number;
  /**
   * Do not the extension in admin interface
   */
  hidden?: boolean;
  /**
   * The minimal PHP version that is required for this extension
   */
  php?: string | number;
  [k: string]: unknown | undefined;
};
export type ExtensionDependency = string;
export type DependenciesThatAreNeededToRunCertainAutomatedTestsForThisExtension = ExtensionDependency[];
export type MachineName = string;
export type ModuleOfAnInstallProfileWithOrWithoutItsProject = string;
export type RequiredModules = ModuleOfAnInstallProfileWithOrWithoutItsProject[];
export type ModulesToInstallToSupportTheProfile = ModuleOfAnInstallProfileWithOrWithoutItsProject[];
export type ListAnyThemesThatShouldBeInstalledAsPartOfTheProfileInstallation = MachineName[];

export interface ACollectionOfLibrariesAndAssetsToOverride {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | string
    | boolean
    | undefined;
}
export interface ACollectionOfLibrariesAndAssetsToAddWheneverALibraryIsAttached {
  [k: string]: unknown[] | undefined;
}
export interface AListOfThemeRegions {
  [k: string]: string | undefined;
}
export interface DeclareTheInstallationProfileAsADistribution {
  /**
   * The distribution name
   */
  name?: string;
  install?: {
    theme?: MachineName;
    /**
     * The page to visit after the installation of the distribution
     */
    finish_url?: string;
    [k: string]: unknown | undefined;
  };
  langcode?: string;
  [k: string]: unknown | undefined;
}
