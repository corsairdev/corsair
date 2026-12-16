import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { tryGetStoredKey, withoutRequestData } from './client';
import type { VincereKeyBuilderContext, VincerePluginOptions } from './index';

export const tenantName = z
	.string()
	.regex(/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i);
export const apiCredentials = z.object({
	key: z.string().min(1),
	tenant: tenantName,
	idToken: z.string().min(1),
});
const tokenResponse = z.object({
	id_token: z.string().min(1),
	expires_in: z.coerce.number().int().positive(),
});
const oauthUrl = 'https://id.vincere.io/oauth2/token';

type Token = { token: string; expiresAt: number };
type CachedRefresh = { key: string; promise: Promise<Token> };
type Connection = {
	key: string;
	tenant: string;
	clientId: string;
	refreshToken: string;
};
const lifetimeBuffer = 30_000;

async function refresh(connection: Connection): Promise<Token> {
	const body = new URLSearchParams({
		grant_type: 'refresh_token',
		client_id: connection.clientId,
		refresh_token: connection.refreshToken,
	});
	const response = await fetch(oauthUrl, {
		method: 'POST',
		headers: {
			accept: 'application/json',
			'content-type': 'application/x-www-form-urlencoded',
		},
		body,
		redirect: 'error',
		signal: AbortSignal.timeout(20_000),
	});
	const text = await response.text();
	const json = (() => {
		try {
			return JSON.parse(text) as unknown;
		} catch {
			return text;
		}
	})();
	if (!response.ok) {
		const error = new ApiError(
			{ method: 'POST', url: '/oauth2/token', body: Object.fromEntries(body) },
			{
				body: json,
				status: response.status,
				statusText: response.statusText,
				ok: false,
				url: oauthUrl,
			},
			'Vincere token refresh failed',
		);
		throw withoutRequestData(
			error,
			connection.refreshToken,
			'https://id.vincere.io',
			[connection.key, connection.clientId],
		);
	}
	const result = tokenResponse.safeParse(json);
	if (!result.success)
		throw new Error('Vincere token response is missing id_token or expires_in');
	return {
		token: result.data.id_token,
		expiresAt: Date.now() + result.data.expires_in * 1000,
	};
}

export function createVincereKeyBuilder(options: VincerePluginOptions) {
	// One cache per plugin instance. Matching all connection inputs prevents cross-account token reuse.
	const connections = new Map<string, CachedRefresh>();
	return async (
		ctx: VincereKeyBuilderContext,
		source: 'endpoint' | 'webhook',
	) => {
		const fallback =
			(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
		if (source === 'webhook') {
			const topic =
				(await tryGetStoredKey(() => ctx.keys?.get_sns_topic_arn?.())) ||
				fallback?.snsTopicArn;
			return topic ?? '';
		}
		const [storedKey, storedTenant, storedId, storedRefresh] =
			await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_vincere_tenant?.()),
				tryGetStoredKey(() => ctx.keys?.get_oauth_client_id?.()),
				tryGetStoredKey(() => ctx.keys?.get_oauth_refresh_token?.()),
			]);
		const key = storedKey || fallback?.key;
		const tenant = storedTenant || fallback?.tenant;
		const clientId = storedId || fallback?.clientId;
		const refreshToken = storedRefresh || fallback?.refreshToken;
		if (!key || !tenant || !clientId || !refreshToken)
			throw new AuthMissingError('vincere', 'api_key');
		if (!tenantName.safeParse(tenant).success)
			throw new Error(
				'Vincere tenant must be a single vincere.io subdomain label',
			);
		const connection = {
			key,
			tenant: tenant.toLowerCase(),
			clientId,
			refreshToken,
		};
		const account = JSON.stringify([ctx.tenantId, connection.tenant, clientId]);
		const identity = JSON.stringify([key, refreshToken]);
		async function issue(force: boolean) {
			const cached = connections.get(account);
			if (cached?.key === identity && !force) {
				const token = await cached.promise;
				if (token.expiresAt > Date.now() + lifetimeBuffer) {
					return JSON.stringify({
						key,
						tenant: connection.tenant,
						idToken: token.token,
					});
				}
				if (connections.get(account) !== cached) return issue(false);
			}
			const next = { key: identity, promise: refresh(connection) };
			if (connections.size >= 128 && !connections.has(account)) {
				const oldest = connections.keys().next().value;
				if (oldest !== undefined) connections.delete(oldest);
			}
			connections.set(account, next);
			try {
				const token = await next.promise;
				return JSON.stringify({
					key,
					tenant: connection.tenant,
					idToken: token.token,
				});
			} catch (error) {
				if (connections.get(account) === next) connections.delete(account);
				throw error;
			}
		}
		Object.assign(ctx, { _refreshAuth: () => issue(true) });
		return issue(false);
	};
}
