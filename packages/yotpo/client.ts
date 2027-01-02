import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Store } from './auth';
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
function shortCode(value: Unchecked, secrets: string[]) {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[A-Za-z0-9_.:-]{1,96}$/.test(String(value)) &&
		!secrets.some((secret) => String(value).includes(secret))
		? ' (' + value + ')'
		: '';
}
const lacksScope = (text: string, headers: Headers) =>
	/insufficient[ _]?(scope|permission|privilege)/i.test(
		text.slice(0, 2000) + ' ' + headers.get('www-authenticate'),
	);
const reasons: Record<number, string> = {
	400: 'Check the request fields',
	401: 'Reconnect the account',
	402: 'The plan does not cover this',
	403: 'The account or its granted access does not allow this',
	404: 'Not found',
	409: 'Conflicts with the current record',
	422: 'Check the supplied values',
	423: 'Another request is changing this customer. Send the same request again after a few seconds',
	429: 'Rate limit reached',
};

// The error body is untrusted JSON, so every step is checked.
function errorCode(value: Unchecked): Unchecked {
	if (!value || typeof value !== 'object') return;
	// The older routes answer {"status":{"code":401,"error_type":"…"}}.
	if ('status' in value && value.status && typeof value.status === 'object')
		return 'error_type' in value.status ? value.status.error_type : undefined;
	if ('error' in value) {
		if (value.error && typeof value.error === 'object')
			return 'code' in value.error ? value.error.code : undefined;
		return value.error;
	}
	return 'code' in value ? value.code : undefined;
}

