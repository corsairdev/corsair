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

export async function send(
	key: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('kvcore', 'api_key');
	const url = new URL(
		(route.host ?? 'https://api.kvcore.com') +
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
		'User-Agent': 'Corsair-Kvcore/0.1',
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
		// The reference asks for it on every request, reads included.
		headers.set('Content-Type', 'application/json');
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
		throw new Error(
			'BoldTrail (kvCORE) ' + id + ' connection failed.' + warning,
		);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error(
				'BoldTrail (kvCORE) ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'BoldTrail (kvCORE) ' +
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
			'BoldTrail (kvCORE) ' +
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
				? 'BoldTrail (kvCORE) ' + id + ' returned an unreadable reply.'
				: 'BoldTrail (kvCORE) accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'BoldTrail (kvCORE) answered ' +
				id +
				' in a way it does not document.' +
				warning,
		);
	if (route.empty) return null;

	return value;
}

type Caller = { key: string };
const switched = z
	.union([z.literal([0, 1]), z.enum(['0', '1']), z.boolean()])
	.nullable()
	.transform((v) => Number(v ?? 0));
const permissions = z.object({
	text_on: switched,
	email_optin: switched,
	phone_on: switched,
	tcpa_optin_date: z.string().nullish(),
});
// BoldTrail switches automated texts on when an update says nothing about them, so
// the saved permissions go along with every change.
async function withPermissions(
	ctx: Caller,
	id: Id,
	args: Fields,
): Promise<Fields> {
	const saved = permissions.safeParse(
		await send(ctx.key, 'contacts.get', args, routes['contacts.get']),
	);
	if (!saved.success)
		throw new Error(
			'BoldTrail (kvCORE) ' +
				id +
				" stopped: the contact's saved permissions for texts, emails and calls could not be read. Nothing was changed.",
		);
	const { tcpa_optin_date: agreed, ...on } = saved.data;
	const kept =
		agreed && /^[1-9]\d{3}-/.test(agreed)
			? { ...on, tcpa_optin_date: agreed }
			: on;
	// The body of both operations is an object, checked by its schema.
	return { ...args, body: { ...kept, ...(args.body as object) } };
}
const tagList = z.object({ tags: z.array(z.object({ name: z.string() })) });
const plain = (tag: string) => tag.replace(/^#/, '').toLowerCase();
// The reply lists the tags that are left. A locked one stays when the token isn't an
// admin's.
function checkRemoved(reply: Unchecked, args: Fields) {
	const left = tagList.safeParse(reply);
	// The body is a list of names, checked by its schema.
	const asked = (args.body as string[]).map(plain);
	if (
		left.success &&
		!left.data.tags.some((tag) => asked.includes(plain(tag.name)))
	)
		return;
	throw new Error(
		'BoldTrail (kvCORE) answered contacts.removeTags, but ' +
			(left.success
				? 'at least one of the tags is still on the contact. A locked tag needs an admin.'
				: "its reply doesn't list the tags that are left.") +
			' Read them with contacts.listTags.',
	);
}
const echo = z.object({ message: z.string() });
// BoldTrail answers with the text it sent. Any other sentence isn't that answer.
function checkSent(reply: Unchecked, args: Fields) {
	const asked = echo.parse(args.body).message.trim();
	if (echo.safeParse(reply).data?.message.trim() === asked) return;
	throw new Error(
		'BoldTrail (kvCORE) answered contacts.sendText in a way it does not document. Check the outcome before retrying.',
	);
}
const scheduled = z.object({ user_id: z.union([z.number(), z.string()]) });
// The reply lists the users that are going to be deleted. One that is missing stays.
function checkScheduled(reply: Unchecked, args: Fields) {
	const listed = (Array.isArray(reply) ? reply : [reply]).flatMap(
		(item) => scheduled.safeParse(item).data?.user_id ?? [],
	);
	const { user_ids: asked } = z
		.object({ user_ids: z.array(z.string()) })
		.parse(args.body);
	if (asked.every((id) => listed.some((saved) => String(saved) === id))) return;
	throw new Error(
		'BoldTrail (kvCORE) answered users.scheduleDeletion, but its reply leaves out at least one of the users. Read them with users.listScheduledDeletions.',
	);
}
export async function sendAuthorized(
	ctx: Caller,
	id: Id,
	args: Fields,
	// The reply depends on the operation, which checks it.
): Promise<Unchecked> {
	if (id === 'contacts.update' || id === 'contacts.updateSettings')
		return send(ctx.key, id, await withPermissions(ctx, id, args), routes[id]);
	const reply = await send(ctx.key, id, args, routes[id]);
	if (id === 'contacts.removeTags') checkRemoved(reply, args);
	if (id === 'contacts.sendText') checkSent(reply, args);
	if (id === 'users.scheduleDeletion') checkScheduled(reply, args);
	return reply;
}
