import { randomUUID } from 'node:crypto';
import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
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
	/** Query values this operation always sends. */
	always?: Readonly<Record<string, string>>;
	/** The body is a file. */
	upload?: true;
	/** The reply is a file. */
	download?: true;
	/** Writes text into a room, so the room is checked for encryption first. */
	text?: true;
	/** The reply is what people and apps saved, so a field in it called errcode is theirs. */
	saved?: true;
	/** Places in the reply that are removed. */
	hide?: readonly string[];
};

// Each operation has its own input type, checked before it reaches this client.
export type Args = Record<string, Unchecked>;

type Auth = { key: string; baseUrl: string };

const authHeaders = ({ key }: Auth) => ({ Authorization: 'Bearer ' + key });

// These serve the apps, not the API. A token must never be sent to them.
const apps = ['app.element.io', 'develop.element.io', 'matrix.to'];

/** Takes the homeserver address, or any API address on it, and returns the part before the API's own paths. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw new Error('Invalid Matrix homeserver address');
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		apps.includes(url.hostname) ||
		(url.protocol !== 'https:' && !(url.protocol === 'http:' && local))
	)
		throw new Error('Invalid Matrix homeserver address');
	return (
		url.origin +
		url.pathname
			.replace(/\/(?:_matrix|_synapse|\.well-known)(?:\/.*)?$/, '')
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

function retryAfter(response: Response, data: Unchecked) {
	const header = response.headers.get('Retry-After');
	if (!header) return waitInBody(data);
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

// Only codes in the form the specification sets, never other text from a server.
const errorCode = (data: Unchecked) =>
	isRecord(data) &&
	typeof data.errcode === 'string' &&
	/^(?:M|(?:ORG\.MATRIX|org\.matrix)\.(?:MSC|msc)\d{1,5})[._][A-Za-z_]{1,60}$/.test(
		data.errcode,
	)
		? data.errcode
		: undefined;

// Servers older than version 1.10 of the API give the wait in the body.
const waitInBody = (data: Unchecked) =>
	isRecord(data) && typeof data.retry_after_ms === 'number'
		? data.retry_after_ms
		: undefined;

function fileName(response: Response) {
	const header = response.headers.get('Content-Disposition') ?? '';
	const [, encoded] = /filename\*=utf-8''([^;]+)/i.exec(header) ?? [];
	const [, plain] = /filename="?([^";]+)"?/i.exec(header) ?? [];
	try {
		return encoded ? decodeURIComponent(encoded) : plain;
	} catch {
		return plain;
	}
}

// Account data where apps keep encryption secrets.
const secret = /^m\.(?:secret_storage|cross_signing|megolm_backup)\./;

// Only the listed places are cleared, so messages and other content stay as they are.
function hideSecrets(places: readonly string[] | undefined, data: Unchecked) {
	if (!places || !isRecord(data)) return data;
	for (const place of places) {
		const [list, field] = place.split('[].');
		const items = data[list!];
		if (!field) delete data[place];
		else if (Array.isArray(items))
			for (const item of items) if (isRecord(item)) delete item[field];
	}
	// Why a scheduled event failed is a server's own text. Its code stays.
	const { finalised } = data;
	if (isRecord(finalised) && isRecord(finalised.error))
		finalised.error.error = undefined;
	const own = data.account_data;
	if (isRecord(own) && Array.isArray(own.events))
		own.events = own.events.filter(
			(event) => !isRecord(event) || !secret.test(String(event.type)),
		);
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

// A refusal can come with HTTP 200. Its code is what tells it from an answer.
const failed = (data: Unchecked) => errorCode(data) !== undefined;

function segment(name: string, value: Unchecked) {
	// The server answers a repeated transaction ID without doing the work twice.
	if (name === 'txnId' && value === undefined) return randomUUID();
	// Most state has an empty key.
	if (name === 'stateKey' && !value) return '';
	const text = typeof value === 'string' ? value : '';
	// Event IDs of older rooms contain slashes, so a slash is encoded, not refused.
	if (
		!text ||
		/[\\\u0000-\u001f\u007f]/.test(text) ||
		text.split('/').some((part) => part === '.' || part === '..')
	)
		throw new Error('Invalid value for ' + name);
	return encodeURIComponent(text);
}

function addQuery(url: URL, name: string, value: Unchecked) {
	// The fields of a bridge travel as separate values under their own names.
	if (isRecord(value))
		for (const [key, item] of Object.entries(value))
			url.searchParams.append(key, String(item));
	else
		for (const item of Array.isArray(value) ? value : [value])
			if (item !== undefined && item !== null)
				url.searchParams.append(name, String(item));
}

// Room settings are never encrypted. Any other scheduled event could hold a message.
const setting =
	/^m\.(?:room\.(?:name|topic|avatar|canonical_alias|join_rules|history_visibility|guest_access|power_levels|pinned_events|server_acl|tombstone)|space\.(?:child|parent))$/;

/** A server takes plain text for an encrypted room and shows it to everyone, so that is stopped here. */
async function refuseEncrypted(auth: Auth, room: Unchecked) {
	const url = new URL(
		server(auth.baseUrl) +
			'/_matrix/client/v3/rooms/' +
			segment('roomId', room) +
			'/state/m.room.encryption/',
	);
	try {
		await deliver('rooms.getState', url, {
			method: 'GET',
			headers: { Accept: 'application/json', ...authHeaders(auth) },
		});
	} catch (error) {
		// Only the homeserver's own M_NOT_FOUND says that the room has no encryption.
		// Any other answer, such as a 404 of a proxy, stops the message.
		if (
			error instanceof ApiError &&
			error.status === 404 &&
			error.message.includes('(404, M_NOT_FOUND)')
		)
			return;
		if (error instanceof Error)
			error.message =
				'Nothing was sent, because the check for encryption did not work. ' +
				error.message;
		throw error;
	}
	throw new Error(
		'This Matrix room is encrypted. This plugin cannot encrypt, so nothing was sent.',
	);
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Args,
): Promise<Unchecked> {
	const route: Route = routes[id];
	if (route.mask && hasHiddenAddress(args))
		throw new Error(
			'Matrix ' +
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
	for (const [name, value] of Object.entries(route.always ?? {}))
		url.searchParams.set(name, value);
	if (
		route.text &&
		!(args.state_key !== undefined && setting.test(String(args.eventType)))
	)
		await refuseEncrypted(auth, args.roomId);
	const headers: Record<string, string> = {
		Accept: route.accept ?? 'application/json',
		...authHeaders(auth),
	};
	let body: RequestInit['body'];
	if (route.type) {
		const fields: Args = { ...route.fixed };
		for (const [name, value] of Object.entries(rest))
			fields[route.names?.[name] ?? name] = value;
		if (route.upload) {
			const { file } = await resolveFileInput(fields.file as FileInput, {
				maxBytes: 100 * 1024 * 1024,
				httpsOnly: true,
			});
			headers['Content-Type'] = file.type;
			url.searchParams.set('filename', file.name);
			body = file;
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
	const label = 'Matrix ' + id;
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
			redirect: route.download ? 'manual' : 'error',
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
	if (route.download && response.ok)
		return toFileOutput(raw, response.headers.get('Content-Type'), {
			filename: fileName(response),
		});
	if (route.download && [307, 308].includes(response.status)) {
		// The file is on another server, which must not get the access token.
		try {
			const moved = await resolveFileInput(
				{ url: new URL(response.headers.get('Location') ?? '', url).href },
				{ maxBytes: limit, httpsOnly: url.protocol === 'https:' },
			);
			return toFileOutput(moved.bytes, moved.contentType, {
				filename: moved.filename,
			});
		} catch {
			throw new Error(label + ': the file could not be fetched.');
		}
	}
	const text = raw.toString('utf8');
	const data = parse(text);
	if (!response.ok)
		throw refuse(response.status, errorCode(data), retryAfter(response, data));
	if (!route.saved && failed(data)) throw refuse(400, errorCode(data));
	if (data === undefined)
		throw new Error(
			route.riskLevel === 'read'
				? label + ': the answer was not valid JSON.'
				: 'Matrix accepted ' +
						id +
						', but its reply could not be read.' +
						doubt,
		);
	return data;
}
