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
	403: 'The token lacks the scope for this, or the plan does not include it',
	404: 'Not found, or this version of Retool does not have it',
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
function saysDone(value: Unchecked, route: Route): boolean {
	if (Array.isArray(value))
		return (
			!route.empty &&
			(value.length > 0 || Boolean(route.mayBeEmpty)) &&
			value.every((row) => saysDone(row, route))
		);
	if (value === null || typeof value !== 'object')
		return !route.empty || value === null || value === true;
	if (route.emptied) return Array.isArray(Reflect.get(value, route.emptied));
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

const MASK = '---encrypted-on-server---';
const isRecord = (value: Unchecked): value is Fields =>
	typeof value === 'object' && value !== null && !Array.isArray(value);
const pick = (value: Unchecked, names: string[]) =>
	isRecord(value)
		? Object.fromEntries(
				Object.entries(value).filter(([name]) => names.includes(name)),
			)
		: undefined;
/** An address can hold a login, or a key in its path or query. */
function bare(value: Unchecked) {
	try {
		const url = new URL(String(value));
		if (!url.host) return '***';
		const plain =
			!url.username &&
			!url.password &&
			!url.search &&
			/^\/?$/.test(url.pathname);
		return url.protocol + '//' + url.host + (plain ? '' : '/***');
	} catch {
		return '***';
	}
}
/** A host can be a whole address with a login in it. */
function database(options: Unchecked) {
	const kept = pick(options, ['host', 'port', 'name', 'schema', 'warehouse']);
	return typeof kept?.host === 'string' && /[@/?]/.test(kept.host)
		? { ...kept, host: bare(kept.host) }
		: kept;
}
// Any other setting can be a credential, or hold one, such as a header.
function harmless(options: Unchecked) {
	if (!isRecord(options)) return;
	const { base_url, server_url, region } = options;
	return {
		...(base_url ? { base_url: bare(base_url) } : {}),
		...(server_url ? { server_url: bare(server_url) } : {}),
		...(region ? { region } : {}),
		...(options.database_options
			? { database_options: database(options.database_options) }
			: {}),
		...(options.authentication_options
			? {
					authentication_options: pick(options.authentication_options, [
						'authentication_type',
					]),
				}
			: {}),
	};
}
/** What a read shows in place of the rest of an address can't be saved back. */
const masked = (value: Unchecked): boolean =>
	typeof value === 'string'
		? value === '***' || value.endsWith('/***')
		: typeof value === 'object' &&
			value !== null &&
			Object.values(value).some(masked);
function withoutLink(record: Unchecked): Unchecked {
	if (!isRecord(record)) return record;
	const { invite_link: _, ...rest } = record;
	return Array.isArray(rest.user_invites)
		? { ...rest, user_invites: rest.user_invites.map(withoutLink) }
		: rest;
}
/** Applies one of the two to the record, or to each record of a list. */
function each(reply: Unchecked, change: (record: Unchecked) => Unchecked) {
	if (!isRecord(reply)) return reply;
	const { data } = reply;
	return {
		...reply,
		data: Array.isArray(data) ? data.map(change) : change(data),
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
	credential: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	// Made by the key builder in index.ts.
	const { key, base_url } = JSON.parse(credential) as {
		key: string;
		base_url: string;
	};
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('retool', 'api_key');
	const url = new URL(
		base_url +
			'/api/v2' +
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
		'User-Agent': 'Corsair-Retool/0.1',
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
				route.patch
					? {
							// The schema of such a route is an object with these fields.
							operations: Object.entries(content as object)
								.filter(([, value]) => value !== undefined)
								.map(([name, value]) => ({
									op: 'replace',
									path: '/' + name,
									value,
								})),
						}
					: content,
			);
		if (isRecord(content) && masked(content.options))
			throw new Error(
				'*** stands for a part that is not shown. Give the whole address, and every other setting.',
			);
		if (typeof body === 'string' && body.includes(MASK))
			throw new Error(
				MASK +
					' stands for a value that Retool does not show. Give the real value.',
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
		throw new Error('Retool ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Retool ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Retool ' +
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
			'Retool ' +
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
				? 'Retool ' + id + ' returned an unreadable reply.'
				: 'Retool accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Retool answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;

	if (route.invites) return each(value, withoutLink);
	if (route.options)
		return each(value, (record) =>
			isRecord(record) && 'options' in record
				? { ...record, options: harmless(record.options) }
				: record,
		);
	return value;
}

export const sendAuthorized = (ctx: { key: string }, id: Id, args: Fields) =>
	send(ctx.key, id, args, routes[id]);
