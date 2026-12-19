import { ApiError } from 'corsair/http';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type Options = {
	method?: Method;
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	query?: Record<string, unknown>;
	body?: unknown;
	emptyStatus?: number;
};
function retryDelay(response: Response) {
	const after = response.headers.get('retry-after')?.trim();
	if (!after) return;
	const wait = Number.isFinite(Number(after))
		? Number(after) * 1000
		: Date.parse(after) - Date.now();
	if (Number.isFinite(wait)) return Math.max(0, wait);
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function json(response: Response, limit: number): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Housecall Pro response');
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new Error('Housecall Pro response too large');
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

async function send(
	url: URL,
	method: Method,
	headers: Record<string, string>,
	body?: string,
): Promise<Response> {
	try {
		return await fetch(url.toString(), {
			method,
			headers: { Accept: 'application/json', ...headers },
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body,
		});
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Housecall Pro did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}

async function decode(
	response: Response,
	method: Method,
	emptyStatus?: number,
): Promise<unknown> {
	try {
		if (!response.ok) {
			const wait = retryDelay(response);
			if (!response.bodyUsed) await response.body?.cancel().catch(() => {});
			// Avoid carrying query strings, echoed request bodies and status text into logs.
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: response.status,
					statusText: 'Request failed',
					ok: false,
					body: undefined,
				},
				'Housecall Pro request failed (' + response.status + ').',
				{ retryAfter: wait },
			);
		}

		if (emptyStatus !== undefined && response.status === emptyStatus) {
			await response.body?.cancel().catch(() => {});
			return { status: response.status };
		}
		return await json(response, 32 * 1024 * 1024);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Housecall Pro did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}

export type RequestAuth = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function call(
	{ key, _refreshAuth }: RequestAuth,
	path: string,
	options: Options = {},
): Promise<unknown> {
	const { method = 'GET', query, body, emptyStatus } = options;

	if (!/^(Token|Bearer) [!-~]+$/.test(key))
		throw new Error('Invalid Housecall Pro credentials');
	const url = new URL('https://api.housecallpro.com' + path);

	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined) continue;
		if (Array.isArray(value)) {
			for (const entry of value)
				url.searchParams.append(name + '[]', String(entry));
		} else url.searchParams.set(name, String(value));
	}
	const payload = body === undefined ? undefined : JSON.stringify(body);
	const submit = (authorization: string) =>
		send(
			url,
			method,
			{
				Authorization: authorization,
				...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
			},
			payload,
		);
	let response = await submit(key);
	// Core refreshes reads. Only a refused HTTP request can be resubmitted
	// here, never an exception, timeout or malformed success response.
	if (
		method !== 'GET' &&
		response.status === 401 &&
		key.startsWith('Bearer ') &&
		_refreshAuth
	) {
		await response.body?.cancel().catch(() => {});
		const fresh = await _refreshAuth();
		if (!/^Bearer [!-~]+$/.test(fresh))
			throw new Error('Invalid Housecall Pro credentials');
		response = await submit(fresh);
	}
	return decode(response, method, emptyStatus);
}
