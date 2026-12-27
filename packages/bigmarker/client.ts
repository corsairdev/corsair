import { randomBytes } from 'node:crypto';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { refusals } from './refusals';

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
	401: 'The key is not accepted. Asking for a new one in BigMarker stops the old one',
	402: 'The plan does not cover this',
	403: 'Your user is not allowed to do this, or the plan does not cover it',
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
		return !value.success;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		(Array.isArray(errors) ? errors.length > 0 : Boolean(errors));
	return (
		failed && (empty || Object.keys(value).every((k) => REFUSAL.includes(k)))
	);
}
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
function saysDone(value: Unchecked, route: Route, args: Fields) {
	const expected = Object.entries(route.proof ?? {});
	if (route.proves) expected.push([String(args[route.proves]), 'enable']);
	if (
		expected.some(([name, text]) => {
			const wanted = text.startsWith('args.') ? args[text.slice(5)] : text;
			return plain(String(fieldOf(value, name))) !== plain(String(wanted));
		})
	)
		return false;
	if (route.accepted)
		return plain(String(fieldOf(value, 'status'))) === 'success';
	// "Your handout has been deleted!" comes in a field called success.
	if (route.empty && typeof fieldOf(value, 'success') === 'string') return true;
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		return !route.empty || value === null || value === true;
	const names = Object.entries(value)
		.filter(([, item]) => item !== null && item !== false && item !== '')
		.map(([name]) => name);
	if (route.empty || !Object.keys(value).length)
		return !names.length && Boolean(route.empty || route.mayBeEmpty);
	return !route.tells || names.some((name) => route.tells?.includes(name));
}
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

const fieldOf = (row: Unchecked, name: string): Unchecked =>
	row && typeof row === 'object' ? Reflect.get(row, name) : undefined;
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
const plain = (text: string) =>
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
		.map(plain);
function documented(value: Unchecked) {
	const said = saidBy(value);
	const [, theirs, ours] =
		refusals.find(([, text]) => said.includes(plain(text))) ?? [];
	const exact = ours ?? theirs;
	if (exact) return exact.replace(/\.$/, '');
	// One code can stand for several refusals. Then the code itself says more than a guess.
	const byCode = refusals.filter(([code]) => code && said.includes(code));
	return byCode.length > 1
		? 'BigMarker says ' + byCode[0]?.[0]
		: byCode[0]?.[1].replace(/\.$/, '');
}
// BigMarker also answers 401 when someone has no rights on a channel. That is no reason
// to connect again, so only what it says about the key stays a 401.
const statusOf = (status: number, value: Unchecked) =>
	status === 401 &&
	saidBy(value).length &&
	!saidBy(value).some((t) => t.includes('api key'))
		? 403
		: status;
// Whoever has one of these gets in as the presenter, or as the user of the key.
const PRIVATE = ['presenter_dial_in_passcode', 'api_token'];
function tidy(value: Unchecked): void {
	if (!value || typeof value !== 'object') return;
	for (const [name, item] of Object.entries(value))
		if (PRIVATE.includes(name)) Reflect.deleteProperty(value, name);
		else if (name.endsWith('webhook_url'))
			Reflect.set(value, name, maskUrl(item));
		else tidy(item);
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
	id: string,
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
		throw new Error('BigMarker ' + id + ' connection failed.' + warning);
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
			throw new Error('BigMarker ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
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
	if (!response.ok || refused) {
		const status = statusOf(
			refused ? innerStatus(value) : response.status,
			value,
		);
		throw new ApiError(
			{ method: route.method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'BigMarker ' +
				id +
				' failed with ' +
				status +
				'. ' +
				(documented(value) ??
					reasons[status] ??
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
				? 'BigMarker ' + id + ' returned an unreadable reply.'
				: 'BigMarker accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route, args))
		throw new Error(
			'BigMarker answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;
	const odd = misfit(value, route, args);
	if (odd)
		throw new Error(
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
	tidy(value);
	return value;
}

// The addresses in our examples belong to nobody. Mail to them bounces, and that harms
// the sender's reputation.
const placeholder = (value: Unchecked) =>
	/@(.+\.)?example\.(com|net|org)$/i.test(String(value));
const nothing = (id: string, why: string) =>
	new Error('BigMarker ' + id + ' sent nothing: ' + why + '.');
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
	if (id === 'channels.deleteSubchannel') {
		// The same address deletes any channel, also the main one.
		const parent = 'channels.listSubchannels';
		const reply = await send(
			credential,
			parent,
			{ channel_url: args.parent_channel_url },
			routes[parent],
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

export const sendAuthorized = async (
	ctx: { key: string },
	id: Id,
	args: Fields,
) => send(ctx.key, id, await prepared(ctx.key, id, args), routes[id]);
