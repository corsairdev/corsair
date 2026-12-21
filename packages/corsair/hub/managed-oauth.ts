import { createAccountKeyManager } from '../core';
import {
	AccountSelectionError,
	listAccountSummaries,
	upsertAccount,
} from '../core/account-lookup';
import { getCallableProperty } from '../core/utils/callable';
import {
	getCorsairInternal,
	requireCorsairPlugin,
} from '../core/utils/corsair-instance';
import { getPluginAuthType } from '../core/utils/plugin-auth';
import { subscribeAndStoreLink } from '../oauth/subscribe-and-store';
import { resolveOAuthWebhookTenantLink } from '../webhooks/resolve-oauth-tenant-link';
import { setWebhookTenantLink } from '../webhooks/tenant-links';
import { ensureCorsairProvisionedForTenant } from './internal/provision';
import {
	registerHubWebhookTenantLink,
	reportPluginConnectionStatus,
} from './report-connection-status';

export type ManagedOAuthDeliveryErrorCode =
	| 'invalid_corsair_instance'
	| 'no_database'
	| 'plugin_not_found'
	| 'no_access_token'
	| 'invalid_account_client'
	| AccountSelectionError['code'];

export class ManagedOAuthDeliveryError extends Error {
	readonly code: ManagedOAuthDeliveryErrorCode;

	constructor(code: ManagedOAuthDeliveryErrorCode, message: string) {
		super(message);
		this.name = 'ManagedOAuthDeliveryError';
		this.code = code;
	}
}

export type ProcessManagedOAuthDeliveryOptions = {
	plugin: string;
	tenantId: string;
	accessToken: string;
	refreshToken?: string;
	expiresIn?: number;
	scope?: string;
	// The connecting user's own token beside the app's,
	// stored only when the plugin declares a `user_token` account field.
	userAccessToken?: string;
	authType?: 'managed' | 'oauth_2';
	/** An imported grant's client, only on signed server deliveries. */
	accountClient?: { clientId: string; clientSecret: string };
	// Provider token-body identity (Slack team, Notion workspace_id, …) the Hub
	// forwards so the tenant-link resolver can read it. Absent = API-call class.
	providerData?: Record<string, unknown>;
	// Provider account identity; absent = the tenant's default account.
	account?: { id: string; label?: string };
	// Every account the hub holds for this plugin and tenant, oldest first, so
	// an account from before names can be told apart from the one being delivered.
	accounts?: { id: string; label?: string }[];
};

export type ProcessManagedOAuthDeliveryResult = {
	plugin: string;
	tenantId: string;
};

// Fields delivery fills itself, or that hold secrets, never come from provider data.
const PROVIDER_FIELD_SKIP = new Set([
	'user_token',
	'access_token',
	'refresh_token',
	'expires_at',
	'scope',
	'webhook_signature',
]);
const PROVIDER_FIELD_MAX = 2048;

/**
 * The token answer can carry settings every later call needs: Zoho's api_domain
 * (the data center's API host), Salesforce's instance_url. Each account field
 * the plugin declares for this auth type is stored when the provider data has a
 * string under the same name, so the plugin reads it like any other key.
 */
export async function storeProviderAccountFields(
	// unknown: the key manager's setters are generated per declared field
	// (set_<field>), so its static type can't name them; each one is looked up
	// and checked at run time with getCallableProperty.
	accountKm: unknown,
	fields: readonly string[],
	// unknown: a provider's token answer is untyped JSON; a value is used only
	// after it is checked to be a string.
	providerData: Record<string, unknown> | undefined,
): Promise<string[]> {
	const stored: string[] = [];
	for (const [field, value] of Object.entries(
		providerAccountFields(fields, providerData),
	)) {
		const set = getCallableProperty(accountKm, `set_${field}`);
		if (!set) continue;
		await set(value);
		stored.push(field);
	}
	return stored;
}

function providerAccountFields(
	fields: readonly string[],
	providerData?: Record<string, unknown>,
) {
	const values: Record<string, string> = {};
	if (!providerData) return values;
	for (const field of fields) {
		if (PROVIDER_FIELD_SKIP.has(field)) continue;
		const value = providerData[field];
		if (typeof value !== 'string') continue;
		const trimmed = value.trim();
		if (!trimmed || trimmed.length > PROVIDER_FIELD_MAX) continue;
		values[field] = trimmed;
	}
	return values;
}

