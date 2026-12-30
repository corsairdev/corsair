// The WebDAV half of iCloud: signing in, finding the account's own server, and
// reading multistatus replies. packages/icloudcalendar has the same file for
// CalDAV; a plugin PR can't share code between two packages.
import { AsyncLocalStorage } from 'node:async_hooks';
import { createHmac, randomBytes } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { SaxesParser } from 'saxes';

const SERVICE = {
	name: 'iCloud Contacts',
	root: 'https://contacts.icloud.com/',
	home: 'addressbook-home-set',
} as const;

/**
 * What each refusal answers with. Core reads a 4xx as "nothing was changed" and
 * gives the owner's approval back; after a 5xx the call may have run.
 */
const REFUSALS = {
	invalid: [400, 'Bad Request'],
	no_contacts: [404, 'Not Found'],
	not_found: [404, 'Not Found'],
	changed: [409, 'Conflict'],
	no_etag: [409, 'Conflict'],
	too_large: [413, 'Too Large'],
	bad_card: [422, 'Unprocessable'],
	internal: [500, 'Plugin Error'],
	bad_address: [502, 'Bad Gateway'],
	bad_reply: [502, 'Bad Gateway'],
	unsure: [502, 'Bad Gateway'],
	network: [504, 'No Answer'],
} as const satisfies Record<string, readonly [number, string]>;

/**
 * A request the plugin refuses itself, or a reply it can't use. It is an
 * ApiError because core and Hub hide the words of any other error.
 */
