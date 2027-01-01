/* eslint-disable */

/**
 * Credentials used to download custom buildpacks or to pull custom stacks, keyed by host. Each entry contains a username and password, or a token for Cloud Native Buildpacks only. Set to null to clear previously stored credentials.
 * https://v3-apidocs.cloudfoundry.org/version/3.240.0/#space-manifest-app-level-configuration
 */
export type Credentials = {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
} | null;
/**
 * Type of liveliness health check to perform; 'none' is deprecated and an alias to process. Default is 'port'.
 *
 * Liveness health checks are performed to validate that app instances are running. When liveness health checks fail, the app instance is marked as crashed and is restarted.
 */
export type HealthCheckType = 'port' | 'process' | 'http';
/**
 * Endpoint called to determine if the app is healthy when readiness-health-check-type='http'. Default is '/'.
 */
export type HealthCheckHTTPEndpoint = string;
/**
 * The timeout in seconds for individual health check requests for http and port health checks. Default is 1 (second).
 */
export type HealthCheckInvocationTimeout = number;
/**
 * The amount of time in seconds between starting individual health check requests for HTTP and port health checks. Default is 30 (seconds).
 */
export type HealthCheckInterval = number;
/**
 * Type of readiness health check to perform. Default is 'process'.
 *
 * Readiness health checks are performed to validate that app instances are ready to serve requests. When readiness health checks fail, the app instance is marked as not ready and removed from the route pool for the app.
 */
export type ReadinessHealthCheckType = 'port' | 'process' | 'http';
/**
 * Endpoint called to determine if the app is ready to serve requests when readiness-health-check-type='http'. Default is '/'.
 */
export type ReadinessHealthCheckHTTPEndpoint = string;
/**
 * The timeout in seconds for individual readiness health check requests for HTTP and port health checks. Default is 1 (second).
 */
export type ReadinessHealthCheckInvocationTimeout = number;
/**
 * The amount of time in seconds between starting individual readiness health check requests for HTTP and port health checks. Default is 30 (seconds).
 */
export type ReadinessHealthCheckInterval = number;
export type Service = ServiceClass | ServiceName;
export type ServiceName = string;

/**
 * A manifest describes a Cloud Foundry application and can be used to deploy it to a Foundation. For authoritative reference, see https://docs.cloudfoundry.org/devguide/deploy-apps/manifest-attributes.html.
 */
