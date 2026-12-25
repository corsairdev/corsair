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
	/** Name of the form field that carries the file. */
	file?: string;
	/** Places of keys and visitor tokens in the reply. They are removed. */
	hide?: readonly string[];
};

// Each operation has its own input type, checked before it reaches this client.
export type Args = Record<string, Unchecked>;

type Auth = { key: string; userId: string; baseUrl: string };

const authHeaders = ({ key, userId }: Auth) => ({
	'X-Auth-Token': key,
	'X-User-Id': userId,
});

/** Takes the workspace address, or any page of it, and returns the part before the app's own paths. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid Rocket.Chat address');
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !(url.protocol === 'http:' && local))
	)
		throw new Error('Invalid Rocket.Chat address');
	return (
		url.origin +
		url.pathname
			.replace(
				/\/(?:home|channel|group|direct|live|discussion|team|account|admin|omnichannel|directory|marketplace|login|api)(?:\/.*)?$/,
				'',
			)
			.replace(/\/+$/, '')
	);
}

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
	if (!header) return resetAfter(response);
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
	// The code stands in errorType, or in brackets at the end of the sentence.
	const [, bracket] = /\[([\w-]+)\]$/.exec(String(data.error ?? '')) ?? [];
	return word(data.errorType) ?? word(bracket) ?? word(data.error);
}

// Rocket.Chat says when a limit ends as a time in milliseconds, without Retry-After.
function resetAfter(response: Response) {
	const reset = Number(response.headers.get('X-RateLimit-Reset') || NaN);
	return Number.isFinite(reset) ? Math.max(0, reset - Date.now()) : undefined;
}

// Only the listed places are cleared, so messages and custom fields stay as they are.
function remove(value: Unchecked, [name, ...rest]: string[]): void {
	if (name === '[]') {
		// The reply itself is a list.
		if (Array.isArray(value)) for (const item of value) remove(item, rest);
		return;
	}
	if (!isRecord(value) || !name) return;
	const key = name.replace('[]', '');
	if (!rest.length) {
		delete value[key];
		return;
	}
	const next = value[key];
	if (!name.endsWith('[]')) remove(next, rest);
	else if (Array.isArray(next)) for (const item of next) remove(item, rest);
}

function hideSecrets(places: readonly string[] | undefined, data: Unchecked) {
	for (const place of places ?? []) remove(data, place.split('.'));
	return data;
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
const addressFields: ReadonlySet<string> = new Set(['urls', 'url']);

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
	if (value === undefined || value === null) return;
	if (Array.isArray(value)) {
		for (const item of value)
			url.searchParams.append(name + '[]', String(item));
	} else if (
		isRecord(value) &&
		url.pathname.endsWith('/users.list') &&
		name !== 'sort'
	) {
		for (const [key, item] of Object.entries(value))
			url.searchParams.append(name + '[' + key + ']', String(item));
	} else {
		// Sort orders, time ranges and other custom fields travel as JSON text.
		url.searchParams.append(
			name,
			isRecord(value) ? JSON.stringify(value) : String(value),
		);
	}
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Args,
): Promise<Unchecked> {
	const route: Route = routes[id];
	if (route.mask && hasHiddenAddress(args))
		throw new Error(
			'Rocket.Chat ' +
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
	const url = new URL(server(auth.baseUrl) + path);
	for (const name of route.query ?? [])
		addQuery(url, route.names?.[name] ?? name, take(name));
	const headers: Record<string, string> = {
		Accept: route.accept ?? 'application/json',
		...authHeaders(auth),
	};
	let body: RequestInit['body'];
	if (route.type) {
		const fields: Args = { ...route.fixed };
		for (const [name, value] of Object.entries(rest))
			fields[route.names?.[name] ?? name] = value;
		if (route.file) {
			// The form's boundary goes in Content-Type, so fetch sets that header.
			const form = new FormData();
			for (const [name, value] of Object.entries(fields)) {
				if (value === undefined) continue;
				if (name !== 'file' && name !== 'image') {
					form.append(name, String(value));
					continue;
				}
				const { file } = await resolveFileInput(value as FileInput, {
					maxBytes: 100 * 1024 * 1024,
					httpsOnly: true,
				});
				form.append(route.file, file);
			}
			body = form;
		} else {
			headers['Content-Type'] = route.type;
			body = JSON.stringify(route.whole ? args.body : fields);
		}
	}
	const data = hideSecrets(
		route.hide,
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
	const label = 'Rocket.Chat ' + id;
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
	// A refusal can also come with HTTP 200.
	if (isRecord(data) && data.success === false)
		throw refuse(response.status, errorCode(data));
	if (failed(data)) throw refuse(400, errorCode(data));
	if (data === undefined)
		throw new Error(
			route.riskLevel === 'read'
				? label + ': the answer was not valid JSON.'
				: 'Rocket.Chat accepted ' +
						id +
						', but its reply could not be read.' +
						doubt,
		);
	return data;
}
