import type { OAuthConfig } from 'corsair/core';

export const signnowAccountFields = [
	'environment',
	'webhook_signature',
] as const;
export type SignNowEnvironment = 'production' | 'sandbox';
export type SignNowAuthOptions = {
	environment?: SignNowEnvironment;
	webhookSecret?: string;
};
export type SignNowStoredKeys = {
	get_environment?: () => Promise<string | null | undefined>;
};

export const requestEnvironment = Symbol('SignNow environment');

function origin(environment: SignNowEnvironment): string {
	return environment === 'sandbox'
		? 'https://api-eval.signnow.com'
		: 'https://api.signnow.com';
}

export async function environmentFor(ctx: {
	options: SignNowAuthOptions;
	tenantId?: string;
	keys?: SignNowStoredKeys;
}): Promise<SignNowEnvironment> {
	let stored: string | null | undefined;
	try {
		stored = await ctx.keys?.get_environment?.();
	} catch (error) {
		if (!(error instanceof Error && /no dek found/i.test(error.message)))
			throw error;
	}
	const option =
		!ctx.tenantId || ctx.tenantId === 'default'
			? ctx.options.environment
			: undefined;
	if (stored && option && option !== stored)
		throw new Error(
			'The stored SignNow credentials belong to another environment',
		);
	const environment = stored ?? option ?? 'production';
	if (environment !== 'production' && environment !== 'sandbox')
		throw new Error('Invalid SignNow environment');
	return environment;
}

export function signNowTokenUrl(environment: SignNowEnvironment): string {
	return `${origin(environment)}/oauth2/token`;
}

export function signNowOAuthOptions(
	environment: SignNowEnvironment,
	appAccessToken: string,
): OAuthConfig {
	if (!/^[\x21-\x7e]+$/.test(appAccessToken))
		throw new Error(
			'An application access token is required for SignNow consent',
		);
	return {
		providerName: 'SignNow',
		authUrl: `${origin(environment)}/oauth2/userauth`,
		tokenUrl: signNowTokenUrl(environment),
		tokenAuthMethod: 'basic',
		scopes: ['*'],
		requiresRegisteredRedirect: true,
		authParams: { access_token: appAccessToken },
	};
}

export async function getSignNowOAuthConfig(
	keys: SignNowStoredKeys,
	appAccessToken: string,
): Promise<OAuthConfig> {
	return signNowOAuthOptions(
		await environmentFor({ options: {}, keys }),
		appAccessToken,
	);
}

export async function resolveSignNowTarget(
	ctx: {
		key: string;
		options: SignNowAuthOptions;
		keys?: SignNowStoredKeys;
		tenantId?: string;
		[requestEnvironment]?: SignNowEnvironment;
	},
	_host?: string,
) {
	const environment = ctx[requestEnvironment] ?? (await environmentFor(ctx));
	if (!/^[\x21-\x7e]+$/.test(ctx.key))
		throw new Error('SignNow OAuth token contains invalid header characters');
	return {
		base: origin(environment),
		headers: { Authorization: `Bearer ${ctx.key}` },
		query: {},
		secrets: [ctx.key],
	};
}
