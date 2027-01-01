/* eslint-disable */

/**
 * This interface was referenced by `ModuleSettings`'s JSON-Schema definition
 * via the `patternProperty` "^(createoptions|createOptions)[0-9]*$".
 */
export type CreateOptions =
  | {
      [k: string]: unknown | undefined;
    }
  | string;
export type Policy = {
  operations?: string[];
  resources?: string[];
}[];

export interface JSONSchemaForAzureIoTEdgeDeploymentTemplateVersion40EdgeAgentSchemaV11EdgeHubSchemaV12 {
  modulesContent: TheConfigurationForAllTheModules;
  [k: string]: unknown | undefined;
}
export interface TheConfigurationForAllTheModules {
  $edgeAgent: ConfigurationForTheEdgeAgentModule;
  $edgeHub?: ConfigurationForTheEdgeHubModule;
  [k: string]: unknown | undefined;
}
export interface ConfigurationForTheEdgeAgentModule {
  'properties.desired': {
    schemaVersion: string;
    runtime: Runtime;
    systemModules: {
      edgeAgent: {
        type: 'docker';
        settings: ModuleSettings;
        env?: Env;
        imagePullPolicy?: 'never' | 'on-create';
        [k: string]: unknown | undefined;
      };
      edgeHub: TheEdgehubSchema;
      [k: string]: unknown | undefined;
    };
    modules: {
      /**
       * This interface was referenced by `ConfigurationForTheEdgeAgentModule`'s JSON-Schema definition
       * via the `patternProperty` "^[a-zA-Z0-9_-]+$".
       */
      [k: string]:
        | {
            version?: string;
            type: 'docker';
            status: 'running' | 'stopped';
            restartPolicy: 'never' | 'on-failure' | 'on-unhealthy' | 'always';
            env?: Env;
            settings: ModuleSettings;
            imagePullPolicy?: 'never' | 'on-create';
            startupOrder?: number;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface Runtime {
  type: 'docker';
  settings: {
    minDockerVersion?: string;
    loggingOptions?: string;
    registryCredentials?: {
      /**
       * This interface was referenced by `Runtime`'s JSON-Schema definition
       * via the `patternProperty` "^[^\.\$# ]+$".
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
}
export interface ModuleSettings {
  image: string;
  [k: string]: CreateOptions | string | undefined;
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
  type: 'docker';
  settings: ModuleSettings;
  env?: Env;
  status: 'running' | 'stopped';
  restartPolicy: 'never' | 'on-failure' | 'on-unhealthy' | 'always';
  imagePullPolicy?: 'never' | 'on-create';
  startupOrder?: number;
  [k: string]: unknown | undefined;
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
    mqttBroker?: {
      bridges?: {
        endpoint?: string;
        settings?: {
          direction?: string;
          topic?: string;
          inPrefix?: string;
          outPrefix?: string;
        }[];
      }[];
      authorizations?: {
        identities?: string[];
        allow?: Policy;
        deny?: Policy;
      }[];
    };
  };
}
