import type { CorsairInternalConfig } from '../core';
import {
	clientCanRunAsOrThrow,
	listAccountSummaries,
} from '../core/account-lookup';
import { readProviderRequest, withChoice } from '../core/permissions';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import type {
	WebhookSubscribeRequest,
	WebhookSubscriptionHandle,
} from '../core/webhooks';
import {
	getWebhookSubscription,
	WebhookSubscribeError,
} from '../core/webhooks';
import type { CorsairPermission } from '../db';
import { processConnectLinkDelivery } from '../hub/connect-link-delivery';
import {
	isConnectionsSyncRetryableError,
	processConnectionsSyncDelivery,
} from '../hub/connections-sync-delivery';
import type {
	ProbeTunnelPayload,
	RunResultPayload,
	RunTunnelPayload,
	TunnelEnvelope,
} from '../hub/contracts/tunnel';
import { SIGNED_TUNNEL_REPLAY_WINDOW_MS } from '../hub/contracts/tunnel';
import { processAuthCredentialsDelivery } from '../hub/credentials-delivery';
import { processIntegrationCredentialsDelivery } from '../hub/integration-credentials-delivery';
import { consumeDeliveryReplayKey } from '../hub/internal/delivery-replay-guard';
import { processManagedOAuthDelivery } from '../hub/managed-oauth';
import type { ServerDeliveryAckBody } from '../hub/signing/envelope';
import { verifySignedTunnelDelivery } from '../hub/signing/envelope';
import { sealJson } from '../hub/sync-payload';
import { processOAuthCallback } from '../oauth';
import { processWebhook } from '../webhooks';
import {
	AmbiguousWebhookAccountError,
	resolveAccountFromWebhookLink,
	resolveTenantFromWebhookLink,
	resolveTenantIdFromWebhookLink,
	setWebhookTenantLink,
} from '../webhooks/tenant-links';
import { executeWorkflowRun } from '../workflows/execute';
import { runReadonlyProbe } from '../workflows/probe';

export {
	AmbiguousWebhookAccountError,
	resolveAccountFromWebhookLink,
	resolveTenantFromWebhookLink,
	resolveTenantIdFromWebhookLink,
	setWebhookTenantLink,
};

export type { TunnelEnvelope, TunnelType } from '../hub/contracts/tunnel';
export { verifySignedTunnelDelivery } from '../hub/signing/envelope';
export {
	type BrowserDeliveryPayload,
	isAuthCredentialsBrowserDelivery,
	isByoOAuthBrowserDelivery,
	isConnectionsSyncBrowserDelivery,
	isManagedBrowserDelivery,
	isPermissionBrowserDelivery,
	verifyBrowserDeliveryToken,
} from './browser-delivery';

export type TunnelAck = {
	status: 'ok' | 'failed';
	retryable?: boolean;
	error?: string;
	/** Typed refusal from webhook.subscribe / webhook.unsubscribe. */
	code?: string;
	scope?: string;
	webhookResponse?: {
		status?: number;
		body?: unknown;
		headers?: Record<string, string>;
	};
	/**
	 * @deprecated Shipped in v0.1.102. The connect URL now also lives in
	 * `webhookResponse.body`; this alias is kept populated so direct
	 * `processCorsair` consumers that read `ack.connectLink` don't break.
	 */
	connectLink?: {
		connectUrl: string;
		expiresAt?: string;
	};
};

/**
 * Builds the ack for a `connect.create_link` tunnel. Carries the connect URL in
 * both `webhookResponse.body` (current) and the deprecated `connectLink` alias.
 */
export function connectLinkAck(result: {
	connectUrl: string;
	expiresAt?: string;
}): TunnelAck {
	return {
		status: 'ok',
		connectLink: { connectUrl: result.connectUrl, expiresAt: result.expiresAt },
		webhookResponse: {
			status: 200,
			body: {
				status: 'ok',
				connectUrl: result.connectUrl,
				expiresAt: result.expiresAt,
			} satisfies ServerDeliveryAckBody,
		},
	};
}

export type WebhookTunnelPayload = {
	headers: Record<string, string>;
	body: string;
	bodyBase64?: string;
	bodyEncoding?: string;
	query?: Record<string, string | string[] | undefined>;
	plugin?: string;
	linkType?: string;
	externalId?: string;
	tenantId?: string;
	/** The hub account (its account_ref) whose webhook address received this; the delivery runs as it alone. */
	account?: { id: string };
	/** Hub already verified the provider signature before signing this delivery. */
	hubVerified?: boolean;
};

