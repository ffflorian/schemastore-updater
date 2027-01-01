/* eslint-disable */

export type GasparConfig = (
  | {
      Models: unknown;
    }
  | {
      Controllers: unknown;
    }
) & {
  $schema?: string;
  Models?: Models;
  Controllers?: Controllers;
  GroupTypes?: GroupTypes;
  TypeTranslations?: OutputTypeTranslations;
  GlobalTypeTranslations?: GlobalTypeTranslations;
  /**
   * If the file output location cannot be found, you will get a build error; add "IgnoreMissingOutputLocations": true to skip the error. This is useful when you need to build in an environment where the output may not be available (e.g. docker); although it would usually be preferable to use dotnet build /p:RunGaspar=False in your scripts.
   *
   * @default false
   */
  IgnoreMissingOutputLocations?: boolean;
  /**
   * Set this to true to export all objects irrespective if they have [ExportFor] or not.
   *
   * @default false
   */
  IgnoreAnnotations?: boolean;
};
export type ModelsOutputDefinition = (
  | {
      Type: 'TypeScript';
      /**
       * Property types that are explicitly nullable (e.g. int?) will always be outputted with null types (e.g. number | null). Set this property to true to add null types to C# types that could be null if unset.
       * In short, if your C# project doesn't enable "nullable annotation context", set this to true.
       *
       * @default false
       */
      AddInferredNullables?: boolean;
      /**
       * If set to true, all nullable properties (those exported with | null) will additional have | undefined added to the type.
       *
       * @default false
       */
      NullablesAlsoUndefined?: boolean;
      /**
       * List of imports to include at the top of your exported model file.
       */
      Imports?: Imports;
    }
  | {
      Type: 'Angular' | 'Swift';
      [k: string]: unknown | undefined;
    }
  | {
      Type: 'Kotlin' | 'Proto';
      /**
       * Namespace to be used when generating .proto file outputs.
       */
      PackageNamespace: string;
    }
) & {
  /**
   * Output for
   */
  Type: 'TypeScript' | 'Angular' | 'Swift' | 'Kotlin' | 'Proto';
  /**
   * The location to output the translated file to (relative to the project root).
   */
  Location: string;
};
export type ControllersOutputDefinition = (
  | {
      Type: 'Angular';
      /**
       * If you would like to run your url through a function to ensure it is correct, or add environmental prefixes; you can provide the function name here.
       */
      UrlHandlerFunction?: string;
      /**
       * Property types that are explicitly nullable (e.g. int?) will always be outputted with null types (e.g. number | null). Set this property to true to add null types to C# types that could be null if unset.
       * In short, if your C# project doesn't enable "nullable annotation context", set this to true.
       *
       * @default false
       */
      AddInferredNullables?: boolean;
      /**
       * If set to true, all nullable properties (those exported with | null) will additional have | undefined added to the type.
       *
       * @default false
       */
      NullablesAlsoUndefined?: boolean;
      /**
       * The service communication export requires some extra code to handle the boilerplate requests. This is the name of the file that should be exported. If omitted, the code will be included at the top of the exported service communications file, which may cause issues if you're exporting from multiple projects.
       */
      HelperFile?: string;
      /**
       * Path to a file containing definitions for any custom types used in your service communications (excluding the extension, as is usual for TypeScript includes). Ideally, this is the file exported by the model export part of this application.
       */
      ModelPath?: string;
      /**
       * If an error is received from the requested endpoint, it will be absorbed (although it will always be seen in the browser console). The response will include the error details if you want to handle it from the calling class, but if you always want to show a message to the user (e.g. using a SnackBar), you can provide an error handler.
       */
      ErrorHandlerPath?: string;
      /**
       * When using the ErrorHandler (above), this controls what the message parameter contains.
       */
      DefaultErrorMessage?: 'None' | 'ServerResponse' | 'Generic';
      /**
       * List of imports to include at the top of your exported Service Communication class.
       */
      Imports?: Imports;
    }
  | {
      Type: 'CSharp';
      /**
       * If you would like to run your url through a function to ensure it is correct, or add environmental prefixes; you can provide the function name here.
       */
      UrlHandlerFunction?: string;
      /**
       * When using your exported service communication endpoint, if there's an error receiving the response or deserializing it, the error will be logged to the console (using Console.WriteLine). If you would like the error to be absorbed by your own logging system you can provide a static logging class name here.
       */
      LoggingReceiver?: string;
      /**
       * List of namespaces to include at the top of your exported Service Communication class. This would include the namespaces to custom types in the export, or your serializer and logging tools.
       */
      ModelNamespaces?: string[];
    }
  | {
      Type: 'Ocelot';
      /**
       * If specified, the scopes listed here will be outputted into the "AllowedScopes" section of "AuthenticationOptions" for all routes. Scopes can include {ServiceName}, {ServiceHost} or {ServicePort} to have those placeholders replaced (see the demo file).
       */
      DefaultScopes?: string[];
      ScopesByHttpMethod?: OcelotScopesByHttpMethod;
      /**
       * If true, the "AuthenticationOptions" section of the Ocelot config will not be outputted.
       *
       * @default false
       */
      NoAuth?: boolean;
      /**
       * If true, the "AllowedScopes" section of the Ocelot config will not be outputted.
       *
       * @default false
       */
      ExcludeScopes?: boolean;
    }
  | {
      Type: 'Python';
      /**
       * The service communication export requires some extra code to handle the boilerplate requests. This is the name of the file that should be exported. If omitted, the code will be included at the top of the exported service communications file, which may cause issues if you're exporting from multiple projects.
       */
      HelperFile?: string;
      Imports?: PythonImports;
    }
  | {
      Type: 'TypeScript';
      /**
       * If you would like to run your url through a function to ensure it is correct, or add environmental prefixes; you can provide the function name here.
       */
      UrlHandlerFunction?: string;
      /**
       * Property types that are explicitly nullable (e.g. int?) will always be outputted with null types (e.g. number | null). Set this property to true to add null types to C# types that could be null if unset.
       * In short, if your C# project doesn't enable "nullable annotation context", set this to true.
       *
       * @default false
       */
      AddInferredNullables?: boolean;
      /**
       * If set to true, all nullable properties (those exported with | null) will additional have | undefined added to the type.
       *
       * @default false
       */
      NullablesAlsoUndefined?: boolean;
      /**
       * The service communication export requires some extra code to handle the boilerplate requests. This is the name of the file that should be exported. If omitted, the code will be included at the top of the exported service communications file, which may cause issues if you're exporting from multiple projects.
       */
      HelperFile?: string;
      /**
       * Path to a file containing definitions for any custom types used in your service communications (excluding the extension, as is usual for TypeScript includes). Ideally, this is the file exported by the model export part of this application.
       */
      ModelPath?: string;
      /**
       * If an error is received from the requested endpoint, it will be absorbed (although it will always be seen in the browser console). The response will include the error details if you want to handle it from the calling class, but if you always want to show a message to the user (e.g. using a SnackBar), you can provide an error handler.
       */
      ErrorHandlerPath?: string;
      /**
       * When using the ErrorHandler (above), this controls what the message parameter contains.
       */
      DefaultErrorMessage?: 'None' | 'ServerResponse' | 'Generic';
      /**
       * List of imports to include at the top of your exported Service Communication class.
       */
      Imports?: Imports;
      SharedModelFiles?: SharedModelFiles;
    }
) & {
  /**
   * Output for
   */
  Type: 'Angular' | 'CSharp' | 'Ocelot' | 'Python' | 'TypeScript';
  /**
   * The location to output the translated file to (relative to the project root). You can include {ServiceName}, {ServiceHost} or {ServicePort} to have those placeholders replaced (see the demo file).
   */
  Location: string;
  /**
   * When building the service contract, you can prefix the url with this value; e.g. "http://myservice.com:81". The service url will be built from this followed by / then the action route. Can include {ServiceName}, {ServiceHost} or {ServicePort} to have those placeholders replaced (see the demo file).
   */
  UrlPrefix?: string;
};

