/* eslint-disable */

/**
 * Schema for the debugger configuration of the Vector CANoe hardware debugger binding
 */
export type VectorCANoeHardwareDebuggerBindingConfigurationSchema =
  DebuggerConfigurationVersion12 | DebuggerConfigurationVersion11 | DebuggerConfigurationVersion10;
/**
 * The target interface the SEGGER J-Link will use to connect to the device.
 */
export type TargetInterface = (SWDTargetInterface | JTAGTargetInterface) & string;
/**
 * Instructs the debugger to use the Serial Wire Debug (SWD) interface to connect to the device.
 */
export type SWDTargetInterface = 'SWD';
/**
 * Instructs the debugger to use the Joint Test Action Group (JTAG) interface to connect to the device.
 */
export type JTAGTargetInterface = 'JTAG';
/**
 * The serial number of the SEGGER J-Link debugger.
 */
export type SerialNumberOfTheDebugger = number;
/**
 * The serial number of the SEGGER J-Link debugger.
 */
export type SerialNumberOfTheDebugger2 = string;
/**
 * Using the value 'auto' will automatically select a debugger connected via USB. Automatic selection will fail if more than one debugger is connected.
 */
export type SerialNumberOfTheDebugger1 = 'auto';

/**
 * Debugger configuration for the Vector CANoe hardware debugger binding (version 1.2)
 */
export interface DebuggerConfigurationVersion12 {
  /**
   * The version of the configuration. Controls what features are available
   */
  version: '1.2';
  /**
   * The default debugger if a distributed object is not assigned explicitly. Must reference an element from the `debuggers` list
   */
  'default-debugger'?: string;
  debuggers: DebuggerConfigurationVersion12DebuggersDebuggerConfigurations;
}
/**
 * List of all configured debuggers. The elements' key determines the name of the debugger
 */
export interface DebuggerConfigurationVersion12DebuggersDebuggerConfigurations {
  /**
   * This interface was referenced by `DebuggerConfigurationVersion12DebuggersDebuggerConfigurations`'s JSON-Schema definition
   * via the `patternProperty` "^[-_a-zA-Z0-9]+$".
   */
  [k: string]:
    | DebuggerConfigurationVersion12DebuggersDebuggerConfigurationsDebuggerConfigurationLauterbach
    | DEPRECATEDDebuggerConfigurationISYSTEM
    | DebuggerConfigurationTASKINGWinIDEA
    | DebuggerConfigurationGDB
    | DebuggerConfigurationSEGGERJLinkOverTCPIP
    | (DebuggerConfigurationSEGGERJLinkOverUSB & {
        node?: never;
        port?: never;
      })
    | undefined;
}
/**
 * Debugger Configuration for TRACE32 (Lauterbach)
 */
export interface DebuggerConfigurationVersion12DebuggersDebuggerConfigurationsDebuggerConfigurationLauterbach {
  /**
   * Debugger Connection Type
   */
  type: 'lauterbach';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Automatically connects to the TRACE32 instance on measurement start.
   *
   * @default true
   */
  'auto-connect'?: boolean;
  /**
   * Node Address
   *
   * The IP address of the node where the TRACE32 instance is running
   */
  node: string;
  /**
   * Node Port
   *
   * The port on which the TRACE32 instance is listening.
   */
  port: number;
  lauterbach?: LauterbachTRACE32Settings;
}
/**
 * Debugger specific settings for TRACE32 (Lauterbach)
 */
export interface LauterbachTRACE32Settings {
  /**
   * TRACE32 Package Length
   *
   * The UDP package length. Must match the package length configured for the TRACE32 instance
   *
   * @default 1024
   */
  'pack-len'?: number;
}
/**
 * DEPRECATED Debugger Configuration for winIDEA (iSYSTEM). Replaced by the 'Debugger Configuration (TASKING winIDEA)''.
 */
export interface DEPRECATEDDebuggerConfigurationISYSTEM {
  /**
   * Debugger Connection Type
   */
  type: 'isystem';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Automatically connects to the winIDEA instance on measurement start.
   *
   * @default true
   */
  'auto-connect'?: boolean;
  /**
   * Node Address
   *
   * The IP address of the node where the winIDEA instance is running
   */
  node: string;
  /**
   * Node Port
   *
   * The port on which the winIDEA instance is listening.
   */
  port: number;
  isystem?: ISYSTEMWinIDEASettings;
}
/**
 * Debugger specific settings for winIDEA (iSYSTEM)
 */
