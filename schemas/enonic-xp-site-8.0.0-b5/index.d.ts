/* eslint-disable */

export type ControllerMapping = {
  service?: string;
  controller?: string;
  filter?: string;
  pattern?: string;
  invertPattern?: boolean;
  match?: string;
  order?: number;
} & (
  | {
      controller?: never;
    }
  | {
      filter?: never;
    }
);

/**
 * YAML descriptor for Enonic XP Sites.
 * https://developer.enonic.com/docs/code/stable/sites
 */
export interface EnonicXpSite800B5 {
  kind: 'Site';
  processors?: Processor[];
  mappings?: ControllerMapping[];
  apis?: string[];
  config?: GenericValueDef;
}
export interface Processor {
  name: string;
  order?: number;
}
export interface GenericValueDef {
  [k: string]: unknown | undefined;
}
