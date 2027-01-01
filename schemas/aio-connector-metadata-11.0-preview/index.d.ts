/* eslint-disable */

export type CoreSchemaMetaSchema =
  | {
      $id?: string;
      $schema?: string;
      $ref?: string;
      $comment?: string;
      title?: string;
      description?: string;
      default?: unknown;
      /**
       * @default false
       */
      readOnly?: boolean;
      /**
       * @default false
       */
      writeOnly?: boolean;
      examples?: unknown[];
      multipleOf?: number;
      maximum?: number;
      exclusiveMaximum?: number;
      minimum?: number;
      exclusiveMinimum?: number;
      maxLength?: NonNegativeInteger;
      /**
       * @default 0
       */
      minLength?: NonNegativeIntegerDefault0;
      pattern?: string;
      /**
       * @default true
       */
      additionalItems?: CoreSchemaMetaSchema;
      /**
       * @default true
       */
      items?: CoreSchemaMetaSchema | SchemaArray;
      maxItems?: NonNegativeInteger;
      /**
       * @default 0
       */
      minItems?: NonNegativeIntegerDefault0;
      /**
       * @default false
       */
      uniqueItems?: boolean;
      /**
       * @default true
       */
      contains?: CoreSchemaMetaSchema;
      maxProperties?: NonNegativeInteger;
      /**
       * @default 0
       */
      minProperties?: NonNegativeIntegerDefault0;
      /**
       * @default []
       */
      required?: StringArray;
      /**
       * @default true
       */
      additionalProperties?: CoreSchemaMetaSchema;
      /**
       * @default {}
       */
      definitions?: {
        [k: string]: CoreSchemaMetaSchema | undefined;
      };
      /**
       * @default {}
       */
      properties?: {
        [k: string]: CoreSchemaMetaSchema | undefined;
      };
      /**
       * @default {}
       */
      patternProperties?: {
        [k: string]: CoreSchemaMetaSchema | undefined;
      };
      dependencies?: {
        [k: string]: CoreSchemaMetaSchema | StringArray | undefined;
      };
      /**
       * @default true
       */
      propertyNames?: CoreSchemaMetaSchema;
      const?: unknown;
      enum?: [unknown, ...unknown[]];
      type?: SimpleTypes | [SimpleTypes, ...SimpleTypes[]];
      format?: string;
      contentMediaType?: string;
      contentEncoding?: string;
      /**
       * @default true
       */
      if?: CoreSchemaMetaSchema;
      /**
       * @default true
       */
      then?: CoreSchemaMetaSchema;
      /**
       * @default true
       */
      else?: CoreSchemaMetaSchema;
      allOf?: SchemaArray;
      anyOf?: SchemaArray;
      oneOf?: SchemaArray;
      /**
       * @default true
       */
      not?: CoreSchemaMetaSchema;
      [k: string]: unknown | undefined;
    }
  | boolean;
export type NonNegativeInteger = number;
export type NonNegativeIntegerDefault0 = NonNegativeInteger;
export type SchemaArray = [CoreSchemaMetaSchema, ...CoreSchemaMetaSchema[]];
export type StringArray = string[];
export type SimpleTypes = 'array' | 'boolean' | 'integer' | 'null' | 'number' | 'object' | 'string';

/**
 * Schema that defines how to write a connector metadata document when writing connectors for Azure IoT Operations solutions
 */
