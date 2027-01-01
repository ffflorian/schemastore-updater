/* eslint-disable */

/**
 * How options at this configuration level inherit previous values.
 */
export type CIBW_INHERIT =
  | string
  | {
      /**
       * @default "none"
       */
      'audit-command'?: Inherit;
      /**
       * @default "none"
       */
      'audit-requires'?: Inherit;
      /**
       * @default "none"
       */
      'before-all'?: Inherit;
      /**
       * @default "none"
       */
      'before-build'?: Inherit;
      /**
       * @default "none"
       */
      'before-test'?: Inherit;
      /**
       * @default "none"
       */
      'config-settings'?: Inherit;
      /**
       * @default "none"
       */
      environment?: Inherit;
      /**
       * @default "none"
       */
      'environment-pass'?: Inherit;
      /**
       * @default "none"
       */
      'xbuild-tools'?: Inherit;
      /**
       * @default "none"
       */
      'repair-wheel-command'?: Inherit;
      /**
       * @default "none"
       */
      'test-command'?: Inherit;
      /**
       * @default "none"
       */
      'test-extras'?: Inherit;
      /**
       * @default "none"
       */
      'test-sources'?: Inherit;
      /**
       * @default "none"
       */
      'test-groups'?: Inherit;
      /**
       * @default "none"
       */
      'test-requires'?: Inherit;
      /**
       * @default "none"
       */
      'test-environment'?: Inherit;
    };
/**
 * How to inherit the parent's value.
 */
export type Inherit = 'none' | 'prepend' | 'append';
/**
 * Set the tool to use to build, either "build" (default), "build[uv]", "uv", or "pip" ("pyodide-build" for pyodide)
 */
export type PartialCibuildwheelBuildFrontendCIBW_BUILD_FRONTEND =
  | 'pip'
  | 'build'
  | 'build[uv]'
  | 'uv'
  | 'pyodide-build'
  | 'default'
  | (string & {})
  | {
      name: 'pip' | 'build' | 'build[uv]' | 'uv' | 'pyodide-build';
      args?: string[];
    };
/**
 * Specify config-settings for the build backend.
 */
export type CIBW_CONFIG_SETTINGS =
  | string
  | {
      /**
       * This interface was referenced by `CIBW_CONFIG_SETTINGS`'s JSON-Schema definition
       * via the `patternProperty` ".+".
       */
      [k: string]: string | string[] | undefined;
    };
export type CIBW_CONTAINER_ENGINE =
  | 'docker'
  | 'podman'
  | (string & {})
  | {
      name: 'docker' | 'podman';
      'create-args'?: string[];
      'disable-host-mount'?: boolean;
    };
/**
 * Specify how cibuildwheel controls the versions of the tools it uses
 */
export type CIBW_DEPENDENCY_VERSIONS =
  | 'pinned'
  | 'latest'
  | (string & {})
  | {
      file?: string;
      packages?: never;
    }
  | {
      packages?: string[];
      file?: never;
    };
/**
 * Enable or disable certain builds.
 */
export type CIBW_ENABLE = Enable | Enable[];
/**
 * A Python version or flavor to enable.
 */
export type Enable = 'cpython-prerelease' | 'graalpy' | 'pyodide-prerelease' | 'pypy' | 'pypy-eol';
/**
 * Set environment variables needed during the build.
 */
export type CIBW_ENVIRONMENT =
  | string
  | {
      /**
       * This interface was referenced by `CIBW_ENVIRONMENT`'s JSON-Schema definition
       * via the `patternProperty` ".+".
       */
      [k: string]: string | undefined;
    };
/**
 * Platform-specific files in the build environment
 */
export type CIBW_XBUILD_FILES =
  | string
  | {
      /**
       * This interface was referenced by `CIBW_XBUILD_FILES`'s JSON-Schema definition
       * via the `patternProperty` ".+".
       */
      [k: string]: string | string[] | undefined;
    };
/**
 * Set environment variables for the test environment
 */
export type CIBW_TEST_ENVIRONMENT =
  | string
  | {
      /**
       * This interface was referenced by `CIBW_TEST_ENVIRONMENT`'s JSON-Schema definition
       * via the `patternProperty` ".+".
       */
      [k: string]: string | undefined;
    };
/**
 * Additional configuration for the test runner
 */
export type CIBW_TEST_RUNTIME =
  | string
  | {
      [k: string]: never | undefined;
    }
  | {
      args: string[];
    };
/**
 * Set the tool to use to build, either "build" (default), "build[uv]", "uv", or "pip"
 */
export type CIBW_BUILD_FRONTEND =
  | 'pip'
  | 'build'
  | 'build[uv]'
  | 'uv'
  | 'default'
  | (string & {})
  | {
      name: 'pip' | 'build' | 'build[uv]' | 'uv';
      args?: string[];
    };
/**
 * On the pyodide platform, the build frontend must be "pyodide-build"
 */
export type PyodideBuildFrontendCIBW_BUILD_FRONTEND =
  | 'pyodide-build'
  | 'default'
  | (string & {})
  | {
      name: 'pyodide-build';
      args?: string[];
    };

/**
 * cibuildwheel's toml file, uses the same source as pyproject.toml.
 */
export interface Cibuildwheel {
  tool?: {
    cibuildwheel?: PartialCibuildwheel;
  };
}
/**
 * cibuildwheel's settings. Generated with ./bin/generate_schema.py --schemastore from cibuildwheel.
 */
