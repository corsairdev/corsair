import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import type { AlttextlabContext } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

type Request = {
	method: 'GET' | 'POST';
	path: string;
	route: string;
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
	return response.status === 429 ? undefined : 1000 * 2 ** attempt;
}

export async function requestAlttextlab(
	ctx: AlttextlabContext,
	request: Request,
) {
	const { method, body, values } = request;
	const key = ctx.key;
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid AltTextLab credential.');
	const url = new URL(`/api/v1${request.path}`, 'https://app.alttextlab.com');
	const headers = new Headers({
		Accept: 'application/json',
		'x-api-key': key,
	});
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
				signal: AbortSignal.timeout(20_000),
				redirect: 'manual',
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (attempt >= 3 || !retryable || waited + wait > 20_000)
				throw new Error('AltTextLab request failed.');
			await delay(wait);
			waited += wait;
			continue;
		}
		if (
			attempt >= 3 ||
			(response.status !== 429 && (!retryable || response.status < 500))
		)
			break;
		const limitBody =
			response.status === 429
				? record(
						await response
							.clone()
							.json()
							.catch(() => undefined),
					)
				: {};
		if (
			limitBody.key === 'MONTHLY_LIMIT_EXCEEDED' ||
			limitBody.key === 'DAILY_LIMIT_EXCEEDED'
		)
			break;
		const advisory =
			typeof limitBody.message === 'string'
				? /Retry after (\d+) seconds?\b/i.exec(limitBody.message)
				: null;
		const wait =
			retryDelay(response, attempt) ??
			(advisory ? Number(advisory[1]) * 1_000 : undefined);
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
			throw new Error('AltTextLab response body could not be read.');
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
	const code =
		text(info.key) ?? text(info.error) ?? text(error.code) ?? text(info.code);
	const message =
		text(info.message) ??
		text(error.message) ??
		text(info.error_description) ??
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
		`AltTextLab HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.status === 429 ? retryDelay(response, 0) : undefined,
		},
	);
}
