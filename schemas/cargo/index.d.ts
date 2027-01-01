/* eslint-disable */

/**
 * Cargo bakes in the concept of [Semantic Versioning](https://semver.org/), so make sure you follow some basic rules:
 *
 * * Before you reach 1.0.0, anything goes, but if you make breaking changes,
 *     increment the minor version. In Rust, breaking changes include adding fields to
 *     structs or variants to enums.
 * * After 1.0.0, only make breaking changes when you increment the major version.
 *     Don't break the build.
 * * After 1.0.0, don't add any new public API (no new `pub` anything) in patch-level
 *     versions. Always increment the minor version if you add any new `pub` structs,
 *     traits, fields, types, functions, methods or anything else.
 * * Use version numbers with three numeric parts such as 1.0.0 rather than 1.0.
 */
export type VersionSemanticVersion = SemanticVersion | WorkspaceInheritance;
/**
 * Cargo bakes in the concept of [Semantic Versioning](https://semver.org/), so make sure you follow some basic rules:
 *
 * * Before you reach 1.0.0, anything goes, but if you make breaking changes,
 *     increment the minor version. In Rust, breaking changes include adding fields to
 *     structs or variants to enums.
 * * After 1.0.0, only make breaking changes when you increment the major version.
 *     Don't break the build.
 * * After 1.0.0, don't add any new public API (no new `pub` anything) in patch-level
 *     versions. Always increment the minor version if you add any new `pub` structs,
 *     traits, fields, types, functions, methods or anything else.
 * * Use version numbers with three numeric parts such as 1.0.0 rather than 1.0.
 */
export type SemanticVersion = string;
/**
 * The `authors` field lists people or organizations that are considered the
 * "authors" of the package. The exact meaning is open to interpretation — it may
 * list the original or primary authors, current maintainers, or owners of the
 * package. These names will be listed on the crate's page on
 * [crates.io](https://crates.io). An optional email address may be included within angled
 * brackets at the end of each author.
 *
 * > **Note**: This field is deprecated.
 */
export type PackageAuthors = Authors | WorkspaceInheritance;
/**
 * @deprecated
 * The optional `authors` field lists in an array the people or organizations that are considered
 * the "authors" of the package. An optional email address may be included within angled brackets at
 * the end of each author entry.
 *
 * ```toml
 * [package]
 * # ...
 * authors = ["Graydon Hoare", "Fnu Lnu <no-reply@rust-lang.org>"]
 * ```
 *
 * This field is surfaced in package metadata and in the `CARGO_PKG_AUTHORS`
 * environment variable within `build.rs` for backwards compatibility.
 *
 * Items: The optional `authors` field lists in an array the people or organizations that are considered
 * the "authors" of the package. An optional email address may be included within angled brackets at
 * the end of each author entry.
 *
 * ```toml
 * [package]
 * # ...
 * authors = ["Graydon Hoare", "Fnu Lnu <no-reply@rust-lang.org>"]
 * ```
 *
 * This field is surfaced in package metadata and in the `CARGO_PKG_AUTHORS`
 * environment variable within `build.rs` for backwards compatibility.
 */
export type Authors = string[];
/**
 * The `edition` key affects which edition your package is compiled with. Cargo
 * will always generate packages via [`cargo new`](https://doc.rust-lang.org/cargo/commands/cargo-new.html) with the `edition` key set to the
 * latest edition. Setting the `edition` key in `[package]` will affect all
 * targets/crates in the package, including test suites, benchmarks, binaries,
 * examples, etc.
 */
export type PackageEdition = Edition | WorkspaceInheritance;
/**
 * The `edition` key affects which edition your package is compiled with. Cargo
 * will always generate packages via [`cargo new`](https://doc.rust-lang.org/cargo/commands/cargo-new.html) with the `edition` key set to the
 * latest edition. Setting the `edition` key in `[package]` will affect all
 * targets/crates in the package, including test suites, benchmarks, binaries,
 * examples, etc.
 */
export type Edition = '2015' | '2018' | '2021' | '2024';
/**
 * The `rust-version` field is an optional key that tells cargo what version of the
 * Rust language and compiler your package can be compiled with. If the currently
 * selected version of the Rust compiler is older than the stated version, cargo
 * will exit with an error, telling the user what version is required.
 *
 * The first version of Cargo that supports this field was released with Rust 1.56.0.
 * In older releases, the field will be ignored, and Cargo will display a warning.
 *
 * ```toml
 * [package]
 * # ...
 * rust-version = "1.56"
 * ```
 *
 * The Rust version must be a bare version number with two or three components; it
 * cannot include semver operators or pre-release identifiers. Compiler pre-release
 * identifiers such as -nightly will be ignored while checking the Rust version.
 * The `rust-version` must be equal to or newer than the version that first
 * introduced the configured `edition`.
 *
 * The `rust-version` may be ignored using the `--ignore-rust-version` option.
 *
 * Setting the `rust-version` key in `[package]` will affect all targets/crates in
 * the package, including test suites, benchmarks, binaries, examples, etc.
 */
export type PackageRustVersion = RustVersion | WorkspaceInheritance;
/**
 * The `rust-version` field is an optional key that tells cargo what version of the
 * Rust language and compiler your package can be compiled with. If the currently
 * selected version of the Rust compiler is older than the stated version, cargo
 * will exit with an error, telling the user what version is required.
 *
 * The first version of Cargo that supports this field was released with Rust 1.56.0.
 * In older releases, the field will be ignored, and Cargo will display a warning.
 *
 * ```toml
 * [package]
 * # ...
 * rust-version = "1.56"
 * ```
 *
 * The Rust version must be a bare version number with two or three components; it
 * cannot include semver operators or pre-release identifiers. Compiler pre-release
 * identifiers such as -nightly will be ignored while checking the Rust version.
 * The `rust-version` must be equal to or newer than the version that first
 * introduced the configured `edition`.
 *
 * The `rust-version` may be ignored using the `--ignore-rust-version` option.
 *
 * Setting the `rust-version` key in `[package]` will affect all targets/crates in
 * the package, including test suites, benchmarks, binaries, examples, etc.
 */
export type RustVersion = string;
/**
 * The description is a short blurb about the package. [crates.io](https://crates.io) will display
 * this with your package. This should be plain text (not Markdown).
 *
 * ```toml
 * [package]
 * # ...
 * description = "A short description of my package"
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) requires the `description` to be set.
 */
export type PackageDescription = Description | WorkspaceInheritance;
/**
 * The description is a short blurb about the package. [crates.io](https://crates.io) will display
 * this with your package. This should be plain text (not Markdown).
 *
 * ```toml
 * [package]
 * # ...
 * description = "A short description of my package"
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) requires the `description` to be set.
 */
export type Description = string;
/**
 *
 * The `documentation` field specifies a URL to a website hosting the crate's
 * documentation. If no URL is specified in the manifest file, [crates.io](https://crates.io) will
 * automatically link your crate to the corresponding [docs.rs](https://docs.rs) page.
 *
 * ```toml
 * [package]
 * # ...
 * documentation = "https://docs.rs/bitflags"
 * ```
 *
 */
export type PackageDocumentation = Documentation | WorkspaceInheritance;
/**
 *
 * The `documentation` field specifies a URL to a website hosting the crate's
 * documentation. If no URL is specified in the manifest file, [crates.io](https://crates.io) will
 * automatically link your crate to the corresponding [docs.rs](https://docs.rs) page.
 *
 * ```toml
 * [package]
 * # ...
 * documentation = "https://docs.rs/bitflags"
 * ```
 *
 */
export type Documentation = string;
/**
 * The `readme` field should be the path to a file in the package root (relative
 * to this `Cargo.toml`) that contains general information about the package.
 * This file will be transferred to the registry when you publish. [crates.io](https://crates.io)
 * will interpret it as Markdown and render it on the crate's page.
 *
 * ```toml
 * [package]
 * # ...
 * readme = "README.md"
 * ```
 *
 * If no value is specified for this field, and a file named `README.md`,
 * `README.txt` or `README` exists in the package root, then the name of that
 * file will be used. You can suppress this behavior by setting this field to
 * `false`. If the field is set to `true`, a default value of `README.md` will
 * be assumed.
 *
 */
export type PackageReadme = Readme | WorkspaceInheritance;
/**
 * The `readme` field should be the path to a file in the package root (relative
 * to this `Cargo.toml`) that contains general information about the package.
 * This file will be transferred to the registry when you publish. [crates.io](https://crates.io)
 * will interpret it as Markdown and render it on the crate's page.
 *
 * ```toml
 * [package]
 * # ...
 * readme = "README.md"
 * ```
 *
 * If no value is specified for this field, and a file named `README.md`,
 * `README.txt` or `README` exists in the package root, then the name of that
 * file will be used. You can suppress this behavior by setting this field to
 * `false`. If the field is set to `true`, a default value of `README.md` will
 * be assumed.
 *
 */
export type Readme = string | boolean;
/**
 * The `homepage` field should be a URL to a site that is the home page for your
 * package.
 *
 * ```toml
 * [package]
 * # ...
 * homepage = "https://serde.rs/"
 * ```
 */
export type PackageHomepage = Homepage | WorkspaceInheritance;
/**
 * The `homepage` field should be a URL to a site that is the home page for your
 * package.
 *
 * ```toml
 * [package]
 * # ...
 * homepage = "https://serde.rs/"
 * ```
 */
export type Homepage = string;
/**
 * The `repository` field should be a URL to the source repository for your
 * package.
 *
 * ```toml
 * [package]
 * # ...
 * repository = "https://github.com/rust-lang/cargo/"
 * ```
 */
export type PackageRepository = Repository | WorkspaceInheritance;
/**
 * The `repository` field should be a URL to the source repository for your
 * package.
 *
 * ```toml
 * [package]
 * # ...
 * repository = "https://github.com/rust-lang/cargo/"
 * ```
 */
export type Repository = string;
/**
 * The `license` field contains the name of the software license that the package
 * is released under.
 *
 * [crates.io](https://crates.io/) interprets the `license` field as an [SPDX 2.1 license
 * expression](https://spdx.org/spdx-specification-21-web-version#h.jxpfx0ykyb60). The name must be a known license
 * from the [SPDX license list 3.6](https://github.com/spdx/license-list-data/tree/v3.6). Parentheses are not
 * currently supported. See the [SPDX site](https://spdx.org/license-list) for more information.
 *
 * SPDX license expressions support AND and OR operators to combine multiple
 * licenses.
 *
 * ```toml
 * [package]
 * # ...
 * license = "MIT OR Apache-2.0"
 * ```
 *
 * Using `OR` indicates the user may choose either license. Using `AND` indicates
 * the user must comply with both licenses simultaneously. The `WITH` operator
 * indicates a license with a special exception. Some examples:
 *
 * * `MIT OR Apache-2.0`
 * * `LGPL-2.1 AND MIT AND BSD-2-Clause`
 * * `GPL-2.0+ WITH Bison-exception-2.2`
 *
 * If a package is using a nonstandard license, then the `license-file` field may
 * be specified in lieu of the `license` field.
 */
export type PackageLicense = License | WorkspaceInheritance;
/**
 * The `license` field contains the name of the software license that the package
 * is released under.
 *
 * [crates.io](https://crates.io/) interprets the `license` field as an [SPDX 2.1 license
 * expression](https://spdx.org/spdx-specification-21-web-version#h.jxpfx0ykyb60). The name must be a known license
 * from the [SPDX license list 3.6](https://github.com/spdx/license-list-data/tree/v3.6). Parentheses are not
 * currently supported. See the [SPDX site](https://spdx.org/license-list) for more information.
 *
 * SPDX license expressions support AND and OR operators to combine multiple
 * licenses.
 *
 * ```toml
 * [package]
 * # ...
 * license = "MIT OR Apache-2.0"
 * ```
 *
 * Using `OR` indicates the user may choose either license. Using `AND` indicates
 * the user must comply with both licenses simultaneously. The `WITH` operator
 * indicates a license with a special exception. Some examples:
 *
 * * `MIT OR Apache-2.0`
 * * `LGPL-2.1 AND MIT AND BSD-2-Clause`
 * * `GPL-2.0+ WITH Bison-exception-2.2`
 *
 * If a package is using a nonstandard license, then the `license-file` field may
 * be specified in lieu of the `license` field.
 */
export type License = string;
/**
 * The `license-file` field contains the path to a file
 * containing the text of the license (relative to this `Cargo.toml`).
 *
 * ```toml
 * [package]
 * # ...
 * license-file = "LICENSE.txt"
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) requires either `license` or `license-file` to be set.
 */
export type PackageLicenseFile = LicenseFile | WorkspaceInheritance;
/**
 * The `license-file` field contains the path to a file
 * containing the text of the license (relative to this `Cargo.toml`).
 *
 * ```toml
 * [package]
 * # ...
 * license-file = "LICENSE.txt"
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) requires either `license` or `license-file` to be set.
 */
export type LicenseFile = string;
/**
 * The `keywords` field is an array of strings that describe this package. This
 * can help when searching for the package on a registry, and you may choose any
 * words that would help someone find this crate.
 *
 * ```toml
 * [package]
 * # ...
 * keywords = ["gamedev", "graphics"]
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) has a maximum of 5 keywords. Each keyword must be
 * > ASCII text, start with a letter, and only contain letters, numbers, `_` or
 * > `-`, and have at most 20 characters.
 */
export type PackageKeywords = Keywords | WorkspaceInheritance;
/**
 * The `keywords` field is an array of strings that describe this package. This
 * can help when searching for the package on a registry, and you may choose any
 * words that would help someone find this crate.
 *
 * ```toml
 * [package]
 * # ...
 * keywords = ["gamedev", "graphics"]
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) has a maximum of 5 keywords. Each keyword must be
 * > ASCII text, start with a letter, and only contain letters, numbers, `_` or
 * > `-`, and have at most 20 characters.
 *
 * Items: The `keywords` field is an array of strings that describe this package. This
 * can help when searching for the package on a registry, and you may choose any
 * words that would help someone find this crate.
 *
 * ```toml
 * [package]
 * # ...
 * keywords = ["gamedev", "graphics"]
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) has a maximum of 5 keywords. Each keyword must be
 * > ASCII text, start with a letter, and only contain letters, numbers, `_` or
 * > `-`, and have at most 20 characters.
 */
export type Keywords = string[];
/**
 * The `categories` field is an array of strings of the categories this package
 * belongs to.
 *
 * ```toml
 * categories = ["command-line-utilities", "development-tools::cargo-plugins"]
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) has a maximum of 5 categories. Each category should
 * > match one of the strings available at https://crates.io/category_slugs, and
 * > must match exactly.
 */
export type PackageCategories = Categories | WorkspaceInheritance;
/**
 * The `categories` field is an array of strings of the categories this package
 * belongs to.
 *
 * ```toml
 * categories = ["command-line-utilities", "development-tools::cargo-plugins"]
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) has a maximum of 5 categories. Each category should
 * > match one of the strings available at https://crates.io/category_slugs, and
 * > must match exactly.
 *
 * Items: The `categories` field is an array of strings of the categories this package
 * belongs to.
 *
 * ```toml
 * categories = ["command-line-utilities", "development-tools::cargo-plugins"]
 * ```
 *
 * > **Note**: [crates.io](https://crates.io) has a maximum of 5 categories. Each category should
 * > match one of the strings available at https://crates.io/category_slugs, and
 * > must match exactly.
 */
export type Categories = string[];
/**
 * The `build` field specifies a file in the package root which is a [build script](https://doc.rust-lang.org/cargo/reference/build-scripts.html) for building native code. More information can be found in the [build script guide](https://doc.rust-lang.org/cargo/reference/build-scripts.html).
 *
 *
 * ```toml
 * [package]
 * # ...
 * build = "build.rs"
 * ```
 *
 * The default is `"build.rs"`, which loads the script from a file named
 * `build.rs` in the root of the package. Use `build = "custom_build_name.rs"` to
 * specify a path to a different file or `build = false` to disable automatic
 * detection of the build script.
 *
 */
export type Build = string | boolean;
/**
 * You can explicitly specify that a set of file patterns should be ignored or
 * included for the purposes of packaging. The patterns specified in the
 * `exclude` field identify a set of files that are not included, and the
 * patterns in `include` specify files that are explicitly included.
 *
 * The patterns should be [gitignore](https://git-scm.com/docs/gitignore)-style patterns. Briefly:
 *
 * - `foo` matches any file or directory with the name `foo` anywhere in the
 *   package. This is equivalent to the pattern `** /foo`.
 * - `/foo` matches any file or directory with the name `foo` only in the root of
 *   the package.
 * - `foo/` matches any *directory* with the name `foo` anywhere in the package.
 * - Common glob patterns like `*`, `?`, and `[]` are supported:
 *   - `*` matches zero or more characters except `/`.  For example, `*.html`
 *     matches any file or directory with the `.html` extension anywhere in the
 *     package.
 *   - `?` matches any character except `/`. For example, `foo?` matches `food`,
 *     but not `foo`.
 *   - `[]` allows for matching a range of characters. For example, `[ab]`
 *     matches either `a` or `b`. `[a-z]` matches letters a through z.
 * - `** /` prefix matches in any directory. For example, `** /foo/bar` matches the
 *   file or directory `bar` anywhere that is directly under directory `foo`.
 * - `/**` suffix matches everything inside. For example, `foo/**` matches all
 *   files inside directory `foo`, including all files in subdirectories below
 *   `foo`.
 * - `/** /` matches zero or more directories. For example, `a/** /b` matches
 *   `a/b`, `a/x/b`, `a/x/y/b`, and so on.
 * - `!` prefix negates a pattern. For example, a pattern of `src/**.rs` and
 *   `!foo.rs` would match all files with the `.rs` extension inside the `src`
 *   directory, except for any file named `foo.rs`.
 *
 * If git is being used for a package, the `exclude` field will be seeded with
 * the `gitignore` settings from the repository.
 *
 * ```toml
 * [package]
 * # ...
 * exclude = ["build/** /*.o", "doc/** /*.html"]
 * ```
 *
 * ```toml
 * [package]
 * # ...
 * include = ["src/** /*", "Cargo.toml"]
 * ```
 *
 * The options are mutually exclusive: setting `include` will override an
 * `exclude`. Note that `include` must be an exhaustive list of files as otherwise
 * necessary source files may not be included. The package's `Cargo.toml` is
 * automatically included.
 *
 * The include/exclude list is also used for change tracking in some situations.
 * For targets built with `rustdoc`, it is used to determine the list of files to
 * track to determine if the target should be rebuilt. If the package has a
 * [build script](https://doc.rust-lang.org/cargo/reference/build-scripts.html) that does not emit any `rerun-if-*` directives, then the
 * include/exclude list is used for tracking if the build script should be re-run
 * if any of those files change.
 */
export type PackageExclude = Exclude | WorkspaceInheritance;
/**
 * You can explicitly specify that a set of file patterns should be ignored or
 * included for the purposes of packaging. The patterns specified in the
 * `exclude` field identify a set of files that are not included, and the
 * patterns in `include` specify files that are explicitly included.
 *
 * The patterns should be [gitignore](https://git-scm.com/docs/gitignore)-style patterns. Briefly:
 *
 * - `foo` matches any file or directory with the name `foo` anywhere in the
 *   package. This is equivalent to the pattern `** /foo`.
 * - `/foo` matches any file or directory with the name `foo` only in the root of
 *   the package.
 * - `foo/` matches any *directory* with the name `foo` anywhere in the package.
 * - Common glob patterns like `*`, `?`, and `[]` are supported:
 *   - `*` matches zero or more characters except `/`.  For example, `*.html`
 *     matches any file or directory with the `.html` extension anywhere in the
 *     package.
 *   - `?` matches any character except `/`. For example, `foo?` matches `food`,
 *     but not `foo`.
 *   - `[]` allows for matching a range of characters. For example, `[ab]`
 *     matches either `a` or `b`. `[a-z]` matches letters a through z.
 * - `** /` prefix matches in any directory. For example, `** /foo/bar` matches the
 *   file or directory `bar` anywhere that is directly under directory `foo`.
 * - `/**` suffix matches everything inside. For example, `foo/**` matches all
 *   files inside directory `foo`, including all files in subdirectories below
 *   `foo`.
 * - `/** /` matches zero or more directories. For example, `a/** /b` matches
 *   `a/b`, `a/x/b`, `a/x/y/b`, and so on.
 * - `!` prefix negates a pattern. For example, a pattern of `src/**.rs` and
 *   `!foo.rs` would match all files with the `.rs` extension inside the `src`
 *   directory, except for any file named `foo.rs`.
 *
 * If git is being used for a package, the `exclude` field will be seeded with
 * the `gitignore` settings from the repository.
 *
 * ```toml
 * [package]
 * # ...
 * exclude = ["build/** /*.o", "doc/** /*.html"]
 * ```
 *
 * ```toml
 * [package]
 * # ...
 * include = ["src/** /*", "Cargo.toml"]
 * ```
 *
 * The options are mutually exclusive: setting `include` will override an
 * `exclude`. Note that `include` must be an exhaustive list of files as otherwise
 * necessary source files may not be included. The package's `Cargo.toml` is
 * automatically included.
 *
 * The include/exclude list is also used for change tracking in some situations.
 * For targets built with `rustdoc`, it is used to determine the list of files to
 * track to determine if the target should be rebuilt. If the package has a
 * [build script](https://doc.rust-lang.org/cargo/reference/build-scripts.html) that does not emit any `rerun-if-*` directives, then the
 * include/exclude list is used for tracking if the build script should be re-run
 * if any of those files change.
 */
export type PackagePathPattern = string;
/**
 * You can explicitly specify that a set of file patterns should be ignored or
 * included for the purposes of packaging. The patterns specified in the
 * `exclude` field identify a set of files that are not included, and the
 * patterns in `include` specify files that are explicitly included.
 *
 * The patterns should be [gitignore](https://git-scm.com/docs/gitignore)-style patterns. Briefly:
 *
 * - `foo` matches any file or directory with the name `foo` anywhere in the
 *   package. This is equivalent to the pattern `** /foo`.
 * - `/foo` matches any file or directory with the name `foo` only in the root of
 *   the package.
 * - `foo/` matches any *directory* with the name `foo` anywhere in the package.
 * - Common glob patterns like `*`, `?`, and `[]` are supported:
 *   - `*` matches zero or more characters except `/`.  For example, `*.html`
 *     matches any file or directory with the `.html` extension anywhere in the
 *     package.
 *   - `?` matches any character except `/`. For example, `foo?` matches `food`,
 *     but not `foo`.
 *   - `[]` allows for matching a range of characters. For example, `[ab]`
 *     matches either `a` or `b`. `[a-z]` matches letters a through z.
 * - `** /` prefix matches in any directory. For example, `** /foo/bar` matches the
 *   file or directory `bar` anywhere that is directly under directory `foo`.
 * - `/**` suffix matches everything inside. For example, `foo/**` matches all
 *   files inside directory `foo`, including all files in subdirectories below
 *   `foo`.
 * - `/** /` matches zero or more directories. For example, `a/** /b` matches
 *   `a/b`, `a/x/b`, `a/x/y/b`, and so on.
 * - `!` prefix negates a pattern. For example, a pattern of `src/**.rs` and
 *   `!foo.rs` would match all files with the `.rs` extension inside the `src`
 *   directory, except for any file named `foo.rs`.
 *
 * If git is being used for a package, the `exclude` field will be seeded with
 * the `gitignore` settings from the repository.
 *
 * ```toml
 * [package]
 * # ...
 * exclude = ["build/** /*.o", "doc/** /*.html"]
 * ```
 *
 * ```toml
 * [package]
 * # ...
 * include = ["src/** /*", "Cargo.toml"]
 * ```
 *
 * The options are mutually exclusive: setting `include` will override an
 * `exclude`. Note that `include` must be an exhaustive list of files as otherwise
 * necessary source files may not be included. The package's `Cargo.toml` is
 * automatically included.
 *
 * The include/exclude list is also used for change tracking in some situations.
 * For targets built with `rustdoc`, it is used to determine the list of files to
 * track to determine if the target should be rebuilt. If the package has a
 * [build script](https://doc.rust-lang.org/cargo/reference/build-scripts.html) that does not emit any `rerun-if-*` directives, then the
 * include/exclude list is used for tracking if the build script should be re-run
 * if any of those files change.
 */
export type Exclude = PackagePathPattern[];
/**
 * You can explicitly specify that a set of file patterns should be ignored or
 * included for the purposes of packaging. The patterns specified in the
 * `exclude` field identify a set of files that are not included, and the
 * patterns in `include` specify files that are explicitly included.
 *
 * The patterns should be [gitignore](https://git-scm.com/docs/gitignore)-style patterns. Briefly:
 *
 * - `foo` matches any file or directory with the name `foo` anywhere in the
 *   package. This is equivalent to the pattern `** /foo`.
 * - `/foo` matches any file or directory with the name `foo` only in the root of
 *   the package.
 * - `foo/` matches any *directory* with the name `foo` anywhere in the package.
 * - Common glob patterns like `*`, `?`, and `[]` are supported:
 *   - `*` matches zero or more characters except `/`.  For example, `*.html`
 *     matches any file or directory with the `.html` extension anywhere in the
 *     package.
 *   - `?` matches any character except `/`. For example, `foo?` matches `food`,
 *     but not `foo`.
 *   - `[]` allows for matching a range of characters. For example, `[ab]`
 *     matches either `a` or `b`. `[a-z]` matches letters a through z.
 * - `** /` prefix matches in any directory. For example, `** /foo/bar` matches the
 *   file or directory `bar` anywhere that is directly under directory `foo`.
 * - `/**` suffix matches everything inside. For example, `foo/**` matches all
 *   files inside directory `foo`, including all files in subdirectories below
 *   `foo`.
 * - `/** /` matches zero or more directories. For example, `a/** /b` matches
 *   `a/b`, `a/x/b`, `a/x/y/b`, and so on.
 * - `!` prefix negates a pattern. For example, a pattern of `src/**.rs` and
 *   `!foo.rs` would match all files with the `.rs` extension inside the `src`
 *   directory, except for any file named `foo.rs`.
 *
 * If git is being used for a package, the `exclude` field will be seeded with
 * the `gitignore` settings from the repository.
 *
 * ```toml
 * [package]
 * # ...
 * exclude = ["build/** /*.o", "doc/** /*.html"]
 * ```
 *
 * ```toml
 * [package]
 * # ...
 * include = ["src/** /*", "Cargo.toml"]
 * ```
 *
 * The options are mutually exclusive: setting `include` will override an
 * `exclude`. Note that `include` must be an exhaustive list of files as otherwise
 * necessary source files may not be included. The package's `Cargo.toml` is
 * automatically included.
 *
 * The include/exclude list is also used for change tracking in some situations.
 * For targets built with `rustdoc`, it is used to determine the list of files to
 * track to determine if the target should be rebuilt. If the package has a
 * [build script](https://doc.rust-lang.org/cargo/reference/build-scripts.html) that does not emit any `rerun-if-*` directives, then the
 * include/exclude list is used for tracking if the build script should be re-run
 * if any of those files change.
 */
export type Include = PackagePathPattern[];
/**
 * The `publish` field can be used to prevent a package from being published to a package registry (like *crates.io*) by mistake, for instance to keep a package
 * private in a company.
 *
 * ```toml
 * [package]
 * # ...
 * publish = false
 * ```
 *
 * The value may also be an array of strings which are registry names that are
 * allowed to be published to.
 *
 * ```toml
 * [package]
 * # ...
 * publish = ["some-registry-name"]
 * ```
 */
export type PackagePublish = Publish | WorkspaceInheritance;
/**
 * The `publish` field can be used to prevent a package from being published to a package registry (like *crates.io*) by mistake, for instance to keep a package
 * private in a company.
 *
 * ```toml
 * [package]
 * # ...
 * publish = false
 * ```
 *
 * The value may also be an array of strings which are registry names that are
 * allowed to be published to.
 *
 * ```toml
 * [package]
 * # ...
 * publish = ["some-registry-name"]
 * ```
 */
export type Publish = boolean | string[];
export type PlaydateMetadataAssets = AssetsRules | AssetsList;
/**
 * Path of files to include. Can be absolute, relative to the crate root, or/and glob.
 *
 * Left hand is where to put files, path in the resulting package.
 *
 * Right hand is a path or pattern to match files to include.
 */
export type Path = string;
/**
 * Include or exclude the file or glob-pattern.
 */
export type AssetsRulesInclude = boolean;
/**
 * List of paths to include.
 *
 * Items: Path
 *
 * Path to include.
 */
export type AssetsList = string[];
/**
 * Command string, fallback array, or platform-specific object
 */
export type CommandValue =
  | SingleCommand
  | CommandValue[]
  | (ShellFamilySpecific & {
      compile?: never;
      run?: never;
    });
export type SingleCommand = string | CompileRun;
/**
 * A different feature resolver algorithm can be used by specifying the resolver version in `Cargo.toml` like this:
 *
 * [package]
 * name = "my-package"
 * version = "1.0.0"
 * resolver = "2"
 *
 * The version "1" resolver is the original resolver that shipped with Cargo up to version 1.50. The default is "2" if the root package specifies edition = "2021" or a newer edition. Otherwise the default is "1".
 *
 * The version "2" resolver introduces changes in feature unification. See the features chapter for more details.
 *
 * The resolver is a global option that affects the entire workspace. The resolver version in dependencies is ignored, only the value in the top-level package will be used. If using a virtual workspace, the version should be specified in the [workspace] table, for example:
 *
 * [workspace]
 * members = ["member1", "member2"]
 * resolver = "2"
 */
export type Resolver = '1' | '2' | '3';
export type MetaBuild = string[];
export type Dependency = SemanticVersionRequirement | DetailedDependency;
/**
 * The [version requirement](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) of the target dependency.
 */
export type SemanticVersionRequirement = string;
export type DetailedDependency = (
  | {
      version: unknown;
    }
  | {
      path: unknown;
    }
  | {
      git: unknown;
    }
  | {
      workspace: unknown;
    }
) &
  (
    | {
        git?: never;
      }
    | {
        path?: never;
      }
  ) &
  (
    | {
        registry?: never;
      }
    | {
        'registry-index'?: never;
      }
  ) &
  (
    | {
        branch?: never;
      }
    | {
        tag?: never;
      }
  ) &
  (
    | {
        branch?: never;
      }
    | {
        rev?: never;
      }
  ) &
  (
    | {
        tag?: never;
      }
    | {
        rev?: never;
      }
  ) & {
    /**
     * Specify the name of the package.
     *
     * When writing a `[dependencies]` section in `Cargo.toml` the key you write for a
     * dependency typically matches up to the name of the crate you import from in the
     * code. For some projects, though, you may wish to reference the crate with a
     * different name in the code regardless of how it's published on crates.io. For
     * example you may wish to:
     *
     * * Avoid the need to  `use foo as bar` in Rust source.
     * * Depend on multiple versions of a crate.
     * * Depend on crates with the same name from different registries.
     *
     * To support this Cargo supports a `package` key in the `[dependencies]` section
     * of which package should be depended on:
     *
     * ```toml
     * [package]
     * name = "mypackage"
     * version = "0.0.1"
     *
     * [dependencies]
     * foo = "0.1"
     * bar = { git = "https://github.com/example/project", package = "foo" }
     * baz = { version = "0.1", registry = "custom", package = "foo" }
     * ```
     *
     * In this example, three crates are now available in your Rust code:
     *
     * ```rust
     * extern crate foo; // crates.io
     * extern crate bar; // git repository
     * extern crate baz; // registry `custom`
     * ```
     *
     * All three of these crates have the package name of `foo` in their own
     * `Cargo.toml`, so we're explicitly using the `package` key to inform Cargo that
     * we want the `foo` package even though we're calling it something else locally.
     * The `package` key, if not specified, defaults to the name of the dependency
     * being requested.
     *
     */
    package?: string;
    /**
     * Inherit this dependency from the workspace manifest.
     */
    workspace?: true;
    /**
     * Cargo supports **path dependencies** which are typically sub-crates that live within one repository.
     * Let's start off by making a new crate inside of our `hello_world` package:
     *
     * ```console
     * # inside of hello_world/
     * $ cargo new hello_utils
     * ```
     *
     * This will create a new folder `hello_utils` inside of which a `Cargo.toml` and
     * `src` folder are ready to be configured. In order to tell Cargo about this, open
     * up `hello_world/Cargo.toml` and add `hello_utils` to your dependencies:
     *
     * ```toml
     * [dependencies]
     * hello_utils = { path = "hello_utils" }
     * ```
     *
     * This tells Cargo that we depend on a crate called `hello_utils` which is found
     * in the `hello_utils` folder (relative to the `Cargo.toml` it's written in).
     */
    path?: string;
    /**
     * To depend on a library located in a `git` repository, the minimum information
     * you need to specify is the location of the repository with the `git` key:
     *
     * ```toml
     * [dependencies]
     * rand = { git = "https://github.com/rust-lang-nursery/rand" }
     * ```
     *
     * Cargo will fetch the `git` repository at this location then look for a
     * `Cargo.toml` for the requested crate anywhere inside the `git` repository
     * (not necessarily at the root - for example, specifying a member crate name
     * of a workspace and setting `git` to the repository containing the workspace).
     *
     * Since we haven't specified any other information, Cargo assumes that
     * we intend to use the latest commit on the main branch to build our package.
     * You can combine the `git` key with the `rev`, `tag`, or `branch` keys to
     * specify something else. Here's an example of specifying that you want to use
     * the latest commit on a branch named `next`:
     *
     * ```toml
     * [dependencies]
     * rand = { git = "https://github.com/rust-lang-nursery/rand", branch = "next" }
     * ```
     *
     * See [Git Authentication](https://doc.rust-lang.org/cargo/appendix/git-authentication.html) for help with git authentication for private repos.
     *
     * > **Note**: [crates.io](https://crates.io/) does not allow packages to be published with `git`
     * > dependencies (`git` [dev-dependencies](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#development-dependencies) are ignored). See the [Multiple
     * > locations](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#multiple-locations) section for a fallback alternative.
     *
     */
    git?: string;
    /**
     * Specify the Git branch to use in case of a [Git dependency](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#specifying-dependencies-from-git-repositories).
     */
    branch?: string;
    /**
     * Specify the Git revision to use in case of a [Git dependency](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#choice-of-commit).
     *
     * This can be a commit hash, or a named reference exposed by the remote repository. GitHub Pull Requests may be specified using the `refs/pull/ID/head` format.
     */
    rev?: string;
    /**
     * Specify the Git tag to use in case of a [Git dependency](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#specifying-dependencies-from-git-repositories).
     */
    tag?: string;
    version?: SemanticVersionRequirement;
    /**
     * Use the default features of the dependency.
     */
    'default-features'?: boolean;
    /**
     * "default_features" is deprecated. Use "default-features" instead.
     * @deprecated
     */
    default_features?: boolean;
    /**
     * List of features to activate in the dependency.
     *
     * Items: List of features to activate in the dependency.
     */
    features?: string[];
    /**
     * Mark the dependency as optional.
     *
     * Optional dependencies can be activated through features.
     */
    optional?: true;
    public?: boolean;
    /**
     * Specifies the Cargo target to build for an artifact dependency.
     */
    artifact?: string | string[];
    /**
     * Whether to also build the dependency's library as a normal Rust lib dependency. This field can only be specified when artifact is specified.
     */
    lib?: boolean;
    /**
     * The platform target to build the artifact dependency for. This field can only be specified when artifact is specified.
     */
    target?: string;
    /**
     * To specify a dependency from a registry other than [crates.io](https://crates.io), first the
     * registry must be configured in a `.cargo/config.toml` file. See the [registries
     * documentation](https://doc.rust-lang.org/cargo/reference/registries.html) for more information. In the dependency, set the `registry` key
     * to the name of the registry to use.
     *
     * ```toml
     * [dependencies]
     * some-crate = { version = "1.0", registry = "my-registry" }
     * ```
     *
     * > **Note**: [crates.io](https://crates.io) does not allow packages to be published with
     * > dependencies on other registries.
     *
     */
    registry?: string;
    'registry-index'?: string;
  };
export type Lint = LintLevel | DetailedLint;
/**
 * Specify the [lint level](https://doc.rust-lang.org/rustc/lints/levels.html) for a lint or lint group.
 *
 * Specify the lint level for a lint or lint group.
 */
export type LintLevel = 'forbid' | 'deny' | 'warn' | 'allow';
export type CargoLintsRustdocLint = LintLevel | CargoLintsRustdocDetailedLint;
export type CargoLintsCargoLint = LintLevel | CargoLintsCargoDetailedLint;
/**
 * In addition to the built-in profiles, additional custom profiles can be defined.
 */
