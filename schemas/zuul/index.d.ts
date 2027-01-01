/* eslint-disable */

export type AnsibleVersion = number | '2.7' | '2.8' | '2.9' | '2.10' | '2.11';
export type Files = string[] | JobDependencyModel[];
export type RequiredProjects = (string | RequiredProjectModel)[];
export type Roles = ZuulRoleModel[];
export type Secrets = JobSecretModel | (JobSecretModel | string)[];
export type SemaphoreS = string | JobSemaphoreModel | unknown[];
export type WorkspaceScheme = 'flat' | 'golang' | 'unique';
export type Nodes = NodesetNodeModel[];
export type Groups = NodesetGroupModel[];
export type Alternatives = (string | NodesetModel)[];
export type MergeMode =
  'merge' | 'merge-resolve' | 'merge-recursive' | 'merge-ort' | 'cherry-pick' | 'squash-merge' | 'rebase';
export type ZuulConfigSchema = (
  | (JobEntry & {
      nodeset?: never;
      project?: never;
      'project-template'?: never;
      secret?: never;
    })
  | (NodesetEntry & {
      job?: never;
      project?: never;
      'project-template'?: never;
      secret?: never;
    })
  | (ProjectEntry & {
      job?: never;
      nodeset?: never;
      'project-template'?: never;
      secret?: never;
    })
  | (ProjectTemplateEntry & {
      job?: never;
      nodeset?: never;
      project?: never;
      secret?: never;
    })
  | (SecretEntry & {
      job?: never;
      nodeset?: never;
      project?: never;
      'project-template'?: never;
    })
)[];

export interface JobEntry {
  job: JobModel;
}
export interface JobModel {
  /**
   * @default false
   */
  abstract?: boolean;
  'allowed-projects'?: string;
  'ansible-version'?: AnsibleVersion;
  attempts?: number;
  branches?: string;
  description?: string;
  dependencies?: Files;
  'failure-url'?: string;
  files?: string | string[];
  /**
   * @default false
   */
  final?: boolean;
  'group-vars'?: GroupVars;
  'host-vars'?: HostVars;
  'irrelevant-files'?: string | string[];
  name: string;
  nodeset?: unknown;
  'override-checkout'?: string;
  parent?: string;
  'post-run'?: string | string[];
  'post-timeout'?: number;
  'pre-run'?: string | string[];
  provides?: string[];
  'required-projects'?: RequiredProjects;
  requires?: string[];
  roles?: Roles;
  run?: string | string[];
  secrets?: Secrets;
  semaphores?: SemaphoreS;
  'success-url'?: string;
  tags?: string | string[];
  timeout?: number;
  vars?: Vars;
  /**
   * @default true
   */
  voting?: boolean;
  'workspace-scheme'?: WorkspaceScheme;
}
export interface JobDependencyModel {
  name: string;
  /**
   * @default false
   */
  soft?: boolean;
}
export interface GroupVars {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}
export interface HostVars {
  [k: string]:
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}
export interface RequiredProjectModel {
  name: string;
  'override-checkout'?: string;
  [k: string]: unknown | undefined;
}
export interface ZuulRoleModel {
  zuul: string;
}
export interface JobSecretModel {
  name: string;
  /**
   * @default false
   */
  'pass-to-parent'?: boolean;
  secret: string;
}
export interface JobSemaphoreModel {
  name: string;
  /**
   * @default false
   */
  'resources-first'?: boolean;
}
export interface Vars {
  [k: string]: unknown | undefined;
}
export interface NodesetEntry {
  nodeset: NodesetModel;
}
export interface NodesetModel {
  name: string;
  nodes?: Nodes;
  groups?: Groups;
  alternatives?: Alternatives;
}
export interface NodesetNodeModel {
  name: string | string[];
  label: string;
}
export interface NodesetGroupModel {
  name: string;
  nodes: string[];
}
export interface ProjectEntry {
  project: ProjectModel;
}
export interface ProjectModel {
  check?: PipelineModel;
  'default-branch'?: string;
  description?: string;
  gate?: PipelineModel;
  'merge-mode'?: MergeMode;
  name?: string;
  'periodic-weekly'?: PipelineModel;
  post?: PipelineModel;
  promote?: PipelineModel;
  queue?: string;
  release?: PipelineModel;
  templates?: string[];
  'third-party-check'?: PipelineModel;
  vars?: Vars;
  [k: string]: PipelineModel | string | MergeMode | string[] | Vars | undefined;
}
export interface PipelineModel {
  'fail-fast'?: boolean;
  jobs?: unknown[];
  queue?: string;
}
export interface ProjectTemplateEntry {
  'project-template': ProjectTemplateModel;
}
export interface ProjectTemplateModel {
  check?: PipelineModel;
  'default-branch'?: string;
  description?: string;
  gate?: PipelineModel;
  name: string;
  'periodic-weekly'?: PipelineModel;
  post?: PipelineModel;
  promote?: PipelineModel;
  queue?: string;
  release?: PipelineModel;
  'third-party-check'?: PipelineModel;
  vars?: Vars;
  [k: string]: PipelineModel | string | Vars | undefined;
}
export interface SecretEntry {
  secret: SecretModel;
}
export interface SecretModel {
  data: Data;
  name: string;
}
export interface Data {
  [k: string]: unknown | undefined;
}
