import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {afterEach, describe, expect, it, vi} from 'vitest';

import type {SchemaLockFile} from '../src/types.ts';

import {approveStagedPackages, bootstrapNewPackages, publishGeneratedPackages} from '../src/publisher.ts';

const trackedTempDirectories: string[] = [];

afterEach(async () => {
  vi.useRealTimers();
  await Promise.all(trackedTempDirectories.map(tempDirectory => rm(tempDirectory, {force: true, recursive: true})));
  trackedTempDirectories.length = 0;
});

describe('publishGeneratedPackages', () => {
  it('publishes every generated package with a package.json', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '2.0.0'}, null, 2),
      'notes/readme.txt': 'not a package',
    });
    const publishedDirectories: string[] = [];

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      publishGeneratedPackages({
        publishPackage: async packageDirectory => {
          publishedDirectories.push(path.basename(packageDirectory));
        },
      })
    );

    const logFileContent = await readFile(path.join(workspaceDirectory, 'publish-errors.log'), 'utf-8');
    const lockFile = await readLockFile(workspaceDirectory);

    expect(stats).toEqual({
      attempted: 2,
      dryRun: false,
      failed: 0,
      failedPackages: [],
      logFilePath: 'publish-errors.log',
      published: 2,
      publishedPackages: ['@schemastore/alpha@1.0.0', '@schemastore/beta@2.0.0'],
      skipped: 1,
    });
    expect(publishedDirectories).toEqual(['alpha', 'beta']);
    expect(logFileContent).toBe('No publish errors.\n');
    expect(lockFile.entries['alpha.json']?.published).toBe(true);
    expect(lockFile.entries['beta.json']?.published).toBe(true);

    const publishSummary = await readFile(path.join(workspaceDirectory, 'publish-summary.md'), 'utf-8');
    expect(publishSummary).toContain('## Publish Summary');
    expect(publishSummary).toContain('**Staged (pending 2FA approval):** 2');
    expect(publishSummary).toContain('`@schemastore/alpha@1.0.0`');
    expect(publishSummary).toContain('`@schemastore/beta@2.0.0`');
  });

  it('continues publishing remaining packages and writes failures to a log file', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '1.0.1'}, null, 2),
      'gamma/package.json': JSON.stringify({name: '@schemastore/gamma', version: '1.0.2'}, null, 2),
    });
    const publishedDirectories: string[] = [];

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      publishGeneratedPackages({
        publishPackage: async packageDirectory => {
          const packageDirectoryName = path.basename(packageDirectory);
          if (packageDirectoryName === 'beta') {
            throw new Error('publish failed');
          }

          publishedDirectories.push(packageDirectoryName);
        },
      })
    );

    const logFileContent = await readFile(path.join(workspaceDirectory, 'publish-errors.log'), 'utf-8');
    const lockFile = await readLockFile(workspaceDirectory);

    expect(stats).toEqual({
      attempted: 3,
      dryRun: false,
      failed: 1,
      failedPackages: ['@schemastore/beta@1.0.1'],
      logFilePath: 'publish-errors.log',
      published: 2,
      publishedPackages: ['@schemastore/alpha@1.0.0', '@schemastore/gamma@1.0.2'],
      skipped: 0,
    });
    expect(publishedDirectories).toEqual(['alpha', 'gamma']);
    expect(logFileContent).toContain('@schemastore/beta@1.0.1');
    expect(logFileContent).toContain('publish failed');
    expect(lockFile.entries['alpha.json']?.published).toBe(true);
    expect(lockFile.entries['beta.json']?.published).toBe(false);
    expect(lockFile.entries['gamma.json']?.published).toBe(true);
  });

  it('logs every inner error when OIDC staging and the token fallback both fail', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    await withWorkingDirectory(workspaceDirectory, () =>
      publishGeneratedPackages({
        publishPackage: async () => {
          throw new AggregateError(
            [new Error('oidc exchange failed'), new Error('token invalid')],
            'OIDC staging and NPM_TOKEN fallback both failed'
          );
        },
      })
    );

    const logFileContent = await readFile(path.join(workspaceDirectory, 'publish-errors.log'), 'utf-8');

    expect(logFileContent).toContain('OIDC staging and NPM_TOKEN fallback both failed');
    expect(logFileContent).toContain('oidc exchange failed');
    expect(logFileContent).toContain('token invalid');
  });

  it('supports dry-run mode without calling the publish function', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '1.0.1'}, null, 2),
    });
    const publishPackage = vi.fn(async () => {
      throw new Error('should not publish in dry-run mode');
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      publishGeneratedPackages({
        dryRun: true,
        publishPackage,
      })
    );

    const logFileContent = await readFile(path.join(workspaceDirectory, 'publish-errors.log'), 'utf-8');
    const lockFile = await readLockFile(workspaceDirectory);

    expect(stats).toEqual({
      attempted: 2,
      dryRun: true,
      failed: 0,
      failedPackages: [],
      logFilePath: 'publish-errors.log',
      published: 2,
      publishedPackages: ['@schemastore/alpha@1.0.0', '@schemastore/beta@1.0.1'],
      skipped: 0,
    });
    expect(publishPackage).not.toHaveBeenCalled();
    expect(logFileContent).toBe('No publish errors.\n');
    expect(lockFile.entries['alpha.json']?.published).toBe(false);
    expect(lockFile.entries['beta.json']?.published).toBe(false);
  });

  it('skips packages that are already marked as published in schema-lock.json', async () => {
    const workspaceDirectory = await createWorkspace(
      {
        'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
        'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '1.0.1'}, null, 2),
      },
      {
        'alpha.json': true,
      }
    );

    const publishPackage = vi.fn(async (_packageDirectory: string) => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      publishGeneratedPackages({
        publishPackage,
      })
    );

    const lockFile = await readLockFile(workspaceDirectory);

    expect(stats).toEqual({
      attempted: 1,
      dryRun: false,
      failed: 0,
      failedPackages: [],
      logFilePath: 'publish-errors.log',
      published: 1,
      publishedPackages: ['@schemastore/beta@1.0.1'],
      skipped: 1,
    });
    expect(publishPackage).toHaveBeenCalledTimes(1);
    expect(lockFile.entries['alpha.json']?.published).toBe(true);
    expect(lockFile.entries['beta.json']?.published).toBe(true);
  });

  it('always skips non-publishable schemas during publishing', async () => {
    const workspaceDirectory = await createWorkspace({
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '1.0.1'}, null, 2),
      'cheatsheets/package.json': JSON.stringify({name: '@schemastore/cheatsheets', version: '1.0.0'}, null, 2),
    });
    const publishPackage = vi.fn(async (_packageDirectory: string) => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      publishGeneratedPackages({
        publishPackage,
      })
    );

    expect(stats).toEqual({
      attempted: 1,
      dryRun: false,
      failed: 0,
      failedPackages: [],
      logFilePath: 'publish-errors.log',
      published: 1,
      publishedPackages: ['@schemastore/beta@1.0.1'],
      skipped: 1,
    });
    expect(publishPackage).toHaveBeenCalledTimes(1);
  });
});

