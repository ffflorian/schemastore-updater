/* eslint-disable */

/**
 * The definition for an entity
 */
export type EntityDefinition =
  | (BindingEntityDefinition & {
      Text?: never;
    })
  | (TextEntityDefinition & {
      Binding?: never;
    });
/**
 * The conceptual model object binding for an entity
 */
export type EntityBinding =
  ConceptualEntityBinding | ConceptualPropertyBinding | HierarchyBinding | HierarchyLevelBinding;
/**
 * A conceptual entity or table in the conceptual model to which a linguistic schema object is bound
 */
export type ConceptualEntityBinding =
  | {
      /**
       * The name of the table.
       */
      Table: ModelItemReference;
      ConceptualEntity?: never;
    }
  | {
      /**
       * The name of the conceptual entity (e.g. table or pod)
       */
      ConceptualEntity: ModelItemReference;
      Table?: never;
    };
/**
 * Name of the conceptual model object to which the linguistic schema object is bound
 */
export type ModelItemReference = string;
/**
 * A conceptual property, column, or measure in the conceptual model to which a linguistic schema object is bound.
 */
export type ConceptualPropertyBinding =
  | {
      /**
       * The name of the table containing the column or measure
       */
      Table: ModelItemReference;
      /**
       * The name of the property containing the variation set that contains the column or measure
       */
      VariationSource?: ModelItemReference;
      /**
       * The name of the variation set that contains the column or measure
       */
      VariationSet?: ModelItemReference;
      /**
       * The name of the column
       */
      Column: ModelItemReference;
      ConceptualEntity?: never;
      ConceptualProperty?: never;
      Measure?: never;
    }
  | {
      /**
       * The name of the table containing the column or measure
       */
      Table: ModelItemReference;
      /**
       * The name of the property containing the variation set that contains the column or measure
       */
      VariationSource?: ModelItemReference;
      /**
       * The name of the variation set that contains the column or measure
       */
      VariationSet?: ModelItemReference;
      /**
       * The name of the measure
       */
      Measure: ModelItemReference;
      Column?: never;
      ConceptualEntity?: never;
      ConceptualProperty?: never;
    }
  | {
      /**
       * The name of the conceptual entity containing the property
       */
      ConceptualEntity: ModelItemReference;
      /**
       * The name of the property containing the variation set that contains the property
       */
      VariationSource?: ModelItemReference;
      /**
       * The name of the variation set that contains the property
       */
      VariationSet?: ModelItemReference;
      /**
       * The name of the property
       */
      ConceptualProperty: ModelItemReference;
      Column?: never;
      Measure?: never;
      Table?: never;
    };
/**
 * A hierarchy in the conceptual model to which a linguistic schema object is bound
 */
export type HierarchyBinding =
  | {
      /**
       * The name of the table containing the hierarchy
       */
      Table: ModelItemReference;
      /**
       * The name of the property containing the variation set that contains the hierarchy
       */
      VariationSource?: ModelItemReference;
      /**
       * The name of the variation set that contains the hierarchy
       */
      VariationSet?: ModelItemReference;
      /**
       * The name of the hierarchy
       */
      Hierarchy: ModelItemReference;
      ConceptualEntity?: never;
    }
  | {
      /**
       * The name of the conceptual entity containing the hierarchy
       */
      ConceptualEntity: ModelItemReference;
      /**
       * The name of the property containing the variation set that contains the hierarchy
       */
      VariationSource?: ModelItemReference;
      /**
       * The name of the variation set that contains the hierarchy
       */
      VariationSet?: ModelItemReference;
      /**
       * The name of the hierarchy
       */
      Hierarchy: ModelItemReference;
      Table?: never;
    };
/**
 * A hierarchy level in the conceptual model to which a linguistic schema object is bound
 */
