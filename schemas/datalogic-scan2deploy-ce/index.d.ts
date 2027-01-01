/* eslint-disable */

/**
 * Specifies final action performed by the application at the end of the staging process
 */
export type ActionSchema = 'stay' | 'close' | 'warm-boot' | 'cold-boot' | 'clean-boot';
/**
 * USB communication function to use
 */
export type USBFunctionSchema = 'active-sync-usb' | 'active-sync-com' | 'usblan' | 'mass-storage';
/**
 * Section used to configure device Wi-Fi network
 */
export type NetworkSectionSchema = (
  | {
      mode: 'open' | 'wpa-tkip' | 'wpa2-aes';
    }
  | {
      mode?: 'wep-40' | 'wep-104' | 'wpa-psk' | 'wpa2-psk';
      /**
       * Mode-Key Schema
       *
       * Wireless network key for 'wep-40', 'wep-104', 'wpa-psk', and 'wpa2-psk' networks
       */
      'mode-key': string;
    }
) & {
  /**
   * Profile Schema
   *
   * "Friendly" name to associate with the network connection
   *
   * @default "datalogic"
   */
  profile?: string;
  /**
   * Essid Schema
   *
   * Wireless network ESSID
   *
   * @default "tsunami"
   */
  essid?: string;
  /**
   * @default "open"
   */
  mode?: ModeSchema;
  /**
   * Mode-Key Schema
   *
   * Wireless network key for 'wep-40', 'wep-104', 'wpa-psk', and 'wpa2-psk' networks
   *
   * @default ""
   */
  'mode-key'?: string;
  /**
   * Index Schema
   *
   * Wireless network key index for 'wep-40' and 'wep-104' networks
   *
   * @default 1
   */
  index?: number;
  /**
   * @default "none"
   */
  'eap-method'?: EapMethodSchema;
  /**
   * Eap-Username Schema
   *
   * Username for the EAP method
   *
   * @default ""
   */
  'eap-username'?: string;
  /**
   * Eap-Password Schema
   *
   * Password for EAP method
   *
   * @default ""
   */
  'eap-password'?: string;
  /**
   * @default "password"
   */
  'credentials-type'?: CredentialsTypeSchema;
  /**
   * @default "user"
   */
  'credentials-source'?: CredentialsSourceSchema;
  /**
   * Validate-Server Schema
   *
   * Indicates if the server certificate should be validated
   *
   * @default false
   */
  'validate-server'?: boolean;
  /**
   * Connect-To-Server Schema
   *
   * Indicates if only the servers listed in the 'connect-to-server-names' list should be connected to
   *
   * @default false
   */
  'connect-to-server'?: boolean;
  /**
   * Connect-To-Server-Names Schema
   *
   * Semi-colon separated list of servers that are valid to connect to during server certificate validation
   *
   * @default ""
   */
  'connect-to-server-names'?: string;
  /**
   * Server-Cert-Name Schema
   *
   * "Friendly" name of the server digital certificate that should be validated
   *
   * @default ""
   */
  'server-cert-name'?: string;
  /**
   * Outer-Identity Schema
   *
   * The outer-identity of the EAP method
   *
   * @default ""
   */
  'outer-identity'?: string;
  /**
   * Fast-Reconnect Schema
   *
   * Indicate if fast reconnect should be enabled
   *
   * @default false
   */
  'fast-reconnect'?: boolean;
  /**
   * @default "eap-tls"
   */
  'inner-method'?: InnerMethodSchema;
  /**
   * Auto-Pac Schema
   *
   * Indicates if automatic PAC provisioning is used for an EAP-FAST network
   *
   * @default false
   */
  'auto-pac'?: boolean;
  /**
   * Pac-File-Path Schema
   *
   * Full path to the PAC file for manual PAC provisioning
   *
   * @default ""
   */
  'pac-file-path'?: string;
  /**
   * Pac-Aid-Info Schema
   *
   * PAC authority identity (AID) information used to select PAC from a list of PACs on the device
   *
   * @default ""
   */
  'pac-aid-info'?: string;
  [k: string]: unknown | undefined;
};
/**
 * Wireless connection mode
 */
