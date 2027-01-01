# AGENTS Guide

This file explains how coding agents should work in this repository.

## General

### Approach

- Think before acting. Read existing files before writing code.
- Be concise in output but thorough in reasoning.
- Prefer editing over rewriting whole files.
- Do not re-read files you have already read.
- Test your code before declaring done.
- No sycophantic openers or closing fluff.
- Keep solutions simple and direct.
- User instructions always override this file.

### Output

- Return code first. Explanation after, only if non-obvious.
- No inline prose. Use comments sparingly - only where logic is unclear.
- No boilerplate unless explicitly requested.

### Code Rules

- Simplest working solution. No over-engineering.
- No abstractions for single-use operations.
- No speculative features or "you might also want..."
- Read the file before modifying it. Never edit blind.
- No docstrings or type annotations on code not being changed.
- No error handling for scenarios that cannot happen.
- Three similar lines is better than a premature abstraction.

### Review Rules

- State the bug. Show the fix. Stop.
- No suggestions beyond the scope of the review.
- No compliments on the code before or after the review.

### Debugging Rules

- Never speculate about a bug without reading the relevant code first.
- State what you found, where, and the fix. One pass.
- If cause is unclear: say so. Do not guess.

### Simple Formatting

- No em dashes, smart quotes, or decorative Unicode symbols.
- Plain hyphens and straight quotes only.
- Natural language characters (accented letters, CJK, etc.) are fine when the content requires them.
- Code output must be copy-paste safe.

## Mission

Maintain and evolve a TypeScript CLI that:

1. Pulls JSON schemas from SchemaStore (or a local source directory).
2. Converts schemas to TypeScript definitions.
3. Publishes output as one npm package folder per schema under `schemas/`.
4. Tracks generated declaration hashes in `schema-lock.json`.

## Repository Structure

- `src/cli.ts`: CLI entrypoint using Commander.
- `src/updater.ts`: core generation workflow.
- `src/publisher.ts`: npm publishing workflow for generated schema packages.
- `src/hash.ts`: hashing helpers.
- `src/totp.ts`: TOTP code generation for npm 2FA.
- `src/types.ts`: shared TS interfaces.
- `tests/updater.test.ts`: vitest integration tests for generation behavior.
- `tests/publisher.test.ts`: vitest coverage for package publishing behavior.
- `schemas/`: generated per-schema package folders (kept in repo).
- `.cache/schemastore/`: local clone cache of SchemaStore.
- `schema-lock.json`: lock file with per-schema source and generated hashes.
- `publish-errors.log`: per-run publish failure log.
- `update-summary.md`: generated markdown summary of schema update results (used for PR bodies, gitignored).
- `publish-summary.md`: generated markdown summary of publish results (used for PR bodies, gitignored).
- `.github/workflows/lint_test_build.yml`: main CI for lint/test/build/release
- `.github/workflows/publish_generated_packages.yml`: publishing workflow for generated npm packages.
- `.github/workflows/yarn_update.yml`: scheduled yarn version maintenance.
- `.github/workflows/weekly_schema_update.yml`: weekly automated schema refresh PR.
- `.github/workflows/force_regenerate_schemas.yml`: manual workflow to force-regenerate all schemas.

## Output Contract (Per Schema)

Each generated schema package must contain:

1. `index.d.ts`
2. `README.md`
3. `package.json`
4. `LICENSE` (copied from repository root `LICENSE`)

`index.d.ts` must begin with:

- `/* eslint-disable */`

## Versioning Rules for Generated Schema Packages

- Read existing version from the generated schema package `package.json`.
- On regeneration, apply a **patch** bump via `semver`. With `--major`, apply a **major** bump instead. Use it only when a generator upgrade changes the generated types in a breaking way (e.g. `json-schema-to-typescript` 16 to 18), never for regular updates.
- When regeneration produces an identical `index.d.ts`, keep the version, the package files and the `published` flag. Only `sourceSha256` is updated.
- If package does not exist or version is invalid, start at `1.0.0`.

## Update Workflow Rules

- Preferred command for real updates: `yarn update`.
- For local smoke tests: `yarn update --source-dir <dir>` where `<dir>` contains `src/schemas/json`.
- To regenerate a single schema: `yarn update --schema <id>` (e.g. `yarn update --schema package`).
  - The `--schema` option always regenerates — it bypasses the hash-based skip check so errors are surfaced even when the source hasn't changed.
  - All other `schema-lock.json` entries are preserved; only the targeted entry is updated.
