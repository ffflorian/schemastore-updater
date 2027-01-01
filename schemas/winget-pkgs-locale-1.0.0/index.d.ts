/* eslint-disable */

/**
 * Optional Url type
 */
export type Url = string | null;
/**
 * Package moniker or tag
 */
export type Tag = string | null;

/**
 * A representation of a multiple-file manifest representing app metadata in other locale in the OWC. v1.0.0
 */
export interface WingetPkgsLocale100 {
  /**
   * The package unique identifier
   */
  PackageIdentifier: string;
  /**
   * The package version
   */
  PackageVersion: string;
  /**
   * The package meta-data locale
   */
  PackageLocale: string;
  /**
   * The publisher name
   */
  Publisher?: string | null;
  /**
   * The publisher home page
   */
  PublisherUrl?: Url;
  /**
   * The publisher support page
   */
  PublisherSupportUrl?: Url;
  /**
   * The publisher privacy page or the package privacy page
   */
  PrivacyUrl?: Url;
  /**
   * The package author
   */
  Author?: string | null;
  /**
   * The package name
   */
  PackageName?: string | null;
  /**
   * The package home page
   */
  PackageUrl?: Url;
  /**
   * The package license
   */
  License?: string | null;
  /**
   * The license page
   */
  LicenseUrl?: Url;
  /**
   * The package copyright
   */
  Copyright?: string | null;
  /**
   * The package copyright page
   */
  CopyrightUrl?: Url;
  /**
   * The short package description
   */
  ShortDescription?: string | null;
  /**
   * The full package description
   */
  Description?: string | null;
  /**
   * The most common package term
   */
  Moniker?: Tag;
  /**
   * List of additional package search terms
   */
  Tags?:
    | (
        | []
        | [Tag]
        | [Tag, Tag]
        | [Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
        | [Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag, Tag]
      )
    | null;
  /**
   * The manifest type
   *
   * @default "locale"
   */
  ManifestType: 'locale';
  /**
   * The manifest syntax version
   *
   * @default "1.0.0"
   */
  ManifestVersion: string;
  [k: string]: unknown | undefined;
}
