import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { cleanTumblrOutput, errorRedactor } from './privacy';

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
const origin = 'https://api.tumblr.com';

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

export async function requestTumblr(
	method: Method,
	path: string,
	query: URLSearchParams,
	authorization: string,
	{
		body,
		sent,
		redirects = false,
	}: {
		body?: Record<string, unknown> | FormData;
		sent: Record<string, unknown>;
		redirects?: boolean;
	},
) {
	const form = body instanceof FormData;
	const url = new URL(path, origin);
	const [scheme, token] = authorization.split(' ', 2);
	if (!token || !/^[\x21-\x7e]+$/.test(token))
		throw new Error('Invalid Tumblr credential.');
	const isOauth = scheme === 'Bearer';
	if (!isOauth) query.set('api_key', token);
	url.search = query.toString();
	let response: Response;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				method,
				headers: {
					Accept: 'application/json',
					'User-Agent': 'Corsair-Tumblr/1.0',
					...(isOauth ? { Authorization: authorization } : {}),
					// fetch writes a form's own type, with its boundary.
					...(body && !form ? { 'Content-Type': 'application/json' } : {}),
				},
				body: form ? body : body ? JSON.stringify(body) : undefined,
				redirect: 'manual',
				signal: AbortSignal.timeout(form ? 120_000 : 30_000),
			});
		} catch {
			if (attempt >= 3 || method !== 'GET')
				throw new Error('Tumblr request failed.');
			await delay(1000 * 2 ** attempt);
			continue;
		}
		if (method === 'GET' && response.status >= 500 && attempt < 3) {
			await response.body?.cancel().catch(() => undefined);
			await delay(1000 * 2 ** attempt);
			continue;
		}
		break;
	}
	const redirected = redirects && response.status === 302;
	const accepted = response.ok || redirected;
	const raw = await response.text().catch(() => {
		if (accepted && method === 'GET')
			throw new Error('Unable to read the Tumblr response.');
		return undefined;
	});
	let data: unknown;
	if (raw?.trim()) {
		try {
			data = JSON.parse(raw);
		} catch {
			data = raw;
		}
	}
	// A redirect is only an answer if it says where to.
	if (redirected && data === undefined)
		throw new Error('Unable to read the Tumblr response.');
	if (accepted)
		return { status: response.status, data: cleanTumblrOutput(data, [token]) };
	const info = record(data);
	const meta = record(info.meta);
	const scrub = errorRedactor([token], sent);
	const safe = (value: unknown) =>
		typeof value === 'string' ? scrub(value).slice(0, 4096) : undefined;
	const message = safe(meta.msg) ?? safe(info.message) ?? safe(data);
	const errors = (Array.isArray(info.errors) ? info.errors : [])
		.slice(0, 20)
		.map((err: unknown) => {
			const issue = record(err);
			return {
				code: typeof issue.code === 'number' ? issue.code : safe(issue.code),
				title: safe(issue.title),
				detail: safe(issue.detail),
			};
		});
	const reason = [
		message,
		...errors.map(({ code, title, detail }) =>
			[title, code === undefined ? undefined : `(${code})`, detail]
				.filter(Boolean)
				.join(' '),
		),
	]
		.filter(Boolean)
		.join(' ');
	throw new ApiError(
		{ method, url: 'Tumblr API v2' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: origin,
			body: { meta: { msg: message }, errors },
		},
		`Tumblr HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
	);
}
