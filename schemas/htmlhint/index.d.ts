/* eslint-disable */

export interface JSONSchemaForHTMLHintConfigurationFiles {
  /**
   * Alt of img must be present and alt of area[href] and input[type=image] must be set value.
   *
   * @default false
   */
  'alt-require'?: boolean;
  /**
   * Attribute name must be lowercase.
   *
   * @default false
   */
  'attr-lowercase'?: boolean | string[];
  /**
   * The same attribute can't be specified twice.
   *
   * @default false
   */
  'attr-no-duplication'?: boolean;
  /**
   * Disallow spaces around the equals sign in attributes. An array lists the attribute names to ignore.
   *
   * @default false
   */
  'attr-no-unnecessary-whitespace'?: boolean | string[];
  /**
   * Attributes should be sorted in an order.
   *
   * @default false
   */
  'attr-sorted'?: boolean;
  /**
   * Attribute value cannot use unsafe chars.
   *
   * @default false
   */
  'attr-unsafe-chars'?: boolean;
  /**
   * Attribute value must be closed by double quotes.
   *
   * @default false
   */
  'attr-value-double-quotes'?: boolean;
  /**
   * Class attributes should not contain duplicate values. Other attributes can be checked via configuration.
   *
   * @default false
   */
  'attr-value-no-duplication'?: boolean | string[];
  /**
   * Attribute must set value.
   *
   * @default false
   */
  'attr-value-not-empty'?: boolean;
  /**
   * Attribute value must be closed by single quotes.
   *
   * @default false
   */
  'attr-value-single-quotes'?: boolean;
  /**
   * Disallow leading, trailing or repeated spaces in attribute values. An array lists the attribute names to ignore.
   *
   * @default false
   */
  'attr-whitespace'?: boolean | string[];
  /**
   * The type attribute of a button element must be present with a valid value: button, submit, or reset.
   *
   * @default false
   */
  'button-type-require'?: boolean;
  /**
   * Doctype must be first.
   *
   * @default false
   */
  'doctype-first'?: boolean;
  /**
   * Doctype must be HTML5.
   *
   * @default false
   */
  'doctype-html5'?: boolean;
  /**
   * Disallow self-closing syntax on void elements.
   *
   * @default false
   */
  'empty-tag-not-self-closed'?: boolean;
  /**
   * A frame or iframe element must have an accessible name.
   *
   * @default false
   */
  'frame-title-require'?: boolean;
  /**
   * The method attribute of a form element must be present.
   *
   * @default false
   */
  'form-method-require'?: boolean;
  /**
   * A H1 heading element is required in HTML documents.
   *
   * @default false
   */
  'h1-require'?: boolean;
  /**
   * The script tag cannot be used in head.
   *
   * @default false
   */
  'head-script-disabled'?: boolean | 'allow-non-blocking';
  /**
   * Href must be absolute or relative.
   *
   * @default false
   */
  'href-abs-or-rel'?: false | 'abs' | 'rel';
  /**
   * The lang attribute of an <html> element must be present and should be valid.
   *
   * @default false
   */
  'html-lang-require'?: boolean;
  /**
   * Id and class cannot use ad keyword, it will be blocked by adblock software.
   *
   * @default false
   */
  'id-class-ad-disabled'?: boolean;
  /**
   * Id and class value must meet some rules: underline, dash, hump.
   *
   * @default false
   */
  'id-class-value'?: false | 'underline' | 'dash' | 'hump';
  /**
   * ID attributes must be unique in the document.
   *
   * @default false
   */
  'id-unique'?: boolean;
  /**
   * Inline script cannot be used.
   *
   * @default false
   */
  'inline-script-disabled'?: boolean;
  /**
   * Inline style cannot be used.
   *
   * @default false
   */
  'inline-style-disabled'?: boolean;
  /**
   * Require a matching label for input elements.
   *
   * @default false
   */
  'input-requires-label'?: boolean;
  /**
   * A link element with rel="canonical" is required within the <head> tag.
   *
   * @default false
   */
  'link-rel-canonical-require'?: boolean;
  /**
   * A main element is required within the <body> tag.
   *
   * @default false
   */
  'main-require'?: boolean;
  /**
   * A meta charset is required within the <head> tag.
   *
   * @default false
   */
  'meta-charset-require'?: boolean;
  /**
   * A meta description is required within the <head> tag.
   *
   * @default false
   */
  'meta-description-require'?: boolean;
  /**
   * A meta viewport is required within the <head> tag.
   *
   * @default false
   */
  'meta-viewport-require'?: boolean;
  /**
   * Disallow script elements.
   *
   * @default false
   */
  'script-disabled'?: boolean;
  /**
   * Disallow mixed indentation or require tabs, spaces or a specific number of spaces per indent, such as space2.
   *
   * @default false
   */
  'space-tab-mixed-disabled'?: boolean | 'space' | 'tab' | (string & {});
  /**
   * Special characters must be escaped.
   *
   * @default false
   */
  'spec-char-escape'?: boolean;
  /**
   * Src of img(script,link) must set value. Empty of src will visit current page twice.
   *
   * @default false
   */
  'src-not-empty'?: boolean;
  /**
   * Style tag cannot be used.
   *
   * @default false
   */
  'style-disabled'?: boolean;
  /**
   * Disallows the use of obsolete HTML tags.
   *
   * @default false
   */
  'tag-no-obsolete'?: boolean;
  /**
   * Tag must be paired.
   *
   * @default false
   */
  'tag-pair'?: boolean;
  /**
   * The empty tag must be self-closed.
   *
   * @default false
   */
  'tag-self-close'?: boolean;
  /**
   * Tagname must be lowercase.
   *
   * @default false
   */
  'tagname-lowercase'?: boolean | string[];
  /**
   * Tagname must not contain any characters beside letters, numbers, ”-”, ”:” or ”_”.
   *
   * @default false
   */
  'tagname-specialchars'?: boolean;
  /**
   * Check if particular tags are self-closing or must include or exclude particular tags.
   *
   * @default false
   */
  'tags-check'?:
    | boolean
    | {
        [k: string]:
          | {
              selfclosing?: boolean;
              attrsRequired?: (string | [string, ...string[]])[];
              redundantAttrs?: string[];
              /**
               * The first string in each array is the attribute name. The remaining strings are its allowed values.
               */
              attrsOptional?: [string, ...string[]][];
              [k: string]: unknown | undefined;
            }
          | undefined;
      };
  /**
   * title must be present in head tag.
   *
   * @default false
   */
  'title-require'?: boolean;
  [k: string]: unknown | undefined;
}
