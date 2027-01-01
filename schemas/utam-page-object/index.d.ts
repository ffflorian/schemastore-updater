/* eslint-disable */

export type UITestAutomationModelPageObject = (
  | {
      interface: true;
      /**
       * @default false
       */
      root?: Root;
      /**
       * @default true
       */
      exposeRootElement?: ExposeRootElement;
      type?: Type;
      methods?: InterfaceMethods;
      description?: RootElementDescription;
      metadata?: PageObjectMetadata;
    }
  | {
      interface?: false;
      description?: RootElementDescription;
      /**
       * @default false
       */
      root?: Root;
      selector?: Selector;
      /**
       * @default true
       */
      exposeRootElement?: ExposeRootElement;
      type?: Type;
      /**
       * reference to the interface implemented by the page object
       */
      implements?: string;
      profile?: PageObjectProfile;
      /**
       * @default "web"
       */
      platform?: PageObjectPlatform;
      beforeLoad?: PreloadCriteria;
      elements?: Elements;
      methods?: Methods;
      /**
       * @default {"elements":[]}
       */
      shadow?: ShadowBoundary;
      metadata?: PageObjectMetadata;
    }
) & {
  interface?: boolean;
};
export type Root = boolean;
export type ExposeRootElement = boolean;
export type Type = string | ('actionable' | 'clickable' | 'editable' | 'draggable' | 'touchable')[];
/**
 * A declarative, interface method definition.
 */
export type InterfaceMethod = (
  | {
      returnAll?: never;
    }
  | {
      returnType: string | ('actionable' | 'clickable' | 'editable' | 'draggable' | 'touchable')[];
    }
) & {
  name: string;
  args?: Arg[];
  returnType?: string | ('actionable' | 'clickable' | 'editable' | 'draggable' | 'touchable')[];
  /**
   * @default false
   */
  returnAll?: boolean;
  description?: MethodDescription;
};
export type Arg = {
  name?: string;
  type?:
    | 'string'
    | 'boolean'
    | 'number'
    | 'elementReference'
    | 'argumentReference'
    | 'function'
    | 'locator'
    | 'frame'
    | 'pageObject'
    | 'rootPageObject';
  value?:
    | number
    | string
    | boolean
    | {
        [k: string]: unknown | undefined;
      };
  predicate?: unknown[];
  /**
   * element reference can have nested literal args (hardcoded values for its getter)
   */
  args?: Arg[];
  description?: string;
} & (
  | {
      type:
        'string' | 'boolean' | 'number' | 'locator' | 'pageObject' | 'rootPageObject' | 'frame' | 'argumentReference';
      name: string;
    }
  | {
      type?: 'locator' | 'elementReference' | 'pageObject' | 'rootPageObject';
      value:
        | number
        | string
        | boolean
        | Selector
        | (PageObjectType & {
            accessid?: never;
            args?: never;
            classchain?: never;
            css?: never;
            returnAll?: never;
            uiautomator?: never;
          });
    }
  | {
      type: 'function';
      name?: string;
      predicate: ElementAction[];
    }
);
/**
 * An object that locates an element or a list of elements at run time.
 */
export type Selector =
  | {
      /**
       * Standard CSS selector.
       */
      css: string;
      args?: Args;
      /**
       * Returns a list of elements
       *
       * @default true
       */
      returnAll?: boolean;
      accessid?: never;
      classchain?: never;
      uiautomator?: never;
    }
  | {
      /**
       * Accessibility ID selector, a unique identifier for a UI element for Mobile Platform only.
       */
      accessid: string;
      args?: Args;
      /**
       * Returns a list of elements
       *
       * @default true
       */
      returnAll?: boolean;
      classchain?: never;
      css?: never;
      uiautomator?: never;
    }
  | {
      /**
       * Class chain selector, a unique identifier for a window element from the root of the page for iOS platform only.
       */
      classchain: string;
      args?: Args;
      /**
       * Returns a list of elements
       *
       * @default true
       */
      returnAll?: boolean;
      accessid?: never;
      css?: never;
      uiautomator?: never;
    }
  | {
      /**
       * A UIAutomator selector to enable search through UiSelectors for Android platform only
       */
      uiautomator: string;
      args?: Args;
      /**
       * Returns a list of elements
       *
       * @default true
       */
      returnAll?: boolean;
      accessid?: never;
      classchain?: never;
      css?: never;
    };
/**
 * Parameters to the methods that access this element or its nested elements.
 */
export type Args = Arg[];
/**
 * summary at the method or element level
 */
export type MethodDescription =
  | string
  | {
      text: string[];
      return?: string;
      throws?: string;
      deprecated?: string;
    };
/**
 * An array of method declarations that page objects implementing this interface must define.
 */
export type InterfaceMethods = InterfaceMethod[];
/**
 * summary of the functionality and use cases
 */
export type RootElementDescription =
  | string
  | {
      text: string[];
      author?: string;
      deprecated?: string;
    };
/**
 * list of profiles that can use this page object implementation.
 */
export type PageObjectProfile = {
  [k: string]: unknown[] | undefined;
}[];
/**
 * Declares the page context type (WebView or native).
 */
export type PageObjectPlatform = 'web' | 'native';
/**
 * The beforeLoad array sets the criteria to be satisfied before the load method completes. If you don't specify a beforeLoad array, the load method finds a root element for a regular page object, or waits for the root element to be present for a root page object), by default.
 */
export type PreloadCriteria = (ElementAction & {
  element?: 'document' | 'root' | 'navigation';
})[];
/**
 * A nested tree of element objects.
 */
export type Elements = Element[];
/**
 * An array of methods performing actions on this page object's elements.
 */
export type Methods = Method[];

export interface PageObjectType {
  /**
   * URI-like type value of the page object
   */
  type: string;
}
/**
 * An action to be performed on an element.
 */
export interface ElementAction {
  element?: string;
  apply?: string;
  applyExternal?: {
    type: string;
    invoke: string;
    args?: Arg[];
  };
  args?: Arg[];
  matcher?: Matcher;
  chain?: boolean;
  /**
   * @default "void"
   */
  returnType?: string;
  /**
   * @default false
   */
  returnAll?: boolean;
}
export interface Matcher {
  type?: 'isTrue' | 'isFalse' | 'notNull' | 'stringContains' | 'stringEquals';
  args?: Arg[];
}
/**
 * track miscellaneous information for the page object
 */
export interface PageObjectMetadata {
  status?: string;
  teamOwner?: string;
}
/**
 * An interface to abstract page object APIs for page objects with similar structure and function.
 */
export interface Element {
  name: string;
  type?: string | ('actionable' | 'clickable' | 'editable' | 'draggable' | 'touchable')[];
  selector?: Selector;
  nullable?: boolean;
  shadow?: {
    elements?: Elements;
    [k: string]: unknown | undefined;
  };
  elements?: Elements;
  public?: boolean;
  filter?: Filter;
  description?: MethodDescription;
  /**
   * @default true
   */
  wait?: boolean;
  /**
   * @default true
   */
  load?: boolean;
}
export interface Filter {
  args?: Arg[];
  apply?: string;
  matcher?: Matcher;
  /**
   * Return only the first match result.
   *
   * @default true
   */
  findFirst?: boolean;
}
/**
 * A method definition, composed of element actions.
 */
export interface Method {
  name: string;
  args?: Arg[];
  compose: ElementAction[];
  description?: MethodDescription;
}
/**
 * A shadow boundary at the root of the page object.
 */
export interface ShadowBoundary {
  elements?: Elements;
  [k: string]: unknown | undefined;
}
