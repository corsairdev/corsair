import type { CorsairPlugin, PluginAuthConfig } from '../core';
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
import { getAccountFields, getPluginAuthType } from '../core/utils/plugin-auth';
import { ensureCorsairProvisionedForTenant } from './internal/provision';
import { reportPluginConnectionStatus } from './report-connection-status';

export type AuthCredentialsDeliveryErrorCode =
	| 'invalid_corsair_instance'
	| 'no_database'
	| 'plugin_not_found'
	| 'invalid_credentials'
	| AccountSelectionError['code'];

export class AuthCredentialsDeliveryError extends Error {
	readonly code: AuthCredentialsDeliveryErrorCode;

	constructor(code: AuthCredentialsDeliveryErrorCode, message: string) {
		super(message);
		this.name = 'AuthCredentialsDeliveryError';
		this.code = code;
	}
}

export type ProcessAuthCredentialsDeliveryOptions = {
	plugin: string;
	tenantId: string;
	credentials: Record<string, string>;
	// Which of the tenant's accounts this key is for, as Hub named it (a key
	// says nothing about who it belongs to). Absent = the tenant's only account.
	account?: { id: string; label?: string };
	// Every account Hub holds for this plugin and tenant, oldest first, so a key
	// stored before accounts had names is told apart from the one being added.
	accounts?: { id: string; label?: string }[];
};

// Delivery payloads are untyped at runtime; a blank id means no account.
export function deliveredAccount(
	value: unknown,
): { id: string; label?: string } | undefined {
	const a = value as { id?: unknown; label?: unknown } | null | undefined;
	if (typeof a?.id !== 'string' || !a.id.trim()) return undefined;
	return {
		id: a.id,
		...(typeof a.label === 'string' && a.label.trim() && { label: a.label }),
	};
}

export function deliveredAccounts(
	value: unknown,
): { id: string; label?: string }[] | undefined {
	if (!Array.isArray(value)) return undefined;
	return value.flatMap((a) => {
		const account = deliveredAccount(a);
		return account ? [account] : [];
	});
}

export type ProcessAuthCredentialsDeliveryResult = {
	plugin: string;
	tenantId: string;
};

export function credentialFields(
	plugin: CorsairPlugin,
	authType: 'api_key' | 'bot_token' | 'managed_pricing',
	credentials: Record<string, string | undefined>,
) {
	const accountFields = new Set(getAccountFields(plugin, authType));
	// Checked before any account is made or renamed, so a refused key changes nothing.
	const fields: [string, string][] = [];
	for (const [field, raw] of Object.entries(credentials)) {
		const value = raw?.trim();
		if (!value) continue;
		if (!accountFields.has(field)) {
			throw new AuthCredentialsDeliveryError(
				'invalid_credentials',
				`Unknown credential field '${field}' for plugin '${plugin.id}'`,
			);
		}
		fields.push([field, value]);
	}
	if (fields.length === 0) {
		throw new AuthCredentialsDeliveryError(
			'invalid_credentials',
			'Provide at least one credential field to save',
		);
	}
	return { accountFields, fields };
}

export async function processAuthCredentialsDelivery(
	corsair: unknown,
	options: ProcessAuthCredentialsDeliveryOptions,
): Promise<ProcessAuthCredentialsDeliveryResult> {
	const internal = getCorsairInternal(
		corsair,
		() =>
			new AuthCredentialsDeliveryError(
				'invalid_corsair_instance',
				'Invalid corsair instance',
			),
	);

	if (!internal.database) {
		throw new AuthCredentialsDeliveryError(
			'no_database',
			'Database not configured',
		);
	}

	const plugin = requireCorsairPlugin(
		internal,
		options.plugin,
		(message) => new AuthCredentialsDeliveryError('plugin_not_found', message),
	);
	const authType = getPluginAuthType(plugin);
	if (!authType) {
		throw new AuthCredentialsDeliveryError(
			'invalid_credentials',
			`Plugin '${plugin.id}' has no authType configured`,
		);
	}

	if (authType === 'oauth_2' || authType === 'managed') {
		throw new AuthCredentialsDeliveryError(
			'invalid_credentials',
			'OAuth plugins must be connected via sign-in, not credentials delivery',
		);
	}

	const authConfig = plugin.authConfig as PluginAuthConfig | undefined;
	const extraAccountFields = authConfig?.[authType]?.account ?? [];

	const { fields } = credentialFields(plugin, authType, options.credentials);

	await ensureCorsairProvisionedForTenant(corsair, options.tenantId);

	const account = deliveredAccount(options.account);
	const hubAccounts = deliveredAccounts(options.accounts);
	if (account) {
		try {
			await upsertAccount({
				database: internal.database,
				kek: internal.kek,
				integrationName: options.plugin,
				tenantId: options.tenantId,
				identity: account,
				allowMany: internal.multiAccount,
				...(hubAccounts && { hubAccounts }),
			});
		} catch (error) {
			if (error instanceof AccountSelectionError) {
				throw new AuthCredentialsDeliveryError(error.code, error.message);
			}
			throw error;
		}
	} else if (internal.multiAccount) {
		// Without a name the key would land on the oldest of several keys.
		const accounts = await listAccountSummaries({
			db: internal.database.db,
			kek: internal.kek,
			integrationName: options.plugin,
			tenantId: options.tenantId,
		});
		if (accounts.length > 1) {
			throw new AuthCredentialsDeliveryError(
				'account_required',
				`${options.plugin} has ${accounts.length} accounts for tenant "${options.tenantId}": the delivery must name one`,
			);
		}
	}

	const accountKeyManager = createAccountKeyManager({
		account: account ? { ref: account.id } : undefined,
		authType,
		integrationName: options.plugin,
		tenantId: options.tenantId,
		kek: internal.kek,
		database: internal.database,
		extraAccountFields,
	});

	for (const [field, value] of fields) {
		const setter = getCallableProperty(accountKeyManager, `set_${field}`);
		if (!setter) {
			throw new AuthCredentialsDeliveryError(
				'invalid_credentials',
				`Cannot set credential field '${field}' for plugin '${options.plugin}'`,
			);
		}
		await setter(value);
	}

	// Ack the stored credential to Hub so the grid and list_connections flip to
	// connected. Never let a reporting failure surface as a failed delivery.
	await reportPluginConnectionStatus(corsair, {
		plugin,
		tenantId: options.tenantId,
	}).catch(() => {});

	return {
		plugin: options.plugin,
		tenantId: options.tenantId,
	};
}
