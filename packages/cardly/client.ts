import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { errorRedactor, maskCardlyOutput } from './privacy';

export type Method = 'GET' | 'POST' | 'DELETE';
const base = 'https://api.card.ly/v2';

function record(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function decode(value: string) {
	try {
		return JSON.parse(value) as unknown;
	} catch {
		return undefined;
	}
}

export async function requestCardly(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	values: Record<string, unknown>,
) {
	if (!/^(?:test|live)_[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid Cardly API key.');
	const url = new URL(base + path);
	url.search = query.toString();
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					'API-Key': key,
					Accept: 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'text/json' }),
					...(typeof values.idempotencyKey === 'string'
						? { 'Idempotency-Key': values.idempotencyKey }
						: {}),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			throw new Error('Cardly connection failed.');
		}
		const raw = await response.text().catch(() => undefined);
		const decoded = decode(raw ?? '');
		const info = record(decoded);
		const state = record(info.state);
		if (response.ok && (state.status === 'OK' || state.status === undefined)) {
			if (raw === undefined || (raw.trim() && !Object.hasOwn(info, 'data')))
				throw new Error('Cardly returned an unreadable response.');
			return {
				status: response.status,
				value:
					decoded === undefined
						? undefined
						: maskCardlyOutput(
								{
									data: info.data,
									testMode: info.testMode,
								},
								[key],
							),
			};
		}
		const hint = response.headers.get('retry-after');
		const retry =
			response.status === 429 && hint && /^\d+$/.test(hint)
				? Number(hint) * 1000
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
		const scrub = errorRedactor([key], values);
		const messages = (Array.isArray(state.messages) ? state.messages : [])
			.slice(0, 10)
			.flatMap((item: unknown) => {
				const message = typeof item === 'string' ? item : record(item).message;
				return typeof message === 'string'
					? [scrub(message).slice(0, 512)]
					: [];
			});
		throw new ApiError(
			{ method, url: 'Cardly API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: base,
				body: { messages },
			},
			`Cardly HTTP ${response.status}${messages.length ? `: ${messages.join('; ')}` : ''}`,
			retry === undefined ? undefined : { retryAfter: retry },
		);
	}
}
