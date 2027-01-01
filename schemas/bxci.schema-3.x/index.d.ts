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
 * Jenkins credentials ID
 */
export type Credentials = string;
export type Stage = (
  | (SingleStage & {
      fail_fast?: never;
      parallel?: never;
    })
  | (ParallelStage & {
      steps?: never;
    })
) & {
  when?: When;
  steps?: Steps;
  /**
   * @default false
   */
  fail_fast?: FailFast;
  parallel?: Parallel;
};
/**
 * List of steps to run
 */
export type Steps = unknown[];
/**
 * Forces parallel stages to all be aborted when one of them fails
 */
export type FailFast = boolean;
/**
 * Release channel name
 */
export type ReleaseChannel = string;
/**
 * Indicates on which branches the artifact will be published
 */
export type ReleaseChannelBranch = BranchPattern;
export type OutputPackagePublish = PackagePublishChannel[];
export type OutputDockerImage = (
  | {
      /**
       * Path to Dockerfile used to generate the docker image
       */
      dockerfile: Dockerfile;
    }
  | {
      /**
       * Path to the desired docker build context.
       */
      context: Context;
    }
) & {
  /**
   * Docker image name
   */
  name: string;
  /**
   * Path to Dockerfile used to generate the docker image
   */
  dockerfile?: Dockerfile;
  /**
   * Path to the desired docker build context.
   */
  context?: Context;
  args?: DockerBuildArgs;
  vulnerability_scan?: VulnerabilityScan;
};
/**
 * Dockerfile context. If not set defaults to dockerfile file path (parent folder)
 */
export type Context = string;
export type OutputDockerBuildArgs = {
  /**
   * ARG name
   */
  key?: string;
  /**
   * Environment variable whose value will be used to set the ARG
   */
  env?: string;
  /**
   * Value of the ARG
   */
  value?: string;
  [k: string]: unknown | undefined;
} & (
  | {
      /**
       * ARG name
       */
      key: string;
      /**
       * Value of the ARG
       */
      value: string;
      additionalProperties?: never;
      env?: never;
      [k: string]: unknown | undefined;
    }
  | {
      /**
       * ARG name
       */
      key: string;
      /**
       * Environment variable whose value will be used to set the ARG
       */
      env: string;
      additionalProperties?: never;
      value?: never;
      [k: string]: unknown | undefined;
    }
);
/**
 * List of build args (--build-arg) to pass in docker build
 */
export type DockerBuildArgs = OutputDockerBuildArgs[];
export type OutputDockerPublish = DockerReleaseChannel[];
export type OutputHelmUpdatesProperties =
  | {
      /**
       * Yaml property (full path) to be updated
       */
      key: string;
      /**
       * Environment variable whose value will be used to update the property
       */
      env: string;
      additionalProperties?: never;
      value?: never;
    }
  | {
      /**
       * Yaml property (full path) to be updated
       */
      key: string;
      /**
       * Value to update the given property
       */
      value: string;
      additionalProperties?: never;
      env?: never;
    };
export type OutputHelmPublish = HelmReleaseChannel[];

/**
 * CI configuration for Amdocs Bill Experience projects
 */
