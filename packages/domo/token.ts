import { createHash } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';
import { DOMO_API_BASE } from './client';

const grant = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
type Token = { value: string; expiresAt: number };
const tokens = new Map<string, Token>();
const pending = new Map<string, Promise<Token>>();

async function exchange(
	clientId: string,
	secret: string,
	scope: string,
): Promise<Token> {
	const url = new URL('/oauth/token', DOMO_API_BASE);
	url.searchParams.set('grant_type', 'client_credentials');
	if (scope) url.searchParams.set('scope', scope);
	const basic = Buffer.from(`${clientId}:${secret}`).toString('base64');
	let response: Response;
	try {
		response = await fetch(url, {
			method: 'GET',
			headers: { Authorization: `Basic ${basic}`, Accept: 'application/json' },
			redirect: 'error',
			signal: AbortSignal.timeout(20_000),
		});
	} catch {
		throw new Error('Could not reach the Domo authorization service.');
	}
	if (response.status === 401 || response.status === 403) {
		throw new AuthMissingError('domo', 'api_key');
	}
	if (!response.ok)
		throw new Error(
			`Domo token request failed with status ${response.status}.`,
		);
	const parsed = grant.safeParse(await response.json().catch(() => undefined));
	if (!parsed.success)
		throw new Error('Domo returned an invalid authorization response.');
	const lifetime = parsed.data.expires_in * 1000;
	return {
		value: parsed.data.access_token,
		expiresAt: Date.now() + lifetime - Math.min(30_000, lifetime / 10),
	};
}

export async function domoBearer(
	tenant: string,
	clientId: string,
	secret: string,
	scope: string,
) {
	const key = createHash('sha256')
		.update(JSON.stringify([tenant, clientId, secret, scope]))
		.digest('hex');
	const stored = tokens.get(key);
	if (stored && stored.expiresAt > Date.now()) return stored.value;
	const existing = pending.get(key);
	if (existing) return (await existing).value;
	const incoming = exchange(clientId, secret, scope);
	pending.set(key, incoming);
	try {
		const result = await incoming;
		tokens.delete(key);
		if (tokens.size === 128) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		tokens.set(key, result);
		return result.value;
	} finally {
		pending.delete(key);
	}
}

export function invalidateDomoToken(token: string) {
	for (const [key, cached] of tokens) {
		if (cached.value === token) tokens.delete(key);
	}
}
