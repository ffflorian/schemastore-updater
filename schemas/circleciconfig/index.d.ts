/* eslint-disable */

export type ResourceClass =
  | 'small'
  | 'medium'
  | 'medium+'
  | 'large'
  | 'xlarge'
  | '2xlarge'
  | '2xlarge+'
  | 'small.gen2'
  | 'medium.gen2'
  | 'medium+.gen2'
  | 'large.gen2'
  | 'xlarge.gen2'
  | '2xlarge.gen2'
  | '2xlarge+.gen2'
  | 'medium.gen3'
  | 'large.gen3'
  | 'xlarge.gen3'
  | '2xlarge.gen3'
  | '2xlarge+.gen3'
  | 'arm.medium'
  | 'arm.large'
  | 'arm.xlarge'
  | 'arm.2xlarge'
  | 'arm.medium.gen2'
  | 'arm.large.gen2'
  | 'arm.xlarge.gen2'
  | 'arm.2xlarge.gen2'
  | 'gpu.nvidia.small.gen2'
  | 'gpu.nvidia.small.multi'
  | 'gpu.nvidia.medium'
  | 'gpu.nvidia.medium.multi'
  | 'gpu.nvidia.large'
  | 'windows.medium'
  | 'windows.large'
  | 'windows.xlarge'
  | 'windows.2xlarge'
  | 'windows.medium.gen2'
  | 'windows.large.gen2'
  | 'windows.xlarge.gen2'
  | 'windows.2xlarge.gen2'
  | 'windows.2xlarge+.gen2'
  | 'windows.gpu.nvidia.medium'
  | 'm4pro.medium'
  | 'm4pro.large'
  | (AnyOtherResourceClassASelfHostedRunnerOrAParameter & {});
export type AnyOtherResourceClassASelfHostedRunnerOrAParameter = string;
export type Environment =
  | string
  | null
  | Environment[]
  | {
      [k: string]: string | boolean | number | null | undefined;
    };
