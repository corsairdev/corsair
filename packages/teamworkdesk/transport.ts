import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { Link } from './shape';
import { shape } from './shape';

export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query?: readonly string[];
	/** Query lists sent as one comma-separated value. */
	comma?: readonly string[];
	body?: 'json' | 'form' | 'multipart' | 'raw';
	/** The name the record goes out under. */
	wrap?: string;
	/** Arguments that name other records. */
	links?: Readonly<Record<string, Link>>;
	/** The `body` argument is the whole request body. */
	whole?: boolean;
	files?: readonly string[];
	/** Values this operation always sends. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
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
	code?: unknown;
	// Read from an untrusted reply and checked before use.
	fields?: unknown;
};

const MB = 1024 * 1024;

/** Our own words as the body of an error, because a caller may read nothing else of it. The warning stays when they are cut. */
export const told = (words: string, warning = '') => ({
	message: words.slice(0, 200 - warning.length) + warning,
});

/** A request that was refused here, so nothing was sent. */
export const notSent = (id: string, words: string) =>
	new ApiError(
		{ method: 'POST', url: id },
		{
			url: id,
			ok: false,
			status: 400,
			statusText: 'Not sent',
			body: told(words),
		},
		words,
	);

/** No answer, or one that does not say what happened. It has no status, so that nobody takes it for a fault that passes when the call is sent again. */
export class TeamworkDeskAPIError extends Error {
	override readonly name = 'TeamworkDeskAPIError';
	readonly body: { message: string };
	constructor(words: string, warning = '') {
		super(words + warning);
		this.body = told(words, warning);
	}
}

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
	if (!header) {
		const seconds = Number(
			response.headers.get('X-Rate-Limit-Reset') || Number.NaN,
		);
		// A larger number would be a moment, not a wait.
		return seconds <= 3600 ? Math.max(0, seconds) * 1000 : undefined;
	}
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

/** Whether a reply is a saved record: one with an id. The id of the call itself is not one. */
// The reply has passed no schema yet.
const isRecord = (data: unknown) =>
	Object.entries(Object(data)).some(
		([name, value]) =>
			/^id$|_id$|[a-z]I[dD]$/.test(name) &&
			!/(request|trace|correlation)_?id$/i.test(name) &&
			['string', 'number'].includes(typeof value) &&
			Boolean(value),
	);

const NO =
	/^(error|fail(ed|ure)?|reject(ed)?|refused|denied|declined|invalid|not[ _-]?(saved|done|found|allowed|accepted))$/i;

/** A reply can say no with a status that says yes. */
// The reply has passed no schema yet.
function refused(route: Route, data: unknown) {
	const { error, errors, success, ok, status, code, statusCode } = Object(data);
	return (
		success === false ||
		ok === false ||
		// Beside an id, or in a read, these are the values of the record: a task can be saved as "Failed".
		(route.riskLevel !== 'read' &&
			!isRecord(data) &&
			(NO.test(String(status)) ||
				[status, code, statusCode].some((value) =>
					/^[45]\d\d$/.test(String(value)),
				))) ||
		(!route.mixed && Boolean(error || Object.keys(Object(errors)).length))
	);
}

/** One path part. A value that would leave its place in the path is refused. */
// Arguments are typed per operation; here they are looked up by name.
function segment(id: string, name: string, value: unknown) {
	const text = String(value ?? '');
	const wrong = /^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/;
	if (
		(typeof value !== 'string' && typeof value !== 'number') ||
		!text ||
		wrong.test(text)
	)
		throw notSent(id, `Invalid ${name}. Nothing was sent.`);
	return encodeURIComponent(text);
}

const NAMES: Partial<Record<string, string>> = {
	agents: 'agentIds',
	customers: 'customerIds',
	companies: 'companyIds',
	'companies[]': 'companyIds',
	'excludeCompanies[]': 'excludeCompanyIds',
	inboxes: 'inboxIds',
	excludeInboxes: 'excludeInboxIds',
	statuses: 'statusIds',
	priorities: 'priorityIds',
	types: 'typeIds',
	sources: 'sourceIds',
	tags: 'tagIds',
	'tagIds[]': 'tagIds',
	excludeTags: 'excludeTagIds',
	ids: 'viewIds',
};
/** The argument that fills a query name: `filter[status]` is given as `status`. */
const argument = (name: string) =>
	NAMES[name] ??
	name
		.replace('[]', '')
		.replace(
			/^\w+\[(\w+)\](?:\[(\w+)\])?$/,
			(_, field: string, more?: string) => (more ? `${field}_${more}` : field),
		);

function filename(response: Response) {
	const header = response.headers.get('Content-Disposition') ?? '';
	const coded = /filename\*=UTF-8'[^']*'([^;\s]+)/i.exec(header)?.[1];
	let name = /filename="?([^";]+)"?/i.exec(header)?.[1]?.trim();
	try {
		if (coded) name = decodeURIComponent(coded).trim();
	} catch {
		// The plain name stays when the other one cannot be read.
	}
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
	const whole = route.whole
		? args.body
		: { ...Object.fromEntries(fields), ...route.fixed };
	if (route.body === 'json') {
		headers['Content-Type'] = route.contentType ?? 'application/json';
		return JSON.stringify(shape(route, Object(whole)));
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
						maxBytes: 100 * MB,
						httpsOnly: true,
					})
				).file,
			);
	}
	return form;
}

