/* eslint-disable */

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
/**
 * Indicates the state of an object in the linguistic schema.
 */
export type State = 'UserAuthored' | 'Generated' | 'Deleted';
/**
 * Indicates a weight to apply to an object when selecting between ambiguous alternatives. A higher weight is a stronger preference for selecting the object.
 */
export type Weight = number;
/**
 * A list of terms in the linguistic schema
 */
export type Words = [Word, ...Word[]];
/**
 * A term in the linguistic schema
 */
export type Word = NonEmptyString | FullWord;
export type NonEmptyString = string;
/**
 * A role in a linguistic relationship.
 *
 * This interface was referenced by `Roles`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type Role = Identifier | FullRole;
/**
 * Identifier for a linguistic schema object
 */
export type Identifier = string;
/**
 * A reference to an entity in a linguistic relationship
 */
export type EntityReference = Identifier | FullEntityReference;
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
export type Phrasing = (
  | (AttributePhrasing & {
      Adjective?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (NamePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (AdjectivePhrasing & {
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (DynamicAdjectivePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (NounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (DynamicNounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (PrepositionPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Verb?: never;
    })
  | (VerbPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
    })
) &
  SharedPhrasingProperties;
/**
 * Prepositional phrases used in a phrasing
 */
export type PrepPhrases = [PrepPhrase, ...PrepPhrase[]];
/**
 * Properties of an adjective phrasing
 */
export type AdjectivePhrasingProperties =
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a high measurement)
       */
      Adjectives: Words;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms?: Words;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: PrepPhrases;
    }
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms: Words;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: PrepPhrases;
      Adjectives?: never;
    };
/**
 * Global text substitutions in the linguistic schema.
 */
export type GlobalSubstitutions = [GlobalSubstitution, ...GlobalSubstitution[]];
/**
 * This interface was referenced by `GlobalSubstitution`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type GlobalSubstitutionProperties = string | FullGlobalSubstitutionProperties;

/**
 * Linguistic Schema Definition Language schema
 */
export interface LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '0.7.0';
  /**
   * Target language for the linguistic schema
   */
  Language: string;
  /**
   * Indicates which heuristics should be run to automatically improve the linguistic schema.
   *
   * @default "Default"
   */
  DynamicImprovement?: 'Default' | 'Full' | 'HighConfidence' | 'None';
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
}
/**
 * A set of references to additional linguistic schemas that may be referenced by objects in this linguistic schema
 */
export interface Namespaces {
  [k: string]: LsdlReference | undefined;
}
/**
 * A reference to an additional linguistic schema.
 *
 * This interface was referenced by `Namespaces`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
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
 *
 * This interface was referenced by `Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Entity {
  /**
   * The conceptual model object which represents the entity
   */
  Binding: ConceptualEntityBinding | ConceptualPropertyBinding | HierarchyBinding | HierarchyLevelBinding;
  /**
   * The state of the entity
   *
   * @default "UserAuthored"
   */
  State?: State;
  /**
   * The weight to apply to this entity
   *
   * @default 1
   */
  Weight?: Weight;
  /**
   * Words which can be used to refer to this entity
   */
  Words?: Words;
  /**
   * The overall semantic category of the entity
   */
  SemanticType?: 'Person' | 'Animate' | 'Inanimate' | 'Location' | 'Time';
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Instances;
}
/**
 * A term in the linguistic schema
 */
export interface FullWord {
  /**
   * Properties of the term
   *
   * This interface was referenced by `FullWord`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: WordProperties | undefined;
}
/**
 * Properties of a term in the linguistic schema
 */
export interface WordProperties {
  /**
   * The part of speech of the term
   */
  Type?: 'Noun';
  /**
   * The state of the term
   *
   * @default "UserAuthored"
   */
  State?: State;
  /**
   * The weight to apply to the term
   *
   * @default 1
   */
  Weight?: Weight;
}
/**
 * Defines how instance values from the model are recognized
 */
export interface Instances {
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
   * The conceptual model object which contains words that can be used to refer to values of the entity
   */
  SynonymBinding: ConceptualPropertyBinding;
  /**
   * The conceptual model object which contains the corresponding values of the entity
   */
  ValueBinding: ConceptualPropertyBinding;
  /**
   * The state of the instance synonyms
   *
   * @default "UserAuthored"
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
 * The relationships in the linguistic schema
 */
export interface Relationships {
  [k: string]: Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 *
 * This interface was referenced by `Relationships`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "UserAuthored"
   */
  State?: State;
  /**
   * The weight to apply to this relationship
   *
   * @default 1
   */
  Weight?: Weight;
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
  Nouns?: Words;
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
   * The operator with which to compare the value and the role
   */
  Operator: 'Equals' | 'GreaterThan' | 'LessThan' | 'GreaterThanOrEquals' | 'LessThanOrEquals';
  /**
   * The value to which the role is compared
   */
  Value: Value;
}
/**
 * An attribute phrasing on a linguistic relationship
 */
export interface AttributePhrasing {
  Attribute: AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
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
  Prepositions: Words;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
}
/**
 * A name phrasing on a linguistic relationship
 */
export interface NamePhrasing {
  Name: NamePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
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
/**
 * An adjective phrasing on a linguistic relationship
 */
export interface AdjectivePhrasing {
  Adjective: AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * A dynamic adjective phrasing on a linguistic relationship
 */
export interface DynamicAdjectivePhrasing {
  DynamicAdjective: DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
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
 * A noun phrasing on a linguistic relationship
 */
export interface NounPhrasing {
  Noun: NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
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
  Nouns: Words;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export interface DynamicNounPhrasing {
  DynamicNoun: DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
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
 * A preposition phrasing on a linguistic relationship
 */
export interface PrepositionPhrasing {
  Preposition: PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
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
  Prepositions: Words;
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
 * A verb phrasing on a linguistic relationship
 */
export interface VerbPhrasing {
  Verb: VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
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
  Verbs: Words;
  /**
   * The entity which is the indirect object of the verb
   */
  IndirectObject?: RoleReference;
  /**
   * The entity which is the direct object of the verb
   */
  Object?: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: PrepPhrases;
}
export interface SharedPhrasingProperties {
  /**
   * The state of the phrasing
   *
   * @default "UserAuthored"
   */
  State?: State;
  /**
   * The weight to apply to the phrasing
   *
   * @default 1
   */
  Weight?: Weight;
  [k: string]: unknown | undefined;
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
   * @default "UserAuthored"
   */
  State?: State;
}
