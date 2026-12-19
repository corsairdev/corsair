import { ApiError } from 'corsair/http';

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function read(url: URL, init: RequestInit = {}): Promise<unknown> {
	const base = url.origin,
		method = init.method === 'POST' ? 'POST' : 'GET';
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
			return read(next);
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
	return read(url);
}
