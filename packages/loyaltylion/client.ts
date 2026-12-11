import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import type { LoyaltyLionContext } from './index';
import { cleanLoyaltyLionOutput, errorRedactor } from './privacy';

type Request = {
	method: 'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: URLSearchParams;
	headers: Headers;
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

export async function requestLoyaltyLion(
	ctx: LoyaltyLionContext,
	request: Request,
) {
	const { method, headers, body, values } = request;
	const key = ctx.key;
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid LoyaltyLion credential.');
	const url = new URL(request.path, 'https://api.loyaltylion.com');
	url.search = request.query.toString();
	headers.set('Accept', 'application/json');
	headers.set('Authorization', `Bearer ${key}`);
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	const retryable = method === 'GET' || method === 'HEAD';
	let response: Response;
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		try {
			response = await fetch(url, {
				method,
				headers,
				body: body === undefined ? undefined : JSON.stringify(body),
				signal: AbortSignal.timeout(30_000),
				redirect: 'manual',
			});
		} catch {
			const wait = 1000 * 2 ** attempt;
			if (attempt >= 3 || !retryable || waited + wait > 20_000)
				throw new Error('LoyaltyLion request failed.');
			await delay(wait);
			waited += wait;
			continue;
		}
		if (
			!retryable ||
			attempt >= 3 ||
			(response.status !== 429 && response.status < 500)
		)
			break;
		const wait = retryDelay(response, attempt);
		if (wait === undefined || waited + wait > 20_000) break;
		await response.body?.cancel().catch(() => undefined);
		await delay(wait);
		waited += wait;
	}
	const raw = await response.text().catch(() => {
		if (response.ok && retryable)
			throw new Error('Unable to read the LoyaltyLion response.');
		return '';
	});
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
			value: cleanLoyaltyLionOutput(data, [key]),
		};
	const scrub = errorRedactor([key], values);
	const text = (v: unknown) =>
		typeof v === 'string' ? scrub(v).slice(0, 4096) : undefined;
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
	const code = text(error.code) ?? text(info.code);
	const message =
		text(error.message) ??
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
		{ method, url: 'LoyaltyLion API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: url.origin,
			body: {
				error: {
					code,
					message,
					...(response.status === 409 &&
					typeof error.export_id === 'number' &&
					Number.isSafeInteger(error.export_id)
						? { export_id: error.export_id }
						: {}),
				},
				errors: details,
			},
		},
		`LoyaltyLion HTTP ${response.status}${reason ? `: ${reason}` : ''}`,
		{
			retryAfter: response.headers.has('Retry-After')
				? retryDelay(response, 0)
				: undefined,
		},
	);
}
