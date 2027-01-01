/* eslint-disable */

export type SlackAppManifest =
  | ({
      _metadata: {
        major_version: 1;
        [k: string]: unknown | undefined;
      };
    } & ManifestSchema100AppManifest)
  | ({
      _metadata: {
        major_version: 2;
        [k: string]: unknown | undefined;
      };
    } & ManifestSchema200AppManifest)
  | ({
      _metadata: {
        major_version?: never;
        [k: string]: unknown | undefined;
      };
    } & ManifestSchema100AppManifest)
  | (ManifestSchema100AppManifest & {
      _metadata?: never;
    });
export type SlackFunctionParameterType =
  | 'integer'
  | 'number'
  | 'boolean'
  | 'string'
  | 'object'
  | 'array'
  | 'slack#/types/user_context'
  | 'slack#/types/user_permission'
  | 'slack#/types/user_id'
  | 'slack#/types/channel_id'
  | 'slack#/types/usergroup_id'
  | 'slack#/types/timestamp'
  | 'slack#/types/blocks'
  | 'slack#/types/credential/oauth2'
  | 'slack#/types/date'
  | 'slack#/types/interactivity'
  | 'slack#/types/rich_text'
  | 'slack#/types/form_input'
  | 'slack#/types/form_input_object'
  | 'slack#/types/message_ts'
  | 'slack#/types/message_context';
/**
 * Make functionality of your app reusable.
 *
 * @maxItems 50
 */
export type AppManifestsV1FeaturesFunctions = {
  title: string;
  description: string;
  callback_id: string;
  input_parameters:
    | []
    | [SlackFunctionsParameter]
    | [SlackFunctionsParameter, SlackFunctionsParameter]
    | [SlackFunctionsParameter, SlackFunctionsParameter, SlackFunctionsParameter]
    | [SlackFunctionsParameter, SlackFunctionsParameter, SlackFunctionsParameter, SlackFunctionsParameter]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ];
  output_parameters:
    | []
    | [SlackFunctionsParameter]
    | [SlackFunctionsParameter, SlackFunctionsParameter]
    | [SlackFunctionsParameter, SlackFunctionsParameter, SlackFunctionsParameter]
    | [SlackFunctionsParameter, SlackFunctionsParameter, SlackFunctionsParameter, SlackFunctionsParameter]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ]
    | [
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter,
        SlackFunctionsParameter
      ];
}[];
/**
 * Provide clear entrypoints for users to interact with your app in Slack.
 */
export type ManifestSchema100AppManifestsV1FeaturesShortcuts =
  | [ManifestSchema100AppManifestsV1FeaturesShortcutsItem]
  | [ManifestSchema100AppManifestsV1FeaturesShortcutsItem, ManifestSchema100AppManifestsV1FeaturesShortcutsItem]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema100AppManifestsV1FeaturesShortcutsItem
    ];
/**
 * Allow users to interact with your app through the message composer.
 *
 * @maxItems 50
 */
export type ManifestSchema100AppManifestsV1FeaturesSlashCommands = [
  {
    command: string;
    url?: string;
    description: string;
    usage_hint?: string;
    /**
     * @default false
     */
    should_escape?: boolean;
  },
  ...{
    command: string;
    url?: string;
    description: string;
    usage_hint?: string;
    /**
     * @default false
     */
    should_escape?: boolean;
  }[]
];
/**
 * Allow Workflows to connect to your app.
 */
export type ManifestSchema100AppManifestsV1FeaturesWorkflowSteps =
  | [
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ]
  | [
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      },
      {
        name: string;
        callback_id: string;
      }
    ];
/**
 * Valid app unfurl domains.
 */
export type AppManifestsV1FeaturesUnfurlDomains =
  | [string]
  | [string, string]
  | [string, string, string]
  | [string, string, string, string]
  | [string, string, string, string, string];
/**
 * An array of strings containing OAuth redirect URLs. A maximum of 1000 redirect URLs can be included in this array, and each URL has a maximum length of 2500 characters.
 *
 * @maxItems 1000
 */
export type AppManifestsV1OauthConfigRedirectUrls = string[];
export type AppManifestsV1OauthConfigScopesUserScope = string;
export type AppManifestsV1OauthConfigScopesBotScope = string;
/**
 * An array of strings that contain IP addresses that conform to the Allowed IP Ranges feature. Maximum 50 items.
 *
 * @maxItems 50
 */
export type AppManifestsV1SettingsAllowedIpAddressRanges = [string, ...string[]];
export type AppManifestsV1SettingsEventSubscriptionsEvent = string;
/**
 * An array of accepted egress domains for an app with function_runtime = slack. Each string item must follow the pattern ^(?![\.\-])([-a-zA-Z0-9\.])+([a-zA-Z0-9])$ and has a maximum length of 100 characters. Max 100 items.
 *
 * @maxItems 100
 */
export type AppManifestsV1HermesOutgoingDomains = string[];
/**
 * An array of settings groups that describe shortcuts configuration. A maximum of 5 shortcuts can be included in this array.
 */
export type ManifestSchema200AppManifestsV1FeaturesShortcuts =
  | [ManifestSchema200AppManifestsV1FeaturesShortcutsItem]
  | [ManifestSchema200AppManifestsV1FeaturesShortcutsItem, ManifestSchema200AppManifestsV1FeaturesShortcutsItem]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem,
      ManifestSchema200AppManifestsV1FeaturesShortcutsItem
    ];
/**
 * An array of settings groups that describe slash commands configuration. A maximum of 5 slash commands can be included in this array.
 *
 * @maxItems 50
 */
export type ManifestSchema200AppManifestsV1FeaturesSlashCommands = [
  {
    /**
     * A string containing the actual slash command. Maximum length is 32 characters, and should include the leading / character.
     */
    command: string;
    /**
     * A string containing the full https URL that acts as the slash command's request URL
     */
    url?: string;
    /**
     * A string containing a description of the slash command that will be displayed to users. Maximum length is 2000 characters.
     */
    description: string;
    /**
     * A string a short usage hint about the slash command for users. Maximum length is 1000 characters.
     */
    usage_hint?: string;
    /**
     * A boolean that specifies whether or not channels, users, and links typed with the slash command should be escaped.
     *
     * @default false
     */
    should_escape?: boolean;
  },
  ...{
    /**
     * A string containing the actual slash command. Maximum length is 32 characters, and should include the leading / character.
     */
    command: string;
    /**
     * A string containing the full https URL that acts as the slash command's request URL
     */
    url?: string;
    /**
     * A string containing a description of the slash command that will be displayed to users. Maximum length is 2000 characters.
     */
    description: string;
    /**
     * A string a short usage hint about the slash command for users. Maximum length is 1000 characters.
     */
    usage_hint?: string;
    /**
     * A boolean that specifies whether or not channels, users, and links typed with the slash command should be escaped.
     *
     * @default false
     */
    should_escape?: boolean;
  }[]
];
/**
 * An array of settings groups that describe workflow steps configuration. A maximum of 10 workflow steps can be included in this array.
 */
