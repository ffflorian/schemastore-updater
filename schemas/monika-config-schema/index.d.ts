/* eslint-disable */

/**
 * The number of seconds to repeat the probe
 */
export type Interval = number;
/**
 * Monitor postgres readiness
 */
export type Postgres = (
  | {
      /**
       * URI connection
       *
       * Postgres uri connection configuration
       */
      uri: string;
      database?: never;
      host?: never;
      password?: never;
      port?: never;
      username?: never;
    }
  | {
      /**
       * Postgres host address to connect to
       *
       * @default "172.15.0.1"
       */
      host: string;
      /**
       * Postgres port to connect to
       *
       * @default 5432
       */
      port: number;
      /**
       * Name of the database
       *
       * @default ""
       */
      database: string;
      /**
       * Username with access to the database
       *
       * @default ""
       */
      username?: string;
      /**
       * User's database password
       *
       * @default ""
       */
      password?: string;
      [k: string]: unknown | undefined;
    }
)[];
/**
 * Monitor redis health
 */
export type Redis = (
  | {
      /**
       * URI connection
       *
       * redis uri connection configuration
       */
      uri: string;
      [k: string]: unknown | undefined;
    }
  | {
      /**
       * Redis host
       *
       * The hostname or IP address of the redis server
       *
       * @default "172.15.0.1"
       */
      host: string;
      /**
       * Port number
       *
       * Port number used for the redis
       *
       * @default 6379
       */
      port: number;
      /**
       * Password used for the redis AUTH, if set.
       *
       * @default ""
       */
      password?: string;
      /**
       * Username used for the redis AUTH, if set.
       *
       * @default ""
       */
      username?: string;
      [k: string]: unknown | undefined;
    }
)[];
/**
 * Monitor MongoDB health
 */
export type MongoDB = {
  /**
   * MongoDB URI
   *
   * The hostname or IP address of the MongoDB server
   *
   * @default "mongodb://127.0.0.1:27017"
   */
  uri?: string;
  /**
   * MongoDB host
   *
   * The hostname or IP address of the MongoDB server
   *
   * @default "0.0.0.0.0"
   */
  host?: string;
  /**
   * Port number
   *
   * Port number used for the MongoDB
   *
   * @default 27017
   */
  port?: number;
  /**
   * Password used for the MongoDB AUTH, if set.
   *
   * @default ""
   */
  password?: string;
  /**
   * Username used for the MongoDB AUTH, if set.
   *
   * @default ""
   */
  username?: string;
  [k: string]: unknown | undefined;
}[];
/**
 * Monitor MariaDB/Mysql health
 */
export type MariaDBMysql = {
  /**
   * Database host
   *
   * The hostname or IP address of the database server
   *
   * @default "0.0.0.0"
   */
  host: string;
  /**
   * Port number
   *
   * Port number used by your database server
   *
   * @default 3306
   */
  port: number;
  /**
   * User with access to the database
   *
   * @default ""
   */
  username: string;
  /**
   * User password for authentication
   *
   * @default ""
   */
  password: string;
  /**
   * @default "Name of the database"
   */
  database: string;
}[];
/**
 * The http method
 */
export type HTTPMethod =
  'CONNECT' | 'DELETE' | 'GET' | 'HEAD' | 'LINK' | 'OPTIONS' | 'PATCH' | 'POST' | 'PURGE' | 'PUT' | 'TRACE' | 'UNLINK';
/**
 * The condition which will trigger an alert and the subsequent notification
 */
export type Alerts = (
  | {
      /**
       * Unique string identification of the alert
       *
       * @default "alert-1"
       */
      id?: string;
      /**
       * An expression that will trigger an alert when its is logically true. See the assertions here: https://monika.hyperjump.tech/guides/alerts#alert-query
       *
       * @default "response.status != 200"
       */
      assertion: string;
      /**
       * Message that will be sent to the notification channel
       *
       * @default "Http Response status code is not 200!"
       */
      message: string;
      query?: never;
    }
  | {
      /**
       * Unique string identification of the alert
       *
       * @default "alert-1"
       */
      id?: string;
      /**
       * Note: Query is deprecated, please use assertion
       *
       * @default "response.status != 200"
       */
      query: string;
      /**
       * Message that will be sent to the notification channel
       *
       * @default "Http Response status code is not 200!"
       */
      message: string;
      assertion?: never;
    }
)[];
/**
 * The data bytes transmitted in an HTTP transaction message immediately following the headers if there are any
 */
