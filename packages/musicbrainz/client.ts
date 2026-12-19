import { ApiError } from 'corsair/http';

type Parameter =
	| string
	| number
	| boolean
	| readonly string[]
	| readonly number[]
	| undefined;
export type Request = {
	path: string;

	query?: Record<string, Parameter>;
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
export function request(_key: string, options: Request): Promise<unknown> {
	const result = tail.then(async () => {
		const delay = available - Date.now();
		if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));
		available = Date.now() + 1100;
		return send(options);
	});
	tail = result.then(
		() => undefined,
		() => undefined,
	);
	return result;
}
async function send(options: Request): Promise<unknown> {
	const { path, query } = options;
	const method = 'GET';

	const url = new URL('https://musicbrainz.org/ws/2/' + path);
	const headers: Record<string, string> = {
		'User-Agent': 'Corsair-MusicBrainz/0.1.0 (https://corsair.dev)',
		Accept: 'application/json',
	};
	url.searchParams.set('fmt', 'json');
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
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(45000),
		});
		if (!res.ok) {
			await res.body?.cancel().catch(() => {});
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
				'MusicBrainz request failed (' + status + ').',
				{ retryAfter },
			);
		}

		const raw = await read(res);
		return { result: JSON.parse(raw) };
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid MusicBrainz response. Check the requested resource and response format.',
		);
	}
}
