import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { cleanDigitsError } from './privacy';

const TOKEN_URL = 'https://connect.digits.com/v1/oauth/token';
const credentialsSchema = z.object({
	clientId: z.string().min(1),
	secret: z.string().min(1),
	refreshToken: z.string().min(1).optional(),
});
type Credentials = z.infer<typeof credentialsSchema>;
type Entry = {
	credentials: Credentials;
	pending: Promise<{ accessToken: string; expiresAt: number }>;
};

const tokens = new Map<string, Entry>();
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

async function mint(credentials: Credentials) {
	const response = await fetch(TOKEN_URL, {
		method: 'POST',
		redirect: 'error',
		headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		body: JSON.stringify({
			client_id: credentials.clientId,
			client_secret: credentials.secret,
			...(credentials.refreshToken
				? {
						grant_type: 'refresh_token',
						refresh_token: credentials.refreshToken,
					}
				: { grant_type: 'client_credentials' }),
		}),
		signal: AbortSignal.timeout(30_000),
	}).catch(() => {
		throw new Error('Digits token endpoint could not be reached.');
	});
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const secret = [
			credentials.clientId,
			credentials.secret,
			credentials.refreshToken ?? '',
		].filter(Boolean);
		const reason = cleanDigitsError(
			body,
			response.statusText,
			new Set(),
			secret,
			undefined,
		);
		throw new ApiError(
			{ method: 'POST', url: '/v1/oauth/token' },
			{
				url: TOKEN_URL,
				status: response.status,
				statusText: '',
				ok: false,
				body: reason,
			},
			`Digits token exchange failed (${response.status}): ${reason.message}${reason.code ? ` (${reason.code})` : ''}`,
		);
	}
	const { access_token, expires_in } = tokenSchema.parse(body);
	return {
		accessToken: access_token,
		expiresAt: Date.now() + Math.max(expires_in - 15, 1) * 1000,
	};
}

export function credentialsOf(key: string) {
	if (!key.startsWith('{')) return { bearer: key };
	return { credentials: credentialsSchema.parse(JSON.parse(key)) };
}

export async function getToken(
	cacheKey: string,
	credentials: Credentials,
): Promise<string> {
	const entry = tokens.get(cacheKey);
	if (
		entry &&
		entry.credentials.clientId === credentials.clientId &&
		entry.credentials.secret === credentials.secret &&
		entry.credentials.refreshToken === credentials.refreshToken
	) {
		const token = await entry.pending;
		if (Date.now() < token.expiresAt) return token.accessToken;
		if (tokens.get(cacheKey) !== entry) return getToken(cacheKey, credentials);
	}
	if (tokens.size >= 128 && !tokens.has(cacheKey)) {
		const oldest = tokens.keys().next().value;
		if (oldest) tokens.delete(oldest);
	}
	const pending = mint(credentials);
	const next = { credentials, pending };
	tokens.set(cacheKey, next);
	try {
		return (await pending).accessToken;
	} catch (error) {
		if (tokens.get(cacheKey) === next) tokens.delete(cacheKey);
		throw error;
	}
}

export async function invalidateToken(cacheKey: string, usedToken: string) {
	const entry = tokens.get(cacheKey);
	if (
		entry &&
		(await entry.pending.catch(() => undefined))?.accessToken === usedToken &&
		tokens.get(cacheKey) === entry
	) {
		tokens.delete(cacheKey);
	}
}
