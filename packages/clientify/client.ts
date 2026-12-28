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
	// Clientify names each refused field at the top, with a list of messages.
	const own = Object.keys(value).filter((name) =>
		Array.isArray(Reflect.get(value, name)),
	);
	const names = ['field_errors', 'fields', 'validation_result', 'errors']
		.map((name) => all[name])
		.filter(
			(group) => group && typeof group === 'object' && !Array.isArray(group),
		)
		// The filter above leaves objects only, which TypeScript can't carry over.
		.flatMap((group) => Object.keys(group as object))
		.concat(own)
		.filter((name) => /^[\w.]{1,80}$/.test(name));
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[/already_payed/, 'This quote is paid already, and nothing was changed'],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(
	value: Unchecked,
	empty = false,
	asked: readonly string[] = [],
) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	const names = Object.keys(value);
	// With nothing but fields that were asked for, the status is the one of the record. An
	// error or success: false still refuses.
	const own = names.every((name) => asked.includes(name));
	const bare = names.every((k) => REFUSAL.includes(k));
	// A frame around a record has a status of its own too. An error there can be about a
	// part of the record, so it is no refusal.
	const frame = names.every((k) => k === 'data' || REFUSAL.includes(k));
	// {"status":"error","message":"..."} refuses, also beside success: true. A record can
	// have a status of its own.
	if (
		frame &&
		!own &&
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
// {"result":"error"} holds a word for how it went and no record. An ID beside it doesn't
// excuse it.
const wentWrong = (value: Unchecked, words: RegExp) =>
	['result', 'state', 'outcome'].some((name) =>
		words.test(String(at(value, name))),
	);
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
	if (Object.keys(record).length)
		return (
			!blank(record) &&
			!wentWrong(record, /^(error|fail\w*|denied|rejected|refused)$/i)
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
	if (route.anyAnswer)
		return (
			!['error', 'errors', 'detail'].some((name) => at(value, name)) &&
			// "rejected" can be the new status of the quote.
			!wentWrong(value, /^(error|fail\w*|denied|refused)$/i) &&
			at(value, 'success') !== false &&
			!(Number(at(value, 'code')) >= 400) &&
			(ids.includes(String(at(value, 'id'))) ||
				(!/^(error|fail\w*)$/i.test(String(at(value, 'status'))) &&
					!/\b(not?|unable|fail\w*|error\w*|refus\w*|invalid|denied|forbidden|cannot)\b|n['’]t\b/i.test(
						String(
							(typeof value === 'string' ? value : at(value, 'message')) ?? '',
						),
					))) &&
			(!at(value, 'data') || saysDone(at(value, 'data'), route, ids))
		);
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
const noKey = (value: Unchecked) =>
	Boolean(value) &&
	typeof value === 'object' &&
	['detail', 'message'].some((name) =>
		/^api key not provided\.?$/i.test(String(Reflect.get(value ?? {}, name))),
	);
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

// Takes one documented credential out of a reply, through any lists on the way.
function drop(node: object, [head, ...rest]: string[]): void {
	if (!head) return;
	if (!rest.length) {
		Reflect.deleteProperty(node, head);
		return;
	}
	const children =
		head === '*' ? Object.values(node) : [Reflect.get(node, head)];
	for (const child of children)
		if (child && typeof child === 'object') drop(child, rest);
}

// A webhook address can hold a key in its login, path or query.
function maskUrl(value: Unchecked) {
	if (typeof value !== 'string' || !value) return value;
	try {
		const { origin } = new URL(value);
		// Judged as saved: a parser drops what stands before /.. in the path.
		return value === origin || value === origin + '/'
			? origin
			: origin + '/***';
	} catch {
		return '***';
	}
}
function mask(node: object, [head, ...rest]: string[]): void {
	if (!head) return;
	const names = head === '*' ? Object.keys(node) : [head];
	for (const name of names) {
		const child = Reflect.get(node, name);
		if (!rest.length) {
			if (child !== undefined) Reflect.set(node, name, maskUrl(child));
		} else if (child && typeof child === 'object') mask(child, rest);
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

// The text of a note or a message can come back with it. It is about the customer and not
// about the request, so it isn't read for a refusal.
function withoutEcho(value: Unchecked, asked: Unchecked): Unchecked {
	const sent = at(asked, 'message');
	if (typeof sent !== 'string' || !value || typeof value !== 'object')
		return value;
	if (Array.isArray(value))
		return value.map((item) => withoutEcho(item, asked));
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name, item]) =>
					name !== 'message' || String(item).trim() !== sent.trim(),
			)
			.map(([name, item]) => [
				name,
				name === 'data' ? withoutEcho(item, asked) : item,
			]),
	);
}

export async function send(
	key: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('clientify', 'api_key');
	const url = new URL(
		(route.host ?? 'https://api-plus.clientify.com') +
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
		// Clientify answers 401 to Bearer.
		Authorization: 'Token ' + key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Clientify/0.1',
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
		throw new Error('Clientify ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Clientify ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Clientify ' +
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
		if (route.anyAnswer && response.ok && !/[<{[]/.test(text))
			value = { message: text.trim() };
		// A bare sentence, where the reference shows no reply.
		else if (
			route.open &&
			response.ok &&
			!/[<{[]/.test(text) &&
			saysItWorked(text)
		)
			value = { message: text.trim() };
		else malformed = true;
	}
	const asked = Array.isArray(args.fields) ? args.fields.map(String) : [];
	const refused = response.ok && saysNo(value, route.empty, asked);
	if (!response.ok || refused) {
		// Its reference says 401, but Clientify answers 404 when it finds no key.
		const status = refused
			? innerStatus(value)
			: response.status === 404 && noKey(value)
				? 401
				: response.status;
		const message =
			'Clientify ' +
			id +
			' failed with ' +
			status +
			'. ' +
			(hint(value) ??
				reasons[status] ??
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
				? 'Clientify ' + id + ' returned an unreadable reply.'
				: 'Clientify accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	const answer = withoutEcho(value, content);
	const ids = [...route.path.matchAll(/\{(\w+)\}/g)].map(([, name]) =>
		String(args[name!]),
	);
	if (route.riskLevel !== 'read' && !saysDone(answer, route, ids))
		throw new Error(
			'Clientify answered ' + id + ' in a way it does not document.' + warning,
		);
	const other = saved(content, value, route);
	if (other)
		throw new Error(
			'Clientify answered ' +
				id +
				', but in its reply ' +
				other +
				'. ' +
				(route.advice ?? 'Read the record first, and do not send this again.'),
		);
	if (route.empty) return null;
	if (route.maskUrls && value && typeof value === 'object')
		for (const path of route.maskUrls) mask(value, path.split('.'));

	if (route.hide && value && typeof value === 'object')
		for (const path of route.hide) drop(value, path.split('.'));
	return value;
}

export const sendAuthorized = (ctx: { key: string }, id: Id, args: Fields) =>
	send(ctx.key, id, args, routes[id]);
