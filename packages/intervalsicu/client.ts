import { AuthMissingError } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
export type Request = {
	path: string;
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	body?: object;
	query?: Record<string, string | number | boolean | string[] | undefined>;
	download?: boolean;
	file?: FileInput;
	empty?: boolean;
};
// The operation schema validates JSON after the response format is known.
export async function request(
	key: string,
	{ path, method, body, query, download, file, empty }: Request,
	changing: boolean,
): Promise<unknown> {
	if (!key || !/^[!-~]+$/.test(key))
		throw new AuthMissingError('intervalsicu', 'oauth_2');
	const url = new URL('https://intervals.icu' + path);
	for (const [name, value] of Object.entries(query ?? {})) {
		if (Array.isArray(value))
			for (const item of value) url.searchParams.append(name, item);
		else if (value !== undefined) url.searchParams.set(name, String(value));
	}
	const form = file ? new FormData() : undefined;
	if (file && form)
		form.append(
			'file',
			(await resolveFileInput(file, { maxBytes: 128 * 1024 * 1024 })).file,
		);
	const hint = changing ? ' Check the outcome before retrying.' : '';
	try {
		const res = await fetch(url.toString(), {
			method,
			headers: {
				Authorization: 'Bearer ' + key,
				Accept: download ? '*/*' : 'application/json',
				...(body ? { 'Content-Type': 'application/json' } : {}),
			},
			body: form ?? (body ? JSON.stringify(body) : undefined),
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
				'Intervals.icu request failed (' +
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
			if (size > 128 * 1024 * 1024) {
				await reader.cancel();
				throw new RangeError(
					'Intervals.icu response too large (128 MiB).' + hint,
				);
			}
			chunks.push(value);
		}
		const bytes = Buffer.concat(chunks);
		if (download)
			return toFileOutput(
				bytes,
				res.headers.get('content-type') ?? 'application/octet-stream',
				{ maxBytes: 128 * 1024 * 1024 },
			);
		if (empty && !bytes.length) return null;
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (error instanceof ApiError || error instanceof RangeError) throw error;
		throw new Error('No valid response from Intervals.icu.' + hint);
	}
}
