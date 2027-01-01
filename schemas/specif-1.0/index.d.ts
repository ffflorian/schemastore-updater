/* eslint-disable */

/**
 * A globally unique identifier.
 */
export type Id = string;
/**
 * A property value according to the property class.
 */
export type Value =
  | string
  | {
      /**
       * A string containing some text.
       */
      text: string;
      /**
       * An IETF language tag such as 'en', 'en-US, 'fr' or 'de'.
       */
      language: string;
    }[];
/**
 * An ISO-8601 dateTime string. For reduced accuracy, any number of values may be dropped, but only from right to left.
 */
export type DateTime = string;
/**
 * The corresponding definition in https://www.w3.org/TR/xmlschema-2/ applies.
 */
export type DataTypeBooleanOrDateTime = 'xs:boolean' | 'xs:dateTime';
/**
 * A globally unique revision tag with one or multiple blocks with alphanumeric characters separated by a special character [.:,;/-]. Sequential as well as branching/merging notations are possible.
 */
export type Revision = string;
/**
 * For change and configuration management; the first revision has 0 entries, a simple modification has 1 entry and the result of a merge has 2 entries.
 */
export type Replaces = [] | [Revision] | [Revision, Revision];
/**
 * The corresponding definition in https://www.w3.org/TR/xmlschema-2/ resp. https://www.w3.org/TR/xhtml1/ applies.
 */
export type DataTypeStringOrFormattedText = 'xs:string' | 'xhtml';
/**
 * Mandatory use by dataType 'xs:enumeration'. If 'multiple' is true 0..n options may be selected, otherwise exactly one must be selected.
 */
export type EnumeratedValues = {
  id: Id;
  value: Value;
  [k: string]: unknown | undefined;
}[];
/**
 * A unique key for a particular revision of an identifiable item, e.g. of a resource.
 */
export type Key =
  | Id
  /**
   * A key consisting of a globally unique identifier and a revision. No or an undefined revision means the latest revision of the identified item.
   */
  | {
      id: Id;
      revision?: Revision;
      [k: string]: unknown | undefined;
    };
/**
 * A symbol for display as a prefix to titles; applicable to all instances of the class. Is usually a XML-encoded UTF-8 symbol, can be an URL or dataURL.
 */
export type Icon = string;
/**
 * Indicates whether an instance of the class is created automatically, manually or both. All is allowed, if the property is omitted. The class is abstract and cannot be instantiated, if the property list is present, but empty.
 */
export type Instantiation = ('auto' | 'user')[];
/**
 * A collection of id's of eligible resource and statement classes; if 'subjectClasses' is missing, all resource or statement classes are eligible.
 *
 * Items: Must be a member of resourceClasses or statementClasses.
 */
export type ResourceAndStatementClassesEligibleAsSubject = [Key, ...Key[]];
/**
 * A collection of id's of eligible resource and statement classes; if 'objectClasses' is missing, all resource or statement classes are eligible.
 *
 * Items: Must be a member of resourceClasses or statementClasses.
 */
export type ResourceAndStatementClassesEligibleAsObject = [Key, ...Key[]];
/**
 * A list of properties of a resource or statement.
 */
export type Properties = {
  id?: Id;
  /**
   * The property's label; if missing, the title of the property's class is applied.
   */
  title?: Value;
  description?: Value;
  /**
   * Must be a member of propertyClasses. In addition, it must be listed in the propertyClasses of the parent's class.
   */
  class: Key;
  /**
   * If the value is unknown, omit the whole property. By default, the class' value applies.
   */
  value: Value;
  revision?: Revision;
  replaces?: Replaces;
  /**
   * Without change information, the parent's change information applies.
   */
  changedAt?: DateTime;
  changedBy?: string;
  [k: string]: unknown | undefined;
}[];
/**
 * The list of consolidated items which can be used in case a consolidated item shall be updated.
 *
 * Items: A list of pointers to resources resp statements which have been merged to this one.
 */
export type AlternativeIds = (
  | Id
  | {
      /**
       * A string with a valid identifier of a model-element
       */
      id: Id;
      revision?: Revision;
      /**
       * A string with a valid project identifier
       */
      project?: Id;
      [k: string]: unknown | undefined;
    }
)[];
/**
 * A list of pointers to resources; may be nested to build a tree, i.e. a hierarchy of pointers.
 */
