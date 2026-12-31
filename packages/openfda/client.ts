import { ApiError } from 'corsair/http';
import { explain, isBadKey, isNoMatch, noMatch } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
};

const base = 'https://api.fda.gov';
const maxBytes = 64 * 1024 * 1024;

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

/** The next page is only in the Link header: <https://…&search_after=…>; rel="next". */
function nextPage(link: string | null) {
	const next = link?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
	return next ? new URL(next).searchParams.get('search_after') : null;
}

async function read(response: Response) {
	const reader = response.body?.getReader();
	const decoder = new TextDecoder();
	let size = 0;
	let text = '';
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > maxBytes) {
			void reader.cancel().catch(() => {});
			throw new RangeError(
				'The openFDA reply is larger than 64 MB. Lower limit, or narrow the search.',
			);
		}
		text += decoder.decode(value, { stream: true });
	}
	return text + decoder.decode();
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(
	{ path, query = {} }: Request,
	key: string,
): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = 'GET';
	let response: Response;
	let text: string;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Accept: 'application/json',
				'User-Agent': 'Corsair-openFDA/0.1.0 (+https://corsair.dev)',
				// openFDA takes the key as a Basic user name, which keeps it out of the address.
				...(key && { Authorization: `Basic ${btoa(`${key}:`)}` }),
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		text = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach openFDA. Try again in a moment.');
	}
	if (!response.ok) {
		// openFDA answers 404 when a search is fine but nothing matches it.
		if (isNoMatch(response.status, text))
			return { results: [], search_after: null, note: noMatch };
		// A wrong key gets a 403. A 401 is what tells Corsair that the key is at fault.
		const status = isBadKey(text) ? 401 : response.status;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`openFDA answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	try {
		return {
			...JSON.parse(text),
			search_after: nextPage(response.headers.get('link')),
		};
	} catch {
		throw new Error('openFDA sent a reply that is not valid JSON.');
	}
}
