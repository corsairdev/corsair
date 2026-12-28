import { AuthMissingError } from 'corsair/core';
import { ApiError, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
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
	401: 'The key is wrong, was revoked or has expired. DoorLoop keys last 90 days: make a new one under Settings, Zapier & API Keys',
	402: 'The plan does not cover this',
	403: 'The key does not allow this, or DoorLoop blocked these requests for a while. Wait some minutes before you try again',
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
	if ('error_code' in value) return value.error_code;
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
	const names = Object.keys(value);
	const bare = names.every((k) => REFUSAL.includes(k));
	// {"status":"error","message":"..."} refuses, also beside success: true. A record can
	// have a status of its own.
	if (
		bare &&
		'status' in value &&
		/^(error|fail\w*|denied|refused)$/i.test(String(value.status))
	)
		return true;
	if ('success' in value && typeof value.success === 'boolean')
		return !value.success;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return failed && (empty || bare);
}
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
// Where the reference shows no reply, a sentence has to say that it worked.
const WORKED =
	/\b(ok|success\w*|created|added|updated|saved|deleted|removed|archived|sent|scheduled|refreshed|completed?|dispatched)\b/i;
// "wasn't deleted", "nothing deleted" and "rejected" name the same change and deny it.
const FAILED =
	/\b(not|no|none|nothing|nobody|never|neither|nor|zero|0|without|unable|un(success|chang|sav|sent|deliver)\w*|fail\w*|error\w*|invalid|denied|reject\w*|refus\w*|declined|forbidden|cannot|skipped|ignored|partial\w*|except|but|however)\b|\b(is|was|are|were|do|does|did|has|have|had|ca|wo|could|would|should)n(['’ʼ`]|&#0*39;|&apos;|&rsquo;)?t\b/i;
// Nothing in it: {}, [], {"id":0} or {"data":{}}.
const blank = (value: Unchecked): boolean =>
	value && typeof value === 'object'
		? Object.values(value).every(blank)
		: !value || value === '0';
// ids are the IDs in the path. A record that comes back with one of them has a status and
// a message of its own, which say nothing about the request.
function saysItWorked(value: Unchecked, ids: readonly string[] = []): boolean {
	if (value === null || value === true) return true;
	if (typeof value === 'string')
		return WORKED.test(value) && !FAILED.test(value);
	if (typeof value !== 'object') return false;
	if (Array.isArray(value))
		return value.every((item) => !blank(item) && saysItWorked(item, ids));
	// Untrusted JSON: any of these can be missing or of any type.
	const {
		status,
		code,
		success,
		message,
		detail,
		error,
		errors,
		data,
		...record
	} = value as Partial<Record<string, Unchecked>>;
	if (
		!blank(error) ||
		!blank(errors) ||
		success === false ||
		[status, code].some((n) => Number(n) >= 400)
	)
		return false;
	const own = !blank(record.id) && ids.includes(String(record.id));
	if (
		!own &&
		[status, message].some(
			(item) => typeof item === 'string' && FAILED.test(item),
		)
	)
		return false;
	// Django puts its errors there.
	if (typeof detail === 'string' && !saysItWorked(detail)) return false;
	// A frame promises a record. An empty one is only fine beside a clear yes.
	if (!blank(data)) return saysItWorked(data, ids);
	if (
		success === true ||
		status === true ||
		/^(ok|success\w*|20\d)$/i.test(String(status))
	)
		return true;
	if (data !== undefined) return false;
	// {"result":"error"} holds a word and no record.
	if (Object.keys(record).length)
		return (
			!blank(record) &&
			!['result', 'state', 'outcome'].some((name) =>
				/^(error|fail\w*|denied|rejected|refused)$/i.test(String(record[name])),
			)
		);
	const words = [status, message, detail]
		.filter((item) => typeof item === 'string' && item)
		.join(' ');
	return (
		!Object.keys(value).length || (WORKED.test(words) && !FAILED.test(words))
	);
}
// A value on a path such as data.id.
const at = (value: Unchecked, path: string): Unchecked =>
	path
		.split('.')
		.reduce<Unchecked>(
			(node, name) =>
				node && typeof node === 'object' ? Reflect.get(node, name) : undefined,
			value,
		);
// An ID of 0 stands for no record. A switch that is off, or an amount of 0, is an answer.
function proves(value: Unchecked, path: string) {
	const found = at(value, path);
	if (found === undefined || found === null || found === '') return false;
	return (
		!/(^|[._])(id|ID|uuid)$|[a-z]I[dD]$/.test(path) ||
		!['0', 'false'].includes(String(found))
	);
}
function saysDone(
	value: Unchecked,
	route: Route,
	ids: readonly string[],
): boolean {
	if (route.open) {
		const all = Array.isArray(value) ? value : [value];
		const { tells } = route;
		return (
			saysItWorked(value, ids) &&
			(!tells ||
				(all.length > 0 &&
					all.every((item) => tells.some((path) => proves(item, path)))))
		);
	}
	if (Array.isArray(value) && route.tells)
		return (
			value.length > 0 && value.every((item) => saysDone(item, route, ids))
		);
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		// Nothing at all is only an answer where the reference shows no body. A change that is
		// proven by a field of its reply isn't done without it.
		return route.empty ? value === null || value === true : !route.tells;
	const names = Object.entries(value)
		.filter(([, item]) => item !== null && item !== false && item !== '')
		.map(([name]) => name);
	if (route.empty || !Object.keys(value).length)
		return !names.length && Boolean(route.empty || route.mayBeEmpty);
	return !route.tells || route.tells.some((path) => proves(value, path));
}
// 1, "1" and true are the same answer, and so are 1000 and "1000.00".
function plain(value: Unchecked) {
	const text = String(typeof value === 'boolean' ? Number(value) : value)
		.trim()
		.toLowerCase();
	return /^-?\d{1,15}(\.\d+)?$/.test(text) ? Number(text) : text;
}
/** What was saved, when it isn't what the request asked for. */
function saved(asked: Unchecked, value: Unchecked, route: Route) {
	const wanted = Object.entries(route.repeats ?? {}).map(
		([name, path]) => [path, [at(asked, name)]] as const,
	);
	for (const [path, right] of [
		...wanted,
		...Object.entries(route.becomes ?? {}),
	]) {
		const found = at(value, path);
		if (
			found === undefined ||
			found === null ||
			right[0] === undefined ||
			right[0] === null
		)
			continue;
		if (!right.some((item) => plain(item) === plain(found)))
			// Text can be a name that a customer chose. Only numbers and switches are shown.
			return typeof right[0] !== 'string' && typeof plain(found) === 'number'
				? path + ' is ' + found + ' and not ' + right[0]
				: path + ' is not what was asked for';
	}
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
	// Reads from public addresses only, also after another redirect, and sends no header.
	const file = await resolveFileInput(
		{ url: place.href },
		{ httpsOnly: true, maxBytes: MAX_REPLY },
	).catch(() => undefined);
	// The address can open the file for anybody, so the error doesn't repeat it.
	if (!file)
		throw new Error(
			'DoorLoop ' +
				id +
				' failed. The file could not be read from where it is stored, or is over 32 MB.',
		);
	return new Response(new Uint8Array(file.bytes), {
		headers: { 'Content-Type': file.contentType },
	});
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
	const content = route.fixed
		? {
				...route.fixed,
				// Routes with fixed values have an object body, checked by its schema.
				...(args.body as object | undefined),
			}
		: args.body;
	let body: string | FormData | undefined;
	if (content instanceof FormData) body = content;
	else {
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
		const message =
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
			(status >= 500 || status === 408 ? warning : '');
		throw new ApiError(
			{ method: route.method, url: id },
			// Callers that show the body get this sentence, never the vendor's own text.
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: { message },
			},
			message,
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
	const ids = [...route.path.matchAll(/\{(\w+)\}/g)].map(([, name]) =>
		String(args[name!]),
	);
	if (route.riskLevel !== 'read' && !saysDone(value, route, ids))
		throw new Error(
			'DoorLoop answered ' + id + ' in a way it does not document.' + warning,
		);
	const other = saved(content, value, route);
	if (other)
		throw new Error(
			'DoorLoop answered ' +
				id +
				', but in its reply ' +
				other +
				'. ' +
				(route.advice ?? 'Read the record first, and do not send this again.'),
		);
	if (route.empty) return null;

	return value;
}

type Caller = { key: string };
const isRecord = (value: Unchecked): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
// An object inside a record keeps its other fields too. A list is replaced as a whole,
// and so is an address: a new street can't keep the old zip.
// DoorLoop empties a field that is left out, so that is what null does here.
function merged(
	saved: Fields,
	change: Fields,
	whole: readonly string[] = [],
): Fields {
	const all = { ...saved };
	for (const [name, value] of Object.entries(change)) {
		const old = saved[name];
		if (value === undefined) continue;
		if (value === null) delete all[name];
		else
			all[name] =
				isRecord(old) && isRecord(value) && !whole.includes(name)
					? merged(old, value)
					: value;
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
// null stands for a part that an address doesn't have. DoorLoop wants it left out.
function withAddress(body: Fields): Fields {
	const all = { ...body };
	for (const name of ['primaryAddress', 'address']) {
		const parts = all[name];
		if (isRecord(parts))
			all[name] = Object.fromEntries(
				Object.entries(parts).filter(([, part]) => part !== null),
			);
	}
	return all;
}
const processed = (id: Id) =>
	new Error(
		'DoorLoop ' +
			id +
			' stopped: DoorLoop itself processed this payment. Nothing was changed.',
	);
const GUARDED: readonly string[] = [
	'leasePayments.delete',
	'returnedPayments.create',
	'returnedPayments.delete',
	'expenses.delete',
];
// DoorLoop's own app neither deletes a payment that it processed nor marks it as returned.
async function paidWith(ctx: Caller, id: Id, args: Fields): Promise<Unchecked> {
	const read = async (from: Id, name: string, value: Unchecked) =>
		value
			? savedRecord(await send(ctx.key, from, { [name]: value }, routes[from]))
			: undefined;
	if (id === 'expenses.delete')
		return (await read('expenses.get', 'expense_id', args.expense_id))
			?.paymentMethod;
	let payment = args.lease_payment_id;
	if (id === 'returnedPayments.create') payment = at(args.body, 'leasePayment');
	if (id === 'returnedPayments.delete') {
		const name = 'lease_reversed_payment_id';
		payment = (await read('returnedPayments.get', name, args[name]))
			?.leasePayment;
	}
	return (await read('leasePayments.get', 'lease_payment_id', payment))
		?.paymentMethod;
}
const amounts = z
	.array(
		z.object({
			amount: z.union([z.number(), z.string().regex(/^-?\d+(\.\d+)?$/)]),
		}),
	)
	.min(1);
const sum = (lines: Unchecked) =>
	amounts
		.safeParse(lines)
		.data?.reduce(
			(all, { amount }) => all + Math.round(Number(amount) * 100),
			0,
		);
// The lines can come back in another order, so their sum is compared.
function checkSum(id: Id, asked: Unchecked, reply: Unchecked) {
	const [wanted, saved] = [sum(at(asked, 'lines')), sum(at(reply, 'lines'))];
	if (wanted === undefined || saved === undefined || wanted === saved)
		return reply;
	throw new Error(
		'DoorLoop answered ' +
			id +
			', but its lines add up to ' +
			saved / 100 +
			' and not to ' +
			wanted / 100 +
			'. Read the record first, and do not send this again.',
	);
}
export async function sendAuthorized(
	ctx: Caller,
	id: Id,
	given: Fields,
	// The reply depends on the operation, which checks it.
): Promise<Unchecked> {
	const route: Route = routes[id];
	const args = isRecord(given.body)
		? { ...given, body: withAddress(given.body) }
		: given;
	if (GUARDED.includes(id)) {
		const method = await paidWith(ctx, id, args);
		if (method === 'EPAY') throw processed(id);
		if (typeof method !== 'string')
			throw new Error(
				'DoorLoop ' +
					id +
					' stopped: the method of the payment could not be read. Nothing was changed.',
			);
	}
	if (!route.merge)
		return checkSum(id, args.body, await send(ctx.key, id, args, route));
	const { from, needs, whole, leaves = [] } = route.merge;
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
	if (saved.paymentMethod === 'EPAY') throw processed(id);
	// The body is an object, checked by its schema.
	const body = merged(saved, args.body as Fields, whole);
	// Without this switch DoorLoop puts the address of the property in its place.
	if (
		from === 'units.get' &&
		isRecord(body.address) &&
		Object.keys(body.address).length &&
		body.addressSameAsProperty === undefined
	)
		throw new Error(
			'DoorLoop ' +
				id +
				' stopped: the unit has an address, but DoorLoop does not say whether it is its own. Nothing was changed. Send address and addressSameAsProperty with units.update.',
		);
	// DoorLoop keeps the listing of an active unit that is left out, also one that was
	// changed since the read.
	if (body.active === true) for (const name of leaves) delete body[name];
	return checkSum(id, body, await send(ctx.key, id, { ...args, body }, route));
}
