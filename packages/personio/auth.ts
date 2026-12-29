import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

const tokenResponse = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
type Credentials = { clientId: string; clientSecret: string };
type Entry = Credentials & { token: Promise<string>; refreshAt?: number };

export function createPersonioTokenResolver() {
	const tokens = new Map<string, Entry>();
	return (tenantId: string, credentials: Credentials): Promise<string> => {
		const { clientId, clientSecret } = credentials;
		const cached = tokens.get(tenantId);
		if (
			cached?.clientId === clientId &&
			cached.clientSecret === clientSecret &&
			(cached.refreshAt === undefined || cached.refreshAt > Date.now())
		) {
			return cached.token;
		}
		const token = exchange(credentials).then(
			({ access_token, expires_in }) => {
				if (tokens.get(tenantId) === entry)
					entry.refreshAt = Date.now() + Math.max(0, expires_in - 30) * 1000;
				return access_token;
			},
			(error: unknown) => {
				if (tokens.get(tenantId) === entry) tokens.delete(tenantId);
				throw error;
			},
		);
		const entry: Entry = { clientId, clientSecret, token };
		tokens.delete(tenantId);
		tokens.set(tenantId, entry);
		if (tokens.size > 256) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
		return token;
	};
}

async function exchange({ clientId, clientSecret }: Credentials) {
	const response = await fetch('https://api.personio.de/v2/auth/token', {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: clientId,
			client_secret: clientSecret,
		}),
		redirect: 'error',
		signal: AbortSignal.timeout(15_000),
	}).catch(() => {
		throw new Error('Could not reach the Personio token endpoint');
	});
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		if (
			response.status === 400 ||
			response.status === 401 ||
			response.status === 403
		) {
			throw new AuthMissingError('personio', 'api_key');
		}
		throw new Error(
			`Personio token exchange failed with HTTP ${response.status}`,
		);
	}
	const result = tokenResponse.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!result.success)
		throw new Error(
			'Personio token response requires access_token and expires_in',
		);
	return result.data;
}
