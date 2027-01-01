/* eslint-disable */

/**
 * Schema for ArangoDB Foxx service manifests
 */
export interface FoxxManifest {
  /**
   * An object defining the configuration options this service requires.
   */
  configuration?: {
    [k: string]:
      | {
          /**
           * A human-readable description of the option.
           */
          description?: string;
          /**
           * The type of value expected for this option.
           *
           * @default "string"
           */
          type: 'integer' | 'boolean' | 'number' | 'string' | 'json' | 'password' | 'int' | 'bool';
          /**
           * The default value for this option in plain JSON. Can be omitted to provide no default value.
           */
          default?: unknown;
          /**
           * Whether the service can not function without this option. Defaults to true unless a default value is provided.
           *
           * @default true
           */
          required?: boolean;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * If specified, the / (root) route of the service will automatically redirect to the given relative path, e.g. "index.html".
   */
  defaultDocument?: string;
  /**
   * The dependencies this service uses, i.e. which APIs its dependencies need to be compatible with.
   */
  dependencies?: {
    [k: string]:
      | string
      | {
          /**
           * Name of the API the service expects.
           *
           * @default "*"
           */
          name?: string;
          /**
           * The semantic version ranges of the API the service expects.
           *
           * @default "*"
           */
          version?: string;
          /**
           * A description of how the API is used or why it is needed.
           */
          description?: string;
          /**
           * Whether the service can not function without this dependency.
           *
           * @default true
           */
          required?: boolean;
          /**
           * Whether the dependency can be specified more than once.
           *
           * @default false
           */
          multiple?: boolean;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * The dependencies this provides, i.e. which APIs it claims to be compatible with.
   */
  provides?: {
    /**
     * The semantic version ranges of the API the service implements.
     */
    [k: string]: string | undefined;
  };
  /**
   * An object indicating the semantic version ranges of ArangoDB (or compatible environments) the service will be compatible with.
   */
  engines?: {
    /**
     * @default "^3.0.0"
     */
    arangodb?: string;
    [k: string]: string | undefined;
  };
  /**
   * An object defining file assets served by this service.
   */
  files?: {
    [k: string]:
      | string
      | {
          /**
           * Relative path of the file or folder within the service.
           */
          path: string;
          /**
           * If set to true the file will be served with gzip-encoding if supported by the client. This can be useful when serving text files like client-side JavaScript, CSS or HTML.
           *
           * @default false
           */
          gzip?: boolean;
          /**
           * The MIME content type of the file. Defaults to an intelligent guess based on the filename's extension.
           */
          type?: string;
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * The relative path to the Foxx JavaScript files in the service, e.g. "lib". Defaults to the folder containing this manifest.
   *
   * @default "."
   */
  lib?: string;
  /**
   * The relative path to the main entry point of this service (relative to lib), e.g. "index.js".
   *
   * @default "index.js"
   */
  main?: string;
  /**
   * An object defining named scripts provided by this service, which can either be used directly or as queued jobs by other services.
   */
  scripts?: {
    /**
     * Path of the script (relative to lib), e.g. "scripts/setup.js".
     */
    [k: string]: string | undefined;
  };
  /**
   * A path/pattern or list of paths/patterns of JavaScript tests provided for this service.
   *
   * @default "test/**\/*.js"
   */
  tests?: string | string[];
  /**
   * The full name of the author of the service (i.e. you). This will be shown in the web interface.
   */
  author?: string;
  /**
   * A list of names of people that have contributed to the development of the service in some way. This will be shown in the web interface.
   *
   * Items: Human-readable representation of the contributor, e.g. their name.
   */
  contributors?: string[];
  /**
   * A human-readable description of the service. This will be shown in the web interface.
   */
  description?: string;
  /**
   * A list of keywords that help categorize this service. This is used by the Foxx Store installers to organize services.
   *
   * Items: A keyword relevant to the service.
   */
  keywords?: string[];
  /**
   * A string identifying the license under which the service is published, ideally in the form of an SPDX license identifier. This will be shown in the web interface.
   */
  license?: string;
  /**
   * The name of the Foxx service. This will be shown in the web interface.
   */
  name?: string;
  /**
   * The filename of a thumbnail that will be used alongside the service in the web interface. This should be a JPEG or PNG image that looks good at sizes 50x50 and 160x160.
   */
  thumbnail?: string;
  /**
   * The version number of the Foxx service. The version number must follow the semantic versioning format. This will be shown in the web interface.
   */
  version?: string;
  [k: string]: unknown | undefined;
}
