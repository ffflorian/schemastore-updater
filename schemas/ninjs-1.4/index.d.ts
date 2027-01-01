/* eslint-disable */

/**
 * The generic news type of this news object. (Value 'component' added in version 1.2 as issue #21.). nar:itemClass
 */
export type Type = 'text' | 'audio' | 'video' | 'picture' | 'graphic' | 'composite' | 'component';
/**
 * Indicates how complete this representation of a news item is. No mapping to nar. Specific for ninjs.
 */
export type RepresentationType = 'complete' | 'incomplete';
/**
 * The publishing status of the news object, its value is *usable* by default. nar:pubStatus
 */
export type PublicationStatus = 'usable' | 'withheld' | 'canceled';
/**
 * An individual human being. nar:subject
 */
export type Person = {
  /**
   * The name of a person
   */
  name?: string;
  /**
   * Relationship
   *
   * The relationship of the content of the news object to the person
   */
  rel?: string;
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the person
   */
  scheme?: string;
  /**
   * The code for the person in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
}[];
/**
 * Symbols used for a financial instrument linked to the organisation at a specific market place
 */
export type Symbols = {
  /**
   * Ticker symbol used for the financial instrument
   */
  ticker?: string;
  /**
   * Identifier for the marketplace which uses the ticker symbols of the ticker property
   */
  exchange?: string;
}[];
/**
 * An administrative and functional structure which may act as as a business, as a political party or not-for-profit party. nar:subject
 */
export type Organisation = {
  /**
   * The name of the organisation
   */
  name?: string;
  /**
   * Relationship
   *
   * The relationship of the content of the news object to the organisation
   */
  rel?: string;
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the organisation
   */
  scheme?: string;
  /**
   * The code for the organisation in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
  symbols?: Symbols;
}[];
/**
 * A named location. nar:subject
 */
export type Place = {
  /**
   * The name of the place
   */
  name?: string;
  /**
   * Relationship
   *
   * The relationship of the content of the news object to the place
   */
  rel?: string;
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the place
   */
  scheme?: string;
  /**
   * The code for the place in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
  /**
   * An object holding geo data of this place. Could be of any relevant geo data JSON object definition.
   *
   * This interface was referenced by `Place`'s JSON-Schema definition
   * via the `patternProperty` "^geometry_[a-zA-Z0-9_]+".
   */
  [k: `geometry_${string}`]:
    | {
        [k: string]: unknown | undefined;
      }
    | undefined;
}[];
/**
 * A concept with a relationship to the content. nar:subject
 */
export type Subject = {
  /**
   * The name of the subject
   */
  name?: string;
  /**
   * Relationship
   *
   * The relationship of the content of the news object to the subject
   */
  rel?: string;
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the subject
   */
  scheme?: string;
  /**
   * The code for the subject in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
}[];
/**
 * Something which happens in a planned or unplanned manner. nar:?
 */
export type Event = {
  /**
   * The name of the event
   */
  name?: string;
  /**
   * Relationship
   *
   * The relationship of the content of the news object to the event
   */
  rel?: string;
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the event
   */
  scheme?: string;
  /**
   * The code for the event in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
}[];
/**
 * Something material, excluding persons. nar:subject
 */
export type Object1 = {
  /**
   * The name of the object
   */
  name?: string;
  /**
   * Relationship
   *
   * The relationship of the content of the news object to the object
   */
  rel?: string;
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the object
   */
  scheme?: string;
  /**
   * The code for the object in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
}[];
/**
 * A party (person or organisation) which originated, modified, enhanced, distributed, aggregated or supplied the content or provided some information used to create or enhance the content. (Added in version 1.2 according to issue #15.) .    infosource:  nar:infoSource
 */
export type InfoSource = {
  /**
   * The name of the infosource
   */
  name?: string;
  /**
   * Relationship
   *
   * The relationship of the content of the news object to the infosource
   */
  rel?: string;
  /**
   * Schema
   *
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the infosource
   */
  scheme?: string;
  /**
   * The code for the infosource in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
}[];
/**
 * An array of objects to allow links to documents about trust indicators. (nar:link) issue #44. (Added in version 1.3)
 */
export type TrustIndicator = {
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the trust indicator
   */
  scheme?: string;
  /**
   * The code for the trust indicator in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
  /**
   * The title of the resource being referenced.
   */
  title?: string;
  /**
   * The URL for accessing the trust indicator resource.
   */
  href?: string;
}[];
/**
 * A nature, intellectual or journalistic form of the content. nar:genre. (Added in version 1.3)
 */
export type Genre = {
  /**
   * The name of the genre
   */
  name?: string;
  /**
   * The identifier of a scheme (= controlled vocabulary) which includes a code for the genre. Normally  http://cv.iptc.org/newscodes/genre/
   */
  scheme?: string;
  /**
   * The code for the genre in a scheme (= controlled vocabulary) which is identified by the scheme property
   */
  code?: string;
}[];
/**
 * Expression of rights to be applied to content. nar:rightsInfo (Added in 1.4)
 */
export type RightsInformation = (
  | {
      /**
       * A link from the current Item to Web resource with rights related information. nar:link
       */
      linkedrights: string;
      [k: string]: unknown | undefined;
    }
  | {
      /**
       * Contains a rights expression as defined by a Rights Expression Language. nar:rightsExpressionXML or nar:rightsExpressionData
       */
      encodedrights: string;
      [k: string]: unknown | undefined;
    }
) & {
  /**
   * Language id
   *
   * Identifier for the Rights Expression language used. nar:@langid
   */
  langid?: string;
  [k: string]: unknown | undefined;
};

/**
 * A news item as JSON object -- copyright 2022 IPTC - International Press Telecommunications Council - www.iptc.org - This document is published under the Creative Commons Attribution 4.0 license, see  http://creativecommons.org/licenses/by/4.0/
 *
 * This interface was referenced by `IPTCNinjsNewsInJSONVersion14Approved18May2022`'s JSON-Schema definition
 * via the `patternProperty` "^[a-zA-Z0-9_]+".
 */
export interface IPTCNinjsNewsInJSONVersion14Approved18May2022 {
  $standard?: Standard;
  /**
   * Uniform Resource Identifier
   *
   * The identifier for this news object. nar:newsItem@guid
   */
  uri: string;
  type?: Type;
  /**
   * A MIME type which applies to this news object. nar:contentType
   */
  mimetype?: string;
  representationtype?: RepresentationType;
  /**
   * An identifier for the structure of the news object. This can be any string but we suggest something identifying the structure of the content such as 'text-only' or 'text-photo'. Profiles are typically provider-specific. nar:profile
   */
  profile?: string;
  /**
   * The version of the news object which is identified by the uri property. nar:newsItem@version
   */
  version?: string;
  /**
   * Indicates when the first version of the item was created. (Added in version 1.2 from issue #5). nar:firstCreated
   */
  firstcreated?: string;
  /**
   * The date and time when this version of the news object was created. nar:versionCreated
   */
  versioncreated?: string;
  /**
   * The date and time when the content of this ninjs object was originally created. For example an old photo that is now handled as a ninjs object. nar:contentCreated (Added in 1.4)
   */
  contentcreated?: string;
  /**
   * The date and time before which all versions of the news object are embargoed. If absent, this object is not embargoed. nar:embargoed
   */
  embargoed?: string;
  pubstatus?: PublicationStatus;
  /**
   * The editorial urgency of the content from 1 to 9. 1 represents the highest urgency, 9 the lowest. nar:urgency
   */
  urgency?: number;
  /**
   * The person or organisation claiming the intellectual property for the content. nar:copyrightHolder
   */
  copyrightholder?: string;
  /**
   * Any necessary copyright notice for claiming the intellectual property for the content. nar:copyrightNotice
   */
  copyrightnotice?: string;
  /**
   * A natural-language statement about the usage terms pertaining to the content. nar:usageTerms
   */
  usageterms?: string;
  /**
   * Editorial note
   *
   * A note that is intended to be read by internal staff at the receiving organisation, but not published to the end-user. (Added in version 1.2 from issue #6.) . ednote: nar:edNote
   */
  ednote?: string;
  /**
   * The human language used by the content. The value should follow IETF BCP47. nar:language
   */
  language?: string;
  person?: Person;
  organisation?: Organisation;
  place?: Place;
  subject?: Subject;
  event?: Event;
  object?: Object1;
  infosource?: InfoSource;
  /**
   * A short natural-language name for the item. (Added in version 1.2 according to issue #9). nar:itemMeta/title
   */
  title?: string;
  /**
   * The name(s) of the creator(s) of the content. nar:by
   */
  byline?: string;
  /**
   * A brief and snappy introduction to the content, designed to catch the reader's attention. nar:headline
   */
  headline?: string;
  /**
   * A human-readable identifier for the item. (Added in version 1.2 from issue #4.). nar:slugline
   */
  slugline?: string;
  /**
   * The name of the location from which the content originates. nar:located
   */
  located?: string;
  /**
   * Character count
   *
   * The total character count in the article excluding figure captions. (Added in version 1.2 according to issue #27.). nar:charcount
   */
  charcount?: number;
  /**
   * The total number of words in the article excluding figure captions. (Added in version 1.2 according to issue #27.). nar:wordcount
   */
  wordcount?: number;
  renditions?: Renditions;
  /**
   * Content of news objects which are associated with this news object. nar:link
   */
  associations?: {
    [k: string]: IPTCNinjsNewsInJSONVersion14Approved18May2022 | undefined;
  };
  altids?: AlternativeId;
  trustindicator?: TrustIndicator;
  genre?: Genre;
  /**
   * The date and time after which the Item is no longer considered editorially relevant by its provider. nar:expires (Added in 1.4)
   */
  expires?: string;
  rightsinfo?: RightsInformation;
  /**
   * Description
   *
   * A free-form textual description of the content of the item. (The string appended to description_ in the property name should reflect the format and/or the purpose of the text, separating the parts with _). nar:description
   *
   * This interface was referenced by `IPTCNinjsNewsInJSONVersion14Approved18May2022`'s JSON-Schema definition
   * via the `patternProperty` "^description_[a-zA-Z0-9_]+".
   */
  [k: `description_${string}`]: string | undefined;
  /**
   * Body
   *
   * The textual content of the news object. (The string appended to body_ in the property name should reflect the format and/or the purpose of the text, separating the parts with _). nar:inlineData or nar:inlineXML
   *
   * This interface was referenced by `IPTCNinjsNewsInJSONVersion14Approved18May2022`'s JSON-Schema definition
   * via the `patternProperty` "^body_[a-zA-Z0-9_]+".
   */
  [k: `body_${string}`]: string | undefined;
  /**
   * Extra headlines
   *
   * Additional headlines or strings of that type can be handled here. This is not replacing the main headline-property in ninjs. (The string appended to headline_ in the property name should reflect the format and/or the purpose of the text, separating the parts with _) nar:headline with roles issue #13. (Added in 1.3)
   *
   * This interface was referenced by `IPTCNinjsNewsInJSONVersion14Approved18May2022`'s JSON-Schema definition
   * via the `patternProperty` "^headline_[a-zA-Z0-9_]+".
   */
  [k: `headline_${string}`]: string | undefined;
}
/**
 * An object with information about standard, version and schema this instance is valid against. nar:standard, nar:standardversion and xml:schema issue #43. (Added in version 1.3)
 */
export interface Standard {
  /**
   * Name of standard.
   *
   * For example ninjs. nar:standard
   */
  name?: string;
  /**
   * Version of standard.
   *
   * For example 1.3. nar:standardversion
   */
  version?: string;
  /**
   * The uri of the json schema to use for validation.
   */
  schema?: string;
}
/**
 * Wrapper for different renditions of the news object. nar:remoteContent
 */
export interface Renditions {
  /**
   * A specific rendition of the content of the news object. (Description changed in version 1.2 according to issue #17.)
   *
   * This interface was referenced by `Renditions`'s JSON-Schema definition
   * via the `patternProperty` "^[a-zA-Z0-9_]+".
   */
  [k: string]:
    | {
        /**
         * The URL for accessing the rendition as a resource. nar:remoteContent@ref
         */
        href?: string;
        /**
         * A MIME type which applies to the rendition. nar:remoteContent@contenttype
         */
        mimetype?: string;
        /**
         * A title for the link to the rendition resource
         */
        title?: string;
        /**
         * For still and moving images: the height of the display area measured in pixels. nar:remoteContent@height
         */
        height?: number;
        /**
         * For still and moving images: the width of the display area measured in pixels. nar:remoteContent@width
         */
        width?: number;
        /**
         * The size of the rendition resource in bytes
         */
        sizeinbytes?: number;
        /**
         * The total time duration of the content in seconds. (Added in version 1.2. Issue #18). nar:remoteContent@duration
         */
        duration?: number;
        /**
         * A refinement of a generic content type (i.e. IANA MIME type) by a literal string value. (Added in version 1.2. Issue #18). nar:remoteContent@contenttypevariant and nar:remoteContent@format
         */
        format?: string;
      }
    | undefined;
}
/**
 * Alternative identifiers of the item. It is up to the individual provider to name and set type on the alternative identifiers they like to use. nar:altId issue #3. (Added in version 1.3)
 */
export interface AlternativeId {
  [k: string]: unknown | undefined;
}
