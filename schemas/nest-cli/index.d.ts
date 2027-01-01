/* eslint-disable */

export type PluginItems =
  | string
  | {
      /**
       * The npm package name of the cli plugin, eg @nestjs/swagger.
       */
      name?: string;
      options?: PluginOptions | GraphQLPluginOptions | SwaggerPluginOptions;
      [k: string]: unknown | undefined;
    };
/**
 * For finer control, the element can be object.
 */
export type AssetsOptions =
  | string
  | {
      /**
       * Glob-like file specifications for the assets to be distributed.
       */
      include?: string;
      /**
       * Glob-like file specifications for the assets to be excluded from the include list.
       */
      exclude?: string;
      /**
       * A string specifying the path (relative to the root folder) where the assets should be distributed. Defaults to the same output directory configured for compiler output.
       */
      outDir?: string;
      /**
       * If true, run in watch mode watching specified assets. Setting watchAssets in a top-level compilerOptions property overrides any watchAssets settings within the assets property.
       */
      watchAssets?: boolean;
      /**
       * If false, a change to these assets in watch mode is copied without restarting the application.
       *
       * @default true
       */
      restartOnChange?: boolean;
    };
/**
 * If the value is boolean, a value of true enables spec generation by default and a value of false disables it. A flag passed on the CLI command line overrides this setting, as does a project-specific generateOptions setting (more below). If the value is an object, each key represents a schematic name, and the boolean value determines whether the default spec generation is enabled / disabled for that specific schematic. See https://docs.nestjs.com/cli/monorepo#global-generate-options for details.
 */
export type GenerateSpecOptions =
  | boolean
  | {
      /**
       * Generate spec file for application schematics or not.
       */
      application?: boolean;
      /**
       * Disable spec file generation for class schematics.
       */
      class?: boolean;
      /**
       * Alias for class
       */
      cl?: boolean;
      /**
       * Generate spec file for configuration schematics or not.
       */
      configuration?: boolean;
      /**
       * Alias for configuration
       */
      config?: boolean;
      /**
       * Generate spec file for controller schematics or not.
       */
      controller?: boolean;
      /**
       * Alias for controller
       */
      co?: boolean;
      /**
       * Generate spec file for decorator schematics or not.
       */
      decorator?: boolean;
      /**
       * Alias for decorator
       */
      d?: boolean;
      /**
       * Generate spec file for filter schematics or not.
       */
      filter?: boolean;
      /**
       * Alias for filter
       */
      f?: boolean;
      /**
       * Generate spec file for gateway schematics or not.
       */
      gateway?: boolean;
      /**
       * Alias for gateway
       */
      ga?: boolean;
      /**
       * Generate spec file for guard schematics or not.
       */
      guard?: boolean;
      /**
       * Alias for guard
       */
      gu?: boolean;
      /**
       * Generate spec file for interceptor schematics or not.
       */
      interceptor?: boolean;
      /**
       * Alias for interceptor
       */
      in?: boolean;
      /**
       * Generate spec file for interface schematics or not.
       */
      interface?: boolean;
      /**
       * Generate spec file for middleware schematics or not.
       */
      middleware?: boolean;
      /**
       * Alias for middleware
       */
      mi?: boolean;
      /**
       * Generate spec file for module schematics or not.
       */
      module?: boolean;
      /**
       * Alias for module
       */
      mo?: boolean;
      /**
       * Generate spec file for pipe schematics or not.
       */
      pipe?: boolean;
      /**
       * Alias for pipe
       */
      pi?: boolean;
      /**
       * Generate spec file for provider schematics or not.
       */
      provider?: boolean;
      /**
       * Alias for provider
       */
      pr?: boolean;
      /**
       * Generate spec file for resolver schematics or not.
       */
      resolver?: boolean;
      /**
       * Alias for resolver
       */
      r?: boolean;
      /**
       * Generate spec file for service schematics or not.
       */
      service?: boolean;
      /**
       * Alias for resolver
       */
      s?: boolean;
      /**
       * Generate spec file for library schematics or not.
       */
      library?: boolean;
      /**
       * Alias for library
       */
      lib?: boolean;
      /**
       * Generate spec file for sub-app schematics or not.
       */
      'sub-app'?: boolean;
      /**
       * Alias for sub-app
       */
      app?: boolean;
      /**
       * Generate spec file for resource schematics or not.
       */
      resource?: boolean;
      /**
       * Alias for resource
       */
      res?: boolean;
    };
/**
 * If true, all generate commands will generate a flat structure
 */
export type GenerateFlatOptions = boolean;
/**
 * Base directory
 */
export type GenerateBaseDirOptions = string;

