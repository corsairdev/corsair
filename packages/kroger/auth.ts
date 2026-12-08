import { z } from 'zod';
import { makeKrogerTokenRequest } from './client';

export const KROGER_TOKEN_URL =
	'https://api.kroger.com/v1/connect/oauth2/token';
export const krogerOAuthScopes = [
	'product.compact',
	'cart.basic:write',
	'profile.compact',
];

const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().int().positive(),
});
type Token = { value: string; expires: number };
type AppCredentials = { clientId: string; clientSecret: string; scope: string };
const cache = new Map<string, AppCredentials & Token>();
const inFlight = new Map<string, AppCredentials & { token: Promise<Token> }>();

export async function getKrogerAppToken(
	tenantId: string,
	clientId: string,
	clientSecret: string,
	scope: string,
	expiredToken?: string,
): Promise<string> {
	const current = cache.get(tenantId);
	if (
		current?.clientId === clientId &&
		current.clientSecret === clientSecret &&
		current.scope === scope &&
		current.expires > Date.now() &&
		current.value !== expiredToken
	)
		return current.value;
	const active = inFlight.get(tenantId);
	if (
		active?.clientId === clientId &&
		active.clientSecret === clientSecret &&
		active.scope === scope
	)
		return (await active.token).value;
	cache.delete(tenantId);
	const credentials = { clientId, clientSecret, scope };
	const pending = { ...credentials, token: exchange(credentials) };
	inFlight.set(tenantId, pending);
	try {
		const token = await pending.token;
		if (inFlight.get(tenantId) === pending) {
			if (cache.size >= 128) {
				const oldest = cache.keys().next().value;
				if (oldest !== undefined) cache.delete(oldest);
			}
			cache.set(tenantId, { ...credentials, ...token });
		}
		return token.value;
	} finally {
		if (inFlight.get(tenantId) === pending) inFlight.delete(tenantId);
	}
}

async function exchange({
	clientId,
	clientSecret,
	scope,
}: AppCredentials): Promise<Token> {
	const answer = await makeKrogerTokenRequest(clientId, clientSecret, scope);
	const parsed = tokenSchema.safeParse(answer);
	if (!parsed.success)
		throw new Error(
			`Kroger token response has invalid fields: ${parsed.error.issues.map((issue) => issue.path.join('.')).join(', ')}`,
		);
	const expires =
		Date.now() + Math.max(0, parsed.data.expires_in * 1000 - 60_000);
	return { value: parsed.data.access_token, expires };
}
