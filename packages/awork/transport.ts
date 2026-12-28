import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { aworkEndpointInputSchemas as inputs } from './endpoints/types';

export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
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
	code?: Raw;
	// Read from an untrusted reply and checked before use.
	fields?: Raw;
	/** The status that fits better than the one of the reply. */
	status?: number;
};

/**
 * A part of a reply that has passed no schema yet, or an argument that is looked up by name. It can be
 * anything, so no narrower type would be true. It is checked where it is used.
 */
export type Raw = unknown;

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
	// awork names the wait after too many requests in a header of its own.
	const header =
		response.headers.get('Retry-After') ??
		(response.status === 429 ? response.headers.get('RateLimit-Reset') : null);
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
function refused(route: Route, reply: Raw) {
	const { error, errors, success, ok, status, data } = Object(reply);
	return (
		success === false ||
		ok === false ||
		// Beside data, a status is the one of the request and not of a record.
		(data !== undefined &&
			/^(?:error|fail(?:ed|ure)?)$/i.test(String(status))) ||
		(!route.mixed && Boolean(error || Object.keys(Object(errors)).length))
	);
}

/** A refusal of our own before a change goes out. The status says that nothing ran. */
export const notSent = (message: string) =>
	new ApiError(
		{ method: 'POST', url: 'input' },
		{
			url: 'input',
			ok: false,
			status: 400,
			statusText: 'Not sent',
			body: { message },
		},
		message,
	);

/** Runs what comes before a change. When that fails, the change was never sent, and the error says so. */
export async function before<T>(work: () => Promise<T>): Promise<T> {
	try {
		return await work();
	} catch (error) {
		// A refusal by the API keeps its status: a 401 has to stay a 401. A 408 would say that the change may have run.
		if (error instanceof ApiError && error.status < 500 && error.status !== 408)
			throw error;
		throw notSent(
			`${error instanceof Error ? error.message : 'The check before it failed.'} Nothing was changed.`,
		);
	}
}

/** Every field name a schema has, at any depth. Any other name was made up by the caller and can be personal. */
// Zod has no public type for the parts of a schema, so each part is looked up by name.
export function fieldsOf(schema: Raw, found = new Set<string>()): Set<string> {
	// Each kind of schema keeps its parts under another name.
	const {
		shape = {},
		options = [],
		items = [],
		...one
	} = Object(Object(schema).def);
	for (const name of Object.keys(shape)) found.add(name);
	const { element, innerType, valueType, in: input, out, left, right } = one;
	for (const part of [
		...Object.values(shape),
		...options,
		...items,
		...[element, innerType, valueType, input, out, left, right],
	])
		if (part) fieldsOf(part, found);
	return found;
}

/** One path part. A value that would leave its place in the path is refused. */
// Arguments are typed per operation; here they are looked up by name.
function segment(name: string, value: Raw) {
	const text = String(value ?? '');
	if (
		(typeof value !== 'string' && typeof value !== 'number') ||
		!text ||
		/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(text)
	)
		throw notSent(`Invalid ${name}`);
	return encodeURIComponent(text);
}

function filename(response: Response) {
	const header = response.headers.get('Content-Disposition') ?? '';
	const name = /filename="?([^";]+)"?/i.exec(header)?.[1]?.trim();
	return name && !/[\\/\u0000-\u001f\u007f]/.test(name) ? name : undefined;
}

// Form values may be nested; bracket names are how form bodies carry that.
function* pairs(name: string, value: Raw): Generator<[string, string]> {
	if (value === undefined || value === null) return;
	if (Array.isArray(value))
		for (const item of value) yield* pairs(`${name}[]`, item);
	else if (typeof value === 'object')
		for (const [k, v] of Object.entries(value))
			yield* pairs(`${name}[${k}]`, v);
	else yield [name, String(value)];
}

/** A file to send. What went wrong is told in our own words, because the address in the original ones can be private. */
// An argument that passed FileInputSchema; here it is looked up by name.
async function fileOf(value: Raw) {
	try {
		return await resolveFileInput(value as FileInput, {
			maxBytes: 100 * MB,
			httpsOnly: true,
		});
	} catch (error) {
		const said = String(Object(error).message);
		const status = /\((\d{3})\)/.exec(said)?.[1];
		throw new Error(
			/ larger than /.test(said)
				? 'The file is larger than 100 MB.'
				: `The file could not be read${status ? `, its address answered ${status}` : ''}. Give a public https address or the content as base64.`,
		);
	}
}

