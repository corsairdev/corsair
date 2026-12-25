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
		/not approved/i,
		'Until Instapaper approves an app, only the person who registered it can use it',
	],
	[/suspended/i, 'Instapaper has suspended the app'],
	[
		/non-personal content/i,
		'Article text through this app needs an Instaparser key. Add one to the connection',
	],
	[
		/Invalid or unauthorized Instaparser/i,
		'Instaparser refused the key on the connection',
	],
	[/free credit limit/i, 'The Instaparser account is out of credits'],
	[/Premium account required/i, 'This needs Instapaper Premium'],
	[
		/highlights per month/i,
		'Accounts without Premium can add five highlights a month',
	],
	[
		/Parsed content unavailable/i,
		'Instapaper found no readable text on that page',
	],
	[
		/full content to be supplied/i,
		'This site can only be saved with its HTML in content',
	],
	[/opted out/i, 'This site asked not to be saved'],
	[/already has a (folder|tag)/i, 'That name is already in use'],
	[/Highlight already exists/i, 'That passage is highlighted already'],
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
	credential: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	// Made by the key builder in index.ts.
	const { key, parserKey } = JSON.parse(credential) as {
		key: string;
		parserKey?: string;
	};
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('instapaper', 'access_token');
	const url = new URL(
		(route.host ?? 'https://www.instapaper.com/api/2') +
			route.path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		if (!Array.isArray(value)) url.searchParams.set(name, String(value));
		else if (route.lists === 'csv') url.searchParams.set(name, value.join(','));
		else
			for (const item of value)
				url.searchParams.append(
					route.lists === 'brackets' ? name + '[]' : name,
					String(item),
				);
	}
	// Instapaper hands it to Instaparser, which reads the article.
	if (id === 'bookmarks.getContent' && parserKey)
		url.searchParams.set('instaparser_api_key', parserKey);
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: route.accept ?? 'application/json',
		'User-Agent': 'Corsair-Instapaper/0.1',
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
		if (content !== undefined)
			body = JSON.stringify(
				id === 'bookmarks.parseHtml' && parserKey
					? // Its body is an object, checked by its schema.
						{ ...(content as object), instaparser_api_key: parserKey }
					: content,
			);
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
		throw new Error('Instapaper ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Instapaper ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Instapaper ' +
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
			'Instapaper ' +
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
				? 'Instapaper ' + id + ' returned an unreadable reply.'
				: 'Instapaper accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.empty) return null;
	return value;
}

type Caller = { key: string; _refreshAuth?: () => Promise<string> };
/**
 * Core asks the person to connect again when a read answers 401, and leaves
 * writes to the plugin. Instapaper has no refresh token, so nothing is resent.
 */
export async function withReconnect<T>(
	ctx: Caller,
	riskLevel: Route['riskLevel'],
	run: () => Promise<T>,
): Promise<T> {
	try {
		return await run();
	} catch (error) {
		if (
			riskLevel !== 'read' &&
			error instanceof ApiError &&
			error.status === 401
		)
			await ctx._refreshAuth?.();
		throw error;
	}
}
/** Everyone can see a public folder, so only bookmarks.publish may fill one. */
export async function refusePublicFolder(
	credential: string,
	id: string,
	folder: Unchecked,
) {
	// The input schemas let through digits, archive and home, and nothing else.
	if (folder === undefined || folder === 'archive' || folder === 'home') return;
	const reply = await send(
		credential,
		'folders.list',
		{},
		routes['folders.list'],
	);
	const folders: Unchecked =
		reply && typeof reply === 'object' && 'folders' in reply
			? reply.folders
			: undefined;
	const found: Unchecked = Array.isArray(folders)
		? folders.find((one) => String(one?.id) === String(folder))
		: undefined;
	const isPublic =
		found && typeof found === 'object' && 'public' in found
			? found.public
			: undefined;
	if (isPublic === false) return;
	throw new Error(
		'Instapaper ' +
			id +
			' was not sent. ' +
			(isPublic === true
				? 'That folder is public. Use bookmarks.publish to put an article in it.'
				: "Instapaper didn't confirm that the folder exists and is private."),
	);
}
// Where these name a folder. bookmarks.uploadFile checks its own.
const target: Partial<Record<Id, 'folder_id' | 'section'>> = {
	'bookmarks.save': 'folder_id',
	'bookmarks.savePrivate': 'folder_id',
	'bookmarks.move': 'section',
};
export const sendAuthorized = (ctx: Caller, id: Id, args: Fields) =>
	withReconnect(ctx, routes[id].riskLevel, async () => {
		const field = target[id];
		// The input schema has made body an object.
		if (field)
			await refusePublicFolder(ctx.key, id, (args.body as Fields)[field]);
		return send(ctx.key, id, args, routes[id]);
	});
