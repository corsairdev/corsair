import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { mbid } from './endpoints/account';

type Parameter =
	| string
	| number
	| boolean
	| readonly string[]
	| readonly number[]
	| undefined;
type Query = Record<string, Parameter>;
export type Request =
	| { path: string; query?: Query; authenticated?: boolean; method?: 'GET' }
	| {
			path: 'rating' | 'tag';
			query: { client: string };
			authenticated: true;
			method: 'POST';
			xml: string;
	  }
	| {
			path: string;
			query: { client: string };
			authenticated: true;
			method: 'PUT' | 'DELETE';
	  };
async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return '';
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > 32 * 1024 * 1024) {
			await reader.cancel();
			throw new Error('MusicBrainz response too large');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

// MusicBrainz permits one request per second from the application, even
// when multiple accounts or requests share this process.
let available = 0;
let tail = Promise.resolve();
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export function request(key: string, options: Request): Promise<unknown> {
	if (options.authenticated && (!key || !/^[A-Za-z0-9._~+/=-]+$/.test(key)))
		throw new AuthMissingError('musicbrainz', 'api_key');
	// A queued mutation must never start after its caller has timed out.
	// Keep the slot through response consumption for requests already in flight.
	const deadline = performance.now() + 30_000;
	const expired = () =>
		new Error('MusicBrainz queue deadline exceeded before sending');
	return new Promise((resolve, reject) => {
		// Once the timer fires the caller has lost its slot, even if the
		// system clock moves back before the preceding request finishes.
		let timedOut = false;
		const timer = setTimeout(() => {
			timedOut = true;
			reject(expired());
		}, 30_000);
		tail = tail.then(async () => {
			try {
				if (timedOut || available >= deadline) throw expired();
				const delay = available - performance.now();
				if (delay > 0)
					await new Promise<void>((wake) => setTimeout(wake, Math.ceil(delay)));
				if (timedOut || performance.now() >= deadline) throw expired();
				clearTimeout(timer);
				resolve(await send(options.authenticated ? key : '', options));
			} catch (error) {
				clearTimeout(timer);
				reject(error);
			}
		});
	});
}
// Merged entities redirect to a new MBID of the same type. Only reuse the
// validated identifier. Rebuild the URL and query from the original request.
function mergedPath(url: URL, location: string | null) {
	if (!location || !URL.canParse(location, url.href)) return;
	const target = new URL(location, url);
	const [, , , resource, id, ...trailing] = url.pathname.split('/');
	if (!resource || trailing.length || !mbid.safeParse(id).success) return;
	const prefix = '/ws/2/' + resource + '/';
	if (
		target.origin !== url.origin ||
		target.username ||
		target.password ||
		target.hash ||
		!target.pathname.startsWith(prefix)
	)
		return;
	const next = target.pathname.slice(prefix.length);
	if (next !== id && mbid.safeParse(next).success) return resource + '/' + next;
}
async function send(
	key: string,
	options: Request,
	allowMerge = true,
): Promise<unknown> {
	const delay = allowMerge ? 0 : available - performance.now();
	if (delay > 0)
		await new Promise((resolve) => setTimeout(resolve, Math.ceil(delay)));
	available = performance.now() + 1100;
	const { path, query } = options;
	const method = options.method ?? 'GET';
	const profile = options.authenticated && path === 'oauth2/userinfo';
	const url = new URL(
		profile
			? 'https://musicbrainz.org/oauth2/userinfo'
			: 'https://musicbrainz.org/ws/2/' + path,
	);
	const headers: Record<string, string> = {
		'User-Agent': 'Corsair-MusicBrainz/0.1.0 (https://corsair.dev)',
		Accept: 'application/json',
	};
	if (key) headers.Authorization = 'Bearer ' + key;
	if (options.method === 'POST')
		headers['Content-Type'] = 'application/xml; charset=UTF-8';
	// Writes accept the client query parameter and negotiate JSON via Accept.
	if (method === 'GET' && !profile) url.searchParams.set('fmt', 'json');
	for (const [name, param] of Object.entries(query ?? {})) {
		if (param === undefined) continue;
		if (Array.isArray(param)) {
			if (name === 'resource') {
				for (const entry of param) url.searchParams.append(name, String(entry));
			} else url.searchParams.set(name, param.join(name === 'inc' ? ' ' : '|'));
		} else url.searchParams.set(name, String(param));
	}

	try {
		const res = await fetch(url.toString(), {
			headers,
			method,
			body: options.method === 'POST' ? options.xml : undefined,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(45000),
		});
		if (!res.ok) {
			await res.body?.cancel().catch(() => {});
			if (
				res.status === 301 &&
				allowMerge &&
				!options.authenticated &&
				method === 'GET'
			) {
				const merged = mergedPath(url, res.headers.get('location'));
				if (merged) return send('', { path: merged, query }, false);
			}
			const retry = res.headers.get('Retry-After');
			const delay =
				retry === null
					? undefined
					: /^\d+$/.test(retry)
						? Number(retry) * 1000
						: Date.parse(retry) - Date.now();
			const retryAfter =
				delay !== undefined && Number.isFinite(delay)
					? Math.max(0, delay)
					: undefined;
			const status = res.status;

			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					ok: false,
					status,
					statusText: 'Request failed',
					body: undefined,
				},
				'MusicBrainz request failed (' +
					status +
					').' +
					(status >= 500 && method !== 'GET'
						? ' Check the account before resubmitting.'
						: ''),
				{ retryAfter },
			);
		}

		const raw = await read(res);
		return { result: JSON.parse(raw) };
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			method === 'GET'
				? 'Invalid MusicBrainz response. Check the requested resource and response format.'
				: 'Invalid MusicBrainz response. Check the account before resubmitting.',
		);
	}
}
