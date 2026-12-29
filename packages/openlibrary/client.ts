import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { defer, scheduled } from './pace';

const base = 'https://openlibrary.org';
function retryDelay(value: string | null) {
	if (!value) return undefined;
	const ms = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isSafeInteger(ms) ? Math.max(ms, 0) : undefined;
}

class Oversize extends Error {
	constructor() {
		super(
			'The Open Library response exceeded the size limit. Try a narrower query.',
		);
	}
}

// Limit the actual decoded stream. Compressed Content-Length can be much smaller.
async function body(response: Response, limit: number) {
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Missing Open Library response');
	const decoder = new TextDecoder('utf-8', { fatal: true });
	let size = 0;
	let result = '';
	try {
		for (;;) {
			const { done, value } = await reader.read();
			if (done) return result + decoder.decode();
			size += value.byteLength;
			if (size > limit) throw new Oversize();
			result += decoder.decode(value, { stream: true });
		}
	} catch (error) {
		void reader.cancel().catch(() => {});
		if (error instanceof Oversize) throw error;
		throw new Error('Could not read the Open Library response');
	} finally {
		reader.releaseLock();
	}
}

type Query = Record<string, string | number | boolean | undefined>;
async function send(url: string, post?: { payload: object; session?: string }) {
	const method = post ? 'POST' : 'GET';
	const headers: Record<string, string> = {
		Accept: 'application/json',
		'User-Agent':
			'Corsair-OpenLibrary/0.1.0 (+https://corsair.dev; mailto:team@corsair.dev)',
	};
	if (post) headers['Content-Type'] = 'application/json';
	if (post?.session) headers.Cookie = post.session;
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			...(post && { body: JSON.stringify(post.payload) }),
			credentials: 'omit',
			redirect: 'manual',
			signal: AbortSignal.timeout(30000),
		});
	} catch {
		throw new Error('Could not reach Open Library');
	}
	return response;
}

function check(response: Response, method: 'GET' | 'POST') {
	if (response.ok) return;
	void response.body?.cancel().catch(() => {});
	const status = response.status;
	const retryAfter = retryDelay(response.headers.get('retry-after'));
	if (status === 429 && retryAfter) defer(retryAfter);
	const reason =
		status === 404
			? 'Resource not found'
			: status === 429
				? 'Rate limit reached'
				: 'Request failed';
	throw new ApiError(
		{ url: base, method },
		{ url: base, status, ok: false, statusText: reason, body: undefined },
		'Open Library ' + status + ' ' + reason,
		{ retryAfter },
	);
}

async function read(url: string, allowEdition: boolean) {
	const response = await send(url);
	if (allowEdition && [301, 302, 303, 307, 308].includes(response.status)) {
		void response.body?.cancel().catch(() => {});
		const destination = response.headers.get('location');
		const target =
			destination && URL.canParse(destination, base)
				? new URL(destination, base)
				: null;
		if (
			target &&
			target.origin === base &&
			!target.username &&
			!target.password &&
			!target.search &&
			!target.hash &&
			/^\/books\/OL[0-9]+M\.json$/.test(target.pathname)
		)
			return { edition: target.pathname };
	}
	check(response, 'GET');
	return { data: await body(response, 16 * 1024 * 1024) };
}

export async function get(path: string, query: Query = {}) {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(query)) {
		if (value !== undefined) params.set(key, String(value));
	}
	const url = base + path + (params.size ? '?' + params.toString() : '');
	let reply = await scheduled(() => read(url, path.startsWith('/isbn/')));
	// ISBNs resolve to canonical edition records. Rebuild the URL from the validated path.
	if (reply.edition) {
		const edition = reply.edition;
		reply = await scheduled(() => read(base + edition, false));
	}
	if (reply.data === undefined)
		throw new Error('Missing Open Library response');
	return parse(reply.data);
}
function parse(data: string) {
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return JSON.parse(data) as unknown;
	} catch {
		throw new Error('Invalid JSON from Open Library');
	}
}

