/* eslint-disable */

export type Profile = ProfileContent & {
  /**
   * Identifies the debug target to run.
   */
  commandName:
    | 'Executable'
    | 'Project'
    | 'IIS'
    | 'IISExpress'
    | 'DebugRoslynComponent'
    | 'Docker'
    | 'DockerCompose'
    | 'MsixPackage'
    | 'SdkContainer'
    | 'WSL'
    | 'WSL2';
};

export interface JSONSchemaForTheVisualStudioLaunchSettingsJsonFile {
  /**
   * A list of debug profiles
   */
  profiles?: {
    [k: string]: Profile | undefined;
  };
  iisSettings?: IisSettingContent;
  [k: string]: unknown | undefined;
}
export interface ProfileContent {
  /**
   * Identifies the debug target to run.
   */
  commandName?:
    | 'Executable'
    | 'Project'
    | 'IIS'
    | 'IISExpress'
    | 'DebugRoslynComponent'
    | 'Docker'
    | 'DockerCompose'
    | 'MsixPackage'
    | 'SdkContainer'
    | 'WSL'
    | 'WSL2';
  /**
   * The arguments to pass to the target being run.
   *
   * @default ""
   */
  commandLineArgs?: string;
  /**
   * An absolute or relative path to the executable.
   *
   * @default ""
   */
  executablePath?: string;
  /**
   * Sets the working directory of the command.
   */
  workingDirectory?: string;
  /**
   * Set to true if the browser should be launched.
   *
   * @default false
   */
  launchBrowser?: boolean;
  /**
   * The relative URL to launch in the browser.
   */
  launchUrl?: string;
  /**
   * Set the environment variables as key/value pairs.
   */
  environmentVariables?: {
    [k: string]: string | undefined;
  };
  /**
   * A semi-colon delimited list of URL(s) to configure for the web server.
   */
  applicationUrl?: string;
  /**
   * Set to true to enable native code debugging.
   *
   * @default false
   */
  nativeDebugging?: boolean;
  /**
   * Set to true to disable configuration of the site when running the Asp.Net Core Project profile.
   *
   * @default false
   */
  externalUrlConfiguration?: boolean;
  /**
   * Set to true to run the 64 bit version of IIS Express, false to run the x86 version.
   *
   * @default true
   */
  use64Bit?: boolean;
  /**
   * Specifies the hosting model to use when running ASP.NET core projects in IIS and IIS Express.
   */
  ancmHostingModel?: 'InProcess' | 'OutOfProcess';
  /**
   * Set to true to enable debugging of SQL scripts and stored procedures.
   *
   * @default false
   */
  sqlDebugging?: boolean;
  /**
   * Set to true to enable the JavaScript debugger for Microsoft Edge (Chromium) based WebView2.
   *
   * @default false
   */
  jsWebView2Debugging?: boolean;
  /**
   * Set to true to leave the IIS application pool running when the project is closed.
   *
   * @default false
   */
  leaveRunningOnClose?: boolean;
  /**
   * Set to true to have the debugger attach to a process on a remote computer.
   *
   * @default false
   */
  remoteDebugEnabled?: boolean;
  /**
   * The name and port number of the remote machine in name:port format.
   */
  remoteDebugMachine?: string;
  /**
   * The authentication scheme to use when connecting to the remote computer.
   *
   * @default "None"
   */
  authenticationMode?: 'None' | 'Windows';
  /**
   * Set to true to enable applying code changes to the running application.
   *
   * @default true
   */
  hotReloadEnabled?: boolean;
  /**
   * Publish all exposed ports to random ports in Docker (-P).
   *
   * @default true
   */
  publishAllPorts?: boolean;
  /**
   * Set to true to bind the SSL port.
   *
   * @default true
   */
  useSSL?: boolean;
  /**
   * The SSL port to use for the web site.
   *
   * @default 0
   */
  sslPort?: number;
  /**
   * The HTTP port to use for the web site.
   *
   * @default 0
   */
  httpPort?: number;
  /**
   * Set to true to display a message when the project is building.
   *
   * @default true
   */
  dotnetRunMessages?: boolean;
  /**
   * The url to enable debugging on a Blazor WebAssembly application.
   *
   * @default "{wsProtocol}://{url.hostname}:{url.port}/_framework/debug/ws-proxy?browser={browserInspectUri}"
   */
  inspectUri?: string;
  /**
   * A relative or absolute path to the .NET project file on which Roslyn component should be executed. Relative to the current project's folder.
   *
   * @default ""
   */
  targetProject?: string;
  [k: string]: unknown | undefined;
}
/**
 * IIS and IIS Express settings
 */
export interface IisSettingContent {
  /**
   * Set to true to enable windows authentication for your site in IIS and IIS Express.
   *
   * @default false
   */
  windowsAuthentication?: boolean;
  /**
   * Set to true to enable anonymous authentication for your site in IIS and IIS Express.
   *
   * @default true
   */
  anonymousAuthentication?: boolean;
  /**
   * Site settings to use with IISExpress profiles.
   */
  iisExpress?: IisBindingContent;
  /**
   * Site settings to use with IIS profiles.
   */
  iis?: IisBindingContent;
  [k: string]: unknown | undefined;
}
export interface IisBindingContent {
  /**
   * The URL of the web site.
   *
   * @default ""
   */
  applicationUrl?: string;
  /**
   * The SSL port to use for the web site.
   *
   * @default 0
   */
  sslPort?: number;
  [k: string]: unknown | undefined;
}
