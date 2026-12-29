import type { KeyObject } from 'node:crypto';
import { createSecretKey } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { z } from 'zod';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
// Corsair persists operation arguments for approval and resolves credentials again on replay.
export const writeTarget = z.strictObject({
	accountId: z.string().trim().min(1),
	tenantId: z.string().regex(/^\d+$/),
	environment: z.enum(['production', 'integration']),
});

// Each endpoint validates its own payload. The shared transport only serializes those different shapes.
export type Options = {
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	query?: Record<string, unknown>;
	body?: unknown;
	emptyStatus?: number;
} & (
	| { method?: 'GET'; target?: never }
	| { method: Exclude<Method, 'GET'>; target: z.output<typeof writeTarget> }
);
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
	// Index only by the non-secret account identity. Native key objects let us
	// detect rotation without embedding a credential or its digest in a Map key.
	type Entry = {
		secret: KeyObject;
		app: KeyObject;
		task: Promise<z.infer<typeof grant>>;
		expiresAt: number;
	};
	const pending = new Map<string, Entry>();
	return async (
		credentials: Credentials,
		tenantId: string,
		refused?: string,
	) => {
		const id = JSON.stringify([
			tenantId,
			credentials.tenant,
			credentials.integration,
			credentials.clientId,
		]);
		const secret = createSecretKey(Buffer.from(credentials.secret));
		const app = createSecretKey(Buffer.from(credentials.appKey));
		const matches = (entry: Entry) =>
			entry.secret.equals(secret) && entry.app.equals(app);
		const existing = pending.get(id);
		if (existing && matches(existing) && existing.expiresAt > Date.now()) {
			const value = (await existing.task).access_token;
			if (value !== refused) return value;
			const renewed = pending.get(id);
			if (
				renewed &&
				renewed !== existing &&
				matches(renewed) &&
				renewed.expiresAt > Date.now()
			)
				return (await renewed.task).access_token;
		}
		const start = Date.now();
		const task = exchange(credentials);
		const entry: Entry = { secret, app, task, expiresAt: Infinity };
		pending.set(id, entry);
		const discard = () => {
			if (pending.get(id)?.task === task) pending.delete(id);
		};
		try {
			const data = await task;
			// Timers can be delayed by idle runtimes. Check this deadline on every cache hit.
			entry.expiresAt =
				start + Math.min(data.expires_in * 1000, 900000) - 30000;
			const ms = entry.expiresAt - Date.now();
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
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function call(
	key: string,
	path: string,
	options: Options = {},
): Promise<unknown> {
	const { method = 'GET', query, body, emptyStatus, target } = options;

	const { token, tenant, appKey, integration } = parseKey(key);
	if (
		method !== 'GET' &&
		(target?.tenantId !== tenant ||
			target.environment !== (integration ? 'integration' : 'production'))
	) {
		throw new Error(
			'ServiceTitan write target does not match the active connection. Check the tenant and environment before requesting approval again.',
		);
	}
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
