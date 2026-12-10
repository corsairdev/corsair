import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
import { asErrorRecord, redactProviderText } from './error-detail';

const BASE_URL = 'https://api.sixtyfour.ai';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined>,
): Promise<string | undefined> {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message)) return;
		throw error;
	}
}

function retryAfterMs(header: string | null) {
	if (!header) return undefined;
	if (/^\d+$/.test(header)) return Number(header) * 1000;
	const timestamp = Date.parse(header);
	return Number.isFinite(timestamp)
		? Math.max(0, timestamp - Date.now())
		: undefined;
}

const maxFileBytes = 16 * 1024 * 1024;
const secrets =
	/^(secret|api_key|access_token|refresh_token|password|auth_headers|authorization|upload_url|upload_ticket|webhook_url|definition|workflow_definition)$/i;
const link = /(?:download|signed)_urls?$/i;
const capabilityLink =
	/https?:\/\/[^\s"'<>]*(?:\/v1\/media\/|\/storage\/download\/)[^\s"'<>]+/gi;

export function sanitizeResponse(
	value: unknown,
	includeLinks = false,
): unknown {
	if (typeof value === 'string')
		return includeLinks ? value : value.replace(capabilityLink, '[REDACTED]');
	if (Array.isArray(value))
		return value.map((item) => sanitizeResponse(item, includeLinks));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) => !secrets.test(name) && (includeLinks || !link.test(name)),
			)
			.map(([name, item]) => [name, sanitizeResponse(item, includeLinks)]),
	);
}

async function readFile(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Sixtyfour returned an empty download');
	let bytes = 0;
	const chunks: Uint8Array[] = [];
	try {
		for (;;) {
			const chunk = await reader.read();
			if (chunk.done) break;
			bytes += chunk.value.byteLength;
			if (bytes > maxFileBytes) {
				await reader.cancel().catch(() => undefined);
				throw new Error('Sixtyfour file exceeds the 16 MiB download limit');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return toFileOutput(
		Buffer.concat(chunks),
		response.headers.get('content-type'),
		{ maxBytes: maxFileBytes },
	);
}

function errorDetails(
	data: unknown,
	key: string,
	input: Record<string, unknown>,
) {
	const vendor = asErrorRecord(data);
	const sanitize = redactProviderText(key, input);
	const clean = (value: unknown) =>
		typeof value === 'string' ? sanitize(value) : undefined;
	const detail = clean(
		vendor.detail ?? vendor.message ?? vendor.error_description,
	);
	const errors = Array.isArray(vendor.errors)
		? vendor.errors.map((value: unknown) => {
				const item = asErrorRecord(value);
				return {
					loc: Array.isArray(item.loc)
						? item.loc.flatMap<string | number>((part: unknown) =>
								typeof part === 'string'
									? [sanitize(part)]
									: typeof part === 'number'
										? [part]
										: [],
							)
						: undefined,
					msg: clean(item.msg),
					type: clean(item.type),
				};
			})
		: undefined;
	return {
		detail,
		errors,
		error_code: clean(vendor.error_code),
		param: clean(vendor.param),
		retryable:
			typeof vendor.retryable === 'boolean' ? vendor.retryable : undefined,
		request_id: clean(vendor.request_id),
	};
}

type Request = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	route: string;
	path: string;
	query: URLSearchParams;
	header: Headers;
	body?: Record<string, unknown> | FormData;
	input: Record<string, unknown>;
	file: boolean;
	includeLinks: boolean;
	read: boolean;
};

export async function sendSixtyfour(
	key: string,
	request: Request,
): Promise<unknown> {
	const { method, route, path, query, input } = request;
	if (!key) throw new AuthMissingError('sixtyfour', 'api_key');
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Sixtyfour API key contains invalid characters');

	const url = new URL(path, BASE_URL);
	url.search = query.toString();
	const headers = request.header;
	headers.set('x-api-key', key);
	if (!request.file) headers.set('Accept', 'application/json');
	let body: RequestInit['body'];
	if (request.body instanceof FormData) body = request.body;
	else if (request.body) {
		headers.set('Content-Type', 'application/json');
		body = JSON.stringify(request.body);
	}
	const retrySafely =
		request.read || Boolean(headers.get('Idempotency-Key')?.trim());

	for (let attempt = 0; ; attempt++) {
		const signal = AbortSignal.timeout(90_000);
		const response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			signal,
		});
		if (response.ok && request.file) return readFile(response);
		if (response.status === 204) return { success: true };
		const retryAfter = retryAfterMs(response.headers.get('Retry-After'));
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		let data: unknown;
		try {
			data = await response.json();
		} catch {
			if (response.ok)
				throw new Error(
					signal.aborted
						? 'Sixtyfour response timed out'
						: 'Sixtyfour returned invalid JSON',
				);
		}
		if (response.ok) return sanitizeResponse(data, request.includeLinks);
		const error = errorDetails(data, key, input);
		const retry =
			(response.status === 429 && error.retryable !== false) ||
			(retrySafely &&
				error.retryable === true &&
				[409, 500, 503].includes(response.status));
		if (retry && attempt < 2 && wait <= 60_000) {
			await delay(wait);
			continue;
		}
		throw new ApiError(
			{ method, url: route },
			{
				url: BASE_URL + route,
				ok: false,
				status: response.status,
				statusText: '',
				body: error,
			},
			`Sixtyfour HTTP ${response.status}${error.detail ? `: ${error.detail}` : ''}`,
			{ retryAfter },
		);
	}
}