describe('bootstrapNewPackages', () => {
  it('logs in once via browser then publishes only packages that do not already exist on npm', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '1.0.0'}, null, 2),
    });
    const publishedDirectories: string[] = [];
    const loginToNpm = vi.fn(async () => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      bootstrapNewPackages({
        checkPackageExists: async packageName => packageName === '@schemastore/alpha',
        configureTrustedPublisher: async () => undefined,
        loginToNpm,
        publishNewPackage: async packageDirectory => {
          publishedDirectories.push(path.basename(packageDirectory));
        },
      })
    );

    const lockFile = await readLockFile(workspaceDirectory);

    expect(stats).toEqual({
      attempted: 1,
      bootstrapped: 1,
      bootstrappedPackages: ['@schemastore/beta@1.0.0'],
      failed: 0,
      failedPackages: [],
      skippedAlreadyExists: 1,
    });
    expect(loginToNpm).toHaveBeenCalledTimes(1);
    expect(publishedDirectories).toEqual(['beta']);
    expect(lockFile.entries['alpha.json']?.published).toBe(false);
    expect(lockFile.entries['beta.json']?.published).toBe(true);
  });

  it('continues past a failed bootstrap and records the error', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '1.0.0'}, null, 2),
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      bootstrapNewPackages({
        checkPackageExists: async () => false,
        configureTrustedPublisher: async () => undefined,
        loginToNpm: async () => undefined,
        publishNewPackage: async packageDirectory => {
          if (path.basename(packageDirectory) === 'alpha') {
            throw new Error('publish failed');
          }
        },
      })
    );

    const lockFile = await readLockFile(workspaceDirectory);

    expect(stats).toEqual({
      attempted: 2,
      bootstrapped: 1,
      bootstrappedPackages: ['@schemastore/beta@1.0.0'],
      failed: 1,
      failedPackages: ['@schemastore/alpha@1.0.0'],
      skippedAlreadyExists: 0,
    });
    expect(lockFile.entries['alpha.json']?.published).toBe(false);
    expect(lockFile.entries['beta.json']?.published).toBe(true);
  });

  it('configures a trusted publisher for each newly bootstrapped package', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });
    const configureTrustedPublisher = vi.fn(async (_packageName: string) => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      bootstrapNewPackages({
        checkPackageExists: async () => false,
        configureTrustedPublisher,
        loginToNpm: async () => undefined,
        publishNewPackage: async () => undefined,
      })
    );

    expect(configureTrustedPublisher).toHaveBeenCalledTimes(1);
    expect(configureTrustedPublisher).toHaveBeenCalledWith('@schemastore/alpha');
    expect(stats.bootstrapped).toBe(1);
    expect(stats.bootstrappedPackages).toEqual(['@schemastore/alpha@1.0.0']);
    expect(stats.failed).toBe(0);
  });

  it('still marks a package as bootstrapped when trusted-publisher configuration fails', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      bootstrapNewPackages({
        checkPackageExists: async () => false,
        configureTrustedPublisher: async () => {
          throw new Error('trust config failed');
        },
        loginToNpm: async () => undefined,
        publishNewPackage: async () => undefined,
      })
    );

    const lockFile = await readLockFile(workspaceDirectory);

    expect(stats).toEqual({
      attempted: 1,
      bootstrapped: 1,
      bootstrappedPackages: ['@schemastore/alpha@1.0.0'],
      failed: 0,
      failedPackages: [],
      skippedAlreadyExists: 0,
    });
    expect(lockFile.entries['alpha.json']?.published).toBe(true);
  });

  it('continues checking remaining packages when an existence check fails or times out', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '1.0.0'}, null, 2),
    });
    const loginToNpm = vi.fn(async () => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      bootstrapNewPackages({
        checkPackageExists: async packageName => {
          if (packageName === '@schemastore/alpha') {
            throw new Error('registry request timed out');
          }
          return false;
        },
        configureTrustedPublisher: async () => undefined,
        loginToNpm,
        publishNewPackage: async () => undefined,
      })
    );

    expect(stats).toEqual({
      attempted: 1,
      bootstrapped: 1,
      bootstrappedPackages: ['@schemastore/beta@1.0.0'],
      failed: 1,
      failedPackages: ['@schemastore/alpha@1.0.0'],
      skippedAlreadyExists: 0,
    });
    expect(loginToNpm).toHaveBeenCalledTimes(1);
  });

  it('skips packages already marked as published in schema-lock.json without logging in', async () => {
    const workspaceDirectory = await createWorkspace(
      {
        'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '1.0.0'}, null, 2),
      },
      {
        'alpha.json': true,
      }
    );
    const checkPackageExists = vi.fn(async () => false);
    const loginToNpm = vi.fn(async () => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      bootstrapNewPackages({
        checkPackageExists,
        loginToNpm,
        publishNewPackage: async () => undefined,
      })
    );

    expect(stats).toEqual({
      attempted: 0,
      bootstrapped: 0,
      bootstrappedPackages: [],
      failed: 0,
      failedPackages: [],
      skippedAlreadyExists: 0,
    });
    expect(checkPackageExists).not.toHaveBeenCalled();
    expect(loginToNpm).not.toHaveBeenCalled();
  });

  it('always skips non-publishable schemas', async () => {
    const workspaceDirectory = await createWorkspace({
      'cheatsheets/package.json': JSON.stringify({name: '@schemastore/cheatsheets', version: '1.0.0'}, null, 2),
    });
    const checkPackageExists = vi.fn(async () => false);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      bootstrapNewPackages({
        checkPackageExists,
        publishNewPackage: async () => undefined,
      })
    );

    expect(stats.attempted).toBe(0);
    expect(checkPackageExists).not.toHaveBeenCalled();
  });
});

