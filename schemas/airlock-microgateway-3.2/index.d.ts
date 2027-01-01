/* eslint-disable */

export type PatternDtoNullable = {
  /**
   * Whether to ignore case.
   *
   * @default "true"
   */
  ignore_case?: boolean;
  /**
   * Whether to invert the match.
   *
   * @default "false"
   */
  inverted?: boolean;
  /**
   * A regex pattern used to match, cannot be empty. If you need a pattern that matches every string use ".*"
   */
  pattern: string;
} | null;
export type PatternWithRewriteDtoNullable = {
  regex?: PatternDtoNullable;
  /**
   * The rewrite expression.
   */
  substitution?: string | null;
} | null;
export type SimplePatternDtoNullable = {
  /**
   * The actual pattern.
   */
  pattern?: string | null;
} | null;
export type PatternWithoutInvertDtoNullable = null | Pattern;
export type ExpertSettingsDtoNullable = {
  /**
   * Expert settings for the Apache httpd.
   */
  apache?: string | null;
  /**
   * Expert settings for the Security Gate.
   */
  security_gate?: string | null;
} | null;
export type SimpleHeaderActionDtoNullable = {
  /**
   * The name of the header to add.
   */
  name?: string | null;
  /**
   * The value of the header to add.
   */
  value?: string | null;
} | null;
export type RemoveHeaderActionDtoNullable = {
  name?: PatternDtoNullable;
  value?: PatternDtoNullable;
} | null;
export type RewriteHeaderValueDtoNullable = {
  name?: PatternDtoNullable;
  /**
   * A string to rewrite the header value with. Can make back-references to the header value pattern.
   */
  replace?: string | null;
  value?: PatternDtoNullable;
} | null;

