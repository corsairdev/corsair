import { createHash } from 'node:crypto';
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
const cache = new Map<string, Promise<Token>>();

export async function getKrogerAppToken(
	clientId: string,
	clientSecret: string,
	scope: string,
	expiredToken?: string,
): Promise<string> {
	const fingerprint = createHash('sha256')
		.update(JSON.stringify([clientId, clientSecret, scope]))
		.digest('hex');
	const current = cache.get(fingerprint);
	if (current) {
		const token = await current;
		if (token.expires > Date.now() && token.value !== expiredToken)
			return token.value;
		if (cache.get(fingerprint) === current) cache.delete(fingerprint);
		return getKrogerAppToken(clientId, clientSecret, scope, expiredToken);
	}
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
	if (cache.size >= 128) {
		const oldest = cache.keys().next().value;
		if (oldest !== undefined) cache.delete(oldest);
	}
	cache.set(fingerprint, pending);
	try {
		return (await pending).value;
	} catch (error) {
		if (cache.get(fingerprint) === pending) cache.delete(fingerprint);
		throw error;
	}
}