export type Inherits = string;
/**
 * The `opt-level` setting controls the [`-C opt-level` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#opt-level) which controls the level
 * of optimization. Higher optimization levels may produce faster runtime code at
 * the expense of longer compiler times. Higher levels may also change and
 * rearrange the compiled code which may make it harder to use with a debugger.
 *
 * It is recommended to experiment with different levels to find the right
 * balance for your project. There may be surprising results, such as level `3`
 * being slower than `2`, or the `"s"` and `"z"` levels not being necessarily
 * smaller. You may also want to reevaluate your settings over time as newer
 * versions of `rustc` changes optimization behavior.
 *
 * See also [Profile Guided Optimization](https://doc.rust-lang.org/rustc/profile-guided-optimization.html) for more advanced optimization
 * techniques.
 */
export type OptimizationLevel = 's' | 'z' | 0 | 1 | 2 | 3;
/**
 * The `debug` setting controls the [`-C debuginfo` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#debuginfo) which controls the
 * amount of debug information included in the compiled binary.
 */
export type DebugLevel =
  'none' | 'line-directives-only' | 'line-tables-only' | 'limited' | 'full' | boolean | 0 | 1 | 2;
/**
 * The split-debuginfo setting controls the -C split-debuginfo flag which controls whether debug information, if generated, is either placed in the executable itself or adjacent to it. This can be useful for reducing the size of the executable, but may make it harder to debug the executable.
 */
export type SplitDebuginfo =
  /**
   * This is the default for platforms with ELF binaries and windows-gnu (not Windows MSVC and not macOS). This typically means that DWARF debug information can be found in the final artifact in sections of the executable. This option is not supported on Windows MSVC. On macOS this options prevents the final execution of dsymutil to generate debuginfo.
   */
  | 'off'
  /**
   * This is the default for Windows MSVC and macOS. The term "packed" here means that all the debug information is packed into a separate file from the main executable. On Windows MSVC this is a *.pdb file, on macOS this is a *.dSYM folder, and on other platforms this is a *.dwp file.
   */
  | 'packed'
  /**
   * This means that debug information will be found in separate files for each compilation unit (object file). This is not supported on Windows MSVC. On macOS this means the original object files will contain debug information. On other Unix platforms this means that *.dwo files will contain debug information.
   */
  | 'unpacked';
export type Strip =
  /**
   * The strip option controls the -C strip flag, which directs rustc to strip either symbols or debuginfo from a binary.
   */
  ('none' | 'debuginfo' | 'symbols') | EquivalentToSymbols | EquivalentToNone;
/**
 * The strip option controls the -C strip flag, which directs rustc to strip either symbols or debuginfo from a binary.
 */
export type EquivalentToSymbols = true;
/**
 * The strip option controls the -C strip flag, which directs rustc to strip either symbols or debuginfo from a binary.
 */
export type EquivalentToNone = false;
/**
 * The `debug-assertions` setting controls the [`-C debug-assertions` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#debug-assertions) which
 * turns `cfg(debug_assertions)` [conditional compilation](https://doc.rust-lang.org/reference/conditional-compilation.html#debug_assertions) on or off. Debug
 * assertions are intended to include runtime validation which is only available
 * in debug/development builds. These may be things that are too expensive or
 * otherwise undesirable in a release build. Debug assertions enables the
 * [`debug_assert!` macro](https://doc.rust-lang.org/std/macro.debug_assert.html) in the standard library.
 */
export type DebugAssertions = boolean;
/**
 * The `overflow-checks` setting controls the [`-C overflow-checks` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#overflow-checks) which
 * controls the behavior of [runtime integer overflow](https://doc.rust-lang.org/reference/expressions/operator-expr.html#overflow). When overflow-checks are
 * enabled, a panic will occur on overflow.
 */
export type OverflowChecks = boolean;
/**
 * The `lto` setting controls the [`-C lto` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#lto) which controls LLVM's [link time optimizations](https://llvm.org/docs/LinkTimeOptimization.html). LTO can produce better optimized code, using
 * whole-program analysis, at the cost of longer linking time.
 *
 * See also the [`-C linker-plugin-lto`](https://doc.rust-lang.org/rustc/codegen-options/index.html#linker-plugin-lto) `rustc` flag for cross-language LTO.
 */
export type Lto = 'fat' | 'thin' | 'off' | boolean;
/**
 * The `panic` setting controls the [`-C panic` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#panic) which controls which panic
 * strategy to use.
 *
 * When set to `"unwind"`, the actual value depends on the default of the target
 * platform. For example, the NVPTX platform does not support unwinding, so it
 * always uses `"abort"`.
 *
 * Tests, benchmarks, build scripts, and proc macros ignore the `panic` setting.
 * The `rustc` test harness currently requires `unwind` behavior. See the
 * [`panic-abort-tests`](https://doc.rust-lang.org/cargo/reference/unstable.html#panic-abort-tests) unstable flag which enables `abort` behavior.
 *
 * Additionally, when using the `abort` strategy and building a test, all of the
 * dependencies will also be forced to built with the `unwind` strategy.
 */
export type Panic = 'unwind' | 'abort' | 'immediate-abort';
/**
 * The `incremental` setting controls the [`-C incremental` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#incremental) which controls
 * whether or not incremental compilation is enabled. Incremental compilation
 * causes `rustc` to to save additional information to disk which will be reused
 * when recompiling the crate, improving re-compile times. The additional
 * information is stored in the `target` directory.
 *
 * The valid options are:
 *
 * * `true`: enabled
 * * `false`: disabled
 *
 * Incremental compilation is only used for workspace members and "path"
 * dependencies.
 *
 * The incremental value can be overridden globally with the `CARGO_INCREMENTAL`
 * [environment variable](https://doc.rust-lang.org/cargo/reference/environment-variables.html) or the [`build.incremental`](https://doc.rust-lang.org/cargo/reference/config.html#buildincremental) config variable.
 */
export type Incremental = boolean;
/**
 * The `codegen-units` setting controls the [`-C codegen-units` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#codegen-units) which
 * controls how many "code generation units" a crate will be split into. More
 * code generation units allows more of a crate to be processed in parallel
 * possibly reducing compile time, but may produce slower code.
 *
 * This option takes an integer greater than 0.
 *
 * The default is 256 for [incremental](https://doc.rust-lang.org/cargo/reference/profiles.html#incremental) builds, and 16 for
 * non-incremental builds.
 */
export type CodegenUnits = number;
/**
 * The `rpath` setting controls the [`-C rpath` flag](https://doc.rust-lang.org/rustc/codegen-options/index.html#rpath) which controls
 * whether or not [`rpath`](https://en.wikipedia.org/wiki/Rpath) is enabled.
 */
export type Rpath = boolean;

/**
 * A schema for `Cargo.toml`.
 */
export interface CargoToml {
  'cargo-features'?: string[];
  package?: Package;
  /**
   * [project] is deprecated. Use [package] instead.
   * @deprecated
   */
  project?: Package;
  /**
   * [crates.io](https://crates.io) can display various badges for build status, test coverage, etc. for
   * each crate. All badges are optional.
   *
   * - The badges pertaining to build status that are currently available are
   *   Appveyor, CircleCI, Cirrus CI, GitLab, Azure DevOps, Travis CI and Bitbucket
   *   Pipelines.
   * - Available badges pertaining to code test coverage are Codecov and Coveralls.
   * - There are also maintenance-related badges based on isitmaintained.com
   *   which state the issue resolution time, percent of open issues, and future
   *   maintenance intentions.
   *
   * Most badge specifications require a `repository` key. It is expected to be in
   * `user/repo` format.
   *
   * ```toml
   * [badges]
   *
   * # Appveyor: `repository` is required. `branch` is optional; default is `master`
   * # `service` is optional; valid values are `github` (default), `bitbucket`, and
   * # `gitlab`; `id` is optional; you can specify the appveyor project id if you
   * # want to use that instead. `project_name` is optional; use when the repository
   * # name differs from the appveyor project name.
   * appveyor = { repository = "...", branch = "master", service = "github" }
   *
   * # Circle CI: `repository` is required. `branch` is optional; default is `master`
   * circle-ci = { repository = "...", branch = "master" }
   *
   * # Cirrus CI: `repository` is required. `branch` is optional; default is `master`
   * cirrus-ci = { repository = "...", branch = "master" }
   *
   * # GitLab: `repository` is required. `branch` is optional; default is `master`
   * gitlab = { repository = "...", branch = "master" }
   *
   * # Azure DevOps: `project` is required. `pipeline` is required. `build` is optional; default is `1`
   * # Note: project = `organization/project`, pipeline = `name_of_pipeline`, build = `definitionId`
   * azure-devops = { project = "...", pipeline = "...", build="2" }
   *
   * # Travis CI: `repository` in format "<user>/<project>" is required.
   * # `branch` is optional; default is `master`
   * travis-ci = { repository = "...", branch = "master" }
   *
   * # Bitbucket Pipelines: `repository` is required. `branch` is required
   * bitbucket-pipelines = { repository = "...", branch = "master" }
   *
   * # Codecov: `repository` is required. `branch` is optional; default is `master`
   * # `service` is optional; valid values are `github` (default), `bitbucket`, and
   * # `gitlab`.
   * codecov = { repository = "...", branch = "master", service = "github" }
   *
   * # Coveralls: `repository` is required. `branch` is optional; default is `master`
   * # `service` is optional; valid values are `github` (default) and `bitbucket`.
   * coveralls = { repository = "...", branch = "master", service = "github" }
   *
   * # Is it maintained resolution time: `repository` is required.
   * is-it-maintained-issue-resolution = { repository = "..." }
   *
   * # Is it maintained percentage of open issues: `repository` is required.
   * is-it-maintained-open-issues = { repository = "..." }
   *
   * # Maintenance: `status` is required. Available options are:
   * # - `actively-developed`: New features are being added and bugs are being fixed.
   * # - `passively-maintained`: There are no plans for new features, but the maintainer intends to
   * #   respond to issues that get filed.
   * # - `as-is`: The crate is feature complete, the maintainer does not intend to continue working on
   * #   it or providing support, but it works for the purposes it was designed for.
   * # - `experimental`: The author wants to share it with the community but is not intending to meet
   * #   anyone's particular use case.
   * # - `looking-for-maintainer`: The current maintainer would like to transfer the crate to someone
   * #   else.
   * # - `deprecated`: The maintainer does not recommend using this crate (the description of the crate
   * #   can describe why, there could be a better solution available or there could be problems with
   * #   the crate that the author does not want to fix).
   * # - `none`: Displays no badge on crates.io, since the maintainer has not chosen to specify
   * #   their intentions, potential crate users will need to investigate on their own.
   * maintenance = { status = "..." }
   * ```
   */
  badges?: {
    [k: string]:
      | {
          [k: string]: string | undefined;
        }
      | undefined;
  };
  /**
   * Cargo supports features to allow expression of:
   *
   * * conditional compilation options (usable through `cfg` attributes);
   * * optional dependencies, which enhance a package, but are not required; and
   * * clusters of optional dependencies, such as `postgres-all`, that would include the
   *   `postgres` package, the `postgres-macros` package, and possibly other packages
   *   (such as development-time mocking libraries, debugging tools, etc.).
   *
   * A feature of a package is either an optional dependency, or a set of other
   * features.
   *
   */
  features?: {
    /**
     * Default Feature
     *
     * The default features of the crate.
     */
    default?: string[];
    [k: string]: string[] | undefined;
  };
  lib?: Target;
  /**
   * Binary targets are executable programs that can be run after being compiled.
   * The default binary filename is `src/main.rs`, which defaults to the name of
   * the package. Additional binaries are stored in the [`src/bin/`
   * directory](https://doc.rust-lang.org/cargo/guide/project-layout.html). The settings for each binary can be [customized](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#configuring-a-target) in the `[[bin]]` tables in `Cargo.toml`.
   *
   * Binaries can use the public API of the package's library. They are also linked
   * with the [`[dependencies]`](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) defined in `Cargo.toml`.
   *
   * You can run individual binaries with the [`cargo run`](https://doc.rust-lang.org/cargo/commands/cargo-run.html) command with the `--bin
   * <bin-name>` option. [`cargo install`](https://doc.rust-lang.org/cargo/commands/cargo-install.html) can be used to copy the executable to a
   * common location.
   *
   * ```toml
   * # Example of customizing binaries in Cargo.toml.
   * [[bin]]
   * name = "cool-tool"
   * test = false
   * bench = false
   *
   * [[bin]]
   * name = "frobnicator"
   * required-features = ["frobnicate"]
   * ```
   *
   * Items: Binary targets are executable programs that can be run after being compiled.
   * The default binary filename is `src/main.rs`, which defaults to the name of
   * the package. Additional binaries are stored in the [`src/bin/`
   * directory](https://doc.rust-lang.org/cargo/guide/project-layout.html). The settings for each binary can be [customized](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#configuring-a-target) in the `[[bin]]` tables in `Cargo.toml`.
   *
   * Binaries can use the public API of the package's library. They are also linked
   * with the [`[dependencies]`](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) defined in `Cargo.toml`.
   *
   * You can run individual binaries with the [`cargo run`](https://doc.rust-lang.org/cargo/commands/cargo-run.html) command with the `--bin
   * <bin-name>` option. [`cargo install`](https://doc.rust-lang.org/cargo/commands/cargo-install.html) can be used to copy the executable to a
   * common location.
   *
   * ```toml
   * # Example of customizing binaries in Cargo.toml.
   * [[bin]]
   * name = "cool-tool"
   * test = false
   * bench = false
   *
   * [[bin]]
   * name = "frobnicator"
   * required-features = ["frobnicate"]
   * ```
   */
  bin?: Target[];
  /**
   * Files located under the [examples directory](https://doc.rust-lang.org/cargo/guide/project-layout.html) are example uses of the functionality provided by the library. When compiled, they are placed in the[ target/debug/examples directory](https://doc.rust-lang.org/cargo/guide/build-cache.html).
   *
   * Examples can use the public API of the package's library. They are also linked with the [dependencies](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) and [dev-dependencies](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#development-dependencies) defined in `Cargo.toml`.
   *
   * By default, examples are executable binaries (with a `main()` function). You
   * can specify the [`crate-type` field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-crate-type-field) to make an example
   * be compiled as a library:
   *
   * ```toml
   * [[example]]
   * name = "foo"
   * crate-type = ["staticlib"]
   * ```
   *
   * You can run individual executable examples with the [`cargo run`](https://doc.rust-lang.org/cargo/commands/cargo-run.html) command with
   * the `--example <example-name>` option. Library examples can be built with
   * [`cargo build`](https://doc.rust-lang.org/cargo/commands/cargo-build.html) with the `--example <example-name>` option. [`cargo install`](https://doc.rust-lang.org/cargo/commands/cargo-install.html)
   * with the `--example <example-name>` option can be used to copy executable
   * binaries to a common location. Examples are compiled by [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html) by
   * default to protect them from bit-rotting. Set [the `test`
   * field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-test-field) to `true` if you have `#[test]` functions in the
   * example that you want to run with [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html).
   *
   *
   * Items: Files located under the [examples directory](https://doc.rust-lang.org/cargo/guide/project-layout.html) are example uses of the functionality provided by the library. When compiled, they are placed in the[ target/debug/examples directory](https://doc.rust-lang.org/cargo/guide/build-cache.html).
   *
   * Examples can use the public API of the package's library. They are also linked with the [dependencies](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) and [dev-dependencies](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#development-dependencies) defined in `Cargo.toml`.
   *
   * By default, examples are executable binaries (with a `main()` function). You
   * can specify the [`crate-type` field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-crate-type-field) to make an example
   * be compiled as a library:
   *
   * ```toml
   * [[example]]
   * name = "foo"
   * crate-type = ["staticlib"]
   * ```
   *
   * You can run individual executable examples with the [`cargo run`](https://doc.rust-lang.org/cargo/commands/cargo-run.html) command with
   * the `--example <example-name>` option. Library examples can be built with
   * [`cargo build`](https://doc.rust-lang.org/cargo/commands/cargo-build.html) with the `--example <example-name>` option. [`cargo install`](https://doc.rust-lang.org/cargo/commands/cargo-install.html)
   * with the `--example <example-name>` option can be used to copy executable
   * binaries to a common location. Examples are compiled by [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html) by
   * default to protect them from bit-rotting. Set [the `test`
   * field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-test-field) to `true` if you have `#[test]` functions in the
   * example that you want to run with [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html).
   *
   */
  example?: Target[];
  /**
   * Files located under the [`tests` directory](https://doc.rust-lang.org/cargo/guide/project-layout.html) are integration
   * tests. When you run [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html), Cargo will compile each of these files as
   * a separate crate, and execute them.
   *
   * Integration tests can use the public API of the package's library. They are
   * also linked with the [`[dependencies]`](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) and
   * [`[dev-dependencies]`](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#development-dependencies) defined in `Cargo.toml`.
   *
   * If you want to share code among multiple integration tests, you can place it
   * in a separate module such as `tests/common/mod.rs` and then put `mod common;`
   * in each test to import it.
   *
   * Each integration test results in a separate executable binary, and [`cargo
   * test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html) will run them serially. In some cases this can be inefficient, as it
   * can take longer to compile, and may not make full use of multiple CPUs when
   * running the tests. If you have a lot of integration tests, you may want to
   * consider creating a single integration test, and split the tests into multiple
   * modules. The libtest harness will automatically find all of the `#[test]`
   * annotated functions and run them in parallel. You can pass module names to
   * [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html) to only run the tests within that module.
   *
   * Binary targets are automatically built if there is an integration test. This
   * allows an integration test to execute the binary to exercise and test its
   * behavior. The `CARGO_BIN_EXE_<name>` [environment variable](https://doc.rust-lang.org/cargo/reference/environment-variables.html#environment-variables-cargo-sets-for-crates) is set when the
   * integration test is built so that it can use the [`env` macro](https://doc.rust-lang.org/std/macro.env.html) to locate the
   * executable.
   *
   * Items: Files located under the [`tests` directory](https://doc.rust-lang.org/cargo/guide/project-layout.html) are integration
   * tests. When you run [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html), Cargo will compile each of these files as
   * a separate crate, and execute them.
   *
   * Integration tests can use the public API of the package's library. They are
   * also linked with the [`[dependencies]`](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) and
   * [`[dev-dependencies]`](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#development-dependencies) defined in `Cargo.toml`.
   *
   * If you want to share code among multiple integration tests, you can place it
   * in a separate module such as `tests/common/mod.rs` and then put `mod common;`
   * in each test to import it.
   *
   * Each integration test results in a separate executable binary, and [`cargo
   * test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html) will run them serially. In some cases this can be inefficient, as it
   * can take longer to compile, and may not make full use of multiple CPUs when
   * running the tests. If you have a lot of integration tests, you may want to
   * consider creating a single integration test, and split the tests into multiple
   * modules. The libtest harness will automatically find all of the `#[test]`
   * annotated functions and run them in parallel. You can pass module names to
   * [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html) to only run the tests within that module.
   *
   * Binary targets are automatically built if there is an integration test. This
   * allows an integration test to execute the binary to exercise and test its
   * behavior. The `CARGO_BIN_EXE_<name>` [environment variable](https://doc.rust-lang.org/cargo/reference/environment-variables.html#environment-variables-cargo-sets-for-crates) is set when the
   * integration test is built so that it can use the [`env` macro](https://doc.rust-lang.org/std/macro.env.html) to locate the
   * executable.
   */
  test?: Target[];
  /**
   * Benchmarks provide a way to test the performance of your code using the
   * [`cargo bench`](https://doc.rust-lang.org/cargo/commands/cargo-bench.html) command. They follow the same structure as [tests](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#tests),
   * with each benchmark function annotated with the `#[bench]` attribute.
   * Similarly to tests:
   *
   * * Benchmarks are placed in the [`benches` directory](https://doc.rust-lang.org/cargo/guide/project-layout.html).
   * * Benchmark functions defined in libraries and binaries have access to the
   *   *private* API within the target they are defined in. Benchmarks in the
   *   `benches` directory may use the *public* API.
   * * [The `bench` field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-bench-field) can be used to define which targets
   *   are benchmarked by default.
   * * [The `harness` field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-harness-field) can be used to disable the
   *   built-in harness.
   *
   * > **Note**: The [`#[bench]`
   * > attribute](https://doc.rust-lang.org/unstable-book/library-features/test.html) is currently
   * > unstable and only available on the [nightly channel](https://doc.rust-lang.org/book/appendix-07-nightly-rust.html). There are some
   * > packages available on [crates.io](https://crates.io/keywords/benchmark) that
   * > may help with running benchmarks on the stable channel, such as
   * > [Criterion](https://crates.io/crates/criterion).
   *
   * Items: Benchmarks provide a way to test the performance of your code using the
   * [`cargo bench`](https://doc.rust-lang.org/cargo/commands/cargo-bench.html) command. They follow the same structure as [tests](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#tests),
   * with each benchmark function annotated with the `#[bench]` attribute.
   * Similarly to tests:
   *
   * * Benchmarks are placed in the [`benches` directory](https://doc.rust-lang.org/cargo/guide/project-layout.html).
   * * Benchmark functions defined in libraries and binaries have access to the
   *   *private* API within the target they are defined in. Benchmarks in the
   *   `benches` directory may use the *public* API.
   * * [The `bench` field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-bench-field) can be used to define which targets
   *   are benchmarked by default.
   * * [The `harness` field](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#the-harness-field) can be used to disable the
   *   built-in harness.
   *
   * > **Note**: The [`#[bench]`
   * > attribute](https://doc.rust-lang.org/unstable-book/library-features/test.html) is currently
   * > unstable and only available on the [nightly channel](https://doc.rust-lang.org/book/appendix-07-nightly-rust.html). There are some
   * > packages available on [crates.io](https://crates.io/keywords/benchmark) that
   * > may help with running benchmarks on the stable channel, such as
   * > [Criterion](https://crates.io/crates/criterion).
   */
  bench?: Target[];
  dependencies?: DependencyTable;
  'dev-dependencies'?: DevDependencyTable;
  /**
   * [dev_dependencies] is deprecated. Use [dev-dependencies] instead.
   * @deprecated
   */
  dev_dependencies?: {
    [k: string]: Dependency | undefined;
  };
  'build-dependencies'?: BuildDependencyTable;
  /**
   * [build_dependencies] is deprecated. Use [build-dependencies] instead.
   * @deprecated
   */
  build_dependencies?: {
    [k: string]: Dependency | undefined;
  };
  target?: {
    [k: string]: Platform | undefined;
  };
  /**
   * Override the default level of lints from different tools by assigning them to a new level in a table.
   */
  lints?:
    | Lints
    | {
        /**
         * Inherit lints from the workspace manifest.
         */
        workspace: boolean;
        cargo?: never;
        clippy?: never;
        rust?: never;
        rustdoc?: never;
      };
  /**
   * Hints for compiling this package. Cargo warns about and ignores unknown hints or hint values.
   */
  hints?: {
    'min-opt-level'?: unknown;
    'mostly-unused'?: unknown;
    [k: string]: unknown | undefined;
  };
  workspace?: Workspace;
  profile?: Profiles;
  /**
   * The `[patch]` section of `Cargo.toml` can be used to override dependencies
   * with other copies. The syntax is similar to the
   * [`[dependencies]`](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) section.
   *
   *
   */
  patch?: {
    'crates-io'?: OverrideTheDependencyOnCratesIo;
    [k: string]:
      | {
          [k: string]: Dependency | undefined;
        }
      | OverrideTheDependencyOnCratesIo
      | undefined;
  };
  replace?: HiddenDependencyTable;
}
/**
 * The only field required by Cargo is [`name`](https://doc.rust-lang.org/cargo/reference/manifest.html#the-name-field).
 *  If publishing to a registry, the registry may
 * require additional fields. See the notes below and [the publishing chapter](https://doc.rust-lang.org/cargo/reference/publishing.html) for requirements for publishing to [crates.io](https://crates.io/).
 */
export interface Package {
  /**
   * The package name is an identifier used to refer to the package. It is used
   * when listed as a dependency in another package, and as the default name of
   * inferred lib and bin targets.
   *
   * The name must use only [alphanumeric](https://doc.rust-lang.org/std/primitive.char.html#method.is_alphanumeric) characters or `-` or `_`, and cannot be empty.
   * Note that [`cargo new`](https://doc.rust-lang.org/cargo/commands/cargo-new.html) and [`cargo init`](https://doc.rust-lang.org/cargo/commands/cargo-init.html) impose some additional restrictions on
   * the package name, such as enforcing that it is a valid Rust identifier and not
   * a keyword. [crates.io](https://crates.io) imposes even more restrictions, such as
   * enforcing only ASCII characters, not a reserved name, not a special Windows
   * name such as "nul", is not too long, etc.
   */
  name: string;
  version?: VersionSemanticVersion;
  authors?: PackageAuthors;
  edition?: PackageEdition;
  'rust-version'?: PackageRustVersion;
  description?: PackageDescription;
  documentation?: PackageDocumentation;
  readme?: PackageReadme;
  homepage?: PackageHomepage;
  repository?: PackageRepository;
  license?: PackageLicense;
  'license-file'?: PackageLicenseFile;
  keywords?: PackageKeywords;
  categories?: PackageCategories;
  /**
   * The `workspace` field can be used to configure the workspace that this package
   * will be a member of. If not specified this will be inferred as the first
   * `Cargo.toml` with `[workspace]` upwards in the filesystem. Setting this is
   * useful if the member is not inside a subdirectory of the workspace root.
   *
   * ```toml
   * [package]
   * # ...
   * workspace = "path/to/workspace/root"
   * ```
   *
   * This field cannot be specified if the manifest already has a `[workspace]`
   * table defined. That is, a crate cannot both be a root crate in a workspace
   * (contain `[workspace]`) and also be a member crate of another workspace
   * (contain `package.workspace`).
   *
   * For more information, see the [workspaces chapter](https://doc.rust-lang.org/cargo/reference/workspaces.html).
   */
  workspace?: string;
  build?: Build;
  /**
   * The `links` field specifies the name of a native library that is being linked
   * to. More information can be found in the [`links`](https://doc.rust-lang.org/cargo/reference/build-scripts.html#the-links-manifest-key) section of the build
   * script guide.
   *
   * ```toml
   * [package]
   * # ...
   * links = "foo"
   * ```
   */
  links?: string;
  exclude?: PackageExclude;
  /**
   * You can explicitly specify that a set of file patterns should be ignored or
   * included for the purposes of packaging. The patterns specified in the
   * `exclude` field identify a set of files that are not included, and the
   * patterns in `include` specify files that are explicitly included.
   *
   * The patterns should be [gitignore](https://git-scm.com/docs/gitignore)-style patterns. Briefly:
   *
   * - `foo` matches any file or directory with the name `foo` anywhere in the
   *   package. This is equivalent to the pattern `** /foo`.
   * - `/foo` matches any file or directory with the name `foo` only in the root of
   *   the package.
   * - `foo/` matches any *directory* with the name `foo` anywhere in the package.
   * - Common glob patterns like `*`, `?`, and `[]` are supported:
   *   - `*` matches zero or more characters except `/`.  For example, `*.html`
   *     matches any file or directory with the `.html` extension anywhere in the
   *     package.
   *   - `?` matches any character except `/`. For example, `foo?` matches `food`,
   *     but not `foo`.
   *   - `[]` allows for matching a range of characters. For example, `[ab]`
   *     matches either `a` or `b`. `[a-z]` matches letters a through z.
   * - `** /` prefix matches in any directory. For example, `** /foo/bar` matches the
   *   file or directory `bar` anywhere that is directly under directory `foo`.
   * - `/**` suffix matches everything inside. For example, `foo/**` matches all
   *   files inside directory `foo`, including all files in subdirectories below
   *   `foo`.
   * - `/** /` matches zero or more directories. For example, `a/** /b` matches
   *   `a/b`, `a/x/b`, `a/x/y/b`, and so on.
   * - `!` prefix negates a pattern. For example, a pattern of `src/**.rs` and
   *   `!foo.rs` would match all files with the `.rs` extension inside the `src`
   *   directory, except for any file named `foo.rs`.
   *
   * If git is being used for a package, the `exclude` field will be seeded with
   * the `gitignore` settings from the repository.
   *
   * ```toml
   * [package]
   * # ...
   * exclude = ["build/** /*.o", "doc/** /*.html"]
   * ```
   *
   * ```toml
   * [package]
   * # ...
   * include = ["src/** /*", "Cargo.toml"]
   * ```
   *
   * The options are mutually exclusive: setting `include` will override an
   * `exclude`. Note that `include` must be an exhaustive list of files as otherwise
   * necessary source files may not be included. The package's `Cargo.toml` is
   * automatically included.
   *
   * The include/exclude list is also used for change tracking in some situations.
   * For targets built with `rustdoc`, it is used to determine the list of files to
   * track to determine if the target should be rebuilt. If the package has a
   * [build script](https://doc.rust-lang.org/cargo/reference/build-scripts.html) that does not emit any `rerun-if-*` directives, then the
   * include/exclude list is used for tracking if the build script should be re-run
   * if any of those files change.
   */
  include?: Include | WorkspaceInheritance;
  publish?: PackagePublish;
  /**
   * Cargo by default will warn about unused keys in `Cargo.toml` to assist in
   * detecting typos and such. The `package.metadata` table, however, is completely
   * ignored by Cargo and will not be warned about. This section can be used for
   * tools which would like to store package configuration in `Cargo.toml`. For
   * example:
   *
   * ```toml
   * [package]
   * name = "..."
   * # ...
   *
   * # Metadata used when generating an Android APK, for example.
   * [package.metadata.android]
   * package-name = "my-awesome-android-app"
   * assets = "path/to/static"
   * ```
   *
   */
  metadata?: {
    playdate?: PlaydatePackageMetadata;
    quikrun?: Quikrun;
    [k: string]: unknown | undefined;
  };
  /**
   * The `default-run` field in the `[package]` section of the manifest can be used
   * to specify a default binary picked by [`cargo run`](https://doc.rust-lang.org/cargo/commands/cargo-run.html). For example, when there is
   * both `src/bin/a.rs` and `src/bin/b.rs`:
   *
   * ```toml
   * [package]
   * default-run = "a"
   * ```
   */
  'default-run'?: string;
  /**
   * Disable automatic discovery of `lib` targets.
   *
   * Disabling automatic discovery should only be needed for specialized
   * situations. For example, if you have a library where you want a *module* named
   * `bin`, this would present a problem because Cargo would usually attempt to
   * compile anything in the `bin` directory as an executable. Here is a sample
   * layout of this scenario:
   *
   * ```
   * ├── Cargo.toml
   * └── src
   *     ├── lib.rs
   *     └── bin
   *         └── mod.rs
   * ```
   *
   */
  autolib?: boolean;
  /**
   * Disable automatic discovery of `bin` targets.
   *
   * Disabling automatic discovery should only be needed for specialized
   * situations. For example, if you have a library where you want a *module* named
   * `bin`, this would present a problem because Cargo would usually attempt to
   * compile anything in the `bin` directory as an executable. Here is a sample
   * layout of this scenario:
   *
   * ```
   * ├── Cargo.toml
   * └── src
   *     ├── lib.rs
   *     └── bin
   *         └── mod.rs
   * ```
   *
   * To prevent Cargo from inferring `src/bin/mod.rs` as an executable, set
   * this to `false` to disable auto-discovery.
   */
  autobins?: boolean;
  /**
   * Disable automatic discovery of `example` targets.
   *
   * Disabling automatic discovery should only be needed for specialized
   * situations. For example, if you have a library where you want a *module* named
   * `bin`, this would present a problem because Cargo would usually attempt to
   * compile anything in the `bin` directory as an executable. Here is a sample
   * layout of this scenario:
   *
   * ```
   * ├── Cargo.toml
   * └── src
   *     ├── lib.rs
   *     └── bin
   *         └── mod.rs
   * ```
   *
   */
  autoexamples?: boolean;
  /**
   * Disable automatic discovery of `test` targets.
   *
   * Disabling automatic discovery should only be needed for specialized
   * situations. For example, if you have a library where you want a *module* named
   * `bin`, this would present a problem because Cargo would usually attempt to
   * compile anything in the `bin` directory as an executable. Here is a sample
   * layout of this scenario:
   *
   * ```
   * ├── Cargo.toml
   * └── src
   *     ├── lib.rs
   *     └── bin
   *         └── mod.rs
   * ```
   *
   */
  autotests?: boolean;
  /**
   * Disable automatic discovery of `bench` targets.
   *
   * Disabling automatic discovery should only be needed for specialized
   * situations. For example, if you have a library where you want a *module* named
   * `bin`, this would present a problem because Cargo would usually attempt to
   * compile anything in the `bin` directory as an executable. Here is a sample
   * layout of this scenario:
   *
   * ```
   * ├── Cargo.toml
   * └── src
   *     ├── lib.rs
   *     └── bin
   *         └── mod.rs
   * ```
   *
   */
  autobenches?: boolean;
  resolver?: Resolver;
  /**
   * Sets whether the current package is a teapot or something else that is not capable of brewing tea.
   */
  'im-a-teapot'?: boolean;
  metabuild?: MetaBuild;
  'namespaced-features'?: boolean;
  'publish-lockfile'?: boolean;
}
export interface WorkspaceInheritance {
  /**
   * The `workspace` field allow keys to be inherited by defining them in the member package with `{key}.workspace = true`
   */
  workspace: true;
}
/**
 * Metadata and build configuration.
 */
export interface PlaydatePackageMetadata {
  /**
   * A unique identifier for your game, in reverse DNS notation.
   */
  'bundle-id': string;
  /**
   * A game version number, formatted any way you wish, that is displayed to players. It is not used to compute when updates should occur.
   */
  name?: string;
  author?: string;
  description?: string;
  version?: string;
  /**
   * A monotonically-increasing integer value used to indicate a unique version of your game. This can be set using an automated build process like Continuous Integration to avoid having to set the value by hand.
   *
   * For sideloaded games, buildNumber is required and is used to determine when a newer version is available to download.
   */
  'build-number'?: number;
  /**
   * A directory of images that will be used by the launcher.
   *
   * More in [official documentation](https://sdk.play.date/#pdxinfo).
   */
  'image-path'?: string;
  /**
   * Should point to the path of a short audio file to be played as the game launch animation is taking place.
   *
   * More in [official documentation](https://sdk.play.date/#pdxinfo).
   */
  'launch-sound-path'?: string;
  /**
   * Optional. A content warning that displays when the user launches your game for the first time. The user will have the option of backing out and not launching your game if they choose.
   */
  'content-warning'?: string;
  /**
   * Optional. A second content warning that displays on a second screen when the user launches your game for the first time. The user will have the option of backing out and not launching your game if they choose.
   *
   * Note: `content-warning2` will only display if a `content-warning` attribute is also specified.
   *
   * The string displayed on the content warning screen can only be so long before it will be truncated with an "…" character. Be sure to keep this in mind when designing your `content-warning` and `content-warning2` text.
   */
  'content-warning2'?: string;
  assets?: PlaydateMetadataAssets;
  'dev-assets'?: PlaydateMetadataAssets;
  options?: Configuration;
  support?: {
    [k: string]: unknown | undefined;
  };
}
/**
 * Rules used to resolve paths to include.
 */
export interface AssetsRules {
  options?: AssetsConfiguration;
  [k: string]: Path | AssetsRulesInclude | AssetsConfiguration | undefined;
}
/**
 * Options for assets paths resolution and how to build assets collection
 */
export interface AssetsConfiguration {
  /**
   * Allow overwriting existing files.
   */
  overwrite?: boolean;
  'follow-symlinks'?: boolean;
  method?: 'copy' | 'link';
  /**
   * Allow build assets for dependencies.
   */
  dependencies?: boolean;
}
/**
 * Package build options.
 */
export interface Configuration {
  assets?: AssetsConfiguration;
  [k: string]: unknown | undefined;
}
/**
 * Configuration for quikrun, a CLI tool to run code files instantly without typing complex commands in terminal.
 */
