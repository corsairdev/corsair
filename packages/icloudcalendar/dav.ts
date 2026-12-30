// The WebDAV half of iCloud: signing in, finding the account's own server, and
// reading multistatus replies. packages/icloudcontacts has the same file with
// its own `SERVICE`; a plugin PR can't share code between two packages.
import { AsyncLocalStorage } from 'node:async_hooks';
import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { SaxesParser } from 'saxes';

const SERVICE = {
	name: 'iCloud Calendar',
	root: 'https://caldav.icloud.com/',
	home: 'calendar-home-set',
} as const;

/**
 * What each refusal answers with. Core reads a 4xx as "nothing was changed" and
 * gives the owner's approval back; after a 5xx the call may have run.
 */
const REFUSALS = {
	invalid: [400, 'Bad Request'],
	no_calendar: [404, 'Not Found'],
	not_found: [404, 'Not Found'],
	changed: [409, 'Conflict'],
	has_guests: [409, 'Conflict'],
	no_address: [409, 'Conflict'],
	no_etag: [409, 'Conflict'],
	not_invited: [409, 'Conflict'],
	not_organizer: [409, 'Conflict'],
	own_event: [409, 'Conflict'],
	refused: [409, 'Conflict'],
	too_large: [413, 'Too Large'],
	bad_file: [422, 'Unprocessable'],
	unsupported_rule: [422, 'Unprocessable'],
	internal: [500, 'Plugin Error'],
	bad_address: [502, 'Bad Gateway'],
	bad_reply: [502, 'Bad Gateway'],
	partly_deleted: [502, 'Bad Gateway'],
	unsure: [502, 'Bad Gateway'],
	network: [504, 'No Answer'],
} as const satisfies Record<string, readonly [number, string]>;

/**
 * A request the plugin refuses itself, or a reply it can't use. It is an
 * ApiError because core and Hub hide the words of any other error.
 */
export class ICloudCalendarError extends ApiError {
	constructor(
		message: string,
		public readonly code: keyof typeof REFUSALS,
	) {
		const [status, statusText] = REFUSALS[code];
		super(
			{ method: 'POST', url: 'icloudcalendar' },
			{
				url: 'icloudcalendar',
				ok: false,
				status,
				statusText,
				body: { error: { code, message } },
			},
			message,
		);
	}
}

/** The changes of the running operation that iCloud has taken, or may have. */
const running = new AsyncLocalStorage<{ changes: number }>();
const count = (by: 1 | -1) => {
	const operation = running.getStore();
	if (operation) operation.changes += by;
};
/** A clear no. After a 5xx or a 408 the change may be there. */
const saysNo = (status: number) =>
	status >= 400 && status < 500 && status !== 408;
/** iCloud said no to a change it was sent. */
export const notTaken = () => count(-1);

/**
 * Runs an operation, and lets no error after a change read as a refusal. After
 * a 4xx the owner's approval is good for another try, which could make the
 * change twice.
 */
export async function guarded<T>(run: () => Promise<T>): Promise<T> {
	const operation = { changes: 0 };
	try {
		return await running.run(operation, run);
	} catch (error) {
		if (
			operation.changes > 0 &&
			error instanceof ApiError &&
			!mayHaveLanded(error)
		)
			throw new ICloudCalendarError(
				`The change may have gone through, so check before you try again: ${error.message}`,
				'unsure',
			);
		throw error;
	}
}

/** Years of a busy calendar stay well under this. Over it, the caller asks for less. */
const MAX_REPLY_BYTES = 32 * 1024 * 1024;
const TIMEOUT_MS = 60_000;
const MAX_ATTEMPTS = 4;
const MAX_WAIT_MS = 20_000;
const CHECK_FIRST =
	' The change may have gone through: check before you try again.';

export type DavRequest = {
	/** The operation's name, for error messages. */
	op: string;
	method:
		| 'PROPFIND'
		| 'PROPPATCH'
		| 'REPORT'
		| 'MKCALENDAR'
		| 'GET'
		| 'PUT'
		| 'DELETE'
		| 'MOVE';
	url: string;
	headers?: Record<string, string>;
	body?: string;
	/** Changes something, so an unclear outcome is never retried or called a failure. */
	write?: boolean;
	/** Part of signing in, where iCloud also answers 403 to a login it doesn't know. */
	signIn?: boolean;
};