export interface ISYSTEMWinIDEASettings {
  /**
   * Disable winIDEA GUI Polling
   *
   * Disables the polling of the winIDEA GUI. When set to `true`, it can reduce jitter when communicating with the SIL Adapter on the target. Makes interactive work with the GUI not possible
   *
   * @default false
   */
  'disable-winidea-polling'?: boolean;
}
/**
 * Debugger Configuration for TASKING winIDEA
 */
export interface DebuggerConfigurationTASKINGWinIDEA {
  /**
   * Debugger Connection Type
   */
  type: 'tasking';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Automatically connects to the winIDEA instance on measurement start.
   *
   * @default true
   */
  'auto-connect'?: boolean;
  /**
   * Node Address
   *
   * The IP address of the node where the winIDEA instance is running
   */
  node: string;
  /**
   * Node Port
   *
   * The port on which the winIDEA instance is listening.
   */
  port: number;
  tasking?: TASKINGWinIDEASettings;
}
/**
 * Debugger specific settings for TASKING winIDEA
 */
export interface TASKINGWinIDEASettings {
  /**
   * Disable winIDEA GUI Polling
   *
   * Disables the polling of the winIDEA GUI. When set to `true`, it can reduce jitter when communicating with the SIL Adapter on the target. Makes interactive work with the GUI not possible
   *
   * @default false
   */
  'disable-winidea-polling'?: boolean;
}
/**
 * Debugger Configuration for GDB
 */
export interface DebuggerConfigurationGDB {
  /**
   * Debugger Connection Type
   */
  type: 'gdb';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must always be true for GDB
   */
  run: true;
  /**
   * Automatically connects to the GDB server on measurement start.
   *
   * @default true
   */
  'auto-connect'?: boolean;
  /**
   * Node Address
   *
   * The IP address of the node where the GDB server is running
   */
  node: string;
  /**
   * Node Port
   *
   * The port on which the GDB server is listening.
   */
  port: number;
  gdb: GDBSettings;
}
/**
 * Debugger specific settings for GDB
 */
export interface GDBSettings {
  /**
   * GDB Client
   *
   * Absolute or relative path to the GDB client, which shall be used by CANoe. Path is relative to this configuration file. This is usually supplied with the compiler toolset
   */
  'path-to-gdb-client': string;
  /**
   * GDB Symbol File
   *
   * Absolute or relative path to the symbol file, which shall be used by GDB. Path is relative to this configuration file. Symbol file must match to the binary running on the target
   */
  'path-to-symbol-file': string;
}
/**
 * Debugger Configuration for SEGGER J-Link over TCP/IP
 */
export interface DebuggerConfigurationSEGGERJLinkOverTCPIP {
  /**
   * Debugger Connection Type
   */
  type: 'segger-jlink';
  /**
   * Debugger Address
   *
   * The hostname or IP address of the SEGGER J-Link debugger.
   */
  node: string;
  /**
   * Debugger Port
   *
   * The port on which the SEGGER J-Link is listening. Using value 0 will use the default port.
   *
   * @default 0
   */
  port?: number;
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Automatically connects to the SEGGER J-Link instance on measurement start.
   *
   * @default true
   */
  'auto-connect'?: boolean;
  'segger-jlink': DebuggerConfigurationSEGGERJLinkOverTCPIPSeggerJlinkSEGGERJLinkSettings;
}
/**
 * Debugger specific settings for SEGGER J-Link
 */