export type WebhookSubscribeTunnelPayload = {
	plugin: string;
	tenantId: string;
	account: { id: string };
	request: WebhookSubscribeRequest;
};

export type WebhookUnsubscribeTunnelPayload = {
	plugin: string;
	tenantId: string;
	account: { id: string };
	subscription: { vendorId: string; resource: string };
};

/**
 * The plugin's subscribe/unsubscribe bound to exactly the account the envelope
 * names, or the ack to return instead.
 */
async function subscriptionClientFor(
	corsair: unknown,
	payload: { plugin: string; tenantId: string; account?: { id: string } },
	operation: 'subscribe' | 'unsubscribe',
): Promise<{ client: WebhookSubscriptionHandle } | { ack: TunnelAck }> {
	const ref = payload.account?.id;
	if (!payload.plugin || !payload.tenantId || !ref) {
		return noAccount('This delivery needs a plugin, tenant and account', false);
	}
	const internal = getCorsairInternal(corsair);
	// Before the account: a plugin that can never subscribe must not get a retryable "no account".
	const contract = internal.plugins.find(
		(p) => p.id === payload.plugin,
	)?.webhookContract;
	if (!contract?.[operation]) {
		return { ack: notSupported(payload.plugin) };
	}
	const multiTenant =
		typeof (corsair as { withTenant?: unknown })?.withTenant === 'function';
	const named = await namedAccount(
		internal,
		payload,
		multiTenant ? payload.tenantId : 'default',
	);
	if ('ack' in named) return named;
	const { accountId } = named;
	if (!accountId) {
		return noAccount('This client cannot verify the named account', false);
	}
	// Bound by the identity the hub named (ref), not the row: a reconnect can give the row to another identity.
	let scoped = corsair as {
		withTenant?: (
			tenantId: string,
			options?: { accounts?: Record<string, string | undefined> },
		) => unknown;
	};
	if (multiTenant) {
		scoped = scoped.withTenant!(payload.tenantId, {
			accounts: { [payload.plugin]: ref },
		}) as typeof scoped;
	} else {
		const can = await clientCanRunAsOrThrow(
			scoped,
			payload.plugin,
			accountId,
		).catch(() => null);
		// A failed lookup is the database's trouble, not another account: try again.
		if (can === null) {
			return noAccount('Could not look up the account for this delivery', true);
		}
		if (!can) {
			return noAccount(
				'This client runs as another account; choosing one needs multiTenancy',
				false,
			);
		}
		// Held to the checked account: the client's own first account can change before the key is read.
		const bound = internal.boundClient?.({ [payload.plugin]: ref });
		if (!bound) {
			return noAccount('This client cannot be held to one account', false);
		}
		scoped = bound as typeof scoped;
	}
	const client = getWebhookSubscription(
		(scoped as unknown as Record<string, object | undefined>)[payload.plugin],
	);
	return client ? { client } : { ack: notSupported(payload.plugin) };
}

const notSupported = (plugin: string): TunnelAck => ({
	status: 'failed',
	retryable: false,
	code: 'not_supported',
	error: `${plugin} does not support webhook subscription`,
});

// `error` is whatever the plugin threw; only a WebhookSubscribeError carries a typed refusal.
function subscribeFailure(error: unknown, fallback: string): TunnelAck {
	if (error instanceof WebhookSubscribeError) {
		return {
			status: 'failed',
			retryable: false,
			error: error.message,
			code: error.code,
			...(error.scope ? { scope: error.scope } : {}),
		};
	}
	return {
		status: 'failed',
		retryable: true,
		error: error instanceof Error ? error.message : fallback,
	};
}

async function handleWebhookSubscribeTunnel(
	corsair: unknown,
	payload: WebhookSubscribeTunnelPayload,
	signingSecret: string,
): Promise<TunnelAck> {
	const bound = await subscriptionClientFor(corsair, payload, 'subscribe');
	if ('ack' in bound) return bound.ack;
	if (!bound.client.subscribe) return notSupported(payload.plugin);
	try {
		const subscription = await bound.client.subscribe(payload.request);
		return {
			status: 'ok',
			webhookResponse: {
				status: 200,
				body: {
					status: 'ok',
					subscription: { encrypted: sealJson(subscription, signingSecret) },
				} satisfies ServerDeliveryAckBody,
			},
		};
	} catch (error) {
		return subscribeFailure(error, 'Webhook subscribe failed');
	}
}

