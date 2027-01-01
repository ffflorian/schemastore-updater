/* eslint-disable */

export type Lint = LintLevel | DetailedLint;
/**
 * Specify the [lint level](https://doc.rust-lang.org/rustc/lints/levels.html) for a lint or lint group.
 */
export type LintLevel = 'forbid' | 'deny' | 'warn' | 'allow';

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
