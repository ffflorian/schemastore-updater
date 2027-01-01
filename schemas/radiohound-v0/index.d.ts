/* eslint-disable */

/**
 * Data types supported by RadioHound.
 */
export type DataType = 'periodogram';
/**
 * Attributes set by requestor
 */
export type Requested = {
  [k: string]: unknown | undefined;
} | null;

/**
 * Describes a RadioHound capture.
 */
export interface _RadioHoundDataV0 {
  data: string;
  gain: number;
  /**
   * The latitude where the data was captured, in decimal degrees
   */
  latitude: number;
  /**
   * The longitude where the data was captured, in decimal degrees
   */
  longitude: number;
  /**
   * MAC address of the device, without separators
   */
  mac_address: string;
  /**
   * Metadata for this capture
   */
  metadata: _RHMetadataV0;
  /**
   * Sample rate of the capture, in Hz
   */
  sample_rate: number;
  /**
   * The short name of the device
   */
  short_name: string;
  /**
   * Timestamp of the capture start, as ISO 8601 with timezone information
   */
  timestamp: string;
  /**
   * Numpy-compatible dtype of `data` elements
   */
  type: string;
  /**
   * Version of the RadioHound data format
   *
   * @default "v0"
   */
  version?: string;
  /**
   * The altitude where the data was captured, in meters
   *
   * @default null
   */
  altitude?: number | null;
  /**
   * The center frequency of the capture, calculated as the mean of the start and end frequencies
   *
   * @default null
   */
  center_frequency?: number | null;
  custom_fields?: CustomFields;
  /**
   * The hardware board ID of the device capturing the data
   *
   * @default null
   */
  hardware_board_id?: string | null;
  /**
   * The hardware version of the device capturing the data
   *
   * @default null
   */
  hardware_version?: string | null;
  /**
   * The scan group, used to group RH files. UUID version 4 as a 36 char string (with dashes).
   *
   * @default null
   */
  scan_group?: string | null;
  /**
   * The software version of the device capturing the data
   *
   * @default null
   */
  software_version?: string | null;
  /**
   * [Deprecated | Use scan_group instead] Can be used to group scans together.
   * @deprecated
   * @default null
   */
  batch?: number | null;
  /**
   * [Deprecated] Suggested gain for the device
   * @deprecated
   * @default null
   */
  suggested_gain?: number | null;
  /**
   * [Deprecated] Uncertainty of the measurement
   * @deprecated
   * @default null
   */
  uncertainty?: number | null;
  /**
   * @default null
   */
  requested?: Requested;
}
/**
 * Metadata for a RadioHound capture.
 */
export interface _RHMetadataV0 {
  /**
   * The category of this capture
   */
  data_type: DataType;
  /**
   * The maximum frequency in the sample
   */
  fmax: number;
  /**
   * The minimum frequency in the sample
   */
  fmin: number;
  /**
   * Whether a GPS satellite lock is obtained, otherwise the last known coordinates
   */
  gps_lock: boolean;
  /**
   * Number of FFT bins, recommended to be a power of 2
   */
  nfft: number;
  /**
   * The time taken to scan this sample, in seconds
   */
  scan_time: number;
  /**
   * [Deprecated] The number of points in the periodogram
   * @deprecated
   * @default null
   */
  xcount?: number | null;
  /**
   * [Deprecated] The start frequency of the periodogram
   * @deprecated
   * @default null
   */
  xstart?: number | null;
  /**
   * [Deprecated] The stop frequency of the periodogram
   * @deprecated
   * @default null
   */
  xstop?: number | null;
  /**
   * Whether the data was archived
   *
   * @default null
   */
  archive_result?: boolean | null;
}
/**
 * Custom fields that are not part of the standard schema
 */
export interface CustomFields {
  [k: string]: unknown | undefined;
}
