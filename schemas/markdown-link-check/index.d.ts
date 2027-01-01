/* eslint-disable */

export interface MarkdownLinkCheck {
  $schema?: string;
  ignorePatterns?: {
    pattern: string;
  }[];
  replacementPatterns?: {
    pattern: string;
    replacement: string;
    /**
     * Replace all occurrences matching the pattern.
     */
    global?: boolean;
  }[];
  httpHeaders?: {
    /**
     * Apply these headers to links that start with one of the listed URLs.
     */
    urls: string[];
    headers?: {
      [k: string]: string | undefined;
    };
  }[];
  timeout?: string;
  retryOn429?: boolean;
  retryCount?: number;
  projectBaseUrl?: string;
  /**
   * Base URL prefix used when resolving section links.
   */
  baseUrl?: string;
  /**
   * Ignore markdown-link-check-disable HTML comments when checking links.
   */
  ignoreDisable?: boolean;
  /**
   * Display a progress bar while checking links.
   */
  showProgressBar?: boolean;
  fallbackRetryDelay?: string;
  aliveStatusCodes?: number[];
}
