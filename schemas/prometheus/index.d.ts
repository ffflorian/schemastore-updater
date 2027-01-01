/* eslint-disable */

/**
 * Prometheus configuration file
 */
export type Prometheus = {
  /**
   * The global configuration specifies parameters that are valid in all other configuration contexts. They also serve as defaults for other configuration sections.
   */
  global?: {
    /**
     * How frequently to scrape targets by default.
     *
     * @default "1m"
     */
    scrape_interval?: Duration;
    /**
     * How long until a scrape request times out.
     *
     * @default "10s"
     */
    scrape_timeout?: Duration;
    /**
     * How frequently to evaluate rules.
     *
     * @default "1m"
     */
    evaluation_interval?: Duration;
    /**
     * The labels to add to any time series or alerts when communicating with external systems (federation, remote storage, Alertmanager).
     */
    external_labels?: Labels;
    /**
     * File to which PromQL queries are logged. Reloading the configuration will reopen the file.
     */
    query_log_file?: Filepath;
    /**
     * @default 0
     */
    body_size_limit?: BodySizeLimit;
    /**
     * Per-scrape limit on number of scraped samples that will be accepted. If more than this number of samples are present after metric relabelling the entire scrape will be treated as failed. 0 means no limit.
     *
     * @default 0
     */
    sample_limit?: number | null;
    /**
     * Per-scrape limit on number of labels that will be accepted for a sample. If more than this number of labels are present post metric-relabeling, the entire scrape will be treated as failed. 0 means no limit.
     *
     * @default 0
     */
    label_limit?: number | null;
    /**
     * Per-scrape limit on length of labels name that will be accepted for a sample. If a label name is longer than this number post metric-relabeling, the entire scrape will be treated as failed. 0 means no limit.
     *
     * @default 0
     */
    label_name_length_limit?: number | null;
    /**
     * Per-scrape limit on length of labels value that will be accepted for a sample. If a label value is longer than this number post metric-relabeling, the entire scrape will be treated as failed. 0 means no limit.
     *
     * @default 0
     */
    label_value_length_limit?: number | null;
    /**
     * Per-scrape config limit on number of unique targets that will be accepted. If more than this number of targets are present after target relabeling, Prometheus will mark the targets as failed without scraping them. 0 means no limit.
     *
     * @default 0
     */
    target_limit?: number | null;
    /**
     * The protocols to negotiate during a scrape with the client, in order of preference. Supported values are case sensitive.
     * https://prometheus.io/docs/prometheus/latest/configuration/configuration/#configuration-file
     */
    scrape_protocols?:
      | [
          (
            | 'PrometheusProto'
            | 'OpenMetricsText0.0.1'
            | 'OpenMetricsText1.0.0'
            | 'OpenMetricsText2.0.0'
            | 'PrometheusText0.0.4'
            | 'PrometheusText1.0.0'
          ),
          ...(
            | 'PrometheusProto'
            | 'OpenMetricsText0.0.1'
            | 'OpenMetricsText1.0.0'
            | 'OpenMetricsText2.0.0'
            | 'PrometheusText0.0.4'
            | 'PrometheusText1.0.0'
          )[]
        ]
      | null;
    /**
     * Offset the rule evaluation timestamp of this particular group by the specified duration into the past to ensure the underlying metrics have been received.
     *
     * @default "0s"
     */
    rule_query_offset?: Duration;
    /**
     * Maximum number of series a query may load before it is rejected. 0 means no limit. Only enforced when the query-cost feature flag is enabled (--enable-feature=query-cost).
     *
     * @default 0
     */
    query_max_series?: number | null;
    /**
     * Maximum number of samples a query may read before it is rejected. 0 means no limit. Only enforced when the query-cost feature flag is enabled (--enable-feature=query-cost).
     *
     * @default 0
     */
    query_max_samples_read?: number | null;
    /**
     * Maximum wall-clock duration a query may take. 0s falls back to --query.timeout. A nonzero value overrides that flag only when the query-cost feature is enabled.
     *
     * @default "0s"
     */
    query_max_duration?: Duration;
    /**
     * File to which scrape failures are logged. Reloading the configuration will reopen the file.
     */
    scrape_failure_log_file?: Filepath;
    /**
     * Limit per scrape config on the number of targets dropped by relabeling that will be kept in memory. 0 means no limit.
     *
     * @default 0
     */
    keep_dropped_targets?: number | null;
    /**
     * Specifies the validation scheme for metric and label names. Either blank or "utf8" for full UTF-8 support, or "legacy" for letters, numbers, colons, and underscores.
     *
     * @default "utf8"
     */
    metric_name_validation_scheme?: '' | 'utf8' | 'legacy' | null;
    /**
     * Specifies the character escaping scheme that will be requested when scraping for metric and label names that do not conform to the legacy Prometheus character set. If left blank, defaults to "allow-utf-8" for the utf8 validation scheme, or "underscores" for the legacy validation scheme.
     *
     * @default "allow-utf-8"
     */
    metric_name_escaping_scheme?: '' | 'allow-utf-8' | 'underscores' | 'dots' | 'values' | null;
    /**
     * If true, native histograms exposed by a target are recognized during scraping and ingested as such. If false, any native parts of histograms are ignored and only the classic parts are recognized.
     *
     * @default false
     */
    scrape_native_histograms?: boolean | null;
    /**
     * Specifies whether to convert scraped classic histograms into native histograms with custom buckets.
     *
     * @default false
     */
    convert_classic_histograms_to_nhcb?: boolean | null;
    /**
     * Specifies whether to additionally scrape the classic parts of a histogram, even if it is also exposed with native parts or it is converted into a native histogram with custom buckets.
     *
     * @default false
     */
    always_scrape_classic_histograms?: boolean | null;
    /**
     * When enabled, Prometheus stores additional time series for each scrape: scrape_timeout_seconds, scrape_sample_limit, and scrape_body_size_bytes. This option can be overridden per scrape config.
     *
     * @default false
     */
    extra_scrape_metrics?: boolean | null;
  } | null;
  /**
   * Rule files specifies a list of globs. Rules and alerts are read from all matching files.
   */
  rule_files?: FilepathGlob[] | null;
  /**
   * Settings related to the remote write feature.
   */
  remote_write?:
    | {
        /**
         * The URL of the endpoint to send samples to.
         */
        url: string;
        /**
         * Protobuf message to use when writing to the remote write endpoint.
         * https://prometheus.io/docs/specs/prw/remote_write_spec_2_0/
         *
         * @default "prometheus.WriteRequest"
         */
        protobuf_message?: 'prometheus.WriteRequest' | 'io.prometheus.write.v2.Request' | null;
        /**
         * Remote-Write 2.0 mode to use when `protobuf_message` is `io.prometheus.write.v2.Request`. This is an experimental feature.
         *
         * @default "none"
         */
        mode?: 'none' | 'stateless' | 'stateless-st' | null;
        /**
         * Timeout for requests to the remote write endpoint.
         *
         * @default "30s"
         */
        remote_timeout?: Duration;
        /**
         * Custom HTTP headers to be sent along with each remote write request. Be aware that headers that are set by Prometheus itself can't be overwritten.
         */
        headers?: {
          [k: string]: string | undefined;
        } | null;
        /**
         * List of remote write relabel configurations.
         */
        write_relabel_configs?: RelabelConfigs;
        /**
         * Name of the remote write config, which if specified must be unique among remote write configs. The name will be used in metrics and logging in place of a generated value to help users distinguish between remote write configs.
         */
        name?: string | null;
        /**
         * Enables sending of exemplars over remote write. Note that exemplar storage itself must be enabled for exemplars to be scraped in the first place.
         *
         * @default false
         */
        send_exemplars?: boolean | null;
        /**
         * Enables sending of native histograms, also known as sparse histograms, over remote write.
         *
         * @default false
         */
        send_native_histograms?: boolean | null;
        /**
         * Converts native histograms with custom buckets (NHCB) to classic histograms after applying `write_relabel_configs`. This is an experimental feature.
         *
         * @default false
         */
        convert_nhcb_to_classic?: boolean | null;
        /**
         * When enabled, remote write resolves the URL host name via DNS, chooses one of the IP addresses at random, and connects to it. This is an experimental feature.
         *
         * @default false
         */
        round_robin_dns?: boolean | null;
        basic_auth?: BasicAuth;
        authorization?: Authorization;
        sigv4?: Sigv4;
        azuread?: Azuread;
        google_iam?: GoogleIam;
        oauth2?: Oauth2;
        bearer_token?: BearerToken;
        bearer_token_file?: BearerTokenFile;
        /**
         * Configures the remote write request's TLS settings.
         */
        tls_config?: TlsConfig;
        /**
         * Optional proxy URL.
         */
        proxy_url?: string | null;
        /**
         * Comma-separated list of IPs, CIDR ranges and domain names that should be excluded from proxying. IP and domain names can contain port numbers.
         */
        no_proxy?: string | null;
        /**
         * Use the proxy URL indicated by environment variables (HTTP_PROXY, HTTPS_PROXY, NO_PROXY, and their lowercase versions).
         *
         * @default false
         */
        proxy_from_environment?: boolean | null;
        proxy_connect_header?: ProxyConnectHeader;
        /**
         * Configure whether HTTP requests follow HTTP 3xx redirects.
         *
         * @default true
         */
        follow_redirects?: boolean | null;
        /**
         * Whether to enable HTTP2.
         *
         * @default false
         */
        enable_http2?: boolean | null;
        http_headers?: HttpHeaders;
        /**
         * Configures the queue used to write to remote storage.
         */
        queue_config?: {
          /**
           * Number of samples to buffer per shard before we block reading of more samples from the WAL. It is recommended to have enough capacity in each shard to buffer several requests to keep throughput up while processing occasional slow remote requests.
           *
           * @default 2500
           */
          capacity?: number | null;
          /**
           * Maximum number of shards, i.e. amount of concurrency.
           *
           * @default 200
           */
          max_shards?: number | null;
          /**
           * Minimum number of shards, i.e. amount of concurrency.
           *
           * @default 1
           */
          min_shards?: number | null;
          /**
           * Maximum number of samples per send.
           *
           * @default 500
           */
          max_samples_per_send?: number | null;
          /**
           * Maximum time a sample will wait in buffer.
           *
           * @default "5s"
           */
          batch_send_deadline?: Duration;
          /**
           * Initial retry delay. Gets doubled for every retry.
           *
           * @default "30ms"
           */
          min_backoff?: Duration;
          /**
           * Maximum retry delay.
           *
           * @default "5s"
           */
          max_backoff?: Duration;
          /**
           * Retry upon receiving a 429 status code from the remote-write storage.
           *
           * @default false
           */
          retry_on_http_429?: boolean | null;
          /**
           * If set, any sample that is older than sample_age_limit will not be sent to the remote storage.
           *
           * @default "0s"
           */
          sample_age_limit?: Duration;
          /**
           * Label names used to assign series to shards instead of hashing by internal series reference ID. This is an experimental feature.
           */
          shard_by_labels?: string[] | null;
        } | null;
        /**
         * Configures the sending of series metadata to remote storage.
         */
        metadata_config?: {
          /**
           * Whether metric metadata is sent to remote storage or not.
           *
           * @default true
           */
          send?: boolean | null;
          /**
           * How frequently metric metadata is sent to remote storage.
           *
           * @default "1m"
           */
          send_interval?: Duration;
          /**
           * Maximum number of samples per send.
           *
           * @default 500
           */
          max_samples_per_send?: number | null;
        } | null;
      }[]
    | null;
  /**
   * Settings related to the remote read feature.
   */
  remote_read?:
    | {
        /**
         * The URL of the endpoint to query from.
         */
        url: string;
        /**
         * Name of the remote read config, which if specified must be unique among remote read configs. The name will be used in metrics and logging in place of a generated value to help users distinguish between remote read configs.
         */
        name?: string | null;
        /**
         * An optional list of equality matchers which have to be present in a selector to query the remote read endpoint.
         */
        required_matchers?: Labels;
        /**
         * Timeout for requests to the remote read endpoint.
         *
         * @default "1m"
         */
        remote_timeout?: Duration;
        /**
         * Custom HTTP headers to be sent along with each remote read request. Be aware that headers that are set by Prometheus itself can't be overwritten.
         */
        headers?: {
          [k: string]: string | undefined;
        } | null;
        /**
         * Whether reads should be made for queries for time ranges that the local storage should have complete data for.
         *
         * @default false
         */
        read_recent?: boolean | null;
        /**
         * Whether to use the external labels as selectors for the remote read endpoint.
         *
         * @default true
         */
        filter_external_labels?: boolean | null;
        basic_auth?: BasicAuth;
        authorization?: Authorization;
        oauth2?: Oauth2;
        bearer_token?: BearerToken;
        bearer_token_file?: BearerTokenFile;
        tls_config?: TlsConfig;
        /**
         * Optional proxy URL.
         */
        proxy_url?: string | null;
        /**
         * Comma-separated list of IPs, CIDR ranges and domain names that should be excluded from proxying. IP and domain names can contain port numbers.
         */
        no_proxy?: string | null;
        /**
         * Use the proxy URL indicated by environment variables (HTTP_PROXY, HTTPS_PROXY, NO_PROXY, and their lowercase versions).
         *
         * @default false
         */
        proxy_from_environment?: boolean | null;
        proxy_connect_header?: ProxyConnectHeader;
        /**
         * Configure whether HTTP requests follow HTTP 3xx redirects.
         *
         * @default true
         */
        follow_redirects?: boolean | null;
        /**
         * Whether to enable HTTP2.
         *
         * @default true
         */
        enable_http2?: boolean | null;
        http_headers?: HttpHeaders;
      }[]
    | null;
  /**
   * Scrape config files specifies a list of globs. Scrape configs are read from all matching files and appended to the list of scrape configs.
   */
  scrape_config_files?: FilepathGlob[] | null;
  /**
   * A list of scrape configurations.
   */
  scrape_configs?:
    | {
        /**
         * The job name assigned to scraped metrics by default. Must be unique across all scrape configurations.
         */
        job_name: string;
        /**
         * How frequently to scrape targets from this job. Defaults to `global.scrape_interval`.
         */
        scrape_interval?: Duration;
        /**
         * Per-scrape timeout when scraping this job. Defaults to `global.scrape_timeout`.
         */
        scrape_timeout?: Duration;
        /**
         * The protocols to negotiate during a scrape with the client, in order of preference. Supported values are case sensitive.
         * https://prometheus.io/docs/prometheus/latest/configuration/configuration/#configuration-file
         */
        scrape_protocols?:
          | [
              (
                | 'PrometheusProto'
                | 'OpenMetricsText0.0.1'
                | 'OpenMetricsText1.0.0'
                | 'OpenMetricsText2.0.0'
                | 'PrometheusText0.0.4'
                | 'PrometheusText1.0.0'
              ),
              ...(
                | 'PrometheusProto'
                | 'OpenMetricsText0.0.1'
                | 'OpenMetricsText1.0.0'
                | 'OpenMetricsText2.0.0'
                | 'PrometheusText0.0.4'
                | 'PrometheusText1.0.0'
              )[]
            ]
          | null;
        /**
         * Controls whether to scrape a target's native histograms.
         *
         * @default false
         */
        scrape_native_histograms?: boolean | null;
        /**
         * Specifies whether to additionally scrape the classic parts of a histogram, even if it is also exposed with native parts or it is converted into a native histogram with custom buckets.
         */
        always_scrape_classic_histograms?: boolean | null;
        /**
         * Specifies whether to convert scraped classic histograms into native histograms with custom buckets.
         */
        convert_classic_histograms_to_nhcb?: boolean | null;
        /**
         * When enabled, Prometheus stores additional time series for this scrape job: scrape_timeout_seconds, scrape_sample_limit, and scrape_body_size_bytes. If not set, the global setting is used.
         */
        extra_scrape_metrics?: boolean | null;
        /**
         * Fallback protocol to use if a scrape returns blank, unparsable, or otherwise invalid Content-Type.
         */
        fallback_scrape_protocol?:
          | 'OpenMetricsText0.0.1'
          | 'OpenMetricsText1.0.0'
          | 'PrometheusProto'
          | 'PrometheusText0.0.4'
          | 'PrometheusText1.0.0'
          | null;
        /**
         * The HTTP resource path on which to fetch metrics from targets.
         *
         * @default "/metrics"
         */
        metrics_path?: string | null;
        /**
         * Controls how Prometheus handles conflicts between labels that are already present in scraped data and labels that Prometheus would attach server-side ("job" and "instance" labels, manually configured target labels, and labels generated by service discovery implementations).
         *
         * @default false
         */
        honor_labels?: boolean | null;
        /**
         * Controls whether Prometheus respects the timestamps present in scraped data.
         *
         * @default true
         */
        honor_timestamps?: boolean | null;
        /**
         * Controls whether Prometheus tracks staleness of the metrics that have explicit timestamps present in scraped data.
         *
         * @default false
         */
        track_timestamps_staleness?: boolean | null;
        /**
         * Configures the protocol scheme used for requests.
         *
         * @default "http"
         */
        scheme?: Scheme;
        /**
         * Optional HTTP URL parameters.
         */
        params?: {
          [k: string]: string[] | undefined;
        } | null;
        /**
         * Whether to request a compressed response from the scraped target.
         *
         * @default true
         */
        enable_compression?: boolean | null;
        /**
         * File to which scrape failures are logged. Reloading the configuration will reopen the file.
         */
        scrape_failure_log_file?: Filepath;
        basic_auth?: BasicAuth;
        authorization?: Authorization;
        oauth2?: Oauth2;
        bearer_token?: BearerToken;
        bearer_token_file?: BearerTokenFile;
        /**
         * Configure whether scrape requests follow HTTP 3xx redirects.
         *
         * @default true
         */
        follow_redirects?: boolean | null;
        /**
         * Whether to enable HTTP2.
         *
         * @default true
         */
        enable_http2?: boolean | null;
        http_headers?: HttpHeaders;
        /**
         * Configures the scrape request's TLS settings.
         */
        tls_config?: TlsConfig;
        /**
         * Optional proxy URL.
         */
        proxy_url?: string | null;
        /**
         * Comma-separated list of IPs, CIDR ranges and domain names that should be excluded from proxying. IP and domain names can contain port numbers.
         */
        no_proxy?: string | null;
        /**
         * Use the proxy URL indicated by environment variables (HTTP_PROXY, HTTPS_PROXY, NO_PROXY, and their lowercase versions).
         *
         * @default false
         */
        proxy_from_environment?: boolean | null;
        proxy_connect_header?: ProxyConnectHeader;
        azure_sd_configs?: AzureSdConfigs;
        consul_sd_configs?: ConsulSdConfigs;
        digitalocean_sd_configs?: DigitaloceanSdConfigs;
        docker_sd_configs?: DockerSdConfigs;
        dockerswarm_sd_configs?: DockerswarmSdConfigs;
        dns_sd_configs?: DnsSdConfigs;
        ec2_sd_configs?: Ec2SdConfigs;
        eureka_sd_configs?: EurekaSdConfigs;
        file_sd_configs?: FileSdConfigs;
        gce_sd_configs?: GceSdConfigs;
        hetzner_sd_configs?: HetznerSdConfigs;
        http_sd_configs?: HttpSdConfigs;
        kubernetes_sd_configs?: KubernetesSdConfigs;
        kuma_sd_configs?: KumaSdConfigs;
        lightsail_sd_configs?: LightsailSdConfigs;
        linode_sd_configs?: LinodeSdConfigs;
        marathon_sd_configs?: MarathonSdConfigs;
        nerve_sd_configs?: NerveSdConfigs;
        openstack_sd_configs?: OpenstackSdConfigs;
        puppetdb_sd_configs?: PuppetdbSdConfigs;
        scaleway_sd_configs?: ScalewaySdConfigs;
        serverset_sd_configs?: ServersetSdConfigs;
        triton_sd_configs?: TritonSdConfigs;
        uyuni_sd_configs?: UyuniSdConfigs;
        static_configs?: StaticConfigs;
        /**
         * List of target relabel configurations.
         */
        relabel_configs?: RelabelConfigs;
        /**
         * List of metric relabel configurations.
         */
        metric_relabel_configs?: RelabelConfigs;
        /**
         * @default 0
         */
        body_size_limit?: BodySizeLimit;
        /**
         * Per-scrape limit on number of scraped samples that will be accepted. If more than this number of samples are present after metric relabelling the entire scrape will be treated as failed. 0 means no limit.
         *
         * @default 0
         */
        sample_limit?: number | null;
        /**
         * Per-scrape limit on number of labels that will be accepted for a sample. If more than this number of labels are present post metric-relabeling, the entire scrape will be treated as failed. 0 means no limit.
         *
         * @default 0
         */
        label_limit?: number | null;
        /**
         * Per-scrape limit on length of labels name that will be accepted for a sample. If a label name is longer than this number post metric-relabeling, the entire scrape will be treated as failed. 0 means no limit.
         *
         * @default 0
         */
        label_name_length_limit?: number | null;
        /**
         * Per-scrape limit on length of labels value that will be accepted for a sample. If a label value is longer than this number post metric-relabeling, the entire scrape will be treated as failed. 0 means no limit.
         *
         * @default 0
         */
        label_value_length_limit?: number | null;
        /**
         * Per-scrape config limit on number of unique targets that will be accepted. If more than this number of targets are present after target relabeling, Prometheus will mark the targets as failed without scraping them. 0 means no limit.
         *
         * @default 0
         */
        target_limit?: number | null;
        /**
         * Limit per scrape config on the number of targets dropped by relabeling that will be kept in memory. 0 means no limit.
         *
         * @default 0
         */
        keep_dropped_targets?: number | null;
        /**
         * Specifies the validation scheme for metric and label names. Either blank or "utf8" for full UTF-8 support, or "legacy" for letters, numbers, colons, and underscores.
         */
        metric_name_validation_scheme?: '' | 'utf8' | 'legacy' | null;
        /**
         * Specifies the character escaping scheme that will be requested when scraping for metric and label names that do not conform to the legacy Prometheus character set. If left blank, defaults to "allow-utf-8" for the utf8 validation scheme, or "underscores" for the legacy validation scheme.
         */
        metric_name_escaping_scheme?: '' | 'allow-utf-8' | 'underscores' | 'dots' | 'values' | null;
        /**
         * Limit on total number of positive and negative buckets allowed in a single native histogram. The resolution of a histogram with more buckets will be reduced until the number of buckets is within the limit. 0 means no limit.
         *
         * @default 0
         */
        native_histogram_bucket_limit?: number | null;
        /**
         * Lower limit for the growth factor of one bucket to the next in each native histogram. The resolution of a histogram with a lower growth factor will be reduced as much as possible until it is within the limit.
         *
         * @default 0
         */
        native_histogram_min_bucket_factor?: number | null;
      }[]
    | null;
  /**
   * Alerting specifies settings related to the Alertmanager.
   */
  alerting?: {
    alert_relabel_configs?: RelabelConfigs;
    alertmanagers?:
      | {
          /**
           * Per-target Alertmanager timeout when pushing alerts.
           *
           * @default "10s"
           */
          timeout?: Duration;
          /**
           * The api version of Alertmanager.
           *
           * @default "v2"
           */
          api_version?: string | null;
          /**
           * Prefix for the HTTP path alerts are pushed to.
           *
           * @default "/"
           */
          path_prefix?: string | null;
          /**
           * Configures the protocol scheme used for requests.
           *
           * @default "http"
           */
          scheme?: Scheme;
          basic_auth?: BasicAuth;
          authorization?: Authorization;
          oauth2?: Oauth2;
          bearer_token?: BearerToken;
          bearer_token_file?: BearerTokenFile;
          /**
           * Configures the scrape request's TLS settings.
           */
          tls_config?: TlsConfig;
          /**
           * Optional proxy URL.
           */
          proxy_url?: string | null;
          /**
           * Configure whether HTTP requests follow HTTP 3xx redirects.
           *
           * @default true
           */
          follow_redirects?: boolean | null;
          azure_sd_configs?: AzureSdConfigs;
          consul_sd_configs?: ConsulSdConfigs;
          digitalocean_sd_configs?: DigitaloceanSdConfigs;
          docker_sd_configs?: DockerSdConfigs;
          dockerswarm_sd_configs?: DockerswarmSdConfigs;
          dns_sd_configs?: DnsSdConfigs;
          ec2_sd_configs?: Ec2SdConfigs;
          eureka_sd_configs?: EurekaSdConfigs;
          file_sd_configs?: FileSdConfigs;
          gce_sd_configs?: GceSdConfigs;
          hetzner_sd_configs?: HetznerSdConfigs;
          http_sd_configs?: HttpSdConfigs;
          kubernetes_sd_configs?: KubernetesSdConfigs;
          kuma_sd_configs?: KumaSdConfigs;
          lightsail_sd_configs?: LightsailSdConfigs;
          linode_sd_configs?: LinodeSdConfigs;
          marathon_sd_configs?: MarathonSdConfigs;
          nerve_sd_configs?: NerveSdConfigs;
          openstack_sd_configs?: OpenstackSdConfigs;
          puppetdb_sd_configs?: PuppetdbSdConfigs;
          scaleway_sd_configs?: ScalewaySdConfigs;
          serverset_sd_configs?: ServersetSdConfigs;
          triton_sd_configs?: TritonSdConfigs;
          uyuni_sd_configs?: UyuniSdConfigs;
          /**
           * List of labeled statically configured Alertmanagers.
           */
          static_configs?: StaticConfigs;
          /**
           * List of Alertmanager relabel configurations.
           */
          relabel_configs?: RelabelConfigs;
          [k: string]: unknown | undefined;
        }[]
      | null;
    [k: string]: unknown | undefined;
  } | null;
  /**
   * Storage related settings that are runtime reloadable.
   */
  storage?: {
    tsdb?: {
      /**
       * Configures how old an out-of-order/out-of-bounds sample can be w.r.t. the TSDB max time.
       *
       * @default "0s"
       */
      out_of_order_time_window?: Duration;
      /**
       * Configures data retention for the time series database. When both time and size limits are set, whichever triggers first is used.
       * https://prometheus.io/docs/prometheus/latest/configuration/configuration/#tsdb
       */
      retention?: {
        /**
         * How long to retain samples. Supports duration units y, w, d, h, m, s, and ms, including compound durations. Set to 0 to disable time-based retention. If neither time nor size is set, retention defaults to 15d. Takes precedence over --storage.tsdb.retention.time.
         */
        time?: string | null | 0;
        /**
         * Maximum size of retained storage blocks. Supports base-2 byte units such as B, KB, MB, GB, TB, PB, and EB (also KiB, MiB, GiB, TiB, PiB, and EiB). Set to 0 to disable size-based retention. This is not a strict total disk usage cap. Takes precedence over --storage.tsdb.retention.size.
         *
         * @default 0
         */
        size?: string | null | 0;
        /**
         * EXPERIMENTAL. Maximum percentage of total disk capacity used for retained storage blocks, as an alternative to size. Adapts to volume resizing. Set to 0 to disable percentage-based retention. Prometheus fails to start if this is enabled and disk capacity cannot be determined.
         * https://prometheus.io/docs/prometheus/latest/configuration/configuration/#tsdb
         *
         * @default 0
         */
        percentage?: number | null;
        [k: string]: unknown | undefined;
      } | null;
    } | null;
    exemplars?: {
      /**
       * Configures the maximum size of the circular buffer used to store exemplars for all series. Resizable during runtime.
       *
       * @default 100000
       */
      max_exemplars?: number | null;
    } | null;
  } | null;
} | null;
export type Duration = string | null;
export type Labels = {
  [k: string]: LabelValue | undefined;
} | null;
/**
 * This interface was referenced by `Labels`'s JSON-Schema definition
 * via the `patternProperty` "^[a-zA-Z_][a-zA-Z0-9_]*$".
 */
