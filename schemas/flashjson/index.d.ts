/* eslint-disable */

/**
 * A FlashJson type written after `as`, or a parameterized form such as `array<int32>`, `range<0, 120>`, `decimal<18>`. Unknown names fail with 'unknown type'.
 * https://flashjson.mintlify.site/en/syntax/types
 */
export type FlashjsonTypeName = string;
export type EndianMode = 'little' | 'big';
export type TargetArch = '64bit' | '32bit' | 'wasm';
export type UnicodeNorm = 'off' | 'nfc' | 'nfd' | 'nfkc';
export type DuplicateKeys = 'deny' | 'overwrite' | 'firstkey';
/**
 * Positive integer, or the string `off` for unlimited.
 * https://flashjson.mintlify.site/en/syntax/directives
 */
export type LimitOrOff = number | 'off';
export type BidiPolicy = 'keys_only' | 'reject_all' | 'allow';
/**
 * `@type.NAME = type` — define a type alias (e.g. `@type.Port = int32 and range<1, 65535>`).
 * https://flashjson.mintlify.site/en/syntax/types
 *
 * This interface was referenced by `FlashJsonDocument`'s JSON-Schema definition
 * via the `patternProperty` "^@type\.[A-Za-z_][A-Za-z0-9_]*$".
 */
export type FlashjsonTypeExpression = string;

/**
 * JSON Schema for FlashJson documents and configs. FlashJson is a JSON superset: directives (`@strict`, `@profile.*`), typed values (`as int32`), units (`3000ms`), tagged strings (`sha256"..."`), anchors, and `.jsonbin`. JSON files cannot express every text-form construct; this schema validates the JSON encoding (directive keys, typed fields, and the type catalog) so editors show red squiggles, completions, and hover docs. Full syntax: https://flashjson.mintlify.site
 * https://flashjson.mintlify.site/en/syntax/directives
 */
