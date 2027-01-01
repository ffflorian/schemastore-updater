/* eslint-disable */

export type GitHubIssueFormsConfigFileSchema = (
  | {
      about: unknown;
    }
  | {
      description: unknown;
    }
) & {
  /**
   * An issue template name
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
   */
  name: string;
  /**
   * An issue template description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
   */
  about?: string;
  /**
   * An issue template description, used when `about` is not set
   * https://docs.gitea.com/next/usage/issues-prs/issue-pull-request-templates#yaml-templates
   */
  description?: string;
  /**
   * An issue template body
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
   */
  body: [FormItem, ...FormItem[]];
  /**
   * An issue template assignees
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
   */
  assignees?: string | [Assignee, ...Assignee[]];
  /**
   * An issue template labels
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
   */
  labels?: string | [string, ...string[]];
  /**
   * A branch to set on the new issue, or `refs/tags/<tag>` for a tag
   * https://docs.gitea.com/next/usage/issues-prs/issue-pull-request-templates#markdown-templates
   */
  ref?: string;
  /**
   * An issue template title
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
   */
  title?: string;
};
/**
 * A form item
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
 */
export type FormItem = (
  | {
      type: 'checkboxes';
      /**
       * Checkbox list id
       */
      id?: Id;
      attributes: CheckboxListAttributes;
      visible?: VisibleOptionIfAnItemShouldBeInFormOrCreatedIssueOrBoth;
    }
  | {
      type: 'dropdown';
      /**
       * A dropdown id
       */
      id?: Id;
      attributes: DropdownAttributes;
      /**
       * Dropdown validations
       * https://docs.gitea.com/next/usage/issue-pull-request-templates#dropdown
       */
      validations?: ValidationOptions;
      visible?: VisibleOptionIfAnItemShouldBeInFormOrCreatedIssueOrBoth;
    }
  | {
      type: 'input';
      /**
       * An input id
       */
      id?: Id;
      attributes: InputAttributes;
      /**
       * Input validations
       * https://docs.gitea.com/next/usage/issue-pull-request-templates#input
       */
      validations?: InputValidationOptions;
      visible?: VisibleOptionIfAnItemShouldBeInFormOrCreatedIssueOrBoth;
    }
  | {
      type: 'markdown';
      attributes: MarkdownAttributes;
      visible?: VisibleOptionIfAnItemShouldBeInFormOrCreatedIssueOrBoth;
    }
  | {
      type: 'textarea';
      /**
       * A textarea id
       */
      id?: Id;
      attributes: TextareaAttributes;
      /**
       * Textarea validations
       * https://docs.gitea.com/next/usage/issue-pull-request-templates#textarea
       */
      validations?: ValidationOptions;
      visible?: VisibleOptionIfAnItemShouldBeInFormOrCreatedIssueOrBoth;
    }
) & {
  type: Type;
};
export type Id = string;
export type Label = string;
/**
 * Specify whether to hide the label
 * https://docs.gitea.com/next/usage/issues-prs/issue-pull-request-templates#yaml-templates
 */
export type HideLabel = boolean;
export type Description = string;
export type VisibleOptionIfAnItemShouldBeInFormOrCreatedIssueOrBoth =
  ['form' | 'content'] | ['form' | 'content', 'form' | 'content'];
export type Placeholder = string;
export type Value = string;
/**
 * A form item type
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#syntax-for-yaml-template
 */
export type Type = 'checkboxes' | 'dropdown' | 'input' | 'markdown' | 'textarea';
export type Assignee = string;

/**
 * Checkbox list attributes
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#checkboxes
 */
export interface CheckboxListAttributes {
  /**
   * A short checkbox list description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#checkboxes
   */
  label: Label;
  /**
   * @default false
   */
  hide_label?: HideLabel;
  /**
   * A long checkbox list description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#checkboxes
   *
   * @default ""
   */
  description?: Description;
  /**
   * Checkbox list choices
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#checkboxes
   */
  options: [CheckboxListChoice, ...CheckboxListChoice[]];
}
/**
 * Checkbox list choice
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#checkboxes
 */
export interface CheckboxListChoice {
  /**
   * A short checkbox list choice description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#checkboxes
   */
  label: string;
  /**
   * Specify whether a choice is required
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#checkboxes
   *
   * @default false
   */
  required?: boolean;
  visible?: VisibleOptionIfAnItemShouldBeInFormOrCreatedIssueOrBoth;
}
/**
 * Dropdown attributes
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#dropdown
 */
export interface DropdownAttributes {
  /**
   * A short dropdown description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#dropdown
   */
  label: Label;
  /**
   * @default false
   */
  hide_label?: HideLabel;
  /**
   * A long dropdown description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#dropdown
   *
   * @default ""
   */
  description?: Description;
  /**
   * Specify whether allow a multiple choices
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#dropdown
   *
   * @default false
   */
  multiple?: boolean;
  /**
   * Specify whether to show the selected choices as a list
   * https://docs.gitea.com/next/usage/issues-prs/issue-pull-request-templates#dropdown
   *
   * @default false
   */
  list?: boolean;
  /**
   * Dropdown choices
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#dropdown
   */
  options: [string, ...string[]];
  /**
   * Index of the default option
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#dropdown
   */
  default?: number;
}
export interface ValidationOptions {
  /**
   * Specify whether require a form item
   *
   * @default false
   */
  required?: boolean;
}
/**
 * Input attributes
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#input
 */
export interface InputAttributes {
  /**
   * A short input description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#input
   */
  label: Label;
  /**
   * @default false
   */
  hide_label?: HideLabel;
  /**
   * A long input description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#input
   *
   * @default ""
   */
  description?: Description;
  /**
   * An input placeholder
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#input
   *
   * @default ""
   */
  placeholder?: Placeholder;
  /**
   * An input value
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#input
   */
  value?: Value;
}
export interface InputValidationOptions {
  /**
   * Specify whether require a form item
   *
   * @default false
   */
  required?: boolean;
  /**
   * check if input must be a number
   *
   * @default false
   */
  is_number?: boolean;
  /**
   * enforce specific pattern to an input by a regular expression
   */
  regex?: string;
}
/**
 * Markdown attributes
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#markdown
 */
export interface MarkdownAttributes {
  /**
   * A markdown formatted text
   */
  value: string;
}
/**
 * Textarea attributes
 * https://docs.gitea.com/next/usage/issue-pull-request-templates#textarea
 */
export interface TextareaAttributes {
  /**
   * A short textarea description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#textarea
   */
  label: Label;
  /**
   * @default false
   */
  hide_label?: HideLabel;
  /**
   * A long textarea description
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#textarea
   *
   * @default ""
   */
  description?: Description;
  /**
   * A textarea placeholder
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#textarea
   *
   * @default ""
   */
  placeholder?: Placeholder;
  /**
   * A textarea value
   * https://docs.gitea.com/next/usage/issue-pull-request-templates#textarea
   */
  value?: Value;
  /**
   * A textarea syntax highlighting mode
   * All supported languages are mentioned at https://github.com/alecthomas/chroma/?tab=readme-ov-file#supported-languages
   */
  render?: string;
}
