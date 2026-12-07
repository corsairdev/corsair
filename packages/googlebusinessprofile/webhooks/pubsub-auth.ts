import { createPublicKey, verify } from 'node:crypto';
import { z } from 'zod';

const jwksUrl = 'https://www.googleapis.com/oauth2/v3/certs';
const jwkSchema = z.object({
	kid: z.string(),
	kty: z.literal('RSA'),
	n: z.string(),
	e: z.string(),
});
const jwksSchema = z.object({ keys: z.array(jwkSchema) });
const headerSchema = z.object({ alg: z.literal('RS256'), kid: z.string() });
const claimSchema = z.object({
	iss: z.enum(['https://accounts.google.com', 'accounts.google.com']),
	aud: z.string(),
	email: z.string(),
	email_verified: z.literal(true),
	exp: z.number(),
	iat: z.number(),
});
let cache:
	| { expires: number; keys: z.infer<typeof jwksSchema>['keys'] }
	| undefined;
let refreshing: Promise<NonNullable<typeof cache>> | undefined;
let lastUnknownKeyRefresh = 0;

async function fetchKeys() {
	if (!refreshing) {
		refreshing = (async () => {
			const response = await fetch(jwksUrl, {
				signal: AbortSignal.timeout(5000),
			});
			if (!response.ok) throw new Error('Google signing keys are unavailable');
			const { keys } = jwksSchema.parse(await response.json());
			const maxAge = /(?:^|,\s*)max-age=(\d+)/i.exec(
				response.headers.get('cache-control') ?? '',
			);
			cache = {
				keys,
				expires: Date.now() / 1000 + Math.min(Number(maxAge?.[1] ?? 300), 3600),
			};
			return cache;
		})().finally(() => {
			refreshing = undefined;
		});
	}
	return refreshing;
}

function decode(segment: string): unknown {
	return JSON.parse(Buffer.from(segment, 'base64url').toString('utf8'));
}

export type PubSubOptions = {
	audience: string;
	serviceAccountEmail: string;
	subscription: string;
};

export type PubSubResolver = (
	tenantId: string | undefined,
	subscription: string,
) => PubSubOptions | undefined | Promise<PubSubOptions | undefined>;

export async function verifyPubSub(
	headers: Record<string, string | string[] | undefined>,
	expected: PubSubOptions,
): Promise<boolean> {
	const auth = Object.entries(headers).find(
		([name]) => name.toLowerCase() === 'authorization',
	)?.[1];
	if (typeof auth !== 'string' || auth.length > 8192) return false;
	const match = /^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/i.exec(auth);
	if (!match?.[1] || !match[2] || !match[3]) return false;
	const [, protectedHeader, payload, signature] = match;
	let header: z.infer<typeof headerSchema>;
	let claims: z.infer<typeof claimSchema>;
	try {
		header = headerSchema.parse(decode(protectedHeader));
		claims = claimSchema.parse(decode(payload));
	} catch {
		return false;
	}
	const now = Date.now() / 1000;
	if (
		claims.aud !== expected.audience ||
		claims.email !== expected.serviceAccountEmail ||
		claims.exp <= now ||
		claims.iat > now + 60 ||
		claims.exp <= claims.iat
	)
		return false;
	const cached = cache && cache.expires > now ? cache : undefined;
	let keySet = cached ?? (await fetchKeys());
	let jwk = keySet.keys.find(({ kid }) => kid === header.kid);
	if (!jwk && cached && (refreshing || now - lastUnknownKeyRefresh >= 60)) {
		lastUnknownKeyRefresh = now;
		keySet = await fetchKeys();
		jwk = keySet.keys.find(({ kid }) => kid === header.kid);
	}
	if (!jwk || claims.exp <= Date.now() / 1000) return false;
	return verify(
		'RSA-SHA256',
		Buffer.from(`${protectedHeader}.${payload}`),
		createPublicKey({ key: jwk, format: 'jwk' }),
		Buffer.from(signature, 'base64url'),
	);
}
