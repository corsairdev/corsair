import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
/** The account, and the key of an application in it. */
export type Credential = { key: string; accountId: string };
// Each operation has its own input, checked by its schema before it gets here.
type Fields = Record<string, Unchecked>;
const MAX_REPLY = 32 * 1024 * 1024;

export function retryAfter(headers: Headers, status: number) {
	const value = headers.get('retry-after');
	// Cin7 Core counts 60 calls a minute and names no time to wait.
	if (!value) return status === 429 ? 60_000 : undefined;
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

// Errors come as [{"ErrorCode","Exception"}]. The sentence can repeat customer
// data, so only the code is shown.
function errorCode(value: Unchecked): Unchecked {
	const first: Unchecked = Array.isArray(value) ? value[0] : value;
	return first && typeof first === 'object' && 'ErrorCode' in first
		? first.ErrorCode
		: undefined;
}
// Cin7 Core answers a wrong account ID or key with 403 and this sentence.
const badKey = (status: number, text: string) =>
	status === 403 && /^"?Incorrect credentials/.test(text);

// A 200 with nothing but an error in it is a refusal.
function saysNo(value: Unchecked) {
	const first: Unchecked = Array.isArray(value) ? value[0] : value;
	if (!first || typeof first !== 'object') return false;
	return (
		('ErrorCode' in first && 'Exception' in first) ||
		('Success' in first && first.Success === false)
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
	const { key, accountId } = JSON.parse(credential) as Credential;
	if (!key || /[^!-~]/.test(key)) throw new AuthMissingError('cin7', 'api_key');
	const url = new URL(
		(route.host ?? 'https://inventory.dearsystems.com/ExternalApi/v2') +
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
		'api-auth-accountid': accountId,
		'api-auth-applicationkey': key,
		Accept: route.accept ?? 'application/json',
		'User-Agent': 'Corsair-Cin7/0.1',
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
		if (content !== undefined) {
			body = JSON.stringify(content);
			headers.set('Content-Type', 'application/json');
		}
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
		throw new Error('Cin7 Core ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error('Cin7 Core ' + id + ' connection failed.' + warning);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Cin7 Core ' +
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
	const refused = response.ok && saysNo(value);
	if (!response.ok || refused) {
		const status = refused
			? 400
			: badKey(response.status, text)
				? 401
				: response.status;
		throw new ApiError(
			{ method: route.method, url: id },
			{ status, ok: false, statusText: 'Request failed', url: id, body: {} },
			'Cin7 Core ' +
				id +
				' failed with ' +
				status +
				'. ' +
				(reasons[status] ??
					(status >= 500 ? 'Service unavailable' : 'Request refused')) +
				shortCode(errorCode(value), key) +
				'.' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response.headers, response.status) },
		);
	}
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'Cin7 Core ' + id + ' returned an unreadable reply.'
				: 'Cin7 Core accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	if (route.empty) {
		if (!isDone(value))
			throw new Error(
				'Cin7 Core accepted ' +
					id +
					', but its reply was unexpected.' +
					warning,
			);
		return null;
	}
	return value;
}

export async function sendAuthorized(
	ctx: { key: string },
	id: string,
	args: Fields,
	route: Route,
): Promise<Unchecked> {
	const reply = await send(ctx.key, id, args, route);
	if (id.startsWith('webhooks.')) hideSecrets(reply);
	return reply;
}

// Cin7 Core returns what a webhook signs in with at its address. That stays here.
function hideSecrets(value: Unchecked) {
	if (Array.isArray(value)) value.forEach(hideSecrets);
	else if (value && typeof value === 'object') {
		hideAddress(value, 'ExternalURL');
		Reflect.deleteProperty(value, 'ExternalPassword');
		Reflect.deleteProperty(value, 'ExternalBearerToken');
		if ('ExternalHeaders' in value && Array.isArray(value.ExternalHeaders))
			for (const header of value.ExternalHeaders)
				if (header && typeof header === 'object')
					Reflect.deleteProperty(header, 'Value');
		if ('Webhooks' in value) hideSecrets(value.Webhooks);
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