export type LabelValue = string;
export type Filepath = string | null;
/**
 * An uncompressed response body larger than this many bytes will cause the scrape to fail. 0 means no limit. Example: 100MB.
 */
export type BodySizeLimit = string | null | 0;
export type FilepathGlob = string;
export type RelabelConfigs =
  | ((
      | {
          action?: 'replace';
          /**
           * Label to which the resulting value is written in a replace action. It is mandatory for replace actions. Regex capture groups are available.
           */
          target_label: string;
        }
      | {
          action:
            | 'lowercase'
            | 'uppercase'
            | 'keep'
            | 'drop'
            | 'keepequal'
            | 'dropequal'
            | 'hashmod'
            | 'labelmap'
            | 'labeldrop'
            | 'labelkeep';
        }
    ) & {
      /**
       * The source labels select values from existing labels. Their content is concatenated using the configured separator and matched against the configured regular expression for the replace, keep, and drop actions.
       */
      source_labels?: LabelName[];
      /**
       * Separator placed between concatenated source label values.
       *
       * @default ";"
       */
      separator?: string;
      /**
       * Label to which the resulting value is written in a replace action. It is mandatory for replace actions. Regex capture groups are available.
       */
      target_label?: string;
      /**
       * Regular expression against which the extracted value is matched.
       *
       * @default "(.*)"
       */
      regex?: string;
      /**
       * Modulus to take of the hash of the source label values.
       */
      modulus?: number;
      /**
       * Replacement value against which a regex replace is performed if the regular expression matches. Regex capture groups are available.
       *
       * @default "$1"
       */
      replacement?: string;
      /**
       * Action to perform based on regex matching.
       *
       * @default "replace"
       */
      action?:
        | 'replace'
        | 'lowercase'
        | 'uppercase'
        | 'keep'
        | 'drop'
        | 'keepequal'
        | 'dropequal'
        | 'hashmod'
        | 'labelmap'
        | 'labeldrop'
        | 'labelkeep';
      [k: string]: unknown | undefined;
    })[]
  | null;
