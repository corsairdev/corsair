import { randomUUID } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { tryGetStoredKey, withoutRequestData } from './client';

export const lookerAccountFields = ['instance_url'] as const;
export type LookerAuthOptions = { instanceUrl?: string };
export type LookerStoredKeys = {
	get_instance_url?: () => Promise<string | null | undefined>;
	get_api_key?: () => Promise<string | null | undefined>;
};
const keyPrefix = 'looker:';
const invalidateByOptions = new WeakMap<
	LookerAuthOptions,
	(key: string) => void
>();
const binding = z.object({
	origin: z.string(),
	accessToken: z.string().regex(/^\S+$/),
});
const token = z.object({
	access_token: z.string().regex(/^\S+$/),
	expires_in: z.number().positive(),
});

function originOf(value?: string) {
	let url: URL | undefined;
	try {
		if (value) url = new URL(value);
	} catch {
		// Use the same credential error as other invalid origins.
	}
	if (
		!url ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.pathname !== '/' ||
		url.search ||
		url.hash
	) {
		throw new AuthMissingError(
			'looker',
			'api_key',
			'Set the HTTPS origin of the Looker instance.',
		);
	}
	return url.origin;
}

type CachedToken = {
	clientSecret: string;
	request: Promise<{ key: string; until: number }>;
	key?: string;
	/** Looker answered 401 to this token. */
	rejected?: boolean;
};

export function createLookerKeyBuilder() {
	const pending = new Map<string, CachedToken>();
	const invalidate = (key: string) => {
		for (const [identity, entry] of pending) {
			if (entry.key === key) {
				entry.rejected = true;
				pending.delete(identity);
				return;
			}
		}
	};
	return async (
		tenantId: string | undefined,
		incoming: LookerAuthOptions & { key?: string },
		keys?: LookerStoredKeys,
	) => {
		invalidateByOptions.set(incoming, invalidate);
		const options = (tenantId ?? 'default') === 'default' ? incoming : {};
		const credentials =
			options.key ??
			(await tryGetStoredKey(
				() => keys?.get_api_key?.() ?? Promise.resolve(undefined),
			));
		const [clientId, clientSecret] = credentials?.split(':', 2) ?? [];
		if (!clientId || !clientSecret)
			throw new AuthMissingError(
				'looker',
				'api_key',
				'Use the Looker client ID and secret separated by a colon.',
			);
		const origin = options.key
			? originOf(options.instanceUrl)
			: originOf(
					await tryGetStoredKey(
						() => keys?.get_instance_url?.() ?? Promise.resolve(undefined),
					),
				);
		const identity = JSON.stringify([tenantId ?? 'default', origin, clientId]);
		const cached = pending.get(identity);
		if (cached?.clientSecret === clientSecret) {
			const value = await cached.request;
			const current = pending.get(identity);
			if (
				current &&
				current !== cached &&
				current.clientSecret === clientSecret
			) {
				return (await current.request).key;
			}
			// Still good unless Looker rejected it while this call waited.
			if (!cached.rejected && value.until > Date.now()) return value.key;
		}
		const request = (async () => {
			const response = await fetch(`${origin}/api/4.0/login`, {
				method: 'POST',
				redirect: 'error',
				body: new URLSearchParams({
					client_id: clientId,
					client_secret: clientSecret,
				}),
				signal: AbortSignal.timeout(30_000),
			});
			const text = await response.text();
			let body: unknown = text;
			try {
				body = JSON.parse(text);
			} catch {
				/* Keep the text if Looker returned plain text. */
			}
			if (!response.ok) {
				throw withoutRequestData(
					new ApiError(
						{ method: 'POST', url: '/api/4.0/login' },
						{
							url: `${origin}/api/4.0/login`,
							ok: false,
							status: response.status,
							statusText: response.statusText,
							body,
						},
						'Looker token exchange failed',
					),
					clientSecret,
					origin,
					[clientId],
				);
			}
			const parsed = token.parse(body);
			return {
				key:
					keyPrefix +
					JSON.stringify({
						origin,
						accessToken: parsed.access_token,
						generation: randomUUID(),
					}),
				until: Date.now() + Math.max(1, parsed.expires_in - 30) * 1000,
			};
		})();
		const entry: CachedToken = { clientSecret, request };
		// A call holding an older secret logs in for itself but leaves the slot
		// to an entry a rotated secret installed while this call waited.
		const occupant = pending.get(identity);
		if (!occupant || occupant === cached) pending.set(identity, entry);
		if (pending.size > 256) {
			const oldest = pending.keys().next().value;
			if (oldest !== undefined) pending.delete(oldest);
		}
		try {
			const { key } = await request;
			entry.key = key;
			return key;
		} catch (error) {
			if (pending.get(identity) === entry) pending.delete(identity);
			throw error;
		}
	};
}

export function invalidateLookerToken(options: LookerAuthOptions, key: string) {
	if (key.startsWith(keyPrefix)) invalidateByOptions.get(options)?.(key);
}

export async function resolveLookerTarget(
	ctx: { key: string; options: LookerAuthOptions; keys?: LookerStoredKeys },
	_host?: string,
) {
	const value = ctx.key.startsWith(keyPrefix)
		? binding.parse(JSON.parse(ctx.key.slice(keyPrefix.length)))
		: { origin: originOf(ctx.options.instanceUrl), accessToken: ctx.key };
	return {
		base: `${originOf(value.origin)}/api/4.0`,
		headers: { Authorization: `token ${value.accessToken}` },
		query: {},
		secrets: [value.accessToken],
	};
}
