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
	/** The operation reads or saves addresses that can carry a key. */
	mask?: true;
	/** The whole request body is the input field "body". */
	whole?: true;
	/** Body values this operation always sends. */
	fixed?: Readonly<Record<string, Unchecked>>;
};

// Each operation has its own input type, checked before it reaches this client.
export type Args = Record<string, Unchecked>;

type Auth = { key?: string; token?: string };

// An API key is the Basic user name with an empty password. A sign-in sends its token.
const authHeaders = ({ key, token }: Auth) => ({
	Authorization: token
		? 'Bearer ' + token
		: 'Basic ' + Buffer.from(key + ':').toString('base64'),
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

function errorCode(data: Unchecked) {
	if (!isRecord(data)) return undefined;
	const parts = [word(data.error), word(data.message)].filter(Boolean);
	return parts.length ? parts.join(', ') : undefined;
}

// Status for a refusal that arrives with HTTP 200.
const statuses: Record<string, number> = {
	auth_error: 401,
	forbidden: 403,
	not_found: 404,
	conflict: 409,
	payload_too_large: 413,
	rate_limited: 429,
	server_error: 500,
	service_unavailable: 503,
};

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
const addressFields: ReadonlySet<string> = new Set(['url']);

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
			'tawk.to ' +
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
	const url = new URL('https://api.tawk.to' + path);
	for (const name of route.query ?? [])
		addQuery(url, route.names?.[name] ?? name, take(name));
	if (id === 'contacts.uploadImage')
		return uploadImage(auth, take('file') as FileInput, rest);
	const headers: Record<string, string> = {
		Accept: route.accept ?? 'application/json',
		...authHeaders(auth),
	};
	let body: RequestInit['body'];
	if (route.type) {
		const fields: Args = { ...route.fixed };
		for (const [name, value] of Object.entries(rest))
			fields[route.names?.[name] ?? name] = value;
		headers['Content-Type'] = route.type;
		body = JSON.stringify(route.whole ? args.body : fields);
	}
	const data = await deliver(id, url, { method: route.method, headers, body });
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
	const label = 'tawk.to ' + id;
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
	if (isRecord(data) && data.ok === false)
		throw refuse(
			statuses[String(data.error)] ?? 400,
			errorCode(data),
			retryAfter(response),
		);
	if (failed(data)) throw refuse(400, errorCode(data));
	if (data === undefined)
		throw new Error(
			route.riskLevel === 'read'
				? label + ': the answer was not valid JSON.'
				: 'tawk.to accepted ' +
						id +
						', but its reply could not be read.' +
						doubt,
		);
	return data;
}

const hookFields = {
	hookId: true,
	propertyId: true,
	name: true,
	url: true,
	events: true,
	enabled: true,
	secretKey: true,
};

/** Reads a property's webhooks with their signing secrets. Only webhook setup calls this. */
export function readWebhooks(resolved: string, propertyId: string) {
	const url = new URL('https://api.tawk.to/v1/webhooks.list');
	return deliver('webhooks.list', url, {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			...authHeaders(JSON.parse(resolved) as Auth),
		},
		body: JSON.stringify({ propertyId, fields: hookFields }),
	});
}

/** tawk.to takes an image in two steps: a short-lived address, then the file itself. */
async function uploadImage(auth: Auth, input: FileInput, target: Args) {
	const id = 'contacts.uploadImage';
	const { file } = await resolveFileInput(input, {
		maxBytes: 1024 * 1024,
		httpsOnly: true,
	});
	const token = await deliver(
		id,
		new URL('https://api.tawk.to/v1/contact.upload-token'),
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				...authHeaders(auth),
			},
			body: JSON.stringify(target),
		},
	);
	const address =
		isRecord(token) &&
		isRecord(token.data) &&
		typeof token.data.url === 'string'
			? token.data.url
			: '';
	if (!address.startsWith('https://'))
		throw new Error('tawk.to ' + id + ': no upload address came back.');
	const form = new FormData();
	form.append('upload', file);
	// The address carries its own token, so the account's key stays out of this request.
	const stored = await deliver(id, new URL(address), {
		method: 'POST',
		headers: { Accept: 'application/json' },
		body: form,
	});
	const holder =
		isRecord(stored) && isRecord(stored.data) ? stored.data : stored;
	return isRecord(holder) ? { name: holder.name } : holder;
}
