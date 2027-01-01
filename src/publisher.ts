import {execFile, spawn} from 'node:child_process';
import {access, mkdtemp, readdir, readFile, rm, writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createInterface} from 'node:readline/promises';
import {Writable} from 'node:stream';
import {promisify} from 'node:util';

import type {ApproveStats, BootstrapStats, LockEntry, PublishStats, SchemaLockFile} from './types.js';

import {isNonPublishableSchemaId, loadNonPublishableSchemaIds} from './non-publishable-schemas.js';
import {generateTotp} from './totp.js';

const execFileAsync = promisify(execFile);
const DEFAULT_PUBLISH_LOG_FILE = 'publish-errors.log';
const MAX_CONSECUTIVE_APPROVE_FAILURES = 3;
const NPM_OTP_COMMAND_ENV_VAR = 'NPM_OTP_COMMAND';
const NPM_REGISTRY_CHECK_TIMEOUT_MS = 10_000;
const NPM_REGISTRY_URL = 'https://registry.npmjs.org/';
const PUBLISH_SUMMARY_FILE_NAME = 'publish-summary.md';
const TRUSTED_PUBLISHER_REPO = 'ffflorian/schemastore-updater';
const TRUSTED_PUBLISHER_WORKFLOW_FILENAME = 'publish_generated_packages.yml';

// Only ever kept in memory, never written to disk or passed to child processes.
let totpSecret: string | undefined;

interface ApproveOptions {
  approvePackage?: (stageId: string) => Promise<void>;
  dryRun?: boolean;
  listStagedPackages?: () => Promise<StagedPackage[]>;
  loginToNpm?: () => Promise<void>;
}

interface BootstrapOptions {
  checkPackageExists?: (packageName: string) => Promise<boolean>;
  configureTrustedPublisher?: (packageName: string) => Promise<void>;
  loginToNpm?: () => Promise<void>;
  publishNewPackage?: (packageDirectory: string) => Promise<void>;
  schemasDir?: string;
}

interface PackageManifest {
  name?: string;
  version?: string;
}

interface PublishOptions {
  dryRun?: boolean;
  logFilePath?: string;
  publishPackage?: (packageDirectory: string) => Promise<void>;
  schemasDir?: string;
}

interface StagedPackage {
  id: string;
  packageName: string;
  version: string;
}

export async function approveStagedPackages(options: ApproveOptions = {}): Promise<ApproveStats> {
  const projectRoot = process.cwd();
  const dryRun = options.dryRun ?? false;
  const approvePackage = options.approvePackage ?? approveStagedPackage;
  const listStagedPackages = options.listStagedPackages ?? listStagedPackagesOnNpm;
  const loginToNpm = options.loginToNpm ?? loginToNpmWithBrowser;
  const nonPublishableSchemaIds = await loadNonPublishableSchemaIds(projectRoot);
  const stats: ApproveStats = {
    approved: 0,
    approvedPackages: [],
    dryRun,
    failed: 0,
    failedPackages: [],
    ignoredPackages: [],
    remaining: 0,
  };

  await loginToNpm();

  const candidates: StagedPackage[] = [];
  for (const stagedPackage of await listStagedPackages()) {
    const schemaName = stagedPackage.packageName.replace('@schemastore/', '');
    const packageJsonPath = path.join(projectRoot, 'schemas', schemaName, 'package.json');
    const packageManifest = (await exists(packageJsonPath)) ? await readPackageManifest(packageJsonPath) : {};

    if (
      packageManifest.name === stagedPackage.packageName &&
      packageManifest.version === stagedPackage.version &&
      !isNonPublishableSchemaId(schemaName, nonPublishableSchemaIds)
    ) {
      candidates.push(stagedPackage);
    } else {
      stats.ignoredPackages.push(`${stagedPackage.packageName}@${stagedPackage.version}`);
    }
  }

  if (!dryRun && candidates.length > 0) {
    await promptForTotpSecret();
  }

  let consecutiveFailures = 0;

  for (const [index, {id, packageName, version}] of candidates.entries()) {
    const packageLabel = `${packageName}@${version}`;
    process.stdout.write(`✅ Approving (${index + 1}/${candidates.length}): ${packageLabel} ... `);

    if (dryRun) {
      stats.approved += 1;
      stats.approvedPackages.push(packageLabel);
      process.stdout.write('dry run\n');
      continue;
    }

    try {
      await approvePackage(id);
      stats.approved += 1;
      stats.approvedPackages.push(packageLabel);
      consecutiveFailures = 0;
      process.stdout.write('done\n');
    } catch (error) {
      stats.failed += 1;
      stats.failedPackages.push(packageLabel);
      consecutiveFailures += 1;
      process.stdout.write('failed\n');
      console.error(error instanceof Error ? (error.stack ?? error.message) : String(error));

      // Most likely a wrong OTP or a rate limit, do not keep sending bad codes.
      if (consecutiveFailures === MAX_CONSECUTIVE_APPROVE_FAILURES) {
        stats.remaining = candidates.length - index - 1;
        break;
      }
    }
  }

  return stats;
}

