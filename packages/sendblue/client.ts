import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';

/** A value nobody has checked yet. Its type depends on the operation, and only that operation's schema can tell. */
export type Unchecked = unknown;

export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	description: string;
	riskLevel: 'read' | 'write' | 'destructive';
	/** Input fields that travel in the query string. */
	query?: readonly string[];
	/** Input names that differ from the name on the wire. */
	names?: Readonly<Record<string, string>>;
	/** Request format. Left out where the call has no body. */
	type?: string;
	/** Response format when it isn't JSON. */
	accept?: string;
	/** The reply carries nothing useful. */
	empty?: true;
	/** The operation reads or saves addresses that can carry a key. */
	mask?: true;
	/** The whole request body is the input field "body". */
	whole?: true;
	/** Body values this operation always sends. */
	fixed?: Readonly<Record<string, Unchecked>>;
	/** Query values this operation always sends. */
	always?: Readonly<Record<string, string>>;
	/** Input fields that travel as a request header. */
	headers?: Readonly<Record<string, string>>;
};

// Each operation has its own input type, checked before it reaches this client.
export type Args = Record<string, Unchecked>;

type Auth = { keyId: string; key: string };

const authHeaders = ({ keyId, key }: Auth) => ({
	'sb-api-key-id': keyId,
	'sb-api-secret-key': key,
});

const reasons: Record<number, string> = {
	400: 'the request was not accepted',
	401: 'the sign-in was refused',
	402: 'the plan or balance does not cover this',
	403: 'this account is not allowed to do that',
	404: 'not found',
	409: 'it conflicts with the current state',
	413: 'the request is too large',
	422: 'a value was not accepted',
	429: 'too many requests, try again later',
};

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

class TooLarge extends Error {}
const limit = 25 * 1024 * 1024;

async function read(response: Response) {
	if (!response.body) return Buffer.alloc(0);
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	while (true) {
		const chunk = await reader.read();
		if (chunk.done) return Buffer.concat(parts);
		size += chunk.value.length;
		if (size > limit) {
			await reader.cancel();
			throw new TooLarge();
		}
		parts.push(chunk.value);
	}
}

