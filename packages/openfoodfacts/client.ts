import { ApiError } from 'corsair/http';
import { explain } from './errors';

type QueryValue = string | number | boolean | undefined;
export type Request = {
	/** Another address of Open Food Facts than its main one. */
	origin?: string;
	path: string;
	query?: Record<string, QueryValue>;
	/** The caller asked for products that are not food, so a sister database may answer. */
	sisters?: boolean;
	/** Puts the reply in the shape that the operation returns. `unknown`: it checks the reply itself. */
	read?: (reply: unknown) => { count?: unknown };
	/** Asked when this one fails, or finds nothing and is not `sure` of that. */
	otherwise?: Request;
	sure?: boolean;
};
/** Sends a request. `unknown`: each address replies in its own shape, which only the caller's schema knows. */
export type Ask = (call: Request) => Promise<unknown>;

const base = 'https://world.openfoodfacts.org';
const maxBytes = 32 * 1024 * 1024;
/** Where a barcode that is not a food lives. Open Food Facts runs all of them. */
const sisters = [
	'https://world.openbeautyfacts.org',
	'https://world.openpetfoodfacts.org',
	'https://world.openproductsfacts.org',
];

/** The domains that are kept for examples, such as the one in our own. */
const placeholder = /[@.]example\.(?:com|net|org)$|\.example$/i;

/** A plain email address, so nothing else can get into the header. */
export const isContact = (text: string) =>
	!placeholder.test(text) &&
	/^[\w.+-]{1,64}@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(text);

/** One path part. An ID can't change which address is called. */
export function segment(value: string | number) {
	const text = String(value);
	if (!text || text === '.' || text === '..' || /[/\\\u0000-\u001f]/.test(text))
		throw new Error('Open Food Facts codes and names cannot contain a slash.');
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
				'The Open Food Facts reply is larger than 32 MB. Ask for fewer fields or a smaller page.',
			);
		}
		text += decoder.decode(value, { stream: true });
	}
	return text + decoder.decode();
}

/** The same product in a sister database. Any other redirect is not followed. */
function sister(url: URL, location: string | null) {
	if (!location) return undefined;
	const { origin } = new URL(location, url);
	return sisters.includes(origin)
		? new URL(url.pathname + url.search, origin)
		: undefined;
}

/** Sends a request, and the one it names instead when this one has no answer. */
// The reply can be any JSON. Each operation checks it with its own output schema.
export async function request(
	call: Request,
	contact: string,
): Promise<unknown> {
	const { read: reshape, otherwise, sure } = call;
	if (!reshape) return send(call, contact);
	const first = await send(call, contact)
		.then(reshape)
		.catch((error: Error) => {
			if (!otherwise) throw error;
		});
	if (first && (first.count || sure)) return first;
	return otherwise ? request(otherwise, contact) : first;
}

async function send(
	{ origin = base, path, query = {}, sisters: allowed }: Request,
	contact: string,
): Promise<unknown> {
	const url = new URL(origin + path);
	for (const [name, value] of Object.entries(query))
		if (value !== undefined) url.searchParams.set(name, String(value));
	const method = 'GET';
	const ask = (address: URL) =>
		fetch(address, {
			method,
			headers: {
				Accept: 'application/json',
				// The form that Open Food Facts asks for: AppName/Version (ContactEmail)
				'User-Agent': `Corsair-OpenFoodFacts/0.1.0 (${contact})`,
			},
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		});
	let response: Response;
	let text: string;
	try {
		response = await ask(url);
		const next =
			allowed && response.status === 302
				? sister(url, response.headers.get('location'))
				: undefined;
		if (next) {
			await response.body?.cancel();
			response = await ask(next);
		}
		text = await read(response);
	} catch (error) {
		if (error instanceof RangeError) throw error;
		throw new Error('Could not reach Open Food Facts. Try again in a moment.');
	}
	const { status, headers } = response;
	if (!response.ok) {
		const message = explain(status, text, path);
		throw new ApiError(
			{ url: base, method },
			// Corsair Cloud shows an agent this message, not the one of the error.
			{
				url: base,
				status,
				ok: false,
				statusText: 'Refused',
				body: { error: { message } },
			},
			`Open Food Facts answered ${status}. ${message}`,
			{ retryAfter: retryDelay(headers.get('retry-after')) },
		);
	}
	try {
		return JSON.parse(text);
	} catch {
		throw new Error('Open Food Facts sent a reply that is not valid JSON.');
	}
}