export async function bootstrapNewPackages(options: BootstrapOptions = {}): Promise<BootstrapStats> {
  const projectRoot = process.cwd();
  const schemasDirectory = options.schemasDir ? path.resolve(options.schemasDir) : path.join(projectRoot, 'schemas');
  const checkPackageExists = options.checkPackageExists ?? packageExistsOnNpm;
  const configureTrustedPublisher = options.configureTrustedPublisher ?? configureNpmTrustedPublisher;
  const loginToNpm = options.loginToNpm ?? loginToNpmWithBrowser;
  const publishNewPackage = options.publishNewPackage ?? publishNewPackageDirectory;
  const lockFilePath = path.join(projectRoot, 'schema-lock.json');

  const schemasDirectoryExists = await exists(schemasDirectory);
  if (!schemasDirectoryExists) {
    throw new Error(`Schemas directory not found: ${schemasDirectory}`);
  }

  const directoryEntries = await readdir(schemasDirectory, {withFileTypes: true});
  const packageDirectories = directoryEntries
    .filter(directoryEntry => directoryEntry.isDirectory())
    .map(directoryEntry => path.join(schemasDirectory, directoryEntry.name))
    .sort((leftPath, rightPath) => leftPath.localeCompare(rightPath));

  const lockFile = await loadLockFile(lockFilePath);
  const nonPublishableSchemaIds = await loadNonPublishableSchemaIds(projectRoot);
  const stats: BootstrapStats = {
    attempted: 0,
    bootstrapped: 0,
    bootstrappedPackages: [],
    failed: 0,
    failedPackages: [],
    skippedAlreadyExists: 0,
  };

  const candidates: Array<{packageDirectory: string; packageLabel: string; packageName: string}> = [];

  for (const packageDirectory of packageDirectories) {
    const packageJsonPath = path.join(packageDirectory, 'package.json');
    if (!(await exists(packageJsonPath))) {
      continue;
    }

    const schemaName = path.basename(packageDirectory);
    if (isNonPublishableSchemaId(schemaName, nonPublishableSchemaIds)) {
      continue;
    }

    const matchingLockEntry = findLockEntryForPackage(lockFile, packageDirectory, projectRoot);
    if (matchingLockEntry?.published) {
      continue;
    }

    const packageManifest = await readPackageManifest(packageJsonPath);
    const packageLabel = formatPackageLabel(packageManifest, schemaName);
    const packageName = packageManifest.name ?? `@schemastore/${schemaName}`;

    process.stdout.write(`🔍 Checking ${packageLabel} on npm ... `);

    let alreadyExists: boolean;
    try {
      alreadyExists = await checkPackageExists(packageName);
    } catch (error) {
      stats.failed += 1;
      stats.failedPackages.push(packageLabel);
      process.stdout.write('failed\n');
      console.error(error instanceof Error ? (error.stack ?? error.message) : String(error));
      continue;
    }

    if (alreadyExists) {
      // Already exists on npm - just a pending new version, not a first-ever
      // publish. Leave it for the normal staged-publish pipeline to handle.
      stats.skippedAlreadyExists += 1;
      process.stdout.write('already exists\n');
      continue;
    }

    process.stdout.write('not found, will bootstrap\n');
    candidates.push({packageDirectory, packageLabel, packageName});
  }

  if (candidates.length === 0) {
    return stats;
  }

  // A single browser-based login covers every candidate below - `npm publish`
  // does not fall back to a web login from a fully unauthenticated state on
  // its own, only `npm login` does, so login has to happen as its own step.
  process.stdout.write('🔑 Logging in to npm - watch for a login URL to open on your phone ... ');
  await loginToNpm();
  process.stdout.write('done\n');
  await promptForTotpSecret();

  for (const {packageDirectory, packageLabel, packageName} of candidates) {
    stats.attempted += 1;
    process.stdout.write(`🌱 Bootstrapping ${packageLabel} ... `);

    try {
      await publishNewPackage(packageDirectory);
      markPackageAsPublished(lockFile, packageDirectory, projectRoot);
      await writeLockFile(lockFilePath, lockFile);
      stats.bootstrapped += 1;
      stats.bootstrappedPackages.push(packageLabel);
      process.stdout.write('done\n');
    } catch (error) {
      stats.failed += 1;
      stats.failedPackages.push(packageLabel);
      process.stdout.write('failed\n');
      console.error(error instanceof Error ? (error.stack ?? error.message) : String(error));
      continue;
    }

    process.stdout.write(`🔒 Configuring npm trusted publisher for ${packageLabel} ... `);
    try {
      await configureTrustedPublisher(packageName);
      process.stdout.write('done\n');
    } catch (error) {
      process.stdout.write('failed\n');
      console.error(
        `⚠️  Published ${packageLabel} but automatic trusted-publisher setup failed - configure it manually on npmjs.com (package Settings → Trusted Publisher, and Settings → Publishing access → "Require two-factor authentication and disallow tokens"):`
      );
      console.error(error instanceof Error ? (error.stack ?? error.message) : String(error));
    }
  }

  return stats;
}