export interface PartialCibuildwheel {
  inherit?: CIBW_INHERIT;
  /**
   * CIBW_AUDIT_COMMAND
   *
   * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
   */
  'audit-command'?: string | string[];
  /**
   * CIBW_AUDIT_REQUIRES
   *
   * Install Python dependencies for the audit step.
   */
  'audit-requires'?: string | string[];
  /**
   * CIBW_ARCHS
   *
   * Change the architectures built on your machine by default.
   */
  archs?: string | string[];
  /**
   * CIBW_BEFORE_ALL
   *
   * Execute a shell command on the build system before any wheels are built.
   */
  'before-all'?: string | string[];
  /**
   * CIBW_BEFORE_BUILD
   *
   * Execute a shell command preparing each wheel's build.
   */
  'before-build'?: string | string[];
  /**
   * CIBW_BEFORE_TEST
   *
   * Execute a shell command before testing each wheel.
   */
  'before-test'?: string | string[];
  /**
   * CIBW_BUILD
   *
   * Choose the Python versions to build.
   *
   * @default ["*"]
   */
  build?: string | string[];
  /**
   * @default "default"
   */
  'build-frontend'?: PartialCibuildwheelBuildFrontendCIBW_BUILD_FRONTEND;
  /**
   * CIBW_BUILD_VERBOSITY
   *
   * Increase/decrease the output of pip wheel.
   *
   * @default 0
   */
  'build-verbosity'?: number;
  'config-settings'?: CIBW_CONFIG_SETTINGS;
  'container-engine'?: CIBW_CONTAINER_ENGINE;
  /**
   * @default "pinned"
   */
  'dependency-versions'?: CIBW_DEPENDENCY_VERSIONS;
  enable?: CIBW_ENABLE;
  environment?: CIBW_ENVIRONMENT;
  /**
   * CIBW_ENVIRONMENT_PASS
   *
   * Set environment variables on the host to pass-through to the container during the build.
   */
  'environment-pass'?: string | string[];
  /**
   * CIBW_MANYLINUX_AARCH64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-aarch64-image'?: string;
  /**
   * CIBW_MANYLINUX_ARMV7L_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-armv7l-image'?: string;
  /**
   * CIBW_MANYLINUX_I686_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-i686-image'?: string;
  /**
   * CIBW_MANYLINUX_PPC64LE_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-ppc64le-image'?: string;
  /**
   * CIBW_MANYLINUX_PYPY_AARCH64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-pypy_aarch64-image'?: string;
  /**
   * CIBW_MANYLINUX_PYPY_I686_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-pypy_i686-image'?: string;
  /**
   * CIBW_MANYLINUX_PYPY_X86_64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-pypy_x86_64-image'?: string;
  /**
   * CIBW_MANYLINUX_RISCV64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-riscv64-image'?: string;
  /**
   * CIBW_MANYLINUX_S390X_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-s390x-image'?: string;
  /**
   * CIBW_MANYLINUX_X86_64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'manylinux-x86_64-image'?: string;
  /**
   * CIBW_MUSLLINUX_AARCH64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'musllinux-aarch64-image'?: string;
  /**
   * CIBW_MUSLLINUX_ARMV7L_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'musllinux-armv7l-image'?: string;
  /**
   * CIBW_MUSLLINUX_I686_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'musllinux-i686-image'?: string;
  /**
   * CIBW_MUSLLINUX_PPC64LE_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'musllinux-ppc64le-image'?: string;
  /**
   * CIBW_MUSLLINUX_RISCV64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'musllinux-riscv64-image'?: string;
  /**
   * CIBW_MUSLLINUX_S390X_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'musllinux-s390x-image'?: string;
  /**
   * CIBW_MUSLLINUX_X86_64_IMAGE
   *
   * Specify alternative manylinux / musllinux container images
   */
  'musllinux-x86_64-image'?: string;
  /**
   * CIBW_XBUILD_TOOLS
   *
   * Binaries on the path that should be included in an isolated cross-build environment
   */
  'xbuild-tools'?: string | string[];
  'xbuild-files'?: CIBW_XBUILD_FILES;
  /**
   * CIBW_PYODIDE_VERSION
   *
   * Specify the version of Pyodide to use
   */
  'pyodide-version'?: string;
  /**
   * CIBW_REPAIR_WHEEL_COMMAND
   *
   * Execute a shell command to repair each built wheel.
   */
  'repair-wheel-command'?: string | string[];
  /**
   * CIBW_SKIP
   *
   * Choose the Python versions to skip.
   */
  skip?: string | string[];
  /**
   * CIBW_TEST_COMMAND
   *
   * Execute a shell command to test each built wheel.
   */
  'test-command'?: string | string[];
  /**
   * CIBW_TEST_EXTRAS
   *
   * Install your wheel for testing using `extras_require`
   */
  'test-extras'?: string | string[];
  /**
   * CIBW_TEST_SOURCES
   *
   * Test files that are required by the test environment
   */
  'test-sources'?: string | string[];
  /**
   * CIBW_TEST_GROUPS
   *
   * Install extra groups when testing
   */
  'test-groups'?: string | string[];
  /**
   * CIBW_TEST_REQUIRES
   *
   * Install Python dependencies before running the tests
   */
  'test-requires'?: string | string[];
  /**
   * CIBW_TEST_SKIP
   *
   * Skip running tests on some builds.
   */
  'test-skip'?: string | string[];
  'test-environment'?: CIBW_TEST_ENVIRONMENT;
  'test-runtime'?: CIBW_TEST_RUNTIME;
  /**
   * An overrides array
   */
  overrides?: {
    select: string | string[];
    /**
     * How options at this configuration level inherit previous values.
     */
    inherit?:
      | string
      | {
          /**
           * @default "none"
           */
          'audit-command'?: Inherit;
          /**
           * @default "none"
           */
          'audit-requires'?: Inherit;
          /**
           * @default "none"
           */
          'before-all'?: Inherit;
          /**
           * @default "none"
           */
          'before-build'?: Inherit;
          /**
           * @default "none"
           */
          'before-test'?: Inherit;
          /**
           * @default "none"
           */
          'config-settings'?: Inherit;
          /**
           * @default "none"
           */
          environment?: Inherit;
          /**
           * @default "none"
           */
          'environment-pass'?: Inherit;
          /**
           * @default "none"
           */
          'xbuild-tools'?: Inherit;
          /**
           * @default "none"
           */
          'repair-wheel-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-extras'?: Inherit;
          /**
           * @default "none"
           */
          'test-sources'?: Inherit;
          /**
           * @default "none"
           */
          'test-groups'?: Inherit;
          /**
           * @default "none"
           */
          'test-requires'?: Inherit;
          /**
           * @default "none"
           */
          'test-environment'?: Inherit;
        };
    /**
     * CIBW_AUDIT_COMMAND
     *
     * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
     */
    'audit-command'?: string | string[];
    /**
     * CIBW_AUDIT_REQUIRES
     *
     * Install Python dependencies for the audit step.
     */
    'audit-requires'?: string | string[];
    /**
     * CIBW_BEFORE_ALL
     *
     * Execute a shell command on the build system before any wheels are built.
     */
    'before-all'?: string | string[];
    /**
     * CIBW_BEFORE_BUILD
     *
     * Execute a shell command preparing each wheel's build.
     */
    'before-build'?: string | string[];
    /**
     * CIBW_BEFORE_TEST
     *
     * Execute a shell command before testing each wheel.
     */
    'before-test'?: string | string[];
    /**
     * @default "default"
     */
    'build-frontend'?: PartialCibuildwheelBuildFrontendCIBW_BUILD_FRONTEND;
    /**
     * CIBW_BUILD_VERBOSITY
     *
     * Increase/decrease the output of pip wheel.
     *
     * @default 0
     */
    'build-verbosity'?: number;
    'config-settings'?: CIBW_CONFIG_SETTINGS;
    'container-engine'?: CIBW_CONTAINER_ENGINE;
    /**
     * @default "pinned"
     */
    'dependency-versions'?: CIBW_DEPENDENCY_VERSIONS;
    environment?: CIBW_ENVIRONMENT;
    /**
     * CIBW_ENVIRONMENT_PASS
     *
     * Set environment variables on the host to pass-through to the container during the build.
     */
    'environment-pass'?: string | string[];
    /**
     * CIBW_MANYLINUX_AARCH64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-aarch64-image'?: string;
    /**
     * CIBW_MANYLINUX_ARMV7L_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-armv7l-image'?: string;
    /**
     * CIBW_MANYLINUX_I686_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-i686-image'?: string;
    /**
     * CIBW_MANYLINUX_PPC64LE_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-ppc64le-image'?: string;
    /**
     * CIBW_MANYLINUX_PYPY_AARCH64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-pypy_aarch64-image'?: string;
    /**
     * CIBW_MANYLINUX_PYPY_I686_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-pypy_i686-image'?: string;
    /**
     * CIBW_MANYLINUX_PYPY_X86_64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-pypy_x86_64-image'?: string;
    /**
     * CIBW_MANYLINUX_RISCV64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-riscv64-image'?: string;
    /**
     * CIBW_MANYLINUX_S390X_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-s390x-image'?: string;
    /**
     * CIBW_MANYLINUX_X86_64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-x86_64-image'?: string;
    /**
     * CIBW_MUSLLINUX_AARCH64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-aarch64-image'?: string;
    /**
     * CIBW_MUSLLINUX_ARMV7L_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-armv7l-image'?: string;
    /**
     * CIBW_MUSLLINUX_I686_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-i686-image'?: string;
    /**
     * CIBW_MUSLLINUX_PPC64LE_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-ppc64le-image'?: string;
    /**
     * CIBW_MUSLLINUX_RISCV64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-riscv64-image'?: string;
    /**
     * CIBW_MUSLLINUX_S390X_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-s390x-image'?: string;
    /**
     * CIBW_MUSLLINUX_X86_64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-x86_64-image'?: string;
    /**
     * CIBW_XBUILD_TOOLS
     *
     * Binaries on the path that should be included in an isolated cross-build environment
     */
    'xbuild-tools'?: string | string[];
    'xbuild-files'?: CIBW_XBUILD_FILES;
    /**
     * CIBW_PYODIDE_VERSION
     *
     * Specify the version of Pyodide to use
     */
    'pyodide-version'?: string;
    /**
     * CIBW_REPAIR_WHEEL_COMMAND
     *
     * Execute a shell command to repair each built wheel.
     */
    'repair-wheel-command'?: string | string[];
    /**
     * CIBW_TEST_COMMAND
     *
     * Execute a shell command to test each built wheel.
     */
    'test-command'?: string | string[];
    /**
     * CIBW_TEST_EXTRAS
     *
     * Install your wheel for testing using `extras_require`
     */
    'test-extras'?: string | string[];
    /**
     * CIBW_TEST_SOURCES
     *
     * Test files that are required by the test environment
     */
    'test-sources'?: string | string[];
    /**
     * CIBW_TEST_GROUPS
     *
     * Install extra groups when testing
     */
    'test-groups'?: string | string[];
    /**
     * CIBW_TEST_REQUIRES
     *
     * Install Python dependencies before running the tests
     */
    'test-requires'?: string | string[];
    'test-environment'?: CIBW_TEST_ENVIRONMENT;
    'test-runtime'?: CIBW_TEST_RUNTIME;
  }[];
  linux?: {
    /**
     * How options at this configuration level inherit previous values.
     */
    inherit?:
      | string
      | {
          /**
           * @default "none"
           */
          'audit-command'?: Inherit;
          /**
           * @default "none"
           */
          'audit-requires'?: Inherit;
          /**
           * @default "none"
           */
          'before-all'?: Inherit;
          /**
           * @default "none"
           */
          'before-build'?: Inherit;
          /**
           * @default "none"
           */
          'before-test'?: Inherit;
          /**
           * @default "none"
           */
          'config-settings'?: Inherit;
          /**
           * @default "none"
           */
          environment?: Inherit;
          /**
           * @default "none"
           */
          'environment-pass'?: Inherit;
          /**
           * @default "none"
           */
          'xbuild-tools'?: Inherit;
          /**
           * @default "none"
           */
          'repair-wheel-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-extras'?: Inherit;
          /**
           * @default "none"
           */
          'test-sources'?: Inherit;
          /**
           * @default "none"
           */
          'test-groups'?: Inherit;
          /**
           * @default "none"
           */
          'test-requires'?: Inherit;
          /**
           * @default "none"
           */
          'test-environment'?: Inherit;
        };
    /**
     * CIBW_AUDIT_COMMAND
     *
     * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
     */
    'audit-command'?: string | string[];
    /**
     * CIBW_AUDIT_REQUIRES
     *
     * Install Python dependencies for the audit step.
     */
    'audit-requires'?: string | string[];
    /**
     * CIBW_ARCHS
     *
     * Change the architectures built on your machine by default.
     */
    archs?: string | string[];
    /**
     * CIBW_BEFORE_ALL
     *
     * Execute a shell command on the build system before any wheels are built.
     */
    'before-all'?: string | string[];
    /**
     * CIBW_BEFORE_BUILD
     *
     * Execute a shell command preparing each wheel's build.
     */
    'before-build'?: string | string[];
    /**
     * CIBW_BEFORE_TEST
     *
     * Execute a shell command before testing each wheel.
     */
    'before-test'?: string | string[];
    /**
     * @default "default"
     */
    'build-frontend'?: CIBW_BUILD_FRONTEND;
    /**
     * CIBW_BUILD_VERBOSITY
     *
     * Increase/decrease the output of pip wheel.
     *
     * @default 0
     */
    'build-verbosity'?: number;
    'config-settings'?: CIBW_CONFIG_SETTINGS;
    'container-engine'?: CIBW_CONTAINER_ENGINE;
    environment?: CIBW_ENVIRONMENT;
    /**
     * CIBW_ENVIRONMENT_PASS
     *
     * Set environment variables on the host to pass-through to the container during the build.
     */
    'environment-pass'?: string | string[];
    /**
     * CIBW_MANYLINUX_AARCH64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-aarch64-image'?: string;
    /**
     * CIBW_MANYLINUX_ARMV7L_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-armv7l-image'?: string;
    /**
     * CIBW_MANYLINUX_I686_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-i686-image'?: string;
    /**
     * CIBW_MANYLINUX_PPC64LE_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-ppc64le-image'?: string;
    /**
     * CIBW_MANYLINUX_PYPY_AARCH64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-pypy_aarch64-image'?: string;
    /**
     * CIBW_MANYLINUX_PYPY_I686_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-pypy_i686-image'?: string;
    /**
     * CIBW_MANYLINUX_PYPY_X86_64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-pypy_x86_64-image'?: string;
    /**
     * CIBW_MANYLINUX_RISCV64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-riscv64-image'?: string;
    /**
     * CIBW_MANYLINUX_S390X_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-s390x-image'?: string;
    /**
     * CIBW_MANYLINUX_X86_64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'manylinux-x86_64-image'?: string;
    /**
     * CIBW_MUSLLINUX_AARCH64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-aarch64-image'?: string;
    /**
     * CIBW_MUSLLINUX_ARMV7L_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-armv7l-image'?: string;
    /**
     * CIBW_MUSLLINUX_I686_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-i686-image'?: string;
    /**
     * CIBW_MUSLLINUX_PPC64LE_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-ppc64le-image'?: string;
    /**
     * CIBW_MUSLLINUX_RISCV64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-riscv64-image'?: string;
    /**
     * CIBW_MUSLLINUX_S390X_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-s390x-image'?: string;
    /**
     * CIBW_MUSLLINUX_X86_64_IMAGE
     *
     * Specify alternative manylinux / musllinux container images
     */
    'musllinux-x86_64-image'?: string;
    /**
     * CIBW_XBUILD_TOOLS
     *
     * Binaries on the path that should be included in an isolated cross-build environment
     */
    'xbuild-tools'?: string | string[];
    'xbuild-files'?: CIBW_XBUILD_FILES;
    /**
     * CIBW_PYODIDE_VERSION
     *
     * Specify the version of Pyodide to use
     */
    'pyodide-version'?: string;
    /**
     * CIBW_REPAIR_WHEEL_COMMAND
     *
     * Execute a shell command to repair each built wheel.
     *
     * @default "auditwheel repair -w {dest_dir} {wheel}"
     */
    'repair-wheel-command'?: string | string[];
    /**
     * CIBW_TEST_COMMAND
     *
     * Execute a shell command to test each built wheel.
     */
    'test-command'?: string | string[];
    /**
     * CIBW_TEST_EXTRAS
     *
     * Install your wheel for testing using `extras_require`
     */
    'test-extras'?: string | string[];
    /**
     * CIBW_TEST_SOURCES
     *
     * Test files that are required by the test environment
     */
    'test-sources'?: string | string[];
    /**
     * CIBW_TEST_GROUPS
     *
     * Install extra groups when testing
     */
    'test-groups'?: string | string[];
    /**
     * CIBW_TEST_REQUIRES
     *
     * Install Python dependencies before running the tests
     */
    'test-requires'?: string | string[];
    'test-environment'?: CIBW_TEST_ENVIRONMENT;
    'test-runtime'?: CIBW_TEST_RUNTIME;
  };
  windows?: {
    /**
     * How options at this configuration level inherit previous values.
     */
    inherit?:
      | string
      | {
          /**
           * @default "none"
           */
          'audit-command'?: Inherit;
          /**
           * @default "none"
           */
          'audit-requires'?: Inherit;
          /**
           * @default "none"
           */
          'before-all'?: Inherit;
          /**
           * @default "none"
           */
          'before-build'?: Inherit;
          /**
           * @default "none"
           */
          'before-test'?: Inherit;
          /**
           * @default "none"
           */
          'config-settings'?: Inherit;
          /**
           * @default "none"
           */
          environment?: Inherit;
          /**
           * @default "none"
           */
          'xbuild-tools'?: Inherit;
          /**
           * @default "none"
           */
          'repair-wheel-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-extras'?: Inherit;
          /**
           * @default "none"
           */
          'test-sources'?: Inherit;
          /**
           * @default "none"
           */
          'test-groups'?: Inherit;
          /**
           * @default "none"
           */
          'test-requires'?: Inherit;
          /**
           * @default "none"
           */
          'test-environment'?: Inherit;
        };
    /**
     * CIBW_AUDIT_COMMAND
     *
     * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
     */
    'audit-command'?: string | string[];
    /**
     * CIBW_AUDIT_REQUIRES
     *
     * Install Python dependencies for the audit step.
     */
    'audit-requires'?: string | string[];
    /**
     * CIBW_ARCHS
     *
     * Change the architectures built on your machine by default.
     */
    archs?: string | string[];
    /**
     * CIBW_BEFORE_ALL
     *
     * Execute a shell command on the build system before any wheels are built.
     */
    'before-all'?: string | string[];
    /**
     * CIBW_BEFORE_BUILD
     *
     * Execute a shell command preparing each wheel's build.
     */
    'before-build'?: string | string[];
    /**
     * CIBW_BEFORE_TEST
     *
     * Execute a shell command before testing each wheel.
     */
    'before-test'?: string | string[];
    /**
     * @default "default"
     */
    'build-frontend'?: CIBW_BUILD_FRONTEND;
    /**
     * CIBW_BUILD_VERBOSITY
     *
     * Increase/decrease the output of pip wheel.
     *
     * @default 0
     */
    'build-verbosity'?: number;
    'config-settings'?: CIBW_CONFIG_SETTINGS;
    /**
     * @default "pinned"
     */
    'dependency-versions'?: CIBW_DEPENDENCY_VERSIONS;
    environment?: CIBW_ENVIRONMENT;
    /**
     * CIBW_XBUILD_TOOLS
     *
     * Binaries on the path that should be included in an isolated cross-build environment
     */
    'xbuild-tools'?: string | string[];
    'xbuild-files'?: CIBW_XBUILD_FILES;
    /**
     * CIBW_PYODIDE_VERSION
     *
     * Specify the version of Pyodide to use
     */
    'pyodide-version'?: string;
    /**
     * CIBW_REPAIR_WHEEL_COMMAND
     *
     * Execute a shell command to repair each built wheel.
     *
     * @default "delvewheel repair -w {dest_dir} -v {wheel}"
     */
    'repair-wheel-command'?: string | string[];
    /**
     * CIBW_TEST_COMMAND
     *
     * Execute a shell command to test each built wheel.
     */
    'test-command'?: string | string[];
    /**
     * CIBW_TEST_EXTRAS
     *
     * Install your wheel for testing using `extras_require`
     */
    'test-extras'?: string | string[];
    /**
     * CIBW_TEST_SOURCES
     *
     * Test files that are required by the test environment
     */
    'test-sources'?: string | string[];
    /**
     * CIBW_TEST_GROUPS
     *
     * Install extra groups when testing
     */
    'test-groups'?: string | string[];
    /**
     * CIBW_TEST_REQUIRES
     *
     * Install Python dependencies before running the tests
     */
    'test-requires'?: string | string[];
    'test-environment'?: CIBW_TEST_ENVIRONMENT;
    'test-runtime'?: CIBW_TEST_RUNTIME;
  };
  macos?: {
    /**
     * How options at this configuration level inherit previous values.
     */
    inherit?:
      | string
      | {
          /**
           * @default "none"
           */
          'audit-command'?: Inherit;
          /**
           * @default "none"
           */
          'audit-requires'?: Inherit;
          /**
           * @default "none"
           */
          'before-all'?: Inherit;
          /**
           * @default "none"
           */
          'before-build'?: Inherit;
          /**
           * @default "none"
           */
          'before-test'?: Inherit;
          /**
           * @default "none"
           */
          'config-settings'?: Inherit;
          /**
           * @default "none"
           */
          environment?: Inherit;
          /**
           * @default "none"
           */
          'xbuild-tools'?: Inherit;
          /**
           * @default "none"
           */
          'repair-wheel-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-extras'?: Inherit;
          /**
           * @default "none"
           */
          'test-sources'?: Inherit;
          /**
           * @default "none"
           */
          'test-groups'?: Inherit;
          /**
           * @default "none"
           */
          'test-requires'?: Inherit;
          /**
           * @default "none"
           */
          'test-environment'?: Inherit;
        };
    /**
     * CIBW_AUDIT_COMMAND
     *
     * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
     */
    'audit-command'?: string | string[];
    /**
     * CIBW_AUDIT_REQUIRES
     *
     * Install Python dependencies for the audit step.
     */
    'audit-requires'?: string | string[];
    /**
     * CIBW_ARCHS
     *
     * Change the architectures built on your machine by default.
     */
    archs?: string | string[];
    /**
     * CIBW_BEFORE_ALL
     *
     * Execute a shell command on the build system before any wheels are built.
     */
    'before-all'?: string | string[];
    /**
     * CIBW_BEFORE_BUILD
     *
     * Execute a shell command preparing each wheel's build.
     */
    'before-build'?: string | string[];
    /**
     * CIBW_BEFORE_TEST
     *
     * Execute a shell command before testing each wheel.
     */
    'before-test'?: string | string[];
    /**
     * @default "default"
     */
    'build-frontend'?: CIBW_BUILD_FRONTEND;
    /**
     * CIBW_BUILD_VERBOSITY
     *
     * Increase/decrease the output of pip wheel.
     *
     * @default 0
     */
    'build-verbosity'?: number;
    'config-settings'?: CIBW_CONFIG_SETTINGS;
    /**
     * @default "pinned"
     */
    'dependency-versions'?: CIBW_DEPENDENCY_VERSIONS;
    environment?: CIBW_ENVIRONMENT;
    /**
     * CIBW_XBUILD_TOOLS
     *
     * Binaries on the path that should be included in an isolated cross-build environment
     */
    'xbuild-tools'?: string | string[];
    'xbuild-files'?: CIBW_XBUILD_FILES;
    /**
     * CIBW_PYODIDE_VERSION
     *
     * Specify the version of Pyodide to use
     */
    'pyodide-version'?: string;
    /**
     * CIBW_REPAIR_WHEEL_COMMAND
     *
     * Execute a shell command to repair each built wheel.
     *
     * @default "delocate-wheel --require-archs {delocate_archs} -w {dest_dir} -v {wheel}"
     */
    'repair-wheel-command'?: string | string[];
    /**
     * CIBW_TEST_COMMAND
     *
     * Execute a shell command to test each built wheel.
     */
    'test-command'?: string | string[];
    /**
     * CIBW_TEST_EXTRAS
     *
     * Install your wheel for testing using `extras_require`
     */
    'test-extras'?: string | string[];
    /**
     * CIBW_TEST_SOURCES
     *
     * Test files that are required by the test environment
     */
    'test-sources'?: string | string[];
    /**
     * CIBW_TEST_GROUPS
     *
     * Install extra groups when testing
     */
    'test-groups'?: string | string[];
    /**
     * CIBW_TEST_REQUIRES
     *
     * Install Python dependencies before running the tests
     */
    'test-requires'?: string | string[];
    'test-environment'?: CIBW_TEST_ENVIRONMENT;
    'test-runtime'?: CIBW_TEST_RUNTIME;
  };
  pyodide?: {
    /**
     * How options at this configuration level inherit previous values.
     */
    inherit?:
      | string
      | {
          /**
           * @default "none"
           */
          'audit-command'?: Inherit;
          /**
           * @default "none"
           */
          'audit-requires'?: Inherit;
          /**
           * @default "none"
           */
          'before-all'?: Inherit;
          /**
           * @default "none"
           */
          'before-build'?: Inherit;
          /**
           * @default "none"
           */
          'before-test'?: Inherit;
          /**
           * @default "none"
           */
          'config-settings'?: Inherit;
          /**
           * @default "none"
           */
          environment?: Inherit;
          /**
           * @default "none"
           */
          'xbuild-tools'?: Inherit;
          /**
           * @default "none"
           */
          'repair-wheel-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-extras'?: Inherit;
          /**
           * @default "none"
           */
          'test-sources'?: Inherit;
          /**
           * @default "none"
           */
          'test-groups'?: Inherit;
          /**
           * @default "none"
           */
          'test-requires'?: Inherit;
          /**
           * @default "none"
           */
          'test-environment'?: Inherit;
        };
    /**
     * CIBW_AUDIT_COMMAND
     *
     * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
     */
    'audit-command'?: string | string[];
    /**
     * CIBW_AUDIT_REQUIRES
     *
     * Install Python dependencies for the audit step.
     */
    'audit-requires'?: string | string[];
    /**
     * CIBW_ARCHS
     *
     * Change the architectures built on your machine by default.
     */
    archs?: string | string[];
    /**
     * CIBW_BEFORE_ALL
     *
     * Execute a shell command on the build system before any wheels are built.
     */
    'before-all'?: string | string[];
    /**
     * CIBW_BEFORE_BUILD
     *
     * Execute a shell command preparing each wheel's build.
     */
    'before-build'?: string | string[];
    /**
     * CIBW_BEFORE_TEST
     *
     * Execute a shell command before testing each wheel.
     */
    'before-test'?: string | string[];
    /**
     * @default "pyodide-build"
     */
    'build-frontend'?: PyodideBuildFrontendCIBW_BUILD_FRONTEND;
    /**
     * CIBW_BUILD_VERBOSITY
     *
     * Increase/decrease the output of pip wheel.
     *
     * @default 0
     */
    'build-verbosity'?: number;
    'config-settings'?: CIBW_CONFIG_SETTINGS;
    /**
     * @default "pinned"
     */
    'dependency-versions'?: CIBW_DEPENDENCY_VERSIONS;
    environment?: CIBW_ENVIRONMENT;
    /**
     * CIBW_XBUILD_TOOLS
     *
     * Binaries on the path that should be included in an isolated cross-build environment
     */
    'xbuild-tools'?: string | string[];
    'xbuild-files'?: CIBW_XBUILD_FILES;
    /**
     * CIBW_PYODIDE_VERSION
     *
     * Specify the version of Pyodide to use
     */
    'pyodide-version'?: string;
    /**
     * CIBW_REPAIR_WHEEL_COMMAND
     *
     * Execute a shell command to repair each built wheel.
     */
    'repair-wheel-command'?: string | string[];
    /**
     * CIBW_TEST_COMMAND
     *
     * Execute a shell command to test each built wheel.
     */
    'test-command'?: string | string[];
    /**
     * CIBW_TEST_EXTRAS
     *
     * Install your wheel for testing using `extras_require`
     */
    'test-extras'?: string | string[];
    /**
     * CIBW_TEST_SOURCES
     *
     * Test files that are required by the test environment
     */
    'test-sources'?: string | string[];
    /**
     * CIBW_TEST_GROUPS
     *
     * Install extra groups when testing
     */
    'test-groups'?: string | string[];
    /**
     * CIBW_TEST_REQUIRES
     *
     * Install Python dependencies before running the tests
     */
    'test-requires'?: string | string[];
    'test-environment'?: CIBW_TEST_ENVIRONMENT;
    'test-runtime'?: CIBW_TEST_RUNTIME;
  };
  android?: {
    /**
     * How options at this configuration level inherit previous values.
     */
    inherit?:
      | string
      | {
          /**
           * @default "none"
           */
          'audit-command'?: Inherit;
          /**
           * @default "none"
           */
          'audit-requires'?: Inherit;
          /**
           * @default "none"
           */
          'before-all'?: Inherit;
          /**
           * @default "none"
           */
          'before-build'?: Inherit;
          /**
           * @default "none"
           */
          'before-test'?: Inherit;
          /**
           * @default "none"
           */
          'config-settings'?: Inherit;
          /**
           * @default "none"
           */
          environment?: Inherit;
          /**
           * @default "none"
           */
          'xbuild-tools'?: Inherit;
          /**
           * @default "none"
           */
          'repair-wheel-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-extras'?: Inherit;
          /**
           * @default "none"
           */
          'test-sources'?: Inherit;
          /**
           * @default "none"
           */
          'test-groups'?: Inherit;
          /**
           * @default "none"
           */
          'test-requires'?: Inherit;
          /**
           * @default "none"
           */
          'test-environment'?: Inherit;
        };
    /**
     * CIBW_AUDIT_COMMAND
     *
     * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
     */
    'audit-command'?: string | string[];
    /**
     * CIBW_AUDIT_REQUIRES
     *
     * Install Python dependencies for the audit step.
     */
    'audit-requires'?: string | string[];
    /**
     * CIBW_ARCHS
     *
     * Change the architectures built on your machine by default.
     */
    archs?: string | string[];
    /**
     * CIBW_BEFORE_ALL
     *
     * Execute a shell command on the build system before any wheels are built.
     */
    'before-all'?: string | string[];
    /**
     * CIBW_BEFORE_BUILD
     *
     * Execute a shell command preparing each wheel's build.
     */
    'before-build'?: string | string[];
    /**
     * CIBW_BEFORE_TEST
     *
     * Execute a shell command before testing each wheel.
     */
    'before-test'?: string | string[];
    /**
     * @default "default"
     */
    'build-frontend'?: CIBW_BUILD_FRONTEND;
    /**
     * CIBW_BUILD_VERBOSITY
     *
     * Increase/decrease the output of pip wheel.
     *
     * @default 0
     */
    'build-verbosity'?: number;
    'config-settings'?: CIBW_CONFIG_SETTINGS;
    /**
     * @default "pinned"
     */
    'dependency-versions'?: CIBW_DEPENDENCY_VERSIONS;
    environment?: CIBW_ENVIRONMENT;
    /**
     * CIBW_XBUILD_TOOLS
     *
     * Binaries on the path that should be included in an isolated cross-build environment
     */
    'xbuild-tools'?: string | string[];
    'xbuild-files'?: CIBW_XBUILD_FILES;
    /**
     * CIBW_PYODIDE_VERSION
     *
     * Specify the version of Pyodide to use
     */
    'pyodide-version'?: string;
    /**
     * CIBW_REPAIR_WHEEL_COMMAND
     *
     * Execute a shell command to repair each built wheel.
     *
     * @default "auditwheel repair --ldpaths {ldpaths} -w {dest_dir} {wheel}"
     */
    'repair-wheel-command'?: string | string[];
    /**
     * CIBW_TEST_COMMAND
     *
     * Execute a shell command to test each built wheel.
     */
    'test-command'?: string | string[];
    /**
     * CIBW_TEST_EXTRAS
     *
     * Install your wheel for testing using `extras_require`
     */
    'test-extras'?: string | string[];
    /**
     * CIBW_TEST_SOURCES
     *
     * Test files that are required by the test environment
     */
    'test-sources'?: string | string[];
    /**
     * CIBW_TEST_GROUPS
     *
     * Install extra groups when testing
     */
    'test-groups'?: string | string[];
    /**
     * CIBW_TEST_REQUIRES
     *
     * Install Python dependencies before running the tests
     */
    'test-requires'?: string | string[];
    'test-environment'?: CIBW_TEST_ENVIRONMENT;
    'test-runtime'?: CIBW_TEST_RUNTIME;
  };
  ios?: {
    /**
     * How options at this configuration level inherit previous values.
     */
    inherit?:
      | string
      | {
          /**
           * @default "none"
           */
          'audit-command'?: Inherit;
          /**
           * @default "none"
           */
          'audit-requires'?: Inherit;
          /**
           * @default "none"
           */
          'before-all'?: Inherit;
          /**
           * @default "none"
           */
          'before-build'?: Inherit;
          /**
           * @default "none"
           */
          'before-test'?: Inherit;
          /**
           * @default "none"
           */
          'config-settings'?: Inherit;
          /**
           * @default "none"
           */
          environment?: Inherit;
          /**
           * @default "none"
           */
          'xbuild-tools'?: Inherit;
          /**
           * @default "none"
           */
          'repair-wheel-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-command'?: Inherit;
          /**
           * @default "none"
           */
          'test-extras'?: Inherit;
          /**
           * @default "none"
           */
          'test-sources'?: Inherit;
          /**
           * @default "none"
           */
          'test-groups'?: Inherit;
          /**
           * @default "none"
           */
          'test-requires'?: Inherit;
          /**
           * @default "none"
           */
          'test-environment'?: Inherit;
        };
    /**
     * CIBW_AUDIT_COMMAND
     *
     * Execute a shell command to audit each wheel after it is repaired. Use {wheel} for each wheel path, or {abi3_wheel} to only audit abi3 wheels.
     */
    'audit-command'?: string | string[];
    /**
     * CIBW_AUDIT_REQUIRES
     *
     * Install Python dependencies for the audit step.
     */
    'audit-requires'?: string | string[];
    /**
     * CIBW_ARCHS
     *
     * Change the architectures built on your machine by default.
     */
    archs?: string | string[];
    /**
     * CIBW_BEFORE_ALL
     *
     * Execute a shell command on the build system before any wheels are built.
     */
    'before-all'?: string | string[];
    /**
     * CIBW_BEFORE_BUILD
     *
     * Execute a shell command preparing each wheel's build.
     */
    'before-build'?: string | string[];
    /**
     * CIBW_BEFORE_TEST
     *
     * Execute a shell command before testing each wheel.
     */
    'before-test'?: string | string[];
    /**
     * @default "default"
     */
    'build-frontend'?: CIBW_BUILD_FRONTEND;
    /**
     * CIBW_BUILD_VERBOSITY
     *
     * Increase/decrease the output of pip wheel.
     *
     * @default 0
     */
    'build-verbosity'?: number;
    'config-settings'?: CIBW_CONFIG_SETTINGS;
    /**
     * @default "pinned"
     */
    'dependency-versions'?: CIBW_DEPENDENCY_VERSIONS;
    environment?: CIBW_ENVIRONMENT;
    /**
     * CIBW_XBUILD_TOOLS
     *
     * Binaries on the path that should be included in an isolated cross-build environment
     */
    'xbuild-tools'?: string | string[];
    'xbuild-files'?: CIBW_XBUILD_FILES;
    /**
     * CIBW_PYODIDE_VERSION
     *
     * Specify the version of Pyodide to use
     */
    'pyodide-version'?: string;
    /**
     * CIBW_REPAIR_WHEEL_COMMAND
     *
     * Execute a shell command to repair each built wheel.
     */
    'repair-wheel-command'?: string | string[];
    /**
     * CIBW_TEST_COMMAND
     *
     * Execute a shell command to test each built wheel.
     */
    'test-command'?: string | string[];
    /**
     * CIBW_TEST_EXTRAS
     *
     * Install your wheel for testing using `extras_require`
     */
    'test-extras'?: string | string[];
    /**
     * CIBW_TEST_SOURCES
     *
     * Test files that are required by the test environment
     */
    'test-sources'?: string | string[];
    /**
     * CIBW_TEST_GROUPS
     *
     * Install extra groups when testing
     */
    'test-groups'?: string | string[];
    /**
     * CIBW_TEST_REQUIRES
     *
     * Install Python dependencies before running the tests
     */
    'test-requires'?: string | string[];
    'test-environment'?: CIBW_TEST_ENVIRONMENT;
    'test-runtime'?: CIBW_TEST_RUNTIME;
  };
}
