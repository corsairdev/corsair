import { createHash, randomBytes } from 'node:crypto';
import type { OAuthConfig } from 'corsair/core';
import {
	AuthMissingError,
	getOAuthAccessToken,
	OAuthRefreshError,
} from 'corsair/core';
import { z } from 'zod';
import type { CalKeyBuilderContext, CalPluginOptions } from './index';

export const CAL_OAUTH_AUTHORIZE_URL =
	'https://app.cal.com/auth/oauth2/authorize';
export const CAL_OAUTH_TOKEN_URL = 'https://api.cal.com/v2/auth/oauth2/token';

export const CAL_DEFAULT_OAUTH_SCOPES = [
	'PROFILE_READ',
	'BOOKING_READ',
	'EVENT_TYPE_READ',
	'SCHEDULE_READ',
] as const;

export const calOAuthConfig = {
	providerName: 'Cal.com',
	authUrl: CAL_OAUTH_AUTHORIZE_URL,
	tokenUrl: CAL_OAUTH_TOKEN_URL,
	scopes: [...CAL_DEFAULT_OAUTH_SCOPES],
	tokenAuthMethod: 'body',
	requiresRegisteredRedirect: true,
} satisfies OAuthConfig;

const tokenSchema = z.object({
	access_token: z.string().min(1),
	refresh_token: z.string().min(1).optional(),
	expires_in: z.number().positive().default(1800),
	token_type: z.string().optional(),
	scope: z.string().optional(),
});

const TOKEN_TIMEOUT_MS = 30_000;

async function tokens(params: Record<string, string>) {
	// Calls share one refresh, so a stalled response would hold all of them.
	// The signal covers the body as well as the headers.
	const signal = AbortSignal.timeout(TOKEN_TIMEOUT_MS);
	const response = await fetch(CAL_OAUTH_TOKEN_URL, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		body: JSON.stringify(params),
		redirect: 'error',
		signal,
	});
	const body: unknown = await response.json().catch(() => {
		signal.throwIfAborted();
		return null;
	});
	if (!response.ok) {
		const code = z
			.object({ error: z.string().regex(/^[a-z_]{1,80}$/) })
			.safeParse(body);
		throw new OAuthRefreshError(
			response.status,
			code.success ? code.data.error : undefined,
		);
	}
	const parsed = tokenSchema.safeParse(body);
	if (!parsed.success)
		throw new Error('Cal returned an invalid OAuth token response');
	return parsed.data;
}

export function createCalAuthorization(input: {
	clientId: string;
	redirectUri: string;
	state: string;
	scopes: readonly string[];
	publicClient?: boolean;
}) {
	if (!input.state || !input.scopes.length)
		throw new Error('Cal OAuth requires state and at least one scope');
	const url = new URL(CAL_OAUTH_AUTHORIZE_URL);
	url.search = new URLSearchParams({
		client_id: input.clientId,
		redirect_uri: input.redirectUri,
		response_type: 'code',
		state: input.state,
		scope: input.scopes.join(' '),
	}).toString();
	const verifier = input.publicClient
		? randomBytes(32).toString('base64url')
		: undefined;
	if (verifier) {
		url.searchParams.set(
			'code_challenge',
			createHash('sha256').update(verifier).digest('base64url'),
		);
		url.searchParams.set('code_challenge_method', 'S256');
	}
	return { url: url.href, verifier };
}

export function exchangeCalAuthorizationCode(
	input: {
		clientId: string;
		redirectUri: string;
		code: string;
	} & (
		| { clientSecret: string; verifier?: never }
		| { verifier: string; clientSecret?: never }
	),
) {
	return tokens({
		client_id: input.clientId,
		redirect_uri: input.redirectUri,
		grant_type: 'authorization_code',
		code: input.code,
		...(input.verifier !== undefined
			? { code_verifier: input.verifier }
			: { client_secret: input.clientSecret }),
	});
}

type OAuthContext = Parameters<typeof getOAuthAccessToken>[0];
type CalOAuthOptions = Pick<CalPluginOptions, 'oauthPublicClient'>;

export function createCalOAuthKeyBuilder(options: CalOAuthOptions) {
	const refreshing = new WeakMap<OAuthContext['keys'], Promise<string>>();

	return async function getCalOAuthKey(
		ctx: CalKeyBuilderContext,
	): Promise<string> {
		if (ctx.authType !== 'oauth_2')
			throw new AuthMissingError('cal', 'oauth_2');
		const oauth: OAuthContext = ctx;
		if (!options.oauthPublicClient) {
			return getOAuthAccessToken(oauth, {
				plugin: 'cal',
				tokenUrl: CAL_OAUTH_TOKEN_URL,
				bodyFormat: 'json',
			});
		}
		const { keys } = oauth;
		const { client_id: clientId } = await keys.get_integration_credentials();
		if (!clientId) throw new AuthMissingError('cal', 'oauth_2');
		const acquire = async (force: boolean): Promise<string> => {
			const refresh = async () => {
				const [access, expiry, refreshToken] = await Promise.all([
					keys.get_access_token(),
					keys.get_expires_at(),
					keys.get_refresh_token(),
				]);
				if (
					!force &&
					access &&
					(!expiry || Number(expiry) > Date.now() / 1000 + 300)
				)
					return access;
				if (!refreshToken) throw new AuthMissingError('cal', 'oauth_2');
				try {
					const next = await tokens({
						client_id: clientId,
						grant_type: 'refresh_token',
						refresh_token: refreshToken,
					});
					if (next.refresh_token)
						await keys.set_refresh_token(next.refresh_token);
					await keys.set_access_token(next.access_token);
					await keys.set_expires_at(
						String(Math.floor(Date.now() / 1000) + next.expires_in),
					);
					if (next.scope) await keys.set_scope(next.scope);
					return next.access_token;
				} catch (error) {
					if (error instanceof OAuthRefreshError && error.kind === 'revoked') {
						throw new AuthMissingError('cal', 'oauth_2');
					}
					throw error;
				}
			};
			if (!force) {
				const [access, expiry] = await Promise.all([
					keys.get_access_token(),
					keys.get_expires_at(),
				]);
				if (access && (!expiry || Number(expiry) > Date.now() / 1000 + 300))
					return access;
			}
			if (keys.single_flight)
				return keys.single_flight('cal:public-oauth', refresh);
			const pending = refreshing.get(keys);
			if (pending) return pending;
			const started = refresh();
			refreshing.set(keys, started);
			try {
				return await started;
			} finally {
				refreshing.delete(keys);
			}
		};
		Object.assign(ctx, { _refreshAuth: () => acquire(true) });
		return acquire(false);
	};
}
