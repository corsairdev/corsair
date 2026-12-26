import type { ProviderApprovalRequest } from '../core/permissions/errors/provider-approval';
export type HubEnvironmentSlug = 'development' | 'production' | 'cloud';

export type HubOAuthMode = 'byo' | 'managed';

export const DEFAULT_HUB_API_URL = 'https://auth.corsair.dev';

export type HubConfigInput = {
	projectApiKey: string;
	/** Required for dev/prod keys — validated by `resolveHubConfigInput`. Not used in cloud mode (`ck_cloud_`). */
	signingSecret?: string;
	apiUrl?: string;
	/**
	 * Corsair Cloud VM base URL (`ck_cloud_` keys only) — distinct from `apiUrl`,
	 * which is the Hub API host. Falls back to `CORSAIR_CLOUD_URL` when omitted.
	 */
	baseUrl?: string;
	/**
	 * Which instance of the project this Corsair is, sent to Hub on every call.
	 * A project key spans every instance, so Hub rejects a state-changing
	 * callback it cannot pin to one. Omit outside a multi-instance host.
	 */
	instanceKey?: string;
	oauthCallbackUrl?: string;
	/** URL the connect/approve pages send the user back to when they're done. */
	redirectURL?: string;
	/**
	 * Opt-in to executing Hub-delivered workflow code (`type: 'run'`). Off by
	 * default because it dynamically evaluates code in-process. Sandbox before
	 * enabling in production — see workflows/execute.ts.
	 */
	allowWorkflowExecution?: boolean;
	/**
	 * A `ck_dev_` key tunnels automatically so the Hub can reach your local
	 * server — no config needed (the share host and per-key slug are internal).
	 * Set `false` to opt out (or `CORSAIR_TUNNEL=0`). A {@link TunnelConfig}
	 * object is an advanced escape hatch to override the tunnel URL zone.
	 */
	tunnel?: boolean | TunnelConfig;
	/**
	 * Set by Corsair Cloud's runtime only: signs its managed-pricing requests
	 * to Hub. Leave unset elsewhere.
	 */
	runtimeProofKey?: string;
	/** Set from `createCorsair({ multiAccount })`; gates the capability header. */
	multiAccount?: boolean;
};

/**
 * Overrides for Corsair's self-hosted frp auto-tunnel. The frpc binary ships
 * with the SDK (override with `CORSAIR_FRP_BIN`); this only tunes the URL zone.
 */
export type TunnelConfig = {
	/** DNS zone of the tunnel URL, e.g. `'corsair.run'` (the default). */
	shareHost?: string;
};

export type HubConfig = {
	apiUrl: string;
	projectApiKey: string;
	signingSecret: string;
	/**
	 * Which instance of the project this Corsair is. A project key spans every
	 * instance, so Hub cannot resolve a state-changing callback from the key
	 * alone and rejects it unpinned. Omit it outside a multi-instance host.
	 */
	instanceKey?: string;
	oauthCallbackUrl?: string;
	redirectURL?: string;
	allowWorkflowExecution?: boolean;
	tunnel?: boolean | TunnelConfig;
	/**
	 * Set by Corsair Cloud's runtime only: signs its managed-pricing requests
	 * to Hub. Leave unset elsewhere.
	 */
	runtimeProofKey?: string;
	multiAccount?: boolean;
};

export type HubConnectSessionInput = {
	/** When omitted, the connect link covers all configured plugins. */
	plugin?: string;
	tenantId: string;
	/** Override auto-detected delivery URL (development only). */
	deliveryUrl?: string;
	providerName?: string;
	oauthMode?: HubOAuthMode;
	/**
	 * The Hub user the link is for. This asks Hub to bind the link; a Hub that
	 * enforces it (corsairdev/hub#1007 onward) opens the link only for that
	 * person, signed in, and asks anyone else to sign in or says the link is
	 * another account's. An older Hub ignores the field and the link stays open
	 * to anyone holding it. Leave unset for an ordinary link anyone can open.
	 */
	userId?: string;
};

export type HubConnectSessionResult = {
	connectUrl: string;
	token: string;
	projectId: string;
	environmentId: string;
	expiresAt?: string;
	/**
	 * Apps on this link with no OAuth app yet: the page has the person register
	 * one first, at `redirectUri`, before they can sign in. Absent when every
	 * app can sign in straight away (and from Hubs that predate the field).
	 */
	setup?: HubConnectSessionSetup;
};

export type HubConnectSessionSetup = {
	plugins: string[];
	/** The redirect URI the person's OAuth app must allow. */
	redirectUri: string | null;
};

export type HubListProjectConnectionsInput = {
	projectId: string;
};

export type HubPermissionSessionInput = {
	permissionId: string;
	permissionToken: string;
	plugin: string;
	endpoint: string;
	args: unknown;
	tenantId: string;
	expiresAt: string;
	deliveryUrl?: string;
	/** The provider's own approval request: the page shows it and offers its choices. */
	request?: Omit<ProviderApprovalRequest, 'resume'>;
};

export type HubPermissionSessionResult = {
	approvalUrl: string;
	token: string;
	projectId: string;
	expiresAt: string;
};

export type {
	ConnectAuthKind,
	ConnectPluginManifestEntry,
	CreateConnectSessionRequestBody,
	CreatePermissionSessionRequestBody,
	HubOAuthRefreshResponse,
	HubProjectConnection,
} from './contracts/connect-api';
export type { DeliveryTransport } from './contracts/environment';
export type {
	BrowserDeliveryMode,
	ProbeResultPayload,
	ProbeTunnelPayload,
	RunResultPayload,
	RunStepResult,
	RunTriggerType,
	RunTunnelPayload,
	TunnelEnvelope,
	TunnelType,
} from './contracts/tunnel';