export interface BxciSchema3X {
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
       * Commit age threshold. Disables automated builds older than this parameter. When 0, this feature is disabled
       *
       * @default false
       */
      commit_time_threshold?: 0 | string;
      /**
       * Adds a Static Analysis stage for CheckMarx. See https://www.jenkins.io/doc/pipeline/steps/checkmarx/ for all the configuration options.
       */
      checkmarx?: CheckMarx;
      /**
       * Adds a Static Analysis stage for Sonar.
       */
      static_analysis?: Sonar;
    };
    /**
     * Cache configuration for projects built inside Docker containers
     */
    cache?: {
      repository?: BinaryRepository;
      /**
       * List of cache types
       */
      items?: CacheItem[];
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
  stages?: Stages;
  /**
   * Describes artifacts generated after all the stages have been run
   */
  output?: {
    /**
     * Configuration for publishing NPM or Maven packages
     */
    package?: OutputPackage;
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
export interface CheckMarx {
  /**
   * Sets whether the scan should be run
   *
   * @default false
   */
  enabled?: boolean;
  /**
   * Specifies in which branches this stage will be executed
   *
   * @default "^master$|^release/.*$"
   */
  branch_pattern?: BranchPattern;
  /**
   * Fully qualified team name for the project
   *
   * @default "55"
   */
  groupId?: string;
  /**
   * Scan preset for the project
   *
   * @default "36"
   */
  preset?: string;
  /**
   * Language encoding ID associated to the source code character encoding (5: Multi-Language Scan)
   *
   * @default "5"
   */
  sourceEncoding?: string;
  /**
   * Checkmarx Server URL or IP address
   *
   * @default "http://cxpbgmgmtserver/"
   */
  serverUrl?: string;
  /**
   * Jenkins credentials ID
   *
   * @default "BB-Checkmarx"
   */
  credentialsId?: string;
  /**
   * @default false
   */
  isProxy?: boolean;
  /**
   * Enables the use of the default server credentials or disables and provides server and credentials that override the defaults
   *
   * @default true
   */
  useOwnServerCredentials?: boolean;
  /**
   * Unique project name. Will be inferred from the repository name if not provided
   */
  projectName?: string;
  /**
   * Specifies which exclusions settings to use: global (Jenkins global settings) or job (current pipeline)
   *
   * @default "job"
   */
  exclusionsSetting?: 'job' | 'global';
  /**
   * Comma separated list of folders to be excluded from the CxSAST scan
   */
  excludeFolders?: string;
  /**
   * Defines the include/exclude wildcard patterns. Does not have effect when "exclusionsSetting" is set to "global"
   */
  filterPattern?: string;
  /**
   * Sets whether debug logs are visible in the job output
   *
   * @default true
   */
  hideDebugLogs?: boolean;
  /**
   * Sets whether the scan should be executed synchronously (default). The Synchronous mode allows viewing scan results in Jenkins
   *
   * @default true
   */
  waitForResultsEnabled?: boolean;
  /**
   * Sets whether the scan should fail if the number of vulnerabilities is above the configured thresholds. This option is only available if the waitForResultsEnabled parameter is enabled
   *
   * @default true
   */
  vulnerabilityThresholdEnabled?: boolean;
  /**
   * Sets the maximum number of High vulnerabilities allowed
   *
   * @default 0
   */
  highThreshold?: number;
  /**
   * Sets the maximum number of Medium vulnerabilities allowed
   *
   * @default 10
   */
  mediumThreshold?: number;
  /**
   * Sets the maximum number of Low vulnerabilities allowed
   *
   * @default null
   */
  lowThreshold?: number;
}
export interface Sonar {
  /**
   * @default true
   */
  enabled?: boolean;
  /**
   * Waits for analysis result and breaks the build when the project fails for some quality gates
   *
   * @default false
   */
  breaks_build?: boolean;
  /**
   * Indicates whether sonnar server supports branch analysis, to provide dedicated parameters.
   *
   * @default true
   */
  branch_analysis?: boolean;
  /**
   * Indicates on which branches static analysis will be performed.
   */
  branch_pattern?: string;
  /**
   * Prebuilt Docker image for running scan into it. If not specified, it will use the same image used for main build.
   */
  image?: string;
  /**
   * Seconds to wait for the result of the quality gate. Only applies when breaks_build is set to true
   *
   * @default 120
   */
  timeout?: Timeout;
  /**
   * Comma separated list of wildcard patterns defining files to be excluded from the SonarQube scan
   */
  exclusions?: string;
}
/**
 * Binary repository details
 */
export interface BinaryRepository {
  /**
   * Repository URL
   */
  address: string;
  /**
   * Jenkins credentials ID for connecting to this repository
   */
  credentials: Credentials;
}
export interface CacheItem {
  /**
   * Cache type
   *
   * @default "maven"
   */
  type: 'maven' | 'npm' | 'local';
  /**
   * Sets whether this cache type is enabled
   *
   * @default false
   */
  enabled: boolean;
  /**
   * Location of the cache in the Jenkins workspace
   *
   * @default ".ci-cache/<type>"
   */
  source?: string;
  /**
   * Location of the cache directory inside the Docker container
   *
   * @default "/container-path/directory"
   */
  target?: string;
}
/**
 * Defines the stages and steps required to build the project.
 */
export interface Stages {
  /**
   * Stage name in the Jenkins pipeline
   *
   * This interface was referenced by `Stages`'s JSON-Schema definition
   * via the `patternProperty` "^\w+( \w+)*$".
   */
  [k: string]: Stage | undefined;
}
/**
 * This interface was referenced by `Parallel`'s JSON-Schema definition
 * via the `patternProperty` "^\w+( \w+)*$".
 */
export interface SingleStage {
  steps: Steps;
  when?: When;
}
/**
 * Condition that should be met to run this step
 */
export interface When {
  branch?: BranchPattern;
  [k: string]: unknown | undefined;
}
export interface ParallelStage {
  when?: When;
  /**
   * @default false
   */
  fail_fast?: FailFast;
  /**
   * List of stages to be executed in parallel
   */
  parallel: {
    /**
     * Stage name in the Jenkins pipeline
     *
     * This interface was referenced by `ParallelStage`'s JSON-Schema definition
     * via the `patternProperty` "^\w+( \w+)*$".
     */
    [k: string]: SingleStage | undefined;
  };
}
export interface Parallel {
  [k: string]: SingleStage | undefined;
}
export interface OutputPackage {
  /**
   * Package publish configuration.
   */
  publish: OutputPackagePublish;
}
export interface PackagePublishChannel {
  channel: ReleaseChannel;
  branch: ReleaseChannelBranch;
  /**
   * NPM registry (env variable or registry URL)
   */
  registry?: string;
  /**
   * Jenkins credentials ID for publishing into the specified Docker registry
   */
  credentials?: Credentials;
  /**
   * Maven repository for deploying releases
   */
  maven_releases_repo?: string;
  /**
   * Maven repository for deploying snapshots
   */
  maven_snapshots_repo?: string;
  /**
   * Optional params for npm publish or mvn deploy command.
   */
  params?: string;
}
export interface OutputDocker {
  images: OutputDockerImage[];
  /**
   * Docker publishing information. If not present, no images will be published
   */
  publish?: OutputDockerPublish;
  multiArch?: {
    /**
     * Whether the multi-arch build should be enabled
     *
     * @default false
     */
    enabled?: boolean;
    /**
     * Items: List of architectures to build
     */
    architectures?: string[];
    [k: string]: unknown | undefined;
  };
}
/**
 * Configuration for running vulnerability scans on published Docker images
 */
export interface VulnerabilityScan {
  /**
   * Whether the vulnerability scan step should be run
   *
   * @default true
   */
  enabled?: boolean;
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
  charts?: OutputHelmChart[];
  /**
   * Helm chart publishing configuration. If not present, no charts will be published
   */
  publish: OutputHelmPublish;
}
export interface OutputHelmChart {
  /**
   * Path to the Helm chart directory
   */
  path: string;
  /**
   * List of files to update
   */
  updates?: OutputHelmUpdates[];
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
