import { setTimeout as sleep } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { objectOf, safeOutput, vendorError } from './privacy';

export const BIDSKETCH_API_BASE = 'https://bidsketch.com';

const RETRY_BUDGET_MS = 60_000;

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

export type BidsketchRequest = {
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

function requestUrl(request: BidsketchRequest): URL {
	const path = request.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
		const value = request.pathParameters[field];
		if (!value || value === '.' || value === '..')
			throw new Error('Invalid Bidsketch path value');
		return encodeURIComponent(value);
	});
	const url = new URL(path, BIDSKETCH_API_BASE);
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
	id: string,
	request: BidsketchRequest,
): Promise<{ status: number; body: unknown }> {
	if (!key) throw new AuthMissingError('bidsketch', 'api_key');
	const url = requestUrl(request);
	const headers = new Headers(request.headers);
	headers.set('accept', 'application/json');
	headers.set('authorization', `Token token=${JSON.stringify(key)}`);
	if (request.body !== undefined)
		headers.set('content-type', 'application/json');
	const body =
		request.body === undefined ? undefined : JSON.stringify(request.body);
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, {
			method: request.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		}).catch(() => {
			throw new Error('Bidsketch could not be reached');
		});
		const text = await response.text().catch(() => {
			if (response.ok)
				throw new Error('Bidsketch returned an unreadable response');
			return undefined;
		});
		let result: unknown;
		if (text?.trim()) {
			try {
				result = JSON.parse(text);
			} catch {
				result = text;
			}
		}
		if (response.ok) return { body: result, status: response.status };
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
				url: `${BIDSKETCH_API_BASE}${request.path}`,
				ok: false,
				status,
				statusText: '',
				body: diagnostic.fields,
			},
			`Bidsketch HTTP ${status}: ${diagnostic.message}`,
			response.status === 429 ? { retryAfter: delay } : undefined,
		);
	}
}

export async function makeBidsketchRequest(
	key: string,
	id: string,
	request: BidsketchRequest,
) {
	const reply = await send(key, id, request);
	return { output: safeOutput(reply.body, key), status: reply.status };
}
