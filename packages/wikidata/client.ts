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
				'User-Agent': 'Corsair-Wikidata/0.1 (https://corsair.dev)',
				...init.headers,
			},
			signal: AbortSignal.timeout(20000),
			redirect: 'manual',
			credentials: 'omit',
		});
	} catch {
		throw new Error('Could not reach Wikidata');
	}
	if (res.status === 307 && url.pathname.includes('_with_language_fallback/')) {
		// Wikibase redirects to the chosen language. Follow only the matching
		// resource on the same host and never accept credentials or query strings.
		const location = res.headers.get('location');
		const next = location ? new URL(location, url) : null;
		const expected = url.pathname.replace(
			/_with_language_fallback\/[^/]+$/,
			'/',
		);
		if (
			next &&
			next.origin === url.origin &&
			!next.username &&
			!next.password &&
			!next.search &&
			!next.hash &&
			next.pathname.startsWith(expected) &&
			/^[a-z0-9-]{2,40}$/.test(next.pathname.slice(expected.length))
		) {
			void res.body?.cancel().catch(() => {});
			return send(next);
		}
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
			'Wikidata returned HTTP ' + status,
			{ retryAfter: retryDelay(res.headers.get('retry-after')) },
		);
	}
	const reader = res.body?.getReader();
	if (!reader) throw new Error('Missing Wikidata response');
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
		throw new Error('Invalid or oversized Wikidata response');
	}
}

export async function request(
	path: string,
	query: Record<string, string | number | undefined> = {},
) {
	const url = new URL('https://www.wikidata.org/w/rest.php/' + path);
	for (const [k, v] of Object.entries(query))
		if (v !== undefined) url.searchParams.set(k, String(v));
	return send(url);
}

import { AuthMissingError } from 'corsair/core';
import { z } from 'zod';

function auth(key: string) {
	if (!key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('wikidata', 'api_key');
	return { Authorization: 'Bearer ' + key };
}
export async function me(key: string) {
	const url = new URL(
		'https://www.wikidata.org/w/api.php?action=query&meta=userinfo&assert=user&format=json&formatversion=2',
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

export function edit(
	key: string,
	path: string,
	method: 'POST' | 'PUT' | 'DELETE' | 'PATCH',
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	body: unknown,
	revision?: number,
) {
	const headers: Record<string, string> = {
		...auth(key),
		'Content-Type': 'application/json',
	};
	if (revision !== undefined) headers['If-Match'] = '"' + revision + '"';
	return send(
		new URL('https://www.wikidata.org/w/rest.php/wikibase/v1/' + path),
		{ method, headers, body: JSON.stringify(body) },
	);
}

export async function entityRevision(id: string) {
	const url = new URL(
		'https://www.wikidata.org/w/api.php?action=wbgetentities&props=info&format=json&ids=' +
			id,
	);
	const r = z
		.object({
			entities: z.record(
				z.string(),
				z.object({ lastrevid: z.number().int().positive() }),
			),
		})
		.safeParse(await send(url));
	const revision = r.success ? r.data.entities[id]?.lastrevid : undefined;
	if (!revision) throw new Error('No revision for this entity');
	return { id, revision };
}
