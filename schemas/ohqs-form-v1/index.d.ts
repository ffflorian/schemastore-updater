/* eslint-disable */

export type Key = string;

/**
 * Offline-first bilingual (English and Spanish) residential home-project scope form defined by the Open Home Quote Standard (OHQS v1).
 */
export interface OpenHomeQuoteStandardOHQSV1Form {
  /**
   * Optional JSON Schema URI for editor validation.
   */
  $schema?: string;
  /**
   * OHQS specification version (1.0).
   */
  schema_version: '1.0';
  /**
   * Canonical trade and job-mode identifier, e.g. roof.replacement or water_heater.repair.
   */
  pack_id: string;
  /**
   * Monotonic integer revision of this pack.
   */
  pack_version: number;
  /**
   * Content license identifier for the bilingual scope prompts.
   */
  license: 'CC-BY-4.0';
  /**
   * Canonical residential project job mode matching the pack_id suffix.
   */
  job_mode: 'repair' | 'replacement' | 'installation' | 'renovation' | 'maintenance';
  /**
   * ISO 8601 review date (YYYY-MM-DD).
   */
  reviewed_on: string;
  /**
   * Public trade classification metadata.
   */
  trade: {
    /**
     * Lowercase hyphenated public trade slug.
     */
    public_slug: string;
  };
  /**
   * Ordered list of bilingual scope questions.
   *
   * @maxItems 25
   */
  questions: [
    {
      /**
       * Unique snake_case question identifier within the form.
       */
      id: Key;
      /**
       * Strictly ascending display order integer.
       */
      order: number;
      /**
       * Scope impact tier for bid comparison.
       */
      priority: 'changes_scope' | 'helps_compare' | 'nice_to_know';
      /**
       * Short bilingual field label.
       */
      label: Bilingual;
      /**
       * Full bilingual homeowner prompt.
       */
      ask: Bilingual;
      /**
       * Answer input type, unknown-path flag, and optional bilingual choices.
       */
      answer: (
        | {
            type: 'choice';
            options: {} | null;
          }
        | {
            type: 'text' | 'measurement' | 'yes_no';
            options?: never;
          }
      ) & {
        /**
         * Input control kind.
         */
        type: 'choice' | 'text' | 'measurement' | 'yes_no';
        /**
         * Paired bilingual options (required when type is choice; omitted otherwise).
         */
        options?:
          [Bilingual, Bilingual] | [Bilingual, Bilingual, Bilingual] | [Bilingual, Bilingual, Bilingual, Bilingual];
        /**
         * Every OHQS question supports an explicit Not sure / No estoy seguro answer path.
         */
        unsure_ok: true;
      };
      /**
       * Optional conditional visibility rule referencing an earlier question.
       */
      when?: When;
    },
    ...{
      /**
       * Unique snake_case question identifier within the form.
       */
      id: Key;
      /**
       * Strictly ascending display order integer.
       */
      order: number;
      /**
       * Scope impact tier for bid comparison.
       */
      priority: 'changes_scope' | 'helps_compare' | 'nice_to_know';
      /**
       * Short bilingual field label.
       */
      label: Bilingual;
      /**
       * Full bilingual homeowner prompt.
       */
      ask: Bilingual;
      /**
       * Answer input type, unknown-path flag, and optional bilingual choices.
       */
      answer: (
        | {
            type: 'choice';
            options: {} | null;
          }
        | {
            type: 'text' | 'measurement' | 'yes_no';
            options?: never;
          }
      ) & {
        /**
         * Input control kind.
         */
        type: 'choice' | 'text' | 'measurement' | 'yes_no';
        /**
         * Paired bilingual options (required when type is choice; omitted otherwise).
         */
        options?:
          [Bilingual, Bilingual] | [Bilingual, Bilingual, Bilingual] | [Bilingual, Bilingual, Bilingual, Bilingual];
        /**
         * Every OHQS question supports an explicit Not sure / No estoy seguro answer path.
         */
        unsure_ok: true;
      };
      /**
       * Optional conditional visibility rule referencing an earlier question.
       */
      when?: When;
    }[]
  ];
}
export interface Bilingual {
  /**
   * English text.
   */
  en: string;
  /**
   * Spanish text.
   */
  es: string;
}
export interface When {
  /**
   * Identifier of an earlier question in the same form.
   */
  question: Key;
  /**
   * Whole-word trigger phrases matched against the earlier question answer.
   */
  any_of:
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string];
}