export type DavReply = {
	status: number;
	text: string;
	etag: string | null;
	url: string;
};

/** The login is only ever sent to Apple's own servers (mainland China accounts live on .com.cn). */
function appleUrl(value: string, base?: string): URL {
	const url = new URL(value, base);
	const host = url.hostname;
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		!(host.endsWith('.icloud.com') || host.endsWith('.icloud.com.cn'))
	)
		throw new ICloudCalendarError(
			`${SERVICE.name} pointed to an address outside iCloud, so the request was not sent.`,
			'bad_address',
		);
	return url;
}

/** Retry-After as milliseconds: seconds, or an HTTP date. */
export function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value)) return Number(value) * 1000;
	const at = Date.parse(value);
	return Number.isFinite(at) ? Math.max(0, at - Date.now()) : undefined;
}

/** Names of the rules a CalDAV server can say a request broke, in words a person can act on. */
const REASONS: Record<string, string> = {
	'no-uid-conflict': 'an event with the same uid is already in the calendar',
	'valid-calendar-data': 'iCloud could not read the event',
	'valid-calendar-object-resource': 'iCloud could not read the event',
	'supported-calendar-component': 'this calendar does not take events',
	'need-privileges': 'this calendar is read-only for you',
	'max-attendees-per-instance': 'the event has too many guests',
	'max-resource-size': 'the event is too large',
	'allowed-organizer-scheduling-object-change':
		'only the organizer can make this change',
	'allowed-attendee-scheduling-object-change':
		'only the organizer can make this change',
	'quota-not-exceeded': 'the iCloud account is out of storage',
};

function reasonIn(text: string): string {
	for (const [rule, words] of Object.entries(REASONS))
		if (text.includes(rule)) return words;
	return '';
}

function failure(
	request: DavRequest,
	status: number,
	statusText: string,
	detail: { reason?: string; retryAfter?: number } = {},
): ApiError {
	const { op, method, write, signIn } = request;
	const why = detail.reason ? `: ${detail.reason}` : '';
	let message = `${SERVICE.name} answered ${status} to ${op}${why}.`;
	if (status === 401 || (signIn && status === 403))
		// Under 200 characters: Hub shows no more.
		message = `${SERVICE.name} refused the sign-in. Use your Apple Account email, or phone number with country code, and an app-specific password from account.apple.com. Changing your Apple password cancels it.`;
	else if (status === 403)
		message = `${SERVICE.name} does not allow this (403)${why || ': the calendar may be read-only for you, or the event may belong to someone else'}.`;
	else if (status === 404 || status === 410)
		message = `${SERVICE.name} has nothing with that id (${status}). List the calendar again: ids change when an event is moved or replaced.`;
	else if (status === 412)
		message = `${SERVICE.name} did not save this (412): ${detail.reason || (request.headers?.['If-None-Match'] || method === 'MOVE' ? 'an event with this id or uid is already in the calendar' : 'it changed since it was read. Read it again and repeat the change')}.`;
	else if (status === 429)
		message = `${SERVICE.name} is limiting requests (429). Wait before trying again.`;
	else if (write && (status >= 500 || status < 400)) message += CHECK_FIRST;
	return new ApiError(
		// ApiRequestOptions lists the usual verbs only; the real DAV method is kept for whoever reads the error.
		{ method: method as ApiError['request']['method'], url: op },
		{ url: op, ok: false, status, statusText, body: { error: { message } } },
		message,
		{ retryAfter: detail.retryAfter },
	);
}

async function readText(request: DavRequest, response: Response) {
	const chunks: Uint8Array[] = [];
	let size = 0;
	const reader = response.body?.getReader();
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > MAX_REPLY_BYTES) {
			await reader.cancel().catch(() => {});
			throw new ICloudCalendarError(
				`The reply to ${request.op} is over 32 MB.${request.write ? CHECK_FIRST : ' Ask for a shorter time range or one calendar.'}`,
				request.write ? 'bad_reply' : 'too_large',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks).toString('utf8');
}

