/* eslint-disable */

/**
 * Listening address.
 */
export type ListenAddr = string;
export type Mode = 'measure' | 'enforce';
/**
 * Expose query plan
 */
export type ExposeQueryPlanConfig = boolean;
export type Source =
  | {
      /**
       * HTTP header expected to contain JWT
       *
       * @default "authorization"
       */
      name?: string;
      /**
       * Header value prefix
       *
       * @default "Bearer"
       */
      value_prefix?: string;
      type: 'header';
    }
  | {
      /**
       * Name of the cookie containing the JWT
       */
      name: string;
      type: 'cookie';
    };
export type OnError = 'Continue' | 'Error';
export type AuthConfig = {
  aws_sig_v4: AWSSigV4Config;
};
/**
 * Configure AWS sigv4 auth.
 */
export type AWSSigV4Config =
  | {
      hardcoded: AWSSigV4HardcodedConfig;
      default_chain?: never;
    }
  | {
      default_chain: DefaultChainConfig;
      hardcoded?: never;
    };
export type ErrorLocation =
  /**
   * store authorization errors in the response errors
   */
  | 'errors'
  /**
   * store authorization errors in the response extensions
   */
  | 'extensions'
  /**
   * do not add the authorization errors to the GraphQL response
   */
  | 'disabled';
export type Http2Config =
  /**
   * Enable HTTP2 for subgraphs
   */
  | 'enable'
  /**
   * Disable HTTP2 for subgraphs
   */
  | 'disable'
  /**
   * Only HTTP2 is active
   */
  | 'http2only';
export type DnsResolutionStrategy =
  /**
   * Only query for `A` (IPv4) records
   */
  | 'ipv4_only'
  /**
   * Only query for `AAAA` (IPv6) records
   */
  | 'ipv6_only'
  /**
   * Query for both `A` (IPv4) and `AAAA` (IPv6) records in parallel
   */
  | 'ipv4_and_ipv6'
  /**
   * Query for `AAAA` (IPv6) records first; if that fails, query for `A` (IPv4) records
   */
  | 'ipv6_then_ipv4'
  /**
   * Default: Query for `A` (IPv4) records first; if that fails, query for `AAAA` (IPv6) records
   */
  | 'ipv4_then_ipv6';
/**
 * Specify a condition for when an [instrument][] should be mutated or an [event][] should be triggered.
 *
 * [instrument]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/instruments
 * [event]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/events
 */
