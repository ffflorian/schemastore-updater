/* eslint-disable */

/**
 * Shorthand for an alias to another service, e.g. '@some.service.id'.
 */
export type DrupalServiceAliasShorthand = string;
/**
 * A service defined only by the file's _defaults, e.g. with autowiring, written as '~'.
 */
export type DrupalServiceWithDefaultsShorthand = null;
export type BehaviorWhenTheDecoratedServiceDoesNotExist = 'exception' | 'ignore' | 'null';
/**
 * Positional arguments as a list, or named arguments as a map of '$parameterName: value'.
 */
export type ServiceArguments =
  | unknown[]
  | {
      [k: string]: unknown | undefined;
    };
export type ListOfTagsTellDrupalThatYourServiceCanBeProcessedInSomeSpecialWay = {
  name?: string;
  call?: string;
  alias?: string;
  required?: boolean;
  tag?: string;
  priority?: number;
  default_backend?: string;
  responder?: boolean;
  format?: string;
  applies_to?: string;
  provider_id?: string;
  needs_incoming_request?: boolean;
  scheme?: string;
  [k: string]: unknown | undefined;
}[];

export interface JSONSchemaForDrupalServicesFile {
  parameters?: ServiceParameters;
  services?: {
    [k: string]: DrupalServiceAliasShorthand | DrupalServiceWithDefaultsShorthand | DrupalServices | undefined;
  };
}
export interface ServiceParameters {
  [k: string]: unknown | undefined;
}
export interface DrupalServices {
  /**
   * Service class
   */
  class?: string;
  /**
   * Parent service to extend
   */
  parent?: string;
  /**
   * A factory to create the object
   */
  factory?: string | unknown[];
  /**
   * Service name to decorate
   */
  decorates?: string;
  /**
   * Priority of this decorator relative to others decorating the same service
   */
  decoration_priority?: number;
  /**
   * Overrides the default '<id>.inner' name for the decorated inner service
   */
  decoration_inner_name?: string;
  decoration_on_invalid?: BehaviorWhenTheDecoratedServiceDoesNotExist;
  /**
   * A flag indicating that the service is deprecated
   */
  deprecated?: string;
  /**
   * Lazy service instantiation
   */
  lazy?: boolean;
  /**
   * Shared service
   */
  shared?: boolean;
  /**
   * Abstract service
   */
  abstract?: boolean;
  /**
   * A flag indication that the service cannot be accessed directly from the container object
   */
  public?: boolean;
  /**
   * A shortcut to access some services
   */
  alias?: string;
  arguments?: ServiceArguments;
  /**
   * A callable to configure a service after its instantiation
   */
  configurator?: string[];
  /**
   * Service dependencies can be autowired
   */
  autowire?: boolean;
  /**
   * Service handler can be automatically configured
   */
  autoconfigure?: boolean;
  tags?: ListOfTagsTellDrupalThatYourServiceCanBeProcessedInSomeSpecialWay;
  /**
   * Methods to set optional dependencies
   */
  calls?: unknown[];
}
