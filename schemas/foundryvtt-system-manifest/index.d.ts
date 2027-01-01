/* eslint-disable */

/**
 * JSON Schema for a Foundry Virtual Tabletop game system manifest.
 * https://foundryvtt.com/article/system-development/
 */
export type JSONSchemaForFoundryVTTSystemFilesSystemJson =
  JSONSchemaForFoundryVTTManifestFilesModuleJsonSystemJsonOrWorldJsonThisIsTheBaseFromWhichOthersInherit & {
    /**
     * Manifest URL
     *
     * A stable URL that describes the latest release version of your manifest file. This URL is used for automatic system installation in the Foundry VTT setup screen. This manifest URL is consulted during the system update check to see whether a new version is available for download. It is important that this address remain stable, otherwise updates will not be detected.
     * https://foundryvtt.com/article/system-development/
     */
    manifest?: string;
    /**
     * Specifies the default initiative formula if applicable to the system.
     */
    initiative?: string;
    /**
     * Integer specifying the default size of a grid space.
     */
    gridDistance?: number;
    /**
     * A label that specifies the default unit of measure used by the system.
     */
    gridUnits?: string;
    /**
     * An attribute path within the system data model that points to an object that contains both a `value` and a `max` key. The prototype Token will automatically set its primary attribute to this value.
     */
    primaryTokenAttribute?: null | string;
    /**
     * An attribute path within the system data model that points to an object that contains both a `value` and a `max` key. The prototype Token will automatically set its secondary attribute to this value.
     */
    secondaryTokenAttribute?: null | string;
    [k: string]: unknown | undefined;
  };
export type Identifier = string;
export type NonBlankString = string;
/**
 * A public URL.
 */
export type URL = string;
/**
 * Relative path to a file, case sensitive.
 */
export type File = string;
export type Version = string | number;
export type FileArray = File[];