/**
 * A write that ended without a clear answer: iCloud may have saved it all the same.
 * unknown: callers pass what they caught, which JavaScript lets be anything.
 */
export const mayHaveLanded = (error: unknown) =>
	error instanceof ApiError && (error.status >= 500 || error.status < 400);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/**
 * One request to iCloud. `key` is the ready Authorization header value.
 * A 429 is tried again for every request (iCloud refused it before running
 * it); a 503 only for reads, as a write may have landed.
 */
export async function dav(key: string, request: DavRequest): Promise<DavReply> {
	const { op, method, body, write } = request;
	let url = appleUrl(request.url);
	let redirects = 0;
	// Counted before it goes out, as an answer can get lost.
	if (write) count(1);
	for (let attempt = 1; ; attempt++) {
		let response: Response;
		let text: string;
		try {
			response = await fetch(url, {
				method,
				body,
				redirect: 'manual',
				signal: AbortSignal.timeout(TIMEOUT_MS),
				headers: {
					Authorization: key,
					'User-Agent': 'Corsair',
					...(body === undefined
						? {}
						: { 'Content-Type': 'application/xml; charset=utf-8' }),
					...request.headers,
				},
			});
			text = await readText(request, response);
		} catch (error) {
			if (error instanceof ICloudCalendarError) throw error;
			throw new ICloudCalendarError(
				`Could not reach ${SERVICE.name} for ${op}.${write ? CHECK_FIRST : ''}`,
				'network',
			);
		}
		const { status } = response;
		if (status >= 200 && status < 300)
			return {
				status,
				text,
				etag: response.headers.get('etag'),
				url: url.href,
			};
		const location = response.headers.get('location');
		if ([301, 302, 307, 308].includes(status) && location && redirects++ < 3) {
			url = appleUrl(location, url.href);
			attempt--;
			continue;
		}
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		const pause = retryAfter ?? 1000 * 2 ** (attempt - 1);
		if (
			(status === 429 || (status === 503 && !write)) &&
			attempt < MAX_ATTEMPTS &&
			pause <= MAX_WAIT_MS
		) {
			await wait(pause);
			continue;
		}
		const revoked =
			status === 403 && !request.signIn && !(await stillSignedIn(key));
		if (write && saysNo(status)) notTaken();
		throw failure(
			revoked ? { ...request, signIn: true } : request,
			status,
			response.statusText,
			{ reason: reasonIn(text), retryAfter },
		);
	}
}

/** Text as a calendar can hold it: one kind of line break, no other control characters. */
export const cleanText = (value: string) =>
	value
		.replace(/\r\n?/g, '\n')
		.replace(/[\u0000-\u0008\u000b-\u001f\u007f\ufffe\uffff]/g, '');

// ── XML ─────────────────────────────────────────────────────────────────────

export type XmlNode = {
	name: string;
	attributes: Record<string, string>;
	text: string;
	children: XmlNode[];
};

/**
 * One control character in someone's note makes a whole reply bad XML, so they
 * go first. Inside CDATA a reference such as &#0; is only text, and stays.
 */
const readableXml = (xml: string) =>
	xml
		.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
		.split(/(<!\[CDATA\[[\s\S]*?\]\]>)/)
		.map((part) =>
			part.startsWith('<![CDATA[') ? part : withoutBadReferences(part),
		)
		.join('');
const withoutBadReferences = (xml: string) =>
	xml.replace(/&#(x[\da-f]+|\d+);/gi, (reference, code: string) => {
		const point = /^x/i.test(code)
			? Number.parseInt(code.slice(1), 16)
			: Number(code);
		return [9, 10, 13].includes(point) ||
			(point >= 32 && point < 0xfffe) ||
			(point >= 0x10000 && point <= 0x10ffff)
			? reference
			: '';
	});

