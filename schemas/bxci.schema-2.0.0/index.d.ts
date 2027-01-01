/* eslint-disable */

/**
 * Dockerfile path
 */
export type Dockerfile = string;
/**
 * Regular expression for validating branch names
 */
export type BranchPattern = string;
/**
 * Timeout in seconds
 */
export type Timeout = number;
/**
 * Release channel name
 */
export type ReleaseChannel = string;
/**
 * Indicates on which branches the artifact will be published.
 */
export type ReleaseChannelBranch = BranchPattern;
/**
 * Jenkins credentials ID
 */
export type Credentials = string;
export type OutputDockerPublish = DockerReleaseChannel[];
export type OutputHelmUpdatesProperties = {
  /**
   * Yaml property (full path) to be updated
   */
  key: string;
  /**
   * Environment variable whose value will be used to update the property
   */
  env?: string;
  /**
   * Value to update the given property
   */
  value?: string;
} & (
  | ({
      value?: never;
    } & {
      /**
       * Environment variable whose value will be used to update the property
       */
      env: string;
    })
  | ({
      env?: never;
    } & {
      /**
       * Value to update the given property
       */
      value: string;
    })
);
export type OutputHelmPublish = HelmReleaseChannel[];

/**
 * CI configuration for Amdocs Bill Experience projects
 */
export interface BxciSchema200 {
  /**
   * Project properties
   */
  project: {
    /**
     * Project's name (used by Jenkins, Docker and Sonar)
     */
    name?: string;
    /**
     * Project type
     *
     * @default "mvn"
     */
    type?: 'npm' | 'maven' | 'mvn';
    /**
     * ID of a managed maven or npm Jenkins file
     */
    settings?: string;
  };
  config?: {
    jenkins_runtime?: {
      /**
       * Specifies how to build the Docker container (from an existing image or from a local Dockerfile)
       */
      docker: {
        /**
         * Prebuilt Docker image (has precedence over dockerfile)
         */
        image?: string;
        /**
         * Path to a local Dockerfile
         */
        dockerfile?: Dockerfile;
      };
    };
    /**
     * Describes on which branch names a build will be run
     */
    branch?: {
      branch_pattern?: BranchPattern;
      /**
       * Disables branch name validation
       *
       * @default false
       */
      disable_validation?: boolean;
    };
    build?: {
      /**
       * Whether Jenkins workspace should be cleaned after the build
       *
       * @default true
       */
      clean_workspace_after_run?: boolean;
      /**
       * Adds a Static Analysis stage for CheckMarx. See https://www.jenkins.io/doc/pipeline/steps/checkmarx/ for all the configuration options.
       */
      checkmarx?: Checkmarx;
      /**
       * Adds a Static Analysis stage for Sonar.
       */
      static_analysis?: Sonar;
    };
  };
  /**
   * Additional services required by the project or application.
   */
  services?: ('Postgres' | 'Postgis' | 'Redis' | 'Mssql' | 'Mysql' | 'Mongodb' | 'Elasticsearch')[];
  /**
   * Custom environment variables to be added to the pipeline
   */
  environment?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Jenkins environment variables that are passed to the Docker container
   */
  jenkinsEnvironment?: string[];
  /**
   * Defines the stages and steps required to build the project.
   */
  stages: {
    /**
     * Stage name in the Jenkins pipeline
     *
     * This interface was referenced by `BxciSchema200`'s JSON-Schema definition
     * via the `patternProperty` "^\w+( \w+)*$".
     */
    [k: string]: Stage | undefined;
  };
  /**
   * Describes artifacts generated after all the stages have been run
   */
  output?: {
    /**
     * Configuration for generating a Docker image
     */
    docker?: OutputDocker;
    /**
     * Configuration for generating a Helm chart
     */
    helm?: OutputHelm;
  };
  /**
   * List of artifacts to archive (wildcards allowed). Check out https://www.jenkins.io/doc/pipeline/steps/core/#archiveartifacts-archive-the-artifacts
   */
  archive?: unknown[];
  /**
   * Build timeout in seconds
   *
   * @default 600
   */
  timeout?: Timeout;
  [k: string]: unknown | undefined;
}
export interface Checkmarx {
  /**
   * @default false
   */
  enabled?: boolean;
  /**
   * @default "55"
   */
  groupId?: string;
  /**
   * @default "36"
   */
  preset?: string;
  /**
   * @default "BSS_BB_Hybrid"
   */
  projectName?: string;
  /**
   * @default "^master$|.*[cC]heck[mM]arx.*"
   */
  branch_pattern?: BranchPattern;
  /**
   * @default true
   */
  useOwnServerCredentials?: boolean;
  /**
   * @default "http://cxpbgmgmtserver/"
   */
  serverUrl?: string;
  /**
   * @default "BB-Checkmarx"
   */
  credentialsId?: string;
  /**
   * @default true
   */
  generatePdfReport?: boolean;
  /**
   * @default "5"
   */
  sourceEncoding?: string;
  /**
   * @default false
   */
  isProxy?: boolean;
  /**
   * @default true
   */
  waitForResultsEnabled?: boolean;
}
export interface Sonar {
  /**
   * @default true
   */
  enabled?: boolean;
  /**
   * Waits for analysis result and breaks the build when the project fails for some quality gates.
   *
   * @default false
   */
  breaks_build?: boolean;
  /**
   * Seconds to wait for the result of the quality gate. Only applies when breaks_build is set to true
   *
   * @default 120
   */
  timeout?: Timeout;
}
export interface Stage {
  /**
   * List of steps to run
   */
  steps: unknown[];
  /**
   * Condition that should be met to run this step
   */
  when?: {
    /**
     * Specifies in which branches this stage will be executed
     */
    branch?: BranchPattern;
    [k: string]: unknown | undefined;
  };
}
export interface OutputDocker {
  /**
   * Path to Dockerfile used to generate the docker image
   */
  dockerfile: Dockerfile;
  /**
   * Image name for the generated docker image. Cannot include tag. Tag will be automatically generated based on project version.
   */
  image_name: string;
  /**
   * Docker publishing information. If not present, no images will be published
   */
  publish?: OutputDockerPublish;
  [k: string]: unknown | undefined;
}
export interface DockerReleaseChannel {
  channel: ReleaseChannel;
  branch: ReleaseChannelBranch;
  /**
   * Docker registry. Must include protocol (http|https) and port
   */
  registry: string;
  /**
   * Jenkins credentials ID for publishing into the specified Docker registry
   */
  credentials: Credentials;
}
export interface OutputHelm {
  /**
   * Path to the folder with all required chart config files
   */
  path: string;
  /**
   * Updates that must be done before packing Helm chart. It's a list of objects that specifies which updates must be done on which files
   */
  updates: OutputHelmUpdates[];
  /**
   * Helm chart publishing configuration. If not present, no charts will be published
   */
  publish: OutputHelmPublish;
}
export interface OutputHelmUpdates {
  /**
   * Name (including path from Helm object path) of the file to be updated. Only supports yaml files
   */
  file: string;
  /**
   * A list of properties to update. It can be updated with a fixed value or environment variable
   */
  properties: OutputHelmUpdatesProperties[];
}
export interface HelmReleaseChannel {
  channel: ReleaseChannel;
  branch: ReleaseChannelBranch;
  /**
   * Helm chart repository. Must include protocol, host, port (if needed) and path
   */
  repository: string;
  /**
   * Jenkins credentials Id for this repository for uploading the chart
   */
  credentials: Credentials;
}