async function encode(
	route: Route,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, Raw>,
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
		const file = await fileOf(whole);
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
			form.append(many ? `${name}[]` : name, (await fileOf(item)).file);
	}
	return form;
}

/** Sends one operation. The arguments have passed that operation's input schema. */
export async function run(
	id: string,
	route: Route,
	target: Target,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, Raw>,
	// The reply is checked by the operation's output schema after this returns.
	problem: (status: number, body: Raw, id: string) => Problem,
): Promise<Raw> {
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
		? await before(() => encode(route, args, used, headers))
		: undefined;
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		// The cause can hold the address and headers, so it is not passed on.
		throw new Error(`awork ${id}: no answer from the server.${warning}`);
	}
	const { status } = response;
	// The body has passed no schema; only its code and field names are repeated.
	const explain = (body: Raw) => {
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
		const known = new Set(
			[...fieldsOf(Object(inputs)[id])].map((name) => name.toLowerCase()),
		);
		const fields = (Array.isArray(found.fields) ? found.fields : [])
			.filter(
				(name) =>
					typeof name === 'string' &&
					safe(name) &&
					name
						.split(/[.[\]:]+/)
						.every(
							(part) => /^\d*$/.test(part) || known.has(part.toLowerCase()),
						),
			)
			.slice(0, 12);
		return { code, fields, text: found.text, meant: found.status ?? status };
	};
	if (!response.ok) {
		const body = await read(response, MB).catch(() => Buffer.alloc(0));
		const { code, fields, text, meant } = explain(parse(body.toString('utf8')));
		const words =
			text ??
			WORDS[meant] ??
			(status >= 500 ? 'the server had a fault' : 'the request failed');
		const said = (mark: string) =>
			`${words}${mark}.` +
			(fields.length ? ` Check ${fields.join(', ')}.` : '') +
			// A 408 can come after the change was made.
			(status >= 500 || status === 408 ? warning : '');
		throw new ApiError(
			{ method: route.method, url: id },
			{
				url: id,
				ok: false,
				status: meant,
				statusText: 'Request failed',
				// Whoever shows the body gets this sentence with the code, never the text of the API.
				body: {
					message: said(
						code && code !== ` ${status}` ? ` (${code.trim()})` : '',
					),
				},
			},
			`awork ${id} failed (${meant}${code}): ${said('')}`,
			{ retryAfter: retryAfter(response) },
		);
	}
	const file = route.reply === 'file';
	let bytes: Buffer;
	try {
		bytes = await read(response, (file ? 100 : 25) * MB);
	} catch (error) {
		throw new Error(
			`awork ${id}: ${error instanceof TooLarge ? 'the answer is too large to read' : 'the answer broke off'}.${warning}`,
		);
	}
	// Several things were asked for at once, and some of them were not done.
	if (status === 207 && !route.mixed)
		throw new Error(`awork ${id}: only part of it was done.${warning}`);
	const type = response.headers.get('Content-Type')?.split(';')[0]?.trim();
	// Any reply: a refusal can come with a good status.
	const checked = (data: Raw) => {
		if (!refused(route, data)) return data;
		const { code, fields, text } = explain(data);
		throw new Error(
			`awork ${id}: the answer reports an error${code}${text ? `, ${text}` : ''}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : '') +
				warning,
		);
	};
	if (file) {
		// A file has a name; JSON without one can be a refusal.
		if (type === 'application/json' && !filename(response))
			checked(parse(bytes.toString('utf8')));
		if (!bytes.length) throw new Error(`awork ${id}: the file is empty.`);
		return toFileOutput(bytes, type || 'application/octet-stream', {
			filename: filename(response),
			maxBytes: 100 * MB,
		});
	}
	const text = bytes.toString('utf8');
	if (route.reply === 'text') {
		checked(parse(text));
		return text;
	}
	if (route.empty && !text.trim()) return null;
	const data = parse(text);
	if (data === undefined)
		throw new Error(
			warning
				? `awork accepted ${id}, but its reply could not be read.${warning}`
				: `awork ${id}: the answer was not JSON.`,
		);
	return checked(data);
}
