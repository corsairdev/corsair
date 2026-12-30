import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { objectOf, vendorError } from './privacy';

export const LEAPSOME_API_BASE = 'https://api.leapsome.com';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function pathSegment(value: string): string {
	if (!value || value === '.' || value === '..') {
		throw new Error('Invalid Leapsome path segment.');
	}
	return encodeURIComponent(value);
}

export type LeapsomeRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	body?: unknown;
	headers?: Record<string, string>;
	timeoutMs?: number;
};

const MAX_RATE_LIMIT_WAIT_MS = 60_000;

function retryDelay(value: string | null) {
	if (!value) return undefined;
	return /^\d+$/.test(value)
		? Number(value) * 1000
		: Math.max(0, Date.parse(value) - Date.now());
}

function numericHeader(response: Response, field: string) {
	const value = response.headers.get(field);
	return value && /^\d+$/.test(value) ? Number(value) : undefined;
}

function decode(body: string) {
	if (!body.trim()) return undefined;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return body;
	}
}

const MAX_REQUESTS = 20;
const RATE_WINDOW_MS = 1000;
type RequestBudget = {
	starts: number[];
	pending: Array<() => void>;
	active: number;
	timer?: ReturnType<typeof setTimeout>;
};
const requestBudgets = new Map<string, RequestBudget>();

function admitRequests(key: string, budget: RequestBudget) {
	clearTimeout(budget.timer);
	const now = performance.now();
	while (
		budget.starts[0] !== undefined &&
		now - budget.starts[0] >= RATE_WINDOW_MS
	)
		budget.starts.shift();

	while (budget.active < MAX_REQUESTS && budget.starts.length < MAX_REQUESTS) {
		const next = budget.pending.shift();
		if (!next) break;
		budget.active++;
		budget.starts.push(now);
		next();
	}

	if (
		budget.active === 0 &&
		budget.pending.length === 0 &&
		budget.starts.length === 0
	) {
		requestBudgets.delete(key);
		return;
	}
	const oldest = budget.starts[0];
	if (oldest !== undefined && budget.active < MAX_REQUESTS) {
		budget.timer = setTimeout(
			() => admitRequests(key, budget),
			Math.ceil(RATE_WINDOW_MS - (now - oldest)),
		);
		if (budget.pending.length === 0) budget.timer.unref();
	}
}

async function fetchWithinBudget(
	key: string,
	url: string | URL,
	init: RequestInit,
	timeoutMs: number,
) {
	let budget = requestBudgets.get(key);
	if (!budget) {
		budget = { starts: [], pending: [], active: 0 };
		requestBudgets.set(key, budget);
	}
	const current = budget;
	await new Promise<void>((resolve) => {
		current.pending.push(resolve);
		admitRequests(key, current);
	});
	try {
		const response = await fetch(url, {
			...init,
			signal: AbortSignal.timeout(timeoutMs),
		});
		const text = await response.text().catch(() => '');
		return { response, body: decode(text) };
	} finally {
		current.active--;
		admitRequests(key, current);
	}
}

type Token = { value: string; expiresAt: number };
type CachedToken = { key: string; token?: Token; pending?: Promise<Token> };
const tokens = new Map<string, CachedToken>();
const TOKEN_CACHE_LIMIT = 128;

async function fetchToken(key: string): Promise<Token> {
	let response: Response;
	// The provider's untrusted JSON may also be an error document.
	let data: unknown;
	for (let attempt = 0; ; attempt++) {
		try {
			({ response, body: data } = await fetchWithinBudget(
				key,
				LEAPSOME_API_BASE + '/v1/token',
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Accept: 'application/json',
					},
					body: JSON.stringify({ secret: key }),
					redirect: 'error',
				},
				20_000,
			));
		} catch {
			throw new Error('Could not reach Leapsome token endpoint.');
		}
		const delay = retryDelay(response.headers.get('Retry-After'));
		if (
			response.status !== 429 ||
			attempt > 0 ||
			delay === undefined ||
			!Number.isFinite(delay) ||
			delay > MAX_RATE_LIMIT_WAIT_MS
		)
			break;
		await new Promise((resolve) => setTimeout(resolve, delay));
	}
	if (!response.ok) {
		const { message, fields } = vendorError(
			data,
			key,
			'',
			{ method: 'POST', path: '/v1/token', pathParameters: {}, query: {} },
			response.status,
		);
		throw new ApiError(
			{ method: 'POST', url: '/v1/token' },
			{
				url: LEAPSOME_API_BASE + '/v1/token',
				status: response.status,
				ok: false,
				statusText: '',
				body: fields,
			},
			`Leapsome token exchange ${response.status}: ${message}`,
		);
	}
	const credentials = objectOf(data);
	const token = credentials?.token;
	const expiresIn = credentials?.expiresIn;
	if (
		typeof token !== 'string' ||
		!token ||
		typeof expiresIn !== 'number' ||
		!Number.isFinite(expiresIn) ||
		expiresIn <= 0
	) {
		throw new Error(
			'Leapsome token exchange returned no usable token or expiry.',
		);
	}
	return { value: token, expiresAt: Date.now() + expiresIn * 1000 };
}