async function handleWebhookUnsubscribeTunnel(
	corsair: unknown,
	payload: WebhookUnsubscribeTunnelPayload,
): Promise<TunnelAck> {
	const bound = await subscriptionClientFor(corsair, payload, 'unsubscribe');
	if ('ack' in bound) return bound.ack;
	if (!bound.client.unsubscribe) return notSupported(payload.plugin);
	try {
		await bound.client.unsubscribe(payload.subscription);
		return { status: 'ok' };
	} catch (error) {
		return subscribeFailure(error, 'Webhook unsubscribe failed');
	}
}

export type OAuthCallbackTunnelPayload = {
	code: string;
	state: string;
	redirectUri: string;
	/**
	 * Set by Hub, which authenticates the delivery envelope with the signing
	 * secret and cannot sign a Corsair `state`. When present, the callback is
	 * processed against these instead of decoding `state`.
	 */
	plugin?: string;
	tenantId?: string;
	// Provider callback params (e.g. GitHub's installation_id) Hub forwards; absent from the token body.
	callbackParams?: Record<string, string>;
};

export type OAuthTokensTunnelPayload = {
	plugin: string;
	tenantId: string;
	accessToken: string;
	refreshToken?: string;
	expiresIn?: number;
	scope?: string;
	userAccessToken?: string;
	authType?: 'managed' | 'oauth_2';
	// Provider token-body identity (team, workspace_id, …) forwarded so the SDK
	// resolver can read it — secrets stripped Hub-side.
	providerData?: Record<string, unknown>;
	account?: { id: string; label?: string };
	accounts?: { id: string; label?: string }[];
};

export type PermissionDecisionTunnelPayload = {
	token: string;
	/** Which of the provider's choices the person took, when the provider asked. */
	choice?: string;
};

export type AuthCredentialsTunnelPayload = {
	plugin: string;
	tenantId: string;
	credentials: Record<string, string>;
	/** Which of the tenant's accounts the key is for; absent = its only account. */
	account?: { id: string; label?: string };
	/** Every account the hub holds for the plugin and tenant, oldest first; sent with `account`. */
	accounts?: { id: string; label?: string }[];
};

export type IntegrationCredentialsTunnelPayload = {
	plugin: string;
	credentials: Record<string, string>;
};

export type ConnectCreateLinkTunnelPayload = {
	tenantId: string;
	plugins: string[];
};

async function handleConnectionsSyncTunnel(
	corsair: unknown,
	signingSecret: string,
): Promise<TunnelAck> {
	try {
		const encrypted = await processConnectionsSyncDelivery(
			corsair,
			signingSecret,
		);
		return {
			status: 'ok',
			webhookResponse: {
				status: 200,
				body: {
					status: 'ok',
					sync: { encrypted },
				} satisfies ServerDeliveryAckBody,
			},
		};
	} catch (error) {
		return {
			status: 'failed',
			retryable: isConnectionsSyncRetryableError(error),
			error:
				error instanceof Error
					? error.message
					: 'Connections sync delivery failed',
		};
	}
}

async function handleConnectCreateLinkTunnel(
	corsair: unknown,
	payload: ConnectCreateLinkTunnelPayload,
): Promise<TunnelAck> {
	try {
		const result = await processConnectLinkDelivery(corsair, payload);
		return connectLinkAck(result);
	} catch (error) {
		return {
			status: 'failed',
			retryable: false,
			error:
				error instanceof Error ? error.message : 'Connect link delivery failed',
		};
	}
}

export type ProcessCorsairRequest = {
	headers: Headers | Record<string, string | string[] | undefined>;
	body: string;
};

function normalizeHeader(
	headers: ProcessCorsairRequest['headers'],
	name: string,
): string | undefined {
	if (headers instanceof Headers) {
		return headers.get(name) ?? undefined;
	}
	const value = headers[name] ?? headers[name.toLowerCase()];
	if (Array.isArray(value)) return value[0];
	return typeof value === 'string' ? value : undefined;
}