export type ManifestSchema200AppManifestsV1FeaturesWorkflowSteps =
  | [ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem]
  | [ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem, ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ]
  | [
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem,
      ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem
    ];

/**
 * Describes core app information and functionality.
 */
export interface ManifestSchema100AppManifest {
  $schema?: string;
  _metadata?: ManifestSchema100AppManifestsMetadata;
  app_directory?: AppManifestsV1AppDirectorySchema;
  display_information: ManifestSchema100AppManifestsV1DisplayInformationSchema;
  features?: ManifestSchema100AppManifestsV1FeaturesSchema;
  oauth_config?: AppManifestsV1OauthConfigSchema;
  settings?: AppManifestsV1SettingsSchema;
  /**
   * @default {"requires":"default"}
   */
  functions?: AppManifestsV1HermesFunctions;
  /**
   * @default {"requires":"default"}
   */
  workflows?: AppManifestsV1HermesWorkflows;
  /**
   * @default {"requires":"default"}
   */
  datastores?: AppManifestsV1HermesDatastores;
  outgoing_domains?: AppManifestsV1HermesOutgoingDomains;
  /**
   * @default {"requires":"default"}
   */
  types?: AppManifestsV1HermesTypes;
  events?: ManifestSchema100AppManifestsV1HermesMetadataEvents;
  external_auth_providers?: AppManifestsV1HermesThirdPartyAuthProviders;
  compliance?: AppManifestsV1ComplianceCertifications;
  mcp_servers?: AppManifestsV1McpServers;
}
export interface ManifestSchema100AppManifestsMetadata {
  schema_version?: number;
  min_version?: number;
  major_version?: number;
  minor_version?: number;
}
/**
 * An object containing information to be listed in the Slack Marketplace.
 */
export interface AppManifestsV1AppDirectorySchema {
  app_directory_categories?: [] | [string] | [string, string] | [string, string, string];
  use_direct_install?: boolean;
  direct_install_url?: string;
  installation_landing_page: string;
  privacy_policy_url: string;
  support_url: string;
  support_email: string;
  /**
   * @maxItems 50
   */
  supported_languages: [string, ...string[]];
  pricing: string;
}
/**
 * Information displayed for an app.
 */
export interface ManifestSchema100AppManifestsV1DisplayInformationSchema {
  name: string;
  description?: string;
  background_color?: string;
  long_description?: string;
}
/**
 * Key app features driving interactivity and functionality.
 */
export interface ManifestSchema100AppManifestsV1FeaturesSchema {
  app_home?: ManifestSchema100AppManifestsV1FeaturesAppHome;
  bot_user?: ManifestSchema100AppManifestsV1FeaturesBotUser;
  functions?: AppManifestsV1FeaturesFunctions;
  shortcuts?: ManifestSchema100AppManifestsV1FeaturesShortcuts;
  slash_commands?: ManifestSchema100AppManifestsV1FeaturesSlashCommands;
  workflow_steps?: ManifestSchema100AppManifestsV1FeaturesWorkflowSteps;
  unfurl_domains?: AppManifestsV1FeaturesUnfurlDomains;
  assistant_view?: AppManifestsV1FeaturesAssistantView;
  agent_view?: AppManifestsV1FeaturesAgentView;
  code_channels?: AppManifestsV1FeaturesCodeChannels;
  user_connections?: AppManifestsV1FeaturesUserConnections;
  rich_previews?: AppManifestsV1FeaturesRichPreviews;
  search?: AppManifestsV1FeaturesSearch;
}
/**
 * A subgroup of settings that describe App Home configuration.
 */
export interface ManifestSchema100AppManifestsV1FeaturesAppHome {
  /**
   * A boolean that specifies whether or not the Tasks tab is enabled for all installs of your agent. The Tasks tab requires the Agent messaging experience. The Tasks tab is on by default, and is only turned off if explicitly set to false.
   */
  agent_tasks_enabled?: boolean;
  home_tab_enabled?: boolean;
  messages_tab_enabled?: boolean;
  messages_tab_read_only_enabled?: boolean;
}
/**
 * App bot user settings.
 */
