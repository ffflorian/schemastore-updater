/* eslint-disable */

export type ModuleType = 'docker';
export type CreateOptions = string;
export type Status = 'running' | 'stopped';
export type RestartPolicy = 'never' | 'on-failure' | 'on-unhealthy' | 'always';

export interface JSONSchemaForAzureIoTEdgeDeploymentVersion10 {
  modulesContent: TheConfigurationForAllTheModules;
  [k: string]: unknown | undefined;
}
export interface TheConfigurationForAllTheModules {
  $edgeAgent: ConfigurationForTheEdgeAgentModule;
  $edgeHub: ConfigurationForTheEdgeHubModule;
  /**
   * This interface was referenced by `TheConfigurationForAllTheModules`'s JSON-Schema definition
   * via the `patternProperty` "^[a-zA-Z0-9_-]+$".
   */
  [k: string]:
    | {
        'properties.desired': {
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      }
    | ConfigurationForTheEdgeAgentModule
    | ConfigurationForTheEdgeHubModule
    | undefined;
}
export interface ConfigurationForTheEdgeAgentModule {
  'properties.desired': {
    schemaVersion: string;
    runtime: {
      type: ModuleType;
      settings: {
        minDockerVersion?: string;
        loggingOptions?: string;
        registryCredentials?: {
          /**
           * This interface was referenced by `ConfigurationForTheEdgeAgentModule`'s JSON-Schema definition
           * via the `patternProperty` "^.+$".
           */
          [k: string]:
            | {
                username: string;
                password: string;
                address: string;
                [k: string]: unknown | undefined;
              }
            | undefined;
        };
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    };
    systemModules: {
      edgeAgent: {
        type: ModuleType;
        settings: ModuleSettings;
        env?: Env;
        [k: string]: unknown | undefined;
      };
      edgeHub: TheEdgehubSchema;
    };
    modules: {
      /**
       * This interface was referenced by `ConfigurationForTheEdgeAgentModule`'s JSON-Schema definition
       * via the `patternProperty` "^[a-zA-Z0-9_-]+$".
       */
      [k: string]:
        | {
            version?: string;
            type: ModuleType;
            status: Status;
            restartPolicy: RestartPolicy;
            env?: Env;
            settings: ModuleSettings;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface ModuleSettings {
  image: string;
  createOptions?: CreateOptions;
  [k: string]: unknown | undefined;
}
export interface Env {
  /**
   * This interface was referenced by `Env`'s JSON-Schema definition
   * via the `patternProperty` "^[^\+#$\s\.]+$".
   */
  [k: string]:
    | {
        value: number | string | boolean;
        [k: string]: unknown | undefined;
      }
    | undefined;
}
export interface TheEdgehubSchema {
  type: ModuleType;
  settings: ModuleSettings;
  env?: Env;
  status: Status;
  restartPolicy: RestartPolicy;
  [k: string]: unknown | undefined;
}
export interface ConfigurationForTheEdgeHubModule {
  'properties.desired': {
    schemaVersion: string;
    routes: {
      /**
       * This interface was referenced by `ConfigurationForTheEdgeHubModule`'s JSON-Schema definition
       * via the `patternProperty` "^.+$".
       */
      [k: string]: string | undefined;
    };
    storeAndForwardConfiguration?: {
      timeToLiveSecs: number;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
