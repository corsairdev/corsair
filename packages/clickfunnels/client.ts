import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { errorRedactor, maskClickFunnelsOutput } from './privacy';

export type Method = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
export const transport = z.object({
	token: z.string().regex(/^[\x21-\x7e]+$/),
	subdomain: z.string().optional(),
});
export const workspaceSubdomain = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

function decode(text: string): unknown {
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return text;
	}
}

function record(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

export async function requestClickFunnels(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	method: Method,
	path: string,
	query: URLSearchParams,
	headers: Headers,
	body: unknown,
	sent: Record<string, unknown>,
	account: boolean,
) {
	const auth = transport.safeParse(decode(ctx.key));
	if (!auth.success) throw new Error('Invalid ClickFunnels credentials.');
	let { token } = auth.data;
	const subdomain = account ? 'accounts' : auth.data.subdomain;
	if (!subdomain || !workspaceSubdomain.test(subdomain))
		throw new Error('Set a valid ClickFunnels workspace subdomain.');
	const base = `https://${subdomain}.myclickfunnels.com/api/v2`;
	const url = new URL(base + path);
	url.search = query.toString();
	headers.set('Accept', 'application/json');
	// ClickFunnels requires an application-specific User-Agent.
	headers.set('User-Agent', 'Corsair-ClickFunnels');
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	let waited = 0;
	let refreshed = false;
	for (let attempt = 0; ; attempt++) {
		headers.set('Authorization', `Bearer ${token}`);
		let response: Response;
		try {
			response = await fetch(url, {
				method,
				headers: new Headers(headers),
				body: body === undefined ? undefined : JSON.stringify(body),
				redirect: 'manual',
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			throw new Error('ClickFunnels connection failed.');
		}
		if (
			response.status === 401 &&
			method === 'GET' &&
			!refreshed &&
			ctx._refreshAuth
		) {
			token = transport.shape.token.parse(await ctx._refreshAuth());
			refreshed = true;
			continue;
		}
		const raw = await response.text().catch(() => undefined);
		const data = decode(raw ?? '');
		if (response.ok) {
			if (raw === undefined)
				throw new Error('Could not read the ClickFunnels response.');
			return {
				status: response.status,
				value: maskClickFunnelsOutput(data, [auth.data.token, token]),
				nextCursor: response.headers.get('Pagination-Next') || undefined,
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
		const scrub = errorRedactor([auth.data.token, token], sent);
		const info = record(data);
		const errors = record(info.errors);
		const issues = Object.entries(errors)
			.slice(0, 20)
			.flatMap(([field, details]) => {
				const label = scrub(field).slice(0, 100);
				return (Array.isArray(details) ? details : [details])
					.filter((detail): detail is string => typeof detail === 'string')
					.slice(0, 10)
					.map((detail) => `${label}: ${scrub(detail).slice(0, 512)}`);
			});
		const messages = [info.error, info.message, ...issues]
			.filter((message): message is string => typeof message === 'string')
			.map((message) => scrub(message).slice(0, 1024));
		throw new ApiError(
			{ method, url: 'ClickFunnels API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: base,
				body: { messages },
			},
			`ClickFunnels HTTP ${response.status}${messages.length ? `: ${messages.join('; ')}` : ''}`,
			retry === undefined ? undefined : { retryAfter: retry },
		);
	}
}
