/* eslint-disable */

export interface GoogleAppsScriptConfigSchema {
  /**
   * An ID of the current Google Apps Script project
   * https://github.com/google/clasp#scriptid-required
   */
  scriptId: string;
  /**
   * A root directory path of the current Google Apps Script project
   * https://github.com/google/clasp#rootdir-optional
   */
  rootDir?: string;
  /**
   * An ID for a Google Cloud Platform project linked to the current Google Apps Script project
   * https://github.com/google/clasp#projectid-optional
   *
   * @default "project-id-xxxxxxxxxxxxxxxxxxx"
   */
  projectId?: string;
  /**
   * An extension for local files of the current Google Apps Script project
   * https://github.com/google/clasp#filepushorder-optional
   */
  fileExtension?: string;
  /**
   * Files pushed first of the current Google Apps Script project
   * https://github.com/google/clasp#filepushorder-optional
   *
   * Items: file
   *
   * A file
   * https://github.com/google/clasp#filepushorder-optional
   */
  filePushOrder?: string[];
  [k: string]: unknown | undefined;
}
