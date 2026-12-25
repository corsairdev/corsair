import { ApiError } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** Text replies are returned as they are, everything else is parsed as JSON. */
	accept?: string;
};

const base = 'https://clinicaltrials.gov/api/v2';
const maxBytes = 64 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('ClinicalTrials.gov IDs and names cannot contain a slash.');
	return encodeURIComponent(text);
}

/** The old number of a merged study answers with the address of the study it became. The format and fields stay. */
function currentStudy(url: URL, location: string | null) {
	if (!location) return undefined;
	const next = new URL(location, url);
	next.search = url.search;
	return next.origin === url.origin &&
		/^\/api\/v2\/studies\/NCT\d{8}$/.test(next.pathname)
		? next
		: undefined;
}

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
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
				'The ClinicalTrials.gov reply is larger than 64 MB. Lower page_size, or name only the fields you need in fields.',
			);
		}
		text += decoder.decode(value, { stream: true });
	}
	return text + decoder.decode();
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request({
	path,
	query = {},
	accept = 'application/json',
}: Request): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = 'GET';
	let response: Response;
	let text: string;
	try {
		const init: RequestInit = {
			method,
			headers: {
				Accept: accept,
				'User-Agent': 'Corsair-ClinicalTrials/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		};
		response = await fetch(url, init);
		const next =
			response.status === 301
				? currentStudy(url, response.headers.get('location'))
				: undefined;
		if (next) {
			await response.body?.cancel();
			response = await fetch(next, init);
		}
		text = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error(
			'Could not reach ClinicalTrials.gov. Try again in a moment.',
		);
	}
	if (!response.ok) {
		const { status } = response;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`ClinicalTrials.gov answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	if (accept !== 'application/json') return text;
	try {
		return JSON.parse(text);
	} catch {
		throw new Error('ClinicalTrials.gov sent a reply that is not valid JSON.');
	}
}
