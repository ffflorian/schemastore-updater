/* eslint-disable */

/**
 * A step of a command, implemented by a module.
 */
export type Module = {
  /**
   * Name of the module. The agent rejects unknown module names.
   */
  module:
    | 'agent-status'
    | 'demo-console'
    | 'demo-flash'
    | 'demo-switch'
    | 'file'
    | 'flash'
    | 'flash-emulate'
    | 'gpio-button'
    | 'gpio-sensor'
    | 'gpio-switch'
    | 'ipmi'
    | 'pdu'
    | 'serial'
    | 'shell'
    | 'ssh'
    | 'time-wait'
    | 'wifisocket'
    | 'wrap-download'
    | 'wrap-fault'
    | 'wrap-print'
    | 'wrap-prompt'
    | 'wrap-raw'
    | 'wrap-upload';
  /**
   * If true, this module is the passthrough module of the command: it receives the arguments given at runtime. A passthrough module must not have `args`.
   */
  passthrough?: boolean;
  /**
   * Static arguments given to the module. They can refer to command arguments as `${name}`.
   */
  args?: string[];
  /**
   * Module-specific options.
   */
  with?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
} & {
  /**
   * Name of the module. The agent rejects unknown module names.
   */
  module:
    | 'agent-status'
    | 'demo-console'
    | 'demo-flash'
    | 'demo-switch'
    | 'file'
    | 'flash'
    | 'flash-emulate'
    | 'gpio-button'
    | 'gpio-sensor'
    | 'gpio-switch'
    | 'ipmi'
    | 'pdu'
    | 'serial'
    | 'shell'
    | 'ssh'
    | 'time-wait'
    | 'wifisocket'
    | 'wrap-download'
    | 'wrap-fault'
    | 'wrap-print'
    | 'wrap-prompt'
    | 'wrap-raw'
    | 'wrap-upload';
  /**
   * If true, this module is the passthrough module of the command: it receives the arguments given at runtime. A passthrough module must not have `args`.
   */
  passthrough?: boolean;
  /**
   * Static arguments given to the module. They can refer to command arguments as `${name}`.
   */
  args?: string[];
  /**
   * Module-specific options.
   */
  with?: {
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
};

/**
 * Configuration file of the dutctl device-under-test agent (dutagent). It lists the devices under test, the commands available for each device and the modules that implement each command.
 * https://github.com/BlindspotSoftware/dutctl
 */
export interface DutctlAgentConfiguration {
  /**
   * Version of the configuration format.
   */
  version?: string | number;
  /**
   * Devices under test (DUTs) served by this agent, keyed by device name. Must not be empty. The names `list` and `version` are reserved.
   */
  devices?: {
    [k: string]: Device | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * A device under test (DUT).
 */
export interface Device {
  /**
   * Description of the device.
   */
  desc?: string;
  /**
   * Commands available for the device, keyed by command name. A device must have at least one command. The names `lock`, `unlock` and `help` are reserved.
   */
  cmds: {
    [k: string]: Command | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * A task that can be executed on a device under test. It is composed of one or more steps. Modules implement the steps and execute in the order they are defined.
 */
export interface Command {
  /**
   * Description of the command.
   */
  desc?: string;
  /**
   * Named arguments of the command. Module `args` can refer to them as `${name}`. A command cannot have both a passthrough module and declared arguments.
   */
  args?: ArgDecl[];
  /**
   * Modules that implement the command, in order of execution. A command must have at least one module, and at most one module can be the passthrough module.
   *
   * @minItems 1
   */
  uses: [Module, ...Module[]];
  [k: string]: unknown | undefined;
}
/**
 * Declaration of a command argument.
 */
export interface ArgDecl {
  /**
   * Name of the argument. Module `args` refer to it as `${name}`.
   */
  name?: string;
  /**
   * Description of the argument.
   */
  desc?: string;
  [k: string]: unknown | undefined;
}