describe('approveStagedPackages', () => {
  const loginToNpm = async () => undefined;

  it('approves only staged versions that match the current version in schemas', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '2.0.0'}, null, 2),
      'beta/package.json': JSON.stringify({name: '@schemastore/beta', version: '2.0.0'}, null, 2),
      'cheatsheets/package.json': JSON.stringify({name: '@schemastore/cheatsheets', version: '1.0.0'}, null, 2),
    });
    const approvePackage = vi.fn(async () => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      approveStagedPackages({
        approvePackage,
        listStagedPackages: async () => [
          {id: 'id-alpha', packageName: '@schemastore/alpha', version: '2.0.0'},
          {id: 'id-beta-old', packageName: '@schemastore/beta', version: '1.0.1'},
          {id: 'id-cheatsheets', packageName: '@schemastore/cheatsheets', version: '1.0.0'},
          {id: 'id-other', packageName: 'alpha', version: '2.0.0'},
        ],
        loginToNpm,
      })
    );

    expect(approvePackage.mock.calls).toEqual([['id-alpha']]);
    expect(stats).toEqual({
      approved: 1,
      approvedPackages: ['@schemastore/alpha@2.0.0'],
      dryRun: false,
      failed: 0,
      failedPackages: [],
      ignoredPackages: ['@schemastore/beta@1.0.1', '@schemastore/cheatsheets@1.0.0', 'alpha@2.0.0'],
      remaining: 0,
    });
  });

  it('does not approve anything in dry-run mode', async () => {
    const workspaceDirectory = await createWorkspace({
      'alpha/package.json': JSON.stringify({name: '@schemastore/alpha', version: '2.0.0'}, null, 2),
    });
    const approvePackage = vi.fn(async () => undefined);

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      approveStagedPackages({
        approvePackage,
        dryRun: true,
        listStagedPackages: async () => [{id: 'id-alpha', packageName: '@schemastore/alpha', version: '2.0.0'}],
        loginToNpm,
      })
    );

    expect(approvePackage).not.toHaveBeenCalled();
    expect(stats.approvedPackages).toEqual(['@schemastore/alpha@2.0.0']);
  });

  it('continues past single failures but stops after three in a row', async () => {
    const names = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
    const workspaceDirectory = await createWorkspace(
      Object.fromEntries(
        names.map(name => [
          `${name}/package.json`,
          JSON.stringify({name: `@schemastore/${name}`, version: '2.0.0'}, null, 2),
        ])
      )
    );
    const approvePackage = vi.fn(async (stageId: string) => {
      if (stageId !== 'b') {
        throw new Error('EOTP');
      }
    });

    const stats = await withWorkingDirectory(workspaceDirectory, () =>
      approveStagedPackages({
        approvePackage,
        listStagedPackages: async () =>
          names.map(name => ({id: name, packageName: `@schemastore/${name}`, version: '2.0.0'})),
        loginToNpm,
      })
    );

    expect(approvePackage).toHaveBeenCalledTimes(5);
    expect(stats.approved).toBe(1);
    expect(stats.failed).toBe(4);
    expect(stats.remaining).toBe(2);
  });
});