export interface CloudFoundryApplicationManifest {
  /**
   * The version of the manifest schema. Currently, the only valid version is 1.
   *
   * @default 1
   */
  version?: number;
  applications: Application[];
}
export interface Application {
  /**
   * Name of the app.
   */
  name: string;
  /**
   * DEPRECATED. The buildpack to use for the app. Migrate to `buildpacks`.
   * https://docs.cloudfoundry.org/devguide/deploy-apps/manifest-attributes.html#buildpack-deprecated
   */
  buildpack?: string | null;
  /**
   * `buildpacks` may contain:
   *
   * a) An empty array, which will automatically select the appropriate default buildpack according to the coding language;
   * b) An array of one or more URLs pointing to buildpacks;
   * c) An array of one or more installed buildpack names.
   */
  buildpacks?: string[];
  /**
   * Backward-compatible alias for `credentials`. The two cannot be used together.
   * https://v3-apidocs.cloudfoundry.org/version/3.240.0/#space-manifest-app-level-configuration
   */
  'cnb-credentials'?: Credentials;
  /**
   * The command used to start the process; this overrides start commands from Procfiles and buildpacks.
   */
  command?: string;
  credentials?: Credentials;
  /**
   * Creates a route for the app if true, using the app name as the hostname and the organization's default domain. Ignored if `routes` or `no-route` is specified or if the app already has routes. Cannot be used together with `random-route`.
   * https://v3-apidocs.cloudfoundry.org/version/3.240.0/#space-manifest-app-level-configuration
   */
  'default-route'?: boolean;
  /**
   * The disk limit for all instances of the web process. This attribute requires a unit of measurement: B, K, KB, M, MB, G, GB, T, or TB in upper case or lower case.
   */
  disk_quota?: string;
  docker?: Docker;
  env?: EnvironmentVariables;
  features?: Features;
  'health-check-type'?: HealthCheckType;
  'health-check-http-endpoint'?: HealthCheckHTTPEndpoint;
  'health-check-invocation-timeout'?: HealthCheckInvocationTimeout;
  'health-check-interval'?: HealthCheckInterval;
  'readiness-health-check-type'?: ReadinessHealthCheckType;
  'readiness-health-check-http-endpoint'?: ReadinessHealthCheckHTTPEndpoint;
  'readiness-health-check-invocation-timeout'?: ReadinessHealthCheckInvocationTimeout;
  'readiness-health-check-interval'?: ReadinessHealthCheckInterval;
  /**
   * The number of instances to run. Default is 1.
   */
  instances?: number;
  /**
   * The application lifecycle to use for staging and running the app. Default is 'buildpack' unless the `docker` attribute is specified.
   * https://docs.cloudfoundry.org/devguide/deploy-apps/manifest-attributes.html#lifecycle
   */
  lifecycle?: 'buildpack' | 'cnb' | 'docker';
  /**
   * The log-rate-limit-per-second attribute specifies the log rate limit for all instances of an app. This attribute requires a unit of measurement: B, K, KB, M, MB, G, or GB, in either uppercase or lowercase. Default is 16K.
   */
  'log-rate-limit-per-second'?: string;
  /**
   * The memory attribute specifies the memory limit for all instances of an app. This attribute requires a unit of measurement: M, MB, G, or GB, in either uppercase or lowercase. Default is 1G.
   */
  memory?: string;
  metadata?: Metadata;
  /**
   * When set to true, any routes specified with the `routes` attribute will be ignored and any existing routes will be removed. Default is false.
   */
  'no-route'?: boolean;
  /**
   * The path attribute tells Cloud Foundry the directory location in which it can find your app. The directory specified as the path, either as an attribute or as a parameter on the command line, becomes the location where the buildpack Detect script runs.
   */
  path?: string;
  /**
   * List of configurations for individual process types.
   */
  processes?: Process[];
  /**
   * Creates a random route for the app if true. If `routes` is specified, if the app already has routes, or if `no-route` is specified, this field is ignored regardless of its value. Default is false.
   */
  'random-route'?: boolean;
  /**
   * List declaring HTTP and TCP routes to be mapped to the app.
   */
  routes?: Route[];
  /**
   * Apps can bind to services such as databases, messaging, and key-value stores. The services block consists of a heading and one or more service instance names.
   */
  services?: Service[];
  /**
   * The sidecars attribute specifies additional processes to run in the same container as your app.
   */
  sidecars?: Sidecar[];
  /**
   * The root filesystem to use with the buildpack, for example cflinuxfs4.
   */
  stack?: string;
  /**
   * The duration in seconds that health checks can fail before the process is restarted. Default is 60 (seconds).
   */
  timeout?: number;
}
/**
 * If your app is contained in a Docker image, the docker attribute specifies it and an Docker user name (optional). This attribute is a combination of push options that include --docker-image and --docker-username.
 */
export interface Docker {
  image: string;
  username?: string;
}
/**
 * A key-value mapping of environment variables to be used for the app when running.
 */
export interface EnvironmentVariables {
  [k: string]: unknown | undefined;
}
/**
 * A key-value mapping of app feature names to booleans indicating whether the feature is enabled.
 * https://docs.cloudfoundry.org/devguide/deploy-apps/manifest-attributes.html#features
 */
export interface Features {
  /**
   * Enable SSHing into the app.
   */
  ssh?: boolean;
  /**
   * Enable versioning of the app.
   */
  revisions?: boolean;
  /**
   * Enable k8s service bindings for the app.
   */
  'service-binding-k8s'?: boolean;
  /**
   * Enable file-based VCAP service bindings for the app.
   */
  'file-based-vcap-services'?: boolean;
  [k: string]: boolean | undefined;
}
/**
 * The metadata attribute tags your apps with additional information. You can specify two types of metadata: labels and annotations.
 */
