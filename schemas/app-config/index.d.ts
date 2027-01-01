/* eslint-disable */

/**
 * This is the schema describing the structure of the app-config.yaml configuration file.
 */
export interface ApplicationConfigurationSchema {
  /**
   * Generic frontend configuration.
   */
  app?: {
    /**
     * The public absolute root URL that the frontend.
     */
    baseUrl?: string;
    /**
     * The title of the app, as shown in the Backstage web interface.
     */
    title?: string;
    /**
     * Datadog RUM events configuration
     */
    datadogRum?: {
      /**
       * Environment for Datadog RUM events
       */
      env?: string;
      /**
       * clientToken for Datadog RUM events
       */
      clientToken?: string;
      /**
       * applicationId for Datadog RUM events
       */
      applicationId?: string;
      /**
       * site for Datadog RUM events
       */
      site?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Listening configuration for local development
     */
    listen?: {
      /**
       * The host that the frontend should be bound to. Only used for local development.
       */
      host?: string;
      /**
       * The port that the frontend should be bound to. Only used for local development.
       */
      port?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Only used for local development. The https object is passed to webpack in order to enable using https on localhost.
     */
    https?: {
      /**
       * Parent object containing certificate and the private key
       */
      certificate?: {
        /**
         * Https Certificate private key. Use $file to load in a file
         */
        key?: string;
        /**
         * Https Certificate. Use $file to load in a file
         */
        cert?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Information about support of this Backstage instance and how to contact the integrator team.
     */
    support?: {
      /**
       * The primary support url.
       */
      url?: string;
      /**
       * A list of categorized support item groupings.
       */
      items?: {
        /**
         * The title of the support item grouping.
         */
        title?: string;
        /**
         * An optional icon for the support item grouping.
         */
        icon?: string;
        /**
         * A list of support links for the Backstage instance inside this grouping.
         */
        links?: {
          url?: string;
          title?: string;
          [k: string]: unknown | undefined;
        }[];
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    };
    extensions?: (
      | {
          [k: string]:
            | {
                attachTo?: {
                  id?: string;
                  input?: string;
                  [k: string]: unknown | undefined;
                };
                disabled?: boolean;
                config?: unknown;
                [k: string]: unknown | undefined;
              }
            | boolean
            | undefined;
        }
      | string
    )[];
    analytics?: {
      ga?: {
        /**
         * Google Analytics tracking ID, e.g. UA-000000-0
         */
        trackingId?: string;
        /**
         * URL to Google Analytics analytics.js script
         * Defaults to fetching from GA source (eg. https://www.google-analytics.com/analytics.js)
         */
        scriptSrc?: string;
        /**
         * Controls how the identityApi is used when sending data to GA:
         *
         * - `disabled`: (Default) Explicitly prevents a user's identity from
         *   being used when capturing events in GA.
         * - `optional`: Pageviews and hits are forwarded to GA as they happen
         *   and only include user identity metadata once known. Guarantees
         *   that hits are captured for all sessions, even if no sign in
         *   occurs, but may result in dropped hits in User ID views.
         * - `required`: All pageviews and hits are deferred until an identity
         *   is known. Guarantees that all data sent to GA correlates to a user
         *   identity, but prevents GA from receiving events for sessions in
         *   which a user does not sign in. An `identityApi` instance must be
         *   passed during instantiation when set to this value.
         */
        identity?: 'disabled' | 'optional' | 'required';
        /**
         * Controls whether to send virtual pageviews on `search` events.
         * Can be used to enable Site Search in GA.
         */
        virtualSearchPageView?: {
          /**
           * - `disabled`: (Default) no virtual pageviews are sent
           * - `only`: Sends virtual pageview _instead_ of the `search` event
           * - `both`: Sends both the `search` event _and_ the virtual pageview
           */
          mode?: 'both' | 'disabled' | 'only';
          /**
           * Specifies on which path the main Search page is mounted.
           * Defaults to `/search`.
           */
          mountPath?: string;
          /**
           * Specifies which query param is used for the term query in the virtual pageview URL.
           * Defaults to `query`.
           */
          searchQuery?: string;
          /**
           * Specifies which query param is used for the category query in the virtual pageview URL.
           * Skipped by default.
           */
          categoryQuery?: string;
          [k: string]: unknown | undefined;
        };
        /**
         * Whether or not to log analytics debug statements to the console.
         * Defaults to false.
         */
        debug?: boolean;
        /**
         * Prevents events from actually being sent when set to true. Defaults
         * to false.
         */
        testMode?: boolean;
        /**
         * Configuration informing how Analytics Context and Event Attributes
         * metadata will be captured in Google Analytics.
         */
        customDimensionsMetrics?: {
          /**
           * Specifies whether the corresponding metadata should be collected
           * as a Google Analytics custom dimension or custom metric.
           */
          type?: 'dimension' | 'metric';
          /**
           * The index of the Google Analytics custom dimension or metric that
           * the metadata should be written to.
           */
          index?: number;
          /**
           * Specifies whether the desired value lives as an attribute on the
           * Analytics Context or the Event's Attributes.
           */
          source?: 'attributes' | 'context';
          /**
           * The property of the context or attributes that should be captured.
           * e.g. to capture the Plugin ID associated with an event, the source
           * should be set to "context" and the key should be set to pluginId.
           */
          key?: string;
          [k: string]: unknown | undefined;
        }[];
        [k: string]: unknown | undefined;
      };
      ga4?: {
        /**
         * Google Analytics measurement ID, e.g. G-000000-0
         */
        measurementId?: string;
        /**
         * Controls how the identityApi is used when sending data to GA:
         *
         * - `disabled`: (Default) Explicitly prevents a user's identity from
         *   being used when capturing events in GA.
         * - `optional`: Pageviews and hits are forwarded to GA as they happen
         *   and only include user identity metadata once known. Guarantees
         *   that hits are captured for all sessions, even if no sign in
         *   occurs, but may result in dropped hits in User ID views.
         * - `required`: All pageviews and hits are deferred until an identity
         *   is known. Guarantees that all data sent to GA correlates to a user
         *   identity, but prevents GA from receiving events for sessions in
         *   which a user does not sign in. An `identityApi` instance must be
         *   passed during instantiation when set to this value.
         */
        identity?: 'disabled' | 'optional' | 'required';
        /**
         * Whether to log analytics debug statements to the console.
         * Defaults to false.
         */
        debug?: boolean;
        /**
         * Prevents events from actually being sent when set to true. Defaults
         * to false.
         */
        testMode?: boolean;
        /**
         * Content grouping definition
         * Feature available in Google Analytics 4
         * More information https://support.google.com/analytics/answer/11523339?hl=en
         * Data can be grouped by pluginId, routeRef
         * Takes 24 hours before metrics shows up in GA dashboard
         * Specifies the dimension to be used for content grouping
         * Can be one of pluginId, extension or routeRef
         */
        contentGrouping?: 'extension' | 'pluginId' | 'routeRef';
        /**
         * Configuration informing how Analytics Context and Event Attributes
         * metadata will be captured in Google Analytics.
         * Contexts that will be sent as parameters in the event.
         * context-name will be prefixed by c_, for example, pluginId will be c_pluginId in the event.
         */
        allowedContexts?: string[] | ['*'];
        /**
         * Attributes that will be sent as parameters in the event
         * attribute-name will be prefixed by a_, for example , testAttribute will be c_testAttribute in the event.
         */
        allowedAttributes?: string[] | ['*'];
        [k: string]: unknown | undefined;
      };
      newRelic?: {
        /**
         * Data ingestion endpoint to use, either bam.eu01.nr-data.net (EU) or bam.nr-data.net (US)
         */
        endpoint?: 'bam.eu01.nr-data.net' | 'bam.nr-data.net';
        /**
         * New Relic Account ID, e.g. 1234567
         */
        accountId?: string;
        /**
         * New Relic Application ID, e.g. 987654321
         */
        applicationId?: string;
        /**
         * New Relic License Key, e.g. NRJS-12a3456bc78de9123f4
         */
        licenseKey?: string;
        /**
         * Whether to enabled distributed tracing, defaults to false
         */
        distributedTracingEnabled?: boolean;
        /**
         * Whether to enabled tracing of cookies, defaults to false
         */
        cookiesEnabled?: boolean;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * The name of the app package (in most Backstage repositories, this is the
     * "name" field in `packages/app/package.json`) that content should be served
     * from. The same app package should be added as a dependency to the backend
     * package in order for it to be accessible at runtime.
     *
     * In a typical setup with a single app package, this will default to 'app'.
     */
    packageName?: string;
    /**
     * Disables the configuration injection. This can be useful if you're running in an environment
     * with a read-only filesystem, or for some other reason don't want configuration to be injected.
     *
     * Note that this will cause the configuration used when building the app bundle to be used, unless
     * a separate configuration loading strategy is set up.
     *
     * This also disables configuration injection though `APP_CONFIG_` environment variables.
     */
    disableConfigInjection?: boolean;
    /**
     * By default the app backend plugin will cache previously deployed static assets in the database.
     * If you disable this, it is recommended to set a `staticFallbackHandler` instead.
     */
    disableStaticFallbackCache?: boolean;
    [k: string]: unknown | undefined;
  };
  allure?: {
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  firehydrant?: {
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  lighthouse?: {
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  nomad?: {
    /**
     * The address of the Nomad API. See: https://developer.hashicorp.com/nomad/api-docs#addressing-and-ports
     */
    addr?: string;
    /**
     * The token to call the Nomad API with. See: https://developer.hashicorp.com/nomad/api-docs#authentication
     */
    token?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration that provides information on available configured authentication providers.
   */
  auth?: {
    /**
     * The available auth-provider options and attributes
     */
    providers?: {
      google?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              callbackUrl?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      github?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              callbackUrl?: string;
              enterpriseInstanceUrl?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      saml?: {
        entryPoint?: string;
        logoutUrl?: string;
        issuer?: string;
        cert?: string;
        audience?: string;
        privateKey?: string;
        authnContext?: string[];
        identifierFormat?: string;
        decryptionPvk?: string;
        signatureAlgorithm?: 'sha256' | 'sha512';
        digestAlgorithm?: string;
        acceptedClockSkewMs?: number;
        [k: string]: unknown | undefined;
      };
      okta?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              audience?: string;
              authServerId?: string;
              idp?: string;
              callbackUrl?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      oauth2?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              authorizationUrl?: string;
              tokenUrl?: string;
              scope?: string;
              disableRefresh?: boolean;
              includeBasicAuth?: boolean;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      oidc?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              callbackUrl?: string;
              metadataUrl?: string;
              tokenEndpointAuthMethod?: string;
              tokenSignedResponseAlg?: string;
              scope?: string;
              prompt?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      auth0?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              domain?: string;
              callbackUrl?: string;
              audience?: string;
              connection?: string;
              connectionScope?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      microsoft?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              tenantId?: string;
              callbackUrl?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      onelogin?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              issuer?: string;
              callbackUrl?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      awsalb?: {
        iss?: string;
        region?: string;
        [k: string]: unknown | undefined;
      };
      cfaccess?: {
        teamName?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Configuration for the Google Cloud Platform Identity-Aware Proxy (IAP) auth provider.
       */
      gcpIap?: {
        [k: string]:
          | {
              /**
               * The audience to use when validating incoming JWT tokens.
               * See https://backstage.io/docs/auth/google/gcp-iap-auth
               */
              audience?: string;
              /**
               * The name of the header to read the JWT token from, defaults to `'x-goog-iap-jwt-assertion'`.
               */
              jwtHeader?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      gitlab?: {
        [k: string]:
          | {
              clientId?: string;
              clientSecret?: string;
              audience?: string;
              callbackUrl?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      [k: string]:
        | {
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  callbackUrl?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  callbackUrl?: string;
                  enterpriseInstanceUrl?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            entryPoint?: string;
            logoutUrl?: string;
            issuer?: string;
            cert?: string;
            audience?: string;
            privateKey?: string;
            authnContext?: string[];
            identifierFormat?: string;
            decryptionPvk?: string;
            signatureAlgorithm?: 'sha256' | 'sha512';
            digestAlgorithm?: string;
            acceptedClockSkewMs?: number;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  audience?: string;
                  authServerId?: string;
                  idp?: string;
                  callbackUrl?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  authorizationUrl?: string;
                  tokenUrl?: string;
                  scope?: string;
                  disableRefresh?: boolean;
                  includeBasicAuth?: boolean;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  callbackUrl?: string;
                  metadataUrl?: string;
                  tokenEndpointAuthMethod?: string;
                  tokenSignedResponseAlg?: string;
                  scope?: string;
                  prompt?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  domain?: string;
                  callbackUrl?: string;
                  audience?: string;
                  connection?: string;
                  connectionScope?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  tenantId?: string;
                  callbackUrl?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  issuer?: string;
                  callbackUrl?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            iss?: string;
            region?: string;
            [k: string]: unknown | undefined;
          }
        | {
            teamName?: string;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  /**
                   * The audience to use when validating incoming JWT tokens.
                   * See https://backstage.io/docs/auth/google/gcp-iap-auth
                   */
                  audience?: string;
                  /**
                   * The name of the header to read the JWT token from, defaults to `'x-goog-iap-jwt-assertion'`.
                   */
                  jwtHeader?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | {
            [k: string]:
              | {
                  clientId?: string;
                  clientSecret?: string;
                  audience?: string;
                  callbackUrl?: string;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          }
        | undefined;
    };
    /**
     * The 'environment' attribute added as an optional parameter to have configurable environment value for `auth.providers`.
     * default value: 'development'
     * optional values: 'development' | 'production'
     */
    environment?: string;
    session?: {
      /**
       * The secret attribute of session object.
       */
      secret?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * JWS "alg" (Algorithm) Header Parameter value. Defaults to ES256.
     * Must match one of the algorithms defined for IdentityClient.
     * When setting a different algorithm, check if the `key` field
     * of the `signing_keys` table can fit the length of the generated keys.
     * If not, add a knex migration file in the migrations folder.
     * More info on supported algorithms: https://github.com/panva/jose
     */
    identityTokenAlgorithm?: string;
    /**
     * To control how to store JWK data in auth-backend
     */
    keyStore?: {
      provider?: 'database' | 'firestore' | 'memory';
      firestore?: {
        /**
         * The host to connect to
         */
        host?: string;
        /**
         * The port to connect to
         */
        port?: number;
        /**
         * Whether to use SSL when connecting.
         */
        ssl?: boolean;
        /**
         * The Google Cloud Project ID
         */
        projectId?: string;
        /**
         * Local file containing the Service Account credentials.
         * You can omit this value to automatically read from
         * GOOGLE_APPLICATION_CREDENTIALS env which is useful for local
         * development.
         */
        keyFilename?: string;
        /**
         * The path to use for the collection. Defaults to 'sessions'
         */
        path?: string;
        /**
         * Timeout used for database operations. Defaults to 10000ms
         */
        timeout?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Generic backend configuration.
   */
  backend?: {
    /**
     * Backend configuration for when request authentication is enabled
     */
    auth?: {
      /**
       * Keys shared by all backends for signing and validating backend tokens.
       */
      keys?: {
        /**
         * Secret for generating tokens. Should be a base64 string, recommended
         * length is 24 bytes.
         */
        secret?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    };
    /**
     * The public absolute root URL that the backend is reachable at, from the browser's perspective.
     */
    baseUrl?: string;
    /**
     * Address that the backend should listen to.
     */
    listen?:
      | {
          /**
           * Address of the interface that the backend should bind to.
           */
          host?: string;
          /**
           * Port that the backend should listen to.
           */
          port?: number | string;
          [k: string]: unknown | undefined;
        }
      | string;
    /**
     * HTTPS configuration for the backend. If omitted the backend will serve HTTP.
     *
     * Setting this to `true` will cause self-signed certificates to be generated, which
     * can be useful for local development or other non-production scenarios.
     */
    https?:
      | {
          /**
           * Certificate configuration
           */
          certificate?: {
            /**
             * PEM encoded certificate. Use $file to load in a file
             */
            cert?: string;
            /**
             * PEM encoded certificate key. Use $file to load in a file.
             */
            key?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }
      | true;
    /**
     * Database connection configuration, select base database type using the `client` field
     */
    database?: {
      /**
       * Default database client to use
       */
      client?: 'better-sqlite3' | 'pg' | 'sqlite3';
      /**
       * Base database connection string, or object with individual connection properties
       */
      connection?:
        | {
            /**
             * Password that belongs to the client User
             */
            password?: string;
            [k: string]: unknown | undefined;
          }
        | string;
      /**
       * Database name prefix override
       */
      prefix?: string;
      /**
       * Whether to ensure the given database exists by creating it if it does not.
       * Defaults to true if unspecified.
       */
      ensureExists?: boolean;
      /**
       * How plugins databases are managed/divided in the provided database instance.
       *
       * `database` -> Plugins are each given their own database to manage their schemas/tables.
       *
       * `schema` -> Plugins will be given their own schema (in the specified/default database)
       *             to manage their tables.
       *
       * NOTE: Currently only supported by the `pg` client.
       *
       * @default "database"
       */
      pluginDivisionMode?: 'database' | 'schema';
      /**
       * Configures the ownership of newly created schemas in pg databases.
       */
      role?: string;
      /**
       * Arbitrary config object to pass to knex when initializing
       * (https://knexjs.org/#Installation-client). Most notable is the debug
       * and asyncStackTraces booleans
       */
      knexConfig?: {
        [k: string]: unknown | undefined;
      };
      /**
       * Plugin specific database configuration and client override
       */
      plugin?: {
        [k: string]:
          | {
              /**
               * Database client override
               */
              client?: 'better-sqlite3' | 'pg' | 'sqlite3';
              /**
               * Database connection string or Knex object override
               */
              connection?:
                | {
                    [k: string]: unknown | undefined;
                  }
                | string;
              /**
               * Whether to ensure the given database exists by creating it if it does not.
               * Defaults to base config if unspecified.
               */
              ensureExists?: boolean;
              /**
               * Arbitrary config object to pass to knex when initializing
               * (https://knexjs.org/#Installation-client). Most notable is the
               * debug and asyncStackTraces booleans.
               *
               * This is merged recursively into the base knexConfig
               */
              knexConfig?: {
                [k: string]: unknown | undefined;
              };
              /**
               * Configures the ownership of newly created schemas in pg databases.
               */
              role?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Cache connection configuration, select cache type using the `store` field
     */
    cache?:
      | {
          store?: 'memory';
          [k: string]: unknown | undefined;
        }
      | {
          store?: 'redis';
          /**
           * A redis connection string in the form `redis://user:pass@host:port`.
           */
          connection?: string;
          [k: string]: unknown | undefined;
        }
      | {
          store?: 'memcache';
          /**
           * A memcache connection string in the form `user:pass@host:port`.
           */
          connection?: string;
          [k: string]: unknown | undefined;
        };
    cors?: {
      origin?: string[] | string;
      methods?: string[] | string;
      allowedHeaders?: string[] | string;
      exposedHeaders?: string[] | string;
      credentials?: boolean;
      maxAge?: number;
      preflightContinue?: boolean;
      optionsSuccessStatus?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * Configuration related to URL reading, used for example for reading catalog info
     * files, scaffolder templates, and techdocs content.
     */
    reading?: {
      /**
       * A list of targets to allow outgoing requests to. Users will be able to make
       * requests on behalf of the backend to the targets that are allowed by this list.
       */
      allow?: {
        /**
         * A host to allow outgoing requests to, being either a full host or
         * a subdomain wildcard pattern with a leading `*`. For example `example.com`
         * and `*.example.com` are valid values, `prod.*.example.com` is not.
         * The host may also contain a port, for example `example.com:8080`.
         */
        host?: string;
        /**
         * An optional list of paths. In case they are present only targets matching
         * any of them will are allowed. You can use trailing slashes to make sure only
         * subdirectories are allowed, for example `/mydir/` will allow targets with
         * paths like `/mydir/a` but will block paths like `/mydir2`.
         */
        paths?: string[];
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    };
    /**
     * Content Security Policy options.
     *
     * The keys are the plain policy ID, e.g. "upgrade-insecure-requests". The
     * values are on the format that the helmet library expects them, as an
     * array of strings. There is also the special value false, which means to
     * remove the default value that Backstage puts in place for that policy.
     */
    csp?: {
      [k: string]: string[] | false | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Discovery options.
   */
  discovery?: {
    /**
     * Endpoints
     *
     * A list of target baseUrls and the associated plugins.
     */
    endpoints?: {
      /**
       * The target baseUrl to use for the plugin
       *
       * Can be either a string or an object with internal and external keys.
       * Targets with `{{pluginId}}` or `{{ pluginId }} in the url will be replaced with the pluginId.
       */
      target?:
        | {
            external?: string;
            internal?: string;
            [k: string]: unknown | undefined;
          }
        | string;
      /**
       * Array of plugins which use the target baseUrl.
       */
      plugins?: string[];
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration that provides information about the organization that the app is for.
   */
  organization?: {
    /**
     * The name of the organization that the app belongs to.
     */
    name?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * This config was used by the HomepageTimer but has been replaced  by the HeaderWorldClock in the home plugin
   * @deprecated in favor of the HeaderWorldClock which is found in the home plugin
   */
  homepage?: {
    clocks?: {
      label?: string;
      timezone?: string;
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Enable redirect authentication flow type, instead of a popup for authentication.
   */
  enableExperimentalRedirectFlow?: boolean;
  /**
   * Configuration for integrations towards various external repository provider systems
   */
  integrations?: {
    /**
     * Integration configuration for Azure
     */
    azure?: {
      /**
       * The hostname of the given Azure instance
       */
      host?: string;
      /**
       * Token used to authenticate requests.
       * @deprecated Use `credentials` instead.
       */
      token?: string;
      /**
       * The credential to use for requests.
       *
       * If no credential is specified anonymous access is used.
       * @deprecated Use `credentials` instead.
       */
      credential?: {
        clientId?: string;
        clientSecret?: string;
        tenantId?: string;
        personalAccessToken?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * The credentials to use for requests. If multiple credentials are specified the first one that matches the organization is used.
       * If not organization matches the first credential without an organization is used.
       *
       * If no credentials are specified at all, either a default credential (for Azure DevOps) or anonymous access (for Azure DevOps Server) is used.
       */
      credentials?: {
        clientId?: string;
        clientSecret?: string;
        tenantId?: string;
        personalAccessToken?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for Bitbucket
     * @deprecated replaced by bitbucketCloud and bitbucketServer
     */
    bitbucket?: {
      /**
       * The hostname of the given Bitbucket instance
       */
      host?: string;
      /**
       * Token used to authenticate requests.
       */
      token?: string;
      /**
       * The base url for the Bitbucket API, for example https://api.bitbucket.org/2.0
       */
      apiBaseUrl?: string;
      /**
       * The username to use for authenticated requests.
       */
      username?: string;
      /**
       * Bitbucket app password used to authenticate requests.
       */
      appPassword?: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for Bitbucket Cloud
     */
    bitbucketCloud?: {
      /**
       * The username to use for authenticated requests.
       */
      username?: string;
      /**
       * Bitbucket Cloud app password used to authenticate requests.
       */
      appPassword?: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for Bitbucket Server
     */
    bitbucketServer?: {
      /**
       * The hostname of the given Bitbucket Server instance
       */
      host?: string;
      /**
       * Token used to authenticate requests.
       */
      token?: string;
      /**
       * Username used to authenticate requests with Basic Auth.
       */
      username?: string;
      /**
       * Password (or token as password) used to authenticate requests with Basic Auth.
       */
      password?: string;
      /**
       * The base url for the Bitbucket Server API, for example https://<host>/rest/api/1.0
       */
      apiBaseUrl?: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for Gerrit
     */
    gerrit?: {
      /**
       * The hostname of the given Gerrit instance
       */
      host?: string;
      /**
       * The base url for the Gerrit instance.
       */
      baseUrl?: string;
      /**
       * The base url for cloning repos.
       */
      cloneUrl?: string;
      /**
       * The username to use for authenticated requests.
       */
      username?: string;
      /**
       * Gerrit password used to authenticate requests. This can be either a password
       * or a generated access token.
       */
      password?: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for GitHub
     */
    github?: {
      /**
       * The hostname of the given GitHub instance
       */
      host?: string;
      /**
       * Token used to authenticate requests.
       */
      token?: string;
      /**
       * The base url for the GitHub API, for example https://api.github.com
       */
      apiBaseUrl?: string;
      /**
       * The base url for GitHub raw resources, for example https://raw.githubusercontent.com
       */
      rawBaseUrl?: string;
      /**
       * GitHub Apps configuration
       */
      apps?: {
        /**
         * The numeric GitHub App ID, string for environment variables
         */
        appId?: number | string;
        /**
         * The private key to use for auth against the app
         */
        privateKey?: string;
        /**
         * The secret used for webhooks
         */
        webhookSecret?: string;
        /**
         * The client ID to use
         */
        clientId?: string;
        /**
         * The client secret to use
         */
        clientSecret?: string;
        /**
         * List of installation owners allowed to be used by this GitHub app. The GitHub UI does not provide a way to list the installations.
         * However you can list the installations with the GitHub API. You can find the list of installations here:
         * https://api.github.com/app/installations
         * The relevant documentation for this is here.
         * https://docs.github.com/en/rest/reference/apps#list-installations-for-the-authenticated-app--code-samples
         */
        allowedInstallationOwners?: string[];
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for GitLab
     */
    gitlab?: {
      /**
       * The host of the target that this matches on, e.g. "gitlab.com".
       */
      host?: string;
      /**
       * The base URL of the API of this provider, e.g.
       * "https://gitlab.com/api/v4", with no trailing slash.
       *
       * May be omitted specifically for public GitLab; then it will be deduced.
       */
      apiBaseUrl?: string;
      /**
       * The authorization token to use for requests to this provider.
       *
       * If no token is specified, anonymous access is used.
       */
      token?: string;
      /**
       * The baseUrl of this provider, e.g. "https://gitlab.com", which is
       * passed into the GitLab client.
       *
       * If no baseUrl is provided, it will default to https://${host}.
       */
      baseUrl?: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for Google Cloud Storage
     */
    googleGcs?: {
      /**
       * Service account email used to authenticate requests.
       */
      clientEmail?: string;
      /**
       * Service account private key used to authenticate requests.
       */
      privateKey?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Integration configuration for AWS S3 Service
     */
    awsS3?: {
      /**
       * AWS Endpoint.
       * The endpoint URI to send requests to. The default endpoint is built from the configured region.
       */
      endpoint?: string;
      /**
       * Whether to use path style URLs when communicating with S3.
       * Defaults to false.
       * This allows providers like LocalStack, Minio and Wasabi (and possibly others) to be used.
       */
      s3ForcePathStyle?: boolean;
      /**
       * Account access key used to authenticate requests.
       */
      accessKeyId?: string;
      /**
       * Account secret key used to authenticate requests.
       */
      secretAccessKey?: string;
      /**
       * ARN of the role to be assumed
       */
      roleArn?: string;
      /**
       * External ID to use when assuming role
       */
      externalId?: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * Integration configuration for Gitea
     */
    gitea?: {
      /**
       * The hostname of the given Gitea instance
       */
      host?: string;
      /**
       * The base url for the Gitea instance.
       */
      baseUrl?: string;
      /**
       * The username to use for authenticated requests.
       */
      username?: string;
      /**
       * Gitea password used to authenticate requests. This can be either a password
       * or a generated access token.
       */
      password?: string;
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for access to AWS accounts
   */
  aws?: {
    /**
     * Defaults for retrieving AWS account credentials
     */
    accountDefaults?: {
      /**
       * The IAM role to assume to retrieve temporary AWS credentials
       */
      roleName?: string;
      /**
       * The AWS partition of the IAM role, e.g. "aws", "aws-cn"
       */
      partition?: string;
      /**
       * The STS regional endpoint to use when retrieving temporary AWS credentials, e.g. "ap-northeast-1"
       */
      region?: string;
      /**
       * The unique identifier needed to assume the role to retrieve temporary AWS credentials
       */
      externalId?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Main account to use for retrieving AWS account credentials
     */
    mainAccount?: {
      /**
       * The access key ID for a set of static AWS credentials
       */
      accessKeyId?: string;
      /**
       * The secret access key for a set of static AWS credentials
       */
      secretAccessKey?: string;
      /**
       * The configuration profile from a credentials file at ~/.aws/credentials and
       * a configuration file at ~/.aws/config.
       */
      profile?: string;
      /**
       * The STS regional endpoint to use for the main account, e.g. "ap-northeast-1"
       */
      region?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * Configuration for retrieving AWS accounts credentials
     */
    accounts?: {
      /**
       * The account ID of the target account that this matches on, e.g. "123456789012"
       */
      accountId?: string;
      /**
       * The access key ID for a set of static AWS credentials
       */
      accessKeyId?: string;
      /**
       * The secret access key for a set of static AWS credentials
       */
      secretAccessKey?: string;
      /**
       * The configuration profile from a credentials file at ~/.aws/credentials and
       * a configuration file at ~/.aws/config.
       */
      profile?: string;
      /**
       * The IAM role to assume to retrieve temporary AWS credentials
       */
      roleName?: string;
      /**
       * The AWS partition of the IAM role, e.g. "aws", "aws-cn"
       */
      partition?: string;
      /**
       * The STS regional endpoint to use when retrieving temporary AWS credentials, e.g. "ap-northeast-1"
       */
      region?: string;
      /**
       * The unique identifier needed to assume the role to retrieve temporary AWS credentials
       */
      externalId?: string;
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the Airbrake plugin
   */
  airbrake?: {
    /**
     * The API Key to authenticate requests. More details on how to get this
     * here: https://airbrake.io/docs/api/#authentication
     */
    apiKey?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configurations for the Apache Airflow plugin
   */
  apacheAirflow?: {
    /**
     * The base url of the Apache Airflow installation.
     */
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the azure-devops-backend plugin
   */
  azureDevOps?: {
    /**
     * The hostname of the given Azure instance
     */
    host?: string;
    /**
     * Token used to authenticate requests.
     */
    token?: string;
    /**
     * The organization of the given Azure instance
     */
    organization?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the catalog plugin.
   */
  catalog?: {
    /**
     * Rules to apply to all catalog entities, from any location.
     *
     * An undefined list of matchers means match all, an empty list of
     * matchers means match none.
     *
     * This is commonly used to put in what amounts to an allowlist of kinds
     * that regular users of Backstage are permitted to register locations
     * for. This can be used to stop them from registering yaml files
     * describing for example a Group entity called "admin" that they make
     * themselves members of, or similar.
     */
    rules?: {
      /**
       * Allow entities of these particular kinds.
       *
       * E.g. ["Component", "API", "Template", "Location"]
       */
      allow?: string[];
      /**
       * Limit this rule to a specific location
       *
       * Example with a fixed location
       *  { "type": "url", "exact": "https://github.com/a/b/blob/file.yaml"}
       *
       * Example using a Regex
       *  { "type": "url", "pattern": "https://github.com/org/*\/blob/master/*.yaml"}
       *
       * Using both exact and pattern will result in an error starting the application
       */
      locations?: {
        /**
         * The type of location, e.g. "url".
         */
        type?: string;
        /**
         * The exact location, e.g.
         * "https://github.com/org/repo/blob/master/users.yaml".
         *
         * The exact location can also be used to match on locations
         * that contain glob characters themselves, e.g.
         * "https://github.com/org/*\/blob/master/*.yaml".
         */
        exact?: string;
        /**
         * The pattern allowed for the location, e.g.
         * "https://github.com/org/*\/blob/master/*.yaml".
         */
        pattern?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * Readonly defines whether the catalog allows writes after startup.
     *
     * Setting 'readonly=false' allows users to register their own components.
     * This is the default value.
     *
     * Setting 'readonly=true' configures catalog to only allow reads. This can
     * be used in combination with static locations to only serve operator
     * provided locations. Effectively this removes the ability to register new
     * components to a running backstage instance.
     */
    readonly?: boolean;
    /**
     * A set of static locations that the catalog shall always keep itself
     * up-to-date with. This is commonly used for large, permanent integrations
     * that are defined by the Backstage operators at an organization, rather
     * than individual things that users register dynamically.
     *
     * These have (optional) rules of their own. These override what the global
     * rules above specify. This way, you can prevent everybody from register
     * e.g. User and Group entities, except for one or a few static locations
     * that have those two kinds explicitly allowed.
     *
     * For example:
     *
     * ```yaml
     * rules:
     *   - allow: [Component, API, Template, Location]
     * locations:
     *   - type: url
     *     target: https://github.com/org/repo/blob/master/users.yaml
     *     rules:
     *       - allow: [User, Group]
     *   - type: url
     *     target: https://github.com/org/repo/blob/master/systems.yaml
     *     rules:
     *       - allow: [System]
     * ```
     */
    locations?: {
      /**
       * The type of location, e.g. "url".
       */
      type?: string;
      /**
       * The target URL of the location, e.g.
       * "https://github.com/org/repo/blob/master/users.yaml".
       */
      target?: string;
      /**
       * Optional extra rules that apply to this particular location.
       *
       * These override the global rules above.
       */
      rules?: {
        /**
         * Allow entities of these particular kinds.
         *
         * E.g. ["Group", "User"]
         */
        allow?: string[];
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    }[];
    /**
     * The strategy to use for entities that are orphaned, i.e. no longer have
     * any other entities or providers referencing them. The default value is
     * "keep".
     */
    orphanStrategy?: 'delete' | 'keep';
    /**
     * The interval at which the catalog should process its entities.
     */
    processingInterval?: unknown;
    /**
     * List of processor-specific options and attributes
     */
    processors?: {
      /**
       * AwsOrganizationCloudAccountProcessor configuration
       */
      awsOrganization?: {
        provider?: {
          /**
           * The role to be assumed by this processor
           */
          roleArn?: string;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * GithubMultiOrgReaderProcessor configuration
       */
      githubMultiOrg?: {
        /**
         * The configuration parameters for each GitHub org to process.
         */
        orgs?: {
          /**
           * The name of the GitHub org to process.
           */
          name?: string;
          /**
           * The namespace of the group created for this org.
           *
           * Defaults to org name if omitted.
           */
          groupNamespace?: string;
          /**
           * The namespace of the users created from this org.
           *
           * Defaults to empty string if omitted.
           */
          userNamespace?: string;
          [k: string]: unknown | undefined;
        }[];
        [k: string]: unknown | undefined;
      };
      /**
       * LdapOrgReaderProcessor configuration
       */
      ldapOrg?: {
        /**
         * The configuration parameters for each single LDAP provider.
         */
        providers?: {
          /**
           * The prefix of the target that this matches on, e.g.
           * "ldaps://ds.example.net", with no trailing slash.
           */
          target?: string;
          /**
           * The settings to use for the bind command. If none are specified,
           * the bind command is not issued.
           */
          bind?: {
            /**
             * The DN of the user to auth as.
             *
             * E.g. "uid=ldap-robot,ou=robots,ou=example,dc=example,dc=net"
             */
            dn?: string;
            /**
             * The secret of the user to auth as (its password).
             */
            secret?: string;
            [k: string]: unknown | undefined;
          };
          /**
           * TLS settings
           */
          tls?: {
            rejectUnauthorized?: boolean;
            [k: string]: unknown | undefined;
          };
          /**
           * The settings that govern the reading and interpretation of users.
           */
          users?: {
            /**
             * The DN under which users are stored.
             *
             * E.g. "ou=people,ou=example,dc=example,dc=net"
             */
            dn?: string;
            /**
             * The search options to use. The default is scope "one" and
             * attributes "*" and "+".
             *
             * It is common to want to specify a filter, to narrow down the set
             * of matching items.
             */
            options?: {
              scope?: 'base' | 'one' | 'sub';
              filter?: string;
              attributes?: string[] | string;
              sizeLimit?: number;
              timeLimit?: number;
              derefAliases?: number;
              typesOnly?: boolean;
              paged?:
                | {
                    pageSize?: number;
                    pagePause?: boolean;
                    [k: string]: unknown | undefined;
                  }
                | boolean;
              [k: string]: unknown | undefined;
            };
            /**
             * JSON paths (on a.b.c form) and hard coded values to set on those
             * paths.
             *
             * This can be useful for example if you want to hard code a
             * namespace or similar on the generated entities.
             */
            set?: {
              [k: string]: unknown | undefined;
            };
            /**
             * Mappings from well known entity fields, to LDAP attribute names
             */
            map?: {
              /**
               * The name of the attribute that holds the relative
               * distinguished name of each entry. Defaults to "uid".
               */
              rdn?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the metadata.name field of the entity. Defaults to "uid".
               */
              name?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the metadata.description field of the entity.
               */
              description?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the spec.profile.displayName field of the entity. Defaults to
               * "cn".
               */
              displayName?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the spec.profile.email field of the entity. Defaults to
               * "mail".
               */
              email?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the spec.profile.picture field of the entity.
               */
              picture?: string;
              /**
               * The name of the attribute that shall be used for the values of
               * the spec.memberOf field of the entity. Defaults to "memberOf".
               */
              memberOf?: string;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          };
          /**
           * The settings that govern the reading and interpretation of groups.
           */
          groups?: {
            /**
             * The DN under which groups are stored.
             *
             * E.g. "ou=people,ou=example,dc=example,dc=net"
             */
            dn?: string;
            /**
             * The search options to use. The default is scope "one" and
             * attributes "*" and "+".
             *
             * It is common to want to specify a filter, to narrow down the set
             * of matching items.
             */
            options?: {
              scope?: 'base' | 'one' | 'sub';
              filter?: string;
              attributes?: string[] | string;
              sizeLimit?: number;
              timeLimit?: number;
              derefAliases?: number;
              typesOnly?: boolean;
              paged?:
                | {
                    pageSize?: number;
                    pagePause?: boolean;
                    [k: string]: unknown | undefined;
                  }
                | boolean;
              [k: string]: unknown | undefined;
            };
            /**
             * JSON paths (on a.b.c form) and hard coded values to set on those
             * paths.
             *
             * This can be useful for example if you want to hard code a
             * namespace or similar on the generated entities.
             */
            set?: {
              [k: string]: unknown | undefined;
            };
            /**
             * Mappings from well known entity fields, to LDAP attribute names
             */
            map?: {
              /**
               * The name of the attribute that holds the relative
               * distinguished name of each entry. Defaults to "cn".
               */
              rdn?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the metadata.name field of the entity. Defaults to "cn".
               */
              name?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the metadata.description field of the entity. Defaults to
               * "description".
               */
              description?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the spec.type field of the entity. Defaults to "groupType".
               */
              type?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the spec.profile.displayName field of the entity. Defaults to
               * "cn".
               */
              displayName?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the spec.profile.email field of the entity.
               */
              email?: string;
              /**
               * The name of the attribute that shall be used for the value of
               * the spec.profile.picture field of the entity.
               */
              picture?: string;
              /**
               * The name of the attribute that shall be used for the values of
               * the spec.parent field of the entity. Defaults to "memberOf".
               */
              memberOf?: string;
              /**
               * The name of the attribute that shall be used for the values of
               * the spec.children field of the entity. Defaults to "member".
               */
              members?: string;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }[];
        [k: string]: unknown | undefined;
      };
      /**
       * MicrosoftGraphOrgReaderProcessor configuration
       * @deprecated Use `catalog.providers.microsoftGraphOrg` instead.
       */
      microsoftGraphOrg?: {
        /**
         * The configuration parameters for each single Microsoft Graph provider.
         */
        providers?: {
          /**
           * The prefix of the target that this matches on, e.g.
           * "https://graph.microsoft.com/v1.0", with no trailing slash.
           */
          target?: string;
          /**
           * The auth authority used.
           *
           * Default value "https://login.microsoftonline.com"
           */
          authority?: string;
          /**
           * The tenant whose org data we are interested in.
           */
          tenantId?: string;
          /**
           * The OAuth client ID to use for authenticating requests.
           */
          clientId?: string;
          /**
           * The OAuth client secret to use for authenticating requests.
           */
          clientSecret?: string;
          /**
           * The filter to apply to extract users.
           *
           * E.g. "accountEnabled eq true and userType eq 'member'"
           */
          userFilter?: string;
          /**
           * The filter to apply to extract groups.
           *
           * E.g. "securityEnabled eq false and mailEnabled eq true"
           */
          groupFilter?: string;
          /**
           * The fields to be fetched on query.
           *
           * E.g. ["id", "displayName", "description"]
           */
          userSelect?: string[];
          /**
           * The search criteria to apply to extract users by groups memberships.
           *
           * E.g. "\"displayName:-team\"" would only match groups which contain '-team'
           */
          groupSearch?: string;
          /**
           * The fields to be fetched on query.
           *
           * E.g. ["id", "displayName", "description"]
           */
          groupSelect?: string[];
          /**
           * The filter to apply to extract users by groups memberships.
           *
           * E.g. "displayName eq 'Backstage Users'"
           */
          userGroupMemberFilter?: string;
          /**
           * The search criteria to apply to extract groups.
           *
           * E.g. "\"displayName:-team\"" would only match groups which contain '-team'
           */
          userGroupMemberSearch?: string;
          [k: string]: unknown | undefined;
        }[];
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * List of provider-specific options and attributes
     */
    providers?: {
      /**
       * AwsS3EntityProvider configuration
       *
       * Uses "default" as default id for the single config variant.
       */
      awsS3?:
        | {
            /**
             * (Required) AWS S3 Bucket Name
             */
            bucketName?: string;
            /**
             * (Optional) AWS S3 Object key prefix
             * If not set, all keys will be accepted, no filtering will be applied.
             */
            prefix?: string;
            /**
             * (Optional) AWS Region.
             * If not set, AWS_REGION environment variable or aws config file will be used.
             */
            region?: string;
            /**
             * (Optional) AWS Account id.
             * If not set, main account is used.
             */
            accountId?: string;
            /**
             * (Optional) TaskScheduleDefinition for the refresh.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  /**
                   * (Required) AWS S3 Bucket Name
                   */
                  bucketName?: string;
                  /**
                   * (Optional) AWS S3 Object key prefix
                   * If not set, all keys will be accepted, no filtering will be applied.
                   */
                  prefix?: string;
                  /**
                   * (Optional) AWS Region.
                   * If not set, AWS_REGION environment variable or aws config file will be used.
                   */
                  region?: string;
                  /**
                   * (Optional) AWS Account id.
                   * If not set, main account is used.
                   */
                  accountId?: string;
                  /**
                   * (Optional) TaskScheduleDefinition for the refresh.
                   */
                  schedule?: unknown;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          };
      /**
       * AzureDevopsEntityProvider configuration
       */
      azureDevOps?: {
        [k: string]:
          | {
              /**
               * (Optional) The DevOps host; leave empty for `dev.azure.com`, otherwise set to your self-hosted instance host.
               */
              host?: string;
              /**
               * (Required) Your organization slug.
               */
              organization?: string;
              /**
               * (Required) Your project slug.
               */
              project?: string;
              /**
               * (Optional) The repository name. Wildcards are supported as show on the examples above.
               * If not set, all repositories will be searched.
               */
              repository?: string;
              /**
               * (Optional) Where to find catalog-info.yaml files. Wildcards are supported.
               * If not set, defaults to /catalog-info.yaml.
               */
              path?: string;
              /**
               * (Optional) TaskScheduleDefinition for the refresh.
               */
              schedule?: unknown;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      /**
       * BitbucketCloudEntityProvider configuration
       *
       * Uses "default" as default id for the single config variant.
       */
      bitbucketCloud?:
        | {
            /**
             * (Optional) Path to the catalog file. Default to "/catalog-info.yaml".
             */
            catalogPath?: string;
            /**
             * (Required) Your workspace.
             */
            workspace?: string;
            /**
             * (Optional) Filters applied to discovered catalog files in repositories.
             */
            filters?: {
              /**
               * (Optional) Regular expression filter for the repository slug.
               */
              repoSlug?: string;
              /**
               * (Optional) Regular expression filter for the project key.
               */
              projectKey?: string;
              [k: string]: unknown | undefined;
            };
            /**
             * (Optional) TaskScheduleDefinition for the discovery.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  /**
                   * (Optional) Path to the catalog file. Default to "/catalog-info.yaml".
                   */
                  catalogPath?: string;
                  /**
                   * (Required) Your workspace.
                   */
                  workspace?: string;
                  /**
                   * (Optional) Filters applied to discovered catalog files in repositories.
                   */
                  filters?: {
                    /**
                     * (Optional) Regular expression filter for the repository slug.
                     */
                    repoSlug?: string;
                    /**
                     * (Optional) Regular expression filter for the project key.
                     */
                    projectKey?: string;
                    [k: string]: unknown | undefined;
                  };
                  /**
                   * (Optional) TaskScheduleDefinition for the discovery.
                   */
                  schedule?: unknown;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          };
      /**
       * BitbucketServerEntityProvider configuration
       *
       * Uses "default" as default id for the single config variant.
       */
      bitbucketServer?:
        | {
            /**
             * (Optional) Path to the catalog file. Default to "/catalog-info.yaml".
             */
            catalogPath?: string;
            /**
             * (Optional) Filters applied to discovered catalog files in repositories.
             */
            filters?: {
              /**
               * (Optional) Regular expression filter for the repository slug.
               */
              repoSlug?: string;
              /**
               * (Optional) Regular expression filter for the project key.
               */
              projectKey?: string;
              [k: string]: unknown | undefined;
            };
            /**
             * (Optional) TaskScheduleDefinition for the refresh.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  /**
                   * (Optional) Path to the catalog file. Default to "/catalog-info.yaml".
                   */
                  catalogPath?: string;
                  /**
                   * (Optional) Filters applied to discovered catalog files in repositories.
                   */
                  filters?: {
                    /**
                     * (Optional) Regular expression filter for the repository slug.
                     */
                    repoSlug?: string;
                    /**
                     * (Optional) Regular expression filter for the project key.
                     */
                    projectKey?: string;
                    [k: string]: unknown | undefined;
                  };
                  /**
                   * (Optional) TaskScheduleDefinition for the refresh.
                   */
                  schedule?: unknown;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          };
      /**
       * GCPCatalogModuleConfig configuration
       */
      gcp?: {
        /**
         * Config for GKE clusters
         */
        gke?: {
          /**
           * Locations to list clusters from
           */
          parents?: string[];
          /**
           * (Optional) TaskScheduleDefinition for the refresh.
           */
          schedule?: unknown;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * GerritEntityProvider configuration
       *
       * Maps provider id with configuration.
       */
      gerrit?: {
        [k: string]:
          | {
              /**
               * (Required) The host of the Gerrit integration to use.
               */
              host?: string;
              /**
               * (Required) The query to use for the "List Projects" API call. Used to limit the
               * scope of the projects that the provider tries to ingest.
               */
              query?: string;
              /**
               * (Optional) Branch.
               * The branch where the provider will try to find entities. Defaults to "master".
               */
              branch?: string;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      /**
       * GithubEntityProvider configuration
       *
       * Uses "default" as default id for the single config variant.
       */
      github?:
        | {
            /**
             * (Optional) The hostname of your GitHub Enterprise instance.
             * Default: `github.com`.
             */
            host?: string;
            /**
             * (Required) Name of your organization account/workspace.
             */
            organization?: string;
            /**
             * (Optional) Path where to look for `catalog-info.yaml` files.
             * You can use wildcards - `*` or `**` - to search the path and/or the filename
             * Default: `/catalog-info.yaml`.
             */
            catalogPath?: string;
            /**
             * (Optional) Filter configuration.
             */
            filters?: {
              /**
               * (Optional) String used to filter results based on the branch name.
               */
              branch?: string;
              /**
               * (Optional) Regular expression used to filter results based on the repository name.
               */
              repository?: string;
              /**
               * (Optional) Allow Forks to be evaluated.
               */
              allowForks?: boolean;
              /**
               * (Optional) GitHub topic-based filters.
               */
              topic?: {
                /**
                 * (Optional) An array of strings used to filter in results based on their associated GitHub topics.
                 * If configured, only repositories with one (or more) topic(s) present in the inclusion
                 * filter will be ingested.
                 *
                 * If `include` and `exclude` are used, `exclude` has higher priority.
                 */
                include?: string[];
                /**
                 * (Optional) An array of strings used to filter out results based on their associated GitHub topics.
                 * If configured, all repositories _except_ those with one (or more) topics(s) present in
                 * the exclusion filter will be ingested.
                 *
                 * If `include` and `exclude` are used, `exclude` has higher priority.
                 */
                exclude?: string[];
                [k: string]: unknown | undefined;
              };
              [k: string]: unknown | undefined;
            };
            /**
             * (Optional) TaskScheduleDefinition for the refresh.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  /**
                   * (Optional) The hostname of your GitHub Enterprise instance.
                   * Default: `github.com`.
                   */
                  host?: string;
                  /**
                   * (Required) Name of your organization account/workspace.
                   */
                  organization?: string;
                  /**
                   * (Optional) Path where to look for `catalog-info.yaml` files.
                   * You can use wildcards - `*` or `**` - to search the path and/or the filename
                   * Default: `/catalog-info.yaml`.
                   */
                  catalogPath?: string;
                  /**
                   * (Optional) Filter configuration.
                   */
                  filters?: {
                    /**
                     * (Optional) String used to filter results based on the branch name.
                     */
                    branch?: string;
                    /**
                     * (Optional) Regular expression used to filter results based on the repository name.
                     */
                    repository?: string;
                    /**
                     * (Optional) GitHub topic-based filters.
                     */
                    allowForks?: boolean;
                    /**
                     * (Optional) Allow Forks to be evaluated.
                     */
                    topic?: {
                      /**
                       * (Optional) An array of strings used to filter in results based on their associated GitHub topics.
                       * If configured, only repositories with one (or more) topic(s) present in the inclusion
                       * filter will be ingested.
                       *
                       * If `include` and `exclude` are used, `exclude` has higher priority.
                       */
                      include?: string[];
                      /**
                       * (Optional) An array of strings used to filter out results based on their associated GitHub topics.
                       * If configured, all repositories _except_ those with one (or more) topics(s) present in
                       * the exclusion filter will be ingested.
                       *
                       * If `include` and `exclude` are used, `exclude` has higher priority.
                       */
                      exclude?: string[];
                      [k: string]: unknown | undefined;
                    };
                    [k: string]: unknown | undefined;
                  };
                  /**
                   * (Optional) TaskScheduleDefinition for the refresh.
                   */
                  schedule?: unknown;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          };
      /**
       * Configuration for catalogModuleGithubOrgEntityProvider
       */
      githubOrg?:
        | {
            /**
             * A stable id for this provider. Entities from this provider will
             * be associated with this ID, so you should take care not to change
             * it over time since that may lead to orphaned entities and/or
             * conflicts.
             */
            id?: string;
            /**
             * The target that this provider should consume.
             */
            githubUrl?: string;
            /**
             * The list of the GitHub orgs to consume. By default will consume all accessible
             * orgs on the given GitHub instance (support for GitHub App integration only).
             */
            orgs?: string[];
            /**
             * The refresh schedule to use.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            /**
             * A stable id for this provider. Entities from this provider will
             * be associated with this ID, so you should take care not to change
             * it over time since that may lead to orphaned entities and/or
             * conflicts.
             */
            id?: string;
            /**
             * The target that this provider should consume.
             */
            githubUrl?: string;
            /**
             * The list of the GitHub orgs to consume. By default will consume all accessible
             * orgs on the given GitHub instance (support for GitHub App integration only).
             */
            orgs?: string[];
            /**
             * The refresh schedule to use.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }[];
      /**
       * GitlabDiscoveryEntityProvider configuration
       */
      gitlab?: {
        [k: string]:
          | {
              /**
               * (Required) Gitlab's host name.
               */
              host?: string;
              /**
               * (Optional) Gitlab's group[/subgroup] where the discovery is done.
               * If not defined the whole instance will be scanned.
               */
              group?: string;
              /**
               * (Optional) Default branch to read the catalog-info.yaml file.
               * If not set, 'master' will be used.
               */
              branch?: string;
              /**
               * (Optional) The name used for the catalog file.
               * If not set, 'catalog-info.yaml' will be used.
               */
              entityFilename?: string;
              /**
               * (Optional) TaskScheduleDefinition for the refresh.
               */
              schedule?: unknown;
              /**
               * (Optional) RegExp for the Project Name Pattern
               */
              projectPattern?: string;
              /**
               * (Optional) RegExp for the User Name Pattern
               */
              userPattern?: string;
              /**
               * (Optional) RegExp for the Group Name Pattern
               */
              groupPattern?: string;
              /**
               * (Optional) Skip forked repository
               */
              skipForkedRepos?: boolean;
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
      /**
       * MicrosoftGraphOrgEntityProvider configuration.
       */
      microsoftGraphOrg?:
        | {
            /**
             * The prefix of the target that this matches on, e.g.
             * "https://graph.microsoft.com/v1.0", with no trailing slash.
             */
            target?: string;
            /**
             * The auth authority used.
             *
             * Default value "https://login.microsoftonline.com"
             */
            authority?: string;
            /**
             * The tenant whose org data we are interested in.
             */
            tenantId?: string;
            /**
             * The OAuth client ID to use for authenticating requests.
             */
            clientId?: string;
            /**
             * The OAuth client secret to use for authenticating requests.
             */
            clientSecret?: string;
            /**
             * By default, the Microsoft Graph API only provides the basic feature set
             * for querying. Certain features are limited to advanced query capabilities
             * (see https://docs.microsoft.com/en-us/graph/aad-advanced-queries)
             * and need to be enabled.
             *
             * Some features like `$expand` are not available for advanced queries, though.
             */
            queryMode?: string;
            user?: {
              /**
               * The "expand" argument to apply to users.
               *
               * E.g. "manager".
               */
              expand?: string;
              /**
               * The filter to apply to extract users.
               *
               * E.g. "accountEnabled eq true and userType eq 'member'"
               */
              filter?: string;
              [k: string]: unknown | undefined;
            };
            group?: {
              /**
               * The "expand" argument to apply to groups.
               *
               * E.g. "member".
               */
              expand?: string;
              /**
               * The filter to apply to extract groups.
               *
               * E.g. "securityEnabled eq false and mailEnabled eq true"
               */
              filter?: string;
              /**
               * The search criteria to apply to extract users by groups memberships.
               *
               * E.g. "\"displayName:-team\"" would only match groups which contain '-team'
               */
              search?: string;
              /**
               * The fields to be fetched on query.
               *
               * E.g. ["id", "displayName", "description"]
               */
              select?: string[];
              [k: string]: unknown | undefined;
            };
            userGroupMember?: {
              /**
               * The filter to apply to extract users by groups memberships.
               *
               * E.g. "displayName eq 'Backstage Users'"
               */
              filter?: string;
              /**
               * The search criteria to apply to extract groups.
               *
               * E.g. "\"displayName:-team\"" would only match groups which contain '-team'
               */
              search?: string;
              [k: string]: unknown | undefined;
            };
            /**
             * (Optional) TaskScheduleDefinition for the refresh.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  /**
                   * The prefix of the target that this matches on, e.g.
                   * "https://graph.microsoft.com/v1.0", with no trailing slash.
                   */
                  target?: string;
                  /**
                   * The auth authority used.
                   *
                   * Default value "https://login.microsoftonline.com"
                   */
                  authority?: string;
                  /**
                   * The tenant whose org data we are interested in.
                   */
                  tenantId?: string;
                  /**
                   * The OAuth client ID to use for authenticating requests.
                   */
                  clientId?: string;
                  /**
                   * The OAuth client secret to use for authenticating requests.
                   */
                  clientSecret?: string;
                  /**
                   * By default, the Microsoft Graph API only provides the basic feature set
                   * for querying. Certain features are limited to advanced query capabilities
                   * (see https://docs.microsoft.com/en-us/graph/aad-advanced-queries)
                   * and need to be enabled.
                   *
                   * Some features like `$expand` are not available for advanced queries, though.
                   */
                  queryMode?: string;
                  user?: {
                    /**
                     * The filter to apply to extract users.
                     *
                     * E.g. "accountEnabled eq true and userType eq 'member'"
                     */
                    filter?: string;
                    [k: string]: unknown | undefined;
                  };
                  group?: {
                    /**
                     * The filter to apply to extract groups.
                     *
                     * E.g. "securityEnabled eq false and mailEnabled eq true"
                     */
                    filter?: string;
                    /**
                     * The search criteria to apply to extract users by groups memberships.
                     *
                     * E.g. "\"displayName:-team\"" would only match groups which contain '-team'
                     */
                    search?: string;
                    /**
                     * The fields to be fetched on query.
                     *
                     * E.g. ["id", "displayName", "description"]
                     */
                    select?: string[];
                    [k: string]: unknown | undefined;
                  };
                  userGroupMember?: {
                    /**
                     * The filter to apply to extract users by groups memberships.
                     *
                     * E.g. "displayName eq 'Backstage Users'"
                     */
                    filter?: string;
                    /**
                     * The search criteria to apply to extract groups.
                     *
                     * E.g. "\"displayName:-team\"" would only match groups which contain '-team'
                     */
                    search?: string;
                    [k: string]: unknown | undefined;
                  };
                  /**
                   * (Optional) TaskScheduleDefinition for the refresh.
                   */
                  schedule?: unknown;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          };
      /**
       * PuppetDB Entity Provider configuration. Uses "default" as default ID for the single config variant.
       */
      puppetdb?:
        | {
            /**
             * (Required) The base URL of PuppetDB API instance.
             */
            baseUrl?: string;
            /**
             * (Optional) PQL query to filter PuppetDB nodes.
             */
            query?: string;
            /**
             * (Optional) Task schedule definition for the refresh.
             */
            schedule?: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            [k: string]:
              | {
                  /**
                   * (Required) The base URL of PuppetDB API instance.
                   */
                  baseUrl?: string;
                  /**
                   * (Optional) PQL query to filter PuppetDB nodes.
                   */
                  query?: string;
                  /**
                   * (Optional) Task schedule definition for the refresh.
                   */
                  schedule?: unknown;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          };
      [k: string]: unknown | undefined;
    };
    /**
     * List of import flow specific options and attributes
     */
    import?: {
      /**
       * Catalog entity descriptor filename, defaults to "catalog-info.yaml"
       */
      entityFilename?: string;
      /**
       * A branch name used in pull request when registering existing component via UI
       * Valid git refname required, see: https://git-scm.com/docs/git-check-ref-format
       * Defaults to "backstage-integration"
       */
      pullRequestBranchName?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * LdapOrgEntityProvider / LdapOrgReaderProcessor configuration
   */
  ldap?: {
    /**
     * The configuration parameters for each single LDAP provider.
     */
    providers?: {
      /**
       * The prefix of the target that this matches on, e.g.
       * "ldaps://ds.example.net", with no trailing slash.
       */
      target?: string;
      /**
       * The settings to use for the bind command. If none are specified,
       * the bind command is not issued.
       */
      bind?: {
        /**
         * The DN of the user to auth as.
         *
         * E.g. "uid=ldap-robot,ou=robots,ou=example,dc=example,dc=net"
         */
        dn?: string;
        /**
         * The secret of the user to auth as (its password).
         */
        secret?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * TLS settings
       */
      tls?: {
        rejectUnauthorized?: boolean;
        [k: string]: unknown | undefined;
      };
      /**
       * The settings that govern the reading and interpretation of users.
       */
      users?: {
        /**
         * The DN under which users are stored.
         *
         * E.g. "ou=people,ou=example,dc=example,dc=net"
         */
        dn?: string;
        /**
         * The search options to use. The default is scope "one" and
         * attributes "*" and "+".
         *
         * It is common to want to specify a filter, to narrow down the set
         * of matching items.
         */
        options?: {
          scope?: 'base' | 'one' | 'sub';
          filter?: string;
          attributes?: string[] | string;
          sizeLimit?: number;
          timeLimit?: number;
          derefAliases?: number;
          typesOnly?: boolean;
          paged?:
            | {
                pageSize?: number;
                pagePause?: boolean;
                [k: string]: unknown | undefined;
              }
            | boolean;
          [k: string]: unknown | undefined;
        };
        /**
         * JSON paths (on a.b.c form) and hard coded values to set on those
         * paths.
         *
         * This can be useful for example if you want to hard code a
         * namespace or similar on the generated entities.
         */
        set?: {
          [k: string]: unknown | undefined;
        };
        /**
         * Mappings from well known entity fields, to LDAP attribute names
         */
        map?: {
          /**
           * The name of the attribute that holds the relative
           * distinguished name of each entry. Defaults to "uid".
           */
          rdn?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the metadata.name field of the entity. Defaults to "uid".
           */
          name?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the metadata.description field of the entity.
           */
          description?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the spec.profile.displayName field of the entity. Defaults to
           * "cn".
           */
          displayName?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the spec.profile.email field of the entity. Defaults to
           * "mail".
           */
          email?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the spec.profile.picture field of the entity.
           */
          picture?: string;
          /**
           * The name of the attribute that shall be used for the values of
           * the spec.memberOf field of the entity. Defaults to "memberOf".
           */
          memberOf?: string;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * The settings that govern the reading and interpretation of groups.
       */
      groups?: {
        /**
         * The DN under which groups are stored.
         *
         * E.g. "ou=people,ou=example,dc=example,dc=net"
         */
        dn?: string;
        /**
         * The search options to use. The default is scope "one" and
         * attributes "*" and "+".
         *
         * It is common to want to specify a filter, to narrow down the set
         * of matching items.
         */
        options?: {
          scope?: 'base' | 'one' | 'sub';
          filter?: string;
          attributes?: string[] | string;
          sizeLimit?: number;
          timeLimit?: number;
          derefAliases?: number;
          typesOnly?: boolean;
          paged?:
            | {
                pageSize?: number;
                pagePause?: boolean;
                [k: string]: unknown | undefined;
              }
            | boolean;
          [k: string]: unknown | undefined;
        };
        /**
         * JSON paths (on a.b.c form) and hard coded values to set on those
         * paths.
         *
         * This can be useful for example if you want to hard code a
         * namespace or similar on the generated entities.
         */
        set?: {
          [k: string]: unknown | undefined;
        };
        /**
         * Mappings from well known entity fields, to LDAP attribute names
         */
        map?: {
          /**
           * The name of the attribute that holds the relative
           * distinguished name of each entry. Defaults to "cn".
           */
          rdn?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the metadata.name field of the entity. Defaults to "cn".
           */
          name?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the metadata.description field of the entity. Defaults to
           * "description".
           */
          description?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the spec.type field of the entity. Defaults to "groupType".
           */
          type?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the spec.profile.displayName field of the entity. Defaults to
           * "cn".
           */
          displayName?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the spec.profile.email field of the entity.
           */
          email?: string;
          /**
           * The name of the attribute that shall be used for the value of
           * the spec.profile.picture field of the entity.
           */
          picture?: string;
          /**
           * The name of the attribute that shall be used for the values of
           * the spec.parent field of the entity. Defaults to "memberOf".
           */
          memberOf?: string;
          /**
           * The name of the attribute that shall be used for the values of
           * the spec.children field of the entity. Defaults to "member".
           */
          members?: string;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the CodeScene plugin
   */
  codescene?: {
    /**
     * The base url of the CodeScene installation.
     */
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  costInsights?: {
    engineerCost?: number;
    engineerThreshold?: number;
    baseCurrency?: {
      locale?: string;
      options?: {
        localeMatcher?: string;
        style?: string;
        currency?: string;
        currencySign?: string;
        useGrouping?: boolean;
        minimumIntegerDigits?: number;
        minimumFractionDigits?: number;
        maximumFractionDigits?: number;
        minimumSignificantDigits?: number;
        maximumSignificantDigits?: number;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    products?: {
      [k: string]:
        | {
            name?: string;
            icon?: 'compute' | 'data' | 'database' | 'ml' | 'search' | 'storage';
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    metrics?: {
      [k: string]:
        | {
            name?: string;
            default?: boolean;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    currencies?: {
      [k: string]:
        | {
            label?: string;
            unit?: string;
            kind?: string;
            prefix?: string;
            rate?: number;
            default?: boolean;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * DevTools configuration.
   */
  devTools?: {
    /**
     * External dependency configuration.
     */
    externalDependencies?: {
      /**
       * The list of endpoints to check.
       */
      endpoints?: {
        /**
         * The name of the endpoint.
         */
        name?: string;
        /**
         * Type of check to perform; currently fetch or ping
         */
        type?: string;
        /**
         * The target of the endpoint; currently either a URL for fetch or server name for ping.
         */
        target?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    };
    /**
     * Info configuration
     */
    info?: {
      /**
       * A list of package prefixes that DevTools will use for filtering all available dependencies
       * (default is ["@backstage"])
       */
      packagePrefixes?: string[];
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * dynatrace config
   */
  dynatrace?: {
    /**
     * base url for links
     */
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  events?: {
    http?: {
      /**
       * Topics for which a route has to be registered
       * at which we can receive events via HTTP POST requests
       * (i.e. received from webhooks).
       */
      topics?: string[];
      [k: string]: unknown | undefined;
    };
    modules?: {
      /**
       * events-backend-module-aws-sqs plugin configuration.
       */
      awsSqs?: {
        /**
         * Configuration for AwsSqsConsumingEventPublisher.
         */
        awsSqsConsumingEventPublisher?: {
          /**
           * Contains a record per topic for which an AWS SQS queue
           * should be used as source of events.
           */
          topics?: {
            [k: string]:
              | {
                  /**
                   * (Required) Queue-related configuration.
                   */
                  queue?: {
                    /**
                     * (Required) The region of the AWS SQS queue.
                     */
                    region?: string;
                    /**
                     * (Required) The absolute URL for the AWS SQS queue to be used.
                     */
                    url?: string;
                    /**
                     * (Optional) Visibility timeout for messages in flight.
                     */
                    visibilityTimeout?: unknown;
                    /**
                     * (Optional) Wait time when polling for available messages.
                     * Default: 20 seconds.
                     */
                    waitTime?: unknown;
                    [k: string]: unknown | undefined;
                  };
                  /**
                   * (Optional) Timeout for the task execution which includes polling for messages
                   * and publishing the events to the event broker
                   * and the wait time after empty receives.
                   *
                   * Must be greater than `queue.waitTime` + `waitTimeAfterEmptyReceive`.
                   */
                  timeout?: unknown;
                  /**
                   * (Optional) Wait time before polling again if no message was received.
                   * Default: 1 minute.
                   */
                  waitTimeAfterEmptyReceive?: unknown;
                  [k: string]: unknown | undefined;
                }
              | undefined;
          };
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * events-backend-module-github plugin configuration.
       */
      github?: {
        /**
         * Secret token for webhook requests used to verify signatures.
         *
         * See https://docs.github.com/en/developers/webhooks-and-events/webhooks/securing-your-webhooks
         * for more details.
         */
        webhookSecret?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * events-backend-module-gitlab plugin configuration.
       */
      gitlab?: {
        /**
         * Secret token for webhook requests used to verify tokens.
         *
         * See https://docs.gitlab.com/ee/user/project/integrations/webhooks.html#validate-payloads-by-using-a-secret-token
         * for more details.
         */
        webhookSecret?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  explore?: {
    /**
     * Tools to be used for the explore tool provider.
     */
    tools?: {
      title?: string;
      description?: string;
      url?: string;
      image?: string;
      tags?: string[];
      lifecycle?: string;
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  fossa?: {
    /**
     * The organization id in fossa.
     */
    organizationId?: string;
    /**
     * The base url to use for external links (from Backstage to Fossa).
     */
    externalLinkBaseUrl?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configurations for the GoCD plugin
   */
  gocd?: {
    /**
     * The base url of the GoCD installation.
     */
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  ilert?: {
    /**
     * Domain used by users to access iLert web UI.
     * Example: https://my-app.ilert.com/
     */
    baseUrl?: string;
    /**
     * Path to use for requests via the proxy, defaults to /ilert/api
     */
    proxyPath?: string;
    [k: string]: unknown | undefined;
  };
  jenkins?: {
    /**
     * Default instance baseUrl, can be specified on a named instance called "default"
     */
    baseUrl?: string;
    /**
     * Default instance username, can be specified on a named instance called "default"
     */
    username?: string;
    /**
     * Default Instance apiKey, can be specified on a named instance called "default"
     */
    apiKey?: string;
    instances?: {
      /**
       * Name of the instance, this will be used in an annotation on catalog entities to refer to jobs on this instance.
       *
       * Use a name of "default" to specify the jenkins instance details if the annotation doesn't explicitly name an
       * instance.
       */
      name?: string;
      baseUrl?: string;
      username?: string;
      apiKey?: string;
      extraRequestHeaders?: {
        Authorization?: string;
        authorization?: string;
        [k: string]: string | undefined;
      };
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  kafka?: {
    clusters?: {
      /**
       * Cluster name
       */
      name?: string;
      /**
       * Cluster dashboard url
       */
      dashboardUrl?: string;
      /**
       * List of brokers in the Kafka cluster to connect to.
       */
      brokers?: string[];
      /**
       * Optional SSL connection parameters to connect to the cluster. Passed directly to Node tls.connect.
       * See https://nodejs.org/dist/latest-v8.x/docs/api/tls.html#tls_tls_createsecurecontext_options
       */
      ssl?:
        | {
            ca?: string[];
            key?: string;
            cert?: string;
            rejectUnauthorized?: boolean;
            [k: string]: unknown | undefined;
          }
        | boolean;
      /**
       * Optional SASL connection parameters.
       */
      sasl?: {
        mechanism?: 'plain' | 'scram-sha-256' | 'scram-sha-512';
        username?: string;
        password?: string;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }[];
    /**
     * Client ID used to Backstage uses to identify when connecting to the Kafka cluster.
     */
    clientId?: string;
    [k: string]: unknown | undefined;
  };
  kubernetes?: {
    objectTypes?: (
      | 'configmaps'
      | 'cronjobs'
      | 'customresources'
      | 'daemonsets'
      | 'deployments'
      | 'horizontalpodautoscalers'
      | 'ingresses'
      | 'jobs'
      | 'limitranges'
      | 'pods'
      | 'replicasets'
      | 'services'
      | 'statefulsets'
    )[];
    serviceLocatorMethod?: {
      type?: 'multiTenant' | 'singleTenant' | 'catalogRelation';
      [k: string]: unknown | undefined;
    };
    clusterLocatorMethods?: (
      | {
          type?: 'config';
          clusters?: {
            url?: string;
            name?: string;
            serviceAccountToken?: string;
            authProvider?: 'aws' | 'azure' | 'google' | 'googleServiceAccount' | 'oidc' | 'serviceAccount';
            oidcTokenProvider?: string;
            skipTLSVerify?: boolean;
            skipMetricsLookup?: boolean;
            caData?: string;
            caFile?: string;
            [k: string]: unknown | undefined;
          }[];
          [k: string]: unknown | undefined;
        }
      | {
          type?: 'catalog';
          [k: string]: unknown | undefined;
        }
      | {
          type?: 'localKubectlProxy';
          [k: string]: unknown | undefined;
        }
      | {
          type?: 'gke';
          projectId?: string;
          region?: string;
          skipTLSVerify?: boolean;
          skipMetricsLookup?: boolean;
          [k: string]: unknown | undefined;
        }
    )[];
    customResources?: {
      group?: string;
      apiVersion?: string;
      plural?: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * (Optional) API Version Overrides
     * If set, the specified api version will be used to make requests for the corresponding object.
     * If running a legacy Kubernetes version, you may use this to override the default api versions
     * that are not supported in your cluster.
     */
    apiVersionOverrides?: {
      pods?: string;
      services?: string;
      configmaps?: string;
      deployments?: string;
      limitranges?: string;
      replicasets?: string;
      horizontalpodautoscalers?: string;
      jobs?: string;
      cronjobs?: string;
      ingresses?: string;
      customresources?: string;
      statefulsets?: string;
      daemonsets?: string;
      [k: string]: string | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the linguist plugin
   */
  linguist?: {
    schedule?: unknown;
    /**
     * @default 20
     */
    batchSize?: number;
    /**
     * @default false
     */
    useSourceLocation?: boolean;
    /**
     * Refresh generated language breakdown
     */
    age?: unknown;
    /**
     * @default ["API","Component","Template"]
     */
    kind?: string[];
    /**
     * [linguist-js](https://www.npmjs.com/package/linguist-js) options
     */
    linguistJsOptions?: unknown;
    /**
     * Options for the tags processor
     */
    tagsProcessor?: {
      /**
       * Determines how many bytes of a language should be in a repo
       * for it to be added as an entity tag. Defaults to 0.
       */
      bytesThreshold?: number;
      /**
       * The types of linguist languages that should be processed. Can be
       * any of "programming", "data", "markup", "prose". Defaults to ["programming"].
       */
      languageTypes?: string[];
      /**
       * A custom mapping of linguist languages to how they should be rendered as entity tags.
       * If a language is mapped to '' it will not be included as a tag.
       */
      languageMap?: {
        [k: string]: string | undefined;
      };
      /**
       * How long to cache entity languages for in memory. Used to avoid constant db hits during
       * processing. Defaults to 30 minutes.
       */
      cacheTTL?: unknown;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configurations for the OpenCost plugin
   */
  opencost?: {
    /**
     * The base URL for the OpenCost API
     */
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the periskop plugin
   */
  periskop?: {
    /**
     * Integration configuration for the periskop servers
     */
    instances?: {
      /**
       * The name of the given Periskop instance
       */
      name?: string;
      /**
       * The hostname of the given Periskop instance
       */
      url?: string;
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration for the PagerDuty plugin
   */
  pagerDuty?: {
    /**
     * Optional Events Base URL to override the default.
     */
    eventsBaseUrl?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for Backstage permissions and authorization
   */
  permission?: {
    /**
     * Whether authorization is enabled in Backstage. Defaults to false, which means authorization
     * requests will be automatically allowed without invoking the authorization policy.
     */
    enabled?: boolean;
    [k: string]: unknown | undefined;
  };
  playlist?: {
    /**
     * (Optional) The title that will shown in the UI; Defaults to`Playlist` if undefined.
     */
    title?: string;
    [k: string]: unknown | undefined;
  };
  proxy?: {
    /**
     * Rather than failing to start up, the proxy backend will instead just warn on invalid endpoints.
     */
    skipInvalidProxies?: boolean;
    /**
     * Revive request bodies that have already been consumed by earlier middleware.
     */
    reviveConsumedRequestBodies?: boolean;
    /**
     * A list of forwarding-proxies. Each key is a route to match,
     * below the prefix that the proxy plugin is mounted on. It must
     * start with a '/'.
     */
    endpoints?: {
      [k: string]:
        | {
            /**
             * Target of the proxy. Url string to be parsed with the url module.
             */
            target?: string;
            /**
             * Object with extra headers to be added to target requests.
             */
            headers?: {
              Authorization?: string;
              authorization?: string;
              'X-Api-Key'?: string;
              'x-api-key'?: string;
              [k: string]: string | undefined;
            };
            /**
             * Changes the origin of the host header to the target URL. Default: true.
             */
            changeOrigin?: boolean;
            /**
             * Rewrite target's url path. Object-keys will be used as RegExp to match paths.
             * If pathRewrite is not specified, it is set to a single rewrite that removes the entire prefix and route.
             */
            pathRewrite?: {
              [k: string]: string | undefined;
            };
            /**
             * Limit the forwarded HTTP methods, for example allowedMethods: ['GET'] to enforce read-only access.
             */
            allowedMethods?: string[];
            /**
             * Limit the forwarded HTTP methods. By default, only the headers that are considered safe for CORS
             * and headers that are set by the proxy will be forwarded.
             */
            allowedHeaders?: string[];
            [k: string]: unknown | undefined;
          }
        | string
        | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the rollbar plugin
   */
  rollbar?: {
    /**
     * The Rollbar organization name. This can be omitted by using the `rollbar.com/project-slug` annotation.
     */
    organization?: string;
    /**
     * The authentication token for accessing the Rollbar API
     */
    accountToken?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the scaffolder plugin
   */
  scaffolder?: {
    /**
     * The commit author info used when new components are created.
     */
    defaultAuthor?: {
      name?: string;
      email?: string;
      [k: string]: unknown | undefined;
    };
    /**
     * The commit message used when new components are created.
     */
    defaultCommitMessage?: string;
    /**
     * Sets the number of concurrent tasks that can be run at any given time on the TaskWorker.
     *
     * Defaults to 10.
     *
     * Set to 0 to disable task workers altogether.
     */
    concurrentTasksLimit?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the Confluence to Markdown action
   */
  confluence?: {
    /**
     * The base URL for accessing the Confluence API
     */
    baseUrl?: string;
    auth?: {
      /**
       * Authentication method - basic, bearer, username/password
       */
      type?: 'basic' | 'bearer' | 'userpass';
      /**
       * Token used for the basic and bearer auth methods
       */
      token?: string;
      /**
       * Email used with the token for the basic auth method
       */
      email?: string;
      /**
       * Username used with the Username/Password auth method
       */
      username?: string;
      /**
       * Password used with the Username/Password auth method
       */
      password?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the search plugin
   */
  search?: {
    /**
     * Sets the maximum max page limit size. Defaults to 100.
     */
    maxPageLimit?: number;
    /**
     * Options related to the search integration with the Backstage permissions system
     */
    permissions?: {
      /**
       * Limits the amount of time the search backend will spend retrieving and
       * authorizing results from the search engine when permissions are
       * enabled. When the latency of the query endpoint reaches this threshold,
       * the results obtained up until that point will be returned, even if the
       * page is incomplete.
       *
       * This limit is only expected to be hit for broad queries from users with
       * extremely restrictive visibility, or for very high page offsets.
       *
       * @default 1000
       */
      queryLatencyBudgetMs?: number;
      [k: string]: unknown | undefined;
    };
    /**
     * An object representing the default search query configuration.
     * By configuring and modifying the values of this object,
     * you can customize the default values of the search queries
     * and define how it behaves by default.
     */
    query?: {
      /**
       * A number indicating the maximum number of results to be returned
       * per page during pagination.
       */
      pageLimit?: 10 | 100 | 25 | 50;
      [k: string]: unknown | undefined;
    };
    collators?: {
      /**
       * Configuration options for `@backstage/plugin-search-backend-module-catalog`
       */
      catalog?: {
        /**
         * A templating string with placeholders, to form the final location of
         * the entity.
         *
         * Defaults to '/catalog/:namespace/:kind/:name'
         */
        locationTemplate?: string;
        /**
         * A filter expression passed to the catalog client, to select what
         * entities to collate.
         *
         * Defaults to no filter, ie indexing all entities.
         */
        filter?: {
          [k: string]: unknown | undefined;
        };
        /**
         * The number of entities to process at a time. Keep this at a
         * reasonable number to avoid overloading either the catalog or the
         * search backend.
         *
         * Defaults to 500
         */
        batchSize?: number;
        /**
         * The schedule for how often to run the collation job.
         */
        schedule?: unknown;
        [k: string]: unknown | undefined;
      };
      /**
       * Configuration options for `@backstage/plugin-search-backend-module-explore`
       */
      explore?: {
        /**
         * The schedule for how often to run the collation job.
         */
        schedule?: unknown;
        [k: string]: unknown | undefined;
      };
      /**
       * Configuration options for `@backstage/plugin-search-backend-module-techdocs`
       */
      techdocs?: {
        /**
         * The schedule for how often to run the collation job.
         */
        schedule?: unknown;
        /**
         * A templating string with placeholders, to form the final location of
         * the entity.
         *
         * Defaults to `'/docs/:namespace/:kind/:name/:path'`.
         */
        locationTemplate?: string;
        /**
         * An abstract value that controls the concurrency level of the
         * collation process. Increasing this value will both increase the
         * number of entities fetched at a time from the catalog, as well as how
         * many things are being processed concurrently.
         *
         * Defaults to `10`.
         */
        parallelismLimit?: number;
        /**
         * Defaults to `false`.
         */
        legacyPathCasing?: boolean;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Options for ElasticSearch
     */
    elasticsearch?: {
      /**
       * Batch size for elastic search indexing tasks. Defaults to 1000.
       */
      batchSize?: number;
      /**
       * Options for configuring highlight settings
       * See https://www.elastic.co/guide/en/elasticsearch/reference/7.17/highlighting.html
       */
      highlightOptions?: {
        /**
         * The size of the highlighted fragment in characters. Defaults to 1000.
         */
        fragmentSize?: number;
        /**
         * Number of result fragments to extract. Fragments will be concatenated with `fragmentDelimiter`. Defaults to 1.
         */
        numFragments?: number;
        /**
         * Delimiter string used to concatenate fragments. Defaults to " ... ".
         */
        fragmentDelimiter?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Elasticsearch specific index template bodies
       */
      indexTemplates?: {
        name?: string;
        body?: {
          /**
           * Array of wildcard (*) expressions used to match the names of data streams and indices during creation.
           */
          index_patterns?: string[];
          /**
           * An ordered list of component template names.
           * Component templates are merged in the order specified,
           * meaning that the last component template specified has the highest precedence.
           */
          composed_of?: string[];
          /**
           * See available properties of template
           * https://www.elastic.co/guide/en/elasticsearch/reference/7.15/indices-put-template.html#put-index-template-api-request-body
           */
          template?: {
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      }[];
      /**
       * Miscellaneous options for the client
       */
      clientOptions?:
        | {
            ssl?: {
              /**
               * If true the server will reject any connection which is not
               * authorized with the list of supplied CAs.
               *
               * @default true
               */
              rejectUnauthorized?: boolean;
              [k: string]: unknown | undefined;
            };
            provider?: 'elastic';
            /**
             * Elastic.co CloudID
             * See: https://www.elastic.co/guide/en/elasticsearch/client/javascript-api/current/client-connecting.html#authentication
             */
            cloudId?: string;
            auth?: {
              username?: string;
              password?: string;
              [k: string]: unknown | undefined;
            };
            [k: string]: unknown | undefined;
          }
        | {
            ssl?: {
              /**
               * If true the server will reject any connection which is not
               * authorized with the list of supplied CAs.
               *
               * @default true
               */
              rejectUnauthorized?: boolean;
              [k: string]: unknown | undefined;
            };
            provider?: 'aws';
            /**
             * Node configuration.
             * URL AWS ES endpoint to connect to.
             * Eg. https://my-es-cluster.eu-west-1.es.amazonaws.com
             */
            node?: string;
            [k: string]: unknown | undefined;
          }
        | {
            ssl?: {
              /**
               * If true the server will reject any connection which is not
               * authorized with the list of supplied CAs.
               *
               * @default true
               */
              rejectUnauthorized?: boolean;
              [k: string]: unknown | undefined;
            };
            /**
             * Node configuration.
             * URL/URLS to ElasticSearch node to connect to.
             * Either direct URL like 'https://localhost:9200' or with credentials like 'https://username:password@localhost:9200'
             */
            node?: string[] | string;
            /**
             * Authentication credentials for ElasticSearch
             * If both ApiKey/Bearer token and username+password is provided, tokens take precedence
             */
            auth?:
              | {
                  username?: string;
                  password?: string;
                  [k: string]: unknown | undefined;
                }
              | {
                  /**
                   * Base64 Encoded API key to be used to connect to the cluster.
                   * See: https://www.elastic.co/guide/en/elasticsearch/reference/current/security-api-create-api-key.html
                   */
                  apiKey?: string;
                  [k: string]: unknown | undefined;
                };
            [k: string]: unknown | undefined;
          }
        | {
            ssl?: {
              /**
               * If true the server will reject any connection which is not
               * authorized with the list of supplied CAs.
               *
               * @default true
               */
              rejectUnauthorized?: boolean;
              [k: string]: unknown | undefined;
            };
            provider?: 'opensearch';
            /**
             * Node configuration.
             * URL/URLS to OpenSearch node to connect to.
             * Either direct URL like 'https://localhost:9200' or with credentials like 'https://username:password@localhost:9200'
             */
            node?: string[] | string;
            /**
             * Authentication credentials for OpenSearch
             * If both ApiKey/Bearer token and username+password is provided, tokens take precedence
             */
            auth?:
              | {
                  username?: string;
                  password?: string;
                  [k: string]: unknown | undefined;
                }
              | {
                  apiKey?: string;
                  [k: string]: unknown | undefined;
                };
            [k: string]: unknown | undefined;
          };
      [k: string]: unknown | undefined;
    };
    /**
     * Options for PG
     */
    pg?: {
      /**
       * Options for configuring highlight settings
       * See https://www.postgresql.org/docs/current/textsearch-controls.html#TEXTSEARCH-HEADLINE
       */
      highlightOptions?: {
        /**
         * Used to enable to disable the highlight feature. The default value is true
         */
        useHighlight?: boolean;
        /**
         * Used to set the longest headlines to output. The default value is 35.
         */
        maxWords?: number;
        /**
         * Used to set the shortest headlines to output. The default value is 15.
         */
        minWords?: number;
        /**
         * Words of this length or less will be dropped at the start and end of a headline, unless they are query terms.
         * The default value of three (3) eliminates common English articles.
         */
        shortWord?: number;
        /**
         * If true the whole document will be used as the headline, ignoring the preceding three parameters. The default is false.
         */
        highlightAll?: boolean;
        /**
         * Maximum number of text fragments to display. The default value of zero selects a non-fragment-based headline generation method.
         * A value greater than zero selects fragment-based headline generation (see the linked documentation above for more details).
         */
        maxFragments?: number;
        /**
         * Delimiter string used to concatenate fragments. Defaults to " ... ".
         */
        fragmentDelimiter?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Batch size to use when indexing
       */
      indexerBatchSize?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the sentry plugin
   */
  sentry?: {
    /**
     * The 'organization' attribute
     */
    organization?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Optional configurations for the SonarQube plugin
   */
  sonarqube?: {
    /**
     * The base url of the sonarqube installation. Defaults to https://sonarcloud.io.
     */
    baseUrl?: string;
    /**
     * The external url of the sonarqube installation.
     * Use this if you want to use a different url for the frontend than the backend.
     */
    externalBaseUrl?: string;
    /**
     * The api key to access the sonarqube instance under baseUrl.
     */
    apiKey?: string;
    /**
     * The optional sonarqube instances.
     */
    instances?: {
      /**
       * The name of the sonarqube instance.
       */
      name?: string;
      /**
       * The base url of the sonarqube instance.
       */
      baseUrl?: string;
      /**
       * The external url of the sonarqube instance.
       * Use this if you want to use a different url for the frontend than the backend.
       */
      externalBaseUrl?: string;
      /**
       * The api key to access the sonarqube instance.
       */
      apiKey?: string;
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  /**
   * Splunk On Call Plugin specific configs
   */
  splunkOnCall?: {
    eventsRestEndpoint?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the stack overflow plugin
   */
  stackoverflow?: {
    /**
     * The base url of the Stack Overflow API used for the plugin
     */
    baseUrl?: string;
    /**
     * The API key to authenticate to Stack Overflow API
     */
    apiKey?: string;
    /**
     * The name of the team for a Stack Overflow for Teams account
     */
    teamName?: string;
    /**
     * The API Access Token to authenticate to Stack Overflow API
     */
    apiAccessToken?: string;
    [k: string]: unknown | undefined;
  };
  stackstorm?: {
    /**
     * StackStorm Web UI url
     * Used in links to StackStorm web UI
     */
    webUrl?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the techdocs plugin
   */
  techdocs?: {
    /**
     * Documentation building process depends on the builder attr
     */
    builder?: 'external' | 'local';
    /**
     * Allows fallback to case-sensitive triplets in case of migration issues.
     */
    legacyUseCaseSensitiveTripletPaths?: boolean;
    sanitizer?: {
      /**
       * Allows iframe tag only for listed hosts
       * Example:
       *  allowedIframeHosts: ["example.com"]
       *  this will allow all iframes with the host `example.com` in the src attribute
       */
      allowedIframeHosts?: string[];
      [k: string]: unknown | undefined;
    };
    /**
     * Techdocs generator information
     */
    generator?: {
      /**
       * Where to run the techdocs (mkdocs) generator
       */
      runIn?: 'docker' | 'local';
      /**
       * Override the default techdocs docker image
       */
      dockerImage?: string;
      /**
       * Pull the latest docker image
       */
      pullImage?: boolean;
      /**
       * Override behavior specific to mkdocs.
       */
      mkdocs?: {
        /**
         * (Optional and not recommended) Configures the techdocs generator to
         * attempt to ensure an index.md exists falling back to using <docs-dir>/README.md
         * or README.md in case a default <docs-dir>/index.md is not provided.
         * Note that https://www.mkdocs.org/user-guide/configuration/#edit_uri behavior
         * will be broken in these scenarios.
         */
        legacyCopyReadmeMdToIndexMd?: boolean;
        /**
         * List of mkdocs plugins which should be added as default to all mkdocs.yml files.
         */
        defaultPlugins?: string[];
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    /**
     * Techdocs publisher information
     */
    publisher?:
      | {
          type?: 'awsS3' | 'azureBlobStorage' | 'googleGcs' | 'local' | 'openStackSwift';
          local?: {
            /**
             * Directory to store generated static files.
             */
            publishDirectory?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }
      | {
          type?: 'awsS3';
          /**
           * Required when 'type' is set to awsS3
           */
          awsS3?: {
            /**
             * (Optional) The AWS account ID where the storage bucket is located.
             * Credentials for the account ID will be sourced from the 'aws' app config section.
             * See the
             * [integration-aws-node package](https://github.com/backstage/backstage/blob/master/packages/integration-aws-node/README.md)
             * for details on how to configure the credentials in the app config.
             * If account ID is not set and no credentials are set, environment variables or aws config file will be used to authenticate.
             */
            accountId?: string;
            /**
             * (Optional) Credentials used to access a storage bucket.
             * This section is now deprecated. Configuring the account ID is now preferred, with credentials in the 'aws'
             * app config section.
             * If not set and no account ID is set, environment variables or aws config file will be used to authenticate.
             */
            credentials?: {
              /**
               * User access key id
               */
              accessKeyId?: string;
              /**
               * User secret access key
               */
              secretAccessKey?: string;
              /**
               * ARN of role to be assumed
               */
              roleArn?: string;
              [k: string]: unknown | undefined;
            };
            /**
             * (Required) Cloud Storage Bucket Name
             */
            bucketName?: string;
            /**
             * (Optional) AWS Region.
             * If not set, AWS_REGION environment variable or aws config file will be used.
             */
            region?: string;
            /**
             * (Optional) AWS Endpoint.
             * The endpoint URI to send requests to. The default endpoint is built from the configured region.
             */
            endpoint?: string;
            /**
             * (Optional) Whether to use path style URLs when communicating with S3.
             * Defaults to false.
             * This allows providers like LocalStack, Minio and Wasabi (and possibly others) to be used to host tech docs.
             */
            s3ForcePathStyle?: boolean;
            /**
             * (Optional) AWS Server Side Encryption
             * Defaults to undefined.
             * If not set, encrypted buckets will fail to publish.
             * https://docs.aws.amazon.com/AmazonS3/latest/userguide/specifying-s3-encryption.html
             */
            sse?: 'AES256' | 'aws:kms';
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }
      | {
          type?: 'openStackSwift';
          /**
           * Required when 'type' is set to openStackSwift
           */
          openStackSwift?: {
            /**
             * (Required) Credentials used to access a storage bucket.
             */
            credentials?: {
              /**
               * (Required) Application Credential ID
               */
              id?: string;
              /**
               * (Required) Application Credential Secret
               */
              secret?: string;
              [k: string]: unknown | undefined;
            };
            /**
             * (Required) Cloud Storage Container Name
             */
            containerName?: string;
            /**
             * (Required) Auth url sometimes OpenStack uses different port check your OpenStack apis.
             */
            authUrl?: string;
            /**
             * (Required) Swift URL
             */
            swiftUrl?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }
      | {
          type?: 'azureBlobStorage';
          /**
           * Required when 'type' is set to azureBlobStorage
           */
          azureBlobStorage?: {
            /**
             * (Optional) Connection string of the storage container.
             */
            connectionString?: string;
            /**
             * (Optional) Credentials used to access a storage container.
             */
            credentials?: {
              /**
               * Account access name
               */
              accountName?: string;
              /**
               * (Optional) Account secret primary key
               * If not set, environment variables will be used to authenticate.
               */
              accountKey?: string;
              [k: string]: unknown | undefined;
            };
            /**
             * (Required) Cloud Storage Container Name
             */
            containerName?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }
      | {
          type?: 'googleGcs';
          /**
           * Required when 'type' is set to googleGcs
           */
          googleGcs?: {
            /**
             * (Required) Cloud Storage Bucket Name
             */
            bucketName?: string;
            /**
             * (Optional) API key used to write to a storage bucket.
             * If not set, environment variables will be used to authenticate.
             */
            credentials?: string;
            /**
             * (Optional) GCP project ID that contains the bucket. Should be
             * set if credentials is not set, or if the service account in
             * the credentials belongs to a different project to the bucket.
             */
            projectId?: string;
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
    cache?: {
      /**
       * The cache time-to-live for TechDocs sites (in milliseconds). Set this
       * to a non-zero value to cache TechDocs sites and assets as they are
       * read from storage.
       *
       * Note: you must also configure `backend.cache` appropriately as well,
       * and to pass a PluginCacheManager instance to TechDocs Backend's
       * createRouter method in your backend.
       */
      ttl?: number;
      /**
       * The time (in milliseconds) that the TechDocs backend will wait for
       * a cache service to respond before continuing on as though the cached
       * object was not found (e.g. when the cache sercice is unavailable).
       *
       * Defaults to 1000 milliseconds.
       */
      readTimeout?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  vault?: {
    /**
     * The baseUrl for your Vault instance.
     */
    baseUrl?: string;
    /**
     * The publicUrl for your Vault instance (Optional).
     */
    publicUrl?: string;
    /**
     * The token used by Backstage to access Vault.
     */
    token?: string;
    /**
     * The secret engine name where in vault. Defaults to `secrets`.
     */
    secretEngine?: string;
    /**
     * The version of the K/V API. Defaults to `2`.
     */
    kvVersion?: 1 | 2;
    [k: string]: unknown | undefined;
  };
  /**
   * Extra configuration for score card plugin
   */
  scorecards?: {
    /**
     * The public absolute root URL with json file defining the score card entries.
     */
    jsonDataUrl?: string;
    /**
     * The template for the link to the wiki, e.g. "https://TBD/XXX/_wiki/wikis/XXX.wiki/{id}"
     */
    wikiLinkTemplate?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Configuration options for the travisci plugin
   */
  travisci?: {
    /**
     * The 'baseUrl' attribute. It should point to the address of the travis portal.
     * If not provided, frontend plugin will use 'https://travis-ci.com/'
     */
    baseUrl?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
