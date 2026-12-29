import { setTimeout as delay } from 'node:timers/promises';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor, explicitSecrets, maskHeyzineOutput } from './privacy';

export type Method = 'GET' | 'POST' | 'PATCH';
export type Auth = 'key' | 'client_id' | 'none';
const base = 'https://heyzine.com/api1';
const settings = z.object({
	key: z
		.string()
		.regex(/^[\x21-\x7e]+$/)
		.optional(),
	clientId: z.string().min(1).optional(),
});

function decode(value: string): unknown {
	if (!value.trim()) return undefined;
	try {
		return JSON.parse(value);
	} catch {
		return value;
	}
}
function record(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}
export async function requestHeyzine(
	credentials: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	input: unknown,
	values: Record<string, unknown>,
	auth: Auth,
) {
	const parsed = settings.safeParse(decode(credentials));
	if (!parsed.success) throw new Error('Invalid Heyzine credentials.');
	const { key, clientId } = parsed.data;
	const credentialsToMask = [
		...new Set([key ?? '', ...explicitSecrets(values)]),
	].sort((a, b) => b.length - a.length);
	let body = input;
	if (auth === 'key' && !key)
		throw new AuthMissingError(
			'heyzine',
			'api_key',
			'Set a Heyzine API key for this account.',
		);
	if (auth === 'client_id') {
		const given = record(input).client_id ?? clientId;
		if (typeof given !== 'string' || !given)
			throw new Error('Set a Heyzine client ID for conversion.');
		body = { ...record(input), client_id: given };
	}
	const url = new URL(base + path);
	url.search = query.toString();
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					...(auth === 'key' ? { Authorization: `Bearer ${key}` } : {}),
					Accept:
						query.get('format') === 'xml' ? 'text/xml' : 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(path === '/rest' ? 120_000 : 30_000),
			});
		} catch {
			throw new Error('Heyzine connection failed.');
		}
		const raw = await response.text().catch(() => undefined);
		const data = decode(raw ?? '');
		const info = record(data);
		if (response.ok && info.success !== false) {
			if (raw === undefined)
				throw new Error('Could not read the Heyzine response.');
			return {
				status: response.status,
				value: maskHeyzineOutput(data, credentialsToMask),
			};
		}
		const status =
			response.ok &&
			typeof info.code === 'number' &&
			info.code >= 400 &&
			info.code <= 599
				? info.code
				: response.ok
					? 400
					: response.status;
		const hint = response.headers.get('Retry-After');
		const retry =
			status === 429 && hint && /^\d+$/.test(hint)
				? Number(hint) * 1_000
				: undefined;
		const wait = retry ?? 1000 * 2 ** attempt;
		if (
			method === 'GET' &&
			attempt < 3 &&
			waited + wait <= 60_000 &&
			(status === 429 || status >= 500)
		) {
			await delay(wait);
			waited += wait;
			continue;
		}
		const scrub = errorRedactor(credentialsToMask, values);
		const reason = [info.msg, info.message, info.error].find(
			(value): value is string => typeof value === 'string',
		);
		const message = reason ? scrub(reason).slice(0, 1024) : undefined;
		throw new ApiError(
			{ method, url: 'Heyzine API' },
			{ status, statusText: '', ok: false, url: base, body: { message } },
			`Heyzine HTTP ${status}${message ? `: ${message}` : ''}`,
			retry === undefined ? undefined : { retryAfter: retry },
		);
	}
}
