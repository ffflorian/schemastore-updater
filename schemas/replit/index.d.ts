/* eslint-disable */

export type Command =
  | string
  | string[]
  /**
   * Command with environment variables
   */
  | {
      /**
       * Command and its arguments
       */
      args?: string[];
      /**
       * Environment variables
       */
      env?: {
        [k: string]: string | undefined;
      };
      [k: string]: unknown | undefined;
    };

/**
 * https://docs.replit.com/features/project-setup/configuration
 */
export interface ReplItConfigSchemaReplit {
  /**
   * Command that the Run button executes
   */
  run?: Command;
  /**
   * Command that runs before the run command, for example to compile TypeScript
   */
  build?: Command;
  /**
   * Command that runs before the run command, used for compiled languages such as C++
   */
  compile?: Command;
  /**
   * Command that runs when the Replit App boots
   */
  onBoot?: Command;
  /**
   * Main file, which runs if there is no run command and opens in the editor by default
   */
  entrypoint?: string;
  /**
   * Versions of languages and other major dependencies, for example "python-3.11"
   */
  modules?: string[];
  /**
   * Files and folders to hide in the file tree by default
   */
  hidden?: string[];
  /**
   * Language name used in REPL
   */
  language?:
    | 'clojure'
    | 'haskell'
    | 'kotlin'
    | 'qbasic'
    | 'forth'
    | 'lolcode'
    | 'brainf***'
    | 'emoticon'
    | 'bloop'
    | 'react_native'
    | 'unlambda'
    | 'javascript'
    | 'babel'
    | 'coffeescript'
    | 'scheme'
    | 'apl'
    | 'lua'
    | 'python'
    | 'ruby'
    | 'roy'
    | 'php'
    | 'python3'
    | 'nodejs'
    | 'enzyme'
    | 'go'
    | 'java'
    | 'cpp'
    | 'cpp11'
    | 'c'
    | 'csharp'
    | 'fsharp'
    | 'web_project'
    | 'html'
    | 'rust'
    | 'swift'
    | 'python_turtle'
    | 'basic'
    | 'jest'
    | 'django'
    | 'express'
    | 'sinatra'
    | 'rails'
    | 'rlang'
    | 'nextjs'
    | 'gatsbyjs'
    | 'reactjs'
    | 'reactts'
    | 'reactre'
    | 'flow'
    | 'bash'
    | 'quil'
    | 'polygott'
    | 'crystal'
    | 'julia'
    | 'perl6'
    | 'elixir'
    | 'nim'
    | 'dart'
    | 'gatsbyjsv2'
    | 'reason_nodejs'
    | 'tcl'
    | 'erlang'
    | 'typescript'
    | 'ocaml'
    | 'pygame'
    | 'love2d'
    | 'reason'
    | 'Tkinter'
    | 'tkinter'
    | 'java_swing'
    | 'php_server'
    | 'nodejs_prybar'
    | 'elisp'
    | 'php7'
    | 'sqlite'
    | 'java10'
    | 'php_cli'
    | 'nodejs_beta'
    | 'pyxel'
    | 'static'
    | 'go_beta'
    | 'nodejs_static'
    | 'python3_beta'
    | 'raku'
    | 'testj'
    | 'wasm'
    | 'java10_beta'
    | 'python_beta'
    | 'html_beta'
    | 'testj_beta'
    | 'scala'
    | 'riddlejs'
    | 'java_maven'
    | 'nix';
  /**
   * Enable/disable system-wide audio in REPL
   */
  audio?: boolean;
  /**
   * Universal Package Manager (UPM) configuration
   */
  packager?: {
    /**
     * Command to run on new package install
     */
    afterInstall?: string;
    /**
     * List of ignored path
     */
    ignoredPaths?: [string, ...string[]];
    /**
     * List of ignored packages
     */
    ignoredPackages?: [string, ...string[]];
    /**
     * Language name
     */
    language?:
      | (string & {})
      | 'python3'
      | 'nodejs'
      | 'python-python3-poetry'
      | 'python-python2-poetry'
      | 'nodejs-npm'
      | 'nodejs-yarn'
      | 'ruby-bundler'
      | 'elisp-cask'
      | 'dart-pub'
      | 'java-maven'
      | 'rlang'
      | 'dotnet'
      | 'rust';
    /**
     * Universal Package Manager (UPM) features
     */
    features?: {
      /**
       * Enable/disable package search panel
       */
      packageSearch?: boolean;
      /**
       * Enable/disable guessing required packages
       */
      guessImports?: boolean;
      /**
       * Whether hosting the app runs a package installation
       */
      enabledForHosting?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Language configuration
   */
  languages?: {
    /**
     * Language configuration
     *
     * This interface was referenced by `ReplItConfigSchemaReplit`'s JSON-Schema definition
     * via the `patternProperty` ".".
     */
    [k: string]:
      | {
          /**
           * Glob for language files
           */
          glob?: string;
          /**
           * Language Server Protocol (LSP) configuration
           */
          languageServer?: {
            /**
             * Command to run server
             */
            start?: Command;
            [k: string]: unknown | undefined;
          };
          /**
           * UNDOCUMENTED. Glob for the files of this language
           */
          pattern?: string;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * Nix settings for system dependencies
   */
  nix?: {
    /**
     * Nix channel, which decides the versions of system dependencies, for example "stable-24_05"
     */
    channel?: string;
    /**
     * Nix packages to install
     */
    packages?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Ports to expose
   * https://docs.replit.com/features/project-setup/ports
   */
  ports?: {
    /**
     * Port that the app listens on
     */
    localPort: number;
    /**
     * Public port. Without it the local port isn't exposed
     */
    externalPort?: number;
    /**
     * Whether a port that listens on localhost can be exposed
     */
    exposeLocalhost?: boolean;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Unit test settings
   */
  unitTest?: {
    /**
     * Language of the unit tests, for example "python3"
     */
    language?: string;
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for importing the project from GitHub
   */
  gitHubImport?: {
    /**
     * Files that must be there after the import
     */
    requiredFiles?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Settings for building and publishing the app
   * https://docs.replit.com/features/project-setup/configuration#deployment-configuration
   */
  deployment?: {
    /**
     * Command that starts the published app
     */
    run?: Command;
    /**
     * Command that runs before the app is published
     */
    build?: Command;
    /**
     * Command that runs after every build step has finished
     */
    postBuild?: Command;
    /**
     * Deployment type. The values cloudrun and gce are deprecated
     */
    deploymentTarget?: 'autoscale' | 'vm' | 'static' | 'scheduled' | 'cloudrun' | 'gce';
    /**
     * Whether a deployment succeeds without an open port
     */
    ignorePorts?: boolean;
    /**
     * Folder that a static deployment serves
     */
    publicDir?: string;
    /**
     * Files to leave out of the published app, in .dockerignore syntax
     */
    ignore?: string[];
    /**
     * Symlinks to publish as links instead of copies
     */
    preservedSymlinks?: string[];
    /**
     * HTTP headers that a static deployment adds to matching paths
     * https://docs.replit.com/features/deployment-customization/static-deployments-advanced
     */
    responseHeaders?: {
      /**
       * URL path pattern
       */
      path: string;
      /**
       * Header name
       */
      name: string;
      /**
       * Header value
       */
      value: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * URL rewrites of a static deployment
     * https://docs.replit.com/features/deployment-customization/static-deployments-advanced
     */
    rewrites?: {
      /**
       * URL path pattern
       */
      from: string;
      /**
       * Path of the file to serve
       */
      to: string;
      [k: string]: unknown | undefined;
    }[];
    /**
     * Settings for the production database
     */
    database?: {
      /**
       * Whether publishing changes the schema of the production database
       *
       * @default true
       */
      replitManagedMigrations?: boolean;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
