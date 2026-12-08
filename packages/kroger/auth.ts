import { createHmac, randomBytes } from 'node:crypto';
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
const tokenCacheKey = randomBytes(32);
const cache = new Map<string, Token>();
const inFlight = new Map<string, Promise<Token>>();

export async function getKrogerAppToken(
	clientId: string,
	clientSecret: string,
	scope: string,
	expiredToken?: string,
): Promise<string> {
	const fingerprint = createHmac('sha256', tokenCacheKey)
		.update(JSON.stringify([clientId, clientSecret, scope]))
		.digest('hex');
	const current = cache.get(fingerprint);
	if (current && current.expires > Date.now() && current.value !== expiredToken)
		return current.value;
	const active = inFlight.get(fingerprint);
	if (active) return (await active).value;
	cache.delete(fingerprint);
	const pending = makeKrogerTokenRequest(clientId, clientSecret, scope).then(
		(answer) => {
			const parsed = tokenSchema.safeParse(answer);
			if (!parsed.success)
				throw new Error(
					`Kroger token response has invalid fields: ${parsed.error.issues.map((issue) => issue.path.join('.')).join(', ')}`,
				);
			const expires =
				Date.now() + Math.max(0, parsed.data.expires_in * 1000 - 60_000);
			return { value: parsed.data.access_token, expires };
		},
	);
	inFlight.set(fingerprint, pending);
	try {
		const token = await pending;
		if (cache.size >= 128) {
			const oldest = cache.keys().next().value;
			if (oldest !== undefined) cache.delete(oldest);
		}
		cache.set(fingerprint, token);
		return token.value;
	} finally {
		if (inFlight.get(fingerprint) === pending) inFlight.delete(fingerprint);
	}
}