export type Step =
  | string
  | {
      run?:
        | string
        | ((
            | {
                auto_rerun_delay: {} | null;
                max_auto_reruns: {} | null;
              }
            | {
                auto_rerun_delay?: never;
              }
          ) & {
            command: string;
            name?: string;
            shell?: string;
            environment?: Environment;
            /**
             * @default false
             */
            background?: boolean;
            working_directory?: string;
            /**
             * @default "10m"
             */
            no_output_timeout?: string | number | Expression;
            when?: StepWhen;
            max_auto_reruns?: number | Expression;
            auto_rerun_delay?: Expression;
            teardown?: {
              run?:
                | string
                | ((
                    | {
                        auto_rerun_delay: {} | null;
                        max_auto_reruns: {} | null;
                      }
                    | {
                        auto_rerun_delay?: never;
                      }
                  ) & {
                    command: string;
                    name?: string;
                    when?: StepWhen;
                    background?: false;
                    max_auto_reruns?: number | Expression;
                    auto_rerun_delay?: Expression;
                    teardown?: never;
                    [k: string]: unknown | undefined;
                  });
              save_cache?: {
                paths: StringOrList;
                key: string;
                name?: string;
                when?: StepWhen;
              };
              persist_to_workspace?: (
                | {
                    paths: StringOrList;
                    path?: never;
                  }
                | {
                    path: string;
                    paths?: never;
                  }
              ) & {
                root: string;
                paths?: StringOrList;
                path?: string;
                name?: string;
                when?: StepWhen;
              };
              store_artifacts?: {
                path: string;
                destination?: string;
                name?: string;
                when?: StepWhen;
              };
              store_test_results?: {
                path: string;
                name?: string;
                when?: StepWhen;
              };
            }[];
            pwd?: string;
            path?: string;
          });
      deploy?:
        | string
        | ((
            | {
                auto_rerun_delay: {} | null;
                max_auto_reruns: {} | null;
              }
            | {
                auto_rerun_delay?: never;
              }
          ) & {
            command: string;
            name?: string;
            shell?: string;
            environment?: Environment;
            /**
             * @default false
             */
            background?: boolean;
            working_directory?: string;
            /**
             * @default "10m"
             */
            no_output_timeout?: string | number | Expression;
            when?: StepWhen;
            max_auto_reruns?: number | Expression;
            auto_rerun_delay?: Expression;
            teardown?: {
              run?:
                | string
                | ((
                    | {
                        auto_rerun_delay: {} | null;
                        max_auto_reruns: {} | null;
                      }
                    | {
                        auto_rerun_delay?: never;
                      }
                  ) & {
                    command: string;
                    name?: string;
                    when?: StepWhen;
                    background?: false;
                    max_auto_reruns?: number | Expression;
                    auto_rerun_delay?: Expression;
                    teardown?: never;
                    [k: string]: unknown | undefined;
                  });
              save_cache?: {
                paths: StringOrList;
                key: string;
                name?: string;
                when?: StepWhen;
              };
              persist_to_workspace?: (
                | {
                    paths: StringOrList;
                    path?: never;
                  }
                | {
                    path: string;
                    paths?: never;
                  }
              ) & {
                root: string;
                paths?: StringOrList;
                path?: string;
                name?: string;
                when?: StepWhen;
              };
              store_artifacts?: {
                path: string;
                destination?: string;
                name?: string;
                when?: StepWhen;
              };
              store_test_results?: {
                path: string;
                name?: string;
                when?: StepWhen;
              };
            }[];
            pwd?: string;
            path?: string;
          });
      checkout?:
        | 'checkout'
        | {
            path?: string;
            method?: 'blobless' | 'full' | 'shallow';
            depth?: number;
            when?: StepWhen;
          };
      setup_remote_docker?:
        | 'setup_remote_docker'
        | {
            /**
             * @default false
             */
            docker_layer_caching?: boolean;
            /**
             * @default false
             */
            prefer_same_region?: boolean;
            version?: 'default' | (string & {});
            when?: StepWhen;
            resource_class?: string;
          };
      save_cache?: {
        paths: StringOrList;
        key: string;
        name?: string;
        when?: StepWhen;
      };
      restore_cache?:
        | {
            key: string;
            name?: string;
            when?: StepWhen;
            keys?: never;
          }
        | {
            keys: StringOrList;
            name?: string;
            when?: StepWhen;
            key?: never;
          };
      store_artifacts?: {
        path: string;
        destination?: string;
        name?: string;
        when?: StepWhen;
      };
      store_test_results?: {
        path: string;
        name?: string;
        when?: StepWhen;
      };
      persist_to_workspace?: (
        | {
            paths: StringOrList;
            path?: never;
          }
        | {
            path: string;
            paths?: never;
          }
      ) & {
        root: string;
        paths?: StringOrList;
        path?: string;
        name?: string;
        when?: StepWhen;
      };
      attach_workspace?: {
        at: string;
        name?: string;
        when?: StepWhen;
      };
      add_ssh_keys?:
        | 'add_ssh_keys'
        | {
            fingerprints?: StringOrList;
            when?: StepWhen;
          };
      install_signing_bundle?: {
        [k: string]: unknown | undefined;
      } | null;
      with_tool_cache?: {
        tool: 'gradle' | 'bazel' | 'turborepo' | 'xcode';
        steps: [Step, ...Step[]];
      };
      [k: string]:
        | {
            [k: string]: unknown | undefined;
          }
        | string
        | ((
            | {
                auto_rerun_delay: {} | null;
                max_auto_reruns: {} | null;
              }
            | {
                auto_rerun_delay?: never;
              }
          ) & {
            command: string;
            name?: string;
            shell?: string;
            environment?: Environment;
            /**
             * @default false
             */
            background?: boolean;
            working_directory?: string;
            /**
             * @default "10m"
             */
            no_output_timeout?: string | number | Expression;
            when?: StepWhen;
            max_auto_reruns?: number | Expression;
            auto_rerun_delay?: Expression;
            teardown?: {
              run?:
                | string
                | ((
                    | {
                        auto_rerun_delay: {} | null;
                        max_auto_reruns: {} | null;
                      }
                    | {
                        auto_rerun_delay?: never;
                      }
                  ) & {
                    command: string;
                    name?: string;
                    when?: StepWhen;
                    background?: false;
                    max_auto_reruns?: number | Expression;
                    auto_rerun_delay?: Expression;
                    teardown?: never;
                    [k: string]: unknown | undefined;
                  });
              save_cache?: {
                paths: StringOrList;
                key: string;
                name?: string;
                when?: StepWhen;
              };
              persist_to_workspace?: (
                | {
                    paths: StringOrList;
                    path?: never;
                  }
                | {
                    path: string;
                    paths?: never;
                  }
              ) & {
                root: string;
                paths?: StringOrList;
                path?: string;
                name?: string;
                when?: StepWhen;
              };
              store_artifacts?: {
                path: string;
                destination?: string;
                name?: string;
                when?: StepWhen;
              };
              store_test_results?: {
                path: string;
                name?: string;
                when?: StepWhen;
              };
            }[];
            pwd?: string;
            path?: string;
          })
        | (
            | string
            | ((
                | {
                    auto_rerun_delay: {} | null;
                    max_auto_reruns: {} | null;
                  }
                | {
                    auto_rerun_delay?: never;
                  }
              ) & {
                command: string;
                name?: string;
                shell?: string;
                environment?: Environment;
                /**
                 * @default false
                 */
                background?: boolean;
                working_directory?: string;
                /**
                 * @default "10m"
                 */
                no_output_timeout?: string | number | Expression;
                when?: StepWhen;
                max_auto_reruns?: number | Expression;
                auto_rerun_delay?: Expression;
                teardown?: {
                  run?:
                    | string
                    | ((
                        | {
                            auto_rerun_delay: {} | null;
                            max_auto_reruns: {} | null;
                          }
                        | {
                            auto_rerun_delay?: never;
                          }
                      ) & {
                        command: string;
                        name?: string;
                        when?: StepWhen;
                        background?: false;
                        max_auto_reruns?: number | Expression;
                        auto_rerun_delay?: Expression;
                        teardown?: never;
                        [k: string]: unknown | undefined;
                      });
                  save_cache?: {
                    paths: StringOrList;
                    key: string;
                    name?: string;
                    when?: StepWhen;
                  };
                  persist_to_workspace?: (
                    | {
                        paths: StringOrList;
                        path?: never;
                      }
                    | {
                        path: string;
                        paths?: never;
                      }
                  ) & {
                    root: string;
                    paths?: StringOrList;
                    path?: string;
                    name?: string;
                    when?: StepWhen;
                  };
                  store_artifacts?: {
                    path: string;
                    destination?: string;
                    name?: string;
                    when?: StepWhen;
                  };
                  store_test_results?: {
                    path: string;
                    name?: string;
                    when?: StepWhen;
                  };
                }[];
                pwd?: string;
                path?: string;
              })
          )
        | 'checkout'
        | {
            path?: string;
            method?: 'blobless' | 'full' | 'shallow';
            depth?: number;
            when?: StepWhen;
          }
        | 'setup_remote_docker'
        | {
            /**
             * @default false
             */
            docker_layer_caching?: boolean;
            /**
             * @default false
             */
            prefer_same_region?: boolean;
            version?: 'default' | (string & {});
            when?: StepWhen;
            resource_class?: string;
          }
        | {
            paths: StringOrList;
            key: string;
            name?: string;
            when?: StepWhen;
          }
        | {
            key: string;
            name?: string;
            when?: StepWhen;
            keys?: never;
          }
        | {
            keys: StringOrList;
            name?: string;
            when?: StepWhen;
            key?: never;
          }
        | {
            path: string;
            destination?: string;
            name?: string;
            when?: StepWhen;
          }
        | {
            path: string;
            name?: string;
            when?: StepWhen;
          }
        | ((
            | {
                paths: StringOrList;
                path?: never;
              }
            | {
                path: string;
                paths?: never;
              }
          ) & {
            root: string;
            paths?: StringOrList;
            path?: string;
            name?: string;
            when?: StepWhen;
          })
        | {
            at: string;
            name?: string;
            when?: StepWhen;
          }
        | 'add_ssh_keys'
        | {
            fingerprints?: StringOrList;
            when?: StepWhen;
          }
        | null
        | {
            tool: 'gradle' | 'bazel' | 'turborepo' | 'xcode';
            steps: [Step, ...Step[]];
          }
        | undefined;
    }
  | {
      when?: {
        condition: Logic;
        steps: Step;
        [k: string]: unknown | undefined;
      };
      unless?: {
        condition: Logic;
        steps: Step;
        [k: string]: unknown | undefined;
      };
      add_ssh_keys?: never;
      attach_workspace?: never;
      checkout?: never;
      deploy?: never;
      install_signing_bundle?: never;
      persist_to_workspace?: never;
      restore_cache?: never;
      run?: never;
      save_cache?: never;
      setup_remote_docker?: never;
      store_artifacts?: never;
      store_test_results?: never;
      with_tool_cache?: never;
    }
  | Step[];
