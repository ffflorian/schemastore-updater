/* eslint-disable */

/**
 * The type of project.
 */
export type TypeOfProject = 'static' | 'server';
/**
 * AWS region.
 */
export type AWSRegion =
  | 'us-east-2'
  | 'us-east-1'
  | 'us-west-1'
  | 'us-west-2'
  | 'ap-south-1'
  | 'ap-northeast-2'
  | 'ap-southeast-1'
  | 'ap-southeast-2'
  | 'ap-northeast-1'
  | 'ca-central-1'
  | 'eu-central-1'
  | 'eu-west-1'
  | 'eu-west-2'
  | 'eu-west-3'
  | 'sa-east-1';
/**
 * Lambda memory size.
 */
export type Memory =
  | 128
  | 192
  | 256
  | 320
  | 384
  | 448
  | 512
  | 576
  | 640
  | 704
  | 768
  | 832
  | 896
  | 960
  | 1024
  | 1088
  | 1152
  | 1216
  | 1280
  | 1344
  | 1408
  | 1472
  | 1536
  | 1600
  | 1664
  | 1728
  | 1792
  | 1856
  | 1920
  | 1984
  | 2048
  | 2112
  | 2176
  | 2240
  | 2304
  | 2368
  | 2432
  | 2496
  | 2560
  | 2624
  | 2688
  | 2752
  | 2816
  | 2880
  | 2944
  | 3008;
/**
 * Name of statistic to perform.
 */
export type StatisticsName = 'min' | 'max' | 'avg' | 'sum' | 'count';
/**
 * Operator is the comparison operator.
 */
export type Operator = '>' | '<' | '>=' | '<=';