/** Element names without their namespace: none of the ones read here clash. */
export function parseXml(xml: string): XmlNode {
	const root: XmlNode = { name: '', attributes: {}, text: '', children: [] };
	const open = [root];
	const parser = new SaxesParser({ xmlns: true });
	// Bad XML stops here. Going on would read half a reply as a whole one.
	parser.on('error', (error) => {
		throw error;
	});
	parser.on('opentag', (tag) => {
		const node: XmlNode = {
			name: tag.local,
			attributes: Object.fromEntries(
				Object.values(tag.attributes).map((a) => [a.local, a.value]),
			),
			text: '',
			children: [],
		};
		open.at(-1)?.children.push(node);
		open.push(node);
	});
	parser.on('closetag', () => {
		open.pop();
	});
	const addText = (text: string) => {
		const node = open.at(-1);
		if (node) node.text += text;
	};
	parser.on('text', addText);
	// iCloud wraps events and contacts in CDATA, where &amp; means itself.
	parser.on('cdata', addText);
	parser.write(readableXml(xml)).close();
	return root;
}

export const child = (node: XmlNode | undefined, name: string) =>
	node?.children.find((c) => c.name === name);
export const childText = (node: XmlNode | undefined, name: string) =>
	child(node, name)?.text.trim() || undefined;

export type DavItem = {
	href: string;
	/** The last part of the address, decoded: what the plugin calls the id. */
	id: string;
	/** Set when iCloud reports on the item as a whole, such as 404 for one that is gone. */
	status?: number;
	/** iCloud said no to the item, or to one of its properties. */
	refused: boolean;
	/** Only the properties iCloud answered 2xx for. */
	props: XmlNode;
};

const statusCode = (line: string | undefined) => {
	const code = /\s(\d{3})\b/.exec(line ?? '')?.[1];
	return code ? Number(code) : undefined;
};