// Which fields were refused. Their names come from the reference. The messages
// beside them can repeat customer data, so they stay out.
function refusedFields(value: Unchecked, secrets: string[]) {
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
		.filter(
			(name) =>
				/^[\w.]{1,80}$/.test(name) &&
				!secrets.some((secret) => name.includes(secret)),
		);
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[
		/"error":"?NO_LEGITIMATE_EMAILS/,
		"None of these addresses can be invited: the customer's own, or people who bought before",
	],
	[/"error":"NO_REFERRER_FOUND"/, 'The customer is not in the loyalty program'],
	[/already exists/, 'It exists already and was not changed'],
	[
		/merchant not found|merchant_id or guid is required/,
		'The Loyalty GUID or the Loyalty API key was not accepted',
	],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
/** The status the older routes repeat in the reply, such as {"status":{"code":429}} or
 * {"code":429}. In a loyalty reply, code is the coupon, which can be a number too. */
function codeOf(value: object, loyalty: boolean) {
	if ('status' in value && value.status && typeof value.status === 'object')
		return 'code' in value.status ? Number(value.status.code) : undefined;
	return 'code' in value && !loyalty ? Number(value.code) : undefined;
}
function saysNo(value: Unchecked, empty = false, loyalty = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('success' in value && value.success === false) return true;
	const code = codeOf(value, loyalty);
	// A code below 400 is a yes, also when some rows are listed under errors.
	if (code) return code >= 400;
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
/** The field that says so in the documented answer, and its value. '' is the answer itself. */
function says(value: Unchecked, wanted: Readonly<Record<string, string>>) {
	return Object.entries(wanted).some(([path, word]) => {
		let found = value;
		for (const name of path ? path.split('.') : [])
			found =
				found && typeof found === 'object'
					? Reflect.get(found, name)
					: undefined;
		return (
			typeof found !== 'object' &&
			word.split('|').includes(String(found).toLowerCase())
		);
	});
}
// Whether there is anything in it beside the words for how it went. 0 as an ID, an
// empty record and {"message":"Not saved"} show nothing.
const shows = (value: Unchecked, isId = false): boolean =>
	value && typeof value === 'object'
		? Object.entries(value).some(
				([name, item]) => !REFUSAL.includes(name) && shows(item),
			)
		: Boolean(value === 0 ? !isId : value) && !(isId && value === '0');
// Finds a value by a path such as data.id.
const at = (value: Unchecked, path: string): Unchecked =>
	path
		.split('.')
		.reduce<Unchecked>(
			(node, name) =>
				node && typeof node === 'object' ? Reflect.get(node, name) : undefined,
			value,
		);
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
function saysDone(value: Unchecked, route: Route): boolean {
	if (Array.isArray(value))
		return (
			!route.empty &&
			(value.length > 0 || Boolean(route.mayBeEmpty)) &&
			value.every((row) => saysDone(row, route))
		);
	if (route.says && says(value, route.says)) return true;
	if (route.says && !route.tells) return false;
	if (value === null || typeof value !== 'object')
		return !route.empty || value === null || value === true;
	if (route.emptied) return Array.isArray(at(value, route.emptied));
	if (route.empty || !Object.keys(value).length)
		return (
			Object.values(value).every((item) => item === null) &&
			Boolean(route.empty || route.mayBeEmpty)
		);
	return (
		!route.tells ||
		route.tells.some((path) =>
			shows(at(value, path), /(^|[._])(id|uuid)$|[a-z]I[dD]$/i.test(path)),
		)
	);
}
/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked, loyalty: boolean) {
	if (!value || typeof value !== 'object') return 400;
	const status =
		codeOf(value, loyalty) ?? ('status' in value ? Number(value.status) : 400);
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

// A webhook address can hold a key in its login, path or query. This looks at the
// address as it was saved: a parser would turn https://host/key/.. into https://host/.
function maskUrl(value: Unchecked) {
	if (typeof value !== 'string' || !value) return value;
	try {
		const { protocol, host } = new URL(value);
		const bare = /^[a-z][a-z\d+.-]*:\/\/[^\s/?#@\\]+\/?$/i.test(value);
		return protocol + '//' + host + (bare ? '' : '/***');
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

/** Yotpo also answers 401 when the plan or the settings of the store lack a feature.
 * The key is fine then, so this is no reason to sign in again. */
const lacksFeature = (status: number, text: string, route: Route) =>
	status === 401
		? route.auth === 'none' || /feature ?(is )?disabled/i.test(text)
		: status === 400 && /^you are not allowed to access/i.test(text);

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
	store: Store,
	/** The access token, where the route needs one. */
	token: string | undefined,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	const url = new URL(
		(route.host ?? 'https://api.yotpo.com') +
			route.path
				.replace(':store', encodeURIComponent(store.storeId))
				.replace(/\{(\w+)\}/g, (_, n: string) =>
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
	if (route.appQuery) url.searchParams.set(route.appQuery, store.storeId);
	const headers = new Headers({
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Yotpo/0.1',
	});
	if (token) headers.set('X-Yotpo-Token', token);
	if (route.auth === 'loyalty') {
		headers.set('X-GUID', store.loyaltyGuid ?? '');
		headers.set('X-API-KEY', store.loyaltyKey ?? '');
	}
	for (const [name, field] of Object.entries(route.headers ?? {}))
		if (args[field] !== undefined) headers.set(name, String(args[field]));
	let body: string | FormData | undefined;
	if (args.body instanceof FormData) body = args.body;
	else {
		let content = args.body;
		if (route.appKey || route.nullOut) {
			// These routes have an object body, checked by its schema.
			const fields = { ...(args.body as Fields | undefined) };
			for (const name of route.nullOut ?? [])
				if (fields[name] === null) delete fields[name];
			if (route.appKey) fields[route.appKey] = store.storeId;
			content = fields;
		}
		if (content !== undefined && route.method !== 'GET')
			body = JSON.stringify(content);
		if (route.method !== 'GET') headers.set('Content-Type', 'application/json');
	}
	const secrets = [token, store.secret, store.loyaltyKey].filter(
		(secret): secret is string => Boolean(secret),
	);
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
		throw new Error('Yotpo ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Yotpo ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Yotpo ' +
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
		} else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused =
		response.ok && saysNo(value, route.empty, route.auth === 'loyalty');
	const off = !response.ok && lacksFeature(response.status, text, route);
	if (!response.ok || refused) {
		const status = off
			? 403
			: refused
				? innerStatus(value, route.auth === 'loyalty')
				: // A missing scope is a permission. A new token would not help.
					response.status === 401 && lacksScope(text, response.headers)
					? 403
					: response.status;
		const message =
			(off
				? 'The store does not have this feature, or it is turned off'
				: (hint(value) ??
					reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused'))) +
			shortCode(errorCode(value), secrets) +
			refusedFields(value, secrets) +
			'.' +
			(status >= 500 || status === 408 ? warning : '');
		throw new ApiError(
			{ method: route.method, url: id },
			// Callers that read the body get this sentence too, never the vendor's text.
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: { message },
			},
			'Yotpo ' + id + ' failed with ' + status + '. ' + message,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'Yotpo ' + id + ' returned an unreadable reply.'
				: 'Yotpo accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.fails && says(value, route.fails.when)) {
		const made = at(value, route.tells?.[0] ?? 'id');
		// No status on purpose. A 4xx would say that nothing ran, and the same approval
		// could then be used again.
		throw new Error(
			'Yotpo ' +
				id +
				' did not work. ' +
				route.fails.say +
				'.' +
				(/^[\w-]{1,64}$/.test(String(made ?? ''))
					? ' Its ID is ' + made + '.'
					: ''),
		);
	}
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Yotpo answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;
	if (route.maskUrls && value && typeof value === 'object')
		for (const path of route.maskUrls) mask(value, path.split('.'));

	if (route.hide && value && typeof value === 'object')
		for (const path of route.hide) drop(value, path.split('.'));
	return value;
}

/** Yotpo answers 401 for a deleted review, also when the token is good. */
const gone = (id: string) => {
	const message = 'The review was deleted, or the ID is wrong.';
	return new ApiError(
		{ method: 'GET', url: id },
		{
			status: 404,
			ok: false,
			statusText: 'Request failed',
			url: id,
			body: { message },
		},
		'Yotpo ' + id + ' failed with 404. ' + message,
	);
};
const refusedToken = (error: Unchecked) =>
	error instanceof ApiError && error.status === 401;

export async function sendAuthorized(
	ctx: { key: string },
	id: Id,
	args: Fields,
) {
	const route: Route = routes[id];
	// Made by the key builder in index.ts.
	const store = JSON.parse(ctx.key) as Store;
	if (route.auth === 'loyalty' && !(store.loyaltyGuid && store.loyaltyKey))
		throw new AuthMissingError('yotpo', 'loyalty_api_key');
	if (route.auth) return send(store, undefined, id, args, route);
	const token = await accessToken(store);
	try {
		return await send(store, token, id, args, route);
	} catch (error) {
		if (!refusedToken(error)) throw error;
		// A refused call never ran, so it can be sent once more with a new token.
		forget(store, token);
	}
	try {
		return await send(store, await accessToken(store), id, args, route);
	} catch (error) {
		throw id === 'reviews.get' && refusedToken(error) ? gone(id) : error;
	}
}
