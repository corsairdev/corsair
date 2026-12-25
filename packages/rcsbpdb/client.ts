import { ApiError, toFileOutput } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	/** A path on the main host, or a full address on another host of RCSB Protein Data Bank. */
	path: string;
	query?: Record<string, QueryValue>;
	/** A search that is too long for an address. It only reads. */
	body?: object;
	/** `file` returns the bytes as a file with this name. */
	file?: string;
	/** What a 204 (nothing found) means for this operation. */
	empty?: object;
};

const base = 'https://data.rcsb.org/rest/v1';
const maxBytes = 64 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error(
			'RCSB Protein Data Bank IDs and names cannot contain a slash.',
		);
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
			throw new RangeError(
				'The RCSB Protein Data Bank reply is larger than 64 MB. Ask for fewer rows, or name the fields you need with data.query.',
			);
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
	empty,
}: Request): Promise<unknown> {
	const url = new URL(path.startsWith('https://') ? path : base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = body ? 'POST' : 'GET';
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			body: body && JSON.stringify(body),
			headers: {
				Accept: file ? '*/*' : 'application/json',
				...(body && { 'Content-Type': 'application/json' }),
				'User-Agent': 'Corsair-RCSB-PDB/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error(
			'Could not reach RCSB Protein Data Bank. Try again in a moment.',
		);
	}
	if (!response.ok) {
		const { status } = response;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`RCSB Protein Data Bank answered ${status}. ${explain(status, bytes.toString('utf8'))}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	if (response.status === 204 && empty) return empty;
	if (file)
		return toFileOutput(bytes, 'text/plain', {
			filename: file,
			maxBytes,
			text: true,
		});
	try {
		return JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error(
			'RCSB Protein Data Bank sent a reply that is not valid JSON.',
		);
	}
}
