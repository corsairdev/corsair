import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

const tokenUrl = 'https://oauth.zettle.com/token';
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});
const errorSchema = z.object({ error: z.string().regex(/^[a-z_]{1,60}$/) });

type Lease = { token: string; expiresAt: number };
type Pending = { fingerprint: string; lease: Promise<Lease> };

async function exchange(clientId: string, assertion: string): Promise<Lease> {
	const requestedAt = Date.now();
	const response = await fetch(tokenUrl, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
			client_id: clientId,
			assertion,
		}),
		signal: AbortSignal.timeout(30_000),
		redirect: 'error',
	});
	const body: unknown = await response.json().catch(() => null);
	if (!response.ok) {
		const reason =
			errorSchema.safeParse(body).data?.error ?? 'assertion exchange failed';
		throw new ApiError(
			{ method: 'POST', url: '/token' },
			{
				url: tokenUrl,
				ok: false,
				status: response.status,
				statusText: '',
				body: { error: reason },
			},
			`Zettle token exchange ${response.status}: ${reason}`,
		);
	}
	const parsed = tokenSchema.safeParse(body);
	if (!parsed.success)
		throw new Error('Zettle token exchange returned an invalid token response');
	return {
		token: parsed.data.access_token,
		expiresAt: requestedAt + parsed.data.expires_in * 1000,
	};
}

export function createTokenResolver() {
	const cached = new Map<string, Pending>();
	return async function accessToken(
		tenant: string,
		clientId: string,
		assertion: string,
	): Promise<string> {
		const fingerprint = createHash('sha256')
			.update(JSON.stringify([clientId, assertion]))
			.digest('hex');
		const existing = cached.get(tenant);
		if (existing?.fingerprint === fingerprint) {
			const lease = await existing.lease;
			if (lease.expiresAt > Date.now() + 30_000) return lease.token;
			if (cached.get(tenant) !== existing)
				return accessToken(tenant, clientId, assertion);
		}
		const pending = { fingerprint, lease: exchange(clientId, assertion) };
		if (cached.size >= 256 && !cached.has(tenant)) {
			const eldest = cached.keys().next().value;
			if (eldest !== undefined) cached.delete(eldest);
		}
		cached.set(tenant, pending);
		try {
			return (await pending.lease).token;
		} catch (error) {
			if (cached.get(tenant) === pending) cached.delete(tenant);
			throw error;
		}
	};
}
