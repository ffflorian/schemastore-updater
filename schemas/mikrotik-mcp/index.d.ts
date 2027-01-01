/* eslint-disable */

/**
 * Configuration for @usex/mikrotik-mcp. Use the structured devices form when including $schema or server settings.
 * https://mikrotik-mcp.usestrict.dev/docs/guides/configuration
 */
export type MikroTikMCPConfiguration =
  | {
      /**
       * JSON Schema used by editors to validate this configuration.
       */
      $schema?: string;
      /**
       * Approved service probe targets and scheduled checks.
       */
      serviceProbes?: {
        scheduled?: {
          [k: string]:
            | (
                | []
                | [string]
                | [string, string]
                | [string, string, string]
                | [string, string, string, string]
                | [string, string, string, string, string]
              )
            | undefined;
        };
        targets?: {
          [k: string]:
            | {
                kind: 'dns' | 'tcp' | 'tls' | 'https';
                host: string;
                /**
                 * @default 443
                 */
                port?: number;
                /**
                 * @default "/health"
                 */
                path?: string;
                /**
                 * @maxItems 32
                 */
                addresses: [string, ...string[]];
                [k: string]: unknown | undefined;
              }
            | undefined;
        };
        /**
         * @default 5000
         */
        timeoutMs?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Named routers and their management connection settings.
       */
      devices: {
        [k: string]: Device | undefined;
      };
      /**
       * Name of the router used when a tool call does not specify a device.
       *
       * @default "default"
       */
      defaultDevice?: string;
      /**
       * MCP transport, listening address and client access settings.
       */
      mcp?: {
        /**
         * @default "stdio"
         */
        transport?: 'stdio' | 'sse' | 'streamable-http';
        /**
         * @default "0.0.0.0"
         */
        host?: string;
        /**
         * @default 8000
         */
        port?: number;
        /**
         * @default ""
         */
        allowedHosts?: string;
        /**
         * @default ""
         */
        allowedOrigins?: string;
        /**
         * @default ""
         */
        corsOrigins?: string;
        /**
         * @default 86400000
         */
        sessionIdleTimeout?: number;
        /**
         * @default 0
         */
        toolPageSize?: number;
        /**
         * @default "auto"
         */
        toolSurface?: 'auto' | 'full' | 'core';
        /**
         * @default true
         */
        semanticSearch?: boolean;
        /**
         * @default ""
         */
        coreTools?: string;
        /**
         * @default false
         */
        appViews?: boolean;
        /**
         * @default "annotate"
         */
        capabilityGating?: 'off' | 'annotate' | 'filter';
        auth?: {
          /**
           * @default false
           */
          enabled?: boolean;
          issuer?: string;
          audience?: string;
          jwksUri?: string;
          hs256Secret?: string;
          authorizationServer?: string;
          resourceUrl?: string;
          /**
           * @default "roles"
           */
          roleClaim?: string;
          /**
           * @default "viewer"
           */
          defaultRole?: 'viewer' | 'vpn-operator' | 'firewall-admin' | 'operator' | 'admin';
          /**
           * @default 0
           */
          rateLimitMax?: number;
          /**
           * @default 60000
           */
          rateLimitWindowMs?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      s3?: {
        accessKeyId?: string;
        secretAccessKey?: string;
        sessionToken?: string;
        region?: string;
        endpoint?: string;
        bucket?: string;
        /**
         * @default ""
         */
        prefix?: string;
        /**
         * @default 3600
         */
        presignExpiresIn?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Optional local observability dashboard and storage settings.
       */
      dashboard?: {
        /**
         * @default false
         */
        enabled?: boolean;
        /**
         * @default "0.0.0.0"
         */
        host?: string;
        /**
         * @default 9090
         */
        port?: number;
        dbPath?: string;
        /**
         * @default 100000
         */
        maxEvents?: number;
        /**
         * @default true
         */
        captureBody?: boolean;
        /**
         * @default false
         */
        redactInput?: boolean;
        /**
         * @default 16384
         */
        maxBodyBytes?: number;
        token?: string;
        /**
         * @default 200
         */
        feedLimit?: number;
        /**
         * @default true
         */
        terminal?: boolean;
        /**
         * @default true
         */
        files?: boolean;
        [k: string]: unknown | undefined;
      };
      alerts?: {
        /**
         * @default true
         */
        enabled?: boolean;
        rules?: unknown[];
        channels?: {
          slack?: {
            url: string;
            [k: string]: unknown | undefined;
          };
          discord?: {
            url: string;
            [k: string]: unknown | undefined;
          };
          ntfy?: {
            url: string;
            token?: string;
            [k: string]: unknown | undefined;
          };
          telegram?: {
            token: string;
            chatId: string;
            [k: string]: unknown | undefined;
          };
          email?: {
            host: string;
            port?: number;
            secure?: boolean;
            username?: string;
            password?: string;
            from: string;
            to: string;
            [k: string]: unknown | undefined;
          };
          webhook?: {
            url: string;
            method?: string;
            headers?: {
              [k: string]: string | undefined;
            };
            [k: string]: unknown | undefined;
          };
          mcp?: {
            [k: string]: unknown | undefined;
          };
          [k: string]: unknown | undefined;
        };
        /**
         * @default 5000
         */
        maxHistory?: number;
        digest?: {
          /**
           * @default false
           */
          enabled?: boolean;
          /**
           * @default 8
           */
          hour?: number;
          channels?: ('slack' | 'discord' | 'ntfy' | 'telegram' | 'email' | 'webhook' | 'mcp')[];
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      audit?: {
        syslog?: {
          host: string;
          /**
           * @default 514
           */
          port?: number;
          /**
           * @default "udp"
           */
          protocol?: 'udp' | 'tcp';
          /**
           * @default 13
           */
          facility?: number;
          /**
           * @default "mikrotik-mcp"
           */
          appName?: string;
          /**
           * @default false
           */
          includeInput?: boolean;
          /**
           * @default false
           */
          writesOnly?: boolean;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      approvals?: {
        /**
         * @default false
         */
        enabled?: boolean;
        /**
         * @default "DESTRUCTIVE"
         */
        minRisk?: 'WRITE' | 'DESTRUCTIVE' | 'DANGEROUS';
        /**
         * @default 30
         */
        ttlMinutes?: number;
        notify?: ('slack' | 'discord' | 'ntfy' | 'telegram' | 'email' | 'webhook' | 'mcp')[];
        [k: string]: unknown | undefined;
      };
      vouchers?: {
        issue?: (
          | {
              token: unknown;
              [k: string]: unknown | undefined;
            }
          | {
              tokenFrom: unknown;
              [k: string]: unknown | undefined;
            }
        ) & {
          token?: string;
          tokenFrom?: string;
          device?: string;
          profile?: string;
          uptimeLimit?: string;
          /**
           * @default "sold"
           */
          batch?: string;
          /**
           * @default "g"
           */
          codePrefix?: string;
          /**
           * @default 30
           */
          maxPerMinute?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      gitMirror?: {
        dir: string;
        /**
         * @default true
         */
        commit?: boolean;
        /**
         * @default false
         */
        push?: boolean;
        /**
         * @default false
         */
        sortSections?: boolean;
        author?: string;
        [k: string]: unknown | undefined;
      };
      flows?: {
        /**
         * @default false
         */
        enabled?: boolean;
        /**
         * @default 2055
         */
        port?: number;
        db?: string;
        /**
         * @default 24
         */
        retentionHours?: number;
        /**
         * @default 30
         */
        rollupDays?: number;
        /**
         * @default 2000000
         */
        maxRows?: number;
        [k: string]: unknown | undefined;
      };
      policy?: {
        paths?: string[];
        /**
         * @default true
         */
        includeStarterPack?: boolean;
        [k: string]: unknown | undefined;
      };
      schedules?: {
        /**
         * @default false
         */
        enabled?: boolean;
        jobs?: unknown[];
        /**
         * @default 4
         */
        concurrency?: number;
        /**
         * @default 600000
         */
        timeoutMs?: number;
        /**
         * @default 3000
         */
        jitterMs?: number;
        /**
         * @default 30
         */
        tickSeconds?: number;
        /**
         * @default 90
         */
        retainDays?: number;
        [k: string]: unknown | undefined;
      };
      attacks?: {
        /**
         * @default false
         */
        enabled?: boolean;
        /**
         * @default "detect"
         */
        mode?: 'detect' | 'respond';
        /**
         * @default 120
         */
        pollSeconds?: number;
        /**
         * @default 10
         */
        windowMinutes?: number;
        /**
         * @default 4
         */
        concurrency?: number;
        /**
         * @default "high"
         */
        minConfidence?: 'medium' | 'high' | 'confirmed';
        /**
         * @default "1h"
         */
        blockTimeout?: string;
        /**
         * @default 6
         */
        maxBlocksPerHour?: number;
        neverBlock?: string[];
        autoRespondTo?: string[];
        /**
         * @default 7
         */
        learningDays?: number;
        /**
         * @default true
         */
        readScanList?: boolean;
        /**
         * @default 90
         */
        retainDays?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * SSH connection pool settings.
       */
      ssh?: {
        /**
         * @default true
         */
        keepAlive?: boolean;
        /**
         * @default 10000
         */
        keepAliveInterval?: number;
        /**
         * @default 30000
         */
        idleTimeout?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Expose only read-only tools when enabled.
       *
       * @default false
       */
      readOnly?: boolean;
      /**
       * @default true
       */
      verifyWrites?: boolean;
      access?: {
        /**
         * @default false
         */
        enabled?: boolean;
        maxRisk?: 'READ' | 'WRITE' | 'WRITE_IDEMPOTENT' | 'DESTRUCTIVE' | 'DANGEROUS';
        devices?: string[];
        denyDevices?: string[];
        tools?: string[];
        denyTools?: string[];
        label?: string;
        [k: string]: unknown | undefined;
      };
      /**
       * Limit the tools and modules exposed to MCP clients.
       */
      tools?: {
        enabledModules?: string[];
        disabledModules?: string[];
        enabledGroups?: string[];
        disabledGroups?: string[];
        [k: string]: unknown | undefined;
      };
      /**
       * Persistent network knowledge and memory settings.
       */
      memory?: {
        engine?: {
          /**
           * @default "bge"
           */
          profile?: 'mini' | 'mpnet' | 'bge' | 'english' | 'ollama' | 'openai';
          /**
           * @default "bge"
           */
          toolProfile?: 'mini' | 'mpnet' | 'bge' | 'english' | 'ollama' | 'openai';
          /**
           * @default false
           */
          allowCloudMemory?: boolean;
          /**
           * @default false
           */
          allowCloudTools?: boolean;
          /**
           * @default "hybrid"
           */
          mode?: 'lexical' | 'hybrid';
          /**
           * @default true
           */
          rerank?: boolean;
          /**
           * @default 16
           */
          rerankLimit?: number;
          /**
           * @default 2
           */
          workerLimit?: number;
          /**
           * @default 0
           */
          ramMB?: number;
          /**
           * @default 10000
           */
          activityLimit?: number;
          /**
           * @default 100
           */
          candidates?: number;
          /**
           * @default 30000
           */
          timeoutMs?: number;
          /**
           * @default 0.35
           */
          minimumSimilarity?: number;
          /**
           * @default 0.85
           */
          duplicateThreshold?: number;
          /**
           * @default 300
           */
          idleSeconds?: number;
          /**
           * @default 8
           */
          batchSize?: number;
          /**
           * @default 3072
           */
          diskMB?: number;
          /**
           * @default true
           */
          downloads?: boolean;
          /**
           * @default true
           */
          autoRecord?: boolean;
          /**
           * @default false
           */
          autoArchive?: boolean;
          /**
           * @default 180
           */
          retentionDays?: number;
          /**
           * @default true
           */
          lessons?: boolean;
          /**
           * @default false
           */
          images?: boolean;
          /**
           * @default 1
           */
          graphDepth?: number;
        };
        /**
         * @default true
         */
        enabled?: boolean;
        dbPath?: string;
        [k: string]: unknown | undefined;
      };
      feedback?: {
        /**
         * @default true
         */
        enabled?: boolean;
        dbPath?: string;
        [k: string]: unknown | undefined;
      };
      backupDir?: string;
      /**
       * @default false
       */
      disableUpdateCheck?: boolean;
      /**
       * @default "error"
       */
      logLevel?: 'error' | 'warn' | 'info' | 'debug';
      [k: string]: unknown | undefined;
    }
  | {
      devices?: never;
      [k: string]: Device | undefined;
    };

export interface Device {
  /**
   * @default "127.0.0.1"
   */
  host?: string;
  fallbackHosts?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string];
  /**
   * @default "admin"
   */
  username?: string;
  /**
   * @default ""
   */
  password?: string;
  bandwidthAuth?: {
    username: string;
    password: string;
    [k: string]: unknown | undefined;
  };
  socks5?: {
    containerName: string;
    /**
     * Policy directory mounted read-only at /run/socks-access by this SOCKS5 container.
     */
    accessDirectory?: string;
    publicHost: string;
    publicPort: number;
  };
  whatsapp?: {
    containerName: string;
    publicHost: string;
    /**
     * @default 443
     */
    chatPort?: number;
    /**
     * @default 587
     */
    mediaPort?: number;
    /**
     * Dedicated router policy directory mounted read-only at /run/whatsapp-access. Only explicitly allowed User Manager accounts may log into the managed HTTPS portal.
     */
    accessDirectory?: string;
    /**
     * Public HTTPS access portal port when this device uses managed WhatsApp access.
     *
     * @default 8443
     */
    portalPort?: number;
    /**
     * Dedicated router directory mounted read-write at /run/whatsapp-usage for private HAProxy snapshots.
     */
    usageDirectory?: string;
  };
  /**
   * Enable per-user MTProxy credentials and a dashboard check every 60 seconds that revokes credentials of disabled or deleted User Manager accounts. Issuance and renewal require an enabled account and a lifetime within the configured maximum.
   */
  mtproxy?: {
    /**
     * Collect per-user traffic and connections from the bearer-protected /metrics endpoint on the same private Telemt origin.
     */
    usageMetrics?: boolean;
    /**
     * Maximum hours until expiry when issuing or renewing a personal MTProxy credential (default 24).
     */
    maxCredentialHours?: number;
    apiUrl: string;
    /**
     * Reference to a token matching the Telemt Authorization header after its Bearer prefix.
     */
    tokenFrom: string;
    /**
     * Trusted PEM CA for the private HTTPS management endpoint.
     */
    caFile?: string;
  };
  /**
   * @default 22
   */
  port?: number;
  keyFilename?: string;
  privateKey?: string;
  keyPassphrase?: string;
  /**
   * Read the router password from an env:NAME, file:path, or keyring:service/account reference.
   */
  passwordFrom?: string;
  /**
   * Read the private key passphrase from an env:NAME, file:path, or keyring:service/account reference.
   */
  keyPassphraseFrom?: string;
  /**
   * Use the SSH agent available through SSH_AUTH_SOCK.
   */
  sshAgent?: boolean;
  /**
   * Pin the SSH server host key by its SHA-256 fingerprint.
   */
  hostKeySha256?: string;
  /**
   * @default 10000
   */
  timeoutMs?: number;
  jumpVia?: string;
  jumpHost?: {
    host: string;
    /**
     * @default 22
     */
    port?: number;
    /**
     * @default "admin"
     */
    username?: string;
    password?: string;
    keyFilename?: string;
    privateKey?: string;
    keyPassphrase?: string;
    timeoutMs?: number;
    [k: string]: unknown | undefined;
  };
  mac?: string;
  sourceMac?: string;
  macHost?: string;
  macPort?: number;
  api?: boolean;
  apiPort?: number;
  apiInsecureTls?: boolean;
  description?: string;
  tags?: string[];
  disabled?: boolean;
  [k: string]: unknown | undefined;
}