- To force-regenerate all schemas ignoring source hash matches: `yarn update --force` (add `--major` for breaking generator changes).
- Schemas that cannot be converted or fail type-check are skipped; errors are written to stderr and to `schemagenerator.log`.
- When a schema fails to build (conversion error or type-check failure), its **previous** `schema-lock.json` entry is preserved unchanged. The lock file must never silently drop entries for schemas that already had a valid generated package.
- When a schema is removed from SchemaStore upstream, its previous `schema-lock.json` entry is kept as long as its generated package still exists under `schemas/`. Otherwise the publisher treats the orphaned package as unpublished and fails with "cannot publish over the previously published versions" on every run.
- `updateSchemas()` returns `UpdateStats` which includes `generatedSchemas` and `failedSchemas` arrays listing the schema IDs that were updated or failed.
- `updateSchemas()` writes `update-summary.md` with a markdown summary of results (used by workflow PR bodies).
- Non-publishable schema IDs must be blocklisted and always skipped during generation and publishing.
- Source of truth for the non-publishable blocklist is `schema-blocklist.json`.
- Current non-publishable blocklist includes: `cheatsheets`.
- The repository also runs a weekly GitHub Actions workflow that opens a PR with refreshed generated schema packages.

## GitHub Actions Automation

- Release publishing is handled inside `.github/workflows/lint_test_build.yml` via `yarn release` (semantic-release).
  - Runs on every push to `main` as part of the CI job.
  - Configuration lives in `.releaserc.json`; uses commit-analyzer, release-notes-generator (conventionalcommits preset, so release notes list all commit types, not only feat/fix), changelog, github (PR/issue commenting disabled), and git plugins.
  - The git plugin commits updated `package.json` and `CHANGELOG.md` back to `main` with a `chore(release): <version> [skip ci]` message.
  - Requires `GITHUB_TOKEN` (GitHub release + git push).
- Weekly schema refresh is defined in `.github/workflows/weekly_schema_update.yml`.
  - Runs `yarn update`, then validates with `yarn check` and `yarn test`.
  - Changes are proposed via an automated pull request instead of pushing directly to the default branch.
  - PR body is dynamically composed from static header text plus `update-summary.md` (listing updated and failed schemas).
  - If generation behavior changes, make sure this workflow still matches the required validation steps and committed outputs.
- Force regeneration is defined in `.github/workflows/force_regenerate_schemas.yml`.
  - `workflow_dispatch` only — never scheduled.
  - Runs `yarn update --force` (plus `--major` when the `major` input is checked), then validates with `yarn check` and `yarn test`.
  - Opens a PR on branch `chore/force-regenerate-schemas` with the result.
  - PR body is dynamically composed from static header text plus `update-summary.md`.
  - Use this when the generation pipeline itself changes (e.g. new post-processing steps) and all schemas need to be rebuilt.
