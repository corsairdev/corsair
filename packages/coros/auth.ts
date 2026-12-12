import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { providerError, readBody, send, storedKey } from './client';
import type { CorosKeyBuilderContext, CorosPluginOptions } from './index';

const hosts = {
	production: 'https://open.coros.com',
	test: 'https://opentest.coros.com',
} as const;
const environmentSchema = z.enum(['production', 'test']);
export type CorosEnvironment = z.infer<typeof environmentSchema>;

export function corosOAuthConfig(environment: CorosEnvironment = 'production') {
	return {
		providerName: 'COROS',
		authUrl: hosts[environment] + '/oauth2/authorize',
		tokenUrl: hosts[environment] + '/oauth2/accesstoken',
		scopes: [],
		requiresRegisteredRedirect: true,
	};
}

const tokens = z.object({
	access_token: z.string().min(1),
	refresh_token: z.string().min(1),
	expires_in: z.coerce.number().positive(),
	openId: z.string().min(1),
});
const refreshResult = z.object({ result: z.literal('0000') });

type OAuthClient = {
	clientId: string;
	clientSecret: string;
	environment?: CorosEnvironment;
};

async function tokenRequest(
	input: OAuthClient,
	path: string,
	params: Record<string, string>,
) {
	const url = new URL(path, hosts[input.environment ?? 'production']);
	const fields = {
		...params,
		client_id: input.clientId,
		client_secret: input.clientSecret,
	};
	const response = await send(
		url,
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams(fields),
		},
		false,
	);
	const raw = await readBody(response).catch(() => undefined);
	if (!response.ok)
		throw providerError(
			'POST',
			path,
			response,
			raw,
			Object.values(fields).map((text) => ({ text, exact: false })),
		);
	return raw;
}

/** Call after matching the callback's state to the authorization request. */
export async function exchangeCorosCode(
	input: OAuthClient & { code: string; redirectUri: string; userId?: string },
) {
	return tokens.parse(
		await tokenRequest(input, '/oauth2/accesstoken', {
			code: input.code,
			redirect_uri: input.redirectUri,
			grant_type: 'authorization_code',
			...(input.userId ? { user_id: input.userId } : {}),
		}),
	);
}

const boundKey = z.tuple([
	environmentSchema,
	z.string().min(1),
	z.string().min(1),
]);
export function corosCredentials(key: string) {
	const [environment, openId, token] = boundKey.parse(JSON.parse(key));
	return { origin: hosts[environment], openId, token };
}

export async function buildCorosKey(
	ctx: CorosKeyBuilderContext,
	options: CorosPluginOptions,
) {
	const keys = ctx.keys;
	const defaults =
		(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
	const [savedEnv, savedId, savedAccess, expiry, refresh] = await Promise.all([
		storedKey(() => keys?.get_environment()),
		storedKey(() => keys?.get_open_id()),
		storedKey(() => keys?.get_access_token()),
		storedKey(() => keys?.get_expires_at()),
		storedKey(() => keys?.get_refresh_token()),
	]);
	const env = environmentSchema.parse(
		savedEnv ?? defaults?.environment ?? 'production',
	);
	const openId = savedId ?? defaults?.openId;
	const token = savedAccess ?? defaults?.key;
	if (!openId || !token) throw new AuthMissingError('coros', 'oauth_2');
	const bind = (access: string) => JSON.stringify([env, openId, access]);
	if (!savedAccess || !expiry || Number(expiry) > Date.now() / 1000 + 60)
		return bind(token);
	if (!keys || !refresh) throw new AuthMissingError('coros', 'oauth_2');
	const extend = async () => {
		const [current, currentExpiry, currentRefresh, app] = await Promise.all([
			storedKey(() => keys.get_access_token()),
			storedKey(() => keys.get_expires_at()),
			storedKey(() => keys.get_refresh_token()),
			keys.get_integration_credentials().catch((error: unknown) => {
				if (error instanceof Error && /no DEK found/i.test(error.message))
					return null;
				throw error;
			}),
		]);
		if (!current) throw new AuthMissingError('coros', 'oauth_2');
		if (currentExpiry && Number(currentExpiry) > Date.now() / 1000 + 60)
			return bind(current);
		const clientId = app?.client_id ?? defaults?.clientId;
		const clientSecret = app?.client_secret ?? defaults?.clientSecret;
		if (!clientId || !clientSecret || !currentRefresh)
			throw new AuthMissingError('coros', 'oauth_2');
		const raw = await tokenRequest(
			{ clientId, clientSecret, environment: env },
			'/oauth2/refresh-token',
			{
				grant_type: 'refresh_token',
				refresh_token: currentRefresh,
			},
		);
		if (!refreshResult.safeParse(raw).success)
			throw new Error('COROS could not extend the access token');
		// COROS extends the current token and confirms it with result 0000.
		await keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60),
		);
		return bind(current);
	};
	return keys.single_flight
		? keys.single_flight('coros:refresh', extend)
		: extend();
}