/**
 * Options for outputting Models and Enums
 */
export interface Models {
  /**
   * List of file locations containing the models or controllers you wish to translate. Optional, if not provided will use all .cs files in the project.
   *
   * @default ["./**\/*.cs"]
   */
  Include?: string[];
  /**
   * List of file locations to exclude from the Include list
   */
  Exclude?: string[];
  /**
   * Output options. You must supply at least one of these.
   */
  Output: [ModelsOutputDefinition, ...ModelsOutputDefinition[]];
  /**
   * Enums will be written with their value, either set directly or from an Attribute (e.g. [EnumMember(Value = "name")]).
   *
   * @default true
   */
  UseEnumValue?: boolean;
  /**
   * For TypeScript, if true will export enums as types instead of TypeScript enums.
   *
   * @default false
   */
  StringLiteralTypesInsteadOfEnums?: boolean;
}
export interface Imports {
  [k: string]: string | undefined;
}
/**
 * Options for outputting service communication contracts for Controllers
 */
export interface Controllers {
  /**
   * List of file locations containing the models or controllers you wish to translate. Optional, if not provided will use all .cs files in the project.
   *
   * @default ["./**\/*.cs"]
   */
  Include?: string[];
  /**
   * List of file locations to exclude from the Include list
   */
  Exclude?: string[];
  /**
   * Output options. You must supply at least one of these.
   */
  Output: [ControllersOutputDefinition, ...ControllersOutputDefinition[]];
  /**
   * Used to name exported items, can also be used in paths.
   */
  ServiceName: string;
  /**
   * Used by Ocelot Export, and can be used in paths. Typically set to 'http' or 'https'
   */
  ServiceHost?: string;
  /**
   * Used by Ocelot Export, and can be used in paths.
   */
  ServicePort?: number;
}
/**
 * Dictionary keyed on scope names. Each element can contain an array of Http Methods; if the route matches a listed method, the key will be added to the "AllowedScopes" section of "AuthenticationOptions". Dictionary keys can include {ServiceName}, {ServiceHost} or {ServicePort} to have those placeholders replaced (see the demo file).
 */