export async function publishGeneratedPackages(options: PublishOptions = {}): Promise<PublishStats> {
  const projectRoot = process.cwd();
  const dryRun = options.dryRun ?? false;
  const schemasDirectory = options.schemasDir ? path.resolve(options.schemasDir) : path.join(projectRoot, 'schemas');
  const logFilePath = options.logFilePath
    ? path.resolve(options.logFilePath)
    : path.join(projectRoot, DEFAULT_PUBLISH_LOG_FILE);
  const summaryFilePath = path.join(projectRoot, PUBLISH_SUMMARY_FILE_NAME);
  const publishPackage = options.publishPackage ?? stagePackageDirectory;
  const lockFilePath = path.join(projectRoot, 'schema-lock.json');

  const schemasDirectoryExists = await exists(schemasDirectory);
  if (!schemasDirectoryExists) {
    throw new Error(`Schemas directory not found: ${schemasDirectory}`);
  }

  const directoryEntries = await readdir(schemasDirectory, {withFileTypes: true});
  const packageDirectories = directoryEntries
    .filter(directoryEntry => directoryEntry.isDirectory())
    .map(directoryEntry => path.join(schemasDirectory, directoryEntry.name))
    .sort((leftPath, rightPath) => leftPath.localeCompare(rightPath));

  const errorMessages: string[] = [];
  const lockFile = await loadLockFile(lockFilePath);
  const nonPublishableSchemaIds = await loadNonPublishableSchemaIds(projectRoot);
  const stats: PublishStats = {
    attempted: 0,
    dryRun,
    failed: 0,
    failedPackages: [],
    logFilePath: path.relative(projectRoot, logFilePath),
    published: 0,
    publishedPackages: [],
    skipped: 0,
  };

  await writePublishLog(logFilePath, errorMessages);

  console.info(`🚀 schemastore-updater will now publish ${packageDirectories.length} packages ...`);

  for (const packageDirectory of packageDirectories) {
    const packageJsonPath = path.join(packageDirectory, 'package.json');
    if (!(await exists(packageJsonPath))) {
      stats.skipped += 1;
      await writePublishLog(logFilePath, errorMessages);
      continue;
    }

    const schemaName = path.basename(packageDirectory);

    if (isNonPublishableSchemaId(schemaName, nonPublishableSchemaIds)) {
      stats.skipped += 1;
      process.stdout.write(`⏭️ Publishing: @schemastore/${schemaName} ... skipped (non-publishable)\n`);
      await writePublishLog(logFilePath, errorMessages);
      continue;
    }

    const packageManifest = await readPackageManifest(packageJsonPath);

    process.stdout.write(`⏭️ Publishing: @schemastore/${schemaName}@${packageManifest.version ?? 'unknown'} ... `);

    const matchingLockEntry = findLockEntryForPackage(lockFile, packageDirectory, projectRoot);
    if (matchingLockEntry?.published) {
      stats.skipped += 1;
      process.stdout.write('skipped (already published)\n');
      await writePublishLog(logFilePath, errorMessages);
      continue;
    }

    const packageLabel = formatPackageLabel(packageManifest, schemaName);

    stats.attempted += 1;

    try {
      if (dryRun) {
        stats.published += 1;
        stats.publishedPackages.push(packageLabel);
        process.stdout.write(`dry run\n`);
        continue;
      }

      await publishPackage(packageDirectory);
      stats.published += 1;
      stats.publishedPackages.push(packageLabel);
      markPackageAsPublished(lockFile, packageDirectory, projectRoot);
      await writeLockFile(lockFilePath, lockFile);
      process.stdout.write(`done\n`);
    } catch (error) {
      stats.failed += 1;
      stats.failedPackages.push(packageLabel);
      process.stdout.write(`failed\n`);
      errorMessages.push(formatPublishError(packageLabel, error));
    }

    await writePublishLog(logFilePath, errorMessages);
  }

  await writeFile(summaryFilePath, createPublishSummary(stats), 'utf-8');

  return stats;
}

