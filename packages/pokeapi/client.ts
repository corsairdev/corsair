import { ApiError } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** Text replies are returned as they are, everything else is parsed as JSON. */
	accept?: string;
};

const base = 'https://pokeapi.co';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('PokéAPI IDs and names cannot contain a slash.');
	return encodeURIComponent(text);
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
				'The PokéAPI reply is larger than 32 MB. Ask for a smaller page.',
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
		response = await fetch(url, {
			method,
			headers: {
				Accept: accept,
				'User-Agent': 'Corsair-PokeAPI/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		text = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach PokéAPI. Try again in a moment.');
	}
	if (!response.ok) {
		const { status } = response;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`PokéAPI answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	if (accept !== 'application/json') return text;
	try {
		return JSON.parse(text);
	} catch {
		throw new Error('PokéAPI sent a reply that is not valid JSON.');
	}
}