export type ModeSchema = 'open' | 'wep-40' | 'wep-104' | 'wpa-psk' | 'wpa2-psk' | 'wpa-tkip' | 'wpa2-aes';
/**
 * Configures the EAP authentication method
 */
export type EapMethodSchema = 'none' | 'peap' | 'tls' | 'ttls' | 'fast' | 'leap';
/**
 * Indicates the EAP credentials type
 */
export type CredentialsTypeSchema = 'password' | 'token' | 'certificate' | 'unknown';
/**
 * Indicates the EAP credentials source
 */
export type CredentialsSourceSchema = 'user' | 'logon' | 'profile' | 'auto' | 'unknown';
/**
 * Inner EAP authentication method to use
 */
export type InnerMethodSchema = 'eap-tls' | 'eap-MsChapV2' | 'eap-gtc';
/**
 * Deployment download scheme to use
 */
export type SchemeSchema = 'http' | 'https';
/**
 * Each object in 'cmds' is a shell command to execute in the final phase of staging
 */
export type CmdsSchema = ItemsSchema[];

/**
 * Schema to validate Windows CE JSON files given as input to DL-Config to generate Scan2Deploy barcodes
 */
export interface CEScan2DeploySchema {
  layout?: LayoutSchema;
  global?: GlobalSectionSchema;
  settings?: SettingsSectionSchema;
  network?: NetworkSectionSchema;
  deployment?: DeploymentSectionSchema;
  shell?: ShellSectionSchema;
  [k: string]: unknown | undefined;
}
export interface LayoutSchema {
  /**
   * Description Schema
   *
   * @default "none"
   */
  description?: string;
  [k: string]: unknown | undefined;
}
/**
 * Section used to configure application scoped settings
 */
export interface GlobalSectionSchema {
  /**
   * Target-Path Schema
   *
   * Base destination folder where archive/folder will be inflated
   *
   * @default "\\FlashDisk"
   */
  'target-path'?: string;
  /**
   * @default "cold-boot"
   */
  action?: ActionSchema;
  /**
   * Ping-Timeout Schema
   *
   * The timeout value used when attempting to reach the host server
   *
   * @default 1000
   */
  'ping-timeout'?: number;
  [k: string]: unknown | undefined;
}
/**
 * Section used to configure inner device settings
 */
export interface SettingsSectionSchema {
  /**
   * @default "active-sync-usb"
   */
  'usb-function'?: USBFunctionSchema;
  [k: string]: unknown | undefined;
}
/**
 * Section used to download a ZIP archive from a server and inflate it to the 'target-path' folder
 */
export interface DeploymentSectionSchema {
  /**
   * @default "http"
   */
  scheme?: SchemeSchema;
  /**
   * Host Schema
   *
   * Host name or internet protocol address of the server from which the resource is to be fetched
   *
   * @default ""
   */
  host: string;
  /**
   * Port Schema
   *
   * TCP/IP port to be used to contact the server
   *
   * @default 80
   */
  port?: number;
  /**
   * Path Schema
   *
   * Path to server resource to download, complete with query string if needed
   *
   * @default ""
   */
  path?: string;
  [k: string]: unknown | undefined;
}
/**
 * Section for executable shell commands to be performed in the final staging phase
 */
export interface ShellSectionSchema {
  cmds: CmdsSchema;
  [k: string]: unknown | undefined;
}
export interface ItemsSchema {
  /**
   * App-Name Schema
   *
   * Full path to the application to be executed
   *
   * @default ""
   */
  'app-name': string;
  /**
   * Args Schema
   *
   * Command line arguments
   *
   * @default ""
   */
  args?: string;
  [k: string]: unknown | undefined;
}
