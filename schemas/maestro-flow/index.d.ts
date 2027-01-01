/* eslint-disable */

/**
 * YAML flow file for Maestro (mobile and web UI automation). A file is usually two YAML documents separated by ---: (1) flow configuration, (2) ordered command list.
 * https://docs.maestro.dev/maestro-flows/readme.md
 */
export type MaestroFlow = FlowConfiguration | CommandList;
/**
 * One flow step: bare command name or single-key command object.
 */
export type CommandStep = BareCommand | CommandObject;
/**
 * Commands that may be written as a bare YAML scalar with no arguments (e.g. launchApp, hideKeyboard, scroll).
 */
export type BareCommand = string;
/**
 * Add media files to the device gallery.
 * https://docs.maestro.dev/reference/commands-available/addmedia.md
 */
export type AddMediaValue = [string, ...string[]];
/**
 * Shorthand string or selector/options object.
 */
export type ElementCommandValue = string | SelectorObject;
/**
 * Element selector: shorthand string (text match) or selector object.
 * https://docs.maestro.dev/reference/selectors.md
 */
export type Selector = string | SelectorObject;
/**
 * Contains all listed descendants.
 * https://docs.maestro.dev/reference/selectors/relational-selectors.md
 */
export type ContainsDescendants = Selector | Selector[];
/**
 * Visual regression against a baseline screenshot.
 * https://docs.maestro.dev/reference/commands-available/assertscreenshot.md
 */