export interface ManifestSchema100AppManifestsV1FeaturesBotUser {
  display_name: string;
  always_online?: boolean;
}
export interface SlackFunctionsParameter {
  type: SlackFunctionParameterType;
  name: string;
  title?: string;
  description?: string;
  is_required?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * Settings related to assistant view for apps using AI features.
 */
export interface AppManifestsV1FeaturesAssistantView {
  /**
   * A string description of the app assistant. Maximum length is 300 characters.
   */
  assistant_description: string;
  /**
   * An array of hard-coded prompts for the app assistant container to prompt a user. Each object in the array contains a string title and string message property. A maximum of 4 prompts can be included in this array.
   */
  suggested_prompts?:
    | []
    | [AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem]
    | [AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem, AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem]
    | [
        AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem
      ]
    | [
        AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem
      ];
  /**
   * An array of action objects available in the assistant container. Each object contains a string name and string description property.
   */
  actions?: {
    /**
     * The action name.
     */
    name: string;
    /**
     * A short description of what the action does.
     */
    description: string;
  }[];
}
/**
 * Settings related to the agent view for apps using AI features.
 */
export interface AppManifestsV1FeaturesAgentView {
  /**
   * A string description of the agent. Maximum length is 300 characters.
   */
  agent_description?: string;
  /**
   * An array of hard-coded prompts for the agent container to prompt a user. Each object in the array contains a string title and string message property. A maximum of 4 prompts can be included in this array.
   */
  suggested_prompts?:
    | []
    | [AppManifestsV1FeaturesAgentViewSuggestedPromptsItem]
    | [AppManifestsV1FeaturesAgentViewSuggestedPromptsItem, AppManifestsV1FeaturesAgentViewSuggestedPromptsItem]
    | [
        AppManifestsV1FeaturesAgentViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAgentViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAgentViewSuggestedPromptsItem
      ]
    | [
        AppManifestsV1FeaturesAgentViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAgentViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAgentViewSuggestedPromptsItem,
        AppManifestsV1FeaturesAgentViewSuggestedPromptsItem
      ];
  /**
   * An array of action objects available in the agent container. Each object contains a string name and string description property.
   */
  actions?: {
    /**
     * The action name.
     */
    name: string;
    /**
     * A short description of what the action does.
     */
    description: string;
  }[];
}
/**
 * A subgroup of settings that describe code channels configuration.
 */
export interface AppManifestsV1FeaturesCodeChannels {
  /**
   * A boolean that specifies whether or not code channels are enabled for the app. When true, your app receives app_mention events and can call the agents.conversations.* API methods.
   */
  enabled?: boolean;
  /**
   * A string containing the https URL where Slack delivers invocations of your agent's runtime-registered slash commands. Not needed for Socket Mode or hosted apps. Maximum length is 3000 characters.
   */
  slash_command_url?: string;
  /**
   * A boolean that specifies whether or not Slack skips showing the user an ephemeral prompt when they mention your app. When true, your app receives app_mention events directly and decides whether to reply in place or create a code channel. Defaults to true.
   */
  suppress_mention_ephemeral?: boolean;
}
/**
 * Settings for apps that use standardized app authentication, where Slack renders a Connect button that sends users to the app's provider to connect their account. When enabled, the app must also subscribe to the user_connection and user_connection_status_requested bot events, and receive interactivity at a Request URL or over Socket Mode.
 */
export interface AppManifestsV1FeaturesUserConnections {
  /**
   * A boolean that specifies whether or not standardized app authentication is enabled for the app.
   */
  is_enabled: boolean;
  /**
   * The hosts, without a scheme, that a provider's auth_url and disconnect_url may use. Subdomains of a listed host are also allowed. Registrable domains only: Slack rejects bare top-level domains and public suffixes such as co.uk, which this schema doesn't check.
   *
   * @maxItems 25
   */
  auth_hosts: [string, ...string[]];
}
/**
 * A subgroup of settings that describe rich previews configuration.
 */
export interface AppManifestsV1FeaturesRichPreviews {
  /**
   * Whether or not Work Object embeds render with the allow-same-origin sandbox token.
   */
  allow_same_origin?: boolean;
  /**
   * Domains allowed for Work Object embeds. A maximum of 20 domains can be included in this array, and each domain has a maximum length of 255 characters.
   */
  domain_allowlist?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string
      ];
  /**
   * An array of strings containing entity types for rich previews.
   */
  entity_types: [string, ...string[]];
  /**
   * A boolean that specifies whether or not rich previews are enabled.
   */
  is_active?: boolean;
  slug?: {
    /**
     * Whether or not a task’s slug leaves out its display ID.
     */
    hide_display_id?: boolean;
  };
}
/**
 * A subgroup of settings that describe enterprise search configuration.
 */
export interface AppManifestsV1FeaturesSearch {
  /**
   * A string containing the callback_id of the function used to provide filters for search.
   */
  search_filters_function_callback_id?: string;
  /**
   * A string containing the callback_id of the function used to search for items.
   */
  search_function_callback_id: string;
  /**
   * A subgroup of settings that describe how AI interacts with your search connector. Contains a string description, an array of examples (max 5), and a string example_query.
   */
  slackbot_metadata?: {
    description?: string;
    examples?:
      | []
      | [string]
      | [string, string]
      | [string, string, string]
      | [string, string, string, string]
      | [string, string, string, string, string];
    example_query?: string;
  };
}
/**
 * A group of settings describing OAuth configuration for the app.
 */
export interface AppManifestsV1OauthConfigSchema {
  redirect_urls?: AppManifestsV1OauthConfigRedirectUrls;
  scopes?: AppManifestsV1OauthConfigScopes;
  /**
   * A boolean that indicates if token management should be enabled.
   */
  token_management_enabled?: boolean;
  /**
   * A boolean that specifies whether or not PKCE is enabled for the OAuth flow.
   */
  pkce_enabled?: boolean;
  /**
   * A boolean that specifies whether or not the app supports enterprise-managed authorization.
   */
  is_enterprise_managed_auth_supported?: boolean;
}
/**
 * A subgroup of settings that describe permission scopes configuration.
 */
export interface AppManifestsV1OauthConfigScopes {
  /**
   * An array of strings containing user scopes to request upon app installation. A maximum of 255 scopes can be included in this array.
   *
   * @maxItems 255
   */
  user?: AppManifestsV1OauthConfigScopesUserScope[];
  /**
   * An array of strings containing bot scopes to request upon app installation. A maximum of 255 scopes can be included in this array.
   *
   * @maxItems 255
   */
  bot?: AppManifestsV1OauthConfigScopesBotScope[];
  /**
   * An array of strings containing optional user scopes. Optional scopes must also be listed in the corresponding user fields. A maximum of 255 scopes can be included in this array.
   *
   * @maxItems 255
   */
  user_optional?: AppManifestsV1OauthConfigScopesUserScope[];
  /**
   * An array of strings containing optional bot scopes. Optional scopes must also be listed in the corresponding bot fields. A maximum of 255 scopes can be included in this array.
   *
   * @maxItems 255
   */
  bot_optional?: AppManifestsV1OauthConfigScopesBotScope[];
}
/**
 * A group of settings corresponding to the Settings section of an app's configuration pages.
 */
