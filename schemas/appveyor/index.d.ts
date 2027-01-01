/* eslint-disable */

export type JSONSchemaForAppVeyorCIConfigurationFiles = Job;
/**
 * Build worker image (VM template) -DEV_VERSION
 */
export type Image = ImageName[] | ImageName;
export type ImageName =
  | 'macOS'
  | 'macOS-Mojave'
  | 'macos-bigsur'
  | 'macos-monterey'
  | 'Previous macOS'
  | 'Previous macOS-Mojave'
  | 'Ubuntu'
  | 'Ubuntu1604'
  | 'Ubuntu1804'
  | 'Ubuntu2004'
  | 'Ubuntu2204'
  | 'Ubuntu2404'
  | 'Previous Ubuntu'
  | 'Previous Ubuntu1604'
  | 'Previous Ubuntu1804'
  | 'Previous Ubuntu2004'
  | 'Visual Studio 2013'
  | 'Visual Studio 2015'
  | 'Visual Studio 2017'
  | 'Visual Studio 2019'
  | 'Visual Studio 2022'
  | 'Visual Studio 2026'
  | 'Visual Studio 2017 Preview'
  | 'Visual Studio 2019 Preview'
  | 'Previous Visual Studio 2013'
  | 'Previous Visual Studio 2015'
  | 'Previous Visual Studio 2017'
  | 'Previous Visual Studio 2019'
  | 'Previous Visual Studio 2022'
  | 'zhaw18'
  | 'WMF 5';
export type Command =
  | string
  | {
      /**
       * Run a PowerShell command
       */
      ps?: string;
      cmd?: never;
      pwsh?: never;
      sh?: never;
    }
  | {
      /**
       * Run a PowerShell Core command
       */
      pwsh?: string;
      cmd?: never;
      ps?: never;
      sh?: never;
    }
  /**
   * Run a batch command
   */
  | {
      cmd?: string;
      ps?: never;
      pwsh?: never;
      sh?: never;
    }
  /**
   * Run a Bash command
   */
  | {
      sh?: string;
      cmd?: never;
      ps?: never;
      pwsh?: never;
    };
export type PossiblySecretString = string | number | SecretString;
export type Platform = 'x86' | 'x64' | 'ARM' | 'ARM64' | 'Win32' | 'Any CPU';
export type Configuration = string;

export interface Job {
  /**
   * Version format
   */
  version?: string;
  branches?: BranchOptions;
  /**
   * Do not build on tags (GitHub and BitBucket)
   */
  skip_tags?: boolean;
  /**
   * Start builds on tags only (GitHub and BitBucket)
   */
  skip_non_tags?: boolean;
  /**
   * Skipping commits with particular message or from specific user
   */
  skip_commits?: CommitFilter;
  /**
   * Including commits with particular message or from specific user
   */
  only_commits?: CommitFilter;
  /**
   * Do not build feature branch with open Pull Requests
   */
  skip_branch_with_pr?: boolean;
  /**
   * Maximum number of concurrent jobs for the project
   */
  max_jobs?: number;
  notifications?: Notification[];
  image?: Image;
  /**
   * Scripts that are called at very beginning, before repo cloning
   */
  init?: Command[];
  /**
   * Clone directory
   */
  clone_folder?: string;
  /**
   * Fetch repository as zip archive
   *
   * @default false
   */
  shallow_clone?: boolean;
  /**
   * Set git clone depth
   */
  clone_depth?: number;
  hosts?: HostOptions;
  /**
   * Environment variables
   */
  environment?: EnvironmentOptions | EnvironmentVariableHash;
  matrix?: MatrixOptions;
  /**
   * Build cache to preserve files/folders between builds
   */
  cache?: string[];
  /**
   * Enable service required for build/tests
   */
  services?: (
    | 'docker'
    | 'iis'
    | 'mongodb'
    | 'msmq'
    | 'mssql'
    | 'mssql2008r2sp2'
    | 'mssql2008r2sp2rs'
    | 'mssql2012sp1'
    | 'mssql2012sp1rs'
    | 'mssql2014'
    | 'mssql2014rs'
    | 'mssql2016'
    | 'mssql2017'
    | 'mysql'
    | 'postgresql'
    | 'postgresql93'
    | 'postgresql94'
    | 'postgresql95'
    | 'postgresql96'
    | 'postgresql10'
    | 'postgresql11'
    | 'postgresql12'
    | 'postgresql13'
  )[];
  /**
   * Scripts that run after cloning repository
   */
  install?: Command[];
  assembly_info?: AssemblyInfoAssemblyOptions;
  nuget?: NuGetOptions;
  /**
   * Build platform, i.e. x86, x64, Any CPU. This setting is optional
   */
  platform?: Platform | Platform[];
  /**
   * Build Configuration, i.e. Debug, Release, etc.
   */
  configuration?: Configuration | Configuration[];
  build?:
    /**
     * To disable automatic builds
     */
    ('off' | false) | BuildOptions;
  /**
   * Scripts to run before build
   */
  before_build?: Command[];
  /**
   * Scripts to run *after* solution is built and *before* automatic packaging occurs (web apps, NuGet packages, Azure Cloud Services)
   */
  before_package?: Command[];
  /**
   * Scripts to run after build
   */
  after_build?: Command[];
  /**
   * To run your custom scripts instead of automatic MSBuild
   */
  build_script?: Command[];
  /**
   * Scripts to run before tests
   */
  before_test?: Command[];
  test?:
    /**
     * To disable automatic tests
     */
    ('off' | false) | TestOptions;
  /**
   * To run your custom scripts instead of automatic tests
   */
  test_script?: Command[];
  /**
   * Scripts to run after tests
   */
  after_test?: Command[];
  artifacts?: ArtifactOptions[];
  /**
   * Scripts to run before deployment
   */
  before_deploy?: Command[];
  deploy?:
    /**
     * To disable deployment
     */
    ('off' | false) | DeploymentOptions | DeploymentOptions[];
  /**
   * To run your custom scripts instead of provider deployments
   */
  deploy_script?: Command[];
  /**
   * Scripts to run after deployment
   */
  after_deploy?: Command[];
  /**
   * On successful build
   */
  on_success?: Command[];
  /**
   * On build failure
   */
  on_failure?: Command[];
  /**
   * After build failure or success
   */
  on_finish?: Command[];
  [k: string]: unknown | undefined;
}
/**
 * Branches to build
 */
