import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { TokenStore } from './auth';
import { accessToken } from './auth';
import type { Route } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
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
// What a change with nothing to report may answer: nothing, true, or a record that
// shows no failure. Anything else is not taken for success.
function isDone(value: Unchecked) {
	if (value === null || value === true) return true;
	if (typeof value !== 'object' || Array.isArray(value)) return false;
	return !['status', 'state', 'result', 'ok', 'success'].some((name) => {
		const said: Unchecked = Reflect.get(value, name);
		return (
			said === false ||
			Number(said) >= 400 ||
			/^false$|err|fail|denied|refus|reject|invalid/i.test(String(said))
		);
	});
}
// Guesty also answers 401 when the dates of a booking are taken or its terms don't
// allow the stay. Only these replies are about the token, and only they are worth
// a new one.
const SIGNED_OUT = 'Sign-in refused';
const signedOut = (value: Unchecked) =>
	errorCode(value) === 'UNAUTHORIZED' ||
	(value !== null &&
		typeof value === 'object' &&
		'message' in value &&
		value.message === 'Not Authorized');
const BOOKS =
	/^(quotes\.create(Many)?|reservations\.(create|createFromQuote|updateDates|updateGuestCount|relocate))$/;
// Why a payment can't go on, such as "Payment is not chargeable". Text with a number,
// a name or an address in it stays out.
function paymentReason(id: string, value: Unchecked) {
	if (!/^(payments|recordedPayments|paymentMethods)\./.test(id)) return '';
	const error =
		value && typeof value === 'object' && 'error' in value
			? value.error
			: undefined;
	const said =
		error && typeof error === 'object' && 'data' in error ? error.data : '';
	return typeof said === 'string' && /^Payment( [a-z]+){1,8}\.?$/.test(said)
		? '. ' + said.replace(/\.$/, '')
		: '';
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
	key: string,
	id: string,
	args: Fields,
	route: Route,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('guesty', 'api_key');
	const url = new URL(
		(route.host ?? 'https://open-api.guesty.com/v1') +
			route.path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		if (route.json?.includes(field)) {
			url.searchParams.set(name, JSON.stringify(value));
			continue;
		}
		if (!Array.isArray(value)) url.searchParams.set(name, String(value));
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
		'User-Agent': 'Corsair-Guesty/0.1',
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
		throw new Error('Guesty ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Guesty ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Guesty ' +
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
		// Some changes are answered with ok, bare or in quotes.
		else if (route.empty && /^\s*"?ok"?\s*$/i.test(text)) value = true;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	const refused = response.ok && saysNo(value, route.empty);
	if (!response.ok || refused) {
		const signIn = response.status === 401 && signedOut(value);
		const taken = response.status === 401 && !signIn && BOOKS.test(id);
		const status = refused ? innerStatus(value) : taken ? 422 : response.status;
		throw new ApiError(
			{ method: route.method, url: id },
			{
				status,
				ok: false,
				statusText: signIn ? SIGNED_OUT : 'Request failed',
				url: id,
				body: {},
			},
			'Guesty ' +
				id +
				' failed with ' +
				status +
				'. ' +
				((taken
					? 'Guesty refused the booking: the dates are taken or outside the stay rules'
					: status === 402 && id.startsWith('payment')
						? 'The payment cannot proceed'
						: undefined) ??
					reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused')) +
				shortCode(errorCode(value), key) +
				refusedFields(value) +
				paymentReason(id, value) +
				'.' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response.headers) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'Guesty ' + id + ' returned an unreadable reply.'
				: 'Guesty accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.empty) {
		if (!isDone(value))
			throw new Error(
				'Guesty accepted ' + id + ', but its reply was unexpected.' + warning,
			);
		return null;
	}
	return value;
}

/** The input of an operation. A form can be read once, so a file comes as a function. */
type Input = Fields & { body?: Unchecked | (() => FormData) };
/**
 * Sends with the token of the account. A refused token never ran the call, so
 * it is sent once more if there is a newer one. A second refusal is final.
 */
export async function sendAuthorized(
	ctx: TokenStore,
	id: string,
	args: Input,
	route: Route,
): Promise<Unchecked> {
	const run = async (token: string | undefined) =>
		withoutSignIns(
			id,
			await send(
				token ?? '',
				id,
				{
					...args,
					body: typeof args.body === 'function' ? args.body() : args.body,
				},
				route,
			),
		);
	const token = await accessToken(ctx);
	try {
		return await run(token);
	} catch (error) {
		if (!(error instanceof ApiError) || error.statusText !== SIGNED_OUT)
			throw error;
		const newer = await accessToken(ctx, token);
		if (!newer) throw error;
		return run(newer);
	}
}

// The login, the path and the query of a saved address can hold a key, so replies
// show only its host. Every input refuses that form.
function hideAddress(record: object, field: string) {
	const address: Unchecked = Reflect.get(record, field);
	if (typeof address !== 'string' || !address) return;
	const url = URL.canParse(address) ? new URL(address) : undefined;
	Reflect.set(
		record,
		field,
		(url?.host ? url.protocol + '//' + url.host : '') + '/***',
	);
}

// Guesty returns the tokens of connected channels, such as Airbnb, inside each
// integration of a listing or account, and the key of a payment processor beside
// its settings. They never leave the plugin.
const SECRET =
	/^(api_?key|secret_?key|client_?secret|access_?token|refresh_?token)$/i;
function dropSecrets(value: Unchecked) {
	if (!value || typeof value !== 'object') return;
	for (const [name, part] of Object.entries(value))
		if (SECRET.test(name)) Reflect.deleteProperty(value, name);
		else dropSecrets(part);
}
function withoutSignIns(id: string, value: Unchecked) {
	const objects = (item: Unchecked): Fields[] =>
		(Array.isArray(item) ? item : [item]).filter(
			(v) => v && typeof v === 'object' && !Array.isArray(v),
		);
	if (/^payment(Provider|Method)s\./.test(id)) dropSecrets(value);
	const records = objects(value).flatMap((reply) => [
		reply,
		...objects(reply.results),
	]);
	if (/^(webhooks|importedCalendars)\./.test(id))
		for (const record of records) hideAddress(record, 'url');
	if (!/^(listings|integrations)\./.test(id)) return value;
	for (const record of records) {
		for (const pms of objects(record.pms)) dropSecrets(pms.paymentProcessing);
		for (const integration of [record, ...objects(record.integrations)]) {
			Reflect.deleteProperty(integration, 'newIntegrationBackup');
			for (const channel of Object.values(integration))
				for (const part of objects(channel))
					Reflect.deleteProperty(part, 'credentials');
		}
	}
	return value;
}
