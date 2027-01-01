/* eslint-disable */

/**
 * https://www.jfrog.com/confluence/display/JFROG/Pipelines+Developer+Guide
 */
export type JFrogPipelines = (
  | {
      pipelines: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      resources: unknown;
      [k: string]: unknown | undefined;
    }
  | {
      include: unknown;
      [k: string]: unknown | undefined;
    }
) & {
  resources?: Resource[];
  pipelines?: Pipeline[];
  template?: boolean;
  valuesFilePath?: string;
  include?: {
    template?: string;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};
/**
 * https://www.jfrog.com/confluence/display/JFROG/Pipelines+Resources
 */
export type Resource = (
  | {
      type: 'Aql';
      configuration: {
        sourceArtifactory: string;
        query: string;
        addedProperties?: {
          [k: string]: string | number | undefined;
        };
        mappings?: [
          {
            name?: string;
            input?: string;
            output?: string;
          },
          ...{
            name?: string;
            input?: string;
            output?: string;
          }[]
        ];
      };
      name: string;
    }
  | {
      type: 'BuildInfo';
      configuration: {
        sourceArtifactory: string;
        buildNumber?: string | number;
        buildName?: string;
        externalCI?: string;
        pin?: (
          | {
              versionId: unknown;
            }
          | {
              buildName: unknown;
              buildNumber: unknown;
            }
        ) & {
          versionId?: number;
          buildName?: string;
          buildNumber?: string | number;
          targetRepo?: string;
        };
      };
      name: string;
    }
  | {
      type: 'CronTrigger';
      configuration: {
        interval: string;
        branches?: {
          include?: string;
          exclude?: string;
          [k: string]: unknown | undefined;
        };
      };
      name: string;
    }
  | {
      type: 'DistributionRule';
      configuration: {
        sourceDistribution: string;
        serviceName: string;
        cityName: string;
        siteName: string;
        countryCodes: [string, ...string[]];
      };
      name: string;
    }
  | {
      type: 'FileSpec';
      configuration: {
        sourceArtifactory: string;
        pattern?: string;
        aql?: string;
        target?: string;
        props?: string;
        recursive?: string | boolean;
        flat?: string | boolean;
        excludePatterns?: string[];
        exclusions?: string[];
        archiveEntries?: string;
        buildNumber?: string | number;
        buildName?: string;
        sortBy?: string[];
        sortOrder?: string;
        limit?: string | number;
        offset?: string | number;
      };
      name: string;
    }
  | {
      type: 'GitRepo';
      configuration: {
        gitProvider: string;
        path: string;
        cloneProtocol?: 'ssh' | 'https';
        files?: {
          include?: string;
          exclude?: string;
        };
        branches?: {
          include?: string;
          exclude?: string;
        };
        pullRequestSourceBranches?: {
          include?: string;
          exclude?: string;
        };
        pullRequestTargetBranches?: {
          include?: string;
          exclude?: string;
        };
        tags?: {
          include?: string;
          exclude?: string;
        };
        buildOn?: {
          commit?: boolean;
          pullRequestCreate?: boolean;
          pullRequestClose?: boolean;
          releaseCreate?: boolean;
          tagCreate?: boolean;
          branchCreate?: boolean;
        };
        cancelPendingRunsOn?: {
          newCommit?: boolean;
          pullRequestUpdate?: boolean;
        };
        shallowDepth?: number;
        pin?: {
          versionId?: number;
          sha?: string;
        };
      };
      name: string;
    }
  | {
      type: 'HelmChart';
      configuration: {
        sourceArtifactory: string;
        repository: string;
        version: string;
        chart: string;
        pin?: {
          versionId?: number;
          version?: string;
        };
      };
      name: string;
    }
  | {
      type: 'Image';
      configuration: {
        registry: string;
        sourceRepository?: string;
        imageName: string;
        imageTag: string;
        autoPull?: string | boolean;
        region?: string;
        pin?: {
          versionId?: number;
          imageTag?: string;
        };
      };
      name: string;
    }
  | {
      type: 'IncomingWebhook';
      configuration: {
        webhookName: string;
      };
      name: string;
    }
  | {
      type: 'OutgoingWebhook';
      configuration: {
        webhookName: string;
        method?: 'GET' | 'PUT' | 'POST' | 'DELETE' | 'PATCH';
        parameters?: string;
        path?: string;
        headers?: {
          [k: string]: unknown | undefined;
        };
      };
      name: string;
    }
  | {
      type: 'PropertyBag';
      configuration: {
        pin?: {
          versionId?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      name: string;
    }
  | {
      type: 'ReleaseBundle';
      configuration: {
        sourceDistribution: string;
        name: string;
        version: string;
        isSigned?: string | boolean;
        pin?: (
          | {
              versionId: unknown;
            }
          | {
              name: unknown;
              version: unknown;
            }
        ) & {
          versionId?: number;
          name?: string;
          version?: string;
        };
      };
      name: string;
    }
  | {
      type: 'RemoteFile';
      configuration: (
        | {
            fileLocation: unknown;
          }
        | {
            fileName: unknown;
          }
      ) & {
        source: string;
        fileLocation?: string;
        fileName?: string;
        fileDateTime?: string;
      };
      name: string;
    }
  | {
      type: 'VmCluster';
      configuration: {
        sshKey: string;
        targets: string[];
      };
      name: string;
    }
  | {
      type?: never;
      configuration: unknown;
      name: string;
    }
) & {
  name?: string;
  type?:
    | 'Aql'
    | 'BuildInfo'
    | 'CronTrigger'
    | 'DistributionRule'
    | 'FileSpec'
    | 'GitRepo'
    | 'HelmChart'
    | 'Image'
    | 'IncomingWebhook'
    | 'OutgoingWebhook'
    | 'PropertyBag'
    | 'ReleaseBundle'
    | 'RemoteFile'
    | 'VmCluster';
};
export type Execution = (string | Task)[];
/**
 * https://www.jfrog.com/confluence/display/JFROG/Pipelines+Steps
 */
export type Step = (
  | {
      type: 'Bash';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution: {
        onStart?: StepExecutionStates;
        onExecute?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'CreateReleaseBundle';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        failOnValidate?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        releaseBundleName: string;
        releaseBundleVersion: string;
        dryRun?: string | boolean;
        sign?: string | boolean;
        storeAtSourceArtifactory?: string;
        description?: string;
        releaseNotes?: {
          content: string;
          syntax?: 'markdown' | 'asciidoc' | 'plain_text';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'DistributeReleaseBundle';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        dryRun?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'DockerBuild';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        dockerFileLocation?: string;
        dockerFileName?: string;
        dockerImageName: string;
        dockerImageTag: string;
        dockerOptions?: string;
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'DockerPush';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        targetRepository?: string;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'GoBuild';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        sourceLocation?: string;
        goCommand?: string;
        noRegistry?: string | boolean;
        publishDeps?: string | boolean;
        repository?: string;
        resolverRepo?: string;
        outputLocation?: string;
        outputFile?: string;
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'GoPublishBinary';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        targetRepository: string;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'GoPublishModule';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        sourceLocation?: string;
        version: string;
        self?: string | boolean;
        deps?: string;
        targetRepository: string;
        resolverRepo?: string;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'GradleBuild';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        sourceLocation?: string;
        gradleCommand: string;
        configFileLocation?: string;
        configFileName?: string;
        resolverRepo?: string;
        deployerRepo?: string;
        usesPlugin?: string | boolean;
        useWrapper?: string | boolean;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'HelmBlueGreenCleanup';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        deployStep: string;
        flags?: string;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'HelmBlueGreenDeploy';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        helmVersion?: (string | number) & ('2' | '3' | 2 | 3);
        namespace: string;
        blueReleaseName: string;
        blueValueFilePaths?: unknown[];
        blueFlags?: string;
        greenReleaseName: string;
        greenValueFilePaths?: unknown[];
        greenFlags?: string;
        roleServices: [
          {
            blueReferenceName: string;
            greenReferenceName: string;
            idleName: string;
            idleCustomProperties?: string;
            liveName: string;
            liveCustomProperties?: string;
          },
          ...{
            blueReferenceName: string;
            greenReferenceName: string;
            idleName: string;
            idleCustomProperties?: string;
            liveName: string;
            liveCustomProperties?: string;
          }[]
        ];
        chartPath?: string;
        chartName?: string;
        chartVersion?: string;
        dryRun?: string | boolean;
        lint?: string | boolean;
        lintFlags?: string;
        test?: string | boolean;
        testFlags?: string;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'HelmBlueGreenRoleSwitch';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        deployStep: string;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'HelmDeploy';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        helmVersion?: (string | number) & ('2' | '3' | 2 | 3);
        chartPath?: string;
        chartName?: string;
        chartVersion?: string;
        releaseName: string;
        valueFilePaths?: unknown[];
        namespace?: string;
        flags?: string;
        dryRun?: string | boolean;
        lint?: string | boolean;
        lintFlags?: string;
        test?: string | boolean;
        testFlags?: string;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'HelmPublish';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        chartPath: string;
        forceXrayScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
        flags?: string;
        helmVersion?: (string | number) & ('2' | '3' | 2 | 3);
        valueFilePaths?: unknown[];
        lint?: string | boolean;
        lintFlags?: string;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'Jenkins';
      configuration: {
        timeoutSeconds?: number;
        priority?: number;
        chronological?: boolean;
        jenkinsJobName: string;
        jenkinsBranchName?: string;
        buildParameters?: {
          [k: string]: string | number | undefined;
        };
        inputSteps?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
      };
      name: string;
    }
  | {
      type: 'Matrix';
      stepMode?: 'Bash' | 'Powershell';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        multiNode?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      stepletMultipliers?: {
        environmentVariables?: [
          {
            [k: string]: unknown | undefined;
          },
          ...{
            [k: string]: unknown | undefined;
          }[]
        ];
        runtimes?: [
          (
            | {
                type: 'image';
                image?: {} | null;
              }
            | {
                type: 'host';
              }
          ) & {
            type: 'image' | 'host';
          },
          ...((
            | {
                type: 'image';
                image?: {} | null;
              }
            | {
                type: 'host';
              }
          ) & {
            type: 'image' | 'host';
          })[]
        ];
        exclude?: {
          environmentVariables?: {
            [k: string]: unknown | undefined;
          };
          runtime?: (
            | {
                type: 'image';
                image?: {} | null;
              }
            | {
                type: 'host';
              }
          ) & {
            type: 'image' | 'host';
          };
        }[];
        fastFail?: boolean;
        allowFailures?: {
          environmentVariables?: {
            [k: string]: unknown | undefined;
          };
          runtime?: (
            | {
                type: 'image';
                image?: {} | null;
              }
            | {
                type: 'host';
              }
          ) & {
            type: 'image' | 'host';
          };
        }[];
      };
      execution: {
        onStart?: StepExecutionStates;
        onExecute?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'MvnBuild';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        sourceLocation?: string;
        mvnCommand?: string;
        configFileLocation?: string;
        configFileName?: string;
        resolverSnapshotRepo?: string;
        resolverReleaseRepo?: string;
        deployerSnapshotRepo?: string;
        deployerReleaseRepo?: string;
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'NpmBuild';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        sourceLocation?: string;
        npmArgs?: string;
        repositoryName?: string;
        resolverRepo?: string;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'NpmPublish';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        repositoryName?: string;
        deployerRepo?: string;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'PostMatrix';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution: {
        onStart?: StepExecutionStates;
        onExecute?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'PowerShell';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution: {
        onStart?: StepExecutionStates;
        onExecute?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'PreMatrix';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution: {
        onStart?: StepExecutionStates;
        onExecute?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'PromoteBuild';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        targetRepository: string;
        includeDependencies?: string | boolean;
        status?: string;
        comment?: string;
        copy?: string | boolean;
        failOnValidate?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'PublishBuildInfo';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        envInclude?: string;
        envExclude?: string;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        environmentVariables?: EnvironmentVariables;
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }
        ];
        inputResources?: {
          name: string;
          branch?: string;
          trigger?: boolean;
          newVersionOnly?: boolean;
        }[];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'PushArtifactoryPackage';
      configuration: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        targetRepo: string;
        forceXrayScan?: string | boolean;
        failOnScan?: string | boolean;
        autoPublishBuildInfo?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'SignReleaseBundle';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'TriggerPipeline';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        environmentVariables?: EnvironmentVariables;
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: {
          name: string;
          status?: (
            | 'success'
            | 'failure'
            | 'error'
            | 'cancelled'
            | 'skipped'
            | 'unstable'
            | 'timeout'
            | 'stopped'
            | 'deleted'
            | 'cached'
          )[];
        }[];
        inputResources?: {
          name: string;
          branch?: string;
          trigger?: boolean;
          newVersionOnly?: boolean;
        }[];
        outputResources?: {
          name: string;
          branch?: string;
        }[];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        pipelineName: string;
        stepName: string;
        branchName?: string;
        projectKey?: string;
        waitForRunCompletion?: boolean;
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type: 'XrayScan';
      configuration?: {
        affinityGroup?: string;
        timeoutSeconds?: number;
        priority?: number;
        nodePool?: string;
        chronological?: boolean;
        failOnScan?: string | boolean;
        environmentVariables?: EnvironmentVariables;
        integrations?: [
          {
            name: string;
          },
          ...{
            name: string;
          }[]
        ];
        inputSteps?: [
          {
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          },
          ...{
            name: string;
            status?: (
              | 'success'
              | 'failure'
              | 'error'
              | 'cancelled'
              | 'skipped'
              | 'unstable'
              | 'timeout'
              | 'stopped'
              | 'deleted'
              | 'cached'
            )[];
          }[]
        ];
        inputResources?: [
          {
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          },
          ...{
            name: string;
            branch?: string;
            trigger?: boolean;
            newVersionOnly?: boolean;
          }[]
        ];
        outputResources?: [
          {
            name: string;
            branch?: string;
          },
          ...{
            name: string;
            branch?: string;
          }[]
        ];
        requiresApproval?:
          | boolean
          | {
              timeoutSeconds?: number;
              approvers?: [string, ...string[]];
              notifications?: [
                {
                  integrationName: string;
                  recipients?: [string, ...string[]];
                },
                ...{
                  integrationName: string;
                  recipients?: [string, ...string[]];
                }[]
              ];
            };
        runtime?: (
          | {
              type: 'image';
              image?: {} | null;
            }
          | {
              type: 'host';
            }
        ) & {
          type: 'image' | 'host';
        };
      };
      execution?: {
        onStart?: StepExecutionStates;
        onSuccess?: StepExecutionStates;
        onFailure?: StepExecutionStates;
        onComplete?: StepExecutionStates;
        onCancel?: StepExecutionStates;
      };
      name: string;
    }
  | {
      type?: never;
      stepMode?: never;
      stepletMultipliers?: never;
      configuration: unknown;
      execution: unknown;
      name: string;
    }
) & {
  name?: string;
  type?:
    | 'Bash'
    | 'CreateReleaseBundle'
    | 'DistributeReleaseBundle'
    | 'DockerBuild'
    | 'DockerPush'
    | 'GoBuild'
    | 'GoPublishBinary'
    | 'GoPublishModule'
    | 'GradleBuild'
    | 'HelmBlueGreenCleanup'
    | 'HelmBlueGreenDeploy'
    | 'HelmBlueGreenRoleSwitch'
    | 'HelmDeploy'
    | 'HelmPublish'
    | 'Jenkins'
    | 'Matrix'
    | 'MvnBuild'
    | 'NpmBuild'
    | 'NpmPublish'
    | 'PostMatrix'
    | 'PowerShell'
    | 'PreMatrix'
    | 'PromoteBuild'
    | 'PublishBuildInfo'
    | 'PushArtifactoryPackage'
    | 'SignReleaseBundle'
    | 'TriggerPipeline'
    | 'XrayScan';
};
export type StepExecutionStates = (string | Task)[];

/**
 * https://www.jfrog.com/confluence/display/JFROG/Creating+Pipelines
 */
export interface Pipeline {
  name: string;
  configuration?: {
    environmentVariables?: {
      readOnly: {
        [k: string]:
          | string
          | number
          | ((
              | {
                  default: unknown;
                  [k: string]: unknown | undefined;
                }
              | {
                  defaultMultipleValues: unknown;
                  [k: string]: unknown | undefined;
                }
            ) & {
              description?: string;
              default?: string | number;
              values?: [string | number, ...(string | number)[]];
              allowCustom?: boolean;
              allowMultipleValues?: boolean;
              defaultMultipleValues?: [string | number, ...(string | number)[]];
              [k: string]: unknown | undefined;
            })
          | undefined;
      };
      [k: string]: unknown | undefined;
    };
    nodePool?: string;
    affinityGroup?: string;
    jfrogCliVersion?: (string | number) & ('1' | '2' | 1 | 2);
    runtime?: (
      | {
          type: 'image';
          image?: {
            auto?: {
              language: string;
              versions: (string | number)[];
              [k: string]: unknown | undefined;
            };
            custom?: {
              name: string;
              tag: string;
              options?: string;
              registry?: string;
              sourceRepository?: string;
              region?: string;
              autoPull?: boolean;
            };
          };
        }
      | {
          type: 'host';
        }
    ) & {
      type: 'image' | 'host';
    };
    integrations?: [
      {
        name: string;
      },
      ...{
        name: string;
      }[]
    ];
    inputResources?: [
      {
        name: string;
        branch?: string;
        trigger?: boolean;
        newVersionOnly?: boolean;
      },
      ...{
        name: string;
        branch?: string;
        trigger?: boolean;
        newVersionOnly?: boolean;
      }[]
    ];
    outputResources?: [
      {
        name: string;
        branch?: string;
      },
      ...{
        name: string;
        branch?: string;
      }[]
    ];
    chronological?: boolean;
    dependencyMode?: {
      waitOnParentComplete?: boolean;
      waitOnParentSuccess?: boolean;
      waitOnChildComplete?: boolean;
    };
    retentionPolicy?: {
      maxAgeDays?: number;
      minRuns?: number;
    };
    reTriggerOnSyncFailure?: boolean;
  };
  preRun?: {
    configuration?: {
      environmentVariables?: {
        readOnly: {
          [k: string]:
            | string
            | number
            | ((
                | {
                    default: unknown;
                    [k: string]: unknown | undefined;
                  }
                | {
                    defaultMultipleValues: unknown;
                    [k: string]: unknown | undefined;
                  }
              ) & {
                description?: string;
                default?: string | number;
                values?: [string | number, ...(string | number)[]];
                allowCustom?: boolean;
                allowMultipleValues?: boolean;
                defaultMultipleValues?: [string | number, ...(string | number)[]];
                [k: string]: unknown | undefined;
              })
            | undefined;
        };
        [k: string]: unknown | undefined;
      };
      nodePool?: string;
      affinityGroup?: string;
      jfrogCliVersion?: (string | number) & ('1' | '2' | 1 | 2);
      runtime?: (
        | {
            type: 'image';
            image?: {
              auto?: {
                language: string;
                versions: (string | number)[];
                [k: string]: unknown | undefined;
              };
              custom?: {
                name: string;
                tag: string;
                options?: string;
                registry?: string;
                sourceRepository?: string;
                region?: string;
                autoPull?: boolean;
              };
            };
          }
        | {
            type: 'host';
          }
      ) & {
        type: 'image' | 'host';
      };
      integrations?: [
        {
          name: string;
        },
        ...{
          name: string;
        }[]
      ];
      inputResources?: [
        {
          name: string;
          branch?: string;
          trigger?: boolean;
          newVersionOnly?: boolean;
        },
        ...{
          name: string;
          branch?: string;
          trigger?: boolean;
          newVersionOnly?: boolean;
        }[]
      ];
      outputResources?: [
        {
          name: string;
          branch?: string;
        },
        ...{
          name: string;
          branch?: string;
        }[]
      ];
      chronological?: boolean;
    };
    execution?: {
      onStart?: Execution;
      onExecute?: Execution;
      onSuccess?: Execution;
      onFailure?: Execution;
      onComplete?: Execution;
      onCancel?: Execution;
    };
  };
  postRun?: {
    configuration?: {
      environmentVariables?: {
        readOnly: {
          [k: string]:
            | string
            | number
            | ((
                | {
                    default: unknown;
                    [k: string]: unknown | undefined;
                  }
                | {
                    defaultMultipleValues: unknown;
                    [k: string]: unknown | undefined;
                  }
              ) & {
                description?: string;
                default?: string | number;
                values?: [string | number, ...(string | number)[]];
                allowCustom?: boolean;
                allowMultipleValues?: boolean;
                defaultMultipleValues?: [string | number, ...(string | number)[]];
                [k: string]: unknown | undefined;
              })
            | undefined;
        };
        [k: string]: unknown | undefined;
      };
      nodePool?: string;
      affinityGroup?: string;
      jfrogCliVersion?: (string | number) & ('1' | '2' | 1 | 2);
      runtime?: (
        | {
            type: 'image';
            image?: {
              auto?: {
                language: string;
                versions: (string | number)[];
                [k: string]: unknown | undefined;
              };
              custom?: {
                name: string;
                tag: string;
                options?: string;
                registry?: string;
                sourceRepository?: string;
                region?: string;
                autoPull?: boolean;
              };
            };
          }
        | {
            type: 'host';
          }
      ) & {
        type: 'image' | 'host';
      };
      integrations?: [
        {
          name: string;
        },
        ...{
          name: string;
        }[]
      ];
      inputResources?: [
        {
          name: string;
          branch?: string;
          trigger?: boolean;
          newVersionOnly?: boolean;
        },
        ...{
          name: string;
          branch?: string;
          trigger?: boolean;
          newVersionOnly?: boolean;
        }[]
      ];
      outputResources?: [
        {
          name: string;
          branch?: string;
        },
        ...{
          name: string;
          branch?: string;
        }[]
      ];
      chronological?: boolean;
    };
    execution?: {
      onStart?: Execution;
      onExecute?: Execution;
      onSuccess?: Execution;
      onFailure?: Execution;
      onComplete?: Execution;
      onCancel?: string | Task;
    };
  };
  steps: [Step, ...Step[]];
}
export interface Task {
  task: string;
  repository?: string;
  id?: string;
  condition?: string;
  input?: {
    [k: string]: unknown | undefined;
  };
  rtIntegration?: string;
}
export interface EnvironmentVariables {
  [k: string]:
    | string
    | number
    | ((
        | {
            default: unknown;
            [k: string]: unknown | undefined;
          }
        | {
            defaultMultipleValues: unknown;
            [k: string]: unknown | undefined;
          }
      ) & {
        description?: string;
        default?: string | number;
        values?: [string | number, ...(string | number)[]];
        allowCustom?: boolean;
        allowMultipleValues?: boolean;
        defaultMultipleValues?: [string | number, ...(string | number)[]];
        [k: string]: unknown | undefined;
      })
    | undefined;
}