export interface BranchOptions {
  /**
   * Whitelist
   */
  only?: string[];
  /**
   * Blacklist
   */
  except?: string[];
}
export interface CommitFilter {
  /**
   * Regex for matching commit message
   */
  message?: string;
  /**
   * Commit author's username, name, email or regexp matching one of these.
   */
  author?: string;
  /**
   * Only specific files (glob patterns)
   */
  files?: string[];
}
export interface Notification {
  [k: string]: unknown | undefined;
}
/**
 * Setting up etc\hosts file
 */
export interface HostOptions {
  [k: string]: string | undefined;
}
export interface EnvironmentOptions {
  /**
   * variables defined here are no different than those defined at top level of 'environment' node
   */
  global?: EnvironmentVariableHash;
  /**
   * an array of environment variables, each member of which is one dimension in the build matrix calculation
   */
  matrix?: EnvironmentVariableHash[];
  [k: string]: unknown | undefined;
}
export interface EnvironmentVariableHash {
  [k: string]: PossiblySecretString | undefined;
}
export interface SecretString {
  /**
   * This should have been encrypted by the same user account to which the project belongs
   */
  secure?: string;
}
export interface MatrixOptions {
  /**
   * Set this flag to immediately finish build once one of the jobs fails
   */
  fast_finish?: boolean;
  /**
   * This is how to allow failing jobs in the matrix
   */
  allow_failures?: JobScalars[];
  /**
   * Exclude configuration from the matrix. Works similarly to 'allow_failures' but build not even being started for excluded combination.
   */
  exclude?: Job[];
}
export interface JobScalars {
  image?: Image;
  /**
   * Build platform, i.e. x86, x64, Any CPU. This setting is optional
   */
  platform?: Platform | Platform[];
  /**
   * Build Configuration, i.e. Debug, Release, etc.
   */
  configuration?: Configuration | Configuration[];
  /**
   * Value of the environment variable with this name
   */
  [k: string]: string | number | Image | Platform | Platform[] | Configuration[] | undefined;
}
/**
 * Enable patching of AssemblyInfo.* files
 */
export interface AssemblyInfoAssemblyOptions {
  patch?: boolean;
  file?: string;
  assembly_version?: string;
  assembly_file_version?: string;
  assembly_informational_version?: string;
}
/**
 * Automatically register private account and/or project AppVeyor NuGet feeds
 */
export interface NuGetOptions {
  account_feed?: boolean;
  project_feed?: boolean;
  /**
   * Disable publishing of .nupkg artifacts to account/project feeds for pull request builds
   */
  disable_publish_on_pr?: boolean;
  [k: string]: unknown | undefined;
}
export interface BuildOptions {
  /**
   * Enable MSBuild parallel builds
   */
  parallel?: boolean;
  /**
   * Path to Visual Studio solution or project
   */
  project?: string;
  /**
   * Package Web Application Projects (WAP) for Web Deploy
   */
  publish_wap?: boolean;
  /**
   * Package Web Application Projects (WAP) for XCopy deployment
   */
  publish_wap_xcopy?: boolean;
  /**
   * Package Web Applications for AWS Elastic Beanstalk deployment
   */
  publish_wap_beanstalk?: boolean;
  /**
   * Package Web Applications for Octopus deployment
   */
  publish_wap_octopus?: boolean;
  /**
   * Package Azure WebJobs for Zip Push deployment
   */
  publish_azure_webjob?: boolean;
  /**
   * Package Azure Cloud Service projects and push to artifacts
   */
  publish_azure?: boolean;
  /**
   * Package ASP.NET Core projects
   */
  publish_aspnet_core?: boolean;
  /**
   * Package .NET Core console projects
   */
  publish_core_console?: boolean;
  /**
   * Package projects with .nuspec files and push to artifacts
   */
  publish_nuget?: boolean;
  /**
   * Generate and publish NuGet symbol packages
   */
  publish_nuget_symbols?: boolean;
  /**
   * Add -IncludeReferencedProjects option while packaging NuGet artifacts
   */
  include_nuget_references?: boolean;
  /**
   * MSBuild verbosity level
   */
  verbosity?: 'quiet' | 'minimal' | 'normal' | 'detailed';
}
/**
 * To run tests again only selected assemblies and/or categories
 */
export interface TestOptions {
  assemblies?: AssembliesAssemblyOptions;
  categories?: CategoryOptions | (string | string[])[];
}
export interface AssembliesAssemblyOptions {
  only?: string[];
  except?: string[];
}
export interface CategoryOptions {
  only?: string[];
  except?: string[];
}
export interface ArtifactOptions {
  path: string;
  name?: string;
  type?:
    | 'Auto'
    | 'WebDeployPackage'
    | 'NuGetPackage'
    | 'AzureCloudService'
    | 'AzureCloudServiceConfig'
    | 'SsdtPackage'
    | 'Zip'
    | 'zip'
    | 'File';
}
export interface DeploymentOptions {
  [k: string]: unknown | undefined;
}
