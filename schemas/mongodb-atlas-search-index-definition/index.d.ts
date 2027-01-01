/* eslint-disable */

export type CharFilter = (
  | {
      type: 'htmlStrip' | 'icuNormalize' | 'persian';
    }
  | {
      type: 'mapping';
      mappings: {} | null;
    }
) & {
  /**
   * Human-readable label that identifies this character filter type.
   */
  type: 'htmlStrip' | 'icuNormalize' | 'mapping' | 'persian';
  /**
   * List that contains the HTML tags to exclude from filtering.
   */
  ignoredTags?: string[];
  /**
   * Characters or groups of characters to replace, each with its replacement.
   * https://www.mongodb.com/docs/search/indexes/analyzers/character-filters/#mapping
   */
  mappings?: {
    [k: string]: string | undefined;
  };
};
/**
 * Tokenizer to use to create tokens.
 */
export type Tokenizer = (
  | {
      type: 'edgeGram' | 'nGram';
      /**
       * Number of characters in the longest token to create.
       * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
       */
      maxGram: number;
      /**
       * Number of characters in the shortest token to create.
       * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
       */
      minGram: number;
    }
  | {
      type: 'keyword' | 'standard' | 'uaxUrlEmail' | 'whitespace';
    }
  | {
      type: 'regexCaptureGroup';
      /**
       * Index of the group in the matching expression to extract into tokens. Use 0 to extract all groups.
       * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/#regexcapturegroup
       */
      group: number;
      /**
       * Java regular expression to match against.
       * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
       */
      pattern: string;
    }
  | {
      type: 'regexSplit';
      /**
       * Java regular expression to match against.
       * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
       */
      pattern: string;
    }
) & {
  type:
    'edgeGram' | 'keyword' | 'nGram' | 'regexCaptureGroup' | 'regexSplit' | 'standard' | 'uaxUrlEmail' | 'whitespace';
  /**
   * Number of characters in the shortest token to create.
   * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
   */
  minGram?: number;
  /**
   * Number of characters in the longest token to create.
   * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
   */
  maxGram?: number;
  /**
   * Java regular expression to match against.
   * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
   */
  pattern?: string;
  /**
   * Index of the group in the matching expression to extract into tokens. Use 0 to extract all groups.
   * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/#regexcapturegroup
   */
  group?: number;
  /**
   * Maximum number of characters in one token.
   * https://www.mongodb.com/docs/search/indexes/analyzers/tokenizers/
   *
   * @default 255
   */
  maxTokenLength?: number;
};
export type TokenFilter = (
  | {
      type:
        | 'asciiFolding'
        | 'daitchMokotoffSoundex'
        | 'doubleMetaphone'
        | 'englishMinimalStemming'
        | 'englishPossessive'
        | 'flattenGraph'
        | 'icuFolding'
        | 'icuNormalizer'
        | 'keywordRepeat'
        | 'kStemming'
        | 'length'
        | 'lowercase'
        | 'porterStemming'
        | 'removeDuplicates'
        | 'reverse'
        | 'spanishPluralStemming'
        | 'stempel'
        | 'trim'
        | 'wordDelimiterGraph';
    }
  | {
      type: 'edgeGram' | 'nGram';
      /**
       * Maximum length of the generated n-grams. Must not be less than minGram.
       * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/
       */
      maxGram: number;
      /**
       * Minimum length of the generated n-grams. Must not be greater than maxGram.
       * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/
       */
      minGram: number;
    }
  | {
      type: 'regex';
      /**
       * Whether to replace all matches or only the first one.
       * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#regex
       */
      matches: 'all' | 'first';
      /**
       * Regular expression to apply to each token.
       * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#regex
       */
      pattern: string;
      /**
       * String to put in place of each match. An empty string leaves an empty token instead of deleting it.
       * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#regex
       */
      replacement: string;
    }
  | {
      type: 'shingle';
      /**
       * Maximum number of tokens per shingle. Must not be less than minShingleSize.
       * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#shingle
       */
      maxShingleSize: number;
      /**
       * Minimum number of tokens per shingle. Must not be greater than maxShingleSize.
       * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#shingle
       */
      minShingleSize: number;
    }
  | {
      type: 'snowballStemming';
      stemmerName: {} | null;
    }
  | {
      type: 'stopword';
      tokens: {} | null;
    }
) & {
  /**
   * Human-readable label that identifies this token filter type.
   */
  type:
    | 'asciiFolding'
    | 'daitchMokotoffSoundex'
    | 'doubleMetaphone'
    | 'edgeGram'
    | 'englishMinimalStemming'
    | 'englishPossessive'
    | 'flattenGraph'
    | 'icuFolding'
    | 'icuNormalizer'
    | 'keywordRepeat'
    | 'kStemming'
    | 'length'
    | 'lowercase'
    | 'nGram'
    | 'porterStemming'
    | 'regex'
    | 'removeDuplicates'
    | 'reverse'
    | 'shingle'
    | 'snowballStemming'
    | 'spanishPluralStemming'
    | 'stempel'
    | 'stopword'
    | 'trim'
    | 'wordDelimiterGraph';
  /**
   * Whether to keep the original tokens in the output next to the converted ones. Defaults to omit for asciiFolding, and to include for daitchMokotoffSoundex and doubleMetaphone.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/
   */
  originalTokens?: 'include' | 'omit';
  /**
   * Maximum length of the generated phonetic codes.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#doublemetaphone
   *
   * @default 4
   */
  maxCodeLength?: number;
  /**
   * Minimum length of the generated n-grams. Must not be greater than maxGram.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/
   */
  minGram?: number;
  /**
   * Maximum length of the generated n-grams. Must not be less than minGram.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/
   */
  maxGram?: number;
  /**
   * Whether to index tokens that are shorter than minGram or longer than maxGram.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/
   *
   * @default "omit"
   */
  termNotInBounds?: 'include' | 'omit';
  /**
   * Unicode normalization form to apply.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#icunormalizer
   *
   * @default "nfc"
   */
  normalizationForm?: 'nfc' | 'nfd' | 'nfkc' | 'nfkd';
  /**
   * Minimum length of a token. Must not be greater than max.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#length
   *
   * @default 0
   */
  min?: number;
  /**
   * Maximum length of a token. Must not be less than min.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#length
   *
   * @default 255
   */
  max?: number;
  /**
   * Regular expression to apply to each token.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#regex
   */
  pattern?: string;
  /**
   * String to put in place of each match. An empty string leaves an empty token instead of deleting it.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#regex
   */
  replacement?: string;
  /**
   * Whether to replace all matches or only the first one.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#regex
   */
  matches?: 'all' | 'first';
  /**
   * Minimum number of tokens per shingle. Must not be greater than maxShingleSize.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#shingle
   */
  minShingleSize?: number;
  /**
   * Maximum number of tokens per shingle. Must not be less than minShingleSize.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#shingle
   */
  maxShingleSize?: number;
  /**
   * Snowball stemmer to use. german2 is outdated.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#snowballstemming
   */
  stemmerName?:
    | 'arabic'
    | 'armenian'
    | 'basque'
    | 'catalan'
    | 'danish'
    | 'dutch'
    | 'english'
    | 'estonian'
    | 'finnish'
    | 'french'
    | 'german'
    | 'german2'
    | 'hungarian'
    | 'irish'
    | 'italian'
    | 'lithuanian'
    | 'norwegian'
    | 'porter'
    | 'portuguese'
    | 'romanian'
    | 'russian'
    | 'spanish'
    | 'swedish'
    | 'turkish';
  /**
   * Stop words to remove.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#stopword
   */
  tokens?: [string, ...string[]];
  /**
   * Whether to ignore case when matching the stop words.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#stopword
   *
   * @default true
   */
  ignoreCase?: boolean;
  /**
   * Rules that determine how to split words into sub-words.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#worddelimitergraph
   *
   * @default {}
   */
  delimiterOptions?: {
    /**
     * Whether to split tokens into sub-words, such as PowerShot into Power and Shot.
     *
     * @default true
     */
    generateWordParts?: boolean;
    /**
     * Whether to split tokens into sub-numbers, such as 100-2 into 100 and 2.
     *
     * @default true
     */
    generateNumberParts?: boolean;
    /**
     * Whether to join runs of sub-words, such as wi-fi into wifi.
     *
     * @default false
     */
    concatenateWords?: boolean;
    /**
     * Whether to join runs of sub-numbers, such as 100-2 into 1002.
     *
     * @default false
     */
    concatenateNumbers?: boolean;
    /**
     * Whether to join all runs, such as wi-fi-100-2 into wifi1002.
     *
     * @default false
     */
    concatenateAll?: boolean;
    /**
     * Whether to also output the original words.
     */
    preserveOriginal?: boolean;
    /**
     * Whether to split where the letter case changes, such as camelCase into camel and Case.
     *
     * @default true
     */
    splitOnCaseChange?: boolean;
    /**
     * Whether to split between letters and numbers, such as g2g into g, 2 and g.
     *
     * @default true
     */
    splitOnNumerics?: boolean;
    /**
     * Whether to remove trailing possessives from each sub-word, such as who's into who.
     *
     * @default true
     */
    stemEnglishPossessive?: boolean;
    /**
     * Whether to skip tokens that have the keyword attribute set to true.
     *
     * @default false
     */
    ignoreKeywords?: boolean;
  };
  /**
   * Words that must not be split.
   * https://www.mongodb.com/docs/search/indexes/analyzers/token-filters/#worddelimitergraph
   */
  protectedWords?: {
    /**
     * Tokens to protect from being split.
     */
    words: string[];
    /**
     * Whether to ignore case when matching the protected words.
     *
     * @default true
     */
    ignoreCase?: boolean;
  };
};
/**
 * Specifies how to index fields at different paths for this index.
 */
