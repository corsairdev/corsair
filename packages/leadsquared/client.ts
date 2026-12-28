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
	if ('ExceptionType' in value) return value.ExceptionType;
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
	// A frame around a record has a status of its own too. An error there can be about a
	// part of the record, so it is no refusal.
	const frame = names.every((k) => k === 'data' || REFUSAL.includes(k));
	// {"status":"error","message":"..."} refuses, also beside success: true. A record can
	// have a status of its own.
	if (
		frame &&
		'status' in value &&
		/^(error|fail\w*|denied|refused)$/i.test(String(value.status))
	)
		return true;
	if (
		'Status' in value &&
		typeof value.Status === 'string' &&
		'ExceptionType' in value &&
		value.ExceptionType
	)
		return true;
	if (
		'Status' in value &&
		typeof value.Status === 'string' &&
		value.Status === 'Error'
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
function saysDone(value: Unchecked, route: Route): boolean {
	if (route.rows) {
		// Some rows can fail. All of them go back once one shows an outcome, or the caller
		// would lose the IDs of those that worked and create them again.
		const rows = Array.isArray(value) ? value : at(value, 'Response');
		return (
			Array.isArray(rows) &&
			rows.some((row) => route.tells?.some((path) => proves(row, path)))
		);
	}
	if (Array.isArray(value) && route.tells)
		return value.length > 0 && value.every((item) => saysDone(item, route));
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		// Nothing at all is only an answer where the reference shows no body. A change that is
		// proven by a field of its reply isn't done without it.
		return route.empty
			? value === null || value === true
			: !route.tells && !route.shows;
	const names = Object.entries(value)
		.filter(([, item]) => item !== null && item !== false && item !== '')
		.map(([name]) => name);
	if (route.empty || !Object.keys(value).length)
		return !names.length && Boolean(route.empty || route.mayBeEmpty);
	return (
		(!route.tells || route.tells.some((path) => proves(value, path))) &&
		(!route.shows || route.shows.every((path) => proves(value, path)))
	);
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
const regions: Record<string, string> = {
	us11: 'United States (us11)',
	in21: 'Mumbai, India (in21)',
	in22: 'Hyderabad, India (in22)',
	me61: 'Middle East (me61)',
	ir31: 'Ireland (ir31)',
	ca12: 'Canada (ca12)',
};
// A wrong region is answered with 401 and the host of the account.
function rightRegion(value: Unchecked) {
	const [, host, code] =
		/use[^\w]*(api(?:-([a-z]{2}\d{2}))?\.leadsquared\.com)/i.exec(
			JSON.stringify(value) ?? '',
		) ?? [];
	if (!host) return '';
	const region = code
		? (regions[code.toLowerCase()] ?? code)
		: 'Singapore (no code)';
	return (
		'. The account is in the region ' + region + ', so its API host is ' + host
	);
}
// LeadSquared answers an ordinary refusal with 500 and the type of the mistake, which
// starts with MX. Any other type is a fault of its own, and the change may have run.
function realStatus(status: number, value: Unchecked) {
	const type = status === 500 ? errorCode(value) : undefined;
	if (
		typeof type !== 'string' ||
		!/^MX/.test(type) ||
		/internal|unknown|unhandled|unexpected|timeout|database|sql|unavailable|system/i.test(
			type,
		)
	)
		return status;
	return /quota|ratelimit|toomany/i.test(type) ? 429 : 400;
}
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

// Puts the ID to look at into the advice, such as {Id|OtherId}. The caller doesn't get the
// reply, and would have to search for it. Whatever isn't shaped like an ID stays out.
const withId = (advice: string, value: Unchecked) =>
	advice.replace(/\{([\w|]+)\}/g, (_, names: string) => {
		const ids = names
			.split('|')
			.filter((path) => proves(value, path))
			.map((path) => String(at(value, path)));
		return ids.find((id) => /^[\w-]{1,64}$/.test(id)) ?? 'of this lead';
	});

export async function send(
	credential: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	// Made by the key builder in index.ts.
	const { key, secret_key, api_host } = JSON.parse(credential) as {
		key: string;
		secret_key: string;
		api_host: string;
	};
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('leadsquared', 'api_key');
	const url = new URL(
		'https://' +
			api_host +
			'/v2' +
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
		'x-LSQ-AccessKey': key,
		'x-LSQ-SecretKey': secret_key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Leadsquared/0.1',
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
		throw new Error('LeadSquared ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('LeadSquared ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'LeadSquared ' +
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
		// Its own error inside a 200 is read like one with 500.
		const status =
			refused && typeof at(value, 'Status') !== 'string'
				? innerStatus(value)
				: realStatus(refused ? 500 : response.status, value);
		const message =
			'LeadSquared ' +
			id +
			' failed with ' +
			status +
			'. ' +
			(reasons[status] ??
				(status >= 500
					? 'Service unavailable'
					: 'LeadSquared refused the request')) +
			rightRegion(value) +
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
				? 'LeadSquared ' + id + ' returned an unreadable reply.'
				: 'LeadSquared accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	// LeadSquared names the type of its error beside a status of 1 too.
	const type = shortCode(at(value, 'ExceptionType'), key);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'LeadSquared answered ' +
				id +
				(type
					? ' with an error' + type + '.'
					: ' in a way it does not document.') +
				warning,
		);
	const other = saved(content, value, route);
	if (other)
		throw new Error(
			'LeadSquared answered ' +
				id +
				', but in its reply ' +
				other +
				type +
				'. ' +
				withId(
					route.advice ?? 'Read the record first, and do not send this again.',
					value,
				),
		);
	if (route.empty) return null;
	if (route.maskUrls && value && typeof value === 'object')
		for (const path of route.maskUrls) mask(value, path.split('.'));

	if (route.hide && value && typeof value === 'object')
		for (const path of route.hide) drop(value, path.split('.'));
	return value;
}

export const sendAuthorized = (ctx: { key: string }, id: Id, args: Fields) =>
	send(ctx.key, id, asSent(args), routes[id]);
// LeadSquared documents only true for the switch and only a name for the field. false and
// null are our words for leaving them out.
function asSent({ start_automations, body, ...rest }: Fields): Fields {
	const sent = { ...rest, ...(start_automations ? { start_automations } : {}) };
	if (body === undefined) return sent;
	if (at(body, 'RecipientEmailFields') !== null) return { ...sent, body };
	// Only an object has that field.
	const { RecipientEmailFields: _, ...fields } = body as Fields;
	return { ...sent, body: fields };
}