async function createWorkspace(
  schemaPackageFiles: Record<string, string>,
  publishedOverrides: Record<string, boolean> = {}
): Promise<string> {
  const workspaceDirectory = await mkdtemp(path.join(os.tmpdir(), 'schemastore-updater-publish-tests-'));
  trackedTempDirectories.push(workspaceDirectory);

  await writeFile(path.join(workspaceDirectory, 'schema-blocklist.json'), JSON.stringify(['cheatsheets']), 'utf-8');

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

    if (path.basename(targetPath) === 'package.json') {
      const packageDirectory = path.dirname(targetPath);
      const packageName = path.basename(packageDirectory);
      lockFile.entries[`${packageName}.json`] = {
        generatedFile: path.join('schemas', packageName, 'index.d.ts'),
        generatedSha256: 'generated-hash',
        published: publishedOverrides[`${packageName}.json`] ?? false,
        sourceSha256: 'source-hash',
        updatedAt: new Date(0).toISOString(),
      };
    }
  }

  await writeFile(path.join(workspaceDirectory, 'schema-lock.json'), `${JSON.stringify(lockFile, null, 2)}\n`, 'utf-8');

  return workspaceDirectory;
}

async function readLockFile(workspaceDirectory: string): Promise<SchemaLockFile> {
  const raw = await readFile(path.join(workspaceDirectory, 'schema-lock.json'), 'utf-8');
  return JSON.parse(raw) as SchemaLockFile;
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
