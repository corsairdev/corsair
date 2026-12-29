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
			throw new Error('Trakt response too large');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

function pagination(headers: Headers) {
	const values: Partial<
		Record<'page' | 'limit' | 'pageCount' | 'itemCount', number>
	> = {};
	for (const [header, field] of [
		['Page', 'page'],
		['Limit', 'limit'],
		['Page-Count', 'pageCount'],
		['Item-Count', 'itemCount'],
	] as const) {
		const raw = headers.get('X-Pagination-' + header);
		if (raw && /^\d+$/.test(raw) && Number.isSafeInteger(Number(raw)))
			values[field] = Number(raw);
	}
	return values;
}

// Never include a malformed hook override (which may be a token) in parse errors.
function credentials(key: string) {
	// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
	let value: unknown;
	try {
		value = JSON.parse(key);
	} catch {
		throw new AuthMissingError('trakt', 'api_key');
	}
	if (
		!value ||
		typeof value !== 'object' ||
		!('client' in value) ||
		typeof value.client !== 'string' ||
		!/^[!-~]+$/.test(value.client)
	)
		throw new AuthMissingError('trakt', 'api_key');
	const token = 'token' in value ? value.token : undefined;
	if (token != null && (typeof token !== 'string' || !/^[!-~]+$/.test(token)))
		throw new AuthMissingError('trakt', 'user_token');
	return { client: value.client, token };
}
export async function request(key: string, options: Request): Promise<unknown> {
	const { method = 'GET', path, query, body } = options;
	const url = new URL('https://api.trakt.tv/' + path);
	const headers: Record<string, string> = {
		'User-Agent': 'Corsair Trakt/1.0 (https://corsair.dev)',
		Accept: 'application/json',
	};
	if (!key) throw new AuthMissingError('trakt', 'api_key');
	const { client, token } = credentials(key);
	if (!token && (options.auth || method !== 'GET'))
		throw new AuthMissingError('trakt', 'oauth_2');
	headers['trakt-api-version'] = '2';
	headers['trakt-api-key'] = client;
	if (token) headers.Authorization = 'Bearer ' + token;
	headers['Content-Type'] = 'application/json';
	for (const [name, param] of Object.entries(query ?? {})) {
		if (param === undefined) continue;
		url.searchParams.set(name, String(param));
	}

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
				'Trakt request failed (' + status + ').',
				{ retryAfter },
			);
		}
		const meta = pagination(res.headers);
		if (res.status === 204 && options.allowEmpty)
			return { result: { status: 204 }, ...meta };
		const raw = await read(res);
		return { result: JSON.parse(raw), ...meta };
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid Trakt response. Verify the result before retrying a change.',
		);
	}
}