export interface Metadata {
  /**
   * Annotations allow you to add non-identifying metadata to Cloud Foundry resources. You cannot query based on annotations. Also, there are fewer restrictions for key-value pairs of annotations than there are for labels. For example, you can include contact information of persons responsible for the resource, or tool information for debugging purposes.
   */
  annotations?: KVMetadata;
  /**
   * Labels allow you to identify and select Cloud Foundry resources. For example, if you label all apps running in production or all spaces that contain Internet-facing apps, you can then search for them.
   */
  labels?: KVMetadata;
}
export interface KVMetadata {
  [k: string]: unknown | undefined;
}
/**
 * This configuration is for the individual process. Each process is created if it does not already exist. For backwards compatibility, the web process configuration may be placed at the top level of the application configuration, rather than listed under processes. However, if there is a process with type: web listed under processes, this configuration will override any at the top level.
 */
export interface Process {
  /**
   * The identifier for the processes to be configured.
   */
  type: string;
  /**
   * The command used to start the process; this overrides start commands from Procfiles and buildpacks.
   */
  command?: string;
  /**
   * The disk limit for all instances of the web process. This attribute requires a unit of measurement: B, K, KB, M, MB, G, GB, T, or TB in upper case or lower case.
   */
  disk_quota?: string;
  'health-check-type'?: HealthCheckType;
  'health-check-http-endpoint'?: HealthCheckHTTPEndpoint;
  'health-check-invocation-timeout'?: HealthCheckInvocationTimeout;
  'health-check-interval'?: HealthCheckInterval;
  'readiness-health-check-type'?: ReadinessHealthCheckType;
  'readiness-health-check-http-endpoint'?: ReadinessHealthCheckHTTPEndpoint;
  'readiness-health-check-invocation-timeout'?: ReadinessHealthCheckInvocationTimeout;
  'readiness-health-check-interval'?: ReadinessHealthCheckInterval;
  /**
   * The number of instances to run. Default is 1.
   */
  instances?: number;
  /**
   * The memory limit for all instances of the web process. This attribute requires a unit of measurement: B, K, KB, M, MB, G, GB, T, or TB in upper case or lower case.
   */
  memory?: string;
  /**
   * The log rate limit for all the instances of the process. This attribute requires a unit of measurement: B, K, KB, M, MB, G, GB, T, or TB in upper case or lower case, or -1 or 0.
   */
  'log-rate-limit-per-second'?: string;
  /**
   * Time in seconds at which the health-check will report failure. Default is 60 (seconds).
   */
  timeout?: number;
  /**
   * The user under which the process runs.
   * https://v3-apidocs.cloudfoundry.org/version/3.240.0/#space-manifest-process-level-configuration
   */
  user?: string;
}
export interface Route {
  /**
   * The route URI. Example: host.domain.com.
   */
  route: string;
  /**
   * Protocol to use for this route.
   */
  protocol?: 'http2' | 'http1' | 'tcp';
  options?: RouteOptions;
}
/**
 * Options to be applied to the route.
 * https://docs.cloudfoundry.org/devguide/deploy-apps/manifest-attributes.html#routes
 */
export interface RouteOptions {
  /**
   * How Gorouter distributes requests across the app instances. 'hash' requires hash-based routing to be enabled on the platform.
   */
  loadbalancing?: 'round-robin' | 'least-connection' | 'hash';
  /**
   * The HTTP header used for hash-based routing decisions. Required when `loadbalancing` is 'hash' and not allowed with other algorithms.
   */
  hash_header?: string;
  /**
   * The balance factor used to manage load imbalance for hash-based routing: 0, or a value between 1.1 and 10. Only allowed when `loadbalancing` is 'hash'. If omitted or 0, the load situation is not considered.
   */
  hash_balance?: number | string;
}
export interface ServiceClass {
  /**
   * The name of the service instance to be bound to.
   */
  name: string;
  parameters?: ServiceParameters;
  /**
   * The name of the service binding to be created
   */
  binding_name?: string;
}
/**
 * A map of arbitrary key/value pairs to send to the service broker during binding.
 */
export interface ServiceParameters {
  [k: string]: unknown | undefined;
}
export interface Sidecar {
  /**
   * The identifier for the sidecars to be configured
   */
  name: string;
  /**
   * List of processes to associate sidecar with
   */
  process_types: string[];
  /**
   * The command used to start the sidecar
   */
  command: string;
  /**
   * Memory that the sidecar will be allocated
   */
  memory?: string;
}
