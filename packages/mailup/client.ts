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
	if ('ErrorName' in value) return value.ErrorName;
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
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[
		/Another import is running/,
		'Another import is running, so wait until imports.getStatus says it is done',
	],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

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
		throw new AuthMissingError('mailup', 'access_token');
	const url = new URL(
		(route.host ??
			'https://services.mailup.com/API/v1.1/Rest/ConsoleService.svc/Console') +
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
		Accept: route.accept ?? 'application/json',
		'User-Agent': 'Corsair-Mailup/0.1',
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
			signal: AbortSignal.timeout(60_000),
		});
	} catch {
		throw new Error('MailUp ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('MailUp ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'MailUp ' +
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
			'MailUp ' +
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
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'MailUp ' + id + ' returned an unreadable reply.'
				: 'MailUp accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.empty) {
		// Blank, {}, a record or true mean done. false, 0 or a sentence do not.
		if (value !== null && value !== true && typeof value !== 'object')
			throw new Error(
				'MailUp answered ' + id + ' in a way it does not document.' + warning,
			);
		return null;
	}

	return value;
}

type Caller = { key: string; _refreshAuth?: () => Promise<string> };
// Core renews a rejected token for reads. A refused write never ran, so it can
// be sent once more with the new token. A second refusal is final.
export async function withRenewal<T>(
	ctx: Caller,
	riskLevel: Route['riskLevel'],
	run: (key: string) => Promise<T>,
): Promise<T> {
	try {
		return await run(ctx.key);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			riskLevel === 'read'
		)
			throw error;
		// An upload takes several calls. The next one starts with the new token.
		ctx.key = await ctx._refreshAuth();
		return run(ctx.key);
	}
}
// MailUp leaves out groups that are not in the list and then writes to everyone.
async function checkGroups(key: string, args: Fields) {
	const named = [args.inGroups, args.notInGroups].filter(Array.isArray).flat();
	if (!named.length) return;
	let missing = named;
	// Reads on until every group is found or the list ends.
	for (let pageNumber = 0; missing.length; pageNumber++) {
		const reply = await send(
			key,
			'groups.list',
			{ list_id: args.list_id, pageNumber, pageSize: 1000 },
			routes['groups.list'],
		);
		const groups = itemsOf(reply) ?? [];
		const known = groups.map((g) => Object(g).idGroup);
		missing = missing.filter((id) => !known.includes(id));
		if (groups.length < 1000) break;
	}
	if (missing.length)
		throw new Error(
			'MailUp messages.sendToList sent nothing: this list has no group ' +
				missing.join(', ') +
				'.',
		);
}
// One step before a request that could undo a choice someone made. If the answer
// can't be read, nothing is sent.
const nothing = (id: Id, why: string) =>
	new Error('MailUp ' + id + ' sent nothing: ' + why + '.');
const itemsOf = (reply: Unchecked): Unchecked[] | undefined =>
	reply &&
	typeof reply === 'object' &&
	'Items' in reply &&
	Array.isArray(reply.Items)
		? reply.Items
		: undefined;
// The six lists of list IDs on a person. MailUp's page writes one name with a space after it.
function listsOf(person: Unchecked, name: string): Unchecked[] | undefined {
	const all = Object.entries(Object(person));
	const found = all.find(([key]) => key.trim() === name)?.[1];
	return Array.isArray(found) ? found : undefined;
}
function checkPerson(
	id: Id,
	person: Unchecked,
	channel: string,
	list: Unchecked,
) {
	for (const [state, why] of [
		['Unsubscribed', 'the person left this list'],
		['Pending', 'the person still has to confirm this list'],
	] as const) {
		const lists = listsOf(person, state + 'On' + channel + 'Channel');
		if (!lists)
			throw nothing(id, 'MailUp did not say which lists the person left');
		if (lists.some((v) => String(v) === String(list))) throw nothing(id, why);
	}
}
const readFirst = (key: string, id: Id, args: Fields) =>
	send(key, id, args, routes[id]);
const checks: { [K in Id]?: (key: string, args: Fields) => Promise<void> } = {
	'messages.sendToList': checkGroups,
	'recipients.subscribe': async (key, { recipient_id, list_id }) =>
		checkPerson(
			'recipients.subscribe',
			await readFirst(key, 'recipients.get', { recipient_id }),
			'Email',
			list_id,
		),
	'smsRecipients.subscribe': async (key, { recipient_id, list_id }) =>
		checkPerson(
			'smsRecipients.subscribe',
			await readFirst(key, 'recipients.get', { recipient_id }),
			'Sms',
			list_id,
		),
	async 'smsMessages.sendToRecipient'(key, { list_id, body }) {
		const id = 'smsMessages.sendToRecipient';
		const { Number, Prefix, idMessage } = body as Record<string, string>;
		// Answers 404 when the message is not in this list.
		await readFirst(key, 'smsMessages.get', { list_id, message_id: idMessage });
		// The same number can be saved with 00 or with a plus sign. One search each.
		const rest = Prefix!.replace(/^(00|\+)/, '') + Number;
		for (const sms of ['00' + rest, '+' + rest]) {
			const people = itemsOf(await readFirst(key, 'recipients.find', { sms }));
			if (!people) throw nothing(id, 'the number could not be looked up');
			for (const person of people) checkPerson(id, person, 'Sms', list_id);
		}
	},
	async 'trustedSenders.request'(key, { body }) {
		const id = 'trustedSenders.request';
		const { Email } = body as { Email: string };
		for (let pageNumber = 0; ; pageNumber++) {
			const senders = itemsOf(
				await readFirst(key, 'trustedSenders.list', {
					pageNumber,
					pageSize: 1000,
				}),
			);
			if (!senders) throw nothing(id, 'the present senders could not be read');
			const fields = senders.map((s): Fields => Object(s));
			// 0 means not confirmed. MailUp trusts an address with any other status.
			if (
				fields.some(
					(s) =>
						String(s.EmailAddress).toLowerCase() === Email.toLowerCase() &&
						s.StatusCode !== 0,
				)
			)
				throw nothing(id, 'this address works already');
			if (senders.length < 1000) return;
		}
	},
};
export const sendAuthorized = (ctx: Caller, id: Id, args: Fields) =>
	withRenewal(ctx, routes[id].riskLevel, async (key) => {
		await checks[id]?.(key, args);
		// MailUp takes the word undefined for a sending without a time.
		const sent =
			args.datetime === 'hold' ? { ...args, datetime: 'undefined' } : args;
		const reply = await send(key, id, sent, routes[id]);
		if (keptIt(reply) && routes[id].riskLevel !== 'read')
			throw new Error('MailUp ' + id + ' deleted nothing. MailUp refused it.');
		return reply;
	});
// Deleting can answer 200 and still say that nothing was deleted.
const keptIt = (reply: Unchecked) =>
	Boolean(reply) &&
	typeof reply === 'object' &&
	['Deleted', 'IsDeleted'].some(
		(k) => Reflect.get(reply as object, k) === false,
	);