export type Expression = string;
export type StepWhen = 'always' | 'on_success' | 'on_fail';
export type StringOrList = string | string[];
export type Logic =
  | string
  | boolean
  | number
  | {
      and?: [Logic, ...Logic[]];
      or?: [Logic, ...Logic[]];
      not?: Logic;
      equal?: [Logic, ...Logic[]];
      matches?: {
        pattern: string;
        value: string;
      };
    }
  | {
      [k: string]: unknown | undefined;
    };
export type WorkflowJobInvocation =
  | string
  | {
      [k: string]:
        | {
            name?: string;
            requires?: (
              | string
              | {
                  /**
                   * This interface was referenced by `WorkflowJobInvocation`'s JSON-Schema definition
                   * via the `patternProperty` "^[A-Za-z][A-Za-z\s\d_-]*$".
                   */
                  [k: string]:
                    | 'success'
                    | 'failed'
                    | 'canceled'
                    | 'not_run'
                    | 'unauthorized'
                    | 'terminal'
                    | [
                        'success' | 'failed' | 'canceled' | 'unauthorized' | 'not_run',
                        ...('success' | 'failed' | 'canceled' | 'unauthorized' | 'not_run')[]
                      ]
                    | undefined;
                }
            )[];
            filters?:
              | {
                  branches?: {
                    only?: string | string[];
                    ignore?: string | string[];
                  };
                  tags?: {
                    only?: string | string[];
                    ignore?: string | string[];
                  };
                }
              | string;
            context?: string | string[];
            type?: string;
            'pre-steps'?: (
              | Step
              /**
               * The compiler doesn't check these steps' shape, and compiles a step given no arguments.
               */
              | {
                  [k: string]: null | undefined;
                }
            )[];
            'post-steps'?: (
              | Step
              /**
               * The compiler doesn't check these steps' shape, and compiles a step given no arguments.
               */
              | {
                  [k: string]: null | undefined;
                }
            )[];
            matrix?: {
              parameters: {
                [k: string]: unknown | undefined;
              };
              exclude?: {
                [k: string]: unknown | undefined;
              }[];
              alias?: string;
              [k: string]: unknown | undefined;
            };
            'serial-group'?: string;
            'override-with'?: string;
            [k: string]: unknown | undefined;
          }
        | undefined;
    };
