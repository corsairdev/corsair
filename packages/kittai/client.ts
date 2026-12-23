import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor } from './privacy';

type KittRequest = {
	method: 'GET' | 'POST';
	path: string;
	id?: string;
	body?: unknown;
	long?: boolean;
};

const errorResponse = z.looseObject({
	message: z.string().nullish(),
	error: z.union([z.string(), z.object({ message: z.string() })]).nullish(),
	response_code: z.union([z.number(), z.string()]).nullish(),
});

export async function requestKitt(key: string, request: KittRequest) {
	if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Invalid Kitt AI API key.');
	const { method, path, id, body, long } = request;
	const url = new URL(path, 'https://api.trykitt.ai');
	if (id !== undefined) url.searchParams.set('id', id);
	const headers = new Headers({ Accept: 'application/json', 'x-api-key': key });
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const response = await fetch(url, {
		method,
		headers,
		body: body === undefined ? undefined : JSON.stringify(body),
		redirect: 'manual',
		signal: AbortSignal.timeout(long ? 120_000 : 30_000),
	}).catch(() => {
		throw new Error(
			method === 'POST'
				? 'Kitt AI did not return a response. The email job may have been submitted.'
				: 'Could not reach the Kitt AI API.',
		);
	});
	const raw = await response.text().catch(() => undefined);
	let value: unknown;
	if (raw?.trim()) {
		try {
			value = JSON.parse(raw);
		} catch {
			value = raw;
		}
	}
	const sent = { id, body };
	const scrub = errorRedactor([key], sent);
	if (response.ok)
		return {
			status: response.status,
			value: typeof value === 'string' ? scrub(value).slice(0, 4_096) : value,
		};

	const parsed = errorResponse.safeParse(value);
	const details = parsed.success ? parsed.data : undefined;
	const error = details?.error;
	const reason =
		details?.message ??
		(typeof error === 'string' ? error : error?.message) ??
		(typeof value === 'string' ? value : undefined);
	const message = reason ? scrub(reason).slice(0, 4_096) : undefined;
	const code = details?.response_code;
	const safeCode =
		typeof code === 'string'
			? scrub(code).slice(0, 256)
			: code != null && scrub(String(code)) === String(code)
				? code
				: undefined;
	throw new ApiError(
		{ method, url: 'Kitt AI API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: { message, response_code: safeCode },
		},
		`Kitt AI HTTP ${response.status}${message ? `: ${message}` : ''}`,
	);
}
