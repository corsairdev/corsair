import { ApiError, toFileOutput } from 'corsair/http';
import { explain, isTooFast, isUndeclared } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	/** A path on data.sec.gov, or a full address on another host of the SEC. */
	path: string;
	query?: Record<string, QueryValue>;
	/** Returns the bytes as a file with this name. */
	file?: string;
	/** Turns a reply into something easier to use. It checks the reply itself. */
	shape?: (reply: unknown) => unknown;
};

const base = 'https://data.sec.gov';
const maxBytes = 32 * 1024 * 1024;
/** How long the SEC blocks an address that sent too many calls. */
const blocked = 600_000;
/** The SEC allows 10 calls a second. Calls sent together go out 8 a second, so one script can't get its address blocked. */
const spacing = 125;
let lastCall = 0;
let queue = Promise.resolve();

/** One call waits at a time, and counts from when the one before it left. So a script that pauses doesn't let them all go at once. */
function turn() {
	queue = queue.then(async () => {
		const wait = lastCall + spacing - Date.now();
		if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
		lastCall = Date.now();
	});
	return queue;
}

/** The domains that are kept for examples, such as the one in our own. */
const placeholder = /[@.]example\.(?:com|net|org)$|\.example$/i;

/** A name and an email address in plain characters, so nothing else can get into the header. */
export const isContact = (text: string) =>
	text.length <= 200 &&
	!placeholder.test(text) &&
	/^[\w.,&'-]+(?: [\w.,&'-]+)* [\w.+-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(text);

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('SEC EDGAR names cannot contain a slash.');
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
				'The SEC EDGAR reply is larger than 32 MB. Ask for a single concept or document instead.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

function refused(status: number, retryAfter?: number) {
	return new ApiError(
		{ url: base, method: 'GET' },
		{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
		`SEC EDGAR answered ${status}. ${explain(status)}`,
		{ retryAfter },
	);
}

// The reply can be any JSON or file. Each operation checks it with its own output schema.
export async function request(
	{ path, query = {}, file, shape }: Request,
	contact: string,
): Promise<unknown> {
	const url = new URL(path, base);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	let response: Response;
	let bytes: Buffer;
	await turn();
	try {
		response = await fetch(url, {
			method: 'GET',
			headers: {
				Accept: file ? '*/*' : 'application/json',
				// The SEC wants to know who calls: a name and an email address come first.
				'User-Agent': `${contact} Corsair-SecEdgar/0.1.0`,
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
		bytes = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach SEC EDGAR. Try again in a moment.');
	}
	if (!response.ok) {
		const body = bytes.toString('utf8');
		// Both arrive as a 403. A 401 is what tells Corsair that the saved contact is at fault.
		if (isUndeclared(body)) throw refused(401);
		if (isTooFast(body)) throw refused(429, blocked);
		throw refused(
			response.status,
			retryDelay(response.headers.get('retry-after')),
		);
	}
	if (file)
		return toFileOutput(
			bytes,
			response.headers.get('content-type') ?? 'application/octet-stream',
			{ filename: file, maxBytes },
		);
	let reply: unknown; // Any JSON, see above.
	try {
		reply = JSON.parse(bytes.toString('utf8'));
	} catch {
		throw new Error('SEC EDGAR sent a reply that is not valid JSON.');
	}
	// The full-text search reports a refused search with a 200.
	if (reply && typeof reply === 'object' && 'errorType' in reply)
		throw refused(400);
	return shape ? shape(reply) : reply;
}
