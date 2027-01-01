/* eslint-disable */

export type MethodOfTheIncomingRequestToMatchTheRoute = Method | Method[];
export type Method = 'GET' | 'HEAD' | 'POST' | 'PATCH' | 'PUT' | 'DELETE' | 'OPTIONS';
export type WhetherThePageCacheSkipsTheRoute = boolean | 'TRUE';

export interface JSONSchemaForDrupalRoutingFile {
  /**
   * List of callbacks to provide routes
   */
  route_callbacks?: string[];
  [k: string]:
    | {
        /**
         * Route path
         */
        path?: string;
        /**
         * Name of the route that this route is an alias of
         *
         * Requires Drupal 11.2.
         */
        alias?: string;
        deprecated?: DeprecationNoticeForAnAlias;
        defaults?: DefaultRouteParameters;
        requirements?: ListOfRequirementsThatMakesASpecificRouteOnlyMatchUnderSpecificConditions;
        methods?: MethodOfTheIncomingRequestToMatchTheRoute;
        /**
         * Scheme to use in the URLs that are generated for the route
         */
        schemes?: string | string[];
        /**
         * Host pattern of the incoming request to match the route
         */
        host?: string;
        options?: AdditionalRouteOptions;
      }
    | string[]
    | undefined;
}
/**
 * Requires Drupal 11.2.
 */
export interface DeprecationNoticeForAnAlias {
  /**
   * The package that deprecates the route
   */
  package: string;
  /**
   * The version of the package that deprecates the route
   */
  version: string;
  /**
   * The deprecation message, which has to contain %alias_id%
   */
  message?: string;
  [k: string]: unknown | undefined;
}
export interface DefaultRouteParameters {
  /**
   * A controller to execute when the route is matched
   */
  _controller?: string;
  _form?: string;
  _title?: string;
  _title_callback?: string;
  _access?: string;
  _entity_list?: string;
  _entity_form?: string;
  _entity_view?: string;
  [k: string]: unknown | undefined;
}
export interface ListOfRequirementsThatMakesASpecificRouteOnlyMatchUnderSpecificConditions {
  _access?: string;
  _custom_access?: string;
  _format?: string;
  _entity_access?: string;
  _entity_create_access?: string;
  _entity_delete_multiple_access?: string;
  _module_dependencies?: string;
  _csrf_token?: string;
  _user_is_logged_in?: string;
  _access_theme?: string;
  _permission?: string;
  [k: string]: unknown | undefined;
}
export interface AdditionalRouteOptions {
  no_cache?: WhetherThePageCacheSkipsTheRoute;
  _admin_route?: boolean;
  _no_path?: boolean;
  _maintenance_access?: boolean;
  _node_operation_route?: boolean;
  parameters?: {
    [k: string]: unknown | undefined;
  };
  _auth?: string[];
  [k: string]: unknown | undefined;
}