export interface JSONSchemaForFoundryVTTManifestFilesModuleJsonSystemJsonOrWorldJsonThisIsTheBaseFromWhichOthersInherit {
  /**
   * Choose a unique package identifier. This must be an all lower-case string with no special characters and should use hyphens (not underscores) to separate multiple terms. This name must match exactly with the name of the parent directory within which you create the package.
   */
  id: Identifier;
  /**
   * @deprecated
   */
  name?: Identifier;
  /**
   * Provide a human readable title for the package which is displayed as the visible name for the package in the Setup menu and elsewhere.
   */
  title: NonBlankString;
  /**
   * This field can contain a more lengthy description of the package. This text can be used to describe the functionality, list contact information, provide recommendations to contributors or testers, or any other information you feel is important to provide. This field can contain HTML to structure and style your text. For a system, this is also a good place to include any special licensing or attribution information that you need to distribute.
   */
  description: string;
  /**
   * @deprecated
   */
  author?: NonBlankString;
  /**
   * An array listing each author as an object that contains a name and potentially some contact details.
   */
  authors?: {
    /**
     * The only required field for an author.  This can be your username, your full name, etc.
     */
    name: NonBlankString;
    email?: NonBlankString;
    url?: URL;
    discord?: string;
    flags?: Flags;
    /**
     * (Manifest+ field)
     */
    'ko-fi'?: NonBlankString;
    /**
     * (Manifest+ field)
     */
    patreon?: NonBlankString;
    /**
     * (Manifest+ field)
     */
    reddit?: NonBlankString;
    /**
     * (Manifest+ field)
     */
    twitter?: NonBlankString;
  }[];
  /**
   * A public URL that links to the repository or documentation pages for the package. This link will be displayed for users to allow them to find more information about your package. If your package is hosted in version control like GitHub or GitLab, linking to the repository in this field is a good choice.
   */
  url?: URL;
  /**
   * A path to a license file relative to the root package folder or a publicly accessible URL which contains the software license that applies to this package.
   */
  license?: URL | File;
  /**
   * A path to a read-me file relative to the root package folder or a publicly accessible URL which contains instructions or information about the package.
   */
  readme?: URL | File;
  /**
   * A publicly accessible URL where issues, suggestions, and bug reports may be filed.
   */
  bugs?: URL;
  /**
   * A publicly accessible URL where update and release notes about the package may be found.
   */
  changelog?: URL;
  flags?: Flags;
  /**
   * (undocumented, intended to be used by core Foundry in the future)
   */
  media?: {
    type?: NonBlankString;
    url?: URL;
    caption?: NonBlankString;
    /**
     * @default false
     */
    loop?: boolean;
    thumbnail?: NonBlankString;
    flags?: Flags;
    [k: string]: unknown | undefined;
  }[];
  /**
   * The package version number can be a number or a string which denotes the version of your module/system/world. When making changes to your package, incrementing the version number in your manifest file is used to signal to users that an update is available. We discuss some supported options for versioning in the Introduction to Development article.
   */
  version: Version;
  /**
   * The compatibility field is an object key for capturing the sub-fields which defines the limits of your package's compatibility based on Foundry Virtual Tabletop version.
   */
  compatibility?: PackageCompatibility;
  /**
   * @deprecated
   */
  minimumCoreVersion?: Version;
  /**
   * @deprecated
   */
  compatibleCoreVersion?: Version;
  /**
   * A less common way of including Javascript with the increasing adoption of ESModules, this field allows you to define an array of JavaScript file paths which should be included whenever this package is being used. Each listed script path should be relative to the package root directory. All scripts which exist will be automatically included in the game session and loaded in their listed order.
   *
   * @default []
   */
  scripts?: FileArray;
  /**
   * The preferred method for including Javascript with your project. This field allows you to define an array of JS files which use the newer ES6 modules specification. As with scripts, this should be declared as an array. These files are identified separately in the manifest so they may be correctly loaded as a module rather than a script.
   *
   * @default []
   */
  esmodules?: FileArray;
  /**
   * You can designate an array of CSS files which should be included in the game session whenever this package is used. Each listed stylesheet path should be relative to the package root directory. All stylesheets which exist will be automatically included in the game session and loaded in their listed order.
   *
   * @default []
   */
  styles?: FileArray;
  /**
   * A list of localization files that Foundry can use to translate strings.
   *
   * Items: The language definition
   */
  languages?: {
    /**
     * A language code in lower-case letters, for example "en" for English. See https://en.wikipedia.org/wiki/List_of_ISO_639-2_codes
     */
    lang: NonBlankString;
    /**
     * The formal and readable name for the language, for example "English".
     */
    name?: NonBlankString;
    /**
     * A path relative to the root directory of the manifest where localization strings are provided in JSON format.
     */
    path: File;
    /**
     * (undocumented)
     */
    system?: Identifier;
    /**
     * (undocumented)
     */
    module?: Identifier;
    flags?: Flags;
  }[];
  /**
   * Packages may come bundled with Compendium packs which include game content for various Document types. Compendium packs are defined as objects which have their own internal metadata structure.
   *
   * Items: The definition of a Compendium pack.
   */
  packs?: {
    /**
     * Name of the Compendium pack. This should be a lowercase string with no special characters other than hyphens.
     */
    name: Identifier;
    /**
     * Human readable label of the Compendium pack. This is displayed in the Compendium sidebar.
     */
    label: NonBlankString;
    /**
     * The relative path to the Compendium .db file. Best practice is to put these in the /packs subdirectory. Required until V11; afterwards, can be omitted if pack resides in `package-id/packs/`.
     */
    path: File;
    /**
     * (undocumented, will hide pack from non-GMs)
     */
    private?: boolean;
    /**
     * Each Compendium pack must designate which type of Entity it contains.
     */
    type:
      | 'Actor'
      | 'Cards'
      | 'Adventure'
      | 'Item'
      | 'Journal'
      | 'JournalEntry'
      | 'Macro'
      | 'Playlist'
      | 'RollTable'
      | 'Table'
      | 'Scene';
    /**
     * @deprecated
     */
    entity?: string;
    /**
     * The id of the system/s the Compendium pack is created for. This ensures Foundry knows this Compendium only works for that system. This may be a string or an array of strings. Important: Actor, Item, and Adventure compendium packs MUST define a system field.
     */
    system?: Identifier | Identifier[];
    flags?: Flags;
  }[];
  /**
   * Packages can require modules, systems, or worlds be installed to allow their use. If a package has been installed with dependencies, but its dependencies are missing, it cannot be enabled.
   */
  relationships?: {
    /**
     * Will only allow the package to activated within Worlds which are running one of these systems and with a compatible version.
     */
    systems?: PackageRelationship[];
    /**
     * If a package has been installed with dependencies, but its dependencies are missing, it cannot be enabled.
     */
    requires?: PackageRelationship[];
    /**
     * (undocumented, intended to be used by core Foundry in the future)
     */
    recommends?: PackageRelationship[];
    /**
     * (undocumented, intended to be used by core Foundry in the future)
     */
    conflicts?: PackageRelationship[];
  };
  /**
   * Items: The definition of a dependency package.
   * @deprecated
   */
  dependencies?: {
    /**
     * ID of the package this package depends on.
     */
    id?: Identifier;
    /**
     * ID of the package this package depends on.
     */
    name?: Identifier;
    /**
     * The type of dependency.
     *
     * @default "module"
     */
    type?: 'module' | 'system' | 'world';
    /**
     * Provides an explicit URL to the dependency's manifest to be able to install the package. If not provided, Foundry will check the website package list.
     */
    manifest?: URL;
  }[];
  /**
   * @deprecated
   */
  system?: string;
  /**
   * A package may request for a specialized socket namespace to be provided. If set to true, a socket event will be handled by the server with the name `system.${id}` (for a system) or `module.${id}` (for a module), and will transact a arbitrary data object by broadcasting that data to all connected clients. This allows the package to have a reserved channel for messaging events which are needed to coordinate actions across multiple connected clients.
   */
  socket?: boolean;
  /**
   * A stable URL that describes the latest release version of your manifest file. This URL is used for automatic system installation in the Foundry VTT setup screen. This manifest URL is consulted during the system/module update check to see whether a new version is available for download. It is important that this address remain stable, otherwise updates will not be detected.
   */
  manifest?: URL;
  /**
   * A public URL that provides a zip archive of the package for the manifest version which points to it. The archive at this URL is retrieved during the installation or update process. If you are using version control for your package - it is recommended to manage download archives using the tags and releases features which are supported by most git repositories.
   */
  download?: URL;
  /**
   * (undocumented, used for premium packages)
   *
   * @default false
   */
  protected?: boolean;
  /**
   * (undocumented)
   */
  exclusive?: boolean;
  /**
   * (undocumented, intended to be used by core Foundry in the future)
   */
  persistentStorage?: boolean;
  /**
   * (intended to be used by core Foundry in the future, see Module Sub-Types article)
   */
  documentTypes?: {
    [k: string]: unknown | undefined;
  };
  /**
   * (Manifest+ field)
   */
  manifestPlusVersion?: Version;
  /**
   * (Manifest+ field)
   */
  includes?: unknown[];
  /**
   * (Manifest+ field)
   */
  deprecated?: {
    [k: string]: unknown | undefined;
  };
  /**
   * (Manifest+ field)
   */
  conflicts?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Flag data.
 */
export interface Flags {
  [k: string]: unknown | undefined;
}
export interface PackageCompatibility {
  /**
   * The module will not function for versions earlier than this.
   */
  minimum?: Version;
  /**
   * The module has been verified to be compatible up to this version.
   */
  verified?: Version;
  /**
   * The module will not function for newer versions than this.
   */
  maximum?: Version;
}
export interface PackageRelationship {
  /**
   * Dependency entries require the id attribute. If only an id is provided, additional details about the module will be discovered from the Foundry VTT website listing.
   */
  id: Identifier;
  /**
   * The type attribute instructs FoundryVTT that the dependency may be on a different type of package. By default dependencies are assumed to be a module, so if you want to depend on a system or world you should be explicit.
   *
   * @default "module"
   */
  type?: 'module' | 'system' | 'world';
  /**
   * The manifest attribute provides an explicit manifest url to be used for downloading the dependency. If a manifest is not provided, the dependency package must exist in the Foundry website directory.
   */
  manifest?: URL;
  /**
   * As above, the compatibility of a dependency can be defined, ensuring that the dependency will not be installed if it does not meet the defined requirements.
   */
  compatibility?: PackageCompatibility;
  /**
   * (undocumented, intended to be used by core Foundry in the future)
   */
  reason?: NonBlankString;
  flags?: Flags;
}
