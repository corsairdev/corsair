import { randomUUID } from 'node:crypto';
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
export const MAX_REPLY = 32 * 1024 * 1024;

export function retryAfter(headers: Headers) {
	const value = headers.get('retry-after');
	if (!value) return;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

// Only a code of the reference goes into an error. Anything else can repeat customer data.
function shortCode(value: Unchecked) {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^(API|TAX)-?\d{1,4}$/.test(String(value))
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

// The vendor's code or sentence picks one of these. It is never passed on itself.
const hints: [RegExp, string][] = [
	[
		/"code":"API-7"/,
		'Nothing was found. Either there is none yet, or an ID is wrong',
	],
	[/"code":"API-43"/, 'Nothing was found for these filters'],
	[
		/"code":"API-10"/,
		'The company is locked because another user or process is updating it. Nothing was changed, so try again later',
	],
	[
		/"code":"API-19"/,
		'The worker or the check is in a status that does not allow this',
	],
	[
		/"code":"API-28"/,
		'The amount is not accepted. On a check it has to be 0.00 to 9999.99',
	],
	[/"code":"API-38"/, 'REMAINDER can be used once for each worker'],
	[/"code":"API-51"/, 'The pay period no longer lets its checks be changed'],
	[/"code":"API-53"/, 'All checks of one call need the same pay period'],
	[/"code":"API-56"/, 'A correlation ID was used twice'],
	[/"code":"API-60"/, 'An earning cannot use a component that reduces the pay'],
	[/"code":"API-67"/, 'A worker who supervises others cannot be terminated'],
	[
		/"code":"API-70"/,
		'This worker has no default pay rate, so give payRate or payRateId',
	],
	[
		/"code":"API-73"/,
		'It cannot be deleted today. Paychex asks to try again tomorrow',
	],
	[/"code":"TAX111"/, 'One state has to be the state of residence'],
	[/"code":"TAX112"/, 'Only one state can be the state of residence'],
	[
		/"code":"TAX114"/,
		'The shares of all states have to add up to 100. Send every share that changes in one call',
	],
	[/"code":"TAX116"/, 'These kinds of extra withholding cannot be combined'],
	[
		/"code":"TAX122"/,
		'The worker has this state already, so change it instead',
	],
	[
		/"code":"TAX147"/,
		'Unprocessed checks of this worker block changes to the taxes',
	],
	[/"code":"TAX167"/, 'The company has no tax set up for this state'],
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
// A 200 can also refuse in words, such as {"status":"rejected"} or {"message":"Not
// saved"}. A change is done when the documented reply comes back, or nothing where
// nothing is documented.
function saysDone(value: Unchecked, route: Route) {
	if (value === null || typeof value !== 'object' || Array.isArray(value))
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

const PRIVATE = ['legalIdValue', 'legalId', 'accountNumber', 'routingNumber'];
const TAX_ID = /\b(\d{3}-?\d{2}-?|\d{2}-?\d{3})(\d{4})\b/g;
/** Tax IDs and bank details are returned as their last 4 digits only. */
function hidden(value: Unchecked, within = ''): Unchecked {
	if (Array.isArray(value)) return value.map((item) => hidden(item, within));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => {
			if (typeof item !== 'string' && typeof item !== 'number')
				return [name, hidden(item, name)];
			if (within === 'errors')
				return [name, String(item).replace(TAX_ID, '***$2')];
			const secret =
				PRIVATE.includes(name) ||
				(within === 'taxPayerIdentification' && name === 'id');
			return [
				name,
				secret && item !== '' ? '***' + String(item).slice(-4) : item,
			];
		}),
	);
}
// Settings a tax always has are replaced, the others are added, as in the reference.
const ALWAYS = ['taxStatusType', 'stateAllocationPercent', 'isResidentState'];
type Saved = Record<string, Unchecked> & { workerTaxId: string };
type Deduction = { workerTaxDeductionId: string; quantity: number };
/** One patch for all states: Paychex checks that their shares add up to 100. */
function taxPatch(body: Unchecked) {
	// The schema of the operation gives both lists this shape.
	const { add = [], change = [] } = body as {
		add?: (Record<string, Unchecked> & { countrySubdivisionCode: string })[];
		change?: Saved[];
	};
	const at = '/workerTaxes/';
	return [
		// Paychex names the entry by this last part when it refuses one.
		...add.map((tax) => ({
			op: 'add',
			path: at + tax.countrySubdivisionCode,
			value: { ...tax, regulationType: 'INCOME_TAX' },
		})),
		...change.flatMap(({ workerTaxId, deductions, ...fields }) => [
			...Object.entries(fields)
				.filter(([, value]) => value !== undefined)
				.map(([name, value]) => ({
					op: ALWAYS.includes(name) ? 'replace' : 'add',
					path: at + workerTaxId + '/' + name,
					value,
				})),
			// Checked by the same schema.
			...((deductions ?? []) as Deduction[]).map((one) => ({
				op: 'replace',
				path:
					at +
					workerTaxId +
					'/workerTaxDeductions/' +
					one.workerTaxDeductionId +
					'/quantity',
				value: one.quantity,
			})),
		]),
	];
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

/** Every request has a name, so that a change can be sent again as the same one. */
export const named = <T extends Fields>(args: T) => ({
	...args,
	requestId: String(args.requestId ?? randomUUID()),
});
/** What an error says when a change may have been made, or was made. */
export const uncertain = (route: Route, requestId: Unchecked) =>
	route.riskLevel === 'read'
		? ''
		: ' Check the outcome before retrying.' +
			(route.method === 'POST'
				? ' To send the same request again, use requestId ' + requestId + '.'
				: '');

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
		Accept:
			(args.processed ? route.processed : undefined) ??
			route.accept ??
			route.media ??
			'application/json',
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
			body = JSON.stringify(route.stateTax ? taxPatch(content) : content);
		if (route.method !== 'GET')
			headers.set('Content-Type', route.sends ?? 'application/json');
	}
	const warning = uncertain(route, args.requestId);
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
				shortCode(errorCode(value)) +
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
	if (route.riskLevel !== 'read' && !saysDone(value, route))
		throw new Error(
			'Paychex answered ' + id + ' in a way it does not document.' + warning,
		);
	if (route.empty) return null;

	return hidden(value);
}

const printable = (value: string) => value && !/[^!-~]/.test(value);
export async function sendAuthorized(
	ctx: { key: string },
	id: string,
	// Named by the operation, which also needs the name to check the reply.
	sent: Fields & { requestId: string },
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
		return await send(token, id, sent, route);
	} catch (error) {
		if (!(error instanceof ApiError) || error.status !== 401) throw error;
		// A refused call never ran, so it can be sent once more with a new token and
		// the same name.
		forget(credentials, token);
		return send(await accessToken(credentials), id, sent, route);
	}
}
