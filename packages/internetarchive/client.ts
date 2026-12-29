import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// What a caller or the vendor sent, before a schema has checked it.
export type Unchecked = unknown;
type Id = keyof typeof routes;
// Each operation has its own input, checked by its schema before it gets here.
export type Fields = Record<string, Unchecked>;
export const MAX_REPLY = 50 * 1024 * 1024;
// The Archive asks bots to name the tool and its version.
export const USER_AGENT = 'Corsair-InternetArchive/0.1';

export function retryAfter(headers: Headers) {
	const value = headers.get('retry-after');
	if (!value) return;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

const moved = 'The Archive pointed to an address that this does not follow';
const unexplained = 'The Archive refused without a known reason';
const unchanged = unexplained + '. There may be nothing to change';
const reasons: Record<number, string> = {
	301: moved,
	302: moved,
	307: moved,
	400: 'Check the request fields',
	401: 'The keys are wrong, or this account may not do this with this item',
	403: 'The account may not do this',
	404: 'Not found',
	409: 'Conflicts with the current state',
	429: 'Rate limit reached',
	503: 'The Archive is busy, try again later',
};

// The Archive explains a refusal in a sentence, often with status 200. The
// sentence can repeat what was sent, so it only picks one of these.
const hints: [RegExp, number, string][] = [
	[
		/not logged in|unauthori[sz]ed|authentication|access key id|invalid.*secret/i,
		401,
		'The keys are wrong, or this account may not do this with this item',
	],
	[
		/no changes/i,
		400,
		'Nothing changed: the item already has these values, or a field to remove is not there',
	],
	[/couldn't locate item/i, 404, 'There is no item with this identifier'],
	[
		/unsupported_sort|not a valid search field/i,
		400,
		'A field in sort does not exist or cannot be sorted by',
	],
	[
		/couldn't get part/i,
		404,
		'The item has no such part. Check the number or the name',
	],
	[
		/couldn't get '/i,
		404,
		'The item has none of these, or there is no item with this identifier',
	],
	[/deep.?paging/i, 400, 'Search ends at result 10,000. Use items.scan'],
	[
		/structure was opened|syntax|parse|malformed|query/i,
		400,
		'The query could not be read. Check its quotes and brackets',
	],
	[
		/test.*(fail|not)|patch/i,
		409,
		'The item has other values now. Read it again',
	],
	[/not.*exist|not found|no such/i, 404, 'Not found'],
	[/too many|slow ?down|rate.?limit/i, 429, 'Rate limit reached'],
];

// The error body is untrusted, so every step is checked.
function sentence(value: Unchecked, text: string) {
	const code = /<Code>(\w{1,60})<\/Code>/.exec(text)?.[1];
	if (code) return code;
	if (!value || typeof value !== 'object') return '';
	const said = 'error' in value ? value.error : undefined;
	const more = 'message' in value ? value.message : undefined;
	return [said, more].filter((x) => typeof x === 'string').join(' ');
}
// The extended errors of a metadata read.
const errcodes: Record<number, string> = {
	101: 'The item is still being created',
	102: 'The item is unavailable for the moment',
	104: 'The item was deleted',
};
function extended(value: Unchecked) {
	if (!value || typeof value !== 'object' || !('errcode' in value)) return;
	return errcodes[Number(value.errcode)];
}
/** The short fixed code of a failed capture (error:blocked-url) or an upload (AccessDenied). */
function shortCode(value: Unchecked, text: string) {
	const code =
		/<Code>(\w{1,60})<\/Code>/.exec(text)?.[1] ??
		(value && typeof value === 'object' && 'status_ext' in value
			? value.status_ext
			: undefined);
	return typeof code === 'string' && /^[\w:-]{1,60}$/.test(code)
		? ' (' + code + ')'
		: '';
}
/** A 200 can still hold a refusal: success is false, or there is an error text. */
function saysNo(value: Unchecked, route: Route) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	if ('success' in value && value.success === false) return true;
	if ('error' in value && typeof value.error === 'string' && value.error)
		return true;
	// Save Page Now says so when it starts nothing. Asking for the state of a capture
	// that failed is answered with its error, which is what was asked for.
	return (
		Boolean(route.saysError) && 'status' in value && value.status === 'error'
	);
}

function refusedText(text: string) {
	try {
		const value: Unchecked = JSON.parse(text);
		return (
			value !== null &&
			typeof value === 'object' &&
			('error' in value || ('success' in value && value.success === false))
		);
	} catch {
		return false;
	}
}

export function refuse(
	id: string,
	route: Route,
	status: number,
	value: Unchecked,
	text: string,
	headers: Headers,
) {
	const said = sentence(value, text);
	const state = extended(value);
	const known = hints.find(([pattern]) => pattern.test(said));
	const real = status >= 300 ? status : state ? 404 : (known?.[1] ?? 400);
	const warning =
		route.riskLevel !== 'read' && (real >= 500 || real === 408)
			? ' Check the outcome before retrying.'
			: '';
	return new ApiError(
		{ method: route.method, url: id },
		{
			status: real,
			ok: false,
			statusText: 'Request failed',
			url: id,
			body: {},
		},
		'Internet Archive ' +
			id +
			' failed with ' +
			real +
			'. ' +
			(state ??
				known?.[2] ??
				(status === 200
					? route.riskLevel === 'read'
						? unexplained
						: unchanged
					: undefined) ??
				reasons[real] ??
				(real >= 500 ? 'Service unavailable' : 'Request refused')) +
			shortCode(value, text) +
			'.' +
			warning,
		{ retryAfter: retryAfter(headers) },
	);
}

export async function readBody(response: Response) {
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

/**
 * The key is saved as "access:secret", the form the Archive itself uses. A space
 * or a line break between the two is taken too. Public reads have no key.
 */
export function signIn(credential: string) {
	const [, access, secret] =
		/^\s*(?:LOW\s+)?([!-9;-~]+)(?:\s*:\s*|\s+)([!-~]+)\s*$/.exec(credential) ??
		[];
	if (!access || !secret)
		throw new AuthMissingError('internetarchive', 'api_key');
	return { access, header: 'LOW ' + access + ':' + secret };
}

/**
 * Sends one request and follows the redirects the Archive documents, such as to the
 * node that holds a file. Only https addresses on
 * archive.org are followed, so the keys never reach another host.
 */
export async function reach(
	first: URL,
	init: {
		method: string;
		headers: Headers;
		body?: string | Uint8Array<ArrayBuffer>;
	},
	hops: number,
) {
	let url = first;
	for (let hop = 0; ; hop++) {
		const response = await fetch(url, {
			...init,
			redirect: 'manual',
			signal: AbortSignal.timeout(120_000),
		});
		const next = response.headers.get('location');
		// Anything but a read is only sent again where the answer asks for that.
		const again =
			init.method === 'GET' ? [301, 302, 303, 307, 308] : [307, 308];
		if (!next || hop >= hops || !again.includes(response.status))
			return { response, url };
		const target = new URL(next, url);
		if (
			target.protocol !== 'https:' ||
			target.username ||
			target.port ||
			!/(^|\.)archive\.org$/.test(target.hostname)
		)
			return { response, url };
		await response.body?.cancel();
		url = target;
	}
}

export async function send(
	credential: string,
	id: string,
	args: Fields,
	route: Route,
	// A form or a JSON text, made from the input of the operation.
	body?: URLSearchParams | string,
	// The reply's shape depends on the operation, which checks it.
): Promise<Unchecked> {
	const keys = route.auth ? signIn(credential) : undefined;
	const url = new URL(
		(route.host ?? 'https://archive.org') +
			route.path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);
	for (const field of route.query) {
		const value = args[field];
		if (value === undefined) continue;
		const name = route.rename?.[field] ?? field;
		if (!Array.isArray(value)) url.searchParams.set(name, String(value));
		else if (route.lists === 'csv') url.searchParams.set(name, value.join(','));
		else
			for (const item of value)
				url.searchParams.append(
					route.lists === 'brackets' ? name + '[]' : name,
					String(item),
				);
	}
	if (route.accessKey && keys) url.searchParams.set('accesskey', keys.access);
	const headers = new Headers({
		Accept: route.accept ?? 'application/json',
		'User-Agent': USER_AGENT,
	});
	if (keys) headers.set('Authorization', keys.header);
	if (body !== undefined)
		headers.set(
			'Content-Type',
			typeof body === 'string'
				? 'application/json'
				: 'application/x-www-form-urlencoded',
		);
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		({ response } = await reach(
			url,
			{ method: route.method, headers, body: body?.toString() },
			2,
		));
	} catch {
		throw new Error('Internet Archive ' + id + ' connection failed.' + warning);
	}
	let bytes: Buffer | undefined;
	try {
		bytes = await readBody(response);
	} catch {
		if (response.ok)
			throw new Error(
				'Internet Archive ' + id + ' connection failed.' + warning,
			);
		// An error keeps its status and its wait, even when its text can't be read.
		bytes = Buffer.alloc(0);
	}
	if (!bytes) {
		if (response.ok)
			throw new Error(
				'Internet Archive ' +
					id +
					' reply is over 50 MB, which is more than this can read. Ask for less.' +
					warning,
			);
		bytes = Buffer.alloc(0);
	}
	const text = bytes.toString('utf8');
	let value: Unchecked = null;
	let malformed = false;
	try {
		// A refusal is JSON, also where the answer itself is a text.
		if (route.accept && response.ok && !refusedText(text)) value = text;
		else if (text.trim()) value = JSON.parse(text);
	} catch {
		malformed = true;
	}
	if (!response.ok || saysNo(value, route))
		throw refuse(id, route, response.status, value, text, response.headers);
	// An item that does not exist, or that is hidden, is answered with {} or [].
	if (route.emptyIsMissing && value && !Object.keys(value).length)
		throw refuse(id, route, 404, null, '', response.headers);
	if (malformed)
		throw new Error(
			route.riskLevel === 'read'
				? 'Internet Archive ' + id + ' returned an unreadable reply.'
				: 'Internet Archive accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
		);
	return value;
}

export const sendAuthorized = (
	ctx: { key: string },
	id: Id,
	args: Fields,
	body?: URLSearchParams | string,
) => send(ctx.key, id, args, routes[id], body);
