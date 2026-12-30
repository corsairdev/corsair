import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor, maskLumaOutput } from './privacy';

export type Method = 'GET' | 'POST';
const base = 'https://public-api.luma.com';
const transport = z.object({
	token: z.string().regex(/^[\x21-\x7e]+$/),
	calendarId: z.string().optional(),
});
const cancellation = z.object({ cancellation_token: z.string().min(1) });

function decode(text: string): unknown {
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}
function record(value: unknown): Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

async function send(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	values: Record<string, unknown>,
) {
	const auth = transport.safeParse(decode(key));
	if (!auth.success) throw new Error('Invalid Luma API key.');
	const { token } = auth.data;
	const calendarId =
		typeof values.calendarId === 'string'
			? values.calendarId
			: auth.data.calendarId;
	if (calendarId !== undefined && !/^cal-[\w-]+$/.test(calendarId))
		throw new Error('Invalid Luma calendar ID.');
	const url = new URL(base + path);
	url.search = query.toString();
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					'x-luma-api-key': token,
					...(calendarId ? { 'x-luma-calendar-id': calendarId } : {}),
					Accept: 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			throw new Error('Luma connection failed.');
		}
		const raw = await response.text().catch(() => undefined);
		const data = decode(raw ?? '');
		if (response.ok) {
			if (raw === undefined)
				throw new Error('Could not read the Luma response.');
			return {
				status: response.status,
				value:
					path === '/v1/events/cancel/request'
						? data
						: maskLumaOutput(data, [token]),
			};
		}
		const hint = response.headers.get('Retry-After');
		const absolute =
			hint && !/^\d+$/.test(hint) ? Date.parse(hint) : Number.NaN;
		const retry =
			response.status !== 429 || !hint
				? undefined
				: /^\d+$/.test(hint)
					? Number(hint) * 1000
					: Number.isFinite(absolute)
						? Math.max(0, absolute - Date.now())
						: undefined;
		const wait = retry ?? 1000 * 2 ** attempt;
		if (
			method === 'GET' &&
			attempt < 3 &&
			waited + wait <= 60_000 &&
			(response.status === 429 || response.status >= 500)
		) {
			await delay(wait);
			waited += wait;
			continue;
		}
		const scrub = errorRedactor([token], values);
		const info = record(data);
		const messages = [
			info.message,
			info.error,
			record(info.error).message,
			info.code,
		]
			.filter((message): message is string => typeof message === 'string')
			.map((message) => scrub(message).slice(0, 700));
		throw new ApiError(
			{ method, url: 'Luma API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: base,
				body: { messages },
			},
			`Luma HTTP ${response.status}${messages.length ? `: ${messages.join('; ')}` : ''}`,
			retry === undefined ? undefined : { retryAfter: retry },
		);
	}
}

export async function requestLuma(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	values: Record<string, unknown>,
	cancel: boolean,
) {
	if (!cancel) return send(key, method, path, query, body, values);
	const requested = record(body);
	const prepared = await send(
		key,
		'POST',
		'/v1/events/cancel/request',
		new URLSearchParams(),
		{ event_id: requested.event_id },
		values,
	);
	const checked = cancellation.safeParse(prepared.value);
	if (!checked.success)
		throw new Error('Luma returned no cancellation confirmation.');
	const confirmed = { ...requested, ...checked.data };
	return send(key, method, path, query, confirmed, {
		...values,
		body: confirmed,
	});
}