export type Body = unknown;
/**
 * The http or ping request to probe for
 */
export type Requests = {
  /**
   * Unique string identification of the request
   *
   * @default "1"
   */
  id?: string;
  /**
   * @default "GET"
   */
  method?: HTTPMethod;
  /**
   * The remote URL address to probe
   *
   * @default "https://api.github.com/zen"
   */
  url: string;
  /**
   * Set the timeout for the request in milliseconds, default is 10 seconds
   *
   * @default 10000
   */
  timeout?: number;
  /**
   * Should response body be saved in the database
   *
   * @default false
   */
  saveBody?: boolean;
  alerts?: Alerts;
  /**
   * If defined and to true, the request will ignore SSL certificate validity
   */
  allowUnauthorized?: boolean;
  body?: Body;
  /**
   * The request follows redirects as many times as specified here
   *
   * @default 21
   */
  followRedirects?: number;
  headers?: Headers;
  [k: `${string}ping${string}`]: boolean | undefined;
}[];
/**
 * Number of times an alert should return true before Monika sends incident notifications
 */
export type IncidentThreshold = number;
/**
 * Number of times an alert should return false before Monika sends recovery notifications
 */
export type RecoveryThreshold = number;
/**
 * The ICMP ping probe
 */
export type Ping = {
  /**
   * The uri address to probe
   *
   * @default "https://api.github.com/zen"
   */
  uri: string;
}[];
/**
 * Probe is a description of the target, methods, timing and payloads to begin monitoring/probing a target.
 */
export type Probes = {
  /**
   * Unique string identification of the probe
   *
   * @default "probe-01"
   */
  id: string;
  /**
   * A human-readible probe name
   *
   * @default "zen-check-01"
   */
  name?: string;
  /**
   * Description of the probe
   *
   * @default "Ensure connectivity to github is successful"
   */
  description?: string;
  /**
   * @default 10
   */
  interval?: Interval;
  postgres?: Postgres;
  redis?: Redis;
  mongo?: MongoDB;
  mariadb?: MariaDBMysql;
  mysql?: MariaDBMysql;
  requests?: Requests;
  socket?: Socket;
  /**
   * @default 5
   */
  incidentThreshold?: IncidentThreshold;
  /**
   * @default 5
   */
  recoveryThreshold?: RecoveryThreshold;
  alerts?: Alerts;
  ping?: Ping;
}[];
export type UrlFormat = string;
/**
 * Alerts of incidents and recoveries will be sent via these notification channels
 */
export type Notifications = (
  | Desktop
  | Discord
  | Workplace
  | GoogleChat
  | Lark
  | Mailgun
  | MicrosoftTeams
  | MonikaNotification
  | Pagerduty
  | Sendgrid
  | Slack
  | SMTP
  | Statuspage
  | Telegram
  | Webhook
  | WhatsAppForBusiness
  | Dingtalk
  | Pushover
  | Gotify
  | Opsgenie
  | Pushbullet
  | Instatus
)[];

/**
 * Monika monitoring configuration schema
 */
export interface MonikaConfigSchema {
  probes?: Probes;
  notifications?: Notifications;
  /**
   * Database internal configuration
   */
  db_limit?: {
    /**
     * Maximum Monika database size
     *
     * @default 1000000000
     */
    max_db_size: number;
    /**
     * Delete strategy when limit reached
     *
     * @default 1
     */
    deleted_data: number;
    /**
     * Schedule to trim the db in crontab
     *
     * @default "*\/1 * * * *"
     */
    cron_schedule: string;
  };
  /**
   * Sends status notification periodically according to a cron schedule. Set to false to disable.
   *
   * @default "0 6 * * *"
   */
  'status-notification'?: string;
  certificate?: Certificate;
  /**
   * Monika configuration version
   *
   * @default "1"
   */
  version?: string;
}
/**
 * A list of strings sent and received by both the client program and server on every HTTP request and response
 */
