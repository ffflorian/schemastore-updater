/* eslint-disable */

/**
 * An IP address and a port number, for example `127.0.0.1:8080` or `[::]:8080`.
 */
export type SocketAddr = string;
/**
 * A unit. The `type` key selects the kind of unit.
 */
export type Unit = {
  /**
   * The type of the unit.
   */
  type: 'bgp-tcp-in' | 'bmp-tcp-in' | 'rib' | 'mrt-file-in' | 'rtr-tcp-in';
  [k: string]: unknown | undefined;
};
/**
 * A target. The `type` key selects the kind of target.
 */
export type Target = {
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
   */
  log_level?: ('off' | 'error' | 'warn' | 'info' | 'debug' | 'trace') | string;
  /**
   * Where to log to.
   */
  log_target?: 'default' | 'stderr' | 'file' | 'syslog';
  /**
   * The file to log to, if `log_target` is `file`. A relative path is relative to the location of the configuration file.
   */
  log_file?: string;
  /**
   * The syslog facility, if `log_target` is `syslog`. The value is not case-sensitive.
   */
  log_facility?:
    | (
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
      )
    | string;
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
