import { createHash } from 'node:crypto';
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
const tokens = new Map<string, Promise<Token>>();

export async function getKickAppToken(
	clientId: string,
	clientSecret: string,
	rejected?: string,
): Promise<string> {
	const id = createHash('sha256')
		.update(JSON.stringify([clientId, clientSecret]))
		.digest('hex');
	const active = tokens.get(id);
	if (active) {
		const token = await active;
		if (token.expiresAt > Date.now() && token.value !== rejected)
			return token.value;
		if (tokens.get(id) === active) tokens.delete(id);
		return getKickAppToken(clientId, clientSecret, rejected);
	}
	const pending = exchange(clientId, clientSecret);
	if (tokens.size >= 128) {
		const oldest = tokens.keys().next().value;
		if (oldest !== undefined) tokens.delete(oldest);
	}
	tokens.set(id, pending);
	try {
		return (await pending).value;
	} catch (error) {
		if (tokens.get(id) === pending) tokens.delete(id);
		throw error;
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
