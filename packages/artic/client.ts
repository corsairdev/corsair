import { ApiError } from 'corsair/http';
import { explain, isBadPage } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
};

const base = 'https://api.artic.edu/api/v1';
const maxBytes = 32 * 1024 * 1024;

/** A name for the project and an email address. It becomes a header, so only plain text gets through. */
export const isContact = (text: string) =>
	/^[\x20-\x7e]{5,200}$/.test(text) &&
	/[^\s@()<>]+@[^\s@()<>]+\.[a-z]{2,}/i.test(text) &&
	!/@example\.(com|org|net)\b/i.test(text) &&
	// The name of the project, next to the address.
	/[a-z0-9]/i.test(text.replace(/[^\s@()<>]+@[^\s@()<>]+/g, ''));

function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+(?:\.\d+)?$/.test(value)
		? Math.ceil(Number(value) * 1000)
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
				'The Art Institute of Chicago reply is larger than 32 MB. Lower limit, or name the fields you need.',
			);
		}
		text += decoder.decode(value, { stream: true });
	}
	return text + decoder.decode();
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(
	{ path, query = {} }: Request,
	contact: string,
): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = 'GET';
	const signal = AbortSignal.timeout(60_000);
	let response: Response;
	let text: string;
	try {
		response = await fetch(url, {
			method,
			headers: {
				Accept: 'application/json',
				'User-Agent': 'Corsair-Artic/0.1.0 (+https://corsair.dev)',
				// The museum asks for the project and contact address of the caller under this name.
				'AIC-User-Agent': contact,
			},
			credentials: 'omit',
			redirect: 'manual',
			signal,
		});
		text = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		if (signal.aborted)
			throw new Error(
				'Art Institute of Chicago did not answer within 60 seconds. Ask for fewer results or fields.',
			);
		throw new Error(
			'Could not reach Art Institute of Chicago. Try again in a moment.',
		);
	}
	if (!response.ok) {
		const status = isBadPage(text) ? 400 : response.status;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`Art Institute of Chicago answered ${status}. ${explain(status, text)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	try {
		return JSON.parse(text);
	} catch {
		throw new Error(
			'Art Institute of Chicago sent a reply that is not valid JSON.',
		);
	}
}
