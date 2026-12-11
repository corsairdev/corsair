import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor, maskYouCanBookMeOutput } from './privacy';

export type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';
const base = 'https://api.youcanbook.me';
const session = z.object({
	accountId: z
		.string()
		.regex(/^[a-zA-Z0-9_-]+$/)
		.optional(),
	username: z
		.string()
		.regex(/^[^:\s\u0000-\u001f]+$/)
		.optional(),
	token: z.string().regex(/^ak_[\x21-\x7e]+$/),
});

function decode(value: string): unknown {
	if (!value.trim()) return undefined;
	try {
		return JSON.parse(value);
	} catch {
		return value;
	}
}
function getLinks(value: string | null, url: URL) {
	const links: { next?: string; previous?: string } = {};
	for (const [, href, relation] of (value ?? '').matchAll(
		/<([^>]+)>\s*;\s*rel="?([\w-]+)"?/g,
	)) {
		if (!href || !relation) continue;
		try {
			const link = new URL(href, url);
			if (
				link.origin !== url.origin ||
				link.pathname !== url.pathname ||
				link.username ||
				link.password
			)
				continue;
			if (relation === 'next') links.next = link.toString();
			if (relation === 'prev' || relation === 'previous')
				links.previous = link.toString();
		} catch {}
	}
	return links;
}

export async function requestYouCanBookMe(
	key: string,
	method: Method,
	path: string,
	query: URLSearchParams,
	body: unknown,
	values: Record<string, unknown>,
	account: boolean,
	links: boolean,
) {
	const parsed = session.safeParse(decode(key));
	if (!parsed.success) throw new Error('Invalid YouCanBookMe credentials.');
	const { accountId, username, token } = parsed.data;
	const user = username ?? accountId;
	if (!user || (account && !accountId))
		throw new Error('Set your YouCanBookMe account ID.');
	const auth = Buffer.from(`${user}:${token}`).toString('base64');
	const url = new URL(base + path.replace('{accountId}', accountId ?? ''));
	url.search = query.toString();
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: {
					Authorization: `Basic ${auth}`,
					Accept: 'application/json',
					...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
				},
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			throw new Error('YouCanBookMe connection failed.');
		}
		const raw = await response.text().catch(() => undefined);
		const data = decode(raw ?? '');
		if (response.ok) {
			if (raw === undefined)
				throw new Error('Could not read the YouCanBookMe response.');
			const value =
				data === undefined || !links
					? data
					: { data, ...getLinks(response.headers.get('Link'), url) };
			return {
				status: response.status,
				value: maskYouCanBookMeOutput(value, [token, auth]),
			};
		}
		const hint = response.headers.get('Retry-After');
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
		const info =
			data !== null && typeof data === 'object'
				? (data as Record<string, unknown>)
				: {};
		const scrub = errorRedactor([token, auth, user], values);
		const errors = Array.isArray(info.errors) ? info.errors : [];
		const detail = errors.slice(0, 20).flatMap((value: unknown) => {
			if (typeof value !== 'object' || !value) return [];
			const row = value as Record<string, unknown>;
			return [row.defaultMessage ?? row.message];
		});
		const messages = [info.reason, info.message, info.errorCode, ...detail]
			.filter((value): value is string => typeof value === 'string')
			.map((value) => scrub(value).slice(0, 700));
		throw new ApiError(
			{ method, url: 'YouCanBookMe API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: base,
				body: { messages },
			},
			`YouCanBookMe HTTP ${response.status}${messages.length ? `: ${messages.join('; ')}` : ''}`,
			retry === undefined ? undefined : { retryAfter: retry },
		);
	}
}
