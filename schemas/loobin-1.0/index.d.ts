/* eslint-disable */

export type Tactics = (
  | 'Reconnaissance'
  | 'Resource Development'
  | 'Initial Access'
  | 'Execution'
  | 'Persistence'
  | 'Privilege Escalation'
  | 'Defense Evasion'
  | 'Credential Access'
  | 'Discovery'
  | 'Lateral Movement'
  | 'Collection'
  | 'Exfiltration'
  | 'Command and Control'
  | 'Impact'
)[];
/**
 * A list of example use cases for the LOOBin
 */
export type ExampleUseCases = ExampleUseCase[];
/**
 * A list of detections for the LOOBin
 */
export type Detections = Detection[];
/**
 * A list of useful resources for the LOOBin
 */
export type ResourcesResource = Resource[];

/**
 * LOOBin base class
 */
export interface LOOBin {
  /**
   * Name of the LOOBin
   */
  name: string;
  /**
   * Author of the LOOBin
   */
  author: string;
  /**
   * A short description of the LOOBin.This will display in the LOOBin card list and the LOOBins website search results.
   */
  short_description: string;
  /**
   * A full description of the LOOBin.This will display on the LOOBin's single page.
   */
  full_description: string;
  /**
   * Date the LOOBin was created
   */
  created: string;
  example_use_cases: ExampleUseCases;
  /**
   * A list of paths to the LOOBin
   */
  paths: string[];
  detections: Detections;
  resources?: ResourcesResource;
  /**
   * Acknowledgements for the LOOBin
   */
  acknowledgements?: string[];
}
/**
 * Use case base class
 */
export interface ExampleUseCase {
  name: string;
  description: string;
  code?: string;
  tactics?: Tactics;
  tags?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Detection base class
 */
export interface Detection {
  name: string;
  url: string;
  [k: string]: unknown | undefined;
}
/**
 * External reference base class
 */
export interface Resource {
  name: string;
  url: string;
  [k: string]: unknown | undefined;
}
