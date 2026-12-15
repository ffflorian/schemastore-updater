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
          /**
           * @maxItems 5
           */
          [k: string]:
            | []
            | [string]
            | [string, string]
            | [string, string, string]
            | [string, string, string, string]
            | [string, string, string, string, string]
            | undefined;
        };
        targets?: {
          [k: string]:
            | {
                kind: 'dns' | 'tcp' | 'tls' | 'https';
                host: string;
                port?: number;
                path?: string;
                /**
                 * @minItems 1
                 * @maxItems 32
                 */
                addresses: [string, ...string[]];
                [k: string]: unknown | undefined;
              }
            | undefined;
        };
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
       */
      defaultDevice?: string;
      /**
       * MCP transport, listening address and client access settings.
       */
      mcp?: {
        transport?: 'stdio' | 'sse' | 'streamable-http';
        host?: string;
        port?: number;
        allowedHosts?: string;
        allowedOrigins?: string;
        corsOrigins?: string;
        sessionIdleTimeout?: number;
        toolPageSize?: number;
        toolSurface?: 'auto' | 'full' | 'core';
        semanticSearch?: boolean;
        coreTools?: string;
        appViews?: boolean;
        capabilityGating?: 'off' | 'annotate' | 'filter';
        auth?: {
          enabled?: boolean;
          issuer?: string;
          audience?: string;
          jwksUri?: string;
          hs256Secret?: string;
          authorizationServer?: string;
          resourceUrl?: string;
          roleClaim?: string;
          defaultRole?: 'viewer' | 'vpn-operator' | 'firewall-admin' | 'operator' | 'admin';
          rateLimitMax?: number;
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
        prefix?: string;
        presignExpiresIn?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Optional local observability dashboard and storage settings.
       */
      dashboard?: {
        enabled?: boolean;
        host?: string;
        port?: number;
        dbPath?: string;
        maxEvents?: number;
        captureBody?: boolean;
        redactInput?: boolean;
        maxBodyBytes?: number;
        token?: string;
        feedLimit?: number;
        terminal?: boolean;
        files?: boolean;
        [k: string]: unknown | undefined;
      };
      alerts?: {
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
        maxHistory?: number;
        digest?: {
          enabled?: boolean;
          hour?: number;
          channels?: ('slack' | 'discord' | 'ntfy' | 'telegram' | 'email' | 'webhook' | 'mcp')[];
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      audit?: {
        syslog?: {
          host: string;
          port?: number;
          protocol?: 'udp' | 'tcp';
          facility?: number;
          appName?: string;
          includeInput?: boolean;
          writesOnly?: boolean;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      approvals?: {
        enabled?: boolean;
        minRisk?: 'WRITE' | 'DESTRUCTIVE' | 'DANGEROUS';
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
          batch?: string;
          codePrefix?: string;
          maxPerMinute?: number;
          [k: string]: unknown | undefined;
        };
        [k: string]: unknown | undefined;
      };
      gitMirror?: {
        dir: string;
        commit?: boolean;
        push?: boolean;
        sortSections?: boolean;
        author?: string;
        [k: string]: unknown | undefined;
      };
      flows?: {
        enabled?: boolean;
        port?: number;
        db?: string;
        retentionHours?: number;
        rollupDays?: number;
        maxRows?: number;
        [k: string]: unknown | undefined;
      };
      policy?: {
        paths?: string[];
        includeStarterPack?: boolean;
        [k: string]: unknown | undefined;
      };
      schedules?: {
        enabled?: boolean;
        jobs?: unknown[];
        concurrency?: number;
        timeoutMs?: number;
        jitterMs?: number;
        tickSeconds?: number;
        retainDays?: number;
        [k: string]: unknown | undefined;
      };
      attacks?: {
        enabled?: boolean;
        mode?: 'detect' | 'respond';
        pollSeconds?: number;
        windowMinutes?: number;
        concurrency?: number;
        minConfidence?: 'medium' | 'high' | 'confirmed';
        blockTimeout?: string;
        maxBlocksPerHour?: number;
        neverBlock?: string[];
        autoRespondTo?: string[];
        learningDays?: number;
        readScanList?: boolean;
        retainDays?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * SSH connection pool settings.
       */
      ssh?: {
        keepAlive?: boolean;
        keepAliveInterval?: number;
        idleTimeout?: number;
        [k: string]: unknown | undefined;
      };
      /**
       * Expose only read-only tools when enabled.
       */
      readOnly?: boolean;
      verifyWrites?: boolean;
      access?: {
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
          profile?: 'mini' | 'mpnet' | 'bge' | 'english' | 'ollama' | 'openai';
          toolProfile?: 'mini' | 'mpnet' | 'bge' | 'english' | 'ollama' | 'openai';
          allowCloudMemory?: boolean;
          allowCloudTools?: boolean;
          mode?: 'lexical' | 'hybrid';
          rerank?: boolean;
          rerankLimit?: number;
          workerLimit?: number;
          ramMB?: number;
          activityLimit?: number;
          candidates?: number;
          timeoutMs?: number;
          minimumSimilarity?: number;
          duplicateThreshold?: number;
          idleSeconds?: number;
          batchSize?: number;
          diskMB?: number;
          downloads?: boolean;
          autoRecord?: boolean;
          autoArchive?: boolean;
          retentionDays?: number;
          lessons?: boolean;
          images?: boolean;
          graphDepth?: number;
        };
        enabled?: boolean;
        dbPath?: string;
        [k: string]: unknown | undefined;
      };
      feedback?: {
        enabled?: boolean;
        dbPath?: string;
        [k: string]: unknown | undefined;
      };
      backupDir?: string;
      disableUpdateCheck?: boolean;
      logLevel?: 'error' | 'warn' | 'info' | 'debug';
      [k: string]: unknown | undefined;
    }
  | {
      [k: string]: Device | undefined;
    };

export interface Device {
  host?: string;
  /**
   * @maxItems 7
   */
  fallbackHosts?:
    | []
    | [string | string]
    | [string | string, string | string]
    | [string | string, string | string, string | string]
    | [string | string, string | string, string | string, string | string]
    | [string | string, string | string, string | string, string | string, string | string]
    | [string | string, string | string, string | string, string | string, string | string, string | string]
    | [
        string | string,
        string | string,
        string | string,
        string | string,
        string | string,
        string | string,
        string | string
      ];
  username?: string;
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
    chatPort?: number;
    mediaPort?: number;
    /**
     * Dedicated router policy directory mounted read-only at /run/whatsapp-access. Only explicitly allowed User Manager accounts may log into the managed HTTPS portal.
     */
    accessDirectory?: string;
    /**
     * Public HTTPS access portal port when this device uses managed WhatsApp access.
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
  timeoutMs?: number;
  jumpVia?: string;
  jumpHost?: {
    host: string;
    port?: number;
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
