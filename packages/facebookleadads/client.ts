import { ApiError } from 'corsair/http';

type Options = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	query?: Record<string, string | number | boolean | undefined>;
	body?: object;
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
async function json(response: Response): Promise<unknown> {
	const reader = response.body?.getReader();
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
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export async function call(
	key: string,
	path: string,
	{ method = 'GET', query, body }: Options = {},
): Promise<unknown> {
	if (!key || !/^[!-~]+$/.test(key))
		throw new Error('Missing Facebook Lead Ads credentials');
	try {
		const url = new URL('https://graph.facebook.com/v27.0/' + path);
		for (const [k, v] of Object.entries(query ?? {}))
			if (v !== undefined) url.searchParams.set(k, String(v));
		const response = await fetch(url.toString(), {
			method,
			headers: {
				Authorization: 'Bearer ' + key,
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
				'Facebook Lead Ads request failed (' + response.status + ').',
				{ retryAfter: retryAfter(response) },
			);
		}

		return await json(response);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid Facebook Lead Ads response. Check the account before resubmitting a change.',
		);
	}
}
