/* eslint-disable */

/**
 * A list of active measurement values.
 */
export type ModuleChannelActiveValues = ModuleChannelActiveValue[];
/**
 * Value to set the start value to.
 */
export type Value = number | string;
export type StartValues = StartValue[];
/**
 * A list of activated measurement values.
 */
export type VTSystemChannelActiveValues = ChannelActiveValue[];
/**
 * Describes a single channel.
 */
export type Channel = VTSystemChannel[];
/**
 * The operation that is to be constrained.
 */
export type Operation = 'open' | 'close' | 'configured';
/**
 * The operator that is used for comparison.
 */
export type Operator =
  | 'less-than'
  | 'less-or-equal'
  | 'equal'
  | 'not-equal'
  | 'greater-than'
  | 'greater-or-equal'
  | 'open'
  | 'close'
  | 'forbidden'
  | 'configured';
/**
 * List of constraint conditions.
 */
export type Conditions = Condition[];
/**
 * Describes the constraints for all channels of the module.
 */
export type Constraints = Constraint[];
/**
 * Specifies the labels shown in the VT System Control Window (only for CANoe DE).
 */
export type GUILabels = GUILabel[];
/**
 * VT2710: Sets the usage mode for LVDS connector 1.
 */
export type LVDSConnectorUsage1 = 'fpga' | 'canoe';
/**
 * VT2710: Sets the usage mode for LVDS connector 2.
 */
export type LVDSConnectorUsage2 = 'fpga' | 'canoe';
/**
 * Defines the supply mode for this VT2710 connector.
 */
export type SupplyMode = 'internal' | 'external';
/**
 * Direction of a DIO pin.
 */
export type DIODirection = 'input' | 'output' | 'mixed';
/**
 * Specifies the FPGA mode for a VT2710 pin.
 */
export type UserFPGAMode = 'din' | 'dout' | 'i2c' | 'rs232' | 'rs485';
/**
 * Function assignment for a VT2710 pin.
 */
export type UsedFor = 'spi' | 'i2c' | 'dio' | 'rs232' | 'rs485' | 'uart' | 'fpga';
/**
 * A list of pin configurations.
 */
export type Pins = Pin[];
/**
 * VT2710: List of connector descriptions.
 */
export type Connectors = Connector[];
/**
 * VT5201: smart charging mode for this module.
 */
export type SmartChargingMode = 'evse' | 'ev' | 'legacy';
/**
 * VT6306: Type of piggy to use.
 */
export type PiggyType = 'none' | 'psi5-sent' | 'eth-100-base-t1' | 'eth-1000-base-t1';
/**
 * List of VT System Modules.
 */
export type Modules = VTSystemModule[];

/**
 * VT System Configuration.
 */
export interface VTSystemConfiguration {
  /**
   * Version of the YAML file format, e.g. 19.0.0.
   */
  version: string;
  modules?: Modules;
  'vts-control-window'?: VTSystemControlWindow;
}
/**
 * Describes a VT System module.
 */
export interface VTSystemModule {
  /**
   * ModuleType
   *
   * Type of the VT System Module, e.g. 1004.
   */
  type: number;
  'module-channel': ModuleChannel;
  channels?: Channel;
  constraints?: Constraints;
  'gui-labels'?: GUILabels;
  /**
   * Unique module identifier.
   */
  mdid?: string;
  /**
   * Unique module identifier.
   */
  vdid?: string;
  /**
   * Interface version of the module's firmware.
   *
   * @default 0
   */
  interface?: number;
  /**
   * Identifiers the vendor of this VT System module.
   *
   * @default 5
   */
  'vendor-id'?: number;
  'module-specific-settings'?: ModuleSpecificSettings;
}
/**
 * Describes the module channel of a VT System Module.
 */
export interface ModuleChannel {
  /**
   * User defined channel name.
   */
  name: string;
  /**
   * User defined comment.
   */
  comment?: string;
  /**
   * A flag indicating if the start state is actually applied.
   */
  'start-state-enabled'?: boolean;
  'active-values'?: ModuleChannelActiveValues;
  /**
   * A list of start values.
   */
  'start-values'?: StartValues;
}
/**
 * Describes a active measurement value on a module channel.
 */