export interface AppManifestsV1SettingsSchema {
  allowed_ip_address_ranges?: AppManifestsV1SettingsAllowedIpAddressRanges;
  /**
   * A boolean that specifies whether or not app-level token rotation is enabled.
   */
  app_level_token_rotation_enabled?: boolean;
  event_subscriptions?: AppManifestsV1SettingsEventSubscriptions;
  incoming_webhooks?: AppManifestsV1SettingsIncomingWebhooks;
  interactivity?: AppManifestsV1SettingsInteractivity;
  managed_app_settings?: AppManifestsV1SettingsManagedAppSettings;
  /**
   * A boolean that specifies whether or not organization-wide deployment is enabled. Must be true if the manifest includes functions, workflows, datastores, types, outgoing_domains, or events. It must also be true if settings.function_runtime is slack, settings.is_hosted is set, oauth_config.token_management_enabled is false, or oauth_config.is_enterprise_managed_auth_supported is true.
   */
  org_deploy_enabled?: boolean;
  /**
   * A boolean that specifies whether or not Socket Mode is enabled.
   */
  socket_mode_enabled?: boolean;
  /**
   * A boolean that indicates if the app is hosted by Slack.
   */
  is_hosted?: boolean;
  /**
   * A boolean that specifies whether or not token rotation is enabled.
   */
  token_rotation_enabled?: boolean;
  siws_links?: AppManifestsV1SettingsSiwsLinks;
  hermes_app_type?: string;
  /**
   * A string that indicates the runtime of any functions declared in the manifest. Possible values are remote for a self-hosted app or slack for an app built with the Deno Slack SDK.
   */
  function_runtime?: string;
  /**
   * A boolean that specifies whether or not MCP is enabled for the app.
   */
  is_mcp_enabled?: boolean;
}
/**
 * A subgroup of settings that describe Events API configuration for the app.
 */
export interface AppManifestsV1SettingsEventSubscriptions {
  /**
   * A string containing the full https URL that acts as the Events API request URL. If set, you'll need to manually verify the Request URL in the App Manifest section of your app's settings. Maximum length is 3500 characters.
   */
  request_url?: string;
  /**
   * An array of strings matching the event types you want the app to subscribe to on behalf of authorized users. A maximum of 100 event types can be used.
   *
   * @maxItems 100
   */
  user_events?: AppManifestsV1SettingsEventSubscriptionsEvent[];
  /**
   * An array of strings matching the event types you want the app to subscribe to. A maximum of 100 event types can be used.
   *
   * @maxItems 100
   */
  bot_events?: AppManifestsV1SettingsEventSubscriptionsEvent[];
  /**
   * An array of objects that contain two required properties: a string app_id and a string event_type. A maximum of 20 subscriptions can be included in this array, and each event_type has a maximum length of 50 characters.
   */
  metadata_subscriptions?:
    | [
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ]
    | [
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        },
        {
          app_id: string;
          event_type: string;
        }
      ];
}
/**
 * An object with a single boolean property, incoming_webhooks_enabled. Manifest validation accepts this field, but it has no effect: it doesn't turn on incoming webhooks, and it isn't included when the manifest is exported. Turn on incoming webhooks in your app settings instead.
 */
export interface AppManifestsV1SettingsIncomingWebhooks {
  incoming_webhooks_enabled?: boolean;
}
/**
 * A subgroup of settings that describe interactivity configuration for the app.
 */
export interface AppManifestsV1SettingsInteractivity {
  /**
   * A boolean that specifies whether or not interactivity features are enabled.
   */
  is_enabled: boolean;
  /**
   * A string containing the full https URL that acts as the interactive Request URL. Maximum length is 3500 characters.
   */
  request_url?: string;
  /**
   * A string containing the full https URL that acts as the interactive Options Load URL. Maximum length is 3500 characters.
   */
  message_menu_options_url?: string;
}
/**
 * A subgroup of settings that describe how a managed app installs. Only the manager app can set them, with its user or bot token, and the app's users can't change or remove them.
 */
export interface AppManifestsV1SettingsManagedAppSettings {
  /**
   * A string containing the full https URL of the managed app's page on the platform that manages it. Slack shows it on the app's settings banner and app card, to send users back to that platform.
   */
  external_app_management_url?: string;
  /**
   * A boolean that specifies whether or not the managed app's install buttons are hidden on its app settings page. When true, Slack also hides the app's tokens and credentials and makes its redirect URLs read-only. Refer to managed app settings for details.
   */
  is_install_from_slack_disabled?: boolean;
}
/**
 * An object that indicates the use of SIWS Links.
 */
export interface AppManifestsV1SettingsSiwsLinks {
  /**
   * A string that follows the pattern ^https:\/\/ and indicates the URI. Maximum length is 3500 characters.
   */
  initiate_uri?: string;
}
/**
 * Make functionality of your app reusable. Max 250.
 */
export interface AppManifestsV1HermesFunctions {
  [k: string]:
    | {
        title: string;
        description: string;
        /**
         * @default {"requires":"default"}
         */
        input_parameters: AppManifestsV1HermesTypes;
        /**
         * @default {"requires":"default"}
         */
        output_parameters: AppManifestsV1HermesTypes;
      }
    | undefined;
}
/**
 * Declare the types the app provides, keyed by type name. Max 50 types, and each type name has a maximum length of 100 characters.
 */
export interface AppManifestsV1HermesTypes {
  [k: string]: AppManifestsV1HermesTypesType | undefined;
}
export interface AppManifestsV1HermesTypesType {
  /**
   * Slack  primitive type
   *
   * String type.
   */
  type: string;
  /**
   * String title of the type.
   */
  title?: string;
  /**
   * String description of the type.
   */
  description?: string;
  /**
   * Boolean indicating if the type is required.
   */
  is_required?: boolean;
  /**
   * Boolean indicating if the type is hidden.
   */
  is_hidden?: boolean;
  /**
   * String hint for the type.
   */
  hint?: string;
  [k: string]: unknown | undefined;
}
/**
 * Declare the workflow the app provides. Max 100.
 */
export interface AppManifestsV1HermesWorkflows {
  [k: string]:
    | {
        title: string;
        description: string;
        /**
         * @default {"requires":"default"}
         */
        input_parameters?: AppManifestsV1HermesTypes;
        steps: {
          id: string;
          function_id: string;
          /**
           * @default {"requires":"default"}
           */
          inputs: {
            /**
             * This interface was referenced by `AppManifestsV1HermesWorkflows`'s JSON-Schema definition
             * via the `patternProperty` "^.+$".
             */
            [k: string]:
              | number
              | string
              | boolean
              | {
                  [k: string]: unknown | undefined;
                }
              | unknown[]
              | undefined;
          };
        }[];
        suggested_triggers?: {
          name?: string;
          description?: string;
          type: string;
          /**
           * @default {"requires":"default"}
           */
          inputs: SlackFunctionsParameterValueTemplates;
        }[];
      }
    | undefined;
}
/**
 * A mapping of parameter names to template objects
 */
