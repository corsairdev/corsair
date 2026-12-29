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
	authType: 'oauth_2' | 'managed' = 'oauth_2',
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
			if (res.status === 401 && authType === 'oauth_2')
				throw new AuthMissingError(
					'intervalsicu',
					'oauth_2',
					'Intervals.icu authorization expired. Reconnect the athlete account.',
					{ connectUrl: null, tenantId: null, reason: 'revoked' },
				);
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
		if (download) {
			const fallback = path.endsWith('/download-fit-files')
				? 'activities.zip'
				: path.endsWith('/fit-file')
					? 'activity.fit'
					: path.endsWith('/gpx-file')
						? 'activity.gpx'
						: path.split('/').pop();
			const supplied = res.headers
				.get('content-disposition')
				?.match(/\bfilename="?([^";/\\\r\n]+)"?/i)?.[1];
			const filename =
				supplied ?? (fallback?.includes('.') ? fallback : undefined);
			const ext = filename?.split('.').pop()?.toLowerCase();
			const mime: Record<string, string> = {
				csv: 'text/csv',
				zip: 'application/zip',
				zwo: 'application/xml',
				erg: 'text/plain',
				mrc: 'text/plain',
				gpx: 'application/gpx+xml',
			};
			const type = res.headers.get('content-type')?.split(';')[0];
			return toFileOutput(
				bytes,
				type && type !== 'application/octet-stream'
					? type
					: (mime[ext ?? ''] ?? 'application/octet-stream'),
				{ filename, maxBytes: 128 * 1024 * 1024 },
			);
		}
		if (empty && !bytes.length) return null;
		return JSON.parse(bytes.toString('utf8'));
	} catch (error) {
		if (
			error instanceof AuthMissingError ||
			error instanceof ApiError ||
			error instanceof RangeError
		)
			throw error;
		throw new Error('No valid response from Intervals.icu.' + hint);
	}
}
