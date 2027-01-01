/* eslint-disable */

/**
 * https://docs.contextive.tech/community/guides/setting-up-glossaries/
 */
export type ContextiveGlossary =
  | {
      /**
       * A list of urls, paths or relative paths to be imported into the current glossary scope. See https://docs.contextive.tech/community/guides/setting-up-glossaries/#terms-defined-in-an-external-data-source.
       */
      imports: [string, ...string[]];
      [k: string]: unknown | undefined;
    }
  | {
      /**
       * A list of contexts. See https://docs.contextive.tech/community/guides/setting-up-glossaries/#bounded-contexts.
       */
      contexts: [Context, ...Context[]];
      [k: string]: unknown | undefined;
    };
/**
 * A list of Terms in the Context - see https://docs.contextive.tech/ide/guides/defining-terminology/.
 */
export type Terms = [Term, ...Term[]];

/**
 * A context in the ubiquitous language, consisting of a list of terms.
 */
export interface Context {
  /**
   * The name of the Context.
   */
  name?: string;
  /**
   * A statement that describes the purpose of the Context.
   */
  domainVisionStatement?: string;
  /**
   * A list of paths that the Context is involved in.
   *
   * Items: Path
   *
   * A path that the Context is involved in.
   */
  paths?: [string, ...string[]];
  terms: Terms;
  [k: string]: unknown | undefined;
}
/**
 * A Term in the Context.
 */
export interface Term {
  /**
   * The name of the Term.
   */
  name: string;
  /**
   * A definition of the Term in this Context.
   */
  definition?: string;
  /**
   * A list of example sentences using the Term.
   *
   * Items: Example sentence
   *
   * An example sentence using the Term.
   */
  examples?: [string, ...string[]];
  /**
   * A list of aliases for the Term.
   *
   * Items: Alias
   *
   * An alias for the Term.
   */
  aliases?: [string, ...string[]];
  [k: string]: unknown | undefined;
}
