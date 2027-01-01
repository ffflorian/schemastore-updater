/* eslint-disable */

/**
 * <head> resources block the page from rendering while your code executes.
 */
export type JavaScriptAndCSSFilesIncludedInTheHeadOfASite = [Resource, ...Resource[]];
export type WhichHTMLElementYourResourceShouldBeInsertedAs = 'script' | 'style';
/**
 * This should be relative to the root of the project e.g. "./source/app.js"
 * . Declared options may interpolate option keys in the path. e.g. ./path/{{options.optionName}}/file.ext. This allows you to include different files based on the options set by the customer.
 */
export type NixStylePathToYourResource = string;
/**
 * <body> resources load and execute asynchronously. This is useful if your code should allow the page to render first.
 */
export type JavaScriptAndCSSFilesIncludedInTheBodyOfTheSite = [Resource, ...Resource[]];
/**
 * Preview resources can be used for local hook events, allowing your app to modify the install record e.g. fetching an API key with an OAuth token, then storing the key on an option.
 */
export type AlphaJavaScriptFilesExecutedInTheInstallPreview = [
  {
    src?: NixStylePathToYourResource;
  },
  ...{
    src?: NixStylePathToYourResource;
  }[]
];
export type DeclarationsForEachGroupOfMatchingOptionsAndTheirExecutingFunctionMultipleUpdateHandlersAreUsefulWhenAnAppHasOptionsThatHaveDifferentUpdatingProcedures =
  {
    /**
     * The options section is an array of property keys which this handler should apply to. When any of those options are changed during a preview, this handler will be triggered. A given property may have multiple handlers.
     * Options can also be handled using special keys:
     * "_default": Trigger when any property that hasn't yet been handled by a more specific entry changes.
     * "_any": Trigger when any property changes, regardless of any other entry.
     * "_product": Trigger when the customer changes their chosen product.
     */
    options?: string[];
    /**
     * A function to execute when a matching option has changed. This function should be defined in your app's JavaScript. e.g.
     * 	window.INSTALL_SCOPE = { updateOptions (nextOptions) { } }
     *
     * @default "INSTALL_SCOPE.updateOptions(INSTALL_OPTIONS)"
     */
    execute?: string;
    [k: string]: unknown | undefined;
  }[];
/**
 * A Cloudflare hook is similar to other WebHooks, the key difference being that Cloudflare hooks are two-way: you can alter the install with your response. Hook events includes information about the customer, their site, and the action that triggered it.
 * Hook events can be handled with preview resources, or by an external server configured as a "service". You can optionally respond with changes we should make to that customer's installation experience.
 */
export type HookDeclarations = {
  /**
   * URL to a server handling the POST request triggered from the event.
   *
   * @default "https://"
   */
  endpoint?: string;
  /**
   * Show a loading indicator until your response has been loaded. Your changes **will** be ignored if you do not set this property.
   *
   * Unlike most other WebHook implementations, Cloudflare hooks allow you to modify the elements you are being notified about. For example, you might choose to show a new option when the customer has selected a specific entry in one of your option's dropdowns. You may also wish to use the hooks feature to support OAuth-based login in your app.
   */
  block?: boolean;
  /**
   * Event names that trigger a hook event.
   *
   * Items: Event name.
   */
  events?: string[];
  /**
   * Matching option keys of OAuth account fields.
   *
   * This option should contain:
   * 	{"type": "object", "format": "account"}
   *
   * Items: A string matching another defined option key.
   */
  authenticate?: string[];
  [k: string]: unknown | undefined;
}[];
/**
 * Cloudflare DNS record to be created upon installing a Cloudflare App. Note all other records previously created by the app on the site will be removed. Following the Cloudflare API https://api.cloudflare.com/#dns-records-for-a-zone-create-dns-record.
 */
export type DNSRecordDeclarations = {
  /**
   * Name of the DNS Record.
   *
   * For example sub for sub.example.com max length: 255
   */
  name?: string;
  /**
   * Content of the DNS record.
   *
   * Varies depending on the record type.
   */
  content?: string;
  /**
   * Type of the DNS Record
   *
   * valid values: A, AAAA, CNAME, TXT, SRV, LOC, MX, NS, SPF, CERT, DNSKEY, DS, NAPTR, SMIMEA, SSHFP, TLSA, URI
   */
  type?: string;
  /**
   * Event names that trigger a hook event.
   *
   * Whether the record is receiving the performance and security benefits of Cloudflare.
   *
   * @default false
   */
  proxied?: boolean;
  /**
   * Used with some records like MX and SRV to determine priority.
   */
  priority?: number;
  /**
   * Matching option keys of OAuth account fields.
   *
   * Time to live for DNS record.
   *
   * @default 1
   */
  ttl?: number;
  /**
   * Metadata about the record.
   */
  data?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}[];
