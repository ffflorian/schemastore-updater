/* eslint-disable */

export type SourceSchema =
  | string
  | {
      path: string;
      matchCase?: boolean;
    };
export type ScopesSchema =
  | string
  | [string, ...string[]]
  | {
      GET?: ScopeTemplate;
      POST?: ScopeTemplate;
      HEAD?: ScopeTemplate;
      PUT?: ScopeTemplate;
      DELETE?: ScopeTemplate;
      TRACE?: ScopeTemplate;
      PATCH?: ScopeTemplate;
      OPTIONS?: ScopeTemplate;
      CONNECT?: ScopeTemplate;
      default?: ScopeTemplate;
    };
export type ScopeTemplate = string | [string, ...string[]];
export type HostPatternSchema =
  | string
  | {
      [k: string]: unknown | undefined;
    };

/**
 * Application Router Configuration Schema
 */
export interface SAPApplicationRouterConfiguration {
  welcomeFile?: string;
  authenticationMethod?: 'none' | 'route';
  stateProtection?: boolean;
  sessionTimeout?: number;
  pluginMetadataEndpoint?: string;
  routes?: {
    source: SourceSchema;
    httpMethods?: [
      'DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'POST' | 'PUT' | 'TRACE' | 'PATCH',
      ...('DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'POST' | 'PUT' | 'TRACE' | 'PATCH')[]
    ];
    target?: string;
    destination?: string;
    /**
     * @default "xsuaa"
     */
    destinationAuth?: 'ias' | 'xsuaa';
    setBackendSessionCookies?: boolean;
    localDir?: string;
    csrfProtection?: boolean;
    preferLocal?: boolean;
    service?: string;
    endpoint?: string;
    authenticationType?: 'xsuaa' | 'ias' | 'basic' | 'none';
    identityProvider?: string;
    dynamicIdentityProvider?: boolean;
    scope?: ScopesSchema;
    replace?: {
      pathSuffixes: string[];
      vars?: string[];
      services?: {
        [k: string]: unknown | undefined;
      };
    };
    cacheControl?: string;
  }[];
  responseHeaders?: {
    name: string;
    value: string;
  }[];
  destinations?: {
    [k: string]:
      | {
          logoutPath?: string;
          logoutMethod?: 'PUT' | 'POST' | 'GET';
        }
      | undefined;
  };
  services?: {
    [k: string]:
      | {
          endpoint?: string;
          logoutPath?: string;
          logoutMethod?: 'PUT' | 'POST' | 'GET';
        }
      | undefined;
  };
  logout?: {
    backChannelLogoutEndpoint?: string;
    logoutEndpoint?: string;
    logoutPage?: string;
    logoutMethod?: 'POST' | 'GET';
    csrfProtection?: boolean;
  };
  login?: {
    callbackEndpoint: string;
  };
  whitelistService?: {
    endpoint: string;
  };
  compression?: {
    enabled?: boolean;
    minSize?: number;
    compressResponseMixedTypeContent?: boolean;
  };
  websockets?: {
    enabled: boolean;
  };
  errorPage?: ((
    | {
        file: string;
        path?: never;
      }
    | {
        path: string;
        file?: never;
      }
  ) & {
    status: number | [number, ...number[]];
    file?: string;
    path?: string;
    [k: string]: unknown | undefined;
  })[];
  cors?: [CorsConfigItem, ...CorsConfigItem[]];
  [k: string]: unknown | undefined;
}
export interface CorsConfigItem {
  uriPattern: SourceSchema;
  hostPattern?: HostPatternSchema;
  allowedOrigin: AllowedOriginItem[];
  allowedMethods?: [
    'DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'POST' | 'PUT' | 'TRACE' | 'PATCH',
    ...('DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'POST' | 'PUT' | 'TRACE' | 'PATCH')[]
  ];
  allowedHeaders?: [string, ...string[]];
  allowedCredentials?: boolean;
  exposeHeaders?: [string, ...string[]];
  maxAge?: number;
}
export interface AllowedOriginItem {
  host: string;
  protocol?: string;
  port?: number;
}
