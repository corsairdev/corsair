import { ApiError, toFileOutput } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	/** A list is sent as one parameter for each value. */
	query?: Record<string, QueryValue | string[] | number[]>;
	/** Names to parse go as JSON, because the address would split them at a comma. */
	body?: string[];
	/** `file` returns the bytes as a file with this name. */
	file?: string;
	/** Text instead of JSON. */
	accept?: string;
};

const base = 'https://api.gbif.org';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('GBIF IDs and names cannot contain a slash.');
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
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > maxBytes) {
			void reader.cancel().catch(() => {});
			throw new RangeError('The GBIF reply is larger than 32 MB. Lower limit.');
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request({
	path,
	query = {},
	body,
	file,
	accept = file ? '*/*' : 'application/json',
}: Request): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		for (const one of Array.isArray(value) ? value : [value])
			if (one !== undefined) url.searchParams.append(name, String(one));
	const method = body ? 'POST' : 'GET';
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			body: body && JSON.stringify(body),
			headers: {
				Accept: accept,
				...(body && { 'Content-Type': 'application/json' }),
				'User-Agent': 'Corsair-GBIF/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach GBIF. Try again in a moment.');
	}
	if (!response.ok) {
		const { status } = response;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`GBIF answered ${status}. ${explain(status, bytes.toString('utf8'))}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	if (file)
		return toFileOutput(bytes, 'application/xml', {
			filename: file,
			maxBytes,
			text: true,
		});
	if (accept !== 'application/json') return bytes.toString('utf8');
	try {
		return JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('GBIF sent a reply that is not valid JSON.');
	}
}
