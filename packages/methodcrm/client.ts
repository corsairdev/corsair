import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
/** Stands before a pasted API key, which goes out in another way than a token. */
export const KEY = 'APIKey:';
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
const reasons: Record<number, string> = {
	400: 'Check the request fields',
	401: 'Reconnect the account',
	402: 'The plan does not cover this',
	403: 'The user does not have the right to do this',
	404: 'Not found',
	409: 'Conflicts with the current record',
	422: 'Check the supplied values',
	429: 'Rate limit reached',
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

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(value: Unchecked, empty = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('success' in value && typeof value.success === 'boolean')
		// Someone can have a field of that name, so a record is no refusal.
		return (
			!value.success && Object.keys(value).every((k) => REFUSAL.includes(k))
		);
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return (
		failed && (empty || Object.keys(value).every((k) => REFUSAL.includes(k)))
	);
}
// An empty record or list says as little as no field at all.
const filled = (item: Unchecked) =>
	item !== undefined &&
	item !== null &&
	item !== false &&
	item !== '' &&
	!(typeof item === 'object' && !Object.keys(item).length);
/** The value at a path such as transfer.id. */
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
function saysDone(value: Unchecked, route: Route) {
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		return !route.empty || value === null || value === true;
	if (route.empty || !Object.keys(value).length)
		return (
			!Object.values(value).some(filled) &&
			Boolean(route.empty || route.mayBeEmpty)
		);
	return !route.tells || route.tells.some((path) => filled(at(value, path)));
}

/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

// Contacts carry the password of the customer portal. It stays out of every reply, also
// out of the records of another table that come along, and so does a hash of one.
function dropPasswords(value: Unchecked): void {
	if (!value || typeof value !== 'object') return;
	for (const [name, item] of Object.entries(value))
		if (/password/i.test(name)) Reflect.deleteProperty(value, name);
		else dropPasswords(item);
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
		throw new AuthMissingError('methodcrm', 'access_token');
	const url = new URL(
		(route.host ?? 'https://rest.method.me/api/v1') +
			route.path.replace(/\{(\w+)\}/g, (_, n: string) =>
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
	const headers = new Headers({
		// The key builder marks a pasted key. A sign-in token has no mark.
		Authorization: key.startsWith(KEY)
			? 'APIKey ' + key.slice(KEY.length)
			: 'Bearer ' + key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Methodcrm/0.1',
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | FormData | undefined;
	if (args.body instanceof FormData) body = args.body;
	else {
		const content = route.fixed
			? {
					...route.fixed,
					// Routes with fixed values have an object body, checked by its schema.
					...(args.body as object | undefined),
				}
			: args.body;
		if (content !== undefined) body = JSON.stringify(content);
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
		throw new Error('Method CRM ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Method CRM ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Method CRM ' +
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
			value = {
				contentType:
					response.headers.get('content-type') ?? 'application/octet-stream',
				size: bytes.length,
				base64: bytes.toString('base64'),
			};
		} else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const wait = retryAfter(response.headers);
		// "API calls quota exceeded! maximum admitted 6000 per 1d." No short wait helps.
		const dayIsOver = response.status === 429 && /\bper \d*d\b/i.test(text);
		const status = refused ? innerStatus(value) : response.status;
		const message =
			'Method CRM ' +
			id +
			' failed with ' +
			status +
			'. ' +
			(reasons[status] ??
				(status >= 500 ? 'Service unavailable' : 'Request refused')) +
			shortCode(errorCode(value), key) +
			refusedFields(value) +
			'.' +
			(status >= 500 || status === 408 ? warning : '');
		throw new ApiError(
			{ method: route.method, url: id },
			// The body is what reaches the caller, so it holds our own sentence.
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: { message },
			},
			message,
			{ retryAfter: dayIsOver ? Math.max(wait ?? 0, 3_600_000) : wait },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'Method CRM ' + id + ' returned an unreadable reply.'
				: 'Method CRM accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Method CRM answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;

	dropPasswords(value);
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
const tableInfo = z.looseObject({
	fields: z.array(
		z.looseObject({
			name: z.string(),
			creatable: z.boolean().nullish(),
			mutable: z.boolean().nullish(),
		}),
	),
});
type Row = Record<string, Unchecked>;

// Method saves what it knows and drops every other field without a word, so a
// misspelled name looks like a finished change. The names are compared first.
async function checkFields(key: string, id: Id, table: string, body: Row) {
	const nothing = (why: string) =>
		new Error('Method CRM ' + id + ' sent nothing: ' + why + '.');
	const children: [string, Row[]][] = [];
	const compare = async (
		name: string,
		rows: [Row, 'creatable' | 'mutable'][],
	) => {
		const reply = await send(
			key,
			'tables.getFields',
			{ table: name },
			routes['tables.getFields'],
		);
		const known = tableInfo.safeParse(reply).data?.fields;
		if (!known?.length)
			throw nothing('the fields of ' + name + ' could not be read');
		for (const [row, change] of rows)
			for (const field of Object.keys(row)) {
				const found = known.find((k) => k.name === field);
				if (found?.[change] === false)
					throw nothing(name + ' does not let you set ' + field);
				if (found) continue;
				const near = known.find(
					(k) => k.name.toLowerCase() === field.toLowerCase(),
				);
				throw nothing(
					name + ' has no field ' + field + (near ? ', only ' + near.name : ''),
				);
			}
	};
	const own: Row = {};
	// The schema lets only lists through under such a name.
	for (const [name, value] of Object.entries(body))
		if (name.startsWith('__')) children.push([name.slice(2), value as Row[]]);
		else own[name] = value;
	await compare(table, [
		[own, routes[id].method === 'POST' ? 'creatable' : 'mutable'],
	]);
	for (const [name, rows] of children)
		await compare(
			name,
			rows.map((row) => {
				// A line with an ID is changed, one without is added.
				const { RecordID, ...rest } = Object(row);
				return [rest, RecordID === undefined ? 'creatable' : 'mutable'];
			}),
		);
}
const checked: Partial<Record<Id, string | true>> = {
	'leads.create': 'Customer',
	'contacts.create': 'Contacts',
	'contacts.update': 'Contacts',
	'activities.create': 'Activity',
	'activities.update': 'Activity',
	'records.create': true,
	'records.update': true,
};
export const sendAuthorized = (ctx: Caller, id: Id, args: Fields) =>
	withRenewal(ctx, routes[id].riskLevel, async (key) => {
		const table = checked[id];
		if (table)
			await checkFields(
				key,
				id,
				table === true ? String(args.table) : table,
				// The body of these is a record of fields, checked by its schema.
				args.body as Row,
			);
		return send(key, id, args, routes[id]);
	});
