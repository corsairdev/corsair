import { setTimeout as delay } from 'node:timers/promises';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { CloudtalkContext } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const servers = {
	legacy: 'https://my.cloudtalk.io/api',
	public: 'https://api.cloudtalk.io/v1',
	platform: 'https://platform-api.cloudtalk.io/api',
	analytics: 'https://analytics-api.cloudtalk.io/api',
} as const;
export type CloudtalkServer = keyof typeof servers;

type Request = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	path: string;
	route: string;
	headers: Headers;
	timeoutMs?: number;
	server: CloudtalkServer;
	downloadSound?: boolean;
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
		if (Number.isFinite(wait)) return Math.max(0, wait);
	}
	return response.status === 429 ? undefined : 1000 * 2 ** attempt;
}

export async function requestCloudtalk(
	ctx: CloudtalkContext,
	request: Request,
) {
	const { method, body, values } = request;
	const credentialsParsed = z
		.object({
			key: z.string().regex(/^[!-9;-~]+$/),
			secret: z.string().regex(/^[!-~]+$/),
		})
		.safeParse(JSON.parse(ctx.key));
	if (!credentialsParsed.success)
		throw new Error('Invalid CloudTalk credentials.');
	const { key, secret } = credentialsParsed.data;
	const authorization = `Basic ${Buffer.from(`${key}:${secret}`, 'utf8').toString('base64')}`;
	const url = new URL(servers[request.server] + request.path);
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
				throw new Error('CloudTalk request failed.');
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
	if (
		response.status === 304 &&
		method === 'GET' &&
		headers.has('If-None-Match')
	)
		return { status: response.status, value: undefined };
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
			throw new Error('CloudTalk response body could not be read.');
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
	const smsResult =
		request.path === '/sms/send.json' ? record(record(data).responseData) : {};
	if (response.ok && smsResult.success !== false) {
		if (request.downloadSound) {
			const audioUrl = record(data).audioUrl;
			if (typeof audioUrl !== 'string' || !audioUrl.startsWith('https://'))
				throw new Error('CloudTalk has no downloadable audio for this sound.');
			try {
				const maxBytes = 10_000_000;
				const file = await resolveFileInput({ url: audioUrl }, { maxBytes });
				return {
					status: response.status,
					value: toFileOutput(file.bytes, file.contentType, { maxBytes }),
				};
			} catch {
				throw new Error('CloudTalk could not download the sound.');
			}
		}
		const sanitized = cleanVendorOutput(data, credentials);
		const audioUrl = record(sanitized).audioUrl;
		const value =
			typeof audioUrl === 'string' && audioUrl.includes('[REDACTED]')
				? { ...record(sanitized), audioUrl: null }
				: sanitized;
		return { status: response.status, value };
	}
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
		text(smsResult.data) ??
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
		`CloudTalk HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.status === 429 ? retryDelay(response, 0) : undefined,
		},
	);
}