export type Mappings =
  | {
      dynamic?: true;
      fields?: never;
    }
  | {
      /**
       * Enables or disables dynamic mapping of fields for this index.
       * If set to true, Atlas Search recursively indexes all fields and embedded documents in the document except:
       * Fields of certain data types. To learn more, see BSON Data Types.
       * Any fields explicitly excluded by the mappings.fields parameter.
       * If set to false, you must specify individual fields to index using mappings.fields.
       * If omitted, defaults to false.
       */
      dynamic?: boolean;
      fields: {
        [k: string]: MappingsField | MappingsField[] | undefined;
      };
    };
export type StoredSource =
  | {
      /**
       * List that contains the field names or dot-separated paths to fields to store.
       * In addition to the specified fields, Atlas Search stores _id also by default.
       */
      include: string[];
      /**
       * List that contains the field names or dot-separated paths to fields to exclude from being stored.
       * If specified, Atlas Search stores original documents except the fields listed here.
       */
      exclude?: string[];
    }
  | {
      /**
       * List that contains the field names or dot-separated paths to fields to store.
       * In addition to the specified fields, Atlas Search stores _id also by default.
       */
      include?: string[];
      /**
       * List that contains the field names or dot-separated paths to fields to exclude from being stored.
       * If specified, Atlas Search stores original documents except the fields listed here.
       */
      exclude: string[];
    };

