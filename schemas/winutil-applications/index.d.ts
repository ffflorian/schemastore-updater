/* eslint-disable */

export type StringProperty = string;
/**
 * A category of an application
 * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
 */
export type Category =
  | 'Browsers'
  | 'Communications'
  | 'Development'
  | 'Document'
  | 'Games'
  | 'Microsoft Tools'
  | 'Multimedia Tools'
  | 'Pro Tools'
  | 'Selfhosted Tools'
  | 'Utilities';

/**
 * Applications
 * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
 */
export interface Applications {
  [k: string]: Application | undefined;
}
/**
 * An application
 * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
 *
 * This interface was referenced by `Applications`'s JSON-Schema definition
 * via the `patternProperty` ".".
 */
export interface Application {
  /**
   * A description of an application
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
   */
  description: StringProperty;
  category: Category;
  /**
   * A link of an application
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
   */
  link: string;
  /**
   * A Chocolatey package name of an application. Omit it, or use an empty string or `na`, if there is no package
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
   */
  choco?: string;
  /**
   * A WinGet package name of an application
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
   */
  winget: StringProperty;
  /**
   * A label of an application
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
   */
  content: StringProperty;
  /**
   * Whether an application is free and open source software
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
   */
  foss?: boolean;
  /**
   * A comment
   * https://github.com/ChrisTitusTech/winutil/blob/main/config/applications.json
   */
  _comment?: string;
}
