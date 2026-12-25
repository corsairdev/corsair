import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
/** The API key and the company it is for. */
export type Credential = { key: string; companyId: string };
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
const reasons: Record<number, string> = {
	400: 'Check the request fields',
	401: 'Reconnect the account',
	402: 'The plan does not cover this',
	403: 'The account or its granted access does not allow this',
	404: 'Not found',
	409: 'Someone changed the record since. Read it again',
	422: 'Check the supplied values',
	429: 'Rate limit reached',
};

// Errors come as {"errors":[{"id","status","title"}]}. The body is untrusted
// JSON, so every step is checked.
function errorCode(value: Unchecked): Unchecked {
	if (!value || typeof value !== 'object' || !('errors' in value)) return;
	return Array.isArray(value.errors) ? value.errors[0]?.id : undefined;
}

const REFUSAL = [
	'meta',
	'success',
	'status',
	'error',
	'errors',
	'code',
	'message',
];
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
// What a change with nothing to report may answer: nothing, true, or a record that
// shows no failure. Anything else is not taken for success.
function isDone(value: Unchecked) {
	if (value === null || value === true) return true;
	if (typeof value !== 'object' || Array.isArray(value)) return false;
	return !['status', 'state', 'result', 'ok', 'success'].some((name) => {
		const said: Unchecked = Reflect.get(value, name);
		return (
			said === false ||
			Number(said) >= 400 ||
			/^false$|err|fail|denied|refus|reject|invalid/i.test(String(said))
		);
	});
}
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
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
	credential: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	// Made by the key builder in index.ts.
	const { key, companyId } = JSON.parse(credential) as Credential;
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('inflow', 'api_key');
	const url = new URL(
		'https://cloudapi.inflowinventory.com/' +
			companyId +
			route.path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		const prefix = route.maps?.[field];
		if (prefix) {
			// The schema of the operation made this an object. A range or a list of
			// values travels as JSON, as inFlow's guide shows for dates.
			for (const [name, item] of Object.entries(value as object))
				if (item !== undefined)
					url.searchParams.set(
						prefix + name + ']',
						typeof item === 'object' ? JSON.stringify(item) : String(item),
					);
			continue;
		}
		if (route.json?.includes(field)) {
			url.searchParams.set(name, JSON.stringify(value));
			continue;
		}
		if (!Array.isArray(value)) url.searchParams.set(name, String(value));
		else if (route.lists === 'csv') url.searchParams.set(name, value.join(','));
		else
			for (const item of value)
				url.searchParams.append(
					route.lists === 'brackets' ? name + '[]' : name,
					String(item),
				);
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: 'application/json;version=2026-10-14',
		'User-Agent': 'Corsair-Inflow/0.1',
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | FormData | undefined;
	if (args.body instanceof FormData) body = args.body;
	else {
		const given = route.fixed
			? {
					...route.fixed,
					// Routes with fixed values have an object body, checked by its schema.
					...(args.body as object | undefined),
				}
			: args.body;
		// inFlow wants the ID in the body, and a new record brings its own.
		const idField = route.create ?? route.update;
		const content = idField
			? {
					[idField]: args.newId ?? args.id,
					// The schema of each operation with an ID made this an object.
					...(given as object),
				}
			: given;
		if (content !== undefined) {
			body = JSON.stringify(content);
			headers.set('Content-Type', 'application/json');
		}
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
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		throw new Error('inFlow Inventory ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error(
				'inFlow Inventory ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'inFlow Inventory ' +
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
		if (route.binary && response.ok) value = bytes;
		else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const status = refused ? innerStatus(value) : response.status;
		throw new ApiError(
			{ method: route.method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'inFlow Inventory ' +
				id +
				' failed with ' +
				status +
				'. ' +
				(reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused')) +
				shortCode(errorCode(value), key) +
				'.' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'inFlow Inventory ' + id + ' returned an unreadable reply.'
				: 'inFlow Inventory accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.empty) {
		if (!isDone(value))
			throw new Error(
				'inFlow Inventory accepted ' +
					id +
					', but its reply was unexpected.' +
					warning,
			);
		return null;
	}
	return value;
}

export async function sendAuthorized(
	ctx: { key: string },
	id: Id,
	args: Fields,
	newId?: string,
): Promise<Unchecked> {
	const route: Route = routes[id];
	if (route.exists) await find(ctx.key, id, args.id, route);
	const body = route.ids ? withIds(args.body, route.ids) : args.body;
	const reply = await send(ctx.key, id, { ...args, body, newId }, route).catch(
		(error) => {
			// The new record may be there, so whoever checks gets the ID to look for.
			const lost = !(error instanceof ApiError) || error.status >= 500;
			if (newId && lost && error instanceof Error)
				error.message += named(newId);
			throw error;
		},
	);
	if (id.startsWith('webhooks.'))
		for (const item of Array.isArray(reply) ? reply : [reply])
			if (item && typeof item === 'object') {
				hideAddress(item, 'url');
				// The signing secret is for whoever makes the webhook, and only then.
				if (id !== 'webhooks.create') Reflect.deleteProperty(item, 'secret');
			}
	return reply;
}
/** The end of an error after a change that may have gone through. */
export const named = (newId: string) =>
	' The new record would have the ID ' + newId + '.';
// inFlow asks for an ID on every new line of an order, a count or a price list.
// `ids` names the field for each list. A line that has one is a stored line.
function withIds(value: Unchecked, ids: NonNullable<Route['ids']>): Unchecked {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => {
			const field = ids[name];
			if (!field || !item || typeof item !== 'object')
				return [name, withIds(item, ids)];
			const own = (line: Fields) => {
				const { [field]: known, ...rest } = line;
				return {
					[field]: known ?? crypto.randomUUID(),
					...Object(withIds(rest, ids)),
				};
			};
			return [name, Array.isArray(item) ? item.map(own) : own({ ...item })];
		}),
	);
}
// inFlow adds a record when the ID of an update does not exist. So this looks
// first, and anything but that very record stops the update.
async function find(key: string, id: Id, recordId: Unchecked, route: Route) {
	const look = (path: string, args: Fields) =>
		send(key, id, args, {
			method: 'GET',
			path,
			query: ['count', 'after'],
			riskLevel: 'read',
			description: '',
		});
	const idOf = (item: Unchecked): Unchecked =>
		item && typeof item === 'object'
			? Reflect.get(item, route.update ?? '')
			: undefined;
	const same = (item: Unchecked) =>
		String(idOf(item)).toLowerCase() === String(recordId).toLowerCase();
	if (!route.listed) {
		if (same(await look(route.exists + '/{id}', { id: recordId }))) return;
	} else {
		// Custom fields can't be read one by one, so this goes through their list.
		let after: Unchecked;
		for (let page = 0; page < 20; page++) {
			const items = await look(route.exists ?? '', { count: 100, after });
			if (!Array.isArray(items) || !items.length) break;
			if (items.some(same)) return;
			after = idOf(items.at(-1));
			if (!after) break;
		}
	}
	throw new Error(
		'inFlow Inventory ' + id + ' did not find the record. Nothing was changed.',
	);
}

// The login, the path and the query of a saved address can hold a key, so replies
// show only its host. Every input refuses that form.
function hideAddress(record: object, field: string) {
	const address: Unchecked = Reflect.get(record, field);
	if (typeof address !== 'string' || !address) return;
	const url = URL.canParse(address) ? new URL(address) : undefined;
	Reflect.set(
		record,
		field,
		(url?.host ? url.protocol + '//' + url.host : '') + '/***',
	);
}
