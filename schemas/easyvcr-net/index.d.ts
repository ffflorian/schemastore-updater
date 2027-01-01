/* eslint-disable */

/**
 * A schema for an EasyVCR .NET recording
 * https://github.com/EasyPost/easyvcr-csharp
 */
export type EasyVCRNETCassette = {
  /**
   * How long, in milliseconds, the recorded request took to complete
   */
  Duration?: number;
  /**
   * When the request was recorded
   */
  RecordedAt?: string;
  Request?: Request;
  Response?: Response;
  [k: string]: unknown | undefined;
}[];

/**
 * The request that was recorded
 */
export interface Request {
  /**
   * The request body
   */
  Body?: string;
  /**
   * The type of content in the request body
   */
  BodyContentType?: string;
  /**
   * The request content headers
   */
  ContentHeaders?: ContentHeaders;
  /**
   * The HTTP method
   */
  Method?: string;
  RequestHeaders?: RequestHeaders;
  /**
   * The request URI
   */
  Uri?: string;
  [k: string]: unknown | undefined;
}
export interface ContentHeaders {
  [k: string]: unknown | undefined;
}
/**
 * The request headers
 */
export interface RequestHeaders {
  [k: string]: unknown | undefined;
}
/**
 * The response that was recorded
 */
export interface Response {
  /**
   * The response body
   */
  Body?: string;
  /**
   * The type of content in the response body
   */
  BodyContentType?: string;
  /**
   * The response content headers
   */
  ContentHeaders?: ContentHeaders;
  /**
   * The HTTP version
   */
  HttpVersion?: string;
  ResponseHeaders?: ResponseHeaders;
  Status?: Status;
  [k: string]: unknown | undefined;
}
/**
 * The response headers
 */
export interface ResponseHeaders {
  [k: string]: unknown | undefined;
}
/**
 * The HTTP status
 */
export interface Status {
  /**
   * The HTTP status code
   */
  Code?: number;
  /**
   * Description
   *
   * The HTTP status code description
   */
  Message?: string;
  [k: string]: unknown | undefined;
}
