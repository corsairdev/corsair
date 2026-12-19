import { ApiError } from 'corsair/http';
import { z } from 'zod';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type Options = {
	method?: Method;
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
	emptyStatus?: number,
): Promise<unknown> {
	try {
		const response = await fetch(url.toString(), {
			method,
			headers: { Accept: 'application/json', ...headers },
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body,
		});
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

export async function call(
	key: string,
	path: string,
	options: Options = {},
): Promise<unknown> {
	const { method = 'GET', query, body, emptyStatus } = options;

	if (!/^(Token|Bearer) [!-~]+$/.test(key))
		throw new Error('Invalid Housecall Pro credentials');
	const authorization = key;
	const url = new URL('https://api.housecallpro.com' + path);

	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined) continue;
		if (Array.isArray(value)) {
			for (const entry of value)
				url.searchParams.append(name + '[]', String(entry));
		} else url.searchParams.set(name, String(value));
	}
	return send(
		url,
		method,
		{
			Authorization: authorization,
			...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
		},
		body === undefined ? undefined : JSON.stringify(body),
		emptyStatus,
	);
}
