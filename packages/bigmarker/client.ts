import { randomBytes } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import {
	bigmarkerEndpointInputSchemas as inputs,
	bigmarkerEndpointOutputSchemas as outputs,
} from './endpoints/types';
import { refusals } from './refusals';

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
	401: 'BigMarker gave no reason. The key can be wrong, or your user is not allowed to do this',
	402: 'The plan does not cover this',
	403: 'Your user is not allowed to do this',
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
const DONE =
	/\bbeen (\w+ly )?(deleted|added|removed)\b|^successfully (deleted|added|removed)\b/i;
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
function saysDone(value: Unchecked, route: Route, args: Fields) {
	if (denies(value)) return false;
	const expected = Object.entries(route.proof ?? {});
	if (route.proves) expected.push([String(args[route.proves]), 'enable']);
	if (
		expected.some(([name, text]) => {
			const wanted = text.startsWith('args.') ? args[text.slice(5)] : text;
			return words(String(fieldOf(value, name))) !== words(String(wanted));
		})
	)
		return false;
	if (route.accepted)
		return words(String(fieldOf(value, 'status'))) === 'success';
	// "Your handout has been deleted!" comes in a field called success.
	if (route.empty && DONE.test(String(fieldOf(value, 'success')))) return true;
	if (denies(value)) return false;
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
	// The reference writes one webcast mode in two ways, require and required.
	!/(^|_)(time|date)s?$|^webcast_mode$/.test(name) &&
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
		'BigMarker made the change of ' +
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

const inputOf = (args: Fields, input: string) =>
	input.startsWith('body.') ? fieldOf(args.body, input.slice(5)) : args[input];
// A server that does not know a page or an ID can answer with something else. Returns
// the input that the reply does not fit.
const misfit = (value: Unchecked, route: Route, args: Fields) =>
	Object.entries(route.matches ?? {}).find(([input, field]) => {
		const wanted = inputOf(args, input);
		const got = fieldOf(value, field);
		return (
			wanted !== undefined &&
			got !== undefined &&
			got !== null &&
			String(got) !== String(wanted)
		);
	})?.[0];
// Same text, whatever quotes, case and final dot it has.
const words = (text: string) =>
	text
		.toLowerCase()
		.replace(/[\u2018\u2019]/g, "'")
		.replace(/[\u201c\u201d]/g, '"')
		.replace(/\.$/, '')
		.trim();
const saidBy = (value: Unchecked) =>
	['error', 'type', 'message', 'error_message', 'code']
		.flatMap((name) => {
			const item = fieldOf(value, name);
			return item && typeof item === 'object' ? Object.values(item) : [item];
		})
		.filter((item) => typeof item === 'string')
		.map(words);
function documented(value: Unchecked) {
	const said = saidBy(value);
	if (said.some((text) => text.includes('api key')))
		return 'The key is not accepted. Asking for a new one in BigMarker stops the old one';
	const [, theirs, ours] =
		refusals.find(([, text]) => said.includes(words(text))) ?? [];
	const exact = ours ?? theirs;
	if (exact) return exact.replace(/\.$/, '');
	// One code can stand for several refusals. Then the code itself says more than a guess.
	const byCode = refusals.filter(([code]) => code && said.includes(code));
	return byCode.length > 1
		? 'BigMarker says ' + byCode[0]?.[0]
		: byCode[0]?.[1].replace(/\.$/, '');
}
// BigMarker answers 401 to much more than a wrong key. Only that is a reason to enter the
// key again, and only a missing right is one to look at the user's access.
function statusOf(status: number, value: Unchecked) {
	const said = saidBy(value);
	if (
		status !== 401 ||
		!said.length ||
		said.some((text) => text.includes('api key'))
	)
		return status;
	if (said.some((text) => /upgrade your account|premium|suspended/.test(text)))
		return 402;
	if (said.some((text) => /already|not a recurring|unix timestamp/.test(text)))
		return 409;
	return said.some((text) => /not found in this category/.test(text))
		? 404
		: 403;
}
// Whoever has one of these gets into a webinar as that person, or uses the account.
const PRIVATE = [
	'bmid',
	'enter_url',
	'presenter_dial_in_passcode',
	'api_token',
];
function tidy(value: Unchecked, reveals: readonly string[] = []): void {
	if (!value || typeof value !== 'object') return;
	for (const [name, item] of Object.entries(value)) {
		if (reveals.includes(name)) continue;
		if (PRIVATE.includes(name.toLowerCase()))
			Reflect.deleteProperty(value, name);
		else if (name.endsWith('webhook_url'))
			Reflect.set(value, name, maskUrl(item));
		else if (name.endsWith('_url') && typeof item === 'string')
			Reflect.set(value, name, item.replace(/([?&]bmid=)[^&#]*/gi, '$1***'));
		else tidy(item, reveals);
	}
}
// A webhook address can hold a key in its login, path or query.
function maskUrl(value: Unchecked) {
	if (typeof value !== 'string' || !value) return value;
	try {
		const { origin } = new URL(value);
		// Judged as it was saved: parsing turns https://host/key/.. into https://host/.
		return /^https?:\/\/[^\s/?#\\@]+\/?$/i.test(value)
			? origin
			: origin + '/***';
	} catch {
		return '***';
	}
}

function toForm(route: Route, args: Fields) {
	const form = new URLSearchParams();
	for (const [name, value] of [
		...Object.entries(route.fixed ?? {}),
		...(route.form ?? []).map((name) => [name, args[name]] as const),
	])
		if (value !== undefined)
			form.set(
				name,
				route.csv?.includes(name) && Array.isArray(value)
					? value.join(',')
					: value && typeof value === 'object'
						? JSON.stringify(value)
						: String(value),
			);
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
	credential: string,
	id: Id,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	// Made by the key builder in index.ts.
	const { key, base } = JSON.parse(credential) as { key: string; base: string };
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('bigmarker', 'api_key');
	const url = new URL(
		base +
			'/api/v1' +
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
		'API-KEY': key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Bigmarker/0.1',
	});
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | undefined;
	if (route.form) {
		body = toForm(route, args);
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
			? say(id, 503, 'BigMarker ' + id + ' connection failed.')
			: unclear(id, route, 'BigMarker ' + id + ' connection failed.' + warning);
	}
	// The reference gives two addresses for this one. Nothing ran when the first is not there.
	if (route.alternate && response.status === 404) {
		await response.body?.cancel();
		const { alternate, ...rest } = route;
		return send(credential, id, args, { ...rest, path: alternate });
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw unclear(
				id,
				route,
				'BigMarker ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw unclear(
				id,
				route,
				'BigMarker ' +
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
		// This reply is a sentence in braces, which is no JSON.
		else if (
			response.ok &&
			route.says &&
			new RegExp(route.says, 'i').test(text)
		)
			value = null;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused = response.ok && saysNo(value, route.empty);
	const why: string | undefined = documented(value);
	if (refused && route.riskLevel !== 'read')
		throw unclear(
			id,
			route,
			'BigMarker answered ' +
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
			'BigMarker ' +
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
				? 'BigMarker ' + id + ' returned an unreadable reply.'
				: 'BigMarker accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route, args))
		throw unclear(
			id,
			route,
			'BigMarker answered ' + id + ' in a way it does not document.' + warning,
		);
	const other =
		route.riskLevel === 'read' ? [] : contradicted(args.body, value);
	if (other.length) throw changedOther(id, route, other);
	if (route.empty) return null;
	const odd = misfit(value, route, args);
	if (odd)
		throw unclear(
			id,
			route,
			route.riskLevel === 'read'
				? 'BigMarker ' +
						id +
						' returned something that does not fit ' +
						odd +
						', so it is not shown.'
				: 'BigMarker answered ' +
						id +
						' with a record that does not fit ' +
						odd +
						'.' +
						warning,
		);
	tidy(value, route.reveals);
	return value;
}

// The addresses in our examples belong to nobody. Mail to them bounces, and that harms
// the sender's reputation.
const placeholder = (value: Unchecked) =>
	/@(.+\.)?example\.(com|net|org)$/i.test(String(value));
const nothing = (id: string, why: string) =>
	notSent(id, 'BigMarker ' + id + ' sent nothing: ' + why + '.');
// The reference names a default for each of these when an update leaves it out, and
// "everyone" for the recording. So what is saved goes along with every change. On the
// left the field of the update, on the right that of the saved record.
const KEEP: Partial<
	Record<Id, readonly (readonly [field: string, saved: string])[]>
> = {
	'conferences.get': [
		['who_can_watch_recording', 'who_can_watch_recording'],
		['privacy', 'privacy'],
		[
			'registration_required_to_view_recording',
			'registration_required_to_view_recording',
		],
		['duration_minutes', 'duration'],
		['webcast_mode', 'webcast_mode'],
		[
			'send_reminder_emails_to_presenters',
			'send_reminder_emails_to_presenters',
		],
	],
	'meetingSpaces.get': [
		['auto_share_camera', 'auto_share_camera'],
		['display_dial_in', 'display_dial_in'],
		['meeting_style', 'meeting_style'],
	],
};
const settings: Partial<Record<Id, Readonly<Record<string, z.ZodType>>>> = {
	'conferences.get': {
		who_can_watch_recording: z.enum([
			'everyone',
			'channel_admin_only',
			'channel_subscribers',
			'attendees',
			'attendees_registrants',
		]),
		privacy: z.enum(['public', 'private']),
		registration_required_to_view_recording: z.boolean(),
		duration_minutes: z.union([z.number(), z.string()]),
		webcast_mode: z.enum(['automatic', 'required', 'optional']),
		send_reminder_emails_to_presenters: z.boolean(),
	},
	'meetingSpaces.get': {
		auto_share_camera: z.boolean(),
		display_dial_in: z.boolean(),
		meeting_style: z.enum(['Classic', 'New_experience']),
	},
};
// The read can show a switch as text, and calls one webcast mode require where the
// update wants required.
function asSent(field: string, value: Unchecked): Unchecked {
	if (value === 'true' || value === 'false') return value === 'true';
	return field === 'webcast_mode' && value === 'require' ? 'required' : value;
}
// A read before a change that fails leaves the change undone. A refusal says so by its
// status. Any other error has to say it, or the change would count as sent.
async function readFirst(id: Id, reply: Promise<Unchecked>) {
	const unread = nothing(
		id,
		'the saved record could not be read. Try again later',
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
async function withSaved(
	credential: string,
	id: Id,
	args: Fields,
	read: Id,
): Promise<Fields> {
	const { conference_id, meeting_space_id } = args;
	const reply = await readFirst(
		id,
		send(credential, read, { conference_id, meeting_space_id }, routes[read]),
	);
	// It goes out again, so it has to be what the read promises.
	const saved = outputs[read].safeParse(reply);
	if (!saved.success) throw nothing(id, 'the saved settings could not be read');
	const change = args.body as Fields;
	const kept = (KEEP[read] ?? [])
		.map(
			([field, name]) =>
				[field, asSent(field, fieldOf(saved.data, name))] as const,
		)
		.filter(([field, value]) =>
			// An open room lasts longer than the longest webinar that can be asked for.
			field === 'duration_minutes'
				? Number(value) >= 1 && Number(value) <= 720
				: value !== undefined && value !== null && value !== '',
		)
		.filter(([field]) => change[field] === undefined);
	// Each value also has to be one that the update takes.
	const odd = kept.filter(
		([field, value]) => !settings[read]?.[field]?.safeParse(value).success,
	);
	if (odd.length)
		throw nothing(
			id,
			'the saved ' +
				odd.map(([field]) => field).join(', ') +
				' can not be sent back as BigMarker shows it. Give it with the change',
		);
	const body: Fields = { ...Object.fromEntries(kept), ...change };
	if (read === 'conferences.get') {
		const unknown = ['privacy', 'who_can_watch_recording'].filter(
			(name) => body[name] === undefined,
		);
		if (unknown.length)
			throw nothing(
				id,
				'BigMarker does not show ' +
					unknown.join(' and ') +
					' of this webinar, and the change could open it to everyone. ' +
					(id === 'conferences.update'
						? 'Give both with the change'
						: 'Make this change in BigMarker'),
			);
	}
	return { ...args, body };
}
/** Checks and prepares what one call needs before it goes out. */
async function prepared(
	credential: string,
	id: Id,
	args: Fields,
): Promise<Fields> {
	const route: Route = routes[id];
	for (const name of route.mails ?? [])
		if (placeholder(args[name] ?? fieldOf(args.body, name)))
			throw nothing(id, 'an address at example.org is a placeholder');
	if (route.saved) return withSaved(credential, id, args, route.saved as Id);
	if (id === 'channels.deleteSubchannel') {
		// The same address deletes any channel, also the main one.
		const parent = 'channels.listSubchannels';
		const reply = await readFirst(
			id,
			send(
				credential,
				parent,
				{ channel_url: args.parent_channel_url },
				routes[parent],
			),
		);
		const list = fieldOf(reply, 'channels');
		const below = (Array.isArray(list) ? list : []).map((row) =>
			String(fieldOf(row, 'channel_url')).replace(/\/$/, '').split('/').at(-1),
		);
		if (
			args.channel_url === args.parent_channel_url ||
			!below.includes(String(args.channel_url))
		)
			throw nothing(id, 'this is not a subchannel of parent_channel_url');
	}
	if (id === 'presenters.create') {
		// The body of this call is an object, checked by its schema.
		const { new_to_bigmarker: isNew, ...body } = args.body as Fields;
		return {
			...args,
			body: isNew
				? {
						...body,
						presenter_temporary_password:
							randomBytes(18).toString('base64url') + 'a1',
					}
				: body,
		};
	}
	return args;
}
// The filter by email can be ignored, or find someone whose address only looks alike.
function linksOf(id: Id, email: string, reply: Unchecked) {
	const list = fieldOf(reply, 'registrations');
	const links = (Array.isArray(list) ? list : [])
		.filter(
			(row) =>
				String(fieldOf(row, 'email')).toLowerCase() === email.toLowerCase(),
		)
		.filter((row) => fieldOf(row, 'enter_url'))
		.map((row) => ({
			conference_id: fieldOf(row, 'conference_id'),
			conference_title: fieldOf(row, 'conference_title'),
			enter_url: fieldOf(row, 'enter_url'),
		}));
	if (!links.length)
		throw say(
			id,
			404,
			'BigMarker ' +
				id +
				' found no confirmed registration of this person with a link.',
		);
	return { links };
}

export async function sendAuthorized(
	ctx: { key: string },
	id: Id,
	args: Fields,
) {
	const reply = await send(
		ctx.key,
		id,
		await prepared(ctx.key, id, args),
		routes[id],
	);
	return id === 'registrations.revealJoinLink'
		? linksOf(id, String(args.email), reply)
		: reply;
}
