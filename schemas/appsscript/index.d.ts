/* eslint-disable */

export interface JSONSchemaForGoogleAppsScriptManifestFiles {
  /**
   * Version of the server to use when executing this project
   *
   * @default "STABLE"
   */
  runtimeVersion?: 'STABLE' | 'V8' | 'DEPRECATED_ES5';
  /**
   * The script time zone in one of the available ZoneId values such as "America/Denver"
   *
   * @default "America/New_York"
   */
  timeZone?: string;
  dependencies?: Dependencies;
  webapp?: Script;
  /**
   * The location where exceptions are logged
   */
  exceptionLogging?: 'NONE' | 'STACKDRIVER';
  /**
   * The definition of authorization scopes used by the script project
   */
  oauthScopes?: ((string & {}) | 'openid')[];
  /**
   * A list of HTTPS URL prefixes. If present, any URL endpoint fetched must match one of the prefixes in this list. This can help to protect user data
   *
   * Items: An HTTPS URL prefix with a domain and a path. The domain can start with a * wildcard
   * https://developers.google.com/apps-script/manifest/allowlist-url
   */
  urlFetchWhitelist?: string[];
  executionApi?: ApiOptions;
  sheets?: SheetManifest;
  dataStudio?: AddOnManifest;
  addOns?: AddOns;
  chat?: ChatApp;
  [k: string]: unknown | undefined;
}
/**
 * A list of advanced services and libraries
 */
export interface Dependencies {
  /**
   * The list of advanced services enabled for use by the script project
   */
  enabledAdvancedServices?: AdvancedService[];
  /**
   * The list of libraries used by the script project
   */
  libraries?: Library[];
  [k: string]: unknown | undefined;
}
/**
 * A single advanced service
 */
export interface AdvancedService {
  /**
   * The identifier used to refer to this service in the code of the Apps Script project
   *
   * @default "Sheets"
   */
  userSymbol: string;
  /**
   * The identifier of the service that is shown in the API discovery document (e.g., drive)
   *
   * @default "sheets"
   */
  serviceId: string;
  /**
   * The enabled version of the service (e.g., "v1")
   *
   * @default "v4"
   */
  version: string;
  [k: string]: unknown | undefined;
}
/**
 * A single library
 */
