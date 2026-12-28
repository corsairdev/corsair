import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import {
	at,
	bodyFor,
	checksPayees,
	keepKey,
	newPayee,
	newPayeesOf,
	payeesOf,
	problemWith,
	reasonToStop,
	sameIban,
	sameName,
	usedKey,
} from './guards';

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
	412: 'The record or the company is not in a state that allows this',
	422: 'Check the supplied values',
	428: 'The person has to confirm this in the Qonto app, and may have to set that up there first',
	429: 'Rate limit reached',
};

// The error body is untrusted JSON, so every step is checked.
function errorCode(value: Unchecked): Unchecked {
	if (!value || typeof value !== 'object') return;
	if ('errors' in value && Array.isArray(value.errors)) {
		const first: Unchecked = value.errors[0];
		return first && typeof first === 'object' && 'code' in first
			? first.code
			: undefined;
	}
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
	// Qonto points at each one, such as {"pointer":"/transfer/amount"}.
	const errors: Unchecked[] = Array.isArray(all.errors) ? all.errors : [];
	for (const error of errors) {
		const { pointer, parameter } = Object(Object(error).source);
		const name = String(pointer ?? parameter ?? '')
			.replace(/^\//, '')
			.replaceAll('/', '.');
		if (/^[\w.[\]]{1,80}$/.test(name)) names.push(name);
	}
	return names.length ? '. Fields: ' + names.slice(0, 8).join(', ') : '';
}
// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[
		/payment_policy_approv/,
		'A second person has to approve this amount: use requests.createTransfer',
	],
	[
		/attachment_required/,
		'Add attachment_ids: a transfer of EUR 30,000 or more needs one',
	],
];
const hint = (
	value: Unchecked,
	id: string,
	route: Route,
	args: Fields,
	status: number,
) => {
	const text = JSON.stringify(value) ?? '';
	const known = hints.find(([pattern]) => pattern.test(text))?.[1];
	if (
		id === 'international.createTransfer' &&
		/payment_policy_approv/.test(text)
	)
		return 'A second person has to approve this amount: send it again in the Qonto app';
	if (known) return known;
	if (status === 403 && (route.scope || /insufficient scopes?/i.test(text)))
		return (
			'The connection has to have the scope ' +
			(route.scope ?? 'for this') +
			'. Add it to your Qonto app and to extraScopes, and connect again. Corsair Cloud does not ask for scopes that move money or change cards, accounts and members at first'
		);
	if (status === 412 && args.sca_session_token !== undefined)
		return 'The confirmation has run out or is not valid, so nothing was done. Start again: send the same request without sca_session_token, and with the same idempotency_key when it has one';
	return;
};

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
	return !route.tells || route.tells.some((path) => filled(at(value, path)));
}

