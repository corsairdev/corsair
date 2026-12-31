import { ApiError } from 'corsair/http';
import { explain, isBadKey, isNothing, messageOf } from './errors';

export type Request = {
	/** An address of the newer API, which takes the key in a header. */
	path?: string;
	/** A page of the older API, which takes the key in the address. */
	v1?: string;
	query?: Record<string, string | number | undefined>;
	/** The name of the list in the reply. */
	list: string;
	/** How many rows the free test key gets. */
	free?: number;
	/** An empty page means an empty list here. Anywhere else it is a fault. */
	blank?: boolean;
	/** The list is about one record, so an empty one means that the ID is wrong. */
	one?: boolean;
};

const base = 'https://www.thesportsdb.com/api';
const maxBytes = 32 * 1024 * 1024;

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
				'The TheSportsDB reply is larger than 32 MB. Ask for one league, team or sport.',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

const refuse = (status: number, reason: string, retryAfter?: number) =>
	new ApiError(
		{ url: base, method: 'GET' },
		{ url: base, status, ok: false, statusText: 'Refused', body: undefined },
		`TheSportsDB answered ${status}. ${reason}`,
		{ retryAfter },
	);

// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(
	{ path, v1, query = {}, list, free, blank, one }: Request,
	key: string,
): Promise<unknown> {
	const url = new URL(base + (path ?? `/v1/json/${key}/${v1}`));
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const signal = AbortSignal.timeout(60_000);
	let response: Response;
	let text: string;
	try {
		response = await fetch(url, {
			method: 'GET',
			headers: {
				Accept: 'application/json',
				'User-Agent': 'Corsair-TheSportsDB/0.1.0 (+https://corsair.dev)',
				...(path && { 'X-API-KEY': key }),
			},
			credentials: 'omit',
			redirect: 'manual',
			signal,
		});
		// Some replies start with a byte order mark, which JSON does not allow.
		text = (await read(response)).toString('utf8').replace(/^\uFEFF/, '');
	} catch (error) {
		if (error instanceof RangeError) throw error;
		if (signal.aborted)
			throw new Error(
				'TheSportsDB did not answer within 60 seconds. Ask for a shorter time or one league.',
			);
		throw new Error('Could not reach TheSportsDB. Try again in a moment.');
	}
	const message = messageOf(text);
	// A wrong key gets a 400. A 401 is what tells Corsair that the key is at fault.
	if (isBadKey(message)) throw refuse(401, explain(401, message));
	const nothing = isNothing(message);
	if (!response.ok && !nothing)
		throw refuse(
			response.status,
			explain(response.status, message),
			retryDelay(response.headers.get('retry-after')),
		);
	let reply: Record<string, unknown>; // Checked by the operation's own schema.
	try {
		reply = text || !blank ? JSON.parse(text) : {};
	} catch {
		throw new Error('TheSportsDB sent a reply that is not valid JSON.');
	}
	const rows = nothing || !text ? null : reply?.[list];
	const empty =
		rows === undefined ||
		rows === null ||
		(Array.isArray(rows) && !rows.length);
	// Next to an empty list, any other message is a refusal.
	if (empty && message && !nothing) throw refuse(400, explain(400, message));
	if (empty && one && rows !== undefined) throw refuse(404, explain(404, ''));
	if (empty && rows !== undefined) return { [list]: [] };
	return free && key === '123'
		? {
				...reply,
				note: `The free test key gets ${free} rows here at most. A Premium key gets them all.`,
			}
		: reply;
}
