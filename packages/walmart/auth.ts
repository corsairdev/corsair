import { createHash, randomUUID } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

import { WALMART_API_BASE, WALMART_SANDBOX_BASE } from './client';

const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z
		.union([z.number(), z.string().regex(/^\d+$/).transform(Number)])
		.pipe(z.number().int().positive()),
});

type Lease = { token: string; expiresAt: number };
type Pending = { fingerprint: string; lease: Promise<Lease> };

async function exchange(
	clientId: string,
	clientSecret: string,
	sandbox?: boolean,
	channelType?: string,
): Promise<Lease> {
	const tokenUrl =
		(sandbox ? WALMART_SANDBOX_BASE : WALMART_API_BASE) + '/v3/token';
	const requestedAt = Date.now();
	const response = await fetch(tokenUrl, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
			Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
			'WM_SVC.NAME': 'Walmart Marketplace',
			'WM_QOS.CORRELATION_ID': randomUUID(),
			...(channelType ? { 'WM_CONSUMER.CHANNEL.TYPE': channelType } : {}),
			...(sandbox ? { WM_SANDBOX: 'v2' } : {}),
		},
		body: new URLSearchParams({ grant_type: 'client_credentials' }),
		signal: AbortSignal.timeout(30_000),
		redirect: 'error',
	});
	const body: unknown = await response.json().catch(() => null);
	if (!response.ok) {
		const reason = 'client credentials exchange failed';
		throw new ApiError(
			{ method: 'POST', url: '/v3/token' },
			{
				url: tokenUrl,
				ok: false,
				status: response.status,
				statusText: '',
				body: { error: reason },
			},
			`Walmart token exchange ${response.status}: ${reason}`,
		);
	}
	const parsed = tokenSchema.safeParse(body);
	if (!parsed.success)
		throw new Error(
			'Walmart token exchange returned an invalid token response',
		);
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
		clientSecret: string,
		sandbox?: boolean,
		channelType?: string,
	): Promise<string> {
		const fingerprint = createHash('sha256')
			.update(JSON.stringify([clientId, clientSecret, sandbox, channelType]))
			.digest('hex');
		const existing = cached.get(tenant);
		if (existing?.fingerprint === fingerprint) {
			const lease = await existing.lease;
			if (lease.expiresAt > Date.now() + 30_000) return lease.token;
			if (cached.get(tenant) !== existing)
				return accessToken(
					tenant,
					clientId,
					clientSecret,
					sandbox,
					channelType,
				);
		}
		const pending = {
			fingerprint,
			lease: exchange(clientId, clientSecret, sandbox, channelType),
		};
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
