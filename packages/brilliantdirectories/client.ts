import { isIP } from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { Agent } from 'undici';
import { objectOf, safeOutput, vendorError } from './privacy';
import { lookupPublicAddresses } from './public-address';

const RETRY_BUDGET_MS = 60_000;
const agent = new Agent({ connect: { lookup: lookupPublicAddresses } });
// Node's fetch accepts this Agent's dispatch protocol. Its bundled declaration
// uses a newer Undici version with an incompatible compose overload.
const dispatcher = agent as unknown as NonNullable<RequestInit['dispatcher']>;

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
): Promise<string | undefined> {
	try {
		return (await getter()) || undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

type JsonObject = Record<string, unknown>;

export type BrilliantdirectoriesRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	pathParameters: Record<string, string>;
	query: JsonObject;
	headers: Record<string, string>;
	body?: JsonObject;
};

function queryField(
	params: URLSearchParams,
	name: string,
	value: unknown,
): void {
	if (value === null || value === undefined) return;
	if (Array.isArray(value)) {
		value.forEach((entry, index) => {
			queryField(params, `${name}[${objectOf(entry) ? index : ''}]`, entry);
		});
		return;
	}
	const record = objectOf(value);
	if (record) {
		for (const [field, child] of Object.entries(record))
			queryField(params, `${name}[${field}]`, child);
		return;
	}
	params.append(
		name,
		typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
	);
}

/** Validate the administrator-selected site origin before attaching a key. */
export function siteOrigin(value: string): string {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error(
			'Set the Brilliant Directories site URL to an HTTPS origin',
		);
	}
	const hostname = url.hostname.replace(/\.$/, '');
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		url.pathname !== '/' ||
		url.search ||
		url.hash ||
		isIP(hostname) ||
		!hostname.includes('.') ||
		/[\[\]]|(?:\.local|\.localhost|\.internal|\.test)$/i.test(hostname)
	) {
		throw new Error(
			'Set the Brilliant Directories site URL to a public HTTPS origin without credentials or a path',
		);
	}
	return url.origin;
}

function requestUrl(origin: string, request: BrilliantdirectoriesRequest): URL {
	const path = request.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = request.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Brilliantdirectories path value');
		return encodeURIComponent(value);
	});
	const url = new URL(path, origin);
	for (const [field, value] of Object.entries(request.query))
		queryField(url.searchParams, field, value);
	return url;
}

function retryDelay(response: Response, attempt: number): number {
	const header = response.headers.get('retry-after');
	if (!header) return 1000 * 2 ** attempt;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const date = Date.parse(header);
	return Number.isFinite(date)
		? Math.max(0, date - Date.now())
		: 1000 * 2 ** attempt;
}

async function send(
	key: string,
	origin: string,
	id: string,
	request: BrilliantdirectoriesRequest,
): Promise<{ status: number; body: unknown }> {
	if (!key) throw new AuthMissingError('brilliantdirectories', 'api_key');
	const url = requestUrl(origin, request);
	const headers = new Headers(request.headers);
	headers.set('accept', 'application/json');
	headers.set('x-api-key', key);
	let body: URLSearchParams | undefined;
	if (request.body !== undefined) {
		body = new URLSearchParams();
		for (const [field, value] of Object.entries(request.body))
			queryField(body, field, value);
		if (id === 'memberships.update' && request.body.lead_price === null) {
			const existing = body.get('__clear_fields');
			body.set(
				'__clear_fields',
				existing ? `${existing},lead_price` : 'lead_price',
			);
			body.set('lead_price', '');
		}
		headers.set('content-type', 'application/x-www-form-urlencoded');
	}
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const fetchOptions = {
			method: request.method,
			headers,
			body,
			redirect: 'manual' as const,
			signal: AbortSignal.timeout(60_000),
			dispatcher,
		};
		const response = await fetch(url, fetchOptions).catch(() => {
			throw new Error('Brilliant Directories could not be reached');
		});
		const text = await response.text().catch(() => {
			throw new Error('Brilliant Directories response body could not be read');
		});
		let result: unknown;
		if (text?.trim()) {
			try {
				result = JSON.parse(text);
			} catch {
				result = text;
			}
		}
		if (response.ok && objectOf(result)?.status !== 'error')
			return { body: result, status: response.status };
		const delay = retryDelay(response, attempt);
		if (
			response.status === 429 &&
			attempt < 3 &&
			waited + delay <= RETRY_BUDGET_MS
		) {
			waited += delay;
			await sleep(delay);
			continue;
		}
		const status = response.ok ? 400 : response.status;
		const diagnostic = vendorError(result, key, id, request, status);
		throw new ApiError(
			{ method: request.method, url: request.path },
			{
				url: `${origin}${request.path}`,
				ok: false,
				status,
				statusText: '',
				body: diagnostic.fields,
			},
			`Brilliant Directories HTTP ${status}: ${diagnostic.message}`,
			response.status === 429 ? { retryAfter: delay } : undefined,
		);
	}
}

export async function makeBrilliantdirectoriesRequest(
	connection: string,
	id: string,
	request: BrilliantdirectoriesRequest,
) {
	if (!connection)
		throw new AuthMissingError('brilliantdirectories', 'api_key');
	const { key, origin } = JSON.parse(connection) as {
		key: string;
		origin: string;
	};
	const reply = await send(key, origin, id, request);
	return { output: safeOutput(reply.body, key), status: reply.status };
}
