import { ApiError } from 'corsair/http';
import type { meta } from './endpoints/meta';

export type OperationId = keyof typeof meta;

/** Something that has passed no schema yet, so no narrower type would be true. It is checked where it is used. */
export type Raw = unknown;

const BASE = 'https://api.oddsrelay.io';
const MB = 1024 * 1024;

export type Query = Record<
	string,
	string | number | boolean | readonly string[] | undefined
>;
export type Call = {
	id: OperationId;
	/** Left out on the routes whose answer without a key says more. */
	key?: string;
	path: string;
	query?: Query;
	timeout?: number;
};
/** What a call cost, from the headers of its answer. */
export type Tokens = { cost?: number; remaining?: number | string };

/** Our own words for the refusals that need a next step. For the others, OddsRelay's sentence names the value. */
const CODES: Record<string, string> = {
	missing_api_key: 'OddsRelay did not accept the API key.',
	invalid_api_key: 'OddsRelay did not accept the API key.',
	origin_not_allowed:
		'this is a browser key, which works on one website only. Use a server key, which starts with or_live_.',
	unknown_event: 'OddsRelay has no prices for this event now.',
	since_expired:
		'this position is too old. Start again with events.listStates.',
	too_many_requests: 'too many requests at once. Wait before the next one.',
	too_many_from_address: 'too many requests at once. Wait before the next one.',
	too_many_downloads: 'too many downloads at once. Wait before the next one.',
	files_need_whole_scope:
		'a day file holds every bookmaker, and this account may not read them all. Ask OddsRelay for access to the files.',
};
const STATUSES: Record<number, string> = {
	401: CODES.invalid_api_key!,
	402: 'the tokens of this account do not cover the price of this call.',
	403: 'this API key may not read that.',
	404: 'there is no such event, region or file.',
	429: CODES.too_many_requests!,
};

/** The details of a refusal that help to repair the call. */
type Details = {
	code?: string;
	/** The values OddsRelay accepts in place of the one that was sent. */
	valid?: string[];
	cost?: number;
	remaining?: number | string;
	resets_at?: string;
	earliest?: string;
	latest?: string;
};

/** A refusal. The words are in the body as well, because an API error is often shown by its body alone. */
export function refusal(
	id: OperationId,
	status: number,
	words: string,
	{ wait, ...details }: Details & { wait?: number } = {},
) {
	return new ApiError(
		// The error handlers know a request by its operation. The real address is not needed there.
		{ method: 'GET', url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: { message: words, ...details },
		},
		`OddsRelay ${id} failed (${status}${details.code ? ` ${details.code}` : ''}): ${words}`,
		{ retryAfter: wait },
	);
}

/** JSON, or undefined when it is something else. */
function parse(text: string): Raw {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

function waitOf(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

/** The body, up to a limit. */
async function read(response: Response, limit: number) {
	const parts: Uint8Array[] = [];
	let size = 0;
	// Leaving the loop closes the connection.
	for await (const part of response.body ?? []) {
		size += part.length;
		if (size > limit) return undefined;
		parts.push(part);
	}
	return Buffer.concat(parts);
}

const text = (value: Raw) => (typeof value === 'string' ? value : undefined);
const number = (value: Raw) => (typeof value === 'number' ? value : undefined);

/** Hub shows the first 200 characters of a message, so what helps most comes first and whole values only. */
function explain(said: string, valid: string[]) {
	let words = said.length > 190 ? `${said.slice(0, 187)}...` : said;
	let use = '';
	for (const value of valid) {
		const next = use ? `${use}, ${value}` : ` Use one of: ${value}`;
		if (words.length + next.length > 185) {
			use += use && ' ...';
			break;
		}
		use = next;
	}
	words += use;
	return words;
}

/** Turns an answer that is not a good one into an error. */
async function failed({ id, key }: Call, response: Response) {
	const { status } = response;
	const body = await read(response, MB).catch(() => undefined);
	const error = Object(Object(parse(body?.toString('utf8') ?? '')).error);
	const named = text(error.code);
	const code = named && /^[a-z_]{1,60}$/.test(named) ? named : undefined;
	const valid = Array.isArray(error.valid)
		? error.valid.filter((value: Raw): value is string => !!text(value))
		: [];
	const sentence = text(error.message)?.replace(/\s+/g, ' ').trim();
	const said =
		(code && Object.hasOwn(CODES, code) && CODES[code]) ||
		// The key is in no message we have seen. This keeps it so.
		(key ? sentence?.replaceAll(key, '[key]') : sentence) ||
		STATUSES[status] ||
		(status >= 500
			? `OddsRelay had a fault (${status}).`
			: 'the request was not accepted.');
	const more: Details = {
		code,
		valid: valid.length ? valid : undefined,
		cost: number(error.cost),
		remaining: number(error.remaining) ?? text(error.remaining),
		resets_at: text(error.resets_at),
		earliest: text(error.earliest),
		latest: text(error.latest),
	};
	return refusal(id, status, explain(said, valid), {
		...(Object.fromEntries(
			Object.entries(more).filter(([, value]) => value !== undefined),
		) as Details),
		wait: waitOf(response),
	});
}

/** Sends one request and gives the answer when it is a good one. Every route of OddsRelay is a GET. */
export async function send(call: Call): Promise<Response> {
	const { id, key } = call;
	const url = new URL(BASE + call.path);
	for (const [name, value] of Object.entries(call.query ?? {}))
		if (value !== undefined)
			url.searchParams.set(
				name,
				Array.isArray(value) ? value.join(',') : String(value),
			);
	let response: Response;
	try {
		response = await fetch(url, {
			headers: {
				Accept: 'application/json',
				// The large boards are refused without it.
				'Accept-Encoding': 'gzip',
				...(key && { Authorization: `Bearer ${key}` }),
			},
			redirect: 'error',
			signal: AbortSignal.timeout(call.timeout ?? 60_000),
		});
	} catch {
		// The cause can hold the address and the headers, so it is not passed on.
		throw refusal(id, 504, 'OddsRelay did not answer.');
	}
	if (response.ok) return response;
	throw await failed(call, response);
}

/** The bytes of a good answer. */
export async function readBytes(
	id: OperationId,
	response: Response,
	limit = 100 * MB,
	tooLong = 'the answer is over 100 MB. Name fewer markets, bookmakers or events.',
) {
	let bytes: Buffer | undefined;
	try {
		bytes = await read(response, limit);
	} catch {
		throw refusal(id, 502, 'the answer broke off.');
	}
	if (!bytes) throw refusal(id, 413, tooLong);
	return bytes;
}

/** Sends one request whose answer is JSON, and gives what it cost with it. */
export async function exchange(
	call: Call,
): Promise<{ data: Raw; tokens: Tokens }> {
	const response = await send(call);
	const bytes = await readBytes(call.id, response);
	const data = parse(bytes.toString('utf8'));
	if (data === undefined)
		throw refusal(call.id, 502, 'the answer could not be read.');
	const count = (name: string) => {
		const value = response.headers.get(name);
		return value && /^\d+$/.test(value) ? Number(value) : undefined;
	};
	return {
		data,
		tokens: {
			cost: count('X-Tokens-Cost'),
			remaining:
				count('X-Tokens-Remaining') ??
				response.headers.get('X-Tokens-Remaining') ??
				undefined,
		},
	};
}

export const json = async (call: Call) => (await exchange(call)).data;