async function approveStagedPackage(stageId: string): Promise<void> {
  await spawnNpmWithInheritedStdio([
    'stage',
    'approve',
    stageId,
    '--registry',
    NPM_REGISTRY_URL,
    ...(await getNpmOtpArgs()),
  ]);
}

// Grants CI's OIDC identity (see .github/workflows/publish_generated_packages.yml)
// only `npm stage publish`, never a direct `npm publish` - every automated
// version still needs a maintainer's 2FA approval. Disabling token-based
// publish afterward means this package can no longer be published with a
// leaked/long-lived npm token, only via this trusted GitHub Actions workflow
// or an interactive `npm publish` from a maintainer's own account.
async function configureNpmTrustedPublisher(packageName: string): Promise<void> {
  await spawnNpmWithInheritedStdio([
    'trust',
    'github',
    packageName,
    '--allow-stage-publish',
    '--repo',
    TRUSTED_PUBLISHER_REPO,
    '--file',
    TRUSTED_PUBLISHER_WORKFLOW_FILENAME,
    '--registry',
    NPM_REGISTRY_URL,
    '--yes',
    ...(await getNpmOtpArgs()),
  ]);

  await spawnNpmWithInheritedStdio([
    'access',
    'set',
    'mfa=publish',
    packageName,
    '--registry',
    NPM_REGISTRY_URL,
    ...(await getNpmOtpArgs()),
  ]);
}

function createPublishSummary(stats: PublishStats): string {
  const lines: string[] = [
    '## Publish Summary',
    '',
    `- **Attempted:** ${stats.attempted}`,
    `- **Staged (pending 2FA approval):** ${stats.published}`,
    `- **Skipped:** ${stats.skipped}`,
    `- **Failed:** ${stats.failed}`,
  ];

  if (stats.publishedPackages.length > 0) {
    lines.push('', `<details>`);
    lines.push(`<summary><h3>Staged Packages (${stats.publishedPackages.length})</h3></summary>`, '');
    for (const packageLabel of stats.publishedPackages) {
      lines.push(`- \`${packageLabel}\``);
    }
    lines.push('', '</details>');
  }

  if (stats.failedPackages.length > 0) {
    lines.push('', `<details>`);
    lines.push(`<summary><h3>Failed Packages (${stats.failedPackages.length})</h3></summary>`, '');
    for (const packageLabel of stats.failedPackages) {
      lines.push(`- \`${packageLabel}\``);
    }
    lines.push('', '</details>');
  }

  lines.push('');
  return lines.join('\n');
}

async function exists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function findLockEntryForPackage(
  lockFile: SchemaLockFile,
  packageDirectory: string,
  projectRoot: string
): LockEntry | undefined {
  const generatedFile = normalizePath(path.relative(projectRoot, path.join(packageDirectory, 'index.d.ts')));

  return Object.values(lockFile.entries).find(lockEntry => normalizePath(lockEntry.generatedFile) === generatedFile);
}

function formatPackageLabel(packageManifest: PackageManifest, fallbackName: string): string {
  const packageName = packageManifest.name ?? fallbackName;
  const packageVersion = packageManifest.version;

  return packageVersion ? `${packageName}@${packageVersion}` : packageName;
}

