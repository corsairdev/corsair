import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Credentials } from './auth';
import { accessToken, forget } from './auth';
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
	const logref = reference(value);
	if (logref !== undefined) return logref;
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
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
	return status >= 400 && status < 600 ? status : 400;
}

// Passwords, their hashes and signing keys on customers, webhooks and stores.
const HIDDEN = [
	'password_salt',
	'password_hash',
	'password_hash_config',
	'forgot_password',
	'encryption_key',
	'webhook_key',
	'unified_order_entry_password',
	'smtp_config',
	'customer_password_hash_config',
	'password',
	'authentication_key',
	'account_id',
	'account_key',
	'third_party_key',
	'test_account_id',
	'test_account_key',
	'test_third_party_key',
];
const PAGING = ['self', 'first', 'prev', 'next', 'last', 'curies'];
type Link = { href?: string };
type Resource = {
	_links?: Record<string, Link | Link[]>;
	_embedded?: Record<string, Unchecked>;
};
const isResource = (value: Unchecked): value is Resource =>
	Boolean(value) &&
	typeof value === 'object' &&
	('_links' in (value as object) || '_embedded' in (value as object));
const hrefOf = (link?: Link | Link[]) =>
	(link && !Array.isArray(link) && link.href) || '';

// People put keys in the address of a webhook, so only its host shows.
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

// Foxy keeps the ID of a record and of its neighbors in links only. This puts
// them in plain fields, and the records of a list in items.
function tidy(value: Unchecked, masked: boolean): Unchecked {
	const inner = (v: Unchecked) => tidy(v, masked);
	if (Array.isArray(value)) return value.map(inner);
	if (!isResource(value)) return value;
	const { _links: links = {}, _embedded: embedded = {}, ...fields } = value;
	const out: Fields = {};
	const own = /\/(\d+)$/.exec(hrefOf(links.self));
	if (own) out.id = Number(own[1]);
	const webhook = hrefOf(links.self).includes('/webhooks/');
	for (const [name, field] of Object.entries(fields))
		if (!HIDDEN.includes(name))
			out[name] =
				masked && (name === 'webhook_url' || (webhook && name === 'url'))
					? maskUrl(field)
					: field;
	const related: Record<string, number> = {};
	for (const [name, link] of Object.entries(links)) {
		const id = /^https:\/\/api\.foxycart\.com\/[a-z_]+\/(\d+)$/.exec(
			hrefOf(link),
		);
		if (id && !PAGING.includes(name))
			related[name.replace('fx:', '')] = Number(id[1]);
	}
	if (Object.keys(related).length) out.related = related;
	// A gift card code is money for whoever has it.
	if (typeof out.code === 'string' && 'current_balance' in out)
		out.code = '***' + out.code.slice(-4);
	if (links['fx:download_url'])
		out.download_url = hrefOf(links['fx:download_url']);
	if ('total_items' in fields)
		out.items = Object.values(embedded).filter(Array.isArray).flat().map(inner);
	else
		for (const [name, record] of Object.entries(embedded))
			out[name.replace('fx:', '')] = inner(record);
	return out;
}
// Foxy numbers each error, for its support.
function reference(value: Unchecked) {
	const errors = isResource(value) ? value._embedded?.['fx:errors'] : undefined;
	const first: Unchecked = Array.isArray(errors) ? errors[0] : undefined;
	return first && typeof first === 'object' && 'logref' in first
		? first.logref
		: undefined;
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
		throw new AuthMissingError('foxyio', 'access_token');
	const url = new URL(
		(route.host ?? 'https://api.foxycart.com') +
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
		Accept: 'application/hal+json',
		'FOXY-API-VERSION': '1',
		'User-Agent': 'Corsair-Foxyio/0.1',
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
		throw new Error('Foxy ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Foxy ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Foxy ' +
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
			'Foxy ' +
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
				? 'Foxy ' + id + ' returned an unreadable reply.'
				: 'Foxy accepted ' + id + ", but its reply couldn't be read." + warning,
		);

	return tidy(value, !route.rawUrls);
}

type Caller = { key: string; _refreshAuth?: () => Promise<string> };
// Core renews a rejected token for reads. A refused write never ran, so it can
// be sent once more with the new token. A second refusal is final.
export async function withRenewal<T>(
	ctx: Caller,
	riskLevel: Route['riskLevel'],
	run: (key: string) => Promise<T>,
): Promise<T> {
	// The key builder passes a pasted set of credentials as JSON, a sign-in as the bare token.
	if (ctx.key.startsWith('{')) {
		const credentials: Credentials = JSON.parse(ctx.key);
		const token = await accessToken(credentials);
		try {
			return await run(token);
		} catch (error) {
			if (!(error instanceof ApiError) || error.status !== 401) throw error;
			// Foxy refused the token before doing anything, so one more try is safe.
			await forget(credentials, token);
			return run(await accessToken(credentials));
		}
	}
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
const itemRoute: Route = {
	method: 'GET',
	path: '/items/{item_id}',
	query: [],
	riskLevel: 'read',
	description: '',
};
// The same address holds the products of carts and of paid orders. Foxy links an
// item to its cart only while nobody has paid for it.
async function inCart(ctx: Caller, id: Id, { item_id }: Fields) {
	const item = await withRenewal(ctx, routes[id].riskLevel, (key) =>
		send(key, id, { item_id }, itemRoute),
	);
	const related =
		item && typeof item === 'object' && 'related' in item ? item.related : {};
	const { cart, transaction } = { ...(related as Fields) };
	if (!cart || transaction)
		throw new Error(
			'Foxy ' +
				id +
				' was not sent: this item is not in an open cart' +
				(transaction ? ', it belongs to transaction ' + transaction : '') +
				'.',
		);
}
export async function sendAuthorized(
	ctx: Caller,
	id: Id,
	args: Fields,
	route: Route = routes[id],
) {
	if (route.cartOnly) await inCart(ctx, id, args);
	return withRenewal(ctx, route.riskLevel, (key) => send(key, id, args, route));
}
