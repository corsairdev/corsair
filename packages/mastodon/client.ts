import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

type Parameter =
	| string
	| number
	| boolean
	| readonly string[]
	| readonly number[]
	| undefined;
export type Request = {
	path: string;
	method?: 'GET' | 'PUT' | 'POST' | 'DELETE' | 'PATCH';
	query?: Record<string, Parameter>;
	body?: object;
	auth?: boolean;
	idempotencyKey?: string;
};
async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > 32 * 1024 * 1024) {
			await reader.cancel();
			throw new Error('Mastodon response too large');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

// Only return cursors. Never follow URLs from a remote Link header.
function cursors(link: string | null) {
	const out: {
		nextMaxId?: string;
		previousMinId?: string;
		previousSinceId?: string;
	} = {};
	for (const [, href, dir] of link?.matchAll(
		/<([^>]+)>\s*;\s*rel="?(next|prev)"?/g,
	) ?? []) {
		if (!href || !URL.canParse(href)) continue;
		const target = new URL(href);
		if (target.origin !== 'https://mastodon.social') continue;
		const max = target.searchParams.get('max_id'),
			min = target.searchParams.get('min_id'),
			since = target.searchParams.get('since_id');
		if (dir === 'next' && max && /^\d+$/.test(max)) out.nextMaxId = max;
		if (dir === 'prev' && min && /^\d+$/.test(min)) out.previousMinId = min;
		if (dir === 'prev' && since && /^\d+$/.test(since))
			out.previousSinceId = since;
	}
	return out;
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function request(key: string, options: Request): Promise<unknown> {
	const { method = 'GET', path, query, body } = options;
	const url = new URL('https://mastodon.social/api/' + path);
	const headers: Record<string, string> = {
		'User-Agent': 'Corsair Mastodon/1.0 (https://corsair.dev)',
		Accept: 'application/json',
	};
	if (!key && (method !== 'GET' || options.auth))
		throw new AuthMissingError('mastodon', 'api_key');
	if (key) headers.Authorization = 'Bearer ' + key;
	if (options.idempotencyKey)
		headers['Idempotency-Key'] = options.idempotencyKey;
	for (const [name, param] of Object.entries(query ?? {})) {
		if (param === undefined) continue;
		if (Array.isArray(param))
			for (const value of param)
				url.searchParams.append(name + '[]', String(value));
		else url.searchParams.set(name, String(param));
	}
	if (body) headers['Content-Type'] = 'application/json';
	try {
		const res = await fetch(url.toString(), {
			headers,
			method,
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(45000),
		});
		if (!res.ok) {
			await res.body?.cancel().catch(() => {});
			const retry = res.headers.get('Retry-After');
			const delay =
				retry === null
					? undefined
					: /^\d+$/.test(retry)
						? Number(retry) * 1000
						: Date.parse(retry) - Date.now();
			const retryAfter =
				delay !== undefined && Number.isFinite(delay)
					? Math.max(0, delay)
					: undefined;
			const status = res.status;

			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					ok: false,
					status,
					statusText: 'Request failed',
					body: undefined,
				},
				'Mastodon request failed (' + status + ').',
				{ retryAfter },
			);
		}

		const raw = await read(res);
		return { result: JSON.parse(raw), ...cursors(res.headers.get('Link')) };
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid Mastodon response. Verify the result before retrying a change.',
		);
	}
}