/** The status inside such a reply, such as {"status":422,"success":false}. */
function innerStatus(value: Unchecked) {
	const status =
		value && typeof value === 'object' && 'status' in value
			? Number(value.status)
			: 400;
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
		throw new AuthMissingError('qonto', 'access_token');
	const url = new URL(
		(route.host ?? 'https://thirdparty.qonto.com') +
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
		'User-Agent': 'Corsair-Qonto/0.1',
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
		route.riskLevel === 'read'
			? ''
			: ' Check the outcome before retrying.' + keepKey(route.headers);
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
		throw new Error('Qonto ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Qonto ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Qonto ' +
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
		malformed = true;
	}
	// Not a failure: nothing was done yet, and the token repeats the request.
	if (response.status === 428 && route.sca) {
		const token: Unchecked = Object(value).sca_session_token;
		if (typeof token === 'string' && token)
			return {
				sca_required: true,
				sca_session_token: token,
				next: 'Nothing was done yet. Ask the person to confirm it in Qonto, wait until scaSessions.get answers allow, then send the same request again, with this sca_session_token and the same idempotency_key when it has one.',
			};
	}
	// The bank of the payee did not answer. Qonto gives a token all the same, so that the
	// person can go on without a check of the name.
	if (!response.ok && id.startsWith('payees.')) {
		const token = at(at(at(value, 'errors'), '0'), 'meta.proof_token.token');
		const code = at(at(at(value, 'errors'), '0'), 'code');
		if (
			typeof token === 'string' &&
			token &&
			/RESPONDING_BANK/.test(String(code))
		)
			return {
				match_result: 'NAME_NOT_CHECKED',
				proof_token: { token },
				warning:
					'The bank of the payee did not answer, so the name was NOT checked. Try again in a moment. With this token a transfer goes out all the same, so ask the user first.',
			};
	}
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const status = refused ? innerStatus(value) : response.status;
		const message =
			'Qonto ' +
			id +
			' failed with ' +
			status +
			'. ' +
			(hint(value, id, route, args, status) ??
				reasons[status] ??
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
				? 'Qonto ' + id + ' returned an unreadable reply.'
				: 'Qonto accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Qonto answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;
	if (route.maskUrls && value && typeof value === 'object')
		for (const path of route.maskUrls) mask(value, path.split('.'));

	if (route.hide && value && typeof value === 'object')
		for (const path of route.hide) drop(value, path.split('.'));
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
// The person who approves sees IDs. So a call names the payee too, and the name has to
// be the one that Qonto has for this ID.
async function checkPayees(ctx: Caller, id: Id, args: Fields) {
	const nothing = (why: string) =>
		new Error('Qonto ' + id + ' sent nothing: ' + why + '.');
	for (const [given, said] of newPayeesOf(id, args))
		if (!sameName(given, said))
			throw nothing(
				'payee_name is not the name of the new beneficiary in the request',
			);
	const payees = payeesOf(id, args);
	if (!payees.length) return;
	const known = new Map<string, Unchecked>();
	const read = (name: Id, fields: Fields) =>
		withRenewal(ctx, 'write', (key) => send(key, name, fields, routes[name]));
	if (id === 'sepaTransfers.create' || id === 'recurringTransfers.create') {
		const [payee] = payees;
		const found = await read('beneficiaries.get', { id: payee?.id });
		known.set(
			String(at(found, 'beneficiary.id')),
			at(found, 'beneficiary.name'),
		);
	} else {
		const abroad = id === 'international.createTransfer';
		// 100 on a page is the most, and one bulk transfer has up to 400 payees.
		for (
			let page = 1;
			page && !payees.every((payee) => known.has(payee.id));
		) {
			const found = await read(
				abroad ? 'international.listBeneficiaries' : 'beneficiaries.list',
				{
					page,
					per_page: 100,
					...(abroad && { currency: at(args, 'body.target_amount.currency') }),
				},
			);
			const rows = at(found, 'beneficiaries');
			for (const row of Array.isArray(rows) ? rows : [])
				known.set(String(at(row, 'id')), at(row, 'name'));
			const next = Number(at(found, 'meta.next_page') ?? 0);
			page = next > page ? next : 0;
		}
	}
	for (const payee of payees) {
		const name = known.get(payee.id);
		if (typeof name !== 'string' || !name)
			throw nothing(
				'the name of the beneficiary ' +
					payee.id.replace(/[^\w-]/g, '').slice(0, 64) +
					' could not be read',
			);
		if (!sameName(name, payee.name))
			throw nothing(
				'payee_name is not the name that Qonto has for beneficiary ' +
					payee.id +
					'. Read it with ' +
					(id === 'international.createTransfer'
						? 'international.listBeneficiaries'
						: 'beneficiaries.get') +
					' and show it to the user',
			);
	}
}
export async function sendAuthorized(ctx: Caller, id: Id, args: Fields) {
	const reason = reasonToStop(args);
	if (reason) throw new Error('Qonto ' + id + ' sent nothing: ' + reason + '.');
	if (checksPayees(id)) await checkPayees(ctx, id, args);
	const reply = await withRenewal(ctx, routes[id].riskLevel, (key) =>
		send(key, id, bodyFor(id, args), routes[id]),
	);
	// The person still has to confirm it, so there is nothing to compare.
	if (at(reply, 'sca_required') === true) return reply;
	const payee = newPayee(id, args, reply);
	let problem = problemWith(id, args, reply);
	let unread = false;
	if (payee && !problem) {
		// The transfer is made, so a read that fails here must not look like a failure of it.
		const found =
			payee.saved === undefined
				? undefined
				: await withRenewal(ctx, 'write', (key) =>
						send(
							key,
							'beneficiaries.get',
							{ id: payee.saved },
							routes['beneficiaries.get'],
						),
					).catch(() => undefined);
		const iban = at(found, 'beneficiary.iban');
		// An IBAN that is hidden or missing can't be compared.
		unread = typeof iban !== 'string' || /[*•]|X{4}/.test(iban);
		if (!unread && !sameIban(iban, payee.iban))
			problem = usedKey('the IBAN of the payee', 'sepaTransfers.list');
	}
	if (!problem)
		return unread
			? {
					...Object(reply),
					warning:
						'The transfer was made, but the IBAN of its payee could not be read afterwards. Compare it with beneficiaries.get.',
				}
			: reply;
	// No status: the request has gone out, and a 4xx says that nothing ran. The core would
	// give the approval back, and the same payment could go out on it once more.
	throw new Error('Qonto ' + id + ': ' + problem + '.');
}
