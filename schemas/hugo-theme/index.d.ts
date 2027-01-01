/* eslint-disable */

/**
 * For themes that have multiple authors
 */
export type ThemeAuthors = [AuthorData, AuthorData, ...AuthorData[]];

/**
 * This file contains metadata about the theme and its creator or creators. Hugo only recognizes theme.toml file, any other files are not accepted. Learn more at https://github.com/gohugoio/hugoThemes#themetoml
 */
export interface HugoThemeConfigFileSchema {
  /**
   * Hugo will not recognize the theme config file if it is JSON or YAML format. Please use theme.toml file.
   */
  $schema?: null;
  authors?: ThemeAuthors;
  /**
   * For themes that have single author
   *
   * @default {"name":""}
   */
  author?: AuthorData;
  /**
   * theme description
   *
   * This info is used by Hugo theme store: https://themes.gohugo.io
   */
  description?: string;
  /**
   * theme features
   */
  features?: string[];
  /**
   * website of the theme
   *
   * This info is used by Hugo theme store: https://themes.gohugo.io
   *
   * @default "https://"
   */
  homepage?: string;
  /**
   * Theme License
   *
   * Reference: https://choosealicense.com
   */
  license?: string;
  /**
   * Link to theme's license
   *
   * @default "https://"
   */
  licenselink?: string;
  /**
   * Minimum Hugo Version
   *
   * Since the version **0.54.0**, Hugo started using full semver. Therefore, it is required to be `X.Y.Z` format. For instance: `0.54` is incorrect, `0.54.0` is correct.
   */
  min_version: string;
  /**
   * Theme Name
   *
   * This info is used by Hugo theme store: https://themes.gohugo.io
   */
  name: string;
  /**
   * @default {"author":"","repo":"https://"}
   */
  original?: OriginalTheme;
  /**
   * theme tags
   *
   * This info is used by Hugo theme store: https://themes.gohugo.io
   */
  tags?: string[];
}
export interface AuthorData {
  /**
   * author website
   */
  homepage?: string;
  /**
   * author name
   */
  name: string;
}
/**
 * For themes that port an existing theme
 */
export interface OriginalTheme {
  /**
   * name of original author
   */
  author: string;
  /**
   * his/her website
   */
  homepage?: string;
  /**
   * author website
   *
   * Link to source code of original theme
   */
  repo: string;
}
