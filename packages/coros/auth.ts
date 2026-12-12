import { createHash } from 'node:crypto';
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

const extension = z.tuple([z.string(), z.number().finite()]);

function grantFingerprint(parts: readonly (string | undefined)[]) {
	return createHash('sha256').update(JSON.stringify(parts)).digest('hex');
}

function renewalExpiry(value: string | undefined, fingerprint: string) {
	if (!value) return 0;
	try {
		const [grant, expiry] = extension.parse(JSON.parse(value));
		return grant === fingerprint ? expiry : 0;
	} catch {
		return 0;
	}
}

export async function buildCorosKey(
	ctx: CorosKeyBuilderContext,
	options: CorosPluginOptions,
) {
	const keys = ctx.keys;
	const defaults =
		(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
	const readGrant = async () => {
		const [savedEnv, savedId, savedAccess, expiry, refresh, renewal] =
			await Promise.all([
				storedKey(() => keys?.get_environment()),
				storedKey(() => keys?.get_open_id()),
				storedKey(() => keys?.get_access_token()),
				storedKey(() => keys?.get_expires_at()),
				storedKey(() => keys?.get_refresh_token()),
				storedKey(() => keys?.get_grant_renewal()),
			]);
		// The OAuth entry point uses the integration's configured environment
		// for every named account. An explicit saved setting takes priority.
		const environment = environmentSchema.parse(
			savedEnv ?? options.environment ?? 'production',
		);
		const openId = savedId ?? defaults?.openId;
		const token = savedAccess ?? defaults?.key;
		if (!openId || !token) throw new AuthMissingError('coros', 'oauth_2');
		const fingerprint = grantFingerprint([environment, openId, token, refresh]);
		const fresh =
			!savedAccess ||
			!expiry ||
			Math.max(Number(expiry) || 0, renewalExpiry(renewal, fingerprint)) >
				Date.now() / 1000 + 60;
		return {
			key: JSON.stringify([environment, openId, token]),
			environment,
			refresh,
			fingerprint,
			fresh,
		};
	};
	const initial = await readGrant();
	if (initial.fresh) return initial.key;
	if (!keys || !initial.refresh) throw new AuthMissingError('coros', 'oauth_2');

	const extend = async () => {
		const current = await readGrant();
		if (current.fresh) return current.key;
		const app = await keys
			.get_integration_credentials()
			.catch((error: unknown) => {
				if (error instanceof Error && /no DEK found/i.test(error.message))
					return null;
				throw error;
			});
		const clientId = app?.client_id ?? defaults?.clientId;
		const clientSecret = app?.client_secret ?? defaults?.clientSecret;
		if (!clientId || !clientSecret || !current.refresh)
			throw new AuthMissingError('coros', 'oauth_2');
		const raw = await tokenRequest(
			{ clientId, clientSecret, environment: current.environment },
			'/oauth2/refresh-token',
			{ grant_type: 'refresh_token', refresh_token: current.refresh },
		);
		if (!refreshResult.safeParse(raw).success)
			throw new Error('COROS could not extend the access token');
		const latest = await readGrant();
		if (latest.fingerprint !== current.fingerprint) {
			if (latest.fresh) return latest.key;
			throw new Error('COROS connection changed during token renewal');
		}
		// Renewals are bound to the grant. A reconnect can race with this
		// write without transferring the old token's expiry to a new token.
		await keys.set_grant_renewal(
			JSON.stringify([
				current.fingerprint,
				Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60,
			]),
		);
		return current.key;
	};
	return keys.single_flight
		? keys.single_flight('coros:refresh', extend)
		: extend();
}