export type LabelName = string;
/**
 * Sets the `Authorization` header on every remote write request with the configured username and password. password and password_file are mutually exclusive.
 */
export type BasicAuth =
  | ((
      | {
          password: unknown;
          password_file?: never;
        }
      | {
          password_file: unknown;
          password?: never;
        }
    ) & {
      username: string;
      password?: string | null;
      username_file?: Filepath;
      password_file?: Filepath;
    })
  | null;
/**
 * Sets the `Authorization` header on every scrape request with the configured credentials.
 */
export type Authorization =
  | ((
      | {
          credentials: unknown;
          credentials_file?: never;
        }
      | {
          credentials_file: unknown;
          credentials?: never;
        }
    ) & {
      /**
       * Sets the authentication type of the request.
       *
       * @default "Bearer"
       */
      type?: string | null;
      /**
       * Sets the credentials of the request. It is mutually exclusive with `credentials_file`.
       */
      credentials?: string | null;
      /**
       * Sets the credentials of the request with the credentials read from the configured file. It is mutually exclusive with `credentials`.
       */
      credentials_file?: Filepath;
    })
  | null;
/**
 * Optionally configures AWS's Signature Verification 4 signing process to sign requests.
 */
export type Sigv4 = {
  /**
   * The AWS region. If blank, the region from the default credentials chain is used.
   */
  region?: string | null;
  /**
   * The AWS API keys. If blank, the environment variables `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` are used.
   */
  access_key?: string | null;
  /**
   * The AWS API keys. If blank, the environment variables `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` are used.
   */
  secret_key?: string | null;
  /**
   * Named AWS profile used to authenticate.
   */
  profile?: string | null;
  /**
   * AWS Role ARN, an alternative to using AWS API keys.
   */
  role_arn?: string | null;
  /**
   * AWS External ID used when assuming a role. Can only be used with `role_arn`.
   */
  external_id?: string | null;
  /**
   * Session name used when assuming a role. Can only be used with `role_arn`.
   */
  session_name?: string | null;
  /**
   * STS session tags used for cost allocation when assuming a role. Can only be used with `role_arn`.
   */
  tags?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * AWS service name used to scope the SigV4 signing, for example `aps` for Amazon Managed Service for Prometheus.
   */
  service_name?: string | null;
  /**
   * Defines the FIPS mode for the AWS STS endpoint.
   *
   * @default false
   */
  use_fips_sts_endpoint?: boolean | null;
} | null;
/**
 * Optionally configure AzureAD.
 */