function formatPublishError(packageLabel: string, error: unknown): string {
  const formatError = (value: unknown): string =>
    value instanceof Error ? (value.stack ?? value.message) : String(value);
  const errorMessage =
    error instanceof AggregateError
      ? [error.message, ...error.errors.map(formatError)].join('\n\n')
      : formatError(error);
  return `[${new Date().toISOString()}] ${packageLabel}\n${errorMessage}`;
}

// A fresh OTP is generated per npm call (not cached and reused) since each
// code is a one-time value. It comes from NPM_OTP_COMMAND when set, otherwise from
// the TOTP secret entered at startup. Without either, npm falls back to its
// normal interactive terminal prompt (e.g. for passkeys).
async function getNpmOtpArgs(): Promise<string[]> {
  const otpCommand = process.env[NPM_OTP_COMMAND_ENV_VAR];
  if (!otpCommand) {
    return totpSecret ? [`--otp=${generateTotp(totpSecret)}`] : [];
  }

  const {stdout} = await execFileAsync('sh', ['-c', otpCommand]);
  return [`--otp=${stdout.trim()}`];
}

async function listStagedPackagesOnNpm(): Promise<StagedPackage[]> {
  const {stdout} = await execFileAsync('npm', ['stage', 'list', '--json', '--registry', NPM_REGISTRY_URL], {
    maxBuffer: 64 * 1024 * 1024,
  });
  return JSON.parse(stdout) as StagedPackage[];
}

async function loadLockFile(lockFilePath: string): Promise<SchemaLockFile> {
  if (!(await exists(lockFilePath))) {
    return {
      entries: {},
      generatedAt: new Date(0).toISOString(),
      version: 1,
    };
  }

  const content = await readFile(lockFilePath, 'utf-8');
  const parsed = JSON.parse(content) as SchemaLockFile;

  return {
    entries: Object.fromEntries(
      Object.entries(parsed.entries ?? {}).map(([schemaPath, lockEntry]) => [
        schemaPath,
        {
          ...lockEntry,
          published: lockEntry.published ?? false,
        },
      ])
    ) as Record<string, LockEntry>,
    generatedAt: parsed.generatedAt,
    version: 1,
  };
}

async function loginToNpmWithBrowser(): Promise<void> {
  try {
    await execFileAsync('npm', ['whoami', '--registry', NPM_REGISTRY_URL]);
    return;
  } catch {
    // Not logged in yet.
  }

  await spawnNpmWithInheritedStdio(['login', '--auth-type=web', '--registry', NPM_REGISTRY_URL]);
}

function markPackageAsPublished(lockFile: SchemaLockFile, packageDirectory: string, projectRoot: string): void {
  const generatedFile = normalizePath(path.relative(projectRoot, path.join(packageDirectory, 'index.d.ts')));

  for (const lockEntry of Object.values(lockFile.entries)) {
    if (normalizePath(lockEntry.generatedFile) === generatedFile) {
      lockEntry.published = true;
    }
  }
}

function normalizePath(filePath: string): string {
  return filePath.replaceAll('\\', '/');
}

async function packageExistsOnNpm(packageName: string): Promise<boolean> {
  const response = await fetch(`${NPM_REGISTRY_URL}${packageName}`, {
    signal: AbortSignal.timeout(NPM_REGISTRY_CHECK_TIMEOUT_MS),
  });
  return response.ok;
}

// Local runs only: CI must never ask for or hold the 2FA secret.
async function promptForTotpSecret(): Promise<void> {
  if (process.env.CI || !process.stdin.isTTY || process.env[NPM_OTP_COMMAND_ENV_VAR]) {
    return;
  }

  process.stdout.write('🔐 npm TOTP secret (input is hidden, leave empty to let npm prompt): ');
  const hiddenOutput = new Writable({write: (_chunk, _encoding, callback) => callback()});
  const readline = createInterface({input: process.stdin, output: hiddenOutput, terminal: true});
  const answer = (await readline.question('')).trim();
  readline.close();
  process.stdout.write('\n');

  if (answer) {
    generateTotp(answer);
    totpSecret = answer;
  }
}

