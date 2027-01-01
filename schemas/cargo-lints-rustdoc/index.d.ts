/* eslint-disable */

export type Lint = LintLevel | DetailedLint;
/**
 * Specify the [lint level](https://doc.rust-lang.org/rustc/lints/levels.html) for a lint or lint group.
 */
export type LintLevel = 'forbid' | 'deny' | 'warn' | 'allow';

/**
 * Lint settings for rustdoc individual lints and the `all` lint.
 */
export interface RustdocLints {
  /**
   * detects URLs that are not hyperlinks.
   *
   * @default "warn"
   */
  bare_urls?: Lint;
  /**
   * detects footnote references with no associated definition.
   *
   * @default "warn"
   */
  broken_footnote?: Lint;
  /**
   * failures in resolving intra-doc link targets.
   *
   * @default "warn"
   */
  broken_intra_doc_links?: Lint;
  /**
   * codeblock attribute looks a lot like a known one.
   *
   * @default "warn"
   */
  invalid_codeblock_attributes?: Lint;
  /**
   * detects invalid HTML tags in doc comments.
   *
   * @default "warn"
   */
  invalid_html_tags?: Lint;
  /**
   * codeblock could not be parsed as valid Rust or is empty.
   *
   * @default "warn"
   */
  invalid_rust_codeblocks?: Lint;
  /**
   * detects crates with no crate-level documentation.
   *
   * @default "allow"
   */
  missing_crate_level_docs?: Lint;
  /**
   * detects publicly-exported items without code samples in their documentation.
   *
   * @default "allow"
   */
  missing_doc_code_examples?: Lint;
  /**
   * detects code samples in docs of private items not documented by rustdoc.
   *
   * @default "allow"
   */
  private_doc_tests?: Lint;
  /**
   * linking from a public item to a private one.
   *
   * @default "warn"
   */
  private_intra_doc_links?: Lint;
  /**
   * detects redundant explicit links in doc comments.
   *
   * @default "warn"
   */
  redundant_explicit_links?: Lint;
  /**
   * detects unescaped backticks in doc comments.
   *
   * @default "allow"
   */
  unescaped_backticks?: Lint;
  /**
   * detects unused footnote definitions.
   *
   * @default "warn"
   */
  unused_footnote_definition?: Lint;
  /**
   * The group of all rustdoc lints (`#![allow(rustdoc::all)]`).
   */
  all?: Lint;
  [k: string]: Lint | undefined;
}
export interface DetailedLint {
  level?: LintLevel;
  /**
   * The priority that controls which lints or [lint groups](https://doc.rust-lang.org/rustc/lints/groups.html) override other lint groups. Lower (particularly negative) numbers have lower priority, being overridden by higher numbers, and show up first on the command-line to tools like rustc.
   */
  priority?: number;
  [k: string]: unknown | undefined;
}