export interface Headers {
  /**
   * Media type(s) that is/are acceptable for the response
   */
  Accept?: string;
  /**
   * Character sets that are acceptable
   */
  'Accept-Charset'?: string;
  /**
   * List of acceptable encodings
   */
  'Accept-Encoding'?: string;
  /**
   * Authentication credentials for HTTP authentication
   */
  Authorization?: string;
  /**
   * Used to specify directives that must be obeyed by all caching mechanisms along the request-response chain
   */
  'Cache-Control'?: string;
  /**
   * An HTTP cookie previously sent by the server with Set-Cookie
   */
  Cookie?: string;
  /**
   * General header that allows the sender or client to specify options that are desired for that particular connection
   */
  Connection?: string;
  /**
   * The Media type of the body of the request (used with POST and PUT requests
   */
  'Content-Type'?: string;
  /**
   * General header used to inform how long a persistent connection should stay open
   */
  'Keep-Alive'?: string;
  /**
   * Initiates a request for cross-origin resource sharing (asks server for Access-Control-* response fields)
   */
  Origin?: string;
  /**
   * This is the address of the previous web page (referrer) from which a link to the currently requested page was followed
   */
  Referer?: string;
  /**
   * The user agent string of the user agent
   */
  'User-Agent'?: string;
  [k: string]: unknown | undefined;
}
/**
 * Socket is a TCP type request
 */
