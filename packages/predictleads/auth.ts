import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

const tokenUrl = 'https://oauth.predictleads.com/token';
const tokenSchema = z.object({
	access_token: z.string().min(1),
	expires_in: z.number().positive(),
});

export function requireCredentials(key?: string, token?: string) {
	if (!key?.trim() || !token?.trim()) {
		throw new AuthMissingError('predictleads', 'api_key');
	}
	return { key, token };
}

async function fetchToken(key: string, token: string) {
	const encodeBasic = (value: string) =>
		new URLSearchParams({ value }).toString().slice('value='.length);
	let response: Response;
	try {
		response = await fetch(tokenUrl, {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(20_000),
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
				Authorization:
					'Basic ' +
					Buffer.from(encodeBasic(key) + ':' + encodeBasic(token)).toString(
						'base64',
					),
			},
			body: new URLSearchParams({ grant_type: 'client_credentials' }),
		});
	} catch {
		throw new Error('PredictLeads OAuth token request failed');
	}
	const retryValue = response.headers.get('retry-after')?.trim();
	const retryAfter =
		retryValue && /^\d+$/.test(retryValue)
			? Number(retryValue) * 1000
			: retryValue
				? Math.max(0, Date.parse(retryValue) - Date.now())
				: Number.NaN;
	const error = (status: number) =>
		new ApiError(
			{ method: 'POST', url: '/token' },
			{ url: tokenUrl, ok: false, status, statusText: '', body: undefined },
			'PredictLeads OAuth token request failed',
			Number.isFinite(retryAfter) ? { retryAfter } : undefined,
		);
	if (!response.ok) throw error(response.status);
	const result = tokenSchema.safeParse(
		await response.json().catch(() => undefined),
	);
	if (!result.success) throw error(502);
	return {
		value: result.data.access_token,
		expiresAt: Date.now() + result.data.expires_in * 1000,
	};
}

export function createHeaderBuilder() {
	type Token = Awaited<ReturnType<typeof fetchToken>>;
	type Credentials = { key: string; token: string };
	const tokens = new Map<string, Credentials & Token>();
	const pending = new Map<string, Credentials & { exchange: Promise<Token> }>();
	return async (
		tenantId: string,
		key: string,
		token: string,
		oauth: boolean,
	): Promise<string> => {
		if (!oauth) {
			return JSON.stringify({ 'X-Api-Key': key, 'X-Api-Token': token });
		}
		const cached = tokens.get(tenantId);
		if (
			cached?.key === key &&
			cached.token === token &&
			cached.expiresAt > Date.now() + 5000
		) {
			return JSON.stringify({ Authorization: 'Bearer ' + cached.value });
		}
		tokens.delete(tenantId);
		let active = pending.get(tenantId);
		if (active?.key !== key || active.token !== token) {
			const entry = { key, token, exchange: fetchToken(key, token) };
			pending.set(tenantId, entry);
			active = entry;
			try {
				const result = await entry.exchange;
				// A credential rotation can start another exchange before this one finishes.
				if (pending.get(tenantId) === entry) {
					if (tokens.size >= 256) {
						const oldest = tokens.keys().next().value;
						if (oldest !== undefined) tokens.delete(oldest);
					}
					tokens.set(tenantId, { key, token, ...result });
				}
			} finally {
				if (pending.get(tenantId) === entry) pending.delete(tenantId);
			}
		}
		const result = await active.exchange;
		return JSON.stringify({ Authorization: 'Bearer ' + result.value });
	};
}
