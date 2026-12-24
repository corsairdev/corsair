import { ApiError, downloadPublicFile, toFileOutput } from 'corsair/http';
import type { Call } from './endpoints/operation';

export const limit = 256 * 1024 * 1024;
const caution = '. Check the outcome before retrying.';
export function failure(c: Call, r: Response, status = r.status, code = '') {
	const retry = r.headers.get('retry-after');
	const delay =
		retry &&
		(/^\d+$/.test(retry)
			? Number(retry) * 1000
			: Date.parse(retry) - Date.now());
	const detail = /^[\w.:-]{1,96}$/.test(code) ? ' ' + code : '';
	const message =
		'Spreaker ' +
		c.id +
		' failed (' +
		status +
		detail +
		')' +
		(c.write && (status >= 500 || status < 400 || status === 408)
			? caution
			: '');
	return new ApiError(
		{ method: c.method as ApiError['request']['method'], url: c.id },
		{
			status,
			ok: false,
			url: c.id,
			statusText: 'Request failed',
			body: message,
		},
		message,
		{
			retryAfter:
				typeof delay === 'number' && Number.isFinite(delay)
					? Math.max(0, delay)
					: undefined,
		},
	);
}
export async function send(
	c: Call,
	url: URL,
	headers: Headers,
	body?: RequestInit['body'],
) {
	try {
		const response = await fetch(url, {
			method: c.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(120000),
		});
		if (
			(c.mode === 'file' || c.mode === 'audio') &&
			[301, 302, 303, 307, 308].includes(response.status)
		)
			return response;
		if (!response.ok) {
			const raw = await read(c, response).catch(() => null);
			let code = '';
			try {
				const data = JSON.parse(String(raw));
				const vendor =
					data?.response?.error?.code ??
					data?.error?.code ??
					data?.error_code ??
					data?.error;
				if (typeof vendor === 'string' || typeof vendor === 'number')
					code = String(vendor);
			} catch {}
			throw failure(
				c,
				response,
				code === 'invalid_token' ? 401 : response.status,
				code,
			);
		}
		return response;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		throw new Error('Spreaker connection failed' + (c.write ? caution : ''));
	}
}
export async function read(c: Call, r: Response, file?: string) {
	try {
		const max = file ? limit : 32 * 1024 * 1024;
		const chunks: Uint8Array[] = [];
		let size = 0;
		const reader = r.body?.getReader();
		while (reader) {
			const { value, done } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > max) {
				await reader.cancel().catch(() => {});
				throw new RangeError();
			}
			chunks.push(value);
		}
		const data = Buffer.concat(chunks);
		if (file)
			return toFileOutput(data, r.headers.get('content-type'), {
				filename: file,
				includeContent: true,
				maxBytes: limit,
			});
		return data.toString();
	} catch (e) {
		throw new Error(
			(e instanceof RangeError
				? 'Response too large'
				: 'Cannot read Spreaker response') + (c.write ? caution : ''),
		);
	}
}

// OAuth tokens are sent only to the API host. Storage redirects use a separate public download.
export async function authorized(
	c: Call,
	url: URL,
	headers: Headers,
	body: RequestInit['body'],
	key: string,
	refresh?: () => Promise<string>,
) {
	function attempt(token: string) {
		if (!token || /[^!-~]/.test(token))
			throw new Error('Invalid Spreaker access token');
		const h = new Headers(headers);
		h.set('authorization', 'Bearer ' + token);
		return send(c, url, h, body);
	}
	try {
		return await attempt(key);
	} catch (error) {
		if (!refresh || !(error instanceof ApiError) || error.status !== 401)
			throw error;
		return attempt(await refresh());
	}
}
export function segment(value: string | number) {
	const s = String(value);
	if (!s || s === '.' || s === '..' || /[\\/\u0000-\u001f\u007f]/.test(s))
		throw new Error('Invalid Spreaker path segment');
	return encodeURIComponent(s);
}
// Spreaker accepts a username but links to further pages by numeric user ID.
// Only that segment may differ, and only when the caller passed a username.
function samePath(original: string, next: string, template: string) {
	if (next === original) return true;
	const from = original.split('/');
	const to = next.split('/');
	const at = template.split('/').indexOf(':user_id');
	return (
		at > 0 &&
		from.length === to.length &&
		!/^\d+$/.test(from[at]!) &&
		/^\d+$/.test(to[at]!) &&
		from.every((part, i) => i === at || part === to[i])
	);
}
export function pageUrl(original: URL, value: string, template: string) {
	try {
		const next = new URL(value, original);
		if (
			next.origin === original.origin &&
			samePath(original.pathname, next.pathname, template) &&
			!next.username &&
			!next.password &&
			!next.hash &&
			!value.includes('\\')
		) {
			for (const name of ['access_token', 'oauth2_access_token'])
				next.searchParams.delete(name);
			return next;
		}
	} catch {
		/* Report only the parameter name. */
	}
	throw new Error('Invalid next_url for this operation');
}
export async function fileResponse(c: Call, r: Response, filename: string) {
	const disposition = r.headers.get('content-disposition') ?? '';
	const encoded = /filename\*=UTF-8''([^;]+)/i.exec(disposition)?.[1];
	const plain = /filename="([^"]+)"|filename=([^;]+)/i.exec(disposition);
	let name = plain?.[1] ?? plain?.[2];
	if (encoded) {
		try {
			name = decodeURIComponent(encoded);
		} catch {
			/* Use the ASCII filename. */
		}
	}
	const leaf = name?.split(/[\\/]/).at(-1)?.trim();
	if (leaf && leaf !== '.' && leaf !== '..') filename = leaf;
	if (r.ok) {
		if (
			/^(?:text\/html|application\/json)\b/i.test(
				r.headers.get('content-type') ?? '',
			) &&
			c.mode === 'audio'
		) {
			await r.body?.cancel().catch(() => {});
			throw failure(c, r);
		}
		return read(c, r, filename);
	}
	const location = r.headers.get('location');
	await r.body?.cancel().catch(() => {});
	if (!location) throw failure(c, r);
	try {
		const got = await downloadPublicFile(location, {
			maxBytes: limit,
			httpsOnly: true,
			timeoutMs: 120000,
		});
		if (
			c.mode === 'audio' &&
			/^(?:text\/html|application\/json)\b/i.test(got.contentType)
		)
			throw new Error();
		return toFileOutput(got.bytes, got.contentType, {
			filename: got.filename ?? filename,
			includeContent: true,
			maxBytes: limit,
		});
	} catch (error) {
		if (
			error instanceof Error &&
			/too large|exceeds|byte limit/i.test(error.message)
		)
			throw new Error('Response too large');
		throw new Error('Spreaker file download failed');
	}
}
