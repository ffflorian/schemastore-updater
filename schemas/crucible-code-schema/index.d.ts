/* eslint-disable */

/**
 * Settings for the crucible coding agent. Formats are unstable while the version is 0.x: any key here may be renamed or removed in any release, with no deprecation period.
 */
export interface CrucibleConfiguration {
  $schema?: string;
  $comment?: string;
  /**
   * What crucible does about the installed coding agents it can update
   */
  agents?: {
    $schema?: string;
    $comment?: string;
    /**
     * Whether an update of an installed coding agent to a version the reviewed catalog lists is put to you (ask) or taken without asking (reviewed). A first install, a rollback and a removal are always asked. Read only from the configuration file in your home directory
     *
     * @default "ask"
     */
    update?: 'ask' | 'reviewed';
  };
  /**
   * What happens when the model's window fills up
   */
  compaction?: {
    $schema?: string;
    $comment?: string;
    /**
     * How large a session has to be, in tokens, before picking it up asks whether to carry it whole. Zero never asks
     *
     * @default 60000
     */
    askOnResume?: number;
    /**
     * How many tokens of recent turns are kept word for word after the rest becomes a recap
     *
     * @default 20000
     */
    keep?: number;
    /**
     * Maximum tokens a structured compaction recap may produce; ordinary recaps stop earlier
     *
     * @default 10240
     */
    recap?: number;
    /**
     * Tokens to keep free for the next answer and the tools it calls, instead of the room crucible works out from the model
     */
    reserve?: number;
    /**
     * The most tokens one turn may produce before crucible stops it, where a runaway turn is worth bounding
     */
    spendCeiling?: number;
    /**
     * Whether a full window is answered by compacting the session, or by letting the turn fail
     *
     * @default "full"
     */
    when?: 'full' | 'never';
  };
  /**
   * What you have said about vendors that may use what is sent to them
   */
  contentUse?: {
    $schema?: string;
    $comment?: string;
    /**
     * Routes you have said yes to sending on, though their vendor says it may use what is sent to train or improve its models; crucible writes this when you choose Use it anyway. Read only from the configuration file in your home directory
     */
    accepted?: string[];
  };
  /**
   * Environment variables for the commands crucible runs, and crucible's own settings under CRUCIBLE_CODE_ names. A file under the working directory may set only those
   */
  env?: {
    $schema?: string;
    $comment?: string;
    /**
     * How many rows or list entries one notch of the wheel moves, wherever the wheel scrolls
     *
     * @default "6"
     */
    CRUCIBLE_CODE_MOUSE_SCROLL_SPEED?: number | string;
    [k: string]: string | number | undefined;
  };
  /**
   * Per-extension settings, keyed by the identifier the extension's manifest states
   */
  extensions?: {
    $schema?: string;
    $comment?: string;
    [k: string]:
      | {
          $schema?: string;
          $comment?: string;
          /**
           * Settings for the extension itself, in whatever names its own documentation gives. Read only from the configuration file in your home directory
           */
          config?: {
            [k: string]: unknown | undefined;
          };
          /**
           * The manifest digest this extension was agreed to at, as --extensions prints it. Read only from the configuration file in your home directory
           */
          digest?: string;
          /**
           * Whether crucible may run this extension. Not enough on its own: `digest` says which program was agreed to. Read only from the configuration file in your home directory
           *
           * @default false
           */
          enabled?: boolean;
        }
      | string
      | undefined;
  };
  /**
   * Installed coding agents a provider's access may name, keyed by the name access.instance uses. Nothing is started by being written here. Read only from the configuration file in your home directory
   */
  externalAgents?: {
    $schema?: string;
    $comment?: string;
    [k: string]:
      | {
          $schema?: string;
          $comment?: string;
          /**
           * For a catalog agent, and required for one: the key the catalog reviewed it under, 1 to 32 lowercase letters, digits and hyphens, never a driver's word. Read only from the configuration file in your home directory
           */
          agent?: string;
          /**
           * How the agent signs in: account, its own account login, with no API key from crucible's environment. Read only from the configuration file in your home directory
           *
           * @default "account"
           */
          authentication?: 'account';
          /**
           * For an antigravity agent: the Google Cloud location its business sign-in is billed in, such as us-central1, written with cloudProject and only with it. One host name label of 1 to 63 lowercase letters, digits and hyphens, neither starting nor ending with a hyphen. Takes effect at the next business sign-in. Read only from the configuration file in your home directory
           */
          cloudLocation?: string;
          /**
           * For an antigravity agent: the ID of the Google Cloud project its business sign-in is billed to, written with cloudLocation and only with it. 6 to 30 lowercase letters, digits and hyphens, starting with a letter and not ending with a hyphen. Takes effect at the next business sign-in. Read only from the configuration file in your home directory
           */
          cloudProject?: string;
          /**
           * For a claude agent: an absolute path to the configuration directory it signs in and keeps its state under. Left off, its usual one. Read only from the configuration file in your home directory
           */
          configDir?: string;
          /**
           * Which agent this is, and so how crucible speaks to it. Read only from the configuration file in your home directory
           */
          driver: 'claude' | 'antigravity' | 'catalog';
          /**
           * For a claude agent: how hard it thinks before answering, chosen with /effort. Left off, the default rung of the model it is started with. Read only from the configuration file in your home directory
           */
          effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
          /**
           * Whether new work may be sent through this agent. false keeps the entry and the providers that name it, and sends them nothing. Read only from the configuration file in your home directory
           *
           * @default true
           */
          enabled?: boolean;
          /**
           * The agent's program. An absolute path, or a bare program name for PATH to answer. Read only from the configuration file in your home directory
           */
          executable: string;
          /**
           * For a claude agent: the model it is started with, as its provider names it, chosen with /model from that provider's list. Left off, the provider's default model. Letters, digits and . _ - : @ / [ ] only, not starting with -. Read only from the configuration file in your home directory
           */
          model?: string;
          /**
           * For an antigravity agent, and required for one, or a catalog agent: an absolute path to the profile directory it signs in and keeps its state under. Read only from the configuration file in your home directory
           */
          profileDir?: string;
        }
      | string
      | undefined;
  };
  /**
   * What the keyboard does
   */
  input?: {
    $schema?: string;
    $comment?: string;
    /**
     * Which press sends a prompt: enter sends and Shift+Enter, Alt+Enter or Ctrl+J opens a line; altEnter swaps the two, for a terminal that keeps Shift+Enter for itself
     *
     * @default "enter"
     */
    send?: 'enter' | 'altEnter';
  };
  /**
   * MCP servers crucible may be asked to start
   */
  mcp?: {
    $schema?: string;
    $comment?: string;
    /**
     * MCP servers that may be selected, keyed by the identifier their tools are qualified by. Nothing is started by being written here
     */
    servers?: {
      $schema?: string;
      $comment?: string;
      [k: string]:
        | {
            $schema?: string;
            $comment?: string;
            /**
             * What to pass the program, one argument per element, applied verbatim. Read only from the configuration file in your home directory
             *
             * @maxItems 256
             */
            args?: string[];
            /**
             * The program to run for this server. An absolute path, or a bare program name for PATH to answer. Read only from the configuration file in your home directory
             */
            command: string;
            /**
             * An absolute path to start the program in. Left off, the directory crucible was started in. Read only from the configuration file in your home directory
             */
            directory?: string;
            /**
             * Environment variables for this server, applied verbatim — values, so nothing secret belongs here. Read only from the configuration file in your home directory
             */
            env?: {
              $schema?: string;
              $comment?: string;
              [k: string]: string | undefined;
            };
            /**
             * Environment variables for this server taken from crucible's own, keyed by the name the server reads and holding the name crucible reads — names, never secrets. Read only from the configuration file in your home directory
             */
            envFrom?: {
              $schema?: string;
              $comment?: string;
              [k: string]: string | undefined;
            };
            /**
             * How long to wait for the server to agree a protocol version, and for each step of starting its sandbox, before giving up on it. Read only from the configuration file in your home directory
             *
             * @default 10
             */
            handshakeSeconds?: number;
            /**
             * How long to wait for one request to this server before giving up on it. Read only from the configuration file in your home directory
             *
             * @default 60
             */
            requestSeconds?: number;
            /**
             * Whether a run that selected this server fails when it cannot be prepared, rather than carrying on without its tools. Read only from the configuration file in your home directory
             *
             * @default false
             */
            required?: boolean;
            /**
             * How many times this server may be started again after it ends. Read only from the configuration file in your home directory
             *
             * @default 0
             */
            restarts?: number;
            /**
             * How long the server is given to stop on its own before it is killed. Read only from the configuration file in your home directory
             *
             * @default 5
             */
            shutdownSeconds?: number;
          }
        | string
        | undefined;
    };
  };
  /**
   * What the terminal shows
   */
  output?: {
    $schema?: string;
    $comment?: string;
    /**
     * Whether a terminal is written in colour: auto follows NO_COLOR, always and never override it; a file or pipe gets none
     *
     * @default "auto"
     */
    color?: 'auto' | 'always' | 'never';
    /**
     * How a diagram in an answer is drawn: written shows each diagram exactly as the model wrote it; text draws it as characters; image draws it as a picture where one can be shown and as text everywhere else
     *
     * @default "image"
     */
    diagrams?: 'written' | 'text' | 'image';
    /**
     * Which characters crucible draws with: unicode for box drawing, ascii for a font that lacks it
     *
     * @default "unicode"
     */
    glyphs?: 'unicode' | 'ascii';
    /**
     * How pictures are drawn: auto asks the terminal at start, only where its environment names a terminal pictures were seen to draw right on and no multiplexer is in between; kitty, iterm2 or sixel uses that protocol without asking where it was seen to draw right, and text elsewhere; off draws text
     *
     * @default "auto"
     */
    images?: 'auto' | 'kitty' | 'iterm2' | 'sixel' | 'off';
    /**
     * How math in an answer is drawn: written shows each formula exactly as the model wrote it; text draws it as characters; image draws it as a picture where one can be shown and as text everywhere else
     *
     * @default "image"
     */
    math?: 'written' | 'text' | 'image';
    /**
     * How many seconds a running tool call waits before it is drawn above the working row with its output and ctrl+b; one that finishes sooner is only written to the transcript, and 0 draws every call at once
     *
     * @default 3
     */
    pinAfterSeconds?: number;
    /**
     * Where crucible draws, read at start: fullscreen takes a screen of its own with its own scrollback, rail and selection; native draws in the terminal's own buffer and leaves scrolling, selection and copy to the terminal
     *
     * @default "fullscreen"
     */
    screen?: 'fullscreen' | 'native';
    /**
     * Whether the transcript has a one-column rail on its right edge showing where the screen is and where each prompt was; a click or a drag on it scrolls there
     *
     * @default true
     */
    scrollRail?: boolean;
    /**
     * Which theme fenced code is drawn in — a name from /theme, such as Monokai Extended, GitHub, Dracula or Nord
     *
     * @default "Monokai Extended"
     */
    syntaxTheme?: string;
    /**
     * Which colours crucible draws with: auto follows the terminal's own background, ansi spends only the sixteen it already has
     *
     * @default "auto"
     */
    theme?: 'auto' | 'dark' | 'light' | 'colourblind-dark' | 'colourblind-light' | 'ansi';
    /**
     * How much of a tool call and its result one line shows
     *
     * @default "compact"
     */
    toolDetail?: 'compact' | 'full';
    /**
     * How many of the theme's colours the transcript spends: calm on code, paths and links, balanced on versions and a call's path or address too, rich on headings, lists, quotes and figures as well
     *
     * @default "calm"
     */
    transcriptColours?: 'calm' | 'balanced' | 'rich';
  };
  /**
   * What runs without being put to you, what is refused outright, and where tools may reach
   */
  permissions?: {
    $schema?: string;
    $comment?: string;
    /**
     * Rules for calls that run without being put to you. Read only from the configuration file in your home directory
     */
    allow?: string[];
    /**
     * Rules for calls that are always put to you, whatever the mode says
     */
    ask?: string[];
    /**
     * Rules for calls that are refused in every mode, beating any allow written beside them
     */
    deny?: string[];
    /**
     * Absolute paths to directories outside the working directory that tools may reach. Read only from the configuration file in your home directory
     */
    extraDirectories?: string[];
    /**
     * What happens to a call no rule mentions: ask about every change and command, allow changes to files, or allow everything. Read only from the configuration file in your home directory
     *
     * @default "ask"
     */
    mode?: 'ask' | 'allowEdits' | 'fullAccess';
  };
  /**
   * Provider-side reuse of an identical prompt prefix, enabled through each provider's verified native mechanism by default
   */
  promptCaching?: {
    $schema?: string;
    $comment?: string;
    /**
     * Provider-neutral cache mechanisms still permitted after capability resolution; layers intersect this list
     */
    allowedMechanisms?: (
      'providerManagedUsageOnly' | 'automaticPrefix' | 'explicitBreakpoints' | 'persistentContent'
    )[];
    /**
     * Broadest identity scope allowed to share a cache prefix
     *
     * @default "session"
     */
    isolationScope?: 'run' | 'session' | 'workspace' | 'user';
    /**
     * Whether Crucible observes provider caching, prefers the verified native mechanism, requires it, or requires a documented opt-out
     *
     * @default "prefer"
     */
    mode?: 'observeOnly' | 'prefer' | 'require' | 'prohibit';
    /**
     * Opaque user-owned label of 1 to 64 ASCII letters, digits, '.', '-' or '_', included in cache scope identity; never a provider cache key. Read only from the configuration file in your home directory
     */
    namespace?: string;
    /**
     * Separate authority for remotely persisted cached-content resources
     */
    persistentResources?: {
      $schema?: string;
      $comment?: string;
      /**
       * Whether remote persistent cache resources are forbidden, reusable, creatable, or required; creation authority must come from user configuration
       *
       * @default "forbid"
       */
      mode?: 'forbid' | 'reuse' | 'create' | 'require';
    };
    /**
     * Optional provider-neutral retention request under a hard duration ceiling
     */
    requestedRetention?: {
      $schema?: string;
      $comment?: string;
      /**
       * Provider-neutral retention class; extended retention must be chosen in the user configuration
       *
       * @default "providerDefault"
       */
      class?: 'providerDefault' | 'ephemeral' | 'extended';
      /**
       * Hard maximum provider retention in seconds, at most a year; required for ephemeral and extended retention, and refused with providerDefault
       */
      maxSeconds?: number;
    };
  };
  /**
   * Which provider to ask, by the name --model qualifies a model with. Read only from the configuration file in your home directory
   */
  provider?: string;
  /**
   * Per-provider defaults, keyed by provider name
   */
  providers?: {
    $schema?: string;
    $comment?: string;
    [k: string]:
      | {
          $schema?: string;
          $comment?: string;
          /**
           * How this provider is reached: a subscription signed in with /login, an API key, or an installed coding agent named under externalAgents. Left off, a subscription where one is signed in and no baseUrl is set, then the API key. Read only from the configuration file in your home directory
           */
          access?: {
            $schema?: string;
            $comment?: string;
            /**
             * The externalAgents entry this provider is reached through; written with externalAgent and only with it
             */
            instance?: string;
            /**
             * subscription for the account /login signed in, apiKey for the API key, externalAgent for the installed agent named by instance. Nothing falls back from one to another
             */
            type: 'subscription' | 'apiKey' | 'externalAgent';
          };
          /**
           * Name of the environment variable holding this provider's API key — the name, never the key. Read only from the configuration file in your home directory
           */
          apiKeyEnv?: string;
          /**
           * Address to send this provider's requests to instead of the vendor's, for a gateway or a proxy. Read only from the configuration file in your home directory
           */
          baseUrl?: string;
          /**
           * The context-window size in tokens, keyed by model name; an explicit value replaces the model's native window, lower or higher
           */
          contextWindow?: {
            $schema?: string;
            $comment?: string;
            [k: string]: number | string | undefined;
          };
          /**
           * The context-window size in tokens for any model of this provider not named above
           */
          defaultContextWindow?: number;
          /**
           * How hard to think before answering, when --effort does not say. Left off, the vendor's own default for whichever model is being asked
           */
          effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
          /**
           * Whether to ask the model named beside it to answer fast, where its vendor serves a fast form at a higher price. Read only with that model in force; left off, standard speed. Read only from the configuration file in your home directory
           */
          fast?: boolean;
          /**
           * The model to ask when --model does not name one
           */
          model?: string;
        }
      | string
      | undefined;
  };
  /**
   * Operating-system confinement for commands and descendant processes
   */
  sandbox?: {
    $schema?: string;
    $comment?: string;
    /**
     * Require verified operating-system confinement for commands; off by default, and only user configuration may disable it
     *
     * @default false
     */
    enabled?: boolean;
    /**
     * Filesystem access relative to the workspace root or at an absolute path
     */
    filesystem?: {
      $schema?: string;
      $comment?: string;
      /**
       * Readable paths that no nested writable grant may reopen
       *
       * @maxItems 128
       * @default []
       */
      protected?: string[];
      /**
       * Readable paths without write access; projects may only narrow existing access
       *
       * @maxItems 128
       * @default []
       */
      readOnly?: string[];
      /**
       * Paths hidden from sandboxed commands on Linux/WSL2 and macOS; nonempty lists are unsupported on native Windows
       *
       * @maxItems 128
       * @default []
       */
      unreadable?: string[];
      /**
       * Additional writable paths; only user configuration may grant access
       *
       * @maxItems 128
       * @default []
       */
      writable?: string[];
    };
    /**
     * Command resource ceilings; project configuration may only lower them
     */
    limits?: {
      $schema?: string;
      $comment?: string;
      /**
       * Maximum wall time for each command, including background commands
       *
       * @default 1200
       */
      commandSeconds?: number;
      /**
       * Maximum simultaneously running commands
       *
       * @default 4
       */
      concurrentCommands?: number;
      /**
       * Maximum combined command output before its process scope is stopped
       *
       * @default 10485760
       */
      outputBytes?: number;
    };
    /**
     * Domain mediation and explicit local connections
     */
    network?: {
      $schema?: string;
      $comment?: string;
      /**
       * Allow sandboxed processes to create local listeners on Linux/WSL2 and macOS; true is unsupported on native Windows
       *
       * @default false
       */
      allowLocalBinding?: boolean;
      /**
       * Exact host Unix socket paths on Linux/WSL2 and macOS; projects may only narrow user grants; nonempty lists are unsupported on native Windows
       *
       * @maxItems 64
       * @default []
       */
      allowUnixSockets?: string[];
      /**
       * Allowed hostnames, IP literals, *.domain patterns or * on Linux/WSL2 and macOS; projects may only narrow user grants; unsupported on native Windows
       *
       * @maxItems 64
       * @default []
       */
      allowedDomains?: string[];
      /**
       * Overriding denied hostnames, IP literals or domain patterns on Linux/WSL2 and macOS; nonempty lists are unsupported on native Windows
       *
       * @maxItems 64
       * @default []
       */
      deniedDomains?: string[];
    };
  };
  /**
   * What the model is asked under: how much it explains, and anything you would rather it were told instead
   */
  systemPrompt?: {
    $schema?: string;
    $comment?: string;
    /**
     * Instructions to add to crucible's own, said after them and every turn
     */
    append?: string;
    /**
     * Instructions to ask every turn under in place of crucible's own, replacing them entirely. Read only from the configuration file in your home directory
     */
    custom?: string;
    /**
     * How much of the reasoning comes back with the answer: concise for the conclusion, explanatory for why it is that one, learning for what to know before touching the code again
     *
     * @default "concise"
     */
    tone?: 'concise' | 'explanatory' | 'learning';
  };
  /**
   * Whether crucible finds out that a newer release exists
   */
  updates?: {
    $schema?: string;
    $comment?: string;
    /**
     * Whether crucible asks GitHub which release is newest, and says so when this one is behind
     *
     * @default "auto"
     */
    check?: 'auto' | 'never';
  };
}