export type ConditionRouterSelector =
  /**
   * A condition to check a selection against a value.
   */
  | {
      eq: [RouterSelectorOrValue, RouterSelectorOrValue];
      all?: never;
      any?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be greater than the second selection.
   */
  | {
      gt: [RouterSelectorOrValue, RouterSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be less than the second selection.
   */
  | {
      lt: [RouterSelectorOrValue, RouterSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      not?: never;
    }
  /**
   * A condition to check a selection against a selector.
   */
  | {
      exists: RouterSelector;
      all?: never;
      any?: never;
      eq?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * All sub-conditions must be true.
   */
  | {
      all: ConditionRouterSelector[];
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * At least one sub-conditions must be true.
   */
  | {
      any: ConditionRouterSelector[];
      all?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The sub-condition must not be true
   */
  | {
      not: ConditionRouterSelector;
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
    }
  /**
   * Static true condition
   */
  | 'true'
  /**
   * Static false condition
   */
  | 'false';
export type RouterSelectorOrValue = AttributeValue | RouterSelector;
export type AttributeValue = boolean | number | string | AttributeArray;
export type AttributeArray = boolean[] | number[] | string[];
export type RouterSelector =
  /**
   * A value from baggage.
   */
  | {
      /**
       * The name of the baggage item.
       */
      baggage: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  /**
   * A value from an environment variable.
   */
  | {
      /**
       * The name of the environment variable
       */
      env: string;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  /**
   * Critical error if it happens
   */
  | {
      error: ErrorRepr;
    }
  /**
   * Boolean set to true if the response body contains graphql error
   */
  | {
      on_graphql_error: boolean;
    }
  /**
   * The operation name from the query.
   */
  | {
      /**
       * The operation name from the query.
       */
      operation_name: OperationName;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  /**
   * A header from the request
   */
  | {
      /**
       * The name of the request header.
       */
      request_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  /**
   * A value from context.
   */
  | {
      /**
       * The request context key.
       */
      request_context: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  /**
   * The request method.
   */
  | {
      /**
       * The request method enabled or not
       */
      request_method: boolean;
    }
  /**
   * The body of the response
   */
  | {
      /**
       * The response body enabled or not
       */
      response_body: boolean;
    }
  /**
   * The body response errors
   */
  | {
      /**
       * The router response body json path of the chunks.
       */
      response_errors: string;
    }
  /**
   * Count of response errors matching a JSONPath filter
   */
  | {
      /**
       * JSONPath filter for response errors. Use "$[*]" to count all errors.
       */
      response_errors_count: string;
    }
  /**
   * Extract a specific field from each error in the response
   */
  | {
      /**
       * JSONPath to extract from each error. E.g., "$.message" or "$.extensions.code"
       */
      response_errors_field: string;
    }
  /**
   * A header from the response
   */
  | {
      /**
       * The name of the response header.
       */
      response_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  /**
   * A value from context.
   */
  | {
      /**
       * The response context key.
       */
      response_context: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  /**
   * A status from the response
   */
  | {
      /**
       * The http response status code.
       */
      response_status: ResponseStatus;
    }
  /**
   * The size hint of the body.
   * If compression is enabled, this will be the uncompressed size.
   * Its not possible to get the compressed size in selector as the
   * body has not yet been compressed at the time on_response is called.
   */
  | {
      /**
       * Extract response size hint in bytes
       */
      response_size_hint: boolean;
    }
  /**
   * Router overhead duration (time not spent in subgraph requests)
   */
  | {
      /**
       * Extract router overhead duration in seconds
       */
      router_overhead: boolean;
    }
  /**
   * Total request duration from when the request was received
   */
  | {
      /**
       * The unit for the duration (milliseconds, seconds, nanoseconds)
       */
      request_duration: DurationUnit;
    }
  /**
   * Number of active subgraph requests at the time of overhead calculation
   */
  | {
      /**
       * The mode for extracting active subgraph request information
       */
      active_subgraph_requests: ActiveSubgraphRequests;
    }
  | string
  | {
      /**
       * A static value
       */
      static: AttributeValue;
    }
  /**
   * Apollo Studio operation id
   */
  | {
      /**
       * Apollo Studio operation id
       */
      studio_operation_id: boolean;
    }
  /**
   * The trace ID of the request.
   */
  | {
      /**
       * The format of the trace ID.
       */
      trace_id: TraceIdFormat;
    }
  /**
   * The context ID of the request (unique per request).
   */
  | {
      /**
       * The context ID
       */
      context_id: boolean;
    };
export type ErrorRepr =
  /**
   * The error reason
   */
  'reason';
export type OperationName =
  /**
   * The raw operation name.
   */
  | 'string'
  /**
   * A hash of the operation name.
   */
  | 'hash';
/**
 * Per-selector masking override. `Allow` shows the raw header value; `Mask`
 * always replaces it with `***MASKED***`. When unset, the selector defers to
 * the global request/response rules in `MaskingRulesMap`.
 */
export type RedactMode =
  /**
   * Always show the header value, ignoring any global masking rules.
   */
  | 'allow'
  /**
   * Always mask the header value, regardless of global rules.
   */
  | 'mask';
export type ResponseStatus =
  /**
   * The http status code.
   */
  | 'code'
  /**
   * The http status reason.
   */
  | 'reason';
export type DurationUnit =
  /**
   * Duration in milliseconds (integer)
   */
  | 'milliseconds'
  /**
   * Duration in seconds (floating point)
   */
  | 'seconds'
  /**
   * Duration in nanoseconds (integer)
   */
  | 'nanoseconds';
export type ActiveSubgraphRequests =
  /**
   * The number of active subgraph requests as a count.
   */
  | 'count'
  /**
   * Whether there are any active subgraph requests as a boolean.
   */
  | 'bool';
export type TraceIdFormat =
  /**
   * Format the Trace ID as a hexadecimal number
   *
   * (e.g. Trace ID 16 -> 00000000000000000000000000000010)
   */
  | 'hexadecimal'
  /**
   * Format the Trace ID as a hexadecimal number
   *
   * (e.g. Trace ID 16 -> 00000000000000000000000000000010)
   */
  | 'open_telemetry'
  /**
   * Format the Trace ID as a decimal number
   *
   * (e.g. Trace ID 16 -> 16)
   */
  | 'decimal'
  /**
   * Datadog
   */
  | 'datadog'
  /**
   * UUID format with dashes
   * (eg. 67e55044-10b1-426f-9247-bb680e5fe0c8)
   */
  | 'uuid';
/**
 * Configures the context
 */
export type ContextConf = boolean | NewContextConf;
/**
 * Configures the context
 */
export type NewContextConf =
  /**
   * Send all context keys to coprocessor
   */
  | 'all'
  /**
   * Send all context keys using deprecated names (from router 1.x) to coprocessor
   */
  | 'deprecated'
  /**
   * Only send the list of context keys to coprocessor
   */
  | {
      selective: string[];
    };
/**
 * Specify a condition for when an [instrument][] should be mutated or an [event][] should be triggered.
 *
 * [instrument]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/instruments
 * [event]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/events
 */
export type ConditionSupergraphSelector =
  /**
   * A condition to check a selection against a value.
   */
  | {
      eq: [SupergraphSelectorOrValue, SupergraphSelectorOrValue];
      all?: never;
      any?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be greater than the second selection.
   */
  | {
      gt: [SupergraphSelectorOrValue, SupergraphSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be less than the second selection.
   */
  | {
      lt: [SupergraphSelectorOrValue, SupergraphSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      not?: never;
    }
  /**
   * A condition to check a selection against a selector.
   */
  | {
      exists: SupergraphSelector;
      all?: never;
      any?: never;
      eq?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * All sub-conditions must be true.
   */
  | {
      all: ConditionSupergraphSelector[];
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * At least one sub-conditions must be true.
   */
  | {
      any: ConditionSupergraphSelector[];
      all?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The sub-condition must not be true
   */
  | {
      not: ConditionSupergraphSelector;
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
    }
  /**
   * Static true condition
   */
  | 'true'
  /**
   * Static false condition
   */
  | 'false';
export type SupergraphSelectorOrValue = AttributeValue | SupergraphSelector;
export type SupergraphSelector =
  | {
      /**
       * The operation name from the query.
       */
      operation_name: OperationName;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The operation kind from the query (query|mutation|subscription).
       */
      operation_kind: OperationKind;
    }
  | {
      /**
       * The graphql query.
       */
      query: Query;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The name of a graphql query variable.
       */
      query_variable: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The name of the request header.
       */
      request_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The name of the response header.
       */
      response_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  /**
   * A status from the response
   */
  | {
      /**
       * The http response status code.
       */
      response_status: ResponseStatus;
    }
  | {
      /**
       * The request context key.
       */
      request_context: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The response context key.
       */
      response_context: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The supergraph response body json path of the chunks.
       */
      response_data: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The supergraph response body json path of the chunks.
       */
      response_errors: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The name of the baggage item.
       */
      baggage: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The name of the environment variable
       */
      env: string;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | string
  | {
      /**
       * A static value
       */
      static: AttributeValue;
    }
  | {
      /**
       * Boolean set to true if the response body contains graphql error
       */
      on_graphql_error: boolean;
    }
  | {
      /**
       * Critical error if it happens
       */
      error: ErrorRepr;
    }
  /**
   * Cost attributes
   */
  | {
      /**
       * The cost value to select, one of: estimated, actual, delta.
       */
      cost: CostValue;
    }
  /**
   * Boolean returning true if it's the primary response and not events like subscription events or deferred responses
   */
  | {
      /**
       * Boolean returning true if it's the primary response and not events like subscription events or deferred responses
       */
      is_primary_response: boolean;
    }
  /**
   * The context ID of the request (unique per request).
   */
  | {
      /**
       * The context ID
       */
      context_id: boolean;
    };
export type OperationKind =
  /**
   * The raw operation kind.
   */
  'string';
export type Query =
  /**
   * The raw query kind.
   */
  | 'string'
  /**
   * The query aliases.
   */
  | 'aliases'
  /**
   * The query depth.
   */
  | 'depth'
  /**
   * The query height.
   */
  | 'height'
  /**
   * The query root fields.
   */
  | 'root_fields';
export type CostValue =
  /**
   * The estimated cost of the operation using the currently configured cost model
   */
  | 'estimated'
  /**
   * The actual cost of the operation using the currently configured cost model
   */
  | 'actual'
  /**
   * The delta between the estimated and actual cost of the operation using the currently configured cost model
   */
  | 'delta'
  /**
   * The result of the cost calculation. This is the error code returned by the cost calculation.
   */
  | 'result';
/**
 * Configuration for which body fields to send to coprocessor
 */
export type BodyConf = boolean | BodyFieldsConf;
/**
 * Specify a condition for when an [instrument][] should be mutated or an [event][] should be triggered.
 *
 * [instrument]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/instruments
 * [event]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/events
 */
export type ConditionSubgraphSelector =
  /**
   * A condition to check a selection against a value.
   */
  | {
      eq: [SubgraphSelectorOrValue, SubgraphSelectorOrValue];
      all?: never;
      any?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be greater than the second selection.
   */
  | {
      gt: [SubgraphSelectorOrValue, SubgraphSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be less than the second selection.
   */
  | {
      lt: [SubgraphSelectorOrValue, SubgraphSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      not?: never;
    }
  /**
   * A condition to check a selection against a selector.
   */
  | {
      exists: SubgraphSelector;
      all?: never;
      any?: never;
      eq?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * All sub-conditions must be true.
   */
  | {
      all: ConditionSubgraphSelector[];
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * At least one sub-conditions must be true.
   */
  | {
      any: ConditionSubgraphSelector[];
      all?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The sub-condition must not be true
   */
  | {
      not: ConditionSubgraphSelector;
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
    }
  /**
   * Static true condition
   */
  | 'true'
  /**
   * Static false condition
   */
  | 'false';
export type SubgraphSelectorOrValue = AttributeValue | SubgraphSelector;
export type SubgraphSelector =
  | {
      /**
       * The operation name from the subgraph query.
       */
      subgraph_operation_name: OperationName;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The kind of the subgraph operation (query|mutation|subscription).
       */
      subgraph_operation_kind: OperationKind;
    }
  | {
      /**
       * The subgraph name
       */
      subgraph_name: boolean;
    }
  | {
      /**
       * The graphql query to the subgraph.
       */
      subgraph_query: SubgraphQuery;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The name of a subgraph query variable.
       */
      subgraph_query_variable: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The subgraph response body json path.
       */
      subgraph_response_data: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The subgraph response body json path.
       */
      subgraph_response_errors: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The name of a subgraph request header.
       */
      subgraph_request_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The subgraph request body size.
       */
      subgraph_request_body_size: boolean;
    }
  | {
      /**
       * The name of a subgraph response header.
       */
      subgraph_response_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The subgraph http response status code.
       */
      subgraph_response_status: ResponseStatus;
    }
  | {
      /**
       * The subgraph response body size.
       */
      subgraph_response_body_size: boolean;
    }
  | {
      /**
       * The subgraph http resend count
       */
      subgraph_resend_count: boolean;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The supergraph query operation name.
       */
      supergraph_operation_name: OperationName;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The supergraph query operation kind (query|mutation|subscription).
       */
      supergraph_operation_kind: OperationKind;
    }
  | {
      /**
       * The supergraph query to the subgraph.
       */
      supergraph_query: Query;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The supergraph query variable name.
       */
      supergraph_query_variable: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The supergraph request header name.
       */
      supergraph_request_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The request context key.
       */
      request_context: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The response context key.
       */
      response_context: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * Boolean set to true if the response body contains graphql error
       */
      subgraph_on_graphql_error: boolean;
    }
  | {
      /**
       * The name of the baggage item.
       */
      baggage: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The name of the environment variable
       */
      env: string;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | string
  | {
      /**
       * A static value
       */
      static: AttributeValue;
    }
  | {
      /**
       * Critical error if it happens
       */
      error: ErrorRepr;
    }
  | {
      /**
       * Select if you want to get cache hit or cache miss
       */
      cache: CacheKind;
      /**
       * Specify the entity type on which you want the cache data. (default: all)
       */
      entity_type?: EntityType | null;
    }
  | {
      /**
       * Select if you want to get response cache hit or response cache miss
       */
      response_cache: CacheKind;
      /**
       * Specify the entity type on which you want the cache data. (default: all)
       */
      entity_type?: EntityType | null;
    }
  | {
      /**
       * Select if you want to know if it's a cache hit (all data coming from cache), miss (all data coming from subgraph) or partial_hit (not all entities are coming from cache for example)
       */
      response_cache_status: CacheStatus;
      /**
       * Specify the entity type on which you want the cache data status. (default: all)
       */
      entity_type?: EntityType | null;
    }
  | {
      /**
       * Select data you want from the computed cache control from response caching
       */
      response_cache_control: CacheControlSelector;
    }
  /**
   * The context ID of the request (unique per request).
   */
  | {
      /**
       * The context ID
       */
      context_id: boolean;
    };
export type SubgraphQuery =
  /**
   * The raw query kind.
   */
  'string';
export type CacheKind = 'hit' | 'miss';
export type EntityType = All | (string & {});
export type All = 'all';
export type CacheStatus = 'hit' | 'miss' | 'partial_hit' | 'status';
export type CacheControlSelector =
  /**
   * Returns the scope, either `public` or `private`
   */
  | 'scope'
  /**
   * Boolean to know the value of no-store
   */
  | 'no_store'
  /**
   * Value of s-maxage or max-age in cache-control
   */
  | 'max_age';
/**
 * Specify a condition for when an [instrument][] should be mutated or an [event][] should be triggered.
 *
 * [instrument]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/instruments
 * [event]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/events
 */
export type ConditionConnectorSelector =
  /**
   * A condition to check a selection against a value.
   */
  | {
      eq: [ConnectorSelectorOrValue, ConnectorSelectorOrValue];
      all?: never;
      any?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be greater than the second selection.
   */
  | {
      gt: [ConnectorSelectorOrValue, ConnectorSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be less than the second selection.
   */
  | {
      lt: [ConnectorSelectorOrValue, ConnectorSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      not?: never;
    }
  /**
   * A condition to check a selection against a selector.
   */
  | {
      exists: ConnectorSelector;
      all?: never;
      any?: never;
      eq?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * All sub-conditions must be true.
   */
  | {
      all: ConditionConnectorSelector[];
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * At least one sub-conditions must be true.
   */
  | {
      any: ConditionConnectorSelector[];
      all?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The sub-condition must not be true
   */
  | {
      not: ConditionConnectorSelector;
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
    }
  /**
   * Static true condition
   */
  | 'true'
  /**
   * Static false condition
   */
  | 'false';
export type ConnectorSelectorOrValue = AttributeValue | ConnectorSelector;
export type ConnectorSelector =
  | {
      /**
       * The subgraph name
       */
      subgraph_name: boolean;
    }
  | {
      /**
       * The connector source.
       */
      connector_source: ConnectorSource;
    }
  | {
      /**
       * The name of a connector HTTP request header.
       */
      connector_http_request_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The name of a connector HTTP response header.
       */
      connector_http_response_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The connector HTTP response status code.
       */
      connector_http_response_status: ResponseStatus;
    }
  | {
      /**
       * The connector HTTP response body size (wire bytes before decompression).
       */
      connector_http_response_body_size: boolean;
    }
  | {
      /**
       * The connector HTTP method.
       */
      connector_http_method: boolean;
    }
  | {
      /**
       * The connector URL template.
       */
      connector_url_template: boolean;
    }
  | {
      /**
       * A static value
       */
      static: AttributeValue;
    }
  | {
      /**
       * Critical error if it happens
       */
      error: ErrorRepr;
    }
  | {
      /**
       * Request mapping problems, if any
       */
      connector_request_mapping_problems: MappingProblems;
    }
  | {
      /**
       * Response mapping problems, if any
       */
      connector_response_mapping_problems: MappingProblems;
    }
  | {
      /**
       * The request context key.
       */
      request_context: string;
      /**
       * Optional default value.
       */
      default?: AttributeValue | null;
    }
  | {
      /**
       * The supergraph query operation name.
       */
      supergraph_operation_name: OperationName;
      /**
       * Optional default value.
       */
      default?: string | null;
    }
  | {
      /**
       * The supergraph query operation kind (query|mutation|subscription).
       */
      supergraph_operation_kind: OperationKind;
    }
  | {
      /**
       * Boolean set to true if the response's `is_successful` condition is false. If this is not
       * set, returns true when the response contains a non-200 status code
       */
      connector_on_response_error: boolean;
    }
  /**
   * The context ID of the request (unique per request).
   */
  | {
      /**
       * The context ID
       */
      context_id: boolean;
    };
export type ConnectorSource =
  /**
   * The name of the connector source.
   */
  'name';
export type MappingProblems =
  /**
   * String representation of all problems
   */
  | 'problems'
  /**
   * The count of mapping problems
   */
  | 'count'
  /**
   * Whether there are any mapping problems
   */
  | 'boolean';
/**
 * Algorithm for calculating the cost of an incoming query.
 */
export type StrategyConfig =
  /**
   * A simple, statically-defined cost mapping for operations and types.
   *
   * Operation costs:
   * - Mutation: 10
   * - Query: 0
   * - Subscription 0
   *
   * Type costs:
   * - Object: 1
   * - Interface: 1
   * - Union: 1
   * - Scalar: 0
   * - Enum: 0
   */
  {
    static_estimated: {
      /**
       * The assumed length of lists returned by the operation.
       */
      list_size: number;
      /**
       * The maximum cost of a query
       */
      max: number;
      /**
       * The strategy used to calculate the actual cost incurred by an operation.
       *
       * * `by_subgraph` (default) computes the cost of each subgraph response and sums them
       *   to get the total query cost.
       * * `by_response_shape` computes the cost based on the final structure of the composed
       *   response, not including any interim structures from subgraph responses that did not
       *   make it to the composed response.
       */
      actual_cost_mode?: ActualCostMode;
      /**
       * Cost control by subgraph
       *
       * @default {"all":{"list_size":null,"max":null},"subgraphs":{}}
       */
      subgraph?: SubgraphSubgraphStrategyConfigConfiguration;
    };
  };
export type ActualCostMode =
  /**
   * Computes the cost of each subgraph response and sums them to get the total query cost.
   */
  | 'by_subgraph'
  /**
   * Computes the cost based on the final structure of the composed response, not including any
   * interim structures from subgraph responses that did not make it to the composed response.
   * @deprecated
   */
  | 'by_response_shape';
/**
 * Forbid mutations configuration
 */
export type ForbidMutationsConfig = boolean;
export type Operation =
  | {
      insert: Insert;
      propagate?: never;
      remove?: never;
    }
  | {
      remove: Remove;
      insert?: never;
      propagate?: never;
    }
  | {
      propagate: Propagate;
      insert?: never;
      remove?: never;
    };
/**
 * Insert header
 */
export type Insert =
  | (InsertStatic & {
      default?: never;
      from_context?: never;
      path?: never;
    })
  | (InsertFromContext & {
      default?: never;
      path?: never;
      value?: never;
    })
  | (InsertFromBody & {
      from_context?: never;
      value?: never;
    });
/**
 * Remove header
 */
export type Remove =
  /**
   * Remove a header given a header name
   */
  | {
      /**
       * Remove a header given a header name
       *
       * @default null
       */
      named: string;
      matching?: never;
    }
  /**
   * Remove a header given a regex matching header name
   */
  | {
      /**
       * Remove a header given a regex matching against the header name
       *
       * @default null
       */
      matching: string;
      named?: never;
    };
/**
 * Propagate header
 */
export type Propagate =
  /**
   * Propagate header given a header name
   */
  | {
      /**
       * The source header name
       */
      named: string;
      /**
       * An optional target header name
       */
      rename?: string | null;
      /**
       * Default value for the header.
       */
      default?: string | null;
      matching?: never;
    }
  /**
   * Propagate header given a regex to match header name
   */
  | {
      /**
       * The regex on header name
       *
       * @default null
       */
      matching: string;
      default?: never;
      named?: never;
      rename?: never;
    };
export type ErrorMode =
  | boolean
  /**
   * Allow specific extension keys with required redact_message
   */
  | {
      /**
       * Allow specific extension keys
       */
      allow_extensions_keys: string[];
      /**
       * redact error messages for all subgraphs
       */
      redact_message: boolean;
      [k: string]: unknown | undefined;
    }
  /**
   * Deny specific extension keys with required redact_message
   */
  | {
      /**
       * Deny specific extension keys
       */
      deny_extensions_keys: string[];
      /**
       * redact error messages for all subgraphs
       */
      redact_message: boolean;
      [k: string]: unknown | undefined;
    };
export type SubgraphConfig2 =
  | boolean
  /**
   * Allow specific error extension keys for a subgraph
   */
  | {
      /**
       * Allow specific extension keys for a subgraph. Will extending global allow list or override a global deny list
       */
      allow_extensions_keys: string[];
      /**
       * Redact error messages for a subgraph
       */
      redact_message?: boolean | null;
      /**
       * Exclude specific extension keys from global allow/deny list
       *
       * @default []
       */
      exclude_global_keys?: string[];
      [k: string]: unknown | undefined;
    }
  /**
   * Deny specific error extension keys for a subgraph
   */
  | {
      /**
       * Allow specific extension keys for a subgraph. Will extending global deny list or override a global allow list
       */
      deny_extensions_keys: string[];
      /**
       * Redact error messages for a subgraph
       */
      redact_message?: boolean | null;
      /**
       * Exclude specific extension keys from global allow/deny list
       *
       * @default []
       */
      exclude_global_keys?: string[];
      [k: string]: unknown | undefined;
    }
  /**
   * Override global configuration, but don't allow or deny any new keys explicitly
   */
  | {
      /**
       * Redact error messages for a subgraph
       */
      redact_message?: boolean | null;
      /**
       * Exclude specific extension keys from global allow/deny list
       *
       * @default []
       */
      exclude_global_keys?: string[];
      [k: string]: unknown | undefined;
    };
/**
 * Subgraph URL mappings
 */
export type Conf2 =
  /**
   * Subgraph URL mappings
   */
  {
    [k: string]: string | undefined;
  };
/**
 * Per subgraph configuration for entity caching
 */
export type Ttl = string;
/**
 * Supported mode for a multipart request
 */
export type MultipartRequestMode =
  /**
   * The multipart request will not be loaded into memory and instead will
   * be streamed directly to the subgraph in the order received. This has some
   * limitations, mainly that the query _must_ be able to be streamed directly
   * to the subgraph without buffering.
   *
   * In practice, this means that certain queries will fail due to ordering of the
   * files.
   */
  'stream';
export type HeartbeatInterval = Disabled | Enabled | (string & {});
export type Disabled = 'disabled';
export type Enabled = 'enabled';
export type WebSocketProtocol =
  /**
   * The modern graphql-ws protocol. The subprotocol name is "graphql-transport-ws".
   *
   * Spec URL: https://github.com/enisdenjo/graphql-ws/blob/0c0eb499c3a0278c6d9cc799064f22c5d24d2f60/PROTOCOL.md
   */
  | 'graphql_ws'
  /**
   * The legacy subscriptions-transport-ws protocol. Confusingly, the subprotocol name is
   * "graphql-ws".
   *
   * https://github.com/apollographql/subscriptions-transport-ws/blob/36f3f6f780acc1a458b768db13fd39c65e5e6518/PROTOCOL.md
   */
  | 'graphql_transport_ws';
export type SamplerOption = number | Sampler;
export type Sampler =
  /**
   * Always sample
   */
  | 'always_on'
  /**
   * Never sample
   */
  | 'always_off';
export type Protocol = 'grpc' | 'http';
/**
 * Forward headers
 */
export type ForwardHeaders =
  /**
   * Don't send any headers
   */
  | 'none'
  /**
   * Send all headers
   */
  | 'all'
  /**
   * Send only the headers specified
   */
  | {
      /**
       * Send only the headers specified
       *
       * @default null
       */
      only: string[];
      except?: never;
    }
  /**
   * Send all headers except those specified
   */
  | {
      /**
       * Send all headers except those specified
       *
       * @default null
       */
      except: string[];
      only?: never;
    };
/**
 * Forward GraphQL variables
 */
export type ForwardValues =
  /**
   * Dont send any variables
   */
  | 'none'
  /**
   * Send all variables
   */
  | 'all'
  /**
   * Send only the variables specified
   */
  | {
      /**
       * Send only the variables specified
       *
       * @default null
       */
      only: string[];
      except?: never;
    }
  /**
   * Send all variables except those specified
   */
  | {
      /**
       * Send all variables except those specified
       *
       * @default null
       */
      except: string[];
      only?: never;
    };
/**
 * Allow some error fields to be send to Apollo Studio even when `redact` is true.
 */
export type ErrorRedactionPolicy =
  /**
   * Applies redaction to all error details.
   */
  | 'strict'
  /**
   * Modifies the `redact` setting by excluding the `extensions.code` field in errors from redaction.
   */
  | 'extended';
/**
 * Extended Open Telemetry error metrics mode
 */
export type ExtendedErrorMetricsMode =
  /**
   * Do not send extended OTLP error metrics
   */
  | 'disabled'
  /**
   * Send extended OTLP error metrics to Apollo Studio with additional dimensions [`extensions.service`, `extensions.code`].
   * If enabled, it's also recommended to enable `redaction_policy: extended` on subgraphs to send the `extensions.code` for subgraph errors.
   */
  | 'enabled';
/**
 * Apollo usage report signature normalization algorithm
 */
export type ApolloSignatureNormalizationAlgorithm =
  /**
   * Use the algorithm that matches the JavaScript-based implementation.
   */
  | 'legacy'
  /**
   * Use a new algorithm that includes input object forms, normalized aliases and variable names, and removes some
   * edge cases from the JS implementation that affected normalization.
   */
  | 'enhanced';
/**
 * Apollo usage report reference generation modes.
 */
export type ApolloMetricsReferenceMode =
  /**
   * Use the extended mode to report input object fields and enum value references as well as object fields.
   */
  | 'extended'
  /**
   * Use the standard mode that only reports referenced object fields.
   */
  | 'standard';
export type LoggingFormat =
  /**
   * Tracing subscriber https://docs.rs/tracing-subscriber/latest/tracing_subscriber/fmt/format/struct.Json.html
   */
  | {
      json: {
        /**
         * Include the timestamp with the log event. (default: true)
         *
         * @default true
         */
        display_timestamp?: boolean;
        /**
         * Include the target with the log event. (default: true)
         *
         * @default true
         */
        display_target?: boolean;
        /**
         * Include the level with the log event. (default: true)
         *
         * @default true
         */
        display_level?: boolean;
        /**
         * Include the thread_id with the log event.
         *
         * @default false
         */
        display_thread_id?: boolean;
        /**
         * Include the thread_name with the log event.
         *
         * @default false
         */
        display_thread_name?: boolean;
        /**
         * Include the filename with the log event.
         *
         * @default false
         */
        display_filename?: boolean;
        /**
         * Include the line number with the log event.
         *
         * @default false
         */
        display_line_number?: boolean;
        /**
         * Include the current span in this log event.
         *
         * @default false
         */
        display_current_span?: boolean;
        /**
         * Include all of the containing span information with the log event. (default: true)
         *
         * @default true
         */
        display_span_list?: boolean;
        /**
         * Include the resource with the log event. (default: true)
         *
         * @default true
         */
        display_resource?: boolean;
        /**
         * Include the trace id (if any) with the log event. (default: true)
         */
        display_trace_id?: DisplayTraceIdFormat;
        /**
         * Include the span id (if any) with the log event. (default: true)
         *
         * @default true
         */
        display_span_id?: boolean;
        /**
         * List of span attributes to attach to the json log object
         *
         * @default []
         */
        span_attributes?: string[];
        /**
         * Output string attribute values that contain valid JSON objects or arrays
         * as native JSON rather than quoted strings. Useful for log aggregators
         * (e.g. Splunk) that can index nested JSON fields. (default: false)
         *
         * @default false
         */
        expand_json_string_values?: boolean;
      };
      text?: never;
    }
  /**
   * Tracing subscriber https://docs.rs/tracing-subscriber/latest/tracing_subscriber/fmt/format/struct.Json.html
   */
  | 'json'
  /**
   * Tracing subscriber https://docs.rs/tracing-subscriber/latest/tracing_subscriber/fmt/format/struct.Full.html
   */
  | {
      text: {
        /**
         * Process ansi escapes (default: true)
         *
         * @default true
         */
        ansi_escape_codes?: boolean;
        /**
         * Include the timestamp with the log event. (default: true)
         *
         * @default true
         */
        display_timestamp?: boolean;
        /**
         * Include the target with the log event.
         *
         * @default false
         */
        display_target?: boolean;
        /**
         * Include the level with the log event. (default: true)
         *
         * @default true
         */
        display_level?: boolean;
        /**
         * Include the thread_id with the log event.
         *
         * @default false
         */
        display_thread_id?: boolean;
        /**
         * Include the thread_name with the log event.
         *
         * @default false
         */
        display_thread_name?: boolean;
        /**
         * Include the filename with the log event.
         *
         * @default false
         */
        display_filename?: boolean;
        /**
         * Include the line number with the log event.
         *
         * @default false
         */
        display_line_number?: boolean;
        /**
         * Include the service namespace with the log event.
         *
         * @default false
         */
        display_service_namespace?: boolean;
        /**
         * Include the service name with the log event.
         *
         * @default false
         */
        display_service_name?: boolean;
        /**
         * Include the resource with the log event.
         *
         * @default false
         */
        display_resource?: boolean;
        /**
         * Include the current span in this log event. (default: true)
         *
         * @default true
         */
        display_current_span?: boolean;
        /**
         * Include all of the containing span information with the log event. (default: true)
         *
         * @default true
         */
        display_span_list?: boolean;
        /**
         * Include the trace id (if any) with the log event. (default: false)
         */
        display_trace_id?: DisplayTraceIdFormat;
        /**
         * Include the span id (if any) with the log event. (default: false)
         *
         * @default false
         */
        display_span_id?: boolean;
      };
      json?: never;
    }
  /**
   * Tracing subscriber https://docs.rs/tracing-subscriber/latest/tracing_subscriber/fmt/format/struct.Full.html
   */
  | 'text';
export type DisplayTraceIdFormat = TraceIdFormat | boolean;
export type MetricAggregation =
  /**
   * An aggregation that summarizes a set of measurements as an histogram with
   * explicitly defined buckets.
   */
  | {
      histogram: {
        buckets: number[];
      };
    }
  /**
   * Simply drop the metrics matching this view
   */
  | 'drop';
export type Temporality =
  /**
   * Export cumulative metrics.
   */
  | 'cumulative'
  /**
   * Export delta metrics. `Delta` should be used when exporting to DataDog Agent.
   */
  | 'delta';
export type ResourceSelectorConfig =
  /**
   * Export all resource attributes with every metrics.
   */
  | 'all'
  /**
   * Do not export any resource attributes with every metrics.
   */
  | 'none';
export type UriEndpoint = string;
export type StandardEventConfigRouterSelector =
  | EventLevelConfig
  | {
      level: EventLevelConfig;
      condition: ConditionRouterSelector;
      [k: string]: unknown | undefined;
    };
/**
 * Log level configuration for events. Use "off" to not log the event, or a level name to log the
 * event at that level and above.
 */
export type EventLevelConfig = 'info' | 'warn' | 'error' | 'off';
/**
 * When to trigger the event.
 */
export type EventOn =
  /**
   * Log the event on request
   */
  | 'request'
  /**
   * Log the event on response
   */
  | 'response'
  /**
   * Log the event on every chunks in the response
   */
  | 'event_response'
  /**
   * Log the event on error
   */
  | 'error';
export type StandardAttribute =
  | boolean
  | {
      alias: string;
    };
export type StandardEventConfigSupergraphSelector =
  | EventLevelConfig
  | {
      level: EventLevelConfig;
      condition: ConditionSupergraphSelector;
      [k: string]: unknown | undefined;
    };
export type StandardEventConfigSubgraphSelector =
  | EventLevelConfig
  | {
      level: EventLevelConfig;
      condition: ConditionSubgraphSelector;
      [k: string]: unknown | undefined;
    };
export type StandardEventConfigConnectorSelector =
  | EventLevelConfig
  | {
      level: EventLevelConfig;
      condition: ConditionConnectorSelector;
      [k: string]: unknown | undefined;
    };
/**
 * Span mode to create new or deprecated spans
 */
export type SpanMode =
  /**
   * Keep the request span as root span and deprecated attributes. This option will eventually removed.
   */
  | 'deprecated'
  /**
   * Use new OpenTelemetry spec compliant span attributes or preserve existing. This will be the default in future.
   */
  | 'spec_compliant';
export type DefaultAttributeRequirementLevel =
  /**
   * No default attributes set on spans, you have to set it one by one in the configuration to enable some attributes
   */
  | 'none'
  /**
   * Attributes that are marked as required in otel semantic conventions and apollo documentation will be included (default)
   */
  | 'required'
  /**
   * Attributes that are marked as required or recommended in otel semantic conventions and apollo documentation will be included
   */
  | 'recommended';
export type ConditionalRouterSelector =
  | RouterSelector
  | {
      condition?: ConditionRouterSelector;
      [k: string]: unknown | undefined;
    };
export type ConditionalSupergraphSelector =
  | SupergraphSelector
  | {
      condition?: ConditionSupergraphSelector;
      [k: string]: unknown | undefined;
    };
export type ConditionalSubgraphSelector =
  | SubgraphSelector
  | {
      condition?: ConditionSubgraphSelector;
      [k: string]: unknown | undefined;
    };
export type ConditionalConnectorSelector =
  | ConnectorSelector
  | {
      condition?: ConditionConnectorSelector;
      [k: string]: unknown | undefined;
    };
export type ConditionalHttpClientSelector =
  | HttpClientSelector
  | {
      condition?: ConditionHttpClientSelector;
      [k: string]: unknown | undefined;
    };
export type HttpClientSelector =
  /**
   * A header from the HTTP request
   */
  | {
      /**
       * The name of the request header.
       */
      request_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
      response_header?: never;
    }
  /**
   * A header from the HTTP response
   */
  | {
      /**
       * The name of the response header.
       */
      response_header: string;
      /**
       * Optional redaction pattern.
       */
      redact?: RedactMode | null;
      /**
       * Optional default value.
       */
      default?: string | null;
      request_header?: never;
    };
/**
 * Specify a condition for when an [instrument][] should be mutated or an [event][] should be triggered.
 *
 * [instrument]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/instruments
 * [event]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/events
 */
export type ConditionHttpClientSelector =
  /**
   * A condition to check a selection against a value.
   */
  | {
      eq: [HttpClientSelectorOrValue, HttpClientSelectorOrValue];
      all?: never;
      any?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be greater than the second selection.
   */
  | {
      gt: [HttpClientSelectorOrValue, HttpClientSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be less than the second selection.
   */
  | {
      lt: [HttpClientSelectorOrValue, HttpClientSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      not?: never;
    }
  /**
   * A condition to check a selection against a selector.
   */
  | {
      exists: HttpClientSelector;
      all?: never;
      any?: never;
      eq?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * All sub-conditions must be true.
   */
  | {
      all: ConditionHttpClientSelector[];
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * At least one sub-conditions must be true.
   */
  | {
      any: ConditionHttpClientSelector[];
      all?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The sub-condition must not be true
   */
  | {
      not: ConditionHttpClientSelector;
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
    }
  /**
   * Static true condition
   */
  | 'true'
  /**
   * Static false condition
   */
  | 'false';
export type HttpClientSelectorOrValue = AttributeValue | HttpClientSelector;
export type StandardInstrumentExtendedRouterAttributesWithRouterSelector =
  | null
  | boolean
  | {
      attributes: ExtendedRouterAttributesWithRouterSelector;
    };
export type StandardInstrumentActiveRequestsAttributes =
  | null
  | boolean
  | {
      attributes: ActiveRequestsAttributes;
    };
export type StandardInstrumentExtendedRouterOverheadAttributesWithRouterSelector =
  | null
  | boolean
  | {
      attributes: ExtendedRouterOverheadAttributesWithRouterSelector;
    };
export type StandardInstrumentExtendedSubscriptionsTerminatedAttributesWithRouterSelector =
  | null
  | boolean
  | {
      attributes: ExtendedSubscriptionsTerminatedAttributesWithRouterSelector;
    };
export type InstrumentType =
  /**
   * A monotonic counter https://opentelemetry.io/docs/specs/otel/metrics/data-model/#sums
   */
  | 'counter'
  /**
   * A histogram https://opentelemetry.io/docs/specs/otel/metrics/data-model/#histogram
   */
  | 'histogram';
export type RouterValue = Standard | RouterSelector;
export type Standard = 'duration' | 'unit';
export type StandardInstrumentExtendedSupergraphAttributesWithSupergraphSelector =
  | null
  | boolean
  | {
      attributes: ExtendedSupergraphAttributesWithSupergraphSelector;
    };
export type SupergraphValue = Standard | Event5 | SupergraphSelector;
export type Event5 =
  /**
   * For every supergraph response payload (including subscription events and defer events)
   */
  | 'event_duration'
  /**
   * For every supergraph response payload (including subscription events and defer events)
   */
  | 'event_unit'
  /**
   * For every supergraph response payload (including subscription events and defer events)
   */
  | {
      event_custom: SupergraphSelector;
    };
export type StandardInstrumentExtendedSubgraphAttributesWithSubgraphSelector =
  | null
  | boolean
  | {
      attributes: ExtendedSubgraphAttributesWithSubgraphSelector;
    };
export type SubgraphValue = Standard | SubgraphSelector;
export type StandardInstrumentExtendedConnectorAttributesWithConnectorSelector =
  | null
  | boolean
  | {
      attributes: ExtendedConnectorAttributesWithConnectorSelector;
    };
export type ConnectorValue = Standard | ConnectorSelector;
export type StandardInstrumentExtendedGraphQLAttributesWithGraphQLSelector =
  | null
  | boolean
  | {
      attributes: ExtendedGraphQLAttributesWithGraphQLSelector;
    };
export type GraphQLSelector =
  /**
   * If the field is a list, the length of the list
   */
  | {
      list_length: ListLength;
      default?: never;
      field_name?: never;
      field_type?: never;
      operation_name?: never;
      static?: never;
      type_name?: never;
    }
  /**
   * The GraphQL field name
   */
  | {
      field_name: FieldName;
      default?: never;
      field_type?: never;
      list_length?: never;
      operation_name?: never;
      static?: never;
      type_name?: never;
    }
  /**
   * The GraphQL field type
   */
  | {
      field_type: FieldType;
      default?: never;
      field_name?: never;
      list_length?: never;
      operation_name?: never;
      static?: never;
      type_name?: never;
    }
  /**
   * The GraphQL type name
   */
  | {
      type_name: TypeName;
      default?: never;
      field_name?: never;
      field_type?: never;
      list_length?: never;
      operation_name?: never;
      static?: never;
    }
  | {
      /**
       * The operation name from the query.
       */
      operation_name: OperationName;
      /**
       * Optional default value.
       */
      default?: string | null;
      field_name?: never;
      field_type?: never;
      list_length?: never;
      static?: never;
      type_name?: never;
    }
  | {
      /**
       * A static value
       */
      static: AttributeValue;
      default?: never;
      field_name?: never;
      field_type?: never;
      list_length?: never;
      operation_name?: never;
      type_name?: never;
    };
export type ListLength =
  /**
   * The length of the list
   */
  'value';
export type FieldName =
  /**
   * The GraphQL field name
   */
  'string';
export type FieldType =
  /**
   * The GraphQL field name
   */
  | 'name'
  /**
   * The GraphQL field type
   * - `bool`
   * - `number`
   * - `scalar`
   * - `object`
   * - `list`
   */
  | 'type';
export type TypeName =
  /**
   * The GraphQL type name
   */
  'string';
export type GraphQLValue = StandardUnit | GraphQLSelector;
export type StandardUnit = 'unit';
/**
 * Specify a condition for when an [instrument][] should be mutated or an [event][] should be triggered.
 *
 * [instrument]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/instruments
 * [event]: https://www.apollographql.com/docs/graphos/routing/observability/telemetry/instrumentation/events
 */
export type ConditionGraphQLSelector =
  /**
   * A condition to check a selection against a value.
   */
  | {
      eq: [GraphQLSelectorOrValue, GraphQLSelectorOrValue];
      all?: never;
      any?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be greater than the second selection.
   */
  | {
      gt: [GraphQLSelectorOrValue, GraphQLSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The first selection must be less than the second selection.
   */
  | {
      lt: [GraphQLSelectorOrValue, GraphQLSelectorOrValue];
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      not?: never;
    }
  /**
   * A condition to check a selection against a selector.
   */
  | {
      exists: GraphQLSelector;
      all?: never;
      any?: never;
      eq?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * All sub-conditions must be true.
   */
  | {
      all: ConditionGraphQLSelector[];
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * At least one sub-conditions must be true.
   */
  | {
      any: ConditionGraphQLSelector[];
      all?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
      not?: never;
    }
  /**
   * The sub-condition must not be true
   */
  | {
      not: ConditionGraphQLSelector;
      all?: never;
      any?: never;
      eq?: never;
      exists?: never;
      gt?: never;
      lt?: never;
    }
  /**
   * Static true condition
   */
  | 'true'
  /**
   * Static false condition
   */
  | 'false';
export type GraphQLSelectorOrValue = AttributeValue | GraphQLSelector;
export type StandardInstrumentExtendedCacheAttributesWithSubgraphSelector =
  | null
  | boolean
  | {
      attributes: ExtendedCacheAttributesWithSubgraphSelector;
    };
export type Compression =
  /**
   * gzip
   */
  | 'gzip'
  /**
   * deflate
   */
  | 'deflate'
  /**
   * brotli
   */
  | 'br'
  /**
   * identity
   */
  | 'identity';
export type BatchingMode =
  /**
   * batch_http_link
   */
  'batch_http_link';
/**
 * What the router does when the joined `Cache-Tag`/invalidation-labels header value would
 * exceed `max_bytes`. See `CdnInvalidationConfig::experimental_on_overflow`.
 */
export type OverflowBehavior =
  /**
   * Pack the header coarsest-first (subgraph, then type, then tag) and drop whatever doesn't
   * fit, finest-grained first, so an oversized response still gets a usable, if partial,
   * header.
   */
  | 'truncate'
  /**
   * Omit the header entirely rather than send a partial one. Note: this does not drop the
   * `Cache-Control` header, so the response is still cached — this option is only useful
   * paired with a CDN-side rule that treats a missing invalidation-labels header as a signal
   * to bypass caching for that response (e.g. Cloudflare response rules setting `no-store`
   * when the header is absent).
   */
  | 'drop';

/**
 * The configuration for the router.
 *
 * Can be created through `serde::Deserialize` from various formats,
 * or inline in Rust code with `serde_json::json!` and `serde_json::from_value`.
 */
export interface Configuration {
  /**
   * Reload configuration
   *
   * @default {"max_retries":5,"retry_delay":{"secs":10,"nanos":0}}
   */
  reload?: Reload;
  health_check?: HealthCheckConfig;
  /**
   * Sandbox configuration
   *
   * @default {"enabled":false}
   */
  sandbox?: Sandbox;
  /**
   * Homepage configuration
   *
   * @default {"enabled":true,"graph_ref":null}
   */
  homepage?: Homepage;
  /**
   * Configuration for the server
   *
   * @default {"http":{"header_read_timeout":{"secs":10,"nanos":0},"tls_handshake_timeout":{"secs":10,"nanos":0}}}
   */
  server?: Server;
  /**
   * Configuration for the supergraph
   */
  supergraph?: Supergraph;
  /**
   * Cross origin request headers.
   */
  cors?: Cors;
  tls?: Tls;
  /**
   * Configures automatic persisted queries
   */
  apq?: Apq;
  /**
   * Configures managed persisted queries
   */
  persisted_queries?: PersistedQueries;
  limits?: LimitsConfig;
  /**
   * Configuration for chaos testing, trying to reproduce bugs that require uncommon conditions.
   * You probably don’t want this in production!
   *
   * @default {"force_schema_reload":null,"force_config_reload":null}
   */
  experimental_chaos?: Config;
  /**
   * Plugin configuration
   *
   * @default null
   */
  plugins?: Plugins;
  authentication?: AuthenticationConfig;
  authorization?: AuthorizationConfig;
  connectors?: ConnectorsConfig;
  coprocessor?: CoprocessorConfig;
  csrf?: CSRFConfig;
  demand_control?: DemandControlConfig;
  enhanced_client_awareness?: Config4;
  experimental_diagnostics?: Config5;
  fleet_detector?: Conf;
  forbid_mutations?: ForbidMutationsConfig;
  headers?: HeadersConfig;
  include_subgraph_errors?: IncludeSubgraphErrorsConfig;
  license_enforcement?: LicenseEnforcementConfig;
  override_subgraph_url?: Conf2;
  preview_entity_cache?: Config6;
  preview_file_uploads?: FileUploadsConfig;
  progressive_override?: Config4;
  rhai?: RhaiConfig;
  subscription?: SubscriptionConfig;
  telemetry?: TelemetryConfig;
  traffic_shaping?: TrafficShapingConfig;
  /**
   * Batching configuration.
   *
   * @default {"enabled":false,"mode":"batch_http_link","subgraph":null,"maximum_size":null}
   */
  batching?: Batching;
  /**
   * Type conditioned fetching configuration.
   *
   * @default false
   */
  experimental_type_conditioned_fetching?: boolean;
  /**
   * When enabled for specific subgraphs, orphan errors (those without a valid
   * `_entities` path) are assigned to the nearest non-array ancestor in the
   * response path, preventing them from being duplicated across every array
   * element.
   *
   * @default {"all":{"enabled":false},"subgraphs":{}}
   */
  experimental_hoist_orphan_errors?: SubgraphHoistOrphanErrorsConfiguration;
  experimental_mock_subgraphs?: {
    [k: string]: SubgraphConfig | undefined;
  };
  response_cache?: Config8;
}
/**
 * Configuration for router reload behavior.
 */
export interface Reload {
  /**
   * Maximum number of automatic retry attempts when a reload fails.
   * `0` disables automatic retries entirely.
   * `null` allows unlimited retries.
   * Defaults to 5 — an arbitrary but conservative limit to prevent a
   * bad publish from causing endless reload attempts.
   *
   * @default 5
   */
  max_retries?: number | null;
  /**
   * Base delay between retry attempts. A random jitter of up to 25% is
   * added automatically to spread retries across router instances.
   *
   * @default {"secs":10,"nanos":0}
   */
  retry_delay?: string;
}
/**
 * Configuration options pertaining to the health component.
 */
export interface HealthCheckConfig {
  /**
   * The socket address and port to listen on
   * Defaults to 127.0.0.1:8088
   *
   * @default "127.0.0.1:8088"
   */
  listen?: ListenAddr;
  /**
   * Set to false to disable the health check
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * Optionally set a custom healthcheck path
   * Defaults to /health
   *
   * @default "/health"
   */
  path?: string;
  /**
   * Optionally specify readiness configuration
   *
   * @default {"interval":{"sampling":"5s","unready":null},"allowed":100}
   */
  readiness?: ReadinessConfig;
}
/**
 * Configuration options pertaining to the readiness health sub-component.
 */
export interface ReadinessConfig {
  /**
   * The readiness interval configuration
   *
   * @default {"sampling":"5s","unready":null}
   */
  interval?: ReadinessIntervalConfig;
  /**
   * How many rejections are allowed in an interval (default: 100)
   * If this number is exceeded, the router will start to report unready.
   *
   * @default 100
   */
  allowed?: number;
}
/**
 * Configuration options pertaining to the readiness health interval sub-component.
 */
export interface ReadinessIntervalConfig {
  /**
   * The sampling interval (default: 5s)
   *
   * @default "0s"
   */
  sampling?: string | null;
  /**
   * The unready interval (default: 2 * sampling interval)
   *
   * @default null
   */
  unready?: string | null;
}
/**
 * Configuration options pertaining to the sandbox page.
 */
export interface Sandbox {
  /**
   * Set to true to enable sandbox
   *
   * @default false
   */
  enabled?: boolean;
}
/**
 * Configuration options pertaining to the home page.
 */
export interface Homepage {
  /**
   * Set to false to disable the homepage
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * Graph reference
   * This will allow you to redirect from the Apollo Router landing page back to Apollo Studio Explorer
   *
   * @default null
   */
  graph_ref?: string | null;
}
export interface Server {
  /**
   * The server http configuration
   *
   * @default {"header_read_timeout":{"secs":10,"nanos":0},"tls_handshake_timeout":{"secs":10,"nanos":0}}
   */
  http?: ServerHttpConfig;
}
/**
 * Configuration for HTTP
 */
export interface ServerHttpConfig {
  /**
   * Header read timeout in human-readable format; defaults to 10s
   *
   * @default {"secs":10,"nanos":0}
   */
  header_read_timeout?: string;
  /**
   * TLS handshake timeout in human-readable format; defaults to 10s
   *
   * @default {"secs":10,"nanos":0}
   */
  tls_handshake_timeout?: string;
}
/**
 * Configuration options pertaining to the supergraph server component.
 */
export interface Supergraph {
  /**
   * The socket address and port to listen on
   * Defaults to 127.0.0.1:4000
   *
   * @default "127.0.0.1:4000"
   */
  listen?: ListenAddr;
  /**
   * The timeout for shutting down connections during a router shutdown or a schema reload.
   *
   * @default {"secs":60,"nanos":0}
   */
  connection_shutdown_timeout?: string;
  /**
   * The HTTP path on which GraphQL requests will be served.
   * default: "/"
   *
   * @default "/"
   */
  path?: string;
  /**
   * Enable introspection
   * Default: false
   *
   * @default false
   */
  introspection?: boolean;
  /**
   * Redact query validation errors to prevent potential information disclosure about the schema structure.
   * When enabled, detailed validation errors are replaced with a generic "invalid query" message.
   * Default: false
   *
   * @default false
   */
  redact_query_validation_errors?: boolean;
  /**
   * Enable QP generation of fragments for subgraph requests
   * Default: true
   *
   * @default true
   */
  generate_query_fragments?: boolean;
  /**
   * Set to false to disable defer support
   *
   * @default true
   */
  defer_support?: boolean;
  /**
   * Query planning options
   */
  query_planning?: QueryPlanning;
  /**
   * abort request handling when the client drops the connection.
   * Default: false.
   * When set to true, some parts of the request pipeline like telemetry will not work properly,
   * but request handling will stop immediately when the client connection is closed.
   *
   * @default false
   */
  early_cancel?: boolean;
  /**
   * Enable errors generated during response reformatting and result coercion to be returned in
   * responses.
   * Default: false
   * All subgraph responses are checked and corrected to ensure alignment with the schema and
   * query. When enabled, misaligned values will generate errors which are included in errors
   * array in the response.
   *
   * @default false
   */
  enable_result_coercion_errors?: boolean;
  /**
   * Log a message if the client closes the connection before the response is sent.
   * Default: false.
   *
   * @default false
   */
  experimental_log_on_broken_pipe?: boolean;
  /**
   * Determines how to handle queries which include additional fields of an input object.
   * - `enforce` (default): rejects query
   * - `measure`: permits query and the logs unknown fields
   *
   * @default "enforce"
   */
  strict_variable_validation?: Mode;
}
/**
 * Query planning cache configuration
 */
export interface QueryPlanning {
  /**
   * Cache configuration
   *
   * @default {"in_memory":{"limit":512},"redis":null}
   */
  cache?: QueryPlanCache;
  /**
   * Warms up the cache on reloads by running the query plan over
   * a list of the most used queries (from the in memory cache)
   * Configures the number of queries warmed up. Defaults to 1/3 of
   * the in memory cache
   *
   * @default null
   */
  warmed_up_queries?: number | null;
  /**
   * Sets a limit to the number of generated query plans.
   * The planning process generates many different query plans as it
   * explores the graph, and the list can grow large. By using this
   * limit, we prevent that growth and still get a valid query plan,
   * but it may not be the optimal one.
   *
   * The default limit is set to 10000, but it may change in the future
   *
   * @default null
   */
  experimental_plans_limit?: number | null;
  /**
   * Before creating query plans, for each path of fields in the query we compute all the
   * possible options to traverse that path via the subgraphs. Multiple options can arise because
   * fields in the path can be provided by multiple subgraphs, and abstract types (i.e. unions
   * and interfaces) returned by fields sometimes require the query planner to traverse through
   * each constituent object type. The number of options generated in this computation can grow
   * large if the schema or query are sufficiently complex, and that will increase the time spent
   * planning.
   *
   * This config allows specifying a per-path limit to the number of options considered. If any
   * path's options exceeds this limit, query planning will abort and the operation will fail.
   *
   * The default value is None, which specifies no limit.
   *
   * @default null
   */
  experimental_paths_limit?: number | null;
  /**
   * If cache warm up is configured, this will allow the router to keep a query plan created with
   * the old schema, if it determines that the schema update does not affect the corresponding query
   *
   * @default false
   */
  experimental_reuse_query_plans?: boolean;
  /**
   * Configures cooperative cancellation of query planning
   *
   * See [`CooperativeCancellation`] for more details.
   *
   * @default {"enabled":true,"mode":"measure","timeout":null,"memory_limit":null}
   */
  experimental_cooperative_cancellation?: CooperativeCancellation;
}
/**
 * Cache configuration
 */
export interface QueryPlanCache {
  /**
   * Configures the in memory cache (always active)
   *
   * @default {"limit":512}
   */
  in_memory?: InMemoryCache;
  /**
   * Configures and activates the Redis cache
   *
   * @default null
   */
  redis?: QueryPlanRedisCache | null;
}
/**
 * In memory cache configuration
 */
export interface InMemoryCache {
  /**
   * Number of entries in the Least Recently Used cache
   */
  limit: number;
}
/**
 * Redis cache configuration
 */
export interface QueryPlanRedisCache {
  /**
   * List of URLs to the Redis cluster
   */
  urls: string[];
  /**
   * Redis username if not provided in the URLs. This field takes precedence over the username in the URL
   */
  username?: string | null;
  /**
   * Redis password if not provided in the URLs. This field takes precedence over the password in the URL
   */
  password?: string | null;
  /**
   * Redis request timeout (default: 500ms)
   *
   * @default {"secs":0,"nanos":0}
   */
  timeout?: string | null;
  /**
   * TTL for entries
   *
   * @default {"secs":2592000,"nanos":0}
   */
  ttl?: string | null;
  /**
   * namespace used to prefix Redis keys
   */
  namespace?: string | null;
  /**
   * TLS client configuration
   *
   * @default null
   */
  tls?: TlsClient | null;
  /**
   * Prevents the router from starting if it cannot connect to Redis
   *
   * @default false
   */
  required_to_start?: boolean;
  /**
   * When a TTL is set on a key, reset it when reading the data from that key
   *
   * @default true
   */
  reset_ttl?: boolean;
  /**
   * The size of the Redis connection pool
   *
   * @default 1
   */
  pool_size?: number;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface TlsClient {
  /**
   * list of certificate authorities in PEM format
   *
   * @default null
   */
  certificate_authorities?: string | null;
  /**
   * client certificate authentication
   *
   * @default null
   */
  client_authentication?: TlsClientAuth | null;
}
/**
 * TLS client authentication
 */
export interface TlsClientAuth {
  /**
   * list of certificates in PEM format
   */
  certificate_chain: string;
  /**
   * key in PEM format
   */
  key: string;
}
export interface CooperativeCancellation {
  /**
   * When true, cooperative cancellation is enabled.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * When enabled, this sets whether the router will cancel query planning or
   * merely emit a metric when it would have happened.
   *
   * @default "measure"
   */
  mode?: Mode;
  /**
   * Enable timeout for query planning.
   *
   * @default null
   */
  timeout?: string | null;
  /**
   * Enable memory limit for query planning.
   *
   * @default null
   */
  memory_limit?: string | null;
}
/**
 * Cross origin request configuration.
 */
export interface Cors {
  /**
   * Set to true to allow any origin. Defaults to false. This is the only way to allow Origin: null.
   *
   * @default false
   */
  allow_any_origin?: boolean;
  /**
   * Set to true to add the `Access-Control-Allow-Credentials` header.
   *
   * @default false
   */
  allow_credentials?: boolean;
  /**
   * The headers to allow.
   *
   * If this value is not set, the router will mirror client's `Access-Control-Request-Headers`.
   *
   * Note that if you set headers here,
   * you also want to have a look at your `CSRF` plugins configuration,
   * and make sure you either:
   * - accept `x-apollo-operation-name` AND / OR `apollo-require-preflight`
   * - defined `csrf` required headers in your yml configuration, as shown in the
   *   `examples/cors-and-csrf/custom-headers.router.yaml` files.
   *
   * @default []
   */
  allow_headers?: string[];
  /**
   * Which response headers should be made available to scripts running in the browser,
   * in response to a cross-origin request.
   *
   * @default null
   */
  expose_headers?: string[] | null;
  /**
   * Allowed request methods. See module documentation for default behavior.
   *
   * @default ["GET","POST","OPTIONS"]
   */
  methods?: string[];
  /**
   * The `Access-Control-Max-Age` header value in time units
   *
   * @default null
   */
  max_age?: string;
  /**
   * The origin(s) to allow requests from. The router matches request origins against policies
   * in order, first by exact match, then by regex. See module documentation for default behavior.
   */
  policies?: Policy[] | null;
}
/**
 * Configuration for a specific set of origins
 */
export interface Policy {
  /**
   * Set to true to add the `Access-Control-Allow-Credentials` header for these origins
   *
   * @default null
   */
  allow_credentials?: boolean | null;
  /**
   * The headers to allow for these origins
   *
   * @default []
   */
  allow_headers?: string[];
  /**
   * Which response headers should be made available to scripts running in the browser
   *
   * @default []
   */
  expose_headers?: string[];
  /**
   * Regex patterns to match origins against.
   *
   * @default []
   */
  match_origins?: string[];
  /**
   * The `Access-Control-Max-Age` header value in time units
   *
   * @default null
   */
  max_age?: string;
  /**
   * Allowed request methods for these origins.
   *
   * @default null
   */
  methods?: string[] | null;
  /**
   * The origins to allow requests from.
   *
   * @default ["https://studio.apollographql.com"]
   */
  origins?: string[];
  /**
   * When `Some`, the `Access-Control-Allow-Private-Network` header will be added as well as the
   * respective headers contained within the policy.
   *
   * @default null
   */
  private_network_access?: PrivateNetworkAccessPolicy | null;
}
export interface PrivateNetworkAccessPolicy {
  /**
   * When specified, the `Private-Network-Access-ID` header will be added with the given ID.
   * The ID must be a 48-bit value presented as 6 hexadecimal bytes separated by colons, e.g.
   * `01:23:45:67:89:0A`.
   *
   * @default null
   */
  access_id?: string | null;
  /**
   * When `Some`, the `Private-Network-Access-Name` header will be added with the given name.
   * The name can be at most 248 UTF-8 code units and match a RegEx equivalent to the ECMAScript
   * RegEx `/^[a-z0-9_-.]+$/.`
   *
   * @default null
   */
  access_name?: string | null;
}
/**
 * TLS related configuration options.
 */
export interface Tls {
  /**
   * TLS server configuration
   *
   * This will affect the GraphQL endpoint and any other endpoint targeting the same listen address.
   *
   * @default null
   */
  supergraph?: TlsSupergraph | null;
  /**
   * Outgoing TLS configuration to subgraphs.
   *
   * @default {"all":{"certificate_authorities":null,"client_authentication":null},"subgraphs":{}}
   */
  subgraph?: SubgraphTlsClientConfiguration;
  /**
   * Outgoing TLS configuration to Apollo Connectors.
   *
   * @default {"sources":{},"all":{"certificate_authorities":null,"client_authentication":null}}
   */
  connector?: ConnectorTlsClientConfiguration;
}
/**
 * Configuration options pertaining to the supergraph server component.
 */
export interface TlsSupergraph {
  /**
   * server certificate in PEM format
   */
  certificate: string;
  /**
   * server key in PEM format
   */
  key: string;
  /**
   * list of certificate authorities in PEM format
   */
  certificate_chain: string;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphTlsClientConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"certificate_authorities":null,"client_authentication":null}
   */
  all?: TlsClient;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: TlsClient | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface ConnectorTlsClientConfiguration {
  /**
   * Map of subgraph_name.connector_source_name to configuration
   *
   * @default {}
   */
  sources?: {
    [k: string]: TlsClient | undefined;
  };
  /**
   * Options applying to all sources
   *
   * @default {"certificate_authorities":null,"client_authentication":null}
   */
  all?: TlsClient;
  [k: string]: unknown | undefined;
}
/**
 * Automatic Persisted Queries (APQ) configuration
 */
export interface Apq {
  /**
   * Activates Automatic Persisted Queries (enabled by default)
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * @default {"cache":{"in_memory":{"limit":512},"redis":null}}
   */
  router?: Router;
  /**
   * @default {"all":{"enabled":false},"subgraphs":{}}
   */
  subgraph?: SubgraphSubgraphApqConfiguration;
}
/**
 * Router level (APQ) configuration
 */
export interface Router {
  /**
   * @default {"in_memory":{"limit":512},"redis":null}
   */
  cache?: Cache;
}
/**
 * Cache configuration
 */
export interface Cache {
  /**
   * Configures the in memory cache (always active)
   *
   * @default {"limit":512}
   */
  in_memory?: InMemoryCache;
  /**
   * Configures and activates the Redis cache
   *
   * @default null
   */
  redis?: RedisCache | null;
}
/**
 * Redis cache configuration
 */
export interface RedisCache {
  /**
   * List of URLs to the Redis cluster
   */
  urls: string[];
  /**
   * Redis username if not provided in the URLs. This field takes precedence over the username in the URL
   */
  username?: string | null;
  /**
   * Redis password if not provided in the URLs. This field takes precedence over the password in the URL
   */
  password?: string | null;
  /**
   * Redis request timeout (default: 500ms)
   *
   * @default {"secs":0,"nanos":0}
   */
  timeout?: string | null;
  /**
   * TTL for entries
   *
   * @default null
   */
  ttl?: string | null;
  /**
   * namespace used to prefix Redis keys
   */
  namespace?: string | null;
  /**
   * TLS client configuration
   *
   * @default null
   */
  tls?: TlsClient | null;
  /**
   * Prevents the router from starting if it cannot connect to Redis
   *
   * @default false
   */
  required_to_start?: boolean;
  /**
   * When a TTL is set on a key, reset it when reading the data from that key
   *
   * @default true
   */
  reset_ttl?: boolean;
  /**
   * The size of the Redis connection pool
   *
   * @default 1
   */
  pool_size?: number;
  /**
   * Interval for collecting Redis metrics (default: 1s)
   *
   * @default {"secs":0,"nanos":0}
   */
  metrics_interval?: string | null;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphSubgraphApqConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"enabled":false}
   */
  all?: SubgraphApq;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: SubgraphApq | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Subgraph level Automatic Persisted Queries (APQ) configuration
 */
export interface SubgraphApq {
  /**
   * Enable
   *
   * @default false
   */
  enabled?: boolean;
}
/**
 * Persisted Queries (PQ) configuration
 */
export interface PersistedQueries {
  /**
   * Activates Persisted Queries (disabled by default)
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Enabling this field configures the router to log any freeform GraphQL request that is not in the persisted query list
   *
   * @default false
   */
  log_unknown?: boolean;
  /**
   * Restricts execution of operations that are not found in the Persisted Query List
   *
   * @default {"enabled":false,"require_id":false}
   */
  safelist?: PersistedQueriesSafelist;
  /**
   * Experimental feature to prewarm the query plan cache with persisted queries
   *
   * @default {"on_startup":false,"on_reload":true}
   */
  experimental_prewarm_query_plan_cache?: PersistedQueriesPrewarmQueryPlanCache;
  /**
   * Enables using a local copy of the persisted query manifest to safelist operations
   *
   * @default null
   */
  local_manifests?: string[] | null;
  /**
   * Enables hot reloading of the local persisted query manifests
   *
   * @default false
   */
  hot_reload?: boolean;
}
/**
 * Persisted Queries (PQ) Safelisting configuration
 */
export interface PersistedQueriesSafelist {
  /**
   * Enables using the persisted query list as a safelist (disabled by default)
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Enabling this field configures the router to reject any request that does not include the persisted query ID
   *
   * @default false
   */
  require_id?: boolean;
}
/**
 * Persisted Queries (PQ) query plan cache prewarm configuration
 */
export interface PersistedQueriesPrewarmQueryPlanCache {
  /**
   * Enabling this field uses the persisted query list to pre-warm the query planner cache on startup (disabled by default)
   *
   * @default false
   */
  on_startup?: boolean;
  /**
   * Enabling this field uses the persisted query list to pre-warm the query planner cache on schema and config changes (enabled by default)
   *
   * @default true
   */
  on_reload?: boolean;
}
/**
 * Configuration for operation limits, parser limits, HTTP limits, etc.
 */
export interface LimitsConfig {
  /**
   * Limits that apply to inbound requests to the router.
   */
  router?: RouterLimitsConfig;
  /**
   * Limits that apply to outbound subgraph responses.
   *
   * @default {"all":{"http_max_response_size":null},"subgraphs":{}}
   */
  subgraph?: SubgraphSubgraphLimitsConfiguration;
  /**
   * Limits that apply to outbound connector responses.
   *
   * @default {"sources":{},"all":{"http_max_response_size":null}}
   */
  connector?: ConnectorConnectorLimitsConfiguration;
}
/**
 * Limits that apply to inbound requests to the router.
 */
export interface RouterLimitsConfig {
  /**
   * If set, requests with operations deeper than this maximum
   * are rejected with a HTTP 400 Bad Request response and GraphQL error with
   * `"extensions": {"code": "MAX_DEPTH_LIMIT"}`
   *
   * Counts depth of an operation, looking at its selection sets,˛
   * including fields in fragments and inline fragments. The following
   * example has a depth of 3.
   *
   * ```graphql
   * query getProduct {
   *   book { # 1
   *     ...bookDetails
   *   }
   * }
   *
   * fragment bookDetails on Book {
   *   details { # 2
   *     ... on ProductDetailsBook {
   *       country # 3
   *     }
   *   }
   * }
   * ```
   *
   * @default null
   */
  max_depth?: number | null;
  /**
   * If set, requests with operations higher than this maximum
   * are rejected with a HTTP 400 Bad Request response and GraphQL error with
   * `"extensions": {"code": "MAX_DEPTH_LIMIT"}`
   *
   * Height is based on simple merging of fields using the same name or alias,
   * but only within the same selection set.
   * For example `name` here is only counted once and the query has height 3, not 4:
   *
   * ```graphql
   * query {
   *     name { first }
   *     name { last }
   * }
   * ```
   *
   * This may change in a future version of Apollo Router to do
   * [full field merging across fragments][merging] instead.
   *
   * [merging]: https://spec.graphql.org/October2021/#sec-Field-Selection-Merging]
   *
   * @default null
   */
  max_height?: number | null;
  /**
   * If set, requests with operations with more root fields than this maximum
   * are rejected with a HTTP 400 Bad Request response and GraphQL error with
   * `"extensions": {"code": "MAX_ROOT_FIELDS_LIMIT"}`
   *
   * This limit counts only the top level fields in a selection set,
   * including fragments and inline fragments.
   *
   * @default null
   */
  max_root_fields?: number | null;
  /**
   * If set, requests with operations with more aliases than this maximum
   * are rejected with a HTTP 400 Bad Request response and GraphQL error with
   * `"extensions": {"code": "MAX_ALIASES_LIMIT"}`
   *
   * @default null
   */
  max_aliases?: number | null;
  /**
   * Limit the total number of selections encountered when recursively expanding
   * fragment spreads in an operation. This protects against extremely large or
   * deeply nested operations that could consume excessive resources during
   * query planning. Default: 10000000 (10 million).
   *
   * @default 10000000
   */
  max_recursive_selections?: number;
  /**
   * If set to true (which is the default is dev mode),
   * requests that exceed a `max_*` limit are *not* rejected.
   * Instead they are executed normally, and a warning is logged.
   *
   * @default false
   */
  warn_only?: boolean;
  /**
   * Limit recursion in the GraphQL parser to protect against stack overflow.
   * default: 500
   *
   * @default 500
   */
  parser_max_recursion?: number;
  /**
   * Limit the number of tokens the GraphQL parser processes before aborting.
   *
   * @default 15000
   */
  parser_max_tokens?: number;
  /**
   * Limit the size of incoming HTTP requests read from the network,
   * to protect against running out of memory. Default: 2000000 (2 MB)
   *
   * @default 2000000
   */
  http_max_request_bytes?: number;
  /**
   * Limit the maximum number of headers of incoming HTTP1 requests. Default is 100.
   *
   * If router receives more headers than the buffer size, it responds to the client with
   * "431 Request Header Fields Too Large".
   *
   * @default null
   */
  http1_max_request_headers?: number | null;
  /**
   * Limit the maximum buffer size for the HTTP1 connection.
   *
   * Default is ~400kib.
   *
   * @default null
   */
  http1_max_request_buf_size?: string | null;
  /**
   * For HTTP2, limit the header list to a threshold of bytes. Default is 16kib.
   *
   * If router receives more headers than allowed size of the header list, it responds to the client with
   * "431 Request Header Fields Too Large".
   *
   * @default null
   */
  http2_max_headers_list_bytes?: string | null;
  /**
   * Limit the depth of nested list fields in introspection queries
   * to protect avoid generating huge responses. Returns a GraphQL
   * error with `{ message: "Maximum introspection depth exceeded" }`
   * when nested fields exceed the limit.
   * Default: true
   *
   * @default true
   */
  introspection_max_depth?: boolean;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphSubgraphLimitsConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"http_max_response_size":null}
   */
  all?: SubgraphLimits;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: SubgraphLimits | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Per-subgraph response size limits.
 */
export interface SubgraphLimits {
  /**
   * Limit the size of incoming subgraph response bodies read from the network,
   * to protect against running out of memory. Default: no limit.
   *
   * @default null
   */
  http_max_response_size?: string | null;
}
export interface ConnectorConnectorLimitsConfiguration {
  /**
   * Map of subgraph_name.connector_source_name to configuration
   *
   * @default {}
   */
  sources?: {
    [k: string]: ConnectorLimits | undefined;
  };
  /**
   * Options applying to all sources
   *
   * @default {"http_max_response_size":null}
   */
  all?: ConnectorLimits;
  [k: string]: unknown | undefined;
}
/**
 * Per-connector-source response size limits.
 */
export interface ConnectorLimits {
  /**
   * Limit the size of incoming connector response bodies read from the network,
   * to protect against running out of memory. Default: no limit.
   *
   * @default null
   */
  http_max_response_size?: string | null;
}
/**
 * Configuration for chaos testing, trying to reproduce bugs that require uncommon conditions.
 * You probably don't want this in production!
 *
 * ## How Chaos Reloading Works
 *
 * The chaos system automatically captures and replays the last known schema and configuration
 * events to force hot reloads even when the underlying content hasn't actually changed. This
 * is particularly useful for memory leak detection during hot reload scenarios.
 * If configured, it will activate upon the first config event that is encountered.
 *
 * ### Schema Reloading (`force_schema_reload`)
 * When enabled, the router will periodically replay the last schema event with a timestamp
 * comment injected into the SDL (e.g., `# Chaos reload timestamp: 1234567890`). This ensures
 * the schema is seen as "different" and triggers a full hot reload, even though the functional
 * schema content is identical.
 *
 * ### Configuration Reloading (`force_config_reload`)
 * When enabled, the router will periodically replay the last configuration event. The
 * configuration is cloned and re-emitted, which triggers the router's configuration change
 * detection and reload logic.
 *
 * ### Example Usage
 * ```yaml
 * experimental_chaos:
 *   force_schema_reload: "30s"    # Trigger schema reload every 30 seconds
 *   force_config_reload: "2m"     # Trigger config reload every 2 minutes
 * ```
 */
export interface Config {
  /**
   * Force a hot reload of the schema at regular intervals by injecting a timestamp comment
   * into the SDL. This ensures schema reloads occur even when the functional schema content
   * hasn't changed, which is useful for testing memory leaks during schema hot reloads.
   *
   * The system automatically captures the last schema event and replays it with a timestamp
   * comment added to make it appear "different" to the reload detection logic.
   *
   * @default null
   */
  force_schema_reload?: string | null;
  /**
   * Force a hot reload of the configuration at regular intervals by replaying the last
   * configuration event. This triggers the router's configuration change detection even
   * when the configuration content hasn't actually changed.
   *
   * The system automatically captures the last configuration event and replays it to
   * force configuration reload processing.
   *
   * @default null
   */
  force_config_reload?: string | null;
}
export interface Plugins {
  'experimental.broken'?: Config2;
  'experimental.expose_query_plan'?: ExposeQueryPlanConfig;
  'experimental.record'?: RecordConfig;
  'experimental.restricted'?: Config2;
}
/**
 * This is a broken plugin for testing purposes only.
 */
export interface Config2 {
  /**
   * Enable the broken plugin.
   */
  enabled: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Request recording configuration.
 */
export interface RecordConfig {
  /**
   * The recording plugin is disabled by default.
   */
  enabled: boolean;
  /**
   * The path to the directory where recordings will be stored. Defaults to
   * the current working directory.
   */
  storage_path?: string | null;
}
/**
 * Authentication
 */
export interface AuthenticationConfig {
  /**
   * Router configuration
   */
  router?: AuthenticationRouterConfig | null;
  /**
   * Subgraph configuration
   */
  subgraph?: AuthenticationSubgraphConfig | null;
  /**
   * Connector configuration
   */
  connector?: AuthenticationConnectorConfig | null;
}
export interface AuthenticationRouterConfig {
  /**
   * The JWT configuration
   */
  jwt: JWTConf;
}
export interface JWTConf {
  /**
   * List of JWKS used to verify tokens
   */
  jwks: JwksConf[];
  /**
   * HTTP header expected to contain JWT
   *
   * @default "authorization"
   */
  header_name?: string;
  /**
   * Header value prefix
   *
   * @default "Bearer"
   */
  header_value_prefix?: string;
  /**
   * Whether to ignore any mismatched prefixes
   *
   * @default false
   */
  ignore_other_prefixes?: boolean;
  /**
   * Alternative sources to extract the JWT
   */
  sources?: Source[];
  /**
   * Control the behavior when an error occurs during the authentication process.
   *
   * Defaults to `Error`. When set to `Continue`, requests that fail JWT authentication will
   * continue to be processed by the router, but without the JWT claims in the context. When set
   * to `Error`, requests that fail JWT authentication will be rejected with a HTTP 403 error.
   */
  on_error?: OnError;
}
export interface JwksConf {
  /**
   * Retrieve the JWK Set
   */
  url: string;
  /**
   * Polling interval for each JWKS endpoint in human-readable format; defaults to 60s
   *
   * @default {"secs":60,"nanos":0}
   */
  poll_interval?: string;
  /**
   * Expected issuers for tokens verified by that JWKS
   *
   * If not specified, the issuer will not be checked.
   */
  issuers?: string[] | null;
  /**
   * Expected audiences for tokens verified by that JWKS
   *
   * If not specified, the audience will not be checked.
   */
  audiences?: string[] | null;
  /**
   * List of accepted algorithms. Possible values are `HS256`, `HS384`, `HS512`, `ES256`, `ES384`, `RS256`, `RS384`, `RS512`, `PS256`, `PS384`, `PS512`, `EdDSA`
   *
   * @default null
   */
  algorithms?: string[] | null;
  /**
   * Allow tokens without an `exp` claim for this JWKS.
   *
   * Expired tokens with `exp` are still rejected.
   * Enable only when required by your issuer and with strict issuer/audience constraints.
   *
   * @default false
   */
  allow_missing_exp?: boolean;
  /**
   * List of headers to add to the JWKS request
   */
  headers?: Header[];
}
/**
 * Insert a header
 */
export interface Header {
  /**
   * The name of the header
   */
  name: string;
  /**
   * The value for the header
   */
  value: string;
}
/**
 * Configure subgraph authentication
 */
export interface AuthenticationSubgraphConfig {
  /**
   * Configuration that will apply to all subgraphs.
   *
   * @default null
   */
  all?: AuthConfig | null;
  /**
   * Create a configuration that will apply only to a specific subgraph.
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: AuthConfig | undefined;
  };
}
/**
 * Hardcoded Config using access_key and secret.
 * Prefer using DefaultChain instead.
 */
export interface AWSSigV4HardcodedConfig {
  /**
   * The ID for this access key.
   */
  access_key_id: string;
  /**
   * The secret key used to sign requests.
   */
  secret_access_key: string;
  /**
   * The AWS region this chain applies to.
   */
  region: string;
  /**
   * The service you're trying to access, eg: "s3", "vpc-lattice-svcs", etc.
   */
  service_name: string;
  /**
   * Specify assumed role configuration.
   */
  assume_role?: AssumeRoleProvider | null;
}
/**
 * Specify assumed role configuration.
 */
export interface AssumeRoleProvider {
  /**
   * Amazon Resource Name (ARN)
   * for the role assumed when making requests
   */
  role_arn: string;
  /**
   * Uniquely identify a session when the same role is assumed by different principals or for different reasons.
   */
  session_name: string;
  /**
   * Unique identifier that might be required when you assume a role in another account.
   */
  external_id?: string | null;
}
/**
 * Configuration of the DefaultChainProvider
 */
export interface DefaultChainConfig {
  /**
   * The AWS region this chain applies to.
   */
  region: string;
  /**
   * The profile name used by this provider
   */
  profile_name?: string | null;
  /**
   * The service you're trying to access, eg: "s3", "vpc-lattice-svcs", etc.
   */
  service_name: string;
  /**
   * Specify assumed role configuration.
   */
  assume_role?: AssumeRoleProvider | null;
}
/**
 * Configure connector authentication
 */
export interface AuthenticationConnectorConfig {
  /**
   * Create a configuration that will apply only to a specific source.
   *
   * @default {}
   */
  sources?: {
    [k: string]: AuthConfig | undefined;
  };
}
/**
 * Authorization plugin
 */
export interface AuthorizationConfig {
  /**
   * Reject unauthenticated requests
   *
   * @default false
   */
  require_authentication?: boolean;
  /**
   * `@authenticated`, `@requiresScopes` and `@policy` directives
   */
  directives?: AuthorizationDirectivesConfig;
  [k: string]: unknown | undefined;
}
export interface AuthorizationDirectivesConfig {
  /**
   * enables the `@authenticated` and `@requiresScopes` directives
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * generates the authorization error messages without modying the query
   *
   * @default false
   */
  dry_run?: boolean;
  /**
   * refuse a query entirely if any part would be filtered
   *
   * @default false
   */
  reject_unauthorized?: boolean;
  /**
   * authorization errors behaviour
   *
   * @default {"log":true,"response":"errors"}
   */
  errors?: AuthorizationErrorConfig;
  [k: string]: unknown | undefined;
}
export interface AuthorizationErrorConfig {
  /**
   * log authorization errors
   *
   * @default true
   */
  log?: boolean;
  /**
   * location of authorization errors in the GraphQL response
   *
   * @default "errors"
   */
  response?: ErrorLocation;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for Apollo Connectors.
 *
 * https://www.apollographql.com/docs/graphos/routing/configuration/yaml#connectors
 */
export interface ConnectorsConfig {
  /**
   * A map of subgraph name to connectors config for that subgraph
   * @deprecated
   * @default {}
   */
  subgraphs?: {
    [k: string]: SubgraphConnectorConfiguration | undefined;
  };
  /**
   * Map of subgraph_name.connector_source_name to source configuration
   *
   * @default {}
   */
  sources?: {
    [k: string]: SourceConfiguration | undefined;
  };
  /**
   * Enables connector debugging information on response extensions if the feature is enabled
   *
   * @default false
   */
  debug_extensions?: boolean;
  /**
   * The maximum number of requests for a connector source
   *
   * @default null
   */
  max_requests_per_operation_per_source?: number | null;
  /**
   * When enabled, adds an entry to the context for use in coprocessors
   *
   * ```json
   * {
   *   "context": {
   *     "entries": {
   *       "apollo_connectors::sources_in_query_plan": [
   *         { "subgraph_name": "subgraph", "source_name": "source" }
   *       ]
   *     }
   *   }
   * }
   * ```
   *
   * @default false
   */
  expose_sources_in_context?: boolean;
  /**
   * Enables Connect spec v0.2 during the preview.
   * @deprecated
   * @default null
   */
  preview_connect_v0_2?: boolean | null;
  /**
   * Feature gate for Connect spec v0.3. Set to `true` to enable the using
   * the v0.3 spec during the preview phase.
   * @deprecated
   * @default null
   */
  preview_connect_v0_3?: boolean | null;
  /**
   * @deprecated
   * Feature gate for Connect spec v0.4. Previously required to opt into the
   * v0.4 spec during its preview phase; now a no-op, since `@link`-ing
   * connect/v0.4 in a subgraph is itself a sufficient opt-in.
   *
   * @default null
   */
  preview_connect_v0_4?: boolean | null;
}
/**
 * Configuration for a connector subgraph
 */
export interface SubgraphConnectorConfiguration {
  /**
   * Other values that can be used by connectors via `{$config.<key>}`
   *
   * @default {}
   */
  $config?: {
    [k: string]: unknown | undefined;
  };
  /**
   * A map of `@source(name:)` to configuration for that source
   *
   * @default {}
   */
  sources?: {
    [k: string]: SourceConfiguration | undefined;
  };
}
/**
 * Configuration for a `@source` directive
 */
export interface SourceConfiguration {
  /**
   * Other values that can be used by connectors via `{$config.<key>}`
   *
   * @default {}
   */
  $config?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Override the `@source(http: {baseURL:})`
   *
   * @default null
   */
  override_url?: string | null;
  /**
   * The maximum number of requests for this source
   *
   * @default null
   */
  max_requests_per_operation?: number | null;
}
/**
 * Configures the externalization plugin
 */
export interface CoprocessorConfig {
  /**
   * The url you'd like to offload processing to (can be overridden per-stage). Supports HTTP/HTTPS (http://127.0.0.1:8081/urlpath) and Unix Domain Socket (unix:///path/to/socket) URLs
   */
  url: string;
  client?: Client | null;
  /**
   * The timeout for external requests
   *
   * @default {"secs":1,"nanos":0}
   */
  timeout?: string;
  /**
   * Response validation defaults to true
   *
   * @default true
   */
  response_validation?: boolean;
  /**
   * The router stage request/response configuration
   */
  router?: RouterStage;
  /**
   * The supergraph stage request/response configuration
   */
  supergraph?: SupergraphStage;
  /**
   * The execution stage request/response configuration
   */
  execution?: ExecutionStage;
  /**
   * The subgraph stage request/response configuration
   */
  subgraph?: SubgraphStages;
  /**
   * The connector stage request/response configuration
   */
  connector?: ConnectorStages;
}
/**
 * HTTP client configuration
 */
export interface Client {
  /**
   * Use HTTP/2 to communicate with the coprocessor.
   */
  experimental_http2?: Http2Config | null;
  /**
   * Specify a DNS resolution strategy to use when resolving the coprocessor URL.
   */
  dns_resolution_strategy?: DnsResolutionStrategy | null;
  /**
   * Specify a timeout for idle sockets being kept-alive in the client's connection pool
   *
   * @default {"secs":15,"nanos":0}
   */
  pool_idle_timeout?: string | null;
  /**
   * Configure the interval for HTTP/2 keep-alive pings. Requires HTTP/2 to be enabled. If
   * unset (the default), keep-alive pings are disabled.
   *
   * @default null
   */
  experimental_http2_keep_alive_interval?: string | null;
  /**
   * Configure the timeout for HTTP/2 keep-alive pings. Requires HTTP/2 to be enabled and
   * `experimental_http2_keep_alive_interval` to be set. Defaults to 20 seconds.
   *
   * @default null
   */
  experimental_http2_keep_alive_timeout?: string | null;
}
export interface RouterStage {
  /**
   * The request configuration
   */
  request?: RouterRequestConf;
  /**
   * The response configuration
   */
  response?: RouterResponseConf;
  [k: string]: unknown | undefined;
}
/**
 * What information is passed to a router request/response stage
 */
export interface RouterRequestConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionRouterSelector | null;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body
   *
   * @default false
   */
  body?: boolean;
  /**
   * Send the SDL
   *
   * @default false
   */
  sdl?: boolean;
  /**
   * Send the path
   *
   * @default false
   */
  path?: boolean;
  /**
   * Send the method
   *
   * @default false
   */
  method?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * What information is passed to a router request/response stage
 */
export interface RouterResponseConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionRouterSelector;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body
   *
   * @default false
   */
  body?: boolean;
  /**
   * Send the SDL
   *
   * @default false
   */
  sdl?: boolean;
  /**
   * Send the HTTP status
   *
   * @default false
   */
  status_code?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
export interface SupergraphStage {
  /**
   * The request configuration
   */
  request?: SupergraphRequestConf;
  response?: SupergraphResponseConf;
  [k: string]: unknown | undefined;
}
/**
 * What information is passed to a router request/response stage
 */
export interface SupergraphRequestConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionSupergraphSelector;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body
   *
   * @default false
   */
  body?: boolean;
  /**
   * Send the SDL
   *
   * @default false
   */
  sdl?: boolean;
  /**
   * Send the method
   *
   * @default false
   */
  method?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * What information is passed to a router request/response stage
 */
export interface SupergraphResponseConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionSupergraphSelector;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body (can be true/false or selective with data/errors/extensions)
   */
  body?: BodyConf;
  /**
   * Send the SDL
   *
   * @default false
   */
  sdl?: boolean;
  /**
   * Send the HTTP status
   *
   * @default false
   */
  status_code?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * Configuration for selective body fields
 */
export interface BodyFieldsConf {
  /**
   * Send the data field
   *
   * @default false
   */
  data?: boolean;
  /**
   * Send the errors field
   *
   * @default false
   */
  errors?: boolean;
  /**
   * Send the extensions field
   *
   * @default false
   */
  extensions?: boolean;
}
export interface ExecutionStage {
  /**
   * The request configuration
   */
  request?: ExecutionRequestConf;
  response?: ExecutionResponseConf;
  [k: string]: unknown | undefined;
}
/**
 * What information is passed to a router request/response stage
 */
export interface ExecutionRequestConf {
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body
   *
   * @default false
   */
  body?: boolean;
  /**
   * Send the SDL
   *
   * @default false
   */
  sdl?: boolean;
  /**
   * Send the method
   *
   * @default false
   */
  method?: boolean;
  /**
   * Send the query plan
   *
   * @default false
   */
  query_plan?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * What information is passed to a router request/response stage
 */
export interface ExecutionResponseConf {
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body (can be true/false or selective with data/errors/extensions)
   */
  body?: BodyConf;
  /**
   * Send the SDL
   *
   * @default false
   */
  sdl?: boolean;
  /**
   * Send the HTTP status
   *
   * @default false
   */
  status_code?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * What information is passed to a subgraph request/response stage
 */
export interface SubgraphStages {
  all?: SubgraphStage;
}
/**
 * What information is passed to a subgraph request/response stage
 */
export interface SubgraphStage {
  request?: SubgraphRequestConf;
  response?: SubgraphResponseConf;
}
/**
 * What information is passed to a subgraph request/response stage
 */
export interface SubgraphRequestConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionSubgraphSelector;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body
   *
   * @default false
   */
  body?: boolean;
  /**
   * Send the subgraph URI
   *
   * @default false
   */
  uri?: boolean;
  /**
   * Send the method URI
   *
   * @default false
   */
  method?: boolean;
  /**
   * Send the service name
   *
   * @default false
   */
  service_name?: boolean;
  /**
   * Send the subgraph request id
   *
   * @default false
   */
  subgraph_request_id?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * What information is passed to a subgraph request/response stage
 */
export interface SubgraphResponseConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionSubgraphSelector;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body (can be true/false or selective with data/errors/extensions)
   */
  body?: BodyConf;
  /**
   * Send the service name
   *
   * @default false
   */
  service_name?: boolean;
  /**
   * Send the http status
   *
   * @default false
   */
  status_code?: boolean;
  /**
   * Send the subgraph request id
   *
   * @default false
   */
  subgraph_request_id?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * Configures the connector coprocessor stages
 */
export interface ConnectorStages {
  all?: ConnectorStage;
  [k: string]: unknown | undefined;
}
/**
 * The connector stage request/response configuration
 */
export interface ConnectorStage {
  /**
   * The request configuration
   */
  request?: ConnectorRequestConf;
  /**
   * The response configuration
   */
  response?: ConnectorResponseConf;
}
/**
 * What information is passed to a connector request stage
 */
export interface ConnectorRequestConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionConnectorSelector;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body
   *
   * @default false
   */
  body?: boolean;
  /**
   * Send the connector URI
   *
   * @default false
   */
  uri?: boolean;
  /**
   * Send the method
   *
   * @default false
   */
  method?: boolean;
  /**
   * Send the service name
   *
   * @default false
   */
  service_name?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * What information is passed to a connector response stage
 */
export interface ConnectorResponseConf {
  /**
   * Condition to trigger this stage
   */
  condition?: ConditionConnectorSelector;
  /**
   * Send the headers
   *
   * @default false
   */
  headers?: boolean;
  /**
   * Send the context
   */
  context?: ContextConf;
  /**
   * Send the body
   *
   * @default false
   */
  body?: boolean;
  /**
   * Send the service name
   *
   * @default false
   */
  service_name?: boolean;
  /**
   * Send the http status
   *
   * @default false
   */
  status_code?: boolean;
  /**
   * The coprocessor URL for this stage (overrides the global URL if specified)
   *
   * @default null
   */
  url?: string | null;
}
/**
 * CSRF protection configuration.
 *
 * See <https://owasp.org/www-community/attacks/csrf> for an explanation on CSRF attacks.
 */
export interface CSRFConfig {
  /**
   * The CSRF plugin is enabled by default.
   *
   * Setting `unsafe_disabled: true` *disables* CSRF protection.
   *
   * @default false
   */
  unsafe_disabled?: boolean;
  /**
   * Override the headers to check for by setting
   * custom_headers
   * Note that if you set required_headers here,
   * you may also want to have a look at your `CORS` configuration,
   * and make sure you either:
   * - did not set any `allow_headers` list (so it defaults to `mirror_request`)
   * - added your required headers to the allow_headers list, as shown in the
   *   `examples/cors-and-csrf/custom-headers.router.yaml` files.
   *
   * @default ["x-apollo-operation-name","apollo-require-preflight"]
   */
  required_headers?: string[];
}
/**
 * Demand control configuration
 */
export interface DemandControlConfig {
  /**
   * Enable demand control
   */
  enabled: boolean;
  /**
   * The mode that the demand control plugin should operate in.
   * - Measure: The plugin will measure the cost of incoming requests but not reject them.
   * - Enforce: The plugin will enforce the cost of incoming requests and reject them if the algorithm indicates that they should be rejected.
   */
  mode: Mode;
  /**
   * The strategy used to reject requests.
   */
  strategy: StrategyConfig;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphSubgraphStrategyConfigConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"list_size":null,"max":null}
   */
  all?: SubgraphStrategyConfig;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: SubgraphStrategyConfig | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface SubgraphStrategyConfig {
  /**
   * The assumed length of lists returned by the operation for this subgraph.
   */
  list_size?: number | null;
  /**
   * The maximum query cost routed to this subgraph.
   */
  max?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * The enhanced client-awareness plugin has no configuration.
 */
export interface Config4 {
  [k: string]: unknown | undefined;
}
/**
 * Configuration for the diagnostics plugin
 *
 * **Platform Requirements**: This plugin is supported on all platforms.
 * Heap dump functionality is only available on Linux platforms due to
 * jemalloc requirements. Other diagnostic features work across platforms.
 */
export interface Config5 {
  /**
   * Enable the diagnostics plugin
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * The socket address and port to listen on
   * Defaults to 127.0.0.1:8089
   * Do not expose this endpoint to the internet as it exposes sensitive information.
   *
   * @default "127.0.0.1:8089"
   */
  listen?: ListenAddr;
  /**
   * Directory path for memory dump files
   * Defaults to "/tmp/router-diagnostics" on Unix, or temp directory on other platforms
   *
   * This directory will be created automatically if it doesn't exist.
   * Note: Memory dumps are only generated on Linux platforms.
   *
   * @default "/tmp/router-diagnostics"
   */
  output_directory?: string;
}
/**
 * The fleet detector plugin has no configuration.
 */
export interface Conf {
  [k: string]: unknown | undefined;
}
/**
 * Configuration for header propagation and masking
 */
export interface HeadersConfig {
  /**
   * Rules to apply to all subgraphs (global defaults)
   */
  all?: GlobalHeadersConfiguration | null;
  /**
   * Rules for specific subgraphs
   */
  subgraphs?: {
    [k: string]: GlobalHeadersConfiguration | undefined;
  };
  /**
   * Rules for connectors
   */
  connector?: ConnectorHeadersConfiguration;
}
/**
 * Per-subgraph (or global) header configuration. Request configuration covers
 * propagation + masking; response configuration covers masking only.
 */
export interface GlobalHeadersConfiguration {
  /**
   * Request configuration (operations and masking)
   */
  request?: HeadersLocation | null;
  /**
   * Response configuration (masking only)
   */
  response?: ResponseHeadersLocation | null;
}
/**
 * Request-side header configuration: propagation operations + optional masking.
 */
export interface HeadersLocation {
  /**
   * Propagate/Insert/Remove operations
   */
  operations?: Operation[];
  /**
   * Header masking configuration applied to request headers in logs/telemetry.
   *
   * @default null
   */
  masking?: HeaderMaskingConfig | null;
}
/**
 * Insert static header
 */
export interface InsertStatic {
  /**
   * The name of the header
   */
  name: string;
  /**
   * The value for the header
   */
  value: string;
}
/**
 * Insert header with a value coming from context key
 */
export interface InsertFromContext {
  /**
   * Specify header name
   */
  name: string;
  /**
   * Specify context key to fetch value
   */
  from_context: string;
}
/**
 * Insert header with a value coming from body
 */
export interface InsertFromBody {
  /**
   * The target header name
   */
  name: string;
  /**
   * The path in the request body
   */
  path: string;
  /**
   * The default if the path in the body did not resolve to an element
   */
  default?: string | null;
}
/**
 * Configuration for header masking in logs and telemetry
 */
export interface HeaderMaskingConfig {
  /**
   * Enable header masking globally (default: true for fail-secure behavior)
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * Additional header names to mask (case-insensitive). By default these are
   * merged with the built-in sensitive-header list (see
   * `default_sensitive_headers`). Set `replace_defaults: true` to opt out of
   * the built-ins and treat this list as authoritative.
   *
   * @default []
   */
  sensitive_headers?: string[];
  /**
   * When true, `sensitive_headers` replaces the built-in default list
   * instead of extending it. Default: false (additive, fail-secure).
   *
   * @default false
   */
  replace_defaults?: boolean;
}
/**
 * Response-side header configuration. Response propagation isn't a router
 * feature, so only masking is configurable here.
 */
export interface ResponseHeadersLocation {
  /**
   * Header masking configuration applied to response headers in logs/telemetry.
   *
   * @default null
   */
  masking?: HeaderMaskingConfig | null;
}
/**
 * Configuration for connectors (no masking - inherits from parent subgraph)
 */
export interface ConnectorHeadersConfiguration {
  /**
   * Options applying to all sources across all subgraphs
   */
  all?: ConnectorHeadersLocation | null;
  /**
   * Map of subgraph_name.connector_source_name to configuration
   */
  sources?: {
    [k: string]: ConnectorHeadersLocation | undefined;
  };
}
/**
 * Configuration for connector headers at a specific location
 * Connectors only have request operations - masking is inherited from parent subgraph
 */
export interface ConnectorHeadersLocation {
  /**
   * Request-side propagate/insert/remove operations
   */
  request?: ConnectorRequestHeadersLocation | null;
}
/**
 * Request-side connector header configuration. Mirrors the wrapped
 * `operations:` shape used by `HeadersLocation`, so connector config doesn't
 * drift from regular subgraph config.
 */
export interface ConnectorRequestHeadersLocation {
  /**
   * Propagate/Insert/Remove operations
   */
  operations?: Operation[];
}
/**
 * Configuration for exposing errors that originate from subgraphs
 */
export interface IncludeSubgraphErrorsConfig {
  /**
   * Global configuration for error redaction. Applies to all subgraphs.
   *
   * @default false
   */
  all?: ErrorMode;
  /**
   * Overrides global configuration on a per-subgraph basis
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: SubgraphConfig2 | undefined;
  };
}
/**
 * The license enforcement plugin has no configuration.
 */
export interface LicenseEnforcementConfig {
  [k: string]: unknown | undefined;
}
/**
 * Configuration for entity caching
 */
export interface Config6 {
  /**
   * Enable or disable the entity caching feature
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Expose cache keys in context
   *
   * @default false
   */
  expose_keys_in_context?: boolean;
  /**
   * Configure invalidation per subgraph
   */
  subgraph: SubgraphSubgraphConfiguration;
  /**
   * Global invalidation configuration
   */
  invalidation?: InvalidationEndpointConfig | null;
  /**
   * Entity caching evaluation metrics
   */
  metrics?: Metrics;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphSubgraphConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"redis":null,"ttl":null,"enabled":true,"private_id":null,"invalidation":null}
   */
  all?: Subgraph;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: Subgraph | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Per subgraph configuration for entity caching
 */
export interface Subgraph {
  /**
   * Redis configuration
   *
   * @default null
   */
  redis?: RedisCache | null;
  /**
   * expiration for all keys for this subgraph, unless overridden by the `Cache-Control` header in subgraph responses
   *
   * @default null
   */
  ttl?: Ttl | null;
  /**
   * activates caching for this subgraph, overrides the global configuration
   *
   * @default true
   */
  enabled?: boolean | null;
  /**
   * Context key used to separate cache sections per user
   *
   * @default null
   */
  private_id?: string | null;
  /**
   * Invalidation configuration
   *
   * @default null
   */
  invalidation?: SubgraphInvalidationConfig | null;
}
export interface SubgraphInvalidationConfig {
  /**
   * Enable the invalidation
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Shared key needed to request the invalidation endpoint
   *
   * @default ""
   */
  shared_key?: string;
}
export interface InvalidationEndpointConfig {
  /**
   * Specify on which path you want to listen for invalidation endpoint.
   */
  path: string;
  /**
   * Listen address on which the invalidation endpoint must listen.
   */
  listen: ListenAddr;
  /**
   * Number of keys to return at once from a redis SCAN command
   *
   * @default 1000
   */
  scan_count?: number;
  /**
   * Number of concurrent invalidation requests
   *
   * @default 10
   */
  concurrent_requests?: number;
}
/**
 * Per subgraph configuration for entity caching
 */
export interface Metrics {
  /**
   * enables metrics evaluating the benefits of entity caching
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Metrics counter TTL
   */
  ttl?: Ttl | null;
  /**
   * Adds the entity type name to attributes. This can greatly increase the cardinality
   *
   * @default false
   */
  separate_per_type?: boolean;
}
/**
 * Configuration for File Uploads plugin
 */
export interface FileUploadsConfig {
  /**
   * Whether the file upload plugin should be enabled (default: false)
   */
  enabled: boolean;
  /**
   * Supported protocol configurations for file uploads
   */
  protocols: FileUploadProtocols;
}
/**
 * Configuration for the various protocols supported by the file upload plugin
 */
export interface FileUploadProtocols {
  /**
   * Configuration for multipart requests.
   *
   * This protocol conforms to [jaydenseric's multipart spec](https://github.com/jaydenseric/graphql-multipart-request-spec)
   */
  multipart: MultipartRequest;
}
/**
 * Configuration for a multipart request for file uploads.
 *
 * This protocol conforms to [jaydenseric's multipart spec](https://github.com/jaydenseric/graphql-multipart-request-spec)
 */
export interface MultipartRequest {
  /**
   * Whether to enable the multipart protocol for file uploads (default: true)
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * The supported mode for the request (default: [MultipartRequestMode::Stream])
   */
  mode?: MultipartRequestMode;
  /**
   * Resource limits for multipart requests
   */
  limits?: MultipartRequestLimits;
}
/**
 * Request limits for a multipart request
 */
export interface MultipartRequestLimits {
  /**
   * The maximum amount of files allowed for a single query (default: 4)
   */
  max_files: number;
  /**
   * The maximum size of each file, in bytes (default: 5MB)
   */
  max_file_size: string;
  /**
   * Maximum time allowed for the client to deliver the GraphQL operation (query and variables)
   * within the multipart body. This timeout does not apply to reading the file contents
   * themselves. If the operation part of the request is too slow to arrive, the request is
   * rejected with a `504 Gateway Timeout` error.
   *
   * If not set, no operation body timeout is applied.
   *
   * @default null
   */
  operation_body_timeout?: string | null;
}
/**
 * Configuration for the Rhai Plugin
 */
export interface RhaiConfig {
  /**
   * The directory where Rhai scripts can be found
   */
  scripts?: string | null;
  /**
   * The main entry point for Rhai script evaluation
   */
  main?: string | null;
  /**
   * Whether to enable Rhai's internal string interning.
   *
   * String interning can reduce memory allocations and string comparison
   * cost. But it also introduces synchronization overhead.
   *
   * Setting this to `false` can improve throughput and is recommended
   * for workloads with many concurrent Rhai executions.
   *
   * Defaults to `true`.
   *
   * @default true
   */
  intern_strings?: boolean;
}
/**
 * Subscriptions configuration
 */
export interface SubscriptionConfig {
  /**
   * Enable subscription
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * Select a subscription mode (callback or passthrough)
   *
   * @default {"callback":null,"passthrough":null}
   */
  mode?: SubscriptionModeConfig;
  /**
   * Configure subgraph subscription deduplication
   *
   * @default {"all":{"enabled":true,"ignored_headers":[],"ignore_auth_context":false},"subgraphs":{}}
   */
  deduplication?: SubgraphDeduplicationConfigConfiguration;
  /**
   * This is a limit to only have maximum X opened subscriptions at the same time. By default if it's not set there is no limit.
   *
   * @default null
   */
  max_opened_subscriptions?: number | null;
  /**
   * It represent the capacity of the in memory queue to know how many events we can keep in a buffer
   *
   * @default null
   */
  queue_capacity?: number | null;
  /**
   * Maximum lifetime of a subscription. After this duration the subscription will be closed. Accepts durations like '10m', '1h', '30s'. By default there is no limit.
   *
   * @default null
   */
  max_lifetime?: string | null;
}
export interface SubscriptionModeConfig {
  /**
   * Enable callback mode for subgraph(s)
   */
  callback?: CallbackMode | null;
  /**
   * Enable passthrough mode for subgraph(s)
   */
  passthrough?: SubgraphPassthroughMode | null;
}
/**
 * Using a callback url
 */
export interface CallbackMode {
  /**
   * URL used to access this router instance, including the path configured on the Router
   */
  public_url: string;
  /**
   * Heartbeat interval for callback mode (default: 5secs)
   *
   * @default "enabled"
   */
  heartbeat_interval?: HeartbeatInterval;
  /**
   * Listen address on which the callback must listen (default: 127.0.0.1:4000)
   */
  listen?: ListenAddr | null;
  /**
   * Specify on which path you want to listen for callbacks (default: /callback)
   */
  path?: string | null;
  /**
   * Specify on which subgraph we enable the callback mode for subscription
   * If empty it applies to all subgraphs (passthrough mode takes precedence)
   *
   * @default []
   */
  subgraphs?: string[];
}
export interface SubgraphPassthroughMode {
  /**
   * Configuration for all subgraphs
   *
   * @default null
   */
  all?: WebSocketConfiguration | null;
  /**
   * Configuration for specific subgraphs
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: WebSocketConfiguration | undefined;
  };
}
/**
 * WebSocket configuration for a specific subgraph
 */
export interface WebSocketConfiguration {
  /**
   * Path on which WebSockets are listening
   *
   * @default null
   */
  path?: string | null;
  /**
   * Which WebSocket GraphQL protocol to use for this subgraph possible values are: 'graphql_ws' | 'graphql_transport_ws' (default: graphql_ws)
   *
   * @default "graphql_ws"
   */
  protocol?: WebSocketProtocol;
  /**
   * Heartbeat interval for graphql-ws protocol (default: disabled)
   *
   * @default "disabled"
   */
  heartbeat_interval?: HeartbeatInterval;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphDeduplicationConfigConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"enabled":true,"ignored_headers":[],"ignore_auth_context":false}
   */
  all?: DeduplicationConfig;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: DeduplicationConfig | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Subscription deduplication configuration
 */
export interface DeduplicationConfig {
  /**
   * Enable subgraph subscription deduplication. When enabled, multiple identical requests to the same subgraph will share one WebSocket connection in passthrough mode.
   * (default: true)
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * List of headers to ignore for deduplication. Even if these headers are different, the subscription request is considered identical.
   * For example, if you forward the "User-Agent" header, but the subgraph doesn't depend on the value of that header,
   * adding it to this list will let the router dedupe subgraph subscriptions even if the header value is different.
   *
   * @default []
   */
  ignored_headers?: string[];
  /**
   * When true, JWT claims from the authorization context are excluded from the deduplication key.
   * Use this when your subgraph data does not vary by user identity and you want authenticated
   * users to share a single subgraph WebSocket connection.
   *
   * Security note: with this enabled, a user may receive events from a connection originally
   * opened by a different user.  Only enable this when subgraph subscription data is truly
   * non-personalized.
   * (default: false)
   *
   * @default false
   */
  ignore_auth_context?: boolean;
}
/**
 * Telemetry configuration
 */
export interface TelemetryConfig {
  /**
   * Apollo reporting configuration
   */
  apollo?: ApolloTelemetryConfig;
  /**
   * Instrumentation configuration
   */
  exporters?: Exporters;
  /**
   * Instrumentation configuration
   */
  instrumentation?: Instrumentation;
}
export interface ApolloTelemetryConfig {
  /**
   * The Apollo Studio endpoint for exporting traces and metrics.
   *
   * @default "https://usage-reporting.api.apollographql.com/api/ingress/traces"
   */
  endpoint?: string;
  /**
   * The Apollo Studio endpoint for exporting traces and metrics.
   *
   * @default "https://usage-reporting.api.apollographql.com/"
   */
  experimental_otlp_endpoint?: string;
  /**
   * The name of the header to extract from requests when populating 'client name' for traces and metrics in Apollo Studio.
   *
   * @default "apollographql-client-name"
   */
  client_name_header?: string | null;
  /**
   * The name of the header to extract from requests when populating 'client version' for traces and metrics in Apollo Studio.
   *
   * @default "apollographql-client-version"
   */
  client_version_header?: string | null;
  /**
   * The name of the header to extract from requests when populating 'library name' for traces and metrics in Apollo Studio.
   * Valid values must match the regex `^[ a-zA-Z0-9.@/_\-]{1,60}$`. Invalid values result in a `400` response.
   *
   * @default "apollographql-library-name"
   */
  library_name_header?: string | null;
  /**
   * The name of the header to extract from requests when populating 'library version' for traces and metrics in Apollo Studio.
   * Valid values must match the regex `^[ a-zA-Z0-9.@/_\-]{1,60}$`. Invalid values result in a `400` response.
   *
   * @default "apollographql-library-version"
   */
  library_version_header?: string | null;
  /**
   * The buffer size for sending traces to Apollo. Increase this if you are experiencing lost traces.
   *
   * @default 10000
   */
  buffer_size?: number;
  /**
   * Field level instrumentation for subgraphs via ftv1. ftv1 tracing can cause performance issues as it is transmitted in band with subgraph responses.
   */
  field_level_instrumentation_sampler?: SamplerOption;
  /**
   * Percentage of traces to send via the OTel protocol when sending to Apollo Studio.
   */
  otlp_tracing_sampler?: SamplerOption;
  /**
   * OTLP protocol used for OTel traces.
   * Note this only applies if OTel traces are enabled and is only intended for use in tests.
   *
   * @default "grpc"
   */
  experimental_otlp_tracing_protocol?: Protocol;
  /**
   * OTLP protocol used for OTel metrics.
   * Note this is only intended for use in tests.
   *
   * @default "grpc"
   */
  experimental_otlp_metrics_protocol?: Protocol;
  /**
   * To configure which request header names and values are included in trace data that's sent to Apollo Studio.
   */
  send_headers?: ForwardHeaders;
  /**
   * To configure which GraphQL variable values are included in trace data that's sent to Apollo Studio
   */
  send_variable_values?: ForwardValues;
  /**
   * Configuration for tracing.
   */
  tracing?: TracingConfiguration;
  /**
   * Configuration for metrics.
   */
  metrics?: MetricsConfiguration;
  /**
   * Configure the way errors are transmitted to Apollo Studio
   */
  errors?: ErrorsConfiguration;
  /**
   * Set the signature normalization algorithm to use when sending Apollo usage reports.
   *
   * @default "enhanced"
   */
  signature_normalization_algorithm?: ApolloSignatureNormalizationAlgorithm;
  /**
   * Set the Apollo usage report reference reporting mode to use.
   */
  metrics_reference_mode?: ApolloMetricsReferenceMode;
  /**
   * Enable field metrics that are generated without FTV1 to be sent to Apollo Studio.
   *
   * @default false
   */
  experimental_local_field_metrics?: boolean;
  /**
   * Enable sending additional subgraph metrics to Apollo Studio via OTLP
   *
   * @default false
   */
  subgraph_metrics?: boolean;
  /**
   * Per-exporter sampler for traces sent to Apollo Studio.
   *
   * Uses the same trace-ID-based algorithm as `telemetry.exporters.tracing.common.sampler`.
   * Accepts a decimal between 0.0 and 1.0, `always_on`, or `always_off`.
   * Should be ≤ the common sampler; setting it higher has no effect.
   *
   * When `parent_based_sampler` is enabled (the default), traces arriving with a `traceparent`
   * header already marked as sampled by the calling service will be passed through to this
   * exporter regardless of this sampler's value — including when set to `always_off`.
   */
  sampler?: SamplerOption | null;
}
export interface TracingConfiguration {
  /**
   * Configuration for tracing batch processor.
   */
  batch_processor?: BatchProcessorConfig;
}
/**
 * Batch processor configuration
 */
export interface BatchProcessorConfig {
  /**
   * The delay interval in milliseconds between two consecutive processing
   * of batches. The default value is 5 seconds.
   *
   * @default {"secs":5,"nanos":0}
   */
  scheduled_delay?: string;
  /**
   * The maximum queue size to buffer spans for delayed processing. If the
   * queue gets full it drops the spans. The default value is 2048.
   *
   * @default 2048
   */
  max_queue_size?: number;
  /**
   * The maximum number of spans to process in a single batch. If there are
   * more than one batch worth of spans then it processes multiple batches
   * of spans one batch after the other without any delay. The default value
   * is 512.
   *
   * @default 512
   */
  max_export_batch_size?: number;
  /**
   * The maximum duration to export a batch of data.
   * The default value is 30 seconds.
   *
   * @default {"secs":30,"nanos":0}
   */
  max_export_timeout?: string;
  /**
   * Maximum number of concurrent exports
   *
   * Limits the number of spawned tasks for exports and thus memory consumed
   * by an exporter. A value of 1 will cause exports to be performed
   * synchronously on the BatchSpanProcessor task.
   * The default is 1.
   *
   * @default 1
   */
  max_concurrent_exports?: number;
  [k: string]: unknown | undefined;
}
export interface MetricsConfiguration {
  /**
   * Configuration for exporting metrics via OTLP.
   */
  otlp?: OtlpMetricsConfiguration;
  /**
   * Configuration for exporting metrics via Apollo usage reports.
   */
  usage_reports?: UsageReportsMetricsConfiguration;
}
export interface OtlpMetricsConfiguration {
  /**
   * Batch processor config for OTLP metrics.
   */
  batch_processor?: OtlpMetricsBatchProcessorConfiguration;
}
export interface OtlpMetricsBatchProcessorConfiguration {
  /**
   * The delay interval in milliseconds between two consecutive processing
   * of batches. The default value is 5 seconds.
   *
   * @default {"secs":5,"nanos":0}
   */
  scheduled_delay?: string;
  /**
   * The maximum duration to export a batch of data.
   * The default value is 30 seconds.
   *
   * @default {"secs":30,"nanos":0}
   */
  max_export_timeout?: string;
  [k: string]: unknown | undefined;
}
export interface UsageReportsMetricsConfiguration {
  /**
   * Batch processor config for Apollo usage report metrics.
   */
  batch_processor?: ApolloUsageReportsBatchProcessorConfiguration;
}
export interface ApolloUsageReportsBatchProcessorConfiguration {
  /**
   * The delay interval in milliseconds between two consecutive processing
   * of batches. The default value is 5 seconds.
   *
   * @default {"secs":5,"nanos":0}
   */
  scheduled_delay?: string;
  /**
   * The maximum queue size to buffer spans for delayed processing. If the
   * queue gets full it drops the reports. The default value is 2048.
   *
   * @default 2048
   */
  max_queue_size?: number;
  /**
   * The maximum duration to export a batch of data.
   * The default value is 30 seconds.
   *
   * @default {"secs":30,"nanos":0}
   */
  max_export_timeout?: string;
  [k: string]: unknown | undefined;
}
export interface ErrorsConfiguration {
  /**
   * Handling of errors coming from subgraph
   */
  subgraph?: SubgraphErrorConfig;
  /**
   * Send error metrics via OTLP with additional dimensions [`extensions.service`, `extensions.code`]
   */
  preview_extended_error_metrics?: ExtendedErrorMetricsMode;
}
export interface SubgraphErrorConfig {
  /**
   * Handling of errors coming from all subgraphs
   */
  all?: ErrorConfiguration;
  /**
   * Handling of errors coming from specified subgraphs
   */
  subgraphs?: {
    [k: string]: ErrorConfiguration | undefined;
  };
}
export interface ErrorConfiguration {
  /**
   * Send subgraph errors to Apollo Studio
   *
   * @default true
   */
  send?: boolean;
  /**
   * Redact subgraph errors to Apollo Studio
   *
   * @default true
   */
  redact?: boolean;
  /**
   * Allows additional dimension `extensions.code` to be sent with errors
   * even when `redact` is set to `true`.  Has no effect when `redact` is false.
   */
  redaction_policy?: ErrorRedactionPolicy;
}
/**
 * Exporter configuration
 */
export interface Exporters {
  /**
   * Logging configuration
   */
  logging?: Logging;
  /**
   * Metrics configuration
   */
  metrics?: Metrics2;
  /**
   * Tracing configuration
   */
  tracing?: Tracing;
}
/**
 * Logging configuration.
 */
export interface Logging {
  /**
   * Common configuration
   */
  common?: LoggingCommon;
  /**
   * Settings for logging to stdout.
   */
  stdout?: StdOut;
}
export interface LoggingCommon {
  /**
   * Set a service.name resource in your metrics
   *
   * @default null
   */
  service_name?: string | null;
  /**
   * Set a service.namespace attribute in your metrics
   *
   * @default null
   */
  service_namespace?: string | null;
  /**
   * The Open Telemetry resource
   *
   * @default {}
   */
  resource?: {
    [k: string]: AttributeValue | undefined;
  };
}
export interface StdOut {
  /**
   * Set to true to log to stdout.
   *
   * @default true
   */
  enabled?: boolean;
  /**
   * The format to log to stdout.
   */
  format?: LoggingFormat;
  /**
   * The format to log to stdout when you're running on an interactive terminal. When configured it will automatically use this `tty_format`` instead of the original `format` when an interactive terminal is detected
   */
  tty_format?: LoggingFormat | null;
  /**
   * Log rate limiting. The limit is set per type of log message
   */
  rate_limit?: RateLimit;
}
export interface RateLimit {
  /**
   * Set to true to limit the rate of log messages
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Number of log lines allowed in interval per message
   *
   * @default 1
   */
  capacity?: number;
  /**
   * Interval for rate limiting
   *
   * @default {"secs":1,"nanos":0}
   */
  interval?: string;
}
/**
 * Metrics configuration
 */
export interface Metrics2 {
  /**
   * Common metrics configuration across all exporters
   */
  common?: MetricsCommon;
  /**
   * Open Telemetry native exporter configuration
   */
  otlp?: OTLPConfig;
  /**
   * Prometheus exporter configuration
   */
  prometheus?: PrometheusMetricsConfig;
}
export interface MetricsCommon {
  /**
   * Set a service.name resource in your metrics
   *
   * @default null
   */
  service_name?: string | null;
  /**
   * Set a service.namespace attribute in your metrics
   *
   * @default null
   */
  service_namespace?: string | null;
  /**
   * The Open Telemetry resource
   *
   * @default {}
   */
  resource?: {
    [k: string]: AttributeValue | undefined;
  };
  /**
   * Custom buckets for all histograms
   *
   * @default [0.001,0.005,0.015,0.05,0.1,0.2,0.3,0.4,0.5,1,5,10]
   */
  buckets?: number[];
  /**
   * Views applied on metrics
   */
  views?: MetricView[];
  /**
   * Maximum number of distinct attribute combinations (cardinality)
   *
   * If not set, the OTel SDK default of 2000 applies.
   *
   * @default null
   */
  cardinality_limit?: number | null;
}
export interface MetricView {
  /**
   * The instrument name you're targeting
   */
  name: string;
  /**
   * Rename the metric to this name
   *
   * This allows you to customize metric names for both OTLP and Prometheus exporters.
   * Note: Prometheus will apply additional transformations (dots to underscores, unit suffixes).
   * Apollo metrics are not affected by this rename - they will retain original names.
   */
  rename?: string | null;
  /**
   * New description to set to the instrument
   */
  description?: string | null;
  /**
   * New unit to set to the instrument
   */
  unit?: string | null;
  /**
   * New aggregation settings to set
   */
  aggregation?: MetricAggregation | null;
  /**
   * An allow-list of attribute keys that will be preserved for the instrument.
   *
   * Any attribute recorded for the instrument with a key not in this set will be
   * dropped. If the set is empty, all attributes will be dropped, if `None` all
   * attributes will be kept.
   */
  allowed_attribute_keys?: string[] | null;
  /**
   * Maximum number of distinct attribute combinations (cardinality) for this instrument.
   *
   * Overrides the global `cardinality_limit` from `MetricsCommon` for this specific metric.
   * If neither this nor the global limit is set, the OTel SDK default of 2000 applies.
   */
  cardinality_limit?: number | null;
}
export interface OTLPConfig {
  /**
   * Enable otlp
   */
  enabled: boolean;
  /**
   * The endpoint to send data to
   *
   * @default null
   */
  endpoint?: string | null;
  /**
   * The protocol to use when sending data
   *
   * @default "grpc"
   */
  protocol?: Protocol;
  /**
   * gRPC configuration settings
   *
   * @default {"domain_name":null,"ca":null,"cert":null,"key":null,"metadata":{}}
   */
  grpc?: GrpcExporter;
  /**
   * HTTP configuration settings
   *
   * @default {"headers":{}}
   */
  http?: HttpExporter;
  /**
   * Batch processor settings
   */
  batch_processor?: BatchProcessorConfig;
  /**
   * Temporality for export (default: `Cumulative`).
   * Note that when exporting to Datadog agent use `Delta`.
   *
   * @default "cumulative"
   */
  temporality?: Temporality;
  /**
   * Per-exporter sampler for tracing.
   *
   * Uses the same trace-ID-based algorithm as `telemetry.exporters.tracing.common.sampler`.
   * Accepts a decimal between 0.0 and 1.0, `always_on`, or `always_off`.
   * Should be ≤ the common sampler; setting it higher has no effect. Has no effect on metrics.
   *
   * When `parent_based_sampler` is enabled (the default), traces arriving with a `traceparent`
   * header already marked as sampled by the calling service will be passed through to this
   * exporter regardless of this sampler's value — including when set to `always_off`.
   *
   * When `preview_datadog_agent_sampling` is enabled, this sampler is still applied (including
   * to `RecordOnly` spans that would not normally be exported), but a warning is emitted at
   * startup. If this OTLP endpoint targets the Datadog agent, the agent may receive incomplete
   * traces; if it targets a different backend (e.g. Jaeger or Grafana Tempo), subsampling
   * independently is safe.
   */
  sampler?: SamplerOption | null;
}
export interface GrpcExporter {
  /**
   * The optional domain name for tls config.
   * Note that domain name is will be defaulted to match the endpoint is not explicitly set.
   *
   * @default null
   */
  domain_name?: string | null;
  /**
   * The optional certificate authority (CA) certificate to be used in TLS configuration.
   *
   * @default null
   */
  ca?: string | null;
  /**
   * The optional cert for tls config
   *
   * @default null
   */
  cert?: string | null;
  /**
   * The optional private key file for TLS configuration.
   *
   * @default null
   */
  key?: string | null;
  /**
   * gRPC metadata
   *
   * @default {}
   */
  metadata?: {
    [k: string]: unknown | undefined;
  };
}
export interface HttpExporter {
  /**
   * Headers to send on report requests
   *
   * @default {}
   */
  headers?: {
    [k: string]: string | undefined;
  };
}
/**
 * Prometheus configuration
 */
export interface PrometheusMetricsConfig {
  /**
   * Set to true to enable
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * resource_selector is used to select which resource to export with every metrics.
   */
  resource_selector?: ResourceSelectorConfig;
  /**
   * The listen address
   *
   * @default "127.0.0.1:9090"
   */
  listen?: ListenAddr;
  /**
   * The path where prometheus will be exposed
   *
   * @default "/metrics"
   */
  path?: string;
}
/**
 * Tracing configuration
 */
export interface Tracing {
  /**
   * A way to expose trace id in response headers
   */
  experimental_response_trace_id?: ExposeTraceId;
  /**
   * Propagation configuration
   */
  propagation?: Propagation;
  /**
   * Common configuration
   */
  common?: TracingCommon;
  /**
   * OpenTelemetry native exporter configuration
   */
  otlp?: OTLPConfig;
  /**
   * Zipkin exporter configuration
   */
  zipkin?: ZipkinConfig;
  /**
   * Datadog exporter configuration
   */
  datadog?: DatadogConfig;
}
export interface ExposeTraceId {
  /**
   * Expose the trace_id in response headers
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Choose the header name to expose trace_id (default: apollo-trace-id)
   */
  header_name?: string | null;
  /**
   * Format of the trace ID in response headers
   */
  format?: TraceIdFormat;
}
/**
 * Configure propagation of traces. In general you won't have to do this as these are automatically configured
 * along with any exporter you configure.
 */
export interface Propagation {
  /**
   * Select a custom request header to set your own trace_id (header value must be convertible from hexadecimal to set a correct trace_id)
   */
  request?: RequestPropagation;
  /**
   * Propagate baggage https://www.w3.org/TR/baggage/
   *
   * @default false
   */
  baggage?: boolean;
  /**
   * Propagate trace context https://www.w3.org/TR/trace-context/
   *
   * @default false
   */
  trace_context?: boolean;
  /**
   * Propagate Jaeger
   *
   * @default false
   */
  jaeger?: boolean;
  /**
   * Propagate Datadog
   *
   * @default null
   */
  datadog?: boolean | null;
  /**
   * Propagate Zipkin
   *
   * @default false
   */
  zipkin?: boolean;
  /**
   * Propagate AWS X-Ray
   *
   * @default false
   */
  aws_xray?: boolean;
}
export interface RequestPropagation {
  /**
   * Choose the header name to expose trace_id (default: apollo-trace-id)
   */
  header_name: string;
  /**
   * The trace ID format that will be used when propagating to subgraph services.
   */
  format?: TraceIdFormat;
}
export interface TracingCommon {
  /**
   * The trace service name
   *
   * @default null
   */
  service_name?: string | null;
  /**
   * The trace service namespace
   *
   * @default null
   */
  service_namespace?: string | null;
  /**
   * The sampler, always_on, always_off or a decimal between 0.0 and 1.0
   */
  sampler?: SamplerOption;
  /**
   * Use datadog agent sampling. This means that all spans will be sent to the Datadog agent
   * and the `sampling.priority` attribute will be used to control if the span will then be sent to Datadog
   *
   * @default null
   */
  preview_datadog_agent_sampling?: boolean | null;
  /**
   * Whether to use parent based sampling
   *
   * @default true
   */
  parent_based_sampler?: boolean;
  /**
   * The maximum events per span before discarding
   *
   * @default 128
   */
  max_events_per_span?: number;
  /**
   * The maximum attributes per span before discarding
   *
   * @default 128
   */
  max_attributes_per_span?: number;
  /**
   * The maximum links per span before discarding
   *
   * @default 128
   */
  max_links_per_span?: number;
  /**
   * The maximum attributes per event before discarding
   *
   * @default 128
   */
  max_attributes_per_event?: number;
  /**
   * The maximum attributes per link before discarding
   *
   * @default 128
   */
  max_attributes_per_link?: number;
  /**
   * The Open Telemetry resource
   *
   * @default {}
   */
  resource?: {
    [k: string]: AttributeValue | undefined;
  };
}
export interface ZipkinConfig {
  /**
   * Enable zipkin
   */
  enabled: boolean;
  /**
   * The endpoint to send to
   */
  endpoint?: UriEndpoint;
  /**
   * Batch processor configuration
   */
  batch_processor?: BatchProcessorConfig;
  /**
   * Per-exporter sampler.
   *
   * Uses the same trace-ID-based algorithm as `telemetry.exporters.tracing.common.sampler`.
   * Accepts a decimal between 0.0 and 1.0, `always_on`, or `always_off`.
   * Should be ≤ the common sampler; setting it higher has no effect.
   *
   * When `parent_based_sampler` is enabled (the default), traces arriving with a `traceparent`
   * header already marked as sampled by the calling service will be passed through to this
   * exporter regardless of this sampler's value — including when set to `always_off`.
   */
  sampler?: SamplerOption | null;
}
export interface DatadogConfig {
  /**
   * Enable datadog
   */
  enabled: boolean;
  /**
   * The endpoint to send to
   */
  endpoint?: UriEndpoint;
  /**
   * batch processor configuration
   */
  batch_processor?: BatchProcessorConfig;
  /**
   * Enable datadog span mapping for span name and resource name.
   *
   * @default true
   */
  enable_span_mapping?: boolean;
  /**
   * Fixes the span names, this means that the APM view will show the original span names in the operation dropdown.
   *
   * @default true
   */
  fixed_span_names?: boolean;
  /**
   * Custom mapping to be used as the resource field in spans, defaults to:
   * router -> http.route
   * supergraph -> graphql.operation.name
   * query_planning -> graphql.operation.name
   * subgraph -> subgraph.name
   * subgraph_request -> subgraph.name
   * http_request -> http.route
   *
   * @default {}
   */
  resource_mapping?: {
    [k: string]: string | undefined;
  };
  /**
   * Which spans will be eligible for span stats to be collected for viewing in the APM view.
   * Defaults to true for `request`, `router`, `query_parsing`, `supergraph`, `execution`, `query_planning`, `subgraph`, `subgraph_request`, `connect`, `connect_request` and `http_request`.
   */
  span_metrics?: {
    [k: string]: boolean | undefined;
  };
  /**
   * Per-exporter sampler.
   *
   * Uses the same trace-ID-based algorithm as `telemetry.exporters.tracing.common.sampler`.
   * Accepts a decimal between 0.0 and 1.0, `always_on`, or `always_off`.
   * Should be ≤ the common sampler; setting it higher has no effect.
   *
   * When `parent_based_sampler` is enabled (the default), traces arriving with a `traceparent`
   * header already marked as sampled by the calling service will be passed through to this
   * exporter regardless of this sampler's value — including when set to `always_off`.
   *
   * Ignored when `preview_datadog_agent_sampling` is enabled — in that mode the Datadog agent
   * controls sampling via `sampling.priority` and all spans must be forwarded unfiltered.
   */
  sampler?: SamplerOption | null;
}
/**
 * Instrumentation configuration
 */
export interface Instrumentation {
  /**
   * Event configuration
   */
  events?: Events;
  /**
   * Span configuration
   */
  spans?: Spans;
  /**
   * Instrument configuration
   */
  instruments?: InstrumentsConfig;
}
/**
 * Events are
 */
export interface Events {
  /**
   * Router service events
   */
  router?: ExtendedRouterEventsConfigWithEvent;
  /**
   * Subgraph service events
   */
  supergraph?: ExtendedSupergraphEventsConfigWithEvent;
  /**
   * Supergraph service events
   */
  subgraph?: ExtendedSubgraphEventsConfigWithEvent;
  /**
   * Connector events
   */
  connector?: ExtendedConnectorEventsConfigWithEvent;
}
export interface ExtendedRouterEventsConfigWithEvent {
  /**
   * Log the router request
   */
  request?: StandardEventConfigRouterSelector;
  /**
   * Log the router response
   */
  response?: StandardEventConfigRouterSelector;
  /**
   * Log the router error
   */
  error?: StandardEventConfigRouterSelector;
  [k: string]: Event | StandardEventConfigRouterSelector | undefined;
}
/**
 * An event that can be logged as part of a trace.
 * The event has an implicit `type` attribute that matches the name of the event in the yaml
 * and a message that can be used to provide additional information.
 */
export interface Event {
  /**
   * The log level of the event.
   */
  level: EventLevelConfig;
  /**
   * The event message.
   */
  message: string;
  /**
   * When to trigger the event.
   */
  on: EventOn;
  /**
   * The event attributes.
   */
  attributes?: ExtendedRouterAttributesWithRouterSelector;
  /**
   * The event conditions.
   */
  condition?: ConditionRouterSelector;
  [k: string]: unknown | undefined;
}
/**
 * Common attributes for http server and client.
 * See https://opentelemetry.io/docs/specs/semconv/http/http-spans/#common-attributes
 */
export interface ExtendedRouterAttributesWithRouterSelector {
  /**
   * The datadog trace ID.
   * This can be output in logs and used to correlate traces in Datadog.
   */
  'dd.trace_id'?: StandardAttribute | null;
  /**
   * The OpenTelemetry trace ID.
   * This can be output in logs.
   */
  trace_id?: StandardAttribute | null;
  /**
   * All key values from trace baggage.
   *
   * @default null
   */
  baggage?: boolean | null;
  /**
   * Optional client name populated from the request headers.
   */
  'client.name'?: StandardAttribute | null | RouterSelector;
  /**
   * Optional client version populated from the request headers.
   */
  'client.version'?: StandardAttribute | null | RouterSelector;
  /**
   * Describes a class of error the operation ended with.
   * Examples:
   *
   * * timeout
   * * name_resolution_error
   * * 500
   *
   * Requirement level: Conditionally Required: If request has ended with an error.
   */
  'error.type'?: StandardAttribute | null;
  /**
   * The size of the request payload body in bytes. This is the number of bytes transferred excluding headers and is often, but not always, present as the Content-Length header. For requests using transport encoding, this should be the compressed size.
   * Examples:
   *
   * * 3495
   *
   * Requirement level: Recommended
   */
  'http.request.body.size'?: StandardAttribute | null;
  /**
   * HTTP request method.
   * Examples:
   *
   * * GET
   * * POST
   * * HEAD
   *
   * Requirement level: Required
   */
  'http.request.method'?: StandardAttribute | null;
  /**
   * The size of the response payload body in bytes. This is the number of bytes transferred excluding headers and is often, but not always, present as the Content-Length header. For requests using transport encoding, this should be the compressed size.
   * Examples:
   *
   * * 3495
   *
   * Requirement level: Recommended
   */
  'http.response.body.size'?: StandardAttribute | null;
  /**
   * HTTP response status code.
   * Examples:
   *
   * * 200
   *
   * Requirement level: Conditionally Required: If and only if one was received/sent.
   */
  'http.response.status_code'?: StandardAttribute | null;
  /**
   * OSI application layer or non-OSI equivalent.
   * Examples:
   *
   * * http
   * * spdy
   *
   * Requirement level: Recommended: if not default (http).
   */
  'network.protocol.name'?: StandardAttribute | null;
  /**
   * Version of the protocol specified in network.protocol.name.
   * Examples:
   *
   * * 1.0
   * * 1.1
   * * 2
   * * 3
   *
   * Requirement level: Recommended
   */
  'network.protocol.version'?: StandardAttribute | null;
  /**
   * OSI transport layer.
   * Examples:
   *
   * * tcp
   * * udp
   *
   * Requirement level: Conditionally Required
   */
  'network.transport'?: StandardAttribute | null;
  /**
   * OSI network layer or non-OSI equivalent.
   * Examples:
   *
   * * ipv4
   * * ipv6
   *
   * Requirement level: Recommended
   */
  'network.type'?: StandardAttribute | null;
  /**
   * The matched route (path template in the format used by the respective server framework).
   * Examples:
   *
   * * /graphql
   *
   * Requirement level: Conditionally Required: If and only if it’s available
   */
  'http.route'?: StandardAttribute | null;
  /**
   * Local socket address. Useful in case of a multi-IP host.
   * Examples:
   *
   * * 10.1.2.80
   * * /tmp/my.sock
   *
   * Requirement level: Opt-In
   */
  'network.local.address'?: StandardAttribute | null;
  /**
   * Local socket port. Useful in case of a multi-port host.
   * Examples:
   *
   * * 65123
   *
   * Requirement level: Opt-In
   */
  'network.local.port'?: StandardAttribute | null;
  /**
   * Peer address of the network connection - IP address or Unix domain socket name.
   * Examples:
   *
   * * 10.1.2.80
   * * /tmp/my.sock
   *
   * Requirement level: Recommended
   */
  'network.peer.address'?: StandardAttribute | null;
  /**
   * Peer port number of the network connection.
   * Examples:
   *
   * * 65123
   *
   * Requirement level: Recommended
   */
  'network.peer.port'?: StandardAttribute | null;
  /**
   * Name of the local HTTP server that received the request.
   * Examples:
   *
   * * example.com
   * * 10.1.2.80
   * * /tmp/my.sock
   *
   * Requirement level: Recommended
   */
  'server.address'?: StandardAttribute | null;
  /**
   * Port of the local HTTP server that received the request.
   * Examples:
   *
   * * 80
   * * 8080
   * * 443
   *
   * Requirement level: Recommended
   */
  'server.port'?: StandardAttribute | null;
  /**
   * The URI path component
   * Examples:
   *
   * * /search
   *
   * Requirement level: Required
   */
  'url.path'?: StandardAttribute | null;
  /**
   * The URI query component
   * Examples:
   *
   * * q=OpenTelemetry
   *
   * Requirement level: Conditionally Required: If and only if one was received/sent.
   */
  'url.query'?: StandardAttribute | null;
  /**
   * The URI scheme component identifying the used protocol.
   * Examples:
   *
   * * http
   * * https
   *
   * Requirement level: Required
   */
  'url.scheme'?: StandardAttribute | null;
  /**
   * Value of the HTTP User-Agent header sent by the client.
   * Examples:
   *
   * * CERN-LineMode/2.15
   * * libwww/2.17b3
   *
   * Requirement level: Recommended
   */
  'user_agent.original'?: StandardAttribute | null;
  [k: string]: RouterSelector | StandardAttribute | null | boolean | undefined;
}
export interface ExtendedSupergraphEventsConfigWithEvent {
  /**
   * Log the supergraph request
   */
  request?: StandardEventConfigSupergraphSelector;
  /**
   * Log the supergraph response
   */
  response?: StandardEventConfigSupergraphSelector;
  /**
   * Log the supergraph error
   */
  error?: StandardEventConfigSupergraphSelector;
  [k: string]: Event2 | StandardEventConfigSupergraphSelector | undefined;
}
/**
 * An event that can be logged as part of a trace.
 * The event has an implicit `type` attribute that matches the name of the event in the yaml
 * and a message that can be used to provide additional information.
 */
export interface Event2 {
  /**
   * The log level of the event.
   */
  level: EventLevelConfig;
  /**
   * The event message.
   */
  message: string;
  /**
   * When to trigger the event.
   */
  on: EventOn;
  /**
   * The event attributes.
   */
  attributes?: ExtendedSupergraphAttributesWithSupergraphSelector;
  /**
   * The event conditions.
   */
  condition?: ConditionSupergraphSelector;
  [k: string]: unknown | undefined;
}
/**
 * Attributes for Cost
 */
export interface ExtendedSupergraphAttributesWithSupergraphSelector {
  /**
   * The GraphQL document being executed.
   * Examples:
   *
   * * `query findBookById { bookById(id: ?) { name } }`
   *
   * Requirement level: Recommended
   */
  'graphql.document'?: StandardAttribute | null;
  /**
   * The name of the operation being executed.
   * Examples:
   *
   * * findBookById
   *
   * Requirement level: Recommended
   */
  'graphql.operation.name'?: StandardAttribute | null;
  /**
   * The type of the operation being executed.
   * Examples:
   *
   * * query
   * * subscription
   * * mutation
   *
   * Requirement level: Recommended
   */
  'graphql.operation.type'?: StandardAttribute | null;
  /**
   * The estimated cost of the operation using the currently configured cost model
   */
  'cost.estimated'?: StandardAttribute | null;
  /**
   * The actual cost of the operation using the currently configured cost model
   */
  'cost.actual'?: StandardAttribute | null;
  /**
   * The delta (estimated - actual) cost of the operation using the currently configured cost model
   */
  'cost.delta'?: StandardAttribute | null;
  /**
   * The cost result, this is an error code returned by the cost calculation or COST_OK
   */
  'cost.result'?: StandardAttribute | null;
  [k: string]: SupergraphSelector | StandardAttribute | null | undefined;
}
export interface ExtendedSubgraphEventsConfigWithEvent {
  /**
   * Log the subgraph request
   */
  request?: StandardEventConfigSubgraphSelector;
  /**
   * Log the subgraph response
   */
  response?: StandardEventConfigSubgraphSelector;
  /**
   * Log the subgraph error
   */
  error?: StandardEventConfigSubgraphSelector;
  [k: string]: Event3 | StandardEventConfigSubgraphSelector | undefined;
}
/**
 * An event that can be logged as part of a trace.
 * The event has an implicit `type` attribute that matches the name of the event in the yaml
 * and a message that can be used to provide additional information.
 */
export interface Event3 {
  /**
   * The log level of the event.
   */
  level: EventLevelConfig;
  /**
   * The event message.
   */
  message: string;
  /**
   * When to trigger the event.
   */
  on: EventOn;
  /**
   * The event attributes.
   */
  attributes?: ExtendedSubgraphAttributesWithSubgraphSelector;
  /**
   * The event conditions.
   */
  condition?: ConditionSubgraphSelector;
  [k: string]: unknown | undefined;
}
export interface ExtendedSubgraphAttributesWithSubgraphSelector {
  /**
   * The name of the subgraph
   * Examples:
   *
   * * products
   *
   * Requirement level: Required
   */
  'subgraph.name'?: StandardAttribute | null;
  /**
   * The GraphQL document being executed.
   * Examples:
   *
   * * `query findBookById { bookById(id: ?) { name } }`
   *
   * Requirement level: Recommended
   */
  'subgraph.graphql.document'?: StandardAttribute | null;
  /**
   * The name of the operation being executed.
   * Examples:
   *
   * * findBookById
   *
   * Requirement level: Recommended
   */
  'subgraph.graphql.operation.name'?: StandardAttribute | null;
  /**
   * The type of the operation being executed.
   * Examples:
   *
   * * query
   * * subscription
   * * mutation
   *
   * Requirement level: Recommended
   */
  'subgraph.graphql.operation.type'?: StandardAttribute | null;
  /**
   * The number of times the request has been resent
   */
  'http.request.resend_count'?: StandardAttribute | null;
  [k: string]: SubgraphSelector | StandardAttribute | null | undefined;
}
export interface ExtendedConnectorEventsConfigWithEvent {
  /**
   * Log the connector HTTP request
   */
  request?: StandardEventConfigConnectorSelector;
  /**
   * Log the connector HTTP response
   */
  response?: StandardEventConfigConnectorSelector;
  /**
   * Log the connector HTTP error
   */
  error?: StandardEventConfigConnectorSelector;
  [k: string]: Event4 | StandardEventConfigConnectorSelector | undefined;
}
/**
 * An event that can be logged as part of a trace.
 * The event has an implicit `type` attribute that matches the name of the event in the yaml
 * and a message that can be used to provide additional information.
 */
export interface Event4 {
  /**
   * The log level of the event.
   */
  level: EventLevelConfig;
  /**
   * The event message.
   */
  message: string;
  /**
   * When to trigger the event.
   */
  on: EventOn;
  /**
   * The event attributes.
   */
  attributes?: ExtendedConnectorAttributesWithConnectorSelector;
  /**
   * The event conditions.
   */
  condition?: ConditionConnectorSelector;
  [k: string]: unknown | undefined;
}
export interface ExtendedConnectorAttributesWithConnectorSelector {
  /**
   * The name of the subgraph containing the connector
   * Examples:
   *
   * * posts
   *
   * Requirement level: Required
   */
  'subgraph.name'?: StandardAttribute | null;
  /**
   * The name of the source for this connector, if defined
   * Examples:
   *
   * * posts_api
   *
   * Requirement level: Conditionally Required: If the connector has a source defined
   */
  'connector.source.name'?: StandardAttribute | null;
  /**
   * The HTTP method for the connector
   * Examples:
   *
   * * GET
   * * POST
   *
   * Requirement level: Required
   */
  'connector.http.method'?: StandardAttribute | null;
  /**
   * The connector URL template, relative to the source base URL if one is defined
   * Examples:
   *
   * * /users/{$this.id!}/post
   *
   * Requirement level: Required
   */
  'connector.url.template'?: StandardAttribute | null;
  [k: string]: ConnectorSelector | StandardAttribute | null | undefined;
}
export interface Spans {
  /**
   * Use new OpenTelemetry spec compliant span attributes or preserve existing. This will be defaulted in future to `spec_compliant`, eventually removed in future.
   */
  mode?: SpanMode;
  /**
   * The attributes to include by default in spans based on their level as specified in the otel semantic conventions and Apollo documentation.
   */
  default_attribute_requirement_level?: DefaultAttributeRequirementLevel;
  /**
   * Configuration of router spans.
   * Log events inherit attributes from the containing span, so attributes configured here will be included on log events for a request.
   * Router spans contain http request and response information and therefore contain http specific attributes.
   */
  router?: RouterSpans;
  /**
   * Configuration of supergraph spans.
   * Supergraph spans contain information about the graphql request and response and therefore contain graphql specific attributes.
   */
  supergraph?: SupergraphSpans;
  /**
   * Attributes to include on the subgraph span.
   * Subgraph spans contain information about the subgraph request and response and therefore contain subgraph specific attributes.
   */
  subgraph?: SubgraphSpans;
  /**
   * Attributes to include on the connector span.
   * Connector spans contain information about the connector request and response and therefore contain connector specific attributes.
   */
  connector?: ConnectorSpans;
  /**
   * Attributes to include on the HTTP client span.
   * HTTP client spans contain information about HTTP requests made to subgraphs, including any changes made by Rhai scripts.
   */
  http_client?: HttpClientSpans;
}
export interface RouterSpans {
  /**
   * Custom attributes that are attached to the router span.
   */
  attributes?: ExtendedRouterAttributesWithConditionalRouterSelector;
}
/**
 * Common attributes for http server and client.
 * See https://opentelemetry.io/docs/specs/semconv/http/http-spans/#common-attributes
 */
export interface ExtendedRouterAttributesWithConditionalRouterSelector {
  /**
   * The datadog trace ID.
   * This can be output in logs and used to correlate traces in Datadog.
   */
  'dd.trace_id'?: StandardAttribute | null;
  /**
   * The OpenTelemetry trace ID.
   * This can be output in logs.
   */
  trace_id?: StandardAttribute | null;
  /**
   * All key values from trace baggage.
   *
   * @default null
   */
  baggage?: boolean | null;
  /**
   * Optional client name populated from the request headers.
   */
  'client.name'?: StandardAttribute | null | ConditionalRouterSelector;
  /**
   * Optional client version populated from the request headers.
   */
  'client.version'?: StandardAttribute | null | ConditionalRouterSelector;
  /**
   * Describes a class of error the operation ended with.
   * Examples:
   *
   * * timeout
   * * name_resolution_error
   * * 500
   *
   * Requirement level: Conditionally Required: If request has ended with an error.
   */
  'error.type'?: StandardAttribute | null;
  /**
   * The size of the request payload body in bytes. This is the number of bytes transferred excluding headers and is often, but not always, present as the Content-Length header. For requests using transport encoding, this should be the compressed size.
   * Examples:
   *
   * * 3495
   *
   * Requirement level: Recommended
   */
  'http.request.body.size'?: StandardAttribute | null;
  /**
   * HTTP request method.
   * Examples:
   *
   * * GET
   * * POST
   * * HEAD
   *
   * Requirement level: Required
   */
  'http.request.method'?: StandardAttribute | null;
  /**
   * The size of the response payload body in bytes. This is the number of bytes transferred excluding headers and is often, but not always, present as the Content-Length header. For requests using transport encoding, this should be the compressed size.
   * Examples:
   *
   * * 3495
   *
   * Requirement level: Recommended
   */
  'http.response.body.size'?: StandardAttribute | null;
  /**
   * HTTP response status code.
   * Examples:
   *
   * * 200
   *
   * Requirement level: Conditionally Required: If and only if one was received/sent.
   */
  'http.response.status_code'?: StandardAttribute | null;
  /**
   * OSI application layer or non-OSI equivalent.
   * Examples:
   *
   * * http
   * * spdy
   *
   * Requirement level: Recommended: if not default (http).
   */
  'network.protocol.name'?: StandardAttribute | null;
  /**
   * Version of the protocol specified in network.protocol.name.
   * Examples:
   *
   * * 1.0
   * * 1.1
   * * 2
   * * 3
   *
   * Requirement level: Recommended
   */
  'network.protocol.version'?: StandardAttribute | null;
  /**
   * OSI transport layer.
   * Examples:
   *
   * * tcp
   * * udp
   *
   * Requirement level: Conditionally Required
   */
  'network.transport'?: StandardAttribute | null;
  /**
   * OSI network layer or non-OSI equivalent.
   * Examples:
   *
   * * ipv4
   * * ipv6
   *
   * Requirement level: Recommended
   */
  'network.type'?: StandardAttribute | null;
  /**
   * The matched route (path template in the format used by the respective server framework).
   * Examples:
   *
   * * /graphql
   *
   * Requirement level: Conditionally Required: If and only if it’s available
   */
  'http.route'?: StandardAttribute | null;
  /**
   * Local socket address. Useful in case of a multi-IP host.
   * Examples:
   *
   * * 10.1.2.80
   * * /tmp/my.sock
   *
   * Requirement level: Opt-In
   */
  'network.local.address'?: StandardAttribute | null;
  /**
   * Local socket port. Useful in case of a multi-port host.
   * Examples:
   *
   * * 65123
   *
   * Requirement level: Opt-In
   */
  'network.local.port'?: StandardAttribute | null;
  /**
   * Peer address of the network connection - IP address or Unix domain socket name.
   * Examples:
   *
   * * 10.1.2.80
   * * /tmp/my.sock
   *
   * Requirement level: Recommended
   */
  'network.peer.address'?: StandardAttribute | null;
  /**
   * Peer port number of the network connection.
   * Examples:
   *
   * * 65123
   *
   * Requirement level: Recommended
   */
  'network.peer.port'?: StandardAttribute | null;
  /**
   * Name of the local HTTP server that received the request.
   * Examples:
   *
   * * example.com
   * * 10.1.2.80
   * * /tmp/my.sock
   *
   * Requirement level: Recommended
   */
  'server.address'?: StandardAttribute | null;
  /**
   * Port of the local HTTP server that received the request.
   * Examples:
   *
   * * 80
   * * 8080
   * * 443
   *
   * Requirement level: Recommended
   */
  'server.port'?: StandardAttribute | null;
  /**
   * The URI path component
   * Examples:
   *
   * * /search
   *
   * Requirement level: Required
   */
  'url.path'?: StandardAttribute | null;
  /**
   * The URI query component
   * Examples:
   *
   * * q=OpenTelemetry
   *
   * Requirement level: Conditionally Required: If and only if one was received/sent.
   */
  'url.query'?: StandardAttribute | null;
  /**
   * The URI scheme component identifying the used protocol.
   * Examples:
   *
   * * http
   * * https
   *
   * Requirement level: Required
   */
  'url.scheme'?: StandardAttribute | null;
  /**
   * Value of the HTTP User-Agent header sent by the client.
   * Examples:
   *
   * * CERN-LineMode/2.15
   * * libwww/2.17b3
   *
   * Requirement level: Recommended
   */
  'user_agent.original'?: StandardAttribute | null;
  [k: string]: ConditionalRouterSelector | StandardAttribute | null | boolean | undefined;
}
export interface SupergraphSpans {
  /**
   * Custom attributes that are attached to the supergraph span.
   */
  attributes?: ExtendedSupergraphAttributesWithConditionalSupergraphSelector;
}
/**
 * Attributes for Cost
 */
export interface ExtendedSupergraphAttributesWithConditionalSupergraphSelector {
  /**
   * The GraphQL document being executed.
   * Examples:
   *
   * * `query findBookById { bookById(id: ?) { name } }`
   *
   * Requirement level: Recommended
   */
  'graphql.document'?: StandardAttribute | null;
  /**
   * The name of the operation being executed.
   * Examples:
   *
   * * findBookById
   *
   * Requirement level: Recommended
   */
  'graphql.operation.name'?: StandardAttribute | null;
  /**
   * The type of the operation being executed.
   * Examples:
   *
   * * query
   * * subscription
   * * mutation
   *
   * Requirement level: Recommended
   */
  'graphql.operation.type'?: StandardAttribute | null;
  /**
   * The estimated cost of the operation using the currently configured cost model
   */
  'cost.estimated'?: StandardAttribute | null;
  /**
   * The actual cost of the operation using the currently configured cost model
   */
  'cost.actual'?: StandardAttribute | null;
  /**
   * The delta (estimated - actual) cost of the operation using the currently configured cost model
   */
  'cost.delta'?: StandardAttribute | null;
  /**
   * The cost result, this is an error code returned by the cost calculation or COST_OK
   */
  'cost.result'?: StandardAttribute | null;
  [k: string]: ConditionalSupergraphSelector | StandardAttribute | null | undefined;
}
export interface SubgraphSpans {
  /**
   * Custom attributes that are attached to the subgraph span.
   */
  attributes?: ExtendedSubgraphAttributesWithConditionalSubgraphSelector;
}
export interface ExtendedSubgraphAttributesWithConditionalSubgraphSelector {
  /**
   * The name of the subgraph
   * Examples:
   *
   * * products
   *
   * Requirement level: Required
   */
  'subgraph.name'?: StandardAttribute | null;
  /**
   * The GraphQL document being executed.
   * Examples:
   *
   * * `query findBookById { bookById(id: ?) { name } }`
   *
   * Requirement level: Recommended
   */
  'subgraph.graphql.document'?: StandardAttribute | null;
  /**
   * The name of the operation being executed.
   * Examples:
   *
   * * findBookById
   *
   * Requirement level: Recommended
   */
  'subgraph.graphql.operation.name'?: StandardAttribute | null;
  /**
   * The type of the operation being executed.
   * Examples:
   *
   * * query
   * * subscription
   * * mutation
   *
   * Requirement level: Recommended
   */
  'subgraph.graphql.operation.type'?: StandardAttribute | null;
  /**
   * The number of times the request has been resent
   */
  'http.request.resend_count'?: StandardAttribute | null;
  [k: string]: ConditionalSubgraphSelector | StandardAttribute | null | undefined;
}
export interface ConnectorSpans {
  /**
   * Custom attributes that are attached to the connector span.
   */
  attributes?: ExtendedConnectorAttributesWithConditionalConnectorSelector;
}
export interface ExtendedConnectorAttributesWithConditionalConnectorSelector {
  /**
   * The name of the subgraph containing the connector
   * Examples:
   *
   * * posts
   *
   * Requirement level: Required
   */
  'subgraph.name'?: StandardAttribute | null;
  /**
   * The name of the source for this connector, if defined
   * Examples:
   *
   * * posts_api
   *
   * Requirement level: Conditionally Required: If the connector has a source defined
   */
  'connector.source.name'?: StandardAttribute | null;
  /**
   * The HTTP method for the connector
   * Examples:
   *
   * * GET
   * * POST
   *
   * Requirement level: Required
   */
  'connector.http.method'?: StandardAttribute | null;
  /**
   * The connector URL template, relative to the source base URL if one is defined
   * Examples:
   *
   * * /users/{$this.id!}/post
   *
   * Requirement level: Required
   */
  'connector.url.template'?: StandardAttribute | null;
  [k: string]: ConditionalConnectorSelector | StandardAttribute | null | undefined;
}
export interface HttpClientSpans {
  /**
   * Custom attributes that are attached to the HTTP client span.
   */
  attributes?: ExtendedHttpClientAttributesWithConditionalHttpClientSelector;
}
export interface ExtendedHttpClientAttributesWithConditionalHttpClientSelector {
  [k: string]: ConditionalHttpClientSelector | undefined;
}
export interface InstrumentsConfig {
  /**
   * The attributes and instruments to include by default in instruments based on their level as specified in the otel semantic conventions and Apollo documentation.
   */
  default_requirement_level?: DefaultAttributeRequirementLevel;
  /**
   * Router service instruments. For more information see documentation on Router lifecycle.
   */
  router?: ExtendedRouterInstrumentsConfigWithInstrument;
  /**
   * Supergraph service instruments. For more information see documentation on Router lifecycle.
   */
  supergraph?: ExtendedSupergraphInstrumentsConfigWithInstrument;
  /**
   * Subgraph service instruments. For more information see documentation on Router lifecycle.
   */
  subgraph?: ExtendedSubgraphInstrumentsConfigWithInstrument;
  /**
   * Connector service instruments.
   */
  connector?: ExtendedConnectorInstrumentsConfigWithInstrument;
  /**
   * GraphQL response field instruments.
   */
  graphql?: ExtendedGraphQLInstrumentsConfigWithInstrument;
  /**
   * Cache instruments
   */
  cache?: ExtendedCacheInstrumentsConfigWithInstrument;
}
export interface ExtendedRouterInstrumentsConfigWithInstrument {
  /**
   * Histogram of server request duration
   */
  'http.server.request.duration'?: StandardInstrumentExtendedRouterAttributesWithRouterSelector;
  /**
   * Counter of active requests
   */
  'http.server.active_requests'?: StandardInstrumentActiveRequestsAttributes;
  /**
   * Histogram of server request body size
   */
  'http.server.request.body.size'?: StandardInstrumentExtendedRouterAttributesWithRouterSelector;
  /**
   * Histogram of server response body size
   */
  'http.server.response.body.size'?: StandardInstrumentExtendedRouterAttributesWithRouterSelector;
  /**
   * Histogram of router overhead (time not spent in subgraph requests). The default unit is
   * seconds, but this can be changed with selectors
   */
  'apollo.router.overhead'?: StandardInstrumentExtendedRouterOverheadAttributesWithRouterSelector;
  /**
   * Counter of subscriptions terminated
   */
  'apollo.router.operations.subscriptions.terminated.client'?: StandardInstrumentExtendedSubscriptionsTerminatedAttributesWithRouterSelector;
  [k: string]:
    | Instrument
    | StandardInstrumentExtendedRouterAttributesWithRouterSelector
    | StandardInstrumentActiveRequestsAttributes
    | StandardInstrumentExtendedRouterOverheadAttributesWithRouterSelector
    | StandardInstrumentExtendedSubscriptionsTerminatedAttributesWithRouterSelector
    | undefined;
}
export interface ActiveRequestsAttributes {
  /**
   * The HTTP request method
   *
   * @default false
   */
  'http.request.method'?: boolean;
  /**
   * The server address
   *
   * @default false
   */
  'server.address'?: boolean;
  /**
   * The server port
   *
   * @default false
   */
  'server.port'?: boolean;
  /**
   * The URL scheme
   *
   * @default false
   */
  'url.scheme'?: boolean;
}
/**
 * Empty attributes struct for router overhead - no standard attributes, only custom selectors
 */
export interface ExtendedRouterOverheadAttributesWithRouterSelector {
  [k: string]: RouterSelector | undefined;
}
export interface ExtendedSubscriptionsTerminatedAttributesWithRouterSelector {
  /**
   * The reason the subscription terminated
   *
   * @default null
   */
  reason?: boolean | null;
  /**
   * The subgraph name
   *
   * @default null
   */
  'subgraph.name'?: boolean | null;
  /**
   * The client name
   *
   * @default null
   */
  'client.name'?: boolean | null;
  [k: string]: RouterSelector | boolean | null | undefined;
}
export interface Instrument {
  /**
   * The type of instrument.
   */
  type: InstrumentType;
  /**
   * The value of the instrument.
   */
  value: RouterValue;
  /**
   * The description of the instrument.
   */
  description: string;
  /**
   * The units of the instrument, e.g. "ms", "bytes", "requests".
   */
  unit: string;
  /**
   * Attributes to include on the instrument.
   */
  attributes?: ExtendedRouterAttributesWithRouterSelector;
  /**
   * The instrument conditions.
   */
  condition?: ConditionRouterSelector;
}
export interface ExtendedSupergraphInstrumentsConfigWithInstrument {
  /**
   * A histogram of the estimated cost of the operation using the currently configured cost model
   */
  'cost.estimated'?: StandardInstrumentExtendedSupergraphAttributesWithSupergraphSelector;
  /**
   * A histogram of the actual cost of the operation using the currently configured cost model
   */
  'cost.actual'?: StandardInstrumentExtendedSupergraphAttributesWithSupergraphSelector;
  /**
   * A histogram of the delta between the estimated and actual cost of the operation using the currently configured cost model
   */
  'cost.delta'?: StandardInstrumentExtendedSupergraphAttributesWithSupergraphSelector;
  [k: string]: Instrument2 | StandardInstrumentExtendedSupergraphAttributesWithSupergraphSelector | undefined;
}
export interface Instrument2 {
  /**
   * The type of instrument.
   */
  type: InstrumentType;
  /**
   * The value of the instrument.
   */
  value: SupergraphValue;
  /**
   * The description of the instrument.
   */
  description: string;
  /**
   * The units of the instrument, e.g. "ms", "bytes", "requests".
   */
  unit: string;
  /**
   * Attributes to include on the instrument.
   */
  attributes?: ExtendedSupergraphAttributesWithSupergraphSelector;
  /**
   * The instrument conditions.
   */
  condition?: ConditionSupergraphSelector;
}
export interface ExtendedSubgraphInstrumentsConfigWithInstrument {
  /**
   * Histogram of client request duration
   */
  'http.client.request.duration'?: StandardInstrumentExtendedSubgraphAttributesWithSubgraphSelector;
  /**
   * Histogram of client request body size
   */
  'http.client.request.body.size'?: StandardInstrumentExtendedSubgraphAttributesWithSubgraphSelector;
  /**
   * Histogram of client response body size
   */
  'http.client.response.body.size'?: StandardInstrumentExtendedSubgraphAttributesWithSubgraphSelector;
  [k: string]: Instrument3 | StandardInstrumentExtendedSubgraphAttributesWithSubgraphSelector | undefined;
}
export interface Instrument3 {
  /**
   * The type of instrument.
   */
  type: InstrumentType;
  /**
   * The value of the instrument.
   */
  value: SubgraphValue;
  /**
   * The description of the instrument.
   */
  description: string;
  /**
   * The units of the instrument, e.g. "ms", "bytes", "requests".
   */
  unit: string;
  /**
   * Attributes to include on the instrument.
   */
  attributes?: ExtendedSubgraphAttributesWithSubgraphSelector;
  /**
   * The instrument conditions.
   */
  condition?: ConditionSubgraphSelector;
}
export interface ExtendedConnectorInstrumentsConfigWithInstrument {
  /**
   * Histogram of client request duration
   */
  'http.client.request.duration'?: StandardInstrumentExtendedConnectorAttributesWithConnectorSelector;
  /**
   * Histogram of client request body size
   */
  'http.client.request.body.size'?: StandardInstrumentExtendedConnectorAttributesWithConnectorSelector;
  /**
   * Histogram of client response body size
   */
  'http.client.response.body.size'?: StandardInstrumentExtendedConnectorAttributesWithConnectorSelector;
  [k: string]: Instrument4 | StandardInstrumentExtendedConnectorAttributesWithConnectorSelector | undefined;
}
export interface Instrument4 {
  /**
   * The type of instrument.
   */
  type: InstrumentType;
  /**
   * The value of the instrument.
   */
  value: ConnectorValue;
  /**
   * The description of the instrument.
   */
  description: string;
  /**
   * The units of the instrument, e.g. "ms", "bytes", "requests".
   */
  unit: string;
  /**
   * Attributes to include on the instrument.
   */
  attributes?: ExtendedConnectorAttributesWithConnectorSelector;
  /**
   * The instrument conditions.
   */
  condition?: ConditionConnectorSelector;
}
export interface ExtendedGraphQLInstrumentsConfigWithInstrument {
  /**
   * A histogram of the length of a selected field in the GraphQL response
   */
  'list.length'?: StandardInstrumentExtendedGraphQLAttributesWithGraphQLSelector;
  /**
   * A counter of the number of times a field is used.
   */
  'field.execution'?: StandardInstrumentExtendedGraphQLAttributesWithGraphQLSelector;
  [k: string]: Instrument5 | StandardInstrumentExtendedGraphQLAttributesWithGraphQLSelector | undefined;
}
export interface ExtendedGraphQLAttributesWithGraphQLSelector {
  /**
   * The GraphQL field name
   */
  'graphql.field.name'?: StandardAttribute | null;
  /**
   * The GraphQL field type
   */
  'graphql.field.type'?: StandardAttribute | null;
  /**
   * If the field is a list, the length of the list
   */
  'graphql.list.length'?: StandardAttribute | null;
  /**
   * The GraphQL operation name
   */
  'graphql.operation.name'?: StandardAttribute | null;
  /**
   * The GraphQL type name
   */
  'graphql.type.name'?: StandardAttribute | null;
  [k: string]: GraphQLSelector | StandardAttribute | null | undefined;
}
export interface Instrument5 {
  /**
   * The type of instrument.
   */
  type: InstrumentType;
  /**
   * The value of the instrument.
   */
  value: GraphQLValue;
  /**
   * The description of the instrument.
   */
  description: string;
  /**
   * The units of the instrument, e.g. "ms", "bytes", "requests".
   */
  unit: string;
  /**
   * Attributes to include on the instrument.
   */
  attributes?: ExtendedGraphQLAttributesWithGraphQLSelector;
  /**
   * The instrument conditions.
   */
  condition?: ConditionGraphQLSelector;
}
export interface ExtendedCacheInstrumentsConfigWithInstrument {
  /**
   * A counter of times we have a cache hit or cache miss (deprecated)
   */
  'apollo.router.operations.entity.cache'?: StandardInstrumentExtendedCacheAttributesWithSubgraphSelector;
  /**
   * A counter of times we have a cache hit or cache miss
   */
  'apollo.router.response.cache'?: StandardInstrumentExtendedCacheAttributesWithSubgraphSelector;
  [k: string]: Instrument6 | StandardInstrumentExtendedCacheAttributesWithSubgraphSelector | undefined;
}
export interface ExtendedCacheAttributesWithSubgraphSelector {
  /**
   * Entity type
   */
  'graphql.type.name'?: StandardAttribute | null;
  [k: string]: SubgraphSelector | StandardAttribute | null | undefined;
}
export interface Instrument6 {
  /**
   * The type of instrument.
   */
  type: InstrumentType;
  /**
   * The value of the instrument.
   */
  value: SubgraphValue;
  /**
   * The description of the instrument.
   */
  description: string;
  /**
   * The units of the instrument, e.g. "ms", "bytes", "requests".
   */
  unit: string;
  /**
   * Attributes to include on the instrument.
   */
  attributes?: ExtendedCacheAttributesWithSubgraphSelector;
  /**
   * The instrument conditions.
   */
  condition?: ConditionSubgraphSelector;
}
/**
 * Configuration for the traffic shaping plugin
 */
export interface TrafficShapingConfig {
  /**
   * Applied at the router level
   */
  router?: RouterShaping | null;
  /**
   * Applied on all subgraphs
   */
  all?: SubgraphShaping | null;
  /**
   * Applied on specific subgraphs
   */
  subgraphs?: {
    [k: string]: SubgraphShaping | undefined;
  };
  /**
   * Applied on specific subgraphs
   */
  connector?: ConnectorsShapingConfig;
  /**
   * DEPRECATED, now always enabled: Enable variable deduplication optimization when sending requests to subgraphs (https://github.com/apollographql/router/issues/87)
   *
   * @default null
   */
  deduplicate_variables?: boolean | null;
}
export interface RouterShaping {
  /**
   * The global concurrency limit
   */
  concurrency_limit?: number | null;
  /**
   * Enable global rate limiting
   */
  global_rate_limit?: RateLimitConf | null;
  /**
   * Enable timeout for incoming requests
   *
   * @default null
   */
  timeout?: string;
}
export interface RateLimitConf {
  /**
   * Number of requests allowed
   */
  capacity: number;
  /**
   * Per interval
   */
  interval: string;
}
/**
 * Traffic shaping options
 */
export interface SubgraphShaping {
  /**
   * Enable query deduplication
   */
  deduplicate_query?: boolean | null;
  /**
   * Enable compression for subgraphs (available compressions are deflate, br, gzip)
   */
  compression?: Compression | null;
  /**
   * Enable global rate limiting
   */
  global_rate_limit?: RateLimitConf | null;
  /**
   * Enable timeout for incoming requests
   *
   * @default null
   */
  timeout?: string;
  /**
   * Enable HTTP2 for subgraphs
   */
  experimental_http2?: Http2Config | null;
  /**
   * DNS resolution strategy for subgraphs
   */
  dns_resolution_strategy?: DnsResolutionStrategy | null;
  /**
   * Specify a timeout for idle sockets being kept-alive in the client's connection pool
   *
   * @default {"secs":15,"nanos":0}
   */
  pool_idle_timeout?: string | null;
  /**
   * Configure the interval for HTTP/2 keep-alive pings. Requires HTTP/2 to be enabled. If
   * unset (the default), keep-alive pings are disabled.
   *
   * @default null
   */
  experimental_http2_keep_alive_interval?: string | null;
  /**
   * Configure the timeout for HTTP/2 keep-alive pings. Requires HTTP/2 to be enabled and
   * `experimental_http2_keep_alive_interval` to be set. Defaults to 20 seconds.
   *
   * @default null
   */
  experimental_http2_keep_alive_timeout?: string | null;
}
export interface ConnectorsShapingConfig {
  /**
   * Applied on all connectors
   */
  all?: ConnectorShaping | null;
  /**
   * Applied on specific connector sources
   */
  sources?: {
    [k: string]: ConnectorShaping | undefined;
  };
}
export interface ConnectorShaping {
  /**
   * Enable compression for connectors (available compressions are deflate, br, gzip)
   */
  compression?: Compression | null;
  /**
   * Enable global rate limiting
   */
  global_rate_limit?: RateLimitConf | null;
  /**
   * Enable timeout for connectors requests
   *
   * @default null
   */
  timeout?: string;
  /**
   * Enable HTTP2 for connectors
   */
  experimental_http2?: Http2Config | null;
  /**
   * DNS resolution strategy for connectors
   */
  dns_resolution_strategy?: DnsResolutionStrategy | null;
  /**
   * Specify a timeout for idle sockets being kept-alive in the client's connection pool
   *
   * @default {"secs":15,"nanos":0}
   */
  pool_idle_timeout?: string | null;
  /**
   * Configure the interval for HTTP/2 keep-alive pings. Requires HTTP/2 to be enabled. If
   * unset (the default), keep-alive pings are disabled.
   *
   * @default null
   */
  experimental_http2_keep_alive_interval?: string | null;
  /**
   * Configure the timeout for HTTP/2 keep-alive pings. Requires HTTP/2 to be enabled and
   * `experimental_http2_keep_alive_interval` to be set. Defaults to 20 seconds.
   *
   * @default null
   */
  experimental_http2_keep_alive_timeout?: string | null;
}
/**
 * Configuration for Batching
 */
export interface Batching {
  /**
   * Activates Batching (disabled by default)
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Batching mode
   *
   * @default "batch_http_link"
   */
  mode?: BatchingMode;
  /**
   * Subgraph options for batching
   *
   * @default null
   */
  subgraph?: SubgraphCommonBatchingConfigConfiguration | null;
  /**
   * Maximum size for a batch
   *
   * @default null
   */
  maximum_size?: number | null;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphCommonBatchingConfigConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"enabled":false}
   */
  all?: CommonBatchingConfig;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: CommonBatchingConfig | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Common options for configuring subgraph batching
 */
export interface CommonBatchingConfig {
  /**
   * Whether this batching config should be enabled
   *
   * @default false
   */
  enabled?: boolean;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphHoistOrphanErrorsConfiguration {
  /**
   * options applying to all subgraphs
   *
   * @default {"enabled":false}
   */
  all?: HoistOrphanErrors;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: HoistOrphanErrors | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Per-subgraph configuration for hoisting orphan errors.
 *
 * "Orphan errors" are errors from entity fetches that lack a valid `_entities` path.
 * When hoisting is enabled, these errors are assigned to the nearest non-array
 * ancestor in the response path, preventing them from being duplicated across
 * every element in an array.
 */
export interface HoistOrphanErrors {
  /**
   * Enable hoisting of orphan errors for this subgraph.
   *
   * @default false
   */
  enabled?: boolean;
}
/**
 * Configuration for one subgraph for the `mock_subgraphs` plugin
 */
export interface SubgraphConfig {
  /**
   * HTTP headers for the subgraph response
   */
  headers?: {
    [k: string]: string | undefined;
  };
  /**
   * Data for `query` operations (excluding the special `_entities` field)
   *
   * In maps nested in this one (but not at the top level), the `__cacheTags` key is special.
   * Instead of representing a field that can be selected, when its parent field is selected
   * its value is expected to be an array which is appended
   * to the `response.extensions["apolloCacheTags"]` array.
   *
   * @default {}
   */
  query?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Data for `mutation` operations
   *
   * @default null
   */
  mutation?: {
    [k: string]: unknown | undefined;
  } | null;
  /**
   * Entities that can be queried through Federation’s special `_entities` field
   *
   * In maps directly in the top-level `Vec` (but not in other maps nested deeper),
   * the `__cacheTags` key is special.
   * Instead of representing a field that can be selected, when its parent entity is selected
   * its contents are added to the `response.extensions["apolloEntityCacheTags"]` array.
   *
   * @default []
   */
  entities?: {
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
/**
 * Configuration for response caching
 */
export interface Config8 {
  /**
   * Enable or disable the response caching feature
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Enable debug mode for the debugger
   *
   * @default false
   */
  debug?: boolean;
  /**
   * Whether to include a Cache-Control header in the supergraph response sent to clients.
   * When set to false, the router will not set a Cache-Control header on the client response,
   * while all internal caching behavior (TTL calculations, Redis storage, cache debugger) remains unchanged.
   * Defaults to true for backward compatibility.
   *
   * @default true
   */
  include_cache_control_header_on_router_response?: boolean;
  /**
   * Configure invalidation per subgraph
   */
  subgraph: SubgraphSubgraphConfiguration2;
  /**
   * Global invalidation configuration
   */
  invalidation?: InvalidationEndpointConfig2 | null;
  /**
   * Buffer size for known private queries (default: 2048)
   *
   * @default 2048
   */
  private_queries_buffer_size?: number;
  /**
   * Propagation of aggregated response_cache cache tags to the supergraph response.
   * Off by default; opt in to surface cache tags to a CDN for tag-based purging. See
   * `CdnInvalidationConfig` for the individual fields.
   */
  cdn_invalidation?: CdnInvalidationConfig;
}
/**
 * Configuration options pertaining to the subgraph server component.
 */
export interface SubgraphSubgraphConfiguration2 {
  /**
   * options applying to all subgraphs
   *
   * @default {"redis":null,"ttl":null,"enabled":true,"private_id":null,"invalidation":null}
   */
  all?: Subgraph2;
  /**
   * per subgraph options
   *
   * @default {}
   */
  subgraphs?: {
    [k: string]: Subgraph2 | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Per subgraph configuration for response caching
 */
export interface Subgraph2 {
  /**
   * Redis configuration
   *
   * @default null
   */
  redis?: Config9 | null;
  /**
   * expiration for all keys for this subgraph, unless overridden by the `Cache-Control` header in subgraph responses
   *
   * @default null
   */
  ttl?: Ttl | null;
  /**
   * activates caching for this subgraph, overrides the global configuration
   *
   * @default true
   */
  enabled?: boolean | null;
  /**
   * Context key used to separate cache sections per user
   *
   * @default null
   */
  private_id?: string | null;
  /**
   * Invalidation configuration
   *
   * @default null
   */
  invalidation?: SubgraphInvalidationConfig2 | null;
}
/**
 * Redis cache configuration
 */
export interface Config9 {
  /**
   * List of URLs to the Redis cluster
   */
  urls: string[];
  /**
   * Redis username if not provided in the URLs. This field takes precedence over the username in the URL
   */
  username?: string | null;
  /**
   * Redis password if not provided in the URLs. This field takes precedence over the password in the URL
   */
  password?: string | null;
  /**
   * Timeout for Redis fetch commands (default: 150ms)
   *
   * @default {"secs":0,"nanos":0}
   */
  fetch_timeout?: string | null;
  /**
   * Timeout for Redis insert commands (default: 500ms)
   *
   * Inserts are processed asynchronously, so this will not affect response duration.
   *
   * @default {"secs":0,"nanos":0}
   */
  insert_timeout?: string | null;
  /**
   * Timeout for Redis invalidation commands (default: 1s)
   *
   * @default {"secs":0,"nanos":0}
   */
  invalidate_timeout?: string | null;
  /**
   * Timeout for Redis maintenance commands (default: 500ms)
   *
   * Maintenance tasks are processed asynchronously, so this will not affect response duration.
   *
   * @default {"secs":0,"nanos":0}
   */
  maintenance_timeout?: string | null;
  /**
   * namespace used to prefix Redis keys
   */
  namespace?: string | null;
  /**
   * TLS client configuration
   *
   * @default null
   */
  tls?: TlsClient | null;
  /**
   * Prevents the router from starting if it cannot connect to Redis
   *
   * @default false
   */
  required_to_start?: boolean;
  /**
   * The size of the Redis connection pool (default: 5)
   *
   * @default 5
   */
  pool_size?: number;
  /**
   * Interval for collecting Redis metrics (default: 1s)
   *
   * @default {"secs":0,"nanos":0}
   */
  metrics_interval?: string | null;
}
export interface SubgraphInvalidationConfig2 {
  /**
   * Enable the invalidation
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Shared key needed to request the invalidation endpoint
   *
   * @default ""
   */
  shared_key?: string;
  /**
   * Which invalidation indexes to maintain for this subgraph's cached entries. Defaults to
   * all three (`subgraph`, `type`, `cache_tag`) enabled, matching the original
   * `response_cache` behavior. Operators with workloads that only invalidate by a subset of
   * modes can opt out of the unused indexes to reduce per-insert Redis work.
   *
   * Setting all three to `false` disables invalidation indexing entirely; the `/invalidation`
   * endpoint then returns HTTP 400 for any request against this subgraph. This shape is
   * useful for pure TTL-based caching without an invalidation API.
   *
   * @default {"subgraph":true,"type":true,"cache_tag":true}
   */
  indexes?: InvalidationIndexes;
}
/**
 * Which invalidation indexes a subgraph maintains for its cached entries. Each field controls
 * whether the corresponding ZSET is written on cache inserts and whether the corresponding
 * invalidation request kind is honored at the `/invalidation` endpoint.
 *
 * All three indexes are enabled by default. Operators with workloads that only ever invalidate
 * by a subset of modes can opt out of the unused indexes to reduce per-insert Redis work.
 *
 * Note: `indexes` is **additive only**. Enabling a previously-disabled index does NOT
 * retroactively index existing cache entries. If a deployment changes from
 * `{cache_tag: true}` to `{cache_tag: true, subgraph: true}`, the `subgraph-{name}` ZSET will
 * be populated only for entries written after the config change. Pre-change entries are
 * invisible to `By subgraph` invalidation requests until they age out via TTL. To bring the
 * new index online over the full cache set, flush Redis before enabling the additional index.
 */
export interface InvalidationIndexes {
  /**
   * Maintain the `subgraph-{name}` index. Required for `By subgraph` invalidation requests.
   *
   * @default true
   */
  subgraph?: boolean;
  /**
   * Maintain the by-type index. Required for `By type` invalidation requests.
   *
   * @default true
   */
  type?: boolean;
  /**
   * Maintain the per-tag indexes for `apolloCacheTags`, `apolloEntityCacheTags`, and resolved
   * `@cacheTag` directive values. Required for `By cache tag` invalidation requests.
   *
   * @default true
   */
  cache_tag?: boolean;
}
export interface InvalidationEndpointConfig2 {
  /**
   * Specify on which path you want to listen for invalidation endpoint.
   */
  path: string;
  /**
   * Listen address on which the invalidation endpoint must listen.
   */
  listen: ListenAddr;
}
/**
 * Configuration for surfacing invalidation labels to a CDN as a header (for example, Cloudflare)
 * separated by a delimiting character (by default, ",")
 *
 * When enabled, the router collects the union of cache tags contributed by each subgraph
 * (from `apolloCacheTags`, `apolloEntityCacheTags`, and resolved `@cacheTag` directive values)
 * and emits them as a single configurable header on the supergraph response. The coarser
 * `subgraph`/`type` labels are always recorded onto the request context (available to
 * coprocessors or Rhai regardless of this config), but the fine-grained tag values are only
 * aggregated when `enabled` is `true` — there's no way to read the full label set from context
 * without also enabling header emission.
 */
export interface CdnInvalidationConfig {
  /**
   * Whether to emit the configured header on the supergraph response. Defaults to false.
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Name of the invalidation labels header used by CDNs
   *
   * @default "Cache-Tag"
   */
  header_name?: string;
  /**
   * The delimiter used by the invalidation labels header (eg, `" "`, `","`). Defaults to `","`.
   *
   * @default ","
   */
  header_delimiter?: string;
  /**
   * Maximum number of bytes for the joined header value. When the joined value would exceed
   * this size, `experimental_on_overflow` decides what to do. Defaults to 16kb.
   *
   * @default 16384
   */
  max_bytes?: number;
  /**
   * What to do when the joined header value would exceed `max_bytes`.
   *
   * This is an experimental configuration option that might be removed in future releases,
   * please use caution when deciding to use it. Defaults to `truncate`.
   *
   * @default "truncate"
   */
  experimental_on_overflow?: OverflowBehavior;
}
