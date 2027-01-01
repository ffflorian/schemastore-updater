/* eslint-disable */

export type MinecraftDataPackTemplatePoolElementsElementType =
  | 'minecraft:empty_pool_element'
  | 'minecraft:feature_pool_element'
  | 'minecraft:list_pool_element'
  | 'minecraft:legacy_single_pool_element'
  | 'minecraft:single_pool_element';
export type Projection = 'rigid' | 'terrain_matching';
/**
 * The namespaced ID of a processor if this is a string.
 */
export type MinecraftDataPackTemplatePoolElementsElementProcessors =
  | string
  | {
      processors?: MinecraftDataPackTemplatePoolElementsElementProcessors1;
      [k: string]: unknown | undefined;
    };
/**
 * A list of processors to use.
 */
export type MinecraftDataPackTemplatePoolElementsElementProcessors1 = Processor[];
export type ElementElementsElementType =
  | 'minecraft:empty_pool_element'
  | 'minecraft:list_pool_element'
  | 'minecraft:legacy_single_pool_element'
  | 'minecraft:single_pool_element';
/**
 * The namespaced ID of a processor if this is a string.
 */
export type ElementElementsElementProcessors =
  | string
  | {
      processors?: ElementElementsElementProcessors1;
      [k: string]: unknown | undefined;
    };
/**
 * A list of processors to use.
 */
export type ElementElementsElementProcessors1 = Processor[];
/**
 * A list of structures to choose from.
 */
export type ElementElements = ElementElementsElement[];
/**
 * A list of structures to choose from.
 */
export type MinecraftDataPackTemplatePoolElements = ElementsElementsElement[];

/**
 * Configuration file defining a template pool for a data pack for Minecraft.
 */
export interface MinecraftDataPackTemplatePool {
  /**
   * The namespaced ID of the pool.
   */
  name?: string;
  /**
   * Can set to another template pool, which generates when the original pool cannot generate at the end of all layers.
   */
  fallback?: string;
  elements?: MinecraftDataPackTemplatePoolElements;
  [k: string]: unknown | undefined;
}
export interface ElementsElementsElement {
  /**
   * How likely this element is to be chosen when using this pool.
   */
  weight?: number;
  element?: ElementElement;
  [k: string]: unknown | undefined;
}
/**
 * The properties of this element.
 */
export interface ElementElement {
  element_type?: MinecraftDataPackTemplatePoolElementsElementType;
  /**
   * The namespaced id of the feature.
   */
  feature?: string;
  /**
   * The namespaced id of the structure to place.
   */
  location?: string;
  projection?: Projection;
  processors?: MinecraftDataPackTemplatePoolElementsElementProcessors;
  elements?: ElementElements;
  [k: string]: unknown | undefined;
}
export interface Processor {
  /**
   * The namespaced id of the processor to use.
   */
  processor_type?: string;
  [k: string]: unknown | undefined;
}
export interface ElementElementsElement {
  weight?: unknown;
  /**
   * The namespaced id of the structure to place.
   */
  location?: string;
  projection?: Projection;
  element_type?: ElementElementsElementType;
  processors?: ElementElementsElementProcessors;
  [k: string]: unknown | undefined;
}
