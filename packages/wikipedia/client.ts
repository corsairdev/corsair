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
	const r = await read(url);
	if (r && typeof r === 'object' && ('error' in r || 'errors' in r))
		throw new Error('Wikipedia rejected the query');
	return r;
}
