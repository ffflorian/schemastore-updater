/* eslint-disable */

/**
 * buf.gen.yaml is a configuration file used by the buf generate command to generate integration code for the languages of your choice.
 */
export type BufGenYaml = (
  | {
      version: 'v2';
      /**
       * Optional. When set to true, buf generate deletes all directories, zip files, and/or jar files specified by the out field for each plugin before running code generation.
       *
       * @default false
       */
      clean?: boolean;
      /**
       * The managed key is used to enable managed mode, an advanced feature that allows you to specify Protobuf file and field options without defining them in the Protobuf files. See Managed mode for details about default behavior and accepted values for each available option key.
       */
      managed?: {
        /**
         * Required if any other managed keys are set. Default is false. If a file or field option has no default, then managed mode doesn't modify that option and will only modify it if an override rule is specified.
         *
         * @default false
         */
        enabled?: boolean;
        /**
         * Optional. Allows you to granularly disable managed mode for either file options or field options by specifying a list of rules. There are two types of rules: file option or field option. For both types of disable rules, you can set any combination of keys and the union is used to determine the combination of file and field options that managed mode doesn't modify. A disable rule must have at least one key set.
         */
        disable?: {
          module?: string;
          path?: string;
          file_option?: string;
          field_option?: string;
          field?: string;
        }[];
        /**
         * Optional. Allows you to granularly override the file and field options that managed mode handles. Similar to disable rules, there are two types of override rules: field option or file option. For each override rule, you must provide an option and a valid value based on the option. You can then choose to set a path and/or module to filter the files that the override rule applies to. The rules will be applied instead of managed mode's default behavior, unless an option or file has an applicable disable rule.
         */
        override?: {
          file_option?: string;
          /**
           * The value to set for the option. Boolean options (java_multiple_files, java_string_check_utf8, cc_enable_arenas) take a boolean, the others take a string.
           */
          value?: string | boolean;
          path?: string;
          module?: string;
          field_option?: string;
          field?: string;
        }[];
      };
      /**
       * Required. Each entry in the plugins key is a protoc plugin configuration. Plugins are invoked in parallel and their outputs are written in the order you specify here.
       */
      plugins: {
        /**
         * Indicates a remote plugin hosted on either the public BSR or a private BSR. Its value must be in the form of <REMOTE>/<ORGANIZATION>/<PLUGIN>.
         */
        remote?: string;
        /**
         * The revision of the remote plugin. Only valid when specified with the `remote` key.
         */
        revision?: number;
        /**
         * Only applies to the code generators that are built into protoc. The following values for this field result in invoking protoc instead of a dedicated plugin binary. If you specify this type of plugin, you must also provide the protoc_path value as a string.
         */
        protoc_builtin?: string;
        protoc_path?: string | string[];
        /**
         * A string or list of strings that point to the names of plugin binaries on your ${PATH}, or to its relative or absolute location on disk. If you specify a list of strings, the first is the local name, and the subsequent strings are considered arguments passed to the binary.
         */
        local?: string | [string, ...string[]];
        /**
         * Required. Controls where the generated files are deposited for a given plugin. Although absolute paths are supported, this configuration is typically a relative output directory to where buf generate is run.
         */
        out: string;
        /**
         * Optional. Specifies one or more plugin options for a plugin. You can provide options as either a single string or a list of strings.
         */
        opt?: string | [string, ...string[]];
        /**
         * Optional. Specifies the invocation strategy to use.
         */
        strategy?: 'directory' | 'all';
        /**
         * Optional. Generates all imports except for Well-Known Types. This setting works the same as the --include-imports flag on buf generate—if they conflict with each other, the flag gets precedence.
         */
        include_imports?: boolean;
        /**
         * Optional. Generates Well-Known Types. Can't be set without --include-imports. This setting works the same as the --include-wkt flag on buf generate—if they conflict with each other, the flag gets precedence.
         */
        include_wkt?: boolean;
        types?: Types;
        exclude_types?: ExcludeTypes;
      }[];
      /**
       * Optional. A list of inputs to generate code for.
       */
      inputs?: (
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a local directory path as the input, with the location as the value. The path should be a valid module or workspace root, or a directory of Protobuf files. The path can be relative to the workspace or absolute.
             */
            directory: string;
            binary_image?: never;
            git_repo?: never;
            json_image?: never;
            module?: never;
            proto_file?: never;
            tarball?: never;
            text_image?: never;
            yaml_image?: never;
            zip_archive?: never;
          }
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a remote BSR module as the input, with the location as the value. A commit or label can also be specified.
             */
            module: string;
            binary_image?: never;
            directory?: never;
            git_repo?: never;
            json_image?: never;
            proto_file?: never;
            tarball?: never;
            text_image?: never;
            yaml_image?: never;
            zip_archive?: never;
          }
        | ((
            | {
                commit?: never;
              }
            | {
                tag?: never;
              }
          ) & {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a Git repo as the input, with the location as the key value. The path to the Git repository can be either a local .git directory or a remote location (http/https/ssh/git). Note that remote http://, https://, ssh://, and git:// locations must be prefixed with their scheme.
             */
            git_repo: string;
            /**
             * Use a specific branch of the repo as the input.
             */
            branch?: string;
            /**
             * Use a specific full commit hash of the repo as the input. Can't be combined with tag.
             */
            commit?: string;
            /**
             * Use a specific commit or tag in the repo as the input.
             */
            tag?: string;
            /**
             * Use an explicit reference in the repo as the input. Any valid input to git checkout is accepted, but most Git hosts (including GitHub) only allow fetching by reference and not commits by sha. Use git ls-remote --refs to get a list of available references and their corresponding commits.
             */
            ref?: string;
            /**
             * Use a specific subdirectory of the repo as the base directory of the input
             */
            subdir?: string;
            /**
             * Specifies how deep within the repo to generate. Defaults to 50 if ref is specified.
             */
            depth?: number;
            /**
             * Whether to recursively clone the submodules of the repo.
             */
            recurse_submodules?: boolean;
          } & {
            binary_image?: never;
            directory?: never;
            json_image?: never;
            module?: never;
            proto_file?: never;
            tarball?: never;
            text_image?: never;
            yaml_image?: never;
            zip_archive?: never;
          })
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a local or remote (http/https) tarball, with the location as the value. When generating, strip_components is applied before subdir.
             */
            tarball: string;
            /**
             * Reads at the relative path and strips some number of components.
             */
            strip_components?: number;
            /**
             * Reads at the relative path and uses the subdirectory specified within the archive as the base directory.
             */
            subdir?: string;
            /**
             * Compression is automatically detected if the file extension is .tgz, .tar.gz, or .tar.zst but can be manually specified here.
             */
            compression?: 'gzip' | 'zstd';
            binary_image?: never;
            directory?: never;
            git_repo?: never;
            json_image?: never;
            module?: never;
            proto_file?: never;
            text_image?: never;
            yaml_image?: never;
            zip_archive?: never;
          }
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a local or remote (http/https) zip archive, with the location as the value. When generating, strip_components is applied before subdir.
             */
            zip_archive: string;
            /**
             * Reads at the relative path and strips some number of components.
             */
            strip_components?: number;
            /**
             * Reads at the relative path and uses the subdirectory specified within the archive as the base directory.
             */
            subdir?: string;
            binary_image?: never;
            directory?: never;
            git_repo?: never;
            json_image?: never;
            module?: never;
            proto_file?: never;
            tarball?: never;
            text_image?: never;
            yaml_image?: never;
          }
        | {
            types?: [string, ...string[]];
            exclude_types?: [string, ...string[]];
            paths?: [string, ...string[]];
            exclude_paths?: [string, ...string[]];
            /**
             * Specifies a single .proto file as the input, with the location as the value. The path can be relative to the workspace or absolute.
             */
            proto_file: string;
            /**
             * Include all other files in the package and their imports for the specified .proto file.
             */
            include_package_files?: boolean;
            binary_image?: never;
            directory?: never;
            git_repo?: never;
            json_image?: never;
            module?: never;
            tarball?: never;
            text_image?: never;
            yaml_image?: never;
            zip_archive?: never;
          }
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a Buf image in binary format as the input, with the location as the value.
             */
            binary_image: string;
            /**
             * Compression is automatically detected if the file extension is .gz or .zst but can be manually specified here.
             */
            compression?: 'gzip' | 'zstd';
            directory?: never;
            git_repo?: never;
            json_image?: never;
            module?: never;
            proto_file?: never;
            tarball?: never;
            text_image?: never;
            yaml_image?: never;
            zip_archive?: never;
          }
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a Buf image in JSON format as the input, with the location as the value.
             */
            json_image: string;
            /**
             * Compression is automatically detected if the file extension is .gz or .zst but can be manually specified here.
             */
            compression?: 'gzip' | 'zstd';
            binary_image?: never;
            directory?: never;
            git_repo?: never;
            module?: never;
            proto_file?: never;
            tarball?: never;
            text_image?: never;
            yaml_image?: never;
            zip_archive?: never;
          }
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a Buf image in YAML format as the input, with the location as the value.
             */
            yaml_image: string;
            /**
             * Compression is automatically detected if the file extension is .gz or .zst but can be manually specified here.
             */
            compression?: 'gzip' | 'zstd';
            binary_image?: never;
            directory?: never;
            git_repo?: never;
            json_image?: never;
            module?: never;
            proto_file?: never;
            tarball?: never;
            text_image?: never;
            zip_archive?: never;
          }
        | {
            types?: Types;
            exclude_types?: ExcludeTypes;
            paths?: Paths;
            exclude_paths?: ExcludePaths;
            /**
             * Specifies a Buf image in text format as the input, with the location as the value.
             */
            text_image: string;
            /**
             * Compression is automatically detected if the file extension is .gz or .zst but can be manually specified here.
             */
            compression?: 'gzip' | 'zstd';
            binary_image?: never;
            directory?: never;
            git_repo?: never;
            json_image?: never;
            module?: never;
            proto_file?: never;
            tarball?: never;
            yaml_image?: never;
            zip_archive?: never;
          }
      )[];
    }
  | {
      version?: 'v1' | 'v1beta1';
      /**
       * Required. Each entry in the plugins key is a protoc plugin configuration. Plugins are invoked in parallel and their outputs are written in the order you specify here.
       */
      plugins: {
        /**
         * Required. The name of the plugin to use—can be local or remote. See https://buf.build/docs/configuration/v1/buf-gen-yaml#plugin.
         */
        plugin?: string;
        name?: string;
        /**
         * @deprecated
         */
        remote?: string;
        /**
         * Required. Controls where the generated files are deposited for a given plugin. Although absolute paths are supported, this configuration is typically a relative output directory to where buf generate is run.
         */
        out: string;
        /**
         * Optional. Specifies one or more plugin options for each plugin independently. You can provide options as either a single string or a list of strings.
         */
        opt?: string | string[];
        /**
         * Optional. Only works with local plugins. Overrides the default location and explicitly specifies where to locate the plugin.
         */
        path?: string | string[];
        /**
         * Optional. May be used along with the plugin field to pin an exact version of a remote plugin. In most cases, we recommend omitting revision, in which case the latest revision of that version of the plugin will be used (automatically pulling in the latest bug fixes).
         */
        revision?: number;
        /**
         * Optional. Specifies the invocation strategy to use. See https://buf.build/docs/configuration/v1/buf-gen-yaml#strategy.
         */
        strategy?: 'directory' | 'all';
        /**
         * Optional. Only applies to the code generators that are built in to protoc. Normally, a plugin is a separate executable with a binary name like protoc-gen-<name>. But for a handful of plugins, the executable used is protoc itself. See https://buf.build/docs/configuration/v1/buf-gen-yaml#protoc_path.
         */
        protoc_path?: string | string[];
        types?: Types;
        exclude_types?: ExcludeTypes;
      }[];
      /**
       * The managed key is used to configure managed mode, an advanced feature for Protobuf options. See https://buf.build/docs/generate/managed-mode.
       */
      managed?: {
        /**
         * Required if any other managed keys are set. Setting enabled equal to true with no other keys set enables managed mode according to default behavior. See https://buf.build/docs/generate/managed-mode#default-behavior.
         */
        enabled?: boolean;
        /**
         * Optional. If unset, this option is left as specified in your .proto files. As of Protocol Buffers release v3.14.0, changing this value no longer has any effect.
         */
        cc_enable_arenas?: boolean;
        /**
         * Optional. Controls the default C# namespace for classes generated from all of the .proto files contained within the input. Managed mode generates C# files with a top-level namespace based on each .proto file’s package, with each part transformed to PascalCase.
         */
        csharp_namespace?: {
          /**
           * Optional. Removes the specified modules from the default csharp_namespace option behavior. The except keys must be valid module names.
           */
          except?: string[];
          /**
           * Optional. Overrides the csharp_namespace value used for specific modules. The override keys must be valid module names.
           */
          override?: {
            [k: string]: string | undefined;
          };
        };
        /**
         * Optional. Controls what the go_package value is set to for all of the .proto files contained within the input. If unset, this option is left as specified in your .proto files.
         */
        go_package_prefix?: {
          /**
           * Required if the go_package_prefix key is set. The default value is used as a prefix for the go_package value set in each of the files. It must be a relative file path that must not jump context from the current directory—that is, it must be subdirectories relative to the current working directory.
           */
          default: string;
          /**
           * Optional. Removes certain modules from the go_package option behavior. The except values must be valid module names. There are situations where you may want to enable managed mode for the go_package option in most of your Protobuf files, but not necessarily for all of your Protobuf files. This is particularly relevant for the buf.build/googleapis/googleapis module, which points its go_package value to an external repository. Popular libraries such as grpc-go depend on these go_package values, so it's important that managed mode does not overwrite them.
           */
          except?: string[];
          /**
           * Optional. Overrides the go_package file option value used for specific modules. The override keys must be valid module names. Additionally, the corresponding override values must be a valid Go import path and must not jump context from the current directory. As an example, ../external is invalid. This setting is used for workspace environments, where you have a module that imports from another module in the same workspace, and you need to generate the Go code for each module in different directories. This is particularly relevant for repositories that decouple their private API definitions from their public API definitions.
           */
          override?: {
            [k: string]: string | undefined;
          };
        };
        /**
         * Optional. Controls what the java_multiple_files value is set to for all of the .proto files contained within the input. The only accepted values are false and true. Managed mode defaults to true (Protobuf's default is false). See https://buf.build/docs/configuration/v1/buf-gen-yaml#java_multiple_files.
         */
        java_multiple_files?: boolean;
        /**
         * Optional. Controls what is prepended to the java_package value is set to for all of the .proto files contained within the input. If this is unset, managed mode's default value is `com`.
         */
        java_package_prefix?:
          | string
          | {
              /**
               * Required if the java_package_prefix key is set. The default value is used as a prefix for the java_package value set in each of the files.
               */
              default: string;
              /**
               * Optional. Removes the specified modules from the java_package option behavior. The except keys must be valid module names.
               */
              except?: string[];
              /**
               * Optional. Overrides the java_package option value used for specific modules. The override keys must be valid module names.
               */
              override?: {
                [k: string]: string | undefined;
              };
            };
        /**
         * Optional. Controls what the java_string_check_utf8 value is set to for all of the .proto files contained within the input. The only accepted values are false and true. If unset, this option is left as specified in your .proto files. Protobuf's default is false.
         */
        java_string_check_utf8?: boolean;
        /**
         * Optional. When managed mode is enabled, this defaults to an abbreviation of the package name as described in the default behavior section. The value is prepended to all generated classes. See https://buf.build/docs/generate/managed-mode#default-behavior.
         */
        objc_class_prefix?: {
          /**
           * Required if the objc_class_prefix key is set. Overrides managed mode's default value for the class prefix.
           */
          default: string;
          /**
           * Optional. Removes the specified modules from the objc_class_prefix option behavior. The except keys must be valid module names.
           */
          except?: string[];
          /**
           * Optional. Overrides any default objc_class_prefix option value for specific modules. The override keys must be valid module names.
           */
          override?: {
            [k: string]: string | undefined;
          };
        };
        /**
         * Optional. Controls what the optimize_for value is set to for all of the .proto files contained within the input. The only accepted values are SPEED, CODE_SIZE and LITE_RUNTIME. Managed mode will not modify this option if unset.
         */
        optimize_for?:
          | 'SPEED'
          | 'CODE_SIZE'
          | 'LITE_RUNTIME'
          | {
              /**
               * Required if the optimize_for key is set to an object. The default value is used as the optimize_for option for each of the files.
               */
              default: 'SPEED' | 'CODE_SIZE' | 'LITE_RUNTIME';
              /**
               * Optional. Removes the specified modules from the optimize_for option behavior. The except keys must be valid module names.
               */
              except?: string[];
              /**
               * Optional. Overrides the optimize_for option value used for specific modules. The override keys must be valid module names.
               */
              override?: {
                [k: string]: 'SPEED' | 'CODE_SIZE' | 'LITE_RUNTIME' | undefined;
              };
            };
        /**
         * Optional. Controls what the ruby_package value is set to for all of the .proto files contained within the input. Managed mode's default value is the package name with each package sub-name capitalized, with :: substituted for .
         */
        ruby_package?: {
          /**
           * Optional. Removes the specified modules from the ruby_package file option override behavior. The except keys must be valid module names.
           */
          except?: string[];
          /**
           * Optional. Overrides the ruby_package file option value used for specific modules. The override keys must be valid module names.
           */
          override?: {
            [k: string]: string | undefined;
          };
        };
        /**
         * Optional. Controls what the swift_prefix value is set to for all of the .proto files contained within the input. Managed mode does not set this option unless it is configured.
         */
        swift_prefix?: {
          /**
           * Optional. The value is used as the swift_prefix option for each of the files.
           */
          default?: string;
          /**
           * Optional. Removes the specified modules from the swift_prefix option behavior. The except keys must be valid module names.
           */
          except?: string[];
          /**
           * Optional. Overrides any default swift_prefix option value for specific modules. The override keys must be valid module names.
           */
          override?: {
            [k: string]: string | undefined;
          };
        };
        /**
         * Optional. This is a list of per-file overrides for each modifier. See https://buf.build/docs/configuration/v1/buf-gen-yaml#per-file-override.
         */
        override?: {
          CSHARP_NAMESPACE?: {
            [k: string]: string | undefined;
          };
          GO_PACKAGE?: {
            [k: string]: string | undefined;
          };
          JAVA_MULTIPLE_FILES?: {
            [k: string]: string | undefined;
          };
          JAVA_OUTER_CLASSNAME?: {
            [k: string]: string | undefined;
          };
          JAVA_PACKAGE?: {
            [k: string]: string | undefined;
          };
          JAVA_STRING_CHECK_UTF8?: {
            [k: string]: string | undefined;
          };
          OBJC_CLASS_PREFIX?: {
            [k: string]: string | undefined;
          };
          OPTIMIZE_FOR?: {
            [k: string]: string | undefined;
          };
          PHP_METADATA_NAMESPACE?: {
            [k: string]: string | undefined;
          };
          PHP_NAMESPACE?: {
            [k: string]: string | undefined;
          };
          RUBY_PACKAGE?: {
            [k: string]: string | undefined;
          };
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      /**
       * Optional. Limits code generation to the specified types.
       */
      types?: {
        include?: Types;
      };
    }
) & {
  /**
   * Required. Defines the current configuration version. Accepted values are `v2`, `v1`, or `v1beta1`.
   */
  version?: 'v2' | 'v1' | 'v1beta1';
};
/**
 * Include only the specified types when generating.
 */
export type Types = [string, ...string[]];
/**
 * Exclude the specified types when generating.
 */
export type ExcludeTypes = [string, ...string[]];
/**
 * Include only the specified paths when generating.
 */
export type Paths = [string, ...string[]];
/**
 * Exclude the specified paths when generating.
 */
export type ExcludePaths = [string, ...string[]];