// Stores managed OAuth tokens delivered from the hub after a successful connect.
export async function processManagedOAuthDelivery(
	corsair: unknown,
	options: ProcessManagedOAuthDeliveryOptions,
): Promise<ProcessManagedOAuthDeliveryResult> {
	const {
		plugin: pluginId,
		tenantId,
		accessToken,
		refreshToken,
		expiresIn,
		scope,
		userAccessToken,
		authType = 'managed',
		providerData,
	} = options;
	// Delivery payloads are untyped at runtime; a blank id means no account.
	const account =
		typeof options.account?.id === 'string' && options.account.id.trim()
			? {
					id: options.account.id,
					...(typeof options.account.label === 'string' && {
						label: options.account.label,
					}),
				}
			: undefined;
	const hubAccounts = Array.isArray(options.accounts)
		? options.accounts.flatMap((a) =>
				typeof a?.id === 'string' && a.id.trim()
					? [
							{
								id: a.id,
								...(typeof a.label === 'string' && { label: a.label }),
							},
						]
					: [],
			)
		: undefined;

	if (!accessToken.trim()) {
		throw new ManagedOAuthDeliveryError(
			'no_access_token',
			'Managed OAuth delivery missing access_token',
		);
	}

	const internal = getCorsairInternal(
		corsair,
		() =>
			new ManagedOAuthDeliveryError(
				'invalid_corsair_instance',
				'Invalid corsair instance',
			),
	);

	if (!internal.database) {
		throw new ManagedOAuthDeliveryError(
			'no_database',
			'No database configured on corsair instance',
		);
	}

	const plugin = requireCorsairPlugin(
		internal,
		pluginId,
		(message) => new ManagedOAuthDeliveryError('plugin_not_found', message),
	);

	const client = options.accountClient;
	if (
		client !== undefined &&
		(authType !== 'oauth_2' ||
			getPluginAuthType(plugin) !== 'oauth_2' ||
			typeof client?.clientId !== 'string' ||
			!client.clientId.trim() ||
			typeof client.clientSecret !== 'string' ||
			!client.clientSecret.trim() ||
			typeof refreshToken !== 'string' ||
			!refreshToken.trim())
	) {
		throw new ManagedOAuthDeliveryError(
			'invalid_account_client',
			'An account OAuth client requires a complete OAuth 2 grant',
		);
	}
	await ensureCorsairProvisionedForTenant(corsair, tenantId);

	let accountId: string | undefined;
	if (!account && internal.multiAccount) {
		// Without a name, the delivery would land on the oldest account.
		const accounts = await listAccountSummaries({
			db: internal.database.db,
			kek: internal.kek,
			integrationName: pluginId,
			tenantId,
		});
		if (accounts.length > 1) {
			throw new ManagedOAuthDeliveryError(
				'account_required',
				`${pluginId} has ${accounts.length} accounts for tenant "${tenantId}": the delivery must name one`,
			);
		}
	}
	if (account) {
		try {
			({ accountId } = await upsertAccount({
				database: internal.database,
				kek: internal.kek,
				integrationName: pluginId,
				tenantId,
				identity: account,
				allowMany: internal.multiAccount,
				...(hubAccounts && { hubAccounts }),
			}));
		} catch (error) {
			if (error instanceof AccountSelectionError) {
				throw new ManagedOAuthDeliveryError(error.code, error.message);
			}
			throw error;
		}
	}

	const extraAccountFields = plugin.authConfig?.[authType]?.account ?? [];
	const accountKm = createAccountKeyManager({
		account: account
			? {
					ref: account.id,
					deliveryRowId: accountId,
				}
			: undefined,
		authType,
		integrationName: pluginId,
		tenantId,
		kek: internal.kek,
		database: internal.database,
		extraAccountFields,
	});

	const expiresAt = expiresIn
		? String(Math.floor(Date.now() / 1000) + expiresIn)
		: undefined;
	const saveGrant =
		'saveOAuthGrant' in accountKm ? accountKm.saveOAuthGrant : undefined;
	if (saveGrant) {
		await saveGrant({
			accessToken,
			refreshToken,
			expiresAt,
			scope,
			accountClient: client,
			fields: providerAccountFields(extraAccountFields, providerData),
		});
	} else if (accountKm.saveManagedTokens) {
		// A refresh must see the complete old or new grant, even mid-delivery.
		await accountKm.saveManagedTokens(
			{
				access_token: accessToken,
				refresh_token: refreshToken,
				scope,
			},
			expiresAt,
		);
	} else {
		await accountKm.set_access_token(accessToken);
		if (refreshToken) await accountKm.set_refresh_token(refreshToken);
		if (expiresAt) await accountKm.set_expires_at(expiresAt);
		if (scope) await accountKm.set_scope(scope);
	}
	if (userAccessToken && extraAccountFields.includes('user_token')) {
		await getCallableProperty(accountKm, 'set_user_token')?.(userAccessToken);
	}
	if (!saveGrant) {
		await storeProviderAccountFields(
			accountKm,
			extraAccountFields,
			providerData,
		);
	}

	// Ack the stored token to Hub so the grid and list_connections flip to
	// connected. The webhook-link block below only adds inbound routing —
	// connection status must not depend on it.
	await reportPluginConnectionStatus(corsair, {
		plugin,
		tenantId,
	}).catch(() => {});

	try {
		const tenantLink = await resolveOAuthWebhookTenantLink(
			internal.plugins,
			pluginId,
			{
				access_token: accessToken,
				refresh_token: refreshToken,
				scope,
				...providerData,
			},
		);
		if (tenantLink) {
			try {
				await setWebhookTenantLink({
					database: internal.database,
					kek: internal.kek,
					pluginId,
					tenantId,
					link: tenantLink,
					authType,
					extraAccountFields,
					accountId,
					accountRef: account?.id,
				});
			} catch (error) {
				console.warn(
					`[corsair:managed-oauth] Failed to persist webhook tenant link for '${pluginId}' tenant '${tenantId}':`,
					error,
				);
			}

			// Hub mode: forward the identity so Hub can route inbound webhooks.
			// Fire-and-forget: never block the OAuth delivery on Hub availability.
			if (internal.hub) {
				void registerHubWebhookTenantLink(internal.hub, {
					plugin: pluginId,
					tenantId,
					link: tenantLink,
					authType,
				});
			}
		}
	} catch (error) {
		console.warn(
			`[corsair:managed-oauth] Failed to resolve webhook tenant link for '${pluginId}' tenant '${tenantId}':`,
			error,
		);
	}

	try {
		await subscribeAndStoreLink({
			corsair,
			internal,
			plugin,
			tenantId,
			keys: accountKm,
			authType,
			accountId,
			accountRef: account?.id,
		});
	} catch (error) {
		console.warn(
			`[corsair:managed-oauth] subscribe failed for '${pluginId}' tenant '${tenantId}':`,
			error,
		);
	}

	return { plugin: pluginId, tenantId };
}
