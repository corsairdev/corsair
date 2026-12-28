import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import {
	engagebayEndpointInputSchemas as inputs,
	engagebayEndpointOutputSchemas as outputs,
} from './endpoints/types';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
const MAX_REPLY = 32 * 1024 * 1024;

type Said = { statusText?: string; method?: string; retryAfter?: number };
/** What this plugin has to say stands in the text and in the body, since some callers show
 * only the body. The words of the vendor never do. */
export const say = (
	id: string,
	status: number,
	message: string,
	{ statusText = 'Request failed', method = 'POST', retryAfter }: Said = {},
) =>
	new ApiError(
		{ method: method as Route['method'], url: id },
		{ status, ok: false, statusText, url: id, body: { message } },
		message,
		{ retryAfter },
	);
/** Refused by this plugin before anything went out. A 4xx says so, and an approval that
 * was given for one call can be used again. */
export const notSent = (id: string, message: string) =>
	say(id, 400, message, { statusText: 'Not sent' });
/** A read can be tried again. A change that went out may have run, whatever came back. So
 * its error has no status: with a 4xx the approval would count as unused, and the same
 * change could run a second time on it. */
export const unclear = (
	id: string,
	route: Pick<Route, 'riskLevel'>,
	message: string,
) => (route.riskLevel === 'read' ? say(id, 502, message) : new Error(message));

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
	401: 'EngageBay gave no reason. The key can be wrong, or its user is not allowed to do this',
	402: 'The plan does not cover this',
	403: 'The user of this key is not allowed to do this, or the plan does not cover it',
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

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, stays out of every error.
export const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
// Which fields were refused. The messages beside them can repeat customer data, so they
// stay out.
function refusedFields(value: Unchecked, id: Id) {
	if (!value || typeof value !== 'object') return '';
	const ours = isOurs(inputs[id]);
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
		.filter((name) =>
			name.split('.').every((part) => /^\d+$/.test(part) || ours(part)),
		);
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[/"(invalid access|unauthenticated user)"/i, 'The key is not accepted'],
	[/already exists/i, 'There is one with this email address or name already'],
	[/provide all the required fields/i, 'A required field is missing'],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

const filled = (value: Unchecked) =>
	value && typeof value === 'object'
		? Object.keys(value).length > 0
		: Boolean(value);
const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(value: Unchecked, empty = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('success' in value && typeof value.success === 'boolean')
		return !value.success;
	const failed = ['error', 'errors'].some((name) =>
		filled(fieldOf(value, name)),
	);
	return (
		failed && (empty || Object.keys(value).every((k) => REFUSAL.includes(k)))
	);
}
const fieldOf = (row: Unchecked, name: string): Unchecked =>
	row && typeof row === 'object' ? Reflect.get(row, name) : undefined;
// Alone, as the reference shows it. Beside {"failed":3} it is only half the truth.
const saysSuccess = (value: Unchecked) =>
	/^success$/i.test(String(fieldOf(value, 'status'))) &&
	Object.keys(Object(value)).every((name) => REFUSAL.includes(name));
const REFUSED = /^(error|fail\w*|denied|rejected|refused|invalid)$/i;
const DENIES =
	/\b(not|nothing|never|cannot|unable|unsuccess\w*|fail\w*|errors?|denied|rejected|refused|invalid)\b|n['\u2019]t\b/i;
// A refusal can stand beside the record: {"id":1,"status":"FAILED"}, {"id":1,"message":"Not
// saved"}, {"id":1,"errors":["..."]} or {"id":1,"success":"false"}.
const denies = (value: Unchecked) =>
	REFUSED.test(String(fieldOf(value, 'status'))) ||
	['error', 'errors'].some((name) => filled(fieldOf(value, name))) ||
	/^(false|0|no)$/i.test(String(fieldOf(value, 'success')).trim()) ||
	['message', 'success'].some((name) => {
		const text = fieldOf(value, name);
		return typeof text === 'string' && DENIES.test(text);
	});
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
function saysDone(value: Unchecked, route: Route) {
	if (denies(value)) return false;
	// The batch call answers {"status":"success"}. Many other changes have no reply in
	// the reference, so the same words or a record with an ID will do there.
	if (route.accepted) return saysSuccess(value);
	if ((route.empty || route.mayBeEmpty) && saysSuccess(value)) return true;
	if (route.empty && fieldOf(value, 'id')) return true;
	if (value === null) return true;
	if (value === true) return Boolean(route.empty || route.mayBeEmpty);
	// false, 0 and "Failed" are answers, and none of them is a yes.
	if (typeof value !== 'object') return false;
	if (Array.isArray(value)) return !route.empty && !route.tells;
	if (!Object.keys(value).length)
		return Boolean(route.empty || route.mayBeEmpty);
	if (route.empty) return false;
	// An ID of 0 stands for no record.
	return (
		!route.tells || route.tells.some((name) => Boolean(fieldOf(value, name)))
	);
}
// Numbers, switches and short words come back as they went out. Times, addresses, phone
// numbers, JSON and HTML can change their form on the way, so they prove nothing.
const LOOSE = /[<>&]|:\/\/|\d[-/]\d|^(?=.*[\s()+-])[\d\s()+.-]{7,}$/;
const isJson = (text: string) => {
	if (!/^\s*[{[]/.test(text)) return false;
	try {
		JSON.parse(text);
		return true;
	} catch {
		return false;
	}
};
const comparable = (name: string, value: Unchecked) =>
	// EngageBay sets the last three by rules of its own.
	!/(^|_)(time|date)s?$|^(score|is_due|requester_name)$/.test(name) &&
	(typeof value === 'number' ||
		typeof value === 'boolean' ||
		(typeof value === 'string' &&
			/\S/.test(value) &&
			!LOOSE.test(value) &&
			!isJson(value)));
const plain = (value: Unchecked) => {
	const text = String(typeof value === 'boolean' ? Number(value) : value)
		.trim()
		.toLowerCase()
		.replace(/^true$/, '1')
		.replace(/^false$/, '0');
	return Number.isNaN(Number(text)) ? text : Number(text);
};
/** The fields of a change that its own reply contradicts. */
const contradicted = (sent: Unchecked, value: Unchecked) =>
	Object.entries(sent && typeof sent === 'object' ? sent : {})
		.filter(([name, wanted]) => {
			const got = fieldOf(value, name);
			return (
				comparable(name, wanted) &&
				comparable(name, got) &&
				plain(got) !== plain(wanted)
			);
		})
		.map(([name]) => name);
export const changedOther = (
	id: string,
	route: Pick<Route, 'riskLevel'>,
	names: string[],
) =>
	unclear(
		id,
		route,
		'EngageBay made the change of ' +
			id +
			', but now shows another ' +
			names.join(', ') +
			'. Look at the record before you change it again.',
	);
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

// The reference shows a password_decrypted on users. Fields that people add come as a
// name and a value, so none of their own data sits under such a key.
function dropPasswords(value: Unchecked): void {
	if (!value || typeof value !== 'object') return;
	for (const [name, item] of Object.entries(value))
		if (/^password/i.test(name)) Reflect.deleteProperty(value, name);
		else dropPasswords(item);
}
// EngageBay also answers 401 when a user may not do something. Only these two texts are
// about the key, and only then does it help to enter it again.
function statusOf(status: number, value: Unchecked) {
	const said = [fieldOf(value, 'message'), fieldOf(value, 'error')].filter(
		Boolean,
	);
	return status === 401 &&
		said.length &&
		!said.some((text) =>
			/^(invalid access|unauthenticated user)\b/i.test(String(text)),
		)
		? 403
		: status;
}
const rowsOf = (value: Unchecked): Unchecked[] =>
	Array.isArray(value) ? value : [value];
// A filter that the server does not know can return everything, and an update can
// answer with another record. Returns the input that a row does not fit.
function misfit(value: Unchecked, route: Route, args: Fields) {
	return Object.entries(route.matches ?? {}).find(([input, field]) => {
		const wanted = input.startsWith('body.')
			? fieldOf(args.body, input.slice(5))
			: args[input];
		if (wanted === undefined || wanted === 'ALL') return false;
		return rowsOf(value).some((row) => {
			const got = fieldOf(row, field);
			// An event lists all of its contacts.
			if (Array.isArray(got))
				return got.length > 0 && !got.map(String).includes(String(wanted));
			return (
				got !== undefined && got !== null && String(got) !== String(wanted)
			);
		});
	})?.[0];
}

// EngageBay reads a list in a form as one JSON text.
function toForm(names: readonly string[], args: Fields) {
	const form = new URLSearchParams();
	for (const name of names) {
		const value = args[name];
		if (value !== undefined)
			form.append(
				name,
				Array.isArray(value) ? JSON.stringify(value) : String(value),
			);
	}
	return form.toString();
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
	id: Id,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('engagebay', 'api_key');
	const url = new URL(
		(route.host ?? 'https://app.engagebay.com/dev/api') +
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
		Authorization: key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Engagebay/0.1',
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | undefined;
	// Listing tasks and creating one share an address. Only the content type differs.
	if (route.form) {
		body = toForm(route.form, args);
		headers.set('Content-Type', 'application/x-www-form-urlencoded');
	} else {
		const content = route.fixed
			? {
					...route.fixed,
					// Routes with fixed values have an object body, checked by its schema.
					...(args.body as object | undefined),
				}
			: args.body;
		// fetch refuses a GET with a body, and a look-up before a change has none to send.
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
		throw route.riskLevel === 'read'
			? say(id, 503, 'EngageBay ' + id + ' connection failed.')
			: unclear(id, route, 'EngageBay ' + id + ' connection failed.' + warning);
	}
	// The reference gives two addresses for a few reads.
	if (route.alternate && [404, 405].includes(response.status)) {
		await response.body?.cancel();
		const { alternate, ...rest } = route;
		return send(key, id, args, { ...rest, path: alternate });
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw unclear(
				id,
				route,
				'EngageBay ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw unclear(
				id,
				route,
				'EngageBay ' +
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
	// Some calls answer with a list that holds the one record.
	if (route.single && Array.isArray(value)) value = value[0] ?? null;
	const refused = response.ok && saysNo(value, route.empty);
	const why: string | undefined = hint(value);
	if (refused && route.riskLevel !== 'read')
		throw unclear(
			id,
			route,
			'EngageBay answered ' +
				id +
				' with a refusal' +
				(why ? ': ' + why : '') +
				shortCode(errorCode(value), key) +
				refusedFields(value, id) +
				'.' +
				warning,
		);
	if (!response.ok || refused) {
		const status = statusOf(
			refused ? innerStatus(value) : response.status,
			value,
		);
		throw say(
			id,
			status,
			'EngageBay ' +
				id +
				' failed with ' +
				status +
				'. ' +
				(why ??
					reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused')) +
				shortCode(errorCode(value), key) +
				refusedFields(value, id) +
				'.' +
				(status >= 500 || status === 408 ? warning : ''),
			{ method: route.method, retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw unclear(
			id,
			route,
			route.riskLevel === 'read'
				? 'EngageBay ' + id + ' returned an unreadable reply.'
				: 'EngageBay accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw unclear(
			id,
			route,
			'EngageBay answered ' + id + ' in a way it does not document.' + warning,
		);
	const other =
		route.riskLevel === 'read'
			? []
			: contradicted(args.asked ?? args.body, value);
	if (other.length) throw changedOther(id, route, other);
	const noRecord = saysSuccess(value) || !Object.keys(Object(value)).length;
	if (route.empty || (route.mayBeEmpty && noRecord)) return null;

	const odd = misfit(value, route, args);
	if (odd)
		throw unclear(
			id,
			route,
			route.riskLevel === 'read'
				? 'EngageBay ' +
						id +
						' returned records that do not fit ' +
						odd +
						', so none are shown.'
				: 'EngageBay answered ' +
						id +
						' with a record that does not fit ' +
						odd +
						'.' +
						warning,
		);
	dropPasswords(value);
	return value;
}

// The addresses in our examples belong to nobody. Mail to them bounces, and that harms
// the sender's reputation.
const placeholder = (value: Unchecked): boolean => {
	if (Array.isArray(value)) return value.some(placeholder);
	// A contact has its address among its properties.
	if (value && typeof value === 'object')
		return ['properties', 'value'].some((name) =>
			placeholder(fieldOf(value, name)),
		);
	return /@(.+\.)?example\.(com|net|org)$/i.test(String(value));
};
// A read before a change that fails leaves the change undone. A refusal says so by its
// status. Any other error has to say it, or the change would count as sent.
async function readFirst(id: Id, reply: Promise<Unchecked>) {
	const unread = notSent(
		id,
		'EngageBay ' +
			id +
			' changed nothing: the saved record could not be read. Try again later.',
	);
	const value = await reply.catch((error: Unchecked) => {
		// Asks for the key, and says by itself that nothing went out.
		if (error instanceof AuthMissingError) throw error;
		// Under the name of the change, so that this is not tried again like a read. The
		// waits could outlast the approval, and the change would go out without it.
		if (
			error instanceof ApiError &&
			error.status >= 400 &&
			error.status < 500 &&
			error.status !== 408
		)
			throw say(id, error.status, error.message, {
				statusText: 'Not sent',
				retryAfter: error.retryAfter,
			});
		throw unread;
	});
	if (denies(value)) throw unread;
	return value;
}
const savedRecord = z.looseObject({ id: z.union([z.number(), z.string()]) });
// Some replies name the owner only as a record of its own.
const shown = (record: Unchecked, name: string) =>
	fieldOf(record, name) ??
	(name === 'owner_id' ? fieldOf(fieldOf(record, 'owner'), 'id') : undefined);
// One text for a value, whatever its order. Nothing, "" and [] are the same.
function text(value: Unchecked) {
	const list = (Array.isArray(value) ? value : [value ?? '']).map((item) =>
		String(fieldOf(item, 'labelActualName') ?? item),
	);
	// As JSON, so that no name can be taken for two.
	return list.some(Boolean) ? JSON.stringify(list.sort()) : '';
}
// Milestones go by the key that deals keep, custom and other properties by their name. One
// name can be there twice, such as a second email.
const keyOf = (row: Unchecked) =>
	fieldOf(row, 'labelActualName') ?? fieldOf(row, 'name');
const sameRow = (asked: Unchecked, row: Unchecked) =>
	keyOf(row) === keyOf(asked) &&
	[undefined, fieldOf(row, 'subtype')].includes(fieldOf(asked, 'subtype'));
function otherRow(asked: Unchecked, row: Unchecked) {
	// The type of a property is up to EngageBay, and a date can come back in seconds.
	const value = fieldOf(asked, 'value');
	const isDate = [asked, row].some(
		(one) => fieldOf(one, 'field_type') === 'DATE',
	);
	return (
		!isDate &&
		contradicted(value === undefined ? asked : { value }, row).length > 0
	);
}
/** What a list of milestones or properties shows other than it went out. Its name can be a
 * customer's own word, so only its position is told. */
function otherRows(sent: Unchecked, result: Unchecked) {
	return ['milestones', 'properties'].flatMap((name) => {
		const [wanted, got] = [fieldOf(sent, name), fieldOf(result, name)];
		if (!Array.isArray(wanted) || !Array.isArray(got)) return [];
		const other = wanted.findIndex((row) => {
			const twins = got.filter((one) => sameRow(row, one));
			return twins.length > 0 && twins.every((one) => otherRow(row, one));
		});
		if (other >= 0) return ['value at ' + name + '.' + other];
		// Milestones have no position of their own: the list is their order.
		const [before, after] = [wanted, got].map((rows, i) =>
			rows
				.map(keyOf)
				.filter((key) => (i ? wanted : got).some((row) => keyOf(row) === key)),
		);
		return name === 'milestones' &&
			JSON.stringify(before) !== JSON.stringify(after)
			? ['order of milestones']
			: [];
	});
}
// What the read showed has to come back, and counts as lost when it is missing. What the
// caller gave can be a field that EngageBay never shows, so it only counts when it does.
function checkKept(
	id: Id,
	body: Unchecked,
	result: Unchecked,
	route: Route,
	saved?: Fields,
) {
	if (!result) return;
	const lost = (route.keeps ?? []).filter((name) => {
		const got = shown(result, name);
		const wasShown = saved !== undefined && text(shown(saved, name)) !== '';
		return (
			(got !== undefined || wasShown) && text(got) !== text(shown(body, name))
		);
	});
	lost.push(...otherRows(body, result));
	if (lost.length) throw changedOther(id, route, lost);
}
// EngageBay does not say what an update does to the fields it leaves out. So the saved
// record is read first and goes back whole, with the change in it.
async function whole(
	key: string,
	id: Id,
	args: Fields,
	route: Route,
): Promise<{ body: Fields; saved: Fields }> {
	const read = route.saved as Id;
	const nothing = (why: string) =>
		notSent(id, 'EngageBay ' + id + ' changed nothing: ' + why + '.');
	// The body of these is an object with an ID, checked by its schema.
	const change = args.body as Fields;
	const reply = await readFirst(
		id,
		send(key, read, { id: change.id, type: change.scope }, routes[read]),
	);
	// Custom fields can only be read as a list. EngageBay would make a new one for an ID
	// it does not know.
	// It goes out again, so it has to be what the read promises.
	const checked = outputs[read].safeParse(reply);
	if (!checked.success) throw nothing('the saved record could not be read');
	const found = rowsOf(checked.data).find(
		(row) => String(fieldOf(row, 'id')) === String(change.id),
	);
	const saved = savedRecord.safeParse(found);
	if (!saved.success) throw nothing('the saved record was not found');
	const { owner, ...rest } = saved.data;
	const ownerId = fieldOf(owner, 'id');
	const body: Fields = {
		...(ownerId === undefined ? {} : { owner_id: ownerId }),
		...rest,
		...change,
		// The name that EngageBay sorts by would stay the old one.
		...(change.name !== undefined && 'name_sort' in rest
			? { name_sort: change.name }
			: {}),
	};
	// A record that comes back without its links could lose them.
	const unknown = route.links?.filter((name) => body[name] === undefined);
	if (unknown?.length)
		throw nothing(
			read +
				' does not show ' +
				unknown.join(', ') +
				'. Ask the person what is linked and give all of it. [] takes every link away',
		);
	return { body, saved: saved.data };
}

export async function sendAuthorized(
	ctx: { key: string },
	id: Id,
	args: Fields,
) {
	const route: Route = routes[id];
	if (
		route.mails?.some((name) =>
			placeholder(args[name] ?? fieldOf(args.body, name)),
		)
	)
		throw notSent(
			id,
			'EngageBay ' +
				id +
				' sent nothing: an address at example.org is a placeholder.',
		);
	let { body } = args;
	let saved: Fields | undefined;
	if (route.saved) ({ body, saved } = await whole(ctx.key, id, args, route));
	// The reference wants the ID in the address and in the body.
	if (id === 'products.replace') body = { id: args.id, ...(body as Fields) };
	// Here null stands for none, and EngageBay takes no null: the field stays out.
	if (id === 'events.update' || id === 'products.replace')
		body = Object.fromEntries(
			Object.entries(body as Fields).filter(([, value]) => value !== null),
		);
	// Only what was asked for has to show in the reply. EngageBay works out other fields of
	// the record again, such as name_sort. Those that must stay are in route.keeps.
	const result = await send(
		ctx.key,
		id,
		{ ...args, body, asked: args.body },
		route,
	);
	checkKept(id, body, result, route, saved);
	return result;
}
