import { ApiError } from 'corsair/http';

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function send(
	url: URL,
	init: RequestInit & {
		method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	} = {},
): Promise<unknown> {
	const base = url.origin,
		method = init.method ?? 'GET';
	let res: Response;
	try {
		res = await fetch(url.toString(), {
			...init,
			method,
			headers: {
				Accept: 'application/json',
				'User-Agent': 'Corsair-Wikipedia/0.1 (https://corsair.dev)',
				...init.headers,
			},
			signal: AbortSignal.timeout(20000),
			redirect: 'manual',
			credentials: 'omit',
		});
	} catch {
		throw new Error('Could not reach Wikipedia');
	}
	const status = res.status;
	if (!res.ok) {
		void res.body?.cancel().catch(() => {});
		throw new ApiError(
			{ url: base, method },
			{
				url: base,
				status,
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'Wikipedia returned HTTP ' + status,
			{ retryAfter: retryDelay(res.headers.get('retry-after')) },
		);
	}
	const reader = res.body?.getReader();
	if (!reader) throw new Error('Missing Wikipedia response');
	const chunks: Uint8Array[] = [];
	let length = 0;
	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			length += value.byteLength;
			if (length > 8 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Size limit');
			}
			chunks.push(value);
		}
		// Keep the decoded value untrusted until its schema succeeds.
		return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
	} catch {
		throw new Error('Invalid or oversized Wikipedia response');
	}
}

type Param = string | number | undefined;
export async function request(
	lang: string | undefined,
	params: Record<string, Param>,
	cursor?: Record<string, Param>,
) {
	const url = new URL('https://' + (lang ?? 'en') + '.wikipedia.org/w/api.php');
	const data = { format: 'json', formatversion: 2, action: 'query', ...params };
	for (const [key, value] of Object.entries(data))
		if (value !== undefined) url.searchParams.set(key, String(value));
	for (const [key, value] of Object.entries(cursor ?? {})) {
		// Only provider pagination parameters can override a prior page boundary.
		if (!/^(continue|[a-z]+(continue|offset|from|start|startid))$/.test(key))
			throw new Error('Invalid Wikipedia continuation');
		if (value !== undefined) url.searchParams.set(key, String(value));
	}
	const r = await send(url);
	if (r && typeof r === 'object' && ('error' in r || 'errors' in r))
		throw new Error('Wikipedia rejected the query');
	return r;
}

import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

function auth(key: string) {
	if (!key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('wikipedia', 'api_key');
	return { Authorization: 'Bearer ' + key };
}
export async function me(key: string, lang = 'en') {
	const url = new URL(
		'https://' +
			lang +
			'.wikipedia.org/w/api.php?action=query&meta=userinfo&assert=user&format=json&formatversion=2',
	);
	const user = z
		.object({
			query: z.object({
				userinfo: z.object({
					id: z.number().int().positive(),
					name: z.string().min(1),
				}),
			}),
		})
		.safeParse(await send(url, { headers: auth(key) }));
	if (!user.success) throw new Error('Could not verify the Wikimedia account');
	return user.data.query.userinfo;
}

// Fetch the token for the selected edition immediately before each change. Never
// retain it across calls or include it in a URL, error or endpoint response.
export async function change(
	key: string,
	lang: string | undefined,
	params: Record<string, string | number | undefined>,
) {
	const headers = auth(key);
	const endpoint = 'https://' + (lang ?? 'en') + '.wikipedia.org/w/api.php';
	const type = params.action === 'watch' ? 'watch' : 'csrf';
	const url = new URL(
		endpoint +
			'?action=query&meta=tokens&assert=user&format=json&formatversion=2&type=' +
			type,
	);
	const result = z
		.object({ query: z.object({ tokens: z.record(z.string(), z.string()) }) })
		.safeParse(await send(url, { headers }));
	const token = result.success
		? result.data.query.tokens[type + 'token']
		: null;
	// MediaWiki may return its two-character token for OAuth sessions.
	// Both requests require the authenticated user via assert=user.
	if (!token) throw new Error('Unable to obtain a Wikimedia edit token');
	const form = new URLSearchParams({
		format: 'json',
		formatversion: '2',
		assert: 'user',
		maxlag: '5',
	});
	for (const [name, value] of Object.entries(params))
		if (value !== undefined) form.set(name, String(value));
	form.set('token', token);
	const response = await send(new URL(endpoint), {
		method: 'POST',
		headers,
		body: form,
	});
	if (
		response &&
		typeof response === 'object' &&
		('error' in response || 'errors' in response)
	)
		throw new Error('Wikipedia rejected the change');
	return response;
}