export interface NestCLIConfiguration {
  /**
   * @default "ts"
   */
  language?: string;
  /**
   * Points at the collection of schematics used to generate components. you generally should not change this value.
   *
   * @default "@nestjs/schematics"
   */
  collection?: string;
  /**
   * Points at the root of the source code for the single project in standard mode structures, or the default project in monorepo mode structures.
   *
   * @default "src"
   */
  sourceRoot?: string;
  /**
   * The entry file where 'nest start' work with. Default to 'main'.
   *
   * @default "main"
   */
  entryFile?: string;
  /**
   * The binary used by `nest start` to run the compiled application.
   *
   * @default "node"
   */
  exec?: string;
  /**
   * (monorepo only) For a monorepo mode structure, this value is always true.
   *
   * @default false
   */
  monorepo?: boolean;
  /**
   * (monorepo only) Points at the project root of the default project.
   *
   * @default ""
   */
  root?: string;
  /**
   * @default {}
   */
  compilerOptions?: CompilerOptions;
  /**
   * @default {}
   */
  generateOptions?: GenerateOptions;
  /**
   * @default {}
   */
  projects?: {
    [k: string]: ProjectConfiguration | undefined;
  };
  /**
   * Default import prefix for newly generated libraries.
   *
   * @default "@app"
   */
  defaultLibraryPrefix?: string;
  [k: string]: unknown | undefined;
}
/**
 * A map with keys specifying compiler options and values specifying the option setting. See https://docs.nestjs.com/cli/monorepo#global-compiler-options for details
 */