/**
 * Cloudflare workers declarations to be installed through an app onto a site.
 */
export type CloudflareWorkers = {
  src?: NixStylePathToYourResource;
  [k: string]: unknown | undefined;
}[];
/**
 * The key should be camelCased.
 */
export type TheKeyWhichYourOptionWillBeDefinedUnder = (
  | {
      title: unknown;
      helpvalue?: never;
      [k: string]: unknown | undefined;
    }
  | {
      helpvalue: unknown;
      title?: never;
      [k: string]: unknown | undefined;
    }
) & {
  /**
   * The title related to your form field.
   *
   * Each word should be capitalized.
   */
  title?: string;
  /**
   * The description which appears next to your form field.
   *
   * This should be omitted unless the field needs further detail. Descriptions often pose a question e.g. "Where should the button appear on your site?"
   * Supports sanitized HTML. External links should be used sparingly e.g.
   * 	<a target="_blank" href="https://example.com">External Link</a>
   */
  description?: string;
  /**
   * Extra instructions or context to the install process.
   *
   * Unlike every other option type, this doesn't collect any input nor set any value on the INSTALL_OPTIONS object.
   * **This should be used sparingly.** If you believe your install option needs more context, consider separating the installation flow in to more steps, or move this content into the app configuration page "Additional Install Instructions" field.
   */
  helpvalue?: string;
  services?: ServiceAlias;
  showIf?: ConditionallyShowAField;
  /**
   * Require field
   */
  required?: boolean;
  /**
   * Declare a list of values to select from
   *
   * Presented as a <select> element with enum strings as <option>s.
   * Declare "enumNames" for human-readable names
   * Declare "format": "radios" for radio buttons.
   */
  enum?: string[];
  enumNames?: DeclareHumanReadableNames;
  /**
   * The order the option appears in the install form.
   *
   * Note that JavaScript does **not** retain the order of keys in an object. This property must be added to ensure your options are rendered in the right order.
   */
  order: number;
  properties?: AnObjectContainingYourAppSInstallOptions;
  /**
   * Specify the max number of entries in an array object.
   */
  maxItems?: number;
  /**
   * The minimum number allowed in the field.
   */
  minimum?: number;
  /**
   * The maximum number allowed in the field.
   */
  maximum?: number;
  /**
   * Declare the increment of a slider. Used with {"type": "number", "format": "slider"}
   */
  step?: number;
  products?: LimitThisOptionToASetOfEligibleProducts;
  /**
   * Declare which units the installer can choose. Used with {"type": "object", "format": "number"}
   *
   * Presented as a floating-point number input and unit selector. This is useful when a customer has to set a specific size on an element.
   *
   * @default ["px","em","%"]
   */
  units?: string[];
  /**
   * @default "string"
   */
  type: DeclaresTheTypeThisOptionWillUseInYourAppSINSTALL_OPTIONSConstant;
  /**
   * A value that describes what should be provided in the form field.
   *
   * Many developers duplicate the placeholder content as a default text in their app. This allows customers to always have sane default labels that can be overridden for localization. If this proves cumbersome, we recommend importing the install.json contents into your app JavaScript with Webpack.
   */
  placeholder?: string;
  /**
   * A default value that appears the form field.
   *
   * Ensure that your app renders correctly without the default value. Alternatively, use a "placeholder" property.
   */
  default?: unknown;
  format?: TheFormatYourInputWillAppearAsInTheInstallForm;
  add?: AddItemButtonDeclaration;
  /**
   * @default {"type":"object","properties":{}}
   */
  items?: DeclarationsForEachItemInAnArray;
  [k: string]: unknown | undefined;
};
/**
 * An string alias defined in the Cloudflare service creator.
 * https://www.cloudflare.com/apps/services/new
 */
export type ServiceAlias = [string];
/**
 * The `showIf` property can accept a boolean option property key:
 *
 *
 * 	"showIf": "optionName"
 *
 * An object with a property key, operator, and expected value can also be used for more complex matching:
 * 	"showIf": {"optionName": {"op": "==", "value": "foo"}}
 * The showIf property can also accept multiple criteria, all of which must be matched for the field to be visible.
 * You can also use `showIf` to show options based on the current product the customer has elected to purchase:
 * 	"showIf": {"INSTALL_PRODUCT.id": "business"}
 */
export type ConditionallyShowAField =
  | string
  | {
      /**
       * A string matching another defined option key, or `INSTALL_PRODUCT.id`
       */
      [k: string]: unknown | undefined;
    };
