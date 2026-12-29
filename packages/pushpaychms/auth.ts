import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { providerError, readBody, storedKey } from './client';
import type {
	PushpayChmsKeyBuilderContext,
	PushpayChmsPluginOptions,
} from './index';

export const CHMS_MEDIA_TYPE = 'application/vnd.ccbchurch.v2+json';
const hosts = {
	production: {
		api: 'https://api.ccbchurch.com',
		oauth: 'https://oauth.ccbchurch.com',
	},
	sandbox: {
		api: 'https://api-beta.ccbchurch.com',
		oauth: 'https://beta-oauth.ccbchurch.com',
	},
} as const;
const environmentSchema = z.enum(['production', 'sandbox']);
export type PushpayChmsEnvironment = z.infer<typeof environmentSchema>;

export function pushpayChmsAuthorizeUrl(input: {
	clientId: string;
	redirectUri: string;
	state: string;
	environment?: PushpayChmsEnvironment;
	subdomain?: string;
	scopes?: readonly string[];
	identityAuth?: boolean;
}) {
	const url = new URL(
		'/oauth/authorize',
		hosts[input.environment ?? 'production'].oauth,
	);
	url.search = new URLSearchParams({
		client_id: input.clientId,
		redirect_uri: input.redirectUri,
		state: input.state,
		response_type: 'code',
		...(input.scopes?.length && { scope: input.scopes.join(' ') }),
		...(input.subdomain && { subdomain: input.subdomain }),
		...(input.identityAuth && { resource_owner_auth: 'true' }),
	}).toString();
	return url.toString();
}

const tokensSchema = z.object({
	access_token: z.string().min(1),
	refresh_token: z.string().min(1),
	expires_in: z.coerce.number().positive(),
	scope: z.string().optional(),
});
type OAuthClient = {
	clientId: string;
	clientSecret: string;
	environment?: PushpayChmsEnvironment;
};

async function exchange(input: OAuthClient, fields: Record<string, string>) {
	const url = new URL(
		'/oauth/token',
		hosts[input.environment ?? 'production'].api,
	);
	const body = new URLSearchParams({
		...fields,
		client_id: input.clientId,
		client_secret: input.clientSecret,
	});
	const echoes = [
		input.clientId,
		input.clientSecret,
		fields.code,
		fields.refresh_token,
	]
		.filter((value): value is string => Boolean(value))
		.map((text) => ({ text, exact: false }));
	const response = await fetch(url, {
		method: 'POST',
		headers: {
			Accept: CHMS_MEDIA_TYPE,
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body,
		redirect: 'error',
		signal: AbortSignal.timeout(20_000),
	}).catch(() => {
		throw new Error('Could not reach the Pushpay ChMS token endpoint');
	});
	const raw = await readBody(response).catch(() => undefined);
	if (!response.ok)
		throw providerError('POST', '/oauth/token', response, raw, echoes);
	const tokens = tokensSchema.safeParse(raw);
	if (!tokens.success)
		throw new Error('Pushpay ChMS did not return a usable token pair');
	return tokens.data;
}

/** Call after the application has matched the callback's state to its own request. */
export function exchangePushpayChmsCode(
	input: OAuthClient & { code: string; redirectUri: string },
) {
	return exchange(input, {
		grant_type: 'authorization_code',
		code: input.code,
		redirect_uri: input.redirectUri,
	});
}

const boundKey = z.tuple([environmentSchema, z.string().min(1)]);

export function apiCredentials(key: string) {
	const [environment, token] = boundKey.parse(JSON.parse(key));
	return { origin: hosts[environment].api, token };
}

export async function buildPushpayChmsKey(
	ctx: PushpayChmsKeyBuilderContext,
	options: PushpayChmsPluginOptions,
) {
	const defaults =
		(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
	const keys = ctx.keys;
	const environment = environmentSchema.parse(
		(await storedKey(() => keys?.get_environment())) ??
			defaults?.environment ??
			'production',
	);
	const bind = (token: string) => JSON.stringify([environment, token]);
	const [access, expires, refreshToken] = await Promise.all([
		storedKey(() => keys?.get_access_token()),
		storedKey(() => keys?.get_expires_at()),
		storedKey(() => keys?.get_refresh_token()),
	]);
	const fresh = (expiry: string | undefined) =>
		!expiry || Number(expiry) > Date.now() / 1000 + 45;

	if (keys && refreshToken) {
		const refresh = async (rejected?: string) => {
			const run = async () => {
				const [latest, expiry, currentRefresh, credentials] = await Promise.all(
					[
						storedKey(() => keys.get_access_token()),
						storedKey(() => keys.get_expires_at()),
						storedKey(() => keys.get_refresh_token()),
						keys.get_integration_credentials(),
					],
				);
				if (latest && latest !== rejected && fresh(expiry)) return bind(latest);
				const clientId = credentials.client_id || defaults?.clientId;
				const clientSecret =
					credentials.client_secret || defaults?.clientSecret;
				if (!(clientId && clientSecret && currentRefresh)) {
					throw new AuthMissingError('pushpaychms', 'oauth_2');
				}
				const tokens = await exchange(
					{ clientId, clientSecret, environment },
					{
						grant_type: 'refresh_token',
						refresh_token: currentRefresh,
					},
				);
				// Persist the one-use refresh token before making the new access token visible.
				await keys.set_refresh_token(tokens.refresh_token);
				await keys.set_expires_at(
					String(Math.floor(Date.now() / 1000) + tokens.expires_in),
				);
				await keys.set_access_token(tokens.access_token);
				if (tokens.scope) await keys.set_scope(tokens.scope);
				return bind(tokens.access_token);
			};
			return keys.single_flight
				? keys.single_flight('pushpaychms:refresh', run)
				: run();
		};
		const mutable = ctx as PushpayChmsKeyBuilderContext & {
			_refreshAuth?: () => Promise<string>;
		};
		const credential =
			access && fresh(expires) ? bind(access) : await refresh();
		mutable._refreshAuth = () => refresh(apiCredentials(credential).token);
		return credential;
	}

	const token =
		(access && fresh(expires) ? access : undefined) ?? defaults?.key;
	if (!token?.trim()) throw new AuthMissingError('pushpaychms', 'oauth_2');
	return bind(token.trim());
}
