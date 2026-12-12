import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor } from './privacy';

type FuseRequest = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	query: URLSearchParams;
	body?: unknown;
	idempotencyKey?: string;
	long?: boolean;
	read?: boolean;
	sent: Record<string, unknown>;
};

const errorResponse = z.object({
	error: z
		.object({
			code: z.string().nullish(),
			message: z.string().nullish(),
			param: z.string().nullish(),
			doc_url: z.string().nullish(),
			request_id: z.string().nullish(),
		})
		.optional(),
});

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	const seconds = header?.trim() ? Number(header) : NaN;
	return Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined;
}

export async function requestFuse(key: string, request: FuseRequest) {
	if (!/^[\x21-\x39\x3b-\x7e]+$/.test(key))
		throw new Error('Invalid Fuse AI API key.');
	const { method, path, query, body, idempotencyKey, long, read, sent } =
		request;
	const url = new URL('/api/v1' + path, 'https://api.tryfuse.ai');
	url.search = query.toString();
	const encoded = Buffer.from(key + ':').toString('base64');
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Basic ${encoded}`,
	});
	const form = body instanceof FormData;
	if (body !== undefined && !form)
		headers.set('Content-Type', 'application/json');
	if (idempotencyKey) headers.set('X-Idempotency-Key', idempotencyKey);

	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		response = await fetch(url, {
			method,
			headers,
			body: form ? body : body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			signal: AbortSignal.timeout(long ? 120_000 : 30_000),
		}).catch(() => {
			throw new Error(
				read
					? 'Could not reach the Fuse AI API.'
					: 'Fuse AI did not return a response. The operation may have run. Check its result before retrying.',
			);
		});
		const seconds = retryAfter(response) ?? 2 ** attempt;
		if (
			response.status !== 429 ||
			!(read || idempotencyKey) ||
			attempt >= 3 ||
			waited + seconds > 20
		)
			break;
		await response.body?.cancel().catch(() => undefined);
		await delay(seconds * 1_000);
		waited += seconds;
	}

	const raw = await response.text().catch(() => undefined);
	const scrub = errorRedactor([key, encoded], sent);
	let value: unknown;
	if (raw?.trim()) {
		try {
			value = JSON.parse(raw);
		} catch {
			value = raw;
		}
	}
	if (typeof value === 'string') value = scrub(value).slice(0, 4_096);
	if (response.ok)
		return { status: response.status, value, unreadable: raw === undefined };

	const parsed = errorResponse.safeParse(value);
	const details = parsed.success ? parsed.data.error : undefined;
	const reason = details?.message
		? scrub(details.message).slice(0, 4_096)
		: typeof value === 'string'
			? value
			: undefined;
	const code = details?.code ? scrub(details.code) : undefined;
	const param = details?.param ? scrub(details.param) : undefined;
	const doc = details?.doc_url ? scrub(details.doc_url) : undefined;
	const requestId =
		response.headers.get('X-Request-Trace-Id') ?? details?.request_id;
	const trace =
		typeof requestId === 'string' &&
		/^req_[a-zA-Z0-9_-]{4,100}$/.test(requestId)
			? scrub(requestId)
			: undefined;
	const context = [
		code ? `(${code})` : undefined,
		reason,
		param ? `Field: ${param}` : undefined,
		doc,
		trace ? `Request ID ${trace}` : undefined,
	]
		.filter(Boolean)
		.join(' ');
	const seconds = retryAfter(response);
	throw new ApiError(
		{ method, url: 'Fuse AI API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: {
				error: {
					code,
					message: reason,
					param,
					doc_url: doc,
					request_id: trace,
				},
			},
		},
		`Fuse AI HTTP ${response.status}${context ? `: ${context}` : ''}`,
		{ retryAfter: seconds === undefined ? undefined : seconds * 1_000 },
	);
}
