import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor } from './privacy';

type EnvoyRequest = {
	method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	path: string;
	query: URLSearchParams;
	body?: unknown;
	read?: boolean;
	sent: Record<string, unknown>;
};

const errorResponse = z.object({
	meta: z.object({ message: z.string().optional() }).optional(),
	error: z.string().optional(),
	errors: z
		.array(
			z.union([
				z.string(),
				z.object({
					code: z.string().nullish(),
					title: z.string().nullish(),
					detail: z.string().nullish(),
				}),
			]),
		)
		.optional(),
});

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	const seconds = header?.trim() ? Number(header) : NaN;
	return Number.isFinite(seconds) && seconds >= 0 ? seconds : undefined;
}

export async function requestEnvoy(key: string, request: EnvoyRequest) {
	if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Invalid Envoy API key.');
	const { method, path, query, body, read, sent } = request;
	const url = new URL(path, 'https://api.envoy.com');
	url.search = query.toString();
	const headers = new Headers({
		Accept: 'application/json',
		'X-API-Key': key,
	});
	if (body !== undefined) headers.set('Content-Type', 'application/json');

	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		response = await fetch(url, {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			signal: AbortSignal.timeout(30_000),
		}).catch(() => {
			throw new Error(
				read
					? 'Could not reach the Envoy API.'
					: 'Envoy did not return a response. The operation may have run. Check its result before retrying.',
			);
		});
		const seconds = retryAfter(response) ?? 2 ** attempt;
		if (
			response.status !== 429 ||
			!read ||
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
	const details = parsed.success ? parsed.data : undefined;
	const text = (data: string | null | undefined) =>
		data ? scrub(data).slice(0, 4_096) : undefined;
	const reason = text(
		details?.meta?.message ??
			details?.error ??
			(typeof value === 'string' ? value : undefined),
	);
	const errors = details?.errors
		?.slice(0, 10)
		.map((detail) =>
			typeof detail === 'string'
				? text(detail)
				: [text(detail.code), text(detail.title), text(detail.detail)]
						.filter(Boolean)
						.join(' '),
		);
	const context = [reason, ...(errors ?? [])].filter(Boolean).join('. ');
	const seconds = retryAfter(response);
	throw new ApiError(
		{ method, url: 'Envoy API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: { message: reason, errors },
		},
		`Envoy HTTP ${response.status}${context ? `: ${context}` : ''}`,
		{ retryAfter: seconds === undefined ? undefined : seconds * 1_000 },
	);
}
