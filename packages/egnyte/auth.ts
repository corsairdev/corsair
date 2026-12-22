import type { OAuthConfig } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';

export const egnyteAccountFields = [
	'domain',
	'webhook_id',
	'webhook_signature',
] as const;

export const requestDomain = Symbol('Egnyte request domain');

export type EgnyteAuthOptions = {
	/** The organization label from the Egnyte hostname. */
	domain?: string;
	webhookSecret?: string;
};

export type EgnyteStoredKeys = {
	get_domain?: () => Promise<string | null | undefined>;
};

export function egnyteOrigin(domain: string): string {
	const value = domain.trim().toLowerCase();
	if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(value)) {
		throw new Error('Enter the organization label from your Egnyte hostname');
	}
	return `https://${value}.egnyte.com`;
}

async function storedDomain(
	keys?: EgnyteStoredKeys,
): Promise<string | undefined> {
	try {
		return (await keys?.get_domain?.()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

export async function domainFor(ctx: {
	options: EgnyteAuthOptions;
	keys?: EgnyteStoredKeys;
	tenantId?: string;
}): Promise<string | undefined> {
	const saved = await storedDomain(ctx.keys);
	if (ctx.tenantId && ctx.tenantId !== 'default') return saved;
	if (
		saved &&
		ctx.options.domain &&
		egnyteOrigin(saved) !== egnyteOrigin(ctx.options.domain)
	) {
		throw new Error(
			'The stored Egnyte credentials belong to a different domain',
		);
	}
	return saved ?? ctx.options.domain;
}

const defaultScopes = [
	'Egnyte.filesystem',
	'Egnyte.link',
	'Egnyte.user',
	'Egnyte.group',
	'Egnyte.audit',
	'Egnyte.webhooks',
	'Egnyte.sign',
	'Egnyte.integrations',
	'Egnyte.controlleddocs',
	'Egnyte.documentportal',
	'Egnyte.etmf',
	'Egnyte.ai',
	'Egnyte.permission',
	'Egnyte.projectfolders',
	'Egnyte.bookmark',
	'Egnyte.salesforce',
	'Egnyte.uploadrequests',
];

export function oauthConfigForDomain(
	domain: string,
	scopes?: string[],
): OAuthConfig {
	const url = `${egnyteOrigin(domain)}/puboauth/token`;
	return {
		providerName: 'Egnyte',
		authUrl: url,
		tokenUrl: url,
		tokenAuthMethod: 'body',
		requiresRegisteredRedirect: true,
		scopes: scopes ?? [...defaultScopes],
	};
}

export async function getEgnyteOAuthConfig(
	keys: EgnyteStoredKeys,
	scopes?: string[],
): Promise<OAuthConfig> {
	const domain = await storedDomain(keys);
	if (!domain) throw new AuthMissingError('egnyte', 'oauth_2');
	return oauthConfigForDomain(domain, scopes);
}

export async function resolveEgnyteTarget(
	ctx: {
		key: string;
		options: EgnyteAuthOptions;
		keys?: EgnyteStoredKeys;
		tenantId?: string;
		[requestDomain]?: string;
	},
	_host?: string,
) {
	const domain = ctx[requestDomain] ?? (await domainFor(ctx));
	if (!domain) throw new AuthMissingError('egnyte', 'api_key');
	return {
		base: egnyteOrigin(domain),
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}