export interface JSONSchemaForAzureIoTOperationsConnectorMetadata110Preview {
  /**
   * The address of the AIO connector metadata schema that this connector metadata file adheres to.
   */
  $schema?: string;
  /**
   * The name of the connector.
   */
  name: string;
  /**
   * A brief (human-readable) description of the connector (preferably in English). This is seen when browsing connectors in the portal.
   */
  description?: string;
  /**
   * The version of this connector. This must use semantic versioning such as '1.2.3'
   *
   * @default "1.0.0"
   */
  version: string;
  /**
   * True if this connector is considered a preview version.
   *
   * @default "false"
   */
  isPreview?: boolean;
  /**
   * A name and/or email of the maintainer of this connector.
   */
  maintainer?: string;
  /**
   * A name and/or email of the vendor that distributes this connector.
   */
  vendor?: string;
  /**
   * The container image details for this connector image.
   */
  imageConfigurationSettings:
    | {
        /**
         * The container image name for the connector. For example: 'myconnector'
         */
        imageName: string;
        /**
         * The tag of the container image for this connector
         */
        tag: string;
        readinessProbe?: ReadinessProbe;
        digest?: never;
      }
    | {
        /**
         * The container image name for the connector. For example: 'myconnector'
         */
        imageName: string;
        /**
         * The digest of the container image for this connector
         */
        digest: string;
        readinessProbe?: ReadinessProbe;
        tag?: never;
      };
  /**
   * The array of secrets that are required for the connector application to work. The secret will be mounted onto all connector instances deployed for this connector application
   *
   * Items: A single secret that will be mounted onto all connector instances.
   */
  secrets?: [
    {
      /**
       * The application-defined alias for the secret
       */
      secretAlias: string;
      /**
       * The description for this secret alias
       */
      secretDescription?: string;
      /**
       * If the secret is optional or mandatory
       *
       * @default false
       */
      isOptional?: boolean;
    },
    ...{
      /**
       * The application-defined alias for the secret
       */
      secretAlias: string;
      /**
       * The description for this secret alias
       */
      secretDescription?: string;
      /**
       * If the secret is optional or mandatory
       *
       * @default false
       */
      isOptional?: boolean;
    }[]
  ];
  /**
   * The array of storage volumes that are required for the connector application to work.
   *
   * Items: A single storage volume is needed.
   */
  storageVolumes?: [
    {
      /**
       * The description for this storage volume
       */
      description?: string;
      /**
       * The mount path for this storage volume
       */
      mountPath: string;
    },
    ...{
      /**
       * The description for this storage volume
       */
      description?: string;
      /**
       * The mount path for this storage volume
       */
      mountPath: string;
    }[]
  ];
  /**
   * The CPU architectures that this connector image was built for. At least one must be specified.
   *
   * Items: One of the CPU architectures this connector image was built for. For example: 'linux/amd64', 'linux/arm64', or 'windows/amd64'
   */
  supportedArchitectures: [string, ...string[]];
  /**
   * Details about the source code that compiled this connector
   */
  sourceCode?: {
    /**
     * The programming language used to write this connector
     */
    language: string;
    /**
     * The version of the programming language used to write this connector
     */
    languageVersion: string;
    /**
     * Details about the versions of the AIO SDKs used to write this connector (if they were used)
     */
    sdks?: {
      /**
       * The version of the Azure IoT Operations MQTT package
       */
      mqttPackageVersion?: string;
      /**
       * The version of the Azure IoT Operations protocol package
       */
      protocolPackageVersion?: string;
      /**
       * The version of the Azure IoT Operations services package
       */
      servicesPackageVersion?: string;
      /**
       * The version of the Azure IoT Operations connector package
       */
      connectorPackageVersion?: string;
      [k: string]: unknown | undefined;
    };
  };
  /**
   * The AIO requirements to run this connector
   */
  aioMetadata?: {
    /**
     * The minimal (inclusive) version that can run this connector.
     */
    aioMinVersion?: string;
    /**
     * The maximal (inclusive) version that can run this connector. If there is no known exact version, wildcards can be used such as '1.*.*'. Alternatively, not specifying an aioMaxVersion signals no upper bound
     */
    aioMaxVersion?: string;
  };
  /**
   * The array of keys in the connector configuration
   */
  connectorConfigurationKeys?: [
    {
      /**
       * A key in the connector configuration key/value map.
       */
      key: string;
      /**
       * The description of this key.
       */
      description?: string;
    },
    ...{
      /**
       * A key in the connector configuration key/value map.
       */
      key: string;
      /**
       * The description of this key.
       */
      description?: string;
    }[]
  ];
  /**
   * The alternative name to the type "inboundEndpoint" in a device
   */
  inboundEndpointAlternativeTypeName?: AlternativeTypeName;
  /**
   * If true, inbound endpoints are enabled by default. Users may still specify in the deployed device definition if each endpoint is enabled or not and that value will override this value.
   */
  endpointsEnabledByDefault?: boolean;
  /**
   * The array of inbound endpoints in a device that this connector will be deployed for.
   */
  inboundEndpoints: [
    {
      /**
       * A human readable description of this inbound endpoint
       */
      description?: string;
      /**
       * Type of connection endpoint. Formatted as ABC.XYZ. For example, 'Microsoft.Media'
       */
      endpointType: string;
      /**
       * The set of authentication types that this connector supports. For example, ["usernamePassword", "anonymous"]
       */
      supportedAuthenticationTypes?: string[];
      /**
       * Describes if this connector expects these fields to be provided in the device definition when deploying the connector. Also describes the expected shape of these values if they are supported.
       */
      fields: {
        address: FieldNecessity;
      };
      /**
       * If true, assets are enabled by default. Users may still specify in the deployed asset definition if each asset is enabled or not and that value will override this value.
       */
      assetsEnabledByDefault?: boolean;
      /**
       * @default true
       */
      additionalConfigurationSchema?: CoreSchemaMetaSchema;
      /**
       * The version of the protocol of this inbound endpoint.
       */
      version?: string;
      /**
       * If present, this connector supports using event groups.
       */
      eventGroups?: {
        limits: ModelLimits;
        /**
         * If present, this connector supports using events.
         */
        events?: {
          limits: ModelLimits;
          /**
           * The JSON schema for the "eventConfiguration" field on an event group's event.
           *
           * @default true
           */
          eventConfigurationSchema?: CoreSchemaMetaSchema;
          /**
           * The alternative name to the type "event" within an event group
           */
          alternativeTypeName?: AlternativeTypeName;
          /**
           * Describes if this connector expects these fields to be provided in the event definition when deploying the connector. Also describes the expected shape of these values if they are supported.
           */
          fields: {
            dataSource: FieldNecessity;
            typeRef: FieldNecessity;
          };
          /**
           * Information about the supported and default destinations for asset events
           */
          destinations: {
            /**
             * The array of destinations that this asset's events supports.
             */
            supportedDestinations: ('Mqtt' | 'Storage')[];
            /**
             * The destination that this asset's events will go to by default unless specified otherwise in the asset or the event.
             */
            defaultDestination?: MqttDestinationDefaults | StorageDestinationDefaults;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * The alternative name to the type "eventGroups" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * The JSON schema for the "eventGroupConfiguration" field on an event group.
         *
         * @default true
         */
        eventGroupConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * Describes if this connector expects these fields to be provided in the event definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          dataSource: FieldNecessity;
          typeRef: FieldNecessity;
        };
      };
      /**
       * If present, this connector supports using datasets.
       */
      datasets?: {
        limits: ModelLimits;
        /**
         * The JSON schema for the "datasetConfiguration" field on a dataset.
         *
         * @default true
         */
        datasetConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * If present, this connector supports using dataset datapoints.
         */
        dataPoints?: {
          limits?: ModelLimits;
          /**
           * The JSON schema for the "dataPointConfiguration" field on a dataset's datapoint.
           *
           * @default true
           */
          dataPointConfigurationSchema?: CoreSchemaMetaSchema;
          /**
           * The alternative name to the type "dataPoints" within a dataset
           */
          alternativeTypeName?: AlternativeTypeName;
          /**
           * Describes if this connector expects these fields to be provided in the data point definition when deploying the connector. Also describes the expected shape of these values if they are supported.
           */
          fields?: {
            dataSource: FieldNecessity;
            typeRef: FieldNecessity;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * The alternative name to the type "datasets" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * Describes if this connector expects these fields to be provided in the dataset definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          dataSource: FieldNecessity;
          typeRef: FieldNecessity;
        };
        /**
         * Information about the supported and default destinations for asset datasets
         */
        destinations: {
          /**
           * The array of destinations that this asset's datasets supports.
           */
          supportedDestinations: ('Mqtt' | 'BrokerStateStore' | 'Storage')[];
          /**
           * The destination that this asset's datasets will go to by default unless specified otherwise in the asset or the dataset.
           */
          defaultDestination?:
            MqttDestinationDefaults | StorageDestinationDefaults | BrokerStateStoreDestinationDefaults;
        };
      };
      /**
       * If present, this connector supports using management groups.
       */
      managementGroups?: {
        limits: ModelLimits;
        /**
         * The JSON schema for the "managementGroupConfiguration" field on a management group.
         *
         * @default true
         */
        managementGroupConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * The alternative name to the type "managementGroups" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * If present, this connector supports using management group actions.
         */
        managementGroupActions?: {
          limits: ModelLimits;
          /**
           * The JSON schema for the "actionConfiguration" field on a management group's action.
           *
           * @default true
           */
          actionConfigurationSchema?: CoreSchemaMetaSchema;
          /**
           * The alternative name to the type "actions" within a management group
           */
          alternativeTypeName?: AlternativeTypeName;
          /**
           * Describes if this connector expects these fields to be provided in the management group action definition when deploying the connector. Also describes the expected shape of these values if they are supported.
           */
          fields: {
            targetUri: FieldNecessity;
            typeRef: FieldNecessity;
          };
          /**
           * Information about the supported action types for management group actions
           */
          actionTypes: {
            /**
             * The array of action types that this asset's management group supports.
             */
            supportedActionTypes: ['Call' | 'Read' | 'Write', ...('Call' | 'Read' | 'Write')[]];
          };
        };
        /**
         * Describes if this connector expects these fields to be provided in the management group definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          typeRef: FieldNecessity;
          dataSource?: FieldNecessity;
        };
      };
      /**
       * If present, this connector supports using streams.
       */
      streams?: {
        limits: ModelLimits;
        /**
         * The JSON schema for the "streamConfiguration" field on a stream.
         *
         * @default true
         */
        streamConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * The alternative name to the type "stream" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * Describes if this connector expects these fields to be provided in the stream definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          typeRef: FieldNecessity;
        };
        /**
         * Information about the supported and default destinations for asset streams
         */
        destinations: {
          /**
           * The array of destinations that this asset's streams supports.
           */
          supportedDestinations: ('Mqtt' | 'Storage')[];
          /**
           * The destination that this asset's streams will go to by default unless unless specified otherwise in the asset or the stream.
           */
          defaultDestination?: MqttDestinationDefaults | StorageDestinationDefaults;
        };
        [k: string]: unknown | undefined;
      };
    },
    ...{
      /**
       * A human readable description of this inbound endpoint
       */
      description?: string;
      /**
       * Type of connection endpoint. Formatted as ABC.XYZ. For example, 'Microsoft.Media'
       */
      endpointType: string;
      /**
       * The set of authentication types that this connector supports. For example, ["usernamePassword", "anonymous"]
       */
      supportedAuthenticationTypes?: string[];
      /**
       * Describes if this connector expects these fields to be provided in the device definition when deploying the connector. Also describes the expected shape of these values if they are supported.
       */
      fields: {
        address: FieldNecessity;
      };
      /**
       * If true, assets are enabled by default. Users may still specify in the deployed asset definition if each asset is enabled or not and that value will override this value.
       */
      assetsEnabledByDefault?: boolean;
      /**
       * @default true
       */
      additionalConfigurationSchema?: CoreSchemaMetaSchema;
      /**
       * The version of the protocol of this inbound endpoint.
       */
      version?: string;
      /**
       * If present, this connector supports using event groups.
       */
      eventGroups?: {
        limits: ModelLimits;
        /**
         * If present, this connector supports using events.
         */
        events?: {
          limits: ModelLimits;
          /**
           * The JSON schema for the "eventConfiguration" field on an event group's event.
           *
           * @default true
           */
          eventConfigurationSchema?: CoreSchemaMetaSchema;
          /**
           * The alternative name to the type "event" within an event group
           */
          alternativeTypeName?: AlternativeTypeName;
          /**
           * Describes if this connector expects these fields to be provided in the event definition when deploying the connector. Also describes the expected shape of these values if they are supported.
           */
          fields: {
            dataSource: FieldNecessity;
            typeRef: FieldNecessity;
          };
          /**
           * Information about the supported and default destinations for asset events
           */
          destinations: {
            /**
             * The array of destinations that this asset's events supports.
             */
            supportedDestinations: ('Mqtt' | 'Storage')[];
            /**
             * The destination that this asset's events will go to by default unless specified otherwise in the asset or the event.
             */
            defaultDestination?: MqttDestinationDefaults | StorageDestinationDefaults;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * The alternative name to the type "eventGroups" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * The JSON schema for the "eventGroupConfiguration" field on an event group.
         *
         * @default true
         */
        eventGroupConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * Describes if this connector expects these fields to be provided in the event definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          dataSource: FieldNecessity;
          typeRef: FieldNecessity;
        };
      };
      /**
       * If present, this connector supports using datasets.
       */
      datasets?: {
        limits: ModelLimits;
        /**
         * The JSON schema for the "datasetConfiguration" field on a dataset.
         *
         * @default true
         */
        datasetConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * If present, this connector supports using dataset datapoints.
         */
        dataPoints?: {
          limits?: ModelLimits;
          /**
           * The JSON schema for the "dataPointConfiguration" field on a dataset's datapoint.
           *
           * @default true
           */
          dataPointConfigurationSchema?: CoreSchemaMetaSchema;
          /**
           * The alternative name to the type "dataPoints" within a dataset
           */
          alternativeTypeName?: AlternativeTypeName;
          /**
           * Describes if this connector expects these fields to be provided in the data point definition when deploying the connector. Also describes the expected shape of these values if they are supported.
           */
          fields?: {
            dataSource: FieldNecessity;
            typeRef: FieldNecessity;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * The alternative name to the type "datasets" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * Describes if this connector expects these fields to be provided in the dataset definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          dataSource: FieldNecessity;
          typeRef: FieldNecessity;
        };
        /**
         * Information about the supported and default destinations for asset datasets
         */
        destinations: {
          /**
           * The array of destinations that this asset's datasets supports.
           */
          supportedDestinations: ('Mqtt' | 'BrokerStateStore' | 'Storage')[];
          /**
           * The destination that this asset's datasets will go to by default unless specified otherwise in the asset or the dataset.
           */
          defaultDestination?:
            MqttDestinationDefaults | StorageDestinationDefaults | BrokerStateStoreDestinationDefaults;
        };
      };
      /**
       * If present, this connector supports using management groups.
       */
      managementGroups?: {
        limits: ModelLimits;
        /**
         * The JSON schema for the "managementGroupConfiguration" field on a management group.
         *
         * @default true
         */
        managementGroupConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * The alternative name to the type "managementGroups" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * If present, this connector supports using management group actions.
         */
        managementGroupActions?: {
          limits: ModelLimits;
          /**
           * The JSON schema for the "actionConfiguration" field on a management group's action.
           *
           * @default true
           */
          actionConfigurationSchema?: CoreSchemaMetaSchema;
          /**
           * The alternative name to the type "actions" within a management group
           */
          alternativeTypeName?: AlternativeTypeName;
          /**
           * Describes if this connector expects these fields to be provided in the management group action definition when deploying the connector. Also describes the expected shape of these values if they are supported.
           */
          fields: {
            targetUri: FieldNecessity;
            typeRef: FieldNecessity;
          };
          /**
           * Information about the supported action types for management group actions
           */
          actionTypes: {
            /**
             * The array of action types that this asset's management group supports.
             */
            supportedActionTypes: ['Call' | 'Read' | 'Write', ...('Call' | 'Read' | 'Write')[]];
          };
        };
        /**
         * Describes if this connector expects these fields to be provided in the management group definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          typeRef: FieldNecessity;
          dataSource?: FieldNecessity;
        };
      };
      /**
       * If present, this connector supports using streams.
       */
      streams?: {
        limits: ModelLimits;
        /**
         * The JSON schema for the "streamConfiguration" field on a stream.
         *
         * @default true
         */
        streamConfigurationSchema?: CoreSchemaMetaSchema;
        /**
         * The alternative name to the type "stream" within an asset
         */
        alternativeTypeName?: AlternativeTypeName;
        /**
         * Describes if this connector expects these fields to be provided in the stream definition when deploying the connector. Also describes the expected shape of these values if they are supported.
         */
        fields: {
          typeRef: FieldNecessity;
        };
        /**
         * Information about the supported and default destinations for asset streams
         */
        destinations: {
          /**
           * The array of destinations that this asset's streams supports.
           */
          supportedDestinations: ('Mqtt' | 'Storage')[];
          /**
           * The destination that this asset's streams will go to by default unless unless specified otherwise in the asset or the stream.
           */
          defaultDestination?: MqttDestinationDefaults | StorageDestinationDefaults;
        };
        [k: string]: unknown | undefined;
      };
    }[]
  ];
  /**
   * The recommended configuration to use for allocating device inbound endpoints for the connector instances. Only 'bucketized' is currently supported.
   */
  recommendedAllocationPolicy?: 'bucketized';
  /**
   * The recommended number of replicas to deploy for this connector.
   */
  recommendedReplicas?: number;
}
/**
 * Optional readiness probe for the connector container. When set, the operator injects this into the pod spec and uses the pod's Ready condition for health reporting instead of crash-based detection.
 */
export interface ReadinessProbe {
  /**
   * Exec specifies a command to execute in the container.
   */
  exec?: {
    /**
     * Command is the command line to execute inside the container, the working directory for the command is root ('/') in the container's filesystem. The command is simply exec'd, it is not run inside a shell, so traditional shell instructions ('|', etc) won't work. To use a shell, you need to explicitly call out to that shell. Exit status of 0 is treated as live/healthy and non-zero is unhealthy.
     */
    command: string[];
    [k: string]: unknown | undefined;
  };
  /**
   * Minimum consecutive failures for the probe to be considered failed after having succeeded.
   */
  failureThreshold?: number;
  /**
   * Number of seconds after the container has started before the probe is initiated.
   */
  initialDelaySeconds?: number;
  /**
   * How often (in seconds) to perform the probe.
   */
  periodSeconds?: number;
  /**
   * Minimum consecutive successes for the probe to be considered successful after having failed.
   */
  successThreshold?: number;
  /**
   * Number of seconds after which the probe times out.
   */
  timeoutSeconds?: number;
}
/**
 * The alternative name of this type. For example, OPC UA knows "datapoints" as "tags"
 */
export interface AlternativeTypeName {
  /**
   * The singular form of the name of this type
   */
  singular: string;
  /**
   * The plural form of the name of this type
   */
  plural: string;
}
/**
 * Details about if a field is required or not and what shape its value should take
 */
export interface FieldNecessity {
  /**
   * If this field is relevant to this connector or not. If required, the connector cannot function without this field being provided in the specified shape. If unsupported, the connector will ignore any value provided for this field. If optional, the connector can function with or without this field being provided, but the behavior may vary depending on it.
   */
  input: 'required' | 'unsupported' | 'optional';
  /**
   * The set of regex that this field's value should adhere to.
   */
  regex?: string[];
  /**
   * An example value for this field that fits the expected format
   */
  exampleValue?: string;
  /**
   * Additional user-readable context for this field. May explain how the field is used or explain the validation rules around it.
   */
  description?: string;
  [k: string]: unknown | undefined;
}
/**
 * Describes the limits to this model type that this connector supports. For instance, a connector may support between 0 to 5 datasets.
 */
export interface ModelLimits {
  /**
   * The maximum number of this model type that this connector supports. If not specified, the default is whatever limits the ADR service itself has.
   */
  maximum?: number;
  /**
   * The minimum number of this model type that this connector supports.
   *
   * @default 0
   */
  minimum?: number;
}
/**
 * The specific default values that will be used by the connector when publishing telemetry to the MQTT broker.
 */
export interface MqttDestinationDefaults {
  /**
   * @default "Mqtt"
   */
  destination: 'Mqtt';
  /**
   * The default MQTT topic that will be published to. Values are allowed to contain deploy-time parameters like 'mqtt/{deviceName}/{inboundEndpointName}/myMessages'.  The supported parameter tokens are: {deviceName}, {inboundEndpointName}, {assetName}, {datasetName}, {eventGroupName}, {eventName}, {streamName}, and {kubernetesNamespace}. Dataset/eventGroup/event/stream name tokens are only allowed if the configured destination is for a dataset/event/stream.
   */
  topic: string;
  /**
   * The default MQTT quality of service that MQTT messages will be published with
   */
  qos: 0 | 1;
  /**
   * The default time to live that MQTT messages will be published with.
   */
  ttl: number;
  /**
   * The default retain flag value that MQTT messages will be published with.
   */
  retain: 'keep' | 'never';
}
/**
 * The storage-specific default values that will be used by the connector if not otherwise specified.
 */
export interface StorageDestinationDefaults {
  /**
   * @default "Storage"
   */
  destination: 'Storage';
  /**
   * The default path that storage will use. Values are allowed to contain deploy-time parameters like 'storage/{deviceName}/{inboundEndpointName}'.  The supported parameter tokens are: {deviceName}, {inboundEndpointName}, {assetName}, {datasetName}, {eventGroupName}, {eventName}, {streamName}, and {kubernetesNamespace}. Dataset/eventGroup/event/stream name tokens are only allowed if the configured destination is for a dataset/event/stream.
   */
  path: string;
}
/**
 * The broker state store-specific default values that will be used by the connector if not otherwise specified.
 */
export interface BrokerStateStoreDestinationDefaults {
  /**
   * @default "BrokerStateStore"
   */
  destination: 'BrokerStateStore';
  /**
   * The default broker state store key that will be published to. Values are allowed to contain deploy-time parameters like 'dss/{deviceName}/{inboundEndpointName}'.  The supported parameter tokens are: {deviceName}, {inboundEndpointName}, {assetName}, {datasetName}, {eventGroupName}, {eventName}, {streamName}, and {kubernetesNamespace}. Dataset/eventGroup/event/stream name tokens are only allowed if the configured destination is for a dataset/event/stream.
   */
  key: string;
}