export type AssertScreenshotValue =
  | string
  | {
      path?: string;
      cropOn?: Selector;
      thresholdPercentage?: number;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Assert a JavaScript expression is truthy.
 * https://docs.maestro.dev/reference/commands-available/asserttrue.md
 */
export type AssertTrueValue =
  | string
  | {
      /**
       * Expression to evaluate
       */
      condition?: string;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Clear app data / cache.
 * https://docs.maestro.dev/reference/commands-available/clearstate.md
 */
export type ClearStateValue =
  | string
  | {
      appId?: string;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Erase characters from the focused field.
 * https://docs.maestro.dev/reference/commands-available/erasetext.md
 */
export type EraseTextValue =
  | number
  | {
      charactersToErase?: number;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Inline JavaScript expression.
 * https://docs.maestro.dev/reference/commands-available/evalscript.md
 */
export type EvalScriptValue = string;
/**
 * Extract text from the screen with AI.
 * https://docs.maestro.dev/reference/commands-available/extracttextwithai.md
 */
export type ExtractTextWithAIValue =
  | string
  | {
      query?: string;
      outputVariable?: string;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Text to type into the focused field.
 * https://docs.maestro.dev/reference/commands-available/inputtext.md
 */
export type InputTextValue =
  | string
  | {
      /**
       * Text to input
       */
      text?: string;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Force-stop an app.
 * https://docs.maestro.dev/reference/commands-available/killapp.md
 */
export type KillAppValue =
  | string
  | {
      appId?: string;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Launch app arguments or bare app id.
 * https://docs.maestro.dev/reference/commands-available/launchapp.md
 */
export type LaunchAppValue =
  | string
  | {
      /**
       * Package name / bundle ID
       */
      appId?: string;
      /**
       * Clear app data before launch
       */
      clearState?: boolean;
      /**
       * Clear entire iOS keychain
       */
      clearKeychain?: boolean;
      /**
       * Stop the app before launching (default true)
       */
      stopApp?: boolean;
      permissions?: PermissionsMap;
      /**
       * Launch arguments (string, boolean, number)
       */
      arguments?: {
        [k: string]: unknown | undefined;
      };
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Permission grant state.
 * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/permissions.md
 */
export type PermissionValue = string;
/**
 * Open a URL or deep link.
 * https://docs.maestro.dev/reference/commands-available/openlink.md
 */
export type OpenLinkValue =
  | string
  | {
      /**
       * URL or custom scheme
       */
      link?: string;
      /**
       * Android: auto-verify app link handling
       */
      autoVerify?: boolean;
      /**
       * Android: force open in Chrome
       */
      browser?: boolean;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Hardware / soft key name.
 * https://docs.maestro.dev/reference/commands-available/presskey.md
 */
export type PressKeyValue = string;
/**
 * Run a subflow file or inline commands.
 * https://docs.maestro.dev/reference/commands-available/runflow.md
 */
export type RunFlowValue =
  | string
  | {
      /**
       * Relative path to the flow file
       */
      file?: string;
      /**
       * Environment variables for the subflow
       */
      env?: {
        [k: string]: unknown | undefined;
      };
      /**
       * Inline commands
       */
      commands?: CommandList;
      when?: Condition;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Run a JavaScript file.
 * https://docs.maestro.dev/reference/commands-available/runscript.md
 */
export type RunScriptValue =
  | string
  | {
      file?: string;
      env?: {
        [k: string]: unknown | undefined;
      };
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Swipe/scroll direction.
 */
export type SwipeDirection = string;
/**
 * Enable or disable airplane mode (Android).
 * https://docs.maestro.dev/reference/commands-available/setairplanemode.md
 */
export type SetAirplaneModeValue = string;
/**
 * Set clipboard text.
 * https://docs.maestro.dev/reference/commands-available/setclipboard.md
 */
export type SetClipboardValue = string;
/**
 * Device orientation.
 * https://docs.maestro.dev/reference/commands-available/setorientation.md
 */
export type SetOrientationValue = string;
/**
 * Start screen recording.
 * https://docs.maestro.dev/reference/commands-available/startrecording.md
 */
export type StartRecordingValue =
  | string
  | {
      path?: string;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Stop an app without clearing data.
 * https://docs.maestro.dev/reference/commands-available/stopapp.md
 */
export type StopAppValue =
  | string
  | {
      appId?: string;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Capture a screenshot.
 * https://docs.maestro.dev/reference/commands-available/takescreenshot.md
 */
export type TakeScreenshotValue =
  | string
  | {
      path?: string;
      cropOn?: Selector;
      /**
       * Human-readable step label for reports.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      label?: string;
      /**
       * If true, failure does not fail the flow.
       * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
       */
      optional?: boolean;
      [k: string]: unknown | undefined;
    };
/**
 * Ordered list of Maestro commands.
 */
export type CommandList = CommandStep[];

/**
 * Flow header (YAML document above ---). Also accepts workspace config.yaml keys via additionalProperties.
 * https://docs.maestro.dev/maestro-flows/readme.md
 */
export interface FlowConfiguration {
  /**
   * Android package name or iOS bundle ID under test. Supports ${ENV} interpolation.
   * https://docs.maestro.dev/maestro-flows/readme.md
   */
  appId?: string;
  /**
   * Starting URL for web flows.
   * https://docs.maestro.dev/get-started/supported-platform/web-browser.md
   */
  url?: string;
  /**
   * Human-readable flow name for reports.
   */
  name?: string;
  /**
   * Tags for filtering which flows run.
   * https://docs.maestro.dev/maestro-flows/workspace-management/test-discovery-and-tags.md
   */
  tags?: string[];
  env?: Env;
  /**
   * JavaScript engine for scripts in this flow.
   */
  jsEngine?: string;
  /**
   * Commands run before the flow body.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/hooks.md
   */
  onFlowStart?: CommandList;
  /**
   * Commands run after the flow body (success or failure).
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/hooks.md
   */
  onFlowComplete?: CommandList;
  [k: string]: unknown | undefined;
}
/**
 * Default environment variables for this flow.
 * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/parameters-and-constants.md
 */
export interface Env {
  [k: string]: unknown | undefined;
}
/**
 * Single Maestro command as a one-key mapping (e.g. tapOn: Login, launchApp: { clearState: true }). Unknown future commands are allowed via additionalProperties.
 */
export interface CommandObject {
  /**
   * Add media to the gallery.
   * https://docs.maestro.dev/reference/commands-available/addmedia.md
   */
  addMedia?: AddMediaValue;
  /**
   * AI visual defect check.
   * https://docs.maestro.dev/reference/commands-available/assertnodefectswithai.md
   */
  assertNoDefectsWithAI?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Assert element is not visible.
   * https://docs.maestro.dev/reference/commands-available/assertnotvisible.md
   */
  assertNotVisible?: ElementCommandValue;
  /**
   * Visual regression assertion.
   * https://docs.maestro.dev/reference/commands-available/assertscreenshot.md
   */
  assertScreenshot?: AssertScreenshotValue;
  /**
   * Assert JS expression is true.
   * https://docs.maestro.dev/reference/commands-available/asserttrue.md
   */
  assertTrue?: AssertTrueValue;
  /**
   * Assert element is visible.
   * https://docs.maestro.dev/reference/commands-available/assertvisible.md
   */
  assertVisible?: ElementCommandValue;
  /**
   * Natural-language AI assertion.
   * https://docs.maestro.dev/reference/commands-available/assertwithai.md
   */
  assertWithAI?: AssertWithAIValue;
  /**
   * Press system back.
   * https://docs.maestro.dev/reference/commands-available/back.md
   */
  back?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Clear iOS keychain.
   * https://docs.maestro.dev/reference/commands-available/clearkeychain.md
   */
  clearKeychain?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Clear app state.
   * https://docs.maestro.dev/reference/commands-available/clearstate.md
   */
  clearState?: ClearStateValue;
  /**
   * Copy text from an element.
   * https://docs.maestro.dev/reference/commands-available/copytextfrom.md
   */
  copyTextFrom?: ElementCommandValue;
  /**
   * Double-tap an element.
   * https://docs.maestro.dev/reference/commands-available/doubletapon.md
   */
  doubleTapOn?: ElementCommandValue;
  /**
   * Erase focused text.
   * https://docs.maestro.dev/reference/commands-available/erasetext.md
   */
  eraseText?: EraseTextValue;
  /**
   * Evaluate inline JavaScript.
   * https://docs.maestro.dev/reference/commands-available/evalscript.md
   */
  evalScript?: EvalScriptValue;
  /**
   * Wait with custom timeout.
   * https://docs.maestro.dev/reference/commands-available/extendedwaituntil.md
   */
  extendedWaitUntil?: ExtendedWaitUntilValue;
  /**
   * Extract text with AI.
   * https://docs.maestro.dev/reference/commands-available/extracttextwithai.md
   */
  extractTextWithAI?: ExtractTextWithAIValue;
  /**
   * Dismiss the soft keyboard.
   * https://docs.maestro.dev/reference/commands-available/hidekeyboard.md
   */
  hideKeyboard?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Type text into the focused field.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputText?: InputTextValue;
  /**
   * Type random text.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputRandomText?: null | RandomInputValue;
  /**
   * Type a random number.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputRandomNumber?: null | RandomInputValue;
  /**
   * Type a random email.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputRandomEmail?: null | RandomInputValue;
  /**
   * Type a random person name.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputRandomPersonName?: null | RandomInputValue;
  /**
   * Type a random city name.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputRandomCityName?: null | RandomInputValue;
  /**
   * Type a random country name.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputRandomCountryName?: null | RandomInputValue;
  /**
   * Type a random color name.
   * https://docs.maestro.dev/reference/commands-available/inputtext.md
   */
  inputRandomColorName?: null | RandomInputValue;
  /**
   * Force-stop an app.
   * https://docs.maestro.dev/reference/commands-available/killapp.md
   */
  killApp?: KillAppValue;
  /**
   * Launch an app.
   * https://docs.maestro.dev/reference/commands-available/launchapp.md
   */
  launchApp?: LaunchAppValue;
  /**
   * Long-press an element.
   * https://docs.maestro.dev/reference/commands-available/longpresson.md
   */
  longPressOn?: ElementCommandValue;
  /**
   * Open a URL or deep link.
   * https://docs.maestro.dev/reference/commands-available/openlink.md
   */
  openLink?: OpenLinkValue;
  /**
   * Paste clipboard into the focused field.
   * https://docs.maestro.dev/reference/commands-available/pastetext.md
   */
  pasteText?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Press a hardware/soft key.
   * https://docs.maestro.dev/reference/commands-available/presskey.md
   */
  pressKey?: PressKeyValue;
  /**
   * Repeat commands.
   * https://docs.maestro.dev/reference/commands-available/repeat.md
   */
  repeat?: RepeatValue;
  /**
   * Retry commands on failure.
   * https://docs.maestro.dev/reference/commands-available/retry.md
   */
  retry?: RetryValue;
  /**
   * Run a nested flow.
   * https://docs.maestro.dev/reference/commands-available/runflow.md
   */
  runFlow?: RunFlowValue;
  /**
   * Run a JavaScript file.
   * https://docs.maestro.dev/reference/commands-available/runscript.md
   */
  runScript?: RunScriptValue;
  /**
   * Simple vertical scroll.
   * https://docs.maestro.dev/reference/commands-available/scroll.md
   */
  scroll?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Scroll until element is visible.
   * https://docs.maestro.dev/reference/commands-available/scrolluntilvisible.md
   */
  scrollUntilVisible?: ScrollUntilVisibleValue;
  /**
   * Set airplane mode.
   * https://docs.maestro.dev/reference/commands-available/setairplanemode.md
   */
  setAirplaneMode?: SetAirplaneModeValue;
  /**
   * Set clipboard contents.
   * https://docs.maestro.dev/reference/commands-available/setclipboard.md
   */
  setClipboard?: SetClipboardValue;
  /**
   * Set GPS location.
   * https://docs.maestro.dev/reference/commands-available/setlocation.md
   */
  setLocation?: SetLocationValue;
  /**
   * Set device orientation.
   * https://docs.maestro.dev/reference/commands-available/setorientation.md
   */
  setOrientation?: SetOrientationValue;
  /**
   * Set app permissions.
   * https://docs.maestro.dev/reference/commands-available/setpermissions.md
   */
  setPermissions?: SetPermissionsValue;
  /**
   * Start screen recording.
   * https://docs.maestro.dev/reference/commands-available/startrecording.md
   */
  startRecording?: StartRecordingValue;
  /**
   * Stop an app.
   * https://docs.maestro.dev/reference/commands-available/stopapp.md
   */
  stopApp?: StopAppValue;
  /**
   * Stop screen recording.
   * https://docs.maestro.dev/reference/commands-available/stoprecording.md
   */
  stopRecording?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Swipe gesture.
   * https://docs.maestro.dev/reference/commands-available/swipe.md
   */
  swipe?: SwipeValue;
  /**
   * Capture a screenshot.
   * https://docs.maestro.dev/reference/commands-available/takescreenshot.md
   */
  takeScreenshot?: TakeScreenshotValue;
  /**
   * Tap an element or coordinate.
   * https://docs.maestro.dev/reference/commands-available/tapon.md
   */
  tapOn?: ElementCommandValue;
  /**
   * Toggle airplane mode.
   * https://docs.maestro.dev/reference/commands-available/toggleairplanemode.md
   */
  toggleAirplaneMode?: null | {
    /**
     * Human-readable step label for reports.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    label?: string;
    /**
     * If true, failure does not fail the flow.
     * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
     */
    optional?: boolean;
    [k: string]: unknown | undefined;
  };
  /**
   * Travel along GPS points.
   * https://docs.maestro.dev/reference/commands-available/travel.md
   */
  travel?: TravelValue;
  /**
   * Wait for animations to end.
   * https://docs.maestro.dev/reference/commands-available/waitforanimationtoend.md
   */
  waitForAnimationToEnd?: null | WaitForAnimationToEndValue;
  [k: string]: unknown | undefined;
}
/**
 * Element selector map. Combine properties with AND semantics.
 * https://docs.maestro.dev/reference/selectors.md
 */
export interface SelectorObject {
  /**
   * Visible text or accessibility label (regex).
   * https://docs.maestro.dev/reference/selectors/core-selectors.md
   */
  text?: string;
  /**
   * Accessibility identifier / resource id (regex).
   * https://docs.maestro.dev/reference/selectors/core-selectors.md
   */
  id?: string;
  /**
   * 0-based index among matches. May be a number or a JavaScript expression string.
   * https://docs.maestro.dev/reference/selectors/core-selectors.md
   */
  index?: number | string;
  /**
   * Screen coordinate: relative ("50%,50%") or absolute ("100,200").
   * https://docs.maestro.dev/reference/selectors/core-selectors.md
   */
  point?: string;
  /**
   * Web-only CSS selector.
   * https://docs.maestro.dev/reference/selectors/core-selectors.md
   */
  css?: string;
  /**
   * Match enabled state.
   * https://docs.maestro.dev/reference/selectors/state-selectors.md
   */
  enabled?: boolean;
  /**
   * Match checked state.
   * https://docs.maestro.dev/reference/selectors/state-selectors.md
   */
  checked?: boolean;
  /**
   * Match focused state.
   * https://docs.maestro.dev/reference/selectors/state-selectors.md
   */
  focused?: boolean;
  /**
   * Match selected state.
   * https://docs.maestro.dev/reference/selectors/state-selectors.md
   */
  selected?: boolean;
  /**
   * Element is above this selector.
   * https://docs.maestro.dev/reference/selectors/relational-selectors.md
   */
  above?: Selector;
  /**
   * Element is below this selector.
   * https://docs.maestro.dev/reference/selectors/relational-selectors.md
   */
  below?: Selector;
  /**
   * Element is left of this selector.
   * https://docs.maestro.dev/reference/selectors/relational-selectors.md
   */
  leftOf?: Selector;
  /**
   * Element is right of this selector.
   * https://docs.maestro.dev/reference/selectors/relational-selectors.md
   */
  rightOf?: Selector;
  /**
   * Contains this direct child.
   * https://docs.maestro.dev/reference/selectors/relational-selectors.md
   */
  containsChild?: Selector;
  /**
   * Direct child of this parent.
   * https://docs.maestro.dev/reference/selectors/relational-selectors.md
   */
  childOf?: Selector;
  containsDescendants?: ContainsDescendants;
  /**
   * Element trait filter.
   * https://docs.maestro.dev/reference/selectors/element-traits.md
   */
  traits?: string;
  /**
   * Match element width.
   * https://docs.maestro.dev/reference/selectors/dimension-matchers.md
   */
  width?: number;
  /**
   * Match element height.
   * https://docs.maestro.dev/reference/selectors/dimension-matchers.md
   */
  height?: number;
  /**
   * Tolerance for width/height matching.
   * https://docs.maestro.dev/reference/selectors/dimension-matchers.md
   */
  tolerance?: number;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * Repeat the tap N times.
   * https://docs.maestro.dev/reference/commands-available/tapon.md
   */
  repeat?: number;
  /**
   * Delay in ms between repeated taps.
   * https://docs.maestro.dev/reference/commands-available/tapon.md
   */
  delay?: number;
  /**
   * Retry the tap if the UI does not change.
   * https://docs.maestro.dev/reference/commands-available/tapon.md
   */
  retryTapIfNoChange?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Natural-language UI assertion via AI.
 * https://docs.maestro.dev/reference/commands-available/assertwithai.md
 */
export interface AssertWithAIValue {
  assertion?: string;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Wait until visible/notVisible with custom timeout.
 * https://docs.maestro.dev/reference/commands-available/extendedwaituntil.md
 */
export interface ExtendedWaitUntilValue {
  visible?: Selector;
  notVisible?: Selector;
  /**
   * Timeout in milliseconds
   */
  timeout?: number | string;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Random input options (length for text/number).
 * https://docs.maestro.dev/reference/commands-available/inputtext.md
 */
export interface RandomInputValue {
  length?: number;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
export interface PermissionsMap {
  all?: PermissionValue;
  [k: string]: PermissionValue | undefined;
}
/**
 * Repeat commands times or while condition.
 * https://docs.maestro.dev/reference/commands-available/repeat.md
 */
export interface RepeatValue {
  times?: number;
  while?: Condition;
  commands?: CommandList;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * when condition for conditional commands (AND if multiple keys).
 * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/conditions.md
 */
export interface Condition {
  /**
   * Run when this element is visible
   */
  visible?: Selector;
  /**
   * Run when this element is not visible
   */
  notVisible?: Selector;
  /**
   * Run on a specific platform (Android, iOS, or Web).
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/conditions.md
   */
  platform?: string;
  /**
   * JavaScript expression that must evaluate to true
   */
  true?: string;
  [k: string]: unknown | undefined;
}
/**
 * Retry commands or a flow file on failure.
 * https://docs.maestro.dev/reference/commands-available/retry.md
 */
export interface RetryValue {
  maxRetries?: number;
  commands?: CommandList;
  file?: string;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Scroll until an element is visible.
 * https://docs.maestro.dev/reference/commands-available/scrolluntilvisible.md
 */
export interface ScrollUntilVisibleValue {
  element?: Selector;
  direction?: SwipeDirection;
  timeout?: number | string;
  speed?: number;
  visibilityPercentage?: number;
  centerElement?: boolean;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Mock device GPS coordinates.
 * https://docs.maestro.dev/reference/commands-available/setlocation.md
 */
export interface SetLocationValue {
  latitude?: number;
  longitude?: number;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Grant or deny permissions mid-flow.
 * https://docs.maestro.dev/reference/commands-available/setpermissions.md
 */
export interface SetPermissionsValue {
  permissions?: PermissionsMap;
  appId?: string;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Swipe by direction, coordinates, or from an element.
 * https://docs.maestro.dev/reference/commands-available/swipe.md
 */
export interface SwipeValue {
  direction?: SwipeDirection;
  /**
   * Start point "x, y" or "x%, y%"
   */
  start?: string;
  /**
   * End point "x, y" or "x%, y%"
   */
  end?: string;
  from?: Selector;
  /**
   * Duration in ms
   */
  duration?: number;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Simulate movement along GPS points.
 * https://docs.maestro.dev/reference/commands-available/travel.md
 */
export interface TravelValue {
  /**
   * Coordinate strings "lat, lon"
   */
  points?: string[];
  /**
   * Speed in km/h
   */
  speed?: number;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Wait for UI animations to finish.
 * https://docs.maestro.dev/reference/commands-available/waitforanimationtoend.md
 */
export interface WaitForAnimationToEndValue {
  timeout?: number | string;
  /**
   * Human-readable step label for reports.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  label?: string;
  /**
   * If true, failure does not fail the flow.
   * https://docs.maestro.dev/maestro-flows/flow-control-and-logic/labeling-and-error-handling.md
   */
  optional?: boolean;
  [k: string]: unknown | undefined;
}
