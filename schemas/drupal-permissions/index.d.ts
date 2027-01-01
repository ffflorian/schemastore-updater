/* eslint-disable */

export interface JSONSchemaForDrupalPermissionsFile {
  /**
   * List of permission callbacks
   *
   * Items: A callback that return array of permissions
   */
  permission_callbacks?: string[];
  [k: string]: PermissionDefinition | string[] | undefined;
}
export interface PermissionDefinition {
  /**
   * The human-readable name of the permission
   */
  title: string;
  /**
   * A description of what the permission does
   */
  description?: string;
  /**
   * Restrict access to this permission to trusted users
   *
   * This should be used for permissions that have inherent security risks across a variety of potential use cases (for example, the "administer filters" and "bypass node access" permissions provided by Drupal core).
   */
  'restrict access'?: boolean;
}
