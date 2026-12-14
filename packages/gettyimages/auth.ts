import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor } from './privacy';

export const tokenUrl = 'https://authentication.gettyimages.com/oauth2/token';
export const authUrl = 'https://authentication.gettyimages.com/oauth2/auth';
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.coerce.number().positive(),
});
export const apiCredentials = z.strictObject({
	apiKey: z.string().regex(/^[\x21-\x7e]+$/),
	token: z.string().regex(/^[\x21-\x7e]+$/),
	user: z.boolean(),
});
type Token = { access: string; refreshAt: number };
type Entry = { key: string; secret: string; value: Promise<Token> };

async function mint(key: string, secret: string): Promise<Token> {
	const response = await fetch(tokenUrl, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
		},
		body: new URLSearchParams({
			client_id: key,
			client_secret: secret,
			grant_type: 'client_credentials',
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	});
	const payload: unknown = await response.json().catch(() => null);
	const token = tokenSchema.safeParse(payload);
	if (!response.ok || !token.success) {
		const value = z
			.object({
				error: z.string().optional(),
				error_description: z.string().optional(),
			})
			.safeParse(payload);
		const scrub = errorRedactor([key, secret], {});
		const detail = value.success
			? [value.data.error, value.data.error_description]
					.filter((text): text is string => Boolean(text))
					.map(scrub)
					.join(': ')
			: '';
		throw new ApiError(
			{ method: 'POST', url: tokenUrl },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: tokenUrl,
				body: detail ? { error: detail } : {},
			},
			`Getty Images token exchange failed (${response.status})${detail ? `: ${detail}` : ''}`,
		);
	}
	return {
		access: token.data.access_token,
		refreshAt: Date.now() + Math.max(0, token.data.expires_in - 30) * 1000,
	};
}

export function tokenCache() {
	const cache = new Map<string, Entry>();
	return async (
		tenant: string,
		key: string,
		secret: string,
	): Promise<string> => {
		const found = cache.get(tenant);
		if (found?.key === key && found.secret === secret) {
			const token = await found.value;
			if (token.refreshAt > Date.now()) return token.access;
			const newer = cache.get(tenant);
			if (
				newer &&
				newer !== found &&
				newer.key === key &&
				newer.secret === secret
			)
				return (await newer.value).access;
		}
		if (cache.size >= 128) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		const entry = { key, secret, value: mint(key, secret) };
		cache.set(tenant, entry);
		try {
			return (await entry.value).access;
		} catch (error) {
			if (cache.get(tenant) === entry) cache.delete(tenant);
			throw error;
		}
	};
}
