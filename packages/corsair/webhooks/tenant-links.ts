import { findAccountRow } from '../core/account-lookup';
import {
	decryptConfig,
	decryptDEK,
	decryptWithDEK,
	encryptConfig,
} from '../core/auth/encryption';
import { createAccountKeyManager } from '../core/auth/key-manager';
import type { AuthTypes } from '../core/constants';
import type { WebhookTenantMatch } from '../core/webhooks';
import type { CorsairAccount } from '../db';
import type { CorsairDatabase } from '../db/kysely/database';

const parseConfig = (config: unknown): Record<string, unknown> => {
	if (!config) return {};
	if (typeof config === 'string') {
		try {
			return JSON.parse(config) as Record<string, unknown>;
		} catch {
			return {};
		}
	}
	return config as Record<string, unknown>;
};

export type WebhookTenantLink = WebhookTenantMatch;

type ResolvedAccount = {
	integrationId: string;
	accountId: string;
};

async function resolveAccountForTenant(options: {
	database: CorsairDatabase;
	pluginId: string;
	tenantId: string;
}): Promise<ResolvedAccount> {
	const integration = await options.database.db
		.selectFrom('corsair_integrations')
		.selectAll()
		.where('name', '=', options.pluginId)
		.executeTakeFirst();

	if (!integration) {
		throw new Error(
			`Integration '${options.pluginId}' not found. Run setupCorsair before registering webhook tenant links.`,
		);
	}

	const account = await findAccountRow(options.database.db, {
		tenantId: options.tenantId,
		integrationId: integration.id,
	});

	if (!account) {
		throw new Error(
			`Account not found for tenant '${options.tenantId}' and integration '${options.pluginId}'.`,
		);
	}

	return {
		integrationId: integration.id,
		accountId: account.id,
	};
}

async function writeEncryptedAccountLinkField(options: {
	database: CorsairDatabase;
	kek: string;
	accountId: string;
	link: WebhookTenantLink;
}): Promise<void> {
	const { accountId, kek, link } = options;
	// The whole config is written back, so read it under the row's write lock.
	// An unlocked read can put back a refresh token that was just replaced.
	await options.database.db.transaction().execute(async (trx) => {
		await trx
			.updateTable('corsair_accounts')
			.set({ updated_at: new Date() })
			.where('id', '=', accountId)
			.execute();
		const account = await trx
			.selectFrom('corsair_accounts')
			.selectAll()
			.where('id', '=', accountId)
			.executeTakeFirst();
		if (!account?.dek) {
			throw new Error(`Account '${accountId}' has no DEK.`);
		}

		const dek = await decryptDEK(account.dek, kek);
		const storedConfig = parseConfig(account.config) as Record<string, string>;
		const config =
			Object.keys(storedConfig).length > 0
				? decryptConfig(storedConfig, dek)
				: {};
		config[link.linkType] = link.externalId;
		await trx
			.updateTable('corsair_accounts')
			.set({ config: encryptConfig(config, dek), updated_at: new Date() })
			.where('id', '=', accountId)
			.execute();
	});
}

export async function setWebhookTenantLink(options: {
	database: CorsairDatabase;
	kek: string;
	pluginId: string;
	tenantId: string;
	link: WebhookTenantLink;
	authType?: AuthTypes;
	extraAccountFields?: readonly string[];
	// Target a specific account row; absent = the tenant's default account.
	accountId?: string;
	// The identity the write is for; the account must still answer to it.
	accountRef?: string;
	/** Guard a delayed OAuth resolver against a concurrent reconnect. */
	expectedLogin?: string;
}): Promise<void> {
	const {
		database,
		kek,
		pluginId,
		tenantId,
		link,
		authType,
		extraAccountFields = [],
	} = options;

	const accountId =
		options.accountId ??
		(await resolveAccountForTenant({ database, pluginId, tenantId })).accountId;

	const accountRef = options.accountRef ?? options.accountId;
	let wroteViaKeyManager = false;

	if (authType) {
		const accountKeyManager = createAccountKeyManager({
			authType,
			integrationName: pluginId,
			tenantId,
			kek,
			database,
			// Older plugins can resolve a link they never declared. Route those
			// writes through the locked setter too, never the unguarded fallback.
			extraAccountFields:
				options.expectedLogin && !extraAccountFields.includes(link.linkType)
					? [...extraAccountFields, link.linkType]
					: extraAccountFields,
			expectedLogin: options.expectedLogin,
			account: accountRef ? { ref: accountRef } : undefined,
		});
		const setterName = `set_${link.linkType}`;
		const setter = (accountKeyManager as Record<string, unknown>)[setterName];
		if (typeof setter === 'function') {
			await (setter as (value: string) => Promise<void>)(link.externalId);
			wroteViaKeyManager = true;
		}
	}

	if (!wroteViaKeyManager) {
		if (options.expectedLogin) {
			throw new Error(
				'Guarded webhook links require a registered account field',
			);
		}
		await writeEncryptedAccountLinkField({
			database,
			kek,
			accountId,
			link,
		});
	}
}