async function resolveWebhookTenantId(
	corsair: unknown,
	internal: CorsairInternalConfig,
	payload: WebhookTunnelPayload,
	envelopeVerified: boolean,
): Promise<{ tenantId?: string; accountId?: string }> {
	const explicitTenantId =
		typeof payload.tenantId === 'string'
			? payload.tenantId
			: typeof payload.query?.tenantId === 'string'
				? payload.query.tenantId
				: undefined;

	if (
		!internal.database ||
		!payload.plugin ||
		!payload.linkType ||
		!payload.externalId
	) {
		return explicitTenantId ? { tenantId: explicitTenantId } : {};
	}

	// A signed delivery that names its account needs no unique link: namedAccount
	// picks that account within this tenant.
	const requireUnique =
		!(envelopeVerified && explicitTenantId && payload.account?.id) &&
		internal.plugins.find((plugin) => plugin.id === payload.plugin)
			?.requireUniqueWebhookAccount;
	let account: Awaited<ReturnType<typeof resolveAccountFromWebhookLink>>;
	try {
		account = await resolveAccountFromWebhookLink({
			database: internal.database,
			kek: internal.kek,
			pluginId: payload.plugin,
			linkType: payload.linkType,
			externalId: payload.externalId,
			requireUnique,
			tenantId: explicitTenantId,
		});
	} catch (error) {
		// Strict routing still needs a unique account within an explicit tenant.
		if (explicitTenantId && !requireUnique)
			return { tenantId: explicitTenantId };
		throw error;
	}

	if (explicitTenantId) {
		return account?.tenant_id === explicitTenantId
			? { tenantId: explicitTenantId, accountId: account.id }
			: { tenantId: explicitTenantId };
	}
	return account ? { tenantId: account.tenant_id, accountId: account.id } : {};
}

const noAccount = (error: string, retryable: boolean): { ack: TunnelAck } => ({
	ack: { status: 'failed', retryable, error },
});

/**
 * The account a hub webhook address names (its account_ref), or the failure to
 * ack instead: running as any other account would act on, and ack, someone
 * else's event. `{}` when nothing is named, or with no database, where the SDK
 * holds one account per plugin.
 */
async function namedAccount(
	internal: CorsairInternalConfig,
	payload: { plugin?: string; account?: { id: string } },
	tenantId: string | undefined,
): Promise<{ accountId?: string } | { ack: TunnelAck }> {
	const ref = payload.account?.id;
	if (!ref || !internal.database) return {};
	if (!tenantId || !payload.plugin) {
		return noAccount(
			'This delivery names an account but no tenant or plugin',
			false,
		);
	}
	const accounts = await listAccountSummaries({
		db: internal.database.db,
		kek: internal.kek,
		integrationName: payload.plugin,
		tenantId,
	}).catch(() => null);
	if (!accounts) {
		return noAccount('Could not look up the account for this delivery', true);
	}
	const accountId = accounts.find((a) => a.ref === ref)?.id;
	// Retryable: the account's credentials may land after its first event, and an
	// unreadable identity (readIdentity yields no ref) must not drop the event.
	return accountId
		? { accountId }
		: noAccount(
				`No ${payload.plugin} account for this address in this tenant`,
				true,
			);
}