export interface ModuleChannelActiveValue {
  /**
   * Name of the measurement value to activate.
   */
  name: string;
  /**
   * Transmission cycle time of the measurement value (e.g. 10ms).
   */
  'cycle-time'?: string;
  /**
   * Integration time of this value (e.g. 10ms).
   */
  'integration-time'?: string;
}
/**
 * Describes a start value setting.
 */
export interface StartValue {
  /**
   * Name of the start value.
   */
  name: string;
  value: Value;
}
/**
 * Describes a channel of a VT System module.
 */
export interface VTSystemChannel {
  /**
   * User defined channel name.
   */
  name: string;
  'active-values'?: VTSystemChannelActiveValues;
  /**
   * A list of start value settings.
   */
  'start-values'?: StartValues;
  /**
   * User defined comment for this channel.
   */
  comment?: string;
  /**
   * A flag indicating if the start state settings are actually applied.
   */
  'start-state-enabled'?: boolean;
}
/**
 * Active measurement value on a channel.
 */
export interface ChannelActiveValue {
  /**
   * Name of the value.
   */
  name: string;
  /**
   * Transmission cycle time for this value (e.g. 10ms).
   */
  'cycle-time'?: string;
  /**
   * Integration time of this value (e.g. 10ms).
   */
  'integration-time'?: string;
}
/**
 * Describes a constraint.
 */
export interface Constraint {
  /**
   * The value that shall be constrained.
   */
  value: string;
  /**
   * The channel number this constraint belongs to (1 ... n).
   */
  channel: number;
  conditions: Conditions;
}
/**
 * Describes a constraint condition.
 */
export interface Condition {
  operation?: Operation;
  /**
   * System Variable
   *
   * The system variable that is to be evaluated.
   */
  sysvar?: string;
  operator: Operator;
  /**
   * The operand that is used for comparison.
   */
  operand?: number;
}
/**
 * Describes a label in the VT System Control Window (only CANoe DE).
 */
export interface GUILabel {
  /**
   * Name of the label (must match any of the predefined label names).
   */
  name: string;
  /**
   * User defined text to show in the label.
   */
  text: string | number;
}
/**
 * Additional settings, which are required for certain modules only.
 */
export interface ModuleSpecificSettings {
  /**
   * VT2710: Supply voltage.
   */
  'supply-voltage'?: number;
  /**
   * Supply Voltage For LVDS
   *
   * VT2710: Supply voltage for LVDS.
   */
  'supply-voltage-lvds'?: number;
  /**
   * LVDS Supply Voltage Enabled
   *
   * VT2710: Enables the LVDS supply voltage.
   */
  'supply-voltage-lvds-enabled'?: boolean;
  'lvds-connector-usage-1'?: LVDSConnectorUsage1;
  'lvds-connector-usage-2'?: LVDSConnectorUsage2;
  connectors?: Connectors;
  'smart-charging-mode'?: SmartChargingMode;
  'piggy-type'?: PiggyType;
}
/**
 * Configures a VT2710 connector.
 */
export interface Connector {
  'supply-mode': SupplyMode;
  /**
   * Internal To External
   *
   * A flag indicating if the internal voltage is also sent to the external voltage pins.
   */
  'int-to-ext': boolean;
  pins: Pins;
}
/**
 * Contains settings for a VT2710 pin.
 */
export interface Pin {
  'dio-direction': DIODirection;
  'user-fpga-mode': UserFPGAMode;
  'used-for': UsedFor;
}
/**
 * Section with internal settings for the VT System Control Window (only CANoe DE).
 */
export interface VTSystemControlWindow {
  /**
   * Flag to invert the rendering order of racks in the GUI.
   */
  'flip-rack-order': boolean;
  /**
   * Internal configuration string.
   */
  'serialized-config': string;
}