export interface Socket {
  /**
   * Address to your host
   */
  host: string;
  /**
   * Host port to connect to
   */
  port: number;
  /**
   * Data payload for the request
   */
  data: string;
}
export interface Desktop {
  /**
   * Unique notification id
   *
   * @default "desktop-01"
   */
  id: string;
  type: 'desktop';
}
export interface Discord {
  /**
   * Unique notification id
   *
   * @default "discord-01"
   */
  id: string;
  type: 'discord';
  /**
   * Data for your payload
   */
  data: {
    /**
     * The URL of the Discord Webhook that will receive notification
     */
    url: UrlFormat;
  };
}
export interface Workplace {
  /**
   * Unique notification id
   *
   * @default "workplace-01"
   */
  id: string;
  type: 'workplace';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Thread id is the set of numbers at the end of the url
     */
    thread_id: string;
    /**
     * Workplace access token for custom integration
     */
    access_token: string;
  };
}
export interface GoogleChat {
  /**
   * Unique notification id
   *
   * @default "google-chat-01"
   */
  id: string;
  type: 'google-chat';
  /**
   * Data for your payload
   */
  data: {
    /**
     * The webhook URL for your google chat
     */
    url: UrlFormat;
  };
}
export interface Lark {
  /**
   * Unique notification id
   *
   * @default "lark-01"
   */
  id: string;
  type: 'lark';
  /**
   * Data for your payload
   */
  data: {
    /**
     * The webhook URL for your lark suite
     */
    url: UrlFormat;
  };
}
export interface Mailgun {
  id: string;
  type: 'mailgun';
  /**
   * Data for your payload
   */
  data: {
    /**
     * An array of email addresses that will receive the e-mail from Monika
     */
    recipients: string[];
    /**
     * Mailgun account API key, mailgun registered key to identify your account
     */
    apiKey: string;
    /**
     * The domain to set in Mailgun
     */
    domain: string;
  };
}
export interface MicrosoftTeams {
  /**
   * Unique notification id
   *
   * @default "teams-01"
   */
  id: string;
  type: 'teams';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Your teams webhook URL
     */
    url: UrlFormat;
  };
}
export interface MonikaNotification {
  /**
   * Unique notification id
   *
   * @default "monika-01"
   */
  id: string;
  type: 'monika-notif';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Your Monika notification URL
     */
    url: UrlFormat;
  };
}
export interface Pagerduty {
  /**
   * Unique pagerduty notif id
   *
   * @default "pagerduty-01"
   */
  id: string;
  type: 'pagerduty';
  /**
   * An array of email addresses that will receive the e-mail from Monika
   *
   * Items: Data for your payload
   */
  data: {
    /**
     * Pagerduty integration key
     */
    key: string;
    /**
     * Monika Probe ID
     */
    probeID: string;
  }[];
}
export interface Sendgrid {
  /**
   * Unique sendgrid notification id
   *
   * @default "sendgrid-01"
   */
  id: string;
  type: 'sendgrid';
  /**
   * Data for your payload
   */
  data: {
    /**
     * A string of email addresses that has been verified in your sendgrid account
     */
    sender: string;
    /**
     * An array of email addresses that will receive the e-mail from Monika
     */
    recipients: string[];
    /**
     * Sendgrid account api key, sendgrid registered key to identify your account
     */
    apiKey: string;
  };
}
export interface Slack {
  /**
   * Unique slack notification id
   *
   * @default "slack-01"
   */
  id: string;
  type: 'slack';
  /**
   * Data for your payload
   */
  data: {
    /**
     * The URL webhook for Slack
     */
    url: UrlFormat;
  };
}
export interface SMTP {
  /**
   * Unique smtp notification id
   *
   * @default "smtp-01"
   */
  id: string;
  type: 'smtp';
  /**
   * Data for your payload
   */
  data: {
    /**
     * An array of email address that will receive the email from Monika
     */
    recipients: string[];
    /**
     * The smtp host that you will be using for sending the email
     */
    hostname: string;
    /**
     * The port allowed to be used for sending mail in your host
     */
    port: number;
    /**
     * Registered username on your smtp server
     */
    username?: string;
    /**
     * The password set for your username
     */
    password?: string;
    [k: string]: unknown | undefined;
  };
}
export interface Statuspage {
  /**
   * Notification identity number
   *
   * @default "statuspage"
   */
  id: string;
  type: 'statuspage';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Statuspage API key
     */
    apiKey: string;
    /**
     * Statuspage page ID
     */
    pageID: string;
  };
}
export interface Telegram {
  /**
   * Unique telegram notification id
   *
   * @default "telegram-01"
   */
  id: string;
  type: 'telegram';
  /**
   * Data for your payload
   */
  data: {
    /**
     * The ID of the group where the bot should send the messages
     */
    group_id: string;
    /**
     * Token for your telegram bot
     */
    bot_token: string;
  };
}
export interface Webhook {
  /**
   * Unique webhook notification id
   *
   * @default "webhook-01"
   */
  id: string;
  type: 'webhook';
  /**
   * Data for your payload
   */
  data: {
    /**
     * The URL of the server that will receive the webhook notification
     */
    url: UrlFormat;
  };
}
export interface WhatsAppForBusiness {
  /**
   * Unique whatsapp notification id
   *
   * @default "whatsapp-01"
   */
  id: string;
  type: 'whatsapp';
  /**
   * Data for your payload
   */
  data: {
    /**
     * An array of phone numbers registered for WhatsApp, should start with your controu code number
     */
    recipients: string[];
    /**
     * The URL of the server that will receive the webhook notification
     */
    url: UrlFormat;
    /**
     * Your WhatsApp API username
     */
    username: string;
    /**
     * Your Whatsapp API user password
     */
    password: string;
  };
}
export interface Dingtalk {
  /**
   * Unique Dingtalk notification id
   *
   * @default "dingtalk-01"
   */
  id: string;
  type: 'dingtalk';
  /**
   * Data for your payload
   */
  data: {
    /**
     * the token of your Dingtalk account
     */
    access_token: string;
  };
}
export interface Pushover {
  /**
   * Unique Pushover notification id
   *
   * @default "pushover-01"
   */
  id: string;
  type: 'pushover';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Pushover application token
     */
    token: string;
    /**
     * Pushover user key
     */
    user: string;
  };
}
export interface Gotify {
  /**
   * Unique Gotify notification id
   *
   * @default "Gotify-01"
   */
  id: string;
  type: 'gotify';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Gotify application token
     */
    token: string;
    /**
     * Gotify base url
     */
    url: string;
  };
}
export interface Opsgenie {
  /**
   * Unique opsgenie notification id
   *
   * @default "opsgenie-01"
   */
  id: string;
  type: 'opsgenie';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Opsgenie application token
     */
    geniekey: string;
  };
}
export interface Pushbullet {
  /**
   * Unique notification id
   *
   * @default "pushbullet-01"
   */
  id: string;
  type: 'pushbullet';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Pushbullet application token.
     */
    token: string;
    /**
     * Pushbullet device identifier (optional)
     */
    deviceID?: string;
  };
}
export interface Instatus {
  /**
   * The type of notification
   *
   * @default "instatus"
   */
  id: string;
  type: 'instatus';
  /**
   * Data for your payload
   */
  data: {
    /**
     * Instatus API key
     */
    apiKey: string;
    /**
     * Instatus Page ID
     */
    pageID: string;
  };
}
/**
 * Check validity of your TLS certificate(s).
 */
export interface Certificate {
  /**
   * The list of domains to check
   */
  domains: (
    | string
    | {
        /**
         * Hostname to check
         */
        domain: string;
        /**
         * Custom HTTPs Options
         */
        options?: {
          path?: string;
          [k: string]: unknown | undefined;
        };
      }
  )[];
  /**
   * The number of days to send notification to user before the domain expires
   */
  reminder?: number;
}