export function idFromHref(href: string): string {
	const path = href.replace(/[?#].*$/, '').replace(/\/$/, '');
	const last = path.slice(path.lastIndexOf('/') + 1);
	try {
		return decodeURIComponent(last);
	} catch {
		return last;
	}
}

export function multistatus(request: DavRequest, reply: DavReply): DavItem[] {
	let root: XmlNode | undefined;
	try {
		root = child(parseXml(reply.text), 'multistatus');
	} catch {
		root = undefined;
	}
	if (!root)
		throw new ICloudCalendarError(
			`${SERVICE.name} sent a reply to ${request.op} that can't be read.${request.write ? CHECK_FIRST : ''}`,
			'bad_reply',
		);
	return root.children
		.filter((node) => node.name === 'response')
		.map((node) => {
			const href = childText(node, 'href') ?? '';
			const props: XmlNode = {
				name: 'prop',
				attributes: {},
				text: '',
				children: [],
			};
			const status = statusCode(childText(node, 'status'));
			let refused = saysNo(status ?? 200);
			for (const stat of node.children) {
				if (stat.name !== 'propstat') continue;
				const code = statusCode(childText(stat, 'status')) ?? 200;
				if (code >= 200 && code < 300)
					props.children.push(...(child(stat, 'prop')?.children ?? []));
				else refused ||= saysNo(code);
			}
			return {
				href,
				id: idFromHref(href),
				status,
				refused,
				props,
			};
		});
}

export const escapeXml = (value: string) =>
	value
		// XML 1.0 has no way to write these at all.
		.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');

/** An id as one part of an address. Never "." or "..", which would climb out of the calendar. */
export function segment(id: string): string {
	if (!id || id === '.' || id === '..' || /[\u0000-\u001f\u007f]/.test(id))
		throw new ICloudCalendarError(
			'That id is not one iCloud uses. Take ids from a list.',
			'invalid',
		);
	return encodeURIComponent(id);
}

// ── The account ─────────────────────────────────────────────────────────────

/**
 * The name iCloud signs in by, from what a person typed, or null when it can't
 * be one. A phone number is sent as its digits alone: iCloud refuses the "+".
 */
export function signInName(typed: string | null | undefined): string | null {
	const name = typed?.trim() ?? '';
	if (name.includes('@'))
		// No "@" in either half, or a long run of them would take quadratic time to refuse.
		return name.length <= 320 && /^[!-9;-?A-~]+@[!-9;-?A-~]+$/.test(name)
			? name
			: null;
	if (!/^[+\d\s().-]+$/.test(name)) return null;
	const digits = name.replace(/\D/g, '').replace(/^00/, '');
	return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

export type Account = {
	/** The folder that holds the account's collections, on its own server (p67-caldav…). */
	home: string;
	name: string | null;
	/**
	 * Every address iCloud knows the owner by, the preferred one first: mailto:,
	 * tel: (an Apple Account can be a phone number, with no email at all) and
	 * the account's own path. Events name people by any of them.
	 */
	addresses: string[];
	/**
	 * How the owner is named as an organizer, exactly as iCloud writes it: the
	 * path with a long private token, as Apple's own apps do. With the phone
	 * number there instead, iCloud saves the event and sends nobody anything, so
	 * without that path this is null.
	 */
	organizer: string | null;
};

/** One spelling per address, so two can be compared. */
export const sameAddress = (address: string) =>
	address.trim().replace(/\/$/, '').toLowerCase();

const HOME_TTL_MS = 60 * 60 * 1000;
const MAX_CACHED = 500;
/** New in every process, so the ids below say nothing about a login anywhere else. */
const secret = randomBytes(32);
const idOf = (key: string) =>
	createHmac('sha256', secret).update(key).digest('hex');
/** By that id, so a warm process keeps no credentials and never mixes accounts. */
const accounts = new Map<string, { at: number; found: Promise<Account> }>();

const PRINCIPAL =
	'<d:propfind xmlns:d="DAV:"><d:prop><d:current-user-principal/></d:prop></d:propfind>';
const DETAILS = `<d:propfind xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><d:displayname/><c:${SERVICE.home}/><c:calendar-user-address-set/></d:prop></d:propfind>`;

async function discover(key: string): Promise<Account> {
	const ask = async (url: string, body: string) => {
		const request: DavRequest = {
			op: 'the sign-in',
			method: 'PROPFIND',
			url,
			headers: { Depth: '0' },
			body,
			signIn: true,
		};
		const reply = await dav(key, request);
		return { props: multistatus(request, reply)[0]?.props, url: reply.url };
	};
	const missing = (what: string) =>
		new ICloudCalendarError(
			`${SERVICE.name} did not say where this account's ${what} is. Check that Calendar is turned on for iCloud in this Apple Account.`,
			'no_calendar',
		);
	const first = await ask(SERVICE.root, PRINCIPAL);
	const principal = childText(
		child(first.props, 'current-user-principal'),
		'href',
	);
	if (!principal) throw missing('profile');
	const second = await ask(new URL(principal, first.url).href, DETAILS);
	const home = childText(child(second.props, SERVICE.home), 'href');
	if (!home) throw missing('calendar');
	const written = (
		child(second.props, 'calendar-user-address-set')?.children ?? []
	)
		.sort(
			(a, b) =>
				Number(b.attributes.preferred ?? 0) -
				Number(a.attributes.preferred ?? 0),
		)
		.map((node) => node.text.trim());
	const url = appleUrl(home, second.url).href;
	return {
		home: url.endsWith('/') ? url : `${url}/`,
		name: childText(second.props, 'displayname') ?? null,
		addresses: [...new Set(written.map(sameAddress))],
		organizer:
			written.find((address) => /^\/[\w-]{20,}\/principal\/?$/.test(address)) ??
			null,
	};
}

/** The account behind a login. Two requests the first time, then remembered for an hour. */
export function account(key: string): Promise<Account> {
	const id = idOf(key);
	const known = accounts.get(id);
	if (known && Date.now() - known.at < HOME_TTL_MS) return known.found;
	const found = discover(key);
	accounts.delete(id);
	accounts.set(id, { at: Date.now(), found });
	if (accounts.size > MAX_CACHED) {
		const oldest = accounts.keys().next().value;
		if (oldest) accounts.delete(oldest);
	}
	// A refusal isn't remembered: the next call may have a new password or a recovered server.
	found.catch(() => {
		if (accounts.get(id)?.found === found) accounts.delete(id);
	});
	return found;
}

/** iCloud can answer 403 both to a revoked password and to a change it doesn't allow. Asking again who this is tells them apart. */
async function stillSignedIn(key: string): Promise<boolean> {
	accounts.delete(idOf(key));
	try {
		await account(key);
		return true;
	} catch (error) {
		return !(error instanceof ApiError && [401, 403].includes(error.status));
	}
}

/** Tests start from an account nobody has looked up yet. */
export const forgetAccounts = () => accounts.clear();
