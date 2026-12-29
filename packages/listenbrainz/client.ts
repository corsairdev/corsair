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
	allowEmpty?: boolean;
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
			throw new Error('ListenBrainz response too large');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

function headerValue(headers: Headers, name: string) {
	const value = headers.get(name);
	return value && /^\d+$/.test(value) && Number.isSafeInteger(Number(value))
		? Number(value)
		: undefined;
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function request(key: string, options: Request): Promise<unknown> {
	const { method = 'GET', path, query, body } = options;
	const url = new URL('https://api.listenbrainz.org/1/' + path);
	const headers: Record<string, string> = {
		'User-Agent': 'Corsair ListenBrainz/1.0 (https://corsair.dev)',
		Accept: 'application/json',
	};
	if (!key && options.auth)
		throw new AuthMissingError('listenbrainz', 'api_key');
	if (key) headers.Authorization = 'Token ' + key;
	for (const [name, param] of Object.entries(query ?? {})) {
		if (param === undefined) continue;
		if (name === 'tag' && Array.isArray(param))
			for (const tag of param) url.searchParams.append(name, String(tag));
		else if (name === 'inc' && Array.isArray(param))
			url.searchParams.set(name, param.join(' '));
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
			const retry =
				res.headers.get('Retry-After') ??
				(res.status === 429 ? res.headers.get('X-RateLimit-Reset-In') : null);
			// The obsolete HTTP asctime form omits the GMT suffix. JavaScript
			// otherwise treats this date as local time on non-UTC hosts.
			const asctime =
				retry &&
				/^[A-Za-z]{3} [A-Za-z]{3} [ \d]\d \d\d:\d\d:\d\d \d{4}$/.test(retry);
			const delay =
				retry === null
					? undefined
					: /^\d+$/.test(retry)
						? Number(retry) * 1000
						: Date.parse(asctime ? retry + ' GMT' : retry) - Date.now();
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
				'ListenBrainz request failed (' + status + ').',
				{ retryAfter },
			);
		}
		const remaining = headerValue(res.headers, 'X-RateLimit-Remaining'),
			resetIn = headerValue(res.headers, 'X-RateLimit-Reset-In');
		const meta = {
			...(remaining !== undefined && { remaining }),
			...(resetIn !== undefined && { resetIn }),
		};
		if (res.status === 204 && options.allowEmpty)
			return { ...meta, result: { status: 204 } };
		const raw = await read(res);
		// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
		const result: unknown = JSON.parse(raw);
		// Token verification reports a refused credential as a successful HTTP request.
		if (
			path === 'validate-token' &&
			result &&
			typeof result === 'object' &&
			'valid' in result &&
			result.valid === false
		)
			throw new ApiError(
				{ method, url: '/' },
				{
					url: '/',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: undefined,
				},
				'Invalid ListenBrainz token.',
			);
		return { ...meta, result };
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid ListenBrainz response. Verify the result before retrying a change.',
		);
	}
}