- npm publishing is defined in `.github/workflows/publish_generated_packages.yml`.
- Publishing runs only on pushes to the default branch.
- Publishing is additionally gated to commits whose message starts with `chore(schemas): weekly schema update`.
- CI publishing uses `yarn publish:schemas`, which runs `npm stage publish` (not `npm publish`) per package.
- Authentication is npm OIDC Trusted Publishing (workflow has `permissions: id-token: write`); no npm token is stored or needed for packages that already have a Trusted Publisher configured on npmjs.com.
- An `NPM_TOKEN` secret exists as a fallback for packages that already exist on npm but have no Trusted Publisher configured yet. It is only used when the OIDC-only attempt fails, and it can never bypass 2FA since `npm stage publish` never requires 2FA regardless of auth method.
- `npm stage publish` cannot create a package for the first time - it 404s for any schema that has never been published before, regardless of OIDC or token auth. A schema's very first version must still be published directly (`npm publish`, not staged) before it exists on npm; `yarn bootstrap:new-packages` then configures the Trusted Publisher automatically (see below) so this pipeline can pick up future versions. CI failures for brand-new schemas are expected until the first publish happens, not an infra fix.
- Brand-new schemas are bootstrapped with `yarn bootstrap:new-packages` (`bootstrapNewPackages()` in `src/publisher.ts`), but **only from a maintainer's own terminal, never from CI**. It scans every non-blocklisted, not-yet-`published` schema package, checks the public registry directly (no auth needed) to tell brand-new packages apart from existing ones with just a pending new version, and for each true first-ever-publish candidate runs `npm login --auth-type=web` once, unless `npm whoami` shows an existing session (printing a browser login URL - open it on any device, a phone works fine, and approve with 2FA/passkey), then a plain `npm publish` per candidate with stdio inherited from the calling terminal.
  - This cannot be automated in CI: an account with 2FA required for publish (which is required going forward - see below) challenges the publish action itself with a one-time password (`EOTP`), and `npm publish` only resolves that challenge interactively (a real TTY). In a non-TTY environment it just prints the challenge and exits.
  - We tried reimplementing npm's own `authUrl`/`doneUrl` web-OTP polling protocol from a wrapping script (multiple attempts, including authenticating the poll as the logged-in session) and it never got past a bare `404` on `doneUrl`. This is not unique to this repo: `changesets/changesets#1773` is an open, unimplemented feature request for exactly this (non-interactive web-OTP for WebAuthn/passkey accounts), and npm's own CLI (`lib/utils/auth.js`) explicitly skips attempting this poll at all when stdin/stdout aren't a TTY. Do not re-attempt CI-side OTP polling without new evidence it's actually solvable.
  - npm has no PyPI-style "pending trusted publisher" (registering OIDC trust for a package that doesn't exist yet) - namespace-wide trusted publishing to fix this is on npm's own roadmap but not shipped. Until it ships, a brand-new package's first version always needs one interactive, human-approved `npm publish`, run locally.
  - Each successful bootstrap is marked `published: true` immediately so the normal staged-publish step doesn't re-attempt the same version. Existing packages with just a pending new version are left untouched for that step to stage as usual.
  - Immediately after each successful `npm publish`, `bootstrapNewPackages()` calls `configureNpmTrustedPublisher()`, which runs `npm trust github <package> --allow-stage-publish --repo ffflorian/schemastore-updater --file publish_generated_packages.yml --yes` (granting CI's OIDC identity `npm stage publish` only, never a direct `npm publish`) and then `npm access set mfa=publish <package>` (disallowing token-based publish entirely, so only the trusted workflow or an interactive, 2FA-authenticated `npm publish` can publish this package from here on).
  - Those two npm commands and the bootstrap `npm publish` may each challenge for an OTP. When run locally from a terminal (never when `CI` is set), `promptForTotpSecret()` asks once for the npm TOTP secret (hidden input) and `generateTotp()` in `src/totp.ts` generates a fresh code for every command. The secret must only be kept in memory: never write it to disk, log it or pass it to child processes. Leaving it empty keeps npm's own interactive prompt (same `spawnNpmWithInheritedStdio` pattern as login/publish), which passkeys need. Setting the `NPM_OTP_COMMAND` environment variable to a shell command that prints a fresh OTP to stdout (e.g. wrapping a local TOTP CLI) supplies `--otp=<code>` instead and skips the secret prompt; it is invoked separately before each of the three commands.
  - If `configureNpmTrustedPublisher()` fails, the package is still recorded as bootstrapped/published (that part already happened and can't be undone) - a warning is printed telling the maintainer to configure the Trusted Publisher and "Require two-factor authentication and disallow tokens" manually on npmjs.com instead. This must never roll back `published: true` or otherwise be treated as a publish failure.
- Every staged version requires a maintainer to separately approve it with 2FA on npmjs.com (or `npm stage approve`) before it becomes publicly installable. This is intentional, not a bug.
- `yarn approve:staged` (`approveStagedPackages()` in `src/publisher.ts`) approves staged versions in bulk, but **only from a maintainer's own terminal, never from CI**. CI must never hold the 2FA secret, otherwise a compromised workflow could publish on its own.
  - It only approves versions that exactly match the name and version in `schemas/<id>/package.json`. Everything else is listed as ignored.
  - One-time passwords come from the same sources as for `yarn bootstrap:new-packages` (see above).
  - It stops after three consecutive failures so a broken OTP command or a rate limit does not send hundreds of bad codes. Running it again resumes, since approved versions are no longer staged.
- A package's npm Trusted Publisher configuration must permit the `--allow-stage-publish` action for CI's `npm stage publish` calls to succeed.
- `yarn publish:schemas` must skip schema packages whose matching `schema-lock.json` entry already has `published: true` (meaning "already staged or published" - see the `LockEntry.published` doc-comment in `src/types.ts`).
- The publish step must continue through per-package failures so successful publishes still update lock state.
- After publish attempts, the workflow opens a pull request with the updated `schema-lock.json` so published/staged flags stay in sync with git history, then marks the job as failed when publish attempts had errors.
- The publish PR body is dynamically composed from static header text plus `publish-summary.md` (listing published and failed packages).
- `publishGeneratedPackages()` returns `PublishStats` which includes `publishedPackages` and `failedPackages` arrays listing the package labels.
- `publishGeneratedPackages()` writes `publish-summary.md` with a markdown summary of results (used by the publish workflow PR body).
- Publish failures should be logged to `publish-errors.log`, but publishing must continue for the remaining packages.
- When OIDC staging fails and the `NPM_TOKEN` fallback fails too, both errors are thrown together as an `AggregateError` and `publish-errors.log` lists each of them, so the OIDC cause is never hidden behind the fallback's error.

## Tooling and Commands

Use yarn only.

- Install deps: `yarn install`
- Build: `yarn build`
- Type-check: `yarn check`
- Lint: `yarn lint`
- Auto-fix: `yarn fix`
- Tests: `yarn test`
- Test watch: `yarn test:watch`
- Publish generated schema packages: `yarn publish:schemas`
- Dry-run publish: `yarn publish:schemas:dry-run`
- Approve staged versions (run locally only, never in CI): `yarn approve:staged`
- Bootstrap brand-new schema packages (run locally only, never in CI): `yarn bootstrap:new-packages`
- Run semantic-release: `yarn release`

## Writing Conventions

- Always use `yarn`, never `npm`, `pnpm`, or other package manager commands.
- Always write `yarn` in lowercase.
- Always write `vite` in lowercase.
- Always write `git` in lowercase.
- When joining only literal path segments, prefer `path.join('a/b/c')` over `path.join('a', 'b', 'c')`.
- Do not use dynamic imports in the middle of functions when the module can be imported at the top of the file.
- Prefer `for (const entry of entries)` loops over `await Promise.all(entries.map(...))` for recursive directory walking in this repository.
- Follow the repository code style.
- Run `yarn fix:other` for formatting changes.

## Testing Expectations for Code Changes

When touching generation logic (`src/updater.ts`), publishing logic (`src/publisher.ts`), or CLI behavior:

1. Update/add tests in `tests/updater.test.ts`.
2. Update/add tests in `tests/publisher.test.ts` when publishing behavior changes.
3. Run `yarn test`.
4. Run `yarn check`.
5. Always run `yarn fix` afterwards to remove linting and formatting issues.
6. Run `yarn lint`.

## Safety and Consistency Guidelines

- Do not manually edit generated files in `schemas/` unless intentionally regenerating.
- Preserve lockfile semantics in `schema-lock.json`.
- Keep Node compatibility at `>=22.19` (required by `json-schema-to-typescript` 18).
- Keep code ESM (`"type": "module"`, NodeNext TS settings).
- Keep command behavior idempotent for unchanged schemas.
- Always accept new workspace changes made by the user between requests and adapt to them instead of reverting them.

## Post-Processing Pipeline for Generated Declarations

After `compile` produces a `.d.ts` string, one post-processing step runs before writing to disk:

1. **`deduplicateGeneratedTypes`** — `json-schema-to-typescript` sometimes emits `TypeName`, `TypeName1` … `TypeNameN` for the same sub-schema used multiple times (see [issue #1402](https://github.com/ffflorian/schemastore-updater/issues/1402)). This function removes the numbered duplicates and replaces all references with the base name.
   - Uses the TypeScript compiler API (`ts.createSourceFile`) to parse type alias **and** interface declarations and compare their bodies.
   - Bodies are compared comment-free (`ts.createPrinter({removeComments: true})`), so declarations that differ only in their generated `This interface was referenced by ...` provenance notes still count as duplicates.
   - A `TypeNameN` is only treated as a generated variant when a declaration named `TypeName` also exists. Names like `LVDSConnectorUsage2` come straight from the schema and must be left alone.
   - Duplicates are merged into `TypeName` when its body is identical, otherwise into the lowest numbered variant of the family. The latter covers `CoreRule1` ... `CoreRule8`, which are identical to each other but not to `CoreRule`.
   - Renaming runs to a fixed point, because declarations that only differed in references to just-merged types become duplicates themselves.

Pipeline order: `deduplicateGeneratedTypes(await compileFromFile(schemaFilePath, ...))`.

### Union complexity (TS2590)

`json-schema-to-typescript` 16.0.0 multiplied the output for `anyOf` / `oneOf` next to a `type` array until TypeScript rejected it with `TS2590: Expression produces a union type that is too complex to represent` (`stylelintrc`, and `package` through its `$ref`). This is fixed upstream since 17.0.0 ([bcherny/json-schema-to-typescript#826](https://github.com/bcherny/json-schema-to-typescript/pull/826)), so the former schema-side workaround `nestCombinatorsBesideTypeArrays` was removed.

- Do not re-add a schema transform or a generated-type simplification pass for this, do not cap recursion depth (the cause was not recursion), and do not pin `json-schema-to-typescript` back to 15.x or 16.x.
- `tests/updater.test.ts` keeps a regression test for it. If it fails after an upgrade, report it upstream.

### Index signature compatibility (TS2411)

Index signature compatibility (TS2411: `Property 'x' of type 'T | undefined' is not assignable to 'string' index type 'T'`) is handled by `json-schema-to-typescript` itself since 16.0.0. We pass `strictIndexSignatures: true`, which appends `| undefined` to every generated index signature, and 16.0.0 additionally widens index signatures to cover their optional sibling properties ([bcherny/json-schema-to-typescript#704](https://github.com/bcherny/json-schema-to-typescript/pull/704), fixes #671). The former manual `fixIndexSignatureCompatibility` post-processing pass was a no-op given `strictIndexSignatures: true` and was removed with the 16.0.0 upgrade. Do not re-add it. If a TS2411 regression ever reappears, keep `strictIndexSignatures: true` set and fix the generator, not a post-processing patch.

## Type-Checking Generated Declarations

`typeCheckSingleFile` in `src/updater.ts` type-checks each generated `.tmp.d.ts` before it is renamed to the final `index.d.ts`.

Key compiler options:

- `skipDefaultLibCheck: true` — skips only the default lib files, **not** the file under test. Do **not** use `skipLibCheck: true` — that skips all `.d.ts` files and silently passes broken generated declarations.
- No `strict: true` — `strictNullChecks` (part of strict) makes optional properties compatible with non-`undefined` index signatures, which would suppress the TS2411 class of errors, so the type check would stop catching them if a generator regression ever slipped one through.

## PR Body Generation Pattern

All three automation workflows (weekly update, force regenerate, publish) follow the same pattern for PR bodies:

1. The core function (`updateSchemas` or `publishGeneratedPackages`) writes a markdown summary file (`update-summary.md` or `publish-summary.md`) with structured results.
2. The workflow composes the full PR body by echoing static header text and appending the summary file contents into a `pr-body.md` file.
3. The `peter-evans/create-pull-request` action uses `body-path: pr-body.md` to read the PR body from the file.

Summary files are gitignored and only exist during the workflow run. When modifying update or publish logic, ensure the summary files are still written with accurate content.

## Common Pitfalls

- Assuming SchemaStore default branch is `main`: avoid hardcoded branch names.
- Forgetting to copy `LICENSE` into each generated schema package.
- Bumping minor/major versions instead of patch (except with an explicit `--major`).
- Writing README/package templates that break expected format.
- Using `skipLibCheck: true` in `typeCheckSingleFile` — this skips all `.d.ts` files and makes the type check a no-op for the generated file.
- Adding `strict: true` to `typeCheckSingleFile` — `strictNullChecks` suppresses the TS2411 class of errors that the type check exists to catch.
- Re-adding a `fixIndexSignatureCompatibility` post-processing pass — TS2411 is handled by `json-schema-to-typescript` 16.0.0 plus `strictIndexSignatures: true`; the manual pass is a no-op and was removed.
- Re-adding CI-side automation for the brand-new-package OTP challenge (polling `doneUrl`, storing a 2FA-bypass token, etc.) — see the note under GitHub Actions Automation. Confirmed unworkable for non-interactive callers; `yarn bootstrap:new-packages` must be run locally by a maintainer.

## If You Add New Features

- Keep the generator deterministic where possible.
- Extend tests before/with implementation.
- Update root `README.md` when behavior or commands change.
- Always update `AGENTS.md` **and** `CLAUDE.md` when user feedback adds or changes repository rules.
