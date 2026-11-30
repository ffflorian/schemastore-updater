/* eslint-disable */

export type SlackAppManifest =
  | ({
      _metadata: {
        major_version: 1;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    } & AppManifest)
  | ({
      _metadata: {
        major_version: 2;
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    } & AppManifest1)
  | ({
      _metadata: {
        [k: string]: unknown | undefined;
      };
      [k: string]: unknown | undefined;
    } & AppManifest)
  | AppManifest;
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
 * @minItems 0
 * @maxItems 50
 */
export type AppManifestsV1FeaturesFunctions = {
  title: string;
  description: string;
  callback_id: string;
  /**
   * @minItems 0
   * @maxItems 20
   */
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
  /**
   * @minItems 0
   * @maxItems 20
   */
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
 *
 * @minItems 1
 * @maxItems 10
 */
export type AppManifestsV1FeaturesShortcuts =
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ]
  | [
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      },
      {
        name: string;
        type: 'message' | 'global';
        callback_id: string;
        description: string;
      }
    ];
/**
 * Allow users to interact with your app through the message composer.
 *
 * @minItems 1
 * @maxItems 50
 */
export type AppManifestsV1FeaturesSlashCommands = [
  {
    command: string;
    url?: string;
    description: string;
    usage_hint?: string;
    should_escape?: boolean;
  },
  ...{
    command: string;
    url?: string;
    description: string;
    usage_hint?: string;
    should_escape?: boolean;
  }[]
];
/**
 * Allow Workflows to connect to your app.
 *
 * @minItems 1
 * @maxItems 10
 */
export type AppManifestsV1FeaturesWorkflowSteps =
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
 *
 * @minItems 1
 * @maxItems 5
 */
export type AppManifestsV1FeaturesUnfurlDomains =
  | [string]
  | [string, string]
  | [string, string, string]
  | [string, string, string, string]
  | [string, string, string, string, string];
/**
 * @maxItems 1000
 */
export type AppManifestsV1OauthConfigRedirectUrls = string[];
/**
 * @minItems 1
 * @maxItems 50
 */
export type AppManifestsV1SettingsAllowedIpAddressRanges = [string, ...string[]];
export type SlackPrimitiveType = string;
/**
 * Allowed Egress Domains for the Hosted App
 *
 * @minItems 0
 * @maxItems 10
 */
export type AppManifestsV1HermesOutgoingDomains =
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
  | [string, string, string, string, string, string, string, string, string, string];
export type SlackPrimitiveType1 =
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
 * Describes core app information and functionality.
 */
export interface AppManifest {
  $schema?: string;
  _metadata?: AppManifestsMetadata;
  app_directory?: AppManifestsV1AppDirectorySchema;
  display_information: AppManifestsV1DisplayInformationSchema;
  features?: AppManifestsV1FeaturesSchema;
  oauth_config?: AppManifestsV1OauthConfigSchema;
  settings?: AppManifestsV1SettingsSchema;
  functions?: AppManifestsV1HermesFunctions;
  workflows?: AppManifestsV1HermesWorkflows;
  datastores?: AppManifestsV1HermesDatastores;
  outgoing_domains?: AppManifestsV1HermesOutgoingDomains;
  types?: AppManifestsV1HermesTypes;
  external_auth_providers?: AppManifestsV1HermesThirdPartyAuthProviders;
  mcp_servers?: AppManifestsV1McpServers;
}
export interface AppManifestsMetadata {
  schema_version?: number;
  min_version?: number;
  major_version?: number;
  minor_version?: number;
}
/**
 * Information displayed in the App Directory.
 */
export interface AppManifestsV1AppDirectorySchema {
  /**
   * @maxItems 3
   */
  app_directory_categories?: [] | [string] | [string, string] | [string, string, string];
  use_direct_install?: boolean;
  direct_install_url?: string;
  installation_landing_page: string;
  privacy_policy_url: string;
  support_url: string;
  support_email: string;
  /**
   * @minItems 1
   * @maxItems 50
   */
  supported_languages: [string, ...string[]];
  pricing: string;
}
/**
 * Information displayed for an app.
 */
export interface AppManifestsV1DisplayInformationSchema {
  name: string;
  description?: string;
  background_color?: string;
  long_description?: string;
}
/**
 * Key app features driving interactivity and functionality.
 */
export interface AppManifestsV1FeaturesSchema {
  app_home?: AppManifestsV1FeaturesAppHome;
  bot_user?: AppManifestsV1FeaturesBotUser;
  functions?: AppManifestsV1FeaturesFunctions;
  shortcuts?: AppManifestsV1FeaturesShortcuts;
  slash_commands?: AppManifestsV1FeaturesSlashCommands;
  workflow_steps?: AppManifestsV1FeaturesWorkflowSteps;
  unfurl_domains?: AppManifestsV1FeaturesUnfurlDomains;
  assistant_view?: AppManifestsV1FeaturesAssistantView;
  agent_view?: AppManifestsV1FeaturesAgentView;
  code_channels?: AppManifestsV1FeaturesCodeChannels;
}
/**
 * App Home settings.
 */
export interface AppManifestsV1FeaturesAppHome {
  home_tab_enabled?: boolean;
  messages_tab_enabled?: boolean;
  messages_tab_read_only_enabled?: boolean;
}
/**
 * App bot user settings.
 */
export interface AppManifestsV1FeaturesBotUser {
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
   * A string that describes the app assistant.
   */
  assistant_description: string;
  /**
   * An array of pre-written prompts designed to guide users when interacting with the app assistant.
   */
  suggested_prompts?: {
    /**
     * The prompt title.
     */
    title: string;
    /**
     * The prompt content.
     */
    message: string;
  }[];
}
/**
 * Settings related to agent view for apps using agent features.
 */
export interface AppManifestsV1FeaturesAgentView {
  /**
   * A description specific to the agent, used to communicate to end users what agent functionality the app provides.
   */
  agent_description?: string;
  /**
   * An array of pre-written prompts designed to guide users when interacting with the agent.
   *
   * @maxItems 4
   */
  suggested_prompts?:
    | []
    | [
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        }
      ]
    | [
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        },
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        }
      ]
    | [
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        },
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        },
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        }
      ]
    | [
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        },
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        },
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        },
        {
          /**
           * The prompt title.
           */
          title: string;
          /**
           * The prompt content.
           */
          message: string;
        }
      ];
  /**
   * Quick actions surfaced in the agent UI.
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
 * Settings for apps that create code channels: dedicated channels where an agent collaborates with a user on a task.
 */
