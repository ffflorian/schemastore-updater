/* eslint-disable */

/**
 * The end-of-life (EOL) date for this Product when it is considered to be out of support. The value may be `null` if the EOL date is undetermined, e.g. when a product is still a prerelease.
 */
export type EndOfLifeDate = DateYYYYMMDD | null;
/**
 * A date in the format YYYY-MM-DD
 */
export type DateYYYYMMDD = string;
/**
 * A SemVer-compatible version string
 */
export type ReleaseVersion = string;
/**
 * An enumeration describing the different release types of a product
 */
export type ReleaseType = 'sts' | 'lts';
/**
 * An enumeration describing the different support phases of a product
 */
export type SupportPhase = 'preview' | 'go-live' | 'active' | 'maintenance' | 'eol';

/**
 * A collection of manifests for .NET products, which is updated with each preview and stable release of the .NET SDK and/or Runtime
 */
export interface JSONSchemaForNETProductCollectionManifests {
  /**
   * A collection of all released products
   */
  'releases-index': Product[];
}
export interface Product {
  /**
   * ProductVersion
   *
   * The version of the product, e.g '5.0' or '1.1'
   */
  'channel-version': string;
  'eol-date'?: EndOfLifeDate;
  /**
   * LatestReleaseIncludesSecurityUpdate
   *
   * `true` if the latest release of this product includes a security update, `false` otherwise.
   */
  security: boolean;
  /**
   * The date of the latest release of this product.
   */
  'latest-release-date': DateYYYYMMDD;
  /**
   * The version of the latest release
   */
  'latest-release': ReleaseVersion;
  /**
   * The version of the runtime included in the latest release
   */
  'latest-runtime': ReleaseVersion;
  /**
   * The version of the SDK included in the latest release. This is usually the SDK with the highest feature band. A ProductRelease may include multiple SDKs across different feature bands, all of which carry the same runtime version.
   */
  'latest-sdk': ReleaseVersion;
  /**
   * ProductName
   *
   * The name of the product.
   */
  product: string;
  /**
   * The URL pointing to the releases.json file that contains information about all the releases associated with this Product.
   */
  'releases.json': string;
  /**
   * The type of Product release indicating whether the release is Standard Term Support (sts) or Long Term Support (lts).
   */
  'release-type': ReleaseType;
  /**
   * The support phase of the Product.
   */
  'support-phase': SupportPhase;
  /**
   * The URL pointing to the supported-os.json file that contains information about the operating systems supported by this Product.
   */
  'supported-os.json'?: string;
}
