import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { MeetgeekContext } from './index';
import { errorRedactor } from './privacy';

function record(value: unknown) {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function waitFor(response: Response, attempt: number) {
	const value = response.headers.get('Retry-After');
	if (!value) return 1_000 * 2 ** attempt;
	const seconds = Number(value);
	const wait = Number.isFinite(seconds)
		? seconds * 1_000
		: Date.parse(value) - Date.now();
	return Number.isFinite(wait) ? Math.max(0, wait) : undefined;
}

type MeetGeekRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	path: string;
	query: URLSearchParams;
	body: unknown;
	sent: Record<string, unknown>;
	read: boolean;
	long?: boolean;
};

export async function requestMeetGeek(
	ctx: MeetgeekContext,
	request: MeetGeekRequest,
) {
	const { key, region } = z
		.object({ key: z.string(), region: z.enum(['default', 'eu', 'us']) })
		.parse(JSON.parse(ctx.key));
	if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Invalid MeetGeek API key.');
	const { method, path, query, body, sent, read, long } = request;
	const url = new URL(
		path,
		region === 'default'
			? 'https://api.meetgeek.ai'
			: `https://api-${region}.meetgeek.ai`,
	);
	url.search = query.toString();
	const headers = new Headers({ Accept: 'application/json' });
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	let response: Response;

	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		headers.set('Authorization', `Bearer ${key}`);
		try {
			response = await fetch(url, {
				method,
				headers,
				redirect: 'manual',
				signal: AbortSignal.timeout(long ? 120_000 : 30_000),
				body: body === undefined ? undefined : JSON.stringify(body),
			});
		} catch {
			throw new Error('Could not reach the MeetGeek API.');
		}
		// A 429 can represent the Free and Pro daily allowance. Do not replay it.
		if (attempt >= 3 || !read || response.status < 500) break;
		const wait = waitFor(response, attempt);
		if (wait === undefined || waited + wait > 20_000) break;
		await response.body?.cancel().catch(() => undefined);
		await delay(wait);
		waited += wait;
	}

	const raw = await response.text().catch(() => undefined);
	const scrub = errorRedactor([key], sent);
	let data: unknown;
	if (raw?.trim()) {
		try {
			data = JSON.parse(raw);
		} catch {
			data = response.ok ? scrub(raw) : raw;
		}
	}
	if (response.ok) {
		return {
			status: response.status,
			value: data,
			unreadable: raw === undefined,
		};
	}
	const text = (value: unknown) =>
		typeof value === 'string' ? scrub(value).slice(0, 4_096) : undefined;
	const details = record(data);
	const error = record(details.error);
	const code = text(error.code) ?? text(details.code) ?? text(details.status);
	const message =
		text(error.message) ??
		text(error.detail) ??
		text(details.error_description) ??
		text(details.message) ??
		text(details.error) ??
		text(data) ??
		(Array.isArray(data)
			? data.map(text).filter(Boolean).join('. ')
			: undefined);
	const nested = Array.isArray(details.errors)
		? details.errors.slice(0, 20).map((item: unknown) => {
				const row = record(item);
				return text(row.message) ?? text(row.error) ?? text(item);
			})
		: Object.entries(record(details.errors)).map(([field, value]) =>
				[text(field), text(value) ?? text(JSON.stringify(value))]
					.filter(Boolean)
					.join(' '),
			);
	const requestId = response.headers.get('X-Request-Id') ?? error.requestId;
	const correlation =
		typeof requestId === 'string' && /^[a-f0-9-]{12,64}$/i.test(requestId)
			? text(requestId)
			: undefined;
	const detailReason = text(error.reason) ?? text(details.reason);
	const reason = [
		code,
		message,
		detailReason,
		...nested,
		correlation ? `Request ID ${correlation}` : undefined,
	]
		.filter(Boolean)
		.join('. ');
	throw new ApiError(
		{ method, url: 'MeetGeek API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: {
				error: { code, message, reason: detailReason },
				requestId: correlation,
				errors: nested,
			},
		},
		`MeetGeek HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.headers.has('Retry-After')
				? (waitFor(response, 0) ?? 0) / 1_000
				: undefined,
		},
	);
}
