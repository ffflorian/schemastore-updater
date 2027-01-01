/* eslint-disable */

/**
 * buf.yaml is used to define a module. It's the primary configuration file, and is responsible for the module's name, dependencies, and lint and breaking configuration.
 */
export type BufYaml = (
  | {
      version: 'v2';
      /**
       * Optional. A Buf Schema Registry (BSR) path that uniquely identifies the module at path ".". Can only be used when modules is not specified.
       */
      name?: string;
      /**
       * Required. Defines the list of modules that will be built together in this workspace. Any dependencies that the files have on each other are automatically taken into account when building and shouldn't be declared in the deps section.
       */
      modules?: {
        /**
         * Required. The path to a directory containing Protobuf files, which must be defined relative to the workspace root (the directory that contains the buf.yaml file). All path values must point to directories within the workspace.
         */
        path?: string;
        /**
         * Optional. A Buf Schema Registry (BSR) path that uniquely identifies this directory. The name must be a valid module name and it defines the BSR repository that contains the commit and label history and generated artifacts for the Protobuf files in the directory.
         */
        name?: string;
        /**
         * Optional. Lists directories within this directory to include in Protobuf file discovery. Only directories added to this list are included in Buf operations.
         */
        includes?: string[];
        /**
         * Optional. Lists directories within this directory to exclude from Protobuf file discovery. Any directories added to this list are completely skipped and excluded from Buf operations. We don't recommend using this option, but in some situations it's unavoidable.
         */
        excludes?: string[];
        lint?: V2Lint;
        breaking?: V2Breaking;
        [k: string]: unknown | undefined;
      }[];
      /**
       * Optional. Declares one or more modules that your workspace depends on. Each deps entry must be a module name, which is directly associated with a BSR repository, and can also include a specific reference, which is either a commit ID or a label. Dependencies are shared between all modules in the set. Buf tooling already accounts for dependencies between the modules that are part of the set, so they shouldn't be declared here.
       */
      deps?: string[];
      lint?: V2Lint;
      breaking?: V2Breaking;
      /**
       * Optional. Custom lint or breaking change rule plugins applied across all modules in the workspace.
       */
      plugins?: {
        /**
         * Required. Path to a plugin binary or remote BSR plugin reference. Alternatively, a list of strings: the plugin followed by arguments passed to the plugin binary.
         */
        plugin: string | [string, ...string[]];
        /**
         * Optional. Key-value configuration pairs for plugin customization.
         */
        options?: {
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      }[];
      /**
       * Optional. YAML-based rule sets shareable across workspaces. Each entry references a local buf.policy.yaml file or a remote BSR policy.
       */
      policies?: {
        /**
         * Required. Local file path or BSR policy reference.
         */
        policy: string;
        /**
         * Optional. Files or directories excluded from all rules in this policy. Paths must be relative to the buf.yaml file.
         */
        ignore?: string[];
        /**
         * Optional. Excludes specific policy rules for certain paths. Keys are rule IDs; values are arrays of paths relative to the buf.yaml file.
         */
        ignore_only?: {
          [k: string]: string[] | undefined;
        };
        [k: string]: unknown | undefined;
      }[];
    }
  | {
      version: 'v1' | 'v1beta1';
      /**
       * The name is optional, and uniquely identifies your module. The name must be a valid module name and is directly associated with the repository that owns it.
       */
      name?: string;
      /**
       * The deps key is optional, and declares one or more modules that your module depends on. Each deps entry must be a module reference, and, is directly associated with a repository, as well as a reference, which is either a tag or commit.
       */
      deps?: string[];
      /**
       * The build key is optional, and is used to control how buf builds modules.
       */
      build?: {
        /**
         * Optional. Lists directories within this directory to include in Protobuf file discovery. Only directories added to this list are included in Buf operations.
         */
        includes?: string[];
        /**
         * The excludes key is optional, and lists directories to ignore from .proto file discovery. Any directories added to this list are completely skipped and excluded in the module. We do not recommend using this option in general, however in some situations it is unavoidable.
         */
        excludes?: string[];
        [k: string]: unknown | undefined;
      };
      /**
       * The lint key is optional, and specifies the lint rules enforced on the files in the module. See https://buf.build/docs/lint/rules.
       */
      lint?: {
        /**
         * The use key is optional, and lists the IDs or categories to use for linting.
         *
         * @default ["DEFAULT"]
         */
        use?: LintRule[];
        /**
         * The except key is optional, and removes IDs or categories from the use list.
         */
        except?: LintRule[];
        /**
         * The ignore key is optional, and allows directories or files to be excluded from all lint rules when running buf lint. If a directory is ignored, then all files and subfolders of the directory will also be ignored. The specified directory or file paths must be relative to the buf.yaml.
         */
        ignore?: string[];
        ignore_only?: LintIgnoreOnly;
        /**
         * The allow_comment_ignores key is optional, and turns on comment-driven ignores. We do not recommend using this option in general, however in some situations it is unavoidable. See https://buf.build/docs/configuration/v1/buf-yaml#allow_comment_ignores.
         *
         * @default false
         */
        allow_comment_ignores?: boolean;
        /**
         * The enum_zero_value_suffix key is optional, and controls the behavior of the ENUM_ZERO_VALUE_SUFFIX lint rule. See https://buf.build/docs/configuration/v1/buf-yaml#enum_zero_value_suffix.
         *
         * @default "_UNSPECIFIED"
         */
        enum_zero_value_suffix?: string;
        /**
         * The rpc_allow_same_request_response key is optional, and allows the same message type to be used for a single RPC's request and response type. We do not recommend using this option in general.
         *
         * @default false
         */
        rpc_allow_same_request_response?: boolean;
        /**
         * The rpc_allow_google_protobuf_empty_requests key is optional, and allows RPC requests to be google.protobuf.Empty messages. This can be set if you want to allow messages to be void forever, that is, to never take any parameters. We do not recommend using this option in general.
         *
         * @default false
         */
        rpc_allow_google_protobuf_empty_requests?: boolean;
        /**
         * The rpc_allow_google_protobuf_empty_responses key is optional, and allows RPC responses to be google.protobuf.Empty messages. This can be set if you want to allow messages to never return any parameters. We do not recommend using this option in general.
         *
         * @default false
         */
        rpc_allow_google_protobuf_empty_responses?: boolean;
        /**
         * The service_suffix key is optional, and controls the behavior of the SERVICE_SUFFIX lint rule. See https://buf.build/docs/configuration/v1/buf-yaml#service_suffix.
         *
         * @default "Service"
         */
        service_suffix?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * The breaking key is optional, and specifies the breaking change detection rules enforced on the files contained within the module.
       */
      breaking?: {
        /**
         * The use key is optional, and lists the IDs or categories to use for breaking change detection. The default value is the single item FILE, which is what we recommend.
         *
         * @default ["FILE"]
         */
        use?: BreakingRule[];
        /**
         * The except key is optional, and removes IDs or categories from the use list. We do not recommend using this option in general.
         */
        except?: BreakingRule[];
        /**
         * The ignore key is optional, and allows directories or files to be excluded from all breaking rules when running buf breaking. If a directory is ignored, then all files and subfolders of the directory will also be ignored. The specified directory or file paths must be relative to the buf.yaml. This option can be useful for ignoring packages that are in active development but not deployed in production, especially alpha or beta packages, and we expect ignore to be commonly used for this case.
         */
        ignore?: string[];
        ignore_only?: BreakingIgnoreOnly;
        /**
         * The ignore_unstable_packages key is optional, and ignores packages with a last component that is one of the unstable forms recognized by PACKAGE_VERSION_SUFFIX.
         *
         * @default false
         */
        ignore_unstable_packages?: boolean;
        [k: string]: unknown | undefined;
      };
    }
) & {
  /**
   * The version key is required, and defines the current configuration version. The accepted values are `v2`, `v1`, and `v1beta1`.
   */
  version: 'v2' | 'v1' | 'v1beta1';
};
/**
 * https://buf.build/docs/lint/rules
 */
export type LintRule = string;
/**
 * https://buf.build/docs/breaking/rules
 */
export type BreakingRule = string;

/**
 * Optional. The lint settings you specify in this section are the default for all modules in the workspace, but can be replaced for individual modules by specifying different settings at the module level. Module-level settings have all of the same fields and behavior as workspace-level settings. If no lint settings are specified for the workspace, it uses the default settings.
 */
export interface V2Lint {
  /**
   * Optional. Lists the categories and/or specific rules to use. The STANDARD category is used if lint is unset.
   *
   * @default ["STANDARD"]
   */
  use?: LintRule[];
  /**
   * Optional. Removes rules or categories from the use list.
   */
  except?: LintRule[];
  /**
   * Optional. Excludes specific directories or files from all lint rules. If a directory is ignored, then all files and subfolders of the directory are also ignored. The specified paths must be relative to the buf.yaml file.
   */
  ignore?: string[];
  ignore_only?: LintIgnoreOnly;
  /**
   * Optional. Default is false if unset. If this option is set to true, you can't add leading comments within Protobuf files to ignore lint errors for certain components within the files. If the option is unset, for any line in a leading comment that starts with buf:lint:ignore <rule_id>, the linter ignores errors for that rule.
   */
  disallow_comment_ignores?: boolean;
  /**
   * Optional. Controls the behavior of the ENUM_ZERO_VALUE_SUFFIX lint rule. By default, this rule verifies that the zero value of all enums ends in _UNSPECIFIED, as recommended by the Google Protobuf Style Guide.
   *
   * @default "_UNSPECIFIED"
   */
  enum_zero_value_suffix?: string;
  /**
   * Optional. Allows the same message type to be used for a single RPC's request and response type. We don't recommend using this option.
   */
  rpc_allow_same_request_response?: boolean;
  /**
   * Optional. Allows RPC requests to be google.protobuf.Empty messages. You can set this if you want to allow messages to be void forever and never take any parameters. We don't recommend using this option.
   */
  rpc_allow_google_protobuf_empty_requests?: boolean;
  /**
   * Optional. Allows RPC responses to be google.protobuf.Empty messages. You can set this if you want to allow messages to never return any parameters. We don't recommend using this option.
   */
  rpc_allow_google_protobuf_empty_responses?: boolean;
  /**
   * Optional. Controls the behavior of the SERVICE_SUFFIX lint rule. By default, this rule verifies that all service names are suffixed with Service.
   *
   * @default "Service"
   */
  service_suffix?: string;
  /**
   * Optional. Disables Buf's built-in lint rules when set to true. Defaults to false.
   *
   * @default false
   */
  disable_builtin?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Optional. Allows directories or files to be excluded from specific lint categories or rules. As with ignore, the paths must be relative to buf.yaml.
 */
export interface LintIgnoreOnly {
  STANDARD?: string[];
  DEFAULT?: string[];
  BASIC?: string[];
  MINIMAL?: string[];
  COMMENTS?: string[];
  UNARY_RPC?: string[];
  DIRECTORY_SAME_PACKAGE?: string[];
  PACKAGE_DEFINED?: string[];
  PACKAGE_DIRECTORY_MATCH?: string[];
  PACKAGE_SAME_DIRECTORY?: string[];
  ENUM_PASCAL_CASE?: string[];
  ENUM_VALUE_UPPER_SNAKE_CASE?: string[];
  FIELD_LOWER_SNAKE_CASE?: string[];
  MESSAGE_PASCAL_CASE?: string[];
  ONEOF_LOWER_SNAKE_CASE?: string[];
  PACKAGE_LOWER_SNAKE_CASE?: string[];
  RPC_PASCAL_CASE?: string[];
  SERVICE_PASCAL_CASE?: string[];
  PACKAGE_SAME_CSHARP_NAMESPACE?: string[];
  PACKAGE_SAME_GO_PACKAGE?: string[];
  PACKAGE_SAME_JAVA_MULTIPLE_FILES?: string[];
  PACKAGE_SAME_JAVA_PACKAGE?: string[];
  PACKAGE_SAME_PHP_NAMESPACE?: string[];
  PACKAGE_SAME_RUBY_PACKAGE?: string[];
  PACKAGE_SAME_SWIFT_PREFIX?: string[];
  ENUM_FIRST_VALUE_ZERO?: string[];
  ENUM_NO_ALLOW_ALIAS?: string[];
  IMPORT_NO_WEAK?: string[];
  IMPORT_NO_PUBLIC?: string[];
  IMPORT_USED?: string[];
  ENUM_VALUE_PREFIX?: string[];
  ENUM_ZERO_VALUE_SUFFIX?: string[];
  FIELD_NOT_REQUIRED?: string[];
  FILE_LOWER_SNAKE_CASE?: string[];
  RPC_REQUEST_RESPONSE_UNIQUE?: string[];
  RPC_REQUEST_STANDARD_NAME?: string[];
  RPC_RESPONSE_STANDARD_NAME?: string[];
  PACKAGE_VERSION_SUFFIX?: string[];
  PROTOVALIDATE?: string[];
  SERVICE_SUFFIX?: string[];
  COMMENT_ENUM?: string[];
  COMMENT_ENUM_VALUE?: string[];
  COMMENT_FIELD?: string[];
  COMMENT_MESSAGE?: string[];
  COMMENT_ONEOF?: string[];
  COMMENT_RPC?: string[];
  COMMENT_SERVICE?: string[];
  RPC_NO_CLIENT_STREAMING?: string[];
  RPC_NO_SERVER_STREAMING?: string[];
  PACKAGE_NO_IMPORT_CYCLE?: string[];
  SYNTAX_SPECIFIED?: string[];
  STABLE_PACKAGE_NO_IMPORT_UNSTABLE?: string[];
  [k: string]: unknown | undefined;
}
/**
 * Optional. Specifies the breaking change detection rules enforced on the Protobuf files in the directory.
 */
export interface V2Breaking {
  /**
   * Optional. Lists the rules or categories to use for breaking change detection. The FILE category is used if breaking is unset, which is conservative and appropriate for most teams.
   *
   * @default ["FILE"]
   */
  use?: BreakingRule[];
  /**
   * Optional. Removes rules or categories from the use list. We don't recommend using this option.
   */
  except?: BreakingRule[];
  /**
   * Optional. Excludes specific directories or files from all breaking change detection rules. If a directory is ignored, then all files and subfolders of the directory are also ignored. The specified paths must be relative to the buf.yaml file. This option can be useful for ignoring packages that are in active development but not deployed in production, especially alpha or beta packages. If you want to ignore all alpha,beta, or test packages, we recommend using the ignore_unstable_packages setting instead.
   */
  ignore?: string[];
  ignore_only?: BreakingIgnoreOnly;
  /**
   * Optional. Ignores packages with a last component that's one of the unstable forms recognized by the Buf linter's PACKAGE_VERSION_SUFFIX rule.
   */
  ignore_unstable_packages?: boolean;
  /**
   * Optional. Disables Buf's built-in breaking change detection rules when set to true. Defaults to false.
   *
   * @default false
   */
  disable_builtin?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Optional. Allows directories or files to be excluded from specific breaking change detection categories or rules. As with ignore, the paths must be relative to buf.yaml. We do not recommend this option in general.
 */
export interface BreakingIgnoreOnly {
  FILE?: string[];
  PACKAGE?: string[];
  WIRE_JSON?: string[];
  WIRE?: string[];
  ENUM_NO_DELETE?: string[];
  ENUM_SAME_JSON_FORMAT?: string[];
  ENUM_SAME_TYPE?: string[];
  ENUM_VALUE_NO_DELETE?: string[];
  ENUM_VALUE_NO_DELETE_UNLESS_NAME_RESERVED?: string[];
  ENUM_VALUE_NO_DELETE_UNLESS_NUMBER_RESERVED?: string[];
  ENUM_VALUE_SAME_NAME?: string[];
  EXTENSION_MESSAGE_NO_DELETE?: string[];
  EXTENSION_NO_DELETE?: string[];
  FIELD_NO_DELETE?: string[];
  FIELD_NO_DELETE_UNLESS_NAME_RESERVED?: string[];
  FIELD_NO_DELETE_UNLESS_NUMBER_RESERVED?: string[];
  FIELD_SAME_CARDINALITY?: string[];
  FIELD_SAME_CPP_STRING_TYPE?: string[];
  FIELD_SAME_CTYPE?: string[];
  FIELD_SAME_DEFAULT?: string[];
  FIELD_SAME_JAVA_UTF8_VALIDATION?: string[];
  FIELD_SAME_JSON_NAME?: string[];
  FIELD_SAME_JSTYPE?: string[];
  FIELD_SAME_LABEL?: string[];
  FIELD_SAME_NAME?: string[];
  FIELD_SAME_ONEOF?: string[];
  FIELD_SAME_TYPE?: string[];
  FIELD_SAME_UTF8_VALIDATION?: string[];
  FIELD_WIRE_COMPATIBLE_CARDINALITY?: string[];
  FIELD_WIRE_COMPATIBLE_TYPE?: string[];
  FIELD_WIRE_JSON_COMPATIBLE_CARDINALITY?: string[];
  FIELD_WIRE_JSON_COMPATIBLE_TYPE?: string[];
  FILE_NO_DELETE?: string[];
  FILE_SAME_CC_ENABLE_ARENAS?: string[];
  FILE_SAME_CC_GENERIC_SERVICES?: string[];
  FILE_SAME_CSHARP_NAMESPACE?: string[];
  FILE_SAME_GO_PACKAGE?: string[];
  FILE_SAME_JAVA_GENERIC_SERVICES?: string[];
  FILE_SAME_JAVA_MULTIPLE_FILES?: string[];
  FILE_SAME_JAVA_OUTER_CLASSNAME?: string[];
  FILE_SAME_JAVA_PACKAGE?: string[];
  FILE_SAME_JAVA_STRING_CHECK_UTF8?: string[];
  FILE_SAME_OBJC_CLASS_PREFIX?: string[];
  FILE_SAME_OPTIMIZE_FOR?: string[];
  FILE_SAME_PACKAGE?: string[];
  FILE_SAME_PHP_CLASS_PREFIX?: string[];
  FILE_SAME_PHP_GENERIC_SERVICES?: string[];
  FILE_SAME_PHP_METADATA_NAMESPACE?: string[];
  FILE_SAME_PHP_NAMESPACE?: string[];
  FILE_SAME_PY_GENERIC_SERVICES?: string[];
  FILE_SAME_RUBY_PACKAGE?: string[];
  FILE_SAME_SWIFT_PREFIX?: string[];
  FILE_SAME_SYNTAX?: string[];
  MESSAGE_NO_DELETE?: string[];
  MESSAGE_NO_REMOVE_STANDARD_DESCRIPTOR_ACCESSOR?: string[];
  MESSAGE_SAME_JSON_FORMAT?: string[];
  MESSAGE_SAME_MESSAGE_SET_WIRE_FORMAT?: string[];
  MESSAGE_SAME_REQUIRED_FIELDS?: string[];
  ONEOF_NO_DELETE?: string[];
  PACKAGE_ENUM_NO_DELETE?: string[];
  PACKAGE_EXTENSION_NO_DELETE?: string[];
  PACKAGE_MESSAGE_NO_DELETE?: string[];
  PACKAGE_NO_DELETE?: string[];
  PACKAGE_SERVICE_NO_DELETE?: string[];
  RESERVED_ENUM_NO_DELETE?: string[];
  RESERVED_MESSAGE_NO_DELETE?: string[];
  RPC_NO_DELETE?: string[];
  RPC_SAME_CLIENT_STREAMING?: string[];
  RPC_SAME_IDEMPOTENCY_LEVEL?: string[];
  RPC_SAME_REQUEST_TYPE?: string[];
  RPC_SAME_RESPONSE_TYPE?: string[];
  RPC_SAME_SERVER_STREAMING?: string[];
  SERVICE_NO_DELETE?: string[];
  [k: string]: unknown | undefined;
}
