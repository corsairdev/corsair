import { AuthMissingError, OAuthRefreshError } from 'corsair/core';
import { z } from 'zod';
import type { CloverKeyBuilderContext } from './index';

const productionHosts = {
	na: 'api.clover.com',
	eu: 'api.eu.clover.com',
	la: 'api.la.clover.com',
} as const;
const consentHosts = {
	na: 'www.clover.com',
	eu: 'www.eu.clover.com',
	la: 'www.la.clover.com',
} as const;

export const cloverAccountFields = [
	'merchant_id',
	'app_id',
	'api_domain',
] as const;
export type CloverAuthOptions = {
	region?: keyof typeof productionHosts;
	sandbox?: boolean;
	webhookSecret?: string;
};

const tenantOrigins: Readonly<Partial<Record<string, CloverAuthOptions>>> = {
	'https://api.clover.com': { region: 'na' },
	'https://api.eu.clover.com': { region: 'eu' },
	'https://api.la.clover.com': { region: 'la' },
	'https://apisandbox.dev.clover.com': { sandbox: true },
};

export type CloverStoredKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

type CloverConnection = {
	tenantId?: string;
	options: CloverAuthOptions;
	keys?: CloverStoredKeys;
};

export async function resolveCloverConnection(
	ctx: CloverConnection,
): Promise<CloverAuthOptions> {
	if ((ctx.tenantId ?? 'default') === 'default') return ctx.options;
	const stored = await ctx.keys?.get_api_domain?.().catch((error: unknown) => {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	});
	const origin = stored?.trim().replace(/\/+$/, '');
	if (!origin) return {};
	const connection = tenantOrigins[origin];
	if (!Object.hasOwn(tenantOrigins, origin) || !connection)
		throw new Error('Use a documented Clover API origin');
	return connection;
}

function platformHost(options: CloverAuthOptions) {
	return options.sandbox
		? 'apisandbox.dev.clover.com'
		: productionHosts[options.region ?? 'na'];
}

export async function resolveCloverTarget(
	ctx: CloverConnection & { key: string },
	host?: string,
) {
	const options = await resolveCloverConnection(ctx);
	const ecommerce = host === 'scl.clover.com';
	if (
		(ecommerce || host === 'api.clover.com') &&
		options.region &&
		options.region !== 'na'
	) {
		throw new Error(
			'Clover Ecommerce and recurring routes in this plugin require a North American merchant',
		);
	}
	const domain = ecommerce
		? options.sandbox
			? 'scl-sandbox.dev.clover.com'
			: 'scl.clover.com'
		: platformHost(options);
	return {
		base: `https://${domain}`,
		headers: {
			Authorization: `Bearer ${ctx.key}`,
			'User-Agent': 'Corsair/1.0',
		},
		query: {},
		secrets: [],
	};
}

export const cloverDashboardPermissions = [
	'MERCHANT_R',
	'INVENTORY_R',
	'INVENTORY_W',
	'ORDERS_R',
	'ORDERS_W',
	'PAYMENTS_R',
	'PAYMENTS_W',
	'CUSTOMERS_R',
	'CUSTOMERS_W',
	'EMPLOYEES_R',
	'EMPLOYEES_W',
] as const;

const tokenSchema = z.object({
	access_token: z.string().min(1),
	access_token_expiration: z.number().int().positive(),
	refresh_token: z.string().min(1),
	refresh_token_expiration: z.number().int().positive(),
});

async function tokenRequest(
	options: CloverAuthOptions,
	path: 'token' | 'refresh',
	params: Record<string, string>,
) {
	const response = await fetch(
		`https://${platformHost(options)}/oauth/v2/${path}`,
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(params),
			redirect: 'error',
			signal: AbortSignal.timeout(30_000),
		},
	);
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const error = z
			.object({ error: z.string().regex(/^[a-z_]{1,80}$/) })
			.safeParse(body);
		throw new OAuthRefreshError(response.status, error.data?.error);
	}
	const parsed = tokenSchema.safeParse(body);
	if (!parsed.success) {
		const fields = parsed.error.issues
			.map((issue) => issue.path.join('.'))
			.join(', ');
		throw new Error(`Invalid Clover OAuth response fields: ${fields}`);
	}
	return parsed.data;
}

export function createCloverAuthorization(
	input: CloverAuthOptions & {
		clientId: string;
		redirectUri: string;
		state: string;
	},
) {
	if (!input.state) throw new Error('Clover OAuth requires state');
	const domain = input.sandbox
		? 'sandbox.dev.clover.com'
		: consentHosts[input.region ?? 'na'];
	const url = new URL(`https://${domain}/oauth/v2/authorize`);
	url.search = new URLSearchParams({
		client_id: input.clientId,
		redirect_uri: input.redirectUri,
		response_type: 'code',
		state: input.state,
	}).toString();
	return url.href;
}

export function exchangeCloverAuthorizationCode(
	input: CloverAuthOptions & {
		clientId: string;
		clientSecret: string;
		code: string;
	},
) {
	return tokenRequest(input, 'token', {
		client_id: input.clientId,
		client_secret: input.clientSecret,
		code: input.code,
	});
}

export function createCloverOAuthKeyBuilder(options: CloverAuthOptions) {
	const refreshing = new WeakMap<object, Promise<string>>();
	return async function getCloverOAuthKey(
		ctx: CloverKeyBuilderContext,
	): Promise<string> {
		if (ctx.authType !== 'oauth_2')
			throw new AuthMissingError('clover', 'oauth_2');
		const { keys } = ctx;
		const acquire = async (force: boolean): Promise<string> => {
			const current = await keys.get_access_token();
			const expiresAt = Number(await keys.get_expires_at());
			if (!force && current && expiresAt > Date.now() / 1000 + 60)
				return current;
			const refresh = async () => {
				const access = await keys.get_access_token();
				const expiry = Number(await keys.get_expires_at());
				if (
					access &&
					(!force || access !== current) &&
					expiry > Date.now() / 1000 + 60
				)
					return access;
				const [credentials, token] = await Promise.all([
					keys.get_integration_credentials(),
					keys.get_refresh_token(),
				]);
				if (!credentials.client_id || !token)
					throw new AuthMissingError('clover', 'oauth_2');
				try {
					const connection = await resolveCloverConnection({ ...ctx, options });
					const next = await tokenRequest(connection, 'refresh', {
						client_id: credentials.client_id,
						refresh_token: token,
					});
					await keys.set_refresh_token(next.refresh_token);
					await keys.set_access_token(next.access_token);
					await keys.set_expires_at(String(next.access_token_expiration));
					return next.access_token;
				} catch (error) {
					if (error instanceof OAuthRefreshError && error.kind === 'revoked') {
						throw new AuthMissingError('clover', 'oauth_2');
					}
					throw error;
				}
			};
			if (keys.single_flight)
				return keys.single_flight('clover:oauth', refresh);
			const pending = refreshing.get(keys);
			if (pending) return pending;
			const result = refresh();
			refreshing.set(keys, result);
			try {
				return await result;
			} finally {
				refreshing.delete(keys);
			}
		};
		Object.assign(ctx, { _refreshAuth: () => acquire(true) });
		return acquire(false);
	};
}
