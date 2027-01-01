/* eslint-disable */

/**
 * Configuration file of Krill, the RPKI Certificate Authority and publication server by NLnet Labs (`krill.conf`). The Trust Anchor signer configuration (`krillta.conf`) uses a subset of these settings.
 */
export type KrillConfiguration = (
  | {
      admin_token?: never;
    }
  | {
      auth_token?: never;
    }
) &
  (
    | {
        ca_refresh_seconds?: never;
      }
    | {
        ca_refresh?: never;
      }
  ) &
  (
    | {
        ta_timing?: never;
      }
    | {
        timing_config?: never;
      }
  ) & {
    /**
     * The IP address or addresses that Krill binds to.
     *
     * @default "127.0.0.1"
     */
    ip?: string | [string, ...string[]];
    /**
     * The TCP port that Krill binds to, on all IP addresses.
     *
     * @default 3000
     */
    port?: number;
    /**
     * How Krill sets up HTTPS. `generate` creates a self-signed certificate. `existing` uses `cert.pem` and `key.pem` in `tls_keys_dir`. `disable` uses plain HTTP, for use behind a TLS-terminating proxy.
     *
     * @default "generate"
     */
    https_mode?: 'existing' | 'generate' | 'disable';
    /**
     * Whether Krill listens on a Unix socket.
     *
     * @default true
     */
    unix_socket_enabled?: boolean;
    /**
     * Path of the Unix socket.
     *
     * @default "/run/krill/krill.sock"
     */
    unix_socket?: string;
    /**
     * Map of Unix user names to Krill role names, for clients that connect through the Unix socket.
     *
     * @default {"root":"admin"}
     */
    unix_users?: {
      [k: string]: string | undefined;
    };
    storage_uri?: StorageUri;
    /**
     * Alias of `storage_uri`.
     */
    data_dir?: StorageUri;
    /**
     * Whether to keep the command history of CAs in memory. This uses more memory but makes history queries faster. The default is `true` for `krill.conf` and `false` for `krillta.conf`.
     *
     * @default true
     */
    use_history_cache?: boolean;
    /**
     * Directory for the HTTPS key and certificate (`key.pem` and `cert.pem`). Defaults to `ssl` in the data directory.
     */
    tls_keys_dir?: string;
    /**
     * Directory for the repository files of the embedded publication server. Defaults to `repo` in the data directory.
     */
    repo_dir?: string;
    /**
     * Whether Trust Anchor support is enabled. Only for test environments or for operators of an RPKI Trust Anchor.
     *
     * @default false
     */
    ta_support_enabled?: boolean;
    /**
     * Whether the Trust Anchor signer is embedded in Krill. Only for test environments.
     *
     * @default false
     */
    ta_signer_enabled?: boolean;
    /**
     * Path of the PID file. Defaults to `krill.pid` in the data directory.
     */
    pid_file?: string;
    /**
     * The public base URI of Krill, used by the UI, the API, and RFC 8181 and RFC 6492 clients. Must use HTTPS and end with a slash.
     *
     * @default "https://localhost:3000/"
     */
    service_uri?: string;
    /**
     * @default "info"
     */
    log_level?: LogLevel;
    /**
     * @default "file"
     */
    log_type?: LogType;
    /**
     * @default "./krill.log"
     */
    log_file?: LogFile;
    /**
     * The syslog facility. Used when `log_type` is `syslog`.
     *
     * @default "daemon"
     */
    syslog_facility?: string;
    /**
     * Number of worker threads. Defaults to the number of CPUs.
     */
    num_threads?: number;
    /**
     * The token for the admin API and the UI. If not set, Krill uses the `KRILL_ADMIN_TOKEN` environment variable.
     */
    admin_token?: string;
    /**
     * Alias of `admin_token`.
     */
    auth_token?: string;
    /**
     * The provider for authentication, identity and authorization. `config-file` and `openid-connect` need Krill to be built with the `multi-user` feature. `admin-token` is always available as a fallback, for example for `krillc`.
     *
     * @default "admin-token"
     */
    auth_type?: 'admin-token' | 'config-file' | 'openid-connect';
    /**
     * Users for `auth_type = "config-file"`, keyed by the user ID (for example an email address) that is entered at login.
     */
    auth_users?: {
      /**
       * A user of the config file auth provider.
       */
      [k: string]:
        | ((
            | {
                role: unknown;
                [k: string]: unknown | undefined;
              }
            | {
                attributes: {
                  role: unknown;
                  [k: string]: unknown | undefined;
                };
                [k: string]: unknown | undefined;
              }
          ) & {
            /**
             * The password hash. Generate it with `krillc config user`.
             */
            password_hash: string;
            /**
             * The password salt. Generate it with `krillc config user`.
             */
            salt: string;
            /**
             * The name of the role of the user, from `auth_roles`.
             */
            role?: string;
            /**
             * Deprecated: user attributes. Use `role` instead.
             * @deprecated
             */
            attributes?: {
              /**
               * The name of the role of the user, from `auth_roles`.
               */
              role?: string;
              [k: string]: string | undefined;
            };
            [k: string]: unknown | undefined;
          })
        | undefined;
    };
    /**
     * Settings for `auth_type = "openid-connect"`, which delegates user authentication to an OpenID Connect provider.
     */
    auth_openidconnect?: {
      /**
       * The URL of the OpenID Connect provider discovery endpoint. `/.well-known/openid_configuration` is appended if not present.
       */
      issuer_url: string;
      /**
       * The client ID from the OpenID Connect provider.
       */
      client_id: string;
      /**
       * The client secret from the OpenID Connect provider.
       */
      client_secret: string;
      /**
       * If true, do not verify the signature of the token ID endpoint response. Strongly discouraged.
       *
       * @default false
       */
      insecure?: boolean;
      /**
       * Additional OAuth 2.0 scopes to request at login, for example `profile` or `offline_access`.
       */
      extra_login_scopes?: string[];
      /**
       * Additional HTTP query parameters for the authorization request.
       */
      extra_login_params?: {
        [k: string]: string | undefined;
      };
      /**
       * Whether to send `prompt=login` to the provider.
       *
       * @default true
       */
      prompt_for_login?: boolean;
      /**
       * A URL to redirect the user to in order to log out, for providers that do not announce a supported logout mechanism.
       */
      logout_url?: string;
      /**
       * Rules to get the user ID from the claims of the provider response.
       *
       * @default [{"claim":"email"}]
       */
      id_claims?: ClaimRule[];
      /**
       * Rules to get the user role from the claims of the provider response.
       *
       * @default [{"claim":"role"}]
       */
      role_claims?: ClaimRule[];
      [k: string]: unknown | undefined;
    };
    /**
     * Roles, keyed by role name. A role grants permissions, optionally only for some CAs. If not set, the roles `admin`, `readwrite` and `readonly` are defined.
     */
    auth_roles?: {
      /**
       * A role.
       */
      [k: string]:
        | {
            /**
             * The permissions granted by the role. `any`, `read` and `update` include the respective permissions for all components.
             */
            permissions: (
              | 'login'
              | 'pub-admin'
              | 'pub-list'
              | 'pub-read'
              | 'pub-create'
              | 'pub-delete'
              | 'ca-list'
              | 'ca-read'
              | 'ca-create'
              | 'ca-update'
              | 'ca-admin'
              | 'ca-delete'
              | 'routes-read'
              | 'routes-update'
              | 'routes-analysis'
              | 'aspas-read'
              | 'aspas-update'
              | 'bgpsec-read'
              | 'bgpsec-update'
              | 'rta-list'
              | 'rta-read'
              | 'rta-update'
              | 'any'
              | 'read'
              | 'update'
            )[];
            /**
             * The handles of the CAs that the role grants access to. If not set, access is granted to all CAs.
             */
            cas?: string[];
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    /**
     * The name of the signer for new keys. Required if more than one signer is defined.
     */
    default_signer?: SignerName;
    /**
     * The name of the signer for one-off keys. Defaults to an OpenSSL signer.
     */
    one_off_signer?: SignerName;
    /**
     * @default 30
     */
    signer_probe_retry_seconds?: SignerProbeRetrySeconds;
    signers?: Signers;
    /**
     * Interval in seconds at which CAs ask their parents for updates. Values below 3600 or above 3 days are clamped.
     *
     * @default 86400
     */
    ca_refresh_seconds?: number;
    /**
     * Alias of `ca_refresh_seconds`.
     */
    ca_refresh?: number;
    /**
     * Maximum random jitter in seconds that is added to `ca_refresh_seconds`, to spread the load.
     *
     * @default 43200
     */
    ca_refresh_jitter_seconds?: number;
    /**
     * Number of parent requests that are done in parallel.
     *
     * @default 25
     */
    ca_refresh_parents_batch_size?: number;
    /**
     * Number of hours after which an inactive child CA is suspended. If not set, children are not suspended.
     */
    suspend_child_after_inactive_hours?: number;
    /**
     * Maximum size in bytes of API POST requests.
     *
     * @default 262144
     */
    post_limit_api?: number;
    /**
     * Maximum size in bytes of RFC 8181 publication protocol POST requests.
     *
     * @default 33554432
     */
    post_limit_rfc8181?: number;
    /**
     * Directory to log RFC 8181 publication protocol messages to.
     */
    rfc8181_log_dir?: string;
    /**
     * Maximum size in bytes of RFC 6492 provisioning protocol POST requests.
     *
     * @default 1048576
     */
    post_limit_rfc6492?: number;
    /**
     * Timeout in seconds for RFC 8181 and RFC 6492 requests to remote servers.
     *
     * @default 240
     */
    post_protocol_msg_timeout_seconds?: number;
    /**
     * Directory to log RFC 6492 provisioning protocol messages to.
     */
    rfc6492_log_dir?: string;
    /**
     * Whether to download RIPE RIS whois data for the BGP analysis of ROAs.
     *
     * @default true
     */
    bgp_riswhois_enabled?: boolean;
    /**
     * URI of the RIPE RIS whois IPv4 dump.
     *
     * @default "https://www.ris.ripe.net/dumps/riswhoisdump.IPv4.gz"
     */
    bgp_riswhois_v4_uri?: string;
    /**
     * URI of the RIPE RIS whois IPv6 dump.
     *
     * @default "https://www.ris.ripe.net/dumps/riswhoisdump.IPv6.gz"
     */
    bgp_riswhois_v6_uri?: string;
    /**
     * Interval in minutes at which RIPE RIS whois data is downloaded.
     *
     * @default 60
     */
    bgp_riswhois_refresh_minutes?: number;
    /**
     * Number of ROA configurations in a CA at which Krill aggregates ROAs per ASN.
     *
     * @default 100
     */
    roa_aggregate_threshold?: number;
    /**
     * Number of ROA configurations in a CA below which Krill stops aggregating ROAs per ASN.
     *
     * @default 90
     */
    roa_deaggregate_threshold?: number;
    /**
     * Number of hours until the next update time of manifests and CRLs. Must be 2 or higher.
     *
     * @default 24
     */
    timing_publish_next_hours?: number;
    /**
     * Maximum random jitter in hours that is subtracted from `timing_publish_next_hours`. Must not exceed half of `timing_publish_next_hours`.
     *
     * @default 4
     */
    timing_publish_next_jitter_hours?: number;
    /**
     * Number of hours before the next update time at which manifests and CRLs are republished. Must be 1 or higher.
     *
     * @default 8
     */
    timing_publish_hours_before_next?: number;
    /**
     * Validity of certificates issued to child CAs in weeks.
     *
     * @default 52
     */
    timing_child_certificate_valid_weeks?: number;
    /**
     * Number of weeks before expiry at which certificates of child CAs are reissued.
     *
     * @default 4
     */
    timing_child_certificate_reissue_weeks_before?: number;
    /**
     * Validity of ROAs in weeks.
     *
     * @default 52
     */
    timing_roa_valid_weeks?: number;
    /**
     * Number of weeks before expiry at which ROAs are reissued.
     *
     * @default 4
     */
    timing_roa_reissue_weeks_before?: number;
    /**
     * Validity of ASPA objects in weeks.
     *
     * @default 52
     */
    timing_aspa_valid_weeks?: number;
    /**
     * Number of weeks before expiry at which ASPA objects are reissued.
     *
     * @default 4
     */
    timing_aspa_reissue_weeks_before?: number;
    /**
     * Validity of BGPsec router certificates in weeks.
     *
     * @default 52
     */
    timing_bgpsec_valid_weeks?: number;
    /**
     * Number of weeks before expiry at which BGPsec router certificates are reissued.
     *
     * @default 4
     */
    timing_bgpsec_reissue_weeks_before?: number;
    /**
     * Minimum number of RRDP delta files to keep, regardless of their age.
     *
     * @default 5
     */
    rrdp_delta_files_min_nr?: number;
    /**
     * Minimum age in seconds of RRDP delta files before they can be removed.
     *
     * @default 1200
     */
    rrdp_delta_files_min_seconds?: number;
    /**
     * Maximum number of RRDP delta files to keep.
     *
     * @default 50
     */
    rrdp_delta_files_max_nr?: number;
    /**
     * Maximum age in seconds of RRDP delta files to keep.
     *
     * @default 7200
     */
    rrdp_delta_files_max_seconds?: number;
    /**
     * Minimum interval in seconds between RRDP deltas. Changes are batched within this interval.
     *
     * @default 0
     */
    rrdp_delta_interval_min_seconds?: number;
    /**
     * Whether to archive old RRDP files instead of removing them.
     *
     * @default false
     */
    rrdp_files_archive?: boolean;
    /**
     * Whether to hide per-CA details in the Prometheus metrics.
     *
     * @default false
     */
    metrics_hide_ca_details?: boolean;
    /**
     * Whether to hide per-child details in the Prometheus metrics.
     *
     * @default false
     */
    metrics_hide_child_details?: boolean;
    /**
     * Whether to hide per-publisher details in the Prometheus metrics.
     *
     * @default false
     */
    metrics_hide_publisher_details?: boolean;
    /**
     * Whether to hide ROA details in the Prometheus metrics.
     *
     * @default false
     */
    metrics_hide_roa_details?: boolean;
    /**
     * Testbed mode settings. If set, Krill runs as an RPKI test environment with an embedded Trust Anchor and publication server.
     */
    testbed?: {
      /**
       * The rsync URI of the Trust Anchor certificate.
       */
      ta_aia: string;
      /**
       * The HTTPS URI of the Trust Anchor certificate.
       */
      ta_uri: string;
      /**
       * The base HTTPS URI of the RRDP repository.
       */
      rrdp_base_uri: string;
      /**
       * The base rsync URI of the repository.
       */
      rsync_jail: string;
    };
    /**
     * Benchmark settings. If set, Krill creates CAs with ROAs at startup, for testing only.
     */
    benchmark?: {
      /**
       * Number of CAs to create.
       */
      cas: number;
      /**
       * Number of ROAs to create for each CA.
       */
      ca_roas: number;
    };
    ta_timing?: TaTiming;
    /**
     * Alias of `ta_timing`.
     */
    timing_config?: TaTiming;
  } & (
    | {
        storage_uri: unknown;
        data_dir?: never;
      }
    | {
        data_dir: unknown;
        storage_uri?: never;
      }
  );
/**
 * Storage location for Krill data. Use a URL such as `file:///var/lib/krill/data` (`local://` is also accepted) or a plain directory path. Krill uses a subdirectory for each type of data.
 */
export type StorageUri = string;
/**
 * The maximum log level, case-insensitive.
 */
export type LogLevel = 'off' | 'error' | 'warn' | 'info' | 'debug' | 'trace' | (string & {});
/**
 * Where to send log output.
 */
export type LogType = 'stderr' | 'file' | 'syslog';
/**
 * Path of the log file. Used when `log_type` is `file`.
 */
export type LogFile = string;
/**
 * A claim transformation rule. The first rule that succeeds is used.
 */
export type ClaimRule = (
  | {
      claim: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      subst: unknown;
      match?: never;
      [k: string]: unknown | undefined;
    }
) & {
  /**
   * The claim set to search. If not set, all token and userinfo claim responses are searched.
   */
  source?:
    'id-token-standard-claim' | 'id-token-additional-claim' | 'user-info-standard-claim' | 'user-info-additional-claim';
  /**
   * The name of the claim to look at. If not set, the value of `subst` is used as is.
   */
  claim?: string;
  /**
   * A regular expression that is applied to the value of the claim. If not set, any simple value matches and is used as is.
   */
  match?: string;
  /**
   * The transformation of a value matched by `match`. `$ref` or `${ref}` refers to a capture group by index or name. Use `$$` for a literal `$`.
   */
  subst?: string;
  [k: string]: unknown | undefined;
};
/**
 * The name of a signer defined in `signers`.
 */
export type SignerName = string;
/**
 * Number of seconds to wait between attempts to connect to a signer that is not available.
 */
export type SignerProbeRetrySeconds = number;
/**
 * A signer that creates and uses keys.
 */
export type Signer = (
  | {
      type: 'OpenSsl' | 'OpenSSL';
    }
  | {
      type: 'Pkcs11' | 'PKCS#11';
      slot: {} | null;
      /**
       * PKCS#11 signer: path to the PKCS#11 library file.
       */
      lib_path: string;
    }
  | {
      type: 'Kmip' | 'KMIP';
      /**
       * KMIP signer: domain name or IP address of the KMIP server.
       */
      host: string;
    }
) & {
  /**
   * A friendly name for the signer. Used to identify the signer in `default_signer` and `one_off_signer`.
   */
  name: string;
  /**
   * The type of signer. `PKCS#11` and `KMIP` need Krill to be built with the `hsm` feature.
   */
  type: 'OpenSsl' | 'OpenSSL' | 'Pkcs11' | 'PKCS#11' | 'Kmip' | 'KMIP';
  /**
   * OpenSSL signer: storage location for the keys. Defaults to the `keys` namespace in `storage_uri`.
   */
  keys_storage_uri?: string;
  /**
   * PKCS#11 signer: path to the PKCS#11 library file.
   */
  lib_path?: string;
  /**
   * PKCS#11 signer: the slot to use, as an integer slot ID or a string slot label.
   */
  slot?: number | string;
  /**
   * PKCS#11 signer: the user PIN to log in to the slot.
   */
  user_pin?: string;
  /**
   * PKCS#11 signer: whether to log in to the slot.
   *
   * @default true
   */
  login?: boolean;
  /**
   * PKCS#11 attributes to set on created public keys.
   */
  public_key_attributes?: {
    /**
     * CK_TRUE if the object can be modified.
     */
    cka_modifiable?: boolean;
    /**
     * Alias of `cka_modifiable`. CK_TRUE if the object can be modified.
     */
    CKA_MODIFIABLE?: boolean;
    /**
     * CK_TRUE if the object is a private object; CK_FALSE if it is a public object.
     */
    cka_private?: boolean;
    /**
     * Alias of `cka_private`. CK_TRUE if the object is a private object; CK_FALSE if it is a public object.
     */
    CKA_PRIVATE?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * PKCS#11 attributes to set on created private keys.
   */
  private_key_attributes?: {
    /**
     * CK_TRUE if the key is extractable and can be wrapped.
     */
    cka_extractable?: boolean;
    /**
     * Alias of `cka_extractable`. CK_TRUE if the key is extractable and can be wrapped.
     */
    CKA_EXTRACTABLE?: boolean;
    /**
     * CK_TRUE if the object can be modified.
     */
    cka_modifiable?: boolean;
    /**
     * Alias of `cka_modifiable`. CK_TRUE if the object can be modified.
     */
    CKA_MODIFIABLE?: boolean;
    /**
     * CK_TRUE if the object is a private object; CK_FALSE if it is a public object.
     */
    cka_private?: boolean;
    /**
     * Alias of `cka_private`. CK_TRUE if the object is a private object; CK_FALSE if it is a public object.
     */
    CKA_PRIVATE?: boolean;
    /**
     * CK_TRUE if the key is sensitive.
     */
    cka_sensitive?: boolean;
    /**
     * Alias of `cka_sensitive`. CK_TRUE if the key is sensitive.
     */
    CKA_SENSITIVE?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * KMIP signer: domain name or IP address of the KMIP server.
   */
  host?: string;
  /**
   * KMIP signer: TCP port of the KMIP server.
   *
   * @default 5696
   */
  port?: number;
  /**
   * KMIP signer: if true, do not verify the TLS certificate of the server.
   *
   * @default false
   */
  insecure?: boolean;
  /**
   * KMIP signer: if true, use the server even if it does not support all needed operations.
   *
   * @default false
   */
  force?: boolean;
  /**
   * KMIP signer: path to the TLS certificate of the server, in PEM format.
   */
  server_cert_path?: string;
  /**
   * KMIP signer: path to the CA certificate that issued the server certificate, in PEM format.
   */
  server_ca_cert_path?: string;
  /**
   * KMIP signer: path to the TLS client certificate, in PEM format.
   */
  client_cert_path?: string;
  /**
   * KMIP signer: path to the private key of the TLS client certificate, in PEM format.
   */
  client_cert_private_key_path?: string;
  /**
   * KMIP signer: username to authenticate with the server.
   */
  username?: string;
  /**
   * KMIP signer: password to authenticate with the server.
   */
  password?: string;
  /**
   * Initial number of seconds to wait before retrying a failed connection to the signer.
   *
   * @default 2
   */
  retry_seconds?: number;
  /**
   * Multiplier for the retry wait time after each failed attempt.
   *
   * @default 1.5
   */
  backoff_multiplier?: number;
  /**
   * Maximum number of seconds to keep retrying a failed connection to the signer.
   *
   * @default 30
   */
  max_retry_seconds?: number;
  /**
   * KMIP signer: TCP connect timeout in seconds.
   *
   * @default 5
   */
  connect_timeout_seconds?: number;
  /**
   * KMIP signer: TCP read timeout in seconds.
   *
   * @default 5
   */
  read_timeout_seconds?: number;
  /**
   * KMIP signer: TCP write timeout in seconds.
   *
   * @default 5
   */
  write_timeout_seconds?: number;
  /**
   * KMIP signer: maximum lifetime of a pooled connection in seconds.
   *
   * @default 1800
   */
  max_lifetime_seconds?: number;
  /**
   * KMIP signer: maximum idle time of a pooled connection in seconds.
   *
   * @default 600
   */
  max_idle_seconds?: number;
  /**
   * KMIP signer: maximum number of concurrent connections to the server.
   *
   * @default 5
   */
  max_connections?: number;
  /**
   * KMIP signer: maximum size of a server response in bytes.
   *
   * @default 65536
   */
  max_response_bytes?: number;
  [k: string]: unknown | undefined;
};
/**
 * The signers that Krill can use. If not set, Krill uses one OpenSSL signer.
 */
export type Signers = Signer[];

/**
 * Timing settings for the Trust Anchor.
 */
export interface TaTiming {
  /**
   * Validity of the Trust Anchor certificate in years.
   *
   * @default 100
   */
  certificate_validity_years?: number;
  /**
   * Validity of certificates issued by the Trust Anchor in weeks.
   *
   * @default 52
   */
  issued_certificate_validity_weeks?: number;
  /**
   * Number of weeks before expiry at which the Trust Anchor reissues certificates.
   *
   * @default 26
   */
  issued_certificate_reissue_weeks_before?: number;
  /**
   * Number of weeks until the next update of the Trust Anchor manifest and CRL.
   *
   * @default 12
   */
  mft_next_update_weeks?: number;
  /**
   * Validity of signed messages between the Trust Anchor proxy and signer in days.
   *
   * @default 14
   */
  signed_message_validity_days?: number;
}
