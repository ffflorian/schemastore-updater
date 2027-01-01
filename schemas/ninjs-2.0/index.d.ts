/* eslint-disable */

/**
 * The generic news type of this news object. (Value 'component' added in version 1.2 as issue #21.). See: http://cv.iptc.org/newscodes/ninature/ nar:itemClass
 */
export type Type = 'text' | 'audio' | 'video' | 'picture' | 'graphic' | 'composite' | 'component';
/**
 * Indicates how complete this representation of a news item is. No mapping to nar. Specific for ninjs.
 */
export type RepresentationType = 'full' | 'partial';
/**
 * The publishing status of the news object, its value is *usable* by default. nar:pubStatus
 */
export type PublicationStatus = 'usable' | 'withheld' | 'canceled';
/**
 * An array of one or more descriptions of the ninjs object. See also ednote for information from provider to receiver. Descriptions are seen as metadata. For a simple description use an array with one object only containing the value property. Role and contenttype are then undefined and it is up to the provider.
 */
export type Descriptions = {
  /**
   * The role of this description
   */
  role?: string;
  /**
   * The IANA (Internet Assigned Numbers Authority) MIME type of the content of this description.
   */
  contenttype?: string;
  /**
   * The descriptive text identified with the above role (and contenttype).
   */
  value: string;
}[];
/**
 * An array of body objects with the content as text or with markup. For a simple body use an array with one object only containing the value property. Role and contenttype are then undefined and it is up to the provider.
 */
export type Bodies = {
  /**
   * The role of this body
   */
  role?: string;
  /**
   * The IANA (Internet Assigned Numbers Authority) MIME type of the content of this body.
   */
  contenttype?: string;
  /**
   * Character count
   *
   * The total character count in this body excluding figure captions. (Added in version 1.2 according to issue #27.). nar:charcount
   */
  charcount?: number;
  /**
   * The total number of words in this body excluding figure captions. (Added in version 1.2 according to issue #27.). nar:wordcount
   */
  wordcount?: number;
  /**
   * The body text identified with the above role and contenttype.
   */
  value: string;
}[];
/**
 * An array of objects containing various types of headlines. For a simple headline use an array with one object only containing the value property. Role and contenttype are then undefined and it is up to the provider.
 */
export type Headlines = {
  /**
   * The role of this headline
   */
  role?: string;
  /**
   * The IANA (Internet Assigned Numbers Authority) MIME type of the content of this headline.
   */
  contenttype?: string;
  /**
   * The headline identified with the above role and contenttype.
   */
  value: string;
}[];
/**
 * An array of objects describing individual human beings. nar:subject
 */
