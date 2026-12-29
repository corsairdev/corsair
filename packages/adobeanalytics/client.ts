import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { accessToken, forget } from './auth';
import { companyOf } from './company';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import { namePartial } from './partial';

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
	401: 'The sign-in was refused or has ended',
	402: 'The plan does not cover this',
	403: 'An Analytics product profile in the Adobe Admin Console has to allow this for the sign-in',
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
	for (const name of ['error_code', 'errorCode', 'code'])
		if (name in value) return Reflect.get(value, name);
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

const REFUSAL = [
	...['success', 'status', 'error', 'errors', 'code', 'message'],
	...['errorCode', 'errorDescription', 'errorId', 'error_code'],
];
// A 200 can still hold a refusal: success is false, or there is nothing but an
// error in it. An error beside a record belongs to that record.
function saysNo(value: Unchecked, empty = false) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('success' in value && typeof value.success === 'boolean')
		return !value.success;
	const errors = 'errors' in value ? value.errors : undefined;
	const failed =
		('error' in value && Boolean(value.error)) ||
		('errorCode' in value && Boolean(value.errorCode)) ||
		('error_code' in value && Boolean(value.error_code)) ||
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
		return typeof found !== 'object' && String(found).toLowerCase() === word;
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
/**
 * A batch answers with one row for each tag or component, and each row says whether it
 * worked. Names the rows that failed by their number and their ID.
 */
function failedRows(value: Unchecked) {
	if (!Array.isArray(value)) return '';
	const failed = value.flatMap((row: Unchecked, i) => {
		if (!row || typeof row !== 'object' || !('status' in row)) return [];
		const { status } = row;
		if (!status || typeof status !== 'object' || !('success' in status))
			return [];
		if (String(status.success).toLowerCase() === 'true') return [];
		const id =
			('componentId' in row ? row.componentId : undefined) ??
			('id' in row ? row.id : undefined);
		const shown = /^[\w.@:/-]{1,100}$/.test(String(id ?? ''));
		return ['row ' + (i + 1) + (shown ? ' (' + id + ')' : '')];
	});
	if (!failed.length) return '';
	return (
		' failed for ' +
		failed.length +
		' of ' +
		value.length +
		' rows: ' +
		failed.slice(0, 50).join(', ') +
		(failed.length > 50 ? ' and more' : '') +
		'.' +
		(failed.length < value.length ? ' The other rows may be saved.' : '')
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

const PRIVATE = ['ftp_password', 'ftp_username', 'awsAccessKey'];
const LOGIN = ['username', 'password'];
/** Logins of upload accounts and of delivery places stay out of every reply. */
function hidden(value: Unchecked, within = ''): Unchecked {
	if (Array.isArray(value)) return value.map((item) => hidden(item, within));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) =>
					!PRIVATE.includes(name) &&
					!(within === 'legacyFTP' && LOGIN.includes(name)),
			)
			.map(([name, item]) => [name, hidden(item, name)]),
	);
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
	app: { clientId: string; companyId?: string; orgId?: string },
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('adobeanalytics', 'access_token');
	const url = new URL(
		'https://analytics.adobe.io' +
			(route.anyCompany ? '' : '/api/' + app.companyId) +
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
		'User-Agent': 'Corsair-Adobeanalytics/0.1',
		'x-api-key': app.clientId,
	});
	if (app.orgId) headers.set('x-gw-ims-org-id', app.orgId);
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
		throw new Error('Adobe Analytics ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error(
				'Adobe Analytics ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Adobe Analytics ' +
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
			'Adobe Analytics ' +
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
				? 'Adobe Analytics ' + id + ' returned an unreadable reply.'
				: 'Adobe Analytics accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	const failed = route.riskLevel === 'read' ? '' : failedRows(value);
	if (failed) throw new Error('Adobe Analytics ' + id + failed + warning);
	const blank = value === null && route.blankWhen !== undefined;
	if (
		route.riskLevel !== 'read' &&
		(blank ? !args[route.blankWhen!] : !saysDone(value, route))
	)
		throw new Error(
			'Adobe Analytics answered ' +
				id +
				' in a way it does not document.' +
				warning,
		);
	if (route.empty) return null;

	if (route.partial) return namePartial(response.status, value, args.body);
	return hidden(value);
}

/** Made by the key builder in index.ts: a token, or the secret that gets one. */
type Credential = {
	client_id: string;
	company_id?: string;
	token?: string;
	secret?: string;
	scopes?: string;
};
const printable = (value: Unchecked): value is string =>
	typeof value === 'string' && /^[!-~]+$/.test(value);
function parsed(key: string): Credential {
	const value: Credential = JSON.parse(key);
	if (!printable(value.client_id) || !printable(value.token ?? value.secret))
		throw new AuthMissingError('adobeanalytics', 'api_key');
	return value;
}
async function call(
	token: string,
	credential: Credential,
	id: Id,
	args: Fields,
	route: Route,
) {
	const clientId = credential.client_id;
	if (route.anyCompany) return send(token, { clientId }, id, args, route);
	const lookup = 'account.listCompanies';
	const company = await companyOf(token, credential.company_id, () =>
		send(token, { clientId }, lookup, {}, routes[lookup]),
	);
	return send(token, { clientId, ...company }, id, args, route);
}
/** Runs a call with a token of its own, and once more when Adobe refuses that token. */
async function serverToServer(
	credential: Credential & { secret: string },
	run: (token: string) => Promise<Unchecked>,
) {
	const app = {
		clientId: credential.client_id,
		clientSecret: credential.secret,
		scopes: credential.scopes,
	};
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
export const sendAuthorized = (ctx: Caller, id: Id, args: Fields) =>
	withRenewal(ctx, routes[id].riskLevel, (key) => {
		const credential = parsed(key);
		const run = (token: string) =>
			call(token, credential, id, args, routes[id]);
		const { secret, token } = credential;
		if (token) return run(token);
		if (!secret) throw new AuthMissingError('adobeanalytics', 'api_key');
		return serverToServer({ ...credential, secret }, run);
	});