export interface DebuggerConfigurationSEGGERJLinkOverTCPIPSeggerJlinkSEGGERJLinkSettings {
  /**
   * Symbol File
   *
   * Absolute or relative path to the symbol file. Path is relative to this configuration file. Symbol file must match to the binary running on the target.
   */
  'path-to-symbol-file': string;
  /**
   * The device name of the target as specified by the list of supported devices on the SEGGER website. The device will be selected by executing the `device = ...` Command String. See [Supported Devices](https://www.segger.com/supported-devices) for more.
   */
  device: string;
  'target-interface': TargetInterface;
  /**
   * Target Interface Speed
   *
   * The speed at which the SEGGER J-Link will connect to the device over the target interface in kHz. The value 0 will instruct the SEGGER J-Link to autodetect the speed. The value 65535 will instruct the SEGGER J-Link to use adaptive clocking.
   *
   * @default 0
   */
  speed?: number;
  /**
   * Path to the JLinkARM.dll or JLink_x64.dll
   *
   * Absolute or relative path to the DLL file. Path is relative to this configuration file. If not present, an attempt to automatically find an installed JLink DLL is made. The bitness (32 / 64) of the selected DLL must match the runtime kernel bitness, otherwise loading the DLL will fail.
   */
  'jlink-dll-path'?: string;
  /**
   * Additional SEGGER J-Link Command Strings
   *
   * List of additional SEGGER J-Link command strings that are executed directly after the device is selected, but before the target interface and speed are selected. See [J-Link Command Strings](https://kb.segger.com/J-Link_Command_Strings) for the full list of supported command strings.
   */
  'jlink-commands'?: string[];
}
/**
 * Debugger Configuration for SEGGER J-Link over USB
 */
export interface DebuggerConfigurationSEGGERJLinkOverUSB {
  /**
   * Debugger Connection Type
   */
  type: 'segger-jlink';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Automatically connects to the SEGGER J-Link instance on measurement start.
   *
   * @default true
   */
  'auto-connect'?: boolean;
  'segger-jlink': DebuggerConfigurationSEGGERJLinkOverUSBSeggerJlinkSEGGERJLinkSettings;
}
/**
 * Debugger specific settings for SEGGER J-Link
 */
export interface DebuggerConfigurationSEGGERJLinkOverUSBSeggerJlinkSEGGERJLinkSettings {
  'serial-number': SerialNumberOfTheDebugger | (SerialNumberOfTheDebugger2 & {}) | SerialNumberOfTheDebugger1;
  /**
   * Symbol File
   *
   * Absolute or relative path to the symbol file. Path is relative to this configuration file. Symbol file must match to the binary running on the target.
   */
  'path-to-symbol-file': string;
  /**
   * The device name of the target as specified by the list of supported devices on the SEGGER website. The device will be selected by executing the `device = ...` Command String. See [Supported Devices](https://www.segger.com/supported-devices) for more.
   */
  device: string;
  'target-interface': TargetInterface;
  /**
   * Target Interface Speed
   *
   * The speed at which the SEGGER J-Link will connect to the device over the target interface in kHz. The value 0 will instruct the SEGGER J-Link to autodetect the speed. The value 65535 will instruct the SEGGER J-Link to use adaptive clocking.
   */
  speed?: number;
  /**
   * Path to the JLinkARM.dll or JLink_x64.dll
   *
   * Absolute or relative path to the DLL file. Path is relative to this configuration file. If not present, an attempt to automatically find an installed JLink DLL is made. The bitness (32 / 64) of the selected DLL must match the runtime kernel bitness, otherwise loading the DLL will fail.
   */
  'jlink-dll-path'?: string;
  /**
   * Additional SEGGER J-Link Command Strings
   *
   * List of additional SEGGER J-Link command strings that are executed directly after the device is selected, but before the target interface and speed are selected. See [J-Link Command Strings](https://kb.segger.com/J-Link_Command_Strings) for the full list of supported command strings.
   */
  'jlink-commands'?: string[];
}
/**
 * Debugger configuration for the Vector CANoe hardware debugger binding (version 1.1)
 */
export interface DebuggerConfigurationVersion11 {
  /**
   * The version of the configuration. Controls what features are available
   */
  version: '1.1';
  /**
   * The default debugger if a distributed object is not assigned explicitly. Must reference an element from the `debuggers` list
   */
  'default-debugger'?: string;
  debuggers: DebuggerConfigurationVersion11DebuggersDebuggerConfigurations;
}
/**
 * List of all configured debuggers. The elements' key determines the name of the debugger
 */
