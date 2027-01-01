/* eslint-disable */

/**
 * https://docs.docker.com/engine/reference/commandline/dockerd/#daemon
 */
export interface DockerDaemonConfigurationSchema {
  /**
   * Allow remote access to published ports on container IP addresses
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  'allow-direct-routing'?: boolean;
  /**
   * DEPRECATED. Ignored since Docker 28.0
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'allow-nondistributable-artifacts'?: string[];
  /**
   * DEPRECATED. Removed in Docker 28.0. Use a reverse proxy instead
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'api-cors-header'?: string;
  /**
   * Path to AppArmor profile template
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'apparmor-profile'?: string;
  /**
   * Authorization plugins to load
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'authorization-plugins'?: string[];
  /**
   * IPv4 address for the default bridge
   * https://docs.docker.com/reference/cli/dockerd/
   */
  bip?: string;
  /**
   * IPv6 address for the default bridge
   * https://docs.docker.com/reference/cli/dockerd/
   */
  bip6?: string;
  /**
   * Attach containers to a network bridge
   * https://docs.docker.com/reference/cli/dockerd/
   */
  bridge?: string;
  /**
   * In bridge networks, accept packets with this firewall mark/mask
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'bridge-accept-fwmark'?: string;
  /**
   * Configuration of the BuildKit builder
   * https://docs.docker.com/reference/cli/dockerd/
   */
  builder?: {
    /**
     * The BuildKit entitlements that builds may use
     */
    entitlements?: {
      /**
       * Whether builds may use CDI devices
       */
      device?: boolean;
      /**
       * Whether builds may use the network of the host
       */
      'network-host'?: boolean;
      /**
       * Whether builds may run without a sandbox
       */
      'security-insecure'?: boolean;
      [k: string]: unknown | undefined;
    };
    /**
     * Garbage collection of the build cache
     * https://docs.docker.com/build/cache/garbage-collection/
     */
    gc?: {
      /**
       * DEPRECATED. Use "defaultReservedSpace" instead
       */
      defaultKeepStorage?: string;
      /**
       * The most disk space the default policy lets the build cache use
       */
      defaultMaxUsedSpace?: string;
      /**
       * The disk space the default policy tries to keep free
       */
      defaultMinFreeSpace?: string;
      /**
       * The disk space the default policy always lets the build cache keep
       */
      defaultReservedSpace?: string;
      /**
       * Whether garbage collection is enabled
       *
       * @default true
       */
      enabled?: boolean;
      /**
       * The rules to apply, in order, instead of the default policy
       */
      policy?: {
        /**
         * Whether the rule also applies to internal and frontend images
         *
         * @default false
         */
        all?: boolean;
        /**
         * Which cache records the rule applies to
         */
        filter?:
          | string[]
          /**
           * DEPRECATED. Use a list of "key=value" strings instead
           */
          | {
              [k: string]: unknown | undefined;
            };
        /**
         * How long to keep cache records
         */
        keepDuration?: string | string[];
        /**
         * DEPRECATED. Use "reservedSpace" instead
         */
        keepStorage?: string;
        /**
         * The most disk space the build cache may use
         */
        maxUsedSpace?: string;
        /**
         * The disk space to try to keep free
         */
        minFreeSpace?: string;
        /**
         * The disk space the build cache may always keep
         */
        reservedSpace?: string;
        [k: string]: unknown | undefined;
      }[];
      [k: string]: unknown | undefined;
    };
    /**
     * UNDOCUMENTED. How long to keep the build history
     */
    history?: {
      /**
       * The highest age of a build record, as a duration or a number of seconds
       */
      maxAge?: string;
      /**
       * The highest number of build records
       */
      maxEntries?: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * CDI specification directories to use
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'cdi-spec-dirs'?: string[];
  /**
   * Set parent cgroup for all containers
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'cgroup-parent'?: string;
  /**
   * DEPRECATED. Removed in Docker 23.0
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'cluster-advertise'?: string;
  /**
   * DEPRECATED. Removed in Docker 23.0
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'cluster-store'?: string;
  /**
   * DEPRECATED. Removed in Docker 23.0
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'cluster-store-opts'?: {
    [k: string]: unknown | undefined;
  };
  /**
   * containerd grpc address
   * https://docs.docker.com/reference/cli/dockerd/
   */
  containerd?: string;
  /**
   * Containerd namespace to use
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'containerd-namespace'?: string;
  /**
   * DEPRECATED. Use "containerd-plugins-namespace" instead
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'containerd-plugin-namespace'?: string;
  /**
   * Containerd namespace to use for plugins
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default "plugins.moby"
   */
  'containerd-plugins-namespace'?: string;
  /**
   * Limit the CPU real-time period in microseconds for the parent cgroup for all containers (not supported with cgroups v2)
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 0
   */
  'cpu-rt-period'?: number;
  /**
   * Limit the CPU real-time runtime in microseconds for the parent cgroup for all containers (not supported with cgroups v2)
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 0
   */
  'cpu-rt-runtime'?: number;
  /**
   * Start containerd with cri
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  'cri-containerd'?: boolean;
  /**
   * Root directory of persistent Docker state
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'data-root'?: string;
  /**
   * Enable debug mode
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  debug?: boolean;
  /**
   * Default address pools for node specific local networks
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'default-address-pools'?: {
    base?: string;
    size?: number;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Default mode for containers cgroup namespace
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default "private"
   */
  'default-cgroupns-mode'?: 'private' | 'host';
  /**
   * Default mode for containers ipc
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default "private"
   */
  'default-ipc-mode'?: 'shareable' | 'private';
  /**
   * Default gateway IPv4 address for the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'default-gateway'?: string;
  /**
   * Default gateway IPv6 address for the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'default-gateway-v6'?: string;
  /**
   * Default driver options for new networks, by network driver
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'default-network-opts'?: {
    [k: string]:
      | {
          [k: string]: string | undefined;
        }
      | undefined;
  };
  /**
   * Default OCI runtime for containers
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default "runc"
   */
  'default-runtime'?: string;
  /**
   * Default shm size for containers
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'default-shm-size'?: string;
  /**
   * Set the default container stop timeout in seconds (0 to terminate immediately)
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'default-stop-timeout'?: number;
  /**
   * Default ulimits for containers, by ulimit name
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'default-ulimits'?: {
    [k: string]:
      | {
          /**
           * @default 0
           */
          Hard?: number;
          Name?: string;
          /**
           * @default 0
           */
          Soft?: number;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * DNS server to use
   * https://docs.docker.com/reference/cli/dockerd/
   */
  dns?: string[];
  /**
   * DNS options to use
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'dns-opts'?: string[];
  /**
   * DNS search domains to use
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'dns-search'?: string[];
  /**
   * Runtime execution options
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'exec-opts'?: string[];
  /**
   * Root directory for execution state files
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'exec-root'?: string;
  /**
   * Enable experimental features
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  experimental?: boolean;
  /**
   * UNDOCUMENTED. Which daemon extensions to load
   */
  extensions?: {
    /**
     * The configuration of each extension, by extension ID
     */
    configs?: {
      [k: string]:
        | {
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    /**
     * Directories to load extension binaries from
     */
    dirs?: string[];
    /**
     * The IDs of the extensions to disable
     */
    disable?: string[];
    /**
     * The IDs of the extensions to enable
     */
    enable?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Enable or disable features in the daemon
   * https://docs.docker.com/reference/cli/dockerd/
   */
  features?: {
    [k: string]: boolean | undefined;
  };
  /**
   * Firewall backend to use
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'firewall-backend'?: '' | 'iptables' | 'nftables';
  /**
   * IPv4 subnet for the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'fixed-cidr'?: string;
  /**
   * IPv6 subnet for the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'fixed-cidr-v6'?: string;
  /**
   * Group for the unix socket
   * https://docs.docker.com/reference/cli/dockerd/
   */
  group?: string;
  /**
   * DEPRECATED. Use "host-gateway-ips" instead
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'host-gateway-ip'?: string;
  /**
   * IP addresses that the special 'host-gateway' string in --add-host resolves to. Defaults to the IP addresses of the default bridge
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'host-gateway-ips'?: string[];
  /**
   * Daemon socket(s) to connect to
   * https://docs.docker.com/reference/cli/dockerd/
   */
  hosts?: string[];
  /**
   * Enable inter-container communication for the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default true
   */
  icc?: boolean;
  /**
   * Run an init in the container to forward signals and reap processes
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  init?: boolean;
  /**
   * Path to the docker-init binary
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'init-path'?: string;
  /**
   * Enable insecure registry communication
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'insecure-registries'?: string[];
  /**
   * Host IP for port publishing from the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   */
  ip?: string;
  /**
   * Enable IP forwarding in system configuration
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default true
   */
  'ip-forward'?: boolean;
  /**
   * Do not set the filter-FORWARD policy to DROP when enabling IP forwarding
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  'ip-forward-no-drop'?: boolean;
  /**
   * Enable IP masquerading for the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default true
   */
  'ip-masq'?: boolean;
  /**
   * Enable addition of iptables rules
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default true
   */
  iptables?: boolean;
  /**
   * Enable addition of ip6tables rules
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default true
   */
  ip6tables?: boolean;
  /**
   * Enable IPv6 networking for the default bridge network
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  ipv6?: boolean;
  /**
   * Set key=value labels to the daemon
   * https://docs.docker.com/reference/cli/dockerd/
   */
  labels?: string[];
  /**
   * Enable live restore of docker when containers are still running
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  'live-restore'?: boolean;
  /**
   * Default driver for container logs
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'log-driver'?: string;
  /**
   * Set the logging format
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default "text"
   */
  'log-format'?: '' | 'text' | 'json';
  /**
   * Set the logging level
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default "info"
   */
  'log-level'?: '' | 'trace' | 'debug' | 'info' | 'warn' | 'error' | 'fatal' | 'panic';
  /**
   * Default log driver options for containers
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'log-opts'?: {
    'cache-disabled'?: string;
    'cache-max-file'?: string;
    'cache-max-size'?: string;
    'cache-compress'?: string;
    env?: string;
    labels?: string;
    'max-file'?: string;
    'max-size'?: string;
    [k: string]: string | undefined;
  };
  /**
   * Set the max concurrent downloads
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 3
   */
  'max-concurrent-downloads'?: number;
  /**
   * Set the max concurrent uploads
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 5
   */
  'max-concurrent-uploads'?: number;
  /**
   * Set the max download attempts for each pull
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 5
   */
  'max-download-attempts'?: number;
  /**
   * Set default address and port to serve the metrics api on
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'metrics-addr'?: string;
  /**
   * The lowest API version the daemon accepts
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'min-api-version'?: string;
  /**
   * Set the MTU for the default "bridge" network
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 1500
   */
  mtu?: number;
  /**
   * Network Control plane MTU
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 1500
   */
  'network-control-plane-mtu'?: number;
  /**
   * UNDOCUMENTED. TCP port number of the network diagnostic server
   */
  'network-diagnostic-port'?: number;
  /**
   * Set no-new-privileges by default for new containers
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  'no-new-privileges'?: boolean;
  /**
   * Advertise user-defined resource
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'node-generic-resources'?: string[];
  /**
   * UNDOCUMENTED. Node Resource Interface configuration
   */
  'nri-opts'?: {
    /**
     * Whether NRI is enabled
     *
     * @default false
     */
    enable?: boolean;
    /**
     * The directory with the configuration of NRI plugins
     */
    'plugin-config-path'?: string;
    /**
     * The directory with NRI plugins
     */
    'plugin-path'?: string;
    /**
     * The path of the NRI socket
     */
    'socket-path'?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * DEPRECATED. Removed in Docker 25.0. Set the OOM score in the service manager instead
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'oom-score-adjust'?: number;
  /**
   * Path to use for daemon PID file
   * https://docs.docker.com/reference/cli/dockerd/
   */
  pidfile?: string;
  /**
   * The proxies the daemon uses for outgoing traffic
   * https://docs.docker.com/reference/cli/dockerd/
   */
  proxies?: {
    /**
     * HTTP proxy URL to use for outgoing traffic
     */
    'http-proxy'?: string;
    /**
     * HTTPS proxy URL to use for outgoing traffic
     */
    'https-proxy'?: string;
    /**
     * Comma-separated list of hosts or IP addresses for which the proxy is skipped
     */
    'no-proxy'?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Full timestamps without ANSI coloring
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  'raw-logs'?: boolean;
  /**
   * Preferred Docker Hub registry mirror
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'registry-mirrors'?: string[];
  /**
   * Enable rootless mode; typically used with RootlessKit
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  rootless?: boolean;
  /**
   * Additional OCI compatible runtimes, by runtime name
   * https://docs.docker.com/reference/cli/dockerd/
   */
  runtimes?: {
    [k: string]:
      | ((
          | {
              path: string;
              runtimeType?: never;
              [k: string]: unknown | undefined;
            }
          | {
              runtimeType: string;
              path?: never;
              [k: string]: unknown | undefined;
            }
        ) & {
          /**
           * Path to the runtime binary
           */
          path?: string;
          /**
           * Arguments to pass to the runtime binary
           */
          runtimeArgs?: string[];
          /**
           * The containerd shim to use, instead of a runtime path
           */
          runtimeType?: string;
          /**
           * Options for the containerd shim
           */
          options?: {
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        })
      | undefined;
  };
  /**
   * Path to seccomp profile. Set to "unconfined" to disable the default seccomp profile
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'seccomp-profile'?: string;
  /**
   * Enable selinux support
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  'selinux-enabled'?: boolean;
  /**
   * Set the default shutdown timeout
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default 15
   */
  'shutdown-timeout'?: number;
  /**
   * Storage driver to use
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'storage-driver'?: string;
  /**
   * Storage driver options
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'storage-opts'?: string[];
  /**
   * Set default address or interface for swarm advertised address
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'swarm-default-advertise-addr'?: string;
  /**
   * Use TLS; implied by "tlsverify"
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  tls?: boolean;
  /**
   * Trust certs signed only by this CA
   * https://docs.docker.com/reference/cli/dockerd/
   */
  tlscacert?: string;
  /**
   * Path to TLS certificate file
   * https://docs.docker.com/reference/cli/dockerd/
   */
  tlscert?: string;
  /**
   * Path to TLS key file
   * https://docs.docker.com/reference/cli/dockerd/
   */
  tlskey?: string;
  /**
   * Use TLS and verify the remote
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default false
   */
  tlsverify?: boolean;
  /**
   * Use userland proxy for loopback traffic
   * https://docs.docker.com/reference/cli/dockerd/
   *
   * @default true
   */
  'userland-proxy'?: boolean;
  /**
   * Path to the userland proxy binary
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'userland-proxy-path'?: string;
  /**
   * User/Group setting for user namespaces
   * https://docs.docker.com/reference/cli/dockerd/
   */
  'userns-remap'?: string;
  [k: string]: unknown | undefined;
}
