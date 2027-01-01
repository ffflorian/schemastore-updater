/* eslint-disable */

/**
 * Configures the padlock state
 */
export type StateSchema = 'locked' | 'unlocked';
/**
 * A string specifying the absolute/relative path of a file, or a JSON array of strings describing the file content line-by-line. The script file will be interpreted last in staging process.
 */
export type ScriptSchema = string | ScriptSchemaItemsSchema[];
export type ScriptSchemaItemsSchema = string;
/**
 * Specifies the final action performed by the application at the end of the staging process.
 */
export type ActionSchema = 'none' | 'close' | 'enterprise-reset' | 'factory-reset' | 'reset';
/**
 * USB communication profile in use
 */
export type UsbProfileSchema = 'NONE' | 'BOTH' | 'DATA' | 'CHARGE';
/**
 * USB communication function in use
 */
export type UsbFunctionSchema = 'MTP' | 'PTP' | 'CHARGING';
/**
 * Section used to configure the device Wi-Fi network
 */
export type NetworkSchema = (
  | {
      mode: 'open' | 'wpa-eap' | 'wpa2-eap';
    }
  | {
      mode?: 'wep-40' | 'wep-104' | 'wpa-psk' | 'wpa2-psk';
      /**
       * Mode-Key Schema
       *
       * Wireless network key, if needed
       */
      'mode-key': string;
    }
) & {
  /**
   * Essid Schema
   *
   * Wireless network ESSID
   *
   * @default "tsunami"
   */
  essid?: string;
  /**
   * Hidden Schema
   *
   * Indicates if the wireless network is using a hidden ESSID
   *
   * @default false
   */
  hidden?: boolean;
  /**
   * @default "open"
   */
  mode?: ModeSchema;
  /**
   * Mode-Key Schema
   *
   * Wireless network key, if needed
   *
   * @default ""
   */
  'mode-key'?: string;
  /**
   * Mode-Key-Encrypted Schema
   *
   * Indicates if 'mode-key' is written in plain-text or encrypted with a custom encryption algorithm
   *
   * @default false
   */
  'mode-key-encrypted'?: boolean;
  /**
   * @default "none"
   */
  'eap-method'?: EapMethodSchema;
  /**
   * @default "none"
   */
  'eap-phase2'?: EapPhase2Schema;
  /**
   * Eap-Identity Schema
   *
   * Indicates the EAP identity
   *
   * @default ""
   */
  'eap-identity'?: string;
  /**
   * Eap-Anonymous-Identity Schema
   *
   * Indicates the EAP anonymous identity, used as the unencrypted identity with certain EAP types
   *
   * @default ""
   */
  'eap-anonymous-identity'?: string;
  /**
   * Eap-Password Schema
   *
   * EAP password, if needed
   *
   * @default ""
   */
  'eap-password'?: string;
  /**
   * Eap-Password-Encrypted Schema
   *
   * Indicates if the 'eap-password' is encrypted with a custom encryption algorithm
   *
   * @default false
   */
  'eap-password-encrypted'?: boolean;
  /**
   * Eap-Certificate Schema
   *
   * Base64 representation of the EAP certificate to use
   *
   * @default ""
   */
  'eap-certificate'?: string;
  /**
   * Proxy-Host Schema
   *
   * Server name or IP address of the proxy to be used for HTTP/HTTPS communications
   *
   * @default ""
   */
  'proxy-host'?: string;
  /**
   * Proxy-Port Schema
   *
   * Server IP port of the proxy for HTTP/HTTPS communications
   *
   * @default 0
   */
  'proxy-port'?: number;
  /**
   * Purge Schema
   *
   * Indicates if any currently configured wireless network needs to be removed. Can be useful to avoid profile roaming.
   *
   * @default true
   */
  purge?: boolean;
  /**
   * Reconfigure Schema
   *
   * If true, will reconfigure any existing and matching network. If false, will leave existing network untouched. Setting used when 'purge' is set to false.
   *
   * @default true
   */
  reconfigure?: boolean;
  /**
   * Sleep-Policy Schema
   *
   * Wireless sleep policy for Android's Settings.Global parameter (0-WIFI_SLEEP_POLICY_DEFAULT, 1-WIFI_SLEEP_POLICY_NEVER_WHILE_PLUGGED, 2-WIFI_SLEEP_POLICY_NEVER)
   *
   * @default 2
   */
  'sleep-policy'?: number;
  /**
   * @default "auto"
   */
  'frequency-band'?: FrequencyBandSchema;
  /**
   * Save-To-File Schema
   *
   * Absolute path to the file where the current network configuration will be saved, empty string indicates network configuration won't be serialized to a file
   *
   * @default ""
   */
  'save-to-file'?: string;
  /**
   * Ephemeral Schema
   *
   * If true, wireless connection profile will be used during staging process, then deleted after staging. If false, wireless connection profile will still be present after staging process.
   *
   * @default true
   */
  ephemeral?: boolean;
  /**
   * Wait-For-Connection Schema
   *
   * Indicates whether a valid Wi-Fi connection has to be waited once the network configuration is complete. Can be useful when device needs to be configured but a valid Wi-Fi connection is not ready yet.
   *
   * @default true
   */
  'wait-for-connection'?: boolean;
  [k: string]: unknown | undefined;
};
/**
 * Wireless connection mode
 */
