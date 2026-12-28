import { ApiError } from 'corsair/http';
import type { Credentials } from './auth';
import { accessToken, base, forget } from './auth';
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
	429: 'Rate limit reached',
};

// The error body is untrusted JSON, so every step is checked.
function errorCode(value: Unchecked): Unchecked {
	if (!value || typeof value !== 'object') return;
	// {"status":{"error":true,"code":400,"type":"bad request"}} on the older routes and
	// {"statusCode":422,"name":"UnprocessableEntityError"} on the newer ones.
	if ('statusCode' in value) return 'name' in value ? value.name : undefined;
	if ('error_key' in value) return value.error_key;
	if ('error' in value) {
		if (value.error && typeof value.error === 'object')
			return 'code' in value.error ? value.error.code : undefined;
		return value.error;
	}
	return 'code' in value ? value.code : undefined;
}

// Which fields were refused. Their names come from the reference. The messages
// beside them can repeat customer data, so they stay out.
function refusedFields(value: Unchecked, key: string) {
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
		.filter((name) => /^[\w.]{1,80}$/.test(name) && !name.includes(key));
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[
		/trial_email_limit_reached/,
		'A trial account can send 3 emails in total. Nothing was sent',
	],
	[/Only resellers/, 'Only a reseller account can do this'],
	[/must be unique/, 'Another one has this name already'],
	[
		/Custom Security Policies/i,
		'This needs the Custom Security Policies feature',
	],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(value: Unchecked, empty = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('statusCode' in value && Number(value.statusCode) >= 400) return true;
	if (
		'status' in value &&
		value.status &&
		typeof value.status === 'object' &&
		'error' in value.status
	)
		return value.status.error === true;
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
/** The field that says so in the documented answer, and the pattern of its value. '' is the answer itself. */
function says(value: Unchecked, wanted: Readonly<Record<string, string>>) {
	return Object.entries(wanted).some(([path, word]) => {
		let found = value;
		for (const name of path ? path.split('.') : [])
			found =
				found && typeof found === 'object'
					? Reflect.get(found, name)
					: undefined;
		return (
			(typeof found === 'string' || typeof found === 'boolean') &&
			new RegExp('^(?:' + word + ')$', 'i').test(String(found))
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
function innerStatus(value: Unchecked) {
	if (!value || typeof value !== 'object') return 400;
	const inner = 'status' in value ? value.status : undefined;
	const status = Number(
		'statusCode' in value
			? value.statusCode
			: 'code' in value
				? value.code
				: inner && typeof inner === 'object' && 'code' in inner
					? inner.code
					: inner,
	);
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

/** Where a list is, from its headers. OneLogin sends the cursors already encoded. */
function pageOf(headers: Headers) {
	const number = (name: string) => {
		const value = headers.get(name);
		return value && Number.isFinite(Number(value)) ? Number(value) : undefined;
	};
	const cursor = (name: string) => {
		const value = headers.get(name);
		if (!value) return;
		try {
			return decodeURIComponent(value);
		} catch {
			return value;
		}
	};
	const page = {
		total: number('total-count'),
		page: number('current-page'),
		pages: number('total-pages'),
		next_cursor: cursor('after-cursor'),
		previous_cursor: cursor('before-cursor'),
	};
	return Object.fromEntries(
		Object.entries(page).filter(([, value]) => value !== undefined),
	);
}
/** The IDs in a list of records, or in a list of IDs. */
const idsOf = (value: Unchecked) =>
	Array.isArray(value)
		? value.map((item) => String(at(item, 'id') ?? item)).sort()
		: [];
const scopeText = (route: Route) =>
	'The API credential works, but its scope does not allow this. It takes ' +
	route.scopes;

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
	credentials: Credentials,
	token: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	const url = new URL(
		base(credentials) +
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
	if (route.attributes)
		// Checked by the schema of the operation.
		for (const [name, value] of Object.entries(
			(args[route.attributes] ?? {}) as Record<string, string>,
		))
			url.searchParams.set('custom_attributes.' + name, value);
	const headers = new Headers({
		Authorization: 'Bearer ' + token,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Onelogin/0.1',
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
		throw new Error('OneLogin ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('OneLogin ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'OneLogin ' +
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
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const status = refused
			? innerStatus(value)
			: // A missing scope is a permission. A new token would not help.
				response.status === 401 && lacksScope(text, response.headers)
				? 403
				: response.status;
		const message =
			(hint(value) ??
				(status === 403 ? scopeText(route) : reasons[status]) ??
				(status >= 500 ? 'Service unavailable' : 'Request refused')) +
			shortCode(errorCode(value), token) +
			refusedFields(value, token) +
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
			'OneLogin ' + id + ' failed with ' + status + '. ' + message,
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'OneLogin ' + id + ' returned an unreadable reply.'
				: 'OneLogin accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	const same =
		route.sameIds &&
		Array.isArray(value) &&
		String(idsOf(value)) === String(idsOf(args.body));
	if (
		route.riskLevel !== 'read' &&
		!(route.sameIds ? same : saysDone(value, route))
	)
		throw new Error(
			'OneLogin answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;

	if (route.hide && value && typeof value === 'object')
		for (const path of route.hide) drop(value, path.split('.'));
	return route.paged && Array.isArray(value)
		? { items: value, ...pageOf(response.headers) }
		: value;
}

/** A refusal that a new sign-in would not change. */
function refusal(route: Route, id: string, status: number, message: string) {
	return new ApiError(
		{ method: route.method, url: id },
		{
			status,
			ok: false,
			statusText: 'Request failed',
			url: id,
			body: { message },
		},
		'OneLogin ' + id + ' failed with ' + status + '. ' + message,
	);
}
/** Whether the token itself is still good. Every credential may ask for its limits.
 * Undefined when the answer says nothing about the token, such as a 429. */
async function tokenWorks(credentials: Credentials, token: string) {
	try {
		const { ok, status } = await fetch(base(credentials) + '/auth/rate_limit', {
			headers: { Accept: 'application/json', Authorization: 'Bearer ' + token },
			redirect: 'manual',
			signal: AbortSignal.timeout(15_000),
		});
		return ok ? true : status === 401 ? false : undefined;
	} catch {
		return;
	}
}
const refused = (error: Unchecked) =>
	error instanceof ApiError && error.status === 401;
export async function sendAuthorized(
	ctx: { key: string },
	id: Id,
	args: Fields,
) {
	// Made by the key builder in index.ts.
	const credentials = JSON.parse(ctx.key) as Credentials;
	const route: Route = routes[id];
	const token = await accessToken(credentials);
	try {
		return await send(credentials, token, id, args, route);
	} catch (error) {
		if (!refused(error)) throw error;
		if (route.code)
			throw refusal(
				route,
				id,
				400,
				'OneLogin refused the code or the credential. Nothing was sent again. Get a new code with ' +
					route.code +
					'.',
			);
		// The newer routes answer a missing scope like a bad token. With a token that
		// still works, sending the same again would change nothing.
		const works = await tokenWorks(credentials, token);
		if (works) throw refusal(route, id, 403, scopeText(route) + '.');
		if (works === undefined)
			throw refusal(
				route,
				id,
				403,
				'OneLogin refused this and did not say whether the token or its scope is the reason. Nothing was changed or sent again. Try later. It takes ' +
					route.scopes +
					'.',
			);
		forget(credentials, token);
	}
	// Outside the try: a refused sign-in is about the credential, not its scope.
	const fresh = await accessToken(credentials);
	try {
		return await send(credentials, fresh, id, args, route);
	} catch (error) {
		// This token is new.
		throw refused(error)
			? refusal(route, id, 403, scopeText(route) + '.')
			: error;
	}
}