export interface AirlockMicrogateway32 {
  apps?: Application[];
  /**
   * Custom deny rule groups that can be referenced in mappings on top of the built in Airlock deny rules.
   */
  deny_rule_groups?: AirlockMicrogateway32DenyRuleGroupsDeniedRuleGroups[];
  expert_settings?: ExpertSettingsDtoNullable;
  /**
   * JWKS Providers which can be referenced in apps[].mappings[].access_token.
   */
  jwks_providers?: {
    /**
     * JWKS providers that are configured statically.
     *
     * @default "[]"
     */
    local?: LocalProvider[];
    /**
     * Refresh interval for fetching from remote JWKS providers in seconds.
     *
     * @default "86400"
     */
    refresh_interval?: number;
    /**
     * Remote JWKS providers which are fetched according to the jwks_providers.refresh_interval.
     *
     * @default "[]"
     */
    remote?: RemoteProvider[];
  } | null;
  /**
   * The encoded license.
   */
  license?: string | null;
  /**
   * The license file path.
   *
   * @default "/secret/license"
   */
  license_file?: string | null;
  log?: {
    /**
     * Allowed values are: info, trace
     *
     * @default "info"
     */
    level?: 'info' | 'trace';
  } | null;
  metrics?: Metrics;
  remote_ip?: {
    /**
     * If set, Airlock Microgateway will treat the value of this header field as the useragent IP address.<br />Common values are 'X-Forwarded-For' or 'X-Client-IP'.<br /><strong>Warning</strong>: Make sure that internal_proxies is correctly configured for your setup.
     */
    header: string;
    /**
     * List of hostnames, IP addresses or IP address ranges (e.g. 10.0.0.0/8) to trust as presenting a valid Remote-IP header.
     */
    internal_proxies: string[];
  } | null;
  session?: {
    /**
     * Specifies the passphrase for the passphrase based encryption mechanism (PBE).
     */
    encryption_passphrase?: string | null;
    /**
     * The path of the passphrase file.
     *
     * @default "/secret/passphrase"
     */
    encryption_passphrase_file?: string | null;
    /**
     * Specifies the amount of idle time in seconds, after which an Airlock Microgateway session is terminated. This timeout should be smaller than all other session timeouts of your back-end applications. Even if the timeout can be configured in seconds, per default the resolution of the idle session timeout check is 5 seconds only.
     *
     * @default "600"
     */
    idle_timeout?: number;
    /**
     * Specifies the absolute lifetime of an Airlock Microgateway session in seconds. After this time a session will be terminated.
     *
     * @default "28800"
     */
    lifetime?: number;
    /**
     * Name of the hosts running the Redis Server.
     *
     * @default "[]"
     */
    redis_hosts?: string[];
    /**
     * Defines the redis session store connection mode. By default, the Microgateway tries to determine the connection mode depending on the number of redis hosts configured:<br />- server mode if only one host is configured<br />- cluster mode if several hosts are configured<br /><br />Allowed values are: server, cluster and disabled.
     */
    store_mode?: 'server' | 'cluster' | 'disabled';
  } | null;
}
export interface Application {
  mappings?: Mapping[];
  virtual_host?: {
    /**
     * Additional hostnames which refer to this virtual host.
     */
    aliases?: string[];
    auth?: {
      client_certificate?: {
        /**
         * The concatenated certificates of the CAs which are sent to the client during the SSL handshake, in PEM format.
         */
        ca_selection?: string | null;
        /**
         * The file containing the selection CA certificates.
         *
         * @default "/secret/auth/client_certificate/selection.crt"
         */
        ca_selection_file?: string | null;
        /**
         * The concatenated certificates of the CAs which are used as trust anchor during chain validation, in PEM format.
         */
        ca_validation?: string | null;
        /**
         * The file containing the validation CA certificates.
         *
         * @default "/secret/auth/client_certificate/validation.crt"
         */
        ca_validation_file?: string | null;
        /**
         * PEM representation of certificate revocation lists. If a client certificate is on such a list it will not be accepted. Although Airlock provides this functionality, it is recommended to check certificates against CRLs and other types of blacklists within the authentication service and not in Airlock.
         */
        crl?: string | null;
        /**
         * The file containing the crl.
         *
         * @default "/secret/auth/client_certificate/client.crl"
         */
        crl_file?: string | null;
        /**
         * Defines the default verification mode for client certificates on this virtual host. Possible values are 'off', 'optional' or 'required'.
         *
         * @default "off"
         */
        verification?: 'off' | 'optional' | 'required';
        /**
         * Maximum number of intermediate certificate issuers.
         *
         * @default "1"
         */
        verification_depth?: number;
      } | null;
    } | null;
    certificate?: {
      /**
       * List of certificates of the CA chain for the certificate.
       */
      ca_chain?: string | null;
      /**
       * The CA chain file path.
       *
       * @default "/secret/tls/frontend-server-ca.crt"
       */
      ca_chain_file?: string | null;
      /**
       * The certificate in PEM format.
       */
      certificate?: string | null;
      /**
       * The certificate file path.
       *
       * @default "/secret/tls/frontend-server.crt"
       */
      certificate_file?: string | null;
      /**
       * The private key for the certificate in PEM format.
       */
      privatekey?: string | null;
      /**
       * The private key file path
       *
       * @default "/secret/tls/frontend-server.key"
       */
      privatekey_file?: string | null;
    } | null;
    /**
     * Specifies whether encoded slashes (%2F) are allowed in URL path. Attention: combinations of client certificates per mapping and enabled encoded slashes in the same virtual host might result in configurations where client certificate evaluation might be evaded.
     *
     * @default "false"
     */
    encoded_slashes?: boolean;
    expert_settings?: ExpertSettingsDtoNullable;
    /**
     * The hostname of the virtual host.
     *
     * @default "microgateway"
     */
    hostname?: string;
    /**
     * Specifies whether HTTP/2 connections are enabled for this host.
     *
     * @default "true"
     */
    http2_enabled?: boolean;
    /**
     * Specifies whether HTTP connections are enabled for this host.
     *
     * @default "true"
     */
    http_enabled?: boolean;
    /**
     * Specifies the port on which this host listens for HTTP connections.
     *
     * @default "8080"
     */
    http_port?: number;
    /**
     * Specifies whether HTTPS connections are enabled for this host.
     *
     * @default "true"
     */
    https_enabled?: boolean;
    /**
     * Specifies the port on which this host listens for HTTPS connections.
     *
     * @default "8443"
     */
    https_port?: number;
    /**
     * The logical name of the virtual host.
     *
     * @default "microgateway"
     */
    name?: string;
    redirects?: Redirect[] | null;
    /**
     * Specifies the domain for Airlock's session cookie if the cookie is created inside this virtual host.
     */
    session_cookie_domain?: string | null;
    /**
     * Specifies the cookie path for Airlock's session cookie if the cookie is created inside this virtual host.
     *
     * @default "/"
     */
    session_cookie_path?: string;
    /**
     * Specifies whether a virtual host should reply only to requests that match the hostname or any of its server alias names.
     *
     * @default "false"
     */
    strict_fqdn?: boolean;
  } | null;
}
export interface Mapping {
  access_token?: {
    /**
     * If the 'sub' claim should be extracted from the JWT and be used as audit token of the current session
     *
     * @default "false"
     */
    audittoken?: boolean | null;
    /**
     * All specified claims are checked and must match the claim's value of the decoded token. If a claim is an array, at least one entry must match the specified regex.
     */
    claims?: Claim[];
    /**
     * If the JWT standard claims expiry (exp) and not before (nbf) will be checked and must be valid.
     *
     * @default "false"
     */
    expiry_checked?: boolean | null;
    /**
     * How the token should be extracted.
     */
    extraction?: {
      /**
       * From which cookie the token should be extracted.
       */
      cookie?: string | null;
      header?: PatternWithRewriteDtoNullable;
      /**
       * From which part of the request the token should be extracted. Possible values are 'header', 'parameter', 'cookie'.
       *
       * @default "header"
       */
      mode?: null | 'header' | 'parameter' | 'cookie';
      /**
       * From which query parameter the token should be extracted.
       */
      parameter?: string | null;
    } | null;
    /**
     * List of JWKS service providers referenced by their name. Can be local or remote providers.
     */
    jwks_providers?: string[];
    /**
     * If disabled, requests without a token are accepted. However, if a token is present,it is extracted and validated and the configured restrictions and role extractions are applied.
     *
     * @default "false"
     */
    mandatory?: boolean | null;
    /**
     * Specifies which roles should be extracted from the claims.
     */
    roles?: Role[];
    /**
     * Enforce a signed JWT
     *
     * @default "true"
     */
    signature_mandatory?: boolean | null;
    /**
     * The allowed skew when checking expiry / not before in seconds.
     *
     * @default "10"
     */
    skew?: number | null;
    /**
     * The claim to extract the technical client id from.
     */
    tech_client_id_claim?: string | null;
  } | null;
  allow_rules?: AllowedRoles[];
  api_security?: {
    /**
     * @default "json"
     */
    json_content_type?: PatternDtoNullable;
    /**
     * The specification to validate against.
     */
    openapi?: {
      /**
       * If enabled, potential attack requests are only logged but not blocked.
       *
       * @default "false"
       */
      log_only?: boolean | null;
      /**
       * The Microgateway mapping can be configured to rewrite the incoming URL to a different back-end URL (asymmetric mappings). Due to this rewriting, the incoming URL path (client_view) will be different from the back-end URL path (backend_view).
       *
       * @default "client_view"
       */
      path_matching?: null | 'client_view' | 'backend_view';
      /**
       * Check responses against API specification.
       *
       * @default "false"
       */
      response_validation?: boolean | null;
      /**
       * The OpenAPI specification.
       */
      spec?: string | null;
      /**
       * The OpenAPI file path.
       *
       * @default "/config/openapi.json"
       */
      spec_file?: string | null;
    } | null;
    /**
     * If enabled, Microgateway parses JSON objects in requests and filters JSON attributes with allow rules and deny rules.
     *
     * @default "true"
     */
    treat_json_objects_as_parameters?: boolean | null;
    /**
     * If enabled, each path segment is interpreted as a separate parameter value and the deny rules for parameter values are applied to it.
     *
     * @default "true"
     */
    treat_path_segments_as_parameters?: boolean | null;
  } | null;
  auth?: {
    /**
     * A list of access restrictions can be created. Each request matching the combination of HTTP method and path of a access restriction must have at least one of the specified roles to access the service. All matching restrictions must be satisfied to gain access.
     */
    access?: AccessRestriction[];
    client_certificate?: {
      /**
       * The client certificate verification mode to use on this mapping. This can be used to override the setting from the virtual host with a stronger verification level (e.g. off -> optional or optional -> required). Possible values are 'inherit', 'optional' or 'required'.
       *
       * @default "inherit"
       */
      verification?: 'inherit' | 'optional' | 'required';
    } | null;
    /**
     * Defines the location of the authentication service. In case the required role for the mapping is missing on the current session, Airlock Gateway will redirect the client to this location. If this value is missing (default), the Global Denied Access URL will be used.
     *
     * @default "/auth/check-login"
     */
    denied_access_url?: string | null;
    /**
     * The authentication flow, allowed values are: redirect, deny_access, one_shot, one_shot_with_body, ntlm
     *
     * @default "redirect"
     */
    flow?: null | 'redirect' | 'deny_access' | 'one_shot' | 'one_shot_with_body' | 'ntlm';
    /**
     * In order to allow clean session termination on back-end systems when an Airlock Gateway session terminates, the administrator can configure one logout path per mapping.
     */
    logout_propagation_path?: string | null;
  } | null;
  backend?: {
    expert_settings?: {
      /**
       * Expert settings for the Security Gate.
       */
      security_gate?: string | null;
    } | null;
    hosts?: Host[];
    /**
     * The unique name of the back-end. Only characters a-Z, numbers, and the special characters '.', ':',  '-' and '_' are allowed.
     *
     * @default "backendGroup"
     */
    name?: string;
  } | null;
  /**
   * The back-end path specifies the internal back-end path, i.e. the path of the request sent to the application server.
   *
   * @default "/"
   */
  backend_path?: string | null;
  /**
   * Specifies whether Airlock Microgateway should compress the output on-the-fly for the client browser if supported and requested by the browser.
   *
   * @default "false"
   */
  compress_response_traffic?: boolean | null;
  /**
   * Specifies whether the connected back-end service is allowed to use the Airlock Microgateway Control API via the control cookie mechanism. The Control API is normally used by authentication applications to communicate with the Microgateway.
   *
   * @default "false"
   */
  control_api?: boolean | null;
  cookies?: {
    encrypted?: SimplePatternDtoNullable;
    passthrough?: SimplePatternDtoNullable;
  } | null;
  csrf_token?: {
    /**
     * Whether to enable automatic CSRF token injection and validation on this mapping.
     *
     * @default "false"
     */
    enabled?: boolean | null;
    /**
     * All incoming URLs that match one of these patterns are accepted by Airlock Microgateway without a valid CSRF token.
     */
    exceptions?: CsrfTokenExceptionsException[] | null;
    /**
     * Specifies the location (e.g. /index.html) to which the client is redirected if a missing or invalid CSRF token is detected.
     *
     * @default "/%ENTRYPATH%"
     */
    invalid_token_redirect_location?: string | null;
  } | null;
  deny_rule_groups?: MappingDenyRuleGroupsDeniedRuleGroups[];
  /**
   * The entry path specifies the external URL path the mapping should be available under.
   */
  entry_path?: {
    /**
     * Whether a trailing slash is mandatory at the end of the entry path or not.
     *
     * @default "false"
     */
    enforce_trailing_slashes?: boolean | null;
    /**
     * Whether to ignore case.
     *
     * @default "false"
     */
    ignore_case?: boolean | null;
    /**
     * Allowed values are: directory, regex.
     *
     * @default "directory"
     */
    type?: null | 'directory' | 'regex';
    /**
     * This specifies the external URL path.
     *
     * @default "/"
     */
    value?: string | null;
  } | null;
  /**
   * Specifies whether Airlock environment cookies containing useful request information are sent to the connected back-end.
   *
   * @default "false"
   */
  env_cookies?: boolean | null;
  expert_settings?: ExpertSettingsDtoNullable;
  limits?: {
    /**
     * The limits for HTTP parameters.
     */
    http_limits?: {
      /**
       * Defines the maximum length of a parameter name in bytes.
       *
       * @default "128"
       */
      max_parameter_name_length?: number | null;
      /**
       * Defines the maximum length for a parameter value in bytes.
       *
       * @default "1024"
       */
      max_parameter_value_length?: number | null;
      /**
       * Defines the maximum number of parameters inside the request.
       *
       * @default "128"
       */
      max_parameters?: number | null;
      parameter_length_exception?: PatternDtoNullable;
    } | null;
    /**
     * The limits for JSON structures.
     */
    json_limits?: {
      /**
       * Defines the maximum number of items in a single JSON array (non-recursive).
       *
       * @default "500"
       */
      max_array_items?: number | null;
      /**
       * Defines the maximum length for a JSON key, also known as 'JSON property' or 'JSON object member' in bytes.
       *
       * @default "256"
       */
      max_key_length?: number | null;
      /**
       * Defines the maximum number of keys of a single JSON object (non-recursive).
       *
       * @default "250"
       */
      max_keys?: number | null;
      max_length_exception?: PatternDtoNullable;
      /**
       * Defines the maximum depth of nesting for JSON objects and JSON arrays.
       *
       * @default "100"
       */
      max_nesting_depth?: number | null;
      /**
       * Defines the maximum number of keys and array items in the whole JSON document (recursive).
       *
       * @default "150000"
       */
      max_total_entries?: number | null;
      /**
       * Defines the maximum length for a JSON value (string or numbers) in bytes.
       *
       * @default "8192"
       */
      max_value_length?: number | null;
    } | null;
    /**
     * Defines the maximum path length for requests to the current mapping in bytes.
     *
     * @default "1024"
     */
    max_path_length?: number | null;
    /**
     * The maximum allowed total size of the request body in bytes. It specifies the number of bytes from 0 (meaning unlimited) to 2147483647 (2GB) that are allowed in the request body. To restrict the size of file uploads, set this limit to the maximum combined size of all files uploaded at once.
     *
     * @default "104857600"
     */
    max_request_body_size?: number | null;
  } | null;
  /**
   * The Airlock Gateway mapping template file path.
   *
   * @default "/config/mapping.xml"
   */
  mapping_template_file?: string | null;
  /**
   * The unique name of the mapping.
   *
   * @default "root"
   */
  name?: string | null;
  /**
   * Allowed values are: production, integration.
   *
   * @default "production"
   */
  operational_mode?: null | 'production' | 'integration';
  parameter_pollution?: {
    mixed_type?: {
      /**
       * If enabled, requests are blocked if they contain the same parameter names with different parameter types (e.g. "id" is present as a POST parameter and as a query parameter simultaneously).
       *
       * @default "true"
       */
      block_duplicates?: boolean | null;
      /**
       * If enabled, offending requests are not blocked but only logged.
       *
       * @default "false"
       */
      log_only?: boolean | null;
      parameter_name_exception?: PatternDtoNullable;
    } | null;
    same_type?: {
      /**
       * If enabled, all the different values of a repeated parameter are joined by comma (in order of appearance). The aggregate value is then checked against deny rules (instead of the individual values).
       *
       * @default "true"
       */
      join_duplicates?: boolean | null;
    } | null;
  } | null;
  /**
   * Specifies the priority of this mapping (highest: -999, lowest: 999) when a request matches the entry path of multiple mappings.
   * All mappings with entry_path.type regex must have a unique priority.
   *
   * @default "0"
   */
  priority?: number | null;
  request?: {
    /**
     * A list of request custom actions executed in order of appearance. Only one action type (e.g. add_header or header_redirect) can be specified in each entry. Create multiple list positions if needed.
     */
    custom_actions?: RequestCustomActionsCustomAction[] | null;
    default_actions?: DtoAction[] | null;
  } | null;
  response?: {
    /**
     * A list of request custom actions executed in order of appearance. Only one action type (e.g. add_header or header_redirect) can be specified in each entry. Create multiple list positions if needed.
     */
    custom_actions?: ResponseCustomActionsCustomAction[] | null;
    default_actions?: DtoAction[] | null;
    /**
     * Replacement rules for error responses returned by backend systems.
     */
    error_page_replacements?: ErrorPageReplacement[] | null;
    rewrites?: {
      /**
       * Rewrite the body of HTTP response.
       */
      any?: Rewrite[];
      /**
       * Rewriting HTML content may be necessary to modify URLs in the HTML content if the application creates absolute or incorrect links because it is not reverse proxy compatible
       */
      html?: Html[];
      /**
       * Rewrite the json body of http responses.
       */
      json?: Json[];
      /**
       * Rewrite option to modify the HTTP redirect location header sent from the back-end server before it is sent to the client.
       */
      location_header?: LocationHeader[];
    } | null;
  } | null;
  /**
   * Allowed values are: enforce_session, optional_session, optional_session_no_refresh, ignore_session
   *
   * @default "ignore_session"
   */
  session_handling?: null | 'enforce_session' | 'optional_session' | 'optional_session_no_refresh' | 'ignore_session';
  /**
   * Allowed values are: block, terminate_session, notify.
   *
   * @default "block"
   */
  threat_handling?: null | 'terminate_session' | 'block' | 'notify';
  timeouts?: {
    /**
     * Defines the time in seconds Airlock Microgateway will wait for the back-end HTTP response. In case the request runs into the timeout, Airlock Microgateway will deliver an error page with the corresponding HTTP 503 status code.
     *
     * @default "120"
     */
    backend_http_response?: number | null;
    /**
     * Defines the minimum session idle time in seconds for this mapping. The value will be ignored if minimum session idle timeout is smaller or equal to the global session idle timeout setting.
     *
     * @default "0"
     */
    idle_session?: number | null;
  } | null;
}
export interface Claim {
  /**
   * The name of the claim you want to restrict.
   */
  claim?: string | null;
  regex?: PatternDtoNullable;
}
export interface Role {
  /**
   * Name of the claim you want to extract a role from.
   */
  claim?: string | null;
  extraction?: PatternWithRewriteDtoNullable;
  /**
   * If enabled, the expiry claim (exp) of the JWT will be used as the role lifetime.
   *
   * @default "false"
   */
  token_lifetime?: boolean | null;
}
export interface AllowedRoles {
  content_type?: PatternDtoNullable;
  /**
   * Enable the allow rule.
   *
   * @default "true"
   */
  enabled?: boolean;
  /**
   * Whether to log requests not matching this allow rule instead of blocking them.
   *
   * @default "false"
   */
  log_only?: boolean;
  method?: PatternDtoNullable;
  /**
   * Unique name for the allow rule. If omitted, a unique name will be generated. To enable/disable the default allow rule or one from a mapping_template_file, use the same name.
   *
   * @default "Allow all"
   */
  name?: string;
  path?: PatternDtoNullable;
}
export interface AccessRestriction {
  method?: PatternDtoNullable;
  path?: PatternDtoNullable;
  /**
   * Can contain a list of roles for this service. Only sessions that have at least one of these roles will be able to access the service.
   */
  roles?: string[];
}
export interface Host {
  /**
   * The hostname of the back-end host. Only characters a-Z, numbers, and the special characters '.', ':',  '-' and '_' are allowed.
   *
   * @default "backend"
   */
  name?: string;
  /**
   * Configuring a back-end port.
   *
   * @default "8080"
   */
  port?: number;
  /**
   * Allowed values are: http, https
   *
   * @default "http"
   */
  protocol?: 'https' | 'http';
}
export interface CsrfTokenExceptionsException {
  path?: PatternWithoutInvertDtoNullable;
}
export interface Pattern {
  /**
   * Whether to ignore case.
   *
   * @default "true"
   */
  ignore_case?: boolean;
  /**
   * A regex pattern used to match, cannot be empty. If you need a pattern that matches every string use ".*"
   */
  pattern: string;
}
export interface MappingDenyRuleGroupsDeniedRuleGroups {
  /**
   * Enable deny rule group
   *
   * @default "true"
   */
  enabled?: boolean | null;
  exceptions?: DeniedRuleGroupsExceptionsException[];
  /**
   * Allowed values are: basic, standard, strict.
   *
   * @default "standard"
   */
  level?: null | 'basic' | 'standard' | 'strict';
  /**
   * If enabled, offending requests are not blocked but only logged
   *
   * @default "false"
   */
  log_only?: boolean | null;
  /**
   * If deny rule group key is defined, the settings will only affect the specific deny rule group.
   */
  rule_group_keys?: string[];
}
export interface DeniedRuleGroupsExceptionsException {
  content_type?: PatternDtoNullable;
  header_name?: PatternDtoNullable;
  header_value?: PatternDtoNullable;
  method?: PatternDtoNullable;
  parameter_name?: PatternDtoNullable;
  parameter_value?: PatternDtoNullable;
  path?: PatternDtoNullable;
}
export interface RequestCustomActionsCustomAction {
  add_header?: SimpleHeaderActionDtoNullable;
  add_missing_header?: SimpleHeaderActionDtoNullable;
  add_or_replace_header?: SimpleHeaderActionDtoNullable;
  /**
   * An action to redirect to a URL based on the geographic location of the request source IP.
   */
  geolocation_redirect?: {
    /**
     * A list of alpha-2 continent codes to redirect clients from. See here: https://en.wikipedia.org/wiki/List_of_sovereign_states_and_dependent_territories_by_continent_(data_file)
     *
     * @default "[]"
     */
    continent_codes?: string[] | null;
    /**
     * A list of country codes to redirect clients from. See here for alpha-2 codes to use: https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2
     *
     * @default "[]"
     */
    country_codes?: string[] | null;
    /**
     * The http status code to use on redirect
     *
     * @default "303"
     */
    status_code?: number | null;
    /**
     * The url to redirect to.
     */
    target_url?: string | null;
  } | null;
  /**
   * An action to redirect to a URL based on a header name or value either matching the given name or value pattern on requests.
   */
  header_redirect?: {
    name?: PatternDtoNullable;
    /**
     * The http status code to use on redirect
     *
     * @default "303"
     */
    status_code?: number | null;
    /**
     * The url to redirect to.
     */
    target_url?: string | null;
    value?: PatternDtoNullable;
  } | null;
  /**
   * A unique name for this action; if not specified, a unique name will be generated.
   */
  name?: string;
  remove_header?: RemoveHeaderActionDtoNullable;
  rewrite_header_value?: RewriteHeaderValueDtoNullable;
}
export interface DtoAction {
  /**
   * Enable this default header action
   */
  enabled?: boolean | null;
  /**
   * Name of the default header action
   */
  name?: string | null;
}
export interface ResponseCustomActionsCustomAction {
  add_header?: SimpleHeaderActionDtoNullable;
  add_missing_header?: SimpleHeaderActionDtoNullable;
  add_or_replace_header?: SimpleHeaderActionDtoNullable;
  /**
   * A unique name for this action; if not specified, a unique name will be generated.
   */
  name?: string;
  remove_header?: RemoveHeaderActionDtoNullable;
  /**
   * An action to rewrite a cookie based on patterns for cookie name, domain etc.
   */
  rewrite_cookie?: {
    cookie?: PatternDtoNullable;
    domain?: PatternWithoutInvertDtoNullable;
    /**
     * What to replace the domain with; Can make back references to the pattern used to match.
     */
    domain_replace?: string | null;
    /**
     * Whether to `add`, `keep` or `remove` the `HttpOnly` (see: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie#HttpOnly) flag on cookies. AUTO will set the flag for encrypted cookies and KEEP it for others.
     *
     * @default "auto"
     */
    http_only_mode?: 'auto' | 'keep' | 'remove' | 'add';
    path?: PatternWithoutInvertDtoNullable;
    /**
     * What to replace the path with; Can make back references to the pattern used to match.
     */
    path_replace?: string | null;
    /**
     * Whether to `add`, `keep` or `remove` the `Secure` (see: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie#Secure) flag on cookies. AUTO will set the flag on all connections that use HTTPS and remove it on others.
     *
     * @default "auto"
     */
    secure_mode?: 'auto' | 'keep' | 'remove' | 'add';
  } | null;
  rewrite_header_value?: RewriteHeaderValueDtoNullable;
  /**
   * An action to rewrite the raw value of a cookie matching the given pattern.
   */
  rewrite_raw_cookie?: {
    /**
     * A string to rewrite value pattern matches in the cookie value. Can make back references to the pattern used for matching.
     */
    replace?: string | null;
    value?: PatternWithoutInvertDtoNullable;
  } | null;
}
export interface ErrorPageReplacement {
  /**
   * Error page file name that will be delivered to the client. (eg. 400.html)
   */
  page?: string | null;
  status_code?: SimplePatternDtoNullable;
}
export interface Rewrite {
  content?: PatternWithoutInvertDtoNullable;
  /**
   * A response from the back-end server is rewritten only if the response header «Content-Type» matches this regular expression.
   *
   * @default "^(?:text|application)/(?:html|xhtml)"
   */
  content_type?: string;
  /**
   * This is the target string which will replace the string matched by Content Pattern
   */
  to?: string | null;
}
export interface Html {
  /**
   * This list defines the content to rewrite. Possible values are 'url', event', 'embedded'.
   *
   * @default "[ url ]"
   */
  options?: ('url' | 'event' | 'embedded')[];
  /**
   * This is the target string which will replace the string matched by URL Pattern
   */
  to?: string | null;
  url?: PatternWithoutInvertDtoNullable;
}
export interface Json {
  content?: PatternWithoutInvertDtoNullable;
  /**
   * The json path of the the property to rewrite.
   */
  path?: string;
  /**
   * This is the target content to replace the matched part with.
   */
  replace?: string;
}
export interface LocationHeader {
  /**
   * This is the target string which will replace the string matched by URL Pattern
   */
  to?: string | null;
  url?: PatternWithoutInvertDtoNullable;
}
export interface Redirect {
  /**
   * The destination can be relative to the current virtual host or an absolute URL including protocol and host. Relative redirect paths are extended with the incoming scheme and host header.
   */
  dest: string;
  path: Pattern;
  /**
   * The returned status code. Must be one of: [301, 302, 303, 307, 308]
   *
   * @default "303"
   */
  status_code?: number;
}
export interface AirlockMicrogateway32DenyRuleGroupsDeniedRuleGroups {
  /**
   * Filter rule that blocks requests based on the evaluation of different request attributes.
   */
  deny_rules?: DeniedRules[];
  /**
   * Unique name. In order to prevent overriding built-in deny rule group, the name may not start with '(default)'.
   */
  name?: string;
  /**
   * Unique short name. In order to prevent overriding built-in deny rule group, the name may not start with '(default)'.
   */
  rule_group_key?: string;
}
export interface DeniedRules {
  content_type?: PatternDtoNullable;
  header_name?: PatternDtoNullable;
  header_value?: PatternDtoNullable;
  method?: PatternDtoNullable;
  /**
   * Unique name. In order to prevent overriding built-in deny rules, the name may not start with '(default)'.
   */
  name?: string;
  parameter_name?: PatternDtoNullable;
  parameter_value?: PatternDtoNullable;
  path?: PatternDtoNullable;
  /**
   * Unique short name. In order to prevent overriding built-in deny rules, the name may not start with '(default)'.
   */
  rule_key?: string;
}
export interface LocalProvider {
  /**
   * Name of JWKS issuer. Corresponds to the 'Issuer' field in JWT.
   */
  issuer?: string | null;
  /**
   * JSON Object that represents the set of JWKS.
   */
  jwks?: string | null;
  /**
   * JSON file with the definitions of JWKS.
   */
  jwks_file?: string | null;
  /**
   * Name by which provider is referenced. Must be unique.
   */
  name: string;
}
export interface RemoteProvider {
  /**
   * Name of JWKS issuer. This value is used to restrict the usage of the JWKS to JWTs with a matching issuer (claim 'iss').
   */
  issuer?: string | null;
  /**
   * Name by which provider is referenced. Must be unique.
   */
  name: string;
  /**
   * URL of JWKS service provider.
   */
  service_url: string;
  tls?: Tls;
}
export interface Tls {
  /**
   * The TLS cipher suite to use. For documentation visit www.openssl.org and search for 'ciphers'.
   *
   * @default "DEFAULT"
   */
  cipher_suite?: string;
  client?: {
    /**
     * List of certificates of the CA chain for the certificate.
     */
    ca_chain?: string | null;
    /**
     * The CA chain file path.
     *
     * @default "/secret/auth/jwks/tls/client/client-ca.crt"
     */
    ca_chain_file?: string | null;
    /**
     * The certificate in PEM format.
     */
    certificate?: string | null;
    /**
     * The certificate file path.
     *
     * @default "/secret/auth/jwks/tls/client/client.crt"
     */
    certificate_file?: string | null;
    /**
     * The private key for the certificate in PEM format.
     */
    privatekey?: string | null;
    /**
     * The private key file path
     *
     * @default "/secret/auth/jwks/tls/client/client.key"
     */
    privatekey_file?: string | null;
  } | null;
  /**
   * Force new session for each request.
   *
   * @default "false"
   */
  force_new_session?: boolean;
  /**
   * The TLS protocol to use. For the description of the default values see the Gateway documentation for 'Supported SSL/TLS versions'.
   *
   * @default "DEFAULT"
   */
  protocol?: 'DEFAULT' | 'TLSv1_0' | 'TLSv1_1' | 'TLSv1_2' | 'TLSv1_3';
  server?: {
    /**
     * The concatenated certificates of the CAs which are used as trust anchor during chain validation, in PEM format.
     */
    ca_validation?: string | null;
    /**
     * The file containing the validation CA certificates.
     *
     * @default "/secret/auth/jwks/tls/server/server-validation.crt"
     */
    ca_validation_file?: string | null;
    /**
     * Verification which involves a server identity check to mitigate man in the middle attacks.
     *
     * @default "false"
     */
    host_name_verification?: boolean;
  } | null;
}
/**
 * Configuration for metrics sending.
 */
export interface Metrics {
  statsd?: Statsd;
}
/**
 * Use this to enable sending metrics using the statsd protocol.
 */
export interface Statsd {
  /**
   * Enable sending of statsd metrics. Default is 'true'
   *
   * @default "true"
   */
  enabled?: boolean;
}
