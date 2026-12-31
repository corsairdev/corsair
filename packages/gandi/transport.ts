import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';

export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	/** What the reply is when the server points to the finished record. */
	moved?: Readonly<Record<string, string>>;
	/** A header of the reply says how many rows there are in all. */
	counted?: boolean;
	query?: readonly string[];
	/** Query lists sent as one comma-separated value. */
	comma?: readonly string[];
	body?: 'json' | 'form' | 'multipart' | 'raw';
	/** The `body` argument is the whole request body. */
	whole?: boolean;
	files?: readonly string[];
	/** Path fields the body carries as well. */
	repeat?: readonly string[];
	contentType?: string;
	accept?: string;
	reply?: 'json' | 'text' | 'file';
	empty?: boolean;
	/** Plain words, in small letters, the API answers a change with once it is done. */
	words?: readonly string[];
	/** The reply has a documented place for what failed, beside what worked. */
	mixed?: boolean;
	riskLevel: 'read' | 'write' | 'destructive';
	irreversible?: boolean;
	description: string;
};

export type Target = {
	/** Origin and fixed path prefix, without a trailing slash. */
	base: string;
	headers: Record<string, string>;
	query?: Record<string, string>;
	/** Never repeated in an error. */
	secrets: readonly string[];
};

/** What a failed reply says, in our own words. `code` and `fields` come from the API. */
export type Problem = {
	text?: string;
	// Read from an untrusted reply and checked before use.
	code?: unknown;
	// Read from an untrusted reply and checked before use.
	fields?: unknown;
};

const MB = 1024 * 1024;
const WORDS: Record<number, string> = {
	400: 'the request was not accepted',
	401: 'the credentials were not accepted',
	402: 'the plan or balance does not cover this',
	403: 'the credentials do not allow this',
	404: 'there is no such record, or this account cannot see it',
	409: 'it conflicts with the current state',
	413: 'the request is too large',
	415: 'this file type is not accepted',
	422: 'a value was not accepted',
	429: 'too many requests, wait before the next one',
};

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

class TooLarge extends Error {}

async function read(response: Response, limit: number) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) return Buffer.concat(parts);
			size += chunk.value.length;
			if (size > limit) {
				await reader.cancel();
				throw new TooLarge();
			}
			parts.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
}

function parse(text: string) {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

/** A reply can say no with a status that says yes. */
// The reply has passed no schema yet.
function refused(route: Route, data: unknown) {
	const { error, errors, success, ok } = Object(data);
	return (
		success === false ||
		ok === false ||
		(!route.mixed && Boolean(error || Object.keys(Object(errors)).length))
	);
}

/** One path part. A value that would leave its place in the path is refused. */
// Arguments are typed per operation; here they are looked up by name.
function segment(name: string, value: unknown) {
	const text = String(value ?? '');
	if (
		(typeof value !== 'string' && typeof value !== 'number') ||
		!text ||
		text.includes('[set]') ||
		/^\.{1,2}$|[\\/%?#\u0000-\u001f\u007f]/.test(text)
	)
		throw new Error(`Invalid ${name}`);
	return encodeURIComponent(text);
}

function filename(response: Response) {
	const header = response.headers.get('Content-Disposition') ?? '';
	const name = /filename="?([^";]+)"?/i.exec(header)?.[1]?.trim();
	return name && !/[\\/\u0000-\u001f\u007f]/.test(name) ? name : undefined;
}

// Form values may be nested; bracket names are how form bodies carry that.
function* pairs(name: string, value: unknown): Generator<[string, string]> {
	if (value === undefined || value === null) return;
	if (Array.isArray(value))
		for (const item of value) yield* pairs(`${name}[]`, item);
	else if (typeof value === 'object')
		for (const [k, v] of Object.entries(value))
			yield* pairs(`${name}[${k}]`, v);
	else yield [name, String(value)];
}

async function readFile(input: FileInput) {
	try {
		return await resolveFileInput(input, {
			maxBytes: 100 * MB,
			httpsOnly: true,
		});
	} catch (error) {
		// The error of a download can hold the whole address with its key, so only the sentences of core go on.
		const said = error instanceof Error ? error.message : '';
		throw new Error(
			`${/^(The file|Could not) /.test(said) ? said : 'The file could not be read.'} Nothing was sent.`,
		);
	}
}

async function encode(
	route: Route,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, unknown>,
	used: ReadonlySet<string>,
	headers: Record<string, string>,
): Promise<RequestInit['body']> {
	const fields = Object.entries(args).filter(
		([name, value]) => !used.has(name) && value !== undefined,
	);
	const whole = route.whole ? args.body : Object.fromEntries(fields);
	if (route.body === 'json') {
		headers['Content-Type'] = route.contentType ?? 'application/json';
		return JSON.stringify(whole ?? {});
	}
	if (route.body === 'raw') {
		// The input schema for a raw body is FileInputSchema.
		const file = await readFile(whole as FileInput);
		headers['Content-Type'] = file.contentType;
		return new Uint8Array(file.bytes);
	}
	if (route.body === 'form') {
		const form = new URLSearchParams();
		for (const [name, value] of fields)
			for (const pair of pairs(name, value)) form.append(...pair);
		return form;
	}
	const form = new FormData();
	for (const [name, value] of fields) {
		if (!route.files?.includes(name)) {
			for (const pair of pairs(name, value)) form.append(...pair);
			continue;
		}
		const many = Array.isArray(value);
		for (const item of many ? value : [value])
			form.append(
				many ? `${name}[]` : name,
				// The input schema for a file field is FileInputSchema.
				(await readFile(item as FileInput)).file,
			);
	}
	return form;
}

