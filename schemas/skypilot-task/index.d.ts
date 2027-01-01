/* eslint-disable */

export interface SkypilotTask {
  name?: string;
  workdir?: string;
  event_callback?: string;
  num_nodes?: number;
  resources?: {
    [k: string]: unknown | undefined;
  };
  file_mounts?: {
    '/datasets-storage'?: {
      /**
       * Name of storage, optional when source is bucket URI
       */
      name?: string;
      /**
       * Source path, can be local or s3/gcs URL. Optional, do not specify to create an empty bucket.
       */
      source?: string;
      /**
       * Could be either 's3' or 'gcs'; default: None. Optional.
       */
      store?: 's3' | 'gcs';
      /**
       * Defaults to True; can be set to false. Optional.
       *
       * @default true
       */
      persistent?: boolean;
      /**
       * Either MOUNT or COPY. Optional.
       */
      mode?: 'MOUNT' | 'COPY';
    };
    [k: string]: unknown | undefined;
  };
  service?: {
    [k: string]: unknown | undefined;
  };
  setup?: string;
  run?: string;
  envs?: {
    /**
     * This interface was referenced by `SkypilotTask`'s JSON-Schema definition
     * via the `patternProperty` "^[a-zA-Z_][a-zA-Z0-9_]*$".
     */
    [k: string]: string | undefined;
  };
  inputs?: {
    [k: string]: number | undefined;
  };
  outputs?: {
    [k: string]: number | undefined;
  };
  /**
   * Secrets for setup and run. Like envs, but redacted in the dashboard. A null value must be set at launch time, for example with --secret.
   */
  secrets?:
    | {
        [k: string]: string | null | undefined;
      }
    | string[];
  /**
   * Lifecycle settings for managed jobs. Only read by sky jobs launch.
   */
  job?: {
    /**
     * How long to wait for the job to be scheduled, for example 90s, 30m or 2h, or a number of seconds.
     */
    wait_for_scheduling_timeout?: string | number;
  };
  /**
   * Scaling settings for a job pool.
   */
  pool?: {
    /**
     * Fixed number of workers in the pool.
     */
    workers?: number;
    /**
     * Minimum number of workers when autoscaling.
     */
    min_workers?: number;
    /**
     * Maximum number of workers when autoscaling.
     */
    max_workers?: number;
    /**
     * Queue length per worker that triggers scaling.
     */
    queue_length_threshold?: number;
    /**
     * Seconds to wait before adding workers.
     */
    upscale_delay_seconds?: number;
    /**
     * Seconds to wait before removing workers.
     */
    downscale_delay_seconds?: number;
    [k: string]: unknown | undefined;
  };
  /**
   * Advanced configuration options to apply to the task, using the same keys as the SkyPilot config file.
   */
  config?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Volumes to mount, keyed by mount path. A value is a volume name, or an object for an ephemeral volume.
   */
  volumes?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Inject API server credentials into the task environment so that it can run nested SkyPilot operations.
   *
   * @default true
   */
  api_server_access?: boolean;
}