export interface Library {
  /**
   * The label that is used in the script project code to refer to this library
   *
   * @default "OAuth2"
   */
  userSymbol: string;
  /**
   * The script ID of the library's script project. You can find a script ID in the library script's URL or in the script editor by selecting **File > Project properties**
   *
   * @default "1B7FSrk5Zi6L1rSxxTDgDEUsPzlukDsi4KGuTMorsTQHhGBzBkMun4iDF"
   */
  libraryId: string;
  /**
   * The version of the library that is used by the script. This is either a version number or stable, meaning the last version created
   *
   * @default "41"
   */
  version: string;
  /**
   * If true, version is ignored and the script uses the current library project saved code, even if that code has not been saved to a new version
   *
   * @default true
   */
  developmentMode?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The script project's web app configuration. Only used if the project is deployed as a web app
 */
export interface Script {
  /**
   * The levels of permission for running the web app
   *
   * @default "MYSELF"
   */
  access?: 'MYSELF' | 'DOMAIN' | 'ANYONE' | 'ANYONE_ANONYMOUS';
  /**
   * The identity under which the web app executes
   *
   * @default "USER_DEPLOYING"
   */
  executeAs?: 'USER_ACCESSING' | 'USER_DEPLOYING';
  [k: string]: unknown | undefined;
}
/**
 * The script project's API executable configuration. Only used if the project is deployed for API execution
 */
export interface ApiOptions {
  /**
   * Determines who has permission to run the script from the API
   */
  access?: 'MYSELF' | 'DOMAIN' | 'ANYONE' | 'ANYONE_ANONYMOUS';
  [k: string]: unknown | undefined;
}
/**
 * Defines manifest values specific to Sheets
 */
export interface SheetManifest {
  /**
   * A list of defined macros and their associated properties
   */
  macros?: Macros[];
  [k: string]: unknown | undefined;
}
/**
 * A defined macros and it's associated properties
 */
export interface Macros {
  /**
   * The name of the macro as it appears in the Google Sheets UI
   *
   * @default "My Macro"
   */
  menuName: string;
  /**
   * The name of the Apps Script function that executes the macro. By default this matches the menuName for functions automatically created, but this is not a requirement
   *
   * @default "myFunction"
   */
  functionName: string;
  /**
   * Defines the keyboard shortcut that executes the macro. This must be of the form Ctrl+Alt+Shift+Number, where Number is a single-digit. Macros without shortcuts can only be executed from the Tools > Macros menu
   *
   * @default "Ctrl+Alt+Shift+1"
   */
  defaultShortcut?: string;
  [k: string]: unknown | undefined;
}
/**
 * Data Studio add-on manifest
 */
export interface AddOnManifest {
  /**
   * Display name for add-on
   */
  name: string;
  /**
   * URL for logo image of add-on
   */
  logoUrl: string;
  /**
   * Company name for the add-on
   */
  company: string;
  /**
   * URL for a page that explains what the connector does and which data it accesses
   */
  addonUrl?: string;
  /**
   * URL for the website of the company
   */
  companyUrl?: string;
  /**
   * URL for support information of the add-on
   */
  supportUrl: string;
  /**
   * Short description about the add-on
   */
  description: string;
  /**
   * List of sources or services that can be accessed with this add-on
   *
   * Items: A single source type
   */
  sources?: string[];
  templates?: Templates;
  /**
   * Even shorter description used in gallery cards. Only a maximum of 114 characters will be shown on the card
   */
  shortDescription?: string;
  /**
   * List of AuthTypes supported
   *
   * Items: Types of Authorization supported by the add-on
   */
  authType?: ('NONE' | 'KEY' | 'USER_PASS' | 'OAUTH2' | 'USER_TOKEN' | 'PATH_USER_PASS' | 'PATH_KEY')[];
  /**
   * Url for privacy policy information about the add-on
   */
  privacyPolicyUrl?: string;
  /**
   * Url for terms of service information about the add-on
   */
  termsOfServiceUrl?: string;
  /**
   * List of fee types of the add-on
   *
   * Items: Whether the add-on is free to use
   */
  feeType?: ('FREE' | 'FREE_TRIAL' | 'PAID')[];
  /**
   * Whether data sources created from this connector always use the credentials of the viewer
   *
   * @default false
   */
  forceViewersCredentials?: boolean;
  advancedServices?: AdvancedServices;
  /**
   * DEPRECATED. Use advancedServices instead
   */
  useQueryConfig?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Map of template name to report ID
 */
export interface Templates {
  [k: string]: unknown | undefined;
}
/**
 * Which functions of the connector return a query config
 */
export interface AdvancedServices {
  /**
   * Whether getData() returns a query config
   */
  data?: boolean;
  /**
   * Whether getSchema() returns a query config
   */
  schema?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * G Suite Add-ons
 */
export interface AddOns {
  common?: CommonOptions;
  gmail?: AddOnMetadata;
  calendar?: CalendarMetadata;
  sheets?: EditorAddOnOptions;
  drive?: DriveAddOnOptions;
  docs?: EditorAddOnOptions;
  slides?: EditorAddOnOptions;
  chat?: ChatAddOnOptions;
  meet?: MeetAddOnOptions;
  [k: string]: unknown | undefined;
}
/**
 * Common properties between all G Suite add-on types
 */
export interface CommonOptions {
  /**
   * The add-on name
   */
  name: string;
  /**
   * The logo URL
   */
  logoUrl: string;
  layoutProperties?: LayoutOptions;
  homepageTrigger?: HomepageTrigger;
  /**
   * Universal add-on actions
   */
  universalActions?: Actions[];
  /**
   * Link prefixes
   *
   * Items: A link prefix
   */
  openLinkUrlPrefixes?: string[];
  /**
   * Use the locale from the host application?
   */
  useLocaleFromApp?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Layout properties
 */
export interface LayoutOptions {
  /**
   * The color of toolbar. Defaults to grey (#424242)
   */
  primaryColor?: string;
  /**
   * The default color of buttons. Defaults to the primary color (if it is set); otherwise defaults to blue (#2196F3)
   */
  secondaryColor?: string;
  [k: string]: unknown | undefined;
}
/**
 * The function that builds the homepage of the add-on
 */
export interface HomepageTrigger {
  /**
   * Whether or not homepage (non-contextual) cards are enabled. Defaults to true
   */
  enabled?: boolean;
  /**
   * The name of the function to run when this trigger fires. You must implement this function in your add-on project. This function must build and return an array of Card objects
   */
  runFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * Actions
 */
export interface Actions {
  /**
   * The action label
   */
  label?: string;
  /**
   * The link's URL
   */
  openLink?: string;
  /**
   * Required for each defined universal action if openLink is not present. If provided, the name of the Apps Script function that executes when the user selects this action
   */
  runFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * Gmail add-on metadata
 */
export interface AddOnMetadata {
  /**
   * Contextual triggers
   */
  contextualTriggers?: ContextualTriggersContextualTrigger[];
  homepageTrigger?: HomepageTrigger;
  composeTrigger?: ComposeTrigger;
  /**
   * DEPRECATED. The name of the function that performs third-party authorization checks. Throw an exception from the main function instead
   */
  authorizationCheckFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * A contextual trigger
 */
export interface ContextualTriggersContextualTrigger {
  /**
   * The name of the Apps Script function that executes when this contextual trigger fires (that is, when a message is opened in Gmail). The function specified here must build and return an array of Card objects
   */
  onTriggerFunction?: string;
  unconditional?: Unconditional;
  [k: string]: unknown | undefined;
}
/**
 * Used to specify that the contextual trigger is fired for all Gmail messages. This is currently the only option, so this should always be an empty object
 */
export interface Unconditional {
  [k: string]: unknown | undefined;
}
/**
 * The interface available when composing an email
 * https://developers.google.com/apps-script/manifest/gmail-addons
 */
export interface ComposeTrigger {
  /**
   * The data access level of the compose trigger function
   *
   * @default "NONE"
   */
  draftAccess?: 'NONE' | 'METADATA';
  /**
   * The compose action of the add-on
   */
  selectActions?: [] | [ComposeAction];
  [k: string]: unknown | undefined;
}
/**
 * A compose action
 */
export interface ComposeAction {
  /**
   * The name of the function that builds the compose interface
   */
  runFunction: string;
  /**
   * A short description of the action
   */
  text: string;
  [k: string]: unknown | undefined;
}
/**
 * Calendar add-on metadata
 */
export interface CalendarMetadata {
  homepageTrigger?: HomepageTrigger;
  eventOpenTrigger?: EventOpenTriggerEvent;
  eventUpdateTrigger?: EventUpdateTriggerEvent;
  /**
   * The access of the add-on to the current event
   */
  currentEventAccess?: 'METADATA' | 'READ' | 'WRITE' | 'READ_WRITE';
  eventAttachmentTrigger?: EventAttachmentTriggerEvent;
  /**
   * The conferencing solutions the add-on offers
   * https://developers.google.com/apps-script/manifest/calendar-addons
   */
  conferenceSolution?: ConferenceSolution[];
  /**
   * The name of the function that generates the URL of the add-on settings page
   */
  createSettingsUrlFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * When a Calendar event is opened
 */
export interface EventOpenTriggerEvent {
  /**
   * Event handler function
   */
  runFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * When a Calendar event is updated
 */
export interface EventUpdateTriggerEvent {
  /**
   * Event handler function
   */
  runFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * When the add-on is selected as attachment provider
 */
export interface EventAttachmentTriggerEvent {
  /**
   * Event handler function
   */
  runFunction: string;
  /**
   * The menu text that identifies the attachment provider
   */
  label: string;
  [k: string]: unknown | undefined;
}
/**
 * A conferencing solution
 */
export interface ConferenceSolution {
  /**
   * The unique ID of the conferencing solution
   */
  id: string;
  /**
   * The icon of the conferencing solution
   */
  logoUrl?: string;
  /**
   * The name of the conferencing solution
   */
  name: string;
  /**
   * The name of the function that creates the conference
   */
  onCreateFunction: string;
  [k: string]: unknown | undefined;
}
/**
 * Appearance and behavior of the add-on within an editor
 * https://developers.google.com/apps-script/manifest/editor-addons
 */
export interface EditorAddOnOptions {
  homepageTrigger?: HomepageTrigger;
  onFileScopeGrantedTrigger?: OnFileScopeGrantedTriggerContextualTrigger;
  /**
   * Triggers for previewing links as smart chips
   */
  linkPreviewTriggers?: LinkPreviewTrigger[];
  /**
   * Triggers for creating third-party resources from the @ menu
   */
  createActionTriggers?: CreateActionTrigger[];
}
/**
 * A configuration for a contextual trigger that fires when the user grants access to the current file
 */
export interface OnFileScopeGrantedTriggerContextualTrigger {
  /**
   * The name of the function to run. It must return an array of Card objects
   */
  runFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * A trigger that fires when a user types or pastes a matching link
 */
export interface LinkPreviewTrigger {
  /**
   * The text of an example smart chip that prompts users to preview the link
   */
  labelText: string;
  /**
   * Translations of labelText, by language (ISO 639) and optional country or region (ISO 3166), such as "es" or "es-MX"
   */
  localizedLabelText?: {
    [k: string]: string | undefined;
  };
  /**
   * The icon to display in the smart chip and the preview card. Defaults to the icon of the add-on
   */
  logoUrl?: string;
  /**
   * The URL patterns that trigger the add-on to preview links
   */
  patterns: URLPattern[];
  /**
   * The name of the function to run. It must return a Card object
   */
  runFunction: string;
  [k: string]: unknown | undefined;
}
/**
 * A URL pattern that triggers a link preview
 */
export interface URLPattern {
  /**
   * The domain of the URL pattern. To match all subdomains, use a wildcard asterisk (*)
   */
  hostPattern: string;
  /**
   * The path that follows the domain. To match all URLs in the domain, leave it empty
   */
  pathPrefix?: string;
  [k: string]: unknown | undefined;
}
/**
 * A trigger that fires when a user selects the add-on in the @ menu
 */
export interface CreateActionTrigger {
  /**
   * The unique ID of this extension point
   */
  id: string;
  /**
   * The text that appears in the @ menu
   */
  labelText: string;
  /**
   * Translations of labelText, by language (ISO 639) and optional country or region (ISO 3166), such as "es" or "es-MX"
   */
  localizedLabelText?: {
    [k: string]: string | undefined;
  };
  /**
   * The icon to display in the @ menu. Defaults to the icon of the add-on
   */
  logoUrl?: string;
  /**
   * The name of the function to run. It must return a form card
   */
  runFunction: string;
  [k: string]: unknown | undefined;
}
/**
 * Appearance and behavior of the add-on within Drive
 * https://developers.google.com/apps-script/manifest/drive-addons
 */
export interface DriveAddOnOptions {
  homepageTrigger?: HomepageTrigger;
  onItemsSelectedTrigger?: OnItemsSelectedTriggerContextualTrigger;
  [k: string]: unknown | undefined;
}
/**
 * A contextual trigger that fires when a user selects files or folders
 */
export interface OnItemsSelectedTriggerContextualTrigger {
  /**
   * The name of the function to run. It must return an array of Card objects
   */
  runFunction?: string;
  [k: string]: unknown | undefined;
}
/**
 * Must be an empty object. Chat apps are configured in the Google Cloud console
 * https://developers.google.com/apps-script/manifest/addons
 */
export interface ChatAddOnOptions {
  [k: string]: unknown | undefined;
}
/**
 * Appearance and behavior of the add-on within Meet
 * https://developers.google.com/apps-script/manifest/meet-addons
 */
export interface MeetAddOnOptions {
  homepageTrigger?: HomepageTrigger;
  web?: Web;
  [k: string]: unknown | undefined;
}
/**
 * The web app to show in Meet
 */
export interface Web {
  /**
   * The URL of the side panel
   */
  sidePanelUrl?: string;
  /**
   * Whether the initiator can share their view of the add-on
   */
  supportsScreenSharing?: boolean;
  /**
   * The origins where the add-on is hosted
   */
  addOnOrigins?: string[];
  /**
   * The logo to use in Meet
   */
  logoUrl?: string;
  /**
   * The logo to use in dark mode
   */
  darkModeLogoUrl?: string;
  [k: string]: unknown | undefined;
}
/**
 * The project configuration if deployed as a Google Chat app. New Chat apps use addOns.chat instead
 * https://developers.google.com/apps-script/manifest
 */
export interface ChatApp {
  /**
   * The message to post when the app is added to a space before the user has authorized it
   */
  addToSpaceFallbackMessage?: string;
  [k: string]: unknown | undefined;
}
