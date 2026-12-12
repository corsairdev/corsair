import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { SpendeskEnvironment } from './client';
import {
	SPENDESK_RATE_LIMIT_CONFIG,
	spendeskHost,
	withCappedRateLimitWaits,
	withoutRequestData,
} from './client';

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
	token_type: z.literal('Bearer'),
});

type AccessToken = { token: string; expiresAt: number };
type CacheEntry = { credential: string; value: Promise<AccessToken> };

async function mint(credential: string, base: string): Promise<AccessToken> {
	const split = credential.indexOf(':');
	if (split < 1 || split === credential.length - 1)
		throw new AuthMissingError('spendesk', 'api_key');
	const encoded = Buffer.from(credential).toString('base64');
	const path = '/v1/auth/token';
	const url = base + path;
	return withCappedRateLimitWaits(async () => {
		const response = await fetch(url, {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(15_000),
			headers: {
				Authorization: `Basic ${encoded}`,
				Accept: 'application/json',
			},
		});
		const body: unknown = await response.json().catch(() => undefined);
		if (!response.ok) {
			const reset = Number(
				response.headers.get('x-ratelimit-reset') ?? Number.NaN,
			);
			const error = new ApiError(
				{ method: 'POST', url: path },
				{
					url,
					ok: false,
					status: response.status,
					statusText: response.statusText,
					body,
				},
				'Spendesk token request failed',
				{
					retryAfter: Number.isFinite(reset)
						? Math.max(0, reset * 1000)
						: undefined,
				},
			);
			throw withoutRequestData(
				error,
				credential.slice(split + 1),
				base,
				encoded,
			);
		}
		const result = tokenResponse.safeParse(body);
		if (!result.success)
			throw new Error(
				'Spendesk token response is missing an access token or expiry',
			);
		return {
			token: result.data.access_token,
			expiresAt: Date.now() + Math.max(0, result.data.expires_in - 30) * 1000,
		};
	}, SPENDESK_RATE_LIMIT_CONFIG);
}

/** Holds access tokens in memory for this plugin instance, scoped to credential and environment. */
export function createSpendeskTokenCache() {
	const tokens = new Map<string, CacheEntry>();
	return async (
		tenant: string,
		environment: SpendeskEnvironment,
		credential: string,
		force = false,
	): Promise<string> => {
		const host = spendeskHost(environment);
		const cacheKey = JSON.stringify([
			tenant,
			host,
			credential.split(':', 1)[0],
		]);
		const current = tokens.get(cacheKey);
		if (!force && current?.credential === credential) {
			const value = await current.value;
			if (value.expiresAt > Date.now()) return value.token;
			// A peer may already have replaced the expired value.
			const replacement = tokens.get(cacheKey);
			if (replacement !== current && replacement?.credential === credential)
				return (await replacement.value).token;
		}
		const entry: CacheEntry = { credential, value: mint(credential, host) };
		tokens.delete(cacheKey);
		tokens.set(cacheKey, entry);
		if (tokens.size > 64) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		try {
			return (await entry.value).token;
		} catch (error) {
			if (tokens.get(cacheKey) === entry) tokens.delete(cacheKey);
			throw error;
		}
	};
}