// `npm publish` only attempts to resolve an OTP/2FA challenge interactively -
// in a non-TTY environment (e.g. CI) it just prints the challenge and exits.
// There is no working way to complete that challenge from a second, wrapping
// process: npm's own web-based OTP flow (required for WebAuthn/passkey
// accounts, since there's no typed code to fall back to) has no known working
// implementation for non-interactive callers - even changesets, the tool
// npm's own CLI cites as the reason it surfaces these URLs at all, has this as
// an open, unimplemented feature request (changesets/changesets#1773).
// Bootstrapping a brand-new package must therefore be run from a real
// terminal by a maintainer, where npm's native OTP/passkey prompt works.
async function publishNewPackageDirectory(packageDirectory: string): Promise<void> {
  await spawnNpmWithInheritedStdio(
    ['publish', '--access', 'public', '--registry', NPM_REGISTRY_URL, ...(await getNpmOtpArgs())],
    {
      cwd: packageDirectory,
    }
  );
}

async function readPackageManifest(packageJsonPath: string): Promise<PackageManifest> {
  const packageJsonContent = await readFile(packageJsonPath, 'utf-8');
  return JSON.parse(packageJsonContent) as PackageManifest;
}

async function runNpmWithTemporaryToken(args: string[], packageDirectory: string, npmToken: string): Promise<void> {
  const configDirectory = await mkdtemp(path.join(os.tmpdir(), 'schemastore-updater-npm-'));
  const userConfigPath = path.join(configDirectory, '.npmrc');

  try {
    await writeFile(userConfigPath, `//registry.npmjs.org/:_authToken=${npmToken}\n`, 'utf-8');
    await execFileAsync('npm', [...args, '--userconfig', userConfigPath], {
      cwd: packageDirectory,
      env: process.env,
    });
  } finally {
    await rm(configDirectory, {force: true, recursive: true});
  }
}

// Same live-streaming rationale as `spawnNpmWithInheritedStdio`, but stderr is
// `execFile` always buffers a child's output for its callback, even when
// asked to inherit stdio, so a live browser-approval URL (npm login) or an
// interactive OTP/passkey prompt (npm publish, run from a real terminal)
// would never reach the terminal while the process is still running and
// waiting for that approval - only `spawn` streams it live.
async function spawnNpmWithInheritedStdio(args: string[], spawnOptions: {cwd?: string} = {}): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const child = spawn('npm', args, {
      cwd: spawnOptions.cwd,
      env: process.env,
      stdio: 'inherit',
    });

    child.on('error', reject);
    child.on('exit', (code, signal) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`npm ${args[0]} exited with code ${code ?? 'null'} (signal ${signal ?? 'none'})`));
      }
    });
  });
}

async function stagePackageDirectory(packageDirectory: string): Promise<void> {
  try {
    await execFileAsync('npm', ['stage', 'publish', '--access', 'public', '--registry', NPM_REGISTRY_URL], {
      cwd: packageDirectory,
      env: process.env,
    });
  } catch (error) {
    // Falls back to a token when OIDC has no trusted publisher for this package yet.
    // This only helps packages that already exist on npm without trust configured -
    // `npm stage publish` cannot create a package for the first time (it 404s), so a
    // schema's very first version must still be published manually by a maintainer
    // before this schema can ever succeed here, staged or not.
    const fallbackToken = process.env.NPM_TOKEN;
    if (!fallbackToken) {
      throw error;
    }

    try {
      await stageWithFallbackToken(packageDirectory, fallbackToken);
    } catch (fallbackError) {
      // Keep the OIDC error, otherwise only the fallback's error ends up in publish-errors.log.
      throw new AggregateError([error, fallbackError], 'OIDC staging and NPM_TOKEN fallback both failed');
    }
  }
}

async function stageWithFallbackToken(packageDirectory: string, npmToken: string): Promise<void> {
  await runNpmWithTemporaryToken(
    ['stage', 'publish', '--access', 'public', '--registry', NPM_REGISTRY_URL],
    packageDirectory,
    npmToken
  );
}

async function writeLockFile(lockFilePath: string, lockFile: SchemaLockFile): Promise<void> {
  await writeFile(lockFilePath, `${JSON.stringify(lockFile, null, 2)}\n`, 'utf-8');
}

async function writePublishLog(logFilePath: string, errorMessages: string[]): Promise<void> {
  const content = errorMessages.length > 0 ? `${errorMessages.join('\n\n')}\n` : 'No publish errors.\n';
  await writeFile(logFilePath, content, 'utf-8');
}
