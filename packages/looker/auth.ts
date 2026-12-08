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
const binding = z.object({
	origin: z.string(),
	accessToken: z.string().regex(/^\S+$/),
});
const token = z.object({
	access_token: z.string().regex(/^\S+$/),
	expires_in: z.number().positive(),
});

function originOf(value?: string) {
	const url = value && URL.parse(value);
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

export function createLookerKeyBuilder() {
	const pending = new Map<string, Promise<{ key: string; until: number }>>();
	return async (
		tenantId: string | undefined,
		incoming: LookerAuthOptions & { key?: string },
		keys?: LookerStoredKeys,
	) => {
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
		const identity = JSON.stringify([tenantId, origin, clientId, clientSecret]);
		const cached = pending.get(identity);
		if (cached) {
			const value = await cached;
			if (value.until > Date.now()) return value.key;
			if (pending.get(identity) !== cached) {
				return (await pending.get(identity))?.key ?? value.key;
			}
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
					JSON.stringify({ origin, accessToken: parsed.access_token }),
				until: Date.now() + Math.max(1, parsed.expires_in - 30) * 1000,
			};
		})();
		pending.set(identity, request);
		if (pending.size > 256) {
			const oldest = pending.keys().next().value;
			if (oldest !== undefined) pending.delete(oldest);
		}
		try {
			return (await request).key;
		} catch (error) {
			if (pending.get(identity) === request) pending.delete(identity);
			throw error;
		}
	};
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