// Vendor replies are untyped until the operation's output schema checks them.
function parse(text: string): Unchecked {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

const isRecord = (value: Unchecked): value is Args =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

// Only a short machine code reaches the caller. Vendor sentences can quote customer data.
const word = (value: Unchecked) =>
	(typeof value === 'string' || typeof value === 'number') &&
	/^[A-Za-z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;

// Refusals name the reason in different fields, depending on the call.
function errorCode(data: Unchecked): string | undefined {
	if (!isRecord(data)) return undefined;
	if (isRecord(data.error)) return word(data.error.code);
	return (
		word(data.error_key) ??
		word(data.error) ??
		word(data.code) ??
		word(data.message) ??
		word(data.error_code)
	);
}

// Webhook entries come back with their signing secrets. Callers never see those.
function hideSecrets(id: string, data: Unchecked) {
	if (
		!id.startsWith('webhooks.') ||
		!isRecord(data) ||
		!isRecord(data.webhooks)
	)
		return data;
	const { secret: _, globalSecret: __, ...types } = data.webhooks;
	const webhooks = Object.fromEntries(
		Object.entries(types).map(([type, entries]) => [
			type,
			Array.isArray(entries)
				? entries.map((entry) => {
						if (!isRecord(entry)) return entry;
						const { secret: ___, ...shown } = entry;
						return shown;
					})
				: entries,
		]),
	);
	return { ...data, webhooks };
}

// The query and the sign-in part of an address can hold a key.
const hidden = '***';

function maskAddress(address: string) {
	if (!/^https?:\/\//i.test(address)) return address;
	return address.replace(/^([^/]*\/\/)[^/?#]*@/, '$1' + hidden + '@').replace(
		/\?[^#]*/,
		(query) =>
			'?' +
			query
				.slice(1)
				.split('&')
				.map((part) =>
					part.includes('=') ? part.split('=', 1)[0] + '=' + hidden : hidden,
				)
				.join('&'),
	);
}

// Only these fields, and what is inside them, hold addresses of the account.
// Text that people wrote elsewhere is never changed.
const addressFields: ReadonlySet<string> = new Set(['url', 'webhooks']);

/** True when an address field of an input still carries the mark of a hidden part. */
function hasHiddenAddress(value: Unchecked, inside = false): boolean {
	if (typeof value === 'string') return inside && /(?:\*|%2a){3}/i.test(value);
	if (Array.isArray(value))
		return value.some((item) => hasHiddenAddress(item, inside));
	return (
		isRecord(value) &&
		Object.entries(value).some(([name, item]) =>
			hasHiddenAddress(item, inside || addressFields.has(name)),
		)
	);
}

function maskAddresses(data: Unchecked, inside = false): Unchecked {
	if (typeof data === 'string') return inside ? maskAddress(data) : data;
	if (Array.isArray(data))
		return data.map((item) => maskAddresses(item, inside));
	if (!isRecord(data)) return data;
	return Object.fromEntries(
		Object.entries(data).map(([name, value]) => [
			name,
			maskAddresses(value, inside || addressFields.has(name)),
		]),
	);
}

// A refusal can come with HTTP 200.
const failed = (data: Unchecked) =>
	isRecord(data) &&
	(data.success === false ||
		[data.error, data.errors].some((value) =>
			typeof value === 'object' && value !== null
				? Object.keys(value).length > 0
				: Boolean(value),
		));

function segment(name: string, value: Unchecked) {
	const text =
		typeof value === 'string' || typeof value === 'number' ? String(value) : '';
	if (!text || /^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(text))
		throw new Error('Invalid value for ' + name);
	return encodeURIComponent(text);
}

function addQuery(url: URL, name: string, value: Unchecked) {
	for (const item of Array.isArray(value) ? value : [value])
		if (item !== undefined && item !== null)
			url.searchParams.append(name, String(item));
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Args,
): Promise<Unchecked> {
	const route: Route = routes[id];
	if (route.mask && hasHiddenAddress(args))
		throw new Error(
			'Sendblue ' +
				id +
				': an address still has hidden parts (***). Give the whole address.',
		);
	const auth = JSON.parse(resolved) as Auth;
	const rest: Args = { ...args };
	const take = (name: string) => {
		const value = rest[name];
		delete rest[name];
		return value;
	};
	const path = route.path.replace(/\{([^}]+)\}/g, (_, name: string) =>
		segment(name, take(name)),
	);
	const url = new URL('https://api.sendblue.com' + path);
	for (const name of route.query ?? [])
		addQuery(url, route.names?.[name] ?? name, take(name));
	for (const [name, value] of Object.entries(route.always ?? {}))
		url.searchParams.set(name, value);
	if (id === 'media.upload') return upload(auth, rest.file as FileInput);
	// Sendblue gives the next page as a whole address. Only its query is used.
	if (typeof rest.next_page_url === 'string')
		url.search = new URL(rest.next_page_url).search;
	const headers: Record<string, string> = {
		Accept: route.accept ?? 'application/json',
		...authHeaders(auth),
	};
	for (const [name, header] of Object.entries(route.headers ?? {})) {
		const value = take(name);
		if (value !== undefined) headers[header] = String(value);
	}
	let body: RequestInit['body'];
	if (route.type) {
		const fields: Args = { ...route.fixed };
		for (const [name, value] of Object.entries(rest))
			fields[route.names?.[name] ?? name] = value;
		headers['Content-Type'] = route.type;
		body = JSON.stringify(route.whole ? args.body : fields);
	}
	const data = hideSecrets(
		id,
		await deliver(id, url, { method: route.method, headers, body }),
	);
	return route.mask ? maskAddresses(data) : data;
}

/** Sends one prepared request and turns every failure into an error a person can act on. */
export async function deliver(
	id: keyof typeof routes,
	url: URL,
	init: {
		method: string;
		headers: Record<string, string>;
		body?: RequestInit['body'];
	},
): Promise<Unchecked> {
	const route: Route = routes[id];
	const label = 'Sendblue ' + id;
	// A change can go through even when its answer is lost.
	const doubt =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const refuse = (status: number, code: string | undefined, wait?: number) =>
		new ApiError(
			{ method: route.method, url: id },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			label +
				' failed: ' +
				(reasons[status] ??
					(status >= 500
						? 'the service had a problem'
						: 'the request was refused')) +
				' (' +
				[status, code].filter(Boolean).join(', ') +
				').' +
				(status >= 500 ? doubt : ''),
			{ retryAfter: wait },
		);
	let response: Response;
	let raw: Buffer;
	try {
		response = await fetch(url, {
			...init,
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
		});
		raw = await read(response);
	} catch (error) {
		throw new Error(
			label +
				(error instanceof TooLarge
					? ': the reply is over ' + limit / 1024 / 1024 + ' MB.'
					: ': no readable answer came back.') +
				doubt,
		);
	}
	const text = raw.toString('utf8');
	const data = parse(text);
	if (!response.ok)
		throw refuse(response.status, errorCode(data), retryAfter(response));
	// Some refusals arrive with HTTP 200. Here the same words tell how an old message ended.
	if (
		id !== 'messages.getStatus' &&
		isRecord(data) &&
		(data.status === 'ERROR' || data.status === 'DECLINED')
	)
		throw refuse(
			typeof data.status_code === 'number' && data.status_code >= 400
				? data.status_code
				: 400,
			errorCode(data),
		);
	if (failed(data)) throw refuse(400, errorCode(data));
	if (route.empty && (!text.trim() || data !== undefined)) return null;
	if (data === undefined)
		throw new Error(
			route.riskLevel === 'read'
				? label + ': the answer was not valid JSON.'
				: 'Sendblue accepted ' +
						id +
						', but its reply could not be read.' +
						doubt,
		);
	return data;
}

/** Reads the webhooks with their signing secrets. Only webhook setup calls this. */
export function readWebhooks(resolved: string) {
	return deliver(
		'webhooks.list',
		new URL('https://api.sendblue.com/api/account/webhooks'),
		{
			method: 'GET',
			headers: {
				Accept: 'application/json',
				...authHeaders(JSON.parse(resolved) as Auth),
			},
		},
	);
}

async function upload(auth: Auth, input: FileInput) {
	const { file } = await resolveFileInput(input, {
		maxBytes: 100 * 1024 * 1024,
		httpsOnly: true,
	});
	const form = new FormData();
	form.append('file', file);
	return deliver(
		'media.upload',
		new URL('https://api.sendblue.com/api/upload-file'),
		{
			method: 'POST',
			headers: { Accept: 'application/json', ...authHeaders(auth) },
			body: form,
		},
	);
}
