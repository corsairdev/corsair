import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';
import type { DayforceContext } from './index';

export const DAYFORCE_API_BASE = 'https://www.dayforcehcm.com';
const TEST_API_BASE = 'https://test.dayforcehcm.com';
const IDENTITY = {
	production: 'https://dfid.dayforcehcm.com/connect/token',
	test: 'https://dfidtst.np.dayforcehcm.com/connect/token',
} as const;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

type Connection = {
	companyId: string;
	username: string;
	environment: keyof typeof IDENTITY;
};

async function connectionOf(ctx: DayforceContext): Promise<Connection> {
	const [storedCompany, storedUsername, storedEnvironment] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_company_id?.()),
		tryGetStoredKey(() => ctx.keys?.get_username?.()),
		tryGetStoredKey(() => ctx.keys?.get_environment?.()),
	]);
	const defaults = ctx.tenantId === 'default' ? ctx.options : undefined;
	const companyId = storedCompany ?? defaults?.companyId;
	const username = storedUsername ?? defaults?.username;
	const environment =
		storedEnvironment ?? defaults?.environment ?? 'production';
	if (
		!companyId ||
		!/^[a-z\d_][a-z\d_.-]{0,127}$/i.test(companyId) ||
		!username?.trim()
	) {
		throw new Error(
			'Configure a valid Dayforce company ID and Web Services username for this account.',
		);
	}
	if (environment !== 'production' && environment !== 'test') {
		throw new Error('The Dayforce environment must be production or test.');
	}
	return { companyId, username, environment };
}

export type DayforceRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: Record<string, unknown>;
	nextPage?: string;
	body?: unknown;
	headers?: Record<string, string>;
	timeoutMs?: number;
};

type Token = { value: string; expiresAt: number };
type TokenEntry = { token?: Token; pending?: Promise<Token> };
const tokens = new Map<string, TokenEntry>();
// A process-local lookup key invalidates cached sessions when credentials change.
const sessionCacheKey = randomBytes(32);
const TOKEN_CACHE_LIMIT = 128;
const MAX_REDIRECTS = 3;

export function objectOf(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

async function authenticatedToken(
	connection: Connection,
	password: string,
): Promise<Token> {
	let response: Response;
	try {
		response = await fetch(IDENTITY[connection.environment], {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/x-www-form-urlencoded',
			},
			body: new URLSearchParams({
				grant_type: 'password',
				companyId: connection.companyId,
				username: connection.username,
				password,
				client_id: 'Dayforce.HCMAnywhere.Client',
			}),
			redirect: 'error',
			signal: AbortSignal.timeout(20_000),
		});
	} catch {
		throw new Error('Could not reach Dayforce Identity.');
	}
	if (!response.ok) {
		throw new ApiError(
			{ method: 'POST', url: '/connect/token' },
			{
				url: IDENTITY[connection.environment],
				status: response.status,
				ok: false,
				statusText: '',
				body: undefined,
			},
			`Dayforce Identity authentication failed (HTTP ${response.status}).`,
		);
	}
	const body = objectOf(await response.json().catch(() => undefined));
	const value = body?.access_token;
	const duration = body?.expires_in;
	if (
		typeof value !== 'string' ||
		!value ||
		typeof duration !== 'number' ||
		!Number.isFinite(duration) ||
		duration <= 0
	) {
		throw new Error(
			'Dayforce Identity returned no usable access token or expiry.',
		);
	}
	return { value, expiresAt: Date.now() + duration * 1000 };
}

async function getToken(key: string, connection: Connection, password: string) {
	let entry = tokens.get(key);
	if (!entry) {
		entry = {};
		tokens.set(key, entry);
		if (tokens.size > TOKEN_CACHE_LIMIT) {
			const oldest = tokens.keys().next().value;
			if (oldest !== undefined) tokens.delete(oldest);
		}
	}
	if (entry.token && entry.token.expiresAt - Date.now() > 30_000)
		return entry.token;
	if (entry.pending) return entry.pending;
	const pending = authenticatedToken(connection, password);
	entry.pending = pending;
	try {
		const token = await pending;
		entry.token = token;
		return token;
	} finally {
		entry.pending = undefined;
	}
}

function readPath(value: string) {
	if (!value || value === '.' || value === '..' || /[\/\\]/.test(value)) {
		throw new Error('Invalid Dayforce reference code.');
	}
	return encodeURIComponent(value);
}

function isTrustedApiRoute(candidate: URL, original: URL) {
	// Dayforce can add a regional version prefix. Keep the original API route and tenant.
	return (
		candidate.protocol === 'https:' &&
		/\.(?:dayforcehcm\.com|dayforce\.com)$/i.test(candidate.hostname) &&
		!candidate.username &&
		!candidate.password &&
		!candidate.port &&
		!candidate.hash &&
		candidate.pathname.toLowerCase().endsWith(original.pathname.toLowerCase())
	);
}

function regionalUrl(location: string, previous: URL, original: URL) {
	let next: URL;
	try {
		next = new URL(location, previous);
	} catch {
		throw new Error('Dayforce returned an invalid redirect.');
	}
	if (!isTrustedApiRoute(next, original) || next.search !== original.search)
		throw new Error('Dayforce returned an untrusted regional redirect.');
	return next;
}

