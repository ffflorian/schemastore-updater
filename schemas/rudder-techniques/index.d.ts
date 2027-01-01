/* eslint-disable */

export type Uuid = string;
/**
 * Technique parameter type, only 'multiline-string' is currently supported for techniques visible in the technique editor
 */
export type TechniqueParameterType =
  | null
  | 'string'
  | 'multiline-string'
  | 'json'
  | 'yaml'
  | 'boolean'
  | 'mail'
  | 'ip'
  | 'ipv4'
  | 'ipv6'
  | 'integer'
  | 'size-b'
  | 'size-kb'
  | 'size-mb'
  | 'size-gb'
  | 'size-tb'
  | 'permissions'
  | 'shared-file'
  | 'password';
export type TechniqueParameterPasswordHashesConstraint = (
  | null
  | 'pre-hashed'
  | 'plain'
  | 'unix-crypt-des'
  | 'md5'
  | 'sha1'
  | 'sha256'
  | 'sha512'
  | 'md5-crypt'
  | 'sha256-crypt'
  | 'sha512-crypt'
  | 'md5-crypt-aix'
  | 'sha256-crypt-aix'
  | 'sha512-crypt-aix'
)[];
export type TechniqueParameterSelectConstraint = {
  name?: string;
  value: string;
  [k: string]: unknown | undefined;
}[];
/**
 * List of the technique parameters
 */
export type Params = TechniqueParameter[];
/**
 * List of block or method calls, can not be empty
 */
export type Items = [BlockOrMethodCall, ...BlockOrMethodCall[]];
export type BlockOrMethodCall =
  | (BlockCall & {
      method?: never;
      params?: never;
    })
  | (MethodCall & {
      items?: never;
    });
export type PolicyMode = 'audit' | 'enforce' | 'none';
export type BlockReportingMode =
  | {
      mode: 'worst-case-weighted-one' | 'worst-case-weighted-sum' | 'disabled' | 'enabled' | 'weighted';
    }
  | {
      id: Uuid;
      mode: 'focus';
    };

/**
 * A Rudder technique
 */
export interface RudderTechnique {
  /**
   * technique format
   */
  format?: number;
  /**
   * Technique, must match the '^[a-zA-Z0-9_]+$' pattern
   *
   * @default "my_technique"
   */
  id: string;
  /**
   * Human readable technique name
   *
   * @default "My new technique"
   */
  name: string;
  /**
   * Single line description of what the technique does
   */
  description?: string;
  /**
   * Technique documentation in Markdown format
   */
  documentation?: string;
  /**
   * Optional key-value metadata
   */
  tags?: Tags;
  params?: Params;
  /**
   * Rudder category to put the technique in
   */
  category?: string;
  /**
   * Technique version in the 'X.Y' format
   *
   * @default "1.0"
   */
  version: string;
  items: Items;
}
export interface Tags {
  [k: string]: unknown | undefined;
}
export interface TechniqueParameter {
  /**
   * UUID identifying the parameter
   */
  id?: Uuid;
  /**
   * technique parameter description
   *
   * Technique parameter description
   */
  description?: string;
  /**
   * technique parameter documentation
   *
   * Technique parameter documentation, nor in Markdown format
   */
  documentation?: string;
  /**
   * technique parameter name
   *
   * Technique parameter name, must match the '^[a-zA-Z0-9_]+$' pattern
   */
  name: string;
  type?: TechniqueParameterType;
  /**
   * technique parameter default value
   *
   * Default value of the parameter
   */
  default?: string | boolean | number;
  constraints?: TechniqueParameterConstraint;
}
/**
 * Additional checks on the parameter value when directives are computed
 */
export interface TechniqueParameterConstraint {
  /**
   * technique parameter allow empty constraint
   */
  allow_empty?: boolean;
  password_hashes?: TechniqueParameterPasswordHashesConstraint;
  regex?: TechniqueParameterRegexConstraint;
  select?: TechniqueParameterSelectConstraint;
}
export interface TechniqueParameterRegexConstraint {
  /**
   * technique parameter regex constraint pattern
   */
  value: string;
  /**
   * technique parameter regex constraint error message
   */
  error_message?: string;
  [k: string]: unknown | undefined;
}
export interface BlockCall {
  items: BlockOrMethodCall[];
  /**
   * Block call name
   */
  name?: string;
  id?: Uuid;
  tags?: Tags;
  policy_mode_override?: PolicyMode;
  /**
   * block call condition
   */
  condition?: string | boolean;
  reporting?: BlockReportingMode;
}
export interface MethodCall {
  /**
   * method call name
   */
  name?: string;
  /**
   * name of the method to call
   */
  method: string;
  params: TechniqueParams;
  id?: Uuid;
  tags?: Tags;
  policy_mode_override?: PolicyMode;
  /**
   * Method call optional condition
   */
  condition?: string | boolean;
  reporting?: MethodReportingMode;
}
/**
 * parameters passed to the method
 */
export interface TechniqueParams {
  [k: string]: unknown | undefined;
}
export interface MethodReportingMode {
  mode?: 'disabled' | 'enabled';
  [k: string]: unknown | undefined;
}