/** No retry can fix this: the delivery itself doesn't say which account it is for. */
export class AmbiguousWebhookAccountError extends Error {
	constructor(pluginId: string) {
		super(`Several ${pluginId} accounts match this webhook link`);
		Object.setPrototypeOf(this, new.target.prototype);
		this.name = 'AmbiguousWebhookAccountError';
	}
}

export type ResolveAccountFromWebhookLinkInput = {
	database: CorsairDatabase;
	kek: string;
	pluginId: string;
	linkType: string;
	externalId: string;
	tenantId?: string;
	requireUnique?: boolean;
};

/**
 * The accounts whose stored link matches, in query order.
 *
 * Runs one SQL query scoped to the plugin, then decrypts only the requested
 * link field per account using the account DEK and KEK.
 */
async function* matchingAccounts(
	options: Omit<ResolveAccountFromWebhookLinkInput, 'requireUnique'>,
): AsyncGenerator<CorsairAccount> {
	const { database, kek, pluginId, linkType, externalId, tenantId } = options;

	let query = database.db
		.selectFrom('corsair_accounts as accounts')
		.innerJoin(
			'corsair_integrations as integrations',
			'integrations.id',
			'accounts.integration_id',
		)
		.selectAll('accounts')
		.where('integrations.name', '=', pluginId);
	if (tenantId) query = query.where('accounts.tenant_id', '=', tenantId);

	for (const account of await query.execute()) {
		if (!account.dek) continue;

		try {
			const dek = await decryptDEK(account.dek, kek);
			const storedConfig = parseConfig(account.config) as Record<
				string,
				string
			>;
			const encryptedValue = storedConfig[linkType];
			if (!encryptedValue) continue;

			const decryptedValue = decryptWithDEK(encryptedValue, dek);
			if (decryptedValue !== externalId) continue;
		} catch {
			continue;
		}
		yield account;
	}
}

/** Every account a webhook tenant link matches, such as two users in one Slack workspace. */
export async function resolveAccountsFromWebhookLink(
	options: ResolveAccountFromWebhookLinkInput,
): Promise<CorsairAccount[]> {
	const matches: CorsairAccount[] = [];
	for await (const account of matchingAccounts(options)) {
		if (options.requireUnique && matches.length > 0)
			throw new AmbiguousWebhookAccountError(options.pluginId);
		matches.push(account);
	}
	return matches;
}

/** The first corsair_accounts row a webhook tenant link matches. */
export async function resolveAccountFromWebhookLink(
	options: ResolveAccountFromWebhookLinkInput,
): Promise<CorsairAccount | null> {
	if (options.requireUnique)
		return (await resolveAccountsFromWebhookLink(options))[0] ?? null;
	for await (const account of matchingAccounts(options)) return account;
	return null;
}

export async function resolveTenantIdFromWebhookLink(options: {
	database: CorsairDatabase;
	kek: string;
	pluginId: string;
	linkType: string;
	externalId: string;
}): Promise<string | null> {
	const account = await resolveAccountFromWebhookLink(options);
	return account?.tenant_id ?? null;
}

export async function resolveTenantFromWebhookLink(options: {
	database: CorsairDatabase;
	kek: string;
	pluginId: string;
	match: WebhookTenantMatch;
}): Promise<string | null> {
	return resolveTenantIdFromWebhookLink({
		database: options.database,
		kek: options.kek,
		pluginId: options.pluginId,
		linkType: options.match.linkType,
		externalId: options.match.externalId,
	});
}
