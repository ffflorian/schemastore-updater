/* eslint-disable */

/**
 * A list of user interface themes that contrast well enough with this icon
 */
export type SupportedThemes =
  ['lightest' | 'light' | 'dark' | 'darkest', ...('lightest' | 'light' | 'dark' | 'darkest')[]] | unknown[];
/**
 * Specifies the contexts in which this icon should be displayed
 */
export type IconSpecies = unknown[];
/**
 * An icon representing the plug-in as a whole, adapted to different themes. Must be of the "pluginList" species and 24x24 in size
 */
export type PlugInIcons = (IconDefinition & {
  /**
   * @default ["pluginList"]
   */
  species?: ['pluginList'];
})[];
/**
 * The host program(s) this plug-in is intended to run on. An array may only be provided during development; a single host must be specified when submitting to the plug-in marketplace
 */
export type HostProgram = HostDefinition | HostDefinition[];
export type HostDefinition = (
  | {
      app: 'PS';
      data?: HostSpecificInformation;
    }
  | {
      app: 'ID' | 'XD';
    }
) & {
  app: App;
  /**
   * Minimum version
   *
   * The minimum host version required to run this plug-in. At least two segments must be specified
   */
  minVersion: string;
  /**
   * Maximum version
   *
   * The maximum host version supported by this plug-in. At least two segments ("x.y") must be specified
   */
  maxVersion?: string;
};
/**
 * Specifies the execution model for plug-in actions that modify the document state
 * https://developer.adobe.com/photoshop/uxp/2022/guides/uxp_guide/uxp-misc/manifest-v4/photoshop-manifest/#apiversion
 */
export type UXPInterfaceVersion = number & (DeprecatedOriginalExecutionModel | NewModalBasedExecutionModel);
export type DeprecatedOriginalExecutionModel = 1;
export type NewModalBasedExecutionModel = 2;
/**
 * Specifies at which point the plug-in is initialized
 * https://developer.adobe.com/photoshop/uxp/2022/guides/uxp_guide/uxp-misc/manifest-v4/photoshop-manifest/#loadevent
 */
export type PlugInInitializationEvent =
  /**
   * Specifies that this plug-in is initialized when one of its entry points must be made available
   */
  (
    | 'use'
    /**
     * Specifies that this plug-in is initialized as soon as the host program starts up, which may hinder start-up performance
     */
    | 'startup'
  ) &
    string;
/**
 * The host program
 */
export type App = (AdobePhotoshop | AdobeInDesign | AdobeXD) & string;
export type AdobePhotoshop = 'PS';
export type AdobeInDesign = 'ID';
export type AdobeXD = 'XD';
export type EntryPointType = 'command' | 'panel';
/**
 * A textual label associated with this entry point that will be displayed to the user
 */
export type EntryPointLabel = string | LocalizedString;
/**
 * A list of commands and panels that this plug-in provides
 */
export type EntryPoints = {
  type: EntryPointType;
  /**
   * Entry point ID
   *
   * A unique identifier associated with this entry point
   */
  id: string;
  label: EntryPointLabel;
  [k: string]: unknown | undefined;
}[];
/**
 * A list of host names that the plug-in may send requests to, or "all"
 */
export type AllowedDomainNames =
  | string[]
  /**
   * Specifies that the plug-in may send requests to any host name
   */
  | 'all';
/**
 * Allows the plug-in to access the clipboard
 */
export type ClipboardAccess =
  /**
   * Allows the plug-in to read from the clipboard
   */
  (
    | 'read'
    /**
     * Allows the plug-in to read from and write to the clipboard
     */
    | 'readAndWrite'
  ) &
    string;
/**
 * Allows the plug-in to access the local file system
 */
export type LocalFileSystemAccess =
  /**
   * Allows the plug-in to access its own storage only through the "plugin:", "plugin-data:", and "plugin-temp:" URI schemes
   */
  (
    | 'plugin'
    /**
     * Allows the plug-in to access files chosen by the user through a file picker interface
     */
    | 'request'
    /**
     * Gives the plug-in full access to the file system
     */
    | 'fullAccess'
  ) &
    string;

