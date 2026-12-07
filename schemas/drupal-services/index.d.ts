/* eslint-disable */

/**
 * Shorthand for an alias to another service, e.g. '@some.service.id'.
 */
export type DrupalServiceAliasShorthand = string;
/**
 * A service defined only by the file's _defaults, e.g. with autowiring, written as '~'.
 */
export type DrupalServiceWithDefaultsShorthand = null;
export type ServiceClass = string;
export type ParentServiceToExtend = string;
export type AFactoryToCreateTheObject = string | unknown[];
export type ServiceNameToDecorate = string;
export type PriorityOfThisDecoratorRelativeToOthersDecoratingTheSameService = number;
export type OverridesTheDefaultIdInnerNameForTheDecoratedInnerService = string;
export type BehaviorWhenTheDecoratedServiceDoesNotExist = 'exception' | 'ignore' | 'null';
export type AFlagIndicatingThatTheServiceIsDeprecated = string;
export type LazyServiceInstantiation = boolean;
export type SharedService = boolean;
export type AbstractService = boolean;
export type AFlagIndicationThatTheServiceCannotBeAccessedDirectlyFromTheContainerObject = boolean;
export type AShortcutToAccessSomeServices = string;
/**
 * Positional arguments as a list, or named arguments as a map of '$parameterName: value'.
 */
export type ServiceArguments =
  | unknown[]
  | {
      [k: string]: unknown | undefined;
    };
export type ACallableToConfigureAServiceAfterItsInstantiation = string[];
export type ServiceDependenciesCanBeAutowired = boolean;
export type ServiceHandlerCanBeAutomaticallyConfigured = boolean;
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
export type MethodsToSetOptionalDependencies = unknown[];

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
  class?: ServiceClass;
  parent?: ParentServiceToExtend;
  factory?: AFactoryToCreateTheObject;
  decorates?: ServiceNameToDecorate;
  decoration_priority?: PriorityOfThisDecoratorRelativeToOthersDecoratingTheSameService;
  decoration_inner_name?: OverridesTheDefaultIdInnerNameForTheDecoratedInnerService;
  decoration_on_invalid?: BehaviorWhenTheDecoratedServiceDoesNotExist;
  deprecated?: AFlagIndicatingThatTheServiceIsDeprecated;
  lazy?: LazyServiceInstantiation;
  shared?: SharedService;
  abstract?: AbstractService;
  public?: AFlagIndicationThatTheServiceCannotBeAccessedDirectlyFromTheContainerObject;
  alias?: AShortcutToAccessSomeServices;
  arguments?: ServiceArguments;
  configurator?: ACallableToConfigureAServiceAfterItsInstantiation;
  autowire?: ServiceDependenciesCanBeAutowired;
  autoconfigure?: ServiceHandlerCanBeAutomaticallyConfigured;
  tags?: ListOfTagsTellDrupalThatYourServiceCanBeProcessedInSomeSpecialWay;
  calls?: MethodsToSetOptionalDependencies;
}
