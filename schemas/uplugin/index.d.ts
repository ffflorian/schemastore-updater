/* eslint-disable */

export type URL = string;
/**
 * Enumerates build target types.
 */
export type BuildTargetType = 'Unknown' | 'Game' | 'Server' | 'Client' | 'Editor' | 'Program';
/**
 * Available build configurations. Mirrored from `UnrealTargetConfiguration`.
 */
export type BuildConfiguration = 'Unknown' | 'Debug' | 'DebugGame' | 'Development' | 'Shipping' | 'Test';

/**
 * Descriptor for plugins. Contains all the information contained within a `.uplugin` file.
 */
export interface JSONSchemaForUnrealEngineUplugin {
  /**
   * Determine the initial feature state for a built-in plugin
   *
   * @default "Active"
   */
  BuiltInInitialFeatureState?: 'Installed' | 'Registered' | 'Loaded' | 'Active';
  /**
   * Can this plugin contain content?
   *
   * @default false
   */
  CanContainContent?: boolean;
  /**
   * Can this plugin contain Verse code?
   *
   * @default false
   */
  CanContainVerse?: boolean;
  /**
   * When true, this plugin's modules will not be loaded automatically nor will it's content be mounted automatically.
   *
   * @default false
   */
  ExplicitlyLoaded?: boolean;
  /**
   * When true, an empty SupportedTargetPlatforms is interpreted as 'no platforms' with the expectation that explicit platforms will be added in plugin platform extensions
   *
   * @default false
   */
  HasExplicitPlatforms?: boolean;
  /**
   * Signifies that the plugin was installed on top of the engine
   *
   * @default false
   */
  Installed?: boolean;
  /**
   * Marks the plugin as beta in the UI
   *
   * @default false
   */
  IsBetaVersion?: boolean;
  /**
   * Marks the plugin as experimental in the UI
   *
   * @default false
   */
  IsExperimentalVersion?: boolean;
  /**
   * For auto-generated plugins that should not be listed in the plugin browser for users to disable freely.
   *
   * @default false
   */
  IsHidden?: boolean;
  /**
   * If true, this plugin from a platform extension extending another plugin
   *
   * @default false
   */
  bIsPluginExtension?: boolean;
  /**
   * For plugins that are under a platform folder (eg. /PS4/), determines whether compiling the plugin requires the build platform and/or SDK to be available
   *
   * @default false
   */
  RequiresBuildPlatform?: boolean;
  /**
   * The name of the category this plugin
   *
   * @default "Other"
   */
  Category?: string;
  /**
   * The company or individual who created this plugin.
   */
  CreatedBy?: string;
  /**
   * Hyperlink URL string for the company or individual who created this plugin. This is optional.
   */
  CreatedByURL?: URL;
  /**
   * Description of the plugin
   */
  Description?: string;
  /**
   * Documentation URL string.
   */
  DocsURL?: URL;
  /**
   * Optional custom virtual path to display in editor to better organize.
   */
  EditorCustomVirtualPath?: string;
  /**
   * Whether this plugin should be enabled by default for all projects
   *
   * @default false
   */
  EnabledByDefault?: boolean;
  /**
   * Version of the engine that this plugin is compatible with
   */
  EngineVersion?: string;
  /**
   * Descriptor version number.
   *
   * @default 3
   */
  FileVersion: number;
  /**
   * Friendly name of the plugin
   */
  FriendlyName?: string;
  /**
   * List of all localization targets associated with this plugin
   */
  LocalizationTargets?: {
    /**
     * When should the localization data associated with a target should be loaded?
     */
    LoadingPolicy: 'Never' | 'Always' | 'Editor' | 'Game' | 'PropertyNames' | 'ToolTips' | 'Max';
    /**
     * Name of this target
     */
    Name: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Marketplace URL for this plugin.
   */
  MarketplaceURL?: string;
  /**
   * List of all modules associated with this plugin
   */
  Modules?: ModuleDescriptor[];
  /**
   * If specified, this is the real plugin that this one is just extending
   */
  ParentPluginName?: string;
  /**
   * Plugins used by this plugin
   */
  Plugins?: PluginReferenceDescriptor[];
  /**
   * Post-build steps for each host platform
   */
  PostBuildSteps?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Pre-build steps for each host platform
   */
  PreBuildSteps?: {
    [k: string]: unknown | undefined;
  };
  /**
   * List of programs that are supported by this plugin.
   */
  SupportedPrograms?: string[];
  /**
   * Controls a subset of platforms that can use this plugin, and which ones will stage the `.uplugin` file and content files.
   */
  SupportedTargetPlatforms?: string[];
  /**
   * Support URL/email for this plugin.
   */
  SupportURL?: string;
  /**
   * Version number for the plugin.
   *
   * @default 1
   */
  Version?: number;
  /**
   * Name of the version for this plugin.
   *
   * @default "1.0"
   */
  VersionName?: string;
}
/**
 * Description of a loadable module.
 */
export interface ModuleDescriptor {
  /**
   * List of additional dependencies for building this module.
   */
  AdditionalDependencies?: string[];
  /**
   * When true, an empty PlatformAllowList is interpreted as 'no platforms' with the expectation that explicit platforms will be added in plugin extensions
   *
   * @default false
   */
  HasExplicitPlatforms?: boolean;
  /**
   * When should the module be loaded during the startup sequence? This is sort of an advanced setting.
   */
  LoadingPhase?:
    | 'EarliestPossible'
    | 'PostConfigInit'
    | 'PostSplashScreen'
    | 'PreEarlyLoadingScreen'
    | 'PreLoadingScreen'
    | 'PreDefault'
    | 'Default'
    | 'PostDefault'
    | 'PostEngineInit'
    | 'None'
    | 'Max';
  /**
   * Name of this module
   */
  Name?: string;
  /**
   * List of allowed platforms
   */
  PlatformAllowList?: string[];
  /**
   * List of disallowed platforms
   */
  PlatformDenyList?: string[];
  /**
   * List of allowed programs
   */
  ProgramAllowList?: string[];
  /**
   * List of disallowed programs
   */
  ProgramDenyList?: string[];
  /**
   * List of allowed targets
   */
  TargetAllowList?: BuildTargetType[];
  /**
   * List of allowed target configurations
   */
  TargetConfigurationAllowList?: BuildConfiguration[];
  /**
   * List of disallowed target configurations
   */
  TargetConfigurationDenyList?: BuildConfiguration[];
  /**
   * List of disallowed targets
   */
  TargetDenyList?: BuildTargetType[];
  /**
   * Usage type of module
   */
  Type?:
    | 'Runtime'
    | 'RuntimeNoCommandlet'
    | 'RuntimeAndProgram'
    | 'CookedOnly'
    | 'UncookedOnly'
    | 'Developer'
    | 'DeveloperTool'
    | 'Editor'
    | 'EditorNoCommandlet'
    | 'EditorAndProgram'
    | 'Program'
    | 'ServerOnly'
    | 'ClientOnly'
    | 'ClientOnlyNoCommandlet'
    | 'Max';
  [k: string]: unknown | undefined;
}
/**
 * Descriptor for a plugin reference.
 */
export interface PluginReferenceDescriptor {
  /**
   * Whether it should be enabled by default
   *
   * @default true
   */
  Enabled: boolean;
  /**
   * When true, empty `SupportedTargetPlatforms` and `PlatformAllowList` are interpreted as *no platforms* with the expectation that explicit platforms will be added in plugin platform extensions
   *
   * @default false
   */
  HasExplicitPlatforms?: boolean;
  /**
   * Whether this plugin is optional, and the game should silently ignore it not being present
   *
   * @default false
   */
  Optional?: boolean;
  /**
   * Description of the plugin for users that do not have it installed.
   */
  Description?: string;
  /**
   * URL for this plugin on the marketplace, if the user doesn't have it installed.
   */
  MarketplaceURL?: string;
  /**
   * Name of the plugin
   */
  Name: string;
  /**
   * List of allowed platforms
   */
  PlatformAllowList?: string[];
  /**
   * List of disallowed platforms
   */
  PlatformDenyList?: string[];
  /**
   * List of allowed targets
   */
  TargetAllowList?: BuildTargetType[];
  /**
   * List of allowed target configurations
   */
  TargetConfigurationAllowList?: BuildConfiguration[];
  /**
   * List of disallowed target configurations
   */
  TargetConfigurationDenyList?: BuildConfiguration[];
  /**
   * List of disallowed targets
   */
  TargetDenyList?: BuildTargetType[];
  [k: string]: unknown | undefined;
}