export type Azuread = {
  /**
   * The Azure Cloud.
   *
   * @default "AzurePublic"
   */
  cloud?: 'AzurePublic' | 'AzureChina' | 'AzureGovernment' | null;
  managed_identity?: {
    client_id?: string;
    [k: string]: unknown | undefined;
  };
  oauth2?: {
    client_id?: string;
    client_secret?: string | null;
    tenant_id?: string;
    [k: string]: unknown | undefined;
  };
  sdk?: {
    tenant_id?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
} | null;
/**
 * Optional OAuth 2.0 configuration. Cannot be used at the same time as basic_auth or authorization.
 */
export type Oauth2 =
  | ((
      | {
          client_secret: unknown;
          client_secret_file?: never;
        }
      | {
          client_secret_file: unknown;
          client_secret?: never;
        }
    ) & {
      client_id: string;
      client_secret?: string | null;
      /**
       * Read the client secret from a file. It is mutually exclusive with `client_secret`.
       */
      client_secret_file?: Filepath;
      /**
       * Scopes for the token request.
       */
      scopes?: (string | null)[] | null;
      /**
       * The URL to fetch the token from.
       */
      token_url: string;
      /**
       * Optional parameters to append to the token URL.
       */
      endpoint_params?: {
        [k: string]: string | undefined;
      } | null;
      /**
       * Configures the token request's TLS settings.
       */
      tls_config?: TlsConfig;
    })
  | null;
export type TlsConfig = {
  /**
   * CA certificate to validate API server certificate with.
   */
  ca_file?: Filepath;
  /**
   * Text of the CA certificate. It is mutually exclusive with `ca_file`.
   */
  ca?: string | null;
  /**
   * Certificate file for client cert authentication to the server.
   */
  cert_file?: Filepath;
  /**
   * Text of the client certificate. It is mutually exclusive with `cert_file`.
   */
  cert?: string | null;
  /**
   * Key file for client cert authentication to the server.
   */
  key_file?: Filepath;
  /**
   * Text of the client key. It is mutually exclusive with `key_file`.
   */
  key?: string | null;
  /**
   * ServerName extension to indicate the name of the server.
   */
  server_name?: string | null;
  /**
   * Disable validation of the server certificate.
   */
  insecure_skip_verify?: boolean | null;
  /**
   * Minimum acceptable TLS version. If unset, the Go default is used, which is TLS 1.2.
   */
  min_version?: 'TLS10' | 'TLS11' | 'TLS12' | 'TLS13' | null;
  /**
   * Maximum acceptable TLS version. If unset, the Go default is used, which is TLS 1.3.
   */
  max_version?: 'TLS10' | 'TLS11' | 'TLS12' | 'TLS13' | null;
} | null;
/**
 * Sets the `Authorization` header on every scrape request with the configured bearer token. It is mutually exclusive with `bearer_token_file`.
 */
export type BearerToken = string | null;
/**
 * Sets the `Authorization` header on every scrape request with the bearer token read from the configured file. It is mutually exclusive with `bearer_token`.
 */
export type BearerTokenFile = Filepath;
/**
 * Headers to send to proxies during CONNECT requests.
 */
export type ProxyConnectHeader = {
  [k: string]: string[] | null | undefined;
} | null;
/**
 * Custom HTTP headers to be sent along with each request. Headers that are set by Prometheus itself can't be overwritten.
 */
export type HttpHeaders = {
  [k: string]:
    | {
        /**
         * Header values.
         */
        values?: string[] | null;
        /**
         * Header values that are hidden in the configuration page.
         */
        secrets?: string[] | null;
        /**
         * Files to read header values from.
         */
        files?: Filepath[] | null;
        [k: string]: unknown | undefined;
      }
    | null
    | undefined;
} | null;
export type Scheme = 'http' | 'https' | null;
/**
 * List of Azure service discovery configurations.
 */
export type AzureSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Consul service discovery configurations.
 */
export type ConsulSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of DigitalOcean service discovery configurations.
 */
export type DigitaloceanSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Docker service discovery configurations.
 */
export type DockerSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Docker Swarm service discovery configurations.
 */
export type DockerswarmSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of DNS service discovery configurations.
 */
export type DnsSdConfigs =
  | {
      /**
       * A list of DNS domain names to be queried.
       */
      names: [string, ...string[]];
      /**
       * The type of DNS query to perform. One of SRV, A, or AAAA.
       *
       * @default "SRV"
       */
      type?: 'SRV' | 'A' | 'AAAA' | null;
      /**
       * The port number used if the query type is not SRV.
       */
      port?: number | null;
      /**
       * The time after which the provided names are refreshed.
       *
       * @default "30s"
       */
      refresh_interval?: Duration;
    }[]
  | null;
/**
 * List of EC2 service discovery configurations.
 */
export type Ec2SdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Eureka service discovery configurations.
 */
export type EurekaSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of file service discovery configurations.
 */
export type FileSdConfigs =
  | {
      /**
       * Patterns for files from which target groups are extracted. Where the pattern may be a path ending in .json, .yml or .yaml. The last path segment may contain a single * that matches any character sequence, e.g. my/path/tg_*.json.
       */
      files?: [string, ...string[]];
      /**
       * Refresh interval to re-read the files.
       *
       * @default "5m"
       */
      refresh_interval?: Duration;
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of GCE service discovery configurations.
 */
export type GceSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Hetzner service discovery configurations.
 */
export type HetznerSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of HTTP service discovery configurations.
 */
export type HttpSdConfigs =
  | {
      /**
       * URL from which the targets are fetched.
       */
      url: string;
      /**
       * Refresh interval to re-query the endpoint.
       *
       * @default "60s"
       */
      refresh_interval?: Duration;
      basic_auth?: BasicAuth;
      authorization?: Authorization;
      oauth2?: Oauth2;
      bearer_token?: BearerToken;
      bearer_token_file?: BearerTokenFile;
      /**
       * Optional proxy URL.
       */
      proxy_url?: string | null;
      /**
       * Configure whether HTTP requests follow HTTP 3xx redirects.
       *
       * @default true
       */
      follow_redirects?: boolean | null;
      /**
       * TLS configuration.
       */
      tls_config?: TlsConfig;
    }[]
  | null;
/**
 * List of Kubernetes service discovery configurations.
 */
export type KubernetesSdConfigs =
  | {
      /**
       * The API server addresses. If left empty, Prometheus is assumed to run inside of the cluster and will discover API servers automatically and use the pod's CA certificate and bearer token file at /var/run/secrets/kubernetes.io/serviceaccount/.
       */
      api_server?: string | null;
      /**
       * The Kubernetes role of entities that should be discovered. One of endpoints, service, pod, node, or ingress.
       */
      role?: 'endpointslice' | 'endpoints' | 'service' | 'pod' | 'node' | 'ingress';
      kubeconfig_file?: Filepath;
      basic_auth?: BasicAuth;
      authorization?: Authorization;
      oauth2?: Oauth2;
      bearer_token?: BearerToken;
      bearer_token_file?: BearerTokenFile;
      /**
       * Optional proxy URL.
       */
      proxy_url?: string | null;
      /**
       * Configure whether scrape requests follow HTTP 3xx redirects.
       *
       * @default true
       */
      follow_redirects?: boolean | null;
      /**
       * TLS configuration.
       */
      tls_config?: TlsConfig;
      /**
       * Optional namespace discovery. If omitted, all namespaces are used.
       */
      namespaces?: {
        own_namespace?: boolean;
        names?: string[];
      } | null;
      /**
       * Optional label and field selectors to limit the discovery process to a subset of available resources.
       */
      selectors?:
        | {
            role: string;
            label?: string | null;
            field?: string | null;
          }[]
        | null;
    }[]
  | null;
/**
 * List of Kuma service discovery configurations.
 */
export type KumaSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Lightsail service discovery configurations.
 */
export type LightsailSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Linode service discovery configurations.
 */
export type LinodeSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Marathon service discovery configurations.
 */
export type MarathonSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of AirBnB's Nerve service discovery configurations.
 */
export type NerveSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of OpenStack service discovery configurations.
 */
export type OpenstackSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of PuppetDB service discovery configurations.
 */
export type PuppetdbSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Scaleway service discovery configurations.
 */
export type ScalewaySdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Zookeeper Serverset service discovery configurations.
 */
export type ServersetSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Triton service discovery configurations.
 */
export type TritonSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of Uyuni service discovery configurations.
 */
export type UyuniSdConfigs =
  | {
      [k: string]: unknown | undefined;
    }[]
  | null;
/**
 * List of labeled statically configured targets for this job.
 */
export type StaticConfigs =
  | {
      /**
       * The targets specified by the static config.
       */
      targets?: string[] | null;
      /**
       * Labels assigned to all metrics scraped from the targets.
       */
      labels?: Labels;
      [k: string]: unknown | undefined;
    }[]
  | null;

export interface GoogleIam {
  credentials_file?: string;
  [k: string]: unknown | undefined;
}
