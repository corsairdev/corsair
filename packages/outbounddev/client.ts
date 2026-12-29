import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor } from './privacy';

type OutboundRequest = {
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
		})
		.optional(),
});

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	const seconds = header?.trim() ? Number(header) : NaN;
	return Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined;
}

export async function requestOutbound(key: string, request: OutboundRequest) {
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid outbound.dev API key.');
	const { method, path, query, body, idempotencyKey, long, read, sent } =
		request;
	const url = new URL(path, 'https://api.outbound.dev');
	url.search = query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		Authorization: `Bearer ${key}`,
	});
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	if (idempotencyKey) headers.set('Idempotency-Key', idempotencyKey);

	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		response = await fetch(url, {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			signal: AbortSignal.timeout(long ? 120_000 : 30_000),
		}).catch(() => {
			throw new Error(
				read
					? 'Could not reach the outbound.dev API.'
					: 'outbound.dev did not return a response. The operation may have run. Check its result before retrying.',
			);
		});
		const seconds = retryAfter(response);
		if (
			response.status !== 429 ||
			!(read || idempotencyKey) ||
			seconds === undefined ||
			attempt >= 3 ||
			waited + seconds > 20
		)
			break;
		await response.body?.cancel().catch(() => undefined);
		await delay(seconds * 1_000);
		waited += seconds;
	}

	const raw = await response.text().catch(() => undefined);
	const scrub = errorRedactor([key], sent);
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
	const context = [
		code ? `(${code})` : undefined,
		reason,
		param ? `Field: ${param}` : undefined,
		doc,
	]
		.filter(Boolean)
		.join(' ');
	const seconds = retryAfter(response);
	throw new ApiError(
		{ method, url: 'outbound.dev API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: { error: { code, message: reason, param, doc_url: doc } },
		},
		`outbound.dev HTTP ${response.status}${context ? `: ${context}` : ''}`,
		{ retryAfter: seconds === undefined ? undefined : seconds * 1_000 },
	);
}