export interface FlashJsonDocument {
  /**
   * JSON Schema URL. Use https://www.schemastore.org/flashjson.json for this schema.
   */
  $schema?: string;
  $id?: string;
  as?: FlashjsonTypeName;
  /**
   * Active type profile. Default is `full`.
   * https://flashjson.mintlify.site/en/syntax/types
   */
  profile?: 'core' | 'full' | 'sec' | 'ml';
  /**
   * `@strict` — every value needs a type annotation (`value as type`). Cannot combine with `@no-as-any`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@strict'?: boolean;
  /**
   * `@no-as-any` — reject `as any`. Cannot combine with `@strict`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@no-as-any'?: boolean;
  /**
   * `@warn_only` — downgrade errors to warnings.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@warn_only'?: boolean;
  /**
   * `@binparse` — lower the document to the binary form on load.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@binparse'?: boolean;
  /**
   * `@strict_interop` — strict interoperability bundle. Requires `@profile.sec`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@strict_interop'?: boolean;
  /**
   * `@compat.json` — accept plain JSON only (no comments, units, or `as`).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compat.json'?: boolean;
  /**
   * `@compat.json5` — accept the JSON5 surface.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compat.json5'?: boolean;
  /**
   * `@profile.core` — only core types.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@profile.core'?: boolean;
  /**
   * `@profile.full` — all non-sec/ml types (default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@profile.full'?: boolean;
  /**
   * `@profile.sec` — enable security types and directives.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@profile.sec'?: boolean;
  /**
   * `@profile.ml` — enable matrix/tensor/ML types.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@profile.ml'?: boolean;
  /**
   * Active profile (`core` | `full` | `sec` | `ml`).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@profile'?: 'core' | 'full' | 'sec' | 'ml';
  /**
   * `@allow_comments` — allow `//` and `/* * /` (off by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_comments'?: boolean;
  /**
   * `@deny_comments` — turn comments back off.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@deny_comments'?: boolean;
  /**
   * `@allow_multiline_str` — multiline strings (on by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_multiline_str'?: boolean;
  /**
   * `@allow_raw_str` — `r"..."` (on by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_raw_str'?: boolean;
  /**
   * `@allow_num_sep` — `1_000` (on by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_num_sep'?: boolean;
  /**
   * `@allow_hex_bin_oct` — `0xFF`, `0b1010`, `0o10` (on by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_hex_bin_oct'?: boolean;
  /**
   * `@allow_unquoted_keys` — `{a: 1}` (off by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_unquoted_keys'?: boolean;
  /**
   * `@allow_single_quotes` — `'...'` (off by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_single_quotes'?: boolean;
  /**
   * `@allow_nan` — allow `NaN` (off by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_nan'?: boolean;
  /**
   * `@allow_inf` — allow `Infinity` (off by default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_inf'?: boolean;
  /**
   * `@normalize_neg_zero` — `-0` becomes `0`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@normalize_neg_zero'?: boolean;
  /**
   * `@trailing_comma.true` — allow trailing commas.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@trailing_comma.true'?: boolean;
  /**
   * Out-of-range numeric handling.
   * https://flashjson.mintlify.site/en/syntax/literals
   */
  '@overflow'?: 'reject' | 'clamp' | 'promote' | 'wrap';
  /**
   * `@overflow.reject` — error (default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@overflow.reject'?: boolean;
  /**
   * `@overflow.clamp`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@overflow.clamp'?: boolean;
  /**
   * `@overflow.promote`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@overflow.promote'?: boolean;
  /**
   * `@overflow.wrap`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@overflow.wrap'?: boolean;
  /**
   * Decimal rounding.
   * https://flashjson.mintlify.site/en/syntax/literals
   */
  '@rounding'?: 'half-up' | 'half-even' | 'ceil' | 'floor' | 'reject';
  '@endian'?: EndianMode;
  /**
   * `@endian.little`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@endian.little'?: boolean;
  /**
   * `@endian.big`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@endian.big'?: boolean;
  '@target_arch'?: TargetArch;
  /**
   * `@units.strict` — reject unknown units after numbers (`3000ms`, `16GiB`).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@units.strict'?: boolean;
  /**
   * Text encoding policy.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@encoding'?: 'utf8' | 'utf8-strict' | 'utf8-printable' | 'ascii';
  /**
   * `@encoding.utf8` (default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@encoding.utf8'?: boolean;
  /**
   * `@encoding.utf8-strict`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@encoding.utf8-strict'?: boolean;
  /**
   * Reject a BOM.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@encoding.utf8-strict.bom.reject'?: boolean;
  /**
   * Drop a BOM on read.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@encoding.utf8-strict.bom.deleteuse'?: boolean;
  /**
   * Reject control characters.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@encoding.utf8-printable'?: boolean;
  /**
   * ASCII only.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@encoding.ascii'?: boolean;
  '@unicode_norm'?: UnicodeNorm;
  /**
   * Minimal escaping.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@escape_policy.canonical_decode'?: boolean;
  /**
   * Drop redundant escapes.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@escape_policy.no_redundant'?: boolean;
  '@duplicate_keys'?: DuplicateKeys;
  /**
   * Error on duplicate keys (default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@duplicate_keys.deny'?: boolean;
  /**
   * Last key wins.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@duplicate_keys.overwrite'?: boolean;
  /**
   * First key wins.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@duplicate_keys.firstkey'?: boolean;
  /**
   * Case-sensitive keys (default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@key_case.sensitive'?: boolean;
  /**
   * Reject keys differing only by case (Sec).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@key_case.insensitive_deny'?: boolean;
  /**
   * Nesting limit. Default 64. `@max_depth` / `off`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@max_depth'?: number | 'off';
  /**
   * Document size limit. Default 10MiB. Integer bytes, a unit string (`10MiB`), or `off`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@max_size'?: number | string;
  '@max_array_len'?: LimitOrOff;
  '@max_string_len'?: LimitOrOff;
  /**
   * Max alias chase depth. Default 4.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@max_anchor_depth'?: number;
  /**
   * Max alias expansions. Default 128.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@max_alias_expansions'?: number;
  /**
   * Cap for `..=` range expansion. Default 65536.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@max_range_elems'?: number;
  /**
   * Reject keys such as `__proto__`. Requires `@profile.sec`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@ban_proto_keys.true'?: boolean;
  /**
   * Reject bidirectional controls. Requires `@profile.sec`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@ban_bidi_controls.true'?: boolean;
  '@bidi_policy'?: BidiPolicy;
  /**
   * Mask `secret` values in logs. Requires `@profile.sec`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@redact_secrets'?: boolean;
  /**
   * Canonicalize per RFC 8785 JCS. Requires `@profile.sec`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@canonical.jcs'?: boolean;
  /**
   * Reject lone surrogates.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@unpaired_surrogate.reject'?: boolean;
  /**
   * Replace lone surrogates with U+FFFD.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@unpaired_surrogate.replace_fffd'?: boolean;
  /**
   * Isolated map semantics (Sec).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@map_semantics.isolated'?: boolean;
  /**
   * Host-object map semantics (Sec).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@map_semantics.host_object'?: boolean;
  /**
   * Require container types (Sec).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@require.container_types.true'?: boolean;
  /**
   * Require explicit null (Sec).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@require.explicit_null.true'?: boolean;
  /**
   * `@import "file.json"` — include another file.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@import'?: string | string[];
  /**
   * `@version.1.2.3` — document version.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@version'?: string;
  /**
   * `@language.ja` — document language (BCP 47).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@language'?: string;
  /**
   * Read newline-delimited JSON.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@stream.ndjson'?: boolean;
  /**
   * Read an RFC 7464 JSON text sequence.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@stream.json_seq'?: boolean;
  /**
   * `@diff` plus a `patch` object (`set`, `del`, `append`).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@diff'?: boolean;
  /**
   * `.jsonbin` compression.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compress'?: 'auto' | 'none' | 'zstd' | 'lz4' | 'deflate';
  /**
   * Try all codecs; keep the shortest (default).
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compress.auto'?: boolean;
  /**
   * Uncompressed payload.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compress.none'?: boolean;
  /**
   * Pin zstd.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compress.zstd'?: boolean;
  /**
   * Pin LZ4.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compress.lz4'?: boolean;
  /**
   * Pin deflate.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@compress.deflate'?: boolean;
  /**
   * Allow the `immutable` modifier.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@can_immutable'?: boolean;
  /**
   * Avoid copies where possible.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@zero_copy'?: boolean;
  /**
   * Permit `$env("NAME")`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  '@allow_env'?: boolean;
  /**
   * `patch { set, del, append }` used with `@diff`.
   * https://flashjson.mintlify.site/en/syntax/directives
   */
  patch?: {
    set?: {
      [k: string]: unknown | undefined;
    };
    del?: string[];
    append?: {
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * Optional map of field name → typed field. Used when this JSON file is a FlashJson schema/config rather than raw data.
   * https://flashjson.mintlify.site/en/syntax/types
   */
  properties?: {
    [k: string]: TypedField | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * JSON encoding of a typed FlashJson field: set `as` to the type name. Editors validate the type name and show its meaning.
 * https://flashjson.mintlify.site/en/syntax/types
 */
export interface TypedField {
  as: FlashjsonTypeName;
  value?: JsonValue;
  /**
   * Extra constraints chained with `and` (`range`, `len`, `match`, ...).
   * https://flashjson.mintlify.site/en/syntax/types
   */
  and?: string | string[];
  /**
   * `range<lo, hi>`.
   * https://flashjson.mintlify.site/en/syntax/types
   *
   * @minItems 2
   * @maxItems 2
   */
  range?: [number, number];
  /**
   * `len<n>`.
   * https://flashjson.mintlify.site/en/syntax/types
   */
  len?: number;
  /**
   * `match<regex>`.
   * https://flashjson.mintlify.site/en/syntax/types
   */
  match?: string;
  /**
   * `enum<A, B, ...>`.
   * https://flashjson.mintlify.site/en/syntax/types
   *
   * @minItems 1
   */
  enum?: [unknown, ...unknown[]];
  /**
   * `const<value>`.
   * https://flashjson.mintlify.site/en/syntax/types
   */
  const?: {
    [k: string]: unknown | undefined;
  };
  /**
   * Document comment (`///` in FlashJson text).
   */
  doc?: string;
  [k: string]: unknown | undefined;
}
/**
 * Any JSON value (FlashJson JSON subset).
 */
export interface JsonValue {
  [k: string]: unknown | undefined;
}