export class ICloudContactsError extends ApiError {
	constructor(
		message: string,
		public readonly code: keyof typeof REFUSALS,
	) {
		const [status, statusText] = REFUSALS[code];
		super(
			{ method: 'POST', url: 'icloudcontacts' },
			{
				url: 'icloudcontacts',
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
			throw new ICloudContactsError(
				`The change may have gone through, so check before you try again: ${error.message}`,
				'unsure',
			);
		throw error;
	}
}

/** Tens of thousands of contacts stay under this. */
const MAX_REPLY_BYTES = 32 * 1024 * 1024;
const TIMEOUT_MS = 60_000;
const MAX_ATTEMPTS = 4;
const MAX_WAIT_MS = 20_000;
const CHECK_FIRST =
	' The change may have gone through: check before you try again.';

export type DavRequest = {
	/** The operation's name, for error messages. */
	op: string;
	method: 'PROPFIND' | 'REPORT' | 'GET' | 'PUT' | 'DELETE';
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
	bytes: Buffer;
	text: string;
	contentType: string | null;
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
		throw new ICloudContactsError(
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

function failure(
	request: DavRequest,
	status: number,
	statusText: string,
	detail: { retryAfter?: number } = {},
): ApiError {
	const { op, method, write, signIn } = request;
	let message = `${SERVICE.name} answered ${status} to ${op}.`;
	if (status === 401 || (signIn && status === 403))
		// Under 200 characters: Hub shows no more.
		message = `${SERVICE.name} refused the sign-in. Use your Apple Account email, or phone number with country code, and an app-specific password from account.apple.com. Changing your Apple password cancels it.`;
	else if (status === 403 && request.headers?.['If-None-Match'])
		// iCloud answers 403, not 412, to a card that is already there.
		message = `${SERVICE.name} did not save this (403): a contact with this uid already exists, or iCloud could not read the card.`;
	else if (status === 403)
		message = `${SERVICE.name} does not allow this (403).`;
	else if (status === 404 || status === 410)
		message = `${SERVICE.name} has nothing with that id (${status}). Search again: the contact or group may have been deleted.`;
	else if (status === 412)
		message = `${SERVICE.name} did not save this (412): it changed since it was read. Read it again and repeat the change.`;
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

async function readBytes(request: DavRequest, response: Response) {
	const chunks: Uint8Array[] = [];
	let size = 0;
	const reader = response.body?.getReader();
	while (reader) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.byteLength;
		if (size > MAX_REPLY_BYTES) {
			await reader.cancel().catch(() => {});
			throw new ICloudContactsError(
				`The reply to ${request.op} is over 32 MB.${request.write ? CHECK_FIRST : ''}`,
				request.write ? 'bad_reply' : 'too_large',
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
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
		let bytes: Buffer;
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
			bytes = await readBytes(request, response);
		} catch (error) {
			if (error instanceof ICloudContactsError) throw error;
			throw new ICloudContactsError(
				`Could not reach ${SERVICE.name} for ${op}.${write ? CHECK_FIRST : ''}`,
				'network',
			);
		}
		const { status } = response;
		if (status >= 200 && status < 300)
			return {
				status,
				bytes,
				text: bytes.toString('utf8'),
				contentType: response.headers.get('content-type'),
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
		// A card that is already there answers 403 too, so only other requests ask who this is.
		const revoked =
			status === 403 &&
			!request.signIn &&
			!request.headers?.['If-None-Match'] &&
			!(await stillSignedIn(key));
		if (write && status >= 400 && status < 500 && status !== 408) notTaken();
		throw failure(
			revoked ? { ...request, signIn: true } : request,
			status,
			response.statusText,
			{ retryAfter },
		);
	}
}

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
	// Inside CDATA, &amp; means itself.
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
		throw new ICloudContactsError(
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
			for (const stat of node.children) {
				if (stat.name !== 'propstat') continue;
				const code = statusCode(childText(stat, 'status')) ?? 200;
				if (code >= 200 && code < 300)
					props.children.push(...(child(stat, 'prop')?.children ?? []));
			}
			return {
				href,
				id: idFromHref(href),
				status: statusCode(childText(node, 'status')),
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

/** An id as one part of an address. Never "." or "..", which would climb out of the address book. */
export function segment(id: string): string {
	if (!id || id === '.' || id === '..' || /[\u0000-\u001f\u007f]/.test(id))
		throw new ICloudContactsError(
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
	/** The address book, on the account's own server (p67-contacts…). iCloud has one per account. */
	book: string;
	name: string | null;
};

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
const DETAILS = `<d:propfind xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:carddav"><d:prop><d:displayname/><c:${SERVICE.home}/></d:prop></d:propfind>`;

const BOOKS =
	'<d:propfind xmlns:d="DAV:"><d:prop><d:resourcetype/></d:prop></d:propfind>';

async function discover(key: string): Promise<Account> {
	const ask = async (url: string, body: string, depth = '0') => {
		const request: DavRequest = {
			op: 'the sign-in',
			method: 'PROPFIND',
			url,
			headers: { Depth: depth },
			body,
			signIn: true,
		};
		const reply = await dav(key, request);
		return { items: multistatus(request, reply), url: reply.url };
	};
	const missing = () =>
		new ICloudContactsError(
			`${SERVICE.name} did not say where this account's contacts are. Check that Contacts is turned on for iCloud in this Apple Account.`,
			'no_contacts',
		);
	const first = await ask(SERVICE.root, PRINCIPAL);
	const principal = childText(
		child(first.items[0]?.props, 'current-user-principal'),
		'href',
	);
	if (!principal) throw missing();
	const second = await ask(new URL(principal, first.url).href, DETAILS);
	const props = second.items[0]?.props;
	const home = childText(child(props, SERVICE.home), 'href');
	if (!home) throw missing();
	const third = await ask(new URL(home, second.url).href, BOOKS, '1');
	const book = third.items.find((item) =>
		child(child(item.props, 'resourcetype'), 'addressbook'),
	);
	if (!book) throw missing();
	const url = appleUrl(book.href, third.url).href;
	return {
		book: url.endsWith('/') ? url : `${url}/`,
		name: childText(props, 'displayname') ?? null,
	};
}

/** The account behind a login. Three requests the first time, then remembered for an hour. */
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

/** iCloud can answer 403 both to a revoked password and to something it doesn't allow. Asking again who this is tells them apart. */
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