async function handleWebhookTunnel(
	corsair: unknown,
	internal: CorsairInternalConfig,
	payload: WebhookTunnelPayload,
	envelopeVerified: boolean,
): Promise<TunnelAck> {
	let resolved: Awaited<ReturnType<typeof resolveWebhookTenantId>>;
	try {
		resolved = await resolveWebhookTenantId(
			corsair,
			internal,
			payload,
			envelopeVerified,
		);
	} catch (error) {
		if (error instanceof AmbiguousWebhookAccountError)
			return noAccount(error.message, false).ack;
		throw error;
	}
	const { tenantId } = resolved;
	// Only a signed envelope may choose the account.
	const named = envelopeVerified
		? await namedAccount(internal, payload, tenantId)
		: {};
	if ('ack' in named) return named.ack;
	const accountId = named.accountId ?? resolved.accountId;
	const query = {
		...(payload.query ?? {}),
		...(tenantId ? { tenantId } : {}),
	};

	const result = await processWebhook(
		corsair as Parameters<typeof processWebhook>[0],
		payload.headers,
		payload.body,
		query,
		// Hub routed this by the plugin's own endpoint — dispatch exactly there,
		// never by body shape (MS Graph siblings are indistinguishable). Only
		// honor hubVerified when the envelope itself was authenticated — an
		// unsigned tunnel delivery must never let a caller-supplied flag skip
		// provider signature verification.
		{
			plugin: payload.plugin,
			accountId,
			accountRequired: named.accountId !== undefined,
			hubVerified: envelopeVerified && payload.hubVerified === true,
		},
	);

	if (!result.plugin) {
		return {
			status: 'failed',
			retryable: false,
			error: 'No matching webhook handler found',
		};
	}

	if (result.response && result.response.success === false) {
		// A refusal (bad signature, wrong secret) is final, but a failure on our
		// side (a 5xx, such as a tenant lookup the database couldn't answer)
		// should reach the sender as retryable so the delivery isn't lost.
		const statusCode = result.response.statusCode;
		return {
			status: 'failed',
			retryable: typeof statusCode === 'number' && statusCode >= 500,
			error:
				typeof result.response.error === 'string'
					? result.response.error
					: 'Webhook handler failed',
		};
	}

	// processWebhook spreads the handler's returnToSender into `response`, so
	// read it from its own field: a bare { validationToken } goes back as the
	// plain-text token (Microsoft Graph, Instagram, PassSlot), not as JSON.
	// Anything else keeps `response`, whose `success: true` Hub reads as the ack.
	const returnToSender = result.returnToSender;
	const responseBody =
		returnToSender &&
		typeof returnToSender.validationToken === 'string' &&
		Object.keys(returnToSender).length === 1
			? returnToSender.validationToken
			: (result.response?.data ?? result.response);

	return {
		status: 'ok',
		webhookResponse: {
			status: result.response?.statusCode ?? 200,
			body: responseBody,
			headers: result.responseHeaders,
		},
	};
}

async function handleOAuthCallbackTunnel(
	corsair: unknown,
	payload: OAuthCallbackTunnelPayload,
): Promise<TunnelAck> {
	// Envelope signature already verified by processCorsair before dispatch. Take
	// the trusted path only when Hub supplied plugin/tenant; otherwise fall back
	// to HMAC state verification (a Hub deployed before the companion change).
	await processOAuthCallback(corsair, {
		code: payload.code,
		state: payload.state,
		redirectUri: payload.redirectUri,
		callbackParams: payload.callbackParams,
		...(payload.plugin && payload.tenantId
			? { trusted: true, plugin: payload.plugin, tenantId: payload.tenantId }
			: {}),
	});
	return { status: 'ok' };
}

async function handleOAuthTokensTunnel(
	corsair: unknown,
	payload: OAuthTokensTunnelPayload,
): Promise<TunnelAck> {
	await processManagedOAuthDelivery(corsair, {
		plugin: payload.plugin,
		tenantId: payload.tenantId,
		accessToken: payload.accessToken,
		refreshToken: payload.refreshToken,
		expiresIn: payload.expiresIn,
		scope: payload.scope,
		userAccessToken: payload.userAccessToken,
		authType: payload.authType,
		providerData: payload.providerData,
		account: payload.account,
		accounts: payload.accounts,
	});
	return { status: 'ok' };
}

export async function applyPermissionDecision(
	corsair: unknown,
	token: string,
	decision: 'approved' | 'denied',
	choice?: string,
): Promise<void> {
	const ack = await handlePermissionDecisionTunnel(
		corsair,
		{ token, choice },
		decision,
	);
	if (ack.status !== 'ok') {
		throw new Error(ack.error ?? 'Permission decision failed');
	}
}

