/* eslint-disable */

/**
 * Edition of the crate.
 */
export type Edition = '2015' | '2018' | '2021' | '2024';
/**
 * Crate dependencies.
 */
export type DepsDependencies = Dependencies[];
/**
 * The set of crates comprising the current project.
 */
export type Crates = Crate[];

export interface JSONSchemaForNonCargoBasedRustProjects {
  /**
   * Path to sysroot.
   */
  sysroot?: string;
  /**
   * Sysroot source
   *
   * Path to the directory with source code of sysroot crates.
   */
  sysroot_src?: string;
  crates: Crates;
  [k: string]: unknown | undefined;
}
export interface Crate {
  /**
   * Crate name used for display purposes, without affecting semantics.
   */
  display_name?: string;
  /**
   * Path to the root module of the crate.
   */
  root_module: string;
  edition: Edition;
  deps: DepsDependencies;
  /**
   * The crate's version
   */
  version?: string;
  /**
   * Whether this crate should be treated as a member of the current "workspace".
   */
  is_workspace_member?: boolean;
  source?: Source;
  /**
   * Configurations
   *
   * The set of cfgs activated for a given crate.
   */
  cfg?: string[];
  /**
   * Target triple for this crate.
   */
  target?: string;
  env?: EnvironmentVariables;
  /**
   * Whether the crate is a proc-macro crate.
   */
  is_proc_macro?: boolean;
  /**
   * Path to compiled proc-macro
   *
   * For proc-macro crates, path to compiled proc-macro (.so file).
   */
  proc_macro_dylib_path?: string;
  /**
   * URL to the source repository of the crate.
   */
  repository?: string;
  [k: string]: unknown | undefined;
}
export interface Dependencies {
  /**
   * Crate index
   *
   * Index of a crate in the `crates` array.
   */
  crate: number;
  /**
   * Name as should appear in the (implicit) `extern crate name` declaration.
   */
  name: string;
  [k: string]: unknown | undefined;
}
/**
 * (Super)set of `.rs` files comprising this crate.
 */
export interface Source {
  /**
   * Included directories
   */
  include_dirs: string[];
  /**
   * Excluded directories
   */
  exclude_dirs: string[];
  [k: string]: unknown | undefined;
}
/**
 * Environment variables, used for the `env!` macro
 */
export interface EnvironmentVariables {
  [k: string]: string | undefined;
}
