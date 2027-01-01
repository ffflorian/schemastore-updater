/* eslint-disable */

export type PropertyDefinition = (
  | {
      readOnly?: never;
    }
  | {
      createOnly?: never;
    }
) & {
  /**
   * The name of property, in camelCase
   */
  name: string;
  /**
   * The description of the property
   */
  description?: string;
  /**
   * The type of property
   */
  type:
    | 'array'
    | 'bigint'
    | 'blob.long'
    | 'blob.medium'
    | 'blob.tiny'
    | 'blob'
    | 'boolean'
    | 'char'
    | 'date'
    | 'dateTime'
    | 'decimal'
    | 'encrypted'
    | 'enum'
    | 'float'
    | 'id'
    | 'int'
    | 'json'
    | 'jsonb'
    | 'manyToMany'
    | 'password'
    | 'relationship'
    | 'secret'
    | 'smallint'
    | 'text'
    | 'timestamp'
    | 'varchar';
  /**
   * Options to define array property
   */
  arrayOptions?: {
    /**
     * The type of each array element
     */
    type: 'char' | 'date' | 'dateTime' | 'decimal' | 'enum' | 'id' | 'int' | 'timestamp' | 'varchar';
    /**
     * Set max length to property
     */
    length?: number;
    /**
     * Set max length to property
     */
    maxLength?: number;
    /**
     * Values for enum type
     */
    enumOptions?: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Set max length to property
   */
  length?: number;
  /**
   * Set max length to property
   */
  maxLength?: number;
  /**
   * Set property to nullable
   */
  nullable?: boolean;
  /**
   * Set property as unsigned
   */
  unsigned?: boolean;
  /**
   * Set property to primary key
   */
  primaryKey?: boolean;
  /**
   * Define an index on this property: 'index' for a regular index or 'unique' for a uniqueness constraint
   */
  index?: 'index' | 'unique';
  /**
   * Fields to do composite unique index
   */
  indexFields?: string[];
  /**
   * The name of index, if there are various indexes with the same name, they will be grouped
   */
  indexName?: string;
  /**
   * Index access method/algorithm used by the database engine (Btree, GIN, HASH, etc.)
   */
  indexUsing?: 'Btree' | 'GIN' | 'HASH' | 'spgist' | 'GiST' | 'BRIN';
  /**
   * Set property as i18n, this property will be used to translate the entity in the translation table
   */
  isI18n?: boolean;
  /**
   * Values for enum type
   */
  enumOptions?: string[];
  /**
   * Default value for property
   */
  defaultValue?: string | number | boolean | unknown[];
  /**
   * Example value for property, this value will be used in swagger documentation
   */
  example?: number | string | boolean | unknown[];
  /**
   * Total digits of the number and length of the decimal places in the back of the number, example: [10, 2].
   */
  decimals?: number[];
  /**
   * Set number property as auto increment
   */
  autoIncrement?: boolean;
  /**
   * The system computes this property's value; the client never writes it, on any operation (create or update). Mutually exclusive with createOnly on the same property.
   */
  readOnly?: boolean;
  /**
   * Set to false to exclude this property from the fields that the assistant may fill. It applies only to a module that declares hasAssistant: true
   *
   * @default true
   */
  hasAssistant?: boolean;
  /**
   * The client chooses this property's value at creation and it is frozen afterwards: accepted on create, rejected on update. Does NOT belong here: a UI-only lock (use widget instead), a system-computed value (use readOnly instead), or a freeze conditioned on the record's state or a state machine (implement those by hand). Mutually exclusive with readOnly on the same property.
   */
  createOnly?: boolean;
  /**
   * Apply timezone to date property, by default is true
   */
  applyTimezone?: boolean;
  relationship?: RelationshipDefinition;
  widget?: WidgetDefinition;
};
/**
 * Non-empty list of unique layers: rest, graphql, api (shorthand for rest plus graphql), app and ui
 */
export type LayersDefinition = [
  'api' | 'rest' | 'graphql' | 'app' | 'ui',
  ...('api' | 'rest' | 'graphql' | 'app' | 'ui')[]
];
/**
 * Operations to be excluded from the module. A plain string excludes the operation from every layer it has; the object form { operation, layers } excludes it only from the listed layers: rest (@api REST controller and its DTO), graphql (@api resolver and its SDL field), api (shorthand for rest plus graphql), app (@app handler and service), ui (frontend route, button and GraphQL document). A layer the operation does not have is a generation error
 */
export type ExcludedOperationDefinition = (
  | 'count'
  | 'create'
  | 'createBatch'
  | 'deleteById'
  | 'delete'
  | 'findById'
  | 'find'
  | 'get'
  | 'max'
  | 'min'
  | 'paginate'
  | 'getRaw'
  | 'sum'
  | 'updateAndIncrement'
  | 'updateById'
  | 'update'
  | 'upsert'
  /**
   * Excludes one operation from the listed layers only: rest = @api REST controller and its DTO; graphql = @api resolver and its SDL field; api = shorthand for rest plus graphql; app = @app handler and service; ui = frontend route, button and GraphQL document
   */
  | {
      operation:
        | 'count'
        | 'create'
        | 'createBatch'
        | 'deleteById'
        | 'delete'
        | 'findById'
        | 'find'
        | 'get'
        | 'max'
        | 'min'
        | 'paginate'
        | 'getRaw'
        | 'sum'
        | 'updateAndIncrement'
        | 'updateById'
        | 'update'
        | 'upsert';
      /**
       * Layers the operation is excluded from
       */
      layers: LayersDefinition;
    }
)[];

/**
 * Aurora module definition: describes a bounded context module with its aggregate, properties, relationships and front configuration
 */
export interface AuroraAgileMetaFramework {
  /**
   * Schema version
   *
   * @default "0.0.1"
   */
  version?: string;
  /**
   * The name of the package, singular in kebab case
   */
  boundedContextName: string;
  /**
   * The name of the module, singular in kebab case
   */
  moduleName: string;
  /**
   * The name of the module, plural in kebab case
   */
  moduleNames: string;
  /**
   * The name of the aggregateName, singular in pascal case, is composed of the boundedContextName plus the moduleName
   */
  aggregateName: string;
  /**
   * Enabled authentication for this module
   *
   * @default false
   */
  hasOAuth?: boolean;
  /**
   * Enabled tenant for this module
   *
   * @default false
   */
  hasTenant?: boolean;
  /**
   * Auditing configuration for this module. An absent block means it is not audited; isActive false generates the same output as an absent block.
   */
  auditing?: {
    /**
     * Enables transactional data auditing for this module
     */
    isActive: boolean;
    /**
     * Property names whose values are left out of the audit record. Each entry must name a column property of the same definition and must not appear in maskedFields
     *
     * @default []
     */
    excludedFields?: string[];
    /**
     * Property names whose values are recorded masked in the audit record. Each entry must name a column property of the same definition and must not appear in excludedFields
     *
     * @default []
     */
    maskedFields?: string[];
  };
  /**
   * Set if the assistant may fill the creation form of this module
   *
   * @default false
   */
  hasAssistant?: boolean;
  /**
   * Set if end users can define additional fields for this aggregate at runtime
   *
   * @default false
   */
  hasCustomFields?: boolean;
  /**
   * Set if this module is exposed, read-only, through the MCP server
   *
   * @default false
   */
  hasMcp?: boolean;
  /**
   * Strategy the generator uses to persist translations for properties marked with isI18n. 'embedded' stores per-locale JSON in a <property>_i18n jsonb column alongside a <property>_i18n_search_text column on the same table (best for 1-2 translatable fields); 'table' derives a companion <aggregate>_i18n table with a FK to the parent (best for many translatable fields or fields expected to grow). Ignored when no property sets isI18n.
   *
   * @default "embedded"
   */
  i18nStrategy?: 'embedded' | 'table';
  /**
   * Description of the module and its function and interaction with the other modules in the package
   */
  description?: string;
  front?: FrontDefinition;
  aggregateProperties?: PropertyDefinition[];
  additionalApis?: AdditionalApisDefinition[];
  /**
   * Files to be excluded from the module
   */
  excludedFiles?: string[];
  excludedOperations?: ExcludedOperationDefinition;
}
/**
 * Appearance properties for front application
 */
export interface FrontDefinition {
  /**
   * Grammatical gender to be used in the front application
   *
   * @default "masculine"
   */
  gender?: 'masculine' | 'feminine';
  /**
   * Icon library to be used in the front application
   *
   * @default "@ng-icons/lucide"
   */
  iconModule?:
    | '@ng-icons/bootstrap-icons'
    | '@ng-icons/heroicons'
    | '@ng-icons/ionicons'
    | '@ng-icons/material-icons'
    | '@ng-icons/material-file-icons'
    | '@ng-icons/css.gg'
    | '@ng-icons/feather-icons'
    | '@ng-icons/jam-icons'
    | '@ng-icons/octicons'
    | '@ng-icons/radix-icons'
    | '@ng-icons/tabler-icons'
    | '@ng-icons/akar-icons'
    | '@ng-icons/iconoir'
    | '@ng-icons/cryptocurrency-icons'
    | '@ng-icons/simple-icons'
    | '@ng-icons/typicons'
    | '@ng-icons/dripicons'
    | '@ng-icons/ux-aspects'
    | '@ng-icons/circum-icons'
    | '@ng-icons/remixicon'
    | '@ng-icons/font-awesome'
    | '@ng-icons/iconsax'
    | '@ng-icons/tdesign-icons'
    | '@ng-icons/phosphor-icons'
    | '@ng-icons/lets-icons'
    | '@ng-icons/huge-icons'
    | '@ng-icons/devicon'
    | '@ng-icons/game-icons'
    | '@ng-icons/solar-icons'
    | '@ng-icons/svgl'
    | '@ng-icons/material-symbols'
    | '@ng-icons/mynaui'
    | '@ng-icons/boxicons'
    | '@ng-icons/mono-icons'
    | '@ng-icons/lucide'
    | '@ng-icons/coolicons';
  /**
   * Outline icon to be used in the front application
   */
  outlineIcon?: string;
  /**
   * When true, the CLI does not add a navigation menu entry for this module. Use it for modules managed from the detail of a parent module. An entry that already exists is not removed.
   *
   * @default false
   */
  hideFromNavigation?: boolean;
  /**
   * Solid icon to be used in the front application
   */
  solidIcon?: string;
  /**
   * Detail view mode for the front application, define detail in a dialog or in a separated view
   */
  detailMode?: 'view' | 'dialog';
  /**
   * Width of the create/edit dialog when detailMode is 'dialog'. Named size tokens that map to a definite, responsive width (min(92vw, cap)) so the dialog never resizes with its selected content: sm=28rem, md=42rem, lg=56rem, xl=72rem, full=min(95vw,90rem). Use larger tokens for forms with more fields that need more screen from the start. Ignored when detailMode is 'view'. Defaults to 'md'.
   *
   * @default "md"
   */
  dialogWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /**
   * When true, the module generates embed-mode artifacts (form-embed component, embed columns config, list mode embed). Required when another module references this one via widget.type: grid-elements-manager. Default: false.
   */
  embedSupport?: boolean;
  /**
   * Human-readable display label for this aggregate. Accepts either an identifier (a single property name, e.g. 'name', 'email') or an interpolation template with {fieldName} placeholders (e.g. '{code} - {name}', 'Plan: {planId}'). Codegen substitutes placeholders with the corresponding property reference at emit time; segments that are not valid JS identifiers inside braces are emitted as literal text. Defaults to 'name' when unset. Used for list-component delete confirmation toasts and FK column display rendering.
   */
  displayField?: string;
}
/**
 * Relationship definition for this property
 */
export interface RelationshipDefinition {
  /**
   * The type of relationship
   */
  type?: 'many-to-many' | 'many-to-one' | 'none' | 'one-to-many' | 'one-to-one';
  /**
   * Singular name of the property referred to in the relationship, only for one-to-many and many-to-many relationship, example: book
   */
  singularName?: string;
  /**
   * Aggregate referring to this relationship, example: LibraryAuthor
   */
  aggregateName?: string;
  /**
   * Path to the module that refers to this relationship, example: library/author
   */
  modulePath?: string;
  /**
   * Property key that refers to this relationship, only for many-to-one relationship, example: id
   */
  key?: string;
  /**
   * Field to obtain the relationship data, example: author
   */
  field?: string;
  /**
   * The description of the relationship field
   */
  description?: string;
  /**
   * Avoid constraint rules for this relationship
   */
  avoidConstraint?: boolean;
  /**
   * Referential action when the referenced row is deleted: cascade, restrict, no-action, set-null or set-default. Takes effect only when avoidConstraint is false; it is never inferred. When omitted, the database default (NO ACTION) applies
   */
  onDelete?: 'cascade' | 'restrict' | 'no-action' | 'set-null' | 'set-default';
  /**
   * Referential action when the referenced key is updated: cascade, restrict, no-action, set-null or set-default. Takes effect only when avoidConstraint is false; it is never inferred. When omitted, the database default (NO ACTION) applies
   */
  onUpdate?: 'cascade' | 'restrict' | 'no-action' | 'set-null' | 'set-default';
  /**
   * Path to packageName where is the relationship, example: @aurora-ts/core
   */
  packageName?: string;
  /**
   * Set many-to-many relationship as denormalized, creating a field to store the selected ids
   */
  isDenormalized?: boolean;
  /**
   * Declares that a tenant-scoped read (hasTenant: true) of this aggregate may cross this relation, one hop only. Deny by default: a relation without this key is rejected in where, relations, order and aggregation. It does not scope the target aggregate by tenant: the target's rows are reachable as the target defines them, so declare it only when that is acceptable. Applies to the FK side or the navigation side of the relationship
   */
  traversableInTenantScope?: boolean;
  pivot?: PivotTableDefinition;
}
/**
 * Relationship pivot table definition for this relationship
 */
export interface PivotTableDefinition {
  /**
   * The name of the package, singular in kebab-case
   */
  boundedContextName?: string;
  /**
   * The name of the module, singular in kebab-case
   */
  moduleName?: string;
  /**
   * The name of the module, plural in kebab-case
   */
  moduleNames?: string;
  /**
   * The name of the aggregateName, singular in PascalCase
   */
  aggregateName?: string;
  /**
   * Enabled authentication for this pivot table
   *
   * @default false
   */
  hasOAuth?: boolean;
  /**
   * Auditing configuration for this pivot table. An absent block means it is not audited; isActive false generates the same output as an absent block.
   */
  auditing?: {
    /**
     * Enables transactional data auditing for this pivot table
     */
    isActive: boolean;
    /**
     * Property names whose values are left out of the audit record. Each entry must name a column property of the same definition and must not appear in maskedFields
     *
     * @default []
     */
    excludedFields?: string[];
    /**
     * Property names whose values are recorded masked in the audit record. Each entry must name a column property of the same definition and must not appear in excludedFields
     *
     * @default []
     */
    maskedFields?: string[];
  };
  aggregateProperties?: PropertyDefinition[];
  excludedFiles?: string[];
  excludedOperations?: ExcludedOperationDefinition;
}
/**
 * UI widget that will be rendered for this property
 */
export interface WidgetDefinition {
  /**
   * The type of widget
   */
  type?:
    | 'async-multiple-search-select'
    | 'async-search-select'
    | 'color-picker'
    | 'dialog-string-list'
    | 'grid-elements-manager'
    | 'grid-select-element'
    | 'grid-select-multiple-elements'
    | 'inline-string-list'
    | 'multiple-search-select'
    | 'multiple-select'
    | 'search-select'
    | 'select';
  /**
   * CSS class for widget
   */
  className?: string;
  /**
   * Web component order on detail view
   */
  detailSort?: number;
  /**
   * Set hidden widget on detail view
   */
  isDetailHidden?: boolean;
  /**
   * Web component order on list view
   */
  listSort?: number;
  /**
   * Set hidden widget on list view
   */
  isListHidden?: boolean;
  /**
   * Fields to display in the grid-select-element widget
   */
  displayFields?: [string, ...string[]];
  /**
   * Name of the tab where the field will be placed, enabling a tab-based form layout
   */
  tab?: string;
  /**
   * Name of the group that groups fields into a section within the form, either inside a tab or standalone
   */
  group?: string;
  /**
   * Per-property column span override on the form's 12-column grid. Integer 1-12. When omitted, the codegen picks a default by type (and by maxLength for varchar)
   */
  span?: number;
  /**
   * Field help shown in a tooltip beside the form label. Both values are seeds of the module translation files: once seeded, the translation JSON owns them
   */
  hint?: {
    /**
     * Help text of the field
     */
    text: string;
    /**
     * Optional example value, shown as an extra line in the tooltip
     */
    example?: string;
  };
}
export interface AdditionalApisDefinition {
  /**
   * Path to access api
   */
  path: string;
  /**
   * Type of resolver, query or mutation
   */
  resolverType: 'query' | 'mutation';
  /**
   * Verb of api rest
   */
  httpMethod: 'get' | 'post' | 'put' | 'delete' | 'patch';
  /**
   * Layers this additional API is NOT emitted in: rest (REST controller), graphql (resolver and its SDL field), api (shorthand for rest plus graphql), app (@app handler), ui (frontend GraphQL document). A layer is excluded only when listed
   */
  excludedLayers?: LayersDefinition;
  [k: string]: unknown | undefined;
}
