import { ApiError } from 'corsair/http';
import { z } from 'zod';
export type Request = {
	path: 'languages' | 'check' | 'words' | 'words/add' | 'words/delete';
	fields?: Record<string, string | number | boolean | undefined>;
};
// The same transport receives checks, languages and dictionary replies.
// Keep untrusted JSON unknown until the endpoint validates its specific schema.
export async function request(
	key: string,
	{ path, fields }: Request,
	changing: boolean,
): Promise<unknown> {
	const credentials = z
		.object({ username: z.string(), apiKey: z.string() })
		.parse(JSON.parse(key));
	const method = path === 'languages' || path === 'words' ? 'GET' : 'POST';
	const form = new URLSearchParams();
	if (path !== 'languages') {
		for (const [k, v] of Object.entries({ ...credentials, ...fields }))
			if (v !== undefined) form.set(k, String(v));
	}
	const url = new URL('https://api.languagetoolplus.com/v2/' + path);
	// The dictionary read requires both credentials in its query. Keep URLs out of errors.
	if (path === 'words') url.search = form.toString();
	const hint = changing
		? ' Check the outcome before retrying.'
		: path === 'check'
			? ' Check request usage before retrying.'
			: '';
	try {
		const res = await fetch(url.toString(), {
			method,
			headers: {
				Accept: 'application/json',
				...(method === 'POST'
					? { 'Content-Type': 'application/x-www-form-urlencoded' }
					: {}),
			},
			body: method === 'POST' ? form.toString() : undefined,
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
				'LanguageTool request failed (' +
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
				throw new RangeError(
					'LanguageTool response too large (64 MiB).' + hint,
				);
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (error instanceof ApiError || error instanceof RangeError) throw error;
		throw new Error('No valid response from LanguageTool.' + hint);
	}
}