async function handlePermissionDecisionTunnel(
	corsair: unknown,
	payload: PermissionDecisionTunnelPayload,
	decision: 'approved' | 'denied',
): Promise<TunnelAck> {
	const internal = getCorsairInternal(corsair);
	const token = payload.token?.trim();
	if (!token) {
		return {
			status: 'failed',
			retryable: false,
			error: 'Permission token is required',
		};
	}

	if (!internal.database) {
		return {
			status: 'failed',
			retryable: false,
			error: 'Database not configured',
		};
	}

	const now = new Date().toISOString();
	const record = await internal.database.db
		.selectFrom('corsair_permissions')
		.selectAll()
		.where('token', '=', token)
		.executeTakeFirst();

	if (!record) {
		return {
			status: 'failed',
			retryable: false,
			error: 'Permission not found',
		};
	}

	if (record.status !== 'pending') {
		return decisionStands(record.status, decision);
	}

	if (record.expires_at < now) {
		await internal.database.db
			.updateTable('corsair_permissions')
			.set({ status: 'expired', updated_at: new Date() })
			.where('id', '=', record.id)
			.where('status', '=', 'pending')
			.execute();
		return {
			status: 'failed',
			retryable: false,
			error: 'Permission has expired',
		};
	}

	const asked = readProviderRequest(record);
	let chosen: { provider_request: string } | undefined;
	if (asked && decision === 'approved') {
		try {
			chosen = { provider_request: withChoice(asked, payload.choice) };
		} catch (error) {
			return {
				status: 'failed',
				retryable: false,
				error: error instanceof Error ? error.message : String(error),
			};
		}
	}

	// Only while still pending: a second delivery that read the record earlier
	// must not reopen an approval that has been used, or undo a denial.
	const applied = await internal.database.db
		.updateTable('corsair_permissions')
		.set({ status: decision, updated_at: new Date(), ...chosen })
		.where('id', '=', record.id)
		.where('status', '=', 'pending')
		.returning('id')
		.executeTakeFirst();
	if (applied) return { status: 'ok' };

	const decided = await internal.database.db
		.selectFrom('corsair_permissions')
		.select('status')
		.where('id', '=', record.id)
		.executeTakeFirst();
	return decisionStands(decided?.status, decision);
}

/**
 * The answer for a decision on a request someone already decided. A repeat of
 * the same decision is fine. The opposite one is refused, so nobody is told
 * they denied an action that was approved.
 */
function decisionStands(
	status: CorsairPermission['status'] | undefined,
	decision: 'approved' | 'denied',
): TunnelAck {
	const refused = (error: string): TunnelAck => ({
		status: 'failed',
		retryable: false,
		error,
	});
	if (!status) return refused('Permission not found');
	if (status === 'expired') {
		// Nothing will run, which is what a denial asked for.
		return decision === 'denied'
			? { status: 'ok' }
			: refused('Permission has expired');
	}
	const wasDenied = status === 'denied';
	if (wasDenied === (decision === 'denied')) return { status: 'ok' };
	return refused(
		`This request was already ${wasDenied ? 'denied' : 'approved'}.`,
	);
}

async function handleAuthCredentialsTunnel(
	corsair: unknown,
	payload: AuthCredentialsTunnelPayload,
): Promise<TunnelAck> {
	try {
		await processAuthCredentialsDelivery(corsair, payload);
		return { status: 'ok' };
	} catch (error) {
		return {
			status: 'failed',
			retryable: false,
			error:
				error instanceof Error ? error.message : 'Credential delivery failed',
		};
	}
}

async function handleIntegrationCredentialsTunnel(
	corsair: unknown,
	payload: IntegrationCredentialsTunnelPayload,
): Promise<TunnelAck> {
	try {
		await processIntegrationCredentialsDelivery(corsair, payload);
		return { status: 'ok' };
	} catch (error) {
		return {
			status: 'failed',
			retryable: false,
			error:
				error instanceof Error
					? error.message
					: 'Integration credential delivery failed',
		};
	}
}

/**
 * Scopes the root Corsair instance to the run's tenant. Multi-tenant apps expose
 * plugin namespaces only via `withTenant(...)`; the root wrapper does not, so a
 * workflow calling `corsair.github.api.*` needs the tenant-scoped client. For
 * single-tenant apps there is no `withTenant`, so the instance is used as-is.
 */
function scopeCorsairToTenant(corsair: unknown, tenantId: string): unknown {
	const candidate = corsair as {
		withTenant?: (tenantId: string) => unknown;
	} | null;
	if (tenantId && typeof candidate?.withTenant === 'function') {
		return candidate.withTenant(tenantId);
	}
	return corsair;
}