export interface SlackFunctionsParameterValueTemplates {
  [k: string]: SlackFunctionsValueTemplate | undefined;
}
/**
 * An object describing how to render a value at runtime
 *
 * This interface was referenced by `SlackFunctionsParameterValueTemplates`'s JSON-Schema definition
 * via the `patternProperty` "^.+$".
 */
export interface SlackFunctionsValueTemplate {
  value:
    | number
    | string
    | boolean
    | {
        [k: string]: unknown | undefined;
      }
    | unknown[]
    | null;
  initial_value?:
    | number
    | string
    | boolean
    | {
        [k: string]: unknown | undefined;
      }
    | unknown[]
    | null;
  /**
   * @default false
   */
  locked?: boolean;
  /**
   * @default false
   */
  hidden?: boolean;
}
/**
 * Declares the datastores used by the app. Max 10.
 */
export interface AppManifestsV1HermesDatastores {
  /**
   * This interface was referenced by `AppManifestsV1HermesDatastores`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]:
    | {
        primary_key: string;
        /**
         * A string that represents the time to live attribute. See Delete items automatically in the datastore documentation for more information.
         */
        time_to_live_attribute?: string;
        attributes: {
          /**
           * This interface was referenced by `AppManifestsV1HermesDatastores`'s JSON-Schema definition
           * via the `patternProperty` "^.+$".
           */
          [k: string]:
            | {
                type: string;
                items?: {
                  type: string;
                  [k: string]: unknown | undefined;
                };
                properties?: {
                  [k: string]: unknown | undefined;
                };
                [k: string]: unknown | undefined;
              }
            | undefined;
        };
      }
    | undefined;
}
/**
 * Declare the message metadata events the app can send, keyed by event_type (max 50 events, and each event_type has a maximum length of 100 characters). Each value is either an object or a reference to a custom type, set by its type property. When the app sends message metadata with a declared event_type, Slack validates the event_payload against it. Requires settings.org_deploy_enabled to be true.
 */
