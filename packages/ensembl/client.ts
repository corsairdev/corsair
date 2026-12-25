import { ApiError } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	/** The human genome to ask about. The older one has a server of its own. */
	assembly?: 'GRCh38' | 'GRCh37';
	/** A list is sent as one parameter for each value. */
	query?: Record<string, QueryValue | string[]>;
	/** A list of IDs or names. It only reads. */
	body?: object;
};

const base = 'https://rest.ensembl.org';
const olderBase = 'https://grch37.rest.ensembl.org';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('Ensembl IDs and names cannot contain a slash.');
	return encodeURIComponent(text);
}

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
				'The Ensembl reply is larger than 32 MB. Ask for a smaller region or fewer IDs.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request({
	path,
	assembly,
	query = {},
	body,
}: Request): Promise<unknown> {
	const url = new URL((assembly === 'GRCh37' ? olderBase : base) + path);
	// The server is written in Perl, where the text "false" counts as true.
	for (const [name, value] of Object.entries(query))
		for (const one of Array.isArray(value) ? value : [value])
			if (one !== undefined)
				url.searchParams.append(
					name,
					String(typeof one === 'boolean' ? Number(one) : one),
				);
	const method = body ? 'POST' : 'GET';
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			body: body && JSON.stringify(body),
			headers: {
				Accept: 'application/json',
				...(body && { 'Content-Type': 'application/json' }),
				'User-Agent': 'Corsair-Ensembl/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach Ensembl. Try again in a moment.');
	}
	if (!response.ok) {
		const { status } = response;
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`Ensembl answered ${status}. ${explain(status, bytes.toString('utf8'))}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	}
	try {
		return JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('Ensembl sent a reply that is not valid JSON.');
	}
}
