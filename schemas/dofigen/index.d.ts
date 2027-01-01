/* eslint-disable */

/**
 * Dofigen is a Dockerfile generator using a simplified description in YAML or JSON format
 */
export type Dofigen = {
  arg?: HashMapPatchStringString | null;
  bind?: VecDeepPatchParsableStruct_Bind | null;
  builders?: HashMapDeepPatchStringStage | null;
  cache?: VecDeepPatchParsableStruct_Cache | null;
  cmd?: VecPatchString | null;
  context?: VecPatchString | null;
  copy?: VecDeepPatchParsableStruct_CopyResourcePatch | null;
  entrypoint?: VecPatchString | null;
  env?: HashMapPatchStringString | null;
  expose?: VecDeepPatchParsableStruct_Port | null;
  extend?: OneOrManyResource;
  globalArg?: HashMapPatchStringString | null;
  healthcheck?: Healthcheck | null;
  ignore?: VecPatchString | null;
  label?: NestedMap | null;
  /**
   * @default null
   */
  network?: Network | null;
  root?: Run | null;
  run?: VecPatchString | null;
  secret?: VecDeepPatchSecret | null;
  /**
   * @default null
   */
  security?: Security | null;
  shell?: VecPatchString | null;
  ssh?: VecDeepPatchSsh | null;
  tmpfs?: VecDeepPatchParsableStruct_TmpFs | null;
  user?: ParsableStructUser | null;
  volume?: VecPatchString | null;
  /**
   * @default null
   */
  workdir?: string | null;
  [k: string]: unknown | undefined;
};
export type VecDeepPatchParsableStruct_Bind =
  | ParsableStructBind
  | ParsableStructBind[]
  | {
      '+'?: ParsableStructBind[];
      [k: `${string}_${string}`]: ParsableStructBind[] | undefined;
      /**
       * This interface was referenced by `VecDeepPatchParsableStruct_Bind`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecDeepPatchParsableStruct_Bind`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: ParsableStructBind[] | ParsableStructBind | undefined;
    };
/**
 * This interface was referenced by `VecDeepPatchParsableStruct_Bind`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 *
 * This interface was referenced by `VecDeepPatchParsableStruct_Bind`'s JSON-Schema definition
 * via the `patternProperty` "^\d+<$".
 */
export type ParsableStructBind = Bind | string;
export type Bind = {
  /**
   * @default null
   */
  readwrite?: boolean | null;
  /**
   * @default null
   */
  source?: string | null;
  /**
   * @default null
   */
  target?: string | null;
  [k: string]: unknown | undefined;
};
export type Stage = {
  arg?: HashMapPatchStringString | null;
  bind?: VecDeepPatchParsableStruct_Bind | null;
  cache?: VecDeepPatchParsableStruct_Cache | null;
  copy?: VecDeepPatchParsableStruct_CopyResourcePatch | null;
  env?: HashMapPatchStringString | null;
  label?: NestedMap | null;
  /**
   * @default null
   */
  network?: Network | null;
  root?: Run | null;
  run?: VecPatchString | null;
  secret?: VecDeepPatchSecret | null;
  /**
   * @default null
   */
  security?: Security | null;
  shell?: VecPatchString | null;
  ssh?: VecDeepPatchSsh | null;
  tmpfs?: VecDeepPatchParsableStruct_TmpFs | null;
  user?: ParsableStructUser | null;
  /**
   * @default null
   */
  workdir?: string | null;
  [k: string]: unknown | undefined;
};
export type VecDeepPatchParsableStruct_Cache =
  | ParsableStructCache
  | ParsableStructCache[]
  | {
      '+'?: ParsableStructCache[];
      [k: `${string}_${string}`]: ParsableStructCache[] | undefined;
      /**
       * This interface was referenced by `VecDeepPatchParsableStruct_Cache`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecDeepPatchParsableStruct_Cache`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: ParsableStructCache[] | ParsableStructCache | undefined;
    };
/**
 * This interface was referenced by `VecDeepPatchParsableStruct_Cache`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 *
 * This interface was referenced by `VecDeepPatchParsableStruct_Cache`'s JSON-Schema definition
 * via the `patternProperty` "^\d+<$".
 */
export type ParsableStructCache = Cache | string;
export type Cache = {
  /**
   * @default null
   */
  chmod?: string | number | null;
  chown?: User | null;
  /**
   * @default null
   */
  id?: string | null;
  /**
   * @default null
   */
  readonly?: boolean | null;
  /**
   * @default null
   */
  sharing?: CacheSharing | null;
  /**
   * @default null
   */
  source?: string | null;
  /**
   * @default null
   */
  target?: string | null;
  [k: string]: unknown | undefined;
};
/**
 * Represents a cache sharing strategy
 */
export type CacheSharing = 'shared' | 'private' | 'locked';
export type VecDeepPatchParsableStruct_CopyResourcePatch =
  | ParsableStructCopyResourcePatch
  | ParsableStructCopyResourcePatch[]
  | {
      '+'?: ParsableStructCopyResourcePatch[];
      [k: `${string}_${string}`]: ParsableStructCopyResourcePatch[] | undefined;
      /**
       * This interface was referenced by `VecDeepPatchParsableStruct_CopyResourcePatch`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecDeepPatchParsableStruct_CopyResourcePatch`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: ParsableStructCopyResourcePatch[] | ParsableStructCopyResourcePatch | undefined;
    };
/**
 * This interface was referenced by `VecDeepPatchParsableStruct_CopyResourcePatch`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 *
 * This interface was referenced by `VecDeepPatchParsableStruct_CopyResourcePatch`'s JSON-Schema definition
 * via the `patternProperty` "^\d+<$".
 */
export type ParsableStructCopyResourcePatch = CopyResourcePatch | string;
export type CopyResourcePatch =
  | (Copy & {
      checksum?: never;
      content?: never;
      files?: never;
      keepGitDir?: never;
      repo?: never;
      substitute?: never;
      unpack?: never;
    })
  | (CopyContent & {
      checksum?: never;
      exclude?: never;
      files?: never;
      fromBuilder?: never;
      fromContext?: never;
      fromImage?: never;
      keepGitDir?: never;
      parents?: never;
      paths?: never;
      repo?: never;
      unpack?: never;
    })
  | (AddGitRepo & {
      content?: never;
      files?: never;
      fromBuilder?: never;
      fromContext?: never;
      fromImage?: never;
      parents?: never;
      paths?: never;
      substitute?: never;
      unpack?: never;
    })
  | (Add & {
      content?: never;
      exclude?: never;
      fromBuilder?: never;
      fromContext?: never;
      fromImage?: never;
      keepGitDir?: never;
      parents?: never;
      paths?: never;
      repo?: never;
      substitute?: never;
    })
  | CopyOptions;
export type Copy = {
  /**
   * @default null
   */
  chmod?: string | number | null;
  chown?: User | null;
  exclude?: VecPatchString | null;
  fromBuilder?: unknown;
  fromContext?: unknown;
  fromImage?: unknown;
  /**
   * @default null
   */
  link?: boolean | null;
  /**
   * @default null
   */
  parents?: boolean | null;
  paths?: VecPatchString | null;
  /**
   * @default null
   */
  target?: string | null;
};
export type VecPatchString =
  | string
  | string[]
  | {
      '+'?: string[];
      [k: `${string}_${string}`]: string[] | undefined;
      /**
       * This interface was referenced by `VecPatchString`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecPatchString`'s JSON-Schema definition
       * via the `patternProperty` "^\d+$".
       *
       * This interface was referenced by `VecPatchString`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: string[] | string | undefined;
    };
export type VecPatchResource =
  | Resource
  | Resource[]
  | {
      '+'?: Resource[];
      [k: `${string}_${string}`]: Resource[] | undefined;
      /**
       * This interface was referenced by `VecPatchResource`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecPatchResource`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: Resource[] | Resource | undefined;
    };
/**
 * Represents a resource
 *
 * This interface was referenced by `VecPatchResource`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 */
export type Resource = string;
export type NestedMapValue = string | NestedMap | null;
/**
 * Represents a network configuration
 */
export type Network =
  /**
   * Run in the default network.
   */
  | 'default'
  /**
   * Run with no network access.
   */
  | 'none'
  /**
   * Run in the host's network environment.
   */
  | 'host';
export type VecDeepPatchSecret =
  | Secret
  | Secret[]
  | {
      '+'?: Secret[];
      [k: `${string}_${string}`]: Secret[] | undefined;
      /**
       * This interface was referenced by `VecDeepPatchSecret`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecDeepPatchSecret`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: Secret[] | Secret | undefined;
    };
/**
 * Represents a security mode
 */
export type Security = 'sandbox' | 'insecure';
export type VecDeepPatchSsh =
  | Ssh
  | Ssh[]
  | {
      '+'?: Ssh[];
      [k: `${string}_${string}`]: Ssh[] | undefined;
      /**
       * This interface was referenced by `VecDeepPatchSsh`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecDeepPatchSsh`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: Ssh[] | Ssh | undefined;
    };
export type VecDeepPatchParsableStruct_TmpFs =
  | ParsableStructTmpFs
  | ParsableStructTmpFs[]
  | {
      '+'?: ParsableStructTmpFs[];
      [k: `${string}_${string}`]: ParsableStructTmpFs[] | undefined;
      /**
       * This interface was referenced by `VecDeepPatchParsableStruct_TmpFs`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecDeepPatchParsableStruct_TmpFs`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: ParsableStructTmpFs[] | ParsableStructTmpFs | undefined;
    };
/**
 * This interface was referenced by `VecDeepPatchParsableStruct_TmpFs`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 *
 * This interface was referenced by `VecDeepPatchParsableStruct_TmpFs`'s JSON-Schema definition
 * via the `patternProperty` "^\d+<$".
 */
export type ParsableStructTmpFs = TmpFs | string;
export type ParsableStructUser = User | string;
export type VecDeepPatchParsableStruct_Port =
  | ParsableStructPort
  | ParsableStructPort[]
  | {
      '+'?: ParsableStructPort[];
      [k: `${string}_${string}`]: ParsableStructPort[] | undefined;
      /**
       * This interface was referenced by `VecDeepPatchParsableStruct_Port`'s JSON-Schema definition
       * via the `patternProperty` "^\+\d+$".
       *
       * This interface was referenced by `VecDeepPatchParsableStruct_Port`'s JSON-Schema definition
       * via the `patternProperty` "^\d+\+$".
       */
      [k: string]: ParsableStructPort[] | ParsableStructPort | undefined;
    };
/**
 * This interface was referenced by `VecDeepPatchParsableStruct_Port`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 *
 * This interface was referenced by `VecDeepPatchParsableStruct_Port`'s JSON-Schema definition
 * via the `patternProperty` "^\d+<$".
 */
export type ParsableStructPort = Port | string;
/**
 * Represents a port protocol
 */
export type PortProtocol = 'tcp' | 'udp';
export type OneOrManyResource = Resource | Resource[];

export interface HashMapPatchStringString {
  /**
   * This interface was referenced by `HashMapPatchStringString`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: string | null | undefined;
}
export interface HashMapDeepPatchStringStage {
  /**
   * This interface was referenced by `HashMapDeepPatchStringStage`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: Stage | null | undefined;
}
export interface User {
  /**
   * @default null
   */
  group?: string | null;
  /**
   * @default null
   */
  user?: string | null;
}
export interface CopyContent {
  /**
   * @default null
   */
  chmod?: string | number | null;
  chown?: User | null;
  /**
   * @default null
   */
  content?: string | null;
  /**
   * @default null
   */
  link?: boolean | null;
  /**
   * @default null
   */
  substitute?: boolean | null;
  /**
   * @default null
   */
  target?: string | null;
}
export interface AddGitRepo {
  /**
   * @default null
   */
  checksum?: string | null;
  /**
   * @default null
   */
  chmod?: string | number | null;
  chown?: User | null;
  exclude?: VecPatchString | null;
  /**
   * @default null
   */
  keepGitDir?: boolean | null;
  /**
   * @default null
   */
  link?: boolean | null;
  /**
   * @default null
   */
  repo?: string | null;
  /**
   * @default null
   */
  target?: string | null;
}
export interface Add {
  /**
   * @default null
   */
  checksum?: string | null;
  /**
   * @default null
   */
  chmod?: string | number | null;
  chown?: User | null;
  files?: VecPatchResource | null;
  /**
   * @default null
   */
  link?: boolean | null;
  /**
   * @default null
   */
  target?: string | null;
  /**
   * @default null
   */
  unpack?: boolean | null;
}
export interface CopyOptions {
  /**
   * @default null
   */
  chmod?: string | number | null;
  chown?: User | null;
  exclude?: VecPatchString | null;
  /**
   * @default null
   */
  link?: boolean | null;
  /**
   * @default null
   */
  target?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * A multilevel key map
 */
export interface NestedMap {
  [k: string]: NestedMapValue | undefined;
}
export interface Run {
  bind?: VecDeepPatchParsableStruct_Bind | null;
  cache?: VecDeepPatchParsableStruct_Cache | null;
  /**
   * @default null
   */
  network?: Network | null;
  run?: VecPatchString | null;
  secret?: VecDeepPatchSecret | null;
  /**
   * @default null
   */
  security?: Security | null;
  shell?: VecPatchString | null;
  ssh?: VecDeepPatchSsh | null;
  tmpfs?: VecDeepPatchParsableStruct_TmpFs | null;
  [k: string]: unknown | undefined;
}
/**
 * This interface was referenced by `VecDeepPatchSecret`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 *
 * This interface was referenced by `VecDeepPatchSecret`'s JSON-Schema definition
 * via the `patternProperty` "^\d+<$".
 */
export interface Secret {
  /**
   * @default null
   */
  env?: string | null;
  /**
   * @default null
   */
  gid?: number | null;
  /**
   * @default null
   */
  id?: string | null;
  /**
   * @default null
   */
  mode?: string | null;
  /**
   * @default null
   */
  required?: boolean | null;
  /**
   * @default null
   */
  target?: string | null;
  /**
   * @default null
   */
  uid?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * This interface was referenced by `VecDeepPatchSsh`'s JSON-Schema definition
 * via the `patternProperty` "^\d+$".
 *
 * This interface was referenced by `VecDeepPatchSsh`'s JSON-Schema definition
 * via the `patternProperty` "^\d+<$".
 */
export interface Ssh {
  /**
   * @default null
   */
  gid?: number | null;
  /**
   * @default null
   */
  id?: string | null;
  /**
   * @default null
   */
  mode?: string | null;
  /**
   * @default null
   */
  required?: boolean | null;
  /**
   * @default null
   */
  target?: string | null;
  /**
   * @default null
   */
  uid?: number | null;
  [k: string]: unknown | undefined;
}
export interface TmpFs {
  /**
   * @default null
   */
  size?: string | null;
  /**
   * @default null
   */
  target?: string | null;
  [k: string]: unknown | undefined;
}
export interface Port {
  /**
   * @default null
   */
  port?: number | null;
  /**
   * @default null
   */
  protocol?: PortProtocol | null;
}
export interface Healthcheck {
  /**
   * @default null
   */
  cmd?: string | null;
  /**
   * @default null
   */
  interval?: string | null;
  /**
   * @default null
   */
  retries?: number | null;
  /**
   * @default null
   */
  start?: string | null;
  /**
   * @default null
   */
  timeout?: string | null;
}
