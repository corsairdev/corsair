import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';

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
	/** The result can be missing from the reply. */
	blank?: true;
	/** The operation reads or saves addresses that can carry a key. */
	mask?: true;
	/** The whole request body is the input field "body". */
	whole?: true;
	/** Body values this operation always sends. */
	fixed?: Readonly<Record<string, unknown>>;
	/** Body fields the API takes as 1 and 0. */
	flags?: readonly string[];
	/** Name of the form field that carries the file. */
	file?: string;
};

// Each operation has its own input type, checked before it reaches this client.
export type Args = Record<string, unknown>;

type Auth = { username: string; key: string };

const authHeaders = ({ username, key }: Auth) => ({
	'X-TM-Username': username,
	'X-TM-Key': key,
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
function parse(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}

const isRecord = (value: unknown): value is Args =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

// Only a short machine code reaches the caller. Vendor sentences can quote customer data.
const word = (value: unknown) =>
	(typeof value === 'string' || typeof value === 'number') &&
	/^[A-Za-z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;

// A refused request lists the fields at fault. Their messages can quote customer data.
function errorCode(data: unknown) {
	if (
		!isRecord(data) ||
		!isRecord(data.errors) ||
		!isRecord(data.errors.fields)
	)
		return undefined;
	const names = Object.keys(data.errors.fields).filter(word).slice(0, 8);
	return names.length > 0 ? 'check ' + names.join(' and ') : undefined;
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

function maskAddresses(on: true | undefined, data: unknown): unknown {
	if (!on) return data;
	if (typeof data === 'string') return maskAddress(data);
	if (Array.isArray(data)) return data.map((item) => maskAddresses(on, item));
	if (!isRecord(data)) return data;
	return Object.fromEntries(
		Object.entries(data).map(([name, value]) => [
			name,
			maskAddresses(on, value),
		]),
	);
}

// A refusal can come with HTTP 200.
const failed = (data: unknown) =>
	isRecord(data) &&
	(data.success === false ||
		[data.error, data.errors].some((value) =>
			typeof value === 'object' && value !== null
				? Object.keys(value).length > 0
				: Boolean(value),
		));

function segment(name: string, value: unknown) {
	const text =
		typeof value === 'string' || typeof value === 'number' ? String(value) : '';
	if (!text || /^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(text))
		throw new Error('Invalid value for ' + name);
	return encodeURIComponent(text);
}

// Query flags travel as 1 and 0.
const flag = (value: unknown) =>
	typeof value === 'boolean' ? Number(value) : value;

function addQuery(url: URL, name: string, value: unknown) {
	if (value !== undefined && value !== null)
		url.searchParams.append(name, String(flag(value)));
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Args,
): Promise<unknown> {
	const route: Route = routes[id];
	if (route.mask && /https?:\/\/[^\s"]*\*\*\*/i.test(JSON.stringify(args)))
		throw new Error(
			'Textmagic ' +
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
	const url = new URL('https://rest.textmagic.com' + path);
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
			const { file } = await resolveFileInput(fields.file as FileInput, {
				maxBytes: 10 * 1024 * 1024,
				httpsOnly: true,
			});
			const form = new FormData();
			form.append(route.file, file);
			body = form;
		} else {
			for (const name of route.flags ?? []) fields[name] = flag(fields[name]);
			headers['Content-Type'] = route.type;
			body = JSON.stringify(fields);
		}
	}
	return maskAddresses(
		route.mask,
		await deliver(id, url, { method: route.method, headers, body }),
	);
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
): Promise<unknown> {
	const route: Route = routes[id];
	const label = 'Textmagic ' + id;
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
	if (failed(data)) throw refuse(400, errorCode(data));
	if (route.empty && (!text.trim() || data !== undefined)) return null;
	if (route.blank && (!text.trim() || (data !== undefined && !isRecord(data))))
		return null;
	if (data === undefined)
		throw new Error(
			route.riskLevel === 'read'
				? label + ': the answer was not valid JSON.'
				: 'Textmagic accepted ' +
						id +
						', but its reply could not be read.' +
						doubt,
		);
	return data;
}
