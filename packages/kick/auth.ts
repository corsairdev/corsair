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
type AppCredentials = { clientId: string; clientSecret: string };
const tokens = new Map<string, AppCredentials & Token>();
const pendingTokens = new Map<
	string,
	AppCredentials & { token: Promise<Token> }
>();

export async function getKickAppToken(
	tenantId: string,
	clientId: string,
	clientSecret: string,
	rejected?: string,
): Promise<string> {
	const active = tokens.get(tenantId);
	if (
		active?.clientId === clientId &&
		active.clientSecret === clientSecret &&
		active.expiresAt > Date.now() &&
		active.value !== rejected
	)
		return active.value;
	const inFlight = pendingTokens.get(tenantId);
	if (inFlight?.clientId === clientId && inFlight.clientSecret === clientSecret)
		return (await inFlight.token).value;
	tokens.delete(tenantId);
	const pending = {
		clientId,
		clientSecret,
		token: exchange(clientId, clientSecret),
	};
	pendingTokens.set(tenantId, pending);
	try {
		const token = await pending.token;
		if (pendingTokens.get(tenantId) === pending) {
			if (tokens.size >= 128) {
				const oldest = tokens.keys().next().value;
				if (oldest !== undefined) tokens.delete(oldest);
			}
			tokens.set(tenantId, { ...token, clientId, clientSecret });
		}
		return token.value;
	} finally {
		if (pendingTokens.get(tenantId) === pending) pendingTokens.delete(tenantId);
	}
}

export function invalidateKickAppToken(tenantId: string, token: string) {
	if (tokens.get(tenantId)?.value === token) tokens.delete(tenantId);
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
