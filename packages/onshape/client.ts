import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
const MB = 1024 * 1024;
// A file can be as large as one that an upload takes. Other replies are text.
const limitOf = (route: Route) => (route.binary ? 100 : 32);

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
	402: 'The API calls of this year are used up',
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
	// Most errors have the code 0, which says nothing.
	return ('code' in value && value.code) || undefined;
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
// An empty record or list says as little as no field at all.
const filled = (item: Unchecked) =>
	item !== undefined &&
	item !== null &&
	item !== false &&
	item !== '' &&
	!(typeof item === 'object' && !Object.keys(item).length);
/** The value at a path such as transfer.id. */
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
function saysDone(value: Unchecked, route: Route) {
	if (value === null || typeof value !== 'object' || Array.isArray(value))
		return !route.empty || value === null || value === true;
	if (route.empty || !Object.keys(value).length)
		return (
			!Object.values(value).some(filled) &&
			Boolean(route.empty || route.mayBeEmpty)
		);
	if (route.tells)
		return route.tells.some((path) => {
			const item = at(value, path);
			return filled(item) || Boolean(route.noneIsDone && Array.isArray(item));
		});
	// Without a documented shape, words about a failure are the only sign of one.
	return (
		Object.entries(value).some(
			([name, item]) => filled(item) && !REFUSAL.includes(name),
		) ||
		('status' in value && /^(ok|success)$/i.test(String(value.status)))
	);
}
// A 200 can name what went wrong in a field of its own. Our sentence says so, with
// the ID when there is one, and the words of the vendor stay out.
function faultOf(value: Unchecked, { fault }: Route) {
	if (!fault || !value || typeof value !== 'object') return;
	const found = at(value, fault.field);
	if (fault.is === undefined ? !filled(found) : found !== fault.is) return;
	const id = at(value, 'id');
	return fault.say.replace(
		'{id}',
		typeof id === 'string' && /^[\w-]{1,64}$/.test(id) ? id : 'in the list',
	);
}

/** A fixed word of Onshape, such as FAILED_PRECOMMIT. */
const word = (value: Unchecked) =>
	typeof value === 'string' && /^[A-Z_]{1,64}$/.test(value)
		? value
		: 'an error';