export type HierarchyLevelBinding =
  | {
      /**
       * The name of the table containing the hierarchy
       */
      Table: ModelItemReference;
      /**
       * The name of the property containing the variation set that contains the hierarchy
       */
      VariationSource?: ModelItemReference;
      /**
       * The name of the variation set that contains the hierarchy
       */
      VariationSet?: ModelItemReference;
      /**
       * The name of the hierarchy
       */
      Hierarchy: ModelItemReference;
      /**
       * The name of the hierarchy level
       */
      HierarchyLevel: ModelItemReference;
      ConceptualEntity?: never;
    }
  | {
      /**
       * The name of the conceptual entity containing the hierarchy
       */
      ConceptualEntity: ModelItemReference;
      /**
       * The name of the property containing the variation set that contains the hierarchy
       */
      VariationSource?: ModelItemReference;
      /**
       * The name of the variation set that contains the hierarchy
       */
      VariationSet?: ModelItemReference;
      /**
       * The name of the hierarchy
       */
      Hierarchy: ModelItemReference;
      /**
       * The name of the hierarchy level
       */
      HierarchyLevel: ModelItemReference;
      Table?: never;
    };
export type NonEmptyString = string;
/**
 * Indicates the state of an object in the linguistic schema.
 */
export type State = 'Authored' | 'Generated' | 'Suggested' | 'Deleted';
/**
 * Indicates whether the entity is hidden.
 */
export type VisibilityProperty = Visibility | FullVisibilityProperty;
/**
 * Indicates whether the entity is hidden.
 */
export type Visibility = 'Visible' | 'Hidden' | 'Children';
/**
 * Indicates the state of a property on a linguistic schema item.
 */
export type PropertyState = 'Default' | 'Authored' | 'Generated' | 'Suggested';
/**
 * Indicates a weight to apply to an object when selecting between ambiguous alternatives. A higher weight is a stronger preference for selecting the object.
 */
export type Weight = number;
/**
 * Identifies the shared template schema from which an object in the linguistic schema is derived
 */
export type TemplateSchema = string;
/**
 * A list of terms in the linguistic schema
 */
export type Terms = [Term, ...Term[]];
/**
 * A term in the linguistic schema
 */
export type Term = NonEmptyString | FullTerm;
/**
 * Indicates who/what created the object in the linguistic schema.
 */
export type Source = SourceType | FullSource;
/**
 * Indicates the type of the creator of the object
 */
export type SourceType = 'Default' | 'User' | 'Internal' | 'External';
/**
 * Date and time in UTC
 */
export type DateTime = string;
/**
 * The list of entity references
 */
export type EntityReferences = [EntityReference, ...EntityReference[]];
/**
 * A reference to an entity in a linguistic relationship
 */
export type EntityReference = Identifier | FullEntityReference;
/**
 * Identifier for a linguistic schema object
 */
export type Identifier = string;
/**
 * A role in a linguistic relationship.
 */
export type Role = Identifier | FullRole;
/**
 * A reference to a role in a linguistic relationship
 */
export type RoleReference = Identifier | FullRoleReference;
/**
 * The conditions on a relationship
 */
export type Conditions = [Condition];
/**
 * A literal value to use in a condition
 */
export type Value =
  | {
      /**
       * A text value to use in a condition
       */
      Text: TextValues;
      Boolean?: never;
      Number?: never;
    }
  | {
      /**
       * A number value to use in a condition
       */
      Number: NumberValues;
      Boolean?: never;
      Text?: never;
    }
  | {
      /**
       * A Boolean value to use in a condition
       */
      Boolean: BooleanValues;
      Number?: never;
      Text?: never;
    }
  | TextValues
  | NumberValues
  | BooleanValues
  | null;
/**
 * One or more text values to use in a condition
 */
export type TextValues = NullableTextValue | [NullableTextValue];
export type NullableTextValue = string | null;
/**
 * One or more number values to use in a condition
 */
export type NumberValues = NullableNumberValue | [NullableNumberValue];
export type NullableNumberValue = number | null;
/**
 * One or more Boolean values to use in a condition
 */
