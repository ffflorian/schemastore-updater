/* eslint-disable */

export interface HttpsJsonSchemastoreOrgGithubDiscussionJson {
  /**
   * A default title that will be pre-populated in the discussion submission form.
   */
  title?: string;
  /**
   * Labels that will automatically be added to discussions created with this template.
   */
  labels?: string | string[];
  /**
   * Definition of the input types in the discussion form
   *
   * @minItems 1
   */
  body: [
    {
      type: 'markdown' | 'textarea' | 'input' | 'dropdown' | 'checkboxes';
      /**
       * Unique identifier for the form element, used for URL query parameter pre-filling.
       */
      id?: string;
      attributes: {
        label?: string;
        description?: string;
        placeholder?: string;
        /**
         * Default text or Markdown content for the form item.
         */
        value?: string;
        /**
         * Syntax highlighting language for textarea values.
         */
        render?: string;
        /**
         * Whether multiple choices may be selected in a dropdown.
         */
        multiple?: boolean;
        /**
         * Zero-based index of the default selected option in a dropdown.
         */
        default?: number;
        /**
         * Options for dropdown (strings) or checkboxes (label/required objects).
         *
         * @minItems 1
         */
        options?: [
          (
            | string
            | {
                label: string;
                required?: boolean;
              }
          ),
          ...(
            | string
            | {
                label: string;
                required?: boolean;
              }
          )[]
        ];
        [k: string]: unknown | undefined;
      };
      validations?: {
        required?: boolean;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    },
    ...{
      type: 'markdown' | 'textarea' | 'input' | 'dropdown' | 'checkboxes';
      /**
       * Unique identifier for the form element, used for URL query parameter pre-filling.
       */
      id?: string;
      attributes: {
        label?: string;
        description?: string;
        placeholder?: string;
        /**
         * Default text or Markdown content for the form item.
         */
        value?: string;
        /**
         * Syntax highlighting language for textarea values.
         */
        render?: string;
        /**
         * Whether multiple choices may be selected in a dropdown.
         */
        multiple?: boolean;
        /**
         * Zero-based index of the default selected option in a dropdown.
         */
        default?: number;
        /**
         * Options for dropdown (strings) or checkboxes (label/required objects).
         *
         * @minItems 1
         */
        options?: [
          (
            | string
            | {
                label: string;
                required?: boolean;
              }
          ),
          ...(
            | string
            | {
                label: string;
                required?: boolean;
              }
          )[]
        ];
        [k: string]: unknown | undefined;
      };
      validations?: {
        required?: boolean;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    }[]
  ];
}
