import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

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
const reasons: Record<number, string> = {
	400: 'Check the request fields',
	401: 'Reconnect the account',
	402: 'The plan does not cover this',
	403: 'The account or its granted access does not allow this',
	404: 'Not found',
	405: 'The user behind this API key has no right to this in DoorLoop',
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
	return 'errorCode' in value
		? value.errorCode
		: 'code' in value
			? value.code
			: undefined;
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
		return !value.success;
	const bare = Object.keys(value).every((k) => REFUSAL.includes(k));
	// {"status":"error","message":"..."} refuses. A record can have a status of its own.
	if (
		bare &&
		'status' in value &&
		/^(error|fail\w*|denied|refused)$/i.test(String(value.status))
	)
		return true;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return failed && (empty || bare);
}
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
// Where the reference shows no reply, a bare sentence has to say that it worked.
const WORKED =
	/\b(ok|success\w*|created|added|updated|saved|deleted|removed|archived|sent|scheduled|refreshed|completed?|dispatched)\b/i;
const FAILED =
	/\b(not|no|un\w*able|fail\w*|error\w*|invalid|denied|cannot|can't)\b/i;
function saysItWorked(value: Unchecked): boolean {
	if (value === null) return true;
	if (Array.isArray(value))
		return value.every((item) =>
			item && typeof item === 'object'
				? !saysNo(item) && saysItWorked(item)
				: typeof item !== 'string' || !FAILED.test(item),
		);
	if (typeof value !== 'object')
		return (
			value === true ||
			(typeof value === 'string' && WORKED.test(value) && !FAILED.test(value))
		);
	const items = Object.entries(value).filter(
		([, item]) => item !== null && item !== '',
	);
	if (items.some(([name]) => !REFUSAL.includes(name))) return true;
	const words = items
		.filter(([, item]) => typeof item === 'string')
		.map(([, item]) => item)
		.join(' ');
	return (
		!items.length ||
		(WORKED.test(words) && !FAILED.test(words)) ||
		items.every(([, item]) => item === true)
	);
}
function saysDone(value: Unchecked, route: Route): boolean {
	if (route.open) return saysItWorked(value);
	if (Array.isArray(value) && route.tells)
		return (
			value.length > 0 &&
			value.every((item) => typeof item !== 'object' || saysDone(item, route))
		);
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		return !route.empty || value === null || value === true;
	const names = Object.entries(value)
		.filter(([, item]) => item !== null && item !== false && item !== '')
		.map(([name]) => name);
	if (route.empty || !Object.keys(value).length)
		return !names.length && Boolean(route.empty || route.mayBeEmpty);
	// A switch that is off now, or an amount of 0, is an answer too.
	return (
		!route.tells ||
		route.tells.some(
			(name) => name in value && !['', null].includes(Reflect.get(value, name)),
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

// A download can lead to where the file is stored. The key stays with DoorLoop.
async function stored(place: URL, id: string) {
	if (place.protocol !== 'https:')
		throw new Error(
			'DoorLoop ' + id + ' led to an address without encryption.',
		);
	try {
		return await fetch(place, {
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		throw new Error('DoorLoop ' + id + ' connection failed.');
	}
}

export async function send(
	key: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('doorloop', 'api_key');
	const url = new URL(
		(route.host ?? 'https://app.doorloop.com/api') +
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
		Authorization: 'Bearer ' + key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Doorloop/0.1',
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
		// A look-up before a change gets the input of that change, and a GET has no body.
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
		throw new Error('DoorLoop ' + id + ' connection failed.' + warning);
	}
	const place = response.headers.get('location');
	if (route.binary && place && response.status >= 301 && response.status <= 308)
		response = await stored(new URL(place, url), id);
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('DoorLoop ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'DoorLoop ' +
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
		// A bare sentence, where the reference shows no reply.
		if (route.open && response.ok && !/[<{[]/.test(text) && saysItWorked(text))
			value = { message: text.trim() };
		else malformed = true;
	}
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const status = refused ? innerStatus(value) : response.status;
		throw new ApiError(
			{ method: route.method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'DoorLoop ' +
				id +
				' failed with ' +
				status +
				'. ' +
				(reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused')) +
				shortCode(errorCode(value), key) +
				refusedFields(value) +
				'.' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'DoorLoop ' + id + ' returned an unreadable reply.'
				: 'DoorLoop accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'DoorLoop answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;

	return value;
}

type Caller = { key: string };
const isRecord = (value: Unchecked): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
// An object inside a record keeps its other fields too. A list is replaced as a whole.
// DoorLoop empties a field that is left out, so that is what null does here.
function merged(saved: Fields, change: Fields): Fields {
	const all = { ...saved };
	for (const [name, value] of Object.entries(change)) {
		const old = saved[name];
		if (value === undefined) continue;
		if (value === null) delete all[name];
		else
			all[name] = isRecord(old) && isRecord(value) ? merged(old, value) : value;
	}
	return all;
}
// The reference shows accounts.get with a list around the account.
function savedRecord(reply: Unchecked) {
	if (!isRecord(reply)) return;
	if (!Array.isArray(reply.data)) return reply;
	const only: Unchecked = reply.data.length === 1 ? reply.data[0] : undefined;
	return isRecord(only) ? only : undefined;
}
export async function sendAuthorized(
	ctx: Caller,
	id: Id,
	args: Fields,
	// The reply depends on the operation, which checks it.
): Promise<Unchecked> {
	const route: Route = routes[id];
	if (!route.merge) return send(ctx.key, id, args, route);
	const { from, needs } = route.merge;
	// The name comes from the route table, whose test looks every one of them up.
	const saved = savedRecord(
		await send(ctx.key, from, args, routes[from as Id]),
	);
	const asked = args[/\{(\w+)\}/.exec(route.path)?.[1] ?? ''];
	// Some records are documented without their ID. One with another ID is not ours.
	const other = saved?.id !== undefined && String(saved.id) !== String(asked);
	if (
		!saved ||
		other ||
		needs.some((name) => saved[name] === undefined || saved[name] === null)
	)
		throw new Error(
			'DoorLoop ' +
				id +
				' stopped: ' +
				from +
				' did not return the whole record, and saving it again would empty the rest. Nothing was changed.',
		);
	if (saved.paymentMethod === 'EPAY')
		throw new Error(
			'DoorLoop ' +
				id +
				' stopped: DoorLoop itself processed this payment. Nothing was changed.',
		);
	// The body is an object, checked by its schema.
	const body = merged(saved, args.body as Fields);
	return send(ctx.key, id, { ...args, body }, route);
}