export interface DebuggerConfigurationVersion11DebuggersDebuggerConfigurations {
  /**
   * This interface was referenced by `DebuggerConfigurationVersion11DebuggersDebuggerConfigurations`'s JSON-Schema definition
   * via the `patternProperty` "^[-_a-zA-Z0-9]+$".
   */
  [k: string]:
    | DebuggerConfigurationVersion12DebuggersDebuggerConfigurationsDebuggerConfigurationLauterbach
    | DebuggerConfigurationISYSTEMTASKING
    | DebuggerConfigurationGDB
    | undefined;
}
/**
 * Debugger Configuration for WinIDEA (iSYSTEM / TASKING)
 */
export interface DebuggerConfigurationISYSTEMTASKING {
  /**
   * Debugger Connection Type
   */
  type: 'isystem';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Automatically connects to the winIDEA instance on measurement start.
   *
   * @default true
   */
  'auto-connect'?: boolean;
  /**
   * Node Address
   *
   * The IP address of the node where the winIDEA instance is running
   */
  node: string;
  /**
   * Node Port
   *
   * The port on which the winIDEA instance is listening.
   */
  port: number;
  isystem?: ISYSTEMTASKINGWinIDEASettings;
}
/**
 * Debugger specific settings for winIDEA (iSYSTEM / TASKING)
 */
export interface ISYSTEMTASKINGWinIDEASettings {
  /**
   * Disable winIDEA GUI Polling
   *
   * Disables the polling of the winIDEA GUI. When set to `true`, it can reduce jitter when communicating with the SIL Adapter on the target. Makes interactive work with the GUI not possible
   *
   * @default false
   */
  'disable-winidea-polling'?: boolean;
}
/**
 * Debugger configuration for the Vector CANoe hardware debugger binding (version 1.0)
 */
export interface DebuggerConfigurationVersion10 {
  /**
   * The version of the configuration. Controls what features are available
   */
  version: '1.0';
  /**
   * The default debugger if a distributed object is not assigned explicitly. Must reference an element from the `debuggers` list
   */
  'default-debugger'?: string;
  debuggers: DebuggerConfigurationVersion10DebuggersDebuggerConfigurations;
}
/**
 * List of all configured debuggers. The elements' key determines the name of the debugger
 */
export interface DebuggerConfigurationVersion10DebuggersDebuggerConfigurations {
  /**
   * This interface was referenced by `DebuggerConfigurationVersion10DebuggersDebuggerConfigurations`'s JSON-Schema definition
   * via the `patternProperty` "^[-_a-zA-Z0-9]+$".
   */
  [k: string]:
    | DebuggerConfigurationVersion10DebuggersDebuggerConfigurationsDebuggerConfigurationLauterbach
    | DebuggerConfigurationISYSTEM
    | undefined;
}
/**
 * Debugger Configuration for TRACE32 (Lauterbach)
 */
export interface DebuggerConfigurationVersion10DebuggersDebuggerConfigurationsDebuggerConfigurationLauterbach {
  /**
   * Debugger Connection Type
   */
  type: 'lauterbach';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Node Address
   *
   * The IP address of the node where the TRACE32 instance is running
   */
  node: string;
  /**
   * Node Port
   *
   * The port on which the TRACE32 instance is listening.
   */
  port: number;
  lauterbach?: LauterbachTRACE32Settings;
}
/**
 * Debugger Configuration for WinIDEA (iSYSTEM / TASKING)
 */
export interface DebuggerConfigurationISYSTEM {
  /**
   * Debugger Connection Type
   */
  type: 'isystem';
  /**
   * Target Reset
   *
   * Connecting to the target on measurement start will cause a target reset. Must be supported by the target
   *
   * @default false
   */
  reset?: boolean;
  /**
   * Start Execution
   *
   * Connecting to the target on measurement start will start execution of the program. Must be supported by the target
   *
   * @default false
   */
  run?: boolean;
  /**
   * Node Address
   *
   * The IP address of the node where the winIDEA instance is running
   */
  node: string;
  /**
   * Node Port
   *
   * The port on which the winIDEA instance is listening.
   */
  port: number;
  isystem?: ISYSTEMTASKINGWinIDEASettings;
}
