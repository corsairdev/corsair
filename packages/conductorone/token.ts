import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { retryAfterOf, withoutRequestData } from './client';

const tokenSchema = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.number().positive().finite(),
});

type Token = { value: string; expiresAt: number };
type Entry = { clientId: string; secret: string; pending: Promise<Token> };
const tokens = new Map<string, Entry>();

export function conductoroneOrigin(clientId: string): string {
	const host =
		/^[^@/\s]+@([a-z0-9-]+\.(?:conductor\.one|c1eu\.ai))\/[\w-]+$/i.exec(
			clientId,
		)?.[1];
	if (!host)
		throw new Error(
			'Invalid ConductorOne client ID. Use the client ID that includes your C1 tenant domain.',
		);
	return `https://${host.toLowerCase()}`;
}

async function exchange(
	origin: string,
	clientId: string,
	secret: string,
): Promise<Token> {
	const path = '/auth/v1/token';
	const url = origin + path;
	const parameters = {
		grant_type: 'client_credentials',
		client_id: clientId,
		client_secret: secret,
	};
	let response: Response;
	try {
		response = await fetch(url, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams(parameters),
			credentials: 'omit',
			redirect: 'error',
			signal: AbortSignal.timeout(20_000),
		});
	} catch {
		throw new Error('Could not reach the ConductorOne token endpoint.');
	}
	const body: unknown = await response.json().catch(() => undefined);
	if (!response.ok)
		throw withoutRequestData(
			new ApiError(
				{ url: path, method: 'POST' },
				{
					url,
					status: response.status,
					statusText: response.statusText,
					body,
					ok: false,
				},
				'ConductorOne token exchange failed',
				{ retryAfter: retryAfterOf(response) },
			),
			secret,
			origin,
			clientId,
		);
	const parsed = tokenSchema.safeParse(body);
	if (!parsed.success)
		throw new Error('ConductorOne returned an invalid token response.');
	const lifetime = parsed.data.expires_in * 1000;
	return {
		value: parsed.data.access_token,
		expiresAt: Date.now() + lifetime - Math.min(30_000, lifetime / 10),
	};
}

export async function conductoroneToken(
	tenant: string,
	clientId: string,
	secret: string,
): Promise<string> {
	const origin = conductoroneOrigin(clientId);
	const previous = tokens.get(tenant);
	if (previous?.clientId === clientId && previous.secret === secret) {
		const token = await previous.pending;
		if (token.expiresAt > Date.now()) return `${origin}\n${token.value}`;
		const newer = tokens.get(tenant);
		if (
			newer &&
			newer !== previous &&
			newer.clientId === clientId &&
			newer.secret === secret
		) {
			return `${origin}\n${(await newer.pending).value}`;
		}
	}
	const entry = {
		clientId,
		secret,
		pending: exchange(origin, clientId, secret),
	};
	tokens.delete(tenant);
	const oldest = tokens.keys().next().value;
	if (tokens.size >= 128 && oldest !== undefined) tokens.delete(oldest);
	tokens.set(tenant, entry);
	try {
		return `${origin}\n${(await entry.pending).value}`;
	} catch (error) {
		if (tokens.get(tenant) === entry) tokens.delete(tenant);
		throw error;
	}
}

export async function invalidateConductoroneToken(
	tenant: string,
	token: string,
) {
	const entry = tokens.get(tenant);
	if (!entry) return;
	const cached = await entry.pending.catch(() => undefined);
	if (cached?.value === token && tokens.get(tenant) === entry)
		tokens.delete(tenant);
}