export interface Quikrun {
  /**
   * Path to the JSON schema
   */
  $schema?: string;
  /**
   * Custom shell to run commands in
   */
  shell?:
    | string
    /**
     * Platform-specific custom shells
     */
    | {
        /**
         * Custom shell for Windows
         */
        win?: string;
        /**
         * Custom shell for Linux
         */
        linux?: string;
        /**
         * Custom shell for macOS (Darwin)
         */
        darwin?: string;
      };
  /**
   * Clear the terminal before executing commands
   *
   * @default true
   */
  clear_terminal?: boolean;
  /**
   * Show time taken to execute the script
   *
   * @default true
   */
  show_time_took?: boolean;
  /**
   * Show the actual command that is being run
   *
   * @default true
   */
  show_command?: boolean;
  /**
   * Show the shell being used for execution
   *
   * @default true
   */
  show_shell?: boolean;
  /**
   * Show the divider line before command stdout/stderr
   *
   * @default true
   */
  show_divider?: boolean;
  /**
   * Directory to store temporary execution files
   *
   * @default null
   */
  temp_dir?: string | null;
  /**
   * Change directory to the folder containing the file before execution
   *
   * @default false
   */
  cd_to_file_dir?: boolean;
  /**
   * Keep generated binaries or temporary files after execution
   *
   * @default false
   */
  keep_artifacts?: boolean;
  /**
   * Controls closing behavior after execution
   */
  auto_close?:
    /**
     * always: close immediately, never: wait for Enter, on_success: close only on success
     */
    ('always' | 'never' | 'on_success') | number;
  /**
   * Command Templates by file extension
   */
  commands?: {
    [k: string]: CommandValue | undefined;
  };
}
export interface CompileRun {
  /**
   * Command template to compile the file before running (e.g. 'g++ {file} -o {out}')
   */
  compile?: string;
  /**
   * Command template to execute the compiled binary (e.g. '{out}')
   */
  run?: string;
}
export interface ShellFamilySpecific {
  /**
   * Command for POSIX shells (bash, zsh, sh, etc.)
   */
  posix?:
    | CommandValue
    | (OsSpecific & {
        cmd?: never;
        compile?: never;
        posix?: never;
        pwsh?: never;
        run?: never;
      });
  /**
   * Command for Windows Command Prompt (cmd.exe)
   */
  cmd?:
    | CommandValue
    | (OsSpecific & {
        cmd?: never;
        compile?: never;
        posix?: never;
        pwsh?: never;
        run?: never;
      });
  /**
   * Command for PowerShell Core (pwsh)
   */
  pwsh?:
    | CommandValue
    | (OsSpecific & {
        cmd?: never;
        compile?: never;
        posix?: never;
        pwsh?: never;
        run?: never;
      });
}
export interface OsSpecific {
  /**
   * Command for Linux
   */
  linux?: CommandValue;
  /**
   * Command for macOS (Darwin)
   */
  darwin?: CommandValue;
  /**
   * Command for Windows
   */
  win?: CommandValue;
}
export interface Target {
  /**
   * The `bench` field indicates whether or not the target is benchmarked by
   * default by [`cargo bench`](https://doc.rust-lang.org/cargo/commands/cargo-bench.html). The default is `true` for lib, bins, and
   * benchmarks.
   */
  bench?: boolean;
  /**
   * The `crate-type` field defines the [crate types](https://doc.rust-lang.org/reference/linkage.html) that will be generated by the
   * target. It is an array of strings, allowing you to specify multiple crate
   * types for a single target. This can only be specified for libraries and
   * examples. Binaries, tests, and benchmarks are always the "bin" crate type.
   *
   * The available options are `bin`, `lib`, `rlib`, `dylib`, `cdylib`,
   * `staticlib`, and `proc-macro`. You can read more about the different crate
   * types in the [Rust Reference Manual](https://doc.rust-lang.org/reference/linkage.html).
   *
   * Items: The `crate-type` field defines the [crate types](https://doc.rust-lang.org/reference/linkage.html) that will be generated by the
   * target. It is an array of strings, allowing you to specify multiple crate
   * types for a single target. This can only be specified for libraries and
   * examples. Binaries, tests, and benchmarks are always the "bin" crate type.
   *
   * The available options are `bin`, `lib`, `rlib`, `dylib`, `cdylib`,
   * `staticlib`, and `proc-macro`. You can read more about the different crate
   * types in the [Rust Reference Manual](https://doc.rust-lang.org/reference/linkage.html).
   */
  'crate-type'?: ('bin' | 'lib' | 'rlib' | 'dylib' | 'cdylib' | 'staticlib' | 'proc-macro')[];
  crate_type?: string[];
  /**
   * The `doc` field indicates whether or not the target is included in the
   * documentation generated by [`cargo doc`](https://doc.rust-lang.org/cargo/commands/cargo-doc.html) by default. The default is `true` for
   * libraries and binaries.
   *
   * > **Note**: The binary will be skipped if its name is the same as the lib
   * > target.
   */
  doc?: boolean;
  /**
   * The `doctest` field indicates whether or not [documentation examples](https://doc.rust-lang.org/rustdoc/documentation-tests.html) are
   * tested by default by [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html). This is only relevant for libraries, it
   * has no effect on other sections. The default is `true` for the library.
   *
   */
  doctest?: boolean;
  edition?: Edition;
  /**
   * The `harness` field indicates that the [`--test` flag](https://doc.rust-lang.org/rustc/command-line-arguments.html#option-test) will be passed to
   * `rustc` which will automatically include the libtest library which is the
   * driver for collecting and running tests marked with the [`#[test]` attribute](https://doc.rust-lang.org/reference/attributes/testing.html#the-test-attribute) or benchmarks with the `#[bench]` attribute. The
   * default is `true` for all targets.
   *
   * If set to `false`, then you are responsible for defining a `main()` function
   * to run tests and benchmarks.
   *
   * Tests have the [`cfg(test)` conditional expression](https://doc.rust-lang.org/reference/conditional-compilation.html#test) enabled whether
   * or not the harness is enabled.
   */
  harness?: boolean;
  /**
   * The `name` field specifies the name of the target, which corresponds to the
   * filename of the artifact that will be generated. For a library, this is the
   * crate name that dependencies will use to reference it.
   *
   * For the `[lib]` and the default binary (`src/main.rs`), this defaults to the
   * name of the package, with any dashes replaced with underscores. For other
   * [auto discovered](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#target-auto-discovery) targets, it defaults to the
   * directory or file name.
   *
   * This is required for all targets except `[lib]`.
   */
  name?: string;
  /**
   * The `path` field specifies where the source for the crate is located, relative
   * to the `Cargo.toml` file.
   *
   * If not specified, the [inferred path](https://doc.rust-lang.org/cargo/reference/cargo-targets.html#target-auto-discovery) is used based on
   * the target name.
   */
  path?: string;
  plugin?: boolean;
  /**
   * The `proc-macro` field indicates that the library is a [procedural macro](https://doc.rust-lang.org/book/ch19-06-macros.html)
   * ([reference](https://doc.rust-lang.org/reference/procedural-macros.html)). This is only valid for the `[lib]`
   * target.
   */
  'proc-macro'?: boolean;
  proc_macro?: boolean;
  /**
   * The `required-features` field specifies which [features](https://doc.rust-lang.org/cargo/reference/features.html) the target needs in
   * order to be built. If any of the required features are not enabled, the
   * target will be skipped. This is only relevant for the `[[bin]]`, `[[bench]]`,
   * `[[test]]`, and `[[example]]` sections, it has no effect on `[lib]`.
   *
   * ```toml
   * [features]
   * # ...
   * postgres = []
   * sqlite = []
   * tools = []
   *
   * [[bin]]
   * name = "my-pg-tool"
   * required-features = ["postgres", "tools"]
   * ```
   *
   *
   * Items: The `required-features` field specifies which [features](https://doc.rust-lang.org/cargo/reference/features.html) the target needs in
   * order to be built. If any of the required features are not enabled, the
   * target will be skipped. This is only relevant for the `[[bin]]`, `[[bench]]`,
   * `[[test]]`, and `[[example]]` sections, it has no effect on `[lib]`.
   *
   * ```toml
   * [features]
   * # ...
   * postgres = []
   * sqlite = []
   * tools = []
   *
   * [[bin]]
   * name = "my-pg-tool"
   * required-features = ["postgres", "tools"]
   * ```
   *
   */
  'required-features'?: string[];
  /**
   * The `test` field indicates whether or not the target is tested by default by
   * [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html). The default is `true` for lib, bins, and tests.
   *
   * > **Note**: Examples are built by [`cargo test`](https://doc.rust-lang.org/cargo/commands/cargo-test.html) by default to ensure they
   * > continue to compile, but they are not *tested* by default. Setting `test =
   * > true` for an example will also build it as a test and run any
   * > [`#[test]`](https://doc.rust-lang.org/reference/attributes/testing.html#the-test-attribute) functions defined in the example.
   */
  test?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Cargo is configured to look for dependencies on [crates.io](https://crates.io) by default. Only
 * the name and a version string are required in this case. In [the cargo
 * guide](https://doc.rust-lang.org/cargo/guide/index.html), we specified a dependency on the `time` crate:
 *
 * ```toml
 * [dependencies]
 * time = "0.1.12"
 * ```
 *
 * The string `"0.1.12"` is a [semver](https://github.com/steveklabnik/semver#requirements) version requirement. Since this
 * string does not have any operators in it, it is interpreted the same way as
 * if we had specified `"^0.1.12"`, which is called a caret requirement.
 *
 * A dependency can also be defined by a table with additional options:
 *
 * ```toml
 * [dependencies]
 * time = { path = "../time", version = "0.1.12" }
 * ```
 */
export interface DependencyTable {
  [k: string]: Dependency | undefined;
}
/**
 * The format of `[dev-dependencies]` is equivalent to `[dependencies]`:
 *
 * ```toml
 * [dev-dependencies]
 * tempdir = "0.3"
 * ```
 *
 * Dev-dependencies are not used when compiling
 * a package for building, but are used for compiling tests, examples, and
 * benchmarks.
 *
 * These dependencies are *not* propagated to other packages which depend on this
 * package.
 *
 * You can also have target-specific development dependencies by using
 * `dev-dependencies` in the target section header instead of `dependencies`. For
 * example:
 *
 * ```toml
 * [target.'cfg(unix)'.dev-dependencies]
 * mio = "0.0.1"
 * ```
 *
 * > **Note**: When a package is published, only dev-dependencies that specify a
 * > `version` will be included in the published crate. For most use cases,
 * > dev-dependencies are not needed when published, though some users (like OS
 * > packagers) may want to run tests within a crate, so providing a `version` if
 * > possible can still be beneficial.
 *
 */
export interface DevDependencyTable {
  [k: string]: Dependency | undefined;
}
/**
 * You can depend on other Cargo-based crates for use in your build scripts.
 * Dependencies are declared through the `build-dependencies` section of the
 * manifest:
 *
 * ```toml
 * [build-dependencies]
 * cc = "1.0.3"
 * ```
 *
 * The build script **does not** have access to the dependencies listed
 * in the `dependencies` or `dev-dependencies` section. Build
 * dependencies will likewise not be available to the package itself
 * unless listed under the `dependencies` section as well. A package
 * itself and its build script are built separately, so their
 * dependencies need not coincide. Cargo is kept simpler and cleaner by
 * using independent dependencies for independent purposes.
 */
export interface BuildDependencyTable {
  [k: string]: Dependency | undefined;
}
export interface Platform {
  dependencies?: DependencyTable;
  'dev-dependencies'?: DevDependencyTable;
  dev_dependencies?: HiddenDependencyTable;
  'build-dependencies'?: BuildDependencyTable;
  build_dependencies?: HiddenDependencyTable;
  [k: string]: unknown | undefined;
}
export interface HiddenDependencyTable {
  [k: string]: Dependency | undefined;
}
export interface Lints {
  /**
   * Lint settings for the Rust compiler. See the Rust compiler's [individual lints](https://doc.rust-lang.org/rustc/lints/listing/index.html) or [lint groups](https://doc.rust-lang.org/rustc/lints/groups.html).
   */
  rust?: RustCompilerLints;
  /**
   * Lint settings for [Rustdoc](https://doc.rust-lang.org/rustdoc/). See Rustdoc's [individual lints](https://doc.rust-lang.org/rustdoc/lints.html).
   */
  rustdoc?: RustdocLints;
  /**
   * Lint settings for [Clippy](https://doc.rust-lang.org/clippy/). See Clippy's [individual lints](https://rust-lang.github.io/rust-clippy/master/index.html) or [lint groups](https://doc.rust-lang.org/clippy/lints.html) documentation.
   */
  clippy?: ClippyLints;
  /**
   * Lint settings for [Cargo](https://doc.rust-lang.org/cargo/). See Cargo's [individual lints](https://doc.rust-lang.org/cargo/reference/lints.html) documentation.
   */
  cargo?: CargoLints;
  /**
   * Tool lint settings
   */
  [k: string]:
    | {
        [k: string]: Lint | undefined;
      }
    | RustCompilerLints
    | RustdocLints
    | ClippyLints
    | CargoLints
    | undefined;
}
/**
 * Lint settings for Rust compiler individual lints and lint groups.
 */
export interface RustCompilerLints {
  /**
   * The `aarch64_softfloat_neon` lint detects usage of `#[target_feature(enable = "neon")]` on softfloat aarch64 targets. Enabling this target feature causes LLVM to alter the ABI of function calls, making this attribute unsound to use.
   *
   * @default "warn"
   */
  aarch64_softfloat_neon?: Lint;
  /**
   * The `absolute_paths_not_starting_with_crate` lint detects fully qualified paths that start with a module name instead of `crate`, `self`, or an extern crate name
   *
   * @default "allow"
   */
  absolute_paths_not_starting_with_crate?: Lint;
  /**
   * The `ambiguous_associated_items` lint detects ambiguity between associated items and enum variants.
   *
   * @default "deny"
   */
  ambiguous_associated_items?: Lint;
  /**
   * The `ambiguous_derive_helpers` lint detects cases where a derive macro’s helper attribute is the same name as that of a built-in attribute.
   *
   * @default "warn"
   */
  ambiguous_derive_helpers?: Lint;
  /**
   * The `ambiguous_glob_imported_traits` lint reports uses of traits that are imported ambiguously via glob imports.
   *
   * @default "warn"
   */
  ambiguous_glob_imported_traits?: Lint;
  /**
   * The `ambiguous_glob_imports` lint detects glob imports that should report ambiguity errors, but previously didn’t do that due to rustc bugs.
   *
   * @default "deny"
   */
  ambiguous_glob_imports?: Lint;
  /**
   * The `ambiguous_glob_reexports` lint detects cases where names re-exported via globs collide. Downstream users trying to use the same name re-exported from multiple globs will receive a warning pointing out redefinition of the same name.
   *
   * @default "warn"
   */
  ambiguous_glob_reexports?: Lint;
  /**
   * The `ambiguous_import_visibilities` lint detects imports that should report ambiguity errors, but previously didn’t do that due to rustc bugs.
   *
   * @default "warn"
   */
  ambiguous_import_visibilities?: Lint;
  /**
   * The `ambiguous_negative_literals` lint checks for cases that are confusing between a negative literal and a negation that’s not part of the literal.
   *
   * @default "allow"
   */
  ambiguous_negative_literals?: Lint;
  /**
   * The `ambiguous_panic_imports` lint detects ambiguous core and std panic imports, but previously didn’t do that due to `#[macro_use]` prelude macro import.
   *
   * @default "warn"
   */
  ambiguous_panic_imports?: Lint;
  /**
   * The `ambiguous_wide_pointer_comparisons` lint checks comparison of `*const/*mut ?Sized` as the operands.
   *
   * @default "warn"
   */
  ambiguous_wide_pointer_comparisons?: Lint;
  /**
   * The `anonymous_parameters` lint detects anonymous parameters in trait definitions.
   *
   * @default "warn"
   */
  anonymous_parameters?: Lint;
  /**
   * The `arithmetic_overflow` lint detects that an arithmetic operation will overflow.
   *
   * @default "deny"
   */
  arithmetic_overflow?: Lint;
  /**
   * The `array_into_iter` lint detects calling `into_iter` on arrays.
   *
   * @default "warn"
   */
  array_into_iter?: Lint;
  /**
   * The `asm_sub_register` lint detects using only a subset of a register for inline asm inputs.
   *
   * @default "warn"
   */
  asm_sub_register?: Lint;
  /**
   * The `async_fn_in_trait` lint detects use of `async fn` in the definition of a publicly-reachable trait.
   *
   * @default "warn"
   */
  async_fn_in_trait?: Lint;
  /**
   * The `bad_asm_style` lint detects the use of the `.intel_syntax` and `.att_syntax` directives.
   *
   * @default "warn"
   */
  bad_asm_style?: Lint;
  /**
   * The `bare_trait_objects` lint suggests using `dyn Trait` for trait objects.
   *
   * @default "warn"
   */
  bare_trait_objects?: Lint;
  /**
   * The `binary_asm_labels` lint detects the use of numeric labels containing only binary digits in the inline `asm!` macro.
   *
   * @default "deny"
   */
  binary_asm_labels?: Lint;
  /**
   * The `bindings_with_variant_name` lint detects pattern bindings with the same name as one of the matched variants.
   *
   * @default "deny"
   */
  bindings_with_variant_name?: Lint;
  /**
   * The `boxed_slice_into_iter` lint detects calling `into_iter` on boxed slices.
   *
   * @default "warn"
   */
  boxed_slice_into_iter?: Lint;
  /**
   * The `break_with_label_and_loop` lint detects labeled `break` expressions with an unlabeled loop as their value expression.
   *
   * @default "warn"
   */
  break_with_label_and_loop?: Lint;
  /**
   * The `c_void_returns` lint detects the use of `core::ffi::c_void` as a return type.
   *
   * @default "warn"
   */
  c_void_returns?: Lint;
  /**
   * The `clashing_extern_declarations` lint detects when an `extern fn` has been declared with the same name but different types.
   *
   * @default "warn"
   */
  clashing_extern_declarations?: Lint;
  /**
   * The `closure_returning_async_block` lint detects cases where users write a closure that returns an async block.
   *
   * @default "allow"
   */
  closure_returning_async_block?: Lint;
  /**
   * The `coherence_leak_check` lint detects conflicting implementations of a trait that are only distinguished by the old leak-check code.
   *
   * @default "warn"
   */
  coherence_leak_check?: Lint;
  /**
   * The `conflicting_repr_hints` lint detects `repr` attributes with conflicting hints.
   *
   * @default "deny"
   */
  conflicting_repr_hints?: Lint;
  /**
   * The `confusable_idents` lint detects visually confusable pairs between identifiers.
   *
   * @default "warn"
   */
  confusable_idents?: Lint;
  /**
   * The `const_evaluatable_unchecked` lint detects a generic constant used in a type.
   *
   * @default "warn"
   */
  const_evaluatable_unchecked?: Lint;
  /**
   * The `const_item_interior_mutations` lint checks for calls which mutates an interior mutable const-item.
   *
   * @default "warn"
   */
  const_item_interior_mutations?: Lint;
  /**
   * The `const_item_mutation` lint detects attempts to mutate a `const` item.
   *
   * @default "warn"
   */
  const_item_mutation?: Lint;
  /**
   * The `dangerous_implicit_autorefs` lint checks for implicitly taken references to dereferences of raw pointers.
   *
   * @default "deny"
   */
  dangerous_implicit_autorefs?: Lint;
  /**
   * The `dangling_pointers_from_locals` lint detects getting a pointer to data of a local that will be dropped at the end of the function.
   *
   * @default "warn"
   */
  dangling_pointers_from_locals?: Lint;
  /**
   * The `dangling_pointers_from_temporaries` lint detects getting a pointer to data of a temporary that will immediately get dropped.
   *
   * @default "warn"
   */
  dangling_pointers_from_temporaries?: Lint;
  /**
   * The `dead_code` lint detects unused, unexported items.
   *
   * @default "warn"
   */
  dead_code?: Lint;
  /**
   * The `dead_code_pub_in_binary` lint detects unused `pub` items in executable crates.
   *
   * @default "allow"
   */
  dead_code_pub_in_binary?: Lint;
  /**
   * The `default_overrides_default_fields` lint checks for manual `impl` blocks of the `Default` trait of types with default field values.
   *
   * @default "deny"
   */
  default_overrides_default_fields?: Lint;
  /**
   * The `dependency_on_unit_never_type_fallback` lint detects cases where code compiles with never type fallback being `()`, but will stop compiling with fallback being `!`.
   *
   * @default "warn"
   */
  dependency_on_unit_never_type_fallback?: Lint;
  /**
   * The `deprecated` lint detects use of deprecated items.
   *
   * @default "warn"
   */
  deprecated?: Lint;
  /**
   * detects use of items that will be deprecated in a future version.
   *
   * @default "allow"
   */
  deprecated_in_future?: Lint;
  /**
   * The `deprecated_safe_2024` lint detects unsafe functions being used as safe functions.
   *
   * @default "allow"
   */
  deprecated_safe_2024?: Lint;
  /**
   * The `deprecated_where_clause_location` lint detects when a where clause in front of the equals in an associated type.
   *
   * @default "warn"
   */
  deprecated_where_clause_location?: Lint;
  /**
   * The `deref_into_dyn_supertrait` lint is emitted whenever there is a `Deref` implementation for `dyn SubTrait` with a `dyn SuperTrait` type as the `Output` type.
   *
   * @default "allow"
   */
  deref_into_dyn_supertrait?: Lint;
  /**
   * The `deref_nullptr` lint detects when a null pointer is dereferenced, which causes undefined behavior.
   *
   * @default "warn"
   */
  deref_nullptr?: Lint;
  /**
   * The `double_negations` lint detects expressions of the form `--x`.
   *
   * @default "warn"
   */
  double_negations?: Lint;
  /**
   * The `drop_bounds` lint checks for generics with `std::ops::Drop` as bounds.
   *
   * @default "warn"
   */
  drop_bounds?: Lint;
  /**
   * The `dropping_copy_types` lint checks for calls to `std::mem::drop` with a value that derives the Copy trait.
   *
   * @default "warn"
   */
  dropping_copy_types?: Lint;
  /**
   * The `dropping_references` lint checks for calls to `std::mem::drop` with a reference instead of an owned value.
   *
   * @default "warn"
   */
  dropping_references?: Lint;
  /**
   * The `duplicate_features` lint detects duplicate features found in crate-level `feature` attributes.
   *
   * @default "deny"
   */
  duplicate_features?: Lint;
  /**
   * The `duplicate_macro_attributes` lint detects when a `#[test]`-like built-in macro attribute is duplicated on an item. This lint may trigger on `bench`, `cfg_eval`, `test` and `test_case`.
   *
   * @default "warn"
   */
  duplicate_macro_attributes?: Lint;
  /**
   * The `dyn_drop` lint checks for trait objects with `std::ops::Drop`.
   *
   * @default "warn"
   */
  dyn_drop?: Lint;
  /**
   * The `edition_2024_expr_fragment_specifier` lint detects the use of `expr` fragments in macros during migration to the 2024 edition.
   *
   * @default "allow"
   */
  edition_2024_expr_fragment_specifier?: Lint;
  /**
   * The `elided_lifetimes_in_associated_constant` lint detects elided lifetimes in associated constants when there are other lifetimes in scope. This was accidentally supported, and this lint was later relaxed to allow eliding lifetimes to `'static` when there are no lifetimes in scope.
   *
   * @default "deny"
   */
  elided_lifetimes_in_associated_constant?: Lint;
  /**
   * The `elided_lifetimes_in_paths` lint detects the use of hidden lifetime parameters.
   *
   * @default "allow"
   */
  elided_lifetimes_in_paths?: Lint;
  /**
   * The `ellipsis_inclusive_range_patterns` lint detects the `...` range pattern, which is deprecated.
   *
   * @default "warn"
   */
  ellipsis_inclusive_range_patterns?: Lint;
  /**
   * The `enum_intrinsics_non_enums` lint detects calls to intrinsic functions that require an enum (`core::mem::discriminant`, `core::mem::variant_count`), but are called with a non-enum type.
   *
   * @default "deny"
   */
  enum_intrinsics_non_enums?: Lint;
  /**
   * The `explicit_builtin_cfgs_in_flags` lint detects builtin cfgs set via the `--cfg` flag.
   *
   * @default "deny"
   */
  explicit_builtin_cfgs_in_flags?: Lint;
  /**
   * The `explicit_outlives_requirements` lint detects unnecessary lifetime bounds that can be inferred.
   *
   * @default "allow"
   */
  explicit_outlives_requirements?: Lint;
  /**
   * The `exported_private_dependencies` lint detects private dependencies that are exposed in a public interface.
   *
   * @default "warn"
   */
  exported_private_dependencies?: Lint;
  /**
   * The `ffi_unwind_calls` lint detects calls to foreign functions or function pointers with `C-unwind` or other FFI-unwind ABIs.
   *
   * @default "allow"
   */
  ffi_unwind_calls?: Lint;
  /**
   * The `float_literal_f32_fallback` lint detects situations where the type of an unsuffixed float literal falls back to `f32` instead of `f64` to avoid a compilation error.
   *
   * @default "warn"
   */
  float_literal_f32_fallback?: Lint;
  /**
   * The `for_loops_over_fallibles` lint checks for `for` loops over `Option` or `Result` values.
   *
   * @default "warn"
   */
  for_loops_over_fallibles?: Lint;
  /**
   * The `forbidden_lint_groups` lint detects violations of `forbid` applied to a lint group. Due to a bug in the compiler, these used to be overlooked entirely. They now generate a warning.
   *
   * @default "warn"
   */
  forbidden_lint_groups?: Lint;
  /**
   * The `forgetting_copy_types` lint checks for calls to `std::mem::forget` with a value that derives the Copy trait.
   *
   * @default "warn"
   */
  forgetting_copy_types?: Lint;
  /**
   * The `forgetting_references` lint checks for calls to `std::mem::forget` with a reference instead of an owned value.
   *
   * @default "warn"
   */
  forgetting_references?: Lint;
  /**
   * The `function_casts_as_integer` lint detects cases where a function item is cast to an integer.
   *
   * @default "warn"
   */
  function_casts_as_integer?: Lint;
  /**
   * The `function_item_references` lint detects function references that are formatted with `fmt::Pointer` or transmuted.
   *
   * @default "warn"
   */
  function_item_references?: Lint;
  /**
   * The `fuzzy_provenance_casts` lint detects an `as` cast between an integer and a pointer.
   *
   * @default "allow"
   */
  fuzzy_provenance_casts?: Lint;
  /**
   * The `hidden_glob_reexports` lint detects cases where glob re-export items are shadowed by private items.
   *
   * @default "warn"
   */
  hidden_glob_reexports?: Lint;
  /**
   * The `if_let_rescope` lint detects cases where a temporary value with significant drop is generated on the right hand side of `if let` and suggests a rewrite into `match` when possible.
   *
   * @default "allow"
   */
  if_let_rescope?: Lint;
  /**
   * The `ill_formed_attribute_input` lint detects ill-formed attribute inputs that were previously accepted and used in practice.
   *
   * @default "deny"
   */
  ill_formed_attribute_input?: Lint;
  /**
   * The `impl_trait_overcaptures` lint warns against cases where lifetime capture behavior will differ in edition 2024.
   *
   * @default "allow"
   */
  impl_trait_overcaptures?: Lint;
  /**
   * The `impl_trait_redundant_captures` lint warns against cases where use of the precise capturing `use ` syntax is not needed.
   *
   * @default "allow"
   */
  impl_trait_redundant_captures?: Lint;
  /**
   * The `improper_ctypes` lint detects incorrect use of types in foreign modules.
   *
   * @default "warn"
   */
  improper_ctypes?: Lint;
  /**
   * The `improper_ctypes_definitions` lint detects incorrect use of `extern` function definitions.
   *
   * @default "warn"
   */
  improper_ctypes_definitions?: Lint;
  /**
   * The `improper_gpu_kernel_arg` lint detects incorrect use of types in `gpu-kernel` arguments.
   *
   * @default "warn"
   */
  improper_gpu_kernel_arg?: Lint;
  /**
   * The `incomplete_features` lint detects unstable features enabled with the `feature` attribute that may function improperly in some or all cases.
   *
   * @default "warn"
   */
  incomplete_features?: Lint;
  /**
   * The `incomplete_include` lint detects the use of the `include!` macro with a file that contains more than one expression.
   *
   * @default "deny"
   */
  incomplete_include?: Lint;
  /**
   * The `ineffective_unstable_trait_impl` lint detects `#[unstable]` attributes which are not used.
   *
   * @default "deny"
   */
  ineffective_unstable_trait_impl?: Lint;
  /**
   * The `inline_no_sanitize` lint detects incompatible use of `#[inline(always)]` and `#[sanitize(xyz = "off")]`.
   *
   * @default "warn"
   */
  inline_no_sanitize?: Lint;
  /**
   * The `integer_to_ptr_transmutes` lint detects integer to pointer transmutes where the resulting pointers are undefined behavior to dereference.
   *
   * @default "warn"
   */
  integer_to_ptr_transmutes?: Lint;
  /**
   * The `internal_eq_trait_method_impls` lint detects manual implementations of `Eq::assert_receiver_is_total_eq`.
   *
   * @default "warn"
   */
  internal_eq_trait_method_impls?: Lint;
  /**
   * The `internal_features` lint detects unstable features enabled with the `feature` attribute that are internal to the compiler or standard library.
   *
   * @default "warn"
   */
  internal_features?: Lint;
  /**
   * The `invalid_atomic_ordering` lint detects passing an `Ordering` to an atomic operation that does not support that ordering.
   *
   * @default "deny"
   */
  invalid_atomic_ordering?: Lint;
  /**
   * The `invalid_doc_attributes` lint detects when the `#[doc(...)]` is misused.
   *
   * @default "deny"
   */
  invalid_doc_attributes?: Lint;
  /**
   * The `invalid_from_utf8` lint checks for calls to `std::str::from_utf8` and `std::str::from_utf8_mut` with a known invalid UTF-8 value.
   *
   * @default "warn"
   */
  invalid_from_utf8?: Lint;
  /**
   * The `invalid_from_utf8_unchecked` lint checks for calls to `std::str::from_utf8_unchecked` and `std::str::from_utf8_unchecked_mut` with a known invalid UTF-8 value.
   *
   * @default "deny"
   */
  invalid_from_utf8_unchecked?: Lint;
  /**
   * The `invalid_macro_export_arguments` lint detects cases where `#[macro_export]` is being used with invalid arguments.
   *
   * @default "warn"
   */
  invalid_macro_export_arguments?: Lint;
  /**
   * The `invalid_nan_comparisons` lint checks comparison with `f32::NAN` or `f64::NAN` as one of the operand.
   *
   * @default "warn"
   */
  invalid_nan_comparisons?: Lint;
  /**
   * The `invalid_null_arguments` lint checks for invalid usage of null pointers in arguments.
   *
   * @default "deny"
   */
  invalid_null_arguments?: Lint;
  /**
   * The `invalid_reference_casting` lint checks for casts of `&T` to `&mut T` without using interior mutability.
   *
   * @default "deny"
   */
  invalid_reference_casting?: Lint;
  /**
   * The `invalid_runtime_symbol_definitions` lint checks the signature of items whose symbol name is a runtime symbol expected by `core` or `std` differs significantly from the expected signature (like mismatch ABI, mismatch C variadics, mismatch argument count, missing return type, …).
   *
   * @default "deny"
   */
  invalid_runtime_symbol_definitions?: Lint;
  /**
   * The `invalid_type_param_default` lint detects type parameter defaults erroneously allowed in an invalid location.
   *
   * @default "deny"
   */
  invalid_type_param_default?: Lint;
  /**
   * The `invalid_value` lint detects creating a value that is not valid, such as a null reference.
   *
   * @default "warn"
   */
  invalid_value?: Lint;
  /**
   * The `irrefutable_let_patterns` lint detects irrefutable patterns in `if let`s, `while let`s, and `if let` guards.
   *
   * @default "warn"
   */
  irrefutable_let_patterns?: Lint;
  /**
   * The `keyword_idents_2018` lint detects edition keywords being used as an identifier.
   *
   * @default "allow"
   */
  keyword_idents_2018?: Lint;
  /**
   * The `keyword_idents_2024` lint detects edition keywords being used as an identifier.
   *
   * @default "allow"
   */
  keyword_idents_2024?: Lint;
  /**
   * The `large_assignments` lint detects when objects of large types are being moved around.
   *
   * @default "warn"
   */
  large_assignments?: Lint;
  /**
   * The `late_bound_lifetime_arguments` lint detects generic lifetime arguments in path segments with late bound lifetime parameters.
   *
   * @default "warn"
   */
  late_bound_lifetime_arguments?: Lint;
  /**
   * The `legacy_derive_helpers` lint detects derive helper attributes that are used before they are introduced.
   *
   * @default "warn"
   */
  legacy_derive_helpers?: Lint;
  /**
   * The `let_underscore_drop` lint checks for statements which don’t bind an expression which has a non-trivial Drop implementation to anything, causing the expression to be dropped immediately instead of at end of scope.
   *
   * @default "allow"
   */
  let_underscore_drop?: Lint;
  /**
   * The `let_underscore_lock` lint checks for statements which don’t bind a mutex to anything, causing the lock to be released immediately instead of at end of scope, which is typically incorrect.
   *
   * @default "deny"
   */
  let_underscore_lock?: Lint;
  /**
   * The `linker_info` lint forwards warnings from the linker that are known to be informational-only.
   *
   * @default "allow"
   */
  linker_info?: Lint;
  /**
   * The `linker_messages` lint forwards warnings from the linker.
   *
   * @default "allow"
   */
  linker_messages?: Lint;
  /**
   * The `long_running_const_eval` lint is emitted when const eval is running for a long time to ensure rustc terminates even if you accidentally wrote an infinite loop.
   *
   * @default "deny"
   */
  long_running_const_eval?: Lint;
  /**
   * The `lossy_provenance_casts` lint detects an `as` cast between a pointer and an integer.
   *
   * @default "allow"
   */
  lossy_provenance_casts?: Lint;
  /**
   * The `macro_expanded_macro_exports_accessed_by_absolute_paths` lint detects macro-expanded `macro_export` macros from the current crate that cannot be referred to by absolute paths.
   *
   * @default "deny"
   */
  macro_expanded_macro_exports_accessed_by_absolute_paths?: Lint;
  /**
   * The `macro_use_extern_crate` lint detects the use of the `macro_use` attribute.
   *
   * @default "allow"
   */
  macro_use_extern_crate?: Lint;
  /**
   * The `malformed_diagnostic_attributes` lint detects malformed diagnostic attributes.
   *
   * @default "warn"
   */
  malformed_diagnostic_attributes?: Lint;
  /**
   * The `malformed_diagnostic_format_literals` lint detects malformed diagnostic format literals.
   *
   * @default "warn"
   */
  malformed_diagnostic_format_literals?: Lint;
  /**
   * The `map_unit_fn` lint checks for `Iterator::map` receive a callable that returns `()`.
   *
   * @default "warn"
   */
  map_unit_fn?: Lint;
  /**
   * The `meta_variable_misuse` lint detects possible meta-variable misuse in macro definitions.
   *
   * @default "allow"
   */
  meta_variable_misuse?: Lint;
  /**
   * The `method_call_on_diverging_infer_var` lint detects situations in which a method is called on a value resulting from a never-to-any coercion, without necessary information to infer a type for it.
   *
   * @default "warn"
   */
  method_call_on_diverging_infer_var?: Lint;
  /**
   * The `mismatched_lifetime_syntaxes` lint detects when the same lifetime is referred to by different syntaxes between function arguments and return values.
   *
   * @default "warn"
   */
  mismatched_lifetime_syntaxes?: Lint;
  /**
   * The `misplaced_diagnostic_attributes` lint detects wrongly placed diagnostic attributes.
   *
   * @default "warn"
   */
  misplaced_diagnostic_attributes?: Lint;
  /**
   * The `missing_abi` lint detects cases where the ABI is omitted from `extern` declarations.
   *
   * @default "warn"
   */
  missing_abi?: Lint;
  /**
   * The `missing_copy_implementations` lint detects potentially-forgotten implementations of `Copy` for public types.
   *
   * @default "allow"
   */
  missing_copy_implementations?: Lint;
  /**
   * The `missing_debug_implementations` lint detects missing implementations of `fmt::Debug` for public types.
   *
   * @default "allow"
   */
  missing_debug_implementations?: Lint;
  /**
   * The `missing_docs` lint detects missing documentation for public items.
   *
   * @default "allow"
   */
  missing_docs?: Lint;
  /**
   * The `missing_gpu_kernel_export_name` lint detects `gpu-kernel` functions that have a mangled name.
   *
   * @default "warn"
   */
  missing_gpu_kernel_export_name?: Lint;
  /**
   * The `missing_unsafe_on_extern` lint detects missing unsafe keyword on extern declarations.
   *
   * @default "allow"
   */
  missing_unsafe_on_extern?: Lint;
  /**
   * The `mixed_script_confusables` lint detects visually confusable characters in identifiers between different scripts.
   *
   * @default "warn"
   */
  mixed_script_confusables?: Lint;
  /**
   * The `multiple_supertrait_upcastable` lint detects when a dyn-compatible trait has multiple supertraits.
   *
   * @default "allow"
   */
  multiple_supertrait_upcastable?: Lint;
  /**
   * The `must_not_suspend` lint guards against values that shouldn’t be held across suspend points (`.await`)
   *
   * @default "allow"
   */
  must_not_suspend?: Lint;
  /**
   * The `mutable_transmutes` lint catches transmuting from `&T` to `&mut T` because it is undefined behavior.
   *
   * @default "deny"
   */
  mutable_transmutes?: Lint;
  /**
   * The `named_arguments_used_positionally` lint detects cases where named arguments are only used positionally in format strings. This usage is valid but potentially very confusing.
   *
   * @default "warn"
   */
  named_arguments_used_positionally?: Lint;
  /**
   * The `named_asm_labels` lint detects the use of named labels in the inline `asm!` macro.
   *
   * @default "deny"
   */
  named_asm_labels?: Lint;
  /**
   * The `never_type_fallback_flowing_into_unsafe` lint detects cases where never type fallback affects unsafe function calls.
   *
   * @default "warn"
   */
  never_type_fallback_flowing_into_unsafe?: Lint;
  /**
   * The `no_mangle_const_items` lint detects any `const` items with the `no_mangle` attribute.
   *
   * @default "deny"
   */
  no_mangle_const_items?: Lint;
  /**
   * The `no_mangle_generic_items` lint detects generic items that must be mangled.
   *
   * @default "warn"
   */
  no_mangle_generic_items?: Lint;
  /**
   * The `non_ascii_idents` lint detects non-ASCII identifiers.
   *
   * @default "allow"
   */
  non_ascii_idents?: Lint;
  /**
   * The `non_camel_case_types` lint detects types, variants, traits and type parameters that don’t have camel case names.
   *
   * @default "warn"
   */
  non_camel_case_types?: Lint;
  /**
   * The `non_contiguous_range_endpoints` lint detects likely off-by-one errors when using exclusive range patterns.
   *
   * @default "warn"
   */
  non_contiguous_range_endpoints?: Lint;
  /**
   * The `non_exhaustive_omitted_patterns` lint aims to help consumers of a `#[non_exhaustive]` struct or enum who want to match all of its fields/variants explicitly.
   *
   * @default "allow"
   */
  non_exhaustive_omitted_patterns?: Lint;
  /**
   * The `non_fmt_panics` lint detects `panic!(..)` invocations where the first argument is not a formatting string.
   *
   * @default "warn"
   */
  non_fmt_panics?: Lint;
  /**
   * The `non_local_definitions` lint checks for `impl` blocks and `#[macro_export]` macro inside bodies (functions, enum discriminant, …).
   *
   * @default "warn"
   */
  non_local_definitions?: Lint;
  /**
   * The `non_shorthand_field_patterns` lint detects using `Struct { x: x }` instead of `Struct { x }` in a pattern.
   *
   * @default "warn"
   */
  non_shorthand_field_patterns?: Lint;
  /**
   * The `non_snake_case` lint detects variables, methods, functions, lifetime parameters and modules that don’t have snake case names.
   *
   * @default "warn"
   */
  non_snake_case?: Lint;
  /**
   * The `non_upper_case_globals` lint detects static items that don’t have uppercase identifiers.
   *
   * @default "warn"
   */
  non_upper_case_globals?: Lint;
  /**
   * The `noop_method_call` lint detects specific calls to noop methods such as a calling ` ::clone` where `T: !Clone`.
   *
   * @default "warn"
   */
  noop_method_call?: Lint;
  /**
   * The `opaque_hidden_inferred_bound` lint detects cases in which nested `impl Trait` in associated type bounds are not written generally enough to satisfy the bounds of the associated type.
   *
   * @default "warn"
   */
  opaque_hidden_inferred_bound?: Lint;
  /**
   * The `out_of_scope_macro_calls` lint detects `macro_rules` called when they are not in scope, above their definition, which may happen in key-value attributes.
   *
   * @default "warn"
   */
  out_of_scope_macro_calls?: Lint;
  /**
   * The `overflowing_literals` lint detects literals out of range for their type.
   *
   * @default "deny"
   */
  overflowing_literals?: Lint;
  /**
   * The `overlapping_range_endpoints` lint detects `match` arms that have range patterns that overlap on their endpoints.
   *
   * @default "warn"
   */
  overlapping_range_endpoints?: Lint;
  /**
   * The `path_statements` lint detects path statements with no effect.
   *
   * @default "warn"
   */
  path_statements?: Lint;
  /**
   * The `patterns_in_fns_without_body` lint detects `mut` identifier patterns as a parameter in functions without a body.
   *
   * @default "deny"
   */
  patterns_in_fns_without_body?: Lint;
  /**
   * The `private_bounds` lint detects types in a secondary interface of an item, that are more private than the item itself. Secondary interface of an item consists of bounds on generic parameters and where clauses, including supertraits for trait items.
   *
   * @default "warn"
   */
  private_bounds?: Lint;
  /**
   * The `private_interfaces` lint detects types in a primary interface of an item, that are more private than the item itself. Primary interface of an item is all its interface except for bounds on generic parameters and where clauses.
   *
   * @default "warn"
   */
  private_interfaces?: Lint;
  /**
   * The `proc_macro_derive_resolution_fallback` lint detects proc macro derives using inaccessible names from parent modules.
   *
   * @default "deny"
   */
  proc_macro_derive_resolution_fallback?: Lint;
  /**
   * The `ptr_to_integer_transmute_in_consts` lint detects pointer to integer transmute in const functions and associated constants.
   *
   * @default "warn"
   */
  ptr_to_integer_transmute_in_consts?: Lint;
  /**
   * The `pub_use_of_private_extern_crate` lint detects a specific situation of re-exporting a private `extern crate`.
   *
   * @default "deny"
   */
  pub_use_of_private_extern_crate?: Lint;
  /**
   * The `raw_borrows_via_references` lint checks for references that decay immediately into raw borrows.
   *
   * @default "allow"
   */
  raw_borrows_via_references?: Lint;
  /**
   * The `recursion_depth_exceeding_limit` lint detects cases where the compiler does not correctly track the recursion depth in obligation evaluation.
   *
   * @default "warn"
   */
  recursion_depth_exceeding_limit?: Lint;
  /**
   * The `redundant_imports` lint detects imports that are redundant due to being imported already; either through a previous import, or being present in the prelude.
   *
   * @default "allow"
   */
  redundant_imports?: Lint;
  /**
   * The `redundant_lifetimes` lint detects lifetime parameters that are redundant because they are equal to another named lifetime.
   *
   * @default "allow"
   */
  redundant_lifetimes?: Lint;
  /**
   * The `redundant_semicolons` lint detects unnecessary trailing semicolons.
   *
   * @default "warn"
   */
  redundant_semicolons?: Lint;
  /**
   * The `refining_impl_trait_internal` lint detects `impl Trait` return types in method signatures that are refined by a trait implementation, meaning the implementation adds information about the return type that is not present in the trait.
   *
   * @default "warn"
   */
  refining_impl_trait_internal?: Lint;
  /**
   * The `refining_impl_trait_reachable` lint detects `impl Trait` return types in method signatures that are refined by a publicly reachable trait implementation, meaning the implementation adds information about the return type that is not present in the trait.
   *
   * @default "warn"
   */
  refining_impl_trait_reachable?: Lint;
  /**
   * The `renamed_and_removed_lints` lint detects lints that have been renamed or removed.
   *
   * @default "warn"
   */
  renamed_and_removed_lints?: Lint;
  /**
   * The `repr_c_enums_larger_than_int` lint detects `repr(C)` enums with discriminant values that do not fit into a C `int` or `unsigned int`.
   *
   * @default "warn"
   */
  repr_c_enums_larger_than_int?: Lint;
  /**
   * transparent type contains an external ZST that is marked #[non_exhaustive] or contains private fields.
   *
   * @default "warn"
   */
  repr_transparent_external_private_fields?: Lint;
  /**
   * The `rtsan_nonblocking_async` lint detects incompatible use of `#[sanitize(realtime = "nonblocking")]` on async functions.
   *
   * @default "warn"
   */
  rtsan_nonblocking_async?: Lint;
  /**
   * The `rust_2021_incompatible_closure_captures` lint detects variables that aren’t completely captured in Rust 2021, such that the `Drop` order of their fields may differ between Rust 2018 and 2021.
   *
   * @default "allow"
   */
  rust_2021_incompatible_closure_captures?: Lint;
  /**
   * The `rust_2021_incompatible_or_patterns` lint detects usage of old versions of or-patterns.
   *
   * @default "allow"
   */
  rust_2021_incompatible_or_patterns?: Lint;
  /**
   * The `rust_2021_prefixes_incompatible_syntax` lint detects identifiers that will be parsed as a prefix instead in Rust 2021.
   *
   * @default "allow"
   */
  rust_2021_prefixes_incompatible_syntax?: Lint;
  /**
   * The `rust_2021_prelude_collisions` lint detects the usage of trait methods which are ambiguous with traits added to the prelude in future editions.
   *
   * @default "allow"
   */
  rust_2021_prelude_collisions?: Lint;
  /**
   * The `rust_2024_guarded_string_incompatible_syntax` lint detects `#` tokens that will be parsed as part of a guarded string literal in Rust 2024.
   *
   * @default "allow"
   */
  rust_2024_guarded_string_incompatible_syntax?: Lint;
  /**
   * The `rust_2024_incompatible_pat` lint detects patterns whose meaning will change in the Rust 2024 edition.
   *
   * @default "allow"
   */
  rust_2024_incompatible_pat?: Lint;
  /**
   * The `rust_2024_prelude_collisions` lint detects the usage of trait methods which are ambiguous with traits added to the prelude in future editions.
   *
   * @default "allow"
   */
  rust_2024_prelude_collisions?: Lint;
  /**
   * The `self_constructor_from_outer_item` lint detects cases where the `Self` constructor was silently allowed due to a bug in the resolver, and which may produce surprising and unintended behavior.
   *
   * @default "warn"
   */
  self_constructor_from_outer_item?: Lint;
  /**
   * The `semicolon_in_expressions_from_macros` lint detects trailing semicolons in macro bodies when the macro is invoked in expression position. This was previous accepted, but is being phased out.
   *
   * @default "warn"
   */
  semicolon_in_expressions_from_macros?: Lint;
  /**
   * The `semicolon_in_expressions_from_non_local_macros` lint detects trailing semicolons in macro bodies when the macro is invoked in expression position.
   *
   * @default "warn"
   */
  semicolon_in_expressions_from_non_local_macros?: Lint;
  /**
   * The `single_use_lifetimes` lint detects lifetimes that are only used once.
   *
   * @default "allow"
   */
  single_use_lifetimes?: Lint;
  /**
   * The `soft_unstable` lint detects unstable features that were unintentionally allowed on stable. This is a future-incompatible lint to transition this to a hard error in the future. See issue #64266 for more details.
   *
   * @default "deny"
   */
  soft_unstable?: Lint;
  /**
   * The `special_module_name` lint detects module declarations for files that have a special meaning.
   *
   * @default "warn"
   */
  special_module_name?: Lint;
  /**
   * The `stable_features` lint detects a `feature` attribute that has since been made stable.
   *
   * @default "warn"
   */
  stable_features?: Lint;
  /**
   * The `static_mut_refs` lint checks for shared or mutable references of mutable static inside `unsafe` blocks and `unsafe` functions.
   *
   * @default "warn"
   */
  static_mut_refs?: Lint;
  /**
   * detects when a supertrait item is shadowed by a subtrait item.
   *
   * @default "allow"
   */
  supertrait_item_shadowing_definition?: Lint;
  /**
   * detects when a supertrait item is shadowed by a subtrait item.
   *
   * @default "allow"
   */
  supertrait_item_shadowing_usage?: Lint;
  /**
   * The `suspicious_double_ref_op` lint checks for usage of `.clone()`/`.borrow()`/`.deref()` on an `&&T` when `T: !Deref/Borrow/Clone`, which means the call will return the inner `&T`, instead of performing the operation on the underlying `T` and can be confusing.
   *
   * @default "warn"
   */
  suspicious_double_ref_op?: Lint;
  /**
   * The `suspicious_runtime_symbol_definitions` lint checks the signature of items whose symbol name is a runtime symbol expected by `core` or `std`.
   *
   * @default "warn"
   */
  suspicious_runtime_symbol_definitions?: Lint;
  /**
   * The `tail_expr_drop_order` lint looks for those values generated at the tail expression location, that runs a custom `Drop` destructor. Some of them may be dropped earlier in Edition 2024 that they used to in Edition 2021 and prior. This lint detects those cases and provides you information on those values and their custom destructor implementations. Your discretion on this information is required.
   *
   * @default "allow"
   */
  tail_expr_drop_order?: Lint;
  /**
   * The `test_unstable_lint` lint tests unstable lints and is perma-unstable.
   *
   * @default "deny"
   */
  test_unstable_lint?: Lint;
  /**
   * The `text_direction_codepoint_in_comment` lint detects Unicode codepoints in comments that change the visual representation of text on screen in a way that does not correspond to their on memory representation.
   *
   * @default "deny"
   */
  text_direction_codepoint_in_comment?: Lint;
  /**
   * The `text_direction_codepoint_in_literal` lint detects Unicode codepoints that change the visual representation of text on screen in a way that does not correspond to their on memory representation.
   *
   * @default "deny"
   */
  text_direction_codepoint_in_literal?: Lint;
  /**
   * The `trivial_bounds` lint detects trait bounds that don’t depend on any type parameters.
   *
   * @default "warn"
   */
  trivial_bounds?: Lint;
  /**
   * The `trivial_casts` lint detects trivial casts which could be replaced with coercion, which may require a temporary variable.
   *
   * @default "allow"
   */
  trivial_casts?: Lint;
  /**
   * The `trivial_numeric_casts` lint detects trivial numeric casts of types which could be removed.
   *
   * @default "allow"
   */
  trivial_numeric_casts?: Lint;
  /**
   * The `type_alias_bounds` lint detects bounds in type aliases.
   *
   * @default "warn"
   */
  type_alias_bounds?: Lint;
  /**
   * The `tyvar_behind_raw_pointer` lint detects raw pointer to an inference variable.
   *
   * @default "warn"
   */
  tyvar_behind_raw_pointer?: Lint;
  /**
   * The `uncommon_codepoints` lint detects uncommon Unicode codepoints in identifiers.
   *
   * @default "warn"
   */
  uncommon_codepoints?: Lint;
  /**
   * The `unconditional_panic` lint detects an operation that will cause a panic at runtime.
   *
   * @default "deny"
   */
  unconditional_panic?: Lint;
  /**
   * The `unconditional_recursion` lint detects functions that cannot return without calling themselves.
   *
   * @default "warn"
   */
  unconditional_recursion?: Lint;
  /**
   * The `uncovered_param_in_projection` lint detects a violation of one of Rust’s orphan rules for foreign trait implementations that concerns the use of type parameters inside trait associated type paths (“projections”) whose output may not be a local type that is mistakenly considered to “cover” said parameters which is unsound and which may be rejected by a future version of the compiler.
   *
   * @default "warn"
   */
  uncovered_param_in_projection?: Lint;
  /**
   * The `undropped_manually_drops` lint check for calls to `std::mem::drop` with a value of `std::mem::ManuallyDrop` which doesn’t drop.
   *
   * @default "deny"
   */
  undropped_manually_drops?: Lint;
  /**
   * The `unexpected_cfgs` lint detects unexpected conditional compilation conditions.
   *
   * @default "warn"
   */
  unexpected_cfgs?: Lint;
  /**
   * The `unfulfilled_lint_expectations` lint detects when a lint expectation is unfulfilled.
   *
   * @default "warn"
   */
  unfulfilled_lint_expectations?: Lint;
  /**
   * The `ungated_async_fn_track_caller` lint warns when the `#[track_caller]` attribute is used on an async function without enabling the corresponding unstable feature flag.
   *
   * @default "warn"
   */
  ungated_async_fn_track_caller?: Lint;
  /**
   * The `uninhabited_static` lint detects uninhabited statics.
   *
   * @default "warn"
   */
  uninhabited_static?: Lint;
  /**
   * The `unit_bindings` lint detects cases where bindings are useless because they have the unit type `()` as their inferred type. The lint is suppressed if the user explicitly annotates the let binding with the unit type `()`, or if the let binding uses an underscore wildcard pattern, i.e. `let _ = expr`, or if the binding is produced from macro expansions.
   *
   * @default "allow"
   */
  unit_bindings?: Lint;
  /**
   * The `unknown_crate_types` lint detects an unknown crate type found in a `crate_type` attribute.
   *
   * @default "deny"
   */
  unknown_crate_types?: Lint;
  /**
   * The `unknown_diagnostic_attributes` lint detects unknown diagnostic attributes.
   *
   * @default "warn"
   */
  unknown_diagnostic_attributes?: Lint;
  /**
   * The `unknown_lints` lint detects unrecognized lint attributes.
   *
   * @default "warn"
   */
  unknown_lints?: Lint;
  /**
   * The `unnameable_test_items` lint detects `#[test]` functions that are not able to be run by the test harness because they are in a position where they are not nameable.
   *
   * @default "warn"
   */
  unnameable_test_items?: Lint;
  /**
   * The `unnameable_types` lint detects types for which you can get objects of that type, but cannot name the type itself.
   *
   * @default "allow"
   */
  unnameable_types?: Lint;
  /**
   * The `unnecessary_transmutes` lint detects transmutations that have safer alternatives.
   *
   * @default "warn"
   */
  unnecessary_transmutes?: Lint;
  /**
   * The `unpredictable_function_pointer_comparisons` lint checks comparison of function pointer as the operands.
   *
   * @default "warn"
   */
  unpredictable_function_pointer_comparisons?: Lint;
  /**
   * The `unqualified_local_imports` lint checks for `use` items that import a local item using a path that does not start with `self::`, `super::`, or `crate::`.
   *
   * @default "allow"
   */
  unqualified_local_imports?: Lint;
  /**
   * The `unreachable_cfg_select_predicates` lint detects unreachable configuration predicates in the `cfg_select!` macro.
   *
   * @default "warn"
   */
  unreachable_cfg_select_predicates?: Lint;
  /**
   * The `unreachable_code` lint detects unreachable code paths.
   *
   * @default "warn"
   */
  unreachable_code?: Lint;
  /**
   * The `unreachable_patterns` lint detects unreachable patterns.
   *
   * @default "warn"
   */
  unreachable_patterns?: Lint;
  /**
   * The `unreachable_pub` lint triggers for `pub` items not reachable from other crates - that means neither directly accessible, nor reexported (with `pub use`), nor leaked through things like return types (which the `unnameable_types` lint can detect if desired).
   *
   * @default "allow"
   */
  unreachable_pub?: Lint;
  /**
   * The `unsafe_attr_outside_unsafe` lint detects a missing unsafe keyword on attributes considered unsafe.
   *
   * @default "allow"
   */
  unsafe_attr_outside_unsafe?: Lint;
  /**
   * The `unsafe_code` lint catches usage of `unsafe` code and other potentially unsound constructs like `no_mangle`, `export_name`, and `link_section`.
   *
   * @default "allow"
   */
  unsafe_code?: Lint;
  /**
   * The `unsafe_op_in_unsafe_fn` lint detects unsafe operations in unsafe functions without an explicit unsafe block.
   *
   * @default "allow"
   */
  unsafe_op_in_unsafe_fn?: Lint;
  /**
   * The `unstable_features` lint detects uses of `#![feature]`.
   *
   * @default "allow"
   */
  unstable_features?: Lint;
  /**
   * The `unstable_name_collisions` lint detects that you have used a name that the standard library plans to add in the future.
   *
   * @default "warn"
   */
  unstable_name_collisions?: Lint;
  /**
   * The `unstable_syntax_pre_expansion` lint detects the use of unstable syntax that is discarded during attribute expansion.
   *
   * @default "warn"
   */
  unstable_syntax_pre_expansion?: Lint;
  /**
   * The `unsupported_calling_conventions` lint is output whenever there is a use of the `stdcall`, `fastcall`, and `cdecl` calling conventions (or their unwind variants) on targets that cannot meaningfully be supported for the requested target.
   *
   * @default "warn"
   */
  unsupported_calling_conventions?: Lint;
  /**
   * The `unused_allocation` lint detects unnecessary allocations that can be eliminated.
   *
   * @default "warn"
   */
  unused_allocation?: Lint;
  /**
   * The `unused_assignments` lint detects assignments that will never be read.
   *
   * @default "warn"
   */
  unused_assignments?: Lint;
  /**
   * The `unused_associated_type_bounds` lint is emitted when an associated type bound is added to a trait object, but the associated type has a `where Self: Sized` bound, and is thus unavailable on the trait object anyway.
   *
   * @default "warn"
   */
  unused_associated_type_bounds?: Lint;
  /**
   * The `unused_attributes` lint detects attributes that were not used by the compiler.
   *
   * @default "warn"
   */
  unused_attributes?: Lint;
  /**
   * The `unused_braces` lint detects unnecessary braces around an expression.
   *
   * @default "warn"
   */
  unused_braces?: Lint;
  /**
   * The `unused_comparisons` lint detects comparisons made useless by limits of the types involved.
   *
   * @default "warn"
   */
  unused_comparisons?: Lint;
  /**
   * The `unused_crate_dependencies` lint detects crate dependencies that are never used.
   *
   * @default "allow"
   */
  unused_crate_dependencies?: Lint;
  /**
   * The `unused_doc_comments` lint detects doc comments that aren’t used by `rustdoc`.
   *
   * @default "warn"
   */
  unused_doc_comments?: Lint;
  /**
   * The `unused_extern_crates` lint guards against `extern crate` items that are never used.
   *
   * @default "allow"
   */
  unused_extern_crates?: Lint;
  /**
   * The `unused_features` lint detects unused or unknown features found in crate-level `feature` attributes.
   *
   * @default "warn"
   */
  unused_features?: Lint;
  /**
   * The `unused_import_braces` lint catches unnecessary braces around an imported item.
   *
   * @default "allow"
   */
  unused_import_braces?: Lint;
  /**
   * The `unused_imports` lint detects imports that are never used.
   *
   * @default "warn"
   */
  unused_imports?: Lint;
  /**
   * The `unused_labels` lint detects labels that are never used.
   *
   * @default "warn"
   */
  unused_labels?: Lint;
  /**
   * The `unused_lifetimes` lint detects lifetime parameters that are never used.
   *
   * @default "allow"
   */
  unused_lifetimes?: Lint;
  /**
   * The `unused_macro_rules` lint detects macro rules that were not used.
   *
   * @default "allow"
   */
  unused_macro_rules?: Lint;
  /**
   * The `unused_macros` lint detects macros that were not used.
   *
   * @default "warn"
   */
  unused_macros?: Lint;
  /**
   * The `unused_must_use` lint detects unused result of a type flagged as `#[must_use]`.
   *
   * @default "warn"
   */
  unused_must_use?: Lint;
  /**
   * The `unused_mut` lint detects mut variables which don’t need to be mutable.
   *
   * @default "warn"
   */
  unused_mut?: Lint;
  /**
   * The `unused_parens` lint detects `if`, `match`, `while` and `return` with parentheses; they do not need them.
   *
   * @default "warn"
   */
  unused_parens?: Lint;
  /**
   * The `unused_qualifications` lint detects unnecessarily qualified names.
   *
   * @default "allow"
   */
  unused_qualifications?: Lint;
  /**
   * The `unused_results` lint checks for the unused result of an expression in a statement.
   *
   * @default "allow"
   */
  unused_results?: Lint;
  /**
   * The `unused_unsafe` lint detects unnecessary use of an `unsafe` block.
   *
   * @default "warn"
   */
  unused_unsafe?: Lint;
  /**
   * The `unused_variables` lint detects variables which are not used in any way.
   *
   * @default "warn"
   */
  unused_variables?: Lint;
  /**
   * The `unused_visibilities` lint detects visibility qualifiers (like `pub`) on a `const _` item.
   *
   * @default "warn"
   */
  unused_visibilities?: Lint;
  /**
   * The `useless_deprecated` lint detects deprecation attributes with no effect.
   *
   * @default "deny"
   */
  useless_deprecated?: Lint;
  /**
   * The `useless_ptr_null_checks` lint checks for useless null checks against pointers obtained from non-null types.
   *
   * @default "warn"
   */
  useless_ptr_null_checks?: Lint;
  /**
   * The `uses_power_alignment` lint detects specific `repr(C)` aggregates on AIX. In its platform C ABI, AIX uses the “power” (as in PowerPC) alignment rule (detailed in https://www.ibm.com/docs/en/xl-c-and-cpp-aix/16.1?topic=data-using-alignment-modes#alignment), which can also be set for XLC by `#pragma align(power)` or `-qalign=power`. Aggregates with a floating-point type as the recursively first field (as in “at offset 0”) modify the layout of subsequent fields of the associated structs to use an alignment value where the floating-point type is aligned on a 4-byte boundary.
   *
   * @default "warn"
   */
  uses_power_alignment?: Lint;
  /**
   * The `varargs_without_pattern` lint detects when `...` is used as an argument to a non-foreign function without any pattern being specified.
   *
   * @default "deny"
   */
  varargs_without_pattern?: Lint;
  /**
   * The `variant_size_differences` lint detects enums with widely varying variant sizes.
   *
   * @default "allow"
   */
  variant_size_differences?: Lint;
  /**
   * All lints that are set to issue warnings
   */
  warnings?: Lint;
  /**
   * The `while_true` lint detects `while true { }`.
   *
   * @default "warn"
   */
  while_true?: Lint;
  /**
   * Deprecated alias for `nonstandard-style`.
   */
  'bad-style'?: Lint;
  /**
   * Lints for functions which were erroneously marked as safe in the past
   */
  'deprecated-safe'?: Lint;
  /**
   * Lints that detect code that has future-compatibility problems
   */
  'future-incompatible'?: Lint;
  /**
   * Lints that detect identifiers which will be come keywords in later editions
   */
  'keyword-idents'?: Lint;
  /**
   * Lints that detect wildcard let bindings that are likely to be invalid
   */
  'let-underscore'?: Lint;
  /**
   * Violation of standard naming conventions
   */
  'nonstandard-style'?: Lint;
  /**
   * Detects refinement of `impl Trait` return types by trait implementations
   */
  'refining-impl-trait'?: Lint;
  /**
   * Lints used to transition code from the 2015 edition to 2018
   */
  'rust-2018-compatibility'?: Lint;
  /**
   * Lints to nudge you toward idiomatic features of Rust 2018
   */
  'rust-2018-idioms'?: Lint;
  /**
   * Lints used to transition code from the 2018 edition to 2021
   */
  'rust-2021-compatibility'?: Lint;
  /**
   * Lints used to transition code from the 2021 edition to 2024
   */
  'rust-2024-compatibility'?: Lint;
  /**
   * detects unknown or malformed diagnostic attributes
   */
  'unknown-or-malformed-diagnostic-attributes'?: Lint;
  /**
   * Lints that detect things being declared but not used, or excess syntax
   */
  unused?: Lint;
  [k: string]: Lint | undefined;
}
export interface DetailedLint {
  level?: LintLevel;
  /**
   * The priority that controls which lints or [lint groups](https://doc.rust-lang.org/rustc/lints/groups.html) override other lint groups. Lower (particularly negative) numbers have lower priority, being overridden by higher numbers, and show up first on the command-line to tools like rustc.
   */
  priority?: number;
  /**
   * A list of `cfg` expressions that this lint should check for.
   */
  'check-cfg'?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Lint settings for rustdoc individual lints and the `all` lint.
 */
export interface RustdocLints {
  /**
   * detects URLs that are not hyperlinks.
   *
   * @default "warn"
   */
  bare_urls?: CargoLintsRustdocLint;
  /**
   * detects footnote references with no associated definition.
   *
   * @default "warn"
   */
  broken_footnote?: CargoLintsRustdocLint;
  /**
   * failures in resolving intra-doc link targets.
   *
   * @default "warn"
   */
  broken_intra_doc_links?: CargoLintsRustdocLint;
  /**
   * codeblock attribute looks a lot like a known one.
   *
   * @default "warn"
   */
  invalid_codeblock_attributes?: CargoLintsRustdocLint;
  /**
   * detects invalid HTML tags in doc comments.
   *
   * @default "warn"
   */
  invalid_html_tags?: CargoLintsRustdocLint;
  /**
   * codeblock could not be parsed as valid Rust or is empty.
   *
   * @default "warn"
   */
  invalid_rust_codeblocks?: CargoLintsRustdocLint;
  /**
   * detects crates with no crate-level documentation.
   *
   * @default "allow"
   */
  missing_crate_level_docs?: CargoLintsRustdocLint;
  /**
   * detects publicly-exported items without code samples in their documentation.
   *
   * @default "allow"
   */
  missing_doc_code_examples?: CargoLintsRustdocLint;
  /**
   * detects code samples in docs of private items not documented by rustdoc.
   *
   * @default "allow"
   */
  private_doc_tests?: CargoLintsRustdocLint;
  /**
   * linking from a public item to a private one.
   *
   * @default "warn"
   */
  private_intra_doc_links?: CargoLintsRustdocLint;
  /**
   * detects redundant explicit links in doc comments.
   *
   * @default "warn"
   */
  redundant_explicit_links?: CargoLintsRustdocLint;
  /**
   * detects unescaped backticks in doc comments.
   *
   * @default "allow"
   */
  unescaped_backticks?: CargoLintsRustdocLint;
  /**
   * detects unused footnote definitions.
   *
   * @default "warn"
   */
  unused_footnote_definition?: CargoLintsRustdocLint;
  /**
   * The group of all rustdoc lints (`#![allow(rustdoc::all)]`).
   */
  all?: CargoLintsRustdocLint;
  [k: string]: CargoLintsRustdocLint | undefined;
}
export interface CargoLintsRustdocDetailedLint {
  level?: LintLevel;
  /**
   * The priority that controls which lints or [lint groups](https://doc.rust-lang.org/rustc/lints/groups.html) override other lint groups. Lower (particularly negative) numbers have lower priority, being overridden by higher numbers, and show up first on the command-line to tools like rustc.
   */
  priority?: number;
  [k: string]: unknown | undefined;
}
/**
 * Lint settings for Clippy individual lints and lint groups.
 */
export interface ClippyLints {
  /**
   * Checks for usage of items through absolute paths, like `std::env::current_dir`.
   *
   * @default "allow"
   */
  absolute_paths?: Lint;
  /**
   * Checks for comparisons where one side of the relation is either the minimum or maximum value for its type and warns if it involves a case that is always true or always false. Only integer and boolean types are checked.
   *
   * @default "deny"
   */
  absurd_extreme_comparisons?: Lint;
  /**
   * The whole set of warn-by-default lints using the `clippy` lint group (`#![allow(clippy::all)]`).
   */
  all?: Lint;
  /**
   * Finds items imported through `alloc` when available through `core`.
   *
   * @default "allow"
   */
  alloc_instead_of_core?: Lint;
  /**
   * Checks for usage of the `#[allow]` attribute and suggests replacing it with the `#[expect]` attribute (See RFC 2383)
   *
   * @default "allow"
   */
  allow_attributes?: Lint;
  /**
   * Checks for attributes that allow lints without a reason.
   *
   * @default "allow"
   */
  allow_attributes_without_reason?: Lint;
  /**
   * Checks for ranges which almost include the entire range of letters from 'a' to 'z' or digits from '0' to '9', but don't because they're a half open range.
   *
   * @default "warn"
   */
  almost_complete_range?: Lint;
  /**
   * Checks for `foo = bar; bar = foo` sequences.
   *
   * @default "deny"
   */
  almost_swapped?: Lint;
  /**
   * Checks for floating point literals that approximate constants which are defined in `std::f32::consts` or `std::f64::consts`, respectively, suggesting to use the predefined constant.
   *
   * @default "deny"
   */
  approx_constant?: Lint;
  /**
   * Confirms that items are sorted in source files as per configuration.
   *
   * @default "allow"
   */
  arbitrary_source_item_ordering?: Lint;
  /**
   * This lint warns when you use `Arc` with a type that does not implement `Send` or `Sync`.
   *
   * @default "warn"
   */
  arc_with_non_send_sync?: Lint;
  /**
   * Checks any kind of arithmetic operation of any type.
   *
   * @default "allow"
   */
  arithmetic_side_effects?: Lint;
  /**
   * Checks for usage of `as` conversions.
   *
   * @default "allow"
   */
  as_conversions?: Lint;
  /**
   * Checks for the usage of `as *const _` or `as *mut _` conversion using inferred type.
   *
   * @default "allow"
   */
  as_pointer_underscore?: Lint;
  /**
   * Checks for the result of a `&self`-taking `as_ptr` being cast to a mutable pointer.
   *
   * @default "allow"
   */
  as_ptr_cast_mut?: Lint;
  /**
   * Checks for the usage of `as _` conversion using inferred type.
   *
   * @default "allow"
   */
  as_underscore?: Lint;
  /**
   * Checks assertions that only test whether a supported value is empty. The lint handles `assert!` and `debug_assert!` calls on strings, slices, arrays, and `Vec`.
   *
   * @default "allow"
   */
  assert_is_empty?: Lint;
  /**
   * Checks for `assert!(true)` and `assert!(false)` calls.
   *
   * @default "warn"
   */
  assertions_on_constants?: Lint;
  /**
   * Checks for `assert!(r.is_ok())` or `assert!(r.is_err())` calls.
   *
   * @default "allow"
   */
  assertions_on_result_states?: Lint;
  /**
   * Checks for `a = a op b` or `a = b commutative_op a` patterns.
   *
   * @default "warn"
   */
  assign_op_pattern?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  assign_ops?: Lint;
  /**
   * Checks for code like `foo = bar.clone();`
   *
   * @default "allow"
   */
  assigning_clones?: Lint;
  /**
   * Checks for async blocks that yield values of types that can themselves be awaited.
   *
   * @default "deny"
   */
  async_yields_async?: Lint;
  /**
   * Allows users to configure types which should not be held across await suspension points.
   *
   * @default "warn"
   */
  await_holding_invalid_type?: Lint;
  /**
   * Checks for calls to `await` while holding a non-async-aware `MutexGuard`.
   *
   * @default "warn"
   */
  await_holding_lock?: Lint;
  /**
   * Checks for calls to `await` while holding a `RefCell`, `Ref`, or `RefMut`.
   *
   * @default "warn"
   */
  await_holding_refcell_ref?: Lint;
  /**
   * Checks for incompatible bit masks in comparisons.
   *
   * @default "deny"
   */
  bad_bit_mask?: Lint;
  /**
   * Checks for the usage of the `to_be_bytes` method and/or the function `from_be_bytes`.
   *
   * @default "allow"
   */
  big_endian_bytes?: Lint;
  /**
   * Checks for usage of `_.and_then(|x| Some(y))`, `_.and_then(|x| Ok(y))` or `_.or_else(|x| Err(y))`.
   *
   * @default "warn"
   */
  bind_instead_of_map?: Lint;
  /**
   * Checks for `warn`/`deny`/`forbid` attributes targeting the whole clippy::restriction category.
   *
   * @default "warn"
   */
  blanket_clippy_restriction_lints?: Lint;
  /**
   * Warns when a match, if let, or while let scrutinee is wrapped in a block. This lint only triggers on the 2021 edition and older.
   *
   * @default "warn"
   */
  block_scrutinee?: Lint;
  /**
   * Checks for `if` and `match` conditions that use blocks containing an expression, statements or conditions that use closures with blocks.
   *
   * @default "warn"
   */
  blocks_in_conditions?: Lint;
  /**
   * This lint warns about boolean comparisons in assert-like macros.
   *
   * @default "warn"
   */
  bool_assert_comparison?: Lint;
  /**
   * Checks for expressions of the form `x == true`, `x!= true` and order comparisons such as `x
   *
   * @default "warn"
   */
  bool_comparison?: Lint;
  /**
   * Instead of using an if statement to convert a bool to an int, this lint suggests using a `from()` function or an `as` coercion.
   *
   * @default "allow"
   */
  bool_to_int_with_if?: Lint;
  /**
   * Checks for the usage of `&expr as *const T` or `&mut expr as *mut T`, and suggest using `&raw const` or `&raw mut` instead.
   *
   * @default "allow"
   */
  borrow_as_ptr?: Lint;
  /**
   * Checks for `&*(&T)`.
   *
   * @default "warn"
   */
  borrow_deref_ref?: Lint;
  /**
   * Checks for a borrow of a named constant with interior mutability.
   *
   * @default "warn"
   */
  borrow_interior_mutable_const?: Lint;
  /**
   * Checks for usage of `&Box ` anywhere in the code. Check the Box documentation for more information.
   *
   * @default "warn"
   */
  borrowed_box?: Lint;
  /**
   * Checks for usage of `Box ` where T is a collection such as Vec anywhere in the code. Check the Box documentation for more information.
   *
   * @default "warn"
   */
  box_collection?: Lint;
  /**
   * checks for `Box::new(Default::default())`, which can be written as `Box::default()`.
   *
   * @default "warn"
   */
  box_default?: Lint;
  /**
   * Checks for usage of `Box ` where an unboxed `T` would work fine.
   *
   * @default "warn"
   */
  boxed_local?: Lint;
  /**
   * Checks if the `if` and `else` block contain shared code that can be moved out of the blocks.
   *
   * @default "allow"
   */
  branches_sharing_code?: Lint;
  /**
   * Warns if a generic shadows a built-in type.
   *
   * @default "warn"
   */
  builtin_type_shadow?: Lint;
  /**
   * Checks for usages of `Iterator::by_ref().peekable().peek()`.
   *
   * @default "warn"
   */
  by_ref_peekable_peek?: Lint;
  /**
   * Checks for hard to read slices of byte characters, that could be more easily expressed as a byte string.
   *
   * @default "warn"
   */
  byte_char_slices?: Lint;
  /**
   * It checks for `str::bytes().count()` and suggests replacing it with `str::len()`.
   *
   * @default "warn"
   */
  bytes_count_to_len?: Lint;
  /**
   * Checks for the use of `.bytes().nth()`.
   *
   * @default "warn"
   */
  bytes_nth?: Lint;
  /**
   * The `clippy::cargo` group gives you suggestions on how to improve your `Cargo.toml` file. This might be especially interesting if you want to publish your crate and are not sure if you have all useful information in your `Cargo.toml`.
   *
   * @default "allow"
   */
  cargo?: Lint;
  /**
   * Checks to see if all common metadata is defined in `Cargo.toml`. See: https://rust-lang-nursery.github.io/api-guidelines/documentation.html#cargotoml-includes-all-common-metadata-c-metadata
   *
   * @default "allow"
   */
  cargo_common_metadata?: Lint;
  /**
   * Checks for calls to `ends_with` with possible file extensions and suggests to use a case-insensitive approach instead.
   *
   * @default "allow"
   */
  case_sensitive_file_extension_comparisons?: Lint;
  /**
   * Checks for usage of the `abs()` method that cast the result to unsigned.
   *
   * @default "warn"
   */
  cast_abs_to_unsigned?: Lint;
  /**
   * Checks for casts from an enum tuple constructor to an integer.
   *
   * @default "warn"
   */
  cast_enum_constructor?: Lint;
  /**
   * Checks for casts from an enum type to an integral type that will definitely truncate the value.
   *
   * @default "warn"
   */
  cast_enum_truncation?: Lint;
  /**
   * Checks for casts between numeric types that can be replaced by safe conversion functions.
   *
   * @default "allow"
   */
  cast_lossless?: Lint;
  /**
   * Checks for a known NaN float being cast to an integer
   *
   * @default "warn"
   */
  cast_nan_to_int?: Lint;
  /**
   * Checks for casts between numeric types that may truncate large values. This is expected behavior, so the cast is `Allow` by default. It suggests user either explicitly ignore the lint, or use `try_from()` and handle the truncation, default, or panic explicitly.
   *
   * @default "allow"
   */
  cast_possible_truncation?: Lint;
  /**
   * Checks for casts from an unsigned type to a signed type of the same size, or possibly smaller due to target-dependent integers. Performing such a cast is a no-op for the compiler (that is, nothing is changed at the bit level), and the binary representation of the value is reinterpreted. This can cause wrapping if the value is too big for the target signed type. However, the cast works as defined, so this lint is `Allow` by default.
   *
   * @default "allow"
   */
  cast_possible_wrap?: Lint;
  /**
   * Checks for casts from any numeric type to a float type where the receiving type cannot store all values from the original type without rounding errors. This possible rounding is to be expected, so this lint is `Allow` by default.
   *
   * @default "allow"
   */
  cast_precision_loss?: Lint;
  /**
   * Checks for casts, using `as` or `pointer::cast`, from a less strictly aligned pointer to a more strictly aligned pointer.
   *
   * @default "allow"
   */
  cast_ptr_alignment?: Lint;
  /**
   * Checks for casts from a signed to an unsigned numeric type. In this case, negative values wrap around to large positive values, which can be quite surprising in practice. However, since the cast works as defined, this lint is `Allow` by default.
   *
   * @default "allow"
   */
  cast_sign_loss?: Lint;
  /**
   * Checks for `as` casts between raw pointers to slices with differently sized elements.
   *
   * @default "deny"
   */
  cast_slice_different_sizes?: Lint;
  /**
   * Checks for a raw slice being cast to a slice pointer
   *
   * @default "warn"
   */
  cast_slice_from_raw_parts?: Lint;
  /**
   * Checks for usage of `cfg` that excludes code from `test` builds. (i.e., `#[cfg(not(test))]`)
   *
   * @default "allow"
   */
  cfg_not_test?: Lint;
  /**
   * Checks for usage of a character position yielded by `.chars().enumerate()` in a context where a byte index is expected, such as an argument to a specific `str` method or indexing into a `str` or `String`.
   *
   * @default "deny"
   */
  char_indices_as_byte_indices?: Lint;
  /**
   * Checks for expressions where a character literal is cast to `u8` and suggests using a byte literal instead.
   *
   * @default "warn"
   */
  char_lit_as_u8?: Lint;
  /**
   * Checks for usage of `_.chars().last()` or `_.chars().next_back()` on a `str` to check if it ends with a given char.
   *
   * @default "warn"
   */
  chars_last_cmp?: Lint;
  /**
   * Checks for usage of `.chars().next()` on a `str` to check if it starts with a given char.
   *
   * @default "warn"
   */
  chars_next_cmp?: Lint;
  /**
   * Checks for explicit bounds checking when casting.
   *
   * @default "allow"
   */
  checked_conversions?: Lint;
  /**
   * Checks for usage of `chunks_exact` or `chunks_exact_mut` with a constant chunk size.
   *
   * @default "warn"
   */
  chunks_exact_to_as_chunks?: Lint;
  /**
   * Checks for usage of `.drain(..)` for the sole purpose of clearing a container.
   *
   * @default "allow"
   */
  clear_with_drain?: Lint;
  /**
   * Checks for usage of `.clone()` on a `Copy` type.
   *
   * @default "warn"
   */
  clone_on_copy?: Lint;
  /**
   * Checks for usage of `.clone()` on a ref-counted pointer, (`Rc`, `Arc`, `rc::Weak`, or `sync::Weak`), and suggests calling Clone via unified function syntax instead (e.g., `Rc::clone(foo)`).
   *
   * @default "allow"
   */
  clone_on_ref_ptr?: Lint;
  /**
   * Checks for usage of `cloned()` on an `Iterator` or `Option` where `copied()` could be used instead.
   *
   * @default "allow"
   */
  cloned_instead_of_copied?: Lint;
  /**
   * Checks for slice references with cloned references such as `&[f.clone()]`.
   *
   * @default "warn"
   */
  cloned_ref_to_slice_refs?: Lint;
  /**
   * This lint checks for equality comparisons with `ptr::null` or `ptr::null_mut`
   *
   * @default "warn"
   */
  cmp_null?: Lint;
  /**
   * Checks for conversions to owned values just for the sake of a comparison.
   *
   * @default "warn"
   */
  cmp_owned?: Lint;
  /**
   * Protects against unintended coercion of references to container types to `&dyn Any` when the container type dereferences to a `dyn Any` which could be directly referenced instead.
   *
   * @default "allow"
   */
  coerce_container_to_any?: Lint;
  /**
   * We used to think it measured how hard a method is to understand.
   *
   * @default "allow"
   */
  cognitive_complexity?: Lint;
  /**
   * Checks for collapsible `else { if... }` expressions that can be collapsed to `else if...`.
   *
   * @default "allow"
   */
  collapsible_else_if?: Lint;
  /**
   * Checks for nested `if` statements which can be collapsed by `&&`-combining their conditions.
   *
   * @default "warn"
   */
  collapsible_if?: Lint;
  /**
   * Finds nested `match` or `if let` expressions where the patterns may be "collapsed" together without adding any branches.
   *
   * @default "warn"
   */
  collapsible_match?: Lint;
  /**
   * Checks for consecutive calls to `str::replace` (2 or more) that can be collapsed into a single call.
   *
   * @default "warn"
   */
  collapsible_str_replace?: Lint;
  /**
   * Checks for collections that are never queried.
   *
   * @default "allow"
   */
  collection_is_never_read?: Lint;
  /**
   * Checks comparison chains written with `if` that can be rewritten with `match` and `cmp`.
   *
   * @default "allow"
   */
  comparison_chain?: Lint;
  /**
   * Checks for comparing to an empty slice such as `""` or `[]`, and suggests using `.is_empty()` where applicable.
   *
   * @default "warn"
   */
  comparison_to_empty?: Lint;
  /**
   * The `clippy::complexity` group offers lints that give you suggestions on how to simplify your code. It mostly focuses on code that can be written in a shorter and more readable way, while preserving the semantics.
   *
   * @default "warn"
   */
  complexity?: Lint;
  /**
   * Checks for casts of a primitive method pointer like `max`/`min` to any integer type.
   *
   * @default "warn"
   */
  confusing_method_to_numeric_cast?: Lint;
  /**
   * It identifies calls to `.is_empty()` on constant values.
   *
   * @default "warn"
   */
  const_is_empty?: Lint;
  /**
   * Checks for types that implement `Copy` as well as `Iterator`.
   *
   * @default "allow"
   */
  copy_iterator?: Lint;
  /**
   * The `clippy::correctness` group is the only lint group in Clippy which lints are deny-by-default and abort the compilation when triggered. This is for good reason: If you see a `correctness` lint, it means that your code is outright wrong or useless, and you should try to fix it.
   *
   * @default "deny"
   */
  correctness?: Lint;
  /**
   * Checks for usage of `crate` as opposed to `$crate` in a macro definition.
   *
   * @default "warn"
   */
  crate_in_macro_def?: Lint;
  /**
   * Checks usage of `std::fs::create_dir` and suggest using `std::fs::create_dir_all` instead.
   *
   * @default "allow"
   */
  create_dir?: Lint;
  /**
   * Checks for transmutes between a type `T` and `*T`.
   *
   * @default "warn"
   */
  crosspointer_transmute?: Lint;
  /**
   * Checks for usage of the `dbg!` macro.
   *
   * @default "allow"
   */
  dbg_macro?: Lint;
  /**
   * Checks for function/method calls with a mutable parameter in `debug_assert!`, `debug_assert_eq!` and `debug_assert_ne!` macros.
   *
   * @default "allow"
   */
  debug_assert_with_mut_call?: Lint;
  /**
   * Checks for decimal literals used as bit masks in bitwise operations.
   *
   * @default "allow"
   */
  decimal_bitwise_operands?: Lint;
  /**
   * Warns if there is a better representation for a numeric literal.
   *
   * @default "allow"
   */
  decimal_literal_representation?: Lint;
  /**
   * Checks for the declaration of named constant which contain interior mutability.
   *
   * @default "warn"
   */
  declare_interior_mutable_const?: Lint;
  /**
   * Checks for construction on unit struct using `default`.
   *
   * @default "warn"
   */
  default_constructed_unit_structs?: Lint;
  /**
   * It checks for `std::iter::Empty::default()` and suggests replacing it with `std::iter::empty()`.
   *
   * @default "warn"
   */
  default_instead_of_iter_empty?: Lint;
  /**
   * Checks for usage of unconstrained numeric literals which may cause default numeric fallback in type inference.
   *
   * @default "allow"
   */
  default_numeric_fallback?: Lint;
  /**
   * Checks for literal calls to `Default::default()`.
   *
   * @default "allow"
   */
  default_trait_access?: Lint;
  /**
   * Displays a warning when a union is declared with the default representation (without a `#[repr(C)]` attribute).
   *
   * @default "allow"
   */
  default_union_representation?: Lint;
  /**
   * Checks for definitions (structs, functions, traits, etc.) in `mod.rs` files. `lib.rs` and `main.rs` are not checked.
   *
   * @default "allow"
   */
  definition_in_module_root?: Lint;
  /**
   * The `clippy::deprecated` is empty lints that exist to ensure that `#[allow(lintname)]` still compiles after the lint was deprecated. Deprecation "removes" lints by removing their functionality and marking them as deprecated, which may cause further warnings but cannot cause a compiler error.
   */
  deprecated?: Lint;
  /**
   * Checks for `#[cfg_attr(rustfmt, rustfmt_skip)]` and suggests to replace it with `#[rustfmt::skip]`.
   *
   * @default "warn"
   */
  deprecated_cfg_attr?: Lint;
  /**
   * Checks for `#[cfg_attr(feature = "cargo-clippy",...)]` and for `#[cfg(feature = "cargo-clippy")]` and suggests to replace it with `#[cfg_attr(clippy,...)]` or `#[cfg(clippy)]`.
   *
   * @default "warn"
   */
  deprecated_clippy_cfg_attr?: Lint;
  /**
   * Checks for `#[deprecated]` annotations with a `since` field that is not a valid semantic version. Also allows "TBD" to signal future deprecation.
   *
   * @default "deny"
   */
  deprecated_semver?: Lint;
  /**
   * Checks for usage of `*&` and `*&mut` in expressions.
   *
   * @default "warn"
   */
  deref_addrof?: Lint;
  /**
   * Checks for slicing expressions which are equivalent to dereferencing the value.
   *
   * @default "allow"
   */
  deref_by_slicing?: Lint;
  /**
   * Detects manual `std::default::Default` implementations that are identical to a derived implementation.
   *
   * @default "warn"
   */
  derivable_impls?: Lint;
  /**
   * Lints against manual `PartialOrd` and `Ord` implementations for types with a derived `Ord` or `PartialOrd` implementation.
   *
   * @default "deny"
   */
  derive_ord_xor_partial_ord?: Lint;
  /**
   * Checks for types that derive `PartialEq` and could implement `Eq`.
   *
   * @default "allow"
   */
  derive_partial_eq_without_eq?: Lint;
  /**
   * Lints against manual `PartialEq` implementations for types with a derived `Hash` implementation.
   *
   * @default "deny"
   */
  derived_hash_with_manual_eq?: Lint;
  /**
   * Denies the configured fields in clippy.toml
   *
   * @default "warn"
   */
  disallowed_fields?: Lint;
  /**
   * Denies the configured macros in clippy.toml
   *
   * @default "warn"
   */
  disallowed_macros?: Lint;
  /**
   * Denies the configured methods and functions in clippy.toml
   *
   * @default "warn"
   */
  disallowed_methods?: Lint;
  /**
   * Checks for usage of disallowed names for variables, such as `foo`.
   *
   * @default "warn"
   */
  disallowed_names?: Lint;
  /**
   * Checks for usage of unicode scripts other than those explicitly allowed by the lint config.
   *
   * @default "allow"
   */
  disallowed_script_idents?: Lint;
  /**
   * Denies the configured types in clippy.toml.
   *
   * @default "warn"
   */
  disallowed_types?: Lint;
  /**
   * Checks for diverging calls that are not match arms or statements.
   *
   * @default "warn"
   */
  diverging_sub_expression?: Lint;
  /**
   * Checks the doc comments have unbroken links, mostly caused by bad formatted links such as broken across multiple lines.
   *
   * @default "allow"
   */
  doc_broken_link?: Lint;
  /**
   * Detects doc comment linebreaks that use double spaces to separate lines, instead of back-slash (`\`).
   *
   * @default "allow"
   */
  doc_comment_double_space_linebreaks?: Lint;
  /**
   * Checks if included files in doc comments are included only for `cfg(doc)`.
   *
   * @default "allow"
   */
  doc_include_without_cfg?: Lint;
  /**
   * In CommonMark Markdown, the language used to write doc comments, a paragraph nested within a list or block quote does not need any line after the first one to be indented or marked. The specification calls this a "lazy paragraph continuation."
   *
   * @default "warn"
   */
  doc_lazy_continuation?: Lint;
  /**
   * Checks for links with code directly adjacent to code text: `[`MyItem`]` ``.
   *
   * @default "allow"
   */
  doc_link_code?: Lint;
  /**
   * Detects the syntax `['foo']` in documentation comments (notice quotes instead of backticks) outside of code blocks
   *
   * @default "allow"
   */
  doc_link_with_quotes?: Lint;
  /**
   * Checks for the presence of `_`, `::` or camel-case words outside ticks in documentation.
   *
   * @default "allow"
   */
  doc_markdown?: Lint;
  /**
   * Warns if a link reference definition appears at the start of a list item or quote.
   *
   * @default "warn"
   */
  doc_nested_refdefs?: Lint;
  /**
   * Detects overindented list items in doc comments where the continuation lines are indented more than necessary.
   *
   * @default "warn"
   */
  doc_overindented_list_items?: Lint;
  /**
   * Checks for doc comments whose paragraphs do not end with a period or another punctuation mark. Various Markdowns constructs are taken into account to avoid false positives.
   *
   * @default "allow"
   */
  doc_paragraphs_missing_punctuation?: Lint;
  /**
   * Detects syntax that looks like a footnote reference.
   *
   * @default "warn"
   */
  doc_suspicious_footnotes?: Lint;
  /**
   * Checks for double comparisons that could be simplified to a single expression.
   *
   * @default "warn"
   */
  double_comparisons?: Lint;
  /**
   * Checks for `Iterator::last` being called on a `DoubleEndedIterator`, which can be replaced with `DoubleEndedIterator::next_back`.
   *
   * @default "warn"
   */
  double_ended_iterator_last?: Lint;
  /**
   * Checks for a `#[must_use]` attribute without further information on functions and methods that return a type already marked as `#[must_use]`.
   *
   * @default "warn"
   */
  double_must_use?: Lint;
  /**
   * Checks for unnecessary double parentheses.
   *
   * @default "warn"
   */
  double_parens?: Lint;
  /**
   * Checks for calls to `.drain()` that clear the collection, immediately followed by a call to `.collect()`.
   *
   * @default "warn"
   */
  drain_collect?: Lint;
  /**
   * Checks for calls to `std::mem::drop` with a value that does not implement `Drop`.
   *
   * @default "warn"
   */
  drop_non_drop?: Lint;
  /**
   * Checks for files that are included as modules multiple times.
   *
   * @default "warn"
   */
  duplicate_mod?: Lint;
  /**
   * Checks for function arguments having the similar names differing by an underscore.
   *
   * @default "warn"
   */
  duplicate_underscore_argument?: Lint;
  /**
   * Checks for attributes that appear two or more times.
   *
   * @default "warn"
   */
  duplicated_attributes?: Lint;
  /**
   * Checks for instances where a `std::time::Duration` is constructed using a smaller time unit when the value could be expressed more clearly using a larger unit.
   *
   * @default "allow"
   */
  duration_suboptimal_units?: Lint;
  /**
   * Checks for calculation of subsecond microseconds or milliseconds from other `Duration` methods.
   *
   * @default "warn"
   */
  duration_subsec?: Lint;
  /**
   * Checks for integer validity checks, followed by a transmute that is (incorrectly) evaluated eagerly (e.g. using `bool::then_some`).
   *
   * @default "deny"
   */
  eager_transmute?: Lint;
  /**
   * Checks for lifetime annotations which can be replaced with anonymous lifetimes (`'_`).
   *
   * @default "allow"
   */
  elidable_lifetime_names?: Lint;
  /**
   * Checks for usage of if expressions with an `else if` branch, but without a final `else` branch.
   *
   * @default "allow"
   */
  else_if_without_else?: Lint;
  /**
   * Detects documentation that is empty.
   *
   * @default "warn"
   */
  empty_docs?: Lint;
  /**
   * Checks for empty `Drop` implementations.
   *
   * @default "allow"
   */
  empty_drop?: Lint;
  /**
   * Finds enum variants without fields that are declared with empty brackets.
   *
   * @default "allow"
   */
  empty_enum_variants_with_brackets?: Lint;
  /**
   * Checks for `enum`s with no variants, which therefore are uninhabited types (cannot be instantiated).
   *
   * @default "allow"
   */
  empty_enums?: Lint;
  /**
   * Checks for empty lines after doc comments.
   *
   * @default "warn"
   */
  empty_line_after_doc_comments?: Lint;
  /**
   * Checks for empty lines after outer attributes
   *
   * @default "warn"
   */
  empty_line_after_outer_attr?: Lint;
  /**
   * Checks for empty `loop` expressions.
   *
   * @default "warn"
   */
  empty_loop?: Lint;
  /**
   * Finds structs without fields (a so-called "empty struct") that are declared with brackets.
   *
   * @default "allow"
   */
  empty_structs_with_brackets?: Lint;
  /**
   * Checks for C-like enumerations that are `repr(isize/usize)` and have values that don't fit into an `i32`.
   *
   * @default "deny"
   */
  enum_clike_unportable_variant?: Lint;
  /**
   * Checks for `use Enum::*`.
   *
   * @default "allow"
   */
  enum_glob_use?: Lint;
  /**
   * Detects enumeration variants that are prefixed or suffixed by the same characters.
   *
   * @default "warn"
   */
  enum_variant_names?: Lint;
  /**
   * Checks for equal operands to comparison, logical and bitwise, difference and division binary operators (`==`, `>`, etc., `&&`, `||`, `&`, `|`, `^`, `-` and `/`).
   *
   * @default "deny"
   */
  eq_op?: Lint;
  /**
   * Checks for pattern matchings that can be expressed using equality.
   *
   * @default "allow"
   */
  equatable_if_let?: Lint;
  /**
   * Checks for erasing operations, e.g., `x * 0`.
   *
   * @default "deny"
   */
  erasing_op?: Lint;
  /**
   * Checks for `.err().expect()` calls on the `Result` type.
   *
   * @default "warn"
   */
  err_expect?: Lint;
  /**
   * Checks for types named `Error` that implement `Error`.
   *
   * @default "allow"
   */
  error_impl_error?: Lint;
  /**
   * Checks for blocks which are nested beyond a certain threshold.
   *
   * @default "warn"
   */
  excessive_nesting?: Lint;
  /**
   * Checks for float literals with a precision greater than that supported by the underlying type.
   *
   * @default "warn"
   */
  excessive_precision?: Lint;
  /**
   * Warns on any exported `enum`s that are not tagged `#[non_exhaustive]`
   *
   * @default "allow"
   */
  exhaustive_enums?: Lint;
  /**
   * Warns on any exported `struct`s that are not tagged `#[non_exhaustive]`
   *
   * @default "allow"
   */
  exhaustive_structs?: Lint;
  /**
   * Detects calls to the `exit()` function that are not in the `main` function. Calls to `exit()` immediately terminate the program.
   *
   * @default "allow"
   */
  exit?: Lint;
  /**
   * Checks for calls to `.expect(&format!(...))`, `.expect(foo(..))`, etc., and suggests to use `unwrap_or_else` instead
   *
   * @default "warn"
   */
  expect_fun_call?: Lint;
  /**
   * Checks for `.expect()` or `.expect_err()` calls on `Result`s and `.expect()` call on `Option`s.
   *
   * @default "allow"
   */
  expect_used?: Lint;
  /**
   * Checks for explicit `Clone` implementations for `Copy` types.
   *
   * @default "allow"
   */
  expl_impl_clone_on_copy?: Lint;
  /**
   * Checks for dereferencing expressions which would be covered by auto-deref.
   *
   * @default "warn"
   */
  explicit_auto_deref?: Lint;
  /**
   * Checks `for` loops over slices with an explicit counter and suggests the use of `.enumerate()`.
   *
   * @default "warn"
   */
  explicit_counter_loop?: Lint;
  /**
   * Checks for explicit `deref()` or `deref_mut()` method calls.
   *
   * @default "allow"
   */
  explicit_deref_methods?: Lint;
  /**
   * Checks for loops on `y.into_iter()` where `y` will do, and suggests the latter.
   *
   * @default "allow"
   */
  explicit_into_iter_loop?: Lint;
  /**
   * Checks for loops on `x.iter()` where `&x` will do, and suggests the latter.
   *
   * @default "allow"
   */
  explicit_iter_loop?: Lint;
  /**
   * Checks for usage of `write!()` / `writeln()!` which can be replaced with `(e)print!()` / `(e)println!()`
   *
   * @default "warn"
   */
  explicit_write?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  extend_from_slice?: Lint;
  /**
   * Checks for occurrences where one vector gets extended instead of append
   *
   * @default "warn"
   */
  extend_with_drain?: Lint;
  /**
   * Checks for lifetimes in generics that are never used anywhere else.
   *
   * @default "warn"
   */
  extra_unused_lifetimes?: Lint;
  /**
   * Checks for type parameters in generics that are never used anywhere else.
   *
   * @default "warn"
   */
  extra_unused_type_parameters?: Lint;
  /**
   * Checks for impls of `From ` that contain `panic!()` or `unwrap()`
   *
   * @default "allow"
   */
  fallible_impl_from?: Lint;
  /**
   * Checks for immediate reassignment of fields initialized with Default::default().
   *
   * @default "warn"
   */
  field_reassign_with_default?: Lint;
  /**
   * Checks for usage of scoped visibility modifiers, like `pub(crate)`, on fields. These make a field visible within a scope between public and private.
   *
   * @default "allow"
   */
  field_scoped_visibility_modifiers?: Lint;
  /**
   * Checks for `FileType::is_file()`.
   *
   * @default "allow"
   */
  filetype_is_file?: Lint;
  /**
   * Checks for usage of `bool::then` in `Iterator::filter_map`.
   *
   * @default "warn"
   */
  filter_map_bool_then?: Lint;
  /**
   * Checks for usage of `filter_map(|x| x)`.
   *
   * @default "warn"
   */
  filter_map_identity?: Lint;
  /**
   * Checks for usage of `_.filter_map(_).next()`.
   *
   * @default "allow"
   */
  filter_map_next?: Lint;
  /**
   * Checks for usage of `_.filter(_).next()`.
   *
   * @default "warn"
   */
  filter_next?: Lint;
  /**
   * Checks for usage of `flat_map(|x| x)`.
   *
   * @default "warn"
   */
  flat_map_identity?: Lint;
  /**
   * Checks for usage of `Iterator::flat_map()` where `filter_map()` could be used instead.
   *
   * @default "allow"
   */
  flat_map_option?: Lint;
  /**
   * Checks for float arithmetic.
   *
   * @default "allow"
   */
  float_arithmetic?: Lint;
  /**
   * Checks for (in-)equality comparisons on floating-point values (apart from zero), except in functions called `*eq*` (which probably implement equality for a type involving floats).
   *
   * @default "allow"
   */
  float_cmp?: Lint;
  /**
   * Checks for (in-)equality comparisons on constant floating-point values (apart from zero), except in functions called `*eq*` (which probably implement equality for a type involving floats).
   *
   * @default "allow"
   */
  float_cmp_const?: Lint;
  /**
   * Checks for statements of the form `(a - b)
   *
   * @default "warn"
   */
  float_equality_without_abs?: Lint;
  /**
   * Checks for excessive use of bools in function definitions.
   *
   * @default "allow"
   */
  fn_params_excessive_bools?: Lint;
  /**
   * Checks for casts of function pointers to something other than `usize`.
   *
   * @default "warn"
   */
  fn_to_numeric_cast?: Lint;
  /**
   * Checks for casts of a function pointer to any integer type.
   *
   * @default "allow"
   */
  fn_to_numeric_cast_any?: Lint;
  /**
   * Checks for casts of a function pointer to a numeric type not wide enough to store an address.
   *
   * @default "warn"
   */
  fn_to_numeric_cast_with_truncation?: Lint;
  /**
   * Checks for iterating a map (`HashMap` or `BTreeMap`) and ignoring either the keys or values.
   *
   * @default "warn"
   */
  for_kv_map?: Lint;
  /**
   * Checks for unbounded for loops over char or integers.
   *
   * @default "warn"
   */
  for_unbounded_range?: Lint;
  /**
   * Checks for calls to `std::mem::forget` with a value that does not implement `Drop`.
   *
   * @default "warn"
   */
  forget_non_drop?: Lint;
  /**
   * Checks for usage of `.map(|_| format!(..)).collect:: ()`.
   *
   * @default "allow"
   */
  format_collect?: Lint;
  /**
   * Detects `format!` within the arguments of another macro that does formatting such as `format!` itself, `write!` or `println!`. Suggests inlining the `format!` call.
   *
   * @default "warn"
   */
  format_in_format_args?: Lint;
  /**
   * Detects cases where the result of a `format!` call is appended to an existing `String`.
   *
   * @default "allow"
   */
  format_push_string?: Lint;
  /**
   * Checks for outer doc comments written with 4 forward slashes (`////`).
   *
   * @default "warn"
   */
  four_forward_slashes?: Lint;
  /**
   * Checks for `from_iter()` function calls on types that implement the `FromIterator` trait.
   *
   * @default "allow"
   */
  from_iter_instead_of_collect?: Lint;
  /**
   * Searches for implementations of the `Into ` trait and suggests to implement `From ` instead.
   *
   * @default "warn"
   */
  from_over_into?: Lint;
  /**
   * Checks if we're passing a `c_void` raw pointer to `{Box,Rc,Arc,Weak}::from_raw(_)`
   *
   * @default "warn"
   */
  from_raw_with_void_ptr?: Lint;
  /**
   * Checks for function invocations of the form `primitive::from_str_radix(s, 10)`
   *
   * @default "warn"
   */
  from_str_radix_10?: Lint;
  /**
   * This lint requires Future implementations returned from functions and methods to implement the `Send` marker trait, ignoring type parameters.
   *
   * @default "allow"
   */
  future_not_send?: Lint;
  /**
   * Checks for usage of `x.get(0)` instead of `x.first()` or `x.front()`.
   *
   * @default "warn"
   */
  get_first?: Lint;
  /**
   * Checks for usage of `x.get(x.len() - 1)` instead of `x.last()`.
   *
   * @default "warn"
   */
  get_last_with_len?: Lint;
  /**
   * Checks for usage of `.get().unwrap()` (or `.get_mut().unwrap`) on a standard library type which implements `Index`
   *
   * @default "allow"
   */
  get_unwrap?: Lint;
  /**
   * Checks for the usage of the `to_ne_bytes` method and/or the function `from_ne_bytes`.
   *
   * @default "allow"
   */
  host_endian_bytes?: Lint;
  /**
   * Checks for identity operations, e.g., `x + 0`.
   *
   * @default "warn"
   */
  identity_op?: Lint;
  /**
   * Checks for `Mutex::lock` calls in `if let` expression with lock calls in any of the else blocks.
   *
   * @default "deny"
   */
  if_let_mutex?: Lint;
  /**
   * Checks for usage of `!` or `!=` in an if condition with an else branch.
   *
   * @default "allow"
   */
  if_not_else?: Lint;
  /**
   * Checks for `if/else` with the same body as the then part and the else part.
   *
   * @default "warn"
   */
  if_same_then_else?: Lint;
  /**
   * Checks for if-else that could be written using either `bool::then` or `bool::then_some`.
   *
   * @default "allow"
   */
  if_then_some_else_none?: Lint;
  /**
   * Checks for consecutive `if`s with the same condition.
   *
   * @default "deny"
   */
  ifs_same_cond?: Lint;
  /**
   * Checks for ignored tests without messages.
   *
   * @default "allow"
   */
  ignore_without_reason?: Lint;
  /**
   * Checks for usage of `_` in patterns of type `()`.
   *
   * @default "allow"
   */
  ignored_unit_patterns?: Lint;
  /**
   * This lint is concerned with the semantics of `Borrow` and `Hash` for a type that implements all three of `Hash`, `Borrow ` and `Borrow ` as it is impossible to satisfy the semantics of Borrow and `Hash` for both `Borrow ` and `Borrow `.
   *
   * @default "deny"
   */
  impl_hash_borrow_with_str_and_bytes?: Lint;
  /**
   * Lints when `impl Trait` is being used in a function's parameters.
   *
   * @default "allow"
   */
  impl_trait_in_params?: Lint;
  /**
   * Checks for the usage of `_.to_owned()`, `vec.to_vec()`, or similar when calling `_.clone()` would be clearer.
   *
   * @default "allow"
   */
  implicit_clone?: Lint;
  /**
   * Checks for public `impl` or `fn` missing generalization over different hashers and implicitly defaulting to the default hashing algorithm (`SipHash`).
   *
   * @default "allow"
   */
  implicit_hasher?: Lint;
  /**
   * Checks for missing return statements at the end of a block.
   *
   * @default "allow"
   */
  implicit_return?: Lint;
  /**
   * Checks for implicit saturating addition.
   *
   * @default "warn"
   */
  implicit_saturating_add?: Lint;
  /**
   * Checks for implicit saturating subtraction.
   *
   * @default "warn"
   */
  implicit_saturating_sub?: Lint;
  /**
   * Looks for bounds in `impl Trait` in return position that are implied by other bounds. This can happen when a trait is specified that another trait already has as a supertrait (e.g. `fn() -> impl Deref + DerefMut ` has an unnecessary `Deref` bound, because `Deref` is a supertrait of `DerefMut`)
   *
   * @default "warn"
   */
  implied_bounds_in_impls?: Lint;
  /**
   * Checks for double comparisons that can never succeed
   *
   * @default "deny"
   */
  impossible_comparisons?: Lint;
  /**
   * Looks for floating-point expressions that can be expressed using built-in methods to improve accuracy at the cost of performance.
   *
   * @default "allow"
   */
  imprecise_flops?: Lint;
  /**
   * This lint checks that no function newer than the defined MSRV (minimum supported rust version) is used in the crate.
   *
   * @default "warn"
   */
  incompatible_msrv?: Lint;
  /**
   * Warns if an integral or floating-point constant is grouped inconsistently with underscores.
   *
   * @default "warn"
   */
  inconsistent_digit_grouping?: Lint;
  /**
   * Checks for struct constructors where the order of the field init in the constructor is inconsistent with the order in the struct definition.
   *
   * @default "allow"
   */
  inconsistent_struct_constructor?: Lint;
  /**
   * The lint checks for slice bindings in patterns that are only used to access individual slice values.
   *
   * @default "allow"
   */
  index_refutable_slice?: Lint;
  /**
   * Checks for usage of indexing or slicing that may panic at runtime.
   *
   * @default "allow"
   */
  indexing_slicing?: Lint;
  /**
   * Checks for bit masks in comparisons which can be removed without changing the outcome. The basic structure can be seen in the following table:
   *
   * @default "deny"
   */
  ineffective_bit_mask?: Lint;
  /**
   * Checks if both `.write(true)` and `.append(true)` methods are called on a same `OpenOptions`.
   *
   * @default "warn"
   */
  ineffective_open_options?: Lint;
  /**
   * Checks for usage of `.to_string()` on an `&&T` where `T` implements `ToString` directly (like `&&str` or `&&String`).
   *
   * @default "allow"
   */
  inefficient_to_string?: Lint;
  /**
   * Checks for matches being used to destructure a single-variant enum or tuple struct where a `let` will suffice.
   *
   * @default "warn"
   */
  infallible_destructuring_match?: Lint;
  /**
   * Finds manual impls of `TryFrom` with infallible error types.
   *
   * @default "warn"
   */
  infallible_try_from?: Lint;
  /**
   * Checks for iteration that is guaranteed to be infinite.
   *
   * @default "deny"
   */
  infinite_iter?: Lint;
  /**
   * Checks for infinite loops in a function where the return type is not `!` and lint accordingly.
   *
   * @default "allow"
   */
  infinite_loop?: Lint;
  /**
   * Checks for the definition of inherent methods with a signature of `to_string(&self) -> String`.
   *
   * @default "warn"
   */
  inherent_to_string?: Lint;
  /**
   * Checks for the definition of inherent methods with a signature of `to_string(&self) -> String` and if the type implementing this method also implements the `Display` trait.
   *
   * @default "deny"
   */
  inherent_to_string_shadow_display?: Lint;
  /**
   * Checks for tuple structs initialized with field syntax. It will however not lint if a base initializer is present. The lint will also ignore code in macros.
   *
   * @default "warn"
   */
  init_numbered_fields?: Lint;
  /**
   * Checks for items annotated with `#[inline(always)]`, unless the annotated function is empty or simply panics.
   *
   * @default "allow"
   */
  inline_always?: Lint;
  /**
   * Checks for usage of AT&T x86 assembly syntax.
   *
   * @default "allow"
   */
  inline_asm_x86_att_syntax?: Lint;
  /**
   * Checks for usage of Intel x86 assembly syntax.
   *
   * @default "allow"
   */
  inline_asm_x86_intel_syntax?: Lint;
  /**
   * Checks for `#[inline]` on trait methods without bodies
   *
   * @default "deny"
   */
  inline_fn_without_body?: Lint;
  /**
   * Checks that module layout does not use inline modules. Inline test modules (anything annotated with `#[cfg(test)]`) are not linted.
   *
   * @default "allow"
   */
  inline_modules?: Lint;
  /**
   * Enforce that `where` bounds are used for all trait bounds.
   *
   * @default "allow"
   */
  inline_trait_bounds?: Lint;
  /**
   * Checks for usage of `inspect().for_each()`.
   *
   * @default "warn"
   */
  inspect_for_each?: Lint;
  /**
   * Checks for usage of `x >= y + 1` or `x - 1 >= y` (and `
   *
   * @default "warn"
   */
  int_plus_one?: Lint;
  /**
   * Checks for division of integers
   *
   * @default "allow"
   */
  integer_division?: Lint;
  /**
   * Checks for the usage of division (`/`) and remainder (`%`) operations when performed on any integer types using the default `Div` and `Rem` trait implementations.
   *
   * @default "allow"
   */
  integer_division_remainder_used?: Lint;
  /**
   * Checks for `into_iter` calls on references which should be replaced by `iter` or `iter_mut`.
   *
   * @default "warn"
   */
  into_iter_on_ref?: Lint;
  /**
   * This is the opposite of the `iter_without_into_iter` lint. It looks for `IntoIterator for (&|&mut) Type` implementations without an inherent `iter` or `iter_mut` method on the type or on any of the types in its `Deref` chain.
   *
   * @default "allow"
   */
  into_iter_without_iter?: Lint;
  /**
   * Checks regex creation (with `Regex::new`, `RegexBuilder::new`, or `RegexSet::new`) for correct regex syntax.
   *
   * @default "deny"
   */
  invalid_regex?: Lint;
  /**
   * Checks for comparisons where the relation is always either true or false, but where one side has been upcast so that the comparison is necessary. Only integer types are checked.
   *
   * @default "allow"
   */
  invalid_upcast_comparisons?: Lint;
  /**
   * Checks for comparisons between integers, followed by subtracting the greater value from the lower one.
   *
   * @default "deny"
   */
  inverted_saturating_sub?: Lint;
  /**
   * Checks for invisible Unicode characters in the code.
   *
   * @default "deny"
   */
  invisible_characters?: Lint;
  /**
   * This lint warns on calling `io::Error::new(..)` with a kind of `io::ErrorKind::Other`.
   *
   * @default "warn"
   */
  io_other_error?: Lint;
  /**
   * Checks for IP addresses that could be replaced with predefined constants such as `Ipv4Addr::new(127, 0, 0, 1)` instead of using the appropriate constants.
   *
   * @default "allow"
   */
  ip_constant?: Lint;
  /**
   * Finds usages of `char::is_digit` that can be replaced with `is_ascii_digit` or `is_ascii_hexdigit`.
   *
   * @default "warn"
   */
  is_digit_ascii_radix?: Lint;
  /**
   * Checks for items declared after some statement in a block.
   *
   * @default "allow"
   */
  items_after_statements?: Lint;
  /**
   * Triggers if an item is declared after the testing module marked with `#[cfg(test)]`.
   *
   * @default "warn"
   */
  items_after_test_module?: Lint;
  /**
   * Checks for the use of `.cloned().collect()` on slice to create a `Vec`.
   *
   * @default "warn"
   */
  iter_cloned_collect?: Lint;
  /**
   * Checks for the use of `.iter().count()`.
   *
   * @default "warn"
   */
  iter_count?: Lint;
  /**
   * Checks for usage of `.filter(Result::is_ok)` that may be replaced with a `.flatten()` call. This lint will require additional changes to the follow-up calls as it affects the type.
   *
   * @default "allow"
   */
  iter_filter_is_ok?: Lint;
  /**
   * Checks for usage of `.filter(Option::is_some)` that may be replaced with a `.flatten()` call. This lint will require additional changes to the follow-up calls as it affects the type.
   *
   * @default "allow"
   */
  iter_filter_is_some?: Lint;
  /**
   * Checks for iterating a map (`HashMap` or `BTreeMap`) and ignoring either the keys or values.
   *
   * @default "warn"
   */
  iter_kv_map?: Lint;
  /**
   * Checks for loops on `x.next()`.
   *
   * @default "deny"
   */
  iter_next_loop?: Lint;
  /**
   * Checks for usage of `iter().next()` on a Slice or an Array
   *
   * @default "warn"
   */
  iter_next_slice?: Lint;
  /**
   * Detects methods named `iter` or `iter_mut` that do not have a return type that implements `Iterator`.
   *
   * @default "allow"
   */
  iter_not_returning_iterator?: Lint;
  /**
   * Checks for usage of `.iter().nth()`/`.iter_mut().nth()` on standard library types that have equivalent `.get()`/`.get_mut()` methods.
   *
   * @default "warn"
   */
  iter_nth?: Lint;
  /**
   * Checks for the use of `iter.nth(0)`.
   *
   * @default "warn"
   */
  iter_nth_zero?: Lint;
  /**
   * Checks for calls to `iter`, `iter_mut` or `into_iter` on empty collections
   *
   * @default "allow"
   */
  iter_on_empty_collections?: Lint;
  /**
   * Checks for calls to `iter`, `iter_mut` or `into_iter` on collections containing a single item
   *
   * @default "allow"
   */
  iter_on_single_items?: Lint;
  /**
   * Looks for iterator combinator calls such as `.take(x)` or `.skip(x)` where `x` is greater than the amount of items that an iterator will produce.
   *
   * @default "warn"
   */
  iter_out_of_bounds?: Lint;
  /**
   * This is a restriction lint which prevents the use of hash types (i.e., `HashSet` and `HashMap`) in for loops.
   *
   * @default "allow"
   */
  iter_over_hash_type?: Lint;
  /**
   * Checks for usage of `_.cloned(). ()` where call to `.cloned()` can be postponed.
   *
   * @default "warn"
   */
  iter_overeager_cloned?: Lint;
  /**
   * Checks for usage of `.skip(x).next()` on iterators.
   *
   * @default "warn"
   */
  iter_skip_next?: Lint;
  /**
   * Checks for usage of `.skip(0)` on iterators.
   *
   * @default "deny"
   */
  iter_skip_zero?: Lint;
  /**
   * Checks for usage of `.drain(..)` on `Vec` and `VecDeque` for iteration.
   *
   * @default "allow"
   */
  iter_with_drain?: Lint;
  /**
   * Looks for `iter` and `iter_mut` methods without an associated `IntoIterator for (&|&mut) Type` implementation.
   *
   * @default "allow"
   */
  iter_without_into_iter?: Lint;
  /**
   * Checks for calling `.step_by(0)` on iterators which panics.
   *
   * @default "deny"
   */
  iterator_step_by_zero?: Lint;
  /**
   * Checks for calls to `Path::join` that start with a path separator (`\\` or `/`).
   *
   * @default "warn"
   */
  join_absolute_paths?: Lint;
  /**
   * Checks if you have variables whose name consists of just underscores and digits.
   *
   * @default "warn"
   */
  just_underscores_and_digits?: Lint;
  /**
   * Checks for large `const` arrays that should be defined as `static` instead.
   *
   * @default "warn"
   */
  large_const_arrays?: Lint;
  /**
   * Warns if the digits of an integral or floating-point constant are grouped into groups that are too large.
   *
   * @default "allow"
   */
  large_digit_groups?: Lint;
  /**
   * Checks for large size differences between variants on `enum`s.
   *
   * @default "warn"
   */
  large_enum_variant?: Lint;
  /**
   * It checks for the size of a `Future` created by `async fn` or `async {}`.
   *
   * @default "allow"
   */
  large_futures?: Lint;
  /**
   * Checks for the inclusion of large files via `include_bytes!()` or `include_str!()`.
   *
   * @default "allow"
   */
  large_include_file?: Lint;
  /**
   * Checks for local arrays that may be too large.
   *
   * @default "allow"
   */
  large_stack_arrays?: Lint;
  /**
   * Checks for functions that use a lot of stack space.
   *
   * @default "allow"
   */
  large_stack_frames?: Lint;
  /**
   * Checks for functions taking arguments by value, where the argument type is `Copy` and large enough to be worth considering passing by reference. Does not trigger if the function is being exported, because that might induce API breakage, if the parameter is declared as mutable, or if the argument is a `self`.
   *
   * @default "allow"
   */
  large_types_passed_by_value?: Lint;
  /**
   * Checks for usage of `::max_value()`, `std::::MAX`, `std::::EPSILON`, etc.
   *
   * @default "warn"
   */
  legacy_numeric_constants?: Lint;
  /**
   * Checks for items that implement `.len()` but not `.is_empty()`.
   *
   * @default "warn"
   */
  len_without_is_empty?: Lint;
  /**
   * Checks for getting the length of something via `.len()` just to compare to zero, and suggests using `.is_empty()` where applicable.
   *
   * @default "warn"
   */
  len_zero?: Lint;
  /**
   * Checks for `let`-bindings, which are subsequently returned.
   *
   * @default "warn"
   */
  let_and_return?: Lint;
  /**
   * Checks for `let _ = ` where the resulting type of expr implements `Future`
   *
   * @default "warn"
   */
  let_underscore_future?: Lint;
  /**
   * Checks for `let _ = sync_lock`. This supports `mutex` and `rwlock` in `parking_lot`. For `std` locks see the `rustc` lint `let_underscore_lock`
   *
   * @default "deny"
   */
  let_underscore_lock?: Lint;
  /**
   * Checks for `let _ = ` where expr is `#[must_use]`
   *
   * @default "allow"
   */
  let_underscore_must_use?: Lint;
  /**
   * Checks for `let _ = ` without a type annotation, and suggests to either provide one, or remove the `let` keyword altogether.
   *
   * @default "allow"
   */
  let_underscore_untyped?: Lint;
  /**
   * Checks for binding a unit value.
   *
   * @default "warn"
   */
  let_unit_value?: Lint;
  /**
   * Detects when a variable is declared with an explicit type of `_`.
   *
   * @default "warn"
   */
  let_with_type_underscore?: Lint;
  /**
   * Checks for usage of `lines.filter_map(Result::ok)` or `lines.flat_map(Result::ok)` when `lines` has type `std::io::Lines`.
   *
   * @default "warn"
   */
  lines_filter_map_ok?: Lint;
  /**
   * Checks for usage of any `LinkedList`, suggesting to use a `Vec` or a `VecDeque` (formerly called `RingBuf`).
   *
   * @default "allow"
   */
  linkedlist?: Lint;
  /**
   * Checks for lint groups with the same priority as lints in the `Cargo.toml` `[lints]` table.
   *
   * @default "deny"
   */
  lint_groups_priority?: Lint;
  /**
   * Checks if string literals have formatting arguments outside of macros using them (like `format!`).
   *
   * @default "allow"
   */
  literal_string_with_formatting_args?: Lint;
  /**
   * Checks for the usage of the `to_le_bytes` method and/or the function `from_le_bytes`.
   *
   * @default "allow"
   */
  little_endian_bytes?: Lint;
  /**
   * Checks for whole number float literals that cannot be represented as the underlying type without loss.
   *
   * @default "allow"
   */
  lossy_float_literal?: Lint;
  /**
   * Looks for macros that expand metavariables in an unsafe block.
   *
   * @default "warn"
   */
  macro_metavars_in_unsafe?: Lint;
  /**
   * Checks for `#[macro_use] use...`.
   *
   * @default "allow"
   */
  macro_use_imports?: Lint;
  /**
   * Checks for recursion using the entrypoint.
   *
   * @default "warn"
   */
  main_recursion?: Lint;
  /**
   * Detects patterns like `if a > b { a - b } else { b - a }` and suggests using `a.abs_diff(b)`.
   *
   * @default "warn"
   */
  manual_abs_diff?: Lint;
  /**
   * Detects `if`-then-`panic!` that can be replaced with `assert!`.
   *
   * @default "allow"
   */
  manual_assert?: Lint;
  /**
   * Checks for `assert!` and `debug_assert!` that consist of only an (in)equality check
   *
   * @default "allow"
   */
  manual_assert_eq?: Lint;
  /**
   * It checks for manual implementations of `async` functions.
   *
   * @default "warn"
   */
  manual_async_fn?: Lint;
  /**
   * Checks for usage of `T::BITS - x.leading_zeros()` when `x.bit_width()` is available.
   *
   * @default "allow"
   */
  manual_bit_width?: Lint;
  /**
   * Checks for usage of `size_of:: () * 8` when `T::BITS` is available.
   *
   * @default "warn"
   */
  manual_bits?: Lint;
  /**
   * Checks for the manual creation of C strings (a string with a `NUL` byte at the end), either through one of the `CStr` constructor functions, or more plainly by calling `.as_ptr()` on a (byte) string literal with a hardcoded `\0` byte at the end.
   *
   * @default "warn"
   */
  manual_c_str_literals?: Lint;
  /**
   * Detects manual zero checks before dividing integers, such as `if x!= 0 { y / x }`.
   *
   * @default "warn"
   */
  manual_checked_ops?: Lint;
  /**
   * Identifies good opportunities for a clamp function from std or core, and suggests using it.
   *
   * @default "warn"
   */
  manual_clamp?: Lint;
  /**
   * Checks for `.truncate(0)` calls on standard library types where it can be replaced with `.clear()`. Currently this includes `Vec`, `VecDeque`, `String`, and `OsString`.
   *
   * @default "warn"
   */
  manual_clear?: Lint;
  /**
   * Checks for usage of `iter().any()` on slices when it can be replaced with `contains()` and suggests doing so.
   *
   * @default "warn"
   */
  manual_contains?: Lint;
  /**
   * Checks for casts of small constant literals or `mem::align_of` results to raw pointers.
   *
   * @default "warn"
   */
  manual_dangling_ptr?: Lint;
  /**
   * Checks for an expression like `(x + (y - 1)) / y` which is a common manual reimplementation of `x.div_ceil(y)`.
   *
   * @default "warn"
   */
  manual_div_ceil?: Lint;
  /**
   * Checks for usage of `match` which could be implemented using `filter`
   *
   * @default "warn"
   */
  manual_filter?: Lint;
  /**
   * Checks for usage of `_.filter(_).map(_)` that can be written more simply as `filter_map(_)`.
   *
   * @default "warn"
   */
  manual_filter_map?: Lint;
  /**
   * Checks for manual implementations of Iterator::find
   *
   * @default "warn"
   */
  manual_find?: Lint;
  /**
   * Checks for usage of `_.find(_).map(_)` that can be written more simply as `find_map(_)`.
   *
   * @default "warn"
   */
  manual_find_map?: Lint;
  /**
   * Checks for unnecessary `if let` usage in a for loop where only the `Some` or `Ok` variant of the iterator element is used.
   *
   * @default "warn"
   */
  manual_flatten?: Lint;
  /**
   * Checks for cases where `BuildHasher::hash_one` can be used.
   *
   * @default "warn"
   */
  manual_hash_one?: Lint;
  /**
   * Checks for manual case-insensitive ASCII comparison.
   *
   * @default "warn"
   */
  manual_ignore_case_cmp?: Lint;
  /**
   * Checks for expressions like `N - x.leading_zeros()` (where `N` is one less than bit width of `x`) or `x.ilog(2)`, which are manual reimplementations of `x.ilog2()`
   *
   * @default "allow"
   */
  manual_ilog2?: Lint;
  /**
   * Checks for uses of `map` which return the original item.
   *
   * @default "warn"
   */
  manual_inspect?: Lint;
  /**
   * Lints subtraction between `Instant::now()` and another `Instant`.
   *
   * @default "allow"
   */
  manual_instant_elapsed?: Lint;
  /**
   * Suggests to use dedicated built-in methods, `is_ascii_(lowercase|uppercase|digit|hexdigit)` for checking on corresponding ascii range
   *
   * @default "warn"
   */
  manual_is_ascii_check?: Lint;
  /**
   * Checks for manual `is_finite` reimplementations (i.e., `x!=::INFINITY && x!=::NEG_INFINITY`).
   *
   * @default "warn"
   */
  manual_is_finite?: Lint;
  /**
   * Checks for manual `is_infinite` reimplementations (i.e., `x ==::INFINITY || x ==::NEG_INFINITY`).
   *
   * @default "warn"
   */
  manual_is_infinite?: Lint;
  /**
   * Checks for manual implementation of `.is_multiple_of()` on unsigned integer types.
   *
   * @default "warn"
   */
  manual_is_multiple_of?: Lint;
  /**
   * Checks for expressions like `x.count_ones() == 1` or `x & (x - 1) == 0`, with x and unsigned integer, which may be manual reimplementations of `x.is_power_of_two()`.
   *
   * @default "allow"
   */
  manual_is_power_of_two?: Lint;
  /**
   * Checks for usage of `option.map(f).unwrap_or_default()` and `result.map(f).unwrap_or_default()` where `f` is a function or closure that returns the `bool` type.
   *
   * @default "allow"
   */
  manual_is_variant_and?: Lint;
  /**
   * Checks for manual implementations of isolating the lowest set bit.
   *
   * @default "warn"
   */
  manual_isolate_lowest_one?: Lint;
  /**
   * Warn of cases where `let...else` could be used
   *
   * @default "allow"
   */
  manual_let_else?: Lint;
  /**
   * Checks for references on `std::path::MAIN_SEPARATOR.to_string()` used to build a `&str`.
   *
   * @default "warn"
   */
  manual_main_separator_str?: Lint;
  /**
   * Checks for usage of `match` which could be implemented using `map`
   *
   * @default "warn"
   */
  manual_map?: Lint;
  /**
   * Checks for for-loops that manually copy items between slices that could be optimized by having a memcpy.
   *
   * @default "warn"
   */
  manual_memcpy?: Lint;
  /**
   * Checks for manual implementation of `midpoint`.
   *
   * @default "allow"
   */
  manual_midpoint?: Lint;
  /**
   * Checks for `.rev().next()` on a `DoubleEndedIterator`
   *
   * @default "warn"
   */
  manual_next_back?: Lint;
  /**
   * Checks for manual implementations of the non-exhaustive pattern.
   *
   * @default "warn"
   */
  manual_non_exhaustive?: Lint;
  /**
   * Checks for manual implementations of `std::task::Wake` that are empty.
   *
   * @default "warn"
   */
  manual_noop_waker?: Lint;
  /**
   * Checks for manual implementation of `.ok()` or `.err()` on `Result` values.
   *
   * @default "warn"
   */
  manual_ok_err?: Lint;
  /**
   * Finds patterns that reimplement `Option::ok_or`.
   *
   * @default "warn"
   */
  manual_ok_or?: Lint;
  /**
   * This detects various manual reimplementations of `Option::as_slice`.
   *
   * @default "warn"
   */
  manual_option_as_slice?: Lint;
  /**
   * Checks for usage of `a.and_then(|a| b.map(|b| (a, b)))` which can be more concisely expressed as `a.zip(b)`.
   *
   * @default "warn"
   */
  manual_option_zip?: Lint;
  /**
   * Checks for manual `char` comparison in string patterns
   *
   * @default "warn"
   */
  manual_pattern_char_comparison?: Lint;
  /**
   * Checks for code to be replaced by `pop_if` methods.
   *
   * @default "warn"
   */
  manual_pop_if?: Lint;
  /**
   * Checks for expressions like `x >= 3 && x
   *
   * @default "warn"
   */
  manual_range_contains?: Lint;
  /**
   * Looks for combined OR patterns that are all contained in a specific range, e.g. `6 | 4 | 5 | 9 | 7 | 8` can be rewritten as `4..=9`.
   *
   * @default "warn"
   */
  manual_range_patterns?: Lint;
  /**
   * Checks for an expression like `((x % 4) + 4) % 4` which is a common manual reimplementation of `x.rem_euclid(4)`.
   *
   * @default "warn"
   */
  manual_rem_euclid?: Lint;
  /**
   * Checks for `repeat().take()` that can be replaced with `repeat_n()`.
   *
   * @default "warn"
   */
  manual_repeat_n?: Lint;
  /**
   * Checks for code to be replaced by `.retain()`.
   *
   * @default "warn"
   */
  manual_retain?: Lint;
  /**
   * It detects manual bit rotations that could be rewritten using standard functions `rotate_left` or `rotate_right`.
   *
   * @default "warn"
   */
  manual_rotate?: Lint;
  /**
   * Checks for `.checked_add/sub(x).unwrap_or(MAX/MIN)`.
   *
   * @default "warn"
   */
  manual_saturating_arithmetic?: Lint;
  /**
   * Checks for manually filling a slice with a value.
   *
   * @default "warn"
   */
  manual_slice_fill?: Lint;
  /**
   * When `a` is `&[T]`, detect `a.len() * size_of:: ()` and suggest `size_of_val(a)` instead.
   *
   * @default "warn"
   */
  manual_slice_size_calculation?: Lint;
  /**
   * Checks for usage of `str::splitn(2, _)`
   *
   * @default "warn"
   */
  manual_split_once?: Lint;
  /**
   * Checks for manual implementations of `str::repeat`
   *
   * @default "warn"
   */
  manual_str_repeat?: Lint;
  /**
   * Checks for usage of `""` to create a `String`, such as `"".to_string()`, `"".to_owned()`, `String::from("")` and others.
   *
   * @default "allow"
   */
  manual_string_new?: Lint;
  /**
   * Suggests using `strip_{prefix,suffix}` over `str::{starts,ends}_with` and slicing using the pattern's length.
   *
   * @default "warn"
   */
  manual_strip?: Lint;
  /**
   * Checks for manual swapping.
   *
   * @default "warn"
   */
  manual_swap?: Lint;
  /**
   * Detects manual re-implementations of `std::mem::take`.
   *
   * @default "warn"
   */
  manual_take?: Lint;
  /**
   * Checks for usage of `Iterator::fold` with a type that implements `Try`.
   *
   * @default "warn"
   */
  manual_try_fold?: Lint;
  /**
   * Finds patterns that reimplement `Option::unwrap_or` or `Result::unwrap_or`.
   *
   * @default "warn"
   */
  manual_unwrap_or?: Lint;
  /**
   * Checks if a `match` or `if let` expression can be simplified using `.unwrap_or_default()`.
   *
   * @default "warn"
   */
  manual_unwrap_or_default?: Lint;
  /**
   * Looks for loops that check for emptiness of a `Vec` in the condition and pop an element in the body as a separate operation.
   *
   * @default "warn"
   */
  manual_while_let_some?: Lint;
  /**
   * Checks for too many variables whose name consists of a single character.
   *
   * @default "allow"
   */
  many_single_char_names?: Lint;
  /**
   * Checks for usage of `.map(…)`, followed by `.all(identity)` or `.any(identity)`.
   *
   * @default "warn"
   */
  map_all_any_identity?: Lint;
  /**
   * Checks for usage of `map(|x| x.clone())` or dereferencing closures for `Copy` types, on `Iterator` or `Option`, and suggests `cloned()` or `copied()` instead
   *
   * @default "warn"
   */
  map_clone?: Lint;
  /**
   * Checks for usage of `_.map(_).collect:: ()`.
   *
   * @default "warn"
   */
  map_collect_result_unit?: Lint;
  /**
   * Checks for usage of `contains_key` + `insert` on `HashMap` or `BTreeMap`.
   *
   * @default "warn"
   */
  map_entry?: Lint;
  /**
   * Checks for instances of `map_err(|_| Some::Enum)`
   *
   * @default "allow"
   */
  map_err_ignore?: Lint;
  /**
   * Checks for usage of `_.map(_).flatten(_)` on `Iterator` and `Option`
   *
   * @default "warn"
   */
  map_flatten?: Lint;
  /**
   * Checks for instances of `map(f)` where `f` is the identity function.
   *
   * @default "warn"
   */
  map_identity?: Lint;
  /**
   * Checks the usage of `.map_or(...)` with an identity function for `Option` and `Result` types.
   *
   * @default "warn"
   */
  map_or_identity?: Lint;
  /**
   * Checks for usage of `option.map(_).unwrap_or(_)` or `option.map(_).unwrap_or_else(_)` or `result.map(_).unwrap_or_else(_)`.
   *
   * @default "allow"
   */
  map_unwrap_or?: Lint;
  /**
   * Checks for `Iterator::map` over ranges without using the parameter which could be more clearly expressed using `std::iter::repeat(...).take(...)` or `std::iter::repeat_n`.
   *
   * @default "allow"
   */
  map_with_unused_argument_over_ranges?: Lint;
  /**
   * Checks for match which is used to add a reference to an `Option` value.
   *
   * @default "warn"
   */
  match_as_ref?: Lint;
  /**
   * Checks for matches where match expression is a `bool`. It suggests to replace the expression with an `if...else` block.
   *
   * @default "allow"
   */
  match_bool?: Lint;
  /**
   * Checks for `match` or `if let` expressions producing a `bool` that could be written using `matches!`
   *
   * @default "warn"
   */
  match_like_matches_macro?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  match_on_vec_items?: Lint;
  /**
   * Checks for overlapping match arms.
   *
   * @default "warn"
   */
  match_overlapping_arm?: Lint;
  /**
   * Checks for matches where all arms match a reference, suggesting to remove the reference and deref the matched expression instead. It also checks for `if let &foo = bar` blocks.
   *
   * @default "warn"
   */
  match_ref_pats?: Lint;
  /**
   * Checks for unnecessary `ok()` in `while let`.
   *
   * @default "warn"
   */
  match_result_ok?: Lint;
  /**
   * Checks for `match` with identical arm bodies.
   *
   * @default "allow"
   */
  match_same_arms?: Lint;
  /**
   * Checks for useless match that binds to only one value.
   *
   * @default "warn"
   */
  match_single_binding?: Lint;
  /**
   * Checks for `match` expressions modifying the case of a string with non-compliant arms
   *
   * @default "deny"
   */
  match_str_case_mismatch?: Lint;
  /**
   * Checks for arm which matches all errors with `Err(_)` and take drastic actions like `panic!`.
   *
   * @default "allow"
   */
  match_wild_err_arm?: Lint;
  /**
   * Checks for wildcard enum matches for a single variant.
   *
   * @default "allow"
   */
  match_wildcard_for_single_variants?: Lint;
  /**
   * Checks for iteration that may be infinite.
   *
   * @default "allow"
   */
  maybe_infinite_iter?: Lint;
  /**
   * Checks for usage of `std::mem::forget(t)` where `t` is `Drop` or has a field that implements `Drop`.
   *
   * @default "allow"
   */
  mem_forget?: Lint;
  /**
   * Checks for `mem::replace()` on an `Option` with `None`.
   *
   * @default "warn"
   */
  mem_replace_option_with_none?: Lint;
  /**
   * Checks for `mem::replace()` on an `Option` with `Some(…)`.
   *
   * @default "warn"
   */
  mem_replace_option_with_some?: Lint;
  /**
   * Checks for `std::mem::replace` on a value of type `T` with `T::default()`.
   *
   * @default "warn"
   */
  mem_replace_with_default?: Lint;
  /**
   * Checks for `mem::replace(&mut _, mem::uninitialized())` and `mem::replace(&mut _, mem::zeroed())`.
   *
   * @default "deny"
   */
  mem_replace_with_uninit?: Lint;
  /**
   * Checks for identifiers which consist of a single character (or fewer than the configured threshold).
   *
   * @default "allow"
   */
  min_ident_chars?: Lint;
  /**
   * Checks for expressions where `std::cmp::min` and `max` are used to clamp values, but switched so that the result is constant.
   *
   * @default "deny"
   */
  min_max?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  misaligned_transmute?: Lint;
  /**
   * Checks for usage of `T::BITS - x.leading_zeros()` where T and x are of different types.
   *
   * @default "warn"
   */
  mismatched_bit_width_type?: Lint;
  /**
   * Checks for type parameters which are positioned inconsistently between a type definition and impl block. Specifically, a parameter in an impl block which has the same name as a parameter in the type def, but is in a different place.
   *
   * @default "allow"
   */
  mismatching_type_param_order?: Lint;
  /**
   * Checks for getter methods that return a field that doesn't correspond to the name of the method, when there is a field's whose name matches that of the method.
   *
   * @default "warn"
   */
  misnamed_getters?: Lint;
  /**
   * Checks for `a op= a op b` or `a op= b op a` patterns.
   *
   * @default "warn"
   */
  misrefactored_assign_op?: Lint;
  /**
   * Checks assertions without a custom panic message.
   *
   * @default "allow"
   */
  missing_assert_message?: Lint;
  /**
   * Checks for repeated slice indexing without asserting beforehand that the length is greater than the largest index used to index into the slice.
   *
   * @default "allow"
   */
  missing_asserts_for_indexing?: Lint;
  /**
   * Suggests the use of `const` in functions and methods where possible.
   *
   * @default "allow"
   */
  missing_const_for_fn?: Lint;
  /**
   * Suggests to use `const` in `thread_local!` macro if possible.
   *
   * @default "warn"
   */
  missing_const_for_thread_local?: Lint;
  /**
   * Warns if there is missing documentation for any private documentable item.
   *
   * @default "allow"
   */
  missing_docs_in_private_items?: Lint;
  /**
   * Checks for imports that do not rename the item as specified in the `enforced-import-renames` config option.
   *
   * @default "warn"
   */
  missing_enforced_import_renames?: Lint;
  /**
   * Checks the doc comments of publicly visible functions that return a `Result` type and warns if there is no `# Errors` section.
   *
   * @default "allow"
   */
  missing_errors_doc?: Lint;
  /**
   * Checks for manual `core::fmt::Debug` implementations that do not use all fields.
   *
   * @default "allow"
   */
  missing_fields_in_debug?: Lint;
  /**
   * It lints if an exported function, method, trait method with default impl, or trait method impl is not `#[inline]`.
   *
   * @default "allow"
   */
  missing_inline_in_public_items?: Lint;
  /**
   * Checks the doc comments of publicly visible functions that may panic and warns if there is no `# Panics` section.
   *
   * @default "allow"
   */
  missing_panics_doc?: Lint;
  /**
   * Checks for the doc comments of publicly visible unsafe functions and warns if there is no `# Safety` section.
   *
   * @default "warn"
   */
  missing_safety_doc?: Lint;
  /**
   * Checks for empty spin loops
   *
   * @default "warn"
   */
  missing_spin_loop?: Lint;
  /**
   * Checks if a provided method is used implicitly by a trait implementation.
   *
   * @default "allow"
   */
  missing_trait_methods?: Lint;
  /**
   * Checks if transmute calls have all generics specified.
   *
   * @default "warn"
   */
  missing_transmute_annotations?: Lint;
  /**
   * Warns for mistyped suffix in literals
   *
   * @default "deny"
   */
  mistyped_literal_suffixes?: Lint;
  /**
   * Checks for items that have the same kind of attributes with mixed styles (inner/outer).
   *
   * @default "warn"
   */
  mixed_attributes_style?: Lint;
  /**
   * Warns on hexadecimal literals with mixed-case letter digits.
   *
   * @default "warn"
   */
  mixed_case_hex_literals?: Lint;
  /**
   * Checks for a read and a write to the same variable where whether the read occurs before or after the write depends on the evaluation order of sub-expressions.
   *
   * @default "allow"
   */
  mixed_read_write_in_expression?: Lint;
  /**
   * Checks that module layout uses only self named module files; bans `mod.rs` files.
   *
   * @default "allow"
   */
  mod_module_files?: Lint;
  /**
   * Checks for modules that have the same name as their parent module
   *
   * @default "warn"
   */
  module_inception?: Lint;
  /**
   * Detects public item names that are prefixed or suffixed by the containing public module's name.
   *
   * @default "allow"
   */
  module_name_repetitions?: Lint;
  /**
   * Checks for modulo arithmetic.
   *
   * @default "allow"
   */
  modulo_arithmetic?: Lint;
  /**
   * Checks for getting the remainder of integer division by one or minus one.
   *
   * @default "deny"
   */
  modulo_one?: Lint;
  /**
   * Checks for nested assignments.
   *
   * @default "warn"
   */
  multi_assignments?: Lint;
  /**
   * Check if a generic is defined both in the bound predicate and in the `where` clause.
   *
   * @default "warn"
   */
  multiple_bound_locations?: Lint;
  /**
   * Checks to see if multiple versions of a crate are being used.
   *
   * @default "allow"
   */
  multiple_crate_versions?: Lint;
  /**
   * Checks for multiple inherent implementations of a struct
   *
   * @default "allow"
   */
  multiple_inherent_impl?: Lint;
  /**
   * Checks for `unsafe` blocks that contain more than one unsafe operation.
   *
   * @default "allow"
   */
  multiple_unsafe_ops_per_block?: Lint;
  /**
   * Checks for public functions that have no `#[must_use]` attribute, but return something not already marked must-use, have no mutable arg and mutate no statics.
   *
   * @default "allow"
   */
  must_use_candidate?: Lint;
  /**
   * Checks for a `#[must_use]` attribute on unit-returning functions and methods.
   *
   * @default "warn"
   */
  must_use_unit?: Lint;
  /**
   * This lint checks for functions that take immutable references and return mutable ones. This will not trigger if no unsafe code exists as there are multiple safe functions which will do this transformation
   *
   * @default "deny"
   */
  mut_from_ref?: Lint;
  /**
   * Checks for instances of `mut mut` references.
   *
   * @default "allow"
   */
  mut_mut?: Lint;
  /**
   * Checks for `&mut Mutex::lock` calls
   *
   * @default "warn"
   */
  mut_mutex_lock?: Lint;
  /**
   * Checks for loops with a range bound that is a mutable variable.
   *
   * @default "warn"
   */
  mut_range_bound?: Lint;
  /**
   * Checks for sets/maps with mutable key types.
   *
   * @default "warn"
   */
  mutable_key_type?: Lint;
  /**
   * Checks for usage of `Mutex ` where an atomic will do.
   *
   * @default "allow"
   */
  mutex_atomic?: Lint;
  /**
   * Checks for usage of `Mutex ` where `X` is an integral type.
   *
   * @default "allow"
   */
  mutex_integer?: Lint;
  /**
   * Checks for naive byte counts
   *
   * @default "allow"
   */
  naive_bytecount?: Lint;
  /**
   * The lint checks for `self` in fn parameters that specify the `Self`-type explicitly
   *
   * @default "warn"
   */
  needless_arbitrary_self_type?: Lint;
  /**
   * It detects useless calls to `str::as_bytes()` before calling `len()` or `is_empty()`.
   *
   * @default "warn"
   */
  needless_as_bytes?: Lint;
  /**
   * Checks for usage of bitwise and/or operators between booleans, where performance may be improved by using a lazy and.
   *
   * @default "allow"
   */
  needless_bitwise_bool?: Lint;
  /**
   * Checks for expressions of the form `if c { true } else { false }` (or vice versa) and suggests using the condition directly.
   *
   * @default "warn"
   */
  needless_bool?: Lint;
  /**
   * Checks for expressions of the form `if c { x = true } else { x = false }` (or vice versa) and suggest assigning the variable directly from the condition.
   *
   * @default "warn"
   */
  needless_bool_assign?: Lint;
  /**
   * Checks for address of operations (`&`) that are going to be dereferenced immediately by the compiler.
   *
   * @default "warn"
   */
  needless_borrow?: Lint;
  /**
   * Checks for bindings that needlessly destructure a reference and borrow the inner value with `&ref`.
   *
   * @default "warn"
   */
  needless_borrowed_reference?: Lint;
  /**
   * Checks for borrow operations (`&`) that are used as a generic argument to a function when the borrowed value could be used.
   *
   * @default "warn"
   */
  needless_borrows_for_generic_args?: Lint;
  /**
   * Checks if an iterator is used to check if a string is ascii.
   *
   * @default "warn"
   */
  needless_character_iteration?: Lint;
  /**
   * Checks for functions collecting an iterator when collect is not needed.
   *
   * @default "allow"
   */
  needless_collect?: Lint;
  /**
   * The lint checks for `if`-statements appearing in loops that contain a `continue` statement in either their main blocks or their `else`-blocks, when omitting the `else`-block possibly with some rearrangement of code can make the code easier to understand. The lint also checks if the last statement in the loop is a `continue`
   *
   * @default "allow"
   */
  needless_continue?: Lint;
  /**
   * Checks for `fn main() {.. }` in doctests
   *
   * @default "warn"
   */
  needless_doctest_main?: Lint;
  /**
   * Checks for empty `else` branches.
   *
   * @default "warn"
   */
  needless_else?: Lint;
  /**
   * Checks for usage of `for_each` that would be more simply written as a `for` loop.
   *
   * @default "allow"
   */
  needless_for_each?: Lint;
  /**
   * Checks for empty `if` branches with no else branch.
   *
   * @default "warn"
   */
  needless_ifs?: Lint;
  /**
   * Checks for late initializations that can be replaced by a `let` statement with an initializer.
   *
   * @default "warn"
   */
  needless_late_init?: Lint;
  /**
   * Checks for lifetime annotations which can be removed by relying on lifetime elision.
   *
   * @default "warn"
   */
  needless_lifetimes?: Lint;
  /**
   * Checks for unnecessary `match` or match-like `if let` returns for `Option` and `Result` when function signatures are the same.
   *
   * @default "warn"
   */
  needless_match?: Lint;
  /**
   * Lints `?Sized` bounds applied to type parameters that cannot be unsized
   *
   * @default "warn"
   */
  needless_maybe_sized?: Lint;
  /**
   * Checks for no-op uses of `Option::{as_deref, as_deref_mut}`, for example, `Option::as_deref()` returns the same type.
   *
   * @default "warn"
   */
  needless_option_as_deref?: Lint;
  /**
   * Checks for calling `take` function after `as_ref`.
   *
   * @default "warn"
   */
  needless_option_take?: Lint;
  /**
   * The lint checks for parenthesis on literals in range statements that are superfluous.
   *
   * @default "warn"
   */
  needless_parens_on_range_literals?: Lint;
  /**
   * Check if a `&mut` function argument is actually used mutably.
   *
   * @default "allow"
   */
  needless_pass_by_ref_mut?: Lint;
  /**
   * Checks for functions taking arguments by value, but not consuming them in its body.
   *
   * @default "allow"
   */
  needless_pass_by_value?: Lint;
  /**
   * Checks for usage of `pub(self)` and `pub(in self)`.
   *
   * @default "warn"
   */
  needless_pub_self?: Lint;
  /**
   * Suggests replacing `Ok(x?)` or `Some(x?)` with `x` in return positions where the `?` operator is not needed to convert the type of `x`.
   *
   * @default "warn"
   */
  needless_question_mark?: Lint;
  /**
   * Checks for looping over the range of `0..len` of some collection just to get the values by index.
   *
   * @default "warn"
   */
  needless_range_loop?: Lint;
  /**
   * Checks for raw string literals with an unnecessary amount of hashes around them.
   *
   * @default "allow"
   */
  needless_raw_string_hashes?: Lint;
  /**
   * Checks for raw string literals where a string literal can be used instead.
   *
   * @default "allow"
   */
  needless_raw_strings?: Lint;
  /**
   * Checks for return statements at the end of a block.
   *
   * @default "warn"
   */
  needless_return?: Lint;
  /**
   * Checks for return statements on `Err` paired with the `?` operator.
   *
   * @default "warn"
   */
  needless_return_with_question_mark?: Lint;
  /**
   * Checks for usage of `str::splitn` (or `str::rsplitn`) where using `str::split` would be the same.
   *
   * @default "warn"
   */
  needless_splitn?: Lint;
  /**
   * Checks for bindings (constants, statics, or let bindings) that are defined with one numeric type but are consistently cast to a different type in all usages.
   *
   * @default "allow"
   */
  needless_type_cast?: Lint;
  /**
   * Checks for needlessly including a base struct on update when all fields are changed anyway.
   *
   * @default "warn"
   */
  needless_update?: Lint;
  /**
   * Checks for the usage of negated comparison operators on types which only implement `PartialOrd` (e.g., `f64`).
   *
   * @default "warn"
   */
  neg_cmp_op_on_partial_ord?: Lint;
  /**
   * Checks for multiplication by -1 as a form of negation.
   *
   * @default "warn"
   */
  neg_multiply?: Lint;
  /**
   * Checks for negative feature names with prefix `no-` or `not-`
   *
   * @default "allow"
   */
  negative_feature_names?: Lint;
  /**
   * Checks for loops that will always `break`, `return` or `continue` an outer loop.
   *
   * @default "deny"
   */
  never_loop?: Lint;
  /**
   * Checks for `new` not returning a type that contains `Self`.
   *
   * @default "warn"
   */
  new_ret_no_self?: Lint;
  /**
   * Checks for public types with a `pub fn new() -> Self` method and no implementation of `Default`.
   *
   * @default "warn"
   */
  new_without_default?: Lint;
  /**
   * Checks for statements which have no effect.
   *
   * @default "warn"
   */
  no_effect?: Lint;
  /**
   * Checks for `replace` statements which have no effect.
   *
   * @default "warn"
   */
  no_effect_replace?: Lint;
  /**
   * Checks for binding to underscore prefixed variable without side-effects.
   *
   * @default "allow"
   */
  no_effect_underscore_binding?: Lint;
  /**
   * Checks for Rust ABI functions with the `#[no_mangle]` attribute.
   *
   * @default "allow"
   */
  no_mangle_with_rust_abi?: Lint;
  /**
   * Checks for non-ASCII characters in string and char literals.
   *
   * @default "allow"
   */
  non_ascii_literal?: Lint;
  /**
   * Checks for non-canonical implementations of `Clone` when `Copy` is already implemented.
   *
   * @default "warn"
   */
  non_canonical_clone_impl?: Lint;
  /**
   * Checks for non-canonical implementations of `PartialOrd` when `Ord` is already implemented.
   *
   * @default "warn"
   */
  non_canonical_partial_ord_impl?: Lint;
  /**
   * Checks for `any` and `all` combinators in `cfg` with only one condition.
   *
   * @default "warn"
   */
  non_minimal_cfg?: Lint;
  /**
   * Checks for non-octal values used to set Unix file permissions.
   *
   * @default "deny"
   */
  non_octal_unix_permissions?: Lint;
  /**
   * This lint warns about a `Send` implementation for a type that contains fields that are not safe to be sent across threads. It tries to detect fields that can cause a soundness issue when sent to another thread (e.g., `Rc`) while allowing `!Send` fields that are expected to exist in a `Send` type, such as raw pointers.
   *
   * @default "allow"
   */
  non_send_fields_in_send_ty?: Lint;
  /**
   * Lints when `once_cell::sync::Lazy` or `lazy_static!` are used to define a static variable, and suggests replacing such cases with `std::sync::LazyLock` instead.
   *
   * @default "allow"
   */
  non_std_lazy_statics?: Lint;
  /**
   * Checks for conversions from `NonZero` types to regular integer types, and suggests using `NonZero` types for the target as well.
   *
   * @default "allow"
   */
  non_zero_suggestions?: Lint;
  /**
   * Checks for boolean expressions that can be written more concisely.
   *
   * @default "allow"
   */
  nonminimal_bool?: Lint;
  /**
   * Checks for uses of `NonNull::new_unchecked(Box::into_raw(x))`.
   *
   * @default "warn"
   */
  nonnull_unchecked_on_box_ptr?: Lint;
  /**
   * Checks for duplicate open options as well as combinations that make no sense.
   *
   * @default "deny"
   */
  nonsensical_open_options?: Lint;
  /**
   * Checks that common macros are used with consistent bracing.
   *
   * @default "allow"
   */
  nonstandard_macro_braces?: Lint;
  /**
   * Checks for public functions that dereference raw pointer arguments but are not marked `unsafe`.
   *
   * @default "deny"
   */
  not_unsafe_ptr_arg_deref?: Lint;
  /**
   * The `clippy::nursery` group contains lints which are buggy or need more work. It is not recommended to enable the whole group, but rather cherry-pick lints that are useful for your code base and your use case.
   *
   * @default "allow"
   */
  nursery?: Lint;
  /**
   * Checks for unnecessary method chains that can be simplified into `if.. else..`.
   *
   * @default "warn"
   */
  obfuscated_if_else?: Lint;
  /**
   * Checks for `\0` escapes in string and byte literals that look like octal character escapes in C.
   *
   * @default "warn"
   */
  octal_escapes?: Lint;
  /**
   * Checks for usage of `ok().expect(..)`.
   *
   * @default "warn"
   */
  ok_expect?: Lint;
  /**
   * Checks for arguments that are only used in recursion with no side-effects.
   *
   * @default "warn"
   */
  only_used_in_recursion?: Lint;
  /**
   * Checks for arguments to `==` which have their address taken to satisfy a bound and suggests to dereference the other argument instead
   *
   * @default "warn"
   */
  op_ref?: Lint;
  /**
   * Checks for usage of `.as_ref().cloned()` and `.as_mut().cloned()` on `Option`s
   *
   * @default "allow"
   */
  option_as_ref_cloned?: Lint;
  /**
   * Checks for usage of `_.as_ref().map(Deref::deref)` or its aliases (such as String::as_str).
   *
   * @default "warn"
   */
  option_as_ref_deref?: Lint;
  /**
   * Checks for usage of `option_env!(...).unwrap()` and suggests usage of the `env!` macro.
   *
   * @default "deny"
   */
  option_env_unwrap?: Lint;
  /**
   * Checks for iterators of `Option`s using `.filter(Option::is_some).map(Option::unwrap)` that may be replaced with a `.flatten()` call.
   *
   * @default "warn"
   */
  option_filter_map?: Lint;
  /**
   * Lints usage of `if let Some(v) =... { y } else { x }` and `match.. { Some(v) => y, None/_ => x }` which are more idiomatically done with `Option::map_or` (if the else bit is a pure expression) or `Option::map_or_else` (if the else bit is an impure expression).
   *
   * @default "allow"
   */
  option_if_let_else?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  option_map_or_err_ok?: Lint;
  /**
   * Checks for usage of `_.map_or(None, _)`.
   *
   * @default "warn"
   */
  option_map_or_none?: Lint;
  /**
   * Checks for usage of `option.map(f)` where f is a function or closure that returns the unit type `()`.
   *
   * @default "warn"
   */
  option_map_unit_fn?: Lint;
  /**
   * Checks for usage of `Option >` in function signatures and type definitions
   *
   * @default "allow"
   */
  option_option?: Lint;
  /**
   * Checks for calls to `.or(foo(..))`, `.unwrap_or(foo(..))`, `.or_insert(foo(..))` etc., and suggests to use `.or_else(|| foo(..))`, `.unwrap_or_else(|| foo(..))`, `.unwrap_or_default()` or `.or_default()` etc. instead.
   *
   * @default "allow"
   */
  or_fun_call?: Lint;
  /**
   * Checks for `.or(…).unwrap()` calls to Options and Results.
   *
   * @default "warn"
   */
  or_then_unwrap?: Lint;
  /**
   * Checks for out of bounds array indexing with a constant index.
   *
   * @default "deny"
   */
  out_of_bounds_indexing?: Lint;
  /**
   * Checks for boolean expressions that contain terminals that can be eliminated.
   *
   * @default "allow"
   */
  overly_complex_bool_expr?: Lint;
  /**
   * Detects needlessly owned `Cow` types.
   *
   * @default "warn"
   */
  owned_cow?: Lint;
  /**
   * Checks for usage of `panic!`.
   *
   * @default "allow"
   */
  panic?: Lint;
  /**
   * Checks for usage of `panic!` or assertions in a function whose return type is `Result`.
   *
   * @default "allow"
   */
  panic_in_result_fn?: Lint;
  /**
   * Detects C-style underflow/overflow checks.
   *
   * @default "deny"
   */
  panicking_overflow_checks?: Lint;
  /**
   * Checks for calls of `unwrap[_err]()` that will always fail.
   *
   * @default "deny"
   */
  panicking_unwrap?: Lint;
  /**
   * Checks whether some but not all fields of a `struct` are public.
   *
   * @default "allow"
   */
  partial_pub_fields?: Lint;
  /**
   * Checks for manual re-implementations of `PartialEq::ne`.
   *
   * @default "warn"
   */
  partialeq_ne_impl?: Lint;
  /**
   * Checks for binary comparisons to a literal `Option::None`.
   *
   * @default "warn"
   */
  partialeq_to_none?: Lint;
  /**
   * Checks for push calls on `PathBuf` that can cause overwrites.
   *
   * @default "allow"
   */
  path_buf_push_overwrite?: Lint;
  /**
   * Looks for calls to `Path::ends_with` calls where the argument looks like a file extension.
   *
   * @default "warn"
   */
  path_ends_with_ext?: Lint;
  /**
   * Checks for calls to `push` immediately after creating a new `PathBuf`.
   *
   * @default "allow"
   */
  pathbuf_init_then_push?: Lint;
  /**
   * Checks for patterns that aren't exact representations of the types they are applied to.
   *
   * @default "allow"
   */
  pattern_type_mismatch?: Lint;
  /**
   * The `clippy::pedantic` group makes Clippy even more pedantic. You can enable the whole group with `#![warn(clippy::pedantic)]` in the `lib.rs`/`main.rs` of your crate. This lint group is for Clippy power users that want an in depth check of their code.
   *
   * @default "allow"
   */
  pedantic?: Lint;
  /**
   * The `clippy::perf` group gives you suggestions on how you can increase the performance of your code. Those lints are mostly about code that the compiler can't trivially optimize, but has to be written in a slightly different way to make the optimizer job easier.
   *
   * @default "warn"
   */
  perf?: Lint;
  /**
   * Checks for calls to `std::fs::Permissions.set_readonly` with argument `false`.
   *
   * @default "warn"
   */
  permissions_set_readonly_false?: Lint;
  /**
   * Detects pointer format as well as `Debug` formatting of raw pointers or function pointers or any types that have a derived `Debug` impl that recursively contains them.
   *
   * @default "allow"
   */
  pointer_format?: Lint;
  /**
   * Checks if any pointer is being passed to an asm! block with `nomem` option.
   *
   * @default "warn"
   */
  pointers_in_nomem_asm_block?: Lint;
  /**
   * Checks for possible missing comma in an array. It lints if an array element is a binary operator expression and it lies on two lines.
   *
   * @default "deny"
   */
  possible_missing_comma?: Lint;
  /**
   * Checks for an `if` expression followed by either a block or another `if` that looks like it should have an `else` between them.
   *
   * @default "warn"
   */
  possible_missing_else?: Lint;
  /**
   * Checks for operations where precedence may be unclear and suggests to add parentheses. It catches a mixed usage of arithmetic and bit shifting/combining operators, as well as method calls applied to closures.
   *
   * @default "warn"
   */
  precedence?: Lint;
  /**
   * Checks for bit shifting operations combined with bit masking/combining operators and suggest using parentheses.
   *
   * @default "allow"
   */
  precedence_bits?: Lint;
  /**
   * Checks for usage of `println`, `print`, `eprintln` or `eprint` in an implementation of a formatting trait.
   *
   * @default "warn"
   */
  print_in_format_impl?: Lint;
  /**
   * This lint warns about the use of literals as `print!`/`println!` args.
   *
   * @default "warn"
   */
  print_literal?: Lint;
  /**
   * Checks for printing on stderr. The purpose of this lint is to catch debugging remnants.
   *
   * @default "allow"
   */
  print_stderr?: Lint;
  /**
   * Checks for printing on stdout. The purpose of this lint is to catch debugging remnants.
   *
   * @default "allow"
   */
  print_stdout?: Lint;
  /**
   * This lint warns when you use `print!()` with a format string that ends in a newline.
   *
   * @default "warn"
   */
  print_with_newline?: Lint;
  /**
   * This lint warns when you use `println!("")` to print a newline.
   *
   * @default "warn"
   */
  println_empty_string?: Lint;
  /**
   * This lint checks for function arguments of type `&String`, `&Vec`, `&PathBuf`, and `Cow `. It will also suggest you replace `.clone()` calls with the appropriate `.to_owned()`/`to_string()` calls.
   *
   * @default "warn"
   */
  ptr_arg?: Lint;
  /**
   * Checks for `as` casts between raw pointers that don't change their constness, namely `*const T` to `*const U` and `*mut T` to `*mut U`.
   *
   * @default "allow"
   */
  ptr_as_ptr?: Lint;
  /**
   * Checks for `as` casts between raw pointers that change their constness, namely `*const T` to `*mut T` and `*mut T` to `*const T`.
   *
   * @default "allow"
   */
  ptr_cast_constness?: Lint;
  /**
   * Use `std::ptr::eq` when applicable
   *
   * @default "warn"
   */
  ptr_eq?: Lint;
  /**
   * Checks for usage of the `offset` pointer method with an integer literal.
   *
   * @default "allow"
   */
  ptr_offset_by_literal?: Lint;
  /**
   * Checks for usage of the `offset` pointer method with a `usize` casted to an `isize`.
   *
   * @default "warn"
   */
  ptr_offset_with_cast?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  pub_enum_variant_names?: Lint;
  /**
   * Checks whether any field of the struct is prefixed with an `_` (underscore) and also marked `pub` (public)
   *
   * @default "allow"
   */
  pub_underscore_fields?: Lint;
  /**
   * Restricts the usage of `pub use...`
   *
   * @default "allow"
   */
  pub_use?: Lint;
  /**
   * Checks for usage of `pub()` with `in`.
   *
   * @default "allow"
   */
  pub_with_shorthand?: Lint;
  /**
   * Checks for usage of `pub()` without `in`.
   *
   * @default "allow"
   */
  pub_without_shorthand?: Lint;
  /**
   * Checks for expressions that could be replaced by the `?` operator.
   *
   * @default "warn"
   */
  question_mark?: Lint;
  /**
   * Checks for expressions that use the `?` operator and rejects them.
   *
   * @default "allow"
   */
  question_mark_used?: Lint;
  /**
   * Checks for inclusive ranges where 1 is subtracted from the upper bound, e.g., `x..=(y-1)`.
   *
   * @default "allow"
   */
  range_minus_one?: Lint;
  /**
   * Checks for exclusive ranges where 1 is added to the upper bound, e.g., `x..(y+1)`.
   *
   * @default "allow"
   */
  range_plus_one?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  range_step_by_zero?: Lint;
  /**
   * Checks for zipping a collection with the range of `0.._.len()`.
   *
   * @default "warn"
   */
  range_zip_with_len?: Lint;
  /**
   * Checks for `Rc ` and `Arc ` when `T` is a mutable buffer type such as `String` or `Vec`.
   *
   * @default "allow"
   */
  rc_buffer?: Lint;
  /**
   * Checks for reference-counted pointers (`Arc`, `Rc`, `rc::Weak`, and `sync::Weak`) in `vec![elem; len]`
   *
   * @default "warn"
   */
  rc_clone_in_vec_init?: Lint;
  /**
   * Checks for `Rc >`.
   *
   * @default "allow"
   */
  rc_mutex?: Lint;
  /**
   * Looks for calls to [`Stdin::read_line`] to read a line from the standard input into a string, then later attempting to use that string for an operation that will never work for strings with a trailing newline character in it (e.g. parsing into a `i32`).
   *
   * @default "deny"
   */
  read_line_without_trim?: Lint;
  /**
   * This lint catches reads into a zero-length `Vec`. Especially in the case of a call to `with_capacity`, this lint warns that read gets the number of bytes from the `Vec`'s length, not its capacity.
   *
   * @default "allow"
   */
  read_zero_byte_vec?: Lint;
  /**
   * Looks for calls to `RwLock::write` where the lock is only used for reading.
   *
   * @default "warn"
   */
  readonly_write_lock?: Lint;
  /**
   * Checks for format trait implementations (e.g. `Display`) with a recursive call to itself which uses `self` as a parameter. This is typically done indirectly with the `write!` macro or with `to_string()`.
   *
   * @default "deny"
   */
  recursive_format_impl?: Lint;
  /**
   * Checks for usage of redundant allocations anywhere in the code.
   *
   * @default "warn"
   */
  redundant_allocation?: Lint;
  /**
   * Checks for usage of `as_str()` on a `String` chained with a method available on the `String` itself.
   *
   * @default "warn"
   */
  redundant_as_str?: Lint;
  /**
   * Checks for `async` block that only returns `await` on a future.
   *
   * @default "warn"
   */
  redundant_async_block?: Lint;
  /**
   * Checks for `[all @..]` patterns.
   *
   * @default "warn"
   */
  redundant_at_rest_pattern?: Lint;
  /**
   * Checks for a redundant `clone()` (and its relatives) which clones an owned value that is going to be dropped without further use.
   *
   * @default "allow"
   */
  redundant_clone?: Lint;
  /**
   * Checks for closures which just call another function where the function can be called directly. `unsafe` functions, calls where types get adjusted or where the callee is marked `#[track_caller]` are ignored.
   *
   * @default "warn"
   */
  redundant_closure?: Lint;
  /**
   * Detects closures called in the same expression where they are defined.
   *
   * @default "warn"
   */
  redundant_closure_call?: Lint;
  /**
   * Checks for closures which only invoke a method on the closure argument and can be replaced by referencing the method directly.
   *
   * @default "allow"
   */
  redundant_closure_for_method_calls?: Lint;
  /**
   * Checks for ineffective double comparisons against constants.
   *
   * @default "deny"
   */
  redundant_comparisons?: Lint;
  /**
   * Checks for `else` blocks that can be removed without changing semantics.
   *
   * @default "allow"
   */
  redundant_else?: Lint;
  /**
   * Checks for feature names with prefix `use-`, `with-` or suffix `-support`
   *
   * @default "allow"
   */
  redundant_feature_names?: Lint;
  /**
   * Checks for fields in struct literals where shorthands could be used.
   *
   * @default "warn"
   */
  redundant_field_names?: Lint;
  /**
   * Checks for unnecessary guards in match expressions.
   *
   * @default "warn"
   */
  redundant_guards?: Lint;
  /**
   * Checks for calls to `Iterator::cloned` where the original value could be used instead.
   *
   * @default "warn"
   */
  redundant_iter_cloned?: Lint;
  /**
   * Checks for redundant redefinitions of local bindings.
   *
   * @default "warn"
   */
  redundant_locals?: Lint;
  /**
   * Checks for patterns in the form `name @ _`.
   *
   * @default "warn"
   */
  redundant_pattern?: Lint;
  /**
   * Lint for redundant pattern matching over `Result`, `Option`, `std::task::Poll`, `std::net::IpAddr` or `bool`s
   *
   * @default "warn"
   */
  redundant_pattern_matching?: Lint;
  /**
   * Checks for items declared `pub(crate)` that are not crate visible because they are inside a private module.
   *
   * @default "allow"
   */
  redundant_pub_crate?: Lint;
  /**
   * Checks for redundant slicing expressions which use the full range, and do not change the type.
   *
   * @default "warn"
   */
  redundant_slicing?: Lint;
  /**
   * Checks for constants and statics with an explicit `'static` lifetime.
   *
   * @default "warn"
   */
  redundant_static_lifetimes?: Lint;
  /**
   * Checks for test functions (functions annotated with `#[test]`) that are prefixed with `test_` which is redundant.
   *
   * @default "allow"
   */
  redundant_test_prefix?: Lint;
  /**
   * Warns about needless / redundant type annotations.
   *
   * @default "allow"
   */
  redundant_type_annotations?: Lint;
  /**
   * Checks for casts of references to pointer using `as` and suggests `std::ptr::from_ref` and `std::ptr::from_mut` instead.
   *
   * @default "allow"
   */
  ref_as_ptr?: Lint;
  /**
   * Checks for `ref` bindings which create a reference to a reference.
   *
   * @default "allow"
   */
  ref_binding_to_reference?: Lint;
  /**
   * Warns when a function signature uses `&Option ` instead of `Option `.
   *
   * @default "allow"
   */
  ref_option?: Lint;
  /**
   * Checks for usage of `&Option `.
   *
   * @default "allow"
   */
  ref_option_ref?: Lint;
  /**
   * Checks for usages of the `ref` keyword.
   *
   * @default "allow"
   */
  ref_patterns?: Lint;
  /**
   * Checks for regex compilation inside a loop with a literal.
   *
   * @default "warn"
   */
  regex_creation_in_loops?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  regex_macro?: Lint;
  /**
   * Lints when the name of function parameters from trait impl is different than its default implementation.
   *
   * @default "allow"
   */
  renamed_function_params?: Lint;
  /**
   * Checks for usage of `.repeat(1)` and suggest the following method for each types.
   *
   * @default "warn"
   */
  repeat_once?: Lint;
  /**
   * Looks for patterns such as `vec![Vec::with_capacity(x); n]` or `iter::repeat(Vec::with_capacity(x))`.
   *
   * @default "warn"
   */
  repeat_vec_with_capacity?: Lint;
  /**
   * Detects assignments of `Default::default()` or `Box::new(value)` to a place of type `Box `.
   *
   * @default "warn"
   */
  replace_box?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  replace_consts?: Lint;
  /**
   * Checks for items with `#[repr(packed)]`-attribute without ABI qualification
   *
   * @default "warn"
   */
  repr_packed_without_abi?: Lint;
  /**
   * Informs the user about a more concise way to create a vector with a known capacity.
   *
   * @default "warn"
   */
  reserve_after_initialization?: Lint;
  /**
   * Checks for unnecessary '..' pattern binding on struct when all fields are explicitly matched.
   *
   * @default "allow"
   */
  rest_pat_in_fully_bound_structs?: Lint;
  /**
   * Disallow the use of rest patterns for accessible fields
   *
   * @default "allow"
   */
  rest_pattern_accessible_field?: Lint;
  /**
   * The `clippy::restriction` group contains lints that will restrict you from using certain parts of the Rust language. It is not recommended to enable the whole group, but rather cherry-pick lints that are useful for your code base and your use case.
   *
   * @default "allow"
   */
  restriction?: Lint;
  /**
   * Checks for iterators of `Result`s using `.filter(Result::is_ok).map(Result::unwrap)` that may be replaced with a `.flatten()` call.
   *
   * @default "warn"
   */
  result_filter_map?: Lint;
  /**
   * Checks for functions that return `Result` with an unusually large `Err`-variant.
   *
   * @default "warn"
   */
  result_large_err?: Lint;
  /**
   * Checks for usage of `_.map_or(None, Some)`.
   *
   * @default "warn"
   */
  result_map_or_into_option?: Lint;
  /**
   * Checks for usage of `result.map(f)` where f is a function or closure that returns the unit type `()`.
   *
   * @default "warn"
   */
  result_map_unit_fn?: Lint;
  /**
   * Checks for public functions that return a `Result` with an `Err` type of `()`. It suggests using a custom type that implements `std::error::Error`.
   *
   * @default "warn"
   */
  result_unit_err?: Lint;
  /**
   * Detect functions that end with `Option::and_then` or `Result::and_then`, and suggest using the `?` operator instead.
   *
   * @default "allow"
   */
  return_and_then?: Lint;
  /**
   * This lint warns when a method returning `Self` doesn't have the `#[must_use]` attribute.
   *
   * @default "allow"
   */
  return_self_not_must_use?: Lint;
  /**
   * Checks for range expressions `x..y` where both `x` and `y` are constant and `x` is greater to `y`. Also triggers if `x` is equal to `y` when they are conditions to a `for` loop.
   *
   * @default "deny"
   */
  reversed_empty_ranges?: Lint;
  /**
   * Checks for consecutive `if`s with the same function call.
   *
   * @default "allow"
   */
  same_functions_in_if_condition?: Lint;
  /**
   * Checks whether a for loop is being used to push a constant value into a Vec.
   *
   * @default "warn"
   */
  same_item_push?: Lint;
  /**
   * Checks for usages of `Vec::from_raw_parts` and `String::from_raw_parts` where the same expression is used for the length and the capacity.
   *
   * @default "allow"
   */
  same_length_and_capacity?: Lint;
  /**
   * It lints if a struct has two methods with the same name: one from a trait, another not from a trait.
   *
   * @default "allow"
   */
  same_name_method?: Lint;
  /**
   * Checks for an iterator or string search (such as `find()`, `position()`, or `rposition()`) followed by a call to `is_some()` or `is_none()`.
   *
   * @default "allow"
   */
  search_is_some?: Lint;
  /**
   * Checks if the `seek` method of the `Seek` trait is called with `SeekFrom::Current(0)`, and if it is, suggests using `stream_position` instead.
   *
   * @default "warn"
   */
  seek_from_current?: Lint;
  /**
   * Checks for jumps to the start of a stream that implements `Seek` and uses the `seek` method providing `Start` as parameter.
   *
   * @default "warn"
   */
  seek_to_start_instead_of_rewind?: Lint;
  /**
   * Checks for explicit self-assignments.
   *
   * @default "deny"
   */
  self_assignment?: Lint;
  /**
   * Warns when constructors have the same name as their types.
   *
   * @default "warn"
   */
  self_named_constructors?: Lint;
  /**
   * Checks that module layout uses only `mod.rs` files.
   *
   * @default "allow"
   */
  self_named_module_files?: Lint;
  /**
   * Checks for `self` receiver that is only used in recursion with no side-effects.
   *
   * @default "allow"
   */
  self_only_used_in_recursion?: Lint;
  /**
   * Looks for blocks of expressions and fires if the last expression returns `()` but is not followed by a semicolon.
   *
   * @default "allow"
   */
  semicolon_if_nothing_returned?: Lint;
  /**
   * Suggests moving the semicolon after a block to the inside of the block, after its last expression.
   *
   * @default "allow"
   */
  semicolon_inside_block?: Lint;
  /**
   * Suggests moving the semicolon from a block's final expression outside of the block.
   *
   * @default "allow"
   */
  semicolon_outside_block?: Lint;
  /**
   * Warns if literal suffixes are separated by an underscore. To enforce separated literal suffix style, see the `unseparated_literal_suffix` lint.
   *
   * @default "allow"
   */
  separated_literal_suffix?: Lint;
  /**
   * Checks for misuses of the serde API.
   *
   * @default "deny"
   */
  serde_api_misuse?: Lint;
  /**
   * Checks for usage of `contains` to see if a value is not present in a set like `HashSet` or `BTreeSet`, followed by an `insert`.
   *
   * @default "allow"
   */
  set_contains_or_insert?: Lint;
  /**
   * Checks for bindings that shadow other bindings already in scope, while reusing the original value.
   *
   * @default "allow"
   */
  shadow_reuse?: Lint;
  /**
   * Checks for bindings that shadow other bindings already in scope, while just changing reference level or mutability.
   *
   * @default "allow"
   */
  shadow_same?: Lint;
  /**
   * Checks for bindings that shadow other bindings already in scope, either without an initialization or with one that does not even use the original value.
   *
   * @default "allow"
   */
  shadow_unrelated?: Lint;
  /**
   * Checks for the use of short circuit boolean conditions as a statement.
   *
   * @default "warn"
   */
  short_circuit_statement?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  should_assert_eq?: Lint;
  /**
   * Checks for methods that should live in a trait implementation of a `std` trait (see llogiq's blog post for further information) instead of an inherent implementation.
   *
   * @default "warn"
   */
  should_implement_trait?: Lint;
  /**
   * Checks for `#[should_panic]` attributes without specifying the expected panic message.
   *
   * @default "allow"
   */
  should_panic_without_expect?: Lint;
  /**
   * Checks for temporaries returned from function calls in a match scrutinee that have the `clippy::has_significant_drop` attribute.
   *
   * @default "allow"
   */
  significant_drop_in_scrutinee?: Lint;
  /**
   * Searches for elements marked with `#[clippy::has_significant_drop]` that could be early dropped but are in fact dropped at the end of their scopes. In other words, enforces the "tightening" of their possible lifetimes.
   *
   * @default "allow"
   */
  significant_drop_tightening?: Lint;
  /**
   * Checks for names that are very similar and thus confusing. In particular, the lint checks for names with a single character change.
   *
   * @default "allow"
   */
  similar_names?: Lint;
  /**
   * Checks for functions that are only used once. Does not lint tests.
   *
   * @default "allow"
   */
  single_call_fn?: Lint;
  /**
   * Warns when using `push_str`/`insert_str` with a single-character string literal where `push`/`insert` with a `char` would work fine.
   *
   * @default "warn"
   */
  single_char_add_str?: Lint;
  /**
   * Checks for lifetimes with names which are one character long.
   *
   * @default "allow"
   */
  single_char_lifetime_names?: Lint;
  /**
   * Checks for string methods that receive a single-character `str` as an argument, e.g., `_.split("x")`.
   *
   * @default "allow"
   */
  single_char_pattern?: Lint;
  /**
   * Checking for imports with single component use path.
   *
   * @default "warn"
   */
  single_component_path_imports?: Lint;
  /**
   * Checks whether a for loop has a single element.
   *
   * @default "warn"
   */
  single_element_loop?: Lint;
  /**
   * Checks for matches with a single arm where an `if let` will usually suffice.
   *
   * @default "warn"
   */
  single_match?: Lint;
  /**
   * Checks for matches with two arms where an `if let else` will usually suffice.
   *
   * @default "allow"
   */
  single_match_else?: Lint;
  /**
   * Checks for functions with method calls to `.map(_)` on an arg of type `Option` as the outermost expression.
   *
   * @default "allow"
   */
  single_option_map?: Lint;
  /**
   * Checks for `Vec` or array initializations that contain only one range.
   *
   * @default "warn"
   */
  single_range_in_vec_init?: Lint;
  /**
   * Detects expressions where `size_of:: ` or `size_of_val:: ` is used as a count of elements of type `T`
   *
   * @default "deny"
   */
  size_of_in_element_count?: Lint;
  /**
   * Checks for calls to `size_of_val()` where the argument is a reference to a reference.
   *
   * @default "warn"
   */
  size_of_ref?: Lint;
  /**
   * Checks for usage of `_.skip_while(condition).next()`.
   *
   * @default "warn"
   */
  skip_while_next?: Lint;
  /**
   * Checks for string slices immediately followed by `as_bytes`.
   *
   * @default "warn"
   */
  sliced_string_as_bytes?: Lint;
  /**
   * Checks slow zero-filled vector initialization
   *
   * @default "warn"
   */
  slow_vector_initialization?: Lint;
  /**
   * Checks for usage of `Some(x).filter(|_| predicate)`.
   *
   * @default "warn"
   */
  some_filter?: Lint;
  /**
   * When sorting primitive values (integers, bools, chars, as well as arrays, slices, and tuples of such items), it is typically better to use an unstable sort than a stable sort.
   *
   * @default "allow"
   */
  stable_sort_primitive?: Lint;
  /**
   * Finds items imported through `std` when available through `alloc`.
   *
   * @default "allow"
   */
  std_instead_of_alloc?: Lint;
  /**
   * Finds items imported through `std` when available through `core`.
   *
   * @default "allow"
   */
  std_instead_of_core?: Lint;
  /**
   * Checks for usages of `str.trim().split("\n")` and `str.trim().split("\r\n")`.
   *
   * @default "allow"
   */
  str_split_at_newline?: Lint;
  /**
   * This lint checks for `.to_string()` method calls on values of type `&str`.
   *
   * @default "allow"
   */
  str_to_string?: Lint;
  /**
   * Checks for all instances of `x + _` where `x` is of type `String`, but only if `string_add_assign` does not match.
   *
   * @default "allow"
   */
  string_add?: Lint;
  /**
   * Checks for string appends of the form `x = x + y` (without `let`!).
   *
   * @default "allow"
   */
  string_add_assign?: Lint;
  /**
   * Checks for the use of `.extend(s.chars())` where s is a `&str` or `String`.
   *
   * @default "warn"
   */
  string_extend_chars?: Lint;
  /**
   * Check if the string is transformed to byte array and casted back to string.
   *
   * @default "warn"
   */
  string_from_utf8_as_bytes?: Lint;
  /**
   * Checks for the `as_bytes` method called on string literals that contain only ASCII characters.
   *
   * @default "allow"
   */
  string_lit_as_bytes?: Lint;
  /**
   * Checks for `.chars().any(|i| i == c)`.
   *
   * @default "allow"
   */
  string_lit_chars_any?: Lint;
  /**
   * Checks for slice operations on strings
   *
   * @default "allow"
   */
  string_slice?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  string_to_string?: Lint;
  /**
   * Checks for usage of `libc::strlen` on a `CString` or `CStr` value, and suggest calling `count_bytes()` instead.
   *
   * @default "warn"
   */
  strlen_on_c_strings?: Lint;
  /**
   * Checks for excessive use of bools in structs.
   *
   * @default "allow"
   */
  struct_excessive_bools?: Lint;
  /**
   * Detects struct fields that are prefixed or suffixed by the same characters or the name of the struct itself.
   *
   * @default "allow"
   */
  struct_field_names?: Lint;
  /**
   * The `clippy::style` group is mostly about writing idiomatic code. Because style is subjective, this lint group is the most opinionated warn-by-default group in Clippy.
   *
   * @default "warn"
   */
  style?: Lint;
  /**
   * Looks for floating-point expressions that can be expressed using built-in methods to improve both accuracy and performance.
   *
   * @default "allow"
   */
  suboptimal_flops?: Lint;
  /**
   * The `clippy::suspicious` group is similar to the correctness lints in that it contains lints that trigger on code that is really sus and should be fixed. As opposed to correctness lints, it might be possible that the linted code is intentionally written like it is.
   *
   * @default "warn"
   */
  suspicious?: Lint;
  /**
   * Lints for suspicious operations in impls of arithmetic operators, e.g. subtracting elements in an Add impl.
   *
   * @default "warn"
   */
  suspicious_arithmetic_impl?: Lint;
  /**
   * Checks for usage of the non-existent `=*`, `=!` and `=-` operators.
   *
   * @default "warn"
   */
  suspicious_assignment_formatting?: Lint;
  /**
   * Checks for `Command::arg()` invocations that look like they should be multiple arguments instead, such as `arg("-t ext2")`.
   *
   * @default "warn"
   */
  suspicious_command_arg_space?: Lint;
  /**
   * Detects the use of outer doc comments (`///`, `/**`) followed by a bang (`!`): `///!`
   *
   * @default "warn"
   */
  suspicious_doc_comments?: Lint;
  /**
   * Checks for formatting of `else`. It lints if the `else` is followed immediately by a newline or the `else` seems to be missing.
   *
   * @default "warn"
   */
  suspicious_else_formatting?: Lint;
  /**
   * Checks for calls to `map` followed by a `count`.
   *
   * @default "warn"
   */
  suspicious_map?: Lint;
  /**
   * Lints for suspicious operations in impls of OpAssign, e.g. subtracting elements in an AddAssign impl.
   *
   * @default "warn"
   */
  suspicious_op_assign_impl?: Lint;
  /**
   * Checks for the suspicious use of `OpenOptions::create()` without an explicit `OpenOptions::truncate()`.
   *
   * @default "warn"
   */
  suspicious_open_options?: Lint;
  /**
   * Checks for unlikely usages of binary operators that are almost certainly typos and/or copy/paste errors, given the other usages of binary operators nearby.
   *
   * @default "allow"
   */
  suspicious_operation_groupings?: Lint;
  /**
   * Checks for calls to [`splitn`] (https://doc.rust-lang.org/std/primitive.str.html#method.splitn) and related functions with either zero or one splits.
   *
   * @default "deny"
   */
  suspicious_splitn?: Lint;
  /**
   * Checks for the usage of `_.to_owned()`, on a `Cow `.
   *
   * @default "warn"
   */
  suspicious_to_owned?: Lint;
  /**
   * Checks the formatting of a unary operator on the right hand side of a binary operator. It lints if there is no space between the binary and unary operators, but there is a space between the unary and its operand.
   *
   * @default "warn"
   */
  suspicious_unary_op_formatting?: Lint;
  /**
   * Warns for a Bitwise XOR (`^`) operator being probably confused as a powering. It will not trigger if any of the numbers are not in decimal.
   *
   * @default "allow"
   */
  suspicious_xor_used_as_pow?: Lint;
  /**
   * Checks for calls to `core::mem::swap` where either parameter is derived from a pointer
   *
   * @default "warn"
   */
  swap_ptr_to_ref?: Lint;
  /**
   * Checks for usage of `std::mem::swap` with temporary values.
   *
   * @default "warn"
   */
  swap_with_temporary?: Lint;
  /**
   * Checks doc comments for usage of tab characters.
   *
   * @default "warn"
   */
  tabs_in_doc_comments?: Lint;
  /**
   * Checks for construction of a structure or tuple just to assign a value in it.
   *
   * @default "warn"
   */
  temporary_assignment?: Lint;
  /**
   * Checks for `#[test]` in doctests unless they are marked with either `ignore`, `no_run` or `compile_fail`.
   *
   * @default "warn"
   */
  test_attr_in_doctest?: Lint;
  /**
   * Triggers when a testing function (marked with the `#[test]` attribute) isn't inside a testing module (marked with `#[cfg(test)]`).
   *
   * @default "allow"
   */
  tests_outside_test_module?: Lint;
  /**
   * Checks for `.to_digit(..).is_some()` on `char`s.
   *
   * @default "warn"
   */
  to_digit_is_some?: Lint;
  /**
   * Checks for `ToString::to_string` applied to a type that implements `Display` in a macro that does formatting.
   *
   * @default "warn"
   */
  to_string_in_format_args?: Lint;
  /**
   * Checks for direct implementations of `ToString`.
   *
   * @default "warn"
   */
  to_string_trait_impl?: Lint;
  /**
   * Checks for usage of `todo!`.
   *
   * @default "allow"
   */
  todo?: Lint;
  /**
   * Checks if the first paragraph in the documentation of items listed in the module page is too long.
   *
   * @default "allow"
   */
  too_long_first_doc_paragraph?: Lint;
  /**
   * Checks for functions with too many parameters.
   *
   * @default "warn"
   */
  too_many_arguments?: Lint;
  /**
   * Checks for functions with a large amount of lines.
   *
   * @default "allow"
   */
  too_many_lines?: Lint;
  /**
   * Checks for function arguments and let bindings denoted as `ref`.
   *
   * @default "warn"
   */
  toplevel_ref_arg?: Lint;
  /**
   * Displays a warning when a struct with a trailing zero-sized array is declared without a `repr` attribute.
   *
   * @default "allow"
   */
  trailing_empty_array?: Lint;
  /**
   * Checks for cases where generics or trait objects are being used and multiple syntax specifications for trait bounds are used simultaneously.
   *
   * @default "allow"
   */
  trait_duplication_in_bounds?: Lint;
  /**
   * Checks for transmutes from a `&[u8]` to a `&str`.
   *
   * @default "warn"
   */
  transmute_bytes_to_str?: Lint;
  /**
   * Checks for transmutes from an integer to a `bool`.
   *
   * @default "warn"
   */
  transmute_int_to_bool?: Lint;
  /**
   * Checks for transmutes from `T` to `NonZero `, and suggests the `new_unchecked` method instead.
   *
   * @default "warn"
   */
  transmute_int_to_non_zero?: Lint;
  /**
   * Checks for null function pointer creation through transmute.
   *
   * @default "deny"
   */
  transmute_null_to_fn?: Lint;
  /**
   * Checks for transmutes from a pointer to a pointer, or from a reference to a reference.
   *
   * @default "allow"
   */
  transmute_ptr_to_ptr?: Lint;
  /**
   * Checks for transmutes from a pointer to a reference.
   *
   * @default "warn"
   */
  transmute_ptr_to_ref?: Lint;
  /**
   * Checks for transmutes between types which do not have a representation defined relative to each other.
   *
   * @default "allow"
   */
  transmute_undefined_repr?: Lint;
  /**
   * Checks for transmutes that could be a pointer cast.
   *
   * @default "warn"
   */
  transmutes_expressible_as_ptr_casts?: Lint;
  /**
   * Checks for transmute calls which would receive a null pointer.
   *
   * @default "deny"
   */
  transmuting_null?: Lint;
  /**
   * Warns about calling `str::trim` (or variants) before `str::split_whitespace`.
   *
   * @default "warn"
   */
  trim_split_whitespace?: Lint;
  /**
   * Checks for trivial regex creation (with `Regex::new`, `RegexBuilder::new`, or `RegexSet::new`).
   *
   * @default "allow"
   */
  trivial_regex?: Lint;
  /**
   * Checks for functions taking arguments by reference, where the argument type is `Copy` and small enough to be more efficient to always pass by value.
   *
   * @default "allow"
   */
  trivially_copy_pass_by_ref?: Lint;
  /**
   * Checks for usage of `Err(x)?`.
   *
   * @default "allow"
   */
  try_err?: Lint;
  /**
   * Checks for tuple<=>array conversions that are not done with `.into()`.
   *
   * @default "allow"
   */
  tuple_array_conversions?: Lint;
  /**
   * Checks for types used in structs, parameters and `let` declarations above a certain complexity threshold.
   *
   * @default "warn"
   */
  type_complexity?: Lint;
  /**
   * Looks for calls to `.type_id()` on a `Box `.
   *
   * @default "warn"
   */
  type_id_on_box?: Lint;
  /**
   * This lint warns about unnecessary type repetitions in trait bounds
   *
   * @default "allow"
   */
  type_repetition_in_bounds?: Lint;
  /**
   * Checks for calls to `Read::bytes` on types which don't implement `BufRead`.
   *
   * @default "warn"
   */
  unbuffered_bytes?: Lint;
  /**
   * Lints subtraction between an `Instant` and a `Duration`, or between two `Duration` values.
   *
   * @default "allow"
   */
  unchecked_time_subtraction?: Lint;
  /**
   * Checks that there isn't an infinite recursion in trait implementations.
   *
   * @default "warn"
   */
  unconditional_recursion?: Lint;
  /**
   * Checks for `unsafe` blocks and impls without a `// SAFETY: ` comment explaining why the unsafe operations performed inside the block are safe.
   *
   * @default "allow"
   */
  undocumented_unsafe_blocks?: Lint;
  /**
   * Checks for string literals that contain Unicode in a form that is not equal to its NFC-recomposition.
   *
   * @default "allow"
   */
  unicode_not_nfc?: Lint;
  /**
   * Checks for usage of `unimplemented!`.
   *
   * @default "allow"
   */
  unimplemented?: Lint;
  /**
   * It detects references to uninhabited types, such as `!` and warns when those are either dereferenced or returned from a function.
   *
   * @default "allow"
   */
  uninhabited_references?: Lint;
  /**
   * Checks for `MaybeUninit::uninit().assume_init()`.
   *
   * @default "deny"
   */
  uninit_assumed_init?: Lint;
  /**
   * Checks for `set_len()` call that creates `Vec` with uninitialized elements. This is commonly caused by calling `set_len()` right after allocating or reserving a buffer with `new()`, `default()`, `with_capacity()`, or `reserve()`.
   *
   * @default "deny"
   */
  uninit_vec?: Lint;
  /**
   * Detect when a variable is not inlined in a format string, and suggests to inline it.
   *
   * @default "allow"
   */
  uninlined_format_args?: Lint;
  /**
   * Checks for passing a unit value as an argument to a function without using a unit literal (`()`).
   *
   * @default "warn"
   */
  unit_arg?: Lint;
  /**
   * Checks for comparisons to unit. This includes all binary comparisons (like `==` and `
   *
   * @default "deny"
   */
  unit_cmp?: Lint;
  /**
   * Detects `().hash(_)`.
   *
   * @default "deny"
   */
  unit_hash?: Lint;
  /**
   * Checks for functions that expect closures of type Fn(…) -> Ord where the implemented closure returns the unit type. The lint also suggests to remove the semi-colon at the end of the statement if present.
   *
   * @default "deny"
   */
  unit_return_expecting_ord?: Lint;
  /**
   * Checks for a return type containing a `Box ` where `T` implements `Sized`
   *
   * @default "allow"
   */
  unnecessary_box_returns?: Lint;
  /**
   * Checks for casts to the same type, casts of int literals to integer types, casts of float literals to float types, and casts between raw pointers that don't change type or constness.
   *
   * @default "warn"
   */
  unnecessary_cast?: Lint;
  /**
   * Checks for `#[cfg_attr(clippy, allow(clippy::lint))]` and suggests to replace it with `#[allow(clippy::lint)]`.
   *
   * @default "warn"
   */
  unnecessary_clippy_cfg?: Lint;
  /**
   * Checks for `Debug` formatting (`{:?}`) applied to an `OsStr` or `Path`.
   *
   * @default "allow"
   */
  unnecessary_debug_formatting?: Lint;
  /**
   * Checks for calls to `TryInto::try_into` and `TryFrom::try_from` when their infallible counterparts could be used.
   *
   * @default "warn"
   */
  unnecessary_fallible_conversions?: Lint;
  /**
   * Checks for `filter_map` calls that could be replaced by `filter` or `map`. More specifically it checks if the closure provided is only performing one of the filter or map operations and suggests the appropriate option.
   *
   * @default "warn"
   */
  unnecessary_filter_map?: Lint;
  /**
   * Checks for `find_map` calls that could be replaced by `find` or `map`. More specifically it checks if the closure provided is only performing one of the find or map operations and suggests the appropriate option.
   *
   * @default "warn"
   */
  unnecessary_find_map?: Lint;
  /**
   * Checks the usage of `.first().is_some()` or `.first().is_none()` to check if a slice is empty.
   *
   * @default "warn"
   */
  unnecessary_first_then_check?: Lint;
  /**
   * Checks for usage of `fold` when a more succinct alternative exists. Specifically, this checks for `fold`s which could be replaced by `any`, `all`, `sum` or `product`.
   *
   * @default "warn"
   */
  unnecessary_fold?: Lint;
  /**
   * Checks the usage of `.get().is_some()` or `.get().is_none()` on std map types.
   *
   * @default "warn"
   */
  unnecessary_get_then_check?: Lint;
  /**
   * Checks for usage of `.collect:: >().join("")` on iterators.
   *
   * @default "allow"
   */
  unnecessary_join?: Lint;
  /**
   * As the counterpart to `or_fun_call`, this lint looks for unnecessary lazily evaluated closures on `Option` and `Result`.
   *
   * @default "warn"
   */
  unnecessary_lazy_evaluations?: Lint;
  /**
   * Detects functions that are written to return `&str` that could return `&'static str` but instead return a `&'a str`.
   *
   * @default "allow"
   */
  unnecessary_literal_bound?: Lint;
  /**
   * Checks for `.unwrap()` related calls on `Result`s and `Option`s that are constructed.
   *
   * @default "warn"
   */
  unnecessary_literal_unwrap?: Lint;
  /**
   * Suggests removing the use of a `map()` (or `map_err()`) method when an `Option` or `Result` is being constructed.
   *
   * @default "warn"
   */
  unnecessary_map_on_constructor?: Lint;
  /**
   * Converts some constructs mapping an Enum value for equality comparison.
   *
   * @default "warn"
   */
  unnecessary_map_or?: Lint;
  /**
   * Checks for unnecessary calls to `min()` or `max()` in the following cases
   *
   * @default "warn"
   */
  unnecessary_min_or_max?: Lint;
  /**
   * Detects passing a mutable reference to a function that only requires an immutable reference.
   *
   * @default "warn"
   */
  unnecessary_mut_passed?: Lint;
  /**
   * Checks for expression statements that can be reduced to a sub-expression.
   *
   * @default "warn"
   */
  unnecessary_operation?: Lint;
  /**
   * Checks for usage of `.map_or_else()` "map closure" for `Option` type.
   *
   * @default "warn"
   */
  unnecessary_option_map_or_else?: Lint;
  /**
   * Detects cases of owned empty strings being passed as an argument to a function expecting `&str`
   *
   * @default "warn"
   */
  unnecessary_owned_empty_strings?: Lint;
  /**
   * Disallow the use of rest patterns that don't capture any fields.
   *
   * @default "allow"
   */
  unnecessary_rest_pattern?: Lint;
  /**
   * Checks for usage of `.map_or_else()` "map closure" for `Result` type.
   *
   * @default "warn"
   */
  unnecessary_result_map_or_else?: Lint;
  /**
   * Checks for `// SAFETY: ` comments on safe code.
   *
   * @default "allow"
   */
  unnecessary_safety_comment?: Lint;
  /**
   * Checks for the doc comments of publicly visible safe functions and traits and warns if there is a `# Safety` section.
   *
   * @default "allow"
   */
  unnecessary_safety_doc?: Lint;
  /**
   * Checks for imports ending in `::{self}`.
   *
   * @default "allow"
   */
  unnecessary_self_imports?: Lint;
  /**
   * Checks for the presence of a semicolon at the end of a `match` or `if` statement evaluating to `()`.
   *
   * @default "allow"
   */
  unnecessary_semicolon?: Lint;
  /**
   * Checks for usage of `Vec::sort_by` passing in a closure which compares the two arguments, either directly or indirectly.
   *
   * @default "warn"
   */
  unnecessary_sort_by?: Lint;
  /**
   * Checks for initialization of an identical `struct` from another instance of the type, either by copying a base without setting any field or by moving all fields individually.
   *
   * @default "allow"
   */
  unnecessary_struct_initialization?: Lint;
  /**
   * Checks for unnecessary calls to `ToOwned::to_owned` and other `to_owned`-like functions.
   *
   * @default "warn"
   */
  unnecessary_to_owned?: Lint;
  /**
   * Suggests removing an unnecessary trailing comma before the closing parenthesis in single-line macro invocations.
   *
   * @default "allow"
   */
  unnecessary_trailing_comma?: Lint;
  /**
   * Checks for calls of `unwrap[_err]()` that cannot fail.
   *
   * @default "warn"
   */
  unnecessary_unwrap?: Lint;
  /**
   * Checks for calls to `unwrap_unchecked` when an `_unchecked` variant of the function exists.
   *
   * @default "warn"
   */
  unnecessary_unwrap_unchecked?: Lint;
  /**
   * Checks for private functions that only return `Ok` or `Some`.
   *
   * @default "allow"
   */
  unnecessary_wraps?: Lint;
  /**
   * Checks for structure field patterns bound to wildcards.
   *
   * @default "allow"
   */
  unneeded_field_pattern?: Lint;
  /**
   * Checks for struct patterns that match against unit variant.
   *
   * @default "warn"
   */
  unneeded_struct_pattern?: Lint;
  /**
   * Checks for tuple and struct patterns with a wildcard pattern (`_`) is next to a rest pattern (`..`).
   *
   * @default "warn"
   */
  unneeded_wildcard_pattern?: Lint;
  /**
   * Checks for unnested or-patterns, e.g., `Some(0) | Some(2)` and suggests replacing the pattern with a nested one, `Some(0 | 2)`.
   *
   * @default "allow"
   */
  unnested_or_patterns?: Lint;
  /**
   * Checks for usage of `unreachable!`.
   *
   * @default "allow"
   */
  unreachable?: Lint;
  /**
   * Warns if a long integral or floating-point constant does not contain underscores.
   *
   * @default "allow"
   */
  unreadable_literal?: Lint;
  /**
   * Checks for deriving `serde::Deserialize` on a type that has methods using `unsafe`.
   *
   * @default "allow"
   */
  unsafe_derive_deserialize?: Lint;
  /**
   * Checks for imports that remove "unsafe" from an item's name.
   *
   * @default "warn"
   */
  unsafe_removed_from_name?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  unsafe_vector_initialization?: Lint;
  /**
   * Warns if literal suffixes are not separated by an underscore. To enforce unseparated literal suffix style, see the `separated_literal_suffix` lint.
   *
   * @default "allow"
   */
  unseparated_literal_suffix?: Lint;
  /**
   * Checks for transmutes between collections whose types have different ABI, size or alignment.
   *
   * @default "deny"
   */
  unsound_collection_transmute?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  unstable_as_mut_slice?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  unstable_as_slice?: Lint;
  /**
   * Checks for functions that are declared `async` but have no `.await`s inside of them.
   *
   * @default "allow"
   */
  unused_async?: Lint;
  /**
   * Checks for trait method implementations that are declared `async` but have no `.await`s inside of them.
   *
   * @default "allow"
   */
  unused_async_trait_impl?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  unused_collect?: Lint;
  /**
   * Checks for uses of the `enumerate` method where the index is unused (`_`)
   *
   * @default "warn"
   */
  unused_enumerate_index?: Lint;
  /**
   * Detects formatting parameters that have no effect on the output of `format!()`, `println!()` or similar macros.
   *
   * @default "warn"
   */
  unused_format_specs?: Lint;
  /**
   * Checks for unused written/read amount.
   *
   * @default "deny"
   */
  unused_io_amount?: Lint;
  /**
   * Checks for the creation of a `peekable` iterator that is never `.peek()`ed
   *
   * @default "allow"
   */
  unused_peekable?: Lint;
  /**
   * Checks for calls to `Result::ok()` without using the returned `Option`.
   *
   * @default "allow"
   */
  unused_result_ok?: Lint;
  /**
   * Detects cases where a whole-number literal float is being rounded, using the `floor`, `ceil`, or `round` methods.
   *
   * @default "allow"
   */
  unused_rounding?: Lint;
  /**
   * Checks methods that contain a `self` argument but don't use it
   *
   * @default "allow"
   */
  unused_self?: Lint;
  /**
   * Checks for `use Trait` where the Trait is only used for its methods and not referenced by a path directly.
   *
   * @default "allow"
   */
  unused_trait_names?: Lint;
  /**
   * Checks for unit (`()`) expressions that can be removed.
   *
   * @default "warn"
   */
  unused_unit?: Lint;
  /**
   * Warns if hexadecimal or binary literals are not grouped by nibble or byte.
   *
   * @default "warn"
   */
  unusual_byte_groupings?: Lint;
  /**
   * Checks for functions of type `Result` that contain `expect()` or `unwrap()`
   *
   * @default "allow"
   */
  unwrap_in_result?: Lint;
  /**
   * Checks for usages of the following functions with an argument that constructs a default value (e.g., `Default::default` or `String::new`):
   *
   * @default "warn"
   */
  unwrap_or_default?: Lint;
  /**
   * Checks for `.unwrap()` or `.unwrap_err()` calls on `Result`s and `.unwrap()` call on `Option`s.
   *
   * @default "allow"
   */
  unwrap_used?: Lint;
  /**
   * Checks for fully capitalized names and optionally names containing a capitalized acronym.
   *
   * @default "warn"
   */
  upper_case_acronyms?: Lint;
  /**
   * Checks for usage of `Debug` formatting. The purpose of this lint is to catch debugging remnants.
   *
   * @default "allow"
   */
  use_debug?: Lint;
  /**
   * Checks for unnecessary repetition of structure name when a replacement with `Self` is applicable.
   *
   * @default "allow"
   */
  use_self?: Lint;
  /**
   * Checks for the use of bindings with a single leading underscore.
   *
   * @default "allow"
   */
  used_underscore_binding?: Lint;
  /**
   * Checks for the use of item with a single leading underscore.
   *
   * @default "allow"
   */
  used_underscore_items?: Lint;
  /**
   * Checks for usage of `.as_ref()` or `.as_mut()` where the types before and after the call are the same.
   *
   * @default "warn"
   */
  useless_asref?: Lint;
  /**
   * Checks for `extern crate` and `use` items annotated with lint attributes.
   *
   * @default "deny"
   */
  useless_attribute?: Lint;
  /**
   * Detects format!-style macros (e.g. `format!`, `println!`, `write!`) where an argument is passed with an explicit `&` but the value is already a reference, resulting in a double reference (e.g. `&&T`).
   *
   * @default "warn"
   */
  useless_borrows_in_formatting?: Lint;
  /**
   * Checks that the `concat!` macro has at least two arguments.
   *
   * @default "warn"
   */
  useless_concat?: Lint;
  /**
   * Checks for `Into`, `TryInto`, `From`, `TryFrom`, or `IntoIter` calls which uselessly convert to the same type.
   *
   * @default "warn"
   */
  useless_conversion?: Lint;
  /**
   * Checks for the use of `format!("string literal with no argument")` and `format!("{}", foo)` where `foo` is a string.
   *
   * @default "warn"
   */
  useless_format?: Lint;
  /**
   * Checks for variable declarations immediately followed by a conditional affectation.
   *
   * @default "allow"
   */
  useless_let_if_seq?: Lint;
  /**
   * Checks for `NonZero*::new_unchecked()` being used in a `const` context.
   *
   * @default "warn"
   */
  useless_nonzero_new_unchecked?: Lint;
  /**
   * Checks for transmutes to the original type of the object and transmutes that could be a cast.
   *
   * @default "warn"
   */
  useless_transmute?: Lint;
  /**
   * Checks for usage of `vec![..]` when using `[..]` would be possible.
   *
   * @default "warn"
   */
  useless_vec?: Lint;
  /**
   * Checks for usage of `Vec >` where T: Sized anywhere in the code. Check the Box documentation for more information.
   *
   * @default "warn"
   */
  vec_box?: Lint;
  /**
   * Checks for calls to `push` immediately after creating a new `Vec`.
   *
   * @default "warn"
   */
  vec_init_then_push?: Lint;
  /**
   * Finds occurrences of `Vec::resize(0, an_int)`
   *
   * @default "deny"
   */
  vec_resize_to_zero?: Lint;
  /**
   * Checks for bit masks that can be replaced by a call to `trailing_zeros`
   *
   * @default "allow"
   */
  verbose_bit_mask?: Lint;
  /**
   * Checks for usage of File::read_to_end and File::read_to_string.
   *
   * @default "allow"
   */
  verbose_file_reads?: Lint;
  /**
   * This lint warns when volatile load/store operations (`write_volatile`/`read_volatile`) are applied to composite types.
   *
   * @default "allow"
   */
  volatile_composites?: Lint;
  /**
   * Checks for usage of `waker.clone().wake()`
   *
   * @default "warn"
   */
  waker_clone_wake?: Lint;
  /**
   * Checks for while loops comparing floating point values.
   *
   * @default "allow"
   */
  while_float?: Lint;
  /**
   * Checks whether variables used within while loop condition can be (and are) mutated in the body.
   *
   * @default "deny"
   */
  while_immutable_condition?: Lint;
  /**
   * Detects `loop + match` combinations that are easier written as a `while let` loop.
   *
   * @default "warn"
   */
  while_let_loop?: Lint;
  /**
   * Checks for `while let` expressions on iterators.
   *
   * @default "warn"
   */
  while_let_on_iterator?: Lint;
  /**
   * Checks for wildcard dependencies in the `Cargo.toml`.
   *
   * @default "allow"
   */
  wildcard_dependencies?: Lint;
  /**
   * Checks for wildcard enum matches using `_`.
   *
   * @default "allow"
   */
  wildcard_enum_match_arm?: Lint;
  /**
   * Checks for wildcard imports `use _::*`.
   *
   * @default "allow"
   */
  wildcard_imports?: Lint;
  /**
   * Checks for wildcard pattern used with others patterns in same match arm.
   *
   * @default "warn"
   */
  wildcard_in_or_patterns?: Lint;
  /**
   * Checks for calls to `with_capacity(0)` on standard library collections and types.
   *
   * @default "allow"
   */
  with_capacity_zero?: Lint;
  /**
   * This lint warns about the use of literals as `write!`/`writeln!` args.
   *
   * @default "warn"
   */
  write_literal?: Lint;
  /**
   * This lint warns when you use `write!()` with a format string that ends in a newline.
   *
   * @default "warn"
   */
  write_with_newline?: Lint;
  /**
   * This lint warns when you use `writeln!(buf, "")` to print a newline.
   *
   * @default "warn"
   */
  writeln_empty_string?: Lint;
  /**
   * Nothing. This lint has been deprecated
   * @deprecated
   */
  wrong_pub_self_convention?: Lint;
  /**
   * Checks for methods with certain name prefixes or suffixes, and which do not adhere to standard conventions regarding how `self` is taken. The actual rules are:
   *
   * @default "warn"
   */
  wrong_self_convention?: Lint;
  /**
   * Checks for transmutes that can't ever be correct on any architecture.
   *
   * @default "deny"
   */
  wrong_transmute?: Lint;
  /**
   * Checks for `0.0 / 0.0`.
   *
   * @default "warn"
   */
  zero_divided_by_zero?: Lint;
  /**
   * Warns if an integral constant literal starts with `0`.
   *
   * @default "warn"
   */
  zero_prefixed_literal?: Lint;
  /**
   * Catch casts from `0` to some pointer type
   *
   * @default "warn"
   */
  zero_ptr?: Lint;
  /**
   * Checks for array or vec initializations which contain an expression with side effects, but which have a repeat count of zero.
   *
   * @default "warn"
   */
  zero_repeat_side_effects?: Lint;
  /**
   * Checks for maps with zero-sized value types anywhere in the code.
   *
   * @default "allow"
   */
  zero_sized_map_values?: Lint;
  /**
   * Looks for code that spawns a process but never calls `wait()` on the child.
   *
   * @default "warn"
   */
  zombie_processes?: Lint;
  /**
   * Checks for `offset(_)`, `wrapping_`{`add`, `sub`}, etc. on raw pointers to zero-sized types
   *
   * @default "deny"
   */
  zst_offset?: Lint;
  [k: string]: Lint | undefined;
}
/**
 * Lint settings for Cargo individual lints and lint groups.
 */
export interface CargoLints {
  /**
   * Checks if `hint-mostly-unused` is being applied to all dependencies.
   *
   * @default "warn"
   */
  blanket_hint_mostly_unused?: CargoLintsCargoLint;
  /**
   * Checks for dependency version requirements that do not explicitly specify a full `major.minor.patch` version requirement.
   *
   * @default "allow"
   */
  implicit_minimum_version_req?: CargoLintsCargoLint;
  /**
   * Checks for unknown lints in the `[lints.cargo]` table.
   *
   * @default "warn"
   */
  unknown_lints?: CargoLintsCargoLint;
  /**
   * Code that does something simple but in a complex way.
   *
   * @default "warn"
   */
  complexity?: CargoLintsCargoLint;
  /**
   * Code that is outright wrong or useless.
   *
   * @default "deny"
   */
  correctness?: CargoLintsCargoLint;
  /**
   * New lints that are still under development.
   *
   * @default "allow"
   */
  nursery?: CargoLintsCargoLint;
  /**
   * Lints which are rather strict or have occasional false positives.
   *
   * @default "allow"
   */
  pedantic?: CargoLintsCargoLint;
  /**
   * Code that can be written to run faster.
   *
   * @default "warn"
   */
  perf?: CargoLintsCargoLint;
  /**
   * Lints which prevent the use of Cargo features.
   *
   * @default "allow"
   */
  restriction?: CargoLintsCargoLint;
  /**
   * Code that should be written in a more idiomatic way.
   *
   * @default "warn"
   */
  style?: CargoLintsCargoLint;
  /**
   * Code that is most likely wrong or useless.
   *
   * @default "warn"
   */
  suspicious?: CargoLintsCargoLint;
  [k: string]: CargoLintsCargoLint | undefined;
}
export interface CargoLintsCargoDetailedLint {
  /**
   * Specify the lint level for a lint or lint group.
   */
  level?: LintLevel;
  /**
   * The priority that controls which lints or lint groups override other lint groups. Lower (particularly negative) numbers have lower priority, being overridden by higher numbers, and show up first on the command-line to tools like rustc.
   */
  priority?: number;
  [k: string]: unknown | undefined;
}
/**
 * The `[workspace]` table in `Cargo.toml` defines which packages are members of
 * the workspace:
 *
 * ```toml
 * [workspace]
 * members = ["member1", "path/to/member2", "crates/*"]
 * exclude = ["crates/foo", "path/to/other"]
 * ```
 *
 * An empty `[workspace]` table can be used with a `[package]` to conveniently
 * create a workspace with the package and all of its path dependencies.
 *
 * All [`path` dependencies](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#specifying-path-dependencies) residing in the workspace directory automatically
 * become members. Additional members can be listed with the `members` key, which
 * should be an array of strings containing directories with `Cargo.toml` files.
 *
 * The `members` list also supports [globs](https://docs.rs/glob/0.3.0/glob/struct.Pattern.html) to match multiple paths, using
 * typical filename glob patterns like `*` and `?`.
 *
 * The `exclude` key can be used to prevent paths from being included in a
 * workspace. This can be useful if some path dependencies aren't desired to be
 * in the workspace at all, or using a glob pattern and you want to remove a
 * directory.
 *
 * An empty `[workspace]` table can be used with a `[package]` to conveniently
 * create a workspace with the package and all of its path dependencies.
 */
export interface Workspace {
  /**
   * The `workspace.package` table is where you define keys that can be
   * inherited by members of a workspace. These keys can be inherited by
   * defining them in the member package with `{key}.workspace = true`.
   *
   * Keys that are supported:
   *
   * |                |                 |
   * |----------------|-----------------|
   * | `authors`      | `categories`    |
   * | `description`  | `documentation` |
   * | `edition`      | `exclude`       |
   * | `homepage`     | `include`       |
   * | `keywords`     | `license`       |
   * | `license-file` | `publish`       |
   * | `readme`       | `repository`    |
   * | `rust-version` | `version`       |
   *
   * - `license-file` and `readme` are relative to the workspace root
   * - `include` and `exclude` are relative to your package root
   *
   * Example:
   * ```toml
   * # [PROJECT_DIR]/Cargo.toml
   * [workspace]
   * members = ["bar"]
   *
   * [workspace.package]
   * version = "1.2.3"
   * authors = ["Nice Folks"]
   * description = "A short description of my package"
   * documentation = "https://example.com/bar"
   * ```
   *
   * ```toml
   * # [PROJECT_DIR]/bar/Cargo.toml
   * [package]
   * name = "bar"
   * version.workspace = true
   * authors.workspace = true
   * description.workspace = true
   * documentation.workspace = true
   * ```
   */
  package?: {
    /**
     * @default "0.1.0"
     */
    version?: SemanticVersion;
    authors?: Authors;
    edition?: Edition;
    'rust-version'?: RustVersion;
    description?: Description;
    documentation?: Documentation;
    readme?: Readme;
    homepage?: Homepage;
    repository?: Repository;
    license?: License;
    'license-file'?: LicenseFile;
    keywords?: Keywords;
    categories?: Categories;
    exclude?: Exclude;
    include?: Include;
    publish?: Publish;
    [k: string]: unknown | undefined;
  };
  resolver?: Resolver;
  /**
   * All [`path` dependencies] residing in the workspace directory automatically
   * become members. Additional members can be listed with the `members` key, which
   * should be an array of strings containing directories with `Cargo.toml` files.
   *
   * The `members` list also supports [globs] to match multiple paths, using
   * typical filename glob patterns like `*` and `?`.
   *
   * Items: All [`path` dependencies] residing in the workspace directory automatically
   * become members. Additional members can be listed with the `members` key, which
   * should be an array of strings containing directories with `Cargo.toml` files.
   *
   * The `members` list also supports [globs] to match multiple paths, using
   * typical filename glob patterns like `*` and `?`.
   */
  members?: string[];
  /**
   * The `exclude` key can be used to prevent paths from being included in a
   * workspace. This can be useful if some path dependencies aren't desired to be
   * in the workspace at all, or using a glob pattern and you want to remove a
   * directory.
   *
   * Items: The `exclude` key can be used to prevent paths from being included in a
   * workspace. This can be useful if some path dependencies aren't desired to be
   * in the workspace at all, or using a glob pattern and you want to remove a
   * directory.
   */
  exclude?: string[];
  /**
   * The optional `default-members` key can be specified to set the members to
   * operate on when in the workspace root and the package selection flags are not
   * used:
   *
   * ```toml
   * [workspace]
   * members = ["path/to/member1", "path/to/member2", "path/to/member3/*"]
   * default-members = ["path/to/member2", "path/to/member3/foo"]
   * ```
   *
   * When specified, `default-members` must expand to a subset of `members`.
   *
   * Items: The optional `default-members` key can be specified to set the members to
   * operate on when in the workspace root and the package selection flags are not
   * used:
   *
   * ```toml
   * [workspace]
   * members = ["path/to/member1", "path/to/member2", "path/to/member3/*"]
   * default-members = ["path/to/member2", "path/to/member3/foo"]
   * ```
   *
   * When specified, `default-members` must expand to a subset of `members`.
   */
  'default-members'?: string[];
  /**
   * The `workspace.dependencies` table is where you define dependencies to be
   * inherited by members of a workspace.
   *
   * Specifying a workspace dependency is similar to [package dependencies](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html) except:
   * - Dependencies from this table cannot be declared as `optional`
   * - [`features`][features] declared in this table are additive with the `features` from `[dependencies]`
   *
   * You can then [inherit the workspace dependency as a package dependency](https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html#inheriting-a-dependency-from-a-workspace)
   *
   * Example:
   * ```toml
   * # [PROJECT_DIR]/Cargo.toml
   * [workspace]
   * members = ["bar"]
   *
   * [workspace.dependencies]
   * cc = "1.0.73"
   * rand = "0.8.5"
   * regex = { version = "1.6.0", default-features = false, features = ["std"] }
   * ```
   *
   * ```toml
   * # [PROJECT_DIR]/bar/Cargo.toml
   * [package]
   * name = "bar"
   * version = "0.2.0"
   *
   * [dependencies]
   * regex = { workspace = true, features = ["unicode"] }
   *
   * [build-dependencies]
   * cc.workspace = true
   *
   * [dev-dependencies]
   * rand.workspace = true
   * ```
   */
  dependencies?: {
    [k: string]: Dependency | undefined;
  };
  /**
   * The `workspace.lints` table is where you define lint configuration to be inherited by members of a workspace.
   */
  lints?: Lints;
  /**
   * The `workspace.metadata` table is ignored by Cargo and will not be warned
   * about. This section can be used for tools that would like to store workspace
   * configuration in `Cargo.toml`. For example:
   *
   * ```toml
   * [workspace]
   * members = ["member1", "member2"]
   *
   * [workspace.metadata.webcontents]
   * root = "path/to/webproject"
   * tool = ["npm", "run", "build"]
   * # ...
   * ```
   *
   * There is a similar set of tables at the package level at
   * `package.metadata`. While cargo does not specify a
   * format for the content of either of these tables, it is suggested that
   * external tools may wish to use them in a consistent fashion, such as referring
   * to the data in `workspace.metadata` if data is missing from `package.metadata`,
   * if that makes sense for the tool in question.
   *
   */
  metadata?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Profiles provide a way to alter the compiler settings, influencing things like optimizations and debugging symbols.
 *
 * Cargo has 4 built-in profiles: dev, release, test, and bench. It automatically chooses the profile based on which command is being run, the package and target that is being built, and command-line flags like --release.
 */
export interface Profiles {
  bench?: ProfileWithBuildOverride;
  dev?: ProfileWithBuildOverride;
  release?: ProfileWithBuildOverride;
  test?: ProfileWithBuildOverride;
  [k: string]: ProfileWithBuildOverride | undefined;
}
export interface ProfileWithBuildOverride {
  inherits?: Inherits;
  'opt-level'?: OptimizationLevel;
  debug?: DebugLevel;
  'split-debuginfo'?: SplitDebuginfo;
  strip?: Strip;
  'debug-assertions'?: DebugAssertions;
  'overflow-checks'?: OverflowChecks;
  lto?: Lto;
  panic?: Panic;
  incremental?: Incremental;
  'codegen-units'?: CodegenUnits;
  rpath?: Rpath;
  package?: ProfilePackageOverrides;
  'build-override'?: Profile;
  [k: string]: unknown | undefined;
}
/**
 * Package-specific overrides.
 *
 * The package name is a [Package ID Spec](https://doc.rust-lang.org/cargo/reference/pkgid-spec.html), so you can
 * target individual versions of a package with syntax such as `[profile.dev.package."foo:2.1.0"]`.
 */
export interface ProfilePackageOverrides {
  [k: string]: Profile | undefined;
}
export interface Profile {
  inherits?: Inherits;
  'opt-level'?: OptimizationLevel;
  debug?: DebugLevel;
  'split-debuginfo'?: SplitDebuginfo;
  strip?: Strip;
  'debug-assertions'?: DebugAssertions;
  'overflow-checks'?: OverflowChecks;
  lto?: Lto;
  panic?: Panic;
  incremental?: Incremental;
  'codegen-units'?: CodegenUnits;
  rpath?: Rpath;
  package?: ProfilePackageOverrides;
  'dir-name'?: string;
  [k: string]: unknown | undefined;
}
export interface OverrideTheDependencyOnCratesIo {
  [k: string]: Dependency | undefined;
}
