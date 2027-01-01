/* eslint-disable */

/**
 * Linguistic Schema Definition Language schema
 */
export type LSDLSchema =
  | Lsdlschema41LSDLSchema
  | Lsdlschema40LSDLSchema
  | Lsdlschema35LSDLSchema
  | Lsdlschema34LSDLSchema
  | Lsdlschema33LSDLSchema
  | Lsdlschema32LSDLSchema
  | Lsdlschema31LSDLSchema
  | Lsdlschema30LSDLSchema
  | Lsdlschema20LSDLSchema
  | Lsdlschema12LSDLSchema
  | Lsdlschema10LSDLSchema
  | Lsdlschema07LSDLSchema;
/**
 * The definition for an entity
 */
export type Lsdlschema30EntityDefinition =
  | (Lsdlschema30BindingEntityDefinition & {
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
export type Lsdlschema10State = 'Authored' | 'Generated' | 'Suggested' | 'Deleted';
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
export type Lsdlschema34Terms = [Lsdlschema34Term, ...Lsdlschema34Term[]];
/**
 * A term in the linguistic schema
 */
export type Lsdlschema34Term = NonEmptyString | Lsdlschema34FullTerm;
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
export type Lsdlschema34Role = Identifier | Lsdlschema34FullRole;
/**
 * A reference to a role in a linguistic relationship
 */
export type RoleReference = Identifier | FullRoleReference;
/**
 * The conditions on a relationship
 */
export type Lsdlschema20Conditions = [Lsdlschema20Condition];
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
export type Lsdlschema35Phrasings = [Lsdlschema35Phrasing, ...Lsdlschema35Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Lsdlschema35Phrasing =
  | Lsdlschema35AttributePhrasing
  | Lsdlschema35NamePhrasing
  | Lsdlschema35AdjectivePhrasing
  | Lsdlschema35DynamicAdjectivePhrasing
  | Lsdlschema35NounPhrasing
  | Lsdlschema35DynamicNounPhrasing
  | Lsdlschema35PrepositionPhrasing
  | Lsdlschema35VerbPhrasing;
/**
 * An attribute phrasing on a linguistic relationship
 */
export type Lsdlschema35AttributePhrasing = {
  Attribute: Lsdlschema34AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * Prepositional phrases used in a phrasing
 */
export type Lsdlschema34PrepPhrases = [Lsdlschema34PrepPhrase, ...Lsdlschema34PrepPhrase[]];
/**
 * A name phrasing on a linguistic relationship
 */
export type Lsdlschema35NamePhrasing = {
  Name: NamePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * An adjective phrasing on a linguistic relationship
 */
export type Lsdlschema35AdjectivePhrasing = {
  Adjective: Lsdlschema34AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * Properties of an adjective phrasing
 */
export type Lsdlschema34AdjectivePhrasingProperties =
  | Lsdlschema34AdjectivePhrasingProperty
  | (Lsdlschema34AntonymPhrasingProperty & {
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
export type Lsdlschema35DynamicAdjectivePhrasing = {
  DynamicAdjective: Lsdlschema34DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * A noun phrasing on a linguistic relationship
 */
export type Lsdlschema35NounPhrasing = {
  Noun: Lsdlschema34NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export type Lsdlschema35DynamicNounPhrasing = {
  DynamicNoun: Lsdlschema34DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * A preposition phrasing on a linguistic relationship
 */
export type Lsdlschema35PrepositionPhrasing = {
  Preposition: Lsdlschema34PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * A verb phrasing on a linguistic relationship
 */
export type Lsdlschema35VerbPhrasing = {
  Verb: Lsdlschema34VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
  LastModified?: unknown;
  ID?: unknown;
  Source?: unknown;
} & Lsdlschema35PhrasingProperties;
/**
 * Global text substitutions in the linguistic schema.
 */
export type Lsdlschema34GlobalSubstitutions = [Lsdlschema34GlobalSubstitution, ...Lsdlschema34GlobalSubstitution[]];
/**
 * This interface was referenced by `Lsdlschema10GlobalSubstitution`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type Lsdlschema10GlobalSubstitutionProperties = string | Lsdlschema10FullGlobalSubstitutionProperties;
/**
 * Examples associated with the linguistic schema
 */
export type Lsdlschema34Examples = [Lsdlschema34Example, ...Lsdlschema34Example[]];
/**
 * An example utterance associated with the linguistic schema
 */
export type Lsdlschema34Example = NonEmptyString | Lsdlschema34FullExample;
/**
 * Indicates whether a modeling environment should use the agent to improve the linguistic schema.
 */
export type AgentState = 'Enabled' | 'Disabled';
export type Lsdlschema34Phrasings = [Lsdlschema34Phrasing, ...Lsdlschema34Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Lsdlschema34Phrasing =
  | Lsdlschema34AttributePhrasing
  | Lsdlschema34NamePhrasing
  | Lsdlschema34AdjectivePhrasing
  | Lsdlschema34DynamicAdjectivePhrasing
  | Lsdlschema34NounPhrasing
  | Lsdlschema34DynamicNounPhrasing
  | Lsdlschema34PrepositionPhrasing
  | Lsdlschema34VerbPhrasing;
/**
 * An attribute phrasing on a linguistic relationship
 */
export type Lsdlschema34AttributePhrasing = {
  Attribute: Lsdlschema34AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A name phrasing on a linguistic relationship
 */
export type Lsdlschema34NamePhrasing = {
  Name: NamePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * An adjective phrasing on a linguistic relationship
 */
export type Lsdlschema34AdjectivePhrasing = {
  Adjective: Lsdlschema34AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A dynamic adjective phrasing on a linguistic relationship
 */
export type Lsdlschema34DynamicAdjectivePhrasing = {
  DynamicAdjective: Lsdlschema34DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A noun phrasing on a linguistic relationship
 */
export type Lsdlschema34NounPhrasing = {
  Noun: Lsdlschema34NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export type Lsdlschema34DynamicNounPhrasing = {
  DynamicNoun: Lsdlschema34DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A preposition phrasing on a linguistic relationship
 */
export type Lsdlschema34PrepositionPhrasing = {
  Preposition: Lsdlschema34PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A verb phrasing on a linguistic relationship
 */
export type Lsdlschema34VerbPhrasing = {
  Verb: Lsdlschema34VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A list of terms in the linguistic schema
 */
export type Lsdlschema20Terms = [Lsdlschema20Term, ...Lsdlschema20Term[]];
/**
 * A term in the linguistic schema
 */
export type Lsdlschema20Term = NonEmptyString | Lsdlschema20FullTerm;
/**
 * A role in a linguistic relationship.
 *
 * This interface was referenced by `Lsdlschema20Roles`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type Lsdlschema20Role = Identifier | Lsdlschema20FullRole;
export type Lsdlschema30Phrasings = [Lsdlschema30Phrasing, ...Lsdlschema30Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Lsdlschema30Phrasing =
  | (Lsdlschema20AttributePhrasing & {
      Adjective?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10NamePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema30AdjectivePhrasing & {
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20DynamicAdjectivePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20NounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20DynamicNounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20PrepositionPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Verb?: never;
    })
  | (Lsdlschema20VerbPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
    });
/**
 * An attribute phrasing on a linguistic relationship
 */
export type Lsdlschema20AttributePhrasing = {
  Attribute: Lsdlschema20AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Prepositional phrases used in a phrasing
 */
export type Lsdlschema20PrepPhrases = [Lsdlschema20PrepPhrase, ...Lsdlschema20PrepPhrase[]];
/**
 * A name phrasing on a linguistic relationship
 */
export type Lsdlschema10NamePhrasing = {
  Name: NamePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * An adjective phrasing on a linguistic relationship
 */
export type Lsdlschema30AdjectivePhrasing = {
  Adjective: Lsdlschema30AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Properties of an adjective phrasing
 */
export type Lsdlschema30AdjectivePhrasingProperties =
  | Lsdlschema30AdjectivePhrasingProperty
  | (Lsdlschema30AntonymPhrasingProperty & {
      Adjectives?: never;
    });
/**
 * A dynamic adjective phrasing on a linguistic relationship
 */
export type Lsdlschema20DynamicAdjectivePhrasing = {
  DynamicAdjective: Lsdlschema20DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A noun phrasing on a linguistic relationship
 */
export type Lsdlschema20NounPhrasing = {
  Noun: Lsdlschema20NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export type Lsdlschema20DynamicNounPhrasing = {
  DynamicNoun: Lsdlschema20DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A preposition phrasing on a linguistic relationship
 */
export type Lsdlschema20PrepositionPhrasing = {
  Preposition: Lsdlschema20PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A verb phrasing on a linguistic relationship
 */
export type Lsdlschema20VerbPhrasing = {
  Verb: Lsdlschema20VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Global text substitutions in the linguistic schema.
 */
export type Lsdlschema10GlobalSubstitutions = [Lsdlschema10GlobalSubstitution, ...Lsdlschema10GlobalSubstitution[]];
/**
 * Examples associated with the linguistic schema
 */
export type Lsdlschema20Examples = [Lsdlschema20Example, ...Lsdlschema20Example[]];
/**
 * An example utterance associated with the linguistic schema
 */
export type Lsdlschema20Example = NonEmptyString | Lsdlschema20FullExample;
/**
 * The definition for the entity
 */
export type Lsdlschema20EntityDefinition = Lsdlschema20BindingEntityDefinition;
export type Lsdlschema20Phrasings = [Lsdlschema20Phrasing, ...Lsdlschema20Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Lsdlschema20Phrasing =
  | (Lsdlschema20AttributePhrasing & {
      Adjective?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10NamePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20AdjectivePhrasing & {
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20DynamicAdjectivePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20NounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20DynamicNounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema20PrepositionPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Verb?: never;
    })
  | (Lsdlschema20VerbPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
    });
/**
 * An adjective phrasing on a linguistic relationship
 */
export type Lsdlschema20AdjectivePhrasing = {
  Adjective: Lsdlschema20AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Properties of an adjective phrasing
 */
export type Lsdlschema20AdjectivePhrasingProperties =
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a high measurement)
       */
      Adjectives: Lsdlschema20Terms;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms?: Lsdlschema20Terms;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: Lsdlschema20PrepPhrases;
    }
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms: Lsdlschema20Terms;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: Lsdlschema20PrepPhrases;
      Adjectives?: never;
    };
/**
 * A list of terms in the linguistic schema
 */
export type Lsdlschema12Terms = [Lsdlschema12Term, ...Lsdlschema12Term[]];
/**
 * A term in the linguistic schema
 */
export type Lsdlschema12Term = NonEmptyString | Lsdlschema12FullTerm;
/**
 * A role in a linguistic relationship.
 *
 * This interface was referenced by `Lsdlschema12Roles`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type Lsdlschema12Role = Identifier | Lsdlschema12FullRole;
/**
 * The conditions on a relationship
 */
export type Lsdlschema12Conditions = [Lsdlschema12Condition];
export type Lsdlschema12Phrasings = [Lsdlschema12Phrasing, ...Lsdlschema12Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Lsdlschema12Phrasing =
  | (Lsdlschema12AttributePhrasing & {
      Adjective?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10NamePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema12AdjectivePhrasing & {
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema12DynamicAdjectivePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema12NounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema12DynamicNounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema12PrepositionPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Verb?: never;
    })
  | (Lsdlschema12VerbPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
    });
/**
 * An attribute phrasing on a linguistic relationship
 */
export type Lsdlschema12AttributePhrasing = {
  Attribute: Lsdlschema12AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Prepositional phrases used in a phrasing
 */
export type Lsdlschema12PrepPhrases = [Lsdlschema12PrepPhrase, ...Lsdlschema12PrepPhrase[]];
/**
 * An adjective phrasing on a linguistic relationship
 */
export type Lsdlschema12AdjectivePhrasing = {
  Adjective: Lsdlschema12AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Properties of an adjective phrasing
 */
export type Lsdlschema12AdjectivePhrasingProperties =
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a high measurement)
       */
      Adjectives: Lsdlschema12Terms;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms?: Lsdlschema12Terms;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: Lsdlschema12PrepPhrases;
    }
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms: Lsdlschema12Terms;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: Lsdlschema12PrepPhrases;
      Adjectives?: never;
    };
/**
 * A dynamic adjective phrasing on a linguistic relationship
 */
export type Lsdlschema12DynamicAdjectivePhrasing = {
  DynamicAdjective: Lsdlschema12DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A noun phrasing on a linguistic relationship
 */
export type Lsdlschema12NounPhrasing = {
  Noun: Lsdlschema12NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export type Lsdlschema12DynamicNounPhrasing = {
  DynamicNoun: Lsdlschema12DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A preposition phrasing on a linguistic relationship
 */
export type Lsdlschema12PrepositionPhrasing = {
  Preposition: Lsdlschema12PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A verb phrasing on a linguistic relationship
 */
export type Lsdlschema12VerbPhrasing = {
  Verb: Lsdlschema12VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A list of terms in the linguistic schema
 */
export type Lsdlschema10Terms = [Lsdlschema10Term, ...Lsdlschema10Term[]];
/**
 * A term in the linguistic schema
 */
export type Lsdlschema10Term = NonEmptyString | Lsdlschema10FullTerm;
/**
 * A role in a linguistic relationship.
 *
 * This interface was referenced by `Lsdlschema10Roles`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type Lsdlschema10Role = Identifier | Lsdlschema10FullRole;
/**
 * The conditions on a relationship
 */
export type Lsdlschema07Conditions = [Lsdlschema07Condition];
export type Lsdlschema10Phrasings = [Lsdlschema10Phrasing, ...Lsdlschema10Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Lsdlschema10Phrasing =
  | (Lsdlschema10AttributePhrasing & {
      Adjective?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10NamePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10AdjectivePhrasing & {
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10DynamicAdjectivePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10NounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10DynamicNounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema10PrepositionPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Verb?: never;
    })
  | (Lsdlschema10VerbPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
    });
/**
 * An attribute phrasing on a linguistic relationship
 */
export type Lsdlschema10AttributePhrasing = {
  Attribute: Lsdlschema10AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Prepositional phrases used in a phrasing
 */
export type Lsdlschema10PrepPhrases = [Lsdlschema10PrepPhrase, ...Lsdlschema10PrepPhrase[]];
/**
 * An adjective phrasing on a linguistic relationship
 */
export type Lsdlschema10AdjectivePhrasing = {
  Adjective: Lsdlschema10AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Properties of an adjective phrasing
 */
export type Lsdlschema10AdjectivePhrasingProperties =
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a high measurement)
       */
      Adjectives: Lsdlschema10Terms;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms?: Lsdlschema10Terms;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: Lsdlschema10PrepPhrases;
    }
  | {
      /**
       * The entity which is described via an adjective
       */
      Subject: RoleReference;
      /**
       * Adjectives used to describe the Subject (with a low measurement)
       */
      Antonyms: Lsdlschema10Terms;
      /**
       * The entity which measures the extent to which the Adjectives apply
       */
      Measurement?: RoleReference;
      /**
       * Additional prepositional phrases which apply to the phrasing
       */
      PrepositionalPhrases?: Lsdlschema10PrepPhrases;
      Adjectives?: never;
    };
/**
 * A dynamic adjective phrasing on a linguistic relationship
 */
export type Lsdlschema10DynamicAdjectivePhrasing = {
  DynamicAdjective: Lsdlschema10DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A noun phrasing on a linguistic relationship
 */
export type Lsdlschema10NounPhrasing = {
  Noun: Lsdlschema10NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export type Lsdlschema10DynamicNounPhrasing = {
  DynamicNoun: Lsdlschema10DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A preposition phrasing on a linguistic relationship
 */
export type Lsdlschema10PrepositionPhrasing = {
  Preposition: Lsdlschema10PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * A verb phrasing on a linguistic relationship
 */
export type Lsdlschema10VerbPhrasing = {
  Verb: Lsdlschema10VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
  TemplateSchema?: unknown;
} & Lsdlschema10PhrasingProperties;
/**
 * Indicates the state of an object in the linguistic schema.
 */
export type Lsdlschema07State = 'UserAuthored' | 'Generated' | 'Deleted';
/**
 * A list of terms in the linguistic schema
 */
export type Words = [Word, ...Word[]];
/**
 * A term in the linguistic schema
 */
export type Word = NonEmptyString | FullWord;
/**
 * A role in a linguistic relationship.
 *
 * This interface was referenced by `Lsdlschema07Roles`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type Lsdlschema07Role = Identifier | Lsdlschema07FullRole;
export type Lsdlschema07Phrasings = [Lsdlschema07Phrasing, ...Lsdlschema07Phrasing[]];
/**
 * The phrasings on a linguistic relationship
 */
export type Lsdlschema07Phrasing = (
  | (Lsdlschema07AttributePhrasing & {
      Adjective?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema07NamePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema07AdjectivePhrasing & {
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema07DynamicAdjectivePhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema07NounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema07DynamicNounPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      Name?: never;
      Noun?: never;
      Preposition?: never;
      Verb?: never;
    })
  | (Lsdlschema07PrepositionPhrasing & {
      Adjective?: never;
      Attribute?: never;
      DynamicAdjective?: never;
      DynamicNoun?: never;
      Name?: never;
      Noun?: never;
      Verb?: never;
    })
  | (Lsdlschema07VerbPhrasing & {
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
export type Lsdlschema07PrepPhrases = [Lsdlschema07PrepPhrase, ...Lsdlschema07PrepPhrase[]];
/**
 * Properties of an adjective phrasing
 */
export type Lsdlschema07AdjectivePhrasingProperties =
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
      PrepositionalPhrases?: Lsdlschema07PrepPhrases;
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
      PrepositionalPhrases?: Lsdlschema07PrepPhrases;
      Adjectives?: never;
    };
/**
 * Global text substitutions in the linguistic schema.
 */
export type Lsdlschema07GlobalSubstitutions = [Lsdlschema07GlobalSubstitution, ...Lsdlschema07GlobalSubstitution[]];
/**
 * This interface was referenced by `Lsdlschema07GlobalSubstitution`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export type Lsdlschema07GlobalSubstitutionProperties = string | Lsdlschema07FullGlobalSubstitutionProperties;

/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema41LSDLSchema {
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
  Namespaces?: Lsdlschema34Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema34Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema35Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema34GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema34Examples;
  /**
   * A list of agents that have modified this linguistic schema.
   */
  Agents?: Lsdlschema41Agents;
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
export interface Lsdlschema34Namespaces {
  [k: string]: LsdlReference | undefined;
}
/**
 * A reference to an additional linguistic schema.
 *
 * This interface was referenced by `Lsdlschema07Namespaces`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface LsdlReference {
  [k: string]: never | undefined;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema34Entities {
  [k: string]: Lsdlschema34Entity | undefined;
}
/**
 * An entity in the linguistic schema
 */
export interface Lsdlschema34Entity {
  Definition: Lsdlschema30EntityDefinition;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
  Terms?: Lsdlschema34Terms;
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
  Units?: Lsdlschema34Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Lsdlschema30Instances;
  /**
   * A list of related entities which are used to group the query when this entity is shown
   */
  ImplicitGroupings?: EntityReferences;
}
export interface Lsdlschema30BindingEntityDefinition {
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
export interface Lsdlschema34FullTerm {
  [k: string]: Lsdlschema34TermProperties | undefined;
}
/**
 * Properties of a term in the linguistic schema
 */
export interface Lsdlschema34TermProperties {
  /**
   * The part of speech of the term
   */
  Type?: 'Noun' | 'Verb' | 'Adverb' | 'Adjective' | 'Preposition';
  /**
   * The state of the term
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
export interface Lsdlschema30Instances {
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
  Synonyms?: Lsdlschema10InstanceSynonyms;
  /**
   * Reference to property in the model which contains the weight to apply to instances of this entity.
   */
  Weights?: InstanceWeights;
}
/**
 * A pair of properties that contain synonyms for the instances of an entity.
 */
export interface Lsdlschema10InstanceSynonyms {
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
  State?: Lsdlschema10State;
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
export interface Lsdlschema35Relationships {
  [k: string]: Lsdlschema35Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 */
export interface Lsdlschema35Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
  Roles?: Lsdlschema34Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: Lsdlschema10SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Lsdlschema20Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Lsdlschema35Phrasings;
}
/**
 * The roles in a linguistic relationship
 */
export interface Lsdlschema34Roles {
  [k: string]: Lsdlschema34Role | undefined;
}
/**
 * A role in a linguistic relationship.
 */
export interface Lsdlschema34FullRole {
  /**
   * The linguistic entity which is the target of the role
   */
  Target: EntityReference;
  /**
   * Nouns which can be used to refer to the entity which is the target of the role, when used in the context of the relationship
   */
  Nouns?: Lsdlschema34Terms;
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
export interface Lsdlschema10SemanticSlots {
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
export interface Lsdlschema20Condition {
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
export interface Lsdlschema34AttributePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
/**
 * A prepositional phrase used in a phrasing
 */
export interface Lsdlschema34PrepPhrase {
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema34Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
}
export interface Lsdlschema35PhrasingProperties {
  /**
   * The state of the phrasing
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
export interface Lsdlschema34AdjectivePhrasingProperty {
  /**
   * The entity which is described via an adjective
   */
  Subject: RoleReference;
  /**
   * Adjectives used to describe the Subject (with a high measurement)
   */
  Adjectives: Lsdlschema34Terms;
  /**
   * Adjectives used to describe the Subject (with a low measurement)
   */
  Antonyms?: Lsdlschema34Terms;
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
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
export interface AdverbPhraseProperty {
  /**
   * Adverbs used to describe the relationship (high measurement)
   */
  Adverbs: Lsdlschema34Terms;
  /**
   * Adverbs used to describe the relationship (low measurement)
   */
  Antonyms?: Lsdlschema34Terms;
  /**
   * The measure which the adverb pertains to
   */
  Measurement?: RoleReference;
}
export interface AdverbAntonymPhraseProperty {
  /**
   * Adverbs used to describe the relationship (low measurement)
   */
  Antonyms: Lsdlschema34Terms;
  /**
   * The measure which the adverb pertains to
   */
  Measurement?: RoleReference;
}
export interface Lsdlschema34AntonymPhrasingProperty {
  /**
   * The entity which is described via an adjective
   */
  Subject: RoleReference;
  /**
   * Adjectives used to describe the Subject (with a low measurement)
   */
  Antonyms: Lsdlschema34Terms;
  /**
   * The entity which measures the extent to which the Adjectives apply
   */
  Measurement?: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
/**
 * Properties of a dynamic adjective phrasing
 */
export interface Lsdlschema34DynamicAdjectivePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
/**
 * Properties of a noun phrasing
 */
export interface Lsdlschema34NounPhrasingProperties {
  /**
   * The entity which is described via a noun
   */
  Subject: RoleReference;
  /**
   * Nouns used to describe the Subject
   */
  Nouns: Lsdlschema34Terms;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
/**
 * Properties of a dynamic noun phrasing
 */
export interface Lsdlschema34DynamicNounPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
/**
 * Properties of a preposition phrasing
 */
export interface Lsdlschema34PrepositionPhrasingProperties {
  /**
   * The entity which is the subject of the prepositional phrase
   */
  Subject: RoleReference;
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema34Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
/**
 * Properties of a verb phrasing
 */
export interface Lsdlschema34VerbPhrasingProperties {
  /**
   * The entity which is the subject of the verb
   */
  Subject?: RoleReference;
  /**
   * Verbs used to describe the relationship
   */
  Verbs: Lsdlschema34Terms;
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
  PrepositionalPhrases?: Lsdlschema34PrepPhrases;
}
/**
 * A global text substitution in the linguistic schema.
 */
export interface Lsdlschema34GlobalSubstitution {
  [k: string]: Lsdlschema10GlobalSubstitutionProperties | undefined;
}
export interface Lsdlschema10FullGlobalSubstitutionProperties {
  /**
   * The sequence of words to substitute into the utterance.
   */
  Substitute: string;
  /**
   * The state of the global substitution
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
  /**
   * Identifies the shared template schema from which this global substitution is derived
   */
  TemplateSchema?: TemplateSchema;
}
/**
 * An example utterance associated with the linguistic schema
 */
export interface Lsdlschema34FullExample {
  [k: string]: ExampleProperties | undefined;
}
/**
 * Metadata properties about an example utterance
 *
 * This interface was referenced by `Lsdlschema20FullExample`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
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
export interface Lsdlschema41Agents {
  [k: string]: Lsdlschema41AgentProperties | undefined;
}
/**
 * Properties of an agent in the linguistic schema
 */
export interface Lsdlschema41AgentProperties {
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
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema40LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '4.0.0';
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
  Namespaces?: Lsdlschema34Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema34Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema35Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema34GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema34Examples;
  /**
   * A list of agents that have modified this linguistic schema.
   */
  Agents?: Lsdlschema35Agents;
}
/**
 * A list of agents that have modified this linguistic schema
 */
export interface Lsdlschema35Agents {
  [k: string]: Lsdlschema35AgentProperties | undefined;
}
/**
 * Properties of an agent in the linguistic schema
 */
export interface Lsdlschema35AgentProperties {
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
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema35LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '3.5.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema34Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema34Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema35Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema34GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema34Examples;
  /**
   * A list of agents that have modified this linguistic schema.
   */
  Agents?: Lsdlschema35Agents;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema34LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '3.4.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema34Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema34Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema34Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema34GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema34Examples;
  /**
   * A list of agents that have modified this linguistic schema.
   */
  Agents?: Lsdlschema34Agents;
}
/**
 * The relationships in the linguistic schema
 */
export interface Lsdlschema34Relationships {
  [k: string]: Lsdlschema34Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 */
export interface Lsdlschema34Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
   * References to linguistic entities which participate in the relationship
   */
  Roles?: Lsdlschema34Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: Lsdlschema10SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Lsdlschema20Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Lsdlschema34Phrasings;
}
export interface Lsdlschema10PhrasingProperties {
  /**
   * The state of the phrasing
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
  [k: string]: unknown | undefined;
}
/**
 * A list of agents that have modified this linguistic schema
 */
export interface Lsdlschema34Agents {
  [k: string]: Lsdlschema32AgentProperties | undefined;
}
/**
 * Properties of an agent in the linguistic schema
 */
export interface Lsdlschema32AgentProperties {
  /**
   * Indicates the last date and time (in UTC) that this agent modified the linguistic schema.
   */
  LastModified?: DateTime;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema33LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '3.3.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema33Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema30Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema10GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema20Examples;
  /**
   * A list of agents that have modified this linguistic schema.
   */
  Agents?: Lsdlschema32Agents;
}
/**
 * A set of references to additional linguistic schemas that may be referenced by objects in this linguistic schema
 */
export interface Lsdlschema07Namespaces {
  [k: string]: LsdlReference | undefined;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema33Entities {
  [k: string]: Lsdlschema33Entity | undefined;
}
/**
 * An entity in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema33Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema33Entity {
  Definition: Lsdlschema30EntityDefinition;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
  Terms?: Lsdlschema20Terms;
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
  Units?: Lsdlschema20Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Lsdlschema30Instances;
  /**
   * A list of related entities which are used to group the query when this entity is shown
   */
  ImplicitGroupings?: EntityReferences;
}
/**
 * A term in the linguistic schema
 */
export interface Lsdlschema20FullTerm {
  /**
   * Properties of the term
   *
   * This interface was referenced by `Lsdlschema20FullTerm`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: Lsdlschema20TermProperties | undefined;
}
/**
 * Properties of a term in the linguistic schema
 */
export interface Lsdlschema20TermProperties {
  /**
   * The part of speech of the term
   */
  Type?: 'Noun' | 'Verb' | 'Adjective' | 'Preposition';
  /**
   * The state of the term
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
 * The relationships in the linguistic schema
 */
export interface Lsdlschema30Relationships {
  [k: string]: Lsdlschema30Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema30Relationships`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema30Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
   * References to linguistic entities which participate in the relationship
   */
  Roles?: Lsdlschema20Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: Lsdlschema10SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Lsdlschema20Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Lsdlschema30Phrasings;
}
/**
 * The roles in a linguistic relationship
 */
export interface Lsdlschema20Roles {
  [k: string]: Lsdlschema20Role | undefined;
}
/**
 * A role in a linguistic relationship.
 */
export interface Lsdlschema20FullRole {
  /**
   * The linguistic entity which is the target of the role
   */
  Target: EntityReference;
  /**
   * Nouns which can be used to refer to the entity which is the target of the role, when used in the context of the relationship
   */
  Nouns?: Lsdlschema20Terms;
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
 * Properties of an attribute phrasing
 */
export interface Lsdlschema20AttributePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
/**
 * A prepositional phrase used in a phrasing
 */
export interface Lsdlschema20PrepPhrase {
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema20Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
}
export interface Lsdlschema30AdjectivePhrasingProperty {
  /**
   * The entity which is described via an adjective
   */
  Subject: RoleReference;
  /**
   * Adjectives used to describe the Subject (with a high measurement)
   */
  Adjectives: Lsdlschema20Terms;
  /**
   * Adjectives used to describe the Subject (with a low measurement)
   */
  Antonyms?: Lsdlschema20Terms;
  /**
   * The entity which measures the extent to which the Adjectives apply
   */
  Measurement?: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
export interface Lsdlschema30AntonymPhrasingProperty {
  /**
   * The entity which is described via an adjective
   */
  Subject: RoleReference;
  /**
   * Adjectives used to describe the Subject (with a low measurement)
   */
  Antonyms: Lsdlschema20Terms;
  /**
   * The entity which measures the extent to which the Adjectives apply
   */
  Measurement?: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
/**
 * Properties of a dynamic adjective phrasing
 */
export interface Lsdlschema20DynamicAdjectivePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
/**
 * Properties of a noun phrasing
 */
export interface Lsdlschema20NounPhrasingProperties {
  /**
   * The entity which is described via a noun
   */
  Subject: RoleReference;
  /**
   * Nouns used to describe the Subject
   */
  Nouns: Lsdlschema20Terms;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
/**
 * Properties of a dynamic noun phrasing
 */
export interface Lsdlschema20DynamicNounPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
/**
 * Properties of a preposition phrasing
 */
export interface Lsdlschema20PrepositionPhrasingProperties {
  /**
   * The entity which is the subject of the prepositional phrase
   */
  Subject: RoleReference;
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema20Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
/**
 * Properties of a verb phrasing
 */
export interface Lsdlschema20VerbPhrasingProperties {
  /**
   * The entity which is the subject of the verb
   */
  Subject?: RoleReference;
  /**
   * Verbs used to describe the relationship
   */
  Verbs: Lsdlschema20Terms;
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
  PrepositionalPhrases?: Lsdlschema20PrepPhrases;
}
/**
 * A global text substitution in the linguistic schema.
 */
export interface Lsdlschema10GlobalSubstitution {
  [k: string]: Lsdlschema10GlobalSubstitutionProperties | undefined;
}
/**
 * An example utterance associated with the linguistic schema
 */
export interface Lsdlschema20FullExample {
  [k: string]: ExampleProperties | undefined;
}
/**
 * A list of agents that have modified this linguistic schema
 */
export interface Lsdlschema32Agents {
  /**
   * Properties of the term
   *
   * This interface was referenced by `Lsdlschema32Agents`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: Lsdlschema32AgentProperties | undefined;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema32LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '3.2.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema31Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema30Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema10GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema20Examples;
  /**
   * A list of agents that have modified this linguistic schema.
   */
  Agents?: Lsdlschema32Agents;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema31Entities {
  [k: string]: Lsdlschema31Entity | undefined;
}
/**
 * An entity in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema31Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema31Entity {
  Definition: Lsdlschema30EntityDefinition;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
  Terms?: Lsdlschema20Terms;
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
  Units?: Lsdlschema20Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Lsdlschema30Instances;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema31LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '3.1.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema31Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema30Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema10GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema20Examples;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema30LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '3.0.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema30Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema30Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema10GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema20Examples;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema30Entities {
  [k: string]: Lsdlschema30Entity | undefined;
}
/**
 * An entity in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema30Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema30Entity {
  Definition: Lsdlschema30EntityDefinition;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
  Terms?: Lsdlschema20Terms;
  /**
   * The overall semantic category of the entity
   */
  SemanticType?: 'Person' | 'Animate' | 'Inanimate' | 'Location' | 'Time' | 'Duration';
  /**
   * Nouns which indicate the units represented in this numeric property entity.
   */
  Units?: Lsdlschema20Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Lsdlschema30Instances;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema20LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '2.0.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema20Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema20Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema10GlobalSubstitutions;
  /**
   * Examples associated with the linguistic schema.
   */
  Examples?: Lsdlschema20Examples;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema20Entities {
  [k: string]: Lsdlschema20Entity | undefined;
}
/**
 * An entity in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema20Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema20Entity {
  Definition: Lsdlschema20EntityDefinition;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
  /**
   * Indicates the entity is hidden. Hidden entities are ignored for all purposes other than being available nodes along paths between other related entities.
   */
  Hidden?: boolean;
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
  Terms?: Lsdlschema20Terms;
  /**
   * The overall semantic category of the entity
   */
  SemanticType?: 'Person' | 'Animate' | 'Inanimate' | 'Location' | 'Time' | 'Duration';
  /**
   * Nouns which indicate the units represented in this numeric property entity.
   */
  Units?: Lsdlschema20Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Lsdlschema10Instances;
}
export interface Lsdlschema20BindingEntityDefinition {
  /**
   * The conceptual model object binding
   */
  Binding: ConceptualEntityBinding | ConceptualPropertyBinding | HierarchyBinding | HierarchyLevelBinding;
}
/**
 * Defines how instance values from the model are recognized
 */
export interface Lsdlschema10Instances {
  /**
   * Indicates whether the values of this entity should be available in the term index, enabling recognition, completion, and suggestions.
   *
   * @default "Default"
   */
  Index?: 'Default' | 'None';
  /**
   * Indicates whether values that appear to be plural should match singular words in the utterance.
   *
   * @default "Default"
   */
  PluralNormalization?: 'Default' | 'Normalized' | 'None';
  /**
   * Defines a set of values which are synonyms of instances of this entity.
   */
  Synonyms?: Lsdlschema10InstanceSynonyms;
  /**
   * Reference to property in the model which contains the weight to apply to instances of this entity.
   */
  Weights?: InstanceWeights;
}
/**
 * The relationships in the linguistic schema
 */
export interface Lsdlschema20Relationships {
  [k: string]: Lsdlschema20Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema20Relationships`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema20Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
   * References to linguistic entities which participate in the relationship
   */
  Roles?: Lsdlschema20Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: Lsdlschema10SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Lsdlschema20Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Lsdlschema20Phrasings;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema12LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '1.1.0' | '1.2.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema12Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema12Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema10GlobalSubstitutions;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema12Entities {
  [k: string]: Lsdlschema12Entity | undefined;
}
/**
 * An entity in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema12Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema12Entity {
  /**
   * The conceptual model object which represents the entity
   */
  Binding: ConceptualEntityBinding | ConceptualPropertyBinding | HierarchyBinding | HierarchyLevelBinding;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
  /**
   * Indicates the entity is hidden. Hidden entities are ignored for all purposes other than being available nodes along paths between other related entities.
   */
  Hidden?: boolean;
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
  Terms?: Lsdlschema12Terms;
  /**
   * The overall semantic category of the entity
   */
  SemanticType?: 'Person' | 'Animate' | 'Inanimate' | 'Location' | 'Time' | 'Duration';
  /**
   * Nouns which indicate the units represented in this numeric property entity.
   */
  Units?: Lsdlschema12Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Lsdlschema10Instances;
}
/**
 * A term in the linguistic schema
 */
export interface Lsdlschema12FullTerm {
  /**
   * Properties of the term
   *
   * This interface was referenced by `Lsdlschema12FullTerm`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: Lsdlschema12TermProperties | undefined;
}
/**
 * Properties of a term in the linguistic schema
 */
export interface Lsdlschema12TermProperties {
  /**
   * The part of speech of the term
   */
  Type?: 'Noun' | 'Verb' | 'Adjective' | 'Preposition';
  /**
   * The state of the term
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
 * The relationships in the linguistic schema
 */
export interface Lsdlschema12Relationships {
  [k: string]: Lsdlschema12Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema12Relationships`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema12Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
   * References to linguistic entities which participate in the relationship
   */
  Roles?: Lsdlschema12Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: Lsdlschema10SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Lsdlschema12Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Lsdlschema12Phrasings;
}
/**
 * The roles in a linguistic relationship
 */
export interface Lsdlschema12Roles {
  [k: string]: Lsdlschema12Role | undefined;
}
/**
 * A role in a linguistic relationship.
 */
export interface Lsdlschema12FullRole {
  /**
   * The linguistic entity which is the target of the role
   */
  Target: EntityReference;
  /**
   * Nouns which can be used to refer to the entity which is the target of the role, when used in the context of the relationship
   */
  Nouns?: Lsdlschema12Terms;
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
 * A filter on a relationship that defines the circumstances under which a row in the semantic model represents an instance of the relationship
 */
export interface Lsdlschema12Condition {
  /**
   * A role in the relationship to compare to the value
   */
  Target: RoleReference;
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
export interface Lsdlschema12AttributePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema12PrepPhrases;
}
/**
 * A prepositional phrase used in a phrasing
 */
export interface Lsdlschema12PrepPhrase {
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema12Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
}
/**
 * Properties of a dynamic adjective phrasing
 */
export interface Lsdlschema12DynamicAdjectivePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema12PrepPhrases;
}
/**
 * Properties of a noun phrasing
 */
export interface Lsdlschema12NounPhrasingProperties {
  /**
   * The entity which is described via a noun
   */
  Subject: RoleReference;
  /**
   * Nouns used to describe the Subject
   */
  Nouns: Lsdlschema12Terms;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema12PrepPhrases;
}
/**
 * Properties of a dynamic noun phrasing
 */
export interface Lsdlschema12DynamicNounPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema12PrepPhrases;
}
/**
 * Properties of a preposition phrasing
 */
export interface Lsdlschema12PrepositionPhrasingProperties {
  /**
   * The entity which is the subject of the prepositional phrase
   */
  Subject: RoleReference;
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema12Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema12PrepPhrases;
}
/**
 * Properties of a verb phrasing
 */
export interface Lsdlschema12VerbPhrasingProperties {
  /**
   * The entity which is the subject of the verb
   */
  Subject?: RoleReference;
  /**
   * Verbs used to describe the relationship
   */
  Verbs: Lsdlschema12Terms;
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
  PrepositionalPhrases?: Lsdlschema12PrepPhrases;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema10LSDLSchema {
  /**
   * Version of LSDL
   */
  Version: '1.0.0';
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
   * Indicates the confidence score required for an interpretation of an utterance to be returned.
   *
   * @default "Default"
   */
  MinResultConfidence?: 'Default' | 'VeryHigh' | 'High' | 'Medium' | 'Low';
  /**
   * Additional linguistic schemas referenced by objects within this linguistic schema
   */
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema10Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema10Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema10GlobalSubstitutions;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema10Entities {
  [k: string]: Lsdlschema10Entity | undefined;
}
/**
 * An entity in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema10Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema10Entity {
  /**
   * The conceptual model object which represents the entity
   */
  Binding: ConceptualEntityBinding | ConceptualPropertyBinding | HierarchyBinding | HierarchyLevelBinding;
  /**
   * The state of the entity
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
  Terms?: Lsdlschema10Terms;
  /**
   * The overall semantic category of the entity
   */
  SemanticType?: 'Person' | 'Animate' | 'Inanimate' | 'Location' | 'Time' | 'Duration';
  /**
   * Nouns which indicate the units represented in this numeric property entity.
   */
  Units?: Lsdlschema10Terms;
  /**
   * Defines how instance values from the model are recognized
   */
  Instances?: Lsdlschema10Instances;
}
/**
 * A term in the linguistic schema
 */
export interface Lsdlschema10FullTerm {
  /**
   * Properties of the term
   *
   * This interface was referenced by `Lsdlschema10FullTerm`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]: Lsdlschema10TermProperties | undefined;
}
/**
 * Properties of a term in the linguistic schema
 */
export interface Lsdlschema10TermProperties {
  /**
   * The part of speech of the term
   */
  Type?: 'Noun';
  /**
   * The state of the term
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
}
/**
 * The relationships in the linguistic schema
 */
export interface Lsdlschema10Relationships {
  [k: string]: Lsdlschema10Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema10Relationships`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema10Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "Authored"
   */
  State?: Lsdlschema10State;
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
   * References to linguistic entities which participate in the relationship
   */
  Roles?: Lsdlschema10Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: Lsdlschema10SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Lsdlschema07Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Lsdlschema10Phrasings;
}
/**
 * The roles in a linguistic relationship
 */
export interface Lsdlschema10Roles {
  [k: string]: Lsdlschema10Role | undefined;
}
/**
 * A role in a linguistic relationship.
 */
export interface Lsdlschema10FullRole {
  /**
   * The linguistic entity which is the target of the role
   */
  Target: EntityReference;
  /**
   * Nouns which can be used to refer to the entity which is the target of the role, when used in the context of the relationship
   */
  Nouns?: Lsdlschema10Terms;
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
 * A filter on a relationship that defines the circumstances under which a row in the semantic model represents an instance of the relationship
 */
export interface Lsdlschema07Condition {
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
 * Properties of an attribute phrasing
 */
export interface Lsdlschema10AttributePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema10PrepPhrases;
}
/**
 * A prepositional phrase used in a phrasing
 */
export interface Lsdlschema10PrepPhrase {
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema10Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
}
/**
 * Properties of a dynamic adjective phrasing
 */
export interface Lsdlschema10DynamicAdjectivePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema10PrepPhrases;
}
/**
 * Properties of a noun phrasing
 */
export interface Lsdlschema10NounPhrasingProperties {
  /**
   * The entity which is described via a noun
   */
  Subject: RoleReference;
  /**
   * Nouns used to describe the Subject
   */
  Nouns: Lsdlschema10Terms;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema10PrepPhrases;
}
/**
 * Properties of a dynamic noun phrasing
 */
export interface Lsdlschema10DynamicNounPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema10PrepPhrases;
}
/**
 * Properties of a preposition phrasing
 */
export interface Lsdlschema10PrepositionPhrasingProperties {
  /**
   * The entity which is the subject of the prepositional phrase
   */
  Subject: RoleReference;
  /**
   * Prepositions used in the prepositional phrase
   */
  Prepositions: Lsdlschema10Terms;
  /**
   * The entity which is the object of the prepositional phrase
   */
  Object: RoleReference;
  /**
   * Additional prepositional phrases which apply to the phrasing
   */
  PrepositionalPhrases?: Lsdlschema10PrepPhrases;
}
/**
 * Properties of a verb phrasing
 */
export interface Lsdlschema10VerbPhrasingProperties {
  /**
   * The entity which is the subject of the verb
   */
  Subject?: RoleReference;
  /**
   * Verbs used to describe the relationship
   */
  Verbs: Lsdlschema10Terms;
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
  PrepositionalPhrases?: Lsdlschema10PrepPhrases;
}
/**
 * Linguistic Schema Definition Language schema
 */
export interface Lsdlschema07LSDLSchema {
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
  Namespaces?: Lsdlschema07Namespaces;
  /**
   * The entities in the linguistic schema.
   */
  Entities?: Lsdlschema07Entities;
  /**
   * The relationships in the linguistic schema.
   */
  Relationships?: Lsdlschema07Relationships;
  /**
   * The global text substitutions in the linguistic schema.
   */
  GlobalSubstitutions?: Lsdlschema07GlobalSubstitutions;
}
/**
 * The entities in the linguistic schema
 */
export interface Lsdlschema07Entities {
  [k: string]: Lsdlschema07Entity | undefined;
}
/**
 * An entity in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema07Entities`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema07Entity {
  /**
   * The conceptual model object which represents the entity
   */
  Binding: ConceptualEntityBinding | ConceptualPropertyBinding | HierarchyBinding | HierarchyLevelBinding;
  /**
   * The state of the entity
   *
   * @default "UserAuthored"
   */
  State?: Lsdlschema07State;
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
  Instances?: Lsdlschema07Instances;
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
  State?: Lsdlschema07State;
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
export interface Lsdlschema07Instances {
  /**
   * Defines a set of values which are synonyms of instances of this entity.
   */
  Synonyms?: Lsdlschema07InstanceSynonyms;
  /**
   * Reference to property in the model which contains the weight to apply to instances of this entity.
   */
  Weights?: InstanceWeights;
}
/**
 * A pair of properties that contain synonyms for the instances of an entity.
 */
export interface Lsdlschema07InstanceSynonyms {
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
  State?: Lsdlschema07State;
}
/**
 * The relationships in the linguistic schema
 */
export interface Lsdlschema07Relationships {
  [k: string]: Lsdlschema07Relationship | undefined;
}
/**
 * A relationship in the linguistic schema
 *
 * This interface was referenced by `Lsdlschema07Relationships`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface Lsdlschema07Relationship {
  /**
   * The conceptual model object which embodies the relationship
   */
  Binding?: ConceptualEntityBinding;
  /**
   * The state of the relationship
   *
   * @default "UserAuthored"
   */
  State?: Lsdlschema07State;
  /**
   * The weight to apply to this relationship
   *
   * @default 1
   */
  Weight?: Weight;
  /**
   * References to linguistic entities which participate in the relationship
   */
  Roles?: Lsdlschema07Roles;
  /**
   * Defines how roles fill common semantic slots in the relationship
   */
  SemanticSlots?: Lsdlschema07SemanticSlots;
  /**
   * A set of conditions which are required to be true for instances of the relationship represented in the semantic model
   */
  Conditions?: Lsdlschema07Conditions;
  /**
   * A set of syntactic frames which define the types of language used to describe the relationship
   */
  Phrasings?: Lsdlschema07Phrasings;
}
/**
 * The roles in a linguistic relationship
 */
export interface Lsdlschema07Roles {
  [k: string]: Lsdlschema07Role | undefined;
}
/**
 * A role in a linguistic relationship.
 */
export interface Lsdlschema07FullRole {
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
 * Defines how roles fill certain common semantic slots (aka thematic relations) in the relationship
 */
export interface Lsdlschema07SemanticSlots {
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
 * An attribute phrasing on a linguistic relationship
 */
export interface Lsdlschema07AttributePhrasing {
  Attribute: Lsdlschema07AttributePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * Properties of an attribute phrasing
 */
export interface Lsdlschema07AttributePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema07PrepPhrases;
}
/**
 * A prepositional phrase used in a phrasing
 */
export interface Lsdlschema07PrepPhrase {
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
export interface Lsdlschema07NamePhrasing {
  Name: NamePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * An adjective phrasing on a linguistic relationship
 */
export interface Lsdlschema07AdjectivePhrasing {
  Adjective: Lsdlschema07AdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * A dynamic adjective phrasing on a linguistic relationship
 */
export interface Lsdlschema07DynamicAdjectivePhrasing {
  DynamicAdjective: Lsdlschema07DynamicAdjectivePhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * Properties of a dynamic adjective phrasing
 */
export interface Lsdlschema07DynamicAdjectivePhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema07PrepPhrases;
}
/**
 * A noun phrasing on a linguistic relationship
 */
export interface Lsdlschema07NounPhrasing {
  Noun: Lsdlschema07NounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * Properties of a noun phrasing
 */
export interface Lsdlschema07NounPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema07PrepPhrases;
}
/**
 * A dynamic noun phrasing on a linguistic relationship
 */
export interface Lsdlschema07DynamicNounPhrasing {
  DynamicNoun: Lsdlschema07DynamicNounPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * Properties of a dynamic noun phrasing
 */
export interface Lsdlschema07DynamicNounPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema07PrepPhrases;
}
/**
 * A preposition phrasing on a linguistic relationship
 */
export interface Lsdlschema07PrepositionPhrasing {
  Preposition: Lsdlschema07PrepositionPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * Properties of a preposition phrasing
 */
export interface Lsdlschema07PrepositionPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema07PrepPhrases;
}
/**
 * A verb phrasing on a linguistic relationship
 */
export interface Lsdlschema07VerbPhrasing {
  Verb: Lsdlschema07VerbPhrasingProperties;
  State?: unknown;
  Weight?: unknown;
}
/**
 * Properties of a verb phrasing
 */
export interface Lsdlschema07VerbPhrasingProperties {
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
  PrepositionalPhrases?: Lsdlschema07PrepPhrases;
}
export interface SharedPhrasingProperties {
  /**
   * The state of the phrasing
   *
   * @default "UserAuthored"
   */
  State?: Lsdlschema07State;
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
export interface Lsdlschema07GlobalSubstitution {
  [k: string]: Lsdlschema07GlobalSubstitutionProperties | undefined;
}
export interface Lsdlschema07FullGlobalSubstitutionProperties {
  /**
   * The sequence of words to substitute into the utterance.
   */
  Substitute: string;
  /**
   * The state of the global substitution
   *
   * @default "UserAuthored"
   */
  State?: Lsdlschema07State;
}
