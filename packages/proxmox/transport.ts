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
	/** How long to wait for the answer, in milliseconds. A minute, if nothing is said. */
	timeout?: number;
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
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

/**
 * A refusal in our own words. The body has them too, because an API error is often shown by its body alone.
 * A status from 400 to 499 says that nothing was done, so an approval for it can be used again.
 */
export function fault(
	id: string,
	method: Route['method'],
	status: number,
	words: string,
	{
		message = `Proxmox VE ${id}: ${words}`,
		wait,
	}: { message?: string; wait?: number } = {},
) {
	return new ApiError(
		{ method, url: id },
		{
			url: id,
			ok: false,
			status,
			statusText: 'Request failed',
			body: { message: words },
		},
		message,
		{ retryAfter: wait },
	);
}

/**
 * The request went out, and it is not clear how it ended. There is no status, since one could say that nothing was done.
 */
export class ProxmoxAPIError extends Error {
	readonly body: { message: string };
	constructor(id: string, words: string) {
		super(`Proxmox VE ${id}: ${words}`);
		this.name = 'ProxmoxAPIError';
		this.body = { message: words };
	}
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
function refused(route: Route, data: Raw) {
	const { error, errors, success, ok } = Object(data);
	return (
		success === false ||
		ok === false ||
		(!route.mixed && Boolean(error || Object.keys(Object(errors)).length))
	);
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
		throw new Error(`Invalid ${name}`);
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
		// The input schema for a raw body is FileInputSchema.
		const file = await resolveFileInput(whole as FileInput, {
			maxBytes: 25 * MB,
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
				(
					await resolveFileInput(item as FileInput, {
						maxBytes: 25 * MB,
						httpsOnly: true,
					})
				).file,
			);
	}
	return form;
}

/** Why a connection was not made: nobody could check who the server is. The cause can hold the address, so only its code is read. */
function certificate(error: unknown) {
	const code = String(
		((error as { cause?: { code?: unknown } } | undefined)?.cause ?? {}).code,
	);
	if (code === 'CERT_HAS_EXPIRED') return 'has expired';
	if (code === 'ERR_TLS_CERT_ALTNAME_INVALID')
		return 'is for another name than the one in the address';
	return /^(?:DEPTH_ZERO_SELF_SIGNED_CERT|SELF_SIGNED_CERT_IN_CHAIN|UNABLE_TO_(?:VERIFY_LEAF_SIGNATURE|GET_ISSUER_CERT(?:_LOCALLY)?))$/.test(
		code,
	)
		? 'is not one that others can check, like the one that Proxmox VE comes with. It needs one from Let’s Encrypt, or a tunnel or a reverse proxy in front of it'
		: undefined;
}

/** The usual reason at a first connection: the address works only inside the network of the server. */
const UNREACHED =
	' Check the address, and that Corsair can reach it. Corsair Cloud needs an address that is open to the internet, not one that works only inside your own network.';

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
		? await encode(route, args, used, headers)
		: undefined;
	const reads = route.riskLevel === 'read';
	const warning = reads ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(route.timeout ?? 60_000),
		});
	} catch (error) {
		const why = certificate(error);
		if (why)
			throw fault(
				id,
				route.method,
				400,
				`the certificate of the server ${why}.${reads ? '' : ' Nothing was changed.'}`,
			);
		// The cause can hold the address and headers, so it is not passed on.
		const late = (error as { name?: unknown })?.name === 'TimeoutError';
		const words = `no answer from the server.${late ? '' : UNREACHED}${warning}`;
		throw reads
			? fault(id, route.method, 504, words)
			: new ProxmoxAPIError(id, words);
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
		const said =
			`${words}.` +
			(fields.length ? ` Check ${fields.join(', ')}.` : '') +
			(status >= 500 ? warning : '');
		throw fault(id, route.method, status, said, {
			message: `Proxmox VE ${id} failed (${status}${code}): ${said}`,
			wait: retryAfter(response),
		});
	}
	const file = route.reply === 'file';
	let bytes: Buffer;
	try {
		bytes = await read(response, (file ? 25 : 25) * MB);
	} catch (error) {
		const large = error instanceof TooLarge;
		const words = `${large ? 'the answer is too large to read' : 'the answer broke off'}.${warning}`;
		throw reads
			? fault(id, route.method, large ? 413 : 502, words)
			: new ProxmoxAPIError(id, words);
	}
	const type = response.headers.get('Content-Type')?.split(';')[0]?.trim();
	// Any reply: a refusal can come with a good status.
	const checked = (data: Raw) => {
		if (!refused(route, data)) return data;
		const { code, fields, text } = explain(data);
		const words =
			`the answer reports an error${code}${text ? `, ${text}` : ''}.` +
			(fields.length ? ` Check ${fields.join(', ')}.` : '') +
			warning;
		throw reads
			? fault(id, route.method, 400, words)
			: new ProxmoxAPIError(id, words);
	};
	if (file) {
		// A file has a name; JSON without one can be a refusal.
		if (type === 'application/json' && !filename(response))
			checked(parse(bytes.toString('utf8')));
		if (!bytes.length) throw fault(id, route.method, 404, 'the file is empty.');
		return toFileOutput(bytes, type || 'application/octet-stream', {
			filename: filename(response),
			maxBytes: 25 * MB,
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
		throw reads
			? fault(id, route.method, 502, 'the answer was not JSON.')
			: new ProxmoxAPIError(
					id,
					`this was accepted, but its reply could not be read.${warning}`,
				);
	return checked(data);
}