/**
 * Most option types can be limited to a set of eligible products with an array of qualifying product IDs:
 * 	{"products": ["pro", "enterprise"]}
 * Radio options can be limited to specific products with products. Much like `enumNames`, each key in the object is a string from the enum array. However the value is an array containing a string `productId` for each eligible product:
 * 	"{enumNames":{
 * 	"announcement": "Just show a message",
 * 	"cta": "Redirect them to a special page",
 * 	"signup": "Gather emails to sign visitors up for your newsletter"
 * 	},
 * 	"products": {
 * 	"cta": ["plus", "pro"],
 * 	"signup": ["pro"]
 * 	}
 */
export type LimitThisOptionToASetOfEligibleProducts =
  | AnArrayContainingAProductIdForEachEligibleProduct[]
  | {
      [k: string]: unknown[] | undefined;
    };
export type AnArrayContainingAProductIdForEachEligibleProduct = string;
export type DeclaresTheTypeThisOptionWillUseInYourAppSINSTALL_OPTIONSConstant =
  'array' | 'boolean' | 'help' | 'hidden' | 'integer' | 'number' | 'object' | 'string';
export type TheFormatYourInputWillAppearAsInTheInstallForm =
  | 'account'
  | 'code'
  | 'color'
  | 'date-time'
  | 'date'
  | 'element'
  | 'email'
  | 'image'
  | 'number'
  | 'page'
  | 'radios'
  | 'richtext'
  | 'selector'
  | 'slider'
  | 'textarea'
  | 'time'
  | 'url';

export interface JSONSchemaForConfiguringCloudflareAppsInstallJsonFiles {
  resources?: FilesIncludedInYourAppToBeInsertedOntoHTMLPages;
  /**
   * @default {"handlers":[{"options":["_default"],"execute":"INSTALL_SCOPE.setOptions(INSTALL_OPTIONS)"}]}
   */
  preview?: ConfigurationOfTheInstallerPreviewExperience;
  hooks?: HookDeclarations;
  dns?: DNSRecordDeclarations;
  workers?: CloudflareWorkers;
  options?: AParentObjectContainingYourAppSInstallOptions;
  [k: string]: unknown | undefined;
}
/**
 * Each resource should be unminified and human-readable.
 */
export interface FilesIncludedInYourAppToBeInsertedOntoHTMLPages {
  head?: JavaScriptAndCSSFilesIncludedInTheHeadOfASite;
  body?: JavaScriptAndCSSFilesIncludedInTheBodyOfTheSite;
  preview?: AlphaJavaScriptFilesExecutedInTheInstallPreview;
}
export interface Resource {
  type?: WhichHTMLElementYourResourceShouldBeInsertedAs;
  src?: NixStylePathToYourResource;
  /**
   * Conditionally include resource
   *
   * Specify that a resource should be conditionally included. Prefix the option's name with a ! to invert the match.
   */
  if?: string;
  [k: string]: unknown | undefined;
}
/**
 * Preview options can be used to declare handlers that execute after an event has been triggered.
 */
export interface ConfigurationOfTheInstallerPreviewExperience {
  handlers?: DeclarationsForEachGroupOfMatchingOptionsAndTheirExecutingFunctionMultipleUpdateHandlersAreUsefulWhenAnAppHasOptionsThatHaveDifferentUpdatingProcedures;
  /**
   * Hide the preview pane.
   *
   * Some apps don't add anything visually to the site they're being installed upon. Showing a preview when nothing visually on the site has changed can be confusing to the customer, leading them to think your app is broken.
   * Often it still makes sense to embed a message on the previewed page to explain to the customer what is being installed and how it works. For example, if you are building an analytics tool you could take the customer through a tour of the types of things which would be measured.
   * If you can't find such an opportunity however, you can disable the preview to prevent any confusion.
   *
   * @default true
   */
  hide?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Must contain a "properties" object.
 */
export interface AParentObjectContainingYourAppSInstallOptions {
  properties: AnObjectContainingYourAppSInstallOptions;
  [k: string]: unknown | undefined;
}
/**
 * Each declaration will appear in your app's installer for end-user customization. Their choices will accessible in your app's JavaScript resources as the constant `INSTALL_OPTIONS`.
 */
export interface AnObjectContainingYourAppSInstallOptions {
  [k: string]: TheKeyWhichYourOptionWillBeDefinedUnder | undefined;
}
/**
 * Used with "enum"
 */
export interface DeclareHumanReadableNames {
  [k: string]: string | undefined;
}
export interface AddItemButtonDeclaration {
  /**
   * Modal description
   */
  description?: unknown;
  properties?: AnObjectContainingYourAppSInstallOptions;
  buttonLabel?: string;
  [k: string]: unknown | undefined;
}
/**
 * Used with {"type": "array"}. Must have "properties" key.
 */
export interface DeclarationsForEachItemInAnArray {
  properties?: AnObjectContainingYourAppSInstallOptions;
  [k: string]: unknown | undefined;
}
