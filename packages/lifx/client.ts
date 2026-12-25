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
	const url = new URL('https://api.lifx.com/v1/' + path);
	for (const [name, value] of Object.entries(query ?? {}))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const hint = changing ? ' Check the outcome before retrying.' : '';
	try {
		const res = await fetch(url.toString(), {
			method,
			headers: {
				Authorization: 'Bearer ' + key,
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
				'LIFX request failed (' +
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
				throw new RangeError('LIFX response too large (64 MiB).' + hint);
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		if (res.status === 202 && !bytes.length) return { accepted: true };
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (error instanceof ApiError || error instanceof RangeError) throw error;
		throw new Error('No valid response from LIFX.' + hint);
	}
}