export type Nodes = {
  id: Id;
  /**
   * The node's label; if missing, the title of the referenced resource is applied.
   */
  title?: Value;
  description?: Value;
  /**
   * The pointer to the resource to be displayed at this position.
   */
  resource: Key;
  /**
   * The next hierarchy level.
   */
  nodes?: Nodes;
  revision?: Revision;
  replaces?: Replaces;
  changedAt: DateTime;
  changedBy?: string;
  [k: string]: unknown | undefined;
}[];

/**
 * The Specification Integration Facility (SpecIF) integrates partial system models from different methods and tools in a semantic net. Collaborators shall browse, search and audit engineering results in a common context. Also, the exchange of model information between organizations and tools is facilitated. SpecIF represents the visible, i.e. the diagrams and the text, as well as the semantics of system specifications.
 */
export interface JSONSchemaForSpecIFV10 {
  /**
   * An absolute URL pointing to this SpecIF schema.
   */
  $schema: string;
  id: Id;
  title: Value;
  description?: Value;
  /**
   * Indicates that the project is not schema-compliant on its own; by default the value is 'false'. Of course, it is expected that once extended the project is schema-compliant.
   */
  isExtension?: boolean;
  generator?: string;
  generatorVersion?: string;
  rights?: {
    title: string;
    type: string;
    url: string;
    [k: string]: unknown | undefined;
  };
  createdAt?: DateTime;
  /**
   * The creator of the SpecIF data-set (file). If specified, at least an e-mail address must be given.
   */
  createdBy?: {
    familyName?: string;
    givenName?: string;
    org?: {
      organizationName: string;
      [k: string]: unknown | undefined;
    };
    email: {
      type?: string;
      value: string;
      [k: string]: unknown | undefined;
    };
    [k: string]: unknown | undefined;
  };
  /**
   * An IETF language tag such as 'en', 'en-US, 'fr' or 'de' showing the used language of simple property values. Is superseded by a resource's, statement's or property's language value.
   */
  language?: string;
  /**
   * The base data types for use by property class definitions.
   */
  dataTypes?: (
    | {
        type: DataTypeBooleanOrDateTime;
        id: Id;
        title: Value;
        description?: Value;
        revision?: Revision;
        replaces?: Replaces;
        changedAt: DateTime;
        changedBy?: string;
      }
    | {
        /**
         * Data-type 'Integer'
         *
         * The corresponding definition in https://www.w3.org/TR/xmlschema-2/ applies.
         */
        type: 'xs:integer';
        id: Id;
        title: Value;
        description?: Value;
        /**
         * Minimum Value of a Number
         *
         * Optional use by dataTypes 'xs:integer' and 'xs:double'.
         */
        minInclusive?: number;
        /**
         * Maximum Value of a Number
         *
         * Optional use by dataTypes 'xs:integer' and 'xs:double'.
         */
        maxInclusive?: number;
        revision?: Revision;
        replaces?: Replaces;
        changedAt: DateTime;
        changedBy?: string;
      }
    | {
        /**
         * Data-type 'Double'
         *
         * The corresponding definition in https://www.w3.org/TR/xmlschema-2/ applies.
         */
        type: 'xs:double';
        id: Id;
        title: Value;
        description?: Value;
        /**
         * Number of fraction digits of a Decimal Number
         *
         * Optional use by dataType 'xs:double', indicates the number of decimals.
         */
        fractionDigits?: number;
        /**
         * Minimum Value of a Number
         *
         * Optional use by dataTypes 'xs:integer' and 'xs:double'.
         */
        minInclusive?: number;
        /**
         * Maximum Value of a Number
         *
         * Optional use by dataTypes 'xs:integer' and 'xs:double'.
         */
        maxInclusive?: number;
        revision?: Revision;
        replaces?: Replaces;
        changedAt: DateTime;
        changedBy?: string;
      }
    | {
        type: DataTypeStringOrFormattedText;
        id: Id;
        title: Value;
        description?: Value;
        /**
         * Maximum String Length
         *
         * Optional use by dataTypes 'xs:string' and 'xhtml'.
         */
        maxLength?: number;
        revision?: Revision;
        replaces?: Replaces;
        changedAt: DateTime;
        changedBy?: string;
      }
    | {
        /**
         * Data-type 'Enumeration'
         *
         * The corresponding definition in https://www.w3.org/TR/xmlschema-2/ applies.
         */
        type: 'xs:enumeration';
        id: Id;
        title: Value;
        description?: Value;
        values?: EnumeratedValues;
        /**
         * Optional use by dataType 'xs:enumeration'. Indicates whether multiple values can be chosen; by default the value is 'false'.
         */
        multiple?: boolean;
        revision?: Revision;
        replaces?: Replaces;
        changedAt: DateTime;
        changedBy?: string;
      }
  )[];
  /**
   * Class definition of a property for resources or statements. Is a sub-element of the respective resourceClass or statementClass. If no revision or change information is specified, the respective values of the parent element apply.
   */
  propertyClasses?: {
    id: Id;
    title: Value;
    description?: Value;
    /**
     * Must be a member of dataTypes.
     */
    dataType: Key;
    /**
     * Optional use by a propertyClass with dataType 'xs:enumeration'. Indicates whether multiple values can be chosen. If omitted, the 'multiple' property of the dataType applies; by default the value is 'false'.
     */
    multiple?: boolean;
    /**
     * An optional default value in case the instantiated resource's or statement's property is missing.
     */
    value?: Value;
    revision?: Revision;
    replaces?: Replaces;
    changedAt: DateTime;
    changedBy?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * The class definitions for resources.
   */
  resourceClasses: {
    id: Id;
    title: Value;
    description?: Value;
    /**
     * Must be a member of resourceClasses.
     */
    extends?: Key;
    icon?: Icon;
    isHeading?: boolean;
    instantiation?: Instantiation;
    /**
     * A collection of keys of eligible property classes
     *
     * Items: Must be a member of propertyClasses.
     */
    propertyClasses?: Key[];
    revision?: Revision;
    replaces?: Replaces;
    changedAt: DateTime;
    changedBy?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * The class definitions for statements in subject-predicate-object statements, where subject and object are resources.
   */
  statementClasses: {
    id: Id;
    title: Value;
    description?: Value;
    /**
     * Must be a member of statementClasses.
     */
    extends?: Key;
    icon?: Icon;
    instantiation?: Instantiation;
    /**
     * Indicates that an instance's subject and object are equivalent and can be exchanged without changing its meaning. Is superseded by a statement's definition.
     */
    isUndirected?: boolean;
    /**
     * A collection of keys of eligible property classes
     *
     * Items: Must be a member of propertyClasses.
     */
    propertyClasses?: Key[];
    subjectClasses?: ResourceAndStatementClassesEligibleAsSubject;
    objectClasses?: ResourceAndStatementClassesEligibleAsObject;
    revision?: Revision;
    replaces?: Replaces;
    changedAt: DateTime;
    changedBy?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * The resources such as diagrams, model elements or requirements.
   */
  resources: {
    id: Id;
    title: Value;
    description?: Value;
    /**
     * Must be a member of resourceClasses.
     */
    class: Key;
    /**
     * An IETF language tag such as 'en', 'en-US, 'fr' or 'de' showing the used language of simple property values. Is superseded by a property's language value.
     */
    language?: string;
    properties?: Properties;
    revision?: Revision;
    replaces?: Replaces;
    alternativeIds?: AlternativeIds;
    changedAt: DateTime;
    changedBy?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * Subject-predicate-Object statements, where subject and object are resources. In other terms, statements are directed relations between two resources building a semantic net.
   */
  statements: {
    id: Id;
    /**
     * The statement's appelation; if missing, the statementClass' title applies.
     */
    title?: Value;
    description?: Value;
    /**
     * Must be a member of statementClasses.
     */
    class: Key;
    /**
     * Must be a member of resources or statements.
     */
    subject: Key;
    /**
     * Must be a member of resources or statements.
     */
    object: Key;
    /**
     * An IETF language tag such as 'en', 'en-US, 'fr' or 'de' showing the used language of simple property values. Is superseded by a property's language value.
     */
    language?: string;
    properties?: Properties;
    revision?: Revision;
    replaces?: Replaces;
    alternativeIds?: AlternativeIds;
    changedAt: DateTime;
    changedBy?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * A list of hierarchies with pointers to resources; may be nested to build a tree, i.e. a hierarchy of pointers.
   */
  hierarchies: Nodes;
  /**
   * A list of files being referenced by a resource's or statement's property of dataType XHTML using an <object> tag. A file should have a media type as defined by IANA (see below).
   */
  files?: {
    id: Id;
    /**
     * In case of a file, the title is the absolute or relative URL.
     */
    title: Value;
    description?: Value;
    /**
     * The file's media type (formerly MIME-type) according to https://www.iana.org/assignments/media-types/media-types.xhtml.
     */
    type: string;
    revision?: Revision;
    replaces?: Replaces;
    changedAt: DateTime;
    changedBy?: string;
    [k: string]: unknown | undefined;
  }[];
  [k: string]: unknown | undefined;
}
