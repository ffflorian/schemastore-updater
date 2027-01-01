/* eslint-disable */

export type Url = string;
export type Icon = string;
/**
 * The path to the JSON file that stores the settings scheme for Markdown and dashboard widgets.
 */
export type SettingsSchemaPath = string;
export type FractionValue = string;
export type PixelOrPercentValue = string;
export type ExtensionPoints =
  | 'ADMINISTRATION_MENU_ITEM'
  | 'ARTICLE_ABOVE_ACTIVITY_STREAM'
  | 'ARTICLE_BELOW_SUMMARY'
  | 'ARTICLE_OPTIONS_MENU_ITEM'
  | 'DASHBOARD_WIDGET'
  | 'HELPDESK_CHANNEL'
  | 'ISSUE_ABOVE_ACTIVITY_STREAM'
  | 'ISSUE_BELOW_SUMMARY'
  | 'ISSUE_FIELD_PANEL_FIRST'
  | 'ISSUE_FIELD_PANEL_LAST'
  | 'ISSUE_OPTIONS_MENU_ITEM'
  | 'MAIN_MENU_ITEM'
  | 'MARKDOWN'
  | 'PROJECT_TAB'
  | 'PROJECT_SETTINGS'
  | 'USER_CARD'
  | 'USER_PROFILE_SETTINGS';
export type Permissions =
  | 'READ_PROJECT_BASIC'
  | 'CREATE_PROJECT'
  | 'READ_PROJECT'
  | 'UPDATE_PROJECT'
  | 'DELETE_PROJECT'
  | 'CREATE_ARTICLE'
  | 'READ_ARTICLE'
  | 'UPDATE_ARTICLE'
  | 'DELETE_ARTICLE'
  | 'CREATE_ARTICLE_COMMENT'
  | 'READ_ARTICLE_COMMENT'
  | 'UPDATE_ARTICLE_COMMENT'
  | 'DELETE_ARTICLE_COMMENT'
  | 'READ_USERGROUP'
  | 'CREATE_USERGROUP'
  | 'UPDATE_USERGROUP'
  | 'DELETE_USERGROUP'
  | 'READ_ORGANIZATION'
  | 'UPDATE_ORGANIZATION'
  | 'CREATE_ORGANIZATION'
  | 'DELETE_ORGANIZATION'
  | 'UPDATE_PROFILE'
  | 'READ_USER_BASIC'
  | 'READ_USER'
  | 'UPDATE_USER'
  | 'CREATE_USER'
  | 'DELETE_USER'
  | 'READ_ROLE'
  | 'MANAGE_ROLE'
  | 'ADMIN_READ_APP'
  | 'ADMIN_UPDATE_APP'
  | 'READ_ISSUE'
  | 'PRIVATE_READ_ISSUE'
  | 'UPDATE_ISSUE'
  | 'CREATE_ISSUE'
  | 'DELETE_ISSUE'
  | 'LINK_ISSUE'
  | 'PRIVATE_UPDATE_ISSUE'
  | 'APPLY_COMMANDS_SILENTLY'
  | 'VIEW_WATCHERS'
  | 'UPDATE_WATCHERS'
  | 'VIEW_VOTERS'
  | 'CREATE_ATTACHMENT_ISSUE'
  | 'UPDATE_ATTACHMENT_ISSUE'
  | 'DELETE_ATTACHMENT_ISSUE'
  | 'CREATE_COMMENT'
  | 'READ_COMMENT'
  | 'UPDATE_COMMENT'
  | 'DELETE_COMMENT'
  | 'UPDATE_NOT_OWN_COMMENT'
  | 'DELETE_NOT_OWN_COMMENT'
  | 'READ_HIDDEN_STUFF'
  | 'CREATE_WATCH_FOLDER'
  | 'UPDATE_WATCH_FOLDER'
  | 'DELETE_WATCH_FOLDER'
  | 'SHARE_WATCH_FOLDER'
  | 'READ_WORK_ITEM'
  | 'UPDATE_WORK_ITEM'
  | 'CREATE_WORK_ITEM'
  | 'CREATE_NOT_OWN_WORK_ITEM'
  | 'UPDATE_NOT_OWN_WORK_ITEM';

/**
 * Schema for the JetBrains YouTrack app manifest file
 */
