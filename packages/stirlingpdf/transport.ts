import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';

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
	/** Set where the server gives a status that means something else in general. */
	status?: number;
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
		/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(text)
	)
		throw new Error(`Invalid ${name}`);
	return encodeURIComponent(text);
}

/** Headers come as single bytes, and servers put UTF-8 into them. */
function utf8(header: string) {
	try {
		return new TextDecoder('utf-8', { fatal: true }).decode(
			Buffer.from(header, 'latin1'),
		);
	} catch {
		return header;
	}
}

function filename(response: Response) {
	const header = utf8(response.headers.get('Content-Disposition') ?? '');
	// Between quotes, a semicolon belongs to the name.
	const quoted = /filename="((?:[^"\\]|\\.)*)"/i.exec(header)?.[1];
	let name = (
		quoted?.replace(/\\(.)/g, '$1') ?? /filename="?([^";]+)/i.exec(header)?.[1]
	)?.trim();
	try {
		// The server writes letters such as ü and spaces as %C3%BC and %20.
		name = name && decodeURIComponent(name);
	} catch {
		// A percent sign that means itself: the name is right as it is.
	}
	return name && !/[\\/\u0000-\u001f\u007f]/.test(name) ? name : undefined;
}

// A list is sent as the same name again for every value.
function* pairs(name: string, value: unknown): Generator<[string, string]> {
	if (value === undefined || value === null) return;
	if (Array.isArray(value)) for (const item of value) yield* pairs(name, item);
	else if (typeof value === 'object')
		for (const [k, v] of Object.entries(value))
			yield* pairs(`${name}[${k}]`, v);
	else yield [name, String(value)];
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
		const file = await resolveFileInput(whole as FileInput, {
			maxBytes: 100 * MB,
			httpsOnly: true,
		});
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
	let size = 0;
	for (const [name, value] of fields) {
		if (!route.files?.includes(name)) {
			for (const pair of pairs(name, value)) form.append(...pair);
			continue;
		}
		const many = Array.isArray(value);
		for (const item of many ? value : [value]) {
			// The input schema for a file field is FileInputSchema.
			const { file } = await resolveFileInput(item as FileInput, {
				maxBytes: 100 * MB,
				httpsOnly: true,
			});
			size += file.size;
			if (size > 100 * MB)
				throw new Error('The files are larger than 100 MB together');
			form.append(name, file);
		}
	}
	return form;
}

/** Sends one operation. The arguments have passed that operation's input schema. */
export async function run(
	id: string,
	route: Route,
	target: Target,
	// Arguments are typed per operation; here they are looked up by name.
	args: Record<string, unknown>,
	// The reply is checked by the operation's output schema after this returns.
	problem: (status: number, body: unknown, id: string) => Problem,
	/** Answers from the status and headers alone, or says that nothing was done. */
	settle: (id: string, response: Response) => unknown = () => undefined,
	/** Looks at the bytes of a file before they are given. */
	look?: (bytes: Buffer) => Promise<void>,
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
			redirect: 'error',
			signal: AbortSignal.timeout(120_000),
		});
	} catch {
		// The cause can hold the address and headers, so it is not passed on.
		throw new Error(`Stirling PDF ${id}: no answer from the server.${warning}`);
	}
	const { status } = response;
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
		return { code, fields, text: found.text, status: found.status ?? status };
	};
	if (!response.ok) {
		const body = await read(response, MB).catch(() => Buffer.alloc(0));
		const told = explain(parse(body.toString('utf8')) ?? body.toString('utf8'));
		const { code, fields, text } = told;
		const words =
			text ??
			WORDS[told.status] ??
			(status >= 500 ? 'the server had a fault' : 'the request failed');
		throw new ApiError(
			{ method: route.method, url: id },
			{
				url: id,
				ok: false,
				status: told.status,
				statusText: 'Request failed',
				body: undefined,
			},
			`Stirling PDF ${id} failed (${told.status}${code}): ${words}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : '') +
				(status >= 500 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	// The answer of one tool: a yes or no, or nothing yet.
	let settled: unknown;
	try {
		settled = settle(id, response);
	} catch (error) {
		response.body?.cancel().catch(() => undefined);
		throw error;
	}
	if (settled !== undefined) {
		// Not waited for: the rest of the body no longer matters.
		response.body?.cancel().catch(() => undefined);
		return settled;
	}
	const file = route.reply === 'file';
	let bytes: Buffer;
	try {
		bytes = await read(response, (file ? 100 : 25) * MB);
	} catch (error) {
		throw new Error(
			`Stirling PDF ${id}: ${error instanceof TooLarge ? 'the answer is too large to read' : 'the answer broke off'}.${warning}`,
		);
	}
	const type = response.headers.get('Content-Type')?.split(';')[0]?.trim();
	// Any reply: a refusal can come with a good status.
	const checked = (data: unknown) => {
		if (!refused(route, data)) return data;
		const { code, fields, text } = explain(data);
		throw new Error(
			`Stirling PDF ${id}: the answer reports an error${code}${text ? `, ${text}` : ''}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : '') +
				warning,
		);
	};
	if (file) {
		// A file has a name; JSON without one can be a refusal.
		if (type === 'application/json' && !filename(response)) {
			checked(parse(bytes.toString('utf8')));
			// No tool here makes JSON.
			throw new Error(
				`Stirling PDF ${id}: the answer was not a file.${warning}`,
			);
		}
		if (!bytes.length)
			throw new Error(`Stirling PDF ${id}: the file is empty.`);
		await look?.(bytes);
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
				? `Stirling PDF accepted ${id}, but its reply could not be read.${warning}`
				: `Stirling PDF ${id}: the answer was not JSON.`,
		);
	return checked(data);
}
