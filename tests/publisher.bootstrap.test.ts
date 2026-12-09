import {execFile, spawn} from 'node:child_process';
import {EventEmitter} from 'node:events';
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import type {SchemaLockFile} from '../src/types.ts';

import {bootstrapNewPackages} from '../src/publisher.ts';

vi.mock('node:child_process', () => ({
  execFile: vi.fn(),
  spawn: vi.fn(),
}));

const execFileMock = vi.mocked(execFile);
const spawnMock = vi.mocked(spawn);
const fetchMock = vi.fn();
const trackedTempDirectories: string[] = [];
const previousNpmOtpCommand = process.env.NPM_OTP_COMMAND;

vi.stubGlobal('fetch', fetchMock);

type ExecFileCallback = (error: Error | null, result?: {stderr: string; stdout: string}) => void;

function mockExecFile({loggedIn}: {loggedIn: boolean}): void {
  execFileMock.mockImplementation((command, _args, callback) => {
    if (command === 'npm' && !loggedIn) {
      (callback as ExecFileCallback)(new Error('npm whoami exited with code 1'));
    } else {
      (callback as ExecFileCallback)(null, {stderr: '', stdout: command === 'npm' ? 'ffflorian\n' : '123456\n'});
    }
    return {} as ReturnType<typeof execFile>;
  });
}

beforeEach(() => {
  mockExecFile({loggedIn: false});
});

afterEach(async () => {
  execFileMock.mockReset();
  spawnMock.mockReset();
  fetchMock.mockReset();
  if (previousNpmOtpCommand === undefined) {
    delete process.env.NPM_OTP_COMMAND;
  } else {
    process.env.NPM_OTP_COMMAND = previousNpmOtpCommand;
  }

  await Promise.all(trackedTempDirectories.map(tempDirectory => rm(tempDirectory, {force: true, recursive: true})));
  trackedTempDirectories.length = 0;
});

interface SpawnResult {
  code: number;
}

function mockSpawnSequence(results: SpawnResult[]): void {
  let callIndex = 0;
  spawnMock.mockImplementation(() => {
    const result = results[callIndex] ?? {code: 0};
    callIndex += 1;

    const child = new EventEmitter();

    queueMicrotask(() => {
      child.emit('exit', result.code, null);
    });

    return child as ReturnType<typeof spawn>;
  });
}

