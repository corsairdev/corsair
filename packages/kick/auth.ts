import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

export const KICK_TOKEN_URL = 'https://id.kick.com/oauth/token';
const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().int().positive(),
});
const tokenFailure = z.object({
	error: z.string().optional(),
	error_description: z.string().optional(),
	message: z.string().optional(),
});
type Token = { value: string; expiresAt: number };
const tokenCacheKey = randomBytes(32);
const tokens = new Map<string, Token>();
const pendingTokens = new Map<string, Promise<Token>>();

export async function getKickAppToken(
	clientId: string,
	clientSecret: string,
	rejected?: string,
): Promise<string> {
	const id = createHmac('sha256', tokenCacheKey)
		.update(JSON.stringify([clientId, clientSecret]))
		.digest('hex');
	const active = tokens.get(id);
	if (active && active.expiresAt > Date.now() && active.value !== rejected)
		return active.value;
	const inFlight = pendingTokens.get(id);
	if (inFlight) return (await inFlight).value;
	tokens.delete(id);
	const pending = exchange(clientId, clientSecret);
	pendingTokens.set(id, pending);
	try {
		const token = await pending;
		if (tokens.size >= 128) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		tokens.set(id, token);
		return token.value;
	} finally {
		if (pendingTokens.get(id) === pending) pendingTokens.delete(id);
	}
}

export function invalidateKickAppToken(token: string) {
	for (const [id, active] of tokens) {
		if (active.value === token) tokens.delete(id);
	}
}

async function exchange(
	clientId: string,
	clientSecret: string,
): Promise<Token> {
	const response = await fetch(KICK_TOKEN_URL, {
		method: 'POST',
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(30_000),
	});
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok) {
		const provider = tokenFailure.safeParse(body).data;
		const scrub = (text: string | undefined) =>
			text
				?.replaceAll(clientSecret, '[REDACTED]')
				.replaceAll(clientId, '[REDACTED]');
		const code = scrub(provider?.error);
		const message =
			scrub(provider?.error_description ?? provider?.message) ??
			response.statusText;
		throw new ApiError(
			{ method: 'POST', url: '/oauth/token' },
			{
				ok: false,
				status: response.status,
				statusText: response.statusText,
				url: KICK_TOKEN_URL,
				body: { code, message },
			},
			`Kick ${response.status}${code ? ` (${code})` : ''}: ${message}`,
			{
				retryAfter: retryAfterMs(response.headers.get('Retry-After')),
			},
		);
	}
	const parsed = tokenResponse.safeParse(body);
	if (!parsed.success)
		throw new Error(
			`Invalid Kick token response: ${parsed.error.issues.map((issue) => issue.path.join('.')).join(', ')}`,
		);
	return {
		value: parsed.data.access_token,
		expiresAt: Date.now() + Math.max(0, parsed.data.expires_in * 1000 - 30_000),
	};
}

function retryAfterMs(value: string | null) {
	if (value === null) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const time = Date.parse(value);
	return Number.isFinite(time) ? Math.max(0, time - Date.now()) : undefined;
}
