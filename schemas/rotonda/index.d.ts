/* eslint-disable */

/**
 * An IP address and a port number, for example `127.0.0.1:8080` or `[::]:8080`.
 */
export type SocketAddr = string;
/**
 * A unit. The `type` key selects the kind of unit.
 */
export type Unit = (
  | {
      type: 'bgp-tcp-in';
      /**
       * Address:port to listen on for incoming BGP connections over TCP.
       */
      listen: string;
      /**
       * The local ASN.
       */
      my_asn: Asn;
      /**
       * The local BGP identifier, as four octets.
       */
      my_bgp_id: [number, number, number, number];
      /**
       * Per-peer configuration, keyed by the IP address or the prefix of the remote peer.
       */
      peers?: {
        [k: string]: PeerConfig | undefined;
      };
      filter_name?: FilterName;
    }
  | {
      type: 'bmp-tcp-in';
      /**
       * A colon-separated IP address and port number to listen on for incoming BMP over TCP connections from routers. On change, existing connections to routers are not affected, and new connections are only accepted at the changed address.
       */
      listen: SocketAddr;
      /**
       * The template for the identifier of a monitored router. The placeholders `{sys_name}`, `{router_ip}` and `{router_port}` are replaced with values from the BMP session.
       *
       * @default "{sys_name}"
       */
      router_id_template?: string;
      filter_name?: FilterName;
      /**
       * Tracing of incoming messages through the pipeline. `Off`: no tracing. `IfRequested`: trace only if the incoming BMP message includes a trace ID. `On`: trace all incoming messages, with automatically generated trace IDs.
       *
       * @default "Off"
       */
      tracing_mode?: 'Off' | 'IfRequested' | 'On';
    }
  | {
      type: 'rib';
      /**
       * The set of units to receive updates from.
       */
      sources: NonEmptyLinks;
      /**
       * Limits for queries on the RIB.
       */
      query_limits?: {
        /**
         * Limits for more-specific prefix queries.
         */
        more_specifics: {
          /**
           * The shortest IPv4 prefix, N (from /N), for which more-specific (longer prefix) matches can be queried.
           *
           * @default 8
           */
          shortest_prefix_ipv4?: number;
          /**
           * The shortest IPv6 prefix, N (from /N), for which more-specific (longer prefix) matches can be queried.
           *
           * @default 19
           */
          shortest_prefix_ipv6?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      filter_name?: FilterName;
    }
  | {
      type: 'mrt-file-in';
      /**
       * The MRT file or files to read.
       */
      filename: string | string[];
      /**
       * The directory that holds MRT update files.
       */
      update_path?: string;
    }
  | {
      type: 'rtr-tcp-in';
      /**
       * The remote address to connect to.
       */
      remote: string;
      /**
       * How long to wait in seconds before connecting again if the connection is closed.
       *
       * @default 60
       */
      retry?: number;
      /**
       * Start the RTR version negotiation with this version. This is also the maximum version. Use it in case of compatibility issues between Rotonda and the cache. Some types of RPKI objects (for example ASPA) are not available in earlier versions of the protocol.
       *
       * @default 2
       */
      initial_version?: number;
    }
) & {
  /**
   * The type of the unit.
   */
  type: 'bgp-tcp-in' | 'bmp-tcp-in' | 'rib' | 'mrt-file-in' | 'rtr-tcp-in';
  [k: string]: unknown | undefined;
};
/**
 * An autonomous system number.
 */
export type Asn = number;
/**
 * An address family (AFI/SAFI combination).
 */
export type AfiSafiType =
  | 'Ipv4Unicast'
  | 'Ipv4Multicast'
  | 'Ipv4MplsUnicast'
  | 'Ipv4MplsVpnUnicast'
  | 'Ipv4RouteTarget'
  | 'Ipv4FlowSpec'
  | 'Ipv6Unicast'
  | 'Ipv6Multicast'
  | 'Ipv6MplsUnicast'
  | 'Ipv6MplsVpnUnicast'
  | 'Ipv6FlowSpec'
  | 'L2VpnVpls'
  | 'L2VpnEvpn'
  /**
   * An unsupported address family, given as `[afi, safi]`.
   */
  | {
      /**
       * The AFI and SAFI code.
       */
      Unsupported: [number, number];
    };
/**
 * The name of the Roto filter to execute.
 */
export type FilterName = string;
/**
 * The names of the units to receive data from.
 */
export type NonEmptyLinks = [Link, ...Link[]];
/**
 * The name of a unit to receive data from.
 */
export type Link = string;
/**
 * A target. The `type` key selects the kind of target.
 */
export type Target = (
  | {
      type: 'file-out';
      /**
       * The unit to receive data from.
       */
      sources: Link;
      /**
       * The output format.
       */
      format: 'csv' | 'json' | 'json-min';
      /**
       * The file to write to.
       */
      filename: string;
    }
  | {
      type: 'mqtt-out';
      /**
       * The set of units to receive messages from.
       */
      sources: NonEmptyLinks;
      /**
       * The MQTT server `host[:port]` to publish to. The default port is 1883.
       */
      destination: string;
      /**
       * The MQTT Quality of Service level. 0: at most once. 1: at least once. 2: exactly once.
       *
       * @default 2
       */
      qos?: 0 | 1 | 2;
      /**
       * The MQTT client identifier. It must not be empty and must not start with whitespace.
       */
      client_id: string;
      /**
       * The MQTT topic template. The placeholder `{id}` is replaced with the topic of the message.
       *
       * @default "rotonda/{id}"
       */
      topic_template?: string;
      /**
       * How long to wait in seconds before connecting again if the connection is closed.
       *
       * @default 60
       */
      connect_retry_secs?: number;
      /**
       * How long to wait in seconds before an attempt to publish a message times out.
       *
       * @default 5
       */
      publish_max_secs?: number;
      /**
       * How many messages to buffer if publishing encounters delays.
       *
       * @default 1000
       */
      queue_size?: number;
      /**
       * The username to authenticate with the MQTT server.
       */
      username?: string;
      /**
       * The password to authenticate with the MQTT server.
       */
      password?: string;
    }
  | {
      type: 'null-out';
      /**
       * The unit or units to receive data from.
       */
      sources?: Link | Link[];
      /**
       * Alias of `sources`.
       */
      source?: Link | Link[];
    }
) & {
  /**
   * The type of the target.
   */
  type: 'file-out' | 'mqtt-out' | 'null-out';
  [k: string]: unknown | undefined;
};

/**
 * Configuration file for Rotonda, the composable, programmable BGP engine by NLnet Labs. The file is in TOML format.
 */
export interface RotondaConfiguration {
  /**
   * Location of the .roto script that holds all user-defined filters. A relative path is relative to the working directory of the Rotonda application binary.
   */
  roto_script?: string;
  /**
   * The minimum log level to actually log. The value is not case-sensitive.
   *
   * @default "info"
   */
  log_level?: 'off' | 'error' | 'warn' | 'info' | 'debug' | 'trace' | (string & {});
  /**
   * Where to log to.
   *
   * @default "default"
   */
  log_target?: 'default' | 'stderr' | 'file' | 'syslog';
  /**
   * The file to log to, if `log_target` is `file`. A relative path is relative to the location of the configuration file.
   */
  log_file?: string;
  /**
   * The syslog facility, if `log_target` is `syslog`. The value is not case-sensitive.
   *
   * @default "daemon"
   */
  log_facility?:
    | 'kern'
    | 'user'
    | 'mail'
    | 'daemon'
    | 'auth'
    | 'syslog'
    | 'lpr'
    | 'news'
    | 'uucp'
    | 'cron'
    | 'authpriv'
    | 'ftp'
    | 'ntp'
    | 'audit'
    | 'alert'
    | 'clock_daemon'
    | 'local0'
    | 'local1'
    | 'local2'
    | 'local3'
    | 'local4'
    | 'local5'
    | 'local6'
    | 'local7'
    | 'log_kern'
    | 'log_user'
    | 'log_mail'
    | 'log_daemon'
    | 'log_auth'
    | 'log_syslog'
    | 'log_lpr'
    | 'log_news'
    | 'log_uucp'
    | 'log_cron'
    | 'log_authpriv'
    | 'log_ftp'
    | 'log_ntp'
    | 'log_audit'
    | 'log_alert'
    | 'log_clock_daemon'
    | 'log_local0'
    | 'log_local1'
    | 'log_local2'
    | 'log_local3'
    | 'log_local4'
    | 'log_local5'
    | 'log_local6'
    | 'log_local7'
    | (string & {});
  /**
   * The addresses (IP address and port) on which the HTTP server listens.
   */
  http_listen?: SocketAddr[];
  /**
   * The set of configured units, keyed by unit name. Units receive, process and store data, and send it to downstream units and targets.
   */
  units: {
    [k: string]: Unit | undefined;
  };
  /**
   * The set of configured targets, keyed by target name. Targets send data out of Rotonda.
   */
  targets: {
    [k: string]: Target | undefined;
  };
}
/**
 * Configuration for a remote BGP peer.
 */
export interface PeerConfig {
  /**
   * The name of the peer.
   */
  name: string;
  /**
   * The ASN of the peer, or a list of accepted ASNs. An empty list accepts all ASNs.
   */
  remote_asn: Asn | Asn[];
  /**
   * The BGP hold time in seconds.
   */
  hold_time?: number;
  /**
   * The address families to negotiate with the peer.
   *
   * @default []
   */
  protocols?: AfiSafiType[];
  /**
   * The address families for which to negotiate ADD-PATH with the peer.
   *
   * @default []
   */
  addpath?: AfiSafiType[];
  [k: string]: unknown | undefined;
}
