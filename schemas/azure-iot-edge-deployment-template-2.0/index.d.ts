/* eslint-disable */

export type ModuleType = 'docker';
/**
 * This interface was referenced by `ModuleSettings`'s JSON-Schema definition
 * via the `patternProperty` "^(createoptions|createOptions)[0-9]*$".
 */
export type CreateOptions =
  | {
      [k: string]: unknown | undefined;
    }
  | string;
export type ImagePullPolicy = 'never' | 'on-create';
export type Status = 'running' | 'stopped';
export type RestartPolicy = 'never' | 'on-failure' | 'on-unhealthy' | 'always';
export type StartupOrder = number;

export interface JSONSchemaForAzureIoTEdgeDeploymentTemplateVersion20 {
  $schema?: string;
  '$schema-template'?: string;
  modulesContent: TheConfigurationForAllTheModules;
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
           * via the `patternProperty` "^[^.# ]+$".
           */
          [k: string]:
            | {
                username: string;
                password: string;
                address: string;
              }
            | undefined;
        };
      };
    };
    systemModules: {
      edgeAgent: {
        type: ModuleType;
        settings: ModuleSettings;
        env?: Env;
        imagePullPolicy?: ImagePullPolicy;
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
            imagePullPolicy?: ImagePullPolicy;
            startupOrder?: StartupOrder;
          }
        | undefined;
    };
  };
}
export interface ModuleSettings {
  image: string;
  [k: `createoptions${string}` | `createOptions${string}`]: CreateOptions | undefined;
}
export interface Env {
  /**
   * This interface was referenced by `Env`'s JSON-Schema definition
   * via the `patternProperty` "^[^\+#$\s\.]+$".
   */
  [k: string]:
    | {
        value: number | string | boolean;
      }
    | undefined;
}
export interface TheEdgehubSchema {
  type: ModuleType;
  settings: ModuleSettings;
  env?: Env;
  status: Status;
  restartPolicy: RestartPolicy;
  imagePullPolicy?: ImagePullPolicy;
  startupOrder?: StartupOrder;
}
export interface ConfigurationForTheEdgeHubModule {
  'properties.desired': {
    schemaVersion: string;
    routes: {
      /**
       * This interface was referenced by `ConfigurationForTheEdgeHubModule`'s JSON-Schema definition
       * via the `patternProperty` "^[^\.\$# ]+$".
       */
      [k: string]:
        | {
            route: string;
            priority?: number;
            timeToLiveSecs?: number;
          }
        | string
        | undefined;
    };
    storeAndForwardConfiguration?: {
      timeToLiveSecs: number;
    };
  };
}