export type JobInvocation =
  | string
  | ((
      | {
          type?: 'build' | 'approval' | 'no-op';
          [k: string]: unknown | undefined;
        }
      | {
          type: 'release';
          plan_name: string;
          validation?: {
            enabled?: unknown;
            /**
             * @default "20m"
             */
            evaluation_time?: string;
            auto_rollback_on_failure?: unknown;
            webhooks?: {
              name?: unknown;
              provider?: 'datadog' | 'prometheus' | 'grafana' | 'alertmanager' | 'custom' | (string & {});
              data_points?: unknown;
              fail_when?: unknown;
              max_failures?: unknown;
              [k: string]: unknown | undefined;
            }[];
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        }
      | {
          type: 'lock' | 'unlock';
          key: Expression;
          parameters?: JobParameters;
        }
    ) & {
      type?: 'build' | 'release' | 'lock' | 'unlock' | 'approval' | 'no-op';
    });
export type Orbs = {
  [k: string]:
    | string
    | {
        jobs?: {
          [k: string]: JobInvocation | undefined;
        };
        commands?: {
          [k: string]:
            | {
                description?: string;
                parameters?: {
                  [k: string]:
                    | {
                        type: 'boolean' | 'string' | 'steps' | 'enum' | 'executor' | 'integer' | 'env_var_name';
                        default?: string | boolean | number | Step[];
                        description?: string;
                        enum?: string[];
                      }
                    | undefined;
                };
                steps: [Step, ...Step[]];
              }
            | string
            | undefined;
        };
        executors?: {
          [k: string]:
            | {
                description?: string;
                macos?: {
                  xcode: string | number;
                  resource_class?: string;
                  shell?: string | string[];
                  code_signing?: string[];
                };
                resource_class?: ResourceClass;
                docker?: [
                  {
                    image: string;
                    name?: string;
                    entrypoint?: string | string[];
                    command?: string | string[];
                    user?: string;
                    environment?:
                      | string
                      | null
                      | Environment[]
                      | {
                          [k: string]: string | boolean | number | null | undefined;
                        };
                    aws_auth?:
                      | {
                          aws_access_key_id: string;
                          aws_secret_access_key: string;
                          oidc_role_arn?: never;
                        }
                      | {
                          oidc_role_arn: string;
                          aws_access_key_id?: never;
                          aws_secret_access_key?: never;
                        };
                    gcp_auth?: {
                      oidc_service_account: string;
                      workload_identity_pool: string;
                      workload_identity_provider: string;
                    };
                    auth?: {
                      username: string;
                      password: string;
                    };
                    /**
                     * @default false
                     */
                    prefer_same_region?: boolean;
                  },
                  ...{
                    image: string;
                    name?: string;
                    entrypoint?: string | string[];
                    command?: string | string[];
                    user?: string;
                    environment?:
                      | string
                      | null
                      | Environment[]
                      | {
                          [k: string]: string | boolean | number | null | undefined;
                        };
                    aws_auth?:
                      | {
                          aws_access_key_id: string;
                          aws_secret_access_key: string;
                          oidc_role_arn?: never;
                        }
                      | {
                          oidc_role_arn: string;
                          aws_access_key_id?: never;
                          aws_secret_access_key?: never;
                        };
                    gcp_auth?: {
                      oidc_service_account: string;
                      workload_identity_pool: string;
                      workload_identity_provider: string;
                    };
                    auth?: {
                      username: string;
                      password: string;
                    };
                    /**
                     * @default false
                     */
                    prefer_same_region?: boolean;
                  }[]
                ];
                working_directory?: string;
                machine?:
                  | string
                  | boolean
                  | number
                  | {
                      enabled?: string | boolean | number;
                      image?: string;
                      docker_layer_caching?: boolean;
                      resource_class?: string;
                      shell?: string | string[];
                      code_signing?: string[];
                    };
                environment?:
                  | string
                  | null
                  | Environment[]
                  | {
                      [k: string]: string | boolean | number | null | undefined;
                    };
                shell?: string | string[];
                parameters?: {
                  [k: string]:
                    | {
                        type: 'boolean' | 'string' | 'steps' | 'enum' | 'executor' | 'integer' | 'env_var_name';
                        default?: string | boolean | number | Step[];
                        description?: string;
                        enum?: string[];
                      }
                    | undefined;
                };
              }
            | string
            | undefined;
        };
        orbs?: Orbs;
        [k: string]: unknown | undefined;
      }
    | undefined;
} | null;

export interface CircleCIConfig {
  executors?: {
    [k: string]:
      | {
          description?: string;
          macos?: {
            xcode: string | number;
            resource_class?: string;
            shell?: string | string[];
            code_signing?: string[];
          };
          resource_class?: ResourceClass;
          docker?: [
            {
              image: string;
              name?: string;
              entrypoint?: string | string[];
              command?: string | string[];
              user?: string;
              environment?:
                | string
                | null
                | Environment[]
                | {
                    [k: string]: string | boolean | number | null | undefined;
                  };
              aws_auth?:
                | {
                    aws_access_key_id: string;
                    aws_secret_access_key: string;
                    oidc_role_arn?: never;
                  }
                | {
                    oidc_role_arn: string;
                    aws_access_key_id?: never;
                    aws_secret_access_key?: never;
                  };
              gcp_auth?: {
                oidc_service_account: string;
                workload_identity_pool: string;
                workload_identity_provider: string;
              };
              auth?: {
                username: string;
                password: string;
              };
              /**
               * @default false
               */
              prefer_same_region?: boolean;
            },
            ...{
              image: string;
              name?: string;
              entrypoint?: string | string[];
              command?: string | string[];
              user?: string;
              environment?:
                | string
                | null
                | Environment[]
                | {
                    [k: string]: string | boolean | number | null | undefined;
                  };
              aws_auth?:
                | {
                    aws_access_key_id: string;
                    aws_secret_access_key: string;
                    oidc_role_arn?: never;
                  }
                | {
                    oidc_role_arn: string;
                    aws_access_key_id?: never;
                    aws_secret_access_key?: never;
                  };
              gcp_auth?: {
                oidc_service_account: string;
                workload_identity_pool: string;
                workload_identity_provider: string;
              };
              auth?: {
                username: string;
                password: string;
              };
              /**
               * @default false
               */
              prefer_same_region?: boolean;
            }[]
          ];
          working_directory?: string;
          machine?:
            | string
            | boolean
            | number
            | {
                enabled?: string | boolean | number;
                image?: string;
                docker_layer_caching?: boolean;
                resource_class?: string;
                shell?: string | string[];
                code_signing?: string[];
              };
          environment?:
            | string
            | null
            | Environment[]
            | {
                [k: string]: string | boolean | number | null | undefined;
              };
          shell?: string | string[];
          parameters?: {
            [k: string]:
              | {
                  type: 'boolean' | 'string' | 'steps' | 'enum' | 'executor' | 'integer' | 'env_var_name';
                  default?: string | boolean | number | Step[];
                  description?: string;
                  enum?: string[];
                }
              | undefined;
          };
        }
      | string
      | undefined;
  } | null;
  experimental?: {
    notify?: {
      branches: {
        only?: string | string[];
        ignore?: string | string[];
      };
    };
    observability?: {
      [k: string]: unknown | undefined;
    };
  };
  workflows?: {
    version?: number | string;
    [k: string]:
      | {
          triggers?: {
            schedule?: {
              cron?: string;
              filters?: {
                branches?: {
                  only?: string | string[];
                  ignore?: string | string[];
                };
              };
              [k: string]: unknown | undefined;
            };
          }[];
          max_auto_reruns?: number | Expression;
          when?: Logic;
          unless?: Logic;
          jobs: [WorkflowJobInvocation, ...WorkflowJobInvocation[]];
          [k: string]: unknown | undefined;
        }
      | number
      | string
      | undefined;
  };
  jobs?: {
    [k: string]: JobInvocation | undefined;
  };
  'job-groups'?: {
    [k: string]:
      | {
          jobs: [WorkflowJobInvocation, ...WorkflowJobInvocation[]];
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  orbs?: Orbs;
  commands?: {
    [k: string]:
      | {
          description?: string;
          parameters?: {
            [k: string]:
              | {
                  type: 'boolean' | 'string' | 'steps' | 'enum' | 'executor' | 'integer' | 'env_var_name';
                  default?: string | boolean | number | Step[];
                  description?: string;
                  enum?: string[];
                }
              | undefined;
          };
          steps: [Step, ...Step[]];
        }
      | string
      | undefined;
  } | null;
  examples?: {
    [k: string]:
      | {
          description?: string;
          usage: {
            [k: string]: unknown | undefined;
          };
          result?: {
            [k: string]: unknown | undefined;
          };
        }
      | undefined;
  };
  display?: {
    home_url?: string;
    source_url?: string;
    [k: string]: unknown | undefined;
  };
  version: '2.1' | 2.1;
  setup?: boolean;
  functions?: {
    [k: string]: unknown | undefined;
  };
  parameters?: {
    [k: string]:
      | {
          type: 'boolean' | 'string' | 'enum' | 'integer';
          default: string | boolean | number;
          description?: string;
          enum?: string[];
        }
      | undefined;
  } | null;
  [k: string]: unknown | undefined;
}
export interface JobParameters {
  [k: string]:
    | {
        type: 'boolean' | 'string' | 'steps' | 'enum' | 'executor' | 'integer' | 'env_var_name';
        default?: string | boolean | number | Step[];
        description?: string;
        enum?: [string, ...string[]];
      }
    | undefined;
}