export interface CompilerOptions {
  /**
   * (monorepo only) Points at the file containing the tsconfig.json settings that will be used when nest build or nest start is called without a project option (e.g., when the default project is built or started). 'nest build' will not work as expected without this file.
   *
   * @default "tsconfig.build.json"
   */
  tsConfigPath?: string;
  builder?:
    /**
     * Builder to be used (tsc, webpack, swc, rspack). For details on how to configure `SWC` see https://docs.nestjs.com/recipes/swc#getting-started
     */
    | ('tsc' | 'webpack' | 'swc' | 'rspack')
    | {
        /**
         * Builder to be used (tsc, webpack, swc, rspack). For details on how to configure `SWC` see https://docs.nestjs.com/recipes/swc#getting-started
         *
         * @default "tsc"
         */
        type?: 'tsc' | 'webpack' | 'swc' | 'rspack';
        options?: {
          /**
           * The directory to output files.
           */
          outDir?: string;
          /**
           * Array of filenames to be included.
           */
          filenames?: string[];
          /**
           * Whether to synchronize files or not.
           */
          sync?: boolean;
          /**
           * Array of file extensions to be considered.
           */
          extensions?: string[];
          /**
           * Whether to copy files or not.
           */
          copyFiles?: boolean;
          /**
           * Whether to include dotfiles or not.
           */
          includeDotfiles?: boolean;
          /**
           * Whether to suppress logs or not.
           */
          quiet?: boolean;
          /**
           * Whether to watch files for changes or not.
           */
          watch?: boolean;
          /**
           * Path to SWC config file to use.
           */
          swcrcPath?: string;
          /**
           * Path to the builder config file (e.g. webpack.config.js or rspack.config.js) when using webpack or rspack builders.
           */
          configPath?: string;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
  /**
   * If true, enable type checking (when SWC or rspack is used). See https://docs.nestjs.com/recipes/swc#type-checking for details.
   *
   * @default false
   */
  typeCheck?: boolean;
  /**
   * If true, use webpack compiler (deprecated option, use `builder` instead). If false or not present, use tsc. In monorepo mode, the default is true (use webpack), in standard mode, the default is false (use tsc). See https://docs.nestjs.com/cli/monorepo#cli-properties for details.
   *
   * @default false
   */
  webpack?: boolean;
  /**
   * Points at a webpack options file. If not specified, Nest looks for the file webpack.config.js.
   *
   * @default "webpack.config.js"
   */
  webpackConfigPath?: string;
  /**
   * @default []
   */
  plugins?: PluginItems[];
  /**
   * Enables automatically distributing non-TypeScript assets whenever a compilation step begins (asset distribution does not happen on incremental compiles in --watch mode). Accept glob-like string and object. See https://docs.nestjs.com/cli/monorepo#assets for details.
   *
   * @default []
   */
  assets?: AssetsOptions[];
  /**
   * If true, run in watch-mode, watching all non-TypeScript assets. Setting watchAssets in a top-level compilerOptions property overrides any watchAssets settings within the assets property.
   *
   * @default false
   */
  watchAssets?: boolean;
  /**
   * If true, whenever the compiler is invoked, it will first remove the compilation output directory (as configured in tsconfig.json, where the default is ./dist).
   *
   * @default false
   */
  deleteOutDir?: boolean;
  /**
   * If true, enables the shortcut `rs` to manually restart the server.
   *
   * @default false
   */
  manualRestart?: boolean;
  /**
   * In watch mode, the number of milliseconds that rebuilds must pause before the application is restarted, so a burst of file changes restarts it once instead of once per change. Only the restart is delayed, not the compilation. The `--restart-delay` option overrides it.
   *
   * @default 0
   */
  restartDelay?: number;
  /**
   * If true, allows the output directory, assets and files removed by `deleteOutDir` to be located outside of the project directory. Paths are confined to the project by default.
   *
   * @default false
   */
  allowOutsidePaths?: boolean;
  /**
   * If true, emit TypeScript declaration files (.d.ts) alongside the compiled output. Only has an effect with the `swc` builder.
   *
   * @default false
   */
  emitDeclarations?: boolean;
  /**
   * Bundle `node_modules` into the output instead of leaving them external. `true` bundles every dependency except Node builtins, packages with native addons and packages that read their own files at runtime; an object with `exclude` also keeps the listed packages external. External packages are pinned in a generated package.json. Only has an effect with the `rspack` builder.
   *
   * @default false
   */
  bundleDependencies?:
    | boolean
    | {
        /**
         * Packages to leave out of the bundle. They stay external together with their own dependencies and are pinned in the generated package.json.
         */
        exclude?: string[];
      };
  /**
   * (monorepo only) Names of library projects whose assets should also be copied when building this application.
   */
  includeLibraryAssets?: string[];
}
export interface PluginOptions {
  /**
   * If set to true, plugin will generate descriptions and example values for properties based on comments.
   *
   * @default true
   */
  introspectComments?: boolean;
  [k: string]: unknown | undefined;
}
export interface GraphQLPluginOptions {
  /**
   * (GraphQL Only) GraphQL types files suffix. Default value: ['.input.ts', '.args.ts', '.entity.ts', '.model.ts']. See https://docs.nestjs.com/graphql/cli-plugin#using-the-cli-plugin for details.
   *
   * @default [".input.ts",".args.ts",".entity.ts",".model.ts"]
   */
  typeFileNameSuffix?: unknown[];
  [k: string]: unknown | undefined;
}
export interface SwaggerPluginOptions {
  /**
   * (Swagger Only) DTO (Data Transfer Object) files suffix. Default value: ['.dto.ts', '.entity.ts']. See https://docs.nestjs.com/openapi/cli-plugin#using-the-cli-plugin for details
   *
   * @default [".dto.ts",".entity.ts"]
   */
  dtoFileNameSuffix?: string[];
  /**
   * (Swagger Only) Controller files suffix. See https://docs.nestjs.com/openapi/cli-plugin#using-the-cli-plugin for details
   *
   * @default ".controller.ts"
   */
  controllerFileNameSuffix?: string;
  /**
   * (Swagger Only) If set to true, the module will reuse class-validator validation decorators (e.g. @Max(10) will add max: 10 to schema definition). See https://docs.nestjs.com/openapi/cli-plugin#using-the-cli-plugin for details
   *
   * @default true
   */
  classValidatorShim?: boolean;
  /**
   * (Swagger Only) The property key to set the comment text to on ApiProperty. See https://docs.nestjs.com/openapi/cli-plugin#using-the-cli-plugin for details
   *
   * @default "description"
   */
  dtoKeyOfComment?: string;
  /**
   * (Swagger Only) The property key to set the comment text to on ApiOperation. See https://docs.nestjs.com/openapi/cli-plugin#using-the-cli-plugin for details
   *
   * @default "description"
   */
  controllerKeyOfComment?: string;
  [k: string]: unknown | undefined;
}
/**
 * A map with keys specifying global generate options and values specifying the option setting. See https://docs.nestjs.com/cli/monorepo#global-generate-options for details
 */
export interface GenerateOptions {
  spec?: GenerateSpecOptions;
  /**
   * @default false
   */
  flat?: GenerateFlatOptions;
  /**
   * @default ""
   */
  baseDir?: GenerateBaseDirOptions;
  /**
   * Suffix used for the spec files of generated elements.
   *
   * @default "spec"
   */
  specFileSuffix?: string;
}
export interface ProjectConfiguration {
  type?: string;
  root?: string;
  entryFile?: string;
  /**
   * The binary used by `nest start` to run the compiled application.
   *
   * @default "node"
   */
  exec?: string;
  sourceRoot?: string;
  /**
   * @default {}
   */
  compilerOptions?: CompilerOptions;
  /**
   * @default {}
   */
  generateOptions?: GenerateOptions;
}
