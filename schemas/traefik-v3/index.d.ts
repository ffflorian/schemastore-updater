/* eslint-disable */

/**
 * A duration, either as an integer number of seconds or as a string understood by `time.ParseDuration`, such as `500ms` or `1m30s`.
 */
export type Duration = string | number;

export interface TraefikV3StaticConfiguration {
  accessLog?: TypesAccessLog;
  api?: StaticAPI;
  certificatesResolvers?: {
    [k: string]: StaticCertificateResolver | undefined;
  };
  core?: StaticCore;
  entryPoints?: {
    [k: string]: StaticEntryPoint | undefined;
  };
  experimental?: StaticExperimental;
  global?: StaticGlobal;
  hostResolver?: TypesHostResolverConfig;
  log?: TypesTraefikLog;
  metrics?: TypesMetrics;
  ocsp?: TlsOCSPConfig;
  ping?: PingHandler;
  providers?: StaticProviders;
  serversTransport?: StaticServersTransport;
  spiffe?: StaticSpiffeClientConfig;
  tcpServersTransport?: StaticTCPServersTransport;
  tracing?: StaticTracing;
  [k: string]: unknown | undefined;
}
export interface TypesAccessLog {
  addInternals?: boolean;
  dualOutput?: boolean;
  bufferingSize?: number;
  fields?: TypesAccessLogFields;
  filePath?: string;
  filters?: TypesAccessLogFilters;
  format?: string;
  otlp?: TypesOTelLog;
}
export interface TypesAccessLogFields {
  defaultMode?: string;
  headers?: TypesFieldHeaders;
  names?: {
    [k: string]: string | undefined;
  };
  queryParameters?: TypesFieldQueryParameters;
}
export interface TypesFieldHeaders {
  defaultMode?: string;
  names?: {
    [k: string]: string | undefined;
  };
}
export interface TypesFieldQueryParameters {
  defaultMode?: string;
}
export interface TypesAccessLogFilters {
  minDuration?: Duration;
  retryAttempts?: boolean;
  statusCodes?: string[] | null;
}
export interface TypesOTelLog {
  grpc?: TypesOTelGRPC;
  http?: TypesOTelHTTP;
  resourceAttributes?: {
    [k: string]: string | undefined;
  };
  serviceName?: string;
}
export interface TypesOTelGRPC {
  endpoint?: string;
  headers?: {
    [k: string]: string | undefined;
  };
  insecure?: boolean;
  tls?: TypesClientTLS;
}
export interface TypesClientTLS {
  ca?: string;
  cert?: string;
  insecureSkipVerify?: boolean;
  key?: string;
}
export interface TypesOTelHTTP {
  endpoint?: string;
  headers?: {
    [k: string]: string | undefined;
  };
  tls?: TypesClientTLS;
}
export interface StaticAPI {
  basePath?: string;
  dashboard?: boolean;
  debug?: boolean;
  disableDashboardAd?: boolean;
  insecure?: boolean;
  /**
   * Custom name for the dashboard.
   */
  dashboardName?: string;
}
export interface StaticCertificateResolver {
  acme?: AcmeConfiguration;
  tailscale?: CertificateResolverTailscaleStruct;
}
export interface AcmeConfiguration {
  caCertificates?: string[] | null;
  caServer?: string;
  caServerName?: string;
  caSystemCertPool?: boolean;
  certificatesDuration?: number;
  clientResponseHeaderTimeout?: Duration;
  clientTimeout?: Duration;
  disableCommonName?: boolean;
  dnsChallenge?: AcmeDNSChallenge;
  eab?: AcmeEAB;
  /**
   * Email address used for ACME account registration. This is the contact email for the certificate authority.
   */
  email?: string;
  /**
   * Email addresses to include in the Certificate Signing Request (CSR). These are different from the ACME registration email and are embedded in the certificate itself.
   */
  emailAddresses?: string[] | null;
  httpChallenge?: AcmeHTTPChallenge;
  keyType?: string;
  preferredChain?: string;
  profile?: string;
  storage?: string;
  tlsChallenge?: AcmeTLSChallenge | boolean;
  /**
   * Timeout for obtaining the certificate during the finalization request.
   */
  certificateTimeout?: Duration;
  /**
   * Reuse the private key from the previous certificate generation during the renewal.
   */
  reusePrivateKey?: boolean;
}
export interface AcmeDNSChallenge {
  /**
   * DEPRECATED. Delay before checking propagation. Use acme.dnsChallenge.propagation.delayBeforeChecks instead.
   */
  delayBeforeCheck?: Duration;
  /**
   * DEPRECATED. Disable propagation check. Use acme.dnsChallenge.propagation.disableChecks instead.
   */
  disablePropagationCheck?: boolean;
  propagation?: AcmePropagation;
  provider?: string;
  resolvers?: string[] | null;
}
export interface AcmePropagation {
  delayBeforeChecks?: Duration;
  disableANSChecks?: boolean;
  disableChecks?: boolean;
  requireAllRNS?: boolean;
}
export interface AcmeEAB {
  hmacEncoded?: string;
  kid?: string;
}
export interface AcmeHTTPChallenge {
  /**
   * Delay between the creation of the challenge and the validation (duration format, e.g., 30s, 1m).
   */
  delay?: Duration;
  entryPoint?: string;
}
export interface AcmeTLSChallenge {
  /**
   * Delay between the creation of the challenge and the validation (duration format, e.g., 30s, 1m).
   */
  delay?: string;
}
export interface CertificateResolverTailscaleStruct {
  [k: string]: never | undefined;
}
export interface StaticCore {
  defaultRuleSyntax?: string;
  /**
   * Disables the unsafe fallback to the default TLS configuration for the invalid HTTP servers transports, whose routers are in error instead.
   */
  strictHTTPServersTransport?: boolean;
  /**
   * Disables the unsafe fallback to the default TLS options for the routers with conflicting TLS options.
   */
  strictTLSOptions?: boolean;
}
export interface StaticEntryPoint {
  address?: string;
  allowACMEByPass?: boolean;
  asDefault?: boolean;
  forwardedHeaders?: StaticForwardedHeaders;
  http?: StaticHTTPConfig;
  http2?: StaticHTTP2Config;
  http3?: StaticHTTP3Config;
  observability?: StaticObservabilityConfig;
  proxyProtocol?: StaticProxyProtocol;
  reusePort?: boolean;
  transport?: StaticEntryPointsTransport;
  udp?: StaticUDPConfig;
}
export interface StaticForwardedHeaders {
  connection?: string[] | null;
  insecure?: boolean;
  trustedIPs?: string[] | null;
  notAppendXForwardedFor?: boolean;
  /**
   * Add the X-Forwarded-Scheme and X-Scheme headers.
   */
  addXForwardedSchemeHeaders?: boolean;
}
export interface StaticHTTPConfig {
  encodedCharacters?: StaticEncodedCharacters;
  encodeQuerySemicolons?: boolean;
  maxHeaderBytes?: number;
  middlewares?: string[] | null;
  redirections?: StaticRedirections;
  tls?: StaticTLSConfig;
  /**
   * Defines how request headers whose names alias other header names are handled.
   *
   * @default "keep"
   */
  aliasHeadersStrategy?: 'keep' | 'delete' | 'reject';
  /**
   * DEPRECATED. Defines how request headers with underscores are handled. Use aliasHeadersStrategy instead.
   * @deprecated
   * @default "keep"
   */
  underscoreHeadersStrategy?: 'keep' | 'delete' | 'reject';
  /**
   * Maximum number of request header values.
   */
  maxHeaderValueCount?: number;
  /**
   * Defines whether to enable request path sanitization (removal of /./, /../ and multiple slash sequences).
   */
  sanitizePath?: boolean;
}
export interface StaticEncodedCharacters {
  allowEncodedSlash?: boolean;
  allowEncodedBackSlash?: boolean;
  allowEncodedNullCharacter?: boolean;
  allowEncodedSemicolon?: boolean;
  allowEncodedPercent?: boolean;
  allowEncodedQuestionMark?: boolean;
  allowEncodedHash?: boolean;
}
export interface StaticRedirections {
  entryPoint?: StaticRedirectEntryPoint;
}
export interface StaticRedirectEntryPoint {
  permanent?: boolean;
  priority?: number;
  scheme?: string;
  to?: string;
}
export interface StaticTLSConfig {
  certResolver?: string;
  domains?: TypesDomain[] | null;
  options?: string;
}
export interface TypesDomain {
  main?: string;
  sans?: string[] | null;
}
export interface StaticHTTP2Config {
  maxConcurrentStreams?: number;
  /**
   * Specifies the maximum size of the HTTP2 HPACK header table on the decoding (receiving from client) side.
   */
  maxDecoderHeaderTableSize?: number;
  /**
   * Specifies the maximum size of the HTTP2 HPACK header table on the encoding (sending to client) side.
   */
  maxEncoderHeaderTableSize?: number;
}
export interface StaticHTTP3Config {
  advertisedPort?: number;
}
export interface StaticObservabilityConfig {
  accessLogs?: boolean;
  metrics?: boolean;
  tracing?: boolean;
  /**
   * Defines the tracing verbosity level for this entryPoint.
   *
   * @default "minimal"
   */
  traceVerbosity?: 'minimal' | 'detailed';
}
export interface StaticProxyProtocol {
  insecure?: boolean;
  trustedIPs?: string[] | null;
}
export interface StaticEntryPointsTransport {
  keepAliveMaxRequests?: number;
  keepAliveMaxTime?: Duration;
  lifeCycle?: StaticLifeCycle;
  respondingTimeouts?: StaticRespondingTimeouts;
}
export interface StaticLifeCycle {
  graceTimeOut?: Duration;
  requestAcceptGraceTimeout?: Duration;
}
export interface StaticRespondingTimeouts {
  idleTimeout?: Duration;
  readTimeout?: Duration;
  writeTimeout?: Duration;
}
export interface StaticUDPConfig {
  timeout?: Duration;
}
export interface StaticExperimental {
  abortOnPluginFailure?: boolean;
  fastProxy?: StaticFastProxyConfig;
  kubernetesGateway?: boolean;
  localPlugins?: {
    [k: string]: PluginsLocalDescriptor | undefined;
  };
  otlpLogs?: boolean;
  plugins?: {
    [k: string]: PluginsDescriptor | undefined;
  };
  /**
   * Version of the Yaegi interpreter (v1 or v2) that runs the Yaegi plugins whose manifest does not set runtimeVersion. It has no effect on Wasm plugins.
   *
   * @default "v1"
   */
  defaultRuntimeVersion?: 'v1' | 'v2';
  /**
   * Allow the Knative provider usage.
   */
  knative?: boolean;
  /**
   * Allow the Kubernetes Ingress NGINX provider usage.
   */
  kubernetesIngressNGINX?: boolean;
}
export interface StaticFastProxyConfig {
  debug?: boolean;
}
export interface PluginsLocalDescriptor {
  moduleName?: string;
  settings?: PluginsSettings;
}
export interface PluginsSettings {
  envs?: string[] | null;
  mounts?: string[] | null;
  /**
   * Allow a Yaegi v2 plugin to lock and map its own files (flock, mmap). Requires useUnsafe.
   */
  fileMapping?: boolean;
  /**
   * Allow the plugin to use unsafe and syscall packages.
   */
  useUnsafe?: boolean;
}
export interface PluginsDescriptor {
  moduleName?: string;
  settings?: PluginsSettings;
  version?: string;
  /**
   * Hash of the plugin archive, used to validate it.
   */
  hash?: string;
}
export interface StaticGlobal {
  checkNewVersion?: boolean;
  sendAnonymousUsage?: boolean;
  /**
   * Defines the default strategy to handle the requests carrying a header whose name aliases another header name (keep, delete, and reject). It applies to every entry point that does not set http.aliasHeadersStrategy explicitly and does not use the deprecated http.underscoreHeadersStrategy.
   *
   * @default "keep"
   */
  aliasHeadersStrategy?: 'keep' | 'delete' | 'reject';
  /**
   * Disable appending RemoteAddr to X-Forwarded-For header.
   */
  notAppendXForwardedFor?: boolean;
}
export interface TypesHostResolverConfig {
  cnameFlattening?: boolean;
  resolvConfig?: string;
  resolvDepth?: number;
}
export interface TypesTraefikLog {
  compress?: boolean;
  filePath?: string;
  format?: string;
  level?: string;
  maxAge?: number;
  maxBackups?: number;
  maxSize?: number;
  noColor?: boolean;
  otlp?: TypesOTelLog;
}
export interface TypesMetrics {
  addInternals?: boolean;
  datadog?: TypesDatadog;
  influxDB2?: TypesInfluxDB2;
  otlp?: TypesOTLP;
  prometheus?: TypesPrometheus;
  statsD?: TypesStatsd;
}
export interface TypesDatadog {
  addEntryPointsLabels?: boolean;
  addRoutersLabels?: boolean;
  addServicesLabels?: boolean;
  address?: string;
  prefix?: string;
  pushInterval?: Duration;
}
export interface TypesInfluxDB2 {
  addEntryPointsLabels?: boolean;
  addRoutersLabels?: boolean;
  addServicesLabels?: boolean;
  additionalLabels?: {
    [k: string]: string | undefined;
  };
  address?: string;
  bucket?: string;
  org?: string;
  pushInterval?: Duration;
  token?: string;
}
export interface TypesOTLP {
  addEntryPointsLabels?: boolean;
  addRoutersLabels?: boolean;
  addServicesLabels?: boolean;
  explicitBoundaries?: number[] | null;
  grpc?: TypesOTelGRPC;
  http?: TypesOTelHTTP;
  pushInterval?: Duration;
  serviceName?: string;
  /**
   * Defines additional resource attributes (key:value).
   */
  resourceAttributes?: {
    [k: string]: string | undefined;
  };
}
export interface TypesPrometheus {
  addEntryPointsLabels?: boolean;
  addRoutersLabels?: boolean;
  addServicesLabels?: boolean;
  buckets?: number[] | null;
  entryPoint?: string;
  headerLabels?: {
    [k: string]: string | undefined;
  };
  manualRouting?: boolean;
}
export interface TypesStatsd {
  addEntryPointsLabels?: boolean;
  addRoutersLabels?: boolean;
  addServicesLabels?: boolean;
  address?: string;
  prefix?: string;
  pushInterval?: Duration;
}
export interface TlsOCSPConfig {
  /**
   * Defines a map of OCSP responders to replace for querying OCSP servers.
   */
  responderOverrides?: {
    [k: string]: string | undefined;
  };
}
export interface PingHandler {
  entryPoint?: string;
  manualRouting?: boolean;
  terminatingStatusCode?: number;
}
export interface StaticProviders {
  consul?: ConsulProviderBuilder;
  consulCatalog?: ConsulcatalogProviderBuilder;
  docker?: DockerProvider;
  ecs?: EcsProvider;
  etcd?: EtcdProvider;
  file?: FileProvider;
  http?: HttpProvider;
  kubernetesCRD?: CrdProvider;
  kubernetesGateway?: GatewayProvider;
  kubernetesIngress?: IngressProvider;
  nomad?: NomadProviderBuilder;
  plugin?: {
    [k: string]:
      | {
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  providersThrottleDuration?: Duration;
  redis?: RedisProvider;
  rest?: RestProvider;
  swarm?: DockerSwarmProvider;
  zooKeeper?: ZkProvider;
  knative?: KnativeProvider;
  kubernetesIngressNGINX?: IngressNGINXProvider;
  /**
   * Defines the routing precedence between providers.
   */
  precedence?: string[] | null;
}
export interface ConsulProviderBuilder {
  endpoints?: string[] | null;
  namespaces?: string[] | null;
  rootKey?: string;
  tls?: TypesClientTLS;
  token?: string;
}
export interface ConsulcatalogProviderBuilder {
  cache?: boolean;
  connectAware?: boolean;
  connectByDefault?: boolean;
  constraints?: string;
  defaultRule?: string;
  endpoint?: ConsulcatalogEndpointConfig;
  exposedByDefault?: boolean;
  namespaces?: string[] | null;
  prefix?: string;
  refreshInterval?: Duration;
  requireConsistent?: boolean;
  serviceName?: string;
  stale?: boolean;
  strictChecks?: string[] | null;
  watch?: boolean;
}
export interface ConsulcatalogEndpointConfig {
  address?: string;
  datacenter?: string;
  endpointWaitTime?: Duration;
  httpAuth?: ConsulcatalogEndpointHTTPAuthConfig;
  scheme?: string;
  tls?: TypesClientTLS;
  token?: string;
}
export interface ConsulcatalogEndpointHTTPAuthConfig {
  password?: string;
  username?: string;
}
export interface DockerProvider {
  allowEmptyServices?: boolean;
  constraints?: string;
  defaultRule?: string;
  endpoint?: string;
  exposedByDefault?: boolean;
  httpClientTimeout?: Duration;
  network?: string;
  password?: string;
  tls?: TypesClientTLS;
  useBindPortIP?: boolean;
  username?: string;
  watch?: boolean;
}
export interface EcsProvider {
  accessKeyID?: string;
  autoDiscoverClusters?: boolean;
  clusters?: string[] | null;
  constraints?: string;
  defaultRule?: string;
  ecsAnywhere?: boolean;
  exposedByDefault?: boolean;
  healthyTasksOnly?: boolean;
  refreshSeconds?: number;
  region?: string;
  secretAccessKey?: string;
}
export interface EtcdProvider {
  endpoints?: string[] | null;
  password?: string;
  rootKey?: string;
  tls?: TypesClientTLS;
  username?: string;
}
export interface FileProvider {
  debugLogGeneratedTemplate?: boolean;
  directory?: string;
  filename?: string;
  watch?: boolean;
}
export interface HttpProvider {
  endpoint: string;
  headers?: {
    [k: string]: string | undefined;
  };
  pollInterval?: Duration;
  pollTimeout?: Duration;
  tls?: TypesClientTLS;
  /**
   * Defines the maximum size of the response body in bytes.
   */
  maxResponseBodySize?: number;
}
export interface CrdProvider {
  allowCrossNamespace?: boolean;
  allowEmptyServices?: boolean;
  allowExternalNameServices?: boolean;
  certAuthFilePath?: string;
  disableClusterScopeResources?: boolean;
  endpoint?: string;
  ingressClass?: string;
  labelSelector?: string;
  namespaces?: string[] | null;
  nativeLBByDefault?: boolean;
  throttleDuration?: Duration;
  token?: string;
  /**
   * List of namespaces from which IngressRoute, IngressRouteTCP, IngressRouteUDP, and TraefikService are allowed to declare cross-provider references.
   */
  crossProviderNamespaces?: string[] | null;
  /**
   * Namespace allowed to define the default TLSOption and TLSStore resources. When empty, they can be defined in any namespace.
   */
  defaultTLSResourcesNamespace?: string;
  /**
   * Enable collision-safe naming for the Kubernetes CRD provider.
   */
  safeNaming?: boolean;
}
export interface GatewayProvider {
  certAuthFilePath?: string;
  endpoint?: string;
  experimentalChannel?: boolean;
  labelSelector?: string;
  namespaces?: string[] | null;
  nativeLBByDefault?: boolean;
  statusAddress?: GatewayStatusAddress;
  throttleDuration?: Duration;
  token?: string;
  /**
   * Defines the maximum burst of requests to the Kubernetes API server.
   */
  burst?: number;
  /**
   * List of namespaces from which Gateway API routes are allowed to declare TraefikService backendRef references.
   */
  crossProviderNamespaces?: string[] | null;
  /**
   * Name of the GatewayClass to watch for. If empty, all GatewayClasses are processed.
   */
  gatewayClass?: string;
  /**
   * Scopes the provider to specific Gateways.
   */
  gateways?: GatewayNamespacedName[] | null;
  /**
   * Defines the maximum QPS to the Kubernetes API server. Setting this to a negative value will disable client-side ratelimiting.
   */
  qps?: number;
  /**
   * Defines the maximum request body size (in bytes) buffered for HTTPRoute retries. If negative, the limit is disabled.
   */
  retryMaxRequestBodyBytes?: number;
}
export interface GatewayStatusAddress {
  hostname?: string;
  ip?: string;
  service?: GatewayServiceRef;
}
export interface GatewayServiceRef {
  name?: string;
  namespace?: string;
}
export interface GatewayNamespacedName {
  name?: string;
  namespace?: string;
}
export interface IngressProvider {
  allowEmptyServices?: boolean;
  allowExternalNameServices?: boolean;
  certAuthFilePath?: string;
  disableClusterScopeResources?: boolean;
  disableIngressClassLookup?: boolean;
  endpoint?: string;
  ingressClass?: string;
  ingressEndpoint?: IngressEndpointIngress;
  labelSelector?: string;
  namespaces?: string[] | null;
  nativeLBByDefault?: boolean;
  throttleDuration?: Duration;
  token?: string;
  /**
   * List of namespaces from which Ingresses or Services are allowed to declare Middlewares, TLSOptions, or ServersTransport references.
   */
  crossProviderNamespaces?: string[] | null;
  /**
   * Report node internal IPs in Ingress status.
   */
  reportNodeInternalIPs?: boolean;
  /**
   * Make prefix matching strictly comply with the Kubernetes Ingress specification (path-element-wise matching instead of character-by-character string matching).
   */
  strictPrefixMatching?: boolean;
}
export interface IngressEndpointIngress {
  hostname?: string;
  ip?: string;
  publishedService?: string;
}
export interface NomadProviderBuilder {
  allowEmptyServices?: boolean;
  constraints?: string;
  defaultRule?: string;
  endpoint?: NomadEndpointConfig;
  exposedByDefault?: boolean;
  namespaces?: string[] | null;
  prefix?: string;
  refreshInterval?: Duration;
  stale?: boolean;
  throttleDuration?: Duration;
  watch?: boolean;
}
export interface NomadEndpointConfig {
  address?: string;
  endpointWaitTime?: Duration;
  region?: string;
  tls?: TypesClientTLS;
  token?: string;
}
export interface RedisProvider {
  db?: number;
  endpoints?: string[] | null;
  password?: string;
  rootKey?: string;
  sentinel?: RedisSentinel;
  tls?: TypesClientTLS;
  username?: string;
}
export interface RedisSentinel {
  latencyStrategy?: boolean;
  masterName?: string;
  password?: string;
  randomStrategy?: boolean;
  replicaStrategy?: boolean;
  useDisconnectedReplicas?: boolean;
  username?: string;
}
export interface RestProvider {
  insecure?: boolean;
}
export interface DockerSwarmProvider {
  allowEmptyServices?: boolean;
  constraints?: string;
  defaultRule?: string;
  endpoint?: string;
  exposedByDefault?: boolean;
  httpClientTimeout?: Duration;
  network?: string;
  password?: string;
  refreshSeconds?: Duration;
  tls?: TypesClientTLS;
  useBindPortIP?: boolean;
  username?: string;
  watch?: boolean;
}
export interface ZkProvider {
  endpoints?: string[] | null;
  password?: string;
  rootKey?: string;
  username?: string;
}
export interface KnativeProvider {
  /**
   * Kubernetes certificate authority file path (not needed for in-cluster client).
   */
  certAuthFilePath?: string;
  /**
   * Kubernetes server endpoint (required for external cluster client).
   */
  endpoint?: string;
  /**
   * Kubernetes label selector to use.
   */
  labelSelector?: string;
  /**
   * Kubernetes namespaces.
   */
  namespaces?: string[] | null;
  /**
   * Entrypoint names used to expose the Ingress privately. If empty local Ingresses are skipped.
   */
  privateEntrypoints?: string[] | null;
  privateService?: KnativeServiceRef;
  /**
   * Entrypoint names used to expose the Ingress publicly. If empty an Ingress is exposed on all entrypoints.
   */
  publicEntrypoints?: string[] | null;
  publicService?: KnativeServiceRef;
  /**
   * Ingress refresh throttle duration.
   */
  throttleDuration?: Duration;
  /**
   * Kubernetes bearer token (not needed for in-cluster client).
   */
  token?: string;
}
export interface KnativeServiceRef {
  name?: string;
  namespace?: string;
}
export interface IngressNGINXProvider {
  /**
   * Allow Ingress to reference resources (e.g. ConfigMaps, Secrets) in different namespaces.
   */
  allowCrossNamespaceResources?: boolean;
  /**
   * Enables to parse and add -snippet annotations/directives.
   */
  allowSnippetAnnotations?: boolean;
  /**
   * Kubernetes certificate authority file path (not needed for in-cluster client).
   */
  certAuthFilePath?: string;
  /**
   * Default buffer size for reading client request body.
   */
  clientBodyBufferSize?: number | string;
  /**
   * Ingress Class Controller value this controller satisfies.
   */
  controllerClass?: string;
  /**
   * Defines which status should result in calling the default backend to return an error page.
   */
  customHTTPErrors?: string[] | null;
  /**
   * Service used to serve HTTP requests not matching any known server name (catch-all). Takes the form 'namespace/name'.
   */
  defaultBackendService?: string;
  /**
   * Disables the creation of non-TLS routers for Ingress resources. Cannot be used together with httpEntryPoint.
   */
  disableNonTLSRouters?: boolean;
  /**
   * Disable support for Services of type ExternalName.
   */
  disableSvcExternalName?: boolean;
  /**
   * Kubernetes server endpoint (required for external cluster client).
   */
  endpoint?: string;
  /**
   * List of allowed response headers inside the custom headers annotations.
   */
  globalAllowedResponseHeaders?: string[] | null;
  /**
   * URL to the service that provides authentication for all the locations. Per ingress auth-url annotation has precedence over this option.
   */
  globalAuthURL?: string;
  /**
   * Defines the EntryPoint to use for HTTP requests.
   */
  httpEntryPoint?: string;
  /**
   * Defines the EntryPoint to use for HTTPS requests.
   */
  httpsEntryPoint?: string;
  /**
   * Name of the ingress class this controller satisfies.
   */
  ingressClass?: string;
  /**
   * Define if Ingress Controller should watch for Ingress Class by Name together with Controller Class.
   */
  ingressClassByName?: boolean;
  ipAllowListStrategy?: DynamicIPStrategy;
  /**
   * Default maximum size of a client request body in bytes.
   */
  proxyBodySize?: number | string;
  /**
   * Defines whether to enable response buffering.
   */
  proxyBuffering?: boolean;
  /**
   * Default buffer size for reading the response body.
   */
  proxyBufferSize?: number | string;
  /**
   * Default number of buffers for reading a response.
   */
  proxyBuffersNumber?: number;
  /**
   * Amount of time to wait until a connection to a server can be established. Timeout value is unitless and in seconds.
   */
  proxyConnectTimeout?: number;
  /**
   * Defines in which cases a request should be retried.
   */
  proxyNextUpstream?: string;
  /**
   * Limits the total elapsed time to retry the request if the backend server does not reply. Timeout value is unitless and in seconds.
   */
  proxyNextUpstreamTimeout?: number;
  /**
   * Limits the number of possible tries if the backend server does not reply.
   */
  proxyNextUpstreamTries?: number;
  /**
   * Amount of time between two successive read operations. Timeout value is unitless and in seconds.
   */
  proxyReadTimeout?: number;
  /**
   * Defines whether to enable request buffering.
   */
  proxyRequestBuffering?: boolean;
  /**
   * Amount of time between two successive write operations. Timeout value is unitless and in seconds.
   */
  proxySendTimeout?: number;
  /**
   * Service fronting the Ingress controller. Takes the form 'namespace/name'.
   */
  publishService?: string;
  /**
   * Customized address (or addresses, separated by comma) to set as the load-balancer status of Ingress objects this controller satisfies.
   */
  publishStatusAddress?: string[] | null;
  /**
   * Defines whether to reject the entire ingress when any path contains regex characters and pathType is Prefix or Exact.
   */
  strictValidatePathType?: boolean;
  /**
   * Ingress refresh throttle duration.
   */
  throttleDuration?: Duration;
  /**
   * Kubernetes bearer token (not needed for in-cluster client). It accepts either a token value or a file path to the token.
   */
  token?: string;
  /**
   * Defines the idle timeout for keep-alive connections to upstream servers. Timeout value is unitless and in seconds.
   */
  upstreamKeepaliveTimeout?: number;
  /**
   * Define if Ingress Controller should also watch for Ingresses without an IngressClass or the annotation specified.
   */
  watchIngressWithoutClass?: boolean;
  /**
   * Namespace the controller watches for updates to Kubernetes objects. All namespaces are watched if this parameter is left empty.
   */
  watchNamespace?: string;
  /**
   * Selector selects namespaces the controller watches for updates to Kubernetes objects.
   */
  watchNamespaceSelector?: string;
}
export interface DynamicIPStrategy {
  depth?: number;
  excludedIPs?: string[] | null;
  ipv6Subnet?: number;
}
export interface StaticServersTransport {
  forwardingTimeouts?: StaticForwardingTimeouts;
  insecureSkipVerify?: boolean;
  maxIdleConnsPerHost?: number;
  rootCAs?: string[] | null;
  spiffe?: StaticSpiffe;
  /**
   * Defines the cipher suites to use when contacting backend servers.
   */
  cipherSuites?: string[] | null;
  /**
   * Defines the key exchanges to offer when contacting backend servers.
   */
  curvePreferences?: string[] | null;
  /**
   * Defines the maximum TLS version to use when contacting backend servers.
   */
  maxVersion?: string;
  /**
   * Defines the minimum TLS version to use when contacting backend servers.
   */
  minVersion?: string;
}
export interface StaticForwardingTimeouts {
  dialTimeout?: Duration;
  idleConnTimeout?: Duration;
  responseHeaderTimeout?: Duration;
  /**
   * Defines a timeout for reading a response from the proxied server. The timeout between two successive read operations. If zero, no timeout exists.
   */
  readTimeout?: Duration;
  /**
   * Defines a timeout for transmitting a request to the proxied server. The timeout between two successive write operations. If zero, no timeout exists.
   */
  writeTimeout?: Duration;
}
export interface StaticSpiffe {
  ids?: string[] | null;
  trustDomain?: string;
}
export interface StaticSpiffeClientConfig {
  workloadAPIAddr?: string;
}
export interface StaticTCPServersTransport {
  dialKeepAlive?: Duration;
  dialTimeout?: Duration;
  terminationDelay?: Duration;
  tls?: StaticTLSClientConfig;
}
export interface StaticTLSClientConfig {
  insecureSkipVerify?: boolean;
  rootCAs?: string[] | null;
  spiffe?: StaticSpiffe;
  /**
   * Defines the cipher suites to use when contacting backend servers.
   */
  cipherSuites?: string[] | null;
  /**
   * Defines the key exchanges to offer when contacting backend servers.
   */
  curvePreferences?: string[] | null;
  /**
   * Defines the maximum TLS version to use when contacting backend servers.
   */
  maxVersion?: string;
  /**
   * Defines the minimum TLS version to use when contacting backend servers.
   */
  minVersion?: string;
}
export interface StaticTracing {
  addInternals?: boolean;
  capturedRequestHeaders?: string[] | null;
  capturedResponseHeaders?: string[] | null;
  globalAttributes?: {
    [k: string]: string | undefined;
  };
  otlp?: TypesOTelTracing;
  resourceAttributes?: {
    [k: string]: string | undefined;
  };
  safeQueryParams?: string[] | null;
  sampleRate?: number;
  serviceName?: string;
}
export interface TypesOTelTracing {
  grpc?: TypesOTelGRPC;
  http?: TypesOTelHTTP;
}
