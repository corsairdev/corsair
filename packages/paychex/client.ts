import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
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
	if ('errors' in value && Array.isArray(value.errors))
		return errorCode(value.errors[0]);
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
	[/API-7"/, 'Nothing was found. Either there is none yet, or an ID is wrong'],
];
const hint = (value: Unchecked) =>
	hints.find(([pattern]) => pattern.test(JSON.stringify(value) ?? ''))?.[1];

const REFUSAL = ['success', 'status', 'error', 'errors', 'code', 'message'];
// A batch can fail in part, so errors beside records do not count as a refusal.
const bare = (value: object) =>
	Object.fromEntries(
		Object.entries(value).filter(
			([name, item]) =>
				!['links', 'metadata'].includes(name) &&
				!(name === 'content' && Array.isArray(item) && !item.length),
		),
	);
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
		failed &&
		(empty || Object.keys(bare(value)).every((k) => REFUSAL.includes(k)))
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

const PRIVATE = ['legalIdValue', 'accountNumber', 'routingNumber'];
/** Tax IDs and bank details are returned as their last 4 digits only. */
function hidden(value: Unchecked): Unchecked {
	if (Array.isArray(value)) return value.map(hidden);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			PRIVATE.includes(name) &&
			(typeof item === 'string' || typeof item === 'number') &&
			item !== ''
				? '***' + String(item).slice(-4)
				: hidden(item),
		]),
	);
}
// Settings a tax always has are replaced, the others are added, as in the reference.
const ALWAYS = ['taxStatusType', 'stateAllocationPercent', 'isResidentState'];
function taxPatch(kind: Route['stateTax'], args: Fields) {
	if (kind === 'add')
		return [{ op: 'add', path: '/workerTaxes/new', value: args.body }];
	// The schema of the operation makes body an object with these fields.
	return Object.entries(args.body as object)
		.filter(([, value]) => value !== undefined)
		.map(([name, value]) => ({
			op: ALWAYS.includes(name) ? 'replace' : 'add',
			path: '/workerTaxes/' + args.workerTaxId + '/' + name,
			value,
		}));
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
		throw new AuthMissingError('paychex', 'access_token');
	const url = new URL(
		(route.host ?? 'https://api.paychex.com') +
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
		Accept: route.accept ?? route.media ?? 'application/json',
		'User-Agent': 'Corsair-Paychex/0.1',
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
				route.stateTax ? taxPatch(route.stateTax, args) : content,
			);
		if (route.method !== 'GET')
			headers.set('Content-Type', route.sends ?? 'application/json');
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
		throw new Error('Paychex ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Paychex ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Paychex ' +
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
			'Paychex ' +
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
				? 'Paychex ' + id + ' returned an unreadable reply.'
				: 'Paychex accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.empty) {
		// Blank, {}, a record or true mean done. false, 0 or a sentence do not.
		if (value !== null && value !== true && typeof value !== 'object')
			throw new Error(
				'Paychex answered ' + id + ' in a way it does not document.' + warning,
			);
		return null;
	}

	return hidden(value);
}

const printable = (value: string) => value && !/[^!-~]/.test(value);
export async function sendAuthorized(
	ctx: { key: string },
	id: string,
	args: Fields,
	route: Route = routes[id as Id],
) {
	// Made by the key builder in index.ts.
	const { key, client_id } = JSON.parse(ctx.key) as {
		key: string;
		client_id: string;
	};
	if (!printable(key) || !printable(client_id))
		throw new AuthMissingError('paychex', 'api_key');
	const credentials = { clientId: client_id, clientSecret: key };
	const token = await accessToken(credentials);
	try {
		return await send(token, id, args, route);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused call never ran, so it can be sent once more with a new token.
		await forget(credentials, token);
		return send(await accessToken(credentials), id, args, route);
	}
}