/** Marks a file whose name was read off its address. */
const FROM_ADDRESS = 'X-Name-From-Address';
const sameName = (part: string, name: string) => {
	try {
		return decodeURIComponent(part) === name;
	} catch {
		return part === name;
	}
};

/** Teamwork Desk can answer for a file with the address where it is kept. That address needs no key, so it gets none. */
async function kept(id: string, location: string | null) {
	const url =
		location && URL.canParse(location) ? new URL(location) : undefined;
	if (url?.protocol !== 'https:')
		throw new TeamworkDeskAPIError(
			`Teamwork Desk ${id}: the file came without an address to read it from.`,
		);
	// Refuses private addresses, also after another redirect, and sends none of our headers.
	const file = await resolveFileInput(
		{ url: url.href },
		{ httpsOnly: true, maxBytes: 100 * MB },
	).catch(() => undefined);
	// The address works like a key, so it is not repeated.
	if (!file)
		throw new TeamworkDeskAPIError(
			`Teamwork Desk ${id}: the file could not be read from where it is kept.`,
		);
	const last = url.pathname.split('/').at(-1) ?? '';
	return new Response(new Uint8Array(file.bytes), {
		headers: {
			'Content-Type': file.contentType,
			'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(file.filename.replace(/\p{Surrogate}/gu, ''))}`,
			// Only a name of its own says that this is a file and not a refusal.
			...(sameName(last, file.filename) && { [FROM_ADDRESS]: 'yes' }),
		},
	});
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
): Promise<unknown> {
	const used = new Set<string>();
	const path = route.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		used.add(name);
		return segment(id, name, args[name]);
	});
	const url = new URL(target.base + path);
	for (const [name, value] of Object.entries(target.query ?? {}))
		url.searchParams.set(name, value);
	for (const name of route.query ?? []) {
		const field = argument(name);
		used.add(field);
		const value = args[field];
		if (value === undefined || value === null) continue;
		if (Array.isArray(value) && route.comma?.includes(name))
			url.searchParams.append(name, value.join(','));
		else
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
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
			redirect: route.reply === 'file' ? 'manual' : 'error',
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		// The cause can hold the address and headers, so it is not passed on.
		throw new TeamworkDeskAPIError(
			`Teamwork Desk ${id}: no answer from the server.`,
			warning,
		);
	}
	if (route.reply === 'file' && response.status >= 300 && response.status < 400)
		response = await kept(id, response.headers.get('Location'));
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
			words + '.' + (fields.length ? ` Check ${fields.join(', ')}.` : '');
		const unsure = status >= 500 ? warning : '';
		throw new ApiError(
			{ method: route.method, url: id },
			{
				url: id,
				ok: false,
				status,
				statusText: 'Request failed',
				body: told(said, unsure),
			},
			`Teamwork Desk ${id} failed (${status}${code}): ${said}${unsure}`,
			{ retryAfter: retryAfter(response) },
		);
	}
	const file = route.reply === 'file';
	let bytes: Buffer;
	try {
		bytes = await read(response, (file ? 100 : 25) * MB);
	} catch (error) {
		throw new TeamworkDeskAPIError(
			`Teamwork Desk ${id}: ${error instanceof TooLarge ? 'the answer is too large to read' : 'the answer broke off'}.`,
			warning,
		);
	}
	const type = response.headers
		.get('Content-Type')
		?.split(';')[0]
		?.trim()
		.toLowerCase();
	// Any reply: a refusal can come with a good status.
	const checked = (data: unknown) => {
		if (!refused(route, data)) return data;
		const { code, fields, text } = explain(data);
		throw new TeamworkDeskAPIError(
			`Teamwork Desk ${id}: the answer reports an error${code}${text ? `, ${text}` : ''}.` +
				(fields.length ? ` Check ${fields.join(', ')}.` : ''),
			warning,
		);
	};
	if (file) {
		// A file has a name of its own; JSON without one can be a refusal.
		if (
			type === 'application/json' &&
			(!filename(response) || response.headers.has(FROM_ADDRESS))
		)
			checked(parse(bytes.toString('utf8')));
		if (
			type === 'text/html' &&
			(!filename(response) || response.headers.has(FROM_ADDRESS))
		)
			throw new TeamworkDeskAPIError(
				`Teamwork Desk ${id}: a web page came back in place of the file.`,
			);
		if (!bytes.length)
			throw new TeamworkDeskAPIError(`Teamwork Desk ${id}: the file is empty.`);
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
		throw new TeamworkDeskAPIError(
			warning
				? `Teamwork Desk accepted ${id}, but its reply could not be read.`
				: `Teamwork Desk ${id}: the answer was not JSON.`,
			warning,
		);
	return checked(data);
}