export interface JSONSchemaForApexUpConfigurationFiles {
  /**
   * Name of the project.
   *
   * A machine-friendly project name.
   */
  name: string;
  /**
   * Description of the project.
   *
   * An optional project description.
   */
  description?: string;
  /**
   * @default "server"
   */
  type?: TypeOfProject;
  /**
   * AWS profile.
   *
   * AWS credentials profile name, these are stored in ~/.aws/credentials.
   */
  profile?: string;
  /**
   * List of target AWS regions for deployment.
   */
  regions?: [AWSRegion, ...AWSRegion[]];
  lambda?: {
    /**
     * Enables S3 acceleration.
     *
     * Enable S3 acceleration for faster uploads via the CloudFront CDN.
     *
     * @default false
     */
    accelerate?: boolean;
    /**
     * Enables active warming.
     *
     * Active warming mitigates cold starts when enabled.
     *
     * @default false
     */
    warm?: boolean;
    /**
     * Active warming rate.
     *
     * Active warming sends requests to your application at this interval.
     *
     * @default "15m"
     */
    warm_rate?: string;
    /**
     * Active warming container count.
     *
     * Number of concurrent containers to warm.
     *
     * @default 15
     */
    warm_count?: number;
    /**
     * @default 512
     */
    memory?: Memory;
    [k: string]: unknown | undefined;
  };
  stages?: {
    production?: {
      /**
       * Domain name.
       *
       * Domain hostname for the stage.
       *
       * @default ""
       */
      domain?: string;
      [k: string]: unknown | undefined;
    };
    staging?: {
      /**
       * Domain name.
       *
       * Domain hostname for the stage.
       *
       * @default ""
       */
      domain?: string;
      [k: string]: unknown | undefined;
    };
    development?: {
      /**
       * Domain name.
       *
       * Domain hostname for the stage.
       *
       * @default ""
       */
      domain?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  hooks?: {
    /**
     * Build hook.
     *
     * Hook command(s) to run.
     */
    build?: string;
    /**
     * Clean hook.
     *
     * Hook command(s) to run.
     */
    clean?: string;
    /**
     * Prebuild hook.
     *
     * Hook command(s) to run.
     */
    prebuild?: string;
    /**
     * Postbuild hook.
     *
     * Hook command(s) to run.
     */
    postbuild?: string;
    /**
     * Predeploy hook.
     *
     * Hook command(s) to run.
     */
    predeploy?: string;
    /**
     * Postdeploy hook.
     *
     * Hook command(s) to run.
     */
    postdeploy?: string;
    [k: string]: unknown | undefined;
  };
  static?: {
    /**
     * Directory path.
     *
     * Path to directory from which assets are served.
     *
     * @default "."
     */
    dir?: string;
    /**
     * URL prefix.
     *
     * Optional URL path prefix.
     */
    prefix?: string;
    [k: string]: unknown | undefined;
  };
  proxy?: {
    /**
     * Command run to start your application.
     *
     * @default "./server"
     */
    command?: string;
    /**
     * Request timeout.
     *
     * Timeout in seconds per request.
     *
     * @default 15
     */
    timeout?: number;
    /**
     * Timeout in seconds Up will wait for your app to boot and listen on `PORT`.
     *
     * @default 15
     */
    listen_timeout?: number;
    /**
     * Timeout in seconds Up will wait after sending a SIGINT to your server, before sending a SIGKILL.
     *
     * @default 15
     */
    shutdown_timeout?: number;
    backoff?: {
      /**
       * Minimum delay.
       *
       * Minimum time in milliseconds before retrying.
       *
       * @default 500
       */
      min?: number;
      /**
       * Max delay.
       *
       * Maximum time in milliseconds before retrying.
       *
       * @default 1500
       */
      max?: number;
      /**
       * Factor applied to each attempt.
       *
       * @default 1.5
       */
      factor?: number;
      /**
       * Retry attempts.
       *
       * Attempts made before failing.
       *
       * @default 5
       */
      attempts?: number;
      /**
       * Apply jitter.
       *
       * @default false
       */
      jitter?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  dns?: {
    [k: string]: unknown | undefined;
  };
  environment?: {
    [k: string]: unknown | undefined;
  };
  headers?: {
    [k: string]: unknown | undefined;
  };
  error_pages?: {
    /**
     * Disable error pages.
     *
     * Disable default error pages.
     *
     * @default false
     */
    disable?: boolean;
    /**
     * Directory path.
     *
     * Path to directory from which error pages are served.
     *
     * @default "."
     */
    dir?: string;
    variables?: {
      /**
       * Support email for contact link.
       */
      support_email?: string;
      /**
       * Theme color.
       */
      color?: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  cors?: {
    /**
     * Enable CORS.
     *
     * Enable Cross-Origin Resource Sharing.
     *
     * @default false
     */
    enable?: boolean;
    /**
     * Items: Allowed Origins.
     *
     * A list of origins a cross-domain request can be executed from. Use `*` to allow any origin, or a wildcard such as `http://*.domain.com`.
     */
    allowed_origins?: string[];
    /**
     * Items: Allowed Methods.
     *
     * A list of methods the client is allowed to use with cross-domain requests.
     */
    allowed_methods?: string[];
    /**
     * Items: Allowed Headers.
     *
     * A list of headers the client is allowed to use with cross-domain requests. If the special `*` value is present in the list, all headers will be allowed.
     */
    allowed_headers?: string[];
    /**
     * Items: Exposed Headers.
     *
     * A list of headers which are safe to expose to the API of a CORS response.
     */
    exposed_headers?: string[];
    /**
     * A number indicating how long (in seconds) the results of a preflight request can be cached.
     *
     * @default 0
     */
    max_age?: number;
    /**
     * Allow Credentials.
     *
     * A boolean indicating whether the request can include user credentials such as cookies, HTTP authentication or client side SSL certificates. Defaults to true.
     *
     * @default true
     */
    allowed_credentials?: boolean;
    [k: string]: unknown | undefined;
  };
  inject?: {
    [k: string]: unknown | undefined;
  };
  redirects?: {
    [k: string]: unknown | undefined;
  };
  actions?: {
    /**
     * Action Name.
     *
     * Name of the action for reference from alert definitions.
     */
    name: string;
    /**
     * Action Type.
     *
     * Type of action to perform.
     */
    type: string;
    /**
     * Items: Email addresses.
     *
     * Email addresses when using the email action.
     */
    emails?: string[];
    /**
     * Items: Phone numbers.
     *
     * Phone numbers when using the sms action.
     */
    numbers?: string[];
    [k: string]: unknown | undefined;
  }[];
  alerts?: {
    /**
     * Metric name.
     *
     * Name of the metric.
     */
    metric: string;
    statistic: StatisticsName;
    /**
     * Value Threshold.
     *
     * Threshold which is compared to the operator.
     *
     * @default 0
     */
    threshold: number;
    /**
     * Action Name.
     *
     * Name of the action to perform.
     */
    action: string;
    /**
     * Period is the alert query time-span.
     */
    period?: number | string;
    /**
     * Number of periods to evaluate over.
     *
     * @default 1
     */
    evaluation_periods?: number;
    /**
     * @default ">"
     */
    operator?: Operator;
    /**
     * Metric namespace.
     */
    namespace?: string;
    /**
     * Informative alert description, displayed in the email, sms, or slack.
     */
    description?: string;
    /**
     * Disable the alert.
     *
     * @default false
     */
    disable?: boolean;
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