export interface AdobeUXPPlugInManifest {
  /**
   * Plug-in ID
   *
   * A unique identifier for this plug-in. A globally unique ID may be obtained from Adobe's Developer Distribution portal
   * https://developer.adobe.com/distribute/home
   */
  id: string;
  /**
   * Plug-in name
   *
   * The name of this plug-in. It should match the project name from Adobe's Developer Distribution portal
   */
  name: string;
  /**
   * Plug-in version
   *
   * The current version number of this plug-in, in the format "major.minor.patch", where "minor" and "patch" are optional
   */
  version: string;
  /**
   * The version of this UXP manifest file (5)
   *
   * @default 5
   */
  manifestVersion: 5;
  /**
   * Main entry point
   *
   * Relative path to the plug-in initialization file, which must be either a JavaScript program or an HTML document
   *
   * @default "main.js"
   */
  main?: string;
  icons?: PlugInIcons;
  host?: HostProgram;
  entrypoints: EntryPoints;
  requiredPermissions?: {
    network?: NetworkAccess;
    clipboard?: ClipboardAccess;
    /**
     * @default "plugin"
     */
    localFileSystem?: LocalFileSystemAccess;
    launchProcess?: ProcessLaunching;
    /**
     * String-based evaluation
     *
     * Allows the plug-in to evaluate code from strings, including JavaScript eval() and HTML inline event handlers
     *
     * @default false
     */
    allowCodeGenerationFromStrings?: boolean;
    ipc?: InterPluginCommunication;
    webview?: WebViewSupport;
    /**
     * User identification
     *
     * This feature is only available from UXP 7.3. Allows the plug-in to identify the current user's Creative Cloud account
     * https://developer.adobe.com/photoshop/uxp/2022/guides/uxp_guide/uxp-misc/manifest-v5/#guid
     *
     * @default false
     */
    enableUserInfo?: boolean;
  };
  featureFlags?: ExperimentalFeatureFlags;
  strings?: LocalizedStrings;
}
export interface IconDefinition {
  /**
   * Icon width
   *
   * The icon width in logical pixels
   */
  width: number;
  /**
   * Icon height
   *
   * The icon's height in logical pixels
   */
  height: number;
  /**
   * Base icon path
   *
   * Relative base path of the icon files, excluding the "@1x" scale descriptor. For example, use "icons/icons.png" for the true file names "icons/icons@1x.png" and "icons/icons@2x.png"
   */
  path: string;
  /**
   * Available icon scales
   *
   * A list of image scales provided. The image file names must suffix the base name with "@(scale)x"; for example, "icons/icon@1x.png" and "icons/icon@2x.png" for scales [1, 2]
   *
   * @default [1]
   */
  scale?: [number, ...number[]];
  /**
   * @default ["all"]
   */
  theme?: SupportedThemes;
  species?: IconSpecies;
}
/**
 * Photoshop-specific configuration for executing this plug-in
 * https://developer.adobe.com/photoshop/uxp/2022/guides/uxp_guide/uxp-misc/manifest-v4/photoshop-manifest/
 */
export interface HostSpecificInformation {
  /**
   * @default 2
   */
  apiVersion?: UXPInterfaceVersion;
  /**
   * @default "use"
   */
  loadEvent?: PlugInInitializationEvent;
  /**
   * Enable recording actions for panel menus
   *
   * Determines whether panel menu items may be recorded into an action by the user
   * https://developer.adobe.com/photoshop/uxp/2022/guides/uxp_guide/uxp-misc/manifest-v4/photoshop-manifest/#enablemenurecording
   *
   * @default false
   */
  enableMenuRecording?: boolean;
}
/**
 * Specifies a localized text string
 */
export interface LocalizedString {
  /**
   * Default string
   *
   * The default string in case the user's language is unsupported
   */
  default: string;
  /**
   * Translation
   *
   * The string as translated to a language
   */
  [k: string]: string | undefined;
}
/**
 * Allows the plug-in to access the network
 */
export interface NetworkAccess {
  domains: AllowedDomainNames;
}
/**
 * Allows the plug-in to launch external processes through associated schemes and file extensions
 */
export interface ProcessLaunching {
  /**
   * Allowed URI schemes
   *
   * A list of URI schemes that the plug-in may launch
   */
  schemes: string[];
  /**
   * Allowed file extensions
   *
   * A list of allowed file extensions that the plug-in may launch when using the "file://" schema
   */
  extensions: string[];
}
/**
 * Allows the plug-in to communicate with other plug-ins
 */
export interface InterPluginCommunication {
  /**
   * Enables this permission
   *
   * @default false
   */
  enablePluginCommunication: boolean;
}
/**
 * This feature is only available from UXP 6.0. Allows the plug-in to use WebViews
 * https://developer.adobe.com/photoshop/uxp/2022/guides/uxp_guide/uxp-misc/manifest-v5/#webviews
 */
export interface WebViewSupport {
  /**
   * Enables this permission
   */
  allow: 'yes';
  /**
   * Allowed domain names
   *
   * A list of host names that the plug-in may request within WebViews
   */
  domains: string[];
}
/**
 * Enables specific experimental features for this plug-in
 * https://developer.adobe.com/indesign/uxp/plugins/concepts/manifest/#featureflags
 */
export interface ExperimentalFeatureFlags {
  /**
   * Enable Spectrum Web Components
   *
   * Enables the usage of Spectrum Web Components as custom HTML elements
   * https://developer.adobe.com/photoshop/uxp/2022/uxp-api/reference-spectrum/swc/
   */
  enableSWCSupport?: boolean;
  /**
   * Enable CSS variables for "fill" attribute
   *
   * Enables the usage of CSS variables (custom attributes) for the "fill" attribute in SVG elements
   */
  enableFillAsCustomAttribute?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Specifies a set of localized strings that may be reused in other parts of the manifest file by specifying the string name as a value (for example "'label': 'my-string'"), such as panel menus and command names
 * https://developer.adobe.com/indesign/uxp/plugins/concepts/manifest/#stringsdefinition
 */
export interface LocalizedStrings {
  [k: string]: LocalizedString | undefined;
}
