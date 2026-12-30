import { setTimeout as delay } from 'node:timers/promises';
import { ApiError, toFileOutput } from 'corsair/http';
import type { OrshotContext } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

type Request = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	route: string;
	body: unknown;
	headers: Headers;
	longWait?: boolean;
	binary?: boolean;
	values: Record<string, unknown>;
};

const KEY_ONLY =
	'A sign-in cannot use this Orshot endpoint. Connect Orshot with a workspace API key to use it.';

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function headerNumber(response: Response, name: string) {
	const raw = response.headers.get(name);
	if (raw === null || !/^\d+$/.test(raw)) return;
	const value = Number(raw);
	return Number.isSafeInteger(value) ? value : undefined;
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

export async function requestOrshot(ctx: OrshotContext, request: Request) {
	const { method, body, values } = request;
	const key = ctx.key;
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid Orshot credential.');
	const url = new URL(`/v1${request.path}`, 'https://api.orshot.com');
	const headers = request.headers;
	const defaults = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
	});
	for (const [k, v] of defaults) headers.set(k, v);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const retryable = method === 'GET';
	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				method,
				headers,
				body: body === undefined ? undefined : JSON.stringify(body),
				signal: AbortSignal.timeout(request.longWait ? 300_000 : 30_000),
				redirect: 'manual',
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (attempt >= 3 || !retryable || waited + wait > 20_000)
				throw new Error('Orshot request failed.');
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
	const contentType = response.headers.get('content-type')?.split(';')[0] ?? '';
	if (
		response.ok &&
		request.binary &&
		contentType &&
		!contentType.includes('json') &&
		response.body
	) {
		const reader = response.body.getReader();
		let size = 0;
		const chunks: Buffer[] = [];
		try {
			for (;;) {
				const { value, done } = await reader.read();
				if (done) break;
				size += value.byteLength;
				if (size > 25 * 1024 * 1024) {
					await reader.cancel();
					return {
						status: response.status,
						value: {
							message:
								'Orshot completed the render. The binary response exceeded the file size limit.',
						},
					};
				}
				chunks.push(Buffer.from(value));
			}
			return {
				status: response.status,
				value: await toFileOutput(Buffer.concat(chunks), contentType),
			};
		} catch {
			return {
				status: response.status,
				value: undefined,
				bodyUnavailable: true,
			};
		} finally {
			reader.releaseLock();
		}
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
		if (response.ok) throw new Error('Orshot response body could not be read.');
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
	if (response.ok && record(data).success !== false)
		return { status: response.status, value: cleanVendorOutput(data, [key]) };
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
	const code = text(info.code) ?? text(error.code);
	const message =
		text(info.message) ??
		text(error.message) ??
		text(info.error_description) ??
		text(info.error) ??
		text(data);
	const extra = [
		...(Array.isArray(info.details) ? info.details : []),
		...(Array.isArray(info.hints) ? info.hints : []),
	]
		.slice(0, 20)
		.map(text)
		.filter(Boolean);
	const reason = [
		...extra,
		code,
		message,
		code === 'oauth_not_allowed' ? KEY_ONLY : undefined,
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
			body: { error: { code, message }, errors: details },
		},
		`Orshot HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.status === 429 ? retryDelay(response, 0) : undefined,
			rateLimitLimit: headerNumber(response, 'X-RateLimit-Limit'),
			rateLimitRemaining: headerNumber(response, 'X-RateLimit-Remaining'),
			rateLimitReset: headerNumber(response, 'X-RateLimit-Reset'),
		},
	);
}