export interface JSONSchemaForMongoDBAtlasSearchIndexDefinition {
  /**
   * Specifies the analyzer to apply to string fields when indexing.
   * If you set this only at the top and do not specify an analyzer for the fields in the index definition, Atlas Search applies this analyzer to all the fields.
   * To use a different analyzer for each field, you must specify a different analyzer for the field.
   * If omitted, defaults to Standard Analyzer.
   */
  analyzer?: string;
  /**
   * Specifies the Custom Analyzers to use in this index.
   */
  analyzers?: Analyzer[];
  mappings: Mappings;
  /**
   * Specifies a name for the index. In each namespace, names of all indexes in the namespace must be unique.
   * If omitted, defaults to default.
   */
  name?: string;
  /**
   * Specifies the analyzer to apply to query text before searching with it.
   * If omitted, defaults to Standard Analyzer.
   */
  searchAnalyzer?: string;
  /**
   * Specifies fields in the documents to store for query-time look-ups using the returnedStoredSource option.
   * You can store fields of all BSON Data Types on Atlas Search.
   *
   * Value can be one of the following:
   * true, to store all fields
   * false, to not store any fields
   * Object that specifies the fields to include or exclude from storage
   *
   * If omitted, defaults to false.
   */
  storedSource?: boolean | StoredSource;
  /**
   * Synonym mappings to use in your index.
   */
  synonyms?: Synonym[];
}
export interface Analyzer {
  /**
   * Name of the custom analyzer.
   * Names must be unique within an index, and may not start with any of the following strings:
   * - lucene.
   * - builtin.
   * - mongodb.
   */
  name: string;
  /**
   * Array containing zero or more character filters.
   */
  charFilters?: CharFilter[];
  tokenizer: Tokenizer;
  /**
   * Array containing zero or more token filters.
   */
  tokenFilters?: TokenFilter[];
}
export interface MappingsField {
  type?:
    | 'autocomplete'
    | 'boolean'
    | 'date'
    | 'dateFacet'
    | 'document'
    | 'embeddedDocuments'
    | 'geo'
    | 'number'
    | 'numberFacet'
    | 'objectId'
    | 'string'
    | 'stringFacet'
    | 'token'
    | 'uuid';
  analyzer?: string;
  maxGrams?: number;
  minGrams?: number;
  tokenization?: 'edgeGram' | 'rightEdgeGram' | 'nGram';
  foldDiacritics?: boolean;
  dynamic?: boolean;
  fields?: {
    [k: string]: unknown | undefined;
  };
  indexShapes?: boolean;
  representation?: 'int64' | 'double';
  indexIntegers?: boolean;
  indexDoubles?: boolean;
  searchAnalyzer?: string;
  indexOptions?: 'docs' | 'freqs' | 'positions' | 'offsets';
  store?: boolean;
  ignoreAbove?: number;
  multi?: {
    type?: 'string';
    analyzer?: string;
    [k: string]: unknown | undefined;
  };
  norms?: 'include' | 'omit';
}
export interface Synonym {
  name?: string;
  analyzer?:
    | 'lucene.standard'
    | 'lucene.simple'
    | 'lucene.whitespace'
    | 'lucene.keyword'
    | 'lucene.arabic'
    | 'lucene.armenian'
    | 'lucene.basque'
    | 'lucene.bengali'
    | 'lucene.brazilian'
    | 'lucene.bulgarian'
    | 'lucene.catalan'
    | 'lucene.chinese'
    | 'lucene.cjk'
    | 'lucene.czech'
    | 'lucene.danish'
    | 'lucene.dutch'
    | 'lucene.english'
    | 'lucene.finnish'
    | 'lucene.french'
    | 'lucene.galician'
    | 'lucene.german'
    | 'lucene.greek'
    | 'lucene.hindi'
    | 'lucene.hungarian'
    | 'lucene.indonesian'
    | 'lucene.irish'
    | 'lucene.italian'
    | 'lucene.japanese'
    | 'lucene.korean'
    | 'lucene.latvian'
    | 'lucene.lithuanian'
    | 'lucene.morfologik'
    | 'lucene.nori'
    | 'lucene.norwegian'
    | 'lucene.persian'
    | 'lucene.portuguese'
    | 'lucene.romanian'
    | 'lucene.russian'
    | 'lucene.smartcn'
    | 'lucene.sorani'
    | 'lucene.spanish'
    | 'lucene.swedish'
    | 'lucene.thai'
    | 'lucene.turkish'
    | 'lucene.ukrainian'
    | 'nGram'
    | 'edgeGram'
    | 'daitchMokotoffSoundex'
    | 'shingle';
  source?: {
    collection?: string;
    [k: string]: unknown | undefined;
  };
}
