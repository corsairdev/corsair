import { ApiError } from 'corsair/http';

export type Request = {
	path: string;
	method?: 'GET' | 'PUT' | 'POST';
	query?: Record<string, string | number | undefined>;
	body?: object;
};
// Only the operation's schema can narrow the decoded JSON.
export async function request(
	key: string,
	{ path, method = 'GET', body, query }: Request,
	changing: boolean,
): Promise<unknown> {
	const url = new URL('https://openapi.api.govee.com/router/api/v1/' + path);
	for (const [name, value] of Object.entries(query ?? {}))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const hint = changing ? ' Check the outcome before retrying.' : '';
	try {
		const res = await fetch(url.toString(), {
			method,
			headers: {
				'Govee-API-Key': key,
				Accept: 'application/json',
				...(body ? { 'Content-Type': 'application/json' } : {}),
			},
			body: body ? JSON.stringify(body) : undefined,
			redirect: 'error',
			signal: AbortSignal.timeout(60000),
		});
		if (!res.ok) {
			void res.body?.cancel().catch(() => {});
			const retry = res.headers.get('retry-after');
			const retryAfter = retry
				? /^\d+$/.test(retry)
					? Number(retry) * 1000
					: Math.max(0, Date.parse(retry) - Date.now())
				: undefined;
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: res.status,
					ok: false,
					statusText: 'Request failed',
					body: undefined,
				},
				'Govee request failed (' +
					res.status +
					').' +
					(res.status >= 500 || res.status === 408 ? hint : ''),
				{ retryAfter: Number.isFinite(retryAfter) ? retryAfter : undefined },
			);
		}
		const reader = res.body?.getReader(),
			chunks: Uint8Array[] = [];
		let size = 0;
		while (reader) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.length;
			if (size > 64 * 1024 * 1024) {
				await reader.cancel();
				throw new RangeError('Govee response too large (64 MiB).' + hint);
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		const data = JSON.parse(bytes.toString('utf8'));
		if (typeof data?.code === 'number' && data.code !== 200)
			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					status: data.code,
					ok: false,
					statusText: 'Request failed',
					body: undefined,
				},
				'Govee rejected the request (' +
					data.code +
					').' +
					(data.code >= 500 || data.code === 408 ? hint : ''),
			);
		return data;
	} catch (error) {
		if (error instanceof ApiError || error instanceof RangeError) throw error;
		throw new Error('No valid response from Govee.' + hint);
	}
}
