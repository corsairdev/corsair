import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
// Each endpoint validates its own payload. The shared transport only serializes those different shapes.
export type Options = {
	method?: Method;
	query?: Record<string, unknown>;
	body?: unknown;
	emptyStatus?: number;
};
function retryDelay(response: Response) {
	const after = response.headers.get('retry-after')?.trim();
	if (!after) return;
	const wait = Number.isFinite(Number(after))
		? Number(after) * 1000
		: Date.parse(after) - Date.now();
	if (Number.isFinite(wait)) return Math.max(0, wait);
}
// The transport cannot know the provider response shape until the grant or endpoint schema parses it.
async function json(response: Response, limit: number): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing ServiceTitan response');
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new Error('ServiceTitan response too large');
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// The transport cannot know the provider response shape until the grant or endpoint schema parses it.
async function send(
	url: URL,
	method: Method,
	headers: Record<string, string>,
	body?: string,
	emptyStatus?: number,
): Promise<unknown> {
	try {
		const response = await fetch(url.toString(), {
			method,
			headers: { Accept: 'application/json', ...headers },
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body,
		});
		if (!response.ok) {
			const wait = retryDelay(response);
			if (!response.bodyUsed) await response.body?.cancel().catch(() => {});
			// Avoid carrying query strings, echoed request bodies and status text into logs.
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: response.status,
					statusText: 'Request failed',
					ok: false,
					body: undefined,
				},
				'ServiceTitan request failed (' + response.status + ').',
				{ retryAfter: wait },
			);
		}

		if (emptyStatus !== undefined && response.status === emptyStatus) {
			await response.body?.cancel().catch(() => {});
			return { status: response.status };
		}
		return await json(response, 32 * 1024 * 1024);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'ServiceTitan did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}

const resolved = z.object({
	token: z.string().regex(/^[!-~]+$/),
	appKey: z.string().regex(/^[!-~]+$/),
	tenant: z.string().regex(/^\d+$/),
	integration: z.boolean(),
});
function parseKey(key: string) {
	try {
		return resolved.parse(JSON.parse(key));
	} catch {
		throw new Error('Invalid ServiceTitan credentials');
	}
}
const grant = z.object({
	access_token: z.string().regex(/^[!-~]+$/),
	expires_in: z.coerce.number().positive(),
});
type Credentials = {
	clientId: string;
	secret: string;
	appKey: string;
	tenant: string;
	integration: boolean;
};
async function exchange({ clientId, secret, integration }: Credentials) {
	const url = new URL(
		integration
			? 'https://auth-integration.servicetitan.io/connect/token'
			: 'https://auth.servicetitan.io/connect/token',
	);
	const form = new URLSearchParams({
		client_id: clientId,
		client_secret: secret,
		grant_type: 'client_credentials',
	});
	const data = grant.safeParse(
		await send(
			url,
			'POST',
			{ 'Content-Type': 'application/x-www-form-urlencoded' },
			form.toString(),
		),
	);
	if (!data.success)
		throw new Error('Invalid ServiceTitan authentication response');
	return data.data;
}
// ServiceTitan issues short-lived client credentials grants without refresh tokens.
export function tokenCache() {
	// Use a per-instance key so a cache entry cannot be correlated across clients.
	const cacheKey = randomBytes(32);
	const pending = new Map<string, Promise<z.infer<typeof grant>>>();
	return async (
		credentials: Credentials,
		tenantId: string,
		refused?: string,
	) => {
		const id = createHmac('sha256', cacheKey)
			.update(JSON.stringify([tenantId, credentials]))
			.digest('hex');
		const existing = pending.get(id);
		if (existing) {
			const value = (await existing).access_token;
			if (value !== refused) return value;
			const renewed = pending.get(id);
			if (renewed && renewed !== existing) return (await renewed).access_token;
		}
		const start = Date.now();
		const task = exchange(credentials);
		pending.set(id, task);
		const discard = () => {
			if (pending.get(id) === task) pending.delete(id);
		};
		try {
			const data = await task;
			const ms =
				Math.min(data.expires_in * 1000, 900000) - 30000 - (Date.now() - start);
			if (ms > 0) setTimeout(discard, ms).unref();
			else discard();
			return data.access_token;
		} catch (error) {
			discard();
			throw error;
		}
	};
}

// The transport cannot know the provider response shape until the grant or endpoint schema parses it.
export async function call(
	key: string,
	path: string,
	options: Options = {},
): Promise<unknown> {
	const { method = 'GET', query, body, emptyStatus } = options;

	const { token, tenant, appKey, integration } = parseKey(key);
	const url = new URL(
		(integration
			? 'https://api-integration.servicetitan.io/'
			: 'https://api.servicetitan.io/') + path.replace('{tenant}', tenant),
	);
	const authorization = 'Bearer ' + token;

	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined) continue;
		if (Array.isArray(value)) {
			for (const entry of value) url.searchParams.append(name, String(entry));
		} else url.searchParams.set(name, String(value));
	}
	return send(
		url,
		method,
		{
			Authorization: authorization,
			...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
			'ST-App-Key': appKey,
		},
		body === undefined ? undefined : JSON.stringify(body),
		emptyStatus,
	);
}
