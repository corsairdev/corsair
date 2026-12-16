import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { ThreecxContext } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const authSchema = z.object({
	key: z.string(),
	clientId: z.string(),
	origin: z.url(),
});
type Auth = z.infer<typeof authSchema>;
const tokenSchema = z.object({
	access_token: z.string().regex(/^[\x21-\x7e]+$/),
	expires_in: z.number().positive(),
});
type Token = { bearer: string; expiresAt: number };
type Slot = { configuration: string; token: Promise<Token> };
const caches = new WeakMap<object, Map<string, Slot>>();

function readObject(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

async function parse(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function reasonError(
	response: Response,
	data: unknown,
	method: Request['method'],
	credentials: readonly string[],
	values: Record<string, unknown>,
) {
	const scrub = errorRedactor(credentials, values);
	const text = (value: unknown) =>
		typeof value === 'string' ? scrub(value).slice(0, 2_048) : undefined;
	const body = readObject(data);
	const error = readObject(body.error);
	const code = text(error.code) || text(body.code) || text(body.error);
	const message =
		text(error.message) ||
		text(body.error_description) ||
		text(body.message) ||
		text(data);
	const details = Array.isArray(error.details)
		? error.details.slice(0, 15).map((detail: unknown) => {
				const row = readObject(detail);
				return [text(row.code), text(row.target), text(row.message)]
					.filter(Boolean)
					.join(' ');
			})
		: [];
	const reason = [code, message, ...details].filter(Boolean).join('. ');
	const retryAfter = response.headers.has('Retry-After')
		? retryDelay(response, 0) / 1_000
		: undefined;
	return new ApiError(
		{ method, url: '3CX PBX' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: '3CX PBX',
			body: { code, message, details },
		},
		`3CX HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{ retryAfter },
	);
}

async function exchange(auth: Auth) {
	// The official 3CX client uses form data at /connect/token with no Authorization header.
	const response = await fetch(new URL('/connect/token', auth.origin), {
		method: 'POST',
		redirect: 'manual',
		signal: AbortSignal.timeout(15_000),
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Accept: 'application/json',
		},
		body: new URLSearchParams({
			grant_type: 'client_credentials',
			client_id: auth.clientId,
			client_secret: auth.key,
		}),
	}).catch(() => {
		throw new Error('Could not reach the 3CX token endpoint.');
	});
	const data = await parse(response).catch(() => undefined);
	if (!response.ok)
		throw reasonError(response, data, 'POST', [auth.key, auth.clientId], {});
	const token = tokenSchema.safeParse(data);
	if (!token.success)
		throw new Error('3CX returned an invalid client credentials token.');
	return {
		bearer: token.data.access_token,
		expiresAt: Date.now() + token.data.expires_in * 1_000,
	};
}

async function getToken(
	cache: Map<string, Slot>,
	tenant: string,
	key: string,
	auth: Auth,
): Promise<Token> {
	const entry = cache.get(tenant);
	if (entry?.configuration === key) {
		const token = await entry.token;
		if (token.expiresAt - Date.now() > 10_000) return token;
	}
	const slot = { configuration: key, token: exchange(auth) };
	if (!cache.has(tenant) && cache.size >= 128) {
		const first = cache.keys().next().value;
		if (first !== undefined) cache.delete(first);
	}
	cache.set(tenant, slot);
	try {
		return await slot.token;
	} catch (error) {
		if (cache.get(tenant) === slot) cache.delete(tenant);
		throw error;
	}
}

function retryDelay(response: Response, attempt: number) {
	const header = response.headers.get('Retry-After');
	if (!header) return 1_000 * 2 ** attempt;
	const seconds = Number(header);
	const wait = Number.isFinite(seconds)
		? seconds * 1_000
		: Date.parse(header) - Date.now();
	return Number.isFinite(wait) ? Math.max(0, wait) : 1_000 * 2 ** attempt;
}

type Request = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
	path: string;
	query: URLSearchParams;
	body?: unknown;
	sent: Record<string, unknown>;
	timeout: number;
};

export async function requestThreecx(ctx: ThreecxContext, request: Request) {
	const auth = authSchema.parse(JSON.parse(ctx.key));
	const { method, path, query, body, sent, timeout } = request;
	const url = new URL(path, auth.origin);
	url.search = query.toString();
	const tenant = ctx.tenantId ?? 'default';
	// The options object identifies this plugin instance. Credentials come from ctx.key.
	const instance = ctx.options;
	let cache = caches.get(instance);
	if (!cache) {
		cache = new Map();
		caches.set(instance, cache);
	}
	let token = await getToken(cache, tenant, ctx.key, auth);
	let response: Response;
	let waited = 0;
	let reauthenticated = false;
	for (let attempt = 0; ; attempt++) {
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: `Bearer ${token.bearer}`,
		});
		if (body !== undefined) headers.set('Content-Type', 'application/json');
		response = await fetch(url, {
			method,
			headers,
			signal: AbortSignal.timeout(timeout),
			redirect: 'manual',
			body: body === undefined ? undefined : JSON.stringify(body),
		}).catch(() => {
			throw new Error(
				method === 'GET'
					? 'Could not reach the 3CX PBX API.'
					: '3CX did not return a response. The operation may have run. Check the PBX before retrying.',
			);
		});
		if (response.status === 401) {
			const cached = cache.get(tenant);
			if (
				cached?.configuration === ctx.key &&
				(await cached.token.catch(() => undefined)) === token &&
				cache.get(tenant) === cached
			)
				cache.delete(tenant);
			if (method === 'GET' && !reauthenticated) {
				await response.body?.cancel().catch(() => undefined);
				token = await getToken(cache, tenant, ctx.key, auth);
				reauthenticated = true;
				continue;
			}
		}
		if (
			attempt >= 3 ||
			(response.status !== 429 && !(method === 'GET' && response.status >= 500))
		)
			break;
		const wait = retryDelay(response, attempt);
		if (waited + wait > 20_000) break;
		await response.body?.cancel().catch(() => undefined);
		await delay(wait);
		waited += wait;
		token = await getToken(cache, tenant, ctx.key, auth);
	}
	let unreadable = false;
	const data = await parse(response).catch(() => {
		unreadable = true;
		return undefined;
	});
	const secrets = [auth.key, auth.clientId, token.bearer];
	if (!response.ok) throw reasonError(response, data, method, secrets, sent);
	const scrub = errorRedactor(secrets, sent);
	const value =
		typeof data === 'string' ? scrub(data) : cleanVendorOutput(data);
	const rawLocation = response.headers.get('Location');
	let location: string | undefined;
	if (rawLocation) {
		try {
			const candidate = new URL(rawLocation, auth.origin);
			if (
				candidate.origin === auth.origin &&
				!candidate.username &&
				!candidate.password &&
				!candidate.hash &&
				!candidate.search
			)
				location = candidate.href;
		} catch {
			/* A malformed Location cannot safely be followed. */
		}
	}
	return {
		value,
		status: response.status,
		location,
		version: response.headers.get('X-3CX-Version') ?? undefined,
		unreadable,
	};
}