async function handleRunTunnel(
	corsair: unknown,
	payload: RunTunnelPayload,
): Promise<TunnelAck> {
	try {
		// Scope to the tenant BEFORE handing the client to workflow `main`, so the
		// generated code's `corsair.<plugin>.api.*` calls resolve the right tenant's
		// credentials. Dropping this silently breaks every multi-tenant run.
		const tenantScopedCorsair = scopeCorsairToTenant(corsair, payload.tenantId);
		const result: RunResultPayload = await executeWorkflowRun({
			corsair: tenantScopedCorsair,
			code: payload.code,
			payload: payload.trigger?.payload ?? null,
			memoizedSteps: payload.memoizedSteps,
		});
		// The envelope was processed successfully regardless of whether the workflow
		// itself succeeded — Hub reads the run status/steps from `run` in the ack
		// body. Nested under `run` so the ack's own `status: 'ok'` (envelope
		// success) doesn't collide with the run's `status: 'completed'|'failed'`.
		return {
			status: 'ok',
			webhookResponse: {
				status: 200,
				body: { status: 'ok', run: result } satisfies ServerDeliveryAckBody,
			},
		};
	} catch (error) {
		// Only reached for infrastructure-level failures (e.g. code failed to load).
		return {
			status: 'failed',
			retryable: true,
			error: error instanceof Error ? error.message : 'Workflow run failed',
		};
	}
}

async function handleProbeTunnel(
	corsair: unknown,
	payload: ProbeTunnelPayload,
): Promise<TunnelAck> {
	try {
		// Same tenant scoping as a run: the read-only script resolves the right
		// tenant's credentials. `runReadonlyProbe` runs it under runReadonly, so a
		// write/destructive call throws and comes back as `{ status: 'error' }`.
		const tenantScopedCorsair = scopeCorsairToTenant(corsair, payload.tenantId);
		const probe = await runReadonlyProbe({
			corsair: tenantScopedCorsair,
			code: payload.code,
			timeoutMs: payload.timeoutMs,
		});
		// Envelope succeeded regardless of the script outcome — Hub reads `probe` from
		// the ack. Nested so the ack's own `status: 'ok'` doesn't collide with the
		// probe's `status: 'ok' | 'error'`.
		return {
			status: 'ok',
			webhookResponse: {
				status: 200,
				body: { status: 'ok', probe } satisfies ServerDeliveryAckBody,
			},
		};
	} catch (error) {
		// runReadonlyProbe never throws; this only fires if tenant scoping fails,
		// which is deterministic — not worth retrying.
		return {
			status: 'failed',
			retryable: false,
			error: error instanceof Error ? error.message : 'Probe failed',
		};
	}
}

export type ProcessCorsairOptions = {
	/** HMAC signing secret shared with the tunnel relay. Required unless allowUnsignedTunnel is true. */
	signingSecret?: string;
	/** Local development only. Skips signature verification when signingSecret is omitted. */
	allowUnsignedTunnel?: boolean;
	/**
	 * Opt-in to executing Hub-delivered workflow code (`type: 'run'`). Off by
	 * default because it dynamically evaluates code in-process. See the warning in
	 * workflows/execute.ts — sandbox before enabling in production.
	 */
	allowWorkflowExecution?: boolean;
};