// A session belongs to exactly one call. Read only the login response's
// session cookie, ignoring all other cookies (including the encrypted S3 one).
async function login(key: string | undefined) {
	let payload: { access: string; secret: string };
	try {
		const value = JSON.parse(key ?? '') as {
			// Stored credentials are serialized externally. Validate the decoded fields before using them.
			access?: unknown;
			secret?: unknown;
		};
		if (
			typeof value.access !== 'string' ||
			typeof value.secret !== 'string' ||
			!/^[!-~]{1,4096}$/.test(value.access) ||
			!/^[!-~]{1,4096}$/.test(value.secret)
		)
			throw new Error();
		payload = { access: value.access, secret: value.secret };
	} catch {
		throw new AuthMissingError('openlibrary', 'api_key');
	}
	return scheduled(async () => {
		const response = await send(base + '/account/login.json', { payload });
		check(response, 'POST');
		void response.body?.cancel().catch(() => {});
		const cookies = response.headers
			.getSetCookie()
			.filter((s) => s.startsWith('session='));
		const session = cookies[0]?.split(';')[0];
		if (
			response.status !== 200 ||
			cookies.length !== 1 ||
			!session ||
			session.length > 4096
		)
			throw new Error('Missing Open Library session');
		// Accept both the percent-encoded legacy form and quoted commas
		// escaped by Python's SimpleCookie. Preserve the wire value as issued.
		const cookie =
			/^session=(?:"([a-zA-Z0-9_./%:$=+\\-]+)"|([a-zA-Z0-9_./%:$=+-]+))$/.exec(
				session,
			);
		let decoded: string;
		try {
			decoded = decodeURIComponent(
				(cookie?.[1] ?? cookie?.[2] ?? '').replace(/\\054/g, ','),
			);
		} catch {
			throw new Error('Invalid Open Library session');
		}
		const username =
			/^\/(?:people|user)\/([a-zA-Z0-9_-][a-zA-Z0-9_.-]*),[0-9.:TZ+-]+,[a-zA-Z0-9]+\$[a-zA-Z0-9]+$/.exec(
				decoded,
			)?.[1];
		if (!username) throw new Error('Invalid Open Library session');
		return { username, session };
	});
}

export async function checkAccount(key: string | undefined) {
	const { username } = await login(key);
	return { username };
}
export async function changeList(
	key: string | undefined,
	username: string,
	suffix: string,
	payload: object,
) {
	const account = await login(key);
	if (account.username !== username)
		throw new Error(
			'Open Library list owner does not match the connected account',
		);
	const path = '/people/' + username + '/lists' + suffix + '.json';
	return scheduled(async () => {
		const response = await send(base + path, {
			payload,
			session: account.session,
		});
		check(response, 'POST');
		if (!suffix && response.status === 201) {
			// Legacy create returns only a Location. Never follow that link.
			void response.body?.cancel().catch(() => {});
			const location = response.headers.get('location');
			const target =
				location && URL.canParse(location, base)
					? new URL(location, base)
					: null;
			const match =
				target &&
				target.origin === base &&
				!target.username &&
				!target.password &&
				!target.search &&
				!target.hash &&
				/^\/(?:people|user)\/([^/]+)\/lists\/(OL\d+L)$/.exec(target.pathname);
			if (!match || match[1] !== username)
				throw new Error('Unexpected Open Library list location');
			return { key: '/people/' + username + '/lists/' + match[2] };
		}
		if (response.status !== 200) {
			void response.body?.cancel().catch(() => {});
			throw new Error('Unexpected Open Library list status');
		}
		const result = parse(await body(response, 1024 * 1024));
		if (result && typeof result === 'object' && 'key' in result) {
			const prefix = '/people/' + username + '/lists/';
			if (
				typeof result.key !== 'string' ||
				!result.key.startsWith(prefix) ||
				(suffix && result.key !== prefix + suffix.split('/')[1])
			)
				throw new Error('Unexpected Open Library list key');
		}
		return result;
	});
}
