import { setTimeout as delay } from 'node:timers/promises';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { ApiframeContext } from './index';
import { cleanVendorOutput, errorRedactor, providerMediaUrl } from './privacy';

type Request = {
	method: 'GET' | 'POST' | 'DELETE';
	path: string;
	route: string;
	body: unknown;
	headers: Headers;
	values: Record<string, unknown>;
	resultPath?: readonly (string | number)[];
};

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function retryDelay(response: Response, attempt: number) {
	const header = response.headers.get('Retry-After');
	if (header !== null) {
		const seconds = +header;
		const wait = Number.isFinite(seconds)
			? seconds * 1_000
			: Date.parse(header) - Date.now();
		return Number.isFinite(wait) ? Math.max(0, wait) : undefined;
	}
	return response.status === 429 ? undefined : 1000 * 2 ** attempt;
}

async function downloadMedia(
	data: unknown,
	path: readonly (string | number)[],
) {
	let selected = record(data).result;
	for (const segment of path) {
		if (Array.isArray(selected) && typeof segment === 'number')
			selected = selected[segment];
		else if (
			typeof segment === 'string' &&
			Object.hasOwn(record(selected), segment)
		)
			selected = record(selected)[segment];
		else throw new Error('No Apiframe result media exists at that path.');
	}
	const maxBytes = 50 * 1024 * 1024;
	const url = providerMediaUrl(selected);
	if (!url)
		throw new Error('The Apiframe result path does not contain a media URL.');
	try {
		const file = await resolveFileInput({ url }, { maxBytes });
		return toFileOutput(file.bytes, file.contentType, { maxBytes });
	} catch {
		throw new Error('Apiframe could not download the result media.');
	}
}

export async function requestApiframe(ctx: ApiframeContext, request: Request) {
	const { method, body, values } = request;
	const key = ctx.key;
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid Apiframe credential.');
	const url = new URL(`/v2${request.path}`, 'https://api.apiframe.ai');
	const headers = request.headers;
	const defaults = new Headers({
		Accept: 'application/json',
		'x-api-key': key,
	});
	for (const [k, v] of defaults) headers.set(k, v);
	if (body !== undefined && !(body instanceof FormData))
		headers.set('Content-Type', 'application/json');
	const retryable = method === 'GET';
	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				method,
				headers,
				body:
					body instanceof FormData || body === undefined
						? body
						: JSON.stringify(body),
				signal: AbortSignal.timeout(30_000),
				redirect: 'manual',
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (attempt >= 3 || !retryable || waited + wait > 20_000)
				throw new Error('Apiframe request failed.');
			await delay(wait);
			waited += wait;
			continue;
		}
		if (
			attempt >= 3 ||
			(response.status !== 429 && (!retryable || response.status < 500))
		)
			break;
		const wait = retryDelay(response, attempt);
		if (wait === undefined || waited + wait > 20_000) break;
		await response.body?.cancel().catch(() => undefined);
		await delay(wait);
		waited += wait;
	}
	let raw: string;
	try {
		raw = await response.text();
	} catch {
		if (response.ok && method !== 'GET') {
			return {
				status: response.status,
				value: undefined,
				bodyUnavailable: true,
			};
		}
		if (response.ok)
			throw new Error('Apiframe response body could not be read.');
		raw = '';
	}
	let data: unknown;
	if (raw.trim()) {
		try {
			data = JSON.parse(raw);
		} catch {
			data = raw;
		}
	}
	if (response.ok && record(data).success !== false) {
		const value = request.resultPath
			? await downloadMedia(data, request.resultPath)
			: cleanVendorOutput(
					data,
					[key],
					'',
					/^\/jobs(?:[/?]|$)/.test(request.path),
				);
		return { status: response.status, value };
	}
	const scrub = errorRedactor([key], values);
	const text = (v: unknown) =>
		typeof v === 'string' || typeof v === 'number'
			? scrub(String(v)).slice(0, 4096)
			: undefined;
	const info = record(data);
	const error = record(info.error);
	const bodyErrors = Array.isArray(info.errors) ? info.errors : [];
	const details = bodyErrors.slice(0, 20).map((value: unknown) => {
		const item = record(value);
		return {
			code: text(item.code),
			message: text(item.message) ?? text(item.detail) ?? text(value),
		};
	});
	const validation = Object.entries(record(info.details))
		.slice(0, 20)
		.flatMap(([field, reasons]) =>
			Array.isArray(reasons)
				? reasons.slice(0, 5).flatMap((reason) => {
						const message = text(reason);
						return message ? [{ field: text(field), message }] : [];
					})
				: [],
		);
	const code = text(info.error) ?? text(error.code) ?? text(info.code);
	const message =
		text(info.message) ??
		text(error.message) ??
		text(info.error_description) ??
		text(data);
	const credits = ['creditsRequired', 'creditsAvailable'].flatMap((name) =>
		typeof info[name] === 'number'
			? [`${name}=${scrub(String(info[name]))}`]
			: [],
	);
	const reason = [
		...credits,
		...validation.map(({ field, message }) =>
			field ? `${field}: ${message}` : message,
		),
		code,
		message,
		...details.map((item) =>
			[item.code, item.message].filter(Boolean).join(' '),
		),
	]
		.filter(Boolean)
		.join(' ');
	throw new ApiError(
		{ method, url: request.route },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: { error: { code, message }, errors: details, validation },
		},
		`Apiframe HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.status === 429 ? retryDelay(response, 0) : undefined,
		},
	);
}