// Each attempt to take a step gets an entry in this list, and the older ones stay in it. The
// one with the highest sequenceNumber is the latest.
function failedStep(value: Unchecked) {
	const list = at(value, 'transitionStatus');
	const order = (entry: Unchecked) =>
		Number(at(entry, 'sequenceNumber') ?? -Infinity);
	let last: Unchecked;
	for (const entry of Array.isArray(list) ? list : [])
		if (last === undefined || order(entry) >= order(last)) last = entry;
	const state = at(last, 'summaryState');
	// Without a state the message tells: it is null unless the step failed.
	if (
		filled(state)
			? !String(state).startsWith('FAILED')
			: !filled(at(last, 'errorMessage'))
	)
		return;
	return (
		'Onshape reports ' +
		word(state) +
		' for the last attempt. The step may have taken effect or not: look at workflow.state with releases.get before you try again. transitionStatus there has the reason'
	);
}
// One row for each part. When some of them worked, the caller gets all the rows.
function failedRows(value: Unchecked) {
	const rows = at(value, 'responses');
	if (!Array.isArray(rows) || !rows.length) return;
	const worked = (row: Unchecked) =>
		at(row, 'error') === 'NONE' ||
		(!filled(at(row, 'error')) && !filled(at(row, 'errorMessage')));
	if (rows.some(worked)) return;
	return (
		'Onshape reports ' +
		word(at(rows[0], 'error')) +
		(rows.length > 1
			? ' for the first part and an error for every other one'
			: '') +
		', so nothing was set. standardContent.listParameters has the sizes and finishes that exist, and metadata.listProperties the properties'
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

// A webhook address can hold a key in its login, path or query.
function maskUrl(value: Unchecked) {
	if (typeof value !== 'string' || !value) return value;
	try {
		const { origin } = new URL(value);
		// Judged as it was saved: parsing turns https://host/key/.. into https://host/.
		return /^https?:\/\/[^\s/?#\\@]+\/?$/i.test(value)
			? origin
			: origin + '/***';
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

async function readBody(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit * MB) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}

// Onshape writes a name as filename*=UTF-8''%46%55%45%4C.pdf, encoded.
function fileName(header: string) {
	const encoded = /filename\*=UTF-8''([^;\s]{1,900})/i.exec(header)?.[1];
	let name = /filename="([^"]{1,200})"/i.exec(header)?.[1];
	try {
		if (encoded) name = decodeURIComponent(encoded);
	} catch {
		// The plain name stands in for one that can't be decoded.
	}
	return name && !/[\/\\\x00-\x1f]/.test(name) ? name : undefined;
}
// The token goes only to Onshape itself.
const ofOnshape = (url: URL) =>
	url.protocol === 'https:' &&
	!url.port &&
	!url.username &&
	url.hostname.endsWith('.onshape.com');

export async function send(
	key: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('onshape', 'access_token');
	const url = new URL(
		(route.host ?? 'https://cad.onshape.com/api/v17') +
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
		Accept: route.accept ?? (route.binary ? '*/*' : 'application/json'),
		'User-Agent': 'Corsair-Onshape/0.1',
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
	const ask = (address: URL) =>
		fetch(address, {
			method: route.method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(route.timeout ?? 60_000),
		});
	let outside = false;
	let response: Response;
	try {
		response = await ask(url);
		// An export is made on another server of Onshape, which wants the token too.
		for (let hop = 0, from: URL = url; route.binary && hop < 3; hop++) {
			const to = response.headers.get('location');
			if (response.status < 300 || response.status > 399 || !to) break;
			// A short address belongs to the server that sent it, not to the first one.
			const next = new URL(to, from);
			// Nobody reads this answer, so its connection is let go.
			await response.body?.cancel();
			if (!ofOnshape(next)) {
				outside = true;
				break;
			}
			response = await ask(next);
			from = next;
		}
	} catch {
		throw new Error('Onshape ' + id + ' connection failed.' + warning);
	}
	if (outside)
		throw new Error(
			'Onshape ' +
				id +
				' pointed to an address outside Onshape, so nothing was read.',
		);
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response, limitOf(route));
	} catch {
		if (response.ok)
			throw new Error('Onshape ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Onshape ' +
					id +
					' reply is over ' +
					limitOf(route) +
					' MB, which is more than this can read.' +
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
				filename: fileName(response.headers.get('content-disposition') ?? ''),
				base64: bytes.toString('base64'),
			};
		} else if (route.accept && response.ok) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const status = refused ? innerStatus(value) : response.status;
		const message =
			'Onshape ' +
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
			// The body is what reaches the caller, so it holds our own sentence.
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
				? 'Onshape ' + id + ' returned an unreadable reply.'
				: 'Onshape accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	const fault =
		(id === 'releases.transition' && failedStep(value)) ||
		(id === 'standardContent.setPartNumbers' && failedRows(value)) ||
		faultOf(value, route);
	// No status: a 4xx says that nothing ran, and an approval would be good once more.
	if (fault) throw new Error('Onshape ' + id + ': ' + fault + '.');
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Onshape answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;
	if (route.maskUrls && value && typeof value === 'object')
		for (const path of route.maskUrls) mask(value, path.split('.'));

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
// The replies of these two do not say who can open the document, so it is read again.
const shouldBePrivate = (id: Id, args: Fields, reply: Unchecked) => {
	if (id === 'documents.copy' || id === 'documents.copyToFolder')
		return at(reply, 'newDocumentId');
	return id === 'documents.setPublic' && at(args, 'body.public') === false
		? args.did
		: undefined;
};
export async function sendAuthorized(ctx: Caller, id: Id, args: Fields) {
	const reply = await withRenewal(ctx, routes[id].riskLevel, (key) =>
		send(key, id, args, routes[id]),
	);
	const did = shouldBePrivate(id, args, reply);
	if (did === undefined) return reply;
	const found = await send(
		ctx.key,
		'documents.get',
		{ did },
		routes['documents.get'],
	).catch(() => undefined);
	const isPublic = at(found, 'public');
	if (isPublic === false) return reply;
	// No status: a 4xx says that nothing ran, and an approval would be good once more.
	throw new Error(
		'Onshape ' +
			id +
			' is done, but the document ' +
			String(did)
				.replace(/[^\w-]/g, '')
				.slice(0, 64) +
			(isPublic === true
				? ' is public: everyone can open and copy it. Tell the user, or delete it.'
				: ' could not be read afterwards. Look with documents.get if it is public.'),
	);
}