function continuationSearch(value: string, original: URL) {
	let next: URL;
	try {
		next = new URL(value);
	} catch {
		throw new Error('Supply the complete Dayforce Paging.Next URL.');
	}
	const cursors = next.searchParams.getAll('cursor');
	if (!isTrustedApiRoute(next, original) || cursors.length !== 1 || !cursors[0])
		throw new Error(
			'Dayforce continuation must match this tenant and operation and include a cursor.',
		);
	// Preserve the server's encoding and use the configured environment. Regional redirects remain checked.
	return next.search;
}

async function fetchApi(
	original: URL,
	request: DayforceRequest,
	token: string,
) {
	const signal = AbortSignal.timeout(request.timeoutMs ?? 30_000);
	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	let url = original;
	for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method: request.method,
				headers: {
					Accept: 'application/json',
					...request.headers,
					Authorization: `Bearer ${token}`,
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body,
				redirect: 'manual',
				signal,
			});
		} catch {
			throw new Error('Could not reach Dayforce.');
		}
		if (![301, 302, 307, 308].includes(response.status)) return response;
		const location = response.headers.get('Location');
		await response.body?.cancel().catch(() => undefined);
		if (!location)
			throw new Error('Dayforce returned a redirect without a location.');
		url = regionalUrl(location, url, original);
	}
	throw new Error('Dayforce exceeded the regional redirect limit.');
}

const PRIVATE_FIELD =
	/^(?:password|(?:access|refresh)?[_-]?token|authorization|secret|(?:social[_-]?security|passport|national[_-]?(?:identifier|id)|tax[_-]?id|account|routing|bank[_-]?account)[_-]?(?:number|code)?|ssn|sin|iban|swift|bic|context|message|requestId)$/i;

function safeOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(safeOutput);
	const record = objectOf(value);
	if (!record) return value;
	return Object.fromEntries(
		Object.entries(record)
			.filter(([field]) => !PRIVATE_FIELD.test(field))
			.map(([field, child]) => [field, safeOutput(child)]),
	);
}

function safeRetryAfter(value: string | null) {
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1_000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(delay, 0) : undefined;
}

export async function makeDayforceRequest(
	ctx: DayforceContext,
	request: DayforceRequest,
) {
	const connection = await connectionOf(ctx);
	const path = request.path.replace(/\{(\w+)\}/g, (_, field: string) =>
		readPath(request.pathParameters[field] ?? ''),
	);
	const url = new URL(
		`/api/${connection.companyId}/V1${path}`,
		connection.environment === 'test' ? TEST_API_BASE : DAYFORCE_API_BASE,
	);
	if (request.nextPage !== undefined) {
		if (Object.keys(request.query).length > 0)
			throw new Error(
				'Supply nextPage without additional Dayforce list filters.',
			);
		url.search = continuationSearch(request.nextPage, url);
	} else {
		for (const [key, value] of Object.entries(request.query)) {
			if (value !== undefined) url.searchParams.set(key, String(value));
		}
	}
	const key = createHmac('sha256', sessionCacheKey)
		.update(JSON.stringify([ctx.tenantId, connection, ctx.key]))
		.digest('hex');
	let token = await getToken(key, connection, ctx.key);
	let refreshed = false;
	let rateRetry = false;
	for (;;) {
		const response = await fetchApi(url, request, token.value);
		if (response.status === 401) {
			if (tokens.get(key)?.token === token) tokens.delete(key);
			if (request.method === 'GET' && !refreshed) {
				await response.body?.cancel().catch(() => undefined);
				refreshed = true;
				token = await getToken(key, connection, ctx.key);
				continue;
			}
		}
		const retryAfter = safeRetryAfter(response.headers.get('Retry-After'));
		if (
			response.status === 429 &&
			request.method === 'GET' &&
			!rateRetry &&
			retryAfter !== undefined &&
			retryAfter <= 60_000
		) {
			await response.body?.cancel().catch(() => undefined);
			rateRetry = true;
			await new Promise((resolve) => setTimeout(resolve, retryAfter));
			continue;
		}
		const text = await response.text().catch(() => undefined);
		if (response.ok && text === undefined) {
			const consequence =
				request.method === 'GET' ? '' : ' The write may already have applied.';
			throw new Error(
				`Could not read the Dayforce response (HTTP ${response.status}).${consequence}`,
			);
		}
		let data: unknown;
		if (text?.trim()) {
			try {
				data = JSON.parse(text);
			} catch {
				// Errors only reveal the status. Successful malformed JSON is rejected by the caller.
			}
		}
		const result = objectOf(data);
		const messages = result?.ProcessResults ?? result?.processResults;
		const failed =
			Array.isArray(messages) &&
			messages.some((message: unknown) => {
				const record = objectOf(message);
				return String(record?.Level ?? record?.level).toLowerCase() === 'error';
			});
		if (!response.ok || failed) {
			const status = response.ok ? 422 : response.status;
			throw new ApiError(
				{ method: request.method, url: request.path },
				{
					url: url.origin + request.path,
					status,
					ok: false,
					statusText: '',
					body: undefined,
				},
				failed
					? 'Dayforce rejected the request during validation.'
					: `Dayforce request failed (HTTP ${status}).`,
				{ retryAfter },
			);
		}
		if (
			text !== undefined &&
			!text.trim() &&
			request.method !== 'GET' &&
			(response.status === 200 || response.status === 204)
		)
			return {};
		return safeOutput(data);
	}
}
