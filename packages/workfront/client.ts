import { AuthMissingError } from 'corsair/core';
import { ApiError, resolveFileInput } from 'corsair/http';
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
	if ('error' in value) {
		// {"error":{"class":"com.attask.common.AuthorizationException","message":"…"}}
		if (value.error && typeof value.error === 'object')
			return 'class' in value.error ? value.error.class : undefined;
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
	if (
		'data' in value &&
		value.data &&
		typeof value.data === 'object' &&
		'success' in value.data &&
		value.data.success === false
	)
		return true;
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
	const names = Object.entries(value)
		.filter(
			([, item]) =>
				item !== null &&
				item !== false &&
				item !== '' &&
				!(Array.isArray(item) && !item.length),
		)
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

const MAX_UPLOAD = 25 * 1024 * 1024;
/** A form with files in it. Links are read before the vendor is called. */
async function toMultipart(fields: Unchecked, files: readonly string[]) {
	const form = new FormData();
	// The body of these routes is an object, checked by its schema.
	for (const [name, value] of Object.entries((fields ?? {}) as object)) {
		if (value === undefined) continue;
		if (files.includes(name)) {
			const { file, filename } = await resolveFileInput(value, {
				maxBytes: MAX_UPLOAD,
				httpsOnly: true,
			});
			form.append(name, file, filename);
		} else form.append(name, String(value));
	}
	return form;
}
type Sort = { field: string; direction?: string }[];
/** The body with the ID of the record and the custom fields in one object. */
function bodyOf(route: Route, args: Fields) {
	const { body } = args;
	if (!body || typeof body !== 'object') return body;
	const { custom, ...fields } = body as Fields;
	return {
		...(route.bodyId ? { ID: args[route.bodyId] } : {}),
		...fields,
		// Checked by the schema: names that start with DE: only.
		...(custom as Fields | undefined),
	};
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
	app: { host: string; clientId?: string },
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('workfront', 'access_token');
	const url = new URL(
		'https://' +
			app.host +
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
	if (route.sort)
		for (const { field, direction = 'asc' } of (args.sort ?? []) as Sort)
			url.searchParams.set(field + '_Sort', direction);
	if (route.grouped) {
		// Both are lists of names, checked by the schema.
		(args.group_by as string[]).forEach((name, i) =>
			url.searchParams.set(name + '_' + (i + 1) + '_GroupBy', 'true'),
		);
		for (const name of args.sum as string[])
			url.searchParams.set(name + '_AggFunc', 'sum');
		if (args.rollup) url.searchParams.set('$$ROLLUP', 'true');
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: route.binary ? '*/*' : (route.accept ?? 'application/json'),
		'User-Agent': 'Corsair-Workfront/0.1',
	});
	// Adobe's own examples send the ID of the app along.
	if (app.clientId) headers.set('x-api-key', app.clientId);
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
			: bodyOf(route, args);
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
		throw new Error('Adobe Workfront ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error(
				'Adobe Workfront ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Adobe Workfront ' +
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
		const status = refused ? innerStatus(value) : response.status;
		throw new ApiError(
			{ method: route.method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Adobe Workfront ' +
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
				? 'Adobe Workfront ' + id + ' returned an unreadable reply.'
				: 'Adobe Workfront accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Adobe Workfront answered ' +
				id +
				' in a way it does not document.' +
				warning,
		);
	if (route.empty) return null;

	return value;
}

/** Made by the key builder in index.ts: a token, or the secret that gets one. */
type Credential = {
	host: string;
	client_id?: string;
	token?: string;
	secret?: string;
	scopes?: string;
};
const printable = (value: Unchecked): value is string =>
	typeof value === 'string' && /^[!-~]+$/.test(value);
function parsed(key: string): Credential {
	const value: Credential = JSON.parse(key);
	if (!printable(value.token ?? value.secret))
		throw new AuthMissingError('workfront', 'api_key');
	return value;
}
/** Runs a call with a token of its own, and once more when Adobe refuses that token. */
async function serverToServer(
	credential: Credential,
	run: (token: string) => Promise<Unchecked>,
) {
	const { client_id: clientId, secret: clientSecret, scopes } = credential;
	if (!clientSecret || !clientId)
		throw new AuthMissingError('workfront', 'api_key');
	const app = { clientId, clientSecret, scopes };
	const token = await accessToken(app);
	try {
		return await run(token);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused call never ran, so it can be sent once more with a new token.
		forget(app, token);
		return run(await accessToken(app));
	}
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
export async function sendAuthorized(ctx: Caller, id: Id, input: Fields) {
	const { files } = routes[id] as Route;
	// Read once, so that a call that is sent again has the same file.
	const args = files
		? { ...input, body: await toMultipart(input.body, files) }
		: input;
	return withRenewal(ctx, routes[id].riskLevel, (key) => {
		const credential = parsed(key);
		const { host, client_id: clientId, token } = credential;
		const run = (access: string) =>
			send(access, { host, clientId }, id, args, routes[id]);
		return token ? run(token) : serverToServer(credential, run);
	});
}
