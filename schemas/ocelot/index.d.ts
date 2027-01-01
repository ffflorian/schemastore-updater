/* eslint-disable */

export type TheDownstreamhostandportsSchema = TheDownstreamhostandportsSchemaTheItemsSchema[];
export type TheRoutesSchema = TheRoutesSchemaTheItemsSchema[];

export interface JSONSchemaForOcelotJson {
  Routes: TheRoutesSchema;
  GlobalConfiguration?: TheGlobalconfigurationSchema;
  [k: string]: unknown | undefined;
}
export interface TheRoutesSchemaTheItemsSchema {
  /**
   * The Downstreampathtemplate Schema
   */
  DownstreamPathTemplate?: string;
  /**
   * The Upstreampathtemplate Schema
   */
  UpstreamPathTemplate?: string;
  /**
   * The Upstreamhttpmethod Schema
   *
   * Items: The Items Schema
   */
  UpstreamHttpMethod?: string[];
  AddHeadersToRequest?: TheAddHeadersToRequestSchema;
  AddClaimsToRequest?: TheAddClaimsToRequestSchema;
  RouteClaimsRequirement?: TheRouteclaimsrequirementSchema;
  AddQueriesToRequest?: TheAddQueriesToRequestSchema;
  /**
   * The Requestidkey Schema
   */
  RequestIdKey?: string;
  FileCacheOptions?: TheFilecacheoptionsSchema;
  /**
   * The Routeiscasesensitive Schema
   */
  RouteIsCaseSensitive?: boolean;
  /**
   * The Servicename Schema
   */
  ServiceName?: string;
  /**
   * The Downstreamscheme Schema
   */
  DownstreamScheme?: string;
  DownstreamHostAndPorts?: TheDownstreamhostandportsSchema;
  QoSOptions?: TheQosoptionsSchema;
  /**
   * The Loadbalancer Schema
   */
  LoadBalancer?: string;
  RateLimitOptions?: TheRatelimitoptionsSchema;
  AuthenticationOptions?: TheAuthenticationoptionsSchema;
  HttpHandlerOptions?: TheHttphandleroptionsSchema;
  /**
   * The Dangerousacceptanyservercertificatevalidator Schema
   */
  DangerousAcceptAnyServerCertificateValidator?: boolean;
  [k: string]: unknown | undefined;
}
export interface TheAddHeadersToRequestSchema {
  [k: string]: unknown | undefined;
}
export interface TheAddClaimsToRequestSchema {
  [k: string]: unknown | undefined;
}
export interface TheRouteclaimsrequirementSchema {
  [k: string]: unknown | undefined;
}
export interface TheAddQueriesToRequestSchema {
  [k: string]: unknown | undefined;
}
export interface TheFilecacheoptionsSchema {
  /**
   * The Ttlseconds Schema
   */
  TtlSeconds?: number;
  /**
   * The Region Schema
   */
  Region?: string;
  [k: string]: unknown | undefined;
}
export interface TheDownstreamhostandportsSchemaTheItemsSchema {
  /**
   * The Host Schema
   *
   * @default ""
   */
  Host?: string;
  /**
   * The Port Schema
   */
  Port?: number;
  [k: string]: unknown | undefined;
}
export interface TheQosoptionsSchema {
  /**
   * The Exceptionsallowedbeforebreaking Schema
   */
  ExceptionsAllowedBeforeBreaking?: number;
  /**
   * The Durationofbreak Schema
   */
  DurationOfBreak?: number;
  /**
   * The Timeoutvalue Schema
   */
  TimeoutValue?: number;
  [k: string]: unknown | undefined;
}
export interface TheRatelimitoptionsSchema {
  /**
   * The Clientwhitelist Schema
   */
  ClientWhitelist?: unknown[];
  /**
   * The Enableratelimiting Schema
   */
  EnableRateLimiting?: boolean;
  /**
   * The Period Schema
   */
  Period?: string;
  /**
   * The Periodtimespan Schema
   */
  PeriodTimespan?: number;
  /**
   * The Limit Schema
   */
  Limit?: number;
  [k: string]: unknown | undefined;
}
export interface TheAuthenticationoptionsSchema {
  /**
   * The Authenticationproviderkey Schema
   */
  AuthenticationProviderKey?: string;
  /**
   * The Allowedscopes Schema
   */
  AllowedScopes?: unknown[];
  [k: string]: unknown | undefined;
}
export interface TheHttphandleroptionsSchema {
  /**
   * The Allowautoredirect Schema
   */
  AllowAutoRedirect?: boolean;
  /**
   * The Usecookiecontainer Schema
   */
  UseCookieContainer?: boolean;
  /**
   * The Usetracing Schema
   */
  UseTracing?: boolean;
  [k: string]: unknown | undefined;
}
export interface TheGlobalconfigurationSchema {
  /**
   * The Requestidkey Schema
   */
  RequestIdKey?: string;
  [k: string]: unknown | undefined;
}