export type ModeSchema = 'open' | 'wep-40' | 'wep-104' | 'wpa-psk' | 'wpa2-psk' | 'wpa-eap' | 'wpa2-eap';
/**
 * Configures the EAP authentication method
 */
export type EapMethodSchema = 'none' | 'peap' | 'tls' | 'ttls' | 'pwd' | 'sim' | 'aka' | 'aka-prime';
/**
 * Configures the EAP phase 2 authentication method
 */
export type EapPhase2Schema = 'none' | 'pap' | 'mschap' | 'mschapv2' | 'gtc';
/**
 * Controls the frequency bands supported by the device
 */
export type FrequencyBandSchema = 'auto' | '5ghz' | '2ghz';
/**
 * Deployment download scheme to use
 */
export type SchemeSchema = 'http' | 'https';
/**
 * Section used to transfer binary data to newly created file on device
 */
export type BlobsSchema = BlobsSchemaItemsSchema[];

/**
 * Schema to validate Android JSON files given as input to DL-Config to generate Scan2Deploy barcodes
 */
export interface AndroidScan2DeploySchema {
  layout?: LayoutSchema;
  padlock?: PadlockSchema;
  global?: GlobalSchema;
  settings?: SettingsSchema;
  network?: NetworkSchema;
  deployment?: DeploymentSchema;
  blobs?: BlobsSchema;
  [k: string]: unknown | undefined;
}
export interface LayoutSchema {
  /**
   * Description Schema
   *
   * @default "none"
   */
  description?: string;
  /**
   * Enroll Schema
   *
   * @default false
   */
  enroll?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Section used to configure the staging locking feature
 */
export interface PadlockSchema {
  /**
   * Valid-Until Schema
   *
   * Specifies the expiration date of the barcode sequence. Device date must be synchronized/configured for expiration date to work properly.
   *
   * @default "20991231235959"
   */
  'valid-until'?: string;
  /**
   * Key Schema
   *
   * Padlock key to be used. If value doesn't match the device, the barcode is rejected. Empty string means no key.
   *
   * @default ""
   */
  key?: string;
  /**
   * @default "undefined"
   */
  state?: StateSchema;
  /**
   * Hide-From-Launcher Schema
   *
   * Indicates if Scan2Deploy should be disabled after staging is complete. Once disabled, factory reset required to re-enable.
   *
   * @default false
   */
  'hide-from-launcher'?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Section used to configure application scoped settings
 */
export interface GlobalSchema {
  /**
   * Target-Path Schema
   *
   * Base destination folder where any archive/fill will be inflated/written. Default is device internal SD-card root
   */
  'target-path'?: string;
  /**
   * Install-Path Schema
   *
   * Folder where the application expects auto-installed/auto-updated APKs to be found. Default is value specified in 'target path'.
   */
  'install-path'?: string;
  /**
   * Update-Path Schema
   *
   * Folder where the application expects auto-updated OTA packages to be found. Default is value specified in 'target path'.
   */
  'update-path'?: string;
  /**
   * Purge-Target-Path Schema
   *
   * Indicates if target specified in 'target-path' needs to be purged (deleted) prior to inflation of the deployment archive
   *
   * @default true
   */
  'purge-target-path'?: boolean;
  /**
   * Auto-Scan Schema
   *
   * Enables/Disables the auto-update of APKs and OTA packages
   *
   * @default false
   */
  'auto-scan'?: boolean;
  /**
   * Download-Preinstalled Schema
   *
   * Used to force the downgrade of pre-installed application (even System app), if required
   *
   * @default false
   */
  'download-preinstalled'?: boolean;
  /**
   * @default ""
   */
  script?: ScriptSchema;
  /**
   * @default "none"
   */
  action?: ActionSchema;
  /**
   * Backup-To-Enterprise Schema
   *
   * Activates the enterprise backup persistence for the staging data, resulting in both the staging script and archive being copied to the enterprise partition
   *
   * @default false
   */
  'backup-to-enterprise'?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Section used to control inner device settings that typically need to be changed from the Android defaults
 */
export interface SettingsSchema {
  /**
   * Date-Time Schema
   *
   * String representation in RFC-1123 format of the date to be set
   *
   * @default "null"
   */
  'date-time'?: string;
  /**
   * Auto-Time Schema
   *
   * Controls the 'Date & Time' automatic date-time adjustment setting
   *
   * @default true
   */
  'auto-time'?: boolean;
  /**
   * Auto-Time-Zone Schema
   *
   * Controls the 'Date & Time' automatic time-zone adjustment setting
   *
   * @default true
   */
  'auto-time-zone'?: boolean;
  /**
   * Auto-Time-Server Schema
   *
   * Address of the NTP server to be used for date-time synchronization
   *
   * @default "null"
   */
  'auto-time-server'?: string;
  /**
   * Debug-Bridge Schema
   *
   * Controls the state of 'Android Debug Bridge'
   *
   * @default true
   */
  'debug-bridge'?: boolean;
  /**
   * Lock-Screen Schema
   *
   * Controls the state of Android's lock-screen, requiring the user to swipe the display to unlock the device
   *
   * @default true
   */
  'lock-screen'?: boolean;
  /**
   * Status-Bar Schema
   *
   * Controls the display of the top status-bar. Note: hiding the status-bar will make notification disappear.
   *
   * @default true
   */
  'status-bar'?: boolean;
  /**
   * Navigation-Bar Schema
   *
   * Controls the display of the bottom navigation-bar
   *
   * @default true
   */
  'navigation-bar'?: boolean;
  /**
   * Charge-Threshold Schema
   *
   * Indicates the charge threshold a battery exhausted device needs to reach to automatically boot when recharging
   *
   * @default 5
   */
  'charge-threshold'?: number;
  /**
   * @default "BOTH"
   */
  'usb-profile'?: UsbProfileSchema;
  /**
   * @default "CHARGING"
   */
  'usb-function'?: UsbFunctionSchema;
  [k: string]: unknown | undefined;
}
/**
 * Section can be used to download a ZIP archive from a server and inflate it to the 'target-path' folder
 */
export interface DeploymentSchema {
  /**
   * @default "http"
   */
  scheme?: SchemeSchema;
  /**
   * Host Schema
   *
   * Host-name or internet-protocol address of the server from which the resource is to be fetched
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
   * Path to the server resource to download, complete with query string if needed
   *
   * @default ""
   */
  path?: string;
  /**
   * Fetch-Timeout Schema
   *
   * The timeout value used when fetching resource from host
   *
   * @default 60000
   */
  'fetch-timeout'?: number;
  /**
   * Check-Timeout Schema
   *
   * The timeout value used when attempting to reach the host server
   *
   * @default 1000
   */
  'check-timeout'?: number;
  /**
   * Working-Archive Schema
   *
   * String representation of the archive path-file name, once downloaded
   *
   * @default "/mnt/sdcard/scan2deploy.archive"
   */
  'working-archive'?: string;
  /**
   * Skip-Inflation Schema
   *
   * Instructs the application not to inflate the deployment archive once downloaded, can be useful to speed the OTA update process up
   *
   * @default false
   */
  'skip-inflation'?: boolean;
  [k: string]: unknown | undefined;
}
export interface BlobsSchemaItemsSchema {
  /**
   * File Schema
   *
   * Path to the file to be created. Can be either absolute or relative to the global/target-path parameter value. During file de-serialization, any required (parent) path is automatically created.
   */
  file: string;
  /**
   * Content Schema
   *
   * Base64 representation of the actual file content
   */
  content: string;
  [k: string]: unknown | undefined;
}
