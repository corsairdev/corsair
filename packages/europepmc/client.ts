import { ApiError, toFileOutput } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	path: string;
	query?: Record<string, QueryValue>;
	/** A list of IDs that is too long for an address. It only reads. */
	body?: object;
	/** `file` returns the bytes as a file with this name. */
	file?: string;
	/** The keys that lead to a value every real record has. Europe PMC answers an unknown ID with an empty one. */
	must?: [string, string];
	/** Puts a reply that is a bare list under this name. */
	wrap?: string;
};

const base = 'https://www.ebi.ac.uk/europepmc';
const maxBytes = 32 * 1024 * 1024;

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('Europe PMC IDs and names cannot contain a slash.');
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
				'The Europe PMC reply is larger than 32 MB. Ask for a smaller page.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

/** An XML document from its first element on, without the comments and declarations before it. */
const rootOf = (xml: string) =>
	xml.replace(
		/^(?:\uFEFF|\s|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!DOCTYPE[^>[]*(?:\[[\s\S]*?\]\s*)?>)*/i,
		'',
	);

/** Whether there is a value under these keys. Works on any JSON. */
const at = (reply: unknown, keys: string[]) =>
	keys.reduce<unknown>(
		(value, key) =>
			value && typeof value === 'object' ? Reflect.get(value, key) : undefined,
		reply,
	);

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request({
	path,
	query = {},
	body,
	file,
	must,
	wrap,
}: Request): Promise<unknown> {
	const url = new URL(base + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = body ? 'POST' : 'GET';
	const signal = AbortSignal.timeout(60_000);
	let response: Response;
	let bytes: Buffer;
	try {
		response = await fetch(url, {
			method,
			body: body && JSON.stringify(body),
			headers: {
				Accept: file ? '*/*' : 'application/json',
				...(body && { 'Content-Type': 'application/json' }),
				'User-Agent': 'Corsair-EuropePMC/0.1.0 (+https://corsair.dev)',
			},
			credentials: 'omit',
			redirect: 'manual',
			signal,
		});
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		if (signal.aborted)
			throw new Error(
				'Europe PMC did not answer within 60 seconds. Ask for a smaller page or a narrower search.',
			);
		throw new Error('Could not reach Europe PMC. Try again in a moment.');
	}
	const refused = (status: number) =>
		new ApiError(
			{ url: base, method },
			{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
			`Europe PMC answered ${status}. ${explain(status, bytes.toString('utf8'))}`,
			{ retryAfter: retryDelay(response.headers.get('retry-after')) },
		);
	if (!response.ok) throw refused(response.status);
	const root = file && rootOf(bytes.toString('utf8'));
	// A file that isn't open access comes as a 200 with a short note in XML.
	if (root && /^<ns\d+:(?:fullTextXMLBean|errorBean)\b/.test(root))
		throw refused(404);
	// A file is XML. Anything else is not the document, even in a 200.
	if (file && (!root || !/^<(?!html[\s>])[\w]/i.test(root)))
		throw new Error(
			'Europe PMC did not send an XML document. Try again later.',
		);
	if (file)
		return toFileOutput(bytes, response.headers.get('content-type'), {
			filename: file,
			maxBytes,
		});
	let reply: unknown; // Any JSON, see above.
	try {
		reply = JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('Europe PMC sent a reply that is not valid JSON.');
	}
	if (reply && typeof reply === 'object') {
		if ('errCode' in reply) throw refused(400);
		if (must && !at(reply, must)) throw refused(404);
	}
	return wrap && Array.isArray(reply) ? { [wrap]: reply } : reply;
}
