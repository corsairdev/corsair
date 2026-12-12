import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { JustcallContext } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

type Request = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	path: string;
	route: string;
	headers: Headers;
	timeoutMs?: number;
	readOnly?: boolean;
	query: URLSearchParams;
	body: unknown;
	values: Record<string, unknown>;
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
	if (response.status !== 429) return 1000 * 2 ** attempt;
	const waiting = ['x-rate-limit', 'x-rate-limit-burst'].flatMap((prefix) => {
		const reset = response.headers.get(prefix + '-reset');
		return response.headers.get(prefix + '-remaining') === '0' &&
			reset &&
			/^\d+$/.test(reset)
			? [Math.max(0, Number(reset) * 1000 - Date.now())]
			: [];
	});
	return waiting.length ? Math.max(...waiting) : undefined;
}

export async function requestJustcall(ctx: JustcallContext, request: Request) {
	const { method, body, values } = request;
	const credentialsParsed = z
		.object({
			key: z.string().regex(/^[!-9;-~]+$/),
			secret: z.string().regex(/^[!-~]+$/),
		})
		.safeParse(JSON.parse(ctx.key));
	if (!credentialsParsed.success)
		throw new Error('Invalid JustCall credentials.');
	const { key, secret } = credentialsParsed.data;
	const authorization = `${key}:${secret}`;
	const url = new URL(request.path, 'https://api.justcall.io');
	url.search = request.query.toString();
	const headers = new Headers(request.headers);
	headers.set('Accept', 'application/json');
	headers.set('Authorization', authorization);
	if (body !== undefined && !(body instanceof FormData))
		headers.set('Content-Type', 'application/json');
	const credentials = [
		key,
		secret,
		authorization,
		authorization.replace(/^Basic /, ''),
	];
	const retryable = method === 'GET';
	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				method,
				headers,
				body:
					body === undefined || body instanceof FormData
						? body
						: JSON.stringify(body),
				signal: AbortSignal.timeout(request.timeoutMs ?? 30_000),
				redirect: 'manual',
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (attempt >= 3 || !retryable || waited + wait > 20_000)
				throw new Error('JustCall request failed.');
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
		if (response.ok && method !== 'GET' && !request.readOnly) {
			return {
				status: response.status,
				value: undefined,
				bodyUnavailable: true,
			};
		}
		if (response.ok)
			throw new Error('JustCall response body could not be read.');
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
	if (response.ok)
		return {
			status: response.status,
			value: cleanVendorOutput(
				data,
				credentials,
				request.route.startsWith('/v2.1/webhooks'),
			),
		};
	const scrub = errorRedactor(credentials, values);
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
	const code = text(info.errorCode) ?? text(error.code) ?? text(info.code);
	const message =
		text(info.errorMessage) ??
		text(error.message) ??
		text(info.error_msg) ??
		text(info.detail) ??
		text(info.title) ??
		text(info.error_description) ??
		text(info.message) ??
		text(info.error) ??
		text(data);
	const reason = [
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
			body: { error: { code, message }, errors: details },
		},
		`JustCall HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.status === 429 ? retryDelay(response, 0) : undefined,
		},
	);
}
