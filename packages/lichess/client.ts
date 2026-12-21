import { AuthMissingError } from 'corsair/core';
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
	method?: 'GET' | 'PUT' | 'POST' | 'DELETE' | 'PATCH';
	query?: Record<string, Parameter>;
	body?: { message?: string };
	auth?: boolean;
	ndjson?: boolean;
	v3?: boolean;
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
			throw new Error('Lichess response too large');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

// The rate limit applies across accounts. Serialize through body consumption.
let tail = Promise.resolve();
let cooldownUntil = 0;
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export function request(key: string, options: Request): Promise<unknown> {
	// Check at dequeue time so even calls queued before a 429 observe the pause.
	const response = tail.then(async () => {
		let remaining = cooldownUntil - Date.now();
		while (remaining > 0) {
			// Longer delays overflow Node's signed 32-bit timer interval.
			await new Promise((resolve) =>
				setTimeout(resolve, Math.min(remaining, 2_147_483_647)),
			);
			remaining = cooldownUntil - Date.now();
		}
		return send(key, options);
	});
	tail = response.then(
		() => undefined,
		() => undefined,
	);
	return response;
}
async function send(key: string, options: Request): Promise<unknown> {
	const { method = 'GET', path, query, body } = options;
	const url = new URL('https://lichess.org/' + path);
	const headers: Record<string, string> = {
		'User-Agent': 'Corsair Lichess/1.0 (https://corsair.dev)',
		Accept: 'application/json',
	};
	if (!key && (method !== 'GET' || options.auth))
		throw new AuthMissingError('lichess', 'api_key');
	if (key) headers.Authorization = 'Bearer ' + key;
	if (options.ndjson) headers.Accept = 'application/x-ndjson';
	if (options.v3) headers.Accept = 'application/vnd.lichess.v3+json';
	for (const [name, param] of Object.entries(query ?? {})) {
		if (param === undefined) continue;
		url.searchParams.set(name, String(param));
	}
	if (body) headers['Content-Type'] = 'application/x-www-form-urlencoded';
	try {
		const res = await fetch(url.toString(), {
			headers,
			method,
			body: body?.message
				? new URLSearchParams({ message: body.message }).toString()
				: undefined,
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
			if (status === 429)
				cooldownUntil = Date.now() + Math.max(60_000, retryAfter ?? 0);

			throw new ApiError(
				{ url: '/', method },
				{
					url: '/',
					ok: false,
					status,
					statusText: 'Request failed',
					body: undefined,
				},
				'Lichess request failed (' + status + ').',
				{ retryAfter: retryAfter ?? (status === 429 ? 60000 : undefined) },
			);
		}

		const raw = await read(res);
		if (options.ndjson) {
			const lines = raw.split(/\r?\n/).filter((line) => line.trim().length > 0);
			return { result: lines.map((line) => JSON.parse(line)) };
		}
		return { result: JSON.parse(raw) };
	} catch (error) {
		if (error instanceof ApiError) throw error;
		throw new Error(
			'Invalid Lichess response. Verify the result before retrying a change.',
		);
	}
}