export type BooleanValues = NullableBooleanValue | [NullableBooleanValue];
export type NullableBooleanValue = boolean | null;
export type Phrasings = [Phrasing, ...Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Phrasing =
  | AttributePhrasing
  | NamePhrasing
  | AdjectivePhrasing
  | DynamicAdjectivePhrasing
  | NounPhrasing
  | DynamicNounPhrasing
  | PrepositionPhrasing
  | VerbPhrasing;
/**
 * An attribute phrasing on a linguistic relationship
 */
export type AttributePhrasing = {
  Attribute: AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * Prepositional phrases used in a phrasing
 */
export type PrepPhrases = [PrepPhrase, ...PrepPhrase[]];
/**
 * A name phrasing on a linguistic relationship
 */
export type NamePhrasing = {
  Name: NamePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * An adjective phrasing on a linguistic relationship
 */
export type AdjectivePhrasing = {
  Adjective: AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * Properties of an adjective phrasing
 */
export type AdjectivePhrasingProperties =
  | AdjectivePhrasingProperty
  | (AntonymPhrasingProperty & {
      Adjectives?: never;
      AdverbPhrases?: never;
    });
/**
 * Adverb phrases used in a phrasing
 */
export type AdverbPhrases = [AdverbPhrase, ...AdverbPhrase[]];
/**
 * An adverb phrase in a linguistic relationship
 */
export type AdverbPhrase =
  | AdverbPhraseProperty
  | (AdverbAntonymPhraseProperty & {
      Adverbs?: never;
    });
/**
 * A dynamic adjective phrasing on a linguistic relationship
 */
export type DynamicAdjectivePhrasing = {
  DynamicAdjective: DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * A noun phrasing on a linguistic relationship
 */
export type NounPhrasing = {
  Noun: NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export type DynamicNounPhrasing = {
  DynamicNoun: DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * A preposition phrasing on a linguistic relationship
 */
export type PrepositionPhrasing = {
  Preposition: PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * A verb phrasing on a linguistic relationship
 */
export type VerbPhrasing = {
  Verb: VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & PhrasingProperties;
/**
 * Global text substitutions in the linguistic schema.
 */
export type GlobalSubstitutions = [GlobalSubstitution, ...GlobalSubstitution[]];
export type GlobalSubstitutionProperties = string | FullGlobalSubstitutionProperties;
/**
 * Examples associated with the linguistic schema
 */
export type Examples = [Example, ...Example[]];
/**
 * An example utterance associated with the linguistic schema
 */
export type Example = NonEmptyString | FullExample;
/**
 * Indicates whether a modeling environment should use the agent to improve the linguistic schema.
 */
export type AgentState = 'Enabled' | 'Disabled';

/**
 * Linguistic Schema Definition Language schema
 */
export interface LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '4.1.0';
  /**
   * Target language for the linguistic schema
   */
  Language: string;
  /**
   * Dynamic improvement settings for the linguistic schema.
   */
  DynamicImprovement?: DynamicImprovement;
  /**
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Examples;
  /**
   * A list of agents that have modified this linguistic schema.
   */
  Agents?: Agents;
}
/**
 * Dynamic improvement settings for the linguistic schema.
 */
export interface DynamicImprovement {
  /**
   * Indicates which heuristics should be run to automatically improve the linguistic schema.
   *
   * @default "Default"
   */
  Schema?: 'Default' | 'Full' | 'None';
  /**
   * Indicates which heuristics and external data should be used to interpret parts of the user utterance that are not understood.
   *
   * @default "Default"
   */
  RuntimeUnderstanding?: 'Default' | 'Full' | 'None';
}
/**
 * A set of references to additional linguistic schemas that may be referenced by objects in this linguistic schema
 */
export interface Namespaces {
  [k: string]: LsdlReference | undefined;
}
/**
 * A reference to an additional linguistic schema.
 */
export interface LsdlReference {
  [k: string]: never | undefined;
}
/**
 * The entities in the linguistic schema
 */
export interface Entities {
  [k: string]: Entity | undefined;
}
/**
 * An entity in the linguistic schema
 */
export interface Entity {
  Definition: EntityDefinition;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: State;
  /**
   * Indicates whether the entity is hidden. Hidden entities are ignored for all purposes other than being available nodes along paths between other related entities.
   */
  Visibility?: VisibilityProperty;
  /**
   * The weight to apply to this entity
   *
   * @default 1
   */
  Weight?: Weight;
  /**
   * Identifies the shared template schema from which this entity is derived
   */
  TemplateSchema?: TemplateSchema;
  /**
   * Terms which can be used to refer to this entity
   */
  Terms?: Terms;
  /**
   * The overall semantic category of the entity
   */
  SemanticType?: 'Person' | 'Animate' | 'Inanimate' | 'Location' | 'Time' | 'Duration';
  /**
   * Indicates whether this entity represents the Name or ID of something
   *
   * @default "None"
   */
  NameType?: 'None' | 'Name' | 'Identifier';
  /**
   * Nouns which indicate the units represented in this numeric property entity.
   */
  Units?: Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Instances;
  /**
   * A list of related entities which are used to group the query when this entity is shown
   */
  ImplicitGroupings?: EntityReferences;
}
export interface BindingEntityDefinition {
  /**
   * The conceptual model object binding
   */
  Binding: EntityBinding;
}
export interface TextEntityDefinition {
  /**
   * The textual definition
   */
  Text: NonEmptyString;
}
/**
 * Indicates whether the entity is hidden.
 */
export interface FullVisibilityProperty {
  /**
   * @default "Visible"
   */
  Value: Visibility;
  /**
   * The state of the visibility property
   *
   * @default "Default"
   */
  State?: PropertyState;
  [k: string]: unknown | undefined;
}
/**
 * A term in the linguistic schema
 */
export interface FullTerm {
  [k: string]: TermProperties | undefined;
}
/**
 * Properties of a term in the linguistic schema
 */
export interface TermProperties {
  /**
   * The part of speech of the term
   */
  Type?: 'Noun' | 'Verb' | 'Adverb' | 'Adjective' | 'Preposition';
  /**
   * The state of the term
   *
   * @default "Authored"
   */
  State?: State;
  /**
   * The source of the term
   */
  Source?: Source;
  /**
   * The weight to apply to the term
   *
   * @default 1
   */
  Weight?: Weight;
  /**
   * Identifies the shared template schema from which the term is derived
   */
  TemplateSchema?: TemplateSchema;
  /**
   * Indicates the last date and time (in UTC) that this term was modified.
   */
  LastModified?: DateTime;
}
/**
 * Indicates who/what created the object in the linguistic schema.
 */
export interface FullSource {
  /**
   * @default "Default"
   */
  Type?: SourceType;
  /**
   * Specific name of the agent that created the object.
   */
  Agent?: string;
  [k: string]: unknown | undefined;
}
/**
 * Defines how instance values from the model are recognized
 */
export interface Instances {
  /**
   * Indicates whether the values of this entity should be available in the term index, enabling recognition, completion, and suggestions.
   *
   * @default "Default"
   */
  Index?: 'Default' | 'All' | 'None';
  /**
   * Indicates whether values that appear to be plural should match singular words in the utterance.
   *
   * @default "Default"
   */
  PluralNormalization?: 'Default' | 'Normalized' | 'None';
  /**
   * Defines a set of values which are synonyms of instances of this entity.
   */
  Synonyms?: InstanceSynonyms;
  /**
   * Reference to property in the model which contains the weight to apply to instances of this entity.
   */
  Weights?: InstanceWeights;
}
/**
 * A pair of properties that contain synonyms for the instances of an entity.
 */
export interface InstanceSynonyms {
  /**
   * The conceptual model object which contains terms that can be used to refer to values of the entity
   */
  SynonymBinding: ConceptualPropertyBinding;
  /**
   * The conceptual model object which contains the corresponding values of the entity
   */
  ValueBinding: ConceptualPropertyBinding;
  /**
   * The state of the instance synonyms
   *
   * @default "Authored"
   */
  State?: State;
}
/**
 * A reference to column in the model that contains the weight to apply to instances of this entity when selecting between ambiguous alternative instances. A higher weight is a stronger preference for selecting this instance of this entity.
 */
export interface InstanceWeights {
  /**
   * The conceptual model object which contains the instance weights corresponding to instances of the entity
   */
  Binding: ConceptualPropertyBinding;
}
/**
 * A reference to an entity in a linguistic relationship
 */
export interface FullEntityReference {
  /**
   * The name of the entity
   */
  Entity: Identifier;
  /**
   * The name of the namespace of the linguistic schema that contains the entity
   */
  Namespace?: Identifier;
}
/**
 * The relationships in the linguistic schema
 */
export interface Relationships {
  [k: string]: Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 */
export interface Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "Authored"
   */
  State?: State;
  /**
   * The weight to apply to this relationship
   *
   * @default 1
   */
  Weight?: Weight;
  /**
   * Identifies the shared template schema from which this relationship is derived
   */
  TemplateSchema?: TemplateSchema;
  /**
   * Indicates the last date and time (in UTC) that this relationship was modified.
   */
  LastModified?: DateTime;
  /**
   * References to linguistic entities which participate in the relationship
   */
  Roles?: Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Phrasings;
}
/**
 * The roles in a linguistic relationship
 */
export interface Roles {
  [k: string]: Role | undefined;
}
/**
 * A role in a linguistic relationship.
 */
export interface FullRole {
  /**
   * The linguistic entity which is the target of the role
   */
  Target: EntityReference;
  /**
   * Nouns which can be used to refer to the entity which is the target of the role, when used in the context of the relationship
   */
  Nouns?: Terms;
  /**
   * A role which indicates the quantity of this role's entity which participates in the relationship
   */
  Quantity?: RoleReference;
  /**
   * A role which indicates the amount of this role's entity which participates in the relationship
   */
  Amount?: RoleReference;
}
/**
 * A reference to a role in a linguistic relationship
 */
export interface FullRoleReference {
  Role: Identifier;
}
/**
 * Defines how roles fill certain common semantic slots (aka thematic relations) in the relationship
 */
export interface SemanticSlots {
  /**
   * A role which indicates where the relationship takes place
   */
  Where?: RoleReference;
  /**
   * A role which indicates when the relationship takes place
   */
  When?: RoleReference;
  /**
   * A role which indicates how long the relationship occurred
   */
  Duration?: RoleReference;
  /**
   * A role which indicates the number of times the relationship occurred
   */
  Occurrences?: RoleReference;
}
/**
 * A filter on a relationship that defines the circumstances under which a row in the semantic model represents an instance of the relationship
 */
export interface Condition {
  /**
   * A role in the relationship to compare to the value
   */
  Target: RoleReference;
  /**
   * An aggregate function applied to the role
   */
  Aggregation?: 'None' | 'Sum' | 'Average' | 'Count' | 'Min' | 'Max' | 'Median' | 'Variance' | 'StandardDeviation';
  /**
   * The operator with which to compare the value and the role
   */
  Operator:
    | 'Equals'
    | 'NotEquals'
    | 'GreaterThan'
    | 'LessThan'
    | 'GreaterThanOrEquals'
    | 'LessThanOrEquals'
    | 'Contains'
    | 'NotContains'
    | 'StartsWith'
    | 'NotStartsWith';
  /**
   * The value to which the role is compared
   */
  Value: Value;
}
/**
 * Properties of an attribute phrasing
 */
export interface AttributePhrasingProperties {
  /**
   * The entity which is the subject of the phrasing
   */
  Subject: RoleReference;
  /**
   * The entity which is the object of the phrasing
   */
  Object: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * A prepositional phrase used in a phrasing
 */
export interface PrepPhrase {
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
}
export interface PhrasingProperties {
  /**
   * The state of the phrasing
   *
   * @default "Authored"
   */
  State?: State;
  /**
   * The weight to apply to the phrasing
   *
   * @default 1
   */
  Weight?: Weight;
  /**
   * Identifies the shared template schema from which the phrasing is derived
   */
  TemplateSchema?: TemplateSchema;
  /**
   * Indicates the last date and time (in UTC) that this phrasing was modified.
   */
  LastModified?: DateTime;
  /**
   * The ID of the phrasing
   */
  ID?: Identifier;
  /**
   * The source of the phrasing
   */
  Source?: Source;
  [k: string]: unknown | undefined;
}
/**
 * Properties of a name phrasing
 */
export interface NamePhrasingProperties {
  /**
   * The entity which is the subject of the phrasing
   */
  Subject: RoleReference;
  /**
   * The entity which is the name of the Subject
   */
  Name: RoleReference;
}
export interface AdjectivePhrasingProperty {
  /**
   * The entity which is described via an adjective
   */
  Subject: RoleReference;
  /**
   * Adjectives used to describe the Subject (with a high measurement)
   */
  Adjectives: Terms;
  /**
   * Adjectives used to describe the Subject (with a low measurement)
   */
  Antonyms?: Terms;
  /**
   * The entity which measures the extent to which the Adjectives apply
   */
  Measurement?: RoleReference;
  /**
   * Additional adverb phrases which apply to the phrasing
   */
  AdverbPhrases?: AdverbPhrases;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
export interface AdverbPhraseProperty {
  /**
   * Adverbs used to describe the relationship (high measurement)
   */
  Adverbs: Terms;
  /**
   * Adverbs used to describe the relationship (low measurement)
   */
  Antonyms?: Terms;
  /**
   * The measure which the adverb pertains to
   */
  Measurement?: RoleReference;
}
export interface AdverbAntonymPhraseProperty {
  /**
   * Adverbs used to describe the relationship (low measurement)
   */
  Antonyms: Terms;
  /**
   * The measure which the adverb pertains to
   */
  Measurement?: RoleReference;
}
export interface AntonymPhrasingProperty {
  /**
   * The entity which is described via an adjective
   */
  Subject: RoleReference;
  /**
   * Adjectives used to describe the Subject (with a low measurement)
   */
  Antonyms: Terms;
  /**
   * The entity which measures the extent to which the Adjectives apply
   */
  Measurement?: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * Properties of a dynamic adjective phrasing
 */
export interface DynamicAdjectivePhrasingProperties {
  /**
   * The entity which is described via an adjective
   */
  Subject: RoleReference;
  /**
   * The column entity (or table entity with a name phrasing) which is used to describe the Subject
   */
  Adjective: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * Properties of a noun phrasing
 */
export interface NounPhrasingProperties {
  /**
   * The entity which is described via a noun
   */
  Subject: RoleReference;
  /**
   * Nouns used to describe the Subject
   */
  Nouns: Terms;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * Properties of a dynamic noun phrasing
 */
export interface DynamicNounPhrasingProperties {
  /**
   * The entity which is described via a noun
   */
  Subject: RoleReference;
  /**
   * The column entity (or table entity with a name phrasing) which is the used to describe the Subject
   */
  Noun: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * Properties of a preposition phrasing
 */
export interface PrepositionPhrasingProperties {
  /**
   * The entity which is the subject of the prepositional phrase
   */
  Subject: RoleReference;
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * Properties of a verb phrasing
 */
export interface VerbPhrasingProperties {
  /**
   * The entity which is the subject of the verb
   */
  Subject?: RoleReference;
  /**
   * Verbs used to describe the relationship
   */
  Verbs: Terms;
  /**
   * The entity which is the indirect object of the verb
   */
  IndirectObject?: RoleReference;
  /**
   * The entity which is the direct object of the verb
   */
  Object?: RoleReference;
  /**
   * Additional adverb phrases which apply to the phrasing
   */
  AdverbPhrases?: AdverbPhrases;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * A global text substitution in the linguistic schema.
 */
export interface GlobalSubstitution {
  [k: string]: GlobalSubstitutionProperties | undefined;
}
export interface FullGlobalSubstitutionProperties {
  /**
   * The sequence of words to substitute into the utterance.
   */
  Substitute: string;
  /**
   * The state of the global substitution
   *
   * @default "Authored"
   */
  State?: State;
  /**
   * Identifies the shared template schema from which this global substitution is derived
   */
  TemplateSchema?: TemplateSchema;
}
/**
 * An example utterance associated with the linguistic schema
 */
export interface FullExample {
  [k: string]: ExampleProperties | undefined;
}
/**
 * Metadata properties about an example utterance
 */
export interface ExampleProperties {
  /**
   * Identifies the shared template schema from which the example is derived
   */
  TemplateSchema?: TemplateSchema;
}
/**
 * A list of agents that have modified this linguistic schema
 */
export interface Agents {
  [k: string]: AgentProperties | undefined;
}
/**
 * Properties of an agent in the linguistic schema
 */
export interface AgentProperties {
  /**
   * Indicates the last date and time (in UTC) that this agent modified the linguistic schema.
   */
  LastModified?: DateTime;
  /**
   * Indicates whether a modeling environment should use the agent to improve the linguistic schema.
   *
   * @default "Enabled"
   */
  State?: AgentState;
  /**
   * Version information provided by the agent
   */
  Version?: NonEmptyString;
}
