/* eslint-disable */

export type JSONSchemaForWebApplicationManifestFiles = WebManifestJSONSchemaForWebApplicationManifestFiles &
  JSONSchemaForWebApplicationManifestFilesWithAppInformationExtensions &
  JSONSchemaForWebApplicationManifestFilesWithWebShareTargetAndWebShareTargetLevel2Extensions;
/**
 * A localized value is either a plain string or an object that carries the localized string together with an optional language tag and text direction.
 */
export type LocalizedValue =
  | string
  | {
      /**
       * The localized string.
       */
      value: string;
      /**
       * The language tag of the localized value.
       */
      lang?: string;
      /**
       * The base direction of the localized value.
       */
      dir?: 'ltr' | 'rtl' | 'auto';
      [k: string]: unknown | undefined;
    };
/**
 * Describes how the application receives share data.
 */
export type ShareTarget = (
  | {
      enctype?: 'application/x-www-form-urlencoded' | 'APPLICATION/X-WWW-FORM-URLENCODED';
    }
  | {
      enctype: 'multipart/form-data' | 'MULTIPART/FORM-DATA';
      /**
       * The HTTP request method for the web share target.
       */
      method: 'GET' | 'POST' | 'get' | 'post';
    }
) & {
  /**
   * The URL for the web share target.
   */
  action: string;
  /**
   * The HTTP request method for the web share target.
   *
   * @default "GET"
   */
  method?: 'GET' | 'POST' | 'get' | 'post';
  /**
   * This member specifies the encoding in the share request.
   *
   * @default "application/x-www-form-urlencoded"
   */
  enctype?:
    | 'application/x-www-form-urlencoded'
    | 'multipart/form-data'
    | 'APPLICATION/X-WWW-FORM-URLENCODED'
    | 'MULTIPART/FORM-DATA';
  /**
   * Specifies what data gets shared in the request.
   */
  params: ShareTargetParams;
  [k: string]: unknown | undefined;
};

