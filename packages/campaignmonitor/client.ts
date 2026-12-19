import { ApiError } from 'corsair/http';

type Options = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	query?: Record<string, string | number | boolean | undefined>;
	body?: object;
	empty?: boolean;
};
function retryAfter(response: Response) {
	const value = response.headers.get('Retry-After')?.trim();
	if (!value) return;
	const delay = Number.isFinite(Number(value))
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	if (Number.isFinite(delay)) return Math.max(0, delay);
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function json(response: Response, empty?: boolean): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader && empty && [200, 204].includes(response.status))
		return { status: response.status };
	if (!reader) throw new Error('Missing response body');
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > 32 * 1024 * 1024) {
			await reader.cancel();
			throw new Error('Response too large');
		}
		chunks.push(value);
	}
	if (empty) {
		if (size === 0 && [200, 204].includes(response.status))
			return { status: response.status };
		throw new Error('Unexpected response body');
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export async function call(
	key: string,
	path: string,
	{ method = 'GET', query, body, empty }: Options = {},
): Promise<unknown> {
	if (!key || !/^(?:Basic )?[!-~]+$/.test(key))
		throw new Error('Missing Campaign Monitor credentials');
	try {
		const url = new URL('https://api.createsend.com/api/v3.3/' + path);
		for (const [k, v] of Object.entries(query ?? {}))
			if (v !== undefined) url.searchParams.set(k, String(v));
		const response = await fetch(url.toString(), {
			method,
			headers: {
				Authorization: key.startsWith('Basic ') ? key : 'Bearer ' + key,
				Accept: 'application/json',
				...(body ? { 'Content-Type': 'application/json' } : {}),
			},
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body: body ? JSON.stringify(body) : undefined,
		});
		if (!response.ok) {
			await response.body?.cancel().catch(() => {});
			// Neither the request URL nor the provider's text is safe to expose.
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: response.status,
					statusText: 'Request failed',
					ok: false,
					body: undefined,
				},
				'Campaign Monitor request failed (' + response.status + ').',
				{ retryAfter: retryAfter(response) },
			);
		}

		return await json(response, empty);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid Campaign Monitor response. Check the account before resubmitting a change.',
		);
	}
}
