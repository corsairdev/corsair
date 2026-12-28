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
// Where the reference shows no reply, a sentence has to say that it worked.
const WORKED =
	/\b(ok|success\w*|created|added|updated|saved|deleted|removed|archived|sent|scheduled|refreshed|completed?|dispatched)\b/i;
// "wasn't deleted", "nothing deleted" and "rejected" name the same change and deny it.
const FAILED =
	/\b(not|no|none|nothing|nobody|never|neither|nor|zero|0|without|unable|un(success|chang|sav|sent|deliver)\w*|fail\w*|error\w*|invalid|denied|reject\w*|refus\w*|declined|forbidden|cannot|skipped|ignored|partial\w*|except|but|however)\b|\b(is|was|are|were|do|does|did|has|have|had|ca|wo|could|would|should)n(['’ʼ`]|&#0*39;|&apos;|&rsquo;)?t\b/i;
// A record has a status of its own, such as "Offer rejected" or "Not started", so beside
// one only these words mean the request, or a "not" right before the change itself, such
// as "could not be deleted".
const DENIED =
	/^(error|fail(ed|ure)?|denied|refused)$|\b(not|(is|was|are|were|do|does|did|has|have|had|ca|wo|could|would|should)n(['’ʼ`]|&#0*39;|&apos;|&rsquo;)?t)\s+((be|been)\s+)?(deleted|removed|saved|updated|created|added|changed)\b/i;
// Nothing in it: {}, [], {"id":0} or {"data":{}}.
const blank = (value: Unchecked): boolean =>
	value && typeof value === 'object'
		? Object.values(value).every(blank)
		: !value || value === '0';
function saysItWorked(value: Unchecked): boolean {
	if (value === null || value === true) return true;
	if (typeof value === 'string')
		return WORKED.test(value) && !FAILED.test(value);
	if (typeof value !== 'object') return false;
	if (Array.isArray(value))
		return value.every((item) => !blank(item) && saysItWorked(item));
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
	const isRecord = Object.entries(record).some(
		([name, id]) => /(^|_)id$/.test(name) && !blank(id),
	);
	if (
		(typeof status === 'string' && (isRecord ? DENIED : FAILED).test(status)) ||
		(typeof message === 'string' && FAILED.test(message))
	)
		return false;
	// Django puts its errors there.
	if (typeof detail === 'string' && !saysItWorked(detail)) return false;
	// A frame promises a record. An empty one is only fine beside a clear yes.
	if (!blank(data)) return saysItWorked(data);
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
function saysDone(value: Unchecked, route: Route): boolean {
	if (route.open) {
		const all = Array.isArray(value) ? value : [value];
		const { tells } = route;
		return (
			saysItWorked(value) &&
			(!tells ||
				(all.length > 0 &&
					all.every((item) => tells.some((path) => proves(item, path)))))
		);
	}
	if (Array.isArray(value) && route.tells)
		return value.length > 0 && value.every((item) => saysDone(item, route));
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		return !route.empty || value === null || value === true;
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
// Numbers and short codes only. An address or a name stays out of the error.
const short = (value: Unchecked) => /^[\w.:+-]{1,40}$/.test(String(value));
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
			return short(found) && short(right[0])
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
		const message =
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
	const other = saved(content, value, route);
	if (other)
		throw new Error(
			'BoldTrail (kvCORE) answered ' +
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
const switched = z
	.union([z.literal([0, 1]), z.enum(['0', '1']), z.boolean()])
	.nullable()
	.transform((v) => Number(v ?? 0));
const savedContact = z.object({
	text_on: switched,
	email_optin: switched,
	phone_on: switched,
	tcpa_optin_date: z.string().nullish(),
	assigned_agent_id: z.union([z.number(), z.string()]).nullish(),
});
/** The same error with one more sentence. It keeps its status and its wait. */
function withAdvice(error: unknown, advice: string) {
	if (!(error instanceof Error)) return error;
	const message = error.message + advice;
	// A missing token has a class of its own, which asks the user to connect.
	if (error.name === 'Error') return new Error(message);
	if (!(error instanceof ApiError)) return error;
	const { request, url, status, statusText, retryAfter } = error;
	return new ApiError(
		request,
		{ url, ok: false, status, statusText, body: { message } },
		message,
		{ retryAfter },
	);
}
// BoldTrail switches automated texts on when an update says nothing about them, so
// the saved permissions go along with every change.
async function withPermissions(
	ctx: Caller,
	id: Id,
	args: Fields,
): Promise<Fields> {
	const stop = (why: string) =>
		new Error('BoldTrail (kvCORE) ' + id + ' stopped: ' + why);
	const named = ['text_on', 'email_optin', 'phone_on']
		.map((name) => at(args.body, name))
		.filter((on) => on !== undefined);
	// Whoever switches all three off needs none of the saved ones: an opt-out has to get
	// through, also when the contact can't be read. With one of them on it stops.
	const optsOut = named.length === 3 && !named.some(Number);
	const anyway =
		' Nothing was changed.' +
		(named.some((on) => !Number(on))
			? ' Set text_on, email_optin and phone_on to 0 to opt out anyway.'
			: '');
	const reply = await send(
		ctx.key,
		'contacts.get',
		args,
		routes['contacts.get'],
	).catch((error: unknown) => {
		if (optsOut) return undefined;
		throw withAdvice(error, anyway);
	});
	const found = savedContact.safeParse(reply);
	if (!found.success && optsOut) return args;
	if (!found.success)
		throw stop(
			"the contact's saved permissions for texts, emails and calls could not be read." +
				anyway,
		);
	const {
		tcpa_optin_date: agreed,
		assigned_agent_id: agent,
		...on
	} = found.data;
	if (id === 'contacts.update' && (!agent || agent === '0'))
		throw stop(
			'the contact has no agent, and BoldTrail would choose one by its lead routing rules. Nothing was changed. Name the agent with contacts.updateSettings first.',
		);
	const kept =
		agreed && /^[1-9]\d{3}-/.test(agreed)
			? { ...on, tcpa_optin_date: agreed }
			: on;
	// The body of both operations is an object, checked by its schema.
	return { ...args, body: { ...kept, ...(args.body as object) } };
}
const tagList = z.object({ tags: z.array(z.object({ name: z.string() })) });
const bare = (tag: string) => tag.trim().replace(/^#/, '').toLowerCase();
const tagsIn = (reply: Unchecked) =>
	tagList.safeParse(reply).data?.tags.map((tag) => bare(tag.name));
// A tag that is missing from the reply was not added.
function checkAdded(reply: Unchecked, args: Fields) {
	const now = tagsIn(reply) ?? [];
	if (
		tagList.parse(args.body).tags.every((tag) => now.includes(bare(tag.name)))
	)
		return;
	throw new Error(
		'BoldTrail (kvCORE) answered contacts.addTags, but at least one of the tags is not in its reply. Read them with contacts.listTags before you add one again.',
	);
}
// The reference doesn't say whether this reply lists the tags that are left or the ones
// that came off. A tag that is still in it is looked up before this calls it a failure.
async function checkRemoved(ctx: Caller, reply: Unchecked, args: Fields) {
	// The body is a list of names, checked by its schema.
	const asked = (args.body as string[]).map(bare);
	const gone = (tags?: string[]) =>
		tags && !asked.some((tag) => tags.includes(tag));
	if (gone(tagsIn(reply))) return reply;
	const now: Unchecked = await send(
		ctx.key,
		'contacts.listTags',
		args,
		routes['contacts.listTags'],
	).catch(() => undefined);
	if (gone(tagsIn(now))) return now;
	throw new Error(
		'BoldTrail (kvCORE) answered contacts.removeTags, but ' +
			(tagsIn(now)
				? 'at least one of the tags is still on the contact. A locked tag needs an admin.'
				: 'the tags that are left could not be read. Look with contacts.listTags.'),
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
const vacation = z.object({
	vacation: switched,
	vacation_start_date: z.string().nullish(),
	vacation_end_date: z.string().nullish(),
});
const DAY = 86_400_000;
// Read as UTC. A day alone starts at midnight.
const timeOf = (v: string) =>
	Date.parse(v.slice(0, 10) + 'T' + (v.slice(11) || '00:00:00') + 'Z');
// A vacation that starts later answers with 0 until then, so its dates are compared, and
// the switch only while the vacation runs. The reference names no time zone for it, so
// within a day of its start or end this can't be known.
function checkVacation(reply: Unchecked, args: Fields) {
	const asked = vacation.parse(args.body);
	const saved = vacation.safeParse(reply).data;
	const date = (v?: string | null) => v?.slice(0, 10);
	const { vacation_start_date: start, vacation_end_date: end } = asked;
	const running =
		(!start || timeOf(start) <= Date.now() - DAY) &&
		(!end || timeOf(end) > Date.now() + DAY);
	const wrong =
		!saved ||
		(start && date(saved.vacation_start_date) !== date(start)) ||
		(end && date(saved.vacation_end_date) !== date(end)) ||
		(asked.vacation ? running && !saved.vacation : saved.vacation);
	if (wrong)
		throw new Error(
			'BoldTrail (kvCORE) answered users.setVacation, but its reply shows another vacation than was asked for. Read it with users.getVacation before you change it again.',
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
	if (id === 'contacts.removeTags') return checkRemoved(ctx, reply, args);
	if (id === 'contacts.addTags') checkAdded(reply, args);
	if (id === 'contacts.sendText') checkSent(reply, args);
	if (id === 'users.scheduleDeletion') checkScheduled(reply, args);
	if (id === 'users.setVacation') checkVacation(reply, args);
	return reply;
}