export interface WebManifestJSONSchemaForWebApplicationManifestFiles {
  /**
   * The background_color member describes the expected background color of the web application.
   */
  background_color?: string;
  /**
   * The base direction of the manifest.
   *
   * @default "auto"
   */
  dir?: 'ltr' | 'rtl' | 'auto';
  /**
   * The item represents the developer's preferred display mode for the web application.
   *
   * @default "browser"
   */
  display?: 'fullscreen' | 'standalone' | 'minimal-ui' | 'browser';
  /**
   * The icons member is an array of icon objects that can serve as iconic representations of the web application in various contexts.
   */
  icons?: ManifestImageResource[];
  /**
   * The primary language for the values of the manifest.
   */
  lang?: string;
  /**
   * The name of the web application.
   */
  name?: string;
  /**
   * The orientation member is a string that serves as the default orientation for all  top-level browsing contexts of the web application.
   */
  orientation?:
    /**
     * Displays the web app in any orientation allowed by the device's operating system or user settings. It allows the app to rotate freely to match the orientation of the device when it is rotated.
     */
    | 'any'
    /**
     * Displays the web app in the orientation considered most natural for the device, as determined by the browser, operating system, user settings, or the screen itself. It corresponds to how the device is most commonly held or used: On devices typically held vertically, such as mobile phones, natural is usually portrait-primary.  On devices typically used horizontally, such as computer monitors and tablets, natural is usually landscape-primary.  When the device is rotated, the app may or may not rotate so as to match the device's natural orientation; this behavior may vary depending on the specific device, browser implementation, and user settings.
     */
    | 'natural'
    /**
     * Displays the web app with width greater than height. It allows the app to switch between landscape-primary and landscape-secondary orientations when the device is rotated.
     */
    | 'landscape'
    /**
     * Displays the web app with height greater than width. It allows the app to switch between portrait-primary and portrait-secondary orientations when the device is rotated.
     */
    | 'portrait'
    /**
     * Displays the web app in portrait mode, typically with the device held upright. This is usually the default app orientation on devices that are naturally portrait. Depending on the device and browser implementation, the app will typically maintain this orientation even when the device is rotated.
     */
    | 'portrait-primary'
    /**
     * Displays the web app in inverted portrait mode, which is portrait-primary rotated 180 degrees. Depending on the device and browser implementation, the app will typically maintain this orientation even when the device is rotated.
     */
    | 'portrait-secondary'
    /**
     * Displays the web app in landscape mode, typically with the device held in its standard horizontal position. This is usually the default app orientation on devices that are naturally landscape. Depending on the device and browser implementation, the app will typically maintain this orientation even when the device is rotated.
     */
    | 'landscape-primary'
    /**
     * Displays the web app in inverted landscape mode, which is landscape-primary rotated 180 degrees. Depending on the device and browser implementation, the app will typically maintain this orientation even when the device is rotated.
     */
    | 'landscape-secondary';
  /**
   * Boolean value that is used as a hint for the user agent to say that related applications should be preferred over the web application.
   */
  prefer_related_applications?: boolean;
  /**
   * Array of application accessible to the underlying application platform that has a relationship with the web application.
   */
  related_applications?: ExternalApplicationResource[];
  /**
   * A string that represents the navigation scope of this web application's application context.
   */
  scope?: string;
  /**
   * A string that represents a short version of the name of the web application.
   */
  short_name?: string;
  /**
   * Array of shortcut items that provide access to key tasks within a web application.
   */
  shortcuts?: ShortcutItem[];
  /**
   * Represents the URL that the developer would prefer the user agent load when the user launches the web application.
   */
  start_url?: string;
  /**
   * The theme_color member serves as the default theme color for an application context.
   */
  theme_color?: string;
  /**
   * A string that represents the id of the web application.
   */
  id?: string;
  /**
   * The color_scheme_dark member overrides the values of themeable members (theme_color and background_color) when the operating system uses a dark color theme.
   */
  color_scheme_dark?: {
    /**
     * The theme color to use when the operating system uses a dark color theme.
     */
    theme_color?: string;
    /**
     * The background color to use when the operating system uses a dark color theme.
     */
    background_color?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * A language map that provides localized overrides of the name member. Each key is a language tag and each value is the localized name for that language.
   */
  name_localized?: {
    [k: string]: LocalizedValue | undefined;
  };
  /**
   * A language map that provides localized overrides of the short_name member. Each key is a language tag and each value is the localized short name for that language.
   */
  short_name_localized?: {
    [k: string]: LocalizedValue | undefined;
  };
  /**
   * A language map that provides localized overrides of the icons member. Each key is a language tag and each value is the localized array of icon objects for that language.
   */
  icons_localized?: {
    [k: string]: ManifestImageResource[] | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface ManifestImageResource {
  /**
   * The sizes member is a string consisting of an unordered set of unique space-separated tokens which are ASCII case-insensitive that represents the dimensions of an image for visual media.
   */
  sizes?: (string & {}) | 'any';
  /**
   * The src member of an image is a URL from which a user agent can fetch the icon's data.
   */
  src: string;
  /**
   * The type member of an image is a hint as to the media type of the image.
   */
  type?: string;
  /**
   * @default "any"
   */
  purpose?:
    | 'monochrome'
    | 'maskable'
    | 'any'
    | 'monochrome maskable'
    | 'monochrome any'
    | 'maskable monochrome'
    | 'maskable any'
    | 'any monochrome'
    | 'any maskable'
    | 'monochrome maskable any'
    | 'monochrome any maskable'
    | 'maskable monochrome any'
    | 'maskable any monochrome'
    | 'any monochrome maskable'
    | 'any maskable monochrome';
  [k: string]: unknown | undefined;
}
export interface ExternalApplicationResource {
  /**
   * The platform it is associated to.
   */
  platform: 'chrome_web_store' | 'play' | 'itunes' | 'webapp' | 'windows';
  /**
   * The URL where the application can be found.
   */
  url?: string;
  /**
   * Information additional to the URL or instead of the URL, depending on the platform.
   */
  id?: string;
  /**
   * Information about the minimum version of an application related to this web app.
   */
  min_version?: string;
  /**
   * An array of fingerprint objects used for verifying the application.
   */
  fingerprints?: {
    type?: string;
    value?: string;
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
/**
 * A shortcut item represents a link to a key task or page within a web app. A user agent can use these values to assemble a context menu to be displayed by the operating system when a user engages with the web app's icon.
 */
export interface ShortcutItem {
  /**
   * The name member of a shortcut item is a string that represents the name of the shortcut as it is usually displayed to the user in a context menu.
   */
  name: string;
  /**
   * The short_name member of a shortcut item is a string that represents a short version of the name of the shortcut. It is intended to be used where there is insufficient space to display the full name of the shortcut.
   */
  short_name?: string;
  /**
   * The description member of a shortcut item is a string that allows the developer to describe the purpose of the shortcut.
   */
  description?: string;
  /**
   * The url member of a shortcut item is a URL within scope of a processed manifest that opens when the associated shortcut is activated.
   */
  url: string;
  /**
   * The icons member of a shortcut item serves as iconic representations of the shortcut in various contexts.
   */
  icons?: ManifestImageResource[];
  [k: string]: unknown | undefined;
}
export interface JSONSchemaForWebApplicationManifestFilesWithAppInformationExtensions {
  /**
   * Describes the expected application categories to which the web application belongs.
   */
  categories?: string[];
  /**
   * Description of the purpose of the web application
   */
  description?: string;
  /**
   * Represents an ID value of the IARC rating of the web application. It is intended to be used to determine which ages the web application is appropriate for.
   */
  iarc_rating_id?: string;
  /**
   * The screenshots member is an array of image objects represent the web application in common usage scenarios.
   */
  screenshots?: ManifestImageResource[];
  [k: string]: unknown | undefined;
}
export interface JSONSchemaForWebApplicationManifestFilesWithWebShareTargetAndWebShareTargetLevel2Extensions {
  /**
   * Declares the application to be a web share target, and describes how it receives share data.
   */
  share_target?: ShareTarget;
  [k: string]: unknown | undefined;
}
/**
 * Specifies what data gets shared in the request.
 */
export interface ShareTargetParams {
  /**
   * The name of the query parameter used for the title of the document being shared.
   */
  title?: string;
  /**
   * The name of the query parameter used for the message body, made of arbitrary text.
   */
  text?: string;
  /**
   * The name of the query parameter used for the URL string referring to a resource being shared.
   */
  url?: string;
  /**
   * Description of how the application receives files from share requests.
   */
  files?: ShareTargetFiles | ShareTargetFiles[];
  [k: string]: unknown | undefined;
}
/**
 * Description of how the application receives files from share requests.
 */
export interface ShareTargetFiles {
  /**
   * The name of the form field used to share the files.
   */
  name: string;
  /**
   * Sequence of accepted MIME types or file extensions can be shared to the application.
   */
  accept: string | string[];
  [k: string]: unknown | undefined;
}
