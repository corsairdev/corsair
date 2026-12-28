import { AuthMissingError } from 'corsair/core';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { version } from './package.json';
import type { Changes, Element } from './xml';
import { changesetXml, changesXml, elementXml, readResult } from './xml';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
const MAX_REPLY = 32 * 1024 * 1024;

export function retryAfter(headers: Headers) {
	const value = headers.get('retry-after');
	if (!value) return;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Only a short fixed code goes into an error. Messages can repeat customer data.
function shortCode(value: Unchecked, key: string) {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[A-Za-z0-9_.:-]{1,96}$/.test(String(value)) &&
		!String(value).includes(key)
		? ' (' + value + ')'
		: '';
}
const lacksScope = (text: string, headers: Headers) =>
	/insufficient[ _]?scope/i.test(
		text.slice(0, 2000) + ' ' + headers.get('www-authenticate'),
	);
const reasons: Record<number, string> = {
	400: 'Check the request fields',
	401: 'Reconnect the account',
	402: 'The plan does not cover this',
	403: 'The account or its granted access does not allow this',
	404: 'Not found',
	409: 'Conflicts with the current record',
	422: 'Check the supplied values',
	410: 'It was deleted. elements.getHistory shows its earlier versions',
	413: 'The edits of this changeset are too far apart. Close it and open one for each area',
	429: 'Too many edits or too much read in a short time. Wait some minutes, then do less at once. New accounts have lower limits',
};

// The error body is untrusted JSON, so every step is checked.
function errorCode(value: Unchecked): Unchecked {
	if (!value || typeof value !== 'object') return;
	if ('error' in value) {
		if (value.error && typeof value.error === 'object')
			return 'code' in value.error ? value.error.code : undefined;
		return value.error;
	}
	return 'code' in value ? value.code : undefined;
}

// Which fields were refused. Their names come from the reference. The messages
// beside them can repeat customer data, so they stay out.
function refusedFields(value: Unchecked) {
	if (!value || typeof value !== 'object') return '';
	const inner = 'error' in value ? value.error : undefined;
	const all: Record<string, Unchecked> = {
		...value,
		...(inner && typeof inner === 'object' ? inner : {}),
	};
	const names = ['field_errors', 'fields', 'validation_result', 'errors']
		.map((name) => all[name])
		.filter(
			(group) => group && typeof group === 'object' && !Array.isArray(group),
		)
		// The filter above leaves objects only, which TypeScript can't carry over.
		.flatMap((group) => Object.keys(group as object))
		.filter((name) => /^[\w.]{1,80}$/.test(name));
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[
		/version mismatch/i,
		'Somebody changed it since you read it. Read it again and start from that version',
	],
	[/was closed at/i, 'The changeset is closed. Open a new one'],
	[/doesn't own that changeset/i, 'The changeset belongs to somebody else'],
	[
		/still used by|is used in relation/i,
		'Another element still uses it. Change that one first',
	],
	[
		/requires the nodes|cannot be saved due to/i,
		'It names elements that do not exist or were deleted',
	],
	[
		/bbox size|too many nodes|request a smaller area/i,
		'The area is too large or holds too much. Take a smaller one',
	],
	[
		/access to the API has been blocked/i,
		'The account is blocked for now. Its owner has to read the message on openstreetmap.org',
	],
	[
		/contributor terms/i,
		'The owner of the account has to accept the contributor terms on openstreetmap.org first',
	],
	[/has already been deleted/i, 'It was deleted or hidden before'],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(value: Unchecked, empty = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('success' in value && typeof value.success === 'boolean')
		return !value.success;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return (
		failed && (empty || Object.keys(value).every((k) => REFUSAL.includes(k)))
	);
}
// Whether there is anything in it beside the words for how it went. 0 as an ID, an
// empty record and {"message":"Not saved"} show nothing.
const shows = (value: Unchecked, isId = false): boolean =>
	value && typeof value === 'object'
		? Object.entries(value).some(
				([name, item]) => !REFUSAL.includes(name) && shows(item),
			)
		: Boolean(value === 0 ? !isId : value) && !(isId && value === '0');
// Finds a value by a path such as data.id.
const at = (value: Unchecked, path: string): Unchecked =>
	path
		.split('.')
		.reduce<Unchecked>(
			(node, name) =>
				node && typeof node === 'object' ? Reflect.get(node, name) : undefined,
			value,
		);
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
function saysDone(value: Unchecked, route: Route): boolean {
	if (Array.isArray(value))
		return (
			!route.empty &&
			(value.length > 0 || Boolean(route.mayBeEmpty)) &&
			value.every((row) => saysDone(row, route))
		);
	if (value === null || typeof value !== 'object')
		return !route.empty || value === null || value === true;
	if (route.empty || !Object.keys(value).length)
		return (
			Object.values(value).every((item) => item === null) &&
			Boolean(route.empty || route.mayBeEmpty)
		);
	return (
		!route.tells ||
		route.tells.some((path) =>
			shows(at(value, path), /(^|[._])(id|uuid)$|[a-z]I[dD]$/i.test(path)),
		)
	);
}
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

function toFields(fields: Unchecked) {
	const form = new URLSearchParams();
	// The body of these routes is an object, checked by its schema.
	for (const [name, value] of Object.entries((fields ?? {}) as object))
		if (value !== undefined)
			form.append(name, Array.isArray(value) ? value.join(',') : String(value));
	return form.toString();
}
const MAX_UPLOAD = 25 * 1024 * 1024;
/** A form with files in it. Links are read before the vendor is called. */
async function toMultipart(fields: Unchecked, files: readonly string[]) {
	const form = new FormData();
	// The body of these routes is an object, checked by its schema.
	for (const [name, value] of Object.entries((fields ?? {}) as object)) {
		if (value === undefined) continue;
		if (files.includes(name)) {
			const { file, filename } = await resolveFileInput(value, {
				maxBytes: MAX_UPLOAD,
				httpsOnly: true,
			});
			form.append(name, file, filename);
		} else form.append(name, String(value));
	}
	return form;
}
/** The name the vendor gives the file, or one of ours. */
const nameOf = (headers: Headers, fallback?: string) =>
	/filename\*?=(?:UTF-8'')?"?([^";\r\n]+)/i.exec(
		headers.get('content-disposition') ?? '',
	)?.[1] ?? fallback;
/** The XML for an edit. Its fields were checked by the schema of the operation. */
function xmlBody(kind: 'changeset' | 'element' | 'changes', args: Fields) {
	const changeset = args.changeset_id as number | string;
	if (kind === 'element') return elementXml(changeset, args.element as Element);
	if (kind === 'changes') return changesXml(changeset, args as Changes);
	const { comment, source, tags } = args as {
		comment: string;
		source?: string;
		tags?: Record<string, string>;
	};
	return changesetXml({
		...tags,
		comment,
		...(source ? { source } : {}),
		created_by: 'Corsair',
	});
}

// OpenStreetMap allows two downloads at the same time.
const MAX_READS = 2;
let reading = 0;
const waiting: (() => void)[] = [];
async function inTurn<T>(run: () => Promise<T>) {
	if (reading < MAX_READS) reading++;
	else await new Promise<void>((go) => waiting.push(go));
	try {
		return await run();
	} finally {
		const next = waiting.shift();
		if (next) next();
		else reading--;
	}
}

async function readBody(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > MAX_REPLY) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

export async function send(
	key: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('openstreetmap', 'access_token');
	const element = args.element as Element | undefined;
	const url = new URL(
		(route.host ?? 'https://api.openstreetmap.org') +
			route.path
				.replace(':type', element?.type ?? '')
				.replace(':id', String(element?.id ?? ''))
				.replace(/\{(\w+)\}/g, (_, n: string) =>
					encodeURIComponent(String(args[n])),
				),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		if (field === route.spread) {
			for (const [key, item] of Object.entries(value as object))
				url.searchParams.append(key, String(item));
			continue;
		}
		if (route.quoted?.includes(field)) {
			url.searchParams.set(name, '"' + String(value) + '"');
			continue;
		}
		if (route.json?.includes(field))
			url.searchParams.set(name, JSON.stringify(value));
		else if (!Array.isArray(value)) url.searchParams.set(name, String(value));
		else if (route.lists === 'csv' || route.csv?.includes(field))
			url.searchParams.set(name, value.join(','));
		else
			for (const item of value)
				url.searchParams.append(
					route.lists === 'brackets' ? name + '[]' : name,
					String(item),
				);
	}
	if (route.box && args.bbox) {
		const { west, south, east, north } = args.bbox as Record<string, number>;
		url.searchParams.set('bbox', [west, south, east, north].join(','));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		// Their usage policy asks for the app and its version.
		'User-Agent': `Corsair-Openstreetmap/${version} (+https://corsair.dev)`,
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | FormData | undefined;
	if (args.body instanceof FormData) body = args.body;
	else if (route.xml) {
		body = xmlBody(route.xml, args);
		headers.set('Content-Type', 'application/xml');
	} else if (route.files) body = await toMultipart(args.body, route.files);
	else if (route.urlencoded) {
		body = toFields(args.body);
		headers.set('Content-Type', 'application/x-www-form-urlencoded');
	} else {
		const content = route.fixed
			? {
					...route.fixed,
					// Routes with fixed values have an object body, checked by its schema.
					...(args.body as object | undefined),
				}
			: args.body;
		if (content !== undefined && route.method !== 'GET')
			body = JSON.stringify(content);
		if (route.method !== 'GET') headers.set('Content-Type', 'application/json');
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method: route.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(route.timeout ?? 60_000),
		});
	} catch {
		throw new Error('OpenStreetMap ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('OpenStreetMap ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'OpenStreetMap ' +
					id +
					' reply is over 32 MB, which is more than this can read.' +
					warning,
			);
		bytes = Buffer.alloc(0);
	}
	const text = route.binary && response.ok ? '' : bytes.toString('utf8');
	let value: Unchecked = null;
	let malformed = false;
	try {
		if (route.binary && response.ok) {
			if (!bytes.length) throw new Error('empty');
			value = toFileOutput(
				bytes,
				response.headers.get('content-type')?.split(';')[0]?.trim() ||
					'application/octet-stream',
				{ filename: nameOf(response.headers, route.filename) },
			);
		} else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
		// Refusals are a line of text. It picks one of the hints and is not passed on.
		if (!response.ok) value = text.slice(0, 2000);
	}
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const status = refused
			? innerStatus(value)
			: // A missing scope is a permission. A new token would not help.
				response.status === 401 && lacksScope(text, response.headers)
				? 403
				: response.status;
		const message =
			((status === 429 ? undefined : hint(value)) ??
				reasons[status] ??
				(status >= 500 ? 'Service unavailable' : 'Request refused')) +
			shortCode(errorCode(value), key) +
			refusedFields(value) +
			'.' +
			(status >= 500 || status === 408 ? warning : '');
		throw new ApiError(
			{ method: route.method, url: id },
			// Callers that read the body get this sentence too, never the vendor's text.
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: { message },
			},
			'OpenStreetMap ' + id + ' failed with ' + status + '. ' + message,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'OpenStreetMap ' + id + ' returned an unreadable reply.'
				: 'OpenStreetMap accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'OpenStreetMap answered ' +
				id +
				' in a way it does not document.' +
				warning,
		);
	if (route.empty) return null;
	if (route.gives) {
		const given =
			route.xml === 'changes' && typeof value === 'string'
				? readResult(value, args as Changes)
				: value;
		return { [route.gives]: given };
	}

	return value;
}

type Caller = { key: string; _refreshAuth?: () => Promise<string> };
// Core renews a rejected token for reads. A refused write never ran, so it can
// be sent once more with the new token. A second refusal is final.
export async function withRenewal<T>(
	ctx: Caller,
	riskLevel: Route['riskLevel'],
	run: (key: string) => Promise<T>,
): Promise<T> {
	try {
		return await run(ctx.key);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			riskLevel === 'read'
		)
			throw error;
		// An upload takes several calls. The next one starts with the new token.
		ctx.key = await ctx._refreshAuth();
		return run(ctx.key);
	}
}
export const sendAuthorized = (ctx: Caller, id: Id, args: Fields) =>
	withRenewal(ctx, routes[id].riskLevel, (key) => {
		const run = () => send(key, id, args, routes[id]);
		return routes[id].riskLevel === 'read' ? inTurn(run) : run();
	});