describe('packageExistsOnNpm / loginToNpmWithBrowser / publishNewPackageDirectory (default bootstrap wiring)', () => {
  it('logs in via browser once, then checks the registry, publishes, and configures a trusted publisher', async () => {
    fetchMock.mockResolvedValue({ok: false});
    mockSpawnSequence([{code: 0}, {code: 0}, {code: 0}, {code: 0}]);

    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () => bootstrapNewPackages());

    expect(stats.bootstrapped).toBe(1);
    expect(fetchMock).toHaveBeenCalledWith('https://registry.npmjs.org/@schemastore/alpha', {
      signal: expect.any(AbortSignal),
    });
    expect(spawnMock).toHaveBeenCalledTimes(4);
    expect(spawnMock).toHaveBeenNthCalledWith(
      1,
      'npm',
      ['login', '--auth-type=web', '--registry', 'https://registry.npmjs.org/'],
      expect.objectContaining({stdio: 'inherit'})
    );
    expect(spawnMock).toHaveBeenNthCalledWith(
      2,
      'npm',
      ['publish', '--access', 'public', '--registry', 'https://registry.npmjs.org/'],
      expect.objectContaining({cwd: expect.stringContaining('alpha'), stdio: 'inherit'})
    );
    expect(spawnMock).toHaveBeenNthCalledWith(
      3,
      'npm',
      [
        'trust',
        'github',
        '@schemastore/alpha',
        '--allow-stage-publish',
        '--repo',
        'ffflorian/schemastore-updater',
        '--file',
        'publish_generated_packages.yml',
        '--registry',
        'https://registry.npmjs.org/',
        '--yes',
      ],
      expect.objectContaining({stdio: 'inherit'})
    );
    expect(spawnMock).toHaveBeenNthCalledWith(
      4,
      'npm',
      ['access', 'set', 'mfa=publish', '@schemastore/alpha', '--registry', 'https://registry.npmjs.org/'],
      expect.objectContaining({stdio: 'inherit'})
    );
    expect(execFileMock).toHaveBeenCalledTimes(1);
    expect(execFileMock).toHaveBeenCalledWith(
      'npm',
      ['whoami', '--registry', 'https://registry.npmjs.org/'],
      expect.any(Function)
    );
  });

  it('skips the browser login when npm whoami shows an existing session', async () => {
    fetchMock.mockResolvedValue({ok: false});
    mockExecFile({loggedIn: true});
    mockSpawnSequence([{code: 0}, {code: 0}, {code: 0}]);

    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () => bootstrapNewPackages());

    expect(stats.bootstrapped).toBe(1);
    expect(spawnMock).toHaveBeenCalledTimes(3);
    expect(spawnMock).toHaveBeenNthCalledWith(
      1,
      'npm',
      ['publish', '--access', 'public', '--registry', 'https://registry.npmjs.org/'],
      expect.objectContaining({cwd: expect.stringContaining('alpha'), stdio: 'inherit'})
    );
  });

  it('includes a one-time password from NPM_OTP_COMMAND when publishing and configuring the trusted publisher', async () => {
    fetchMock.mockResolvedValue({ok: false});
    mockSpawnSequence([{code: 0}, {code: 0}, {code: 0}, {code: 0}]);
    process.env.NPM_OTP_COMMAND = 'totp-cli g florian npm';

    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    await withWorkingDirectory(workspaceDirectory, () => bootstrapNewPackages());

    expect(execFileMock).toHaveBeenCalledTimes(4);
    expect(execFileMock).toHaveBeenNthCalledWith(2, 'sh', ['-c', 'totp-cli g florian npm'], expect.any(Function));
    expect(spawnMock).toHaveBeenNthCalledWith(
      2,
      'npm',
      expect.arrayContaining(['publish', '--otp=123456']),
      expect.objectContaining({stdio: 'inherit'})
    );
    expect(spawnMock).toHaveBeenNthCalledWith(
      3,
      'npm',
      expect.arrayContaining(['--otp=123456']),
      expect.objectContaining({stdio: 'inherit'})
    );
    expect(spawnMock).toHaveBeenNthCalledWith(
      4,
      'npm',
      expect.arrayContaining(['--otp=123456']),
      expect.objectContaining({stdio: 'inherit'})
    );
  });

  it('fails the package when npm publish exits non-zero (e.g. an OTP/passkey challenge it cannot resolve non-interactively)', async () => {
    fetchMock.mockResolvedValue({ok: false});
    mockSpawnSequence([{code: 0}, {code: 1}]);

    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () => bootstrapNewPackages());

    expect(stats).toMatchObject({
      bootstrapped: 0,
      failed: 1,
      failedPackages: ['@schemastore/alpha@1.0.0'],
    });
    expect(execFileMock).toHaveBeenCalledTimes(1);
  });

  it('fails the batch without publishing anything when the npm login itself fails', async () => {
    fetchMock.mockResolvedValue({ok: false});
    mockSpawnSequence([{code: 1}]);

    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    await expect(withWorkingDirectory(workspaceDirectory, () => bootstrapNewPackages())).rejects.toThrow(
      'npm login exited with code 1'
    );
    expect(spawnMock).toHaveBeenCalledTimes(1);
  });

  it('skips publishing when the registry already has the package', async () => {
    fetchMock.mockResolvedValue({ok: true});

    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () => bootstrapNewPackages());

    expect(stats).toMatchObject({attempted: 0, bootstrapped: 0, skippedAlreadyExists: 1});
    expect(spawnMock).not.toHaveBeenCalled();
  });
});

async function createWorkspace(schemaPackageFiles: Record<string, string>): Promise<string> {
  const workspaceDirectory = await mkdtemp(path.join(os.tmpdir(), 'schemastore-updater-bootstrap-tests-'));
  trackedTempDirectories.push(workspaceDirectory);

  await writeFile(path.join(workspaceDirectory, 'schema-blocklist.json'), JSON.stringify([]), 'utf-8');

  const schemasDirectory = path.join(workspaceDirectory, 'schemas');
  const lockFile: SchemaLockFile = {
    entries: {},
    generatedAt: new Date(0).toISOString(),
    version: 1,
  };

  for (const [relativePath, content] of Object.entries(schemaPackageFiles)) {
    const targetPath = path.join(schemasDirectory, relativePath);
    await mkdir(path.dirname(targetPath), {recursive: true});
    await writeFile(targetPath, content, 'utf-8');
  }

  await writeFile(path.join(workspaceDirectory, 'schema-lock.json'), `${JSON.stringify(lockFile, null, 2)}\n`, 'utf-8');

  return workspaceDirectory;
}

async function withWorkingDirectory<T>(targetDirectory: string, action: () => Promise<T>): Promise<T> {
  const previousDirectory = process.cwd();
  process.chdir(targetDirectory);

  try {
    return await action();
  } finally {
    process.chdir(previousDirectory);
  }
}
