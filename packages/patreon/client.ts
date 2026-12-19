import { ApiError } from 'corsair/http';
import { z } from 'zod';

type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE';
export type Options = {
	method?: Method;
	query?: URLSearchParams;
	body?: object;
};

const limits = z.object({
	errors: z.array(
		z.object({
			retry_after_seconds: z.union([z.number(), z.string()]).optional(),
		}),
	),
});

async function retryDelay(response: Response) {
	const after = response.headers.get('retry-after')?.trim();
	if (after) {
		const wait = Number.isFinite(Number(after))
			? Number(after) * 1000
			: Date.parse(after) - Date.now();
		if (Number.isFinite(wait)) return Math.max(0, wait);
	}
	if (response.status !== 429) return;
	try {
		const limit = limits.safeParse(await json(response, 16384));
		const seconds = Number(limit.data?.errors[0]?.retry_after_seconds);
		if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
	} catch {
		// A non-JSON quota page is still a 429.
	}
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
async function json(response: Response, limit: number): Promise<unknown> {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Patreon response');
	const chunks: Uint8Array[] = [];
	let size = 0;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			throw new Error('Patreon response too large');
		}
		chunks.push(value);
	}
	return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

/** Only the calling operation knows the shape of the JSON document. */
export async function call(
	key: string,
	path: string,
	{ method = 'GET', query, body }: Options = {},
): Promise<unknown> {
	if (!key || !/^[!-~]+$/.test(key)) throw new Error('Missing Patreon token');
	const url = new URL('https://www.patreon.com/api/oauth2/v2/' + path);
	if (query) url.search = query.toString();
	try {
		const response = await fetch(url.toString(), {
			method,
			headers: {
				'User-Agent': 'Corsair - Patreon integration (https://corsair.dev)',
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
			const wait = await retryDelay(response);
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
				'Patreon request failed (' + response.status + ').',
				{ retryAfter: wait },
			);
		}
		if (method === 'DELETE' && response.status === 204) return { status: 204 };
		return await json(response, 32 * 1024 * 1024);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Patreon did not return a valid response. Check the account before resubmitting a change.',
		);
	}
}