async function getToken(tenant: string, key: string): Promise<Token> {
	let cached = tokens.get(tenant);
	if (!cached || cached.key !== key) {
		cached = { key };
		tokens.delete(tenant);
		tokens.set(tenant, cached);
		if (tokens.size > TOKEN_CACHE_LIMIT) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
	}
	if (cached.token && cached.token.expiresAt - Date.now() > 30_000)
		return cached.token;
	if (cached.pending) return cached.pending;
	const entry = cached;
	const pending = fetchToken(key)
		.then((token) => {
			entry.token = token;
			return token;
		})
		.finally(() => {
			entry.pending = undefined;
		});
	entry.pending = pending;
	return pending;
}

function invalidateToken(tenant: string, token: Token) {
	if (tokens.get(tenant)?.token === token) tokens.delete(tenant);
}

export async function makeLeapsomeRequest(
	key: string,
	id: string,
	request: LeapsomeRequest,
	tenant = 'default',
) {
	if (!key) throw new AuthMissingError('leapsome', 'api_key');
	const base = request.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		pathSegment(request.pathParameters[field] ?? ''),
	);
	const url = new URL(base, LEAPSOME_API_BASE);
	const append = (field: string, value: unknown) => {
		if (Array.isArray(value)) {
			value.forEach((item, index) =>
				append(
					item !== null && typeof item === 'object'
						? `${field}[${index}]`
						: field,
					item,
				),
			);
		} else if (value !== null && typeof value === 'object') {
			for (const [child, item] of Object.entries(value))
				append(`${field}[${child}]`, item);
		} else if (value !== undefined) {
			url.searchParams.append(field, String(value));
		}
	};
	for (const [field, value] of Object.entries(request.query))
		append(field, value);
	const authenticate = id !== 'api.getInfo';
	let token = authenticate ? await getToken(tenant, key) : undefined;
	const multipart = request.body instanceof FormData;
	let refreshed = false;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		// Successful and failed response bodies have different provider shapes.
		let body: unknown;
		try {
			({ response, body } = await fetchWithinBudget(
				key,
				url,
				{
					method: request.method,
					headers: {
						Accept: 'application/json',
						...(token ? { Authorization: `Bearer ${token.value}` } : {}),
						...request.headers,
						...(request.body === undefined || multipart
							? {}
							: { 'Content-Type': 'application/json' }),
					},
					body: multipart
						? (request.body as FormData)
						: request.body === undefined
							? undefined
							: JSON.stringify(request.body),
					redirect: 'error',
				},
				request.timeoutMs ?? (multipart ? 120_000 : 30_000),
			));
		} catch {
			throw new Error('Could not reach Leapsome.');
		}
		if (response.ok) return { status: response.status, body };
		if (response.status === 401 && token) {
			invalidateToken(tenant, token);
			if (!refreshed && request.method === 'GET') {
				refreshed = true;
				token = await getToken(tenant, key);
				continue;
			}
		}
		const headerDelay = retryDelay(response.headers.get('Retry-After'));
		const retryAfter = Number.isNaN(headerDelay) ? undefined : headerDelay;
		const delay = retryAfter ?? 150 * 2 ** attempt;
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + delay <= MAX_RATE_LIMIT_WAIT_MS
		) {
			waited += delay;
			await new Promise((resolve) => setTimeout(resolve, delay));
			continue;
		}
		const { message, fields } = vendorError(
			body,
			key,
			id,
			request,
			response.status,
			token?.value,
		);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: LEAPSOME_API_BASE + request.path,
				ok: false,
				status: response.status,
				statusText: '',
				body: fields,
			},
			`Leapsome ${response.status}: ${message}`,
			{
				retryAfter,
				rateLimitLimit: numericHeader(response, 'X-RateLimit-Limit'),
				rateLimitRemaining: numericHeader(response, 'X-RateLimit-Remaining'),
			},
		);
	}
}