export async function processCorsair(
	corsair: unknown,
	request: ProcessCorsairRequest,
	options: ProcessCorsairOptions = {},
): Promise<TunnelAck> {
	const internal = getCorsairInternal(corsair);
	const signatureHeader = normalizeHeader(
		request.headers,
		'x-corsair-signature',
	);
	const timestampHeader = normalizeHeader(
		request.headers,
		'x-corsair-timestamp',
	);
	const nonceHeader = normalizeHeader(request.headers, 'x-corsair-nonce');

	// hubVerified may only be trusted once we have authenticated the envelope.
	// Unsigned tunnel deliveries leave this false, so a caller-supplied
	// hubVerified can never skip provider verification downstream.
	let envelopeVerified = false;

	if (!options.signingSecret?.trim()) {
		if (!options.allowUnsignedTunnel) {
			return {
				status: 'failed',
				retryable: false,
				error: 'Tunnel signing secret is required',
			};
		}
	} else {
		const verification = verifySignedTunnelDelivery({
			body: request.body,
			signatureHeader,
			timestampHeader,
			signingSecret: options.signingSecret,
		});
		if (!verification.ok) {
			return {
				status: 'failed',
				retryable: false,
				error: verification.error,
			};
		}

		if (!nonceHeader?.trim()) {
			return {
				status: 'failed',
				retryable: false,
				error: 'Missing tunnel nonce',
			};
		}

		const replayCheck = consumeDeliveryReplayKey(
			`nonce:${nonceHeader.trim()}`,
			SIGNED_TUNNEL_REPLAY_WINDOW_MS,
		);
		if (!replayCheck.ok) {
			return {
				status: 'failed',
				retryable: false,
				error: replayCheck.error,
			};
		}

		envelopeVerified = true;
	}

	let envelope: TunnelEnvelope;
	try {
		envelope = JSON.parse(request.body) as TunnelEnvelope;
	} catch {
		return {
			status: 'failed',
			retryable: false,
			error: 'Invalid tunnel envelope JSON',
		};
	}

	if ((envelope.type as string) === 'connect.status') {
		return {
			status: 'failed',
			retryable: false,
			error:
				'connect.status is deprecated; use connections.sync signed delivery instead',
		};
	}

	switch (envelope.type) {
		case 'webhook':
			return handleWebhookTunnel(
				corsair,
				internal,
				envelope.payload as WebhookTunnelPayload,
				envelopeVerified,
			);
		case 'oauth.callback':
			return handleOAuthCallbackTunnel(
				corsair,
				envelope.payload as OAuthCallbackTunnelPayload,
			);
		case 'oauth.tokens':
			return handleOAuthTokensTunnel(
				corsair,
				envelope.payload as OAuthTokensTunnelPayload,
			);
		case 'permission.approve':
			return handlePermissionDecisionTunnel(
				corsair,
				envelope.payload as PermissionDecisionTunnelPayload,
				'approved',
			);
		case 'permission.deny':
			return handlePermissionDecisionTunnel(
				corsair,
				envelope.payload as PermissionDecisionTunnelPayload,
				'denied',
			);
		case 'auth.credentials':
			return handleAuthCredentialsTunnel(
				corsair,
				envelope.payload as AuthCredentialsTunnelPayload,
			);
		case 'integration.credentials':
			return handleIntegrationCredentialsTunnel(
				corsair,
				envelope.payload as IntegrationCredentialsTunnelPayload,
			);
		case 'connect.create_link':
			return handleConnectCreateLinkTunnel(
				corsair,
				envelope.payload as ConnectCreateLinkTunnelPayload,
			);
		case 'connections.sync': {
			const signingSecret = options.signingSecret?.trim();
			if (!signingSecret) {
				return {
					status: 'failed',
					retryable: false,
					error: 'Tunnel signing secret is required for connections.sync',
				};
			}
			return handleConnectionsSyncTunnel(corsair, signingSecret);
		}
		case 'webhook.subscribe':
		case 'webhook.unsubscribe': {
			// The subscribe reply carries a vendor secret, so only a verified envelope and a sealing key will do.
			const signingSecret = options.signingSecret?.trim();
			if (!envelopeVerified || !signingSecret) {
				return {
					status: 'failed',
					retryable: false,
					error: `A signed tunnel is required for ${envelope.type}`,
				};
			}
			return envelope.type === 'webhook.subscribe'
				? handleWebhookSubscribeTunnel(
						corsair,
						envelope.payload as WebhookSubscribeTunnelPayload,
						signingSecret,
					)
				: handleWebhookUnsubscribeTunnel(
						corsair,
						envelope.payload as WebhookUnsubscribeTunnelPayload,
					);
		}
		case 'run':
			if (!options.allowWorkflowExecution) {
				return {
					status: 'failed',
					retryable: false,
					error:
						'Workflow execution is not enabled (set allowWorkflowExecution: true)',
				};
			}
			return handleRunTunnel(corsair, envelope.payload as RunTunnelPayload);
		case 'probe':
			// Same gate as `run`: a probe still executes Hub-authored code (read-only).
			// Could be split into its own flag if a tenant ever needs authoring probes
			// without enabling full execution.
			if (!options.allowWorkflowExecution) {
				return {
					status: 'failed',
					retryable: false,
					error:
						'Workflow execution is not enabled (set allowWorkflowExecution: true)',
				};
			}
			return handleProbeTunnel(corsair, envelope.payload as ProbeTunnelPayload);
		default:
			return {
				status: 'failed',
				retryable: false,
				error: `Unsupported tunnel type: ${String(envelope.type)}`,
			};
	}
}
