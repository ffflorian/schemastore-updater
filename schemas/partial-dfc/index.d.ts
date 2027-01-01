/* eslint-disable */

/**
 * The style for reporting issues in optional sections.
 */
export type OptionalStyle = 'silent' | 'validate' | 'strict';
/**
 * Type of the section content.
 */
export type Type = 'free_text' | 'list_name' | 'list_type' | 'list_name_and_type';
/**
 * Admonition style for the section. Can be False (no admonition) or a string specifying the admonition type.
 */
export type Admonition = false | string;
/**
 * List of docstring section configurations.
 */
export type DocstringSections = {
  /**
   * Name of the docstring section.
   */
  name: string;
  type: Type;
  /**
   * Order of the section in the docstring.
   *
   * @default null
   */
  order?: number | null;
  /**
   * @default false
   */
  admonition?: Admonition;
  /**
   * Prefix string for the admonition values.
   *
   * @default ""
   */
  prefix?: string;
  /**
   * Whether this section is required in the docstring.
   *
   * @default false
   */
  required?: boolean;
  /**
   * Optional message for validation errors.
   *
   * @default ""
   */
  message?: string;
}[];

export interface PartialDfc {
  /**
   * Allow sections not defined in the configuration.
   *
   * @default false
   */
  allow_undefined_sections?: boolean;
  /**
   * Require docstrings for all functions/methods.
   *
   * @default true
   */
  require_docstrings?: boolean;
  /**
   * Check Private Members
   *
   * Check docstrings for private members (starting with an underscore).
   *
   * @default false
   */
  check_private?: boolean;
  /**
   * Validate Parameter Types
   *
   * Validate that parameter types are provided in the docstring.
   *
   * @default true
   */
  validate_param_types?: boolean;
  /**
   * @default "validate"
   */
  optional_style?: OptionalStyle;
  sections?: DocstringSections;
}