export interface AppManifestsV1FeaturesCodeChannels {
  /**
   * A boolean that specifies whether or not code channels are enabled for the app.
   */
  enabled?: boolean;
  /**
   * The URL where Slack delivers invocations of the agent's runtime-registered code channel slash commands. Must be an http:// or https:// URL, at most 3000 characters. Not required for Socket Mode or hosted apps.
   */
  slash_command_url?: string;
}
/**
 * OAuth information for app installs
 */
export interface AppManifestsV1OauthConfigSchema {
  redirect_urls?: AppManifestsV1OauthConfigRedirectUrls;
  scopes?: AppManifestsV1OauthConfigScopes;
  token_management_enabled?: boolean;
  pkce_enabled?: boolean;
}
export interface AppManifestsV1OauthConfigScopes {
  /**
   * @maxItems 255
   */
  user?: string[];
  /**
   * @maxItems 255
   */
  bot?: string[];
  /**
   * @maxItems 255
   */
  user_optional?: string[];
  /**
   * @maxItems 255
   */
  bot_optional?: string[];
}
export interface AppManifestsV1SettingsSchema {
  allowed_ip_address_ranges?: AppManifestsV1SettingsAllowedIpAddressRanges;
  app_level_token_rotation_enabled?: boolean;
  event_subscriptions?: AppManifestsV1SettingsEventSubscriptions;
  incoming_webhooks?: AppManifestsV1SettingsIncomingWebhooks;
  interactivity?: AppManifestsV1SettingsInteractivity;
  org_deploy_enabled?: boolean;
  socket_mode_enabled?: boolean;
  is_hosted?: boolean;
  token_rotation_enabled?: boolean;
  siws_links?: AppManifestsV1SettingsSiwsLinks;
  hermes_app_type?: string;
  function_runtime?: string;
  is_mcp_enabled?: boolean;
}
export interface AppManifestsV1SettingsEventSubscriptions {
  request_url?: string;
  /**
   * @maxItems 100
   */
  user_events?: string[];
  /**
   * @maxItems 100
   */
  bot_events?: string[];
  /**
   * @minItems 1
   * @maxItems 20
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
 * Incoming Webhooks settings
 */
export interface AppManifestsV1SettingsIncomingWebhooks {
  incoming_webhooks_enabled?: boolean;
}
export interface AppManifestsV1SettingsInteractivity {
  is_enabled: boolean;
  request_url?: string;
  message_menu_options_url?: string;
}
export interface AppManifestsV1SettingsSiwsLinks {
  initiate_uri?: string;
}
/**
 * Make functionality of your app reusable.
 */
export interface AppManifestsV1HermesFunctions {
  /**
   * This interface was referenced by `AppManifestsV1HermesFunctions`'s JSON-Schema definition
   * via the `patternProperty` ".*".
   */
  [k: string]:
    | {
        title: string;
        description: string;
        input_parameters: AppManifestsV1HermesTypes;
        output_parameters: AppManifestsV1HermesTypes;
      }
    | undefined;
}
/**
 * Declare the types the app provides
 */
export interface AppManifestsV1HermesTypes {
  [k: string]: AppManifestsV1HermesTypesType | undefined;
}
/**
 * This interface was referenced by `AppManifestsV1HermesTypes`'s JSON-Schema definition
 * via the `patternProperty` ".*".
 */
export interface AppManifestsV1HermesTypesType {
  type: SlackPrimitiveType;
  title?: string;
  description?: string;
  is_required?: boolean;
  is_hidden?: boolean;
  hint?: string;
  [k: string]: unknown | undefined;
}
/**
 * Declare the workflow functions the app provides.
 */
export interface AppManifestsV1HermesWorkflows {
  /**
   * This interface was referenced by `AppManifestsV1HermesWorkflows`'s JSON-Schema definition
   * via the `patternProperty` ".*".
   */
  [k: string]:
    | {
        title: string;
        description: string;
        input_parameters?: AppManifestsV1HermesTypes;
        steps: {
          id: string;
          function_id: string;
          inputs: {
            /**
             * This interface was referenced by `undefined`'s JSON-Schema definition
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
  locked?: boolean;
  hidden?: boolean;
}
/**
 * Declares the datastores used by the app.
 */
export interface AppManifestsV1HermesDatastores {
  /**
   * This interface was referenced by `AppManifestsV1HermesDatastores`'s JSON-Schema definition
   * via the `patternProperty` "^.+$".
   */
  [k: string]:
    | {
        primary_key: string;
        attributes: {
          /**
           * This interface was referenced by `undefined`'s JSON-Schema definition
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
 * Declares the oauth configurations used by the app.
 */
export interface AppManifestsV1HermesThirdPartyAuthProviders {
  oauth2?: AppManifestsV1HermesThirdPartyAuthProvidersOauth2;
}
/**
 * Declares the oauth configurations used by the app.
 */
export interface AppManifestsV1HermesThirdPartyAuthProvidersOauth2 {
  /**
   * This interface was referenced by `AppManifestsV1HermesThirdPartyAuthProvidersOauth2`'s JSON-Schema definition
   * via the `patternProperty` ".*".
   */
  [k: string]:
    | {
        provider_type: 'CUSTOM' | 'SLACK_PROVIDED';
        options:
          | {
              client_id: string;
              scope: string[];
            }
          | {
              client_id: string;
              provider_name: string;
              authorization_url: string;
              token_url: string;
              scope: string[];
              authorization_url_extras?: {
                [k: string]: unknown | undefined;
              };
              identity_config: {
                url: string;
                account_identifier: string;
                headers?: {
                  [k: string]: unknown | undefined;
                };
              };
              /**
               * Boolean flag indicating if this provider uses PKCE.
               */
              use_pkce?: boolean;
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
 * Declares the MCP servers used by the app. Maximum of 20 servers.
 */
export interface AppManifestsV1McpServers {
  /**
   * This interface was referenced by `AppManifestsV1McpServers`'s JSON-Schema definition
   * via the `patternProperty` ".*".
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
           * This interface was referenced by `undefined`'s JSON-Schema definition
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
      }
    | undefined;
}
/**
 * Describes core app information and functionality.
 */
export interface AppManifest1 {
  $schema?: string;
  _metadata?: AppManifestsMetadata;
  app_directory?: AppManifestsV1AppDirectorySchema;
  display_information: AppManifestsV1DisplayInformationSchema;
  features?: AppManifestsV1FeaturesSchema;
  oauth_config?: AppManifestsV1OauthConfigSchema;
  settings?: AppManifestsV1SettingsSchema;
  functions?: AppManifestsV2HermesFunctions;
  workflows?: AppManifestsV2HermesWorkflows;
  datastores?: AppManifestsV1HermesDatastores;
  outgoing_domains?: AppManifestsV1HermesOutgoingDomains;
  /**
   * Declare the types the app provides
   */
  types?: {
    [k: string]: AppManifestsV1HermesTypesType1 | undefined;
  };
  external_auth_providers?: AppManifestsV2HermesThirdPartyAuthProviders;
  mcp_servers?: AppManifestsV1McpServers;
}
/**
 * Make functionality of your app reusable.
 */
export interface AppManifestsV2HermesFunctions {
  /**
   * This interface was referenced by `AppManifestsV2HermesFunctions`'s JSON-Schema definition
   * via the `patternProperty` ".*".
   */
  [k: string]:
    | {
        title: string;
        description: string;
        input_parameters: {
          /**
           * Declare the types the app provides
           */
          properties: {
            [k: string]: AppManifestsV1HermesTypesType1 | undefined;
          };
          required?: string[];
          [k: string]: unknown | undefined;
        };
        output_parameters: {
          /**
           * Declare the types the app provides
           */
          properties: {
            [k: string]: AppManifestsV1HermesTypesType1 | undefined;
          };
          required?: string[];
          [k: string]: unknown | undefined;
        };
      }
    | undefined;
}
/**
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` ".*".
 */
export interface AppManifestsV1HermesTypesType1 {
  type: SlackPrimitiveType1;
  title?: string;
  description?: string;
  is_required?: boolean;
  is_hidden?: boolean;
  hint?: string;
  [k: string]: unknown | undefined;
}
/**
 * Declare the workflow functions the app provides.
 */
export interface AppManifestsV2HermesWorkflows {
  /**
   * This interface was referenced by `AppManifestsV2HermesWorkflows`'s JSON-Schema definition
   * via the `patternProperty` ".*".
   */
  [k: string]:
    | {
        title: string;
        description: string;
        input_parameters?: {
          /**
           * Declare the types the app provides
           */
          properties: {
            [k: string]: AppManifestsV1HermesTypesType1 | undefined;
          };
          required?: string[];
          [k: string]: unknown | undefined;
        };
        steps: AppManifestsV2HermesStep[];
        suggested_triggers?: {
          name?: string;
          description?: string;
          type: string;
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
  inputs: {
    /**
     * This interface was referenced by `undefined`'s JSON-Schema definition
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
  type?: 'function' | 'switch' | 'conditional';
}
/**
 * Declares the oauth configurations used by the app.
 */
export interface AppManifestsV2HermesThirdPartyAuthProviders {
  oauth2?: AppManifestsV2HermesThirdPartyAuthProvidersOauth2;
}
/**
 * Declares the oauth configurations used by the app.
 */
export interface AppManifestsV2HermesThirdPartyAuthProvidersOauth2 {
  /**
   * This interface was referenced by `AppManifestsV2HermesThirdPartyAuthProvidersOauth2`'s JSON-Schema definition
   * via the `patternProperty` ".*".
   */
  [k: string]:
    | {
        provider_type: 'CUSTOM' | 'SLACK_PROVIDED';
        options:
          | {
              client_id: string;
              scope: string[];
            }
          | {
              client_id: string;
              provider_name: string;
              authorization_url: string;
              token_url: string;
              scope: string[];
              authorization_url_extras?: {
                [k: string]: unknown | undefined;
              };
              identity_config: {
                url: string;
                account_identifier: string;
                headers?: {
                  [k: string]: unknown | undefined;
                };
              };
              /**
               * Boolean flag indicating if this provider uses PKCE.
               */
              use_pkce?: boolean;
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
