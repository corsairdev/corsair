import { ApiError } from 'corsair/http';
import { explain, isFailure } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** Texts to work on, as JSON or as a form. Nothing is saved. */
	body?: object;
	form?: Record<string, string | undefined>;
};

const base = 'https://api.spoonacular.com';
const maxBytes = 16 * 1024 * 1024;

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
				'The spoonacular reply is larger than 16 MB. Ask for fewer results.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

export async function request(
	{ path, query = {}, body, form }: Request,
	key: string,
): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const fields = new URLSearchParams();
	for (const [name, value] of Object.entries(form ?? {}))
		if (value !== undefined) fields.set(name, value);
	const method = body || form ? 'POST' : 'GET';
	let response: Response;
	let text: string;
	try {
		response = await fetch(url, {
			method,
			body: form ? fields.toString() : body && JSON.stringify(body),
			headers: {
				Accept: 'application/json',
				...(body && { 'Content-Type': 'application/json' }),
				...(form && { 'Content-Type': 'application/x-www-form-urlencoded' }),
				'User-Agent': 'Corsair-Spoonacular/0.1.0 (+https://corsair.dev)',
				'x-api-key': key,
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		text = (await read(response)).toString('utf8');
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach spoonacular. Try again in a moment.');
	}
	let reply: unknown; // Each operation checks it with its own output schema.
	let valid = true;
	try {
		reply = JSON.parse(text);
	} catch {
		valid = false;
	}
	// It also reports that it found nothing inside a 200.
	if (!response.ok || isFailure(reply)) {
		const status = response.ok ? 404 : response.status;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`spoonacular answered ${status}. ${explain(status)}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	if (!valid)
		throw new Error('spoonacular sent a reply that is not valid JSON.');
	return reply;
}
