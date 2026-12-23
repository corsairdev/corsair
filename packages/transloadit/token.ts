import { ApiError, request } from 'corsair/http';
import { z } from 'zod';

export type Credentials = { authKey: string; authSecret: string };
const responseSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
type Token = { value: string; expires: number };
const tokens = new Map<string, Credentials & Token>();
const pending = new Map<string, Credentials & { token: Promise<Token> }>();
const base = 'https://api2.transloadit.com';

function matchesCredentials(entry: Credentials, credentials: Credentials) {
	return (
		entry.authKey === credentials.authKey &&
		entry.authSecret === credentials.authSecret
	);
}

export function invalidateTransloaditToken(
	tenantId: string,
	credentials: Credentials,
	bearer: string,
) {
	const stored = tokens.get(tenantId);
	if (stored?.value === bearer && matchesCredentials(stored, credentials))
		tokens.delete(tenantId);
}

export async function getTransloaditToken(
	tenantId: string,
	{ authKey, authSecret }: Credentials,
): Promise<string> {
	const credentials = { authKey, authSecret };
	const stored = tokens.get(tenantId);
	if (
		stored &&
		matchesCredentials(stored, credentials) &&
		stored.expires > Date.now()
	)
		return stored.value;
	const active = pending.get(tenantId);
	if (active && matchesCredentials(active, credentials))
		return (await active.token).value;
	tokens.delete(tenantId);
	const job = { ...credentials, token: exchange(credentials) };
	pending.set(tenantId, job);
	try {
		const token = await job.token;
		if (pending.get(tenantId) === job) {
			if (tokens.size >= 128) {
				const first = tokens.keys().next().value;
				if (first !== undefined) tokens.delete(first);
			}
			tokens.set(tenantId, { ...credentials, ...token });
		}
		return token.value;
	} finally {
		if (pending.get(tenantId) === job) pending.delete(tenantId);
	}
}

async function exchange(credentials: Credentials): Promise<Token> {
	const basic = Buffer.from(
		`${credentials.authKey}:${credentials.authSecret}`,
	).toString('base64');
	const body = new URLSearchParams({
		grant_type: 'client_credentials',
		aud: 'api2',
	}).toString();
	try {
		const result = responseSchema.safeParse(
			await request(
				{
					BASE: base,
					VERSION: '1',
					WITH_CREDENTIALS: false,
					CREDENTIALS: 'omit',
					TIMEOUT: 30_000,
				},
				{
					method: 'POST',
					url: '/token',
					headers: { Authorization: `Basic ${basic}` },
					body,
					mediaType: 'application/x-www-form-urlencoded',
				},
			),
		);
		if (!result.success)
			throw new Error('Invalid Transloadit bearer token response');
		const { access_token, expires_in } = result.data;
		const lifetime = expires_in * 1000;
		return {
			value: access_token,
			expires: Date.now() + lifetime - Math.min(30_000, lifetime / 10),
		};
	} catch (error) {
		if (error instanceof ApiError) {
			throw new ApiError(
				{ method: 'POST', url: '/token' },
				{
					url: `${base}/token`,
					ok: false,
					status: error.status,
					statusText: error.statusText,
					body: {},
				},
				`Transloadit token exchange failed (${error.status})`,
				{ retryAfter: error.retryAfter },
			);
		}
		throw error;
	}
}
