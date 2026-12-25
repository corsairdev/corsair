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
function saysDone(value: Unchecked, route: Route) {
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
		const url = new URL(value);
		const bare = !url.username && !url.password && !url.search && !url.hash;
		return bare && url.pathname === '/' ? url.origin : url.origin + '/***';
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

// Mitti sends some answers as one JSON object after the other, with no list around them.
function readStream(text: string) {
	const found: Unchecked[] = [];
	let depth = 0;
	let start = 0;
	let quoted = false;
	for (let i = 0; i < text.length; i++) {
		const char = text[i];
		if (quoted) {
			if (char === '\\') i++;
			else if (char === '"') quoted = false;
		} else if (char === '"' && depth > 0) quoted = true;
		else if (char === '{') {
			if (depth++ === 0) start = i;
		} else if (char === '}' && --depth === 0)
			found.push(JSON.parse(text.slice(start, i + 1)));
		else if (depth === 0 && !/[\s,]/.test(char!))
			throw new SyntaxError('stream');
	}
	// The stream broke off inside an object.
	if (depth !== 0 || quoted) throw new SyntaxError('stream');
	// An error can come after some answers. Half a list would look like all of it.
	const failed = found.find((f) => f && typeof f === 'object' && 'error' in f);
	return failed ?? { answers: found };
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
		throw new AuthMissingError('safetyculture', 'api_key');
	const url = new URL(
		(route.host ?? 'https://api.mitti.com') +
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
		'User-Agent': 'Corsair-Safetyculture/0.1',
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
		throw new Error(
			'Mitti (SafetyCulture) ' + id + ' connection failed.' + warning,
		);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error(
				'Mitti (SafetyCulture) ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Mitti (SafetyCulture) ' +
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
		else if (route.stream && response.ok) value = readStream(text);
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
			'Mitti (SafetyCulture) ' +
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
				? 'Mitti (SafetyCulture) ' + id + ' returned an unreadable reply.'
				: 'Mitti (SafetyCulture) accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Mitti (SafetyCulture) answered ' +
				id +
				' in a way it does not document.' +
				warning,
		);
	if (route.empty) return null;
	if (route.maskUrls && value && typeof value === 'object')
		for (const path of route.maskUrls) mask(value, path.split('.'));

	if (route.hide && value && typeof value === 'object')
		for (const path of route.hide) drop(value, path.split('.'));
	return value;
}

type Caller = { key: string };
const refuse = (id: Id, text: string) =>
	new Error(
		'Invalid Mitti (SafetyCulture) ' +
			id +
			' input at ' +
			text +
			'. Nothing was changed.',
	);
// A look-up that shows nothing usable stops the change.
function readable<T extends z.ZodType>(
	schema: T,
	value: Unchecked,
	id: Id,
): z.output<T> {
	const found = schema.safeParse(value);
	if (found.success) return found.data;
	throw new Error(
		'Mitti (SafetyCulture) ' +
			id +
			" could not be checked, because Mitti's answer was not readable. Nothing was changed.",
	);
}

const groupList = z.looseObject({
	groups: z.array(z.looseObject({ id: z.string().min(1) })).min(1),
});
const userFeed = z.looseObject({
	data: z.array(z.looseObject({ organisation_id: z.string().min(1) })).min(1),
});
const FEED: Route = {
	method: 'GET',
	path: '/feed/users',
	query: [],
	riskLevel: 'read',
	description: 'Read users with the ID of their organization.',
};
// Mitti writes the same ID as role_… and as a UUID.
const bare = (id: string) => id.replace(/^role_|-/g, '').toLowerCase();
// On this route the ID of the organization takes the person out of the organization.
// It starts with role_ like the ID of a group, so only a look can tell them apart.
async function onlyFromGroup(ctx: Caller, id: Id, args: Fields) {
	const wanted = bare(String(args.group_id));
	const { groups } = readable(
		groupList,
		await send(ctx.key, 'groups.list', {}, routes['groups.list']),
		id,
	);
	const { data } = readable(
		userFeed,
		await send(ctx.key, 'groups.list', {}, FEED),
		id,
	);
	const group = groups.find((g) => bare(g.id) === wanted);
	if (!group || data.some((user) => bare(user.organisation_id) === wanted))
		throw refuse(id, 'group_id. Take the ID of a group from groups.list');
	return { ...args, group_id: group.id };
}

const savedItems = z
	.array(
		z.looseObject({
			item_id: z.string(),
			type: z.string().nullish(),
			// Mitti reads a note as notes and takes it as note.
			responses: z.looseObject({ notes: z.string().nullish() }).nullish(),
		}),
	)
	.nullish();
const savedInspection = z.looseObject({
	audit_id: z.string().min(1),
	header_items: savedItems,
	items: savedItems,
});
const sentItems = z
	.array(
		z.looseObject({
			item_id: z.string(),
			type: z.string(),
			responses: z.looseObject({ note: z.string().optional() }),
		}),
	)
	.optional();
const sentAnswers = z.looseObject({
	header_items: sentItems,
	items: sentItems,
});
// Mitti saves an answer together with its note, and by the type of its question.
async function withNotes(ctx: Caller, id: Id, args: Fields) {
	const body = sentAnswers.parse(args.body);
	const saved = readable(
		savedInspection,
		await send(
			ctx.key,
			'inspections.getLegacy',
			{ audit_id: args.audit_id },
			routes['inspections.getLegacy'],
		),
		id,
	);
	const questions = new Map(
		[...(saved.header_items ?? []), ...(saved.items ?? [])].map((item) => [
			item.item_id,
			item,
		]),
	);
	for (const { item_id, type } of [
		...(body.header_items ?? []),
		...(body.items ?? []),
	]) {
		const asked = questions.get(item_id)?.type;
		if (asked && asked !== type)
			throw refuse(
				id,
				'body. A type differs from the one of its question in the inspection',
			);
	}
	const keep = (items: typeof body.items) =>
		items?.map((item) => {
			const note =
				item.responses.note ?? questions.get(item.item_id)?.responses?.notes;
			return note ? { ...item, responses: { ...item.responses, note } } : item;
		});
	return {
		...args,
		body: {
			...body,
			header_items: keep(body.header_items),
			items: keep(body.items),
		},
	};
}

const people = z.looseObject({
	validate_only: z.boolean(),
	users: z.array(
		z.looseObject({
			user: z.looseObject({
				username: z.string(),
				seat_type: z.string().optional(),
			}),
		}),
	),
});
const checkedPeople = z.looseObject({
	users: z.array(
		z.looseObject({
			operation: z.looseObject({ action: z.string().nullish() }).nullish(),
			user: z.looseObject({ username: z.string().nullish() }).nullish(),
		}),
	),
});
// Mitti does not say which paid seat a new user gets without a choice. A run that
// only validates tells who is new.
async function seatsChosen(ctx: Caller, id: Id, args: Fields) {
	const body = people.parse(args.body);
	const open = body.users
		.filter(({ user }) => !user.seat_type)
		.map(({ user }) => user.username.toLowerCase());
	if (body.validate_only || !open.length) return args;
	const { users } = readable(
		checkedPeople,
		await send(
			ctx.key,
			id,
			{
				body: {
					...body,
					validate_only: true,
					email_settings: { send_email: false },
				},
			},
			routes[id],
		),
		id,
	);
	const existing = users.filter(({ operation }) =>
		['ACTION_UPDATE', 'ACTION_NO_CHANGE'].includes(operation?.action ?? ''),
	);
	// Mitti can name someone by another username than the one that was sent.
	if (existing.length === users.length && users.length === body.users.length)
		return args;
	const known = existing.map(({ user }) => user?.username?.toLowerCase());
	if (open.some((name) => !known.includes(name)))
		throw refuse(
			id,
			'body.users. Give a seat_type to every user who is new. With validate_only you see who that is',
		);
	return args;
}

const checks: {
	[K in Id]?: (ctx: Caller, id: Id, args: Fields) => Promise<Fields>;
} = {
	'groups.removeUser': onlyFromGroup,
	'inspections.setAnswers': withNotes,
	'users.save': seatsChosen,
};
export async function sendAuthorized(
	ctx: Caller,
	id: Id,
	args: Fields,
	// The reply depends on the operation, which checks it.
): Promise<Unchecked> {
	const checked = (await checks[id]?.(ctx, id, args)) ?? args;
	return send(ctx.key, id, checked, routes[id]);
}