/** Where a new record is, for an error. Anything odd, or with a secret in it, stays out. */
export const where = (place: unknown, secrets: readonly string[]) =>
	typeof place === 'string' &&
	/^[\w./:%@-]{1,300}$/.test(place) &&
	!secrets.some((secret) => secret && place.includes(secret))
		? ` The record is at ${place}.`
		: '';

/** Sends one operation. The arguments have passed that operation's input schema. */
export async function run(
	id: string,
	route: Route,
	target: Target,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, unknown>,
	// The reply is checked by the operation's output schema after this returns.
	problem: (status: number, body: unknown, id: string) => Problem,
): Promise<unknown> {
	const used = new Set<string>();
	const path = route.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		used.add(name);
		return segment(name, args[name]);
	});
	const url = new URL(target.base + path);
	for (const [name, value] of Object.entries(target.query ?? {}))
		url.searchParams.set(name, value);
	for (const name of route.query ?? []) {
		const field = name.replace('[]', '');
		used.add(field);
		const value = args[field];
		if (value === undefined || value === null) continue;
		if (Array.isArray(value) && route.comma?.includes(name))
			url.searchParams.append(name, value.join(','));
		else
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(name, String(item));
	}
	for (const name of route.repeat ?? []) used.delete(name);
	const headers: Record<string, string> = {
		Accept: route.accept ?? 'application/json',
		...target.headers,
	};
	const body = route.body
		? await encode(route, args, used, headers)
		: undefined;
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: route.moved ? 'manual' : 'error',
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		// The cause can hold the address and headers, so it is not passed on.
		throw new Error(`Gandi ${id}: no answer from the server.${warning}`);
	}
	const { status } = response;
	if (route.moved && status === 303) return route.moved;
	const place = warning
		? (response.headers.get('Location') ??
			response.headers.get('Content-Location'))
		: null;
	const known = where(place, target.secrets);
	// The body has passed no schema; only its code and field names are repeated.
	const explain = (body: unknown) => {
		const found = problem(status, body, id);
		const safe = (value: string) =>
			/^[A-Za-z0-9_.:[\]-]{1,96}$/.test(value) &&
			!target.secrets.some(
				(secret) =>
					secret && (secret.includes(value) || value.includes(secret)),
			);
		const code =
			['string', 'number'].includes(typeof found.code) &&
			safe(String(found.code))
				? ` ${found.code}`
				: '';
		const fields = (Array.isArray(found.fields) ? found.fields : [])
			.filter((name) => typeof name === 'string' && safe(name))
			.slice(0, 12);
		return { code, fields, text: found.text };
	};
	if (!response.ok) {
		const body = await read(response, MB).catch(() => Buffer.alloc(0));
		const { code, fields, text } = explain(parse(body.toString('utf8')));
		const words =
			text ??
			WORDS[status] ??
			(status >= 500 ? 'the server had a fault' : 'the request failed');
		throw new ApiError(
			{ method: route.method, url: id },
			{
				url: id,
				ok: false,
				status,
				statusText: 'Request failed',
				body: undefined,
			},
			`Gandi ${id} failed (${status}${code}): ${words}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : '') +
				(status >= 500 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	const file = route.reply === 'file';
	let bytes: Buffer;
	try {
		bytes = await read(response, (file ? 100 : 25) * MB);
	} catch (error) {
		throw new Error(
			`Gandi ${id}: ${error instanceof TooLarge ? 'the answer is too large to read' : 'the answer broke off'}.${known}${warning}`,
		);
	}
	const type = response.headers.get('Content-Type')?.split(';')[0]?.trim();
	// Any reply: a refusal can come with a good status.
	const checked = (data: unknown) => {
		if (!refused(route, data)) return data;
		const { code, fields, text } = explain(data);
		throw new Error(
			`Gandi ${id}: the answer reports an error${code}${text ? `, ${text}` : ''}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : '') +
				warning,
		);
	};
	if (file) {
		// A file has a name; JSON without one can be a refusal.
		if (type === 'application/json' && !filename(response))
			checked(parse(bytes.toString('utf8')));
		if (!bytes.length) throw new Error(`Gandi ${id}: the file is empty.`);
		return toFileOutput(bytes, type || 'application/octet-stream', {
			filename: filename(response),
			maxBytes: 100 * MB,
		});
	}
	const text = bytes.toString('utf8');
	const said = text.trim();
	if (route.empty && (!said || (warning && /^\{\s*\}$/.test(said))))
		return route.method === 'POST' && place ? { location: place } : null;
	let data = parse(text);
	if (route.reply === 'text') {
		checked(data);
		// Where a sentence says that a change is done, JSON or a page is another answer.
		if (
			!route.empty ||
			!warning ||
			(data === undefined && !/^[<{[]/.test(said))
		)
			return text;
		data = undefined;
	}
	if (data === undefined && route.words?.includes(said.toLowerCase()))
		return said;
	if (data === undefined)
		throw new Error(
			warning
				? `Gandi accepted ${id}, but its reply could not be read.${known}${warning}`
				: `Gandi ${id}: the answer was not JSON.`,
		);
	const found = checked(data);
	if (route.counted) {
		const count = ['Filtered-Count', 'Total-Count', 'X-Total-Count']
			.map((name) => response.headers.get(name))
			.find(Boolean);
		const total = /^\d+$/.test(count ?? '') ? Number(count) : null;
		if (Array.isArray(found)) return { items: found, total };
		return found && typeof found === 'object' ? { ...found, total } : found;
	}
	if (!warning || !found || typeof found !== 'object' || Array.isArray(found))
		return found;
	// Often the only place where the ID of a new record is.
	const notice = response.headers.get('Warning');
	return {
		...found,
		...(place && { location: place }),
		...(notice && { warning: notice }),
	};
}
