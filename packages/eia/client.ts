import { ApiError } from 'corsair/http';
import { explain, isBadKey } from './errors';

type QueryValue = string | number | boolean | string[] | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
};

const base = 'https://api.eia.gov';
const maxBytes = 32 * 1024 * 1024;

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+(?:\.\d+)?$/.test(value)
		? Math.ceil(Number(value) * 1000)
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

async function read(response: Response) {
	const reader = response.body?.getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > maxBytes) {
			void reader.cancel().catch(() => {});
			throw new RangeError(
				'The EIA Open Data reply is larger than 32 MB. Lower limit, or add filters.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(
	{ path, query = {} }: Request,
	key: string,
): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		for (const one of Array.isArray(value) ? value : [value])
			if (one !== undefined) url.searchParams.append(name, String(one));
	// EIA reads the key only here, not in a header. The address never leaves this function.
	url.searchParams.set('api_key', key);
	const method = 'GET';
	const signal = AbortSignal.timeout(60_000);
	let response: Response;
	let text: string;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Accept: 'application/json',
				'User-Agent': 'Corsair-EIA/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal,
		});
		// EIA repeats the key in its replies.
		text = (await read(response)).toString('utf8').replaceAll(key, '***');
	} catch (error) {
		if (error instanceof RangeError) throw error;
		if (signal.aborted)
			throw new Error(
				'EIA Open Data did not answer within 60 seconds. Add facets, a shorter time or a lower limit.',
			);
		throw new Error('Could not reach EIA Open Data. Try again in a moment.');
	}
	if (!response.ok) {
		// A wrong key gets a 403. A 401 is what tells Corsair that the key is at fault.
		const status = isBadKey(text) ? 401 : response.status;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`EIA Open Data answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	// EIA does not say what form its warnings have.
	let reply: { response?: object; warnings?: unknown; apiVersion?: string };
	try {
		reply = JSON.parse(text);
	} catch {
		throw new Error('EIA Open Data sent a reply that is not valid JSON.');
	}
	// The rest of the reply repeats the request.
	if (!reply?.response) return undefined;
	const { response: found, warnings, apiVersion } = reply;
	// Older versions of the API put the warnings inside.
	return { ...(warnings !== undefined && { warnings }), ...found, apiVersion };
}
