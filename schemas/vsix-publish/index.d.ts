/* eslint-disable */

/**
 * A list of install targets for the extension. At least one is required if the extension is not a VSIX.
 */
export type InstallTargets = [InstallTarget, ...InstallTarget[]];
/**
 * The SKU name of the installation target.
 */
export type InstallTargetSKU =
  | 'Microsoft.VisualStudio.Community'
  | 'Microsoft.VisualStudio.Enterprise'
  | 'Microsoft.VisualStudio.Express_All'
  | 'Microsoft.VisualStudio.IntegratedShell'
  | 'Microsoft.VisualStudio.Pro'
  | 'Microsoft.VisualStudio.TestProfessional'
  | 'Microsoft.VisualStudio.Ultimate'
  | 'Microsoft.VisualStudio.Premium'
  | 'Microsoft.VisualStudio.VBExpress'
  | 'Microsoft.VisualStudio.VCExpress'
  | 'Microsoft.VisualStudio.VCSExpress'
  | 'Microsoft.VisualStudio.VPDExpress'
  | 'Microsoft.VisualStudio.VSLS'
  | 'Microsoft.VisualStudio.VSWinExpress'
  | 'Microsoft.VisualStudio.VSWinDesktopExpress'
  | 'Microsoft.VisualStudio.VWDExpress';
/**
 * A list of assets to include in the package sent to the marketplace.
 */
export type AssetFiles = {
  /**
   * A path to the file to include in the package. Can be relative to the current json file's directory.
   */
  pathOnDisk: string;
  /**
   * The path to embed the file in the package. This can be referenced from your overview file via an image link, for example
   *
   * @default ""
   */
  targetPath: string;
  [k: string]: unknown | undefined;
}[];
/**
 * A list of categories that the extension applies to.
 */
export type Categories =
  [CategoriesItem] | [CategoriesItem, CategoriesItem] | [CategoriesItem, CategoriesItem, CategoriesItem];
/**
 * A valid category on the marketplace that the extension applies to.
 */
export type Category = string;
/**
 * The pricing model for the extension.
 */
export type PriceCategory = 'free' | 'trial' | 'paid';

export interface VsixPublish {
  identity: {
    /**
     * A description for the extension. Required if the extension is not a VSIX.
     */
    description?: string;
    /**
     * A display name for the extension. Required if the extension is not a VSIX.
     */
    displayName?: string;
    /**
     * An icon for the extension. Required if the extension is not a VSIX. Can be relative to the current json file's directory.
     */
    icon?: string;
    installTargets?: InstallTargets;
    /**
     * The internal name of the extension. A marketplace extension is identified as 'publisherName'.'internalName'. Cannot contain spaces.
     */
    internalName: string;
    /**
     * The default language the extension applies to. Must be a CLR locale code or an lcid code.
     */
    language?: string | number;
    /**
     * A list of tags for the extension.
     *
     * Items: Tag
     *
     * A tag for the extension.
     */
    tags?: string[];
    /**
     * The version of the extension. Required if the extension is not a VSIX.
     */
    version?: string;
    /**
     * The vsix identifier of the extension.
     */
    vsixId?: string;
    [k: string]: unknown | undefined;
  };
  assetFiles?: AssetFiles;
  categories: Categories;
  /**
   * A path to a markdown file that will be displayed on the extension's page in the marketplace. The path can be relative to the current json file's path.
   */
  overview: string;
  /**
   * @default "free"
   */
  priceCategory?: PriceCategory;
  /**
   * The publisher of the extension. Must not be a display name of the publisher.
   */
  publisher: string;
  /**
   * If true, the extension will be uploaded as a private extension.
   *
   * @default false
   */
  private?: boolean;
  /**
   * Q&A
   *
   * If true, the extension will have a Q&A page on the marketplace.
   *
   * @default true
   */
  qna?: boolean;
  /**
   * A URL that points to the GitHub repo for the extension.
   */
  repo?: string;
  [k: string]: unknown | undefined;
}
/**
 * An installation target for the extension.
 */
export interface InstallTarget {
  sku: InstallTargetSKU;
  /**
   * Install target version range
   *
   * The version range of the install target that the extension can be installed to.
   */
  version: string;
  [k: string]: unknown | undefined;
}

export type CategoriesItem =
  | (Category & {})
  | 'ajax'
  | 'build'
  | 'coding'
  | 'connected services'
  | 'data'
  | 'database'
  | 'documentation'
  | 'extension sdk'
  | 'framework and libraries'
  | 'lightswitch'
  | 'lightswitch controls'
  | 'lightswitch templates'
  | 'modelling'
  | 'office'
  | 'other'
  | 'other templates'
  | 'performance'
  | 'process templates'
  | 'programming languages'
  | 'reporting'
  | 'scaffolding'
  | 'security'
  | 'services'
  | 'setup and deployment'
  | 'sharepoint'
  | 'sharepoint controls'
  | 'sharepoint templates'
  | 'silverlight controls'
  | 'source control'
  | 'start pages'
  | 'team development'
  | 'testing'
  | 'theme'
  | 'visual studio extensions'
  | 'wcf'
  | 'web'
  | 'windows forms templates'
  | 'windows forms controls'
  | 'workflow'
  | 'wpf templates'
  | 'wpf controls'
  | 'xna';
