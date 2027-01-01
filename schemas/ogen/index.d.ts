/* eslint-disable */

/**
 * ogen code generator configuration. See https://ogen.dev/docs/config.
 */
export interface OgenConfigurationSchema {
  /**
   * Parser configuration options.
   */
  parser?: {
    /**
     * Enables type inference for schemas. Schema parser will try to detect schema type by its properties.
     *
     *
     * @default false
     */
    infer_types?: boolean;
    /**
     * Enables remote references resolving. See https://github.com/ogen-go/ogen/issues/385.
     *
     *
     * @default false
     */
    allow_remote?: boolean;
    /**
     * Maximum depth of schema generation.
     *
     * @default 1000
     */
    depth_limit?: number;
    /**
     * Allowed HTTP Authorization schemes in a Security Scheme Object. If empty, the ones registered in https://www.iana.org/assignments/http-authschemes/http-authschemes.xhtml are used.
     *
     */
    authentication_schemes?: (
      | 'basic'
      | 'bearer'
      | 'concealed'
      | 'digest'
      | 'dpop'
      | 'gnap'
      | 'hoba'
      | 'mutual'
      | 'negotiate'
      | 'oauth'
      | 'privatetoken'
      | 'scram-sha-1'
      | 'scram-sha-256'
      | 'vapid'
    )[];
    /**
     * Enables interpretation of cross-type schema constraints. When enabled, constraints like pattern on numbers or maximum on strings are allowed and interpreted during code generation.
     *
     *
     * @default true
     */
    allow_cross_type_constraints?: boolean;
    /**
     * Enables strict duplicate normalized path checks. When enabled, duplicate normalized paths are always rejected per strict OpenAPI interpretation. Otherwise, paths with different parameter names and different HTTP methods are allowed, and operations are disambiguated by path + params + method.
     *
     *
     * @default false
     */
    disallow_duplicate_method_paths?: boolean;
  };
  /**
   * Generator configuration options.
   */
  generator?: {
    /**
     * Generator features configuration.
     */
    features?: {
      /**
       * Features to enable. Applied after disable list, so entries here take priority.
       *
       *
       * @default ["paths/client","paths/server","webhooks/client","webhooks/server","ogen/otel","ogen/unimplemented"]
       */
      enable?: (
        | 'paths/client'
        | 'paths/server'
        | 'webhooks/client'
        | 'webhooks/server'
        | 'client/security/reentrant'
        | 'client/request/options'
        | 'client/request/validation'
        | 'client/editors'
        | 'server/response/validation'
        | 'server/spec'
        | 'server/swagger_ui'
        | 'ogen/otel'
        | 'ogen/unimplemented'
        | 'debug/example_tests'
        | 'schema/embed_struct_aliases'
        | 'format/stdlib_uuid'
        | 'naming/camel_initialisms'
        | 'schema/optional_pointers'
      )[];
      /**
       * Features to disable. Applied before enable list, so entries in enable list take priority.
       *
       *
       * @default []
       */
      disable?: (
        | 'paths/client'
        | 'paths/server'
        | 'webhooks/client'
        | 'webhooks/server'
        | 'client/security/reentrant'
        | 'client/request/options'
        | 'client/request/validation'
        | 'client/editors'
        | 'server/response/validation'
        | 'server/spec'
        | 'server/swagger_ui'
        | 'ogen/otel'
        | 'ogen/unimplemented'
        | 'debug/example_tests'
        | 'schema/embed_struct_aliases'
        | 'format/stdlib_uuid'
        | 'naming/camel_initialisms'
        | 'schema/optional_pointers'
      )[];
      /**
       * Start from an empty feature set instead of default features before applying disable and enable lists.
       *
       *
       * @default false
       */
      disable_all?: boolean;
    };
    /**
     * Operation filtering configuration options.
     */
    filters?: {
      /**
       * Regular expression to filter paths. If empty, all paths are accepted.
       *
       *
       * @default ""
       */
      path_regex?: string;
      /**
       * HTTP methods to keep. If empty, all methods are accepted.
       *
       *
       * @default []
       */
      methods?: ('GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS' | 'TRACE')[];
    };
    /**
     * Functions that are not yet implemented and should be skipped during generation. "all" is a special list value that skips all not-implemented functions.
     *
     *
     * @default []
     */
    ignore_not_implemented?: string[];
    /**
     * Controls convenient error helper generation. See https://ogen.dev/docs/concepts/convenient_errors.
     *
     *
     * @default "auto"
     */
    convenient_errors?: 'on' | 'off' | 'auto';
    /**
     * Maps exact content types to known encodings.
     *
     * @default {}
     */
    content_type_aliases?: {
      [k: string]: string | undefined;
    };
    /**
     * Default encoding to use for wildcard content types (e.g. * /* or application/*) when the schema is not binary. If empty, wildcard content types are treated as unsupported.
     *
     *
     * @default ""
     */
    wildcard_content_type_default?: string;
    /**
     * Customizes the initialism rules applied when generating Go identifiers (e.g. id -> ID, url -> URL). Mirrors staticcheck's "initialisms" option: omit to use the built-in set; include the special value "inherit" to splice in the built-in set and add more on top; list without "inherit" to replace the built-in set entirely; an explicit empty list disables all initialisms.
     *
     */
    initialisms?: string[];
    /**
     * Go language version of the module the code is generated for, like "1.27". Detected from the go.mod of the target directory by default. Enables features that require a newer Go version, like "format/stdlib_uuid".
     *
     */
    go_version?: string;
    /**
     * Selects the OpenAPI document embedded by the "server/spec" feature. "auto" embeds the original document unless it has external references, "raw" always embeds the original document as parsed (examples and extensions are preserved, external references are left unresolved), "expanded" always embeds the expanded self-contained document.
     *
     *
     * @default "auto"
     */
    spec_source?: 'auto' | 'raw' | 'expanded';
  };
  /**
   * Path to write the expanded OpenAPI spec file. If empty, the expanded spec is not written.
   *
   *
   * @default ""
   */
  expand?: string;
}