export interface ManifestSchema100AppManifestsV1HermesMetadataEvents {
  [k: string]: ManifestSchema100AppManifestsV1HermesMetadataEventsEvent | undefined;
}
export interface ManifestSchema100AppManifestsV1HermesMetadataEventsEvent {
  /**
   * Either the string object, to declare the event's fields inline with the other properties in this table, or a reference to a custom type that adheres to the pattern ^(?!slack)(\w*#)\/(\w+)\/(\w+)$, such as #/types/incident.
   */
  type: string;
  /**
   * The string title of the event.
   */
  title?: string;
  /**
   * The string description of the event.
   */
  description?: string;
  /**
   * A default value. If type is object, an object of up to 50 properties. If type is a reference, one of the following: string, number, integer, boolean, object, array.
   */
  default?: unknown;
  /**
   * An array of examples; max 10. If type is object, each item is an object of up to 50 properties. If type is a reference, each item can be one of the following: string, number, integer, boolean, object, array.
   */
  examples?:
    | []
    | [unknown]
    | [unknown, unknown]
    | [unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown];
  /**
   * A boolean indicating if the event is nullable.
   */
  nullable?: boolean;
  /**
   * A boolean indicating if the event is required.
   */
  is_required?: boolean;
  /**
   * A boolean indicating if the event is hidden.
   */
  is_hidden?: boolean;
  /**
   * A string hint for the event.
   */
  hint?: string;
  /**
   * An array of the names of required properties. Only if type is object.
   */
  required?: string[];
  /**
   * A boolean that indicates if there are additional properties. Only if type is object.
   */
  additionalProperties?: boolean;
  /**
   * An object of properties, max 50, of the following: reference, channel_id, user_id, user_email, user_permission, usergroup_id, timestamp, string, integer, number, user_context, interactivity, boolean, array, oauth2, rich_text, expanded_rich_text, blocks, date, form_input_object, form_input, message_context, message_ts, list_id, canvas_id, canvas_template_id, channel_canvas_id, currency, team_id. Only if type is object.
   */
  properties?: {
    [k: string]:
      | {
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * An array of enum choices. Only if type is object.
   */
  choices?: {
    /**
     * One of the following: string, number, object, array of blocks.
     */
    value:
      | string
      | number
      | {
          [k: string]: unknown | undefined;
        }
      | unknown[];
    /**
     * String title.
     */
    title: string;
    /**
     * String description.
     */
    description?: string;
    /**
     * Boolean flag indicating if the choice is hidden.
     */
    is_hidden?: boolean;
    /**
     * A string hint.
     */
    hint?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * A render condition object. Only if type is object.
   */
  render_condition?: {
    /**
     * A string logical operator which acts on the conditions.
     */
    operator: string;
    /**
     * Specifies whether the parameter is required, if render conditions evaluate to true.
     */
    is_required?: boolean;
    /**
     * An array of conditions which specify if the field should be rendered or not.
     */
    conditions: {
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Declares the OAuth configuration used by the app. Contains a single oauth2 object.
 */
export interface AppManifestsV1HermesThirdPartyAuthProviders {
  /**
   * @default {"requires":"default"}
   */
  oauth2?: AppManifestsV1HermesThirdPartyAuthProvidersOauth2;
}
/**
 * A map of OAuth 2.0 providers, keyed by a provider key of your choosing. The provider key is how other parts of the manifest refer to the provider, such as mcp_servers.<server_key>.auth_provider_key.
 */
export interface AppManifestsV1HermesThirdPartyAuthProvidersOauth2 {
  [k: string]:
    | {
        provider_type: 'CUSTOM' | 'SLACK_PROVIDED';
        options:
          | {
              client_id: string;
              scope: string[];
              authorization_url?: never;
              authorization_url_extras?: never;
              identity_config?: never;
              provider_name?: never;
              scope_groups?: never;
              token_url?: never;
              token_url_config?: never;
              use_app_aware_redirect_callback?: never;
              use_pkce?: never;
            }
          | {
              client_id: string;
              provider_name: string;
              authorization_url: string;
              token_url: string;
              scope: string[];
              /**
               * A map of named scope groups. Each group is an object with a required scope array of unique scope strings.
               */
              scope_groups?: {
                /**
                 * This interface was referenced by `AppManifestsV1HermesThirdPartyAuthProvidersOauth2`'s JSON-Schema definition
                 * via the `patternProperty` "^.+".
                 */
                [k: string]:
                  | {
                      scope: string[];
                      [k: string]: unknown | undefined;
                    }
                  | undefined;
              };
              authorization_url_extras?: {
                [k: string]: unknown | undefined;
              };
              identity_config: {
                url: string;
                account_identifier: string;
                headers?: {
                  [k: string]: unknown | undefined;
                };
                /**
                 * An object of the request body.
                 */
                body?: {
                  [k: string]: unknown | undefined;
                };
                /**
                 * Can be either GET or POST.
                 */
                http_method_type?: 'GET' | 'POST';
              } | null;
              /**
               * Boolean flag indicating if this provider uses PKCE.
               */
              use_pkce?: boolean;
              /**
               * Boolean flag indicating if the redirect URI for this provider's OAuth 2.0 flow is built from the app ID and the provider.
               */
              use_app_aware_redirect_callback?: boolean;
              /**
               * An object with one boolean value, use_basic_auth_scheme.
               */
              token_url_config?: {
                /**
                 * Set to true if your token endpoint expects client_secret_basic; false for client_secret_post.
                 */
                use_basic_auth_scheme?: boolean;
              };
            };
      }
    | undefined;
}
/**
 * Compliance certifications for GovSlack.
 */
export interface AppManifestsV1ComplianceCertifications {
  /**
   * String; FedRAMP certification. One of None, Customer Responsibility, Low, Moderate, or High.
   */
  fedramp_authorization?: 'None' | 'Customer Responsibility' | 'Low' | 'Moderate' | 'High';
  /**
   * String; Department of Defense (DoD) Cloud Computing Security Requirements Guide (SRG) impact level. One of None, Customer Responsibility, IL2, IL4, IL5, or IL6.
   */
  dod_srg_ilx?: 'None' | 'Customer Responsibility' | 'IL2' | 'IL4' | 'IL5' | 'IL6';
  /**
   * String; ITAR compliance. One of Yes, No, or Customer Responsibility.
   */
  itar_compliant?: 'Yes' | 'No' | 'Customer Responsibility';
}
/**
 * Declares the MCP servers used by the app, keyed by a server key of 1 to 25 characters. A server key can contain only letters, digits, spaces, underscores (_), and hyphens (-), so a key such as foo.bar is rejected. Maximum of 30 servers.
 */
export interface AppManifestsV1McpServers {
  /**
   * This interface was referenced by `AppManifestsV1McpServers`'s JSON-Schema definition
   * via the `patternProperty` "^[a-zA-Z0-9\s_-]{1,25}$".
   */
  [k: string]:
    | {
        /**
         * A string containing the URL of the MCP server. Maximum length is 500 characters.
         */
        url: string;
        /**
         * An object of HTTP headers to send with requests to the MCP server.
         */
        headers?: {
          /**
           * This interface was referenced by `AppManifestsV1McpServers`'s JSON-Schema definition
           * via the `patternProperty` "^.+$".
           */
          [k: string]: string | undefined;
        };
        /**
         * A string referencing the key of an external auth provider to use for authentication. Maximum length is 255 characters.
         */
        auth_provider_key?: string;
        /**
         * A string specifying the authentication type. Possible values are dynamic_client_registration, no_auth, manual_auth, or slack_identity_auth.
         */
        auth_type: 'dynamic_client_registration' | 'no_auth' | 'manual_auth' | 'slack_identity_auth';
        /**
         * A string with a short description of what the MCP server lets Slackbot do. Maximum length is 80 characters.
         */
        description?: string;
        /**
         * A string containing an emoji to display as the icon for the MCP server, such as :robot_face:. Maximum length is 100 characters.
         */
        icon_emoji?: string;
      }
    | undefined;
}
/**
 * Describes core app information and functionality.
 */
export interface ManifestSchema200AppManifest {
  $schema?: string;
  _metadata?: ManifestSchema200AppManifestsMetadata;
  app_directory?: AppManifestsV1AppDirectorySchema;
  display_information: ManifestSchema200AppManifestsV1DisplayInformationSchema;
  features?: ManifestSchema200AppManifestsV1FeaturesSchema;
  oauth_config?: AppManifestsV1OauthConfigSchema;
  settings?: AppManifestsV1SettingsSchema;
  functions?: AppManifestsV2HermesFunctions;
  workflows?: AppManifestsV2HermesWorkflows;
  datastores?: AppManifestsV1HermesDatastores;
  outgoing_domains?: AppManifestsV1HermesOutgoingDomains;
  /**
   * @default {"your_type_name":{"type":"string"}}
   */
  types?: AppManifestsV1HermesTypes;
  events?: ManifestSchema200AppManifestsV1HermesMetadataEvents;
  external_auth_providers?: AppManifestsV2HermesThirdPartyAuthProviders;
  compliance?: AppManifestsV2ComplianceCertifications;
  mcp_servers?: AppManifestsV1McpServers;
}
/**
 * A group of settings that describe the manifest
 */
export interface ManifestSchema200AppManifestsMetadata {
  schema_version?: number;
  min_version?: number;
  /**
   * An integer that specifies the major version of the manifest schema to target.
   */
  major_version?: number;
  /**
   * An integer that specifies the minor version of the manifest schema to target.
   */
  minor_version?: number;
}
/**
 * A group of settings that describe parts of an app's appearance within Slack. If you're distributing the app via the App Directory, read our listing guidelines to pick the best values for these settings
 */
export interface ManifestSchema200AppManifestsV1DisplayInformationSchema {
  /**
   * A string of the name of the app. Maximum length is 35 characters.
   */
  name: string;
  /**
   * A string with a short description of the app for display to users. Maximum length is 140 characters.
   */
  description?: string;
  /**
   * A string containing a hex color value (including the hex sign) that specifies the background color used on hovercards that display information about your app. Can be 3-digit (#000) or 6-digit (#000000) hex values. Once an app has set a background color value, it cannot be removed, only updated.
   */
  background_color?: string;
  /**
   * A string with a longer version of the description of the app. Maximum length is 4000 characters.
   */
  long_description?: string;
}
/**
 * A group of settings corresponding to the Features section of the app config pages.
 */
export interface ManifestSchema200AppManifestsV1FeaturesSchema {
  app_home?: ManifestSchema200AppManifestsV1FeaturesAppHome;
  bot_user?: ManifestSchema200AppManifestsV1FeaturesBotUser;
  functions?: AppManifestsV1FeaturesFunctions;
  shortcuts?: ManifestSchema200AppManifestsV1FeaturesShortcuts;
  slash_commands?: ManifestSchema200AppManifestsV1FeaturesSlashCommands;
  workflow_steps?: ManifestSchema200AppManifestsV1FeaturesWorkflowSteps;
  /**
   * An array of strings containing valid unfurl domains to register. A maximum of 5 unfurl domains can be included in this array. Please consult the unfurl docs for a list of domain requirements.
   */
  unfurl_domains?: AppManifestsV1FeaturesUnfurlDomains;
  assistant_view?: AppManifestsV1FeaturesAssistantView;
  agent_view?: AppManifestsV1FeaturesAgentView;
  code_channels?: AppManifestsV1FeaturesCodeChannels;
  user_connections?: AppManifestsV1FeaturesUserConnections;
  rich_previews?: AppManifestsV1FeaturesRichPreviews;
  search?: AppManifestsV1FeaturesSearch;
}
/**
 * A subgroup of settings that describe App Home configuration.
 */
export interface ManifestSchema200AppManifestsV1FeaturesAppHome {
  /**
   * A boolean that specifies whether or not the Tasks tab is enabled for all installs of your agent. The Tasks tab requires the Agent messaging experience. The Tasks tab is on by default, and is only turned off if explicitly set to false.
   */
  agent_tasks_enabled?: boolean;
  /**
   * A boolean that specifies whether or not the Home tab is enabled.
   */
  home_tab_enabled?: boolean;
  /**
   * A boolean that specifies whether or not the Messages tab in your App Home is enabled.
   */
  messages_tab_enabled?: boolean;
  /**
   * A boolean that specifies whether or not the users can send messages to your app in the Messages tab of your App Home.
   */
  messages_tab_read_only_enabled?: boolean;
}
/**
 * A subgroup of settings that describe bot user configuration.
 */
export interface ManifestSchema200AppManifestsV1FeaturesBotUser {
  /**
   * A string containing the display name of the bot user. Maximum length is 80 characters.
   */
  display_name: string;
  /**
   * A boolean that specifies whether or not the bot user will always appear to be online.
   */
  always_online?: boolean;
}
/**
 * Make functionality of your app reusable. Max 250.
 */
export interface AppManifestsV2HermesFunctions {
  [k: string]:
    | {
        title: string;
        description: string;
        input_parameters: {
          /**
           * @default {"your_type_name":{"type":"string"}}
           */
          properties: AppManifestsV1HermesTypes;
          required?: string[];
          [k: string]: unknown | undefined;
        };
        output_parameters: {
          /**
           * @default {"your_type_name":{"type":"string"}}
           */
          properties: AppManifestsV1HermesTypes;
          required?: string[];
          [k: string]: unknown | undefined;
        };
      }
    | undefined;
}
/**
 * Declare the workflow the app provides. Max 100.
 */
export interface AppManifestsV2HermesWorkflows {
  [k: string]:
    | {
        title: string;
        description: string;
        input_parameters?: {
          /**
           * @default {"your_type_name":{"type":"string"}}
           */
          properties: AppManifestsV1HermesTypes;
          required?: string[];
          [k: string]: unknown | undefined;
        };
        steps: AppManifestsV2HermesStep[];
        suggested_triggers?: {
          name?: string;
          description?: string;
          type: string;
          /**
           * @default {"your_input":{"value":{"type":"integer"}}}
           */
          inputs: SlackFunctionsParameterValueTemplates;
        }[];
      }
    | undefined;
}
/**
 * Declare a workflow step
 */
export interface AppManifestsV2HermesStep {
  id: string;
  function_id: string;
  /**
   * @default {"your_input":"string"}
   */
  inputs: {
    /**
     * This interface was referenced by `AppManifestsV2HermesStep`'s JSON-Schema definition
     * via the `patternProperty` "^.+$".
     */
    [k: string]:
      | string
      | {
          [k: string]: unknown | undefined;
        }
      | unknown[]
      | number
      | boolean
      | undefined;
  };
  type?: 'function' | 'switch' | 'case';
}
/**
 * Declare the message metadata events the app can send, keyed by event_type (max 50 events, and each event_type has a maximum length of 100 characters). Each value is either an object or a reference to a custom type, set by its type property. When the app sends message metadata with a declared event_type, Slack validates the event_payload against it. Requires settings.org_deploy_enabled to be true.
 */
export interface ManifestSchema200AppManifestsV1HermesMetadataEvents {
  [k: string]: ManifestSchema200AppManifestsV1HermesMetadataEventsEvent | undefined;
}
export interface ManifestSchema200AppManifestsV1HermesMetadataEventsEvent {
  /**
   * Either the string object, to declare the event's fields inline with the other properties in this table, or a reference to a custom type that adheres to the pattern ^(?!slack)(\w*#)\/(\w+)\/(\w+)$, such as #/types/incident.
   */
  type: string;
  /**
   * The string title of the event.
   */
  title?: string;
  /**
   * The string description of the event.
   */
  description?: string;
  /**
   * A default value. If type is object, an object of up to 50 properties. If type is a reference, one of the following: string, number, integer, boolean, object, array.
   */
  default?: unknown;
  /**
   * An array of examples; max 10. If type is object, each item is an object of up to 50 properties. If type is a reference, each item can be one of the following: string, number, integer, boolean, object, array.
   */
  examples?:
    | []
    | [unknown]
    | [unknown, unknown]
    | [unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown]
    | [unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown, unknown];
  /**
   * A boolean indicating if the event is nullable.
   */
  nullable?: boolean;
  /**
   * A boolean indicating if the event is required.
   */
  is_required?: boolean;
  /**
   * A boolean indicating if the event is hidden.
   */
  is_hidden?: boolean;
  /**
   * A string hint for the event.
   */
  hint?: string;
  /**
   * An array of the names of required properties. Only if type is object.
   */
  required?: string[];
  /**
   * A boolean that indicates if there are additional properties. Only if type is object.
   */
  additionalProperties?: boolean;
  /**
   * An object of properties, max 50, of the following: reference, channel_id, user_id, user_email, user_permission, usergroup_id, timestamp, string, integer, number, user_context, interactivity, boolean, array, oauth2, rich_text, expanded_rich_text, blocks, date, form_input_object, form_input, message_context, message_ts, list_id, canvas_id, canvas_template_id, channel_canvas_id, currency, team_id. Only if type is object.
   */
  properties?: {
    [k: string]:
      | {
          [k: string]: unknown | undefined;
        }
      | undefined;
  };
  /**
   * An array of enum choices. Only if type is object.
   */
  choices?: {
    /**
     * One of the following: string, number, object.
     */
    value:
      | string
      | number
      | {
          [k: string]: unknown | undefined;
        };
    /**
     * String title.
     */
    title: string;
    /**
     * String description.
     */
    description?: string;
    /**
     * Boolean flag indicating if the choice is hidden.
     */
    is_hidden?: boolean;
    /**
     * A string hint.
     */
    hint?: string;
    [k: string]: unknown | undefined;
  }[];
  /**
   * A render condition object. Only if type is object.
   */
  render_condition?: {
    /**
     * A string logical operator which acts on the conditions.
     */
    operator: string;
    /**
     * Specifies whether the parameter is required, if render conditions evaluate to true.
     */
    is_required?: boolean;
    /**
     * An array of conditions which specify if the field should be rendered or not.
     */
    conditions: {
      [k: string]: unknown | undefined;
    }[];
    [k: string]: unknown | undefined;
  };
  [k: string]: unknown | undefined;
}
/**
 * Declares the OAuth configuration used by the app. Contains a single oauth2 object.
 */
export interface AppManifestsV2HermesThirdPartyAuthProviders {
  /**
   * @default {"your_oauth2_id":{"provider_type":"CUSTOM","options":{"client_id":"Your Client ID","scope":[]}}}
   */
  oauth2?: AppManifestsV2HermesThirdPartyAuthProvidersOauth2;
}
/**
 * A map of OAuth 2.0 providers, keyed by a provider key of your choosing. The provider key is how other parts of the manifest refer to the provider, such as mcp_servers.<server_key>.auth_provider_key.
 */
export interface AppManifestsV2HermesThirdPartyAuthProvidersOauth2 {
  [k: string]:
    | {
        provider_type: 'CUSTOM' | 'SLACK_PROVIDED';
        options:
          | {
              client_id: string;
              scope: string[];
              authorization_url?: never;
              authorization_url_extras?: never;
              identity_config?: never;
              provider_name?: never;
              scope_groups?: never;
              token_url?: never;
              token_url_config?: never;
              use_app_aware_redirect_callback?: never;
              use_pkce?: never;
            }
          | {
              client_id: string;
              provider_name: string;
              authorization_url: string;
              token_url: string;
              scope: string[];
              /**
               * A map of named scope groups. Each group is an object with a required scope array of unique scope strings.
               */
              scope_groups?: {
                /**
                 * This interface was referenced by `AppManifestsV2HermesThirdPartyAuthProvidersOauth2`'s JSON-Schema definition
                 * via the `patternProperty` "^.+".
                 */
                [k: string]:
                  | {
                      scope: string[];
                      [k: string]: unknown | undefined;
                    }
                  | undefined;
              };
              authorization_url_extras?: {
                [k: string]: unknown | undefined;
              };
              identity_config: {
                url: string;
                account_identifier: string;
                headers?: {
                  [k: string]: unknown | undefined;
                };
                /**
                 * An object of the request body.
                 */
                body?: {
                  [k: string]: unknown | undefined;
                };
                /**
                 * Can be either GET or POST.
                 */
                http_method_type?: 'GET' | 'POST';
              } | null;
              /**
               * Boolean flag indicating if this provider uses PKCE.
               */
              use_pkce?: boolean;
              /**
               * Boolean flag indicating if the redirect URI for this provider's OAuth 2.0 flow is built from the app ID and the provider.
               */
              use_app_aware_redirect_callback?: boolean;
              /**
               * An object with one boolean value, use_basic_auth_scheme.
               */
              token_url_config?: {
                /**
                 * Set to true if your token endpoint expects client_secret_basic; false for client_secret_post.
                 */
                use_basic_auth_scheme?: boolean;
              };
            };
      }
    | undefined;
}
/**
 * Compliance certifications for GovSlack.
 */
export interface AppManifestsV2ComplianceCertifications {
  /**
   * String; FedRAMP certification. One of None, Customer Responsibility, Low, Moderate, or High.
   */
  fedramp_authorization?: 'None' | 'Customer Responsibility' | 'Low' | 'Moderate' | 'High';
  /**
   * String; Department of Defense (DoD) Cloud Computing Security Requirements Guide (SRG) impact level. One of None, Customer Responsibility, IL2, IL4, IL5, or IL6.
   */
  dod_srg_ilx?: 'None' | 'Customer Responsibility' | 'IL2' | 'IL4' | 'IL5' | 'IL6';
  /**
   * String; ITAR compliance. One of Yes, No, or Customer Responsibility.
   */
  itar_compliant?: 'Yes' | 'No' | 'Customer Responsibility';
}

export type ManifestSchema100AppManifestsV1FeaturesShortcutsItem = {
  name: string;
  type: 'message' | 'global';
  callback_id: string;
  description: string;
};
export type ManifestSchema200AppManifestsV1FeaturesShortcutsItem = {
  /**
   * A string containing the name of the shortcut.
   */
  name: string;
  /**
   * A string containing one of message or global. This specifies which type of shortcut is being described.
   */
  type: 'message' | 'global';
  /**
   * A string containing the callback_id of this shortcut. Maximum length is 255 characters.
   */
  callback_id: string;
  /**
   * A string containing a short description of this shortcut. Maximum length is 150 characters.
   */
  description: string;
};
export type ManifestSchema200AppManifestsV1FeaturesWorkflowStepsItem = {
  /**
   * A string containing the name of the workflow step. Maximum length of 50 characters.
   */
  name: string;
  /**
   * A string containing the callback_id of the workflow step. Maximum length of 50 characters.
   */
  callback_id: string;
};
export type AppManifestsV1FeaturesAgentViewSuggestedPromptsItem = {
  /**
   * The prompt title.
   */
  title: string;
  /**
   * The prompt content.
   */
  message: string;
};
export type AppManifestsV1FeaturesAssistantViewSuggestedPromptsItem = {
  /**
   * The prompt title.
   */
  title: string;
  /**
   * The prompt content.
   */
  message: string;
};
