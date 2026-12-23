import {
	AuthMissingError,
	getOAuthAccessToken,
	OAuthRefreshError,
} from 'corsair/core';
import { z } from 'zod';
import { SAPCONCUR_API_BASE, tryGetStoredKey } from './client';
import type { SapConcurKeyBuilderContext } from './index';

const origins = new Set(
	[
		'apj1',
		'eu2',
		'us2',
		'usg',
		'us',
		'eu',
		'emea',
		'cn',
		'us-impl',
		'emea-impl',
		'integration',
	].flatMap((region) => [
		`https://${region}.api.concursolutions.com`,
		`https://www-${region}.api.concursolutions.com`,
	]),
);

export function concurOrigin(value: string): string {
	const origin = value.replace(/\/$/, '');
	if (!origins.has(origin))
		throw new Error('Select a documented SAP Concur API geolocation');
	return origin;
}

/**
 * Where a company signs in and trades its code. SAP's docs name a global host
 * (glz) for the trade, but glz answers 404 on every OAuth path (checked
 * 2026-12-18), as does www.concursolutions.com. Each data center serves both
 * steps, and an app's client ID is known only to its own. SAP asks for the
 * www- host in a browser and the plain one from a server.
 */
export function concurOAuthUrls(geolocation = SAPCONCUR_API_BASE) {
	const { host } = new URL(concurOrigin(geolocation));
	const serverHost = host.replace(/^www-/, '');
	return {
		authUrl: `https://www-${serverHost}/oauth2/v0/authorize`,
		tokenUrl: `https://${serverHost}/oauth2/v0/token`,
	};
}

export type ConcurSession = { accessToken: string; origin: string };

const tokenResponse = z.object({
	access_token: z.string().min(1),
	refresh_token: z.string().min(1).optional(),
	expires_in: z
		.union([z.number(), z.string().regex(/^\d+$/)])
		.transform(Number)
		.refine((n) => Number.isFinite(n) && n > 0),
	geolocation: z.string().optional(),
	scope: z.string().optional(),
});

export async function getConcurSession(
	ctx: SapConcurKeyBuilderContext,
	forceRefresh = false,
): Promise<string> {
	const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
	const keys = ctx.keys;
	const getOrigin = async () => {
		const stored = await tryGetStoredKey(() => keys?.get_geolocation?.());
		// Every tenant signs in where the option says, so its token works there
		// until SAP names another place.
		return concurOrigin(
			stored || ctx.options.geolocation || SAPCONCUR_API_BASE,
		);
	};
	const session = async () => {
		const origin = await getOrigin();
		const accessToken = await tryGetStoredKey(() => keys?.get_access_token?.());
		const expiresAt = await tryGetStoredKey(() => keys?.get_expires_at?.());
		if (
			accessToken &&
			!forceRefresh &&
			(!expiresAt || Number(expiresAt) > Date.now() / 1000 + 300)
		) {
			return JSON.stringify({ accessToken, origin } satisfies ConcurSession);
		}
		const refreshToken = await tryGetStoredKey(() =>
			keys?.get_refresh_token?.(),
		);
		if (!refreshToken) {
			if (!accessToken && defaultTenant && ctx.options.key && !forceRefresh) {
				return JSON.stringify({
					accessToken: ctx.options.key,
					origin,
				} satisfies ConcurSession);
			}
			throw new AuthMissingError('sapconcur', 'oauth_2');
		}
		const app = await keys.get_integration_credentials();
		if (!app.client_secret && ctx.hub) {
			// Hub holds the app's secret, so Hub renews. The helper gets its own
			// context because it sets a _refreshAuth that returns a bare token.
			const hubContext: {
				keys: typeof keys;
				hub: typeof ctx.hub;
				tenantId: string;
				_refreshAuth?: () => Promise<string>;
			} = { keys, hub: ctx.hub, tenantId: ctx.tenantId };
			let renewed = await getOAuthAccessToken(hubContext, {
				plugin: 'sapconcur',
				tokenUrl: concurOAuthUrls(origin).tokenUrl,
			});
			// SAP refused this token, though it has not expired here.
			if (forceRefresh && renewed === accessToken && hubContext._refreshAuth)
				renewed = await hubContext._refreshAuth();
			return JSON.stringify({
				accessToken: renewed,
				origin,
			} satisfies ConcurSession);
		}
		if (!app.client_id || !app.client_secret) {
			throw new AuthMissingError('sapconcur', 'oauth_2');
		}
		const response = await fetch(`${origin}/oauth2/v0/token`, {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(25_000),
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				grant_type: 'refresh_token',
				refresh_token: refreshToken,
				client_id: app.client_id,
				client_secret: app.client_secret,
			}),
		}).catch(() => {
			throw new Error('SAP Concur OAuth refresh could not reach the API');
		});
		const data: unknown = await response.json().catch(() => undefined);
		if (!response.ok) {
			const code = z
				.object({
					error: z.enum([
						'invalid_grant',
						'invalid_client',
						'invalid_request',
						'invalid_scope',
					]),
				})
				.safeParse(data).data?.error;
			if (response.status === 400 && code === 'invalid_grant') {
				throw new AuthMissingError('sapconcur', 'oauth_2');
			}
			throw new OAuthRefreshError(response.status, code);
		}
		const result = tokenResponse.safeParse(data);
		if (!result.success)
			throw new Error('SAP Concur returned an invalid OAuth refresh response');
		const next = result.data;
		const nextOrigin = concurOrigin(next.geolocation || origin);
		if (next.refresh_token) await keys.set_refresh_token(next.refresh_token);
		if (next.geolocation) await keys.set_geolocation(nextOrigin);
		await keys.set_access_token(next.access_token);
		await keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + next.expires_in),
		);
		if (next.scope) await keys.set_scope(next.scope);
		return JSON.stringify({
			accessToken: next.access_token,
			origin: nextOrigin,
		} satisfies ConcurSession);
	};
	// The Hub helper locks on `sapconcur:<tenant>` inside this one, so the names
	// must never match. Secure credential storage scopes this lock to the DB, account and plugin.
	return keys?.single_flight
		? keys.single_flight('sapconcur-session', session)
		: session();
}
