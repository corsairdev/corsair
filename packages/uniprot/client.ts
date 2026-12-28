import { ApiError, toFileOutput } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** Sent as a form. It starts an ID mapping, which only reads. */
	form?: Record<string, string>;
	/** Returns the bytes as a file with this name. */
	file?: string;
	/** Text formats such as TSV. */
	accept?: string;
};

const base = 'https://rest.uniprot.org';
const maxBytes = 64 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('UniProt IDs and names cannot contain a slash.');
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
				'The UniProt reply is larger than 64 MB. Lower size, or name only the fields you need in fields.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

/** The next page is only in the Link header: <https://…&cursor=…>; rel="next". */
function nextPage(link: string | null) {
	const next = link?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
	return next ? new URL(next).searchParams.get('cursor') : null;
}

/** Merged entries and entry names answer with the address of the current entry, in the same collection. */
function currentEntry(url: URL, location: string | null) {
	if (!location) return undefined;
	const next = new URL(location, url);
	const collection = url.pathname.slice(0, url.pathname.lastIndexOf('/') + 1);
	const id = next.pathname.slice(collection.length);
	if (
		next.origin !== url.origin ||
		!next.pathname.startsWith(collection) ||
		!/^[\w-]+(?:\.(?:fasta|gff|txt))?$/.test(id)
	)
		return undefined;
	next.search = url.search;
	return next;
}

// The reply can be any JSON or text. Each operation checks it with its own output schema.
export async function request({
	path,
	query = {},
	form,
	file,
	accept = file ? '*/*' : 'application/json',
}: Request): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = form ? 'POST' : 'GET';
	const send = (address: URL) =>
		fetch(address, {
			method,
			body: form && new URLSearchParams(form),
			headers: {
				Accept: accept,
				'User-Agent': 'Corsair-UniProt/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
	let response: Response;
	let bytes: Buffer;
	try {
		response = await send(url);
		const next =
			response.status === 303
				? currentEntry(url, response.headers.get('location'))
				: undefined;
		if (next) {
			await response.body?.cancel();
			response = await send(next);
		}
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error(
			form
				? 'UniProt sent no answer. It may have started the job without telling its ID. Another try starts a new job.'
				: 'Could not reach UniProt. Try again in a moment.',
		);
	}
	const { status, headers } = response;
	// A finished ID mapping answers 303 with its status and the address of the results.
	const finished = status === 303 && path.startsWith('/idmapping/status/');
	if (!response.ok && !finished)
		throw new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`UniProt answered ${status}. ${explain(status, bytes.toString('utf8'))}`,
			{ retryAfter: retryDelay(headers.get('retry-after')) },
		);
	// UniProt sends an empty file for an entry that was split or deleted.
	if (file && !bytes.length)
		throw new Error(
			'UniProt has no file for this entry, because it was split or deleted. proteins.get says why and names the new accessions.',
		);
	if (file)
		return toFileOutput(bytes, 'text/plain', { filename: file, maxBytes });
	const total = headers.get('x-total-results');
	const page = {
		total: total === null ? null : Number(total),
		next_cursor: nextPage(headers.get('link')),
	};
	const text = bytes.toString('utf8');
	if (accept !== 'application/json') return { text, ...page };
	let reply: unknown; // Any JSON, see above.
	try {
		reply = JSON.parse(text);
	} catch {
		throw new Error('UniProt sent a reply that is not valid JSON.');
	}
	// Lists say how many results there are and where the next page starts only in their headers.
	return total !== null && reply && typeof reply === 'object'
		? { ...reply, ...page }
		: reply;
}
