/* eslint-disable */

/**
 * Metadata of Cinnamon extension
 * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
 */
export type ExtensionMetadata = (
  | {
      multiversion?: never;
    }
  | {
      version: Version;
    }
) & {
  /**
   * A UUID of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  uuid: string;
  /**
   * A name of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  name: StringPropertyPartial;
  /**
   * A description of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  description: StringPropertyPartial;
  /**
   * Comments of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  comments?: StringPropertyPartial;
  /**
   * A site of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  website?: string;
  /**
   * A URL of repository of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  url?: string;
  version?: Version;
  'shell-version'?: ShellVersion;
  /**
   * An author of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  author?: string;
  /**
   * Contributors of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  contributors?: string;
  /**
   * Whether to prevent decorations of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  'prevent-decorations'?: boolean;
  /**
   * Whether to allow several versions of the extension
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  multiversion?: boolean;
  /**
   * maximum instances
   *
   * A count of maximum instances of the extension, or -1 for no limit
   * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
   */
  'max-instances'?: number | string;
  /**
   * Minimum versions of Cinnamon that the extension works with. Cinnamon requires it for extensions
   * https://github.com/linuxmint/cinnamon/blob/master/js/ui/extension.js
   */
  'cinnamon-version'?: [string, ...string[]];
  /**
   * Roles of an applet or a desklet, separated by commas
   * https://github.com/linuxmint/cinnamon/blob/master/js/ui/extension.js
   */
  role?: string;
  /**
   * An icon name of the extension
   * https://github.com/linuxmint/cinnamon/blob/master/files/usr/share/cinnamon/cinnamon-settings/bin/ExtensionCore.py
   */
  icon?: StringPropertyPartial;
  /**
   * Whether to hide the settings of the extension
   * https://github.com/linuxmint/cinnamon/blob/master/files/usr/share/cinnamon/cinnamon-settings/bin/ExtensionCore.py
   */
  'hide-configuration'?: boolean;
  /**
   * A path to a program that configures the extension, relative to its directory
   * https://github.com/linuxmint/cinnamon/blob/master/files/usr/share/cinnamon/cinnamon-settings/bin/ExtensionCore.py
   */
  'external-configuration-app'?: StringPropertyPartial;
  supported_locales?: SupportedLocales;
  locale_data?: LocaleData;
};
/**
 * A version of the extension
 * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
 */
export type Version = VersionPropertyPartial | number;
export type VersionPropertyPartial = string;
export type StringPropertyPartial = string;
/**
 * Versions of Cinnamon supported by the extension
 * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
 *
 * Items: A versions of Cinnamon supported by the extension
 * https://projects.linuxmint.com/reference/git/cinnamon-tutorials/write-applet.html
 */
export type ShellVersion = [VersionPropertyPartial, ...VersionPropertyPartial[]];
/**
 * Locales that a search provider works with. All of them if not set
 * https://github.com/linuxmint/cinnamon/blob/master/js/ui/searchProviderManager.js
 */
export type SupportedLocales = StringPropertyPartial[];

/**
 * Strings of a search provider, by key and locale
 * https://github.com/linuxmint/cinnamon/blob/master/js/ui/searchProviderManager.js
 */
export interface LocaleData {
  [k: string]:
    | {
        [k: string]: string | undefined;
      }
    | undefined;
}