export type People = {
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
   * The identifier for the person as a complete uri with the code.
   */
  uri?: string;
  /**
   * The code for the person as a literal value.
   */
  literal?: string;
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
 * An array of objects describing administrative and functional structures which may, for example, act as as a business, as a political party or not-for-profit party. nar:subject
 */
export type Organisations = {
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
   * The identifier of the organisation as a complete uri
   */
  uri?: string;
  /**
   * The code for the organisation as a literal
   */
  literal?: string;
  symbols?: Symbols;
}[];
/**
 * An array of named locations. nar:subject
 */
export type Places = {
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
   * The identifier for the place as a complete uri
   */
  uri?: string;
  /**
   * The code for the place as a literal
   */
  literal?: string;
  [k: string]: unknown | undefined;
}[];
/**
 * An array of objects holding concepts with a relationship to the content. nar:subject
 */
export type Subjects = {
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
   * The identifier of the subject as a complete uri
   */
  uri?: string;
  /**
   * The code for the subject as a string literal
   */
  literal?: string;
}[];
/**
 * An array of objects describing something which happens in a planned or unplanned manner. nar:?
 */
export type Events = {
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
   * The identifier for the event as a complete uri
   */
  uri?: string;
  /**
   * The code for the event as a string literal
   */
  literal?: string;
}[];
/**
 * An array of objects describing something material, excluding persons. nar:subject
 */
export type Objects = {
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
   * The identifier for the object as a complete uri
   */
  uri?: string;
  /**
   * The code for the object as a string literal
   */
  literal?: string;
}[];
/**
 * An array of parties (person or organisation) which originated, modified, enhanced, distributed, aggregated or supplied the content or provided some information used to create or enhance the content. (Added in version 1.2 according to issue #15.) .  infosource:  nar:infoSource
 */
export type InfoSources = {
  /**
   * The name of the infosource
   */
  name?: string;
  /**
   * The role the infosource in relationship to the content as a uri.
   */
  role?: string;
  /**
   * The identifier of the infosource as a complete uri
   */
  uri?: string;
  /**
   * The code for the infosource as a string literal
   */
  literal?: string;
}[];
/**
 * An array of objects with different renditions of the news object. nar:remoteContent
 *
 * Items: A specific rendition of the content of the news object. (Description changed in version 1.2 according to issue #17.)
 */
export type Renditions = {
  /**
   * The name of this object in the array of renditions. For example 'thumbnail'
   */
  name: string;
  /**
   * The URL for accessing the rendition as a resource. nar:remoteContent@ref
   */
  href?: string;
  /**
   * A MIME type which applies to this rendition. nar:remoteContent@contenttype
   */
  contenttype?: string;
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
   * Binary format name. (Added in version 1.2. Issue #18). nar:remoteContent@format
   */
  format?: string;
}[];
/**
 * An array of objects with content of news objects which are associated with this news object.
 *
 * Items: One associated object where each object can use all properties in ninjs.
 */
export type Associations = (
  | {
      /**
       * The name of this object in the array of associations. For example 'logo'
       */
      name: string;
      [k: string]: unknown | undefined;
    }
  | (IPTCNinjsNewsInJSONVersion20ApprovedAtIPTCStandardsCommitteeOctober2021 & {
      name?: never;
    })
)[];
/**
 * Alternative identifiers assigned to the content. Each alternative id can have a role and a value. nar:altId issue #3.
 */
export type AlternativeIds = {
  /**
   * The role of the alternative id
   */
  role?: string;
  /**
   * The alternative id value
   */
  value?: string;
}[];
/**
 * An array of objects to allow links to documents about trust indicators. issue #44. (Added in version 1.3)
 */
export type TrustIndicators = {
  /**
   * The role of the trust indicator as a complete uri
   */
  role?: string;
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
export type Genres = {
  /**
   * The name of the genre
   */
  name?: string;
  /**
   * The identifier of  the genre as a complete uri
   */
  uri?: string;
  /**
   * The code for the genre as a string literal
   */
  literal?: string;
}[];
/**
 * Expression of rights to be applied to content. nar:rightsInfo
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
 * A news item as JSON object -- copyright 2021 IPTC - International Press Telecommunications Council - www.iptc.org - This document is published under the Creative Commons Attribution 4.0 license, see  http://creativecommons.org/licenses/by/4.0/
 */
export interface IPTCNinjsNewsInJSONVersion20ApprovedAtIPTCStandardsCommitteeOctober2021 {
  /**
   * Uniform Resource Identifier
   *
   * The global unique identifier for this news object. This is the only required property and should identify the ninjs object, not be used for links to external resources etc.  nar:newsItem@guid
   */
  uri: string;
  type?: Type;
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
   * Indicates when the first version of this ninjs object was created. (Added in version 1.2 from issue #5). nar:firstCreated
   */
  firstcreated?: string;
  /**
   * The date and time when this version of this ninjs object was created. nar:versionCreated
   */
  versioncreated?: string;
  /**
   * The date and time when the content of this ninjs object was originally created. For example and old photo that is now handled as a ninjs object. nar:contentCreated
   */
  contentcreated?: string;
  /**
   * The date and time before which all versions of the news object are embargoed. If absent, this object is not embargoed. nar:embargoed
   */
  embargoed?: string;
  pubstatus?: PublicationStatus;
  /**
   * The editorial urgency of the content. Values from 1 to 9. 1 represents the highest urgency, 9 the lowest. nar:urgency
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
   * A note that is intended to be read by internal staff at the receiving organisation, but not intended to be published. (Added in version 1.2 from issue #6.). (Consider using this before using the descriptions array.) ednote: nar:edNote
   */
  ednote?: string;
  /**
   * The human language used by the content. The value should follow IETF BCP47. nar:language
   */
  language?: string;
  descriptions?: Descriptions;
  bodies?: Bodies;
  headlines?: Headlines;
  people?: People;
  organisations?: Organisations;
  places?: Places;
  subjects?: Subjects;
  events?: Events;
  objects?: Objects;
  infosources?: InfoSources;
  /**
   * A short natural-language name for the item. Title is metadata, use headlines for publishable headlines. (Added in version 1.2 according to issue #9). nar:itemMeta/title
   */
  title?: string;
  /**
   * A natural-language statement about the creator (author, photographer etc.) of the content. nar:by
   */
  by?: string;
  /**
   * A human-readable identifier for the item. (Added in version 1.2 from issue #4.). nar:slugline
   */
  slugline?: string;
  /**
   * The name of the location from which the content originates. nar:located
   */
  located?: string;
  renditions?: Renditions;
  associations?: Associations;
  altids?: AlternativeIds;
  trustindicators?: TrustIndicators;
  standard?: Standard;
  genres?: Genres;
  rightsinfo?: RightsInformation;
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
