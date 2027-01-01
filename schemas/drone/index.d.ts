/* eslint-disable */

export type DroneCIConfigurationFile = {
  kind: 'signature' | 'secret' | 'template' | 'pipeline';
  [k: string]: unknown | undefined;
} & (
  | KindSignature
  | KindSecret
  | KindTemplate
  | (KindPipeline &
      (
        | (PipelineDocker & {
            server?: never;
            token?: never;
          })
        | (PipelineKubernetes & {
            server?: never;
            token?: never;
          })
        | (PipelineExec & {
            server?: never;
            token?: never;
          })
        | (PipelineSsh & {
            token?: never;
          })
        | (PipelineDigitalocean & {
            server?: never;
          })
        | (PipelineMacstadium & {
            server?: never;
            token?: never;
          })
        | (PipelineVm & {
            server?: never;
            token?: never;
          })
      ))
);
export type NonEmptyString = string;
export type Conditions =
  | Condition
  | {
      include?: Condition;
      [k: string]: unknown | undefined;
    }
  | {
      exclude?: Condition;
      [k: string]: unknown | undefined;
    };
export type Condition = string[];
export type StepDocker = Step & {
  image: NonEmptyString;
  dns?: StringArray;
  dns_search?: StringArray;
  extra_hosts?: StringArray;
  network_mode?: 'bridge' | 'host';
  privileged?: boolean;
  pull?: 'always' | 'never' | 'if-not-exists';
  volumes?: StepsVolumes;
  settings?: {
    [k: string]: unknown | undefined;
  };
  name?: unknown;
  detach?: boolean;
  failure?: unknown;
  commands?: unknown;
  environment?: unknown;
  when?: unknown;
  depends_on?: unknown;
  user?: unknown;
};
export type Commands = NonEmptyString[];
export type StringArray = string[];
export type StepsVolumes = {
  name: NonEmptyString;
  path: NonEmptyString;
  [k: string]: unknown | undefined;
}[];
export type Volumes = ((
  | {
      name: NonEmptyString;
      host: {
        path?: NonEmptyString;
        [k: string]: unknown | undefined;
      };
      claim?: never;
      config_map?: never;
      path?: never;
      temp?: never;
    }
  | {
      name: NonEmptyString;
      path: unknown;
      claim?: never;
      config_map?: never;
      host?: never;
      temp?: never;
    }
  | {
      name: NonEmptyString;
      temp: {
        medium?: 'memory';
      };
      claim?: never;
      config_map?: never;
      host?: never;
      path?: never;
    }
  | {
      name: NonEmptyString;
      claim: {
        name?: NonEmptyString;
        read_only?: boolean;
        [k: string]: unknown | undefined;
      };
      config_map?: never;
      host?: never;
      path?: never;
      temp?: never;
    }
  | {
      name: NonEmptyString;
      config_map: {
        name?: NonEmptyString;
        default_mode?: number;
        optional?: boolean;
        [k: string]: unknown | undefined;
      };
      claim?: never;
      host?: never;
      path?: never;
      temp?: never;
    }
) & {
  name?: NonEmptyString;
  host?: {
    path?: NonEmptyString;
    [k: string]: unknown | undefined;
  };
  temp?: {
    medium?: 'memory';
  };
  claim?: {
    name?: NonEmptyString;
    read_only?: boolean;
    [k: string]: unknown | undefined;
  };
  config_map?: {
    name?: NonEmptyString;
    default_mode?: number;
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
})[];
export type Services = {
  name: NonEmptyString;
  image: NonEmptyString;
  command?: Commands;
  entrypoint?: Commands;
  environment?: Environment;
  privileged?: boolean;
  pull?: 'always';
  volumes?: Volumes;
  working_dir?: NonEmptyString;
  [k: string]: unknown | undefined;
}[];
export type StepKubernetes = Step & {
  image: NonEmptyString;
  privileged?: boolean;
  pull?: 'always' | 'never' | 'if-not-exists';
  resources?: IoK8SApiCoreV1ResourceRequirements;
  volumes?: StepsVolumes;
  settings?: {
    [k: string]: unknown | undefined;
  };
  name?: unknown;
  failure?: unknown;
  commands?: unknown;
  environment?: unknown;
  when?: unknown;
  depends_on?: unknown;
};
export type StepExec = Step & {
  name?: unknown;
  failure?: unknown;
  commands?: unknown;
  environment?: unknown;
  when?: unknown;
  depends_on?: unknown;
};
export type StepSsh = Step & {
  name?: unknown;
  failure?: unknown;
  commands?: unknown;
  environment?: unknown;
  when?: unknown;
  depends_on?: unknown;
};
export type StringOrSecret = NonEmptyString | Secret;
export type StepDigitalocean = Step & {
  name?: unknown;
  failure?: unknown;
  commands?: unknown;
  environment?: unknown;
  when?: unknown;
  depends_on?: unknown;
};
export type StepMacstadium = Step & {
  name?: unknown;
  failure?: unknown;
  commands?: unknown;
  environment?: unknown;
  when?: unknown;
  depends_on?: unknown;
};

export interface KindSignature {
  kind?: 'signature';
  hmac: string;
  [k: string]: unknown | undefined;
}
export interface KindSecret {
  kind?: 'secret';
  name: NonEmptyString;
  data?: string;
  get?: {
    path: NonEmptyString;
    name: NonEmptyString;
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface KindTemplate {
  load: string;
  data?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface KindPipeline {
  kind?: 'pipeline';
  name: NonEmptyString;
  type: 'docker' | 'kubernetes' | 'ssh' | 'exec' | 'digitalocean' | 'macstadium' | 'vm';
  platform?: Platform;
  workspace?: {
    path: NonEmptyString;
    [k: string]: unknown | undefined;
  };
  clone?: {
    /**
     * If empty the full repository may be cloned
     * https://docs.drone.io/yaml/exec/#the-clone-object
     */
    depth?: number;
    /**
     * It can be useful when you need to disable implement your own custom clone logic.
     * https://docs.drone.io/yaml/exec/#the-clone-object
     */
    disable?: boolean;
    [k: string]: unknown | undefined;
  };
  steps: unknown[];
  trigger?: AllConditions;
  concurrency?: Concurrency;
  depends_on?: NonEmptyString[];
  [k: string]: unknown | undefined;
}
export interface Platform {
  os?: 'linux' | 'windows' | 'darwin' | 'freebsd' | 'netbsd' | 'openbsd' | 'dragonfly' | 'solaris';
  arch?: 'arm' | 'arm64' | 'amd64' | '386';
  variant?: string;
  version?: string;
  [k: string]: unknown | undefined;
}
export interface AllConditions {
  branch?: Conditions;
  cron?: Conditions;
  event?: Conditions;
  paths?: Conditions;
  ref?: Conditions;
  repo?: Conditions;
  status?: Condition;
  target?: Conditions;
  instance?: Conditions;
  [k: string]: unknown | undefined;
}
export interface Concurrency {
  /**
   * Defines the concurrency limits for the named pipeline
   * https://docs.drone.io/yaml/exec/#the-concurrency-object
   */
  limit: number;
  [k: string]: unknown | undefined;
}
export interface PipelineDocker {
  type?: 'docker';
  environment?: Environment;
  steps?: StepDocker[];
  volumes?: Volumes;
  services?: Services;
  image_pull_secrets?: string[];
  node?: Node;
  concurrency?: Concurrency;
  kind?: unknown;
  name?: unknown;
  platform?: unknown;
  workspace?: unknown;
  clone?: unknown;
  trigger?: unknown;
  depends_on?: unknown;
}
export interface Environment {
  [k: string]: string | number | boolean | Secret | undefined;
}
export interface Secret {
  from_secret: string;
  [k: string]: unknown | undefined;
}
export interface Step {
  name: NonEmptyString;
  failure?: 'always' | 'ignore';
  commands?: Commands;
  detach?: boolean;
  environment?: Environment;
  when?: AllConditions;
  depends_on?: NonEmptyString[];
  [k: string]: unknown | undefined;
}
export interface Node {
  [k: string]: string | undefined;
}
export interface PipelineKubernetes {
  type?: 'kubernetes';
  metadata?: IoK8SApimachineryPkgApisMetaV1ObjectMeta;
  node?: Node;
  /**
   * If specified, the pod's tolerations.
   */
  tolerations?: IoK8SApiCoreV1Toleration[];
  /**
   * Specifies the DNS parameters of a pod. Parameters specified here will be merged to the generated DNS configuration based on DNSPolicy.
   */
  dns_config?: IoK8SApiCoreV1PodDNSConfig;
  /**
   * HostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts file if specified. This is only valid for non-hostNetwork pods.
   */
  host_aliases?: IoK8SApiCoreV1HostAlias[];
  /**
   * A list of node selector terms.
   */
  node_selector?: IoK8SApiCoreV1NodeSelectorTerm[];
  steps?: StepKubernetes[];
  volumes?: Volumes;
  services?: Services;
  image_pull_secrets?: string[];
  /**
   * The name of the service account to use when running the kubernetes pipeline
   */
  service_account_name?: string;
  concurrency?: Concurrency;
  kind?: unknown;
  name?: unknown;
  platform?: unknown;
  workspace?: unknown;
  clone?: unknown;
  trigger?: unknown;
  depends_on?: unknown;
}
/**
 * ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.
 */
export interface IoK8SApimachineryPkgApisMetaV1ObjectMeta {
  /**
   * Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: http://kubernetes.io/docs/user-guide/annotations
   */
  annotations?: {
    [k: string]: string | undefined;
  };
  /**
   * The name of the cluster which the object belongs to. This is used to distinguish resources with same name and namespace in different clusters. This field is not set anywhere right now and apiserver is going to ignore it if set in create or update request.
   */
  clusterName?: string;
  /**
   * CreationTimestamp is a timestamp representing the server time when this object was created. It is not guaranteed to be set in happens-before order across separate operations. Clients may not set this value. It is represented in RFC3339 form and is in UTC.
   *
   * Populated by the system. Read-only. Null for lists. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata
   */
  creationTimestamp?: string;
  /**
   * Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.
   */
  deletionGracePeriodSeconds?: number;
  /**
   * DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This field is set by the server when a graceful deletion is requested by the user, and is not directly settable by a client. The resource is expected to be deleted (no longer visible from resource lists, and not reachable by name) after the time in this field, once the finalizers list is empty. As long as the finalizers list contains items, deletion is blocked. Once the deletionTimestamp is set, this value may not be unset or be set further into the future, although it may be shortened or the resource may be deleted prior to this time. For example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react by sending a graceful termination signal to the containers in the pod. After that 30 seconds, the Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup, remove the pod from the API. In the presence of network partitions, this object may still exist after this timestamp, until an administrator or automated process can determine the resource is fully terminated. If not set, graceful deletion of the object has not been requested.
   *
   * Populated by the system when a graceful deletion is requested. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata
   */
  deletionTimestamp?: string;
  /**
   * Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.
   */
  finalizers?: string[];
  /**
   * GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.
   *
   * If this field is specified and the generated name exists, the server will NOT return a 409 - instead, it will either return 201 Created or 500 with Reason ServerTimeout indicating a unique name could not be found in the time allotted, and the client should retry (optionally after the time indicated in the Retry-After header).
   *
   * Applied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency
   */
  generateName?: string;
  /**
   * A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.
   */
  generation?: number;
  /**
   * Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: http://kubernetes.io/docs/user-guide/labels
   */
  labels?: {
    [k: string]: string | undefined;
  };
  /**
   * ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like "ci-cd". The set of fields is always in the version that the workflow used when modifying the object.
   */
  managedFields?: IoK8SApimachineryPkgApisMetaV1ManagedFieldsEntry[];
  /**
   * Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: http://kubernetes.io/docs/user-guide/identifiers#names
   */
  name?: string;
  /**
   * Namespace defines the space within each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.
   *
   * Must be a DNS_LABEL. Cannot be updated. More info: http://kubernetes.io/docs/user-guide/namespaces
   */
  namespace?: string;
  /**
   * List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.
   */
  ownerReferences?: IoK8SApimachineryPkgApisMetaV1OwnerReference[];
  /**
   * An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.
   *
   * Populated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency
   */
  resourceVersion?: string;
  /**
   * SelfLink is a URL representing this object. Populated by the system. Read-only.
   *
   * DEPRECATED Kubernetes will stop propagating this field in 1.20 release and the field is planned to be removed in 1.21 release.
   */
  selfLink?: string;
  /**
   * UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.
   *
   * Populated by the system. Read-only. More info: http://kubernetes.io/docs/user-guide/identifiers#uids
   */
  uid?: string;
  [k: string]: unknown | undefined;
}
/**
 * ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.
 */
export interface IoK8SApimachineryPkgApisMetaV1ManagedFieldsEntry {
  /**
   * APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.
   */
  apiVersion?: string;
  /**
   * FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"
   */
  fieldsType?: string;
  /**
   * FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.
   */
  fieldsV1?: IoK8SApimachineryPkgApisMetaV1FieldsV1;
  /**
   * Manager is an identifier of the workflow managing these fields.
   */
  manager?: string;
  /**
   * Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.
   */
  operation?: string;
  /**
   * Time is timestamp of when these fields were set. It should always be empty if Operation is 'Apply'
   */
  time?: string;
  [k: string]: unknown | undefined;
}
/**
 * FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.
 *
 * Each key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.
 *
 * The exact format is defined in sigs.k8s.io/structured-merge-diff
 */
export interface IoK8SApimachineryPkgApisMetaV1FieldsV1 {
  [k: string]: unknown | undefined;
}
/**
 * OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.
 */
export interface IoK8SApimachineryPkgApisMetaV1OwnerReference {
  /**
   * API version of the referent.
   */
  apiVersion: string;
  /**
   * If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.
   */
  blockOwnerDeletion?: boolean;
  /**
   * If true, this reference points to the managing controller.
   */
  controller?: boolean;
  /**
   * Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds
   */
  kind: string;
  /**
   * Name of the referent. More info: http://kubernetes.io/docs/user-guide/identifiers#names
   */
  name: string;
  /**
   * UID of the referent. More info: http://kubernetes.io/docs/user-guide/identifiers#uids
   */
  uid: string;
  [k: string]: unknown | undefined;
}
/**
 * The pod this Toleration is attached to tolerates any taint that matches the triple <key,value,effect> using the matching operator <operator>.
 */
export interface IoK8SApiCoreV1Toleration {
  /**
   * Effect indicates the taint effect to match. Empty means match all taint effects. When specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.
   */
  effect?: string;
  /**
   * Key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys.
   */
  key?: string;
  /**
   * Operator represents a key's relationship to the value. Valid operators are Exists and Equal. Defaults to Equal. Exists is equivalent to wildcard for value, so that a pod can tolerate all taints of a particular category.
   */
  operator?: string;
  /**
   * TolerationSeconds represents the period of time the toleration (which must be of effect NoExecute, otherwise this field is ignored) tolerates the taint. By default, it is not set, which means tolerate the taint forever (do not evict). Zero and negative values will be treated as 0 (evict immediately) by the system.
   */
  tolerationSeconds?: number;
  /**
   * Value is the taint value the toleration matches to. If the operator is Exists, the value should be empty, otherwise just a regular string.
   */
  value?: string;
  [k: string]: unknown | undefined;
}
/**
 * PodDNSConfig defines the DNS parameters of a pod in addition to those generated from DNSPolicy.
 */
export interface IoK8SApiCoreV1PodDNSConfig {
  /**
   * A list of DNS name server IP addresses. This will be appended to the base nameservers generated from DNSPolicy. Duplicated nameservers will be removed.
   */
  nameservers?: string[];
  /**
   * A list of DNS resolver options. This will be merged with the base options generated from DNSPolicy. Duplicated entries will be removed. Resolution options given in Options will override those that appear in the base DNSPolicy.
   */
  options?: IoK8SApiCoreV1PodDNSConfigOption[];
  /**
   * A list of DNS search domains for host-name lookup. This will be appended to the base search paths generated from DNSPolicy. Duplicated search paths will be removed.
   */
  searches?: string[];
  [k: string]: unknown | undefined;
}
/**
 * PodDNSConfigOption defines DNS resolver options of a pod.
 */
export interface IoK8SApiCoreV1PodDNSConfigOption {
  /**
   * Required.
   */
  name?: string;
  value?: string;
  [k: string]: unknown | undefined;
}
/**
 * HostAlias holds the mapping between IP and hostnames that will be injected as an entry in the pod's hosts file.
 */
export interface IoK8SApiCoreV1HostAlias {
  /**
   * Hostnames for the above IP address.
   */
  hostnames?: string[];
  /**
   * IP address of the host file entry.
   */
  ip?: string;
  [k: string]: unknown | undefined;
}
/**
 * A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.
 */
export interface IoK8SApiCoreV1NodeSelectorTerm {
  /**
   * A list of node selector requirements by node's labels.
   */
  matchExpressions?: IoK8SApiCoreV1NodeSelectorRequirement[];
  /**
   * A list of node selector requirements by node's fields.
   */
  matchFields?: IoK8SApiCoreV1NodeSelectorRequirement[];
  [k: string]: unknown | undefined;
}
/**
 * A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.
 */
export interface IoK8SApiCoreV1NodeSelectorRequirement {
  /**
   * The label key that the selector applies to.
   */
  key: string;
  /**
   * Represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.
   */
  operator: string;
  /**
   * An array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.
   */
  values?: string[];
  [k: string]: unknown | undefined;
}
/**
 * ResourceRequirements describes the compute resource requirements.
 */
export interface IoK8SApiCoreV1ResourceRequirements {
  /**
   * Limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-compute-resources-container/
   */
  limits?: {
    [k: string]: string | number | undefined;
  };
  /**
   * Requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. More info: https://kubernetes.io/docs/concepts/configuration/manage-compute-resources-container/
   */
  requests?: {
    [k: string]: string | number | undefined;
  };
  [k: string]: unknown | undefined;
}
export interface PipelineExec {
  type?: 'exec';
  steps?: StepExec[];
  node?: Node;
  concurrency?: Concurrency;
  kind?: unknown;
  name?: unknown;
  platform?: unknown;
  workspace?: unknown;
  clone?: unknown;
  trigger?: unknown;
  depends_on?: unknown;
}
export interface PipelineSsh {
  type?: 'ssh';
  steps?: StepSsh[];
  server: {
    host: StringOrSecret;
    user: StringOrSecret;
    password?: StringOrSecret;
    ssh_key?: StringOrSecret;
    [k: string]: unknown | undefined;
  };
  concurrency?: Concurrency;
  kind?: unknown;
  name?: unknown;
  platform?: unknown;
  workspace?: unknown;
  clone?: unknown;
  trigger?: unknown;
  depends_on?: unknown;
}
export interface PipelineDigitalocean {
  type?: 'digitalocean';
  token: StringOrSecret;
  steps?: StepDigitalocean[];
  concurrency?: Concurrency;
  kind?: unknown;
  name?: unknown;
  platform?: unknown;
  workspace?: unknown;
  clone?: unknown;
  trigger?: unknown;
  depends_on?: unknown;
}
export interface PipelineMacstadium {
  type?: 'macstadium';
  steps?: StepMacstadium[];
  kind?: unknown;
  name?: unknown;
  platform?: unknown;
  workspace?: unknown;
  clone?: unknown;
  trigger?: unknown;
  depends_on?: unknown;
}
export interface PipelineVm {
  type?: 'vm';
  environment?: Environment;
  pool?: {
    use?: NonEmptyString;
    [k: string]: unknown | undefined;
  };
  steps?: StepDocker[];
  volumes?: Volumes;
  services?: Services;
  image_pull_secrets?: string[];
  node?: Node;
  concurrency?: Concurrency;
  kind?: unknown;
  name?: unknown;
  platform?: unknown;
  workspace?: unknown;
  clone?: unknown;
  trigger?: unknown;
  depends_on?: unknown;
}