export interface OcelotScopesByHttpMethod {
  [k: string]: unknown[] | undefined;
}
/**
 * List of imports to include at the top of your exported Service Communication class.
 */
export interface PythonImports {
  [k: string]: string | undefined;
}
/**
 * List of additional model directories required to support the exported controllers.  If you have a shared library with exported models, not exported from the current project, you can add them here.  Added as a list of glob file directories and path to exported TypeScript file
 */
export interface SharedModelFiles {
  [k: string]: string | undefined;
}
/**
 * Export names to run multiple outputs under a single name.  e.g. Specify a group type called 'App' and add 'Swift' and 'Kotlin'
 */
export interface GroupTypes {
  [k: string]: ('Angular' | 'CSharp' | 'Ocelot' | 'TypeScript' | 'Proto' | 'Python' | 'Swift' | 'Kotlin')[] | undefined;
}
/**
 * For TypeScript, Angular, Swift, Kotlin and Proto, you can override type names to objects each language will understand.
 */
export interface OutputTypeTranslations {
  TypeScript?: TypeTranslations;
  Angular?: TypeTranslations;
  Swift?: TypeTranslations;
  Kotlin?: TypeTranslations;
  Proto?: TypeTranslations;
}
/**
 * Type names to override for the specified language.
 */
export interface TypeTranslations {
  [k: string]: string | undefined;
}
/**
 * For TypeScript, Angular, Swift, Kotlin and Proto, you can override type names to objects the exported language will understand.  These will apply equally to all exports, 'TypeTranslations' may be more useful
 */
export interface GlobalTypeTranslations {
  [k: string]: string | undefined;
}