export interface JetBrainsYouTrackAppManifestSchema {
  /**
   * The URL for the JSON schema that defines the structure of the manifest file.
   */
  $schema?: string;
  /**
   * The prefix for AI tool names in the app. The prefix is intended to separate the custom tools from the YouTrack predefined tools and avoid name collisions with other apps. If not set, the app name will be used as a prefix.
   */
  aiToolPrefix?: string;
  /**
   * The name of the app. This is used as a unique identifier in YouTrack.
   */
  name: string;
  /**
   * The title of the app. This is a user-friendly name that is shown in the JetBrains Marketplace and the YouTrack UI.
   */
  title?: string;
  /**
   * The description of the app. You can see this description in the app details on the Apps administration page.
   */
  description?: string;
  /**
   * The version number assigned to the app package in major.minor.bugfix format. The default value is '0.0.0'.
   */
  version?: string;
  /**
   * An object that contains the description of the app vendor.
   */
  vendor?: {
    name: string;
    url?: Url;
    email?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * The name of the file with the app icon. Store this file at the root level of the app package.
   */
  icon?: Icon;
  /**
   * The name of the file with the app icon for the dark theme. Store this file at the root level of the app package. If you don't include a separate icon for the dark theme, YouTrack will use the icon image for both dark and light themes.
   */
  iconDark?: Icon;
  /**
   * The minimum YouTrack version with which the app is compatible. If you attempt to upload or install an app in a YouTrack installation that runs a version lower than the value specified in the manifest, the operation fails.
   */
  minYouTrackVersion?: string;
  /**
   * The maximum YouTrack version with which the app is compatible. If you attempt to upload or install an app in a YouTrack installation that runs a version higher than the value specified in the manifest, the operation fails.
   */
  maxYouTrackVersion?: string;
  /**
   * A description of changes available in a specific version of the app. This information is only displayed in the JetBrains Marketplace.
   */
  changeNotes?: string;
  /**
   * The website for the app. For example, a GitHub page or landing page for your company or product.
   */
  url?: Url;
  visual?: boolean;
  /**
   * YouTrack REST API requests that the app widgets can make. Only declared requests are eligible for central approval by an administrator, so users won't be asked to confirm them.
   */
  youTrackApiAllowedEndpoints?: {
    /**
     * The HTTP method of the request.
     */
    method: 'GET' | 'HEAD' | 'OPTIONS' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    /**
     * The request path relative to `/api`, without the `/api` prefix, and truncated before the first entity ID segment. For example, a request to `/api/admin/projects/0-0` is declared as `admin/projects`. Full URLs, query strings, fragments, and placeholders such as `{issueId}` are not supported.
     */
    path: string;
    /**
     * Explains why the app needs this request. Shown to administrators when they review the request for approval.
     */
    description: string;
  }[];
  /**
   * An array of widget objects included in the app. Each widget represents a frontend extension.
   */
  widgets?: [
    (
      | {
          extensionPoint:
            | 'ADMINISTRATION_MENU_ITEM'
            | 'ARTICLE_ABOVE_ACTIVITY_STREAM'
            | 'ARTICLE_BELOW_SUMMARY'
            | 'ARTICLE_OPTIONS_MENU_ITEM'
            | 'ISSUE_ABOVE_ACTIVITY_STREAM'
            | 'ISSUE_BELOW_SUMMARY'
            | 'ISSUE_FIELD_PANEL_FIRST'
            | 'ISSUE_FIELD_PANEL_LAST'
            | 'ISSUE_OPTIONS_MENU_ITEM'
            | 'MAIN_MENU_ITEM'
            | 'PROJECT_TAB'
            | 'PROJECT_SETTINGS'
            | 'USER_CARD'
            | 'USER_PROFILE_SETTINGS';
          expectedDimensions?: ExpectedDimensions;
        }
      | {
          extensionPoint: 'DASHBOARD_WIDGET';
          settingsSchemaPath?: SettingsSchemaPath;
          defaultDimensions?: DefaultDimensions & {
            width?: FractionValue;
            height?: FractionValue;
            [k: string]: unknown | undefined;
          };
        }
      | {
          extensionPoint: 'HELPDESK_CHANNEL';
          expectedDimensions?: ExpectedDimensions;
          iconPath: {} | null;
          /**
           * The description of the widget.
           */
          description: string;
        }
      | {
          extensionPoint: 'MARKDOWN';
          settingsSchemaPath?: SettingsSchemaPath;
          /**
           * When set to true, the widget is rendered without a border (no dashboard-like wrapping island around the widget).
           */
          borderless?: boolean;
          defaultDimensions?: DefaultDimensions & {
            width?: PixelOrPercentValue;
            height?: PixelOrPercentValue;
            [k: string]: unknown | undefined;
          };
        }
    ) & {
      /**
       * The unique key identifier of the widget. This is a mandatory field that must be unique within the app.
       */
      key: string;
      /**
       * The name of the widget shown in the app settings in YouTrack.
       */
      name: string;
      /**
       * The path to the index.html file that defines the content and structure of the widget. The path is relative to the widgets folder inside the app package.
       */
      indexPath: string;
      /**
       * The location in the YouTrack UI where the widget will be embedded.
       */
      extensionPoint: ExtensionPoints & string;
      /**
       * The description of the widget.
       */
      description?: string;
      /**
       * The relative path to the file with the icon for the widget inside the app package.
       */
      iconPath?: Icon;
      /**
       * The set of permissions required to view and use the widget. Depending on the app scope, these permissions can be required at the global or project level.
       */
      permissions?: [Permissions, ...Permissions[]];
      /**
       * Controls the global top bar for full screen widgets. If set to false, the app must implement a visually consistent custom header or breadcrumbs.
       */
      showHeader?: boolean;
      [k: string]: unknown | undefined;
    },
    ...((
      | {
          extensionPoint:
            | 'ADMINISTRATION_MENU_ITEM'
            | 'ARTICLE_ABOVE_ACTIVITY_STREAM'
            | 'ARTICLE_BELOW_SUMMARY'
            | 'ARTICLE_OPTIONS_MENU_ITEM'
            | 'ISSUE_ABOVE_ACTIVITY_STREAM'
            | 'ISSUE_BELOW_SUMMARY'
            | 'ISSUE_FIELD_PANEL_FIRST'
            | 'ISSUE_FIELD_PANEL_LAST'
            | 'ISSUE_OPTIONS_MENU_ITEM'
            | 'MAIN_MENU_ITEM'
            | 'PROJECT_TAB'
            | 'PROJECT_SETTINGS'
            | 'USER_CARD'
            | 'USER_PROFILE_SETTINGS';
          expectedDimensions?: ExpectedDimensions;
        }
      | {
          extensionPoint: 'DASHBOARD_WIDGET';
          settingsSchemaPath?: SettingsSchemaPath;
          defaultDimensions?: DefaultDimensions & {
            width?: FractionValue;
            height?: FractionValue;
            [k: string]: unknown | undefined;
          };
        }
      | {
          extensionPoint: 'HELPDESK_CHANNEL';
          expectedDimensions?: ExpectedDimensions;
          iconPath: {} | null;
          /**
           * The description of the widget.
           */
          description: string;
        }
      | {
          extensionPoint: 'MARKDOWN';
          settingsSchemaPath?: SettingsSchemaPath;
          /**
           * When set to true, the widget is rendered without a border (no dashboard-like wrapping island around the widget).
           */
          borderless?: boolean;
          defaultDimensions?: DefaultDimensions & {
            width?: PixelOrPercentValue;
            height?: PixelOrPercentValue;
            [k: string]: unknown | undefined;
          };
        }
    ) & {
      /**
       * The unique key identifier of the widget. This is a mandatory field that must be unique within the app.
       */
      key: string;
      /**
       * The name of the widget shown in the app settings in YouTrack.
       */
      name: string;
      /**
       * The path to the index.html file that defines the content and structure of the widget. The path is relative to the widgets folder inside the app package.
       */
      indexPath: string;
      /**
       * The location in the YouTrack UI where the widget will be embedded.
       */
      extensionPoint: ExtensionPoints & string;
      /**
       * The description of the widget.
       */
      description?: string;
      /**
       * The relative path to the file with the icon for the widget inside the app package.
       */
      iconPath?: Icon;
      /**
       * The set of permissions required to view and use the widget. Depending on the app scope, these permissions can be required at the global or project level.
       */
      permissions?: [Permissions, ...Permissions[]];
      /**
       * Controls the global top bar for full screen widgets. If set to false, the app must implement a visually consistent custom header or breadcrumbs.
       */
      showHeader?: boolean;
      [k: string]: unknown | undefined;
    })[]
  ];
  [k: string]: unknown | undefined;
}
/**
 * The expected dimensions of the widget in pixels. YouTrack will try to display the widget according to these dimensions if the monitor settings allow.
 */
export interface ExpectedDimensions {
  width?: number;
  height?: number;
  [k: string]: unknown | undefined;
}
/**
 * The default width and height of the widget.
 */
export interface DefaultDimensions {
  [k: string]: unknown | undefined;
}
